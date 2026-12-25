import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
 q=b.new_page(viewport={'width':358,'height':900});err=[]
 q.on('pageerror',lambda e:err.append(str(e)))
 q.goto(sys.argv[1] if len(sys.argv)>1 else Path('index.html').resolve().as_uri(),timeout=20000)
 assert '动效实验室' in q.locator('h1').inner_text()
 items=q.locator('#menu button');assert items.count()==19
 for i in range(19):
  items.nth(i).click()
  q.locator('#seek').evaluate("(e)=>{e.value=950;e.dispatchEvent(new Event('input'))}")
  q.wait_for_timeout(100)
  assert not err,(i,err)
  assert q.locator('canvas').evaluate("(c)=>c.getContext('2d').getImageData(0,0,1,1).data[3]")>0
 print('19 previews passed; no page errors')

