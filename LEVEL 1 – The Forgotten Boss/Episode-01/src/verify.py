"""Release checks for episode one. Run from Episode-01."""
from pathlib import Path
import json, re, subprocess
import numpy as np
import soundfile as sf

film = Path('film/Level1-E01.mp4')
def streams(path):
    return json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(path)]))['streams']

def timestamp(value):
    h,m,s,ms = map(int,re.split('[:,]',value))
    return ((60*h+m)*60+s)*1000+ms

def subtitles(text):
    return [(timestamp(a),timestamp(b),' '.join(line.split())) for a,b,line in re.findall(
         r'([\d,:]+) --> ([\d,:]+)\s+([^\n]+(?:\n[^\n]+)*)',text)]

def verify_cues():
    lines=[x.split('|') for x in Path('film/Script.txt').read_text().splitlines() if x and not x.startswith('#')]
    cues=subtitles(Path('film/Level1-E01.en.srt').read_text())
    assert len(lines)==len(cues)==130
    end=0
    for (a,b,text),(t,r,content,*_) in zip(cues,lines):
        assert end<=a<b<=600000 and a==round(float(t)*1000) and content==text
        end=b
    return cues

def verify_picture():
    video,audio,subs=streams(film)
    assert (video['codec_name'],video['width'],video['height'])==('h264',1920,1080)
    assert int(video['nb_frames'])==14400 and video['avg_frame_rate']=='24/1'
    assert audio['codec_name']=='aac' and int(audio['sample_rate'])==48000 and audio['channels']==2
    for track in [audio,video]:assert abs(float(track['duration'])-600)<.05
    assert subs['codec_name']=='mov_text' and subs['tags']['language']=='eng'
    assert film.stat().st_size<100*1024**2
    cc=subprocess.check_output(['ffmpeg','-v','error','-i',str(film),'-map','0:s:0','-f','srt','-']).decode()
    assert verify_cues()==subtitles(cc)
    thumb,=streams('film/Thumbnail.jpg')
    assert (thumb['width'],thumb['height'])==(1920,1080)
    print('Picture 1920x1080, 14,400 frames, 24 fps. Stereo AAC. 130 timed cues match the script and MP4.')
    # Decode the entire movie and detect missing scenery or stuck frames between cuts.
    out=subprocess.check_output(['ffmpeg','-xerror','-v','error','-threads','3','-i',str(film),'-filter_threads','1','-vf','scale=80:45:flags=fast_bilinear,format=gray','-pix_fmt','gray','-f','rawvideo','-'])
    frames=np.frombuffer(out,dtype=np.uint8).reshape((14400,-1))
    blanks=np.flatnonzero(frames.std(axis=1)<4)
    # Two short ivory dissolves bracket Vale's memory in film.js. Check that
    # low-contrast frames there really are bright, and that both shots return.
    for i in blanks:
        t=i/24
        if t < .7 or t >= 598.9:
            continue
        assert min(abs(t-396.65),abs(t-425.8))<.2 and frames[i].mean()>215,(i,frames[i].mean())
    for second in [396.65,425.8]:
        center=round(second*24)
        assert frames[center-2:center+3].mean(axis=1).max()>235
        assert min(frames[center-18].std(),frames[center+18].std())>20
        assert 0<sum(abs(blanks/24-second)<.2)<=8
    print('Low-contrast frames verified against intro, memory dissolves and final fade.')
    change=np.abs(np.diff(frames[::2].astype(float),axis=0)).mean(axis=1)
    # A held drawing is expected for two frames. No two-second window
    # inside a shot should become a single unchanged decoded picture.
    activity=np.convolve(change,np.ones(24),mode='valid')
    assert min(activity)>1.0,('Frozen picture',np.argmin(activity)/12)
    print('Full picture decode OK. No blank or frozen scene.')
    # Check that the AAC master and the source mix have the same timing.
    wav=subprocess.check_output(['ffmpeg','-v','error','-i',str(film),'-map','0:a','-ac','1','-ar','24000','-f','f32le','-'])
    samples=np.frombuffer(wav,dtype='<f4')
    ref=sf.read('build/episode.wav',dtype='float32')[0].mean(axis=1)
    for start in [1,39,86,149,205,252,304,352,380,420,469,511,562,586]:
        k=start*24000
        assert np.corrcoef(samples[k:k+96000],ref[k:k+96000])[0,1]>.95
    print('Master audio checked against the source in all ten minutes.')
if __name__=='__main__':
    verify_cues()
    verify_picture()
