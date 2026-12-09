import asyncio, subprocess, time, json, sys
from playwright.async_api import async_playwright
APP=sys.argv[1]
SONGS=[('aria','aria-math.json','/mnt/user-data/uploads/47382.mp4'),('beanie','beanie.json','/mnt/user-data/uploads/7084bf34-Chezile_-_Beanie_Piano_Cover.mp4')]
srv=subprocess.Popen(['python3','-m','http.server','8909','-d',APP],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        P={}
        for nm,F,V in SONGS:
            pg=await (await b.new_context(viewport={'width':412,'height':915})).new_page()
            await pg.goto('http://localhost:8909/index.html'); await pg.wait_for_timeout(800)
            await pg.set_input_files('#file',V)
            for i in range(200):
                await pg.wait_for_timeout(500)
                if await pg.evaluate("window.__kt.S.notes.length>50 && document.getElementById('busy').style.display!=='flex'"): break
            await pg.wait_for_timeout(3500)
            N=await pg.evaluate("(()=>{window.__kt.S.notes.forEach(n=>{delete n.fv;}); return window.__kt.S.notes.map(n=>[n.s,n.p])})()")
            T=json.load(open(APP+'/fingers/'+F))['notes']; lab=[]
            for q in T:
                m=[i for i,n in enumerate(N) if n[1]==q[1] and abs(n[0]-q[0])<0.03]
                if m: lab.append((m[0],q[2]))
            P[nm]=(pg,lab)
        base=await P['aria'][0].evaluate("Object.assign({},window.__kt.FP)"); base['vid']=0
        async def ev(fp):
            r={}
            for nm,(pg,L) in P.items():
                hf=await pg.evaluate("(o)=>window.__kt.refinger(o)",fp); r[nm]=sum(1 for i,f in L if hf[i]==f)/len(L)
            return r
        r=await ev(base); best=dict(base); bs=min(r.values())+sum(r.values()); print('Start',{k:round(v,3) for k,v in r.items()},flush=True)
        for rnd in range(2):
            for k in [k for k in best if k not in ('vid',)]:
                v0=best[k]
                cands=[0,1,2,3,4,5] if k in('seqW','keep','fig') else sorted(set([round(v0*m,3) for m in (0,0.5,0.75,1.5,2)]+([0.5,1] if v0==0 else [])))
                for v in cands:
                    if v==v0: continue
                    t=dict(best); t[k]=v; r=await ev(t); s=min(r.values())+sum(r.values())
                    if s>bs+0.004: bs=s; best=t; print(' ',rnd,k,'=',v,{kk:round(vv,3) for kk,vv in r.items()},flush=True)
        r=await ev(best); print('Ende',{k:round(v,3) for k,v in r.items()}); json.dump(best,open('/tmp/aria/fp_joint2.json','w')); print(best)
        await b.close()
asyncio.run(main()); srv.kill()
