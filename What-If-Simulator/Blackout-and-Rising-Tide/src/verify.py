"""Decode the final masters and compare text, cue times and audio with production files."""
from pathlib import Path
import json
import re
import subprocess as sp
import sys
import numpy as np
import soundfile as sf

def validate(name):
    base = Path("film") / name
    movie = base.with_suffix(".mp4")
    length = 540 if name in ("Blackout","Island") else 30
    assert movie.stat().st_size < 100*1024*1024
    meta = json.loads(sp.check_output(["ffprobe","-v","error","-show_streams","-show_format","-of","json",movie]))
    video,audio,*subs = meta["streams"]
    assert video["codec_name"]=="h264" and video["pix_fmt"]=="yuv420p"
    assert (video["width"],video["height"])==((1920,1080) if length==540 else (1080,1920))
    assert video["avg_frame_rate"]=="24/1" and int(video["nb_frames"])==length*24
    assert audio["codec_name"]=="aac" and audio["channels"]==2
    assert abs(float(audio["duration"])-length)<.05
    assert audio["tags"]["language"]=="eng"
    if length==540:
        assert len(subs)==1, name
    elif name not in ("Start", "Middle", "Pass"):
        assert not subs, "New Shorts must contain only picture and audio"
    # The three previously uploaded Shorts may retain their original track in Git.
    if subs:
        sub, = subs
        assert sub["tags"]["language"]=="eng" and sub["codec_name"]=="mov_text"
    assert meta["format"]["tags"]["title"]==json.loads(base.with_suffix(".json").read_text())["title"]
    run=["ffmpeg","-v","error","-xerror","-threads","3","-i",movie,"-filter_threads","1"]
    supplied=base.with_suffix(".en.srt").read_text()
    def cues(s):
        return [(times," ".join(txt.split())) for times,txt in
                re.findall(r"^([0-9:,]+ --> [0-9:,]+)\s*\n(.*?)(?:\n\s*\n|\Z)",s,flags=re.S|re.M)]
    original=cues(supplied)
    assert original, name
    if subs:
        embedded=sp.check_output(run+["-map","0:s","-f","srt","-"]).decode()
        assert original==cues(embedded), name
    script=Path("src",name+".txt").read_text()
    assert [s for _,s in original]==[l.split("|")[2] for l in script.splitlines() if "|" in l]
    data=sp.check_output(run+["-map","0:v","-vf","scale=80:45:flags=fast_bilinear,format=gray","-f","rawvideo","-"])
    images=np.frombuffer(data,"u1").reshape(length*24,3600)
    changed=(images[:-2:2]!=images[2::2]).sum(axis=1)
    assert np.mean(changed>12)>.95
    assert images[:(length-1)*24].std(axis=1).min()>4
    pcm=sp.check_output(run+["-map","0:a","-ar","24000","-ac","2","-f","f32le","-"])
    stereo=np.frombuffer(pcm,"<f4").reshape(-1,2)[:length*24000]
    mono=stereo.mean(axis=1)
    src=sf.read(f"build/{name}/mix.wav",dtype="float32")[0].mean(axis=1)
    corr=np.corrcoef(src[::10],mono[::10])[0,1]
    assert corr>.97 and np.max(np.abs(stereo))<1.01
    print(name, length, "seconds,", len(images), "frames,", len(original), "cues, audio correlation", round(corr,4), flush=True)

for name in sys.argv[1:] or ["Start","Middle","Pass","Blackout","Wave","Bridge","Raft","Island"]:
    validate(name)
