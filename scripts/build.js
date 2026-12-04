const fs=require('node:fs'),{execFileSync}=require('node:child_process');
fs.mkdirSync('dist',{recursive:true});
execFileSync('tar',['-cf','dist/latex-bracket-compatibility.jpl','-C','src','manifest.json','index.js','renderer.js']);
