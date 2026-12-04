'use strict';
joplin.plugins.register({onStart:async()=>{
 await joplin.contentScripts.register('markdownItPlugin','latex-bracket-delimiters','./renderer.js');
 await joplin.contentScripts.register('codeMirrorPlugin','latex-bracket-live-preview','./editor.js');
 console.info('[latex-bracket-compat] Content script registered');
}});
