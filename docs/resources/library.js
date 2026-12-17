'use strict';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = s => `${Math.floor(Number(s || 0) / 60)}:${String(Math.floor(Number(s || 0) % 60)).padStart(2, '0')}`;
const keyName = s => s === 'segment-dependent' ? '分段调性不同' : String(s || '').replace('major','大调').replace('minor','小调');
const tabs = [
  ['components','动态组件','卡片在可视区域内静音循环播放。点击放大预览，查看使用场景和调用示例。'],
  ['music','配乐选曲','按场景、曲风和实际片段选曲。调性来自三段自动估计，用于初筛；实际衔接处仍需试听。'],
  ['transitions','音乐转场','三种已确认的剪法。先判断口播为什么需要换曲，再核对实际出入点的主音和大小调。'],
  ['sfx','动作音效','仅收录两批试听中保留的条目。按动作与落点选声，同一动作优先沿用组件已有声音。'],
  ['references','原片配乐参考','按口播作用整理的参考曲目，保留原片采样时间和选用建议。'],
  ['rules','使用规范','与仓库制作规范对应。查看什么时候用、怎么剪，以及混音和交付要求。']
];
let data, type='components', records=new Map(), stopAt=null, now=null, toastTimer;
const audio=$('#audio'), dialog=$('#preview');
let coverObserver;
const visibleCovers=new Set();
function updateCoverPlayback(){
  for(const video of visibleCovers){
    if(document.hidden||dialog.open)video.pause();
    else video.play().catch(()=>{});
  }
}
function clearCoverPlayback(){
  coverObserver?.disconnect();
  for(const video of document.querySelectorAll('.cover video')){
    video.pause();video.removeAttribute('src');video.load();
  }
  visibleCovers.clear();
}
function observeCovers(){
  coverObserver=new IntersectionObserver(entries=>{
    for(const {target:video,isIntersecting,intersectionRatio} of entries){
      if(isIntersecting&&intersectionRatio>=0.15){
        if(!video.getAttribute('src'))video.src=video.dataset.src;
        video.muted=true;visibleCovers.add(video);
      }else{visibleCovers.delete(video);video.pause();}
    }
    updateCoverPlayback();
  },{threshold:[0,0.15]});
  document.querySelectorAll('.cover video').forEach(v=>coverObserver.observe(v));
}
document.addEventListener('visibilitychange',updateCoverPlayback);

function link(url,label,cls='') { return `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${label}</a>`; }
function copyButton(id,label='复制编号'){return `<button data-action="copy" data-id="${esc(id)}">${label}</button>`;}
function playButton(x,start=0,label='▶ 试听',limit='') {return `<button class="primary" data-action="play" data-id="${esc(x.id)}" data-start="${start}" data-limit="${limit}">${label}</button>`;}
function matchKey(x,k){ return !k || x.key === k || (x.windows || []).some(w => w[1] === k); }

function setTab(next, preserve=false) {
  type=tabs.some(t=>t[0]===next)?next:'components';
  $('#tabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.tab===type)));
  if(!preserve) {$('#search').value='';$('#key').value='';$('#stable').checked=false;}
  $('#category').innerHTML='<option value="">全部用途</option>' + [...new Set((data[type]||[]).map(x=>x.category).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'zh-CN')).map(x=>`<option>${esc(x)}</option>`).join('');
  $('#category').hidden=type==='rules';
  $('#key').hidden=type!=='music';$('#stable-wrap').hidden=type!=='music';
  const info=tabs.find(t=>t[0]===type);$('#section-title').textContent=info[1];$('#section-note').textContent=info[2];
  $('#special').innerHTML=type==='transitions'?`<div class="notice">音乐不必每章都换。内容仍在同一层、情绪没变时，继续用原曲。三种示例是纯音乐，成片以人声清晰为先。${link(data.transitionCompilation,'▶ 连续试听 66 秒')}</div>`:type==='references'?'<div class="notice">这 8 首是原片配乐参考，索引标为授权未核实，文件保存在本地与草稿 Release。本页提供原片和歌曲来源，不把它们混入已公开的 CC BY 配乐。</div>':'';
  render();
}

function stateURL(){
  const p=new URLSearchParams({tab:type});
  if($('#search').value)p.set('q',$('#search').value);
  if($('#category').value)p.set('category',$('#category').value);
  if(type==='music'&&$('#key').value)p.set('key',$('#key').value);
  if(type==='music'&&$('#stable').checked)p.set('stable','1');
  history.replaceState(null,'','#'+p.toString());
}

function render(){
  clearCoverPlayback();
  const q=$('#search').value.trim().toLocaleLowerCase(), cat=$('#category').value, key=type==='music'?$('#key').value:'';
  const rows=data[type].filter(x=>(!q||JSON.stringify(x).toLocaleLowerCase().includes(q))&&(!cat||x.category===cat)&&matchKey(x,key)&&(!(type==='music'&&$('#stable').checked)||x.consistent));
  $('#count').textContent=`${rows.length} / ${data[type].length}`;
  $('#grid').innerHTML=rows.length?rows.map(type==='rules'?ruleCard:card).join(''):'<div class="empty">没有匹配的素材。试试其他关键词，或点击「重置」。</div>';
  observeCovers();
  stateURL();
}

function art(mode){
  const lines=mode==='fade'?'<path d="M8 24 C 115 24 150 98 292 98"/><path d="M8 98 C 150 98 180 24 292 24" class="b"/>':mode==='pause'?'<path d="M8 24 H140 L147 98 H153"/><path d="M166 98 V24 H292" class="b"/>':'<path d="M8 30 H135 L163 98 H292"/><path d="M8 98 H135 L163 30 H292" class="b"/>';
  return `<div class="transition-art"><svg viewBox="0 0 300 120" role="img" aria-label="${mode==='fade'?'两条音量曲线缓慢交叉':mode==='pause'?'音乐停止半拍后新曲进入':'对齐重拍后交叠换曲'}"><path d="M8 98 H292" stroke="#bac2af" fill="none"/>${lines.replaceAll('<path ','<path fill="none" stroke="#516747" stroke-width="3" ').replace('class="b"','style="stroke:#dc7047"')}<text x="8" y="117">TRACK A</text><text x="246" y="117">TRACK B</text></svg></div>`;
}

function card(x){
  let visual='', main='', chips='', actions='';
  if(type==='components'){
    visual=`<button class="cover" data-action="preview" data-id="${esc(x.id)}" aria-label="放大预览 ${esc(x.title)}"><video muted autoplay loop playsinline preload="none" tabindex="-1" aria-hidden="true" ${x.poster?`poster="${esc(x.poster)}"`:''} data-src="${esc(x.url)}"></video></button>`;
    main=`<p class="cue clamp">${esc(x.cue)}</p>`;
    actions=`<button class="primary" data-action="preview" data-id="${esc(x.id)}">看动画与用法 ↗</button>${copyButton(x.id)}`;
  }else if(type==='music'){
    chips=`<div class="chips"><span class="chip ${x.consistent?'':'warn'}">${x.consistent?esc(keyName(x.key))+' · 三段一致':'分段调性不同'}</span>${x.bpm?`<span class="chip">${esc(x.bpm)} BPM</span>`:''}<span class="chip">${esc(x.license)}</span></div>`;
    main=`<p class="cue">${esc(x.cue)}</p><div class="segments">${x.windows.map((w,i)=>`<button class="${$('#key').value===w[1]?'match':''}" data-action="play" data-id="${esc(x.id)}" data-start="${w[0]}" data-limit="24" aria-label="试听 ${esc(x.title)} ${fmt(w[0])} 起的24秒">${fmt(w[0])} ↗ <small>${esc(keyName(w[1]))}</small></button>`).join('')}</div>`;
    actions=`${playButton(x,0,'▶ 完整试听')}${copyButton(x.id)}<button data-action="preview" data-id="${esc(x.id)}">来源与校验</button>`;
  }else if(type==='sfx'){
    visual='<div class="audio-symbol" aria-hidden="true">'+[12,22,17,36,28,47,24,39,16,25,13,32,19,11,7].map(h=>`<i style="height:${h}px"></i>`).join('')+'</div>';
    main=`<p class="cue">${esc(x.cue)}</p>`;
    chips=`<div class="chips"><span class="chip">${esc(x.code)}</span><span class="chip">${esc(x.license)}</span></div>`;
    actions=`${playButton(x)}${copyButton(x.id)}<button data-action="preview" data-id="${esc(x.id)}">用法与来源</button>`;
  }else if(type==='transitions'){
    visual=art(x.mode);chips=`<div class="chips"><span class="chip">${esc(x.key)}</span><span class="chip">切点 ${x.transitionSeconds.map(fmt).join('–')}</span></div>`;
    main=`<p class="cue">「${esc(x.example)}」</p><p class="cue">${esc(x.cue)}</p><p class="artist">${x.tracks.map(esc).join(' → ')}</p>`;
    actions=`${playButton(x)}${copyButton(x.id)}${link(x.source,'完整规范 ↗')}`;
  }else if(type==='references'){
    chips='<div class="chips"><span class="chip warn">授权未核实 · 参考</span></div>';
    main=`<p class="cue">${esc(x.cue)}</p><div class="actions" style="margin:0 0 16px">${x.references.map((r,i)=>link(r.url,`原片 ${fmt(r.seconds)} ↗`)).join('')}</div>`;
    actions=`${link(x.source,'打开歌曲来源 ↗')}${copyButton(x.id)}`;
  }
  return `<article class="card" data-id="${esc(x.id)}">${visual}<div class="body"><div class="kicker"><span>${esc(x.category)}</span><span>${x.duration?fmt(x.duration):esc(x.status)}</span></div><h3>${esc(x.title)}</h3>${x.artist?`<p class="artist">${esc(x.artist)}</p>`:''}${chips}${main}<div class="actions">${actions}</div><p class="id">${esc(x.id)}</p></div></article>`;
}

function markdown(text,source){
  const inline=s=>esc(s).replace(/\[([^\]]+)\]\(([^\s)]+)\)/g,(_,title,url)=>{const href=new URL(url,source).href;return /^https?:/.test(href)?link(href,title):title;}).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
  const lines=text.split('\n');let result='',inCode=false,code=[];
  for(let i=0;i<lines.length;i++){
    const l=lines[i];if(l.trim().startsWith('```')){if(inCode){result+='<pre><code>'+esc(code.join('\n'))+'</code></pre>';code=[];}inCode=!inCode;continue;}
    if(inCode){code.push(l);continue;}
    if(/^\s*\|/.test(l)&&i+1<lines.length&&/^\s*\|[\s:|\-]+\|\s*$/.test(lines[i+1])){
      const cells=s=>s.trim().replace(/^\||\|$/g,'').split('|');
      result+='<div class="table-scroll"><table><thead><tr>'+cells(l).map(c=>'<th>'+inline(c)+'</th>').join('')+'</tr></thead><tbody>';i++;
      while(i+1<lines.length&&/^\s*\|/.test(lines[i+1])){i++;result+='<tr>'+cells(lines[i]).map(c=>'<td>'+inline(c)+'</td>').join('')+'</tr>';}
      result+='</tbody></table></div>';continue;
    }
    const h=l.match(/^(#{1,6})\s+(.*)/);if(h){result+=`<h${Math.min(h[1].length+1,5)}>${inline(h[2])}</h${Math.min(h[1].length+1,5)}>`;continue;}
    if(/^\s*-\s/.test(l)){result+='<ul><li>'+inline(l.replace(/^\s*-\s/,''))+'</li></ul>';continue;}
    if(l.trim())result+='<p>'+inline(l)+'</p>';
  }return result;
}
function ruleCard(x){return `<details class="rule"><summary>${esc(x.title)}</summary><div class="rule-content">${link(x.source,'查看仓库原文 ↗')}${markdown(x.text,x.source)}</div></details>`;}

async function play(x,start,limit){
  if(!x.url)return;
  const v=dialog.querySelector('video');if(v)v.pause();
  audio.pause();stopAt=limit?start+limit:null;now=x.id;
  $('#playerbar').hidden=false;$('#playing-title').textContent=x.title;
  $('#playing-detail').textContent=limit?`${fmt(start)}–${fmt(start+limit)} · 分段试听 · 调性自动估计`:'完整文件试听 · 播放音量不代表成片混音';
  $('#play-error').hidden=true;
  // Seek after metadata is available; keep play() inside the click gesture.
  audio.onloadedmetadata=()=>{audio.currentTime=start;};
  if(audio.getAttribute('src')===x.url&&audio.readyState>=1)audio.currentTime=start;
  else audio.src=x.url;
  try{await audio.play();}catch(e){if(e.name!=='AbortError')showPlayError();}
}
function showPlayError(){if(!now)return;const el=$('#play-error');el.textContent='试听暂时加载失败，可在详情中打开原文件重试。';el.hidden=false;}
audio.addEventListener('error',showPlayError);
audio.addEventListener('timeupdate',()=>{if(stopAt!==null&&audio.currentTime>=stopAt){audio.pause();stopAt=null;}});
$('#close-player').onclick=()=>{now=null;audio.pause();audio.removeAttribute('src');audio.load();$('#playerbar').hidden=true;};

function preview(x){
  audio.pause();
  $('#detail-label').textContent=x.category;$('#detail-title').textContent=x.title;$('#detail-cue').textContent=x.cue||'';
  $('#detail-code').hidden=!x.code;$('#detail-code').textContent=x.code||'';
  $('#preview-media').innerHTML=x.kind==='components'?`<video controls playsinline preload="metadata" ${x.poster?`poster="${esc(x.poster)}"`:''} src="${esc(x.url)}"></video>`:'';
  $('#detail-meta').innerHTML=`<p class="metadata">${esc(x.id)}${x.artist?'<br>'+esc(x.artist):''}${x.license?'<br>授权：'+esc(x.license):''}${x.notes?'<br>'+esc(x.notes):''}${x.sha256?'<br>SHA256：'+esc(x.sha256):''}${x.bytes?'<br>文件大小：'+Number(x.bytes).toLocaleString()+' bytes':''}</p>`;
  $('#detail-actions').innerHTML=`${copyButton(x.id)}${link(x.source,'来源 / 源码 ↗')}${x.url?link(x.url,'打开原文件 ↗'):''}${x.licenseUrl?link(x.licenseUrl,'授权说明 ↗'):''}`;
  dialog.showModal();
  updateCoverPlayback();
  const v=dialog.querySelector('video');if(v)v.addEventListener('play',()=>audio.pause());
}
$('#close-preview').onclick=()=>dialog.close();
dialog.addEventListener('close',()=>{const v=dialog.querySelector('video');if(v)v.pause();updateCoverPlayback();});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
async function copy(text){
  try{await navigator.clipboard.writeText(text);toast('已复制素材编号');}
  catch(e){const t=document.createElement('textarea');t.value=text;document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();toast(ok?'已复制素材编号':'复制失败，请在卡片底部选择编号复制');}
}
function toast(msg){const t=$('#toast');t.textContent=msg;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,2200);}
document.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b)return;const x=records.get(b.dataset.id);if(!x)return;if(b.dataset.action==='copy')copy(x.id);if(b.dataset.action==='preview')preview(x);if(b.dataset.action==='play')play(x,Number(b.dataset.start||0),Number(b.dataset.limit||0));});

async function init(){
  const r=await fetch('data.json',{cache:'no-cache'});if(!r.ok)throw Error('索引加载失败：'+r.status);data=await r.json();
  for(const [key] of tabs)for(const x of data[key])records.set(x.id,x);
  $('#tabs').innerHTML=tabs.map(([id,title])=>`<button data-tab="${id}" role="tab" aria-selected="false">${title}<small>${data[id].length}</small></button>`).join('');
  $('#tabs').setAttribute('role','tablist');$('#tabs').querySelectorAll('button').forEach(b=>b.onclick=()=>setTab(b.dataset.tab));
  $('#tabs').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;const buttons=[...$('#tabs').querySelectorAll('button')],i=buttons.indexOf(document.activeElement);if(i<0)return;e.preventDefault();const b=buttons[(i+(e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length];b.focus();b.click();});
  $('#summary').innerHTML=[['components','组件预览与示例'],['music','同调检索配乐'],['sfx','已选动作音效'],['transitions','音乐转场']].map(([k,t])=>`<div class="stat"><b>${data[k].length}</b><span>${t}</span></div>`).join('');
  const keys=[...new Set(data.music.flatMap(x=>x.windows.map(w=>w[1])))].sort();
  $('#key').innerHTML='<option value="">全部调性</option>'+keys.map(k=>`<option value="${esc(k)}">${esc(keyName(k))}</option>`).join('');
  $('#updated').textContent=`核对更新 ${data.updated} · 素材沿用原仓库编号`;
  const params=new URLSearchParams(location.hash.slice(1));setTab(params.get('tab')||'components');
  $('#search').value=params.get('q')||'';$('#category').value=params.get('category')||'';$('#key').value=params.get('key')||'';$('#stable').checked=params.get('stable')==='1';render();
  $('#search').addEventListener('input',render);['category','key','stable'].forEach(k=>$('#'+k).addEventListener('change',render));
  $('#reset').onclick=()=>setTab(type);
  // Both deployments read the same generated index. Refresh idle views only;
  // leave active playback and open details uninterrupted, preserving the hash.
  let checking=false;
  const checkUpdates=async()=>{
    if(checking||document.hidden||dialog.open||!audio.paused)return;
    checking=true;
    try{
      const r=await fetch('data.json',{cache:'no-store'});if(!r.ok)return;
      const next=await r.json();
      if(JSON.stringify(next)!==JSON.stringify(data))location.reload();
    }catch(e){/* Keep the current usable index during temporary network failure. */}
    finally{checking=false;}
  };
  setInterval(checkUpdates,300000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkUpdates();});
}
init().catch(e=>{$('#grid').innerHTML=`<p class="empty">${esc(e.message)}。请通过网站或本地 HTTP 服务打开本页。</p>`;console.error(e);});
