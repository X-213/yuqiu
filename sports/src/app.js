const $=q=>document.querySelector(q), by=id=>document.getElementById(id)
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const paths={search:'M17 17l5 5M19 10.5a8.5 8.5 0 1 0-17 0a8.5 8.5 0 1 0 17 0',star:'M12 2l3 6.3 7 1-5 4.9 1.2 7L12 18l-6.2 3.2L7 14.2l-5-4.9 7-1Z',down:'M6 9l6 6 6-6',right:'M9 6l6 6-6 6',left:'M15 6l-6 6 6 6',up:'M5 11l7-7 7 7 M12 4v16',x:'M6 6l12 12M18 6L6 18',history:'M3 4v6h6 M3.5 10a9 9 0 1 1 1.8 8 M12 7v6l3 2',help:'M22 12a10 10 0 1 0-20 0a10 10 0 1 0 20 0M9 9a3 3 0 1 1 4.4 2.6Q12 12.5 12 14M12 17h.01',reset:'M3 4v6h6 M3.5 10a9 9 0 1 1 1.8 8',play:'M6 4l13 8-13 8z',pause:'M6 5h3v14H6zM15 5h3v14h-3z'}
const icon=k=>'<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
const q=by('q'),filter=by('filter'),list=by('list'),dialog=by('dialog'),modal=by('modal')
const ids=Object.keys(config), cats=['全部','基础课程','球类','其他专项']
let sub='',cat=0,type='全部',expanded=new Set(),shown=new Set(),stars=new Set(),all=[],hits=[],words=[],kinds=[],answers=true,chosen=-1,limit=40,typing=false
let toastToken,historyToken,savedTarget='',pending=null,confirmClear=false,currentModal=''
const idx=new Map(),fine=matchMedia('(pointer:fine)'),memory={}
function toast(t){clearTimeout(toastToken);by('toast').textContent=t;by('toast').hidden=false;toastToken=setTimeout(()=>by('toast').hidden=true,2200)}
function read(k,f){try{return JSON.parse(localStorage.getItem(k))??f}catch{return memory[k]??f}}
function write(k,v){memory[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch{if(!memory.warn){toast('浏览器未开放存储，本次记录仅在当前页面保留');memory.warn=true}}}
function storeKey(s,t){return (s==='badminton'?'bq1:':'pe1:'+s+':')+t}
function records(s){const r=read(storeKey(s,'history'),[]);return Array.isArray(r)?r.filter(x=>x&&typeof x.q==='string'&&typeof x.time==='number').slice(0,30):[]}
function saveHistory(){
 clearTimeout(historyToken)
 if(!pending)return
 const {s,v}=pending;pending=null
 if(!s||!v||!clean(v)||savedTarget===s+':'+v)return
 const a=records(s).filter(x=>x.q.toLowerCase()!==v.toLowerCase())
 a.unshift({q:v,time:Date.now()});write(storeKey(s,'history'),a.slice(0,30));savedTarget=s+':'+v
}
function queueHistory(now=false){
 clearTimeout(historyToken)
 if(!sub||typing)return
 const val=q.value.trim()
 pending=val?{s:sub,v:val}:null
 if(!val)savedTarget=''
 if(now)saveHistory();else historyToken=setTimeout(saveHistory,850)
}
function showDialog(k,t){
 currentModal=k;$('.modalHead h2').textContent=t
 if(!dialog.open)dialog.showModal()
}
function historyView(){
 saveHistory()
 const scopes=sub?[sub]:[...ids,'home']
 const rows=scopes.flatMap(s=>records(s).map(x=>({...x,s}))).sort((a,b)=>b.time-a.time)
 showDialog('history',sub?config[sub][0]+' · 查询历史':'查询历史')
 modal.innerHTML='<div class="actions"><span>'+(sub?'本科最近 30 条':'按查询时间排列')+' · 仅本机保存</span>'+(rows.length?'<button id="removeAll">'+(confirmClear?'确认清空':sub?'清空本科':'清空全部')+'</button>':'')+'</div>'+
 (rows.map((x,i)=>'<div class="record"><button class="again" data-replay="'+i+'">'+icon('history')+'<span>'+esc(x.q)+'</span><small>'+(sub?new Date(x.time).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}):x.s==='home'?'全科查询':config[x.s][0])+'</small></button><button class="drop" aria-label="删除这条记录" data-del="'+i+'">'+icon('x')+'</button></div>').join('')||'<div class="empty"><h3>暂无查询历史</h3><p>查题后，关键词会自动保存在这里。</p></div>')
 modal.onclick=e=>{
  const t=e.target.closest('button');if(!t)return
  if(t.id==='removeAll'){
   if(!confirmClear){confirmClear=true;historyView();return}
   for(const s of scopes)write(storeKey(s,'history'),[])
   confirmClear=false;historyView();return
  }
  if(t.dataset.del!==undefined){
   const r=rows[+t.dataset.del];write(storeKey(r.s,'history'),records(r.s).filter(x=>x.q!==r.q))
   confirmClear=false;historyView();return
  }
  const r=rows[+t.dataset.replay];if(!r)return
  dialog.close()
  if(r.s==='home'){filter.value=r.q;lookupHome();return}
  openSubject(r.s,r.q)
 }
}
by('recent').onclick=()=>{confirmClear=false;historyView()}
by('close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
by('help').onclick=()=>{
 showDialog('help','使用说明');modal.onclick=null
 modal.innerHTML='<section class="helptext"><h3>输入关键词，回车或点击查询</h3><p>在首页输入科目名可直接进入，输入题目关键词可跨科查答案。选定科目后只查本科。可搜索题干、选项、答案或拼音。用空格组合关键词，例如「双打 发球」。输入 qwzy 可以匹配「球网中央」。点击题干可展开原题信息和选项。</p><h3>查询历史和收藏</h3><p>提交查询会自动保存，每科保留最近 30 条。在首页查看所有科目的记录，在科目内只看本科。点击星标即可收藏。记录仅存在当前设备和浏览器，清除网站数据后会丢失。</p><h3>对照资料</h3><p>优先采用资料标出的标准答案。标为「作答记录」的内容来自原答卷，未经独立核验。遇到不同版本请核对选项文字和提示。题库仅供课程复习。</p><h3>键盘与计时</h3><p>按 / 聚焦搜索，Esc 清空，↑ ↓ 定位题目，回车显示当前题的答案。20 分钟倒计时可暂停或重置，切换科目不会中断。</p></section>'
}
const clean=s=>String(s).normalize('NFKC').toLowerCase().replace(/ü/g,'v').replace(/[^a-z0-9\u3400-\u9fff]/g,'')
const readings={'重新':'chong','重复':'chong','重发':'chong','角色':'jue','调动':'diao','音乐':'yin','长大':'zhang','长高':'zhang','发球':'fa','行为':'xing','单打':'dan','单选':'dan','转体':'zhuan'}
function parts(s,legacy=false){
 const val=clean(s),a=Array.from(val,(c,i)=>{
  if(legacy)return c==='重'&&val[i+1]==='发'?'chong':c==='调'?'diao':syllables[c]||c
  return readings[val.slice(i,i+2)]||(c==='乐'&&val[i-1]==='音'?'yue':syllables[c]||c)
 })
 return [val,a.map(z=>z[0]).join(''),a.join('')]
}
let lastHome=null,renderedValue=null
const subjectNames=new Map(ids.map(s=>[s,[config[s][0],s,...config[s][4].split(' ')].flatMap(name=>parts(name))]))
function tileGrid(){
 const t=clean(filter.value)
 lastHome=null
 by('summary').textContent=''
 by('categories').innerHTML=cats.map((x,i)=>'<button data-cat="'+i+'" aria-pressed="'+(i===cat)+'">'+x+'</button>').join('')
 const chosen=ids.filter(s=>(!cat||cat===config[s][1])&&subjectNames.get(s).some(b=>b.includes(t)))
 by('grid').innerHTML=chosen.map(s=>{
  const [name,group,,color]=config[s]
  return '<a class="tile '+(group===1&&!cat&&!t?'wide':'')+'" data-sub="'+s+'" href="#'+s+'"><span class="badge" style="--color:'+color+'">'+art[s]+'</span><span><strong>'+name+'</strong><small>'+db[s].length+' 道题</small></span>'+icon('right')+'</a>'
 }).join('')||'<div class="empty"><h3>按回车或点击「查询」查找相关题目和答案</h3><button id="resetCat">显示全部科目</button></div>'
}
by('categories').onclick=e=>{const b=e.target.closest('button');if(b){cat=+b.dataset.cat;filter.value='';tileGrid()}}
by('grid').onclick=e=>{
 const link=e.target.closest('[data-results]')
 if(link)openSubject(link.dataset.results,filter.value.trim())
 if(e.target.id==='resetCat'){cat=0;filter.value='';tileGrid();focusInput()}
}
filter.oninput=e=>{if(!e.isComposing)lookupHome(false)}
filter.oncompositionend=()=>lookupHome(false)
function openSubject(s,v){
 if(s!==sub){history.pushState(null,'','#'+s);route(v||'')}
 else if(v){type='全部';q.value=v;chosen=-1;renderedValue=null}
 if(v)submitQuestion()
}
function lookupHome(submit=true){
 const v=filter.value.trim(),key=clean(v)
 if(!key){tileGrid();if(submit)filter.focus();return}
 if(cat){cat=0;tileGrid()}
 const subject=ids.find(s=>subjectNames.get(s).includes(key))
 if(subject&&submit){openSubject(subject);return}
 const tiles=ids.filter(s=>subjectNames.get(s).some(x=>x.includes(key)))
 if(!submit&&tiles.length){tileGrid();return}
 words=terms(v)
 if(!words.length){tileGrid();if(submit)toast('请输入题目关键词');return}
 if(lastHome?.v!==v){
  const groups=approx=>ids.map(s=>({s,rows:ranked(approx,s)})).filter(g=>g.rows.length).sort((a,b)=>b.rows[0][1]-a.rows[0][1])
  let matches=groups(false),approx=false
  if(!matches.length){
   if(tiles.length===1){openSubject(tiles[0]);return}
   matches=groups(true);approx=true
  }
  lastHome={v,matches,approx}
  by('summary').textContent=matches.length?(approx?'相似结果，请核对题干 · ':'')+matches.length+' 门科目有匹配结果，按科目显示最相关的题目':'没有找到匹配的题目'
  by('grid').innerHTML=matches.map(({s,rows})=>{
   const e=rows[0][0]
   return '<section class="preview"><button data-results="'+s+'">'+esc(config[s][0])+'<small>查看本科 '+rows.length+' 题</small>'+icon('right')+'</button><h3>'+highlight(e.q)+'</h3>'+answerMarkup(e)+'</section>'
  }).join('')||'<div class="empty"><h3>试试更短的关键词，或用空格分隔两个词。</h3><button id="resetCat">显示全部科目</button></div>'
 }
 if(!submit)return
 if(lastHome.matches.length===1){openSubject(lastHome.matches[0].s,v);return}
 pending={s:'home',v};saveHistory()
 if(fine.matches)focusInput(true);else filter.blur()
 by('homeSearch').scrollIntoView({block:'start'})
}
by('homeSearch').onsubmit=e=>{e.preventDefault();lookupHome()}
function terms(s){
 const val=s.normalize('NFKC').trim().toLowerCase().replace(/^(?:第\s*\d+\s*题[、:.\s]*|\d+\s*[、.)](?!\d))\s*/,'').replace(/^[【[(]?(?:判断|单选|多选|填空|问答)题[】\]):、]\s*/,'')
 return [...new Set(val.split(/[\s,、。;?!，？！]+/g).map(clean).filter(Boolean))]
}
function fields(e){
 if(!idx.has(e)){
  const raw=(e.r||[]).map(r=>r[1]),original=e.w?[e.w[1]]:(e.x||'').split('\n').filter(Boolean)
  for(const line of original)raw.push(line.replace(/[A-D]+$/,'').replace(/（[^）]*）/g,''))
  const options=[...(e.r||[]).map(r=>r[2]),...Object.values(e.o||{})]
  const values=[[e.q,100],[e.a,72],...raw.map(x=>[x,94]),...options.map(x=>[x,67]),...original.map(x=>[x,65]),...(e.z||'').split(' ').map(x=>[x,58]),[e.k+'题',50]]
  idx.set(e,values.filter(v=>v[0]).map(([s,w])=>[clean(s),null,null,w,s,!!e.r]))
 }
 return idx.get(e)
}
function indexPinyin(f){
 if(f[1]!==null)return
 const [,initial,full]=parts(f[0],f[5])
 f[1]=initial;f[2]=full
}
function score(f,v,approx){
 if(f[0].includes(v))return f[3]+(f[0]===v?18:f[0].startsWith(v)?5:0)
 if(v.length>1&&/[a-z]/.test(v)){
  indexPinyin(f)
  if(f[1].includes(v))return f[3]-9
  if(v.length>2&&f[2].includes(v))return f[3]-13
 }
 if(!approx||v.length<3||/[0-9a-z]/.test(v))return 0
 let n=0
 for(let i=1;i<v.length;i++)if(f[0].includes(v.slice(i-1,i+1)))n++
 const ratio=n/(v.length-1)
 return ratio>=.46&&Array.from(v).filter(c=>f[0].includes(c)).length>=Math.ceil(v.length*2/3)?ratio*f[3]*.43:0
}
function ranked(approx,s){
 const out=[],joint=words.join('')
 for(const e of db[s]){
  let n=0
  const index=fields(e)
  for(const t of words){
   let best=0
   for(const f of index)best=Math.max(best,score(f,t,false))
   if(!best&&approx)for(const f of index)best=Math.max(best,score(f,t,true))
   if(!best){n=0;break}
   n+=best
  }
  if(!n)continue
  if(index.some(f=>f[3]>=94&&f[0]===joint))n+=100
  else if(words.length>1&&index.some(f=>f[3]>=94&&f[0].includes(joint)))n+=35
  out.push([e,n])
 }
 out.sort((a,b)=>b[1]-a[1])
 return approx?out.filter(x=>x[1]>=out[0][1]*.8).slice(0,8):out
}
function find(approx){return words.length?ranked(approx,sub).map(x=>x[0]):db[sub]}
function highlight(s){
 if(!words.length)return esc(s)
 const val=clean(s),latin=words.some(t=>t.length>1&&/[a-z]/.test(t))
 if(!latin&&!words.some(t=>val.includes(t)))return esc(s)
 const lines=latin?parts(s,sub==='badminton'):[val],chars=Array.from(s),off=[],set=new Set()
 chars.forEach((c,i)=>{for(const z of clean(c))off.push(i)})
 for(const t of words)for(const line of [lines[0],...(t.length>1&&/[a-z]/.test(t)?[lines[1]]:[])]){
  let p=line.indexOf(t)
  while(p>=0){for(let i=p;i<p+t.length;i++)set.add(off[i]);p=line.indexOf(t,p+t.length)}
 }
 return chars.map((c,i)=>(set.has(i)&&!set.has(i-1)?'<mark>':'')+esc(c)+(set.has(i)&&!set.has(i+1)?'</mark>':'')).join('')
}
function answerMarkup(e){
 let a=!e.a?'<div class="ans missing">资料未给出答案</div>':'<div class="ans '+(e.a==='错误'?'bad':'')+'"><span class="label">'+(e.g===1?'作答记录':e.g===5?'标准答案':'答案')+'</span>'+(e.b&&e.b!==e.a?'<span class="letter">'+esc(e.b)+'</span>':'')+'<b>'+highlight(e.a)+'</b></div>'
 if(e.t)a+='<div class="note">'+esc(e.t)+'</div>'
 return a
}
function card(e){
 const open=expanded.has(e.id),fav=stars.has(e.id),seen=answers||shown.has(e.id)||open
 const btn='<div class="tools"><button data-action="star" title="收藏" aria-label="'+(fav?'取消收藏':'收藏此题')+'" aria-pressed="'+fav+'">'+icon('star')+'</button><button data-action="expand" aria-label="'+(open?'收起原题':'查看原题及答案')+'" aria-expanded="'+open+'">'+icon('down')+'</button></div>'
 let a=seen?answerMarkup(e):'<div class="ans"><button data-action="show">查看答案</button></div>'
 if(open){
  let op=Object.entries(e.o||{}).map(([k,v])=>'<p class="'+(e.b?.includes(k)?'correct':'')+'">'+k+'. '+highlight(v)+'</p>').join('')
  if(e.r){
   const word=e.w?'<p><small>Word 第 '+e.w[0]+' 段　</small>'+highlight(e.w[1])+'</p>':''
   const excel=e.r.map(([i,s,a])=>'<p><small>Excel 第 '+i+' 行　</small>'+highlight(s)+'　'+highlight(a||'（未给出答案）')+'</p>').join('')
   a+='<div class="origin">'+word+excel+'</div>'
  }else{
   const src=labels[e.s[0]]+' · 整理行 '+e.s[1]
   a+='<div class="origin"><small>'+esc(src)+(e.g===1?' · 原答卷未列标准答案':'')+'</small>'+(e.x?'<p>'+highlight(e.x)+'</p>':op||'<p>'+highlight(e.q)+'</p>')+'</div>'
  }
 }else if(words.length&&seen){
  const extra=words.filter(t=>!fields(e).slice(0,e.a?2:1).some(f=>score(f,t,false)))
  if(extra.length){const item=fields(e).find(f=>f[3]>=65&&extra.some(t=>score(f,t,false)));if(item)a+='<div class="peek">相关原文　'+highlight(item[4])+'</div>'}
 }
 return '<article data-id="'+e.id+'"><div class="ques" data-action="expand"><span class="tag '+e.k+'">'+e.k+'题</span><h2>'+highlight(e.q)+'</h2></div>'+btn+a+'</article>'
}
function fits(e,t){return t==='全部'||e.k===t||(t==='收藏'&&stars.has(e.id))}
function tabs(){
 by('tabs').innerHTML=kinds.map(t=>'<button data-kind="'+t+'" aria-pressed="'+(t===type)+'">'+(t==='收藏'?icon('star'):'')+t+'<small>'+all.filter(e=>fits(e,t)).length+'</small></button>').join('')
 by('tabs').classList.toggle('long',kinds.length>5)
}
function addCards(){
 const n=list.querySelectorAll('article').length
 list.insertAdjacentHTML('beforeend',hits.slice(n,limit).map(card).join(''))
 by('tail').innerHTML=hits.length>limit?'<button id="more">继续加载 · 还有 '+(hits.length-limit)+' 道</button>':''
}
function more(){if(hits.length>limit){limit+=40;addCards()}}
by('tail').onclick=e=>{if(e.target.id==='more')more()}
function render(reset=true){
 renderedValue=q.value
 chosen=-1;limit=40;words=terms(q.value);all=find(false);let approx=false
 if(!all.length&&words.length){all=find(true);approx=!!all.length}
 hits=all.filter(e=>fits(e,type))
 if(type==='收藏'&&!words.length){const order=[...stars].reverse();hits.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id))}
 by('quick').hidden=!!q.value||type==='收藏';by('slash').hidden=!!q.value;by('clear').hidden=!q.value
 tabs()
 by('status').innerHTML=(words.length?(approx?'相似结果，请核对题干 · ':'找到 ')+hits.length+' 道题':type==='收藏'?'已收藏 '+hits.length+' 道题':'')+(type!=='全部'&&words.length?'<button data-all>查看全部题型</button>':'')
 list.innerHTML='';addCards()
 if(!hits.length){
  const empty=type==='收藏'&&!stars.size,other=type!=='全部'&&all.length
  list.innerHTML='<div class="empty"><h3>'+(empty?'还没有收藏的题目':'没有找到匹配的题目')+'</h3><p>'+(empty?'点击题目右侧的星标即可收藏。':other?'其他题型中有符合条件的结果。':'试试更短的关键词，或用空格分隔两个词。')+'</p><button data-action="'+(other||empty?'all':'reset')+'">'+(other||empty?'查看全部题型':'清空搜索')+'</button></div>'
 }
 if(reset)window.scrollTo(0,0)
}
function restart(){expanded.clear();shown.clear();render()}
function focusInput(select=true){const el=sub?q:filter;el.focus({preventScroll:true});if(select)el.select()}
function search(v,now=false){
 saveHistory();q.value=v;type='全部';restart();queueHistory(now)
 if(fine.matches||!v)focusInput()
}
function submitQuestion(){
 if(!sub||typing)return
 if(!terms(q.value).length){focusInput();toast('请输入题目关键词');return}
 queueHistory(true)
 if(renderedValue!==q.value)restart()
 if(!hits.length&&all.length){type='全部';render(false)}
 if(fine.matches)focusInput(true);else q.blur()
 if(!hits.length){window.scrollTo(0,0);return}
 chosen=Math.max(0,chosen)
 const item=hits[chosen]
 shown.add(item.id)
 while(chosen>=limit)more()
 const row=list.children[chosen]
 if(!answers)row.outerHTML=card(item)
 const active=list.children[chosen]
 active.classList.add('chosen')
 let hint=by('status').querySelector('strong')
 if(!hint){hint=document.createElement('strong');by('status').prepend(hint)}
 hint.textContent='已定位第 '+(chosen+1)+' 题'
 const top=$('header').getBoundingClientRect().bottom+by('sticky').offsetHeight
 if(chosen===0&&active.getBoundingClientRect().bottom<=innerHeight&&active.getBoundingClientRect().top>=top)return
 window.scrollBy(0,active.getBoundingClientRect().top-top-(chosen?8:by('status').offsetHeight))
}
by('questionSearch').onsubmit=e=>{e.preventDefault();submitQuestion()}
function toggle(set,key){if(!set.delete(key))set.add(key)}
list.onclick=e=>{
 const b=e.target.closest('[data-action]');if(!b)return
 const action=b.dataset.action
 if(action==='all'){type='全部';restart();return}
 if(action==='reset'){search('');return}
 if(action==='expand'&&b.classList.contains('ques')&&window.getSelection()?.toString())return
 const node=b.closest('article'),id=+node.dataset.id
 saveHistory()
 if(action==='star'){
  toggle(stars,id);write(storeKey(sub,'stars'),[...stars]);tabs()
  if(type==='收藏'){render(false);return}
 }
 if(action==='show')shown.add(id)
 if(action==='expand')toggle(expanded,id)
 node.outerHTML=card(hits.find(v=>v.id===id))
}
by('tabs').onclick=e=>{const b=e.target.closest('[data-kind]');if(b){type=b.dataset.kind;restart()}}
by('status').onclick=e=>{if(e.target.closest('button')){type='全部';restart()}}
by('switch').onclick=()=>{answers=!answers;by('switch').setAttribute('aria-checked',answers);expanded.clear();shown.clear();render(false)}
by('quick').onclick=e=>{const b=e.target.closest('button');if(b)search(b.textContent,true)}
by('clear').onclick=()=>search('')
by('slash').onclick=()=>focusInput()
by('up').onclick=()=>{window.scrollTo(0,0);focusInput()}
q.oncompositionstart=()=>{typing=true;clearTimeout(historyToken)}
function liveQuery(){if(renderedValue!==q.value){restart();queueHistory()}}
q.oncompositionend=()=>{typing=false;liveQuery()}
q.oninput=e=>{if(!typing&&!e.isComposing)liveQuery()}
q.onblur=saveHistory
window.addEventListener('pagehide',saveHistory)
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveHistory();clock()})
window.addEventListener('scroll',()=>{
 by('up').hidden=!sub||window.scrollY<450
 if(sub&&window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-220)more()
},{passive:true})
document.addEventListener('keydown',e=>{
 if(typing||e.isComposing||e.keyCode===229||e.ctrlKey||e.metaKey||e.altKey||dialog.open)return
 if(e.key==='/'||e.key==='、'&&e.code==='Slash'){e.preventDefault();focusInput()}
 if(e.key==='Escape'){e.preventDefault();if(sub)search('');else{filter.value='';tileGrid()}}
 if(e.target!==q||!sub)return
 if(hits.length&&['ArrowDown','ArrowUp'].includes(e.key)){
  by('status').querySelector('strong')?.remove()
  e.preventDefault();list.querySelector('.chosen')?.classList.remove('chosen');chosen=Math.max(0,Math.min(hits.length-1,chosen+(e.key==='ArrowDown'?1:-1)))
  if(chosen>=limit)more()
  let row=list.children[chosen];row.classList.add('chosen');row.scrollIntoView({block:'nearest'})
 }
})
const duration=1200000, timerKey='bq1:timer'
let timer=read(timerKey,{left:duration,end:0})
function clock(){
 let ms=timer.end?Math.max(0,timer.end-Date.now()):timer.left
 if(timer.end&&!ms){timer={left:0,end:0};write(timerKey,timer);toast('20 分钟已到')}
 const t=Math.ceil(ms/1000)
 by('clock').hidden=!sub&&ms===duration
 by('time').textContent=String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')
 by('time').classList.toggle('late',t<=120)
 const state=timer.end?'暂停':ms===duration?'开始计时':ms?'继续':'重新计时'
 if(state!==by('play').title){
  by('play').innerHTML=icon(timer.end?'pause':'play')+'<span>'+state+'</span>';by('play').title=state;by('play').setAttribute('aria-label',state)
 }
 by('reset').hidden=ms===duration&&!timer.end
}
by('play').onclick=()=>{timer=timer.end?{left:Math.max(0,timer.end-Date.now()),end:0}:{left:timer.left||duration,end:Date.now()+(timer.left||duration)};write(timerKey,timer);clock()}
by('reset').onclick=()=>{timer={left:duration,end:0};write(timerKey,timer);clock()}
setInterval(()=>{if(timer.end)clock()},500)
function route(initial=''){
 typing=false
 saveHistory();if(dialog.open)dialog.close()
 const s=location.hash.slice(1)
 sub=solo?'badminton':ids.includes(s)?s:''
 by('home').hidden=!!sub;by('subject').hidden=!sub;by('up').hidden=true
 document.body.classList.toggle('inside',!!sub)
 if(solo)document.querySelectorAll('a[href="#home"]').forEach(a=>a.href='./sports/')
 window.scrollTo(0,0);clock()
 if(!sub){document.title='体育题库速查';filter.value='';cat=0;tileGrid();return}
 const [name,,suggestions,color]=config[sub]
 document.title=name+'题库 · 体育速查';by('crumb').textContent=name
 by('heading').innerHTML='<span class="emblem" style="--color:'+color+'">'+art[sub]+'</span><h1>'+name+'</h1><small>'+db[sub].length+' 道题</small>'
 type='全部';q.value=typeof initial==='string'?initial:'';stars=new Set(read(storeKey(sub,'stars'),[]))
 kinds=['全部',...['判断','单选','多选','填空','问答'].filter(t=>db[sub].some(e=>e.k===t)),'收藏']
 by('quick').innerHTML='<span>快速查找</span>'+suggestions.split(' ').map(s=>'<button>'+esc(s)+'</button>').join('')
 restart();if(fine.matches)focusInput()
}
window.addEventListener('hashchange',route)
window.addEventListener('storage',e=>{
 if(e.key===timerKey){timer=read(timerKey,{left:duration,end:0});clock()}
 if(sub&&e.key===storeKey(sub,'stars')){stars=new Set(read(e.key,[]));render(false)}
 if(dialog.open&&currentModal==='history'&&e.key?.endsWith(':history'))historyView()
})
route()
// Prepare text and pinyin in small idle batches. Queries can also index on demand.
const waiting=Object.values(db).flat(),pinyinQueue=[]
function warmIndex(deadline){
 const start=performance.now()
 while((waiting.length||pinyinQueue.length)&&performance.now()-start<4&&(!deadline||deadline.didTimeout||deadline.timeRemaining()>1)){
  if(waiting.length)pinyinQueue.push(...fields(waiting.pop()))
  else indexPinyin(pinyinQueue.pop())
 }
 if(waiting.length||pinyinQueue.length)scheduleIndex()
}
function scheduleIndex(){
 if(window.requestIdleCallback)requestIdleCallback(warmIndex,{timeout:250})
 else setTimeout(warmIndex,20)
}
scheduleIndex()

