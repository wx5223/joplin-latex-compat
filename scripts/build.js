'use strict';
const fs=require('node:fs'),{execFileSync}=require('node:child_process'),esbuild=require('esbuild');
fs.mkdirSync('dist/package',{recursive:true});
for(const name of ['manifest.json','index.js','renderer.js'])fs.copyFileSync('src/'+name,'dist/package/'+name);
esbuild.buildSync({entryPoints:['src/editor.js'],outfile:'dist/package/editor.js',bundle:true,platform:'browser',format:'cjs',target:'es2020',external:['@codemirror/state','@codemirror/view','@codemirror/language'],legalComments:'inline'});
// Include the license for the bundled KaTeX dependency.
fs.copyFileSync('node_modules/katex/LICENSE','dist/package/KATEX-LICENSE.txt');
execFileSync('tar',['-cf','dist/latex-bracket-compatibility.jpl','-C','dist/package','manifest.json','index.js','renderer.js','editor.js','KATEX-LICENSE.txt']);
