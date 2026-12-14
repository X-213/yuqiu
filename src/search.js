const $=s=>document.querySelector(s);
const q=$('#q'),list=$('#list'),types=$('#types'),guide=$('#guide'),answerSwitch=$('#answers');
const icon=s=>'<svg class="i" aria-hidden="true"><use href="#i-'+s+'"/></svg>';
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
function read(k,def){try{return JSON.parse(localStorage.getItem('bq1:'+k))??def}catch{return def}}
function save(k,v){try{localStorage.setItem('bq1:'+k,JSON.stringify(v))}catch{}}
let stars=new Set(read('stars',[])),type='全部',answers=true,chosen=-1,termList=[],hits=[];
const visible=new Set(),expanded=new Set();
const kindList=['全部','判断','单选','多选','收藏'];
const byId=new Map(bank.map(x=>[x.id,x]));
let toastTimer;
function toast(s){clearTimeout(toastTimer);$('#toast').textContent=s;$('#toast').hidden=false;toastTimer=setTimeout(()=>$('#toast').hidden=true,2300)}
const clean=t=>t.normalize('NFKC').toLowerCase().replace(/[^\u3400-\u9fffa-z0-9]/g,'');
function parts(t) {
  const val=clean(t),pys=Array.from(val,(c,i)=>c==='重'&&val[i+1]==='发'?'chong':(syllables[c]||c));
  return {val,initial:pys.map(x=>x[0]).join(''),full:pys.join('')};
}
for(const item of bank){
  const rawQ=item.x.map(r=>r[1]);
  if(item.w)rawQ.push(item.w[1].replace(/[A-D]+$/,'').replace(/（[^）]*）/g,''));
  item.index=[
    [item.q,100], ...rawQ.map(x=>[x,94]),[item.a,72],
    ...item.x.filter(r=>r[2]).map(r=>[r[2],67]),
    ...(item.w?[[item.w[1],65]]:[]),
    ...(item.tags||'').split(' ').map(x=>[x,58]),
    [item.kind+'题',50]
  ].filter(([s])=>s).map(([s,wt])=>({...parts(s),wt,s}));
}
function parse(raw) {
  const str=raw.normalize('NFKC').trim().toLowerCase().replace(/ü/g,'v').replace(/^\s*(?:第\s*\d+\s*题[、:.\s]*|\d+\s*[、.)](?!\d))\s*/,'').replace(/^(?:【|\[|\()?(?:判断|单选|多选)题(?:】|\]|\)|[:、])\s*/,'');
  return [...new Set(str.split(/[\s,，、。;；?？!！]+/g).map(clean).filter(Boolean))];
}
function fieldScore(f,t){
  if(f.val.includes(t))return f.wt+(f.val===t?18:f.val.startsWith(t)?5:0);
  if(t.length>=2&&/[a-z]/.test(t)){
    if(f.initial.includes(t))return f.wt-9;
    if(t.length>2&&f.full.includes(t))return f.wt-13;
  }
  return 0;
}
function similar(f,t){
  if(t.length<3||/[\da-z]/.test(t))return 0;
  let n=0;
  for(let i=0;i<t.length-1;i++)if(f.val.includes(t.slice(i,i+2)))n++;
  const ratio=n/(t.length-1);
  if(ratio<.46)return 0;
  let a=0;
  for(const c of t)if(f.val.includes(c))a++;
  return a>=Math.ceil(t.length*2/3)?ratio*f.wt*.43:0;
}
function find(raw,approx=false){
  const ts=parse(raw);
  const joined=ts.join('');
  if(!ts.length)return bank.map(b=>({b,score:0}));
  const output=[];
  for(const b of bank){
    let score=0,ok=true;
    for(const t of ts){
      let best=0;
      for(const f of b.index)best=Math.max(best,fieldScore(f,t));
      if(!best&&approx)for(const f of b.index)best=Math.max(best,similar(f,t));
      if(!best){ok=false;break}
      score+=best;
    }
    if(!ok)continue;
    if(b.index.some(f=>f.wt>=94&&f.val===joined))score+=100;
    else if(ts.length>1&&b.index.some(f=>f.wt>=94&&f.val.includes(joined)))score+=35;
    output.push({b,score});
  }
  output.sort((a,b)=>b.score-a.score);
  return approx?output.filter(x=>x.score>=output[0].score*.8).slice(0,8):output;
}
function highlight(s){
  if(!termList.length)return esc(s);
  const src=Array.from(s),marks=new Set(),val=parts(s);
  const offsets=src.map((c,i)=>clean(c)?i:-1).filter(i=>i>=0);
  function markLine(line,t){
    let i=line.indexOf(t);
    while(i>=0){
      for(let k=i;k<i+t.length;k++)marks.add(offsets[k]);
      i=line.indexOf(t,i+t.length);
    }
  }
  for(const t of termList){
    markLine(val.val,t);
    if(/[a-z]/.test(t)&&t.length>=2)markLine(val.initial,t);
  }
  return src.map((c,i)=>(marks.has(i)&&!marks.has(i-1)?'<mark>':'')+esc(c)+(marks.has(i)&&!marks.has(i+1)?'</mark>':'')).join('');
}
function sourceText(b) {
  return (b.note&&![64,65,36,37,172].includes(b.id)?'<aside>'+esc(b.note)+'</aside>':'')+
    (b.w?'<p><strong>Word 第 '+b.w[0]+' 段</strong>'+highlight(b.w[1])+'</p>':'')+
    b.x.map(([i,s,a])=>'<p><strong>Excel 第 '+i+' 行</strong>'+highlight(s)+'　'+(a?highlight(a):'（未给出答案）')+'</p>').join('');
}
function answerText(b) {
  const tf=b.kind==='判断',bad=b.a==='错误';
  const detail=b.id===64||b.id===65||b.id===172?'<div class="warning">'+icon('flag')+esc(b.note)+'</div>':'';
  const letter=b.letter?'<small>原选项 '+b.letter+'</small>':'';
  const extra=b.a==='全选'?'<small>资料未列全选项</small>':'';
  return '<div class="ans'+(bad?' bad':'')+'">'+(tf?icon(bad?'x':'ok'):'<span class="label">答案</span>')+
    '<span class="answer-text">'+highlight(b.a)+'</span>'+letter+extra+'</div>'+detail;
}
function card(b){
  const seen=answers||visible.has(b.id)||expanded.has(b.id),open=expanded.has(b.id),fav=stars.has(b.id);
  const variant=b.kind==='判断'?'judge':b.kind==='多选'?'multi':'single';
  const tag='<span class="tag '+variant+'">'+b.kind+'题</span>';
  let clue='';
  if(termList.length&&seen){
    const main=[parts(b.q),parts(b.a)];
    const missing=termList.filter(t=>!main.some(f=>fieldScore({...f,wt:100},t)));
    if(missing.length&&!open){
      const alt=b.index.find(f=>f.wt>=65&&f.wt<100&&missing.some(t=>fieldScore(f,t)));
      if(alt)clue='<div class="excerpt">资料原文　'+highlight(alt.s)+'</div>';
    }
  }
  return '<article class="card" data-id="'+b.id+'"><div class="qhead" data-act="open">'+tag+'<h2 class="question">'+highlight(b.q)+'</h2></div>'+
   '<div class="row-tools"><button class="icon-btn star" data-act="star" aria-pressed="'+fav+'" aria-label="'+(fav?'取消收藏':'收藏此题')+'" title="'+(fav?'取消收藏':'收藏此题')+'">'+icon('star')+'</button>'+
   '<button class="icon-btn more" data-act="open" aria-expanded="'+open+'" aria-label="'+(open?'收起原题':'查看原题及答案')+'" title="'+(open?'收起原题':'查看原题及答案')+'">'+icon('more')+'</button></div>'+
   (seen?answerText(b):'<div class="ans"><button class="reveal" data-act="show">查看答案</button></div>')+clue+
   (open?'<div class="sources">'+sourceText(b)+'</div>':'')+'</article>';
}
function inType(b,t){return t==='全部'||b.kind===t||t==='收藏'&&stars.has(b.id)}
function tabs(all){
  types.innerHTML=kindList.map(t=>{
    const count=all.filter(r=>inType(r.b,t)).length;
    return '<button data-type="'+t+'" aria-pressed="'+(type===t)+'" aria-label="'+t+' '+count+' 题">'+(t==='收藏'?icon('star'):'')+t+
      (t!=='全部'&&t!=='收藏'?'<span class="suffix">题</span>':'')+'<small>'+count+'</small></button>'
  }).join('');
}
let allResults=[];
function render(){
  const raw=q.value.trim();
  termList=parse(raw);
  chosen=-1;
  $('#slash').hidden=!!q.value;$('#clear').hidden=!q.value;
  allResults=find(raw);
  let approx=false;
  if(!allResults.length&&termList.length){allResults=find(raw,true);approx=!!allResults.length}
  hits=allResults.map(r=>r.b).filter(b=>inType(b,type));
  if(!termList.length&&type==='收藏'){const ids=[...stars].reverse();hits.sort((a,b)=>ids.indexOf(a.id)-ids.indexOf(b.id))}
  tabs(allResults);
  const count=$('#count');
  count.innerHTML=raw?(approx?'未完全匹配，以下 '+hits.length+' 道相似题请核对题干':'找到 '+hits.length+' 道题')+(type!=='全部'?'<button data-act="all">查全部题型</button>':''):(type==='收藏'?'已收藏 '+hits.length+' 道题':'');
  if(hits.length){list.innerHTML=hits.map(card).join('');return}
  const empty=type==='收藏'&&!stars.size;
  const filtered=type!=='全部'&&allResults.length>0;
  list.innerHTML='<div class="blank">'+icon(empty?'star':'search')+'<h2>'+(empty?'还没有收藏的题目':'没有匹配的题目')+'</h2><p>'+
   (empty?'点题目右侧的星号，方便下次复习。':filtered?'其他题型或未收藏的题目中有匹配结果。':'试试短一点的关键词，或用空格分开两个词。')+
   '</p><button data-act="'+(filtered?'all':'clear')+'">'+(filtered?'查看全部题目':'清空搜索')+'</button></div>';
}
function restart(){expanded.clear();visible.clear();render();window.scrollTo(0,0);pin()}
function focusInput(select=false){q.focus({preventScroll:true});if(select)q.select()}
function searchFor(s,resetType=true){
  q.value=s;if(resetType)type='全部';restart();
  if(matchMedia('(pointer:fine)').matches||!s)focusInput(!!s);
}
function toggleSet(set,key){if(!set.delete(key))set.add(key)}
list.addEventListener('click',e=>{
  const button=e.target.closest('[data-act]');if(!button)return;
  const action=button.dataset.act;
  if(action==='all'){type='全部';restart();return}
  if(action==='clear'){searchFor('');return}
  if(action==='open'&&window.getSelection()?.toString()&&button.classList.contains('qhead'))return;
  const a=button.closest('article'),id=+a.dataset.id;
  if(action==='star'){
    toggleSet(stars,id);save('stars',[...stars]);
    if(type==='收藏'){render();return}
    tabs(allResults);
  }
  if(action==='show')visible.add(id);
  if(action==='open')toggleSet(expanded,id);
  const pos=Array.from(list.children).indexOf(a);
  a.outerHTML=card(byId.get(id));
  if(chosen===pos)list.children[pos].classList.add('chosen');
  if(e.detail===0)list.children[pos].querySelector(action==='star'?'.star':'.more')?.focus({preventScroll:true});
});
$('#count').onclick=e=>{if(e.target.closest('button')){type='全部';restart()}};
types.onclick=e=>{
  const button=e.target.closest('button');if(!button)return;
  type=button.dataset.type;restart();
  if(e.detail===0)types.querySelector('[aria-pressed=true]').focus({preventScroll:true})
};
answerSwitch.onclick=()=>{
  answers=!answers;answerSwitch.setAttribute('aria-checked',String(answers));expanded.clear();visible.clear();render();
};
$('.quick').onclick=e=>{if(e.target.closest('button'))searchFor(e.target.textContent)};
$('#clear').onclick=()=>searchFor('',false);
$('#slash').onclick=()=>focusInput(true);
$('.search').addEventListener('click',e=>{if(e.target.closest('.search')&&!e.target.closest('button')&&e.target!==q)focusInput()});
let composing=false;
q.addEventListener('compositionstart',()=>composing=true);
q.addEventListener('compositionend',()=>{composing=false;restart()});
q.addEventListener('input',e=>{if(!e.isComposing&&!composing)restart()});
$('#help').onclick=()=>guide.showModal();
$('#close').onclick=()=>guide.close();
guide.onclick=e=>{
  if(e.target.dataset.search){guide.close();searchFor(e.target.dataset.search);return}
  if(e.target===guide){const r=guide.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)guide.close()}
};
$('#back').onclick=()=>{window.scrollTo(0,0);focusInput(true)};
document.addEventListener('keydown',e=>{
 if(guide.open||composing||e.isComposing||e.keyCode===229||e.metaKey||e.ctrlKey||e.altKey)return;
 if(e.key==='/'||e.key==='、'&&e.code==='Slash'){e.preventDefault();focusInput(true)}
 else if(e.key==='Escape'){e.preventDefault();searchFor('',false)}
 else if(e.target===q&&e.key==='Enter'){
   e.preventDefault();if(matchMedia('(pointer:coarse)').matches)q.blur();else q.select();
 }else if(e.target===q&&hits.length&&(e.key==='ArrowDown'||e.key==='ArrowUp')){
   e.preventDefault();
   list.querySelector('.chosen')?.classList.remove('chosen');
   chosen=Math.min(hits.length-1,Math.max(0,chosen+(e.key==='ArrowDown'?1:-1)));
   const row=list.children[chosen];row.classList.add('chosen');row.scrollIntoView({block:'nearest'});
 }
});
const space=$('.search-space'),header=$('header');
function pin(){document.body.classList.toggle('pinned',space.getBoundingClientRect().top<header.offsetHeight+9)}
window.addEventListener('scroll',pin,{passive:true});
window.addEventListener('resize',pin);
const limit=1200000;
let timer=read('timer',{left:limit,end:0});
function drawClock(){
  let ms=timer.end?Math.max(0,timer.end-Date.now()):timer.left;
  if(timer.end&&ms===0){timer={left:0,end:0};save('timer',timer);toast('20 分钟已到，仍可继续查题')}
  const seconds=Math.ceil(ms/1000),stamp=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
  if($('#time').textContent!==stamp)$('#time').textContent=stamp;
  const state=timer.end?'暂停':ms===limit?'开始计时':ms===0?'重新计时':'继续';
  if($('#play').dataset.state!==state){
    $('#play').dataset.state=state;$('#play').innerHTML=icon(timer.end?'pause':'play')+'<span>'+state+'</span>';
    $('#play').setAttribute('aria-label',state==='开始计时'?'开始 20 分钟倒计时':state);
    $('#play').title=state;$('#reset').hidden=ms===limit&&!timer.end;
    $('#timer').classList.toggle('active',!!timer.end);
  }
  $('#timer').classList.toggle('late',seconds<=120);
}
$('#play').onclick=()=>{
  if(timer.end)timer={left:Math.max(0,timer.end-Date.now()),end:0};
  else timer.end=Date.now()+(timer.left||limit);
  save('timer',timer);drawClock();
};
$('#reset').onclick=()=>{timer={left:limit,end:0};save('timer',timer);drawClock();toast('已重置为 20 分钟')};
document.addEventListener('visibilitychange',drawClock);
window.addEventListener('storage',e=>{
  if(e.key==='bq1:stars'){stars=new Set(read('stars',[]));render()}
  if(e.key==='bq1:timer'){timer=read('timer',{left:limit,end:0});drawClock()}
});
drawClock();setInterval(()=>{if(timer.end)drawClock()},250);render();pin();
if(matchMedia('(pointer:fine)').matches)focusInput();
