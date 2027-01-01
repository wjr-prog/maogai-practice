const svg=(h,body)=>'<svg viewBox="0 0 360 '+h+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">'+body+'</svg>'
const line=(d,dim=false)=>'<path d="'+d+'" '+(dim?'stroke="var(--sub)" opacity=".5" stroke-width="1"':'')+'/>'
const txt=(x,y,s)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="currentColor" stroke="none">'+s+'</text>'
const plot=(n,fn)=>line(Array.from({length:n+1},(_,i)=>(i?'L':'M')+fn(i/n).map(v=>v.toFixed(2)).join(' ')).join(''))
const blocks={
 system:['信源 发送 信道 接收 信宿','噪声'],base:['码型 发滤 信道 收滤 抽判','噪声'],eq:['收滤 均衡 抽样 判决'],dsb:['消息 乘载波 信道 乘本振 低通'],env:['带通 包检 隔直 输出'],fm:['限幅 微分 包检 隔直 低通'],fsk:['带通₁ 检波 抽样','带通₂ 检波 抽样','比较'],dpsk:['直通','延迟T','相乘 → 低通 → 判决']
}
function flow(k){
 const [a,b,c]=blocks[k]
 function row(s,y,w){
 let arr=s.split(' '),dx=w/arr.length
 return arr.map((v,i)=>{const x=i*dx+3
 return '<rect x="'+x+'" y="'+y+'" width="'+(dx-19)+'" height="30" rx="5" stroke-width="1.2"/>'+txt(x+(dx-19)/2,y+20,v)+(i===arr.length-1?'':line('M'+(x+dx-19)+' '+(y+15)+'h18l-5 -4m5 4-5 4'))}).join('')
 }
 if(c){const w=k==='fsk'?273:86
 return svg(94,row(a,5,w)+row(b,56,w)+line('M'+(w-16)+' 20h29v51h-29m29-25h24l-5 -4m5 4-5 4')+txt((w+390)/2,51,c))}
 return svg(b?79:42,row(a,4,370)+(b?line('M178 56V35l-4 5m4 -5l4 5')+txt(178,72,b):''))
}
function graph(k){
 if(blocks[k])return flow(k)
 const axis=line('M12 73H349 M180 8V126',true),pi=Math.PI
 if(k==='lines'||k==='bands')return svg(110,line('M9 76H351M180 8V80',true)+line(k==='lines'?'M88 76V22l-4 6m4 -6l4 6M272 76V22l-4 6m4 -6l4 6':'M51 76V22H125V76 M235 76V22H309V76')+txt(88,98,'−f₀')+txt(272,98,'f₀')+txt(180,98,'0')+txt(132,18,k==='lines'?'A²/4':'n₀/2')).replaceAll('f₀',k==='bands'?'f<tspan baseline-shift="sub" font-size="10">c</tspan>':'f₀')
 if(k==='unittri'||k==='triangle'||k==='corr')return svg(140,axis+line('M15 73H45L180 16 315 73H345')+(k==='corr'?plot(320,t=>[45+270*t,73-57*(1-Math.abs(t*2-1))*Math.cos(10*pi*t)])+line('M45 73L180 130 315 73',true):'')+txt(43,92,k==='corr'?'−1':'−T')+txt(318,92,k==='corr'?'1':'T')+txt(337,65,k==='unittri'?'t':'τ')+txt(215,17,k==='corr'?'R(τ)':k==='unittri'?'1':'A²T'))
 if(k==='match')return svg(114,line('M4 79H165M195 79H355',true)+line('M24 79L130 13V79 M229 79V13L335 79')+txt(24,98,'0')+txt(130,98,'T')+txt(229,98,'0')+txt(335,98,'T')+txt(60,22,'s(t)')+txt(305,22,'h(t)')+txt(180,47,'→'))
 if(k==='eye')return svg(148,line('M8 73H352M180 13V130',true)+[0,1,2].map(i=>line('M18 '+(18+i*5)+'C112 18 87 122 180 '+(122-i*5)+'S255 18 342 '+(18+i*5)+'M18 '+(122-i*5)+'C112 122 87 18 180 '+(18+i*5)+'S255 122 342 '+(122-i*5))).join('')+line('M164 73V29l-4 6m4 -6l4 6')+txt(212,53,'余量')+txt(180,144,'最佳抽样')+txt(313,65,'门限'))
 if(k==='iq')return svg(184,line('M55 90H305 M180 5V175',true)+'<circle cx="180" cy="90" r="64" stroke-dasharray="3 3"/>'+[[244,90,'00',25,4],[180,26,'10',20,-4],[116,90,'11',-24,4],[180,154,'01',22,11]].map(([x,y,s,a,b])=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="currentColor"/>'+txt(x+a,y+b,s)).join('')+txt(307,83,'I')+txt(165,16,'Q'))
 if(k==='compare'||k==='side')return svg(115,(k==='compare'?['2PSK','2FSK','2ASK']:['SSB','VSB','DSB']).map((s,i)=>txt(31,23+i*36,s)+'<rect x="64" y="'+(9+36*i)+'" rx="4" width="'+(k==='compare'?[57,114,228]:[114,159,228])[i]+'" height="18" fill="currentColor" stroke="none" opacity="'+(.58+.2*i)+'"/>'+txt(326,23+36*i,(k==='compare'?['r','2r','4r']:['W','W + 残边','2W'])[i])).join(''))
 if(k==='am')return svg(147,axis+plot(740,t=>[12+336*t,73-(37+24*Math.cos(4*pi*t))*Math.cos(52*pi*t)])+plot(150,t=>[12+336*t,36-24*Math.cos(4*pi*t)])+plot(150,t=>[12+336*t,110+24*Math.cos(4*pi*t)]))
 if(k==='sinc'||k==='nyquist'){
 const w=plot(330,t=>{let z=(t-.5)*8*pi;return[12+336*t,73-57*(z?Math.sin(z)/z:1)]})
 return svg(124,axis+w+[-3,-2,-1,1,2,3].map(i=>'<circle cx="'+(180+i*42)+'" cy="73" r="2.6" fill="currentColor"/>').join('')+txt(138,111,k==='sinc'?'−1/T':'−T')+txt(222,111,k==='sinc'?'1/T':'T')+txt(180,111,'0')+txt(340,63,k==='sinc'?'f':'t'))
 }
 throw Error(k)
}
function levels(k,s){
 let bits=[...s].map(Number),sign=-1,num=0,h=[],labels=[]
 const flip=target=>{let v=-1;return bits.map(b=>v=b===target?-v:v)}
 if(k==='nrz'){let a=bits.map(b=>2*b-1);return [['单极',bits],['双极',a],['单归',bits.flatMap(b=>[b,0])],['双归',a.flatMap(b=>[b,0])]]}
 if(k==='diff')return [['空号',flip(0)],['传号',flip(1)]]
 if(k==='cmi')return [['双相',bits.flatMap(b=>[b,1-b])],['CMI',bits.flatMap(b=>{if(!b)return[0,1];sign*=-1;return sign>0?[1,1]:[0,0]})]]
 let ami=bits.map(b=>b?(sign*=-1):0);sign=-1
 for(let i=0;i<s.length;){
 if(s.startsWith('0000',i)){
 const even=num%2===0;if(even){sign*=-1;labels[i]='B'}
 h.push(even?sign:0,0,0,sign);labels[i+3]='V';num=0;i+=4
 }else{if(bits[i]){sign*=-1;num++}h.push(bits[i++]?sign:0)}
 }
 return [['AMI',ami],['HDB3',h,labels]]
}
function signals(k,s){
 const dx=291/s.length
 let out=[...s].map((v,i)=>txt(61+(i+.5)*dx,14,v)).join('')
 let rows=k==='key'?['2ASK','2FSK','2PSK','2DPSK'].map(t=>[t]):levels(k,s)
 rows.forEach(([name,a,lab],j)=>{
 let y=44+j*57
 out+=txt(28,y+4,name)+line('M61 '+y+'H352',true)
 for(let i=0;i<=s.length;i++)out+=line('M'+(61+i*dx)+' '+(y-20)+'v40',true)
 if(a){
 let step=291/a.length
 out+=line('M61 '+(y-15*a[0])+a.map(x=>'V'+(y-15*x)+'h'+step).join(''))
 if(lab)lab.forEach((v,i)=>out+=txt(61+(i+.5)*dx,y+33,v))
 }else{
 let phase=1
 ;[...s].forEach((v,i)=>{if(v==='1')phase*=-1
 const amp=[+v,1,1-2*v,phase][j]
 out+=plot(50,t=>[61+(i+t)*dx,y-16*amp*Math.sin(2*Math.PI*t*(j===1?1+Number(v):1))])
 })
 }
 })
 return svg(rows.length*57+27,out)
}
function roll(x){
 const f=t=>t<=1-x?1:t>=1+x?0:.5*(1+Math.cos(Math.PI*(t-1+x)/(2*x)))
 return svg(127,line('M10 94H350M180 9V99',true)+plot(500,t=>[18+324*t,94-72*f(Math.abs(t*4-2))])+line('M99 94V58H261V94',true)+txt(180,114,'0')+txt(99,114,'−Rʙ/2')+txt(261,114,'Rʙ/2')+txt(342,86,'f'))
}
function figure(k){
 if(k==='roll')return '<figure><div></div><label>滚降系数 α<input id="alpha" type="range" min="0" max="1" step=".05" value=".5"></label><output></output></figure>'
 if(['nrz','diff','hdb','cmi','key'].includes(k))return '<figure><div></div><label>试改信码<input type="text" inputmode="numeric" pattern="[01]*" maxlength="16" value="'+(k==='hdb'?'10000110000':'10110010')+'"></label><output></output></figure>'
 return '<figure>'+graph(k)+'</figure>'
}
function wireFigure(k){
 const input=$('figure input');if(!input)return
 input.oninput=()=>{
 const area=$('figure div'),caption=$('figure output')
 if(k==='roll'){
 const x=+input.value;area.innerHTML=roll(x)
 caption.textContent='α = '+x.toFixed(2)+'　取 2 kBaud 时，带宽 '+(1+x).toFixed(2)+' kHz'
 }else{
 let v=input.value.replace(/[^01]/g,'').slice(0,16);input.value=v
 area.innerHTML=v?signals(k,v):''
 caption.textContent=!v?'输入 1 至 16 位二进制信码':k==='hdb'?'首个普通 1 预设为正，前一虚拟脉冲为负':k==='key'?'参考相位 0，2FSK 的 1 每格两周':'最多 16 位，竖线为码元边界'
 }
 }
 input.oninput()
}
