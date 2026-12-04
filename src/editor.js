'use strict';
const {scan}=require('./editor-scan');
const katex=require('katex');
const {StateField}=require('@codemirror/state');
const {EditorView,Decoration,WidgetType}=require('@codemirror/view');
const {syntaxTree}=require('@codemirror/language');
function inCode(state,formula){
  let blocked=false;
  syntaxTree(state).iterate({from:formula.from,to:formula.to,enter(node){
    if(/^(?:FencedCode|CodeBlock|InlineCode|HTMLBlock|HTMLTag|Comment|LinkDestination|URL)$/.test(node.name)){blocked=true;return false;}
  }});
  return blocked;
}
class MathWidget extends WidgetType {
  constructor(formula,html){super();this.formula=formula;this.html=html;}
  eq(other){return other.html===this.html&&other.formula.edit===this.formula.edit&&other.formula.display===this.formula.display;}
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
function decorate(state,formulas){
  const ranges=[];
  for(const f of formulas){
    if(state.selection.ranges.some(r=>r.from<=f.to&&r.to>=f.from)||inCode(state,f))continue;
    try{
      const html=katex.renderToString(f.tex,{output:'mathml',displayMode:f.display,throwOnError:true,trust:false,strict:'ignore',maxExpand:1000,maxSize:20});
      ranges.push(Decoration.replace({widget:new MathWidget(f,html),block:f.display,inclusive:false}).range(f.from,f.to));
    }catch(_){/* Invalid or incomplete LaTeX stays editable. */}
  }
  return Decoration.set(ranges,true);
}
const field=StateField.define({
  create(state){const formulas=scan(state.doc.toString());return {formulas,decos:decorate(state,formulas)};},
  update(value,tr){
    if(!tr.docChanged&&!tr.selection&&syntaxTree(tr.startState)===syntaxTree(tr.state))return value;
    const formulas=tr.docChanged?scan(tr.state.doc.toString()):value.formulas;
    return {formulas,decos:decorate(tr.state,formulas)};
  },
  provide:f=>EditorView.decorations.from(f,v=>v.decos)
});
const theme=EditorView.baseTheme({
  '.latexcompat-live':{cursor:'text',fontSize:'1.08em',color:'inherit'},
  '.latexcompat-inline':{display:'inline-block',verticalAlign:'baseline'},
  '.latexcompat-display':{textAlign:'center',padding:'0.35em 0',overflowX:'auto',maxWidth:'100%'}
});
module.exports={default:()=>({plugin:wrapper=>{
  if(!wrapper.cm6)return;
  wrapper.addExtension([field,theme]);
  console.info('[latex-bracket-compat] CodeMirror live preview active');
}})};
