import {readFile,writeFile,unlink} from 'node:fs/promises';
import {build} from 'esbuild';
const path='src-test.tmp.js';
try {const s=await readFile('src.js','utf8');await writeFile(path,s.replace("'/static/anna-apps/_sdk/latest/index.js'", "'./test/runtime.js'"));await build({entryPoints:[path],bundle:true,format:'esm',target:'es2022',outfile:'test/app-test.mjs'});} finally {await unlink(path).catch(()=>{});}
