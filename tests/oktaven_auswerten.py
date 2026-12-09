import json, sys, collections
R=json.load(open(sys.argv[1]))
oct_frames=0; ok15=0; reached=0; bad=[]; wrongkey=0; presses=0
for r in R:
    for h in r['h']:
        f=h['f']; on=[(i,q[8]) for i,q in enumerate(f) if q[2] and q[8]]
        # wrong key: fingertip x far from its key x (screen px), only pressed fingers
        for i,q in enumerate(f):
            if q[2] and not q[6]:
                presses+=1
                if abs(q[4]-q[9])>0.45*max(1,abs(q[4]-q[9])) and abs(q[4]-q[9])>14: wrongkey+=1
        ps=sorted(set(p for _,p in on))
        if len(ps)==2 and ps[1]-ps[0]==12:
            oct_frames+=1
            lo,hi=ps; fl=[i for i,p in on if p==lo]; fh=[i for i,p in on if p==hi]
            want=(0,4) if h['hk']=='R' else (4,0)
            if fl and fh and fl[0]==want[0] and fh[0]==want[1]: ok15+=1
            else: bad.append((r['t'],h['hk'],fl,fh))
            if all(not f[i][6] for i,_ in on): reached+=1
print('Oktav-Bilder:',oct_frames,'| richtiger Fingersatz 1-5: %d (%.0f%%)'%(ok15,100*ok15/max(1,oct_frames)),'| beide Kuppen auf der Taste: %d (%.0f%%)'%(reached,100*reached/max(1,oct_frames)))
print('gedrückte Finger neben der Taste (>14 px):',wrongkey,'von',presses)
print('Beispiele falscher Fingersatz:',bad[:8])
