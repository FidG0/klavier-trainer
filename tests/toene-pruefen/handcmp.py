import asyncio, subprocess, time, json, sys
from playwright.async_api import async_playwright
V,SID=sys.argv[1],sys.argv[2]
s=open('/home/claude/kt-app/songs.js').read(); L=json.loads(s[s.index('['):s.rindex(']')+1]); T=[x for x in L if x['id']==SID][0]['n']
srv=subprocess.Popen(['python3','-m','http.server','8910','-d','/home/claude/kt-app'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await (await b.new_context(viewport={'width':412,'height':915})).new_page()
        await pg.goto('http://localhost:8910/index.html'); await pg.wait_for_timeout(800)
        await pg.set_input_files('#file',V)
        for i in range(200):
            await pg.wait_for_timeout(500)
            if await pg.evaluate("window.__kt.S.notes.length>50 && document.getElementById('busy').style.display!=='flex'"): break
        await pg.wait_for_timeout(2500)
        N=await pg.evaluate("window.__kt.S.notes.map(n=>[n.s,n.p,n.h])")
        diff=[]
        for t in T:
            m=[n for n in N if n[1]==t[2] and abs(n[0]-t[0])<0.01]
            if m and m[0][2]!=t[3]: diff.append((round(t[0],2),t[2],'Liste',t[3],'App',m[0][2]))
        print('Töne',len(N),'| App teilt anders ein als Liste:',len(diff),diff[:20])
        await b.close()
asyncio.run(main()); srv.kill()
