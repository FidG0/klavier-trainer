import json,sys
for fn in sys.argv[1:]:
    R=json.load(open(fn)); n=bad=close=0
    for r in R:
        for h in r['h']:
            f=h['f']; s=1 if h['hk']=='R' else -1
            for j in range(1,4):
                n+=1; d=(f[j+1][4]-f[j][4])*s
                if d<0: bad+=1
                elif d<6: close+=1
    print(fn, 'Fingerpaare', n, 'überkreuzt', bad, '(%.2f%%)'%(100*bad/n), 'fast berührt', close)
