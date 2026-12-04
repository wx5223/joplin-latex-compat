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
['inline dollar with non-standalone display','$x$ $$y$$',['x']],
['html comment','<!--\n\\(x\\)\n-->\n\\(y\\)',['y']],
['code double ticks','\x60\x60\\(x\\)\x60\x60 \\(y\\)',['y']],
['display following inline','\\(x\\)\n\\[\ny\n\\]',['x','y']],
];
for(const [name,input,expected] of cases)test(name,()=>assert.deepEqual(scan(input).map(f=>f.tex),expected));
test('display covers complete lines',()=>{const input='before\n  \\[\nx\n\\]  \nafter';const [f]=scan(input);assert.equal(input.slice(f.from,f.to),'  \\[\nx\n\\]  ');assert.equal(f.display,true);});
test('source positions for editing',()=>{const input='abc \\(x\\)';const [f]=scan(input);assert.equal(input[f.edit],'x');assert.equal(input.slice(f.from,f.to),'\\(x\\)');});

const dollarCases=[
  ['inline dollars','native: $x^2$',['x^2']],
  ['single-line display dollars','$$x^2+y^2=z^2$$',['x^2+y^2=z^2']],
  ['multiline display dollars','$$\n\\frac{a}{b}\n$$',['\\frac{a}{b}']],
  ['all delimiter types','$x$\n\n\\(y\\)\n\n\\\\(z\\\\)\n\n$$a$$\n\n\\[b\\]\n\n\\\\[c\\\\]',['x','y','z','a','b','c']],
  ['multiple inline dollar formulas','$x$ and $y$',['x','y']],
  ['prices','Costs $5 and $10.',[]],
  ['dollar followed by digit','$x$2',[]],
  ['price with following formula','Costs $5. Formula: $x^2$',['x^2']],
  ['whitespace after opener','$ x$',[]],
  ['whitespace before closer','$x $',[]],
  ['escaped dollar opener','\\$x$',[]],
  ['escaped dollar inside formula','$a\\$b$',['a\\$b']],
  ['unclosed dollar','$x',[]],
  ['empty dollar pair','$$',[]],
  ['triple dollar run','$$$x$$$',[]],
  ['unclosed block dollar','$$\nx',[]],
  ['dollar inline code','\x60$x$\x60 $y$',['y']],
  ['dollar fenced code','\x60\x60\x60\n$x$\n$$y$$\n\x60\x60\x60',[]],
  ['dollar indented code','    $x$',[]],
  ['dollar HTML comment','<!--\n$x$\n-->',[]],
  ['dollar display before bracket','$$x$$\n\n\\[y\\]',['x','y']],
];
for(const [name,input,expected] of dollarCases)test(name,()=>assert.deepEqual(scan(input).map(f=>f.tex),expected));
test('dollar formula ranges preserve exact source and edit positions',()=>{
  const input='a $x^2$\n\n  $$\ny^2\n$$  \nend';
  const [a,b]=scan(input);
  assert.equal(input.slice(a.from,a.to),'$x^2$');
  assert.equal(input[a.edit],'x');assert.equal(a.display,false);
  assert.equal(input.slice(b.from,b.to),'  $$\ny^2\n$$  ');
  assert.equal(b.display,true);assert.equal(input[b.edit],'\n');
});
