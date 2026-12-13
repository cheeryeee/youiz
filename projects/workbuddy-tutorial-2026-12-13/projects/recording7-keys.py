from PIL import Image,ImageDraw
from pathlib import Path
frames=[36,122,198,270,400,740,820,955,1580,1660,1800,1960,2070]
out=Image.new('RGB',(1440,1350))
for i,n in enumerate(frames):
    im=Image.open(f'out/tutorial-frame-{n}.png').resize((480,270))
    out.paste(im,(i%3*480,i//3*270))
out.save('out/recording7-keys.jpg',quality=94)
