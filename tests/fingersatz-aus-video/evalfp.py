import asyncio, subprocess, time, json, sys
from playwright.async_api import async_playwright
APP=sys.argv[1]; TRIALS=json.loads(sys.argv[2])
N=json.load(open('/tmp/aria/notes.json'))['notes']; A=json.load(open('/tmp/aria/assign.json'))
LAB=[(i,a['f'],n['s'],n['h']) for i,(n,a) in enumerate(zip(N,A)) if a and a['d']<0.5 and a['m']>0.3 and a['side']==n['h']]
srv=subprocess.Popen(['python3','-m','http.server','8886','-d',APP],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
def sc(hf,f):
    L=[x for x in LAB if f(x)]; return sum(1 for x in L if hf[x[0]]==x[1])/len(L)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await (await b.new_context(viewport={'width':412,'height':915})).new_page()
        await pg.goto('http://localhost:8886/index.html'); await pg.wait_for_timeout(800)
        await pg.set_input_files('#file','/mnt/user-data/uploads/47382.mp4')
        for i in range(160):
            await pg.wait_for_timeout(500)
            if await pg.evaluate("window.__kt.S.notes.length>50 && document.getElementById('busy').style.display!=='flex'"): break
        await pg.wait_for_timeout(1500)
        base=await pg.evaluate("Object.assign({},window.__kt.FP)")
        for t in TRIALS:
            o=dict(base); o.update(t); hf=await pg.evaluate("(o)=>window.__kt.refinger(o)",o)
            print(json.dumps(t), 'Teil1 %.3f Teil2 %.3f | L %.3f R %.3f | gesamt %.3f'%(sc(hf,lambda x:x[2]<86),sc(hf,lambda x:x[2]>=86),sc(hf,lambda x:x[3]=='L'),sc(hf,lambda x:x[3]=='R'),sc(hf,lambda x:True)), flush=True)
        await b.close()
asyncio.run(main()); srv.kill()
