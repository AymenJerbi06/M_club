"""
The site's films: short silent loops cut from the club's own videos.

    python3 scripts/films.py              cuts them all again
    python3 scripts/films.py pool-l tea   cuts only these

Needs ffmpeg. Reads public/optimized, writes public/film/<name>.mp4 and its first picture <name>.webp.
A name ending in -l is for computers (1280x720), -p for the first screen of phones (720x1280), the others are cards (540x960).
Each cut is: (video, start in seconds, length, region to keep or None, focus from left 0..1, focus from top 0..1).
"""
import os, subprocess, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public")
OUT = os.path.join(ROOT, "film", "")
SOURCES = {
    "ems-imotion-training": "54425a496aa088da4c2c-desktop.mp4",
    "event-breast-cancer": "b25de4431dceeebc3b5e-desktop.mp4",
    "event-decathlon-collaboration": "f71b70832ba00e9f89d8-desktop.mp4",
    "health-journey-video": "101b86c8edc5c0438007-desktop.mp4",
    "impression-ali-maaloul-training": "72a8c71d1b2a8e479e2c-desktop.mp4",
    "impression-family": "37c9f0cf963ebe08cf98-desktop.mp4",
    "impression-kids-summer-camp": "f5ae00954639164bf50a-desktop.mp4",
    "impression-kids-swimming-lessons": "764d17071ff5c92ff309-desktop.mp4",
    "join-club-preview": "79262054529b0a51da4e-desktop.mp4",
    "page-aqua-class": "ab465ccd8ecc57cfaf12-desktop.mp4",
    "page-aqua-gym-class": "f9a43136d23a84ac0270-desktop.mp4",
    "page-aqua-gym-session": "451a03c89e0837d90143-desktop.mp4",
    "page-basketball": "ada2ec71a0d7c77a7119-desktop.mp4",
    "page-boxing-class": "e9641cc9392cb7bf8035-desktop.mp4",
    "page-cardio-mixte": "3213cb6803ca78c20cd0-desktop.mp4",
    "page-circuit-training": "32cfa80b08d3bb111e58-desktop.mp4",
    "page-crossfit-workout": "6a66c6d3f8eb7bac5553-desktop.mp4",
    "page-ems-demo": "de03acd339d5df1a4c9c-desktop.mp4",
    "page-kids-gymnastics-class": "99ea2709b235ba402b39-desktop.mp4",
    "page-kids-karate": "f9a486fa24914bf95724-desktop.mp4",
    "page-military-cardio": "92bf5603d8a3e00cb308-desktop.mp4",
    "page-spa-hammem": "d6abf8b62c481cfdeaaf-desktop.mp4",
    "page-swimming-lessons-adults": "aa2c6280ff64f1b6524b-desktop.mp4",
    "page-volleyball": "3f2f73139fda2ce671dc-desktop.mp4",
    "page-watfit-class": "6df4873306f750cad654-desktop.mp4",
    "page-women-dance": "174808884bd20ca51636-desktop.mp4",
    "page-yoga-session": "026f393c5b43ae362b06-desktop.mp4",
    "strength-training-media": "9874a638a93853a21687-desktop.mp4",
}
M = {k: os.path.join(ROOT, "optimized", v) for k, v in SOURCES.items()}
os.makedirs(OUT, exist_ok=True)
S={'L':(1280,720),'P':(720,1280),'C':(540,960)}
JOIN=(0,76,1190,644); CAR=(0,0,1180,664); SQ=(0,420,1080,1496); GYMN=(0,112,1914,968); BAND=(0,658,980,1258); CAMP=(0,122,1740,962); FAM=(0,30,1175,690); KAR=(0,90,660,1280)
# name: (size, [(source, start, seconds, region or None, horizontal focus 0..1, vertical focus 0..1)])
F={
 'gym-l':('L',[('page-ems-demo',29.0,2.0,None,.5,.4),('page-ems-demo',53.5,2.2,None,.5,.5),('page-ems-demo',48.0,2.2,None,.5,.5),('page-ems-demo',56.0,1.8,None,.5,.6)]),
 'gym-p':('P',[('page-circuit-training',9.2,2.1,None,.5,.5),('page-circuit-training',18.6,2.1,None,.5,.5),('page-circuit-training',47.8,2.1,None,.5,.5),('page-circuit-training',12.1,1.9,None,.5,.5)]),
 'pool-l':('L',[('impression-family',121.6,2.4,FAM,.5,.5),('page-aqua-gym-session',.2,2.1,SQ,.5,.5),('impression-family',125.7,2.2,FAM,.5,.6),('page-aqua-gym-session',16.4,1.9,SQ,.5,.4)]),
 'pool-p':('P',[('page-aqua-gym-class',23.6,3.6,None,.5,.5),('page-swimming-lessons-adults',11.6,2.2,None,.5,.5),('page-aqua-gym-class',9.2,2.0,None,.5,.5)]),
 'hammam-l':('L',[('join-club-preview',85.7,3.6,JOIN,.5,.5),('join-club-preview',92.1,2.2,JOIN,.5,.5),('impression-family',145.6,2.4,FAM,.5,.5)]),
 'hammam-p':('P',[('page-spa-hammem',17.6,4.4,None,.5,.5),('page-spa-hammem',4.7,1.9,None,.5,.5),('page-spa-hammem',25.0,2.2,None,.5,.5)]),
 'classes-l':('L',[('page-cardio-mixte',11.4,2.1,CAR,.5,.5),('page-cardio-mixte',19.2,2.0,CAR,.5,.5),('page-cardio-mixte',30.8,2.6,CAR,.5,.5),('page-cardio-mixte',3.2,1.7,CAR,.5,.5)]),
 'classes-p':('P',[('health-journey-video',28.4,2.6,None,.5,.5),('page-crossfit-workout',14.2,2.0,(0,70,1040,1916),.5,.5),('strength-training-media',49.8,2.0,None,.5,.5),('page-crossfit-workout',2.4,1.8,(0,70,1040,1916),.5,.5)]),
 'coaching-l':('L',[('page-ems-demo',16.2,2.2,None,.5,.5),('page-ems-demo',22.6,1.9,None,.5,.5),('page-ems-demo',41.4,1.9,None,.5,.5),('page-ems-demo',27.4,1.5,None,.5,.4)]),
 'coaching-p':('P',[('ems-imotion-training',8.6,2.4,None,.5,.5),('ems-imotion-training',23.4,2.2,None,.5,.5),('ems-imotion-training',4.4,1.9,None,.5,.5),('ems-imotion-training',33.0,1.8,None,.5,.5)]),
 'kids-l':('L',[('page-kids-gymnastics-class',26.0,2.8,GYMN,.5,.5),('page-kids-gymnastics-class',20.4,3.0,GYMN,.5,.5),('page-kids-gymnastics-class',57.0,2.2,GYMN,.5,.5)]),
 'kids-p':('P',[('page-kids-karate',20.6,2.8,KAR,.5,1),('page-kids-karate',15.2,2.1,KAR,.5,1),('page-kids-karate',11.0,1.5,KAR,.5,1)]),
 'sports-l':('L',[('page-boxing-class',33.0,2.5,CAR,.5,.5),('page-boxing-class',25.6,2.2,CAR,.5,.5),('page-boxing-class',40.0,1.7,CAR,.5,.5),('page-boxing-class',42.0,1.6,CAR,.5,.5)]),
 'sports-p':('P',[('page-military-cardio',4.4,2.2,None,.5,.5),('page-military-cardio',9.2,2.0,None,.5,.5),('page-military-cardio',11.8,2.0,None,.5,.5),('page-military-cardio',16.6,1.7,None,.5,.5)]),
 'cantine-l':('L',[('join-club-preview',101.2,3.0,JOIN,.5,.5),('impression-family',168.0,2.2,FAM,.5,.5),('impression-family',172.0,2.4,FAM,.4,.5)]),
 'cantine-p':('P',[('impression-family',168.0,2.6,FAM,.42,.5),('impression-family',172.0,2.6,FAM,.45,.5),('join-club-preview',101.4,2.6,JOIN,.62,.5)]),
 'aquagym':('C',[('page-aqua-class',15.6,2.6,None,.5,.5),('page-aqua-class',11.3,1.8,None,.5,.5)]),
 'watfit':('C',[('page-watfit-class',2.1,2.4,(0,0,1000,1778),.3,0),('page-watfit-class',46.6,1.8,None,.5,.5)]),
 'swim':('C',[('page-swimming-lessons-adults',7.2,2.3,None,.5,.5),('page-swimming-lessons-adults',16.6,2.4,None,.5,.5)]),
 'dance':('C',[('page-women-dance',21.4,2.3,BAND,.5,.5),('page-women-dance',5.0,2.1,BAND,.3,.5),('page-women-dance',14.8,2.2,BAND,.5,.5)]),
 'yoga':('C',[('page-yoga-session',10.5,2.4,None,.5,.5),('page-yoga-session',18.3,2.1,None,.5,.5)]),
 'boxing':('C',[('page-boxing-class',40.0,1.7,CAR,.3,.5),('page-boxing-class',25.6,2.1,CAR,.35,.5),('page-boxing-class',33.0,2.0,CAR,.42,.5)]),
 'basket':('C',[('page-basketball',4.6,2.8,None,.5,.5),('page-basketball',9.6,2.6,None,.5,.5)]),
 'volley':('C',[('page-volleyball',36.2,2.6,None,.5,.5),('page-volleyball',8.0,2.4,None,.5,.5)]),
 'crossfit':('C',[('strength-training-media',11.8,2.2,None,.5,.5),('strength-training-media',47.6,2.2,None,.5,.5)]),
 'gymkids':('C',[('page-kids-gymnastics-class',26.0,2.6,GYMN,.62,.5),('page-kids-gymnastics-class',20.6,2.6,GYMN,.45,.5)]),
 'camp':('C',[('impression-kids-summer-camp',12.3,2.0,CAMP,.6,.5),('impression-kids-summer-camp',21.0,2.2,CAMP,.5,.5),('impression-kids-summer-camp',33.4,1.9,CAMP,.7,.5)]),
 'kidswim':('C',[('impression-kids-swimming-lessons',.3,4.2,None,.5,.5)]),
 'decathlon':('C',[('event-decathlon-collaboration',14.6,2.0,(0,658,1080,1258),.5,.5),('event-decathlon-collaboration',65.7,1.7,(0,658,1080,1258),.5,.5),('event-decathlon-collaboration',89.4,1.9,(0,658,1080,1258),.5,.5),('event-decathlon-collaboration',94.0,2.2,(0,658,1080,1258),.5,.5)]),
 'maaloul':('C',[('impression-ali-maaloul-training',9.7,1.9,None,.5,.5),('impression-ali-maaloul-training',12.1,2.6,None,.5,.5)]),
 'rose':('C',[('event-breast-cancer',35.9,2.6,None,.5,.5),('event-breast-cancer',29.2,2.2,None,.5,.5)]),
 'family':('C',[('impression-family',50.6,2.1,FAM,.45,.5),('impression-family',75.6,2.1,FAM,.45,.5),('impression-family',4.5,2.1,FAM,.6,.5)]),
 'massage':('C',[('impression-family',145.6,4.6,FAM,.45,.5)]),
 'steam':('C',[('page-spa-hammem',18.5,4.1,None,.5,.5)]),
 'soap':('C',[('page-spa-hammem',28.2,2.5,None,.5,.5),('page-spa-hammem',25.1,2.3,None,.5,.5)]),
 'lounge':('C',[('page-spa-hammem',6.95,1.15,None,.5,.5),('page-spa-hammem',1.2,2.6,None,.5,.5)]),
 'free-l':('L',[('page-circuit-training',9.2,2.1,None,.5,.62),('page-circuit-training',19.4,1.6,None,.5,.36),('page-circuit-training',47.8,2.1,None,.5,.55)]),
 'cross-l':('L',[('strength-training-media',11.8,2.2,None,.5,.42),('strength-training-media',47.6,2.2,None,.5,.5),('strength-training-media',49.8,2.0,None,.5,.5)]),
 'out-l':('L',[('page-military-cardio',4.4,2.2,None,.5,.42),('page-military-cardio',9.2,1.4,None,.5,.3),('page-military-cardio',12.0,1.5,None,.5,.36)]),
 'func-l':('L',[('page-ems-demo',37.9,3.0,None,.5,.5),('page-ems-demo',45.8,1.6,None,.5,.5),('page-ems-demo',56.0,1.6,None,.5,.6)]),
 'dance-l':('L',[('page-women-dance',21.4,2.3,BAND,.5,.4),('page-women-dance',5.0,2.1,BAND,.5,.4),('page-women-dance',14.8,2.2,BAND,.5,.4)]),
 'yoga-l':('L',[('page-yoga-session',10.5,2.4,None,.5,.6),('page-yoga-session',18.3,2.1,None,.5,.5)]),
 'tea':('C',[('page-spa-hammem',46.8,3.8,None,.5,.5)]),
}
def make(n):
    k,seg=F[n]; W,H=S[k]; inp=[]; fl=[]; r=W/H
    for i,(s,t,d,reg,fx,fy) in enumerate(seg):
        p=M[s]; w,h=map(int,subprocess.run(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=width,height','-of','csv=p=0',p],capture_output=True,text=True).stdout.strip().split(',')[:2]); x0,y0,x1,y1=reg or (0,0,w,h); rw,rh=x1-x0,y1-y0
        cw,ch=(rw,rw/r) if rw/rh<r else (rh*r,rh); cx,cy=x0+(rw-cw)*fx,y0+(rh-ch)*fy; inp+=['-ss',str(t),'-t',str(d),'-i',p]
        fl.append(f'[{i}:v]crop={int(cw)//2*2}:{int(ch)//2*2}:{int(cx)}:{int(cy)},scale={W}:{H}:flags=lanczos,'+('cas=0.35,' if cw<W*.95 else '')+f'eq=contrast=1.04:saturation=1.05,fps=25,setsar=1,setpts=PTS-STARTPTS[v{i}]')
    fl.append(''.join(f'[v{i}]' for i in range(len(seg)))+f'concat=n={len(seg)}:v=1:a=0,format=yuv420p[o]'); crf={'L':27,'P':28,'C':28}[k]+{'pool-l':7,'pool-p':4,'swim':6,'sports-l':2,'watfit':2,'aquagym':1,'crossfit':1,'kidswim':3,'kids-p':2}.get(n,0)
    q=subprocess.run(['ffmpeg','-v','error','-y',*inp,'-filter_complex',';'.join(fl),'-map','[o]','-an','-c:v','libx264','-preset','slow','-crf',str(crf),'-profile:v','high','-movflags','+faststart',OUT+n+'.tmp.mp4'],capture_output=True,text=True)
    if q.returncode: print(n,'FAILED',q.stderr[-300:]); return
    os.replace(OUT+n+'.tmp.mp4',OUT+n+'.mp4'); subprocess.run(['ffmpeg','-v','error','-y','-i',OUT+n+'.mp4','-frames:v','1','-c:v','libwebp','-quality','74',OUT+n+'.webp']); print(n,W,H,round(os.path.getsize(OUT+n+'.mp4')/1e6,2),'MB',flush=True)
for n in (sys.argv[1:] or list(F)): make(n)
