// Pakai: node check-bones.mjs karakter/karakter.glb karakter/idle.glb karakter/running.glb
// Membandingkan nama tulang karakter dengan node yang dianimasikan di tiap klip. Tanpa dependensi.
import {readFileSync} from 'node:fs';
const norm=n=>String(n||'').replace(/[\s\[\].:\/]/g,'');   // sama seperti sanitasi nama node three.js
function json(f){const b=readFileSync(f);if(b.readUInt32LE(0)!==0x46546c67)throw new Error(f+' bukan GLB');const len=b.readUInt32LE(12);return JSON.parse(b.slice(20,20+len).toString('utf8'))}
function bones(j){const s=new Set();(j.skins||[]).forEach(k=>k.joints.forEach(i=>s.add(norm(j.nodes[i].name))));return s}
function animated(j){const s=new Set();(j.animations||[]).forEach(a=>a.channels.forEach(c=>{const n=j.nodes[c.target.node];if(n)s.add(norm(n.name))}));return s}
const [charF,...clips]=process.argv.slice(2);if(!charF){console.log('Pemakaian: node check-bones.mjs karakter.glb idle.glb running.glb');process.exit(1)}
const cj=json(charF),B=bones(cj);console.log(`${charF}: ${B.size} tulang, ${(cj.animations||[]).length} klip, ${cj.nodes.length} node`);
const prefix=n=>[...n][0]?.match(/^(mixamorig|Armature|Bip\d*)/i)?.[0]||'';console.log('  awalan nama tulang:',prefix(B)||'(tidak dikenali)');
for(const f of [charF,...clips]){const j=json(f),A=animated(j);if(!A.size){console.log(`${f}: tidak ada animasi`);continue}
 const miss=[...A].filter(n=>!B.has(n)&&!cj.nodes.some(x=>norm(x.name)===n)),ok=A.size-miss.length;
 console.log(`${f}: ${A.size} node dianimasikan, ${ok} cocok, ${miss.length} TIDAK cocok`+(miss.length?`\n   contoh: ${miss.slice(0,8).join(', ')}${miss.length>8?' …':''}`:''));
 const bad=[...B].filter(n=>!A.has(n));if(f!==charF)console.log(`   tulang karakter tanpa animasi di klip ini: ${bad.length}`)}
