'use strict';
joplin.plugins.register({onStart:async()=>{
 await joplin.contentScripts.register('markdownItPlugin','latex-bracket-delimiters','./renderer.js');
 await joplin.contentScripts.register('codeMirrorPlugin','latex-bracket-live-preview','./editor.js');
 await joplin.commands.register({name:'latexcompatRefresh',label:'LaTeX: Refresh / Diagnose preview',execute:async()=>{
  let result;
  try{result=await joplin.commands.execute('editor.execCommand',{name:'latexcompat__diagnose',args:[]});}
  catch(e){result='Switch to the Markdown editor first. '+String(e.message||e);}
  await joplin.views.dialogs.showMessageBox(String(result||'Refresh requested. If the preview is still missing, check the editor Console for [latex-bracket-compat].'));
 }});
 await joplin.views.menuItems.create('latexcompatRefreshMenu','latexcompatRefresh','tools');
 console.info('[latex-bracket-compat] Content script registered');
}});
