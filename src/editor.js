'use strict';
const {scan}=require('./editor-scan');
const katex=require('katex');
const {StateField,StateEffect,Prec,Transaction}=require('@codemirror/state');
const {EditorView,Decoration,WidgetType,ViewPlugin}=require('@codemirror/view');
const {syntaxTree}=require('@codemirror/language');
function inCode(state,formula){
  let blocked=false;
  syntaxTree(state).iterate({from:formula.from,to:formula.to,enter(node){
    // Only exclude a formula contained inside a code/HTML/link node.
    // LaTeX itself can contain backticks, HTML-like text and URLs.
    if(node.from<=formula.from&&node.to>=formula.to&&/^(?:FencedCode|CodeBlock|InlineCode|HTMLBlock|HTMLTag|Comment|LinkDestination|URL)$/.test(node.name)){blocked=true;return false;}
  }});
  return blocked;
}
const widgetStats=new WeakMap();
function stats(view){let v=widgetStats.get(view);if(!v){v={created:0};widgetStats.set(view,v);}return v;}
class MathWidget extends WidgetType {
  constructor(formula,html,generation){super();this.formula=formula;this.html=html;this.generation=generation;}
  eq(other){return other.generation===this.generation&&other.html===this.html&&other.formula.from===this.formula.from&&other.formula.to===this.formula.to&&other.formula.edit===this.formula.edit&&other.formula.display===this.formula.display;}
  toDOM(view){
    stats(view).created++;
    const f=this.formula,dom=view.dom.ownerDocument.createElement(f.display?'div':'span');
    dom.className='latexcompat-live '+(f.display?'latexcompat-display':'latexcompat-inline');
    dom.title='Click to edit LaTeX';
    dom.dataset.latexcompatFrom=String(f.from);
    dom.dataset.latexcompatTo=String(f.to);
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
    return {formulas,focused,generation,suspended:false,tree:syntaxTree(state),decos:decorate(state,formulas,focused,generation)};
  },
  update(value,tr){
    const refresh=tr.effects.find(e=>e.is(refreshEffect));
    const tree=syntaxTree(tr.state);
    if(!refresh&&!tr.docChanged&&!tr.selection&&value.tree===tree)return value;
    const formulas=tr.docChanged||refresh?.value.recreate?scan(tr.state.doc.toString()):value.formulas;
    const focused=refresh?refresh.value.focused:value.focused;
    // Recreate widget DOM on lifecycle changes, not on ordinary cursor movement.
    const generation=value.generation+(refresh&&refresh.value.recreate?1:0);
    const suspended=refresh?.value.suspended??value.suspended;
    return {formulas,focused,generation,suspended,tree,decos:suspended?Decoration.none:decorate(tr.state,formulas,focused,generation)};
  },
  provide:f=>Prec.highest(EditorView.decorations.from(f,v=>v.decos))
});
const lifecycle=ViewPlugin.fromClass(class{
  constructor(view){
    this.view=view;this.win=view.dom.ownerDocument.defaultView;this.doc=view.dom.ownerDocument;
    this.dead=false;this.frame=null;this.recreate=false;this.visible=null;this.timers=[];this.lastTree=null;this.repairBudget=2;this.lastReason='mount';this.resetFrame=null;this.resetting=false;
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
      if(this.dead||!this.view.dom.isConnected||this.resetting)return;
      const recreate=this.recreate;this.recreate=false;
      const current=this.view.state.field(field,false);
      if(!current)return;
      const focused=this.view.hasFocus;
      if(recreate||current.focused!==focused||current.tree!==syntaxTree(this.view.state)){
        this.view.dispatch({effects:refreshEffect.of({focused,recreate})});
        this.view.requestMeasure();
      }
      this.verifyVisibleWidgets();
    });
  }
  retry(){
    if(this.dead)return;
    this.repairBudget=2;
    for(const id of this.timers)this.win.clearTimeout(id);
    this.timers=[];
    this.schedule(true);
    // Joplin may restore layout/selection after the editor is mounted.
    this.timers=[80,250,1000].map(ms=>this.win.setTimeout(()=>this.schedule(true),ms));
  }
  verifyVisibleWidgets(){
    if(this.dead||!this.view.dom.isConnected||!this.view.dom.clientHeight||!this.view.dom.clientWidth)return;
    // Only check fully visible ranges, since CodeMirror virtualizes the document.
    const current=this.view.state.field(field,false);
    if(!current)return;
    let expected=0, missing=0;
    const mounted=new Set(Array.from(this.view.contentDOM.querySelectorAll('.latexcompat-live'),d=>d.dataset.latexcompatFrom));
    for(let it=current.decos.iter();it.value;it.next()){
      if(it.from<this.view.viewport.from||it.to>this.view.viewport.to)continue;
      expected++;
      if(!mounted.has(String(it.from)))missing++;
    }
    if(expected&&missing&&this.repairBudget>0){
      this.repairBudget--;
      this.hardReset();
    }
  }
  hardReset(){
    if(this.dead||this.resetting||!this.view.dom.isConnected)return;
    this.resetting=true;
    // Separate transactions and an animation frame: let CM remove its previous
    // replacement ranges before publishing a fresh decoration set.
    this.view.dispatch({
      effects:refreshEffect.of({focused:this.view.hasFocus,recreate:true,suspended:true}),
      annotations:Transaction.addToHistory.of(false)
    });
    this.view.requestMeasure();
    this.resetFrame=this.win.requestAnimationFrame(()=>{
      this.resetFrame=null;
      if(this.dead)return;
      this.resetting=false;
      if(!this.view.state.field(field,false))return;
      this.view.dispatch({
        effects:refreshEffect.of({focused:this.view.hasFocus,recreate:true,suspended:false}),
        annotations:Transaction.addToHistory.of(false)
      });
      this.view.requestMeasure();
      this.schedule(false);
    });
  }
  update(update){
    const changed=update.docChanged||update.viewportChanged||update.geometryChanged||update.focusChanged||update.transactions.some(tr=>tr.reconfigured);
    if(changed){
      if(update.docChanged||update.viewportChanged||update.focusChanged||update.transactions.some(tr=>tr.reconfigured))this.repairBudget=2;
      this.checkVisibility();
      this.schedule(false);
    }
    const state=update.state.field(field,false);
    if(state&&(state.focused!==this.view.hasFocus||state.tree!==syntaxTree(update.state)))this.schedule(false);
  }
  destroy(){
    this.dead=true;
    if(this.frame!==null)this.win.cancelAnimationFrame(this.frame);
    if(this.resetFrame!==null)this.win.cancelAnimationFrame(this.resetFrame);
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
  const noteId=wrapper.joplinExtensions?.noteIdFacet;
  if(noteId)wrapper.addExtension(EditorView.updateListener.of(update=>{
    if(update.startState.facet(noteId)!==update.state.facet(noteId))update.view.plugin(lifecycle)?.retry();
  }));
  wrapper.registerCommand('latexcompat__diagnose',()=>{
    const view=wrapper.editor, current=view.state.field(field,false);
    if(!current)return 'LaTeX compatibility field not installed';
    const mounted=view.contentDOM.querySelectorAll('.latexcompat-live').length;
    let visibleExpected=0;
    for(let it=current.decos.iter();it.value;it.next())if(it.from>=view.viewport.from&&it.to<=view.viewport.to)visibleExpected++;
    const providers=view.state.facet(EditorView.decorations);
    const published=providers.includes(current.decos);
    const before='v0.2.4 | recognized='+current.formulas.length+' | decorations='+current.decos.size+' | viewport expected='+visibleExpected+' | mounted='+mounted+' | focused='+view.hasFocus+' | selected chars='+view.state.selection.ranges.reduce((n,r)=>n+r.to-r.from,0)+' | published='+published+' | providers='+providers.length+' | toDOM calls='+stats(view).created+' | visible ranges='+view.visibleRanges.length+' | content children='+view.contentDOM.childElementCount+' | suspended='+current.suspended;
    const life=view.plugin(lifecycle);
    if(life){life.repairBudget=2;life.hardReset();}
    else{
      view.dispatch({effects:refreshEffect.of({focused:view.hasFocus,recreate:true,suspended:false})});
      view.requestMeasure();
    }
    console.info('[latex-bracket-compat] '+before);
    return before;
  });
  console.info('[latex-bracket-compat] CodeMirror live preview active');
}})};
