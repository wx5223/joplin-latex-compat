const test=require('node:test'), assert=require('node:assert/strict'), MarkdownIt=require('markdown-it');
const md=new MarkdownIt();
for(const t of ['math_inline','math_block'])md.renderer.rules[t]=(ts,i)=>'<math>'+md.utils.escapeHtml(ts[i].content)+'</math>';
md.use(require('../src/renderer').default().plugin);
for(const [name,input,count] of [['inline','\\(x\\)',1],['display','\\[\nx\n\\]',1],['double inline','\\\\(x\\\\)',1],['double block','\\\\[x\\\\]',1],['code','\x60\\(x\\)\x60',0],['fence','\x60\x60\x60\n\\[x\\]\n\x60\x60\x60',0],['unclosed','\\[x',0],['escaped unmatched','\\\\(x\\)',0]])test(name,()=>assert.equal((md.render(input).match(/<math>/g)||[]).length,count));
