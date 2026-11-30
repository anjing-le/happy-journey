import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
// Run complete content navigation first, then the original save/mobile/history regression.
for (const script of ['qa-full.mjs','qa-smoke.mjs']) {
 const result=spawnSync(process.execPath,[fileURLToPath(new URL(script,import.meta.url))],{stdio:'inherit'});
 if(result.status!==0)process.exit(result.status??1);
}
