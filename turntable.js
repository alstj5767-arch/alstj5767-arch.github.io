(()=>{
// 배포본: 2안(원형 책상)을 최종본으로 사용하므로 항상 켠다.
const titles=['Brand','Character','Motion','Graphic']
const t=document.createElement('dialog')
t.id='turn';t.ariaLabel='Design studio'
t.innerHTML=`<div class="topline"><button id="return">← Back</button><button id="endlink">Contact ↗</button></div>
<div id="board"><button id="heroPick"><canvas width="2080" height="1440"></canvas></button></div>
<div class="dial"><button aria-label="Previous">←</button><button id="field" aria-live="polite"></button><button aria-label="Next">→</button></div>
<div id="tray"></div><div class="hint"><span id="counter"></span><span>↔ Drag to rotate · Click to enter</span></div>`
document.body.append(t)
const board=$('#board'),field=$('#field'),hero=$('#heroPick'),c=hero.querySelector('canvas').getContext('2d')
function loadSprite(p){const im=new Image();im.src=p;return im}
const img=loadSprite('poses.png'),desk=loadSprite('studio/desk.webp'),views=["studio/view00.webp", "studio/view01.webp", "studio/view02.webp", "studio/view03.webp", "studio/view04.webp", "studio/view05.webp", "studio/view06.webp", "studio/view07.webp", "studio/view08.webp", "studio/view09.webp", "studio/view10.webp", "studio/view11.webp", "studio/view12.webp", "studio/view13.webp", "studio/view14.webp", "studio/view15.webp", "studio/view16.webp", "studio/view17.webp", "studio/view18.webp", "studio/view19.webp", "studio/view20.webp", "studio/view21.webp", "studio/view22.webp", "studio/view23.webp", "studio/view24.webp", "studio/view25.webp", "studio/view26.webp", "studio/view27.webp", "studio/view28.webp", "studio/view29.webp", "studio/view30.webp", "studio/view31.webp"].map(loadSprite)
let pos=0,goal=0,frame,grab,active=-1,busy=false,clock,opened=0
const people=titles.map((name,i)=>{
 const b=document.createElement('button');b.ariaLabel=name+' Design'
 $('#tray').append(b);b.onclick=()=>pick(i);return b
})
const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>x*x*(3-2*x)
function group(f){c.save();f();c.restore()}
function pivot(x,y,a){c.translate(x,y);c.rotate(a);c.translate(-x,-y)}
function paint(path,color){c.fillStyle=color;c.fill(new Path2D(path))}
function oval(x,y,w,h,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill()}
function gradient(g,...cols){cols.forEach((col,i)=>g.addColorStop(i/(cols.length-1),col));return g}
function shadow(x,y,w,h,a=.34){group(()=>{c.translate(x,y);c.scale(w,h);oval(0,0,1,1,gradient(c.createRadialGradient(0,0,0,0,0,1),'rgba(61,29,11,'+a+')','#75402200'))})}
// Orthographic projection. X runs across the screen, Z towards the viewer.
const D=.213,TAU=2*Math.PI,mix=(a,b,p)=>a+(b-a)*p
function stage3(angle,progress){group(()=>{
 c.translate(405,350+110*(1-progress))
 shadow(0,144,452,53,.16)
 c.drawImage(desk,-520,-150,1040,300)
 shadow(0,-37,200,40,.17)
})}
function station(id,a,r,fall){
 const x=405+Math.sin(a)*r,y=350+D*r*Math.cos(a)-fall*530
 const n=((Math.round(a*32/TAU)%32)+32)%32
 c.drawImage(views[n].naturalWidth?views[n]:views[0],(id%4)*364,Math.floor(id/4)*294,364,294,x-130,y-160,260,210)
}
const turnFrames=loadSprite('turn-frames.png')
const turnLayer=document.createElement('canvas')
turnLayer.width=turnLayer.height=1000
const tc=turnLayer.getContext('2d')
let twist=null
function beginTurn(from,to,dir){
 if(reduce.matches||from===to||from<0){twist=null;return}
 const now=performance.now()
 if(twist&&now-twist.start<485){
  twist.to=to
  return
 }
 twist={from,to,dir,start:now}
}
function seatedTurn(now,portrait){
 const {from,to,dir,start}=twist
 const u=clamp((now-start)/690)
 const f=8*smooth(u)
 const index=Math.floor(f),fraction=f-index
 const entry=smooth(clamp(u/.20)),exit=smooth(clamp((u-.8)/.20))
 if(entry<1)portrait(from,1-entry)
 tc.setTransform(1,0,0,1,0,0);tc.clearRect(0,0,1000,1000)
 tc.globalCompositeOperation='lighter'
 function key(n,weight){
  if(weight<=0)return
  const offset=n>4?8-n:n,id=1+offset,sign=(n>4?-1:1)*dir
  const axis=[260,262,259,251,256][offset]
  tc.setTransform(1.64*sign,0,0,1.64,500,920)
  tc.globalAlpha=weight
  tc.drawImage(turnFrames,(id%3)*512,Math.floor(id/3)*512,512,512,-axis,-492,512,512)
 }
 const edge=smooth(clamp((fraction-.13)/.74))
 key(index,1-edge);key(index+1,edge)
 group(()=>{
  c.globalAlpha=entry*(1-exit)
  c.drawImage(turnLayer,155,-42,500,500)
 })
 if(exit>0)portrait(to,exit)
 if(u>=1)twist=null
}
function brandTyping(tm){
 const source=()=>c.drawImage(turnFrames,0,0,512,512,0,0,512,512)
 source()
 if(reduce.matches||c.globalAlpha<.999)return
 function tap(path,x,y,d){
  const h=Math.max(0,Math.sin(tm*TAU*2.75+d))**1.5
  if(!h)return
  group(()=>{c.clip(new Path2D(path));c.drawImage(turnFrames,211,468,135,3,211,412,135,58)})
  group(()=>{pivot(x,y,-.065*h);c.clip(new Path2D(path));source()})
 }
 tap('M295 423Q312 403 346 419L340 453L326 455L313 438Z',300,421,Math.PI)
 tap('M211 434L260 417Q295 417 306 439L316 458L308 464L299 461L291 468L277 467L258 452L211 463Z',211,446,0)
}
function animatePose(i,tm){
 if(i===0)return brandTyping(tm)
 const X=i%2*627,Y=Math.floor(i/2)*627
 const full=()=>c.drawImage(img,X,Y,627,627,0,0,627,627)
 if(reduce.matches||c.globalAlpha<.999){full();return}
 const cycle=tm*TAU
 function omit(paths){
  group(()=>{const mask=new Path2D();mask.rect(0,0,627,627)
   for(const path of paths)mask.addPath(new Path2D(path))
   c.clip(mask,'evenodd');full()})
 }
 function joint(path,x,y,rad){
  group(()=>{pivot(x,y,rad);c.clip(new Path2D(path));full()})
 }
 if(i===1){
  const lift=(1-Math.cos(1.03*cycle))/2
  const wrist='M65 232L94 152L166 137L213 171L210 190L198 188L191 183L184 203L165 207L157 200L146 218L102 254Z'
  omit([wrist.replace('M65 232','M65 224').replace('102 254','102 246')])
  group(()=>{c.clip(new Path2D(wrist));c.drawImage(img,X+148,213,59,5,148,195,59,23)})
  joint(wrist,83,241,-.093*lift)
  group(()=>{pivot(191,287,.045*lift);c.clip(new Path2D('M145 231L173 210L204 205L237 233L227 271L196 284L157 268Z'));full()})
 }else if(i===2){
  const f=tm*1.32%1,b=4*f*(1-f),impact=Math.max(0,1-b*6)
  const palm='M7 397L124 378L157 389L153 431L8 437Z'
  omit([palm.replace('157 389L153 431','144 389L138 431'),'M20 449H122V551H20Z'])
  joint(palm,151,413,.17*b-.065)
  shadow(75,597,58+13*b,10,.55-.38*b)
  group(()=>{c.translate(75,551-90*b+6*impact);c.scale(1+.105*impact,1-.13*impact);c.drawImage(img,25,Y+450,98,96,-49,-48,98,96)})
 }else{
  full()
  const f=tm*.85%1,on=smooth(clamp(Math.min(f*10,(.8-f)*8)))
  const x=197+f*187
  group(()=>{
   c.globalAlpha=on
   const g=c.createLinearGradient(212,430,x,559)
   g.addColorStop(0,'#509dff88');g.addColorStop(1,'#123cff05')
   paint('M212 430L'+(x-41)+' 569L'+(x+42)+' 552Z',g)
   for(let j=0;j<250;j++){
    let q=(j*.618+tm*3.8)%1,w=Math.sin(j*138.4)
    oval(212+(x-212)*q+41*q*w,430+130*q+12*q*Math.cos(j*7),.5+j%4*.31,.9,'#104fe1ac')
   }
  })
  joint('M187 382Q226 386 226 429L215 430L209 408L186 402Z',188,393,.078*on)
 }
}
let lastPos=0
function draw(){
 const k=(Math.round(pos)%4+4)%4
 const direction=pos>lastPos?-1:1
 lastPos=pos
 if(k!==active){
 if(active<0)twist=null
 else if(!twist||twist.to!==k)beginTurn(active,k,direction)
 active=k;if(!reduce.matches)field.animate([{opacity:.1,transform:'translateY(10px)'},{opacity:1,transform:'none'}],340);opened=performance.now();field.textContent=titles[k]+' Design';hero.ariaLabel='Enter '+field.textContent;$('#counter').textContent='0'+(k+1)+' / 04';people.forEach((b,i)=>b.setAttribute('aria-current',i===k))}
}
let born=0,hits=[],cam=1
function render(now){
 cancelAnimationFrame(clock);
 if(!t.open)return
 const still=reduce.matches,age=still?4:Math.max(0,(now-born)/1000),tm=still?1.86:Math.max(0,(now-opened)/1000-.25)
 const k=active,amount=Math.abs(pos-Math.round(pos))*2
 
 const zoom=smooth(clamp((age-1.62)/.58))
 const sizes=[1.035,1.01,1.025,1.02],current=(pos%4+4)%4,idx=Math.floor(current)
 cam=mix(.69,mix(sizes[idx],sizes[(idx+1)%4],smooth(current-idx)),zoom)*(1-.16*Math.sin(amount*Math.PI/2))
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,2080,1440)
 c.setTransform(2*cam,0,0,2*cam,1040-810*cam,720-680*cam)
 if(!turnFrames.naturalWidth||!img.naturalWidth||!desk.naturalWidth||!views[0].naturalWidth){clock=requestAnimationFrame(render);return}
 const theta=-pos*Math.PI/2,progress=smooth(clamp(age/.49))
 stage3(-theta,progress)
 const items=Array.from({length:8},(_,j)=>{
 const id=j%2?4+(j-1)/2:j/2
 const a=theta+j*Math.PI/4+[.10,-.04,-.095,-.06,0,0,0,0][id]
 const r=[323,340,346,348,377,377,377,377][id]
 const fall=(1-clamp((age-.32-j*.036)/.47))**2
 const x=405+r*Math.sin(a),z=r*Math.cos(a),y=350+D*z
 return {id,x,y,z,r,a,fall}
 }).sort((a,b)=>a.z-b.z)
 hits=items.filter(o=>o.id<4)
 // Each quadrant includes the complete figure, both sleeves, fingers and the working prop.
 if(still)twist=null
 const fade=o=>(o.z<0?smooth(clamp((Math.abs(o.x-405)-45)/135)):1)*(o.id>=4?1:1-smooth(clamp((Math.cos(o.a)-.62)/.30)))
 for(const o of items)shadow(o.x+5,o.y+2,[135,90,46,120,80,88,65,70][o.id],o.id===2?9:26,.42*(1-o.fall)*fade(o))
 function prop(o){
 const f=fade(o)
 if(!f)return
 group(()=>{
 c.globalAlpha=f
 if(o.id<4&&f<1){
 c.translate(o.x,o.y);c.scale(.82+.18*f,.82+.18*f);c.translate(-o.x,-o.y)
 }
 station(o.id,o.a,o.r,o.fall,0,tm)
 })
 }
 items.filter(o=>o.z<0).forEach(prop)
 const drop=110*(1-progress)
 group(()=>{
 c.translate(0,drop-19)
 shadow(405,427,205,22,.32)
 function portrait(i,opacity){
 const scale=[.837,.68,.67,.68][i], ox=405-[236,312,342,306][i]*scale,oy=418-[468,595,588,577][i]*scale
 group(()=>{
 c.globalAlpha=opacity
 const rests=[[[316,431,84],[511,433,131]],[[451,419,83]],[[288,437,50],[459,437,114]],[[318,437,73],[431,447,136],[552,432,59]]]
 for(const [x,y,r] of rests[i])shadow(x,y,r,12,.48)
 c.translate(ox,oy);c.scale(scale,scale);animatePose(i,tm)
 })
 }
 if(twist)seatedTurn(now,portrait)
 else portrait(k,1)

 })
 items.filter(o=>o.z>=0).forEach(prop)
 
 if(!still)clock=requestAnimationFrame(render)
}
let join=1
hero.onclick=e=>{if(e.detail===0)choose(active+1)}
function pick(i){
 if(i===active)return choose(i+1)
 spin(Math.round(pos)+((i-active+5)%4)-1)
}
function spin(n){
 if(t.open)born=Math.min(born,performance.now()-2400)
 cancelAnimationFrame(frame);goal=n
 const from=pos,initial=join,start=performance.now()
 const next=(n%4+4)%4
 if(t.open&&next!==active)beginTurn(active,next,n>pos?-1:1)
 else if(twist&&next===active)twist.to=active
 function run(now){const f=reduce.matches?1:Math.min(1,(now-start)/740);join=initial+(1-initial)*smooth(f);pos=mix(from,goal,1-(1-f)**3*(1+3*f));draw();render(now);if(f<1)frame=requestAnimationFrame(run)}
 frame=requestAnimationFrame(run)
}
function enter(i){
 active=-1;pos=goal=i;join=reduce.matches?1:0;draw();spin(i);t.showModal();born=opened=performance.now();render(opened);field.focus({preventScroll:true})
 if(!reduce.matches)board.animate([{opacity:0,transform:'translateY(4%) scale(.94)'},{opacity:1,transform:'none'}],{duration:530,easing:'ease-out'})
}
function choose(n){
 if(busy)return
 busy=true;cancelAnimationFrame(frame)
 const finish=()=>{t.close();busy=false;show(n)}
 if(reduce.matches)return finish()
 t.animate([{opacity:1},{opacity:0,transform:'scale(1.08)'}],240).onfinish=finish
}
// VER.35 2안: 분야 페이지에서 원형 책상으로 올라가기. Select 버튼 대신
// (1) 분야 페이지 맨 위에서 위로 스크롤(휠·트랙패드, ↑·PageUp, 아래로 끌기·스와이프)하면 화면이 뒤로 빠지며 책상이 열리고 보던 분야가 앞에 선다.
// (2) 상단 Work Index 옆 "Studio" 버튼(작은 원형 책상 아이콘). 지금 분야 자리가 파랗게 표시되고, 누르면 책상으로 올라간다.
// 아래로 스크롤하면 작업물 목록으로 내려가는 동작은 그대로다. Work Index는 1안처럼 목록 창이다.
function up(){
 if(t.open||busy||!(mode>=1&&mode<=4))return
 const at=mode-1
 if(reduce.matches)return enter(at)
 busy=true;document.body.style.background='#f5e1d4' // 화면이 작아지는 동안 뒤 배경을 책상 배경색으로
 stage.animate([{transform:'none',opacity:1},{transform:'scale(.84)',opacity:0}],{duration:320,easing:'cubic-bezier(.55,0,.8,.25)'}).onfinish=()=>{busy=false;enter(at);document.body.style.background=''}
}
window.deck={enter,up}
document.body.classList.add('studio2')
const seats=[[24,20.4],[38.6,14],[24,7.6],[9.4,14]]
$('#indexBtn').insertAdjacentHTML('beforebegin','<button id="miniDesk" aria-label="Studio — 원형 책상으로 올라가기"><svg viewBox="0 0 48 28" aria-hidden="true"><path d="M3 14v3.2c0 5 9.4 9 21 9s21-4 21-9V14" fill="none" stroke="currentColor" stroke-width="1.5"/><ellipse cx="24" cy="14" rx="21" ry="9" fill="none" stroke="currentColor" stroke-width="1.5"/><ellipse cx="24" cy="14" rx="7.5" ry="3.2" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".55"/>'+seats.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="2.6"/>').join('')+'</svg><span>Studio</span></button>')
const mini=$('#miniDesk')
mini.onclick=up
function markSeat(){mini.querySelectorAll('circle').forEach((c,i)=>c.classList.toggle('on',i===mode-1))}
new MutationObserver(markSeat).observe($('nav'),{subtree:true,attributes:true,attributeFilter:['aria-current']});markSeat()
// 휠: 분야 페이지 맨 위에서 새로 시작한 위쪽 스크롤만. 목록에서 올라온 관성 스크롤로는 열리지 않는다.
// topSince: 맨 위에 도착한 시각(-1 = 지금 맨 위가 아님, 0 = 처음부터 맨 위)
let topSince=0,lastUp=0
window.addEventListener('scroll',()=>{if(scrollY>0)topSince=-1;else if(topSince<0)topSince=performance.now()},{passive:true})
window.addEventListener('wheel',e=>{
 const now=performance.now(),quiet=now-lastUp>220;lastUp=now
 if(t.open||dialog.open||!(mode>=1&&mode<=4)||scrollY>0||e.ctrlKey||e.deltaY>=0||Math.abs(e.deltaY)<=Math.abs(e.deltaX))return
 if(topSince<0)topSince=now
 if(quiet&&now-topSince>450){e.preventDefault();up()}
},{passive:false})
window.addEventListener('keydown',e=>{
 if(t.open||dialog.open||!(mode>=1&&mode<=4)||scrollY>2||!['ArrowUp','PageUp'].includes(e.key))return
 e.preventDefault();up()
})
$('#return').onclick=()=>t.close()
$('#endlink').onclick=()=>choose(CONTACT)
field.onclick=()=>choose(active+1)
field.previousElementSibling.onclick=()=>spin(goal-1)
field.nextElementSibling.onclick=()=>spin(goal+1)
t.onclose=()=>{cancelAnimationFrame(clock);cancelAnimationFrame(frame);grab=null}
window.addEventListener('keydown',e=>{
 if(!t.open)return
 e.stopPropagation()
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();spin(goal+(e.key==='ArrowRight'?1:-1))}
},true)
board.onpointerdown=e=>{
 if(grab||e.button!==0)return
 born=Math.min(born,performance.now()-2400);cancelAnimationFrame(frame);join=1;grab={x:e.clientX,start:pos,id:e.pointerId,b:e.target.closest('button')};board.setPointerCapture(e.pointerId)
}
board.onpointermove=e=>{
 if(grab?.id!==e.pointerId)return
 let dx=e.clientX-grab.x
 if(Math.abs(dx)>5)grab.drag=true
 if(grab.drag){pos=grab.start-dx/(board.offsetWidth*.32);draw();render(performance.now())}
}
board.onpointerup=board.onpointercancel=e=>{
 if(grab?.id!==e.pointerId)return
 const g=grab;grab=null
 if(!g.drag&&g.b&&e.type==='pointerup'){
 const r=hero.getBoundingClientRect(),x=405+((e.clientX-r.left)/r.width-.5)*1040/cam,y=340+((e.clientY-r.top)/r.height-.5)*720/cam
 const hit=hits.slice().reverse().find(o=>Math.abs(o.x-x)<90&&y>o.y-130&&y<o.y+31&&!(o.z<0&&Math.abs(x-405)<150))
 pick(hit?hit.id:active)
 }
 else spin(Math.round(pos))
}
let last=0
window.addEventListener('wheel',e=>{
 if(!t.open)return
 e.preventDefault();e.stopPropagation()
 let dx=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY
 if(performance.now()-last>280&&Math.abs(dx)>2)spin(goal+Math.sign(dx))
 last=performance.now()
},{capture:true,passive:false})
})()
