import asyncio, subprocess, time, json, sys
from playwright.async_api import async_playwright
APP=sys.argv[1]; T=float(sys.argv[2]) if len(sys.argv)>2 else 121.8
srv=subprocess.Popen(['python3','-m','http.server','8878','-d',APP],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
NN=['C','Cis','D','Dis','E','F','Fis','G','Gis','A','B','H']
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        ctx=await b.new_context(viewport={'width':393,'height':852},device_scale_factor=2,is_mobile=True,has_touch=True)
        pg=await ctx.new_page(); await pg.goto('http://localhost:8878/index.html'); await pg.wait_for_timeout(800)
        await pg.set_input_files('#file','/tmp/kt-beispiel/Beispiel - Praeludium C-Dur (Bach).m4a')
        for i in range(160):
            await pg.wait_for_timeout(500)
            if await pg.evaluate("window.__kt.S.notes.length>50 && document.getElementById('busy').style.display!=='flex'"): break
        await pg.evaluate("document.querySelector('video').pause()")
        res=await pg.evaluate("""(T)=>{const K=window.__kt; for(let t=T-2;t<T;t+=1/60) K.stepAt(t,1/60); window.__hd=[]; K.stepAt(T,1/60); const out=window.__hd.map(x=>({hk:x.hk,f:x.f.map(q=>({p:q[2],on:q[3],r:q[7],miss:q[8],tipx:Math.round(q[4]),keyx:Math.round(q[6])}))})); window.__hd=null; return out;}""",T)
        FN=['Daumen','Zeigefinger','Mittelfinger','Ringfinger','kleiner Finger']
        for h in res:
            for i,f in enumerate(h['f']):
                if f['on']: print(h['hk'], FN[i], '->', NN[f['p']%12]+str(f['p']//12-1), 'Abstand zur Tastenmitte', f['tipx']-f['keyx'],'px', 'trifft' if not f['miss'] else 'VERFEHLT')
        await b.close()
asyncio.run(main()); srv.kill()
