'use strict';
const {scan}=require('./editor-scan');
const katex=require('katex');
const {StateField,StateEffect}=require('@codemirror/state');
const {EditorView,Decoration,WidgetType,ViewPlugin}=require('@codemirror/view');
const {syntaxTree}=require('@codemirror/language');
function inCode(state,formula){
  let blocked=false;
  syntaxTree(state).iterate({from:formula.from,to:formula.to,enter(node){
    if(/^(?:FencedCode|CodeBlock|InlineCode|HTMLBlock|HTMLTag|Comment|LinkDestination|URL)$/.test(node.name)){blocked=true;return false;}
  }});
  return blocked;
}
class MathWidget extends WidgetType {
  constructor(formula,html,generation){super();this.formula=formula;this.html=html;this.generation=generation;}
  eq(other){return other.generation===this.generation&&other.html===this.html&&other.formula.edit===this.formula.edit&&other.formula.display===this.formula.display;}
  toDOM(view){
    const f=this.formula,dom=view.dom.ownerDocument.createElement(f.display?'div':'span');
    dom.className='latexcompat-live '+(f.display?'latexcompat-display':'latexcompat-inline');
    dom.title='Click to edit LaTeX';
    dom.innerHTML=this.html;
    dom.addEventListener('mousedown',event=>{
      if(event.button!==0)return;
      event.preventDefault();
      view.dispatch({selection:{anchor:Math.min(f.edit,view.state.doc.length)}});
      view.focus();
    });
    return dom;
  }
  ignoreEvent(){return true;}
}
function decorate(state,formulas,focused,generation){
  const ranges=[];
  for(const f of formulas){
    if((focused&&state.selection.ranges.some(r=>r.from<=f.to&&r.to>=f.from))||inCode(state,f))continue;
    try{
      const html=katex.renderToString(f.tex,{output:'mathml',displayMode:f.display,throwOnError:true,trust:false,strict:'ignore',maxExpand:1000,maxSize:20});
      ranges.push(Decoration.replace({widget:new MathWidget(f,html,generation),block:f.display,inclusive:false}).range(f.from,f.to));
    }catch(_){/* Invalid or incomplete LaTeX stays editable. */}
  }
  return Decoration.set(ranges,true);
}
// A view can be hidden or remounted without any document transaction.
const refreshEffect=StateEffect.define();
const field=StateField.define({
  create(state){
    const formulas=scan(state.doc.toString()),focused=false,generation=0;
    return {formulas,focused,generation,decos:decorate(state,formulas,focused,generation)};
  },
  update(value,tr){
    const refresh=tr.effects.find(e=>e.is(refreshEffect));
    if(!refresh&&!tr.docChanged&&!tr.selection&&syntaxTree(tr.startState)===syntaxTree(tr.state))return value;
    const formulas=tr.docChanged?scan(tr.state.doc.toString()):value.formulas;
    const focused=refresh?refresh.value.focused:value.focused;
    // Recreate widget DOM on lifecycle changes, not on ordinary cursor movement.
    const generation=value.generation+(refresh&&refresh.value.recreate?1:0);
    return {formulas,focused,generation,decos:decorate(tr.state,formulas,focused,generation)};
  },
  provide:f=>EditorView.decorations.from(f,v=>v.decos)
});
const lifecycle=ViewPlugin.fromClass(class{
  constructor(view){
    this.view=view;this.win=view.dom.ownerDocument.defaultView;this.doc=view.dom.ownerDocument;
    this.dead=false;this.frame=null;this.recreate=false;this.visible=null;this.timers=[];
    this.onVisibility=()=>{if(this.doc.visibilityState!=='hidden')this.retry();};
    this.onWindowFocus=()=>this.retry();
    this.doc.addEventListener('visibilitychange',this.onVisibility);
    this.win.addEventListener('focus',this.onWindowFocus);
    if(this.win.ResizeObserver){
      this.resize=new this.win.ResizeObserver(()=>this.checkVisibility());
      this.resize.observe(view.dom);
    }
    if(this.win.IntersectionObserver){
      this.intersection=new this.win.IntersectionObserver(entries=>{
        const visible=entries.some(e=>e.isIntersecting);
        if(visible&&!this.intersecting)this.retry();
        this.intersecting=visible;
      });
      this.intersection.observe(view.dom);
    }
    this.retry();
  }
  checkVisibility(){
    if(this.dead)return;
    const visible=this.view.dom.isConnected&&this.view.dom.getClientRects().length>0&&this.view.dom.clientWidth>0&&this.view.dom.clientHeight>0;
    if(visible&&!this.visible)this.retry();
    this.visible=visible;
  }
  schedule(recreate=false){
    if(this.dead)return;
    this.recreate=this.recreate||recreate;
    if(this.frame!==null)return;
    this.frame=this.win.requestAnimationFrame(()=>{
      this.frame=null;
      if(this.dead||!this.view.dom.isConnected)return;
      const recreate=this.recreate;this.recreate=false;
      const current=this.view.state.field(field,false);
      if(!current)return;
      const focused=this.view.hasFocus;
      if(recreate||current.focused!==focused)
        this.view.dispatch({effects:refreshEffect.of({focused,recreate})});
    });
  }
  retry(){
    if(this.dead)return;
    for(const id of this.timers)this.win.clearTimeout(id);
    this.timers=[];
    this.schedule(true);
    // Joplin may restore layout/selection after the editor is mounted.
    this.timers=[80,250].map(ms=>this.win.setTimeout(()=>this.schedule(true),ms));
  }
  update(update){
    if(update.focusChanged)this.schedule(false);
    if(update.geometryChanged||update.viewportChanged)this.checkVisibility();
    // A new state can reset the field while the same editor keeps focus.
    if(update.state.field(field,false)?.focused!==this.view.hasFocus)this.schedule(false);
  }
  destroy(){
    this.dead=true;
    if(this.frame!==null)this.win.cancelAnimationFrame(this.frame);
    for(const id of this.timers)this.win.clearTimeout(id);
    this.resize?.disconnect();this.intersection?.disconnect();
    this.doc.removeEventListener('visibilitychange',this.onVisibility);
    this.win.removeEventListener('focus',this.onWindowFocus);
  }
});
const theme=EditorView.baseTheme({
  '.latexcompat-live':{cursor:'text',fontSize:'1.08em',color:'inherit'},
  '.latexcompat-inline':{display:'inline-block',verticalAlign:'baseline'},
  '.latexcompat-display':{textAlign:'center',padding:'0.35em 0',overflowX:'auto',maxWidth:'100%'}
});
module.exports={_test:{field,refreshEffect},default:()=>({plugin:wrapper=>{
  if(!wrapper.cm6)return;
  wrapper.addExtension([field,lifecycle,theme]);
  console.info('[latex-bracket-compat] CodeMirror live preview active');
}})};
