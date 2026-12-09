import mediapipe as mp, cv2, sys, numpy as np, json, time
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
N0=int(sys.argv[1]); N1=int(sys.argv[2]); OUT=sys.argv[3]
def mk(mode):
    return vision.HandLandmarker.create_from_options(vision.HandLandmarkerOptions(base_options=mpt.BaseOptions(model_asset_path='/home/claude/mp/hand_landmarker.task'),num_hands=2,min_hand_detection_confidence=0.2,min_hand_presence_confidence=0.2,min_tracking_confidence=0.3,running_mode=mode))
LV=mk(vision.RunningMode.VIDEO); LI=mk(vision.RunningMode.IMAGE)
cl=cv2.createCLAHE(2.0,(8,8))
cap=cv2.VideoCapture('/mnt/user-data/uploads/47382.mp4'); cap.set(cv2.CAP_PROP_POS_FRAMES,N0)
res={}; t0=time.time()
for k in range(N0,N1):
    r,f=cap.read()
    if not r: break
    g=cl.apply(cv2.cvtColor(f,cv2.COLOR_BGR2GRAY)); g3=np.ascontiguousarray(cv2.cvtColor(g,cv2.COLOR_GRAY2RGB)[250:720])
    out=LV.detect_for_video(mp.Image(image_format=mp.ImageFormat.SRGB,data=g3),int(k*1000/30))
    hands=[[(p.x*1280,250+p.y*470,p.z) for p in hl] for hl in out.hand_landmarks]
    if len(hands)<2:
        for x0,x1 in [(0,800),(480,1280)]:
            c=np.ascontiguousarray(cv2.resize(g3[:,x0:x1],None,fx=1.4,fy=1.4))
            o2=LI.detect(mp.Image(image_format=mp.ImageFormat.SRGB,data=c))
            for hl in o2.hand_landmarks:
                h=[(x0+p.x*(x1-x0),250+p.y*470,p.z) for p in hl]
                if all(abs(h[0][0]-q[0][0])>60 for q in hands): hands.append(h)
    res[k]=[[(round(a,1),round(b,1),round(c,3)) for a,b,c in h] for h in hands]
    if (k-N0)%300==0: print(k, round(time.time()-t0), len(hands), flush=True)
json.dump(res,open(OUT,'w'))
