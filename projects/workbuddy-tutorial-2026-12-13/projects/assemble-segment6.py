from pathlib import Path
import csv,json,wave,numpy as np
from PIL import Image,ImageFont,ImageDraw
src=Path('C:/Users/Administrator/Desktop/WorkBuddy演示')
dst=Path('public/segment6')
def read(i):return next(src.glob('0'+str(i)+'_*')).read_text(encoding='utf-8-sig')
text=read(1); summary=read(2)
rows=list(csv.DictReader(read(3).splitlines()))
def pick(s,begin,end):
 start=s.index(begin);return s[start:s.index(end,start)+len(end)]
quotes=dict(person=pick(text,'大家好','大勇。'),model=pick(text,'而且是靠','做的'),point=pick(text,'你用最前沿','作品。'),idea=pick(summary,'用最前沿','作品；').rstrip('；'),example=pick(text,'比如说，一个 AI','做一个 IP'),action=pick(text,'或者评论区','一一回答'),focus=pick(summary,'先用真实案例','再考虑升级'),pending=pick(read(4),'模型版本名称','存疑'))
Path('src/segment6-quotes.json').write_text(json.dumps(quotes,ensure_ascii=False,indent=2),encoding='utf8')
print(quotes)
def font(sz):return ImageFont.truetype('public/fonts/misans/MiSans-Heavy.otf',sz)
def render(i,columns,contents,widths,name):
 im=Image.new('RGB',(sum(widths),382),'#181a21')
 draw=ImageDraw.Draw(im)
 draw.text((38,26),'03_待办.csv    /    第 '+str(i)+' 条',font=font(34),fill='#e9b94f')
 x=0
 for col,content,width in zip(columns,contents,widths):
  draw.rectangle((x,106,x+width-1,192),fill='#343945')
  draw.text((x+35,125),col,font=font(36),fill='#dadce2')
  draw.line((x,106,x,382),fill='#545766',width=2)
  draw.multiline_text((x+35,230),content,spacing=12,font=font(39),fill='#ffda87' if col!='待办事项' else 'white')
  x+=width
 im.save(dst/(name+'.png'))
render(2,['待办事项','负责人','日期'],[rows[1]['待办事项'].replace('，','，\n'),rows[1]['负责人'],rows[1]['日期']],[780,310,310],'empty')
render(3,['待办事项','来源时间'],[rows[2]['待办事项'].replace('；','；\n'),rows[2]['来源时间']],[985,415],'todo')
def wav(name):
 with wave.open(str(dst/(name+'.wav'))) as f:
  assert f.getframerate()==48000 and f.getnchannels()==2
  return np.frombuffer(f.readframes(f.getnframes()),dtype='<i2').reshape(-1,2).astype(float)
def db(x):return 20*np.log10(max(1e-6,np.mean(x*x)**.5)/32768)
original=wav('original')
def insert(names):
 parts=[]
 for n,hold in names:
  v=wav(n);ramp=np.linspace(0,1,480)
  v[:480]*=ramp[:,None];v[-480:]*=ramp[::-1,None]
  v*=min(10**((-19.5-db(v))/20),27000/max(abs(v).max(),1))
  print(n,round(db(v),2),len(v))
  parts.extend([v,np.zeros((hold*1600-len(v),2))])
 return np.concatenate(parts)
def finish(t1,t2):
 a,b=round(t1*48000),round(t2*48000)
 out=np.concatenate([original[:a],insert([('name',108),('model',120)]),original[a:b],insert([('promise',90)]),original[b:]])
 with wave.open(str(dst/'voice.wav'),'wb') as f:
  f.setparams((2,2,48000,0,'NONE','NONE'));f.writeframes(np.rint(out).astype('<i2').tobytes())
 print('duration',len(out)/48000,db(out))

finish(32.8,1427/30)
