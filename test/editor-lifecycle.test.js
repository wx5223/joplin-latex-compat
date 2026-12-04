'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {EditorState}=require('@codemirror/state');
const {field,refreshEffect}=require('../src/editor')._test;
const doc='\\(x\\)\n\n\\[\ny\n\\]\n\nend';
const count=s=>s.field(field).decos.size;
const refresh=(s,focused,recreate)=>s.update({effects:refreshEffect.of({focused,recreate})}).state;
test('all formulas preview on mount even with cursor at first formula',()=>{
  const s=EditorState.create({doc,extensions:[field]});
  assert.equal(count(s),2);
});
test('focused selection reveals only the active formula; blur restores all',()=>{
  let s=EditorState.create({doc,extensions:[field]});
  s=refresh(s,true,false);assert.equal(count(s),1);
  s=refresh(s,false,false);assert.equal(count(s),2);
});
test('lifecycle refresh recreates widgets without changing note or selection',()=>{
  let s=EditorState.create({doc,selection:{anchor:doc.length},extensions:[field]});
  s=refresh(s,true,false);
  const old=s.field(field),selection=s.selection;
  s=refresh(s,true,true);
  assert.equal(s.field(field).generation,old.generation+1);
  assert.equal(count(s),2);assert.equal(s.doc.toString(),doc);assert.ok(s.selection.eq(selection));
  const a=old.decos.iter().value.widget,b=s.field(field).decos.iter().value.widget;
  assert.equal(a.eq(b),false);
});
test('selection movement hides active formula and restores others',()=>{
  let s=EditorState.create({doc,extensions:[field]});
  s=refresh(s,true,false);assert.equal(count(s),1);
  s=s.update({selection:{anchor:doc.length}}).state;assert.equal(count(s),2);
});

test('lifecycle refresh rescans document independently of previous formula cache',()=>{
  let s=EditorState.create({doc,extensions:[field]});
  s=refresh(s,false,true);
  assert.equal(count(s),2);
  assert.equal(s.field(field).formulas.length,2);
  assert.equal(s.doc.toString(),doc);
});
test('initial empty document followed by note load',()=>{
  let s=EditorState.create({doc:'',extensions:[field]});
  assert.equal(count(s),0);
  s=s.update({changes:{from:0,insert:doc}}).state;
  assert.equal(count(s),2);
  s=refresh(s,false,true);
  assert.equal(count(s),2);
});

test('two-phase reset unpublishes then republishes all widgets without document changes',()=>{
  let s=EditorState.create({doc,extensions:[field]});
  const original=s.doc,selection=s.selection;
  s=s.update({effects:refreshEffect.of({focused:false,recreate:true,suspended:true})}).state;
  assert.equal(count(s),0);
  assert.equal(s.field(field).suspended,true);
  s=s.update({effects:refreshEffect.of({focused:false,recreate:true,suspended:false})}).state;
  assert.equal(count(s),2);
  assert.equal(s.field(field).suspended,false);
  assert.equal(s.doc,original);assert.ok(s.selection.eq(selection));
  const {EditorView}=require('@codemirror/view');
  assert.ok(s.facet(EditorView.decorations).includes(s.field(field).decos));
});

test('all six delimiter variants generate math decorations and survive a two-phase reset',()=>{
  const mixed='$x^2$\n\n\\(x^2\\)\n\n\\\\(x^2\\\\)\n\n$$x^2+y^2=z^2$$\n\n\\[\nx^2+y^2=z^2\n\\]\n\n\\\\[\nx^2+y^2=z^2\n\\\\]\n\nend';
  let s=EditorState.create({doc:mixed,selection:{anchor:mixed.length},extensions:[field]});
  assert.equal(s.field(field).formulas.length,6);
  assert.equal(count(s),6);
  s=s.update({effects:refreshEffect.of({focused:false,recreate:true,suspended:true})}).state;
  assert.equal(count(s),0);
  s=s.update({effects:refreshEffect.of({focused:false,recreate:true,suspended:false})}).state;
  assert.equal(count(s),6);assert.equal(s.doc.toString(),mixed);
});
test('dollar formulas remain editable and re-render when selection moves away',()=>{
  const mixed='$x^2$\n\n$$y^2$$\n\nend';
  let s=EditorState.create({doc:mixed,selection:{anchor:2},extensions:[field]});
  s=refresh(s,true,false);assert.equal(count(s),1);
  s=s.update({selection:{anchor:mixed.length}}).state;assert.equal(count(s),2);
  s=s.update({selection:{anchor:mixed.indexOf('y')}}).state;assert.equal(count(s),1);
  s=refresh(s,false,false);assert.equal(count(s),2);
});
