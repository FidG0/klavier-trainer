import asyncio, subprocess, time, json, sys
from playwright.async_api import async_playwright
APP=sys.argv[1] if len(sys.argv)>1 else '/home/claude/kt-app'; OUT=sys.argv[2] if len(sys.argv)>2 else '/tmp/meas.json'
T0,T1=float(sys.argv[3]) if len(sys.argv)>3 else 0, float(sys.argv[4]) if len(sys.argv)>4 else 80
srv=subprocess.Popen(['python3','-m','http.server','8870','-d',APP],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        ctx=await b.new_context(viewport={'width':412,'height':915},device_scale_factor=1,is_mobile=True,has_touch=True)
        pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://localhost:8870/index.html'); await pg.wait_for_timeout(800)
        for _ in range(80):
            if await pg.evaluate("!document.getElementById('splash')"): break
            await pg.wait_for_timeout(100)
        await pg.evaluate("(function(){var o=document.getElementById('onb'); if(o&&!o.hidden){localStorage.setItem('kt:onb','1'); o.hidden=true;}})()")
        await pg.set_input_files('#file','/tmp/kt-beispiel/Beispiel - Praeludium C-Dur (Bach).m4a')
        await pg.wait_for_timeout(600)
        await pg.evaluate("(function(){var s=document.getElementById('isheet'); if(s&&!s.hidden) document.getElementById('igo').click();})()")
        for i in range(160):
            await pg.wait_for_timeout(500)
            if await pg.evaluate("window.__kt.S.notes.length>50 && document.getElementById('busy').style.display!=='flex'"): break
        await pg.evaluate("document.querySelector('video').pause(); window.__kt.set3d(1)"); await pg.wait_for_timeout(3000)
        res=await pg.evaluate("""(a)=>{const K=window.__kt, out=[]; window.__hd=[]; const dt=1/30;
          for(let t=a[0]; t<a[1]; t+=dt){ window.__hd.length=0; K.stepAt(t,dt); const v=K.vis;
            out.push({t:+t.toFixed(3), g:+(v.g||0).toFixed(2), sp:v.split?1:0, s:+(v.s||0).toFixed(3), w:+(v.w||0).toFixed(3), as:v.a?+(v.a.s||0).toFixed(3):0, aw:v.a?+(v.a.w||0).toFixed(3):0, bs:v.b?+(v.b.s||0).toFixed(3):0, bw:v.b?+(v.b.w||0).toFixed(3):0, h:window.__hd.map(x=>({hk:x.hk,f:x.f.map(q=>[q[0],q[1],q[3],q[7],Math.round(q[4]),Math.round(q[5]),q[8],q[11],q[2],Math.round(q[6])]),x:Math.round(x.x),rot:x.rot,mx:x.mx}))}); }
          return out;}""",[T0,T1])
        json.dump(res,open(OUT,'w')); print('frames',len(res),'errs',errs[:3])
        await b.close()
asyncio.run(main()); srv.kill()
