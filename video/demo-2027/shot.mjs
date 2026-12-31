import {chromium} from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'fs';import {spawn} from 'child_process';
const S=JSON.parse(fs.readFileSync('s.json'));const mode=process.argv[2],arg=process.argv.slice(3);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--allow-file-access-from-files']});
const p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+process.cwd()+'/v.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
if(mode=='still'){for(const a of arg){const [s,t]=a.split('@');await p.evaluate(([s,t])=>draw(s,t),[s,+t]);await p.screenshot({path:`st-${s}-${t}.jpg`,type:'jpeg',quality:92})}}
else for(const [s,d] of S.filter(x=>arg.includes(x[0]))){const n=Math.round(d*30);const f=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=out_range=tv:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','16','-preset','medium','-r','30',`tmp-${s}.mp4`],{stdio:['pipe','inherit','inherit']});
 for(let i=0;i<n;i++){await p.evaluate(([s,t])=>draw(s,t),[s,i/30]);const buf=await p.screenshot({type:'jpeg',quality:92});if(!f.stdin.write(buf))await new Promise(r=>f.stdin.once('drain',r))}
 f.stdin.end();const code=await new Promise(r=>f.on('close',r));if(code)throw s;fs.renameSync(`tmp-${s}.mp4`,`sc-${s}.mp4`);console.log(s,n)}
await b.close();
