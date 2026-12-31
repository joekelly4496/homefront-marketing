import subprocess,json
import sys; F=sys.argv[1]  # the voice recording
D=[3.5,4.9,6.3,4.2,5.7,5,3.4,6.5,8.3]; T=round(sum(D),3)
seg=[(1.35,3.75),(4.38,8.40),(9.08,14.55),(15.5,18.88),(19.45,24.28),(24.88,26.95),(32.12,34.62),(35.36,40.94),(41.7,48.6)]
f="[0:a]pan=mono|c0=0.5*c0+0.5*c1,highpass=f=75,afftdn=nr=12:nf=-48,asplit=9"+''.join(f'[a{i}]' for i in range(9))+';'
t=0
for i,(a,b) in enumerate(seg):
    at=t+(.6 if i==0 else .4)
    f+=f"[a{i}]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st={b-a-.08:.3f}:d=0.08,adelay={int(at*1000)}[b{i}];"; t+=D[i]
f+=''.join(f'[b{i}]' for i in range(9))+f"amix=inputs=9:normalize=0,apad,atrim=0:{T},acompressor=threshold=-20dB:ratio=2.5:attack=8:release=160:makeup=2"
def run(ln,out):
    r=subprocess.run(['ffmpeg','-y','-hide_banner','-i',F,'-filter_complex',f+','+ln+'[o]','-map','[o]','-ar','48000',*out],capture_output=True,text=True)
    if r.returncode: raise SystemExit(r.stderr[-900:])
    return r.stderr
e=run('loudnorm=I=-16:TP=-1.5:LRA=9:print_format=json',['-f','null','-']); i=e.rindex('"input_i"'); j=json.loads(e[e.rindex('{',0,i):e.index('}',i)+1])
run(f"loudnorm=I=-16:TP=-1.5:LRA=9:linear=true:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}",['vo.wav']); print(T,j)
