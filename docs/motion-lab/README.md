# Youiz Motion Lab · 1.0.0

![组件演示](preview.gif)

横屏口播的四个独立绘制函数。Python 3.11+，本次验证 Pillow 13.0.0、NumPy 2.5.5。安装 pip install pillow numpy 后运行 python demo.py /path/to/font.ttf，输出 preview.gif。每帧先建背景，按图层顺序调用，t 为片段内秒数，负数不显示。坐标、字号和图片高度以像素计。示例使用自绘几何体；请自备有使用权的字体及透明 PNG。

|组件 / 版本|适用与限制|输入及默认值|
|---|---|---|
|backdrop 1.0|板书纸面或深蓝网点，不能充当原始报道|size=(1280,720)，blue=False，seed=7；返回 RGB 图|
|title 1.0|短标题、划重点，不做长段自动折行|canvas,xy,text,path,size,t；color、accent 可换色，accent=None 取消划线；duration=.42|
|cutout 1.0|透明物件分层进场，不做实物鉴定|canvas,asset,xy,height,t；angle=0，duration=.48|
|badge 1.0|表达质疑或报价性质，不标成网友原话|canvas,xy,text,path,size,t；color=#dd3426，angle=5|

后三项原位绘制。建议 duration 0.2–0.8 秒，angle ±8° 以内，尺寸正数。换文本后请检查字宽。调用顺序见 demo.py。所有函数按传入时间计算，不使用系统时钟。代码和示例为本项目编写，无参考片画面、录音、私有路径或字体文件。
