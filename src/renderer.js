'use strict';
const B='latex_bracket_block', I='latex_bracket_inline';
function escaped(s,p){let n=0;while(p>0&&s[--p]==='\\')n++;return n%2!==0;}
function pair(s,p,left,right){
  for(const n of [2,1]){const open='\\'.repeat(n)+left;if(s.startsWith(open,p))return [open,'\\'.repeat(n)+right];}
  return null;
}
function install(md){
  const native=t=>md.renderer.rules[t];
  if(typeof native('math_inline')!=='function'||typeof native('math_block')!=='function'){
    console.warn('[latex-bracket-compat] Native KaTeX unavailable; enable Markdown math.');
    return;
  }
  md.inline.ruler.before('escape',I,(s,silent)=>{
    const p=s.pos, d=pair(s.src,p,'(',')');
    if(!d||escaped(s.src,p))return false;
    for(let j=p+d[0].length;j+d[1].length<=s.posMax;j++){
      if(s.src[j]==='\n')return false;
      if(s.src.startsWith(d[1],j)&&!escaped(s.src,j)){
        const value=s.src.slice(p+d[0].length,j);
        if(!value.trim())return false;
        if(!silent){const t=s.push(I,'math',0);t.content=value;t.meta={open:d[0],close:d[1]};}
        s.pos=j+d[1].length;return true;
      }
    }
    return false;
  });
  md.block.ruler.before('paragraph',B,(s,start,end,silent)=>{
    if(s.sCount[start]-s.blkIndent>=4)return false;
    const line=n=>s.src.slice(s.bMarks[n]+s.tShift[n],s.eMarks[n]);
    const d=pair(line(start),0,'[',']');if(!d)return false;
    const parts=[];
    for(let n=start;n<end;n++){
      const raw=n===start?line(n).slice(d[0].length):line(n);
      if(n!==start&&(!raw.trim()||s.sCount[n]<s.blkIndent||/^(?:\x60{3,}|~{3,})/.test(raw)))return false;
      const trimmed=raw.trimEnd(),p=trimmed.length-d[1].length;
      if(p>=0&&trimmed.endsWith(d[1])&&!escaped(trimmed,p)){
        parts.push(trimmed.slice(0,p));const value=parts.join('\n');
        if(!value.trim())return false;if(silent)return true;
        const t=s.push(B,'math',0);t.content=value;t.block=true;t.map=[start,n+1];t.meta={open:d[0],close:d[1],after:raw.slice(trimmed.length)};s.line=n+1;return true;
      }
      parts.push(raw);
    }
    return false;
  },{alt:['paragraph','reference','blockquote','list']});
  for(const [type,target,block] of [[I,'math_inline',false],[B,'math_block',true]]){
    md.renderer.rules[type]=(tokens,idx,options,env,self)=>{
      const t=tokens[idx], copy=tokens.slice();
      copy[idx]=Object.assign(Object.create(Object.getPrototypeOf(t)),t,{type:target,markup:block?'$$':'$'});
      return native(target)(copy,idx,options,env,self).replace(/<(?:span|pre)\b[^>]*\bclass="joplin-source"[^>]*>/,tag=>tag.replace(/data-joplin-source-open="[^"]*"/,()=> 'data-joplin-source-open="'+t.meta.open+'"').replace(/data-joplin-source-close="[^"]*"/,()=> 'data-joplin-source-close="'+t.meta.close+(block?t.meta.after.replace(/\t/g,'&#9;').replace(/ /g,'&#32;')+'&#10;':'')+'"'));
    };
  }
  console.info('[latex-bracket-compat] Markdown rules installed');
}
module.exports={default:()=>({plugin:install})};
