import asyncio, subprocess, time, json, sys
from playwright.async_api import async_playwright
APP=sys.argv[1]
SONGS=[('aria','/tmp/aria','/mnt/user-data/uploads/47382.mp4'),('beanie','/tmp/beanie','/mnt/user-data/uploads/7084bf34-Chezile_-_Beanie_Piano_Cover.mp4')]
srv=subprocess.Popen(['python3','-m','http.server','8897','-d',APP],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
def labs(D):
    N=json.load(open(D+'/notes.json'))['notes']; A=json.load(open(D+'/assign.json'))
    return [(i,a['f']) for i,(n,a) in enumerate(zip(N,A)) if a and a['d']<0.5 and a['m']>0.3 and a['side']==n['h']]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        P={}
        for nm,D,V in SONGS:
            pg=await (await b.new_context(viewport={'width':412,'height':915})).new_page()
            await pg.goto('http://localhost:8897/index.html'); await pg.wait_for_timeout(800)
            await pg.set_input_files('#file',V)
            for i in range(200):
                await pg.wait_for_timeout(500)
                if await pg.evaluate("window.__kt.S.notes.length>50 && document.getElementById('busy').style.display!=='flex'"): break
            await pg.wait_for_timeout(1500); P[nm]=(pg,labs(D))
        base=await P['aria'][0].evaluate("Object.assign({},window.__kt.FP)")
        async def ev(fp):
            r={}
            for nm,(pg,L) in P.items():
                hf=await pg.evaluate("(o)=>window.__kt.refinger(o)",fp); r[nm]=sum(1 for i,f in L if hf[i]==f)/len(L)
            return r
        start=dict(base); start.update(json.loads(sys.argv[2]) if len(sys.argv)>2 else {})
        r=await ev(start); best=start; bs=min(r.values())+sum(r.values()); print('Start',{k:round(v,3) for k,v in r.items()},flush=True)
        for rnd in range(2):
            for k in list(best.keys()):
                v0=best[k]
                cands=[0,1,2,3,4,5] if k in('seqW','keep','fig') else sorted(set([round(v0*m,3) for m in (0,0.5,0.75,1.5,2)]))
                for v in cands:
                    if v==v0: continue
                    t=dict(best); t[k]=v; r=await ev(t); s=min(r.values())+sum(r.values())
                    if s>bs+0.004: bs=s; best=t; print(' ',rnd,k,'=',v,{kk:round(vv,3) for kk,vv in r.items()},flush=True)
        r=await ev(best); print('Ende',{k:round(v,3) for k,v in r.items()}); json.dump(best,open('/tmp/aria/fp_joint.json','w')); print(best)
        await b.close()
asyncio.run(main()); srv.kill()
