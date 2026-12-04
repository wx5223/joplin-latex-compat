'use strict';
const fs=require('node:fs'), crypto=require('node:crypto'),{execFileSync}=require('node:child_process');
const manifest=require('../src/manifest.json'),pkg=require('../package.json');
if(manifest.version!==pkg.version)throw Error('Manifest and npm versions differ');
if(!/^[a-zA-Z0-9_.-]+$/.test(manifest.id))throw Error('Invalid plugin ID');
if(!pkg.name.startsWith('joplin-plugin-')||!pkg.keywords.includes('joplin-plugin'))throw Error('Invalid Joplin npm metadata');
fs.rmSync('publish',{recursive:true,force:true});
fs.mkdirSync('publish',{recursive:true});
const source='dist/latex-bracket-compatibility.jpl',dest='publish/'+manifest.id+'.jpl';
fs.copyFileSync(source,dest);
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
let commit='';
try{
 const branch=process.env.GITHUB_REF_NAME||git('rev-parse','--abbrev-ref','HEAD');
 commit=(branch==='HEAD'?'main':branch)+':'+git('rev-parse','HEAD');
}catch(_){console.warn('Git metadata unavailable');}
const info={...manifest,_publish_hash:'sha256:'+crypto.createHash('sha256').update(fs.readFileSync(dest)).digest('hex'),_publish_commit:commit};
fs.writeFileSync('publish/'+manifest.id+'.json',JSON.stringify(info,null,2)+'\n');
console.log('Registry package prepared:',dest,info._publish_hash,info._publish_commit);
