import asyncio, subprocess, time, json, sys
from playwright.async_api import async_playwright
APP=sys.argv[1]; OUT=sys.argv[2]
srv=subprocess.Popen(['python3','-m','http.server','8884','-d',APP],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        ctx=await b.new_context(viewport={'width':412,'height':915},device_scale_factor=1,is_mobile=True,has_touch=True)
        pg=await ctx.new_page()
        await pg.goto('http://localhost:8884/index.html'); await pg.wait_for_timeout(800)
        await pg.set_input_files('#file','/mnt/user-data/uploads/47382.mp4')
        for i in range(160):
            await pg.wait_for_timeout(500)
            if await pg.evaluate("window.__kt.S.notes.length>50 && document.getElementById('busy').style.display!=='flex'"): break
        await pg.wait_for_timeout(1500)
        await pg.evaluate("document.getElementById('reanalyze').onclick()")
        await pg.wait_for_timeout(3000)
        for i in range(900):
            await pg.wait_for_timeout(1000)
            if await pg.evaluate("document.getElementById('busy').style.display!=='flex'"): break
        await pg.wait_for_timeout(1500)
        d=await pg.evaluate("""(()=>{const c=window.__ex&&window.__ex.c; const N=window.__kt.S.notes;
          return {white:(window.__ex&&window.__ex.whiteDropped)||0, sample:Object.keys(N[0]), notes:N.map(n=>({s:n.s,e:n.e,p:n.p,h:n.h,hf:n.hf,a:n.a,fe:n.fe,hx:n.hx,h0:n.h0,f:n.f,hb:(typeof n.hb==="number"?n.hb:null)})), cal:c?{W:c.W,H:c.H,kt:c.kt,kb:c.kb,y0:c.y0,y1:c.y1,bkY:c.bkY,keys:c.keys.map(k=>({m:k.m,x:k.x,b:k.b})),ww:c.ww}:null}})()""")
        json.dump(d,open(OUT,'w')); print('weiß entfernt',d.get('white'),d['sample'], len(d['notes']), d['cal'] and {k:d['cal'][k] for k in ['W','H','kt','kb','y0','y1','ww']})
        await b.close()
asyncio.run(main()); srv.kill()
