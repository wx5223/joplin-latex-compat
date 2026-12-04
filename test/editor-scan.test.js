'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),{scan}=require('../src/editor-scan');
const cases=[
['inline','text \\(x^2\\) end',['x^2']],
['double inline','\\\\(x\\\\)',['x']],
['display','\\[\nx+y\n\\]',['x+y']],
['single-line display','\\[x\\]',['x']],
['double display','\\\\[\nx\n\\\\]',['x']],
['multiple','\\(x\\) and \\(y\\)',['x','y']],
['fenced','\x60\x60\x60js\n\\[x\\]\n\\(y\\)\n\x60\x60\x60',[]],
['tilde fence','~~~\n\\(x\\)\n~~~',[]],
['quoted fence','> \x60\x60\x60\n> \\(x\\)\n> \x60\x60\x60',[]],
['inline code','\x60\\(x\\)\x60 \\(y\\)',['y']],
['indented code','    \\(x\\)',[]],
['unclosed','\\[x',[]],
['unmatched inline','\\(x',[]],
['native dollars unchanged','$x$ $$y$$',[]],
['html comment','<!--\n\\(x\\)\n-->\n\\(y\\)',['y']],
['code double ticks','\x60\x60\\(x\\)\x60\x60 \\(y\\)',['y']],
['display following inline','\\(x\\)\n\\[\ny\n\\]',['x','y']],
];
for(const [name,input,expected] of cases)test(name,()=>assert.deepEqual(scan(input).map(f=>f.tex),expected));
test('display covers complete lines',()=>{const input='before\n  \\[\nx\n\\]  \nafter';const [f]=scan(input);assert.equal(input.slice(f.from,f.to),'  \\[\nx\n\\]  ');assert.equal(f.display,true);});
test('source positions for editing',()=>{const input='abc \\(x\\)';const [f]=scan(input);assert.equal(input[f.edit],'x');assert.equal(input.slice(f.from,f.to),'\\(x\\)');});
