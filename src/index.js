'use strict';
joplin.plugins.register({onStart:async()=>{
 await joplin.contentScripts.register('markdownItPlugin','latex-bracket-delimiters','./renderer.js');
 console.info('[latex-bracket-compat] Content script registered');
}});
