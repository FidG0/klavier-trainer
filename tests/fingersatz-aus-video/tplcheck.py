import asyncio, subprocess, time, json, sys
from playwright.async_api import async_playwright
APP=sys.argv[1]; D=sys.argv[2]; V=sys.argv[3]
N=json.load(open(D+'/notes.json'))['notes']; A=json.load(open(D+'/assign.json'))
LAB=[(i,a['f']) for i,(n,a) in enumerate(zip(N,A)) if a and a['d']<0.5 and a['m']>0.3 and a['side']==n['h']]
srv=subprocess.Popen(['python3','-m','http.server','8898','-d',APP],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await (await b.new_context(viewport={'width':412,'height':915})).new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://localhost:8898/index.html'); await pg.wait_for_timeout(800)
        await pg.set_input_files('#file',V)
        for i in range(200):
            await pg.wait_for_timeout(500)
            if await pg.evaluate("window.__kt.S.notes.length>50 && document.getElementById('busy').style.display!=='flex'"): break
        await pg.wait_for_timeout(3000)
        r=await pg.evaluate("(()=>{const S=window.__kt.S; window.__kt.plans(); return {fv:S.notes.filter(n=>n.fv).length, name:S.fvName||null, hf:S.notes.map(n=>n.hf||0), toast:document.getElementById('toast').textContent}})()")
        print('Vorlage:',r['name'],'| Töne mit Vorgabe:',r['fv'],'| Meldung:',r['toast'])
        print('Übereinstimmung mit Video: %.3f'%(sum(1 for i,f in LAB if r['hf'][i]==f)/len(LAB)), 'errs',errs[:2])
        await b.close()
asyncio.run(main()); srv.kill()
