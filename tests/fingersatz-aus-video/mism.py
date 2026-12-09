import asyncio, subprocess, time, json, sys
from playwright.async_api import async_playwright
APP,V,FILE=sys.argv[1],sys.argv[2],sys.argv[3]; VIDS=json.loads(sys.argv[4])
T=json.load(open(APP+'/fingers/'+FILE))['notes']
NM=['C','Cis','D','Dis','E','F','Fis','G','Gis','A','B','H']; nm=lambda p: NM[p%12]+str(p//12-1)
srv=subprocess.Popen(['python3','-m','http.server','8906','-d',APP],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await (await b.new_context(viewport={'width':412,'height':915})).new_page()
        await pg.goto('http://localhost:8906/index.html'); await pg.wait_for_timeout(800)
        await pg.set_input_files('#file',V)
        for i in range(200):
            await pg.wait_for_timeout(500)
            if await pg.evaluate("window.__kt.S.notes.length>50 && document.getElementById('busy').style.display!=='flex'"): break
        await pg.wait_for_timeout(3500)
        for vid in VIDS:
            N=await pg.evaluate("(v)=>{const hf=window.__kt.refinger({vid:v}); return window.__kt.S.notes.map((n,i)=>[n.s,n.p,n.h,hf[i],n.fv||0,n.gl?1:0])}",vid)
            bad=[]
            for q in T:
                m=[n for n in N if n[1]==q[1] and abs(n[0]-q[0])<0.03]
                if m and m[0][3]!=q[2]: bad.append(m[0])
            print('vid',vid,'abweichend',len(bad),'von',len(T))
            if vid==VIDS[0]:
                for x in bad[:40]:
                    ch=[(nm(n[1]),n[3],n[4]) for n in N if n[2]==x[2] and abs(n[0]-x[0])<0.06]
                    print('  %.2f %s %s App:%d Vorlage:%d  Griff:%s'%(x[0],nm(x[1]),x[2],x[3],x[4],ch))
        await b.close()
asyncio.run(main()); srv.kill()
