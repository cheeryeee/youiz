import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const source=path.dirname(fileURLToPath(import.meta.url));
const target=path.resolve(process.argv[2] ?? 'public','jump-cut-punch-in');
fs.mkdirSync(target,{recursive:true});
fs.copyFileSync(path.join(source,'assets/sfx.wav'),path.join(target,'sfx.wav'));
console.log(target);
