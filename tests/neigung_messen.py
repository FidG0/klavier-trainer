import asyncio, subprocess, time, json, sys
from playwright.async_api import async_playwright
APP=sys.argv[1]; T0=float(sys.argv[2]); T1=float(sys.argv[3])
srv=subprocess.Popen(['python3','-m','http.server','8881','-d',APP],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        ctx=await b.new_context(viewport={'width':412,'height':915},device_scale_factor=1,is_mobile=True,has_touch=True)
        pg=await ctx.new_page()
        await pg.goto('http://localhost:8881/index.html'); await pg.wait_for_timeout(800)
        await pg.set_input_files('#file','/tmp/kt-beispiel/Beispiel - Praeludium C-Dur (Bach).m4a')
        for i in range(160):
            await pg.wait_for_timeout(500)
            if await pg.evaluate("window.__kt.S.notes.length>50 && document.getElementById('busy').style.display!=='flex'"): break
        await pg.evaluate("document.querySelector('video').pause()")
        await pg.evaluate("(T)=>new Promise(r=>{const v=document.querySelector('video');v.currentTime=T;v.addEventListener('seeked',()=>r(),{once:true});})",T0)
        R=await pg.evaluate("([T0,T1])=>{const K=window.__kt; window.__hd=[]; const out=[]; for(let t=T0;t<T1;t+=1/60){window.__hd=[]; K.stepAt(t,1/60); window.__hd.forEach(d=>out.push([d.t,d.hk,d.rot])); } window.__hd=null; return out;}",[T0,T1])
        json.dump(R,open('/tmp/tilt.json','w'))
        await b.close()
asyncio.run(main()); srv.kill()
import math
for hk in 'LR':
    a=[r[2] for r in R if r[1]==hk] if False else None
