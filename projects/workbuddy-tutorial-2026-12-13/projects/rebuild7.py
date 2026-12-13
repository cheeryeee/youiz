from pathlib import Path
import subprocess
root=Path(__file__).resolve().parents[1]
out=root/'out'
src='C:/Users/Administrator/Downloads/Generic PnP Monitor (Area) 2026-12-13 11.20 AM.mp4'
audio='C:/Users/Administrator/Downloads/6音频.MP3'
labels=['六项功能  按需打开','Buddy One  关联来源与检索','微信派活  电脑保持运行','定时任务  先跑通再设时间','记忆  查看并纠正偏好','模型  看支持列表与倍率','命令行  功能范围分别确认','检查运行记录与输出文件','结果要看来源','实际花费看消耗明细','按自己的工作选择功能','知道用途  再打开功能']
times=[0,8,16,24,32,56,72,40,48,64,80,88]
parts=[]
for i,(t,label) in enumerate(zip(times,labels)):
    still=out/f's7-still-{i:02d}.png'
    part=out/f's7-part-{i:02d}.mp4'
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(t),'-i',src,'-frames:v','1','-vf','scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,setsar=1','-update','1',str(still)],check=True)
    vf=f"drawbox=x=0:y=0:w=1920:h=145:color=black@0.72:t=fill,drawtext=fontfile='C\\:/Windows/Fonts/msyh.ttc':text='{label}':fontcolor=white:fontsize=52:borderw=3:bordercolor=black@0.5:x=80:y=48"
    subprocess.run(['ffmpeg','-v','error','-y','-loop','1','-i',str(still),'-t','15.25','-vf',vf,'-r','30','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p',str(part)],check=True)
    parts.append(part)
lst=out/'s7-concat.txt'
lst.write_text(''.join("file '"+p.name+"'" + chr(10) for p in parts),encoding='utf8')
final=out/'WorkBuddy-segment7-1080p.mp4'
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',str(lst),'-i',audio,'-map','0:v','-map','1:a','-t','182.9355','-c:v','copy','-c:a','aac','-b:a','192k','-af','loudnorm=I=-16:TP=-1.5:LRA=11','-movflags','+faststart',str(final)],check=True)
Path('C:/Users/Administrator/Downloads/WorkBuddy-第七段-六项功能-1080p.mp4').write_bytes(final.read_bytes())
print(final)
