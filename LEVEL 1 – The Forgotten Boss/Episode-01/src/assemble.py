"""The master timeline in seconds. Use identical in/out points for picture, audio and captions."""
from pathlib import Path
import numpy as np
import soundfile as sf
from verify import subtitles

reels=[
 ('bridge',0,0,36.5),
 ('story',0,0,100),
 ('bridge',1,36.5,150),
 ('story',1,100,225),
 ('bridge',2,150,283.5),
 ('story',2,225,300),
 ('bridge',3,283.5,300)
]
def stamp(ms):
    return '00:%02d:%02d,%03d'%(ms//60000,ms//1000%60,ms%1000)
def assemble():
    build=Path('build')
    rate=24000
    wav={'bridge':build/'mix.wav','story':build/'story_mix.wav'}
    files={'bridge':'dialogue','story':'story'}
    time=0
    cues=[]
    script=['# Start | voice | English caption (final cut)']
    playlist=[]
    with sf.SoundFile(build/'episode.wav','w',rate,2,subtype='PCM_24') as output:
        for i,(name,index,left,right) in enumerate(reels):
            playlist.extend([f"file '{name}-{index}.mp4'", f"duration {right-left:.3f}"])
            part,sr=sf.read(wav[name],start=int(left*rate),stop=int(right*rate),dtype='float32')
            assert sr==rate and len(part)==round((right-left)*rate)
            n=round(.16*rate)
            fade=np.sin(np.linspace(0,np.pi/2,n))[:,None]**2
            if i:part[:n]*=fade
            if i<len(reels)-1:part[-n:]*=fade[::-1]
            output.write(part)
            reel=files[name]
            texts=[s.split('|') for s in Path('src/'+reel+'.txt').read_text().splitlines() if s and not s.startswith('#')]
            timed=subtitles((build/(reel+'.srt')).read_text())
            assert len(timed)==len(texts)
            for (start,end,text),(_,role,line,*_) in zip(timed,texts):
                if not left*1000<=start<right*1000:continue
                assert end<=right*1000 and text==line
                offset=round((time-left)*1000)
                start+=offset
                end+=offset
                script.append(f'{start/1000:g}|{role}|{text}')
                import textwrap
                cues.append(f'{len(cues)+1}\n{stamp(start)} --> {stamp(end)}\n'+textwrap.fill(text,38,break_on_hyphens=False)+'\n')
            time+=right-left
        assert time==600 and len(cues)==130
    Path('film/Level1-E01.en.srt').write_text('\n'.join(cues))
    Path('film/Script.txt').write_text('\n'.join(script)+'\n')
    (build/'sequence.txt').write_text('\n'.join(playlist)+'\n')
    print(f'Audio and subtitle timeline assembled, {time} seconds, {len(cues)} lines.')
if __name__=='__main__':assemble()
