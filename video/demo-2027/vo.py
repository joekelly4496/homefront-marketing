"""Voice track v2: one microphone, light cleanup, tone correction, continuous room sound."""
import sys,subprocess,json,numpy as np,scipy.io.wavfile as w
from scipy.signal import stft,istft,butter,sosfiltfilt
from scipy.ndimage import uniform_filter
SRC,OUT=sys.argv[1],sys.argv[2]; sr=48000
subprocess.run(['ffmpeg','-y','-v','error','-i',SRC,'-ar','48000','-c:a','pcm_f32le','in.wav'],check=True)
_,o=w.read('in.wav'); x=o[:,0].astype(float)            # left mic only: mixing both cancels the highs
D=[3.5,4.9,6.3,4.2,5.7,5,3.4,6.5,8.3]; T=round(sum(D),3)
seg=[(1.35,3.75),(4.38,8.40),(9.08,14.55),(15.5,18.88),(19.45,24.28),(24.88,26.95),(32.12,34.62),(35.36,40.94),(41.7,48.0)]
gaps=[(3.95,4.25),(8.5,8.95),(14.75,15.4),(19.0,19.35),(34.75,35.2)]
x=sosfiltfilt(butter(2,75,'hp',fs=sr,output='sos'),x)
N,H=2048,512
f,t,X=stft(x,sr,nperseg=N,noverlap=N-H); P=abs(X)**2
q=np.zeros(len(t),bool)
for a,b in gaps: q|=(t>a)&(t<b)
noise=P[:,q].mean(1,keepdims=True)
snr=np.maximum(uniform_filter(P,(5,5))/noise-1.5,0)       # smoothed, so no watery sound
g=np.maximum(snr/(snr+1),10**(-9/20)); g=uniform_filter(g,(5,3))   # never more than 9 dB off
Y=X*g
# tone: pull the average speech spectrum toward a normal close-mic voice, within limits
sp=np.zeros(len(t),bool)
for a,b in seg: sp|=(t>a)&(t<b)
L=10*np.log10((abs(Y[:,sp])**2).mean(1)+1e-20)
fc=np.array([80,125,200,315,500,800,1250,2000,3150,5000,8000,12000]); tgt=np.array([-3,2,3,2,1,-3,-8,-12,-15,-19,-22,-29.])
have=np.array([10*np.log10(np.mean(10**(L[(f>=c/1.26)&(f<=c*1.26)]/10))) for c in fc])
m=(fc>=315)&(fc<=2000); d=(tgt-have); d-=d[m].mean(); eq=np.clip(d*.75,-8,7)
print('tone correction',dict(zip(fc.tolist(),eq.round(1).tolist())))
Y*=10**(np.interp(np.log(np.maximum(f,20)),np.log(fc),eq)/20)[:,None]
_,y=istft(Y,sr,nperseg=N,noverlap=N-H); y=y[:len(x)]
# continuous room sound under everything
tone=None; cf=int(.06*sr); r=np.sqrt(np.linspace(0,1,cf))
parts=[y[int(a*sr):int(b*sr)] for a,b in gaps]; k=0; bed=parts[0].copy()
while len(bed)<T*sr+sr:
    k+=1; p=parts[k%5][::(1 if k%2 else -1)].copy(); bed[-cf:]=bed[-cf:]*r[::-1]+p[:cf]*r; bed=np.concatenate([bed,p[cf:]])
n=int(T*sr); out=bed[:n].copy(); s0=0
for i,(a,b) in enumerate(seg):
    at=int((s0+(.6 if i==0 else .4))*sr); s0+=D[i]
    pre=.08; post=min(.22,(s0-(at/sr+b-a))+.25) if i!=5 else .12
    if i==8: post=0
    A,B=int((a-pre)*sr),int((b+post)*sr); c=y[A:B]; e=np.ones(len(c)); u=int(.07*sr); ramp=np.sin(np.linspace(0,np.pi/2,u)); e[:u]=ramp; e[-2*u:]=np.cos(np.linspace(0,np.pi/2,2*u))
    p=at-int(pre*sr); q2=min(p+len(c),n); c,e=c[:q2-p],e[:q2-p]
    out[p:q2]=out[p:q2]*np.sqrt(1-e**2)+c*e
out[-int(.5*sr):]*=np.linspace(1,0,int(.5*sr))
w.write('mix.wav',sr,out.astype(np.float32))
ch='deesser=i=0.25:m=0.5:f=0.5,acompressor=threshold=-24dB:ratio=2:attack=15:release=200:knee=6'
def run(a,o_):
    r=subprocess.run(['ffmpeg','-y','-hide_banner','-i','mix.wav','-af',a,'-ar','48000',*o_],capture_output=True,text=True)
    if r.returncode: raise SystemExit(r.stderr[-900:])
    return r.stderr
e=run(ch+',ebur128',['-f','null','-']); I=float([l for l in e.splitlines() if l.strip().startswith('I:')][-1].split()[1])
run(f'{ch},volume={-16-I:.2f}dB,alimiter=limit=0.8:attack=4:release=80:level=0',['-c:a','pcm_s24le',OUT]); print('gain',round(-16-I,1))
