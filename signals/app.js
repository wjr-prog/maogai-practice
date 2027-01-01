const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const shapes={
 pencil:'m4 16-1 5 5-1L21 7l-4-4ZM14 6l4 4',
 cards:'M5 5h14a2 2 0 0 1 2 2v10H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM6 20h12M8 9h8M8 13h4',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 repeat:'M3 11a9 9 0 1 1 2 7M3 4v7h7m2-4v6l4 2',
 help:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M9 9a3 3 0 1 1 4.3 2.7Q12 12.4 12 14m0 3v.15',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
 moon:'M20.8 14A9.2 9.2 0 0 1 10 3.2a9.2 9.2 0 1 0 10.8 10.8Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20m0-16-1.5 1.5m-13 13L4 20',
 bookmark:'M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16l-6-4Z',
 shuffle:'M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3M14 9q2-3 4-3h3m-3-3 3 3-3 3',
 grid:'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
 prev:'m15 5-7 7 7 7',next:'m9 5 7 7-7 7',close:'m6 6 12 12M6 18 18 6',check:'m4 12 5 5L20 6',
 eye:'M2 12Q12-4 22 12 12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 focus:'m12 2 2.9 6.5L22 10l-5.2 4.6L18 22l-6-3.8L6 22l1.2-7.4L2 10l7.1-1.5Z',
 loop:'M3 9q1-5 6-5h10l-3-3m3 3-3 3M21 15q-1 5-6 5H5l3-3m-3 3 3 3'
}
function icon(k){return '<svg aria-hidden="true" class="ico" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="'+shapes[k]+'"/></svg>'}
all('[data-i]').forEach(e=>e.innerHTML=icon(e.dataset.i))
const chapters=['全部章节','绪论','确知信号','随机过程','信道','模拟调制','数字基带传输','数字带通传输']
const topics={"1":{"A":[1,13],"B":[3,5],"C":[4,7,6,186],"D":[12,9]},"2":{"A":[171,40,39,41,42,43,173,44,174,45,46,175],"B":[176,49,177,178,50,179,180],"C":[28,55,181,182,183,21,184,53,49,66,58,39],"D":[182,21,41,61,185]},"3":{"A":[188,66,70],"B":[67,187,68,57,69,45],"C":[62,73,63,72,64],"D":[74,75,76]},"4":{"A":[189,87,88,190,191,89],"B":[62,63,73,77,192,78,82,81,83,79]},"5":{"A":[95,97,99,101,92,24,193],"B":[102,103,108,107,109],"C":[104,194,105]},"6":{"A":[117,118,123,125],"B":[120,195,121],"C":[129,130,133,138,140,141,143,144]},"7":{"A":[196,153,154,155,197,152],"B":[147,148,198,162,135,158,165,167,169,170,199,164],"C":[60,59]}}
const topicNames=[[],['系统','信息','速率','指标'],['变换对','性质','概念','自测'],['统计','平稳','噪声','窄带'],['信道模型','容量与链路'],['调幅','解调与角调','抗噪'],['码型','功率谱','传输'],['调制解调','性能','匹配滤波']]
for(const g of Object.values(topics))g.must=[...new Set(Object.values(g).flat())]
topics[0]={must:[...new Set(Object.values(topics).flatMap(g=>g.must))]}
const storeKey='signals.recall.1'
let state={topic:'',ch:0,tab:'learn',filter:'all',scores:{},star:{},last:{},dark:false,order:null,results:{},mode:'all',mix:null}
try{Object.assign(state,JSON.parse(localStorage.getItem(storeKey)))}catch{}
if(state.order)state.order.push(...cards.map(c=>c.id).filter(id=>!state.order.includes(id)))
let notes=false,strokes=[],open=false,fromIndex=false,list=[],active,tid,priorY=0
const key=()=>[state.tab,state.ch,state.tab==='quiz'?state.mode:state.filter].join('-')+(state.topic?'-'+state.topic:'')
function save(){try{localStorage.setItem(storeKey,JSON.stringify(state))}catch{notice('当前浏览器无法保存进度')}}
function notice(t){clearTimeout(tid);$('#toast').textContent=t;tid=setTimeout(()=>$('#toast').textContent='',1800)}
function theme(){
 document.documentElement.classList.toggle('dark',state.dark)
 $('#theme').innerHTML=icon(state.dark?'sun':'moon')
 $('#theme').title=state.dark?'浅色模式':'深色模式'
 $('#theme').setAttribute('aria-label',$('#theme').title)
 $('meta[name=theme-color]').content=state.dark?'#111926':'#f5f8fe'
}
function waveform(){
 let g=''
 for(let k=0;k<34;k++){
  let v=k/33,h=94+38*v
  g+='<path d="M-12 '+h+' C125 '+(10+176*v)+' 213 '+(195-100*v)+' 372 '+(93+43*v)+' S602 '+(-32+228*v)+' 830 '+(102-44*v)+'" stroke="var(--wave)" stroke-opacity="'+(.115+.15*(1-v))+'"/>'
 }
 for(let k=0;k<16;k++)g+='<path d="M-10 '+(100-k)+' Q180 '+(190-6*k)+' 420 '+(115+k)+' T820 '+(73+2*k)+'" stroke="var(--aqua)" stroke-opacity=".18"/>'
 return '<svg class="wave" aria-hidden="true" viewBox="0 0 810 165" preserveAspectRatio="none" fill="none" stroke-width=".9">'+g+'</svg>'
}
const art=waveform()
const pending=x=>state.scores[x.id]>0&&state.scores[x.id]<3
function meta(c){return (c.focus?'串讲主题':'课程补充')+(c.hw?'　·　关联 '+c.hw.replaceAll(',','、'):'')}
function star(c){return '<button class="icon '+(state.star[c.id]?'saved':'')+'" data-star="'+c.id+'" aria-label="'+(state.star[c.id]?'取消收藏':'收藏卡片')+'" aria-pressed="'+!!state.star[c.id]+'">'+icon('bookmark')+'</button>'}
const clean=s=>s.toLowerCase().replace(/\s+/g,'')
const plain=s=>s.replace(/<[^>]*>/g,'').replaceAll('&lt;','<').replaceAll('&gt;','>')
const findText=cards.map(c=>clean(chapters[c.ch]+plain(c.q+c.a+c.n)+meta(c)))
function shuffle(a){
 for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function sync(){
 const {ch,filter,tab,scores}=state
 const groups=tab!=='quiz'&&topics[ch]
 if(!groups||!groups[state.topic])state.topic=''
 const topic=groups&&groups[state.topic]
 $('#topics').hidden=!groups
 if(groups){
   $('#topics').innerHTML=['','must',...Object.keys(groups).filter(k=>k!=='must')].map(k=>'<button data-topic="'+k+'" aria-pressed="'+(state.topic===k)+'">'+(k?(k==='must'?(ch?'必背':'七章必背'):topicNames[ch][k.charCodeAt(0)-65])+' <small>'+groups[k].length+'</small>':ch?'全章':'全部卡片')+'</button>').join('')
 }
 const ok=cards.filter(c=>scores[c.id]===3).length, pc=Math.round(ok/cards.length*100)+'%'
 $('#stats').textContent='已掌握 '+ok+' / '+cards.length+' 张'
 $('#compact').textContent='已掌握 '+ok+' / '+cards.length
 $('#pc').textContent=pc;$('#fill').style.width=pc
 $('#due').textContent=cards.filter(pending).length||''
 const quiz=tab==='quiz'
 $('.progress strong').textContent=quiz?'刷题进度':'掌握进度'
 $('#toolbar').style.display=quiz?'none':''
 $('#quizTools').hidden=!quiz
 const base=quiz?quizCards():cards.filter(c=>(tab!=='review'||pending(c))&&(filter==='all'||(filter==='star'?state.star[c.id]:c[filter])))
 const counts=chapters.map((_,j)=>base.filter(c=>state.topic==='must'?topics[j].must.includes(c.id):!j||c.ch===j).length)
 $('#chapters').innerHTML=chapters.map((name,j)=>'<button data-ch="'+j+'" class="'+(ch===j?'on':'')+'">'+(j?'<span>0'+j+'</span>':icon('grid'))+name+'<small>'+counts[j]+'</small></button>').join('')
 $('#pick').innerHTML=chapters.map((name,j)=>'<option value="'+j+'">'+(j?'0'+j+'  ':'')+name+' ('+counts[j]+')</option>').join('')
 $('#pick').value=ch
 for(let e of all('[data-tab],[data-f]')){
  const on=e.dataset.tab===tab||e.dataset.f===filter
  e.classList.toggle('on',on);e.setAttribute('aria-pressed',on)
 }
 const isList=tab==='index'&&!fromIndex
 $('#search').classList.toggle('show',isList)
 $('#random').hidden=isList;$('#random').style.display=isList?'none':''
 $('#random').classList.toggle('on',!!state.order)
 $('#random').setAttribute('aria-pressed',!!state.order)
 const q=tab==='index'?clean($('#query').value):''
 list=base.filter(c=>(topic?topic.includes(c.id):!ch||c.ch===ch)&&(!q||findText[c.id-1].includes(q)))
 const order=quiz?state.mix:state.order
 if(topic&&(!order||tab==='index'))list.sort((a,b)=>topic.indexOf(a.id)-topic.indexOf(b.id))
 if(order&&tab!=='index')list.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id))
 active=list.find(c=>c.id===state.last[key()])||list[0]
 if(active)state.last[key()]=active.id
 save()
}
const stage=$('#stage')
function draw(){
 sync()
 if(state.tab==='quiz')return showQuiz()
 if(!list.length){
  let review=state.tab==='review',starred=state.filter==='star',reset=state.ch||state.filter!=='all'||$('#query').value
  stage.innerHTML='<div class="card empty">'+icon(starred?'bookmark':review?'check':'search')+'<h2>'+(starred?'这里还没有收藏':review?'暂时没有待复习卡片':'没有匹配的卡片')+'</h2><p>'+(starred?'点击卡片右上角的书签即可收藏。':review?'标记为「没记住」或「不太熟」的卡片会出现在这里。':'试试其他章节或关键词。')+'</p><button class="mainbtn" data-act="reset">'+(reset?'清除筛选':'回到记忆卡片')+'</button></div>';return
 }
 if(state.tab==='index'&&!fromIndex){
 stage.innerHTML='<div class="summary">共 '+list.length+' 张　·　点击问题开始回忆</div><div class="list">'+list.map(c=>'<div class="row"><button data-id="'+c.id+'"><small>'+chapters[c.ch]+'　·　'+meta(c)+(state.scores[c.id]===3?'　✓ 已掌握':pending(c)?'　待复习':'')+'</small>'+c.q+'</button>'+star(c)+'</div>').join('')+'</div>';return
 }
 const c=active,n=list.indexOf(c)+1
 let head='<div class="metadata"><span class="badge">'+icon('book')+(state.topic&&state.ch&&state.ch!==c.ch?'关联 · ':'')+'第 '+c.ch+' 章 · '+chapters[c.ch]+'</span><span>'+(c.focus?'串讲重点':c.hw?'作业关联':'课程补充')+'</span>'+star(c)+'</div>'
 const status=state.scores[c.id]
 let body=open?'<div class="back"><h2>'+c.q+'</h2><div class="answer">'+c.a+'</div><div class="reason">'+c.n+'</div>'+(c.art?figure(c.art):'')+'</div><div class="context"><span>'+meta(c)+'</span><button data-act="flip">收起答案</button></div>':art+'<div class="front" data-act="flip"><h1>'+c.q+'</h1><p>'+(status===3?'已掌握 · 试试还能不能说完整':status?'再想一遍，看看卡在哪里':'先试着回忆，再查看答案')+'</p></div>'
 const action=open?'<div class="ratings">'+['没记住','不太熟','记住了'].map((s,i)=>'<button data-rate="'+(i+1)+'" class="'+(status===i+1?'done':'')+'">'+icon(['close','loop','check'][i])+s+'</button>').join('')+'</div>':'<button data-act="flip" class="mainbtn">'+icon('eye')+'查看答案</button>'
 const move=(s,t)=>'<button class="arrow" data-act="'+s+'" aria-label="'+t+'" '+(list.length===1?'disabled':'')+'>'+icon(s)+'</button>'
 stage.innerHTML=(fromIndex?'<button class="summary" data-act="back">← 返回索引</button>':'')+'<section class="card '+(open?'':'face')+'">'+head+body+'</section><div class="controls">'+move('prev','上一张')+action+move('next','下一张')+'</div><div class="pager"><span>'+n+'</span><div><b style="width:'+100*n/list.length+'%"></b></div>'+list.length+'</div>'
 if(open&&c.art)wireFigure(c.art)
 const pencil=document.createElement('button')
 pencil.className='icon pencil'+(notes?' saved':'');pencil.dataset.act='note';pencil.title='手写草稿';pencil.setAttribute('aria-label','手写草稿')
 pencil.innerHTML=icon('pencil')
 $('.metadata').insertBefore(pencil,$('.metadata [data-star]'))
 if(notes){
   $('.controls').insertAdjacentHTML('beforebegin','<div id="pad"><div>草稿 · 换卡即清空<button data-act="undo">撤销</button><button data-act="erase">清空</button></div><canvas aria-label="手写草稿区"></canvas></div>')
   initPad()
 }
}
function initPad(){
 const pad=$('canvas'),ctx=pad.getContext('2d')
 pad.width=1440;pad.height=640
 ctx.strokeStyle='#3254a1';ctx.lineWidth=4;ctx.lineCap='round';ctx.lineJoin='round'
 function start([x,y]){ctx.beginPath();ctx.moveTo(x,y)}
 function add([x,y]){ctx.lineTo(x,y);ctx.stroke()}
 for(const path of strokes){start(path[0]);path.forEach(add)}
 const pt=e=>{const b=pad.getBoundingClientRect();return[(e.clientX-b.left)*pad.width/b.width,(e.clientY-b.top)*pad.height/b.height]}
 pad.onpointerdown=e=>{if(!e.isPrimary)return;pad.setPointerCapture(e.pointerId);strokes.push([pt(e)]);start(pt(e))}
 pad.onpointermove=e=>{if(!pad.hasPointerCapture(e.pointerId))return;strokes[strokes.length-1].push(pt(e));add(pt(e))}
 pad.onpointerup=e=>{if(pad.hasPointerCapture(e.pointerId))pad.releasePointerCapture(e.pointerId)}
}
function go(id){
 strokes=[];notes=false
 if(id)state.last[key()]=id
 open=false;draw()
 if(window.scrollY>0)window.scrollTo(0,0)
}
function tab(t){
 fromIndex=false;state.tab=t;state.topic='';state.filter='all';state.ch=0;$('#query').value='';go()
}
function rate(value){
 if(!open||!active)return
 const n=list.indexOf(active),id=active.id
 state.scores[id]=value
 const next=list[(n+1)%list.length]
 go(next.id)
 if(value===3&&state.tab==='review')notice('已掌握，移出待复习')
 else if(value<3)notice('已放入待复习')
 else notice('已记为掌握')
}
function act(s){
 if(s==='reset'){if(!state.ch&&state.filter==='all'&&!$('#query').value)tab('learn');else tab(state.tab);return}
 if(s==='back'){fromIndex=open=false;draw();window.scrollTo(0,priorY);return}
 if(!active||state.tab==='index'&&!fromIndex)return
 if(s==='note'){notes=!notes;draw();if(notes)$('#pad').scrollIntoView({block:'nearest'});return}
 if(s==='erase'){strokes=[];initPad();return}
 if(s==='undo'){strokes.pop();initPad();return}
 if(s==='flip'){open=!open;draw();if(!open)window.scrollTo(0,0);else if(innerWidth<790)stage.scrollIntoView({block:"start"});return}
 go(list[(list.indexOf(active)+(s==='prev'?-1:1)+list.length)%list.length].id)
}
document.addEventListener('click',e=>{
 const el=e.target.closest('button,[data-act]');if(!el)return
 const d=el.dataset
 if(d.tab)tab(d.tab)
 else if(d.mode){state.mode=d.mode;go()}
 else if(d.choice!==undefined)answerQuiz(+d.choice)
 else if(d.next)go(+d.next)
 else if(d.topic!==undefined){state.topic=d.topic;fromIndex=false;go()}
 else if(d.f){state.filter=d.f;fromIndex=false;go()}
 else if(d.ch)chapter(+d.ch)
 else if(d.star){
  const id=d.star;state.star[id]=!state.star[id];save()
  if(state.filter==='star'){notes=false;strokes=[];open=false;draw()}
  else el.outerHTML=star(cards[id-1])
  notice(state.star[id]?'已收藏':'已取消收藏')
 }
 else if(d.id){priorY=window.scrollY;fromIndex=true;go(+d.id)}
 else if(d.rate)rate(+d.rate)
 else if(d.act)act(d.act)
})
$('#theme').onclick=()=>{state.dark=!state.dark;theme();save()}
$('#info').onclick=()=>$('#guide').showModal()
$('#close').onclick=()=>$('#guide').close()
$('#find').onclick=()=>{tab('index');$('#query').focus()}
$('#clear').onclick=()=>{$('#query').value='';draw();$('#query').focus()}
$('#query').oninput=draw
function chapter(ch){
 if(state.topic!=='must')state.topic=''
 state.ch=ch;fromIndex=false;go()
}
$('#pick').onchange=e=>chapter(+e.target.value)
$('#random').onclick=()=>{
 if(state.order){state.order=null;go();notice('已恢复顺序');return}
 state.order=shuffle(cards.map(c=>c.id));delete state.last[key()];go();notice('已打乱顺序')
}
document.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||e.repeat||$('#guide').open||e.target.matches('input,select,textarea'))return
 if(e.key==='/' ){e.preventDefault();$('#find').click()}
 if(state.tab==='quiz')return
 if(e.key===' '&&!e.target.matches('button')){e.preventDefault();act('flip')}
 if(e.key==='ArrowRight')act('next')
 if(e.key==='ArrowLeft')act('prev')
 if(['1','2','3'].includes(e.key))rate(+e.key)
 if(e.key==='Escape'&&fromIndex)act('back')
})
$('#mix').onclick=()=>{
 state.mix=state.mix?null:shuffle(drills.map(d=>d.id))
 delete state.last[key()];go()
}
function route(){
 const m=location.hash.match(/^#(must|ch)([1-7]?)$/)
 if(m||location.hash==='#fourier'){
  state.ch=m?Number(m[2]):2;state.tab='learn';state.filter='all'
  state.topic=!m?'A':m[1]==='must'?'must':''
 }else if(location.hash==='#quiz'){
  if(state.tab!=='quiz'){state.tab='quiz';state.filter='all';state.ch=0;state.mode='all'}
 }else return false
 history.replaceState(null,'',location.pathname+location.search)
 fromIndex=false;$('#query').value='';go()
 return true
}
window.addEventListener('hashchange',route)
theme();if(!route())draw()
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>notice('离线缓存不可用，仍可在线学习'))
