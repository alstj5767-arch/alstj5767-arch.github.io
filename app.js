const brandPoster=document.querySelector('#brandPoster')
const brandPlayer=createBrandPlayer(brandPoster)
const characterPoster=document.querySelector('#characterPoster')
const motionPoster=document.querySelector('#motionPoster')
const spray=document.querySelector('#spray')
const $=s=>document.querySelector(s), stage=$('.stage'),dialog=$('dialog'), article=$('article')
const works=[
['Visual Designer','Minseo Kim','Portfolio Design','김민서의 인터랙티브 포트폴리오. 3D 캐릭터 디자인, 아트 디렉션, 웹 인터랙션을 작업했다.'],
['Branding','MORF','Brand Identity','패널과 조인트를 조합하는 모듈 가구에서 출발한 브랜드. 조립과 확장의 원리를 로고와 패키지에 적용했다.'],
['Character','CODE : SUGAR','Character IP','지구에 불시착한 쌍둥이 외계인 눌라와 룰라의 당분 탐사기. 캐릭터와 수집 도감, 아트토이를 하나의 세계로 연결했다.'],
['Motion','Play in Motion','Motion Graphics','재생 버튼을 누르는 순간부터 시작되는 짧은 타이틀 시퀀스. 도형의 속도와 탄성으로 음악의 리듬을 표현했다.'],
['Graphic','Form & Color','Graphic Design','한 줄의 곡선에서 출발해 색과 여백의 비율을 바꿔 가며 만든 그래픽 포스터 시리즈.']]
const high=$('#high'),wide=$('#wide'),scene=$('.scene'),reduce=matchMedia('(prefers-reduced-motion:reduce)')
const titles=[['Hi, I’m','Minseo.'],['Brand','Design.'],['Character','Design.'],['Motion','Design.'],['Graphic','Design.'],['Contact.']]
const CONTACT=works.length
let mode=0,started=false
function motion(el,frames,duration,delay=0){
 if(!reduce.matches)el.animate(frames,{duration,delay,fill:'backwards',easing:'cubic-bezier(.22,.73,.23,1)'})
}
function button(parent,label,fn){
 const b=document.createElement('button');b.textContent=label;b.onclick=fn;parent.append(b);return b
}
works.forEach((w,i)=>button($('nav'),'',()=>show(i)).ariaLabel=i?w[0]:'Intro')
button($('nav'),'',()=>show(CONTACT)).ariaLabel='Contact'
$('#contactNext').onclick=()=>show(CONTACT)
// Coordinates are in a 720 x 960 copy of the source render.
function splitPose(root,still,moving,origin,behind){
 const body=root.querySelector('img'),part=body.cloneNode()
 const poly=pts=>'polygon('+pts.map(([x,y])=>x/7.2+'% '+y/9.6+'%').join(',')+')'
 body.style.setProperty('--outline',poly(still))
 part.className='detail'
 part.style.setProperty('--outline',poly(moving))
 part.style.transformOrigin=origin
 if(behind) root.prepend(part)
 else root.append(part)
 return part
}
const packLayer=splitPose(characterPoster,
 [[0,0],[370,0],[348,158],[413,168],[429,201],[460,220],[479,259],[531,289],[535,335],[720,365],[720,960],[0,960]],
 [[368,0],[720,0],[720,350],[535,329],[474,285],[422,227],[342,183],[350,150],[357,125]],
 '62% 22%',true)
const soleLayer=splitPose(motionPoster,
 [[0,0],[610,0],[464,210],[416,304],[385,397],[354,433],[345,535],[310,960],[0,960]],
 [[450,0],[720,0],[720,420],[664,419],[625,514],[385,514],[355,443],[354,396],[360,365],[377,325],[400,292],[428,251],[443,220],[464,186],[488,145]],
 '51% 39%',false)
function playPose(root){
 if(reduce.matches)return
 const kick=root===motionPoster
 const part=kick?soleLayer:packLayer
 const run=(el,frames,duration)=>el.animate(frames,{duration,easing:'linear'})
 const out='cubic-bezier(.17,.85,.26,1)',fall='cubic-bezier(.45,0,.84,.55)'
 root.classList.add('performing')
 run(root,kick?[
  {opacity:0,transform:'scale(.91)',easing:out},
  {opacity:1,transform:'scale(.95)',offset:.28,easing:fall},
  {transform:'scale(1.035)',offset:.48,easing:out},
  {transform:'none'}
 ]:[
  {opacity:0,transform:'translateY(-14%) rotate(-4deg)',easing:fall},
  {opacity:1,transform:'translateY(-8%) rotate(-2deg)',offset:.22,easing:fall},
  {transform:'translateY(2.1%) rotate(1.3deg)',offset:.38,easing:out},
  {transform:'translateY(-.75%) rotate(-.55deg)',offset:.65,easing:out},
  {transform:'none'}
 ],kick?860:760)
 const action=run(part,kick?[
  {transform:'scale(1)',offset:0},
  {transform:'scale(1)',offset:.24,easing:'cubic-bezier(.63,0,.91,.56)'},
  {transform:'scale(1.39) rotate(2deg)',offset:.455,easing:out},
  {transform:'scale(1.10) rotate(.5deg)',offset:.69,easing:'ease-in-out'},
  {transform:'none'}
 ]:[
  {transform:'rotate(0deg)',easing:'ease-in'},
  {transform:'rotate(-6deg)',offset:.19,easing:'ease-in-out'},
  {transform:'rotate(8deg)',offset:.29,easing:'ease-in-out'},
  {transform:'rotate(-4.5deg)',offset:.46,easing:'ease-in-out'},
  {transform:'rotate(2.4deg)',offset:.63,easing:'ease-in-out'},
  {transform:'rotate(-1deg)',offset:.81,easing:'ease-in-out'},
  {transform:'rotate(0deg)'}
 ],kick?930:1430)
 action.onfinish=()=>{if(action.playState==='finished')root.classList.remove('performing')}
}
// Rounded lettering follows the backpack silhouette. Coordinates share a 70-unit baseline.
function patchTitle(line){
 const glyphs=[
  'M54 18 C38 -2 10 11 10 41 S39 79 55 61 M79 9V70 M79 49 C82 17 114 19 114 44V70 M175 29V70 M175 45 C173 20 136 19 136 50 C136 80 172 77 175 54 M199 28V70 M199 50Q202 26 225 27 M281 28V70 M281 45C277 19 241 22 241 49S277 79 281 55 M339 33C319 17 303 32 303 49S322 79 340 64 M368 11V56Q368 74 386 69 M355 29H384 M406 50L446 46C446 19 405 20 405 49Q406 80 443 66 M468 28V70 M468 50Q471 26 493 27',
  'M12 70V10H29C74 10 74 70 29 70Z M84 50L124 46C124 19 83 20 83 49Q84 80 121 66 M178 31C153 19 128 40 162 48S174 80 144 66 M205 30V70 M205 7V8 M268 28V77C268 98 245 100 233 90 M268 44C265 20 227 21 227 49S265 77 268 53 M292 28V70 M292 48C295 20 329 18 329 46V70 M354 68V69'
 ]
 const id='patch'+line
 const spikes=line?'':'<path fill="#392820" d="M23 14 Q12 -13 18 -12 Q25 -12 38 10 M36 8 Q46 -19 50 -15 L51 15 M9 30 Q-14 19 -9 16 L22 18Z"/>'
 return '<svg aria-hidden="true" viewBox="'+(line?'-7 -5 380 116':'-17 -20 528 112')+'"><defs><path id="'+id+'" d="'+glyphs[line]+'"/></defs>'+spikes+'<g fill="none" stroke-linecap="round" stroke-linejoin="round"><use href="#'+id+'" stroke="#fff3db" stroke-width="25"/><use href="#'+id+'" stroke="'+(line?'#164843':'#392820')+'" stroke-width="17"/></g></svg>'
}
// Both rows share a baseline. Each frame moves MOTION up by DESIGN.'s extra height.
function kickLettering(el,row){
 if(reduce.matches)return
 const poses=[
  // time, top height, lower height, horizontal entry (%)
  [0,.12,.1,75],[.09,.26,.2,10],[.22,2.14,.55,-1],
  [.34,.44,1.92,0],[.45,1.62,.32,0],[.58,.65,1.47,0],
  [.70,1.22,.78,0],[.82,.91,1.1,0],[.92,1.045,.97,0],[1,1,1,0]
 ]
 const frames=poses.map(([offset,upper,lower,x])=>{
  const sy=row?lower:upper
  const y=row?0:(1-lower)*100
  const sx=1-Math.abs(sy-1)*.12
  return {offset,opacity:offset===0?0:1,transform:'translate('+x+'%,'+y+'%) scale('+sx+','+sy+')',easing:'cubic-bezier(.32,0,.21,1)'}
 })
 el.animate(frames,{delay:410,duration:1120,fill:'backwards',easing:'linear'})
}

function brandInk(){
 return `<svg class="ink" aria-hidden="true" viewBox="0 0 340 48" preserveAspectRatio="none">
  <path fill="#338cff" opacity=".48" d="M9 11 Q140 4 339 6 L330 39 Q170 36 1 46Z"/>
  <path fill="#1965fa" opacity=".27" d="M11 8 Q175 3 336 4 L329 36 Q150 35 3 42Z"/>
  <path fill="#92e2ff" opacity=".5" d="M7 16 Q158 7 335 10 L334 14 Q161 12 6 18Z"/>
  <path fill="#155cff" opacity=".35" d="M2 44 Q120 36 331 37 L330 41 Q186 38 1 46Z"/>
 </svg>`
}

function renderTitle(full){
 const h=$('h1')
 h.className=['','signature','patch','kinetic','','farewell'][mode]
 h.setAttribute('aria-label',titles[mode].join(' '))
 h.innerHTML=titles[mode].map((t,i)=>{
  let content=t
  if(mode===1&&!i)content+=brandInk()
  if(mode===2)content=patchTitle(i)
  if(mode===3)content='<svg aria-hidden="true" viewBox="0 0 400 115"><text x="10" y="104" textLength="378" lengthAdjust="spacingAndGlyphs">'+t.toUpperCase()+'</text></svg>'
  return '<span><b>'+content+'</b></span>'
 }).join(' ')
 h.querySelectorAll('b').forEach((el,i)=>{
  if(mode===2){
   motion(el,[{opacity:0,transform:'translateY(-30%) scale(.9)'},{opacity:1,transform:'translateY(5%) scale(1.02,.92)',offset:.38},{transform:'translateY(-3%) scale(.99,1.04)',offset:.68},{transform:'none'}],720,175+105*i)
  }else if(mode===3){
   kickLettering(el,i)
  }else motion(el,[{transform:'translateY(120%)'},{transform:'none'}],740,((full?450:mode===1?0:105)+i*155))
 })
 if(mode===1)motion(h.querySelector('.ink'),[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)'}],560,530)
}

function show(n,replay=false){
 started=true
 if(n<0||n>CONTACT)return
 mode=n
 clearTimeout(restartTimer);stage.classList.remove('leaving')
 const end=mode===CONTACT
 const intro=mode===0, full=intro&&replay
 stage.getAnimations({subtree:true}).forEach(a=>a.cancel())
 characterPoster.classList.remove("performing");motionPoster.classList.remove("performing")
 stage.classList.toggle('ending',end)
 stage.classList.toggle('intro',intro)
 stage.classList.toggle('work',!intro&&!end)
 $('#closing').hidden=!end
 $('#contactNext').hidden=mode!==4
 $('#replay').hidden=end
 $('#indexBtn').setAttribute('aria-label','Work Index')
 const poster=mode>=1
 stage.classList.toggle('graphic',poster)
 stage.classList.toggle('bleed',mode===2||mode===3)
 brandPoster.hidden=mode!==1;characterPoster.hidden=mode!==2;spray.hidden=mode!==4;motionPoster.hidden=mode!==3;wide.hidden=poster
 stage.classList.toggle("paint",mode===4);cancelAnimationFrame(paintFrame)
 if(mode===4)paintPoster()
 if(mode===1)brandPlayer.play(reduce.matches);else brandPlayer.stop()
 if(mode>=1&&mode<=3){
  const activePoster=mode===1?brandPoster:mode===2?characterPoster:motionPoster
  activePoster.style.transform=''
  if(mode===2||mode===3)playPose(activePoster);else
  motion(activePoster,[{opacity:0,transform:'translateY(5%) scale(.95)'},{opacity:1,transform:'translateY(-.8%) scale(1.01)',offset:.68},{transform:'none'}],550)
 }
 high.style.opacity=+intro;wide.style.opacity=+!intro
 high.style.transform='';wide.style.transform=''
 $('#props').replaceChildren()
 // VER.35: 첫 화면은 전신 이미지 없이 하이앵글 화면이 제자리에서 투명도만 올라오며 나타난다(처음 열 때, 로고·Replay, Contact에서 돌아올 때 모두).
 if(intro){
 if(!reduce.matches)high.animate([{opacity:0},{opacity:1}],{duration:full?1100:800,easing:'cubic-bezier(.4,0,.2,1)',fill:'backwards'})
 }else if(!end){
 motion(wide,[{opacity:0},{opacity:1}],480)
 }
 if(!intro&&!poster){
 kits[mode].split(' ').slice(0,3).forEach((k,i)=>{
 $('#props').insertAdjacentHTML('beforeend','<svg viewBox="0 0 100 100">'+objects[k]+'</svg>')
 motion($('#props').lastChild,[{opacity:0,transform:'translate('+(i===0?240:-80)+'%,100%) scale(.18) rotate(-22deg)'},{opacity:1,transform:'scale(1.09)',offset:.75},{transform:'none'}],650,160+125*i)
 })
 }
 renderTitle(full)
 resetShelf(end?0:mode)
 if(end){
  motion($('#letter'),[{opacity:0,transform:'translateY(45%) rotate(12deg) scale(.68)'},{opacity:1,transform:'translateY(-5%) rotate(-14deg) scale(1.05)',offset:.68},{transform:'rotate(-10deg)'}],780)
  motion($('#note'),[{transform:'translateY(37px)'},{transform:'translateY(-3px)',offset:.7},{transform:'none'}],630,320)
  motion($('#addresses'),[{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],620,470)
 }
 $('#drag').innerHTML=intro?'<i></i>Drag to explore<i></i>':end?'<span>↓</span> Scroll down to start again':'<span>↓</span> Scroll for work'
 motion($('#drag'),[{opacity:0},{opacity:1}],400,full?1000:mode===1?1580:end?900:450)
 Array.from($('nav').children).forEach((b,i)=>b.setAttribute('aria-current',i===mode))
}
function openIndex(){
 dialog.classList.remove('project');article.innerHTML='<h2>Work Index</h2>'
 works.slice(1).forEach((w,i)=>{let b=button(article,w[2],()=>{dialog.close();show(i+1);goShelf()});b.append(Object.assign(document.createElement('small'),{textContent:'05 ↗'}))})
 button(article,'Contact →',()=>{dialog.close();show(CONTACT)})
 if(!dialog.open)dialog.showModal()
}
$("#home").onclick=()=>show(0,true);$("#replay").onclick=()=>mode===4?paintPoster():show(mode>=1?mode:0,true)
$('#indexBtn').onclick=openIndex
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
function step(dir){if(window.deck&&((!mode&&dir===1)||(mode===1&&dir===-1)))return window.deck.enter(0);show(mode+dir)}
$('#drag').onclick=()=>mode===CONTACT?restart():mode?goShelf():step(1)
document.onkeydown=e=>{
 if(dialog.open)return
 if(['ArrowLeft','ArrowRight'].includes(e.key))step((e.key==='ArrowRight'?1:-1))
 else if((mode===CONTACT||mode===0)&&(['ArrowDown','PageDown'].includes(e.key)||(e.key===' '&&!e.target.closest?.('a,button')))){e.preventDefault();mode?restart():toContact()}
}
let drag=null
stage.onpointerdown=e=>{
 if(!e.isPrimary||e.button||e.target.closest('button:not(#drag),#addresses'))return
 drag={x:e.clientX,y:e.clientY,start:scrollY,id:e.pointerId}
}
stage.onpointermove=e=>{
 if(drag){
 if(e.pointerId!==drag.id)return
 let dx=e.clientX-drag.x
 const dy=e.clientY-drag.y
 if(!drag.axis&&Math.hypot(dx,dy)>7){
  drag.axis=Math.abs(dy)>Math.abs(dx)?'y':'x'
  stage.setPointerCapture(e.pointerId)
 }
 if(drag.axis==='y'&&(mode===0||mode===CONTACT))return
 // VER.35 2안: 분야 페이지 맨 위에서 아래로 끌면 화면이 작아지며 원형 책상으로 올라갈 준비를 한다.
 if(drag.axis==='y'&&window.deck?.up&&drag.start<=0&&dy>0){const k=Math.min(1,dy/220);scene.style.scale=1-.12*k;scene.style.opacity=1-.35*k;return}
 if(drag.axis==='y'){
  window.scrollTo(0,Math.min(stage.offsetHeight,drag.start+Math.abs(dy)*1.45))
  return
 }
 if(drag.axis==='x'){
 drag.moved=true;stage.setPointerCapture(e.pointerId)
 scene.style.translate=45*Math.tanh(dx/130)+'px 0'
 }
 }else if(e.pointerType==='mouse'&&!reduce.matches){
 if(mode===CONTACT)return
 const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5
 if(mode===4&&!document.querySelector('#action').hidden)return; if(mode===4){spray.querySelector('img').style.transform='scale(1.035) translate('+x*2+'%,'+y*2+'%)';return}
 const img=mode===1?brandPoster:mode===2?characterPoster:mode===3?motionPoster:mode===4?spray:mode?wide:high
 img.style.transform='perspective(1800px) rotateY('+x*2+'deg) rotateX('+(-y*2)+'deg) scale(1.014)'
 }
}
stage.onpointerup=stage.onpointercancel=stage.onlostpointercapture=e=>{
 if(drag?.id!==e.pointerId)return
 let dx=e.clientX-drag.x,prev=drag;drag=null;scene.style.translate=''
 if(prev.axis==='y'&&window.deck?.up&&prev.start<=0&&e.clientY-prev.y>0){scene.style.scale=scene.style.opacity='';if(e.type==='pointerup'&&e.clientY-prev.y>60)window.deck.up();return}
 if(prev.axis==='y'&&(mode===0||mode===CONTACT)){if(e.type==='pointerup'&&Math.abs(e.clientY-prev.y)>40)mode?restart():toContact();return}
 if(prev.axis==='y'){
  goShelf(e.type==='pointerup'&&Math.abs(e.clientY-prev.y)>32)
  return
 }
 if(e.type==='pointerup'&&Math.abs(dx)>Math.min(60,innerWidth*.1))step(-Math.sign(dx))
}
stage.onpointerleave=()=>{brandPoster.style.transform=characterPoster.style.transform=motionPoster.style.transform=spray.style.transform=wide.style.transform=high.style.transform=''}
// VER.35 첫 로딩: 왼쪽 위 로고 아이콘이 화면 가운데에서 돈다. 첫 화면 이미지가 준비되면(최소 0.8초) 로더가 사라지고
// 하이앵글 첫 화면이 서서히 나타난다.
const loader=$('#loader')
Promise.allSettled([high,wide.querySelector('img')].map(img=>img.decode())).then(()=>setTimeout(()=>{
 if(!started)show(0)
 loader.classList.add('done');setTimeout(()=>loader.remove(),500)
},Math.max(0,800-performance.now())))

// VER.35 첫 화면 ↔ Contact. 첫 화면에서 아래로 스크롤하면 바로 Contact로, Contact에서 아래로 스크롤하면 첫 페이지로 돌아가 인트로를 다시 재생한다.
// 휠·트랙패드, 터치 스와이프나 마우스 세로 드래그, ↓·PageDown·Space에 반응한다. Contact는 그래픽 다음 마지막 화면으로도 그대로 나온다.
// 트랙패드 관성 스크롤이 이어지는 동안에는 다음 화면으로 또 넘어가지 않는다(넘긴 뒤 0.7초가 지나고 휠이 0.22초 이상 멈춰야 다시 반응).
let restartTimer,lockUntil=0,wheelHeld=false,lastWheel=0
function leaveTo(n,replay){
 if(stage.classList.contains('leaving'))return
 lockUntil=performance.now()+700;wheelHeld=true
 if(reduce.matches)return show(n,replay)
 stage.classList.add('leaving')
 restartTimer=setTimeout(()=>show(n,replay),300)
}
function restart(){if(mode===CONTACT)leaveTo(0,true)}
function toContact(){if(mode===0)leaveTo(CONTACT)}
window.addEventListener('wheel',e=>{
 const now=performance.now(),quiet=now-lastWheel>220;lastWheel=now
 if((mode!==CONTACT&&mode!==0)||dialog.open||document.querySelector('#turn[open]')||e.ctrlKey||Math.abs(e.deltaY)<=Math.abs(e.deltaX))return
 e.preventDefault()
 if(wheelHeld){if(quiet&&now>lockUntil)wheelHeld=false;else return}
 if(e.deltaY>0)mode?restart():toContact()
},{passive:false})

// Hand-drawn centerlines in a 100 x 150 grid. Separate strokes lift the nozzle.
const strokes={
 G:['M89 25 C40 -34 -21 114 32 141 Q71 159 94 81 L54 88','M94 82 L94 145'],
 R:['M12 145 L9 12 Q120 -16 82 50 Q66 73 12 77 L101 145'],
 A:['M2 144 L46 5 L102 146','M12 98 L87 88'],
 P:['M13 149 L8 9 C117 -23 125 79 14 82'],
 H:['M5 5 L14 145','M93 0 L95 145','M0 81 L107 68'],
 I:['M8 9 L86 3','M47 7 L50 144','M5 146 L95 139'],
 C:['M91 23 C63 -14 7 9 8 89 S76 161 100 113'],
 D:['M10 9 L12 145 C131 144 120 2 4 7'],
 E:['M92 3 L9 11 L15 145 L100 133','M13 82 L83 71'],
 S:['M94 16 C47 -25 -40 47 46 69 S92 175 1 132'],
 N:['M9 145 L3 7 L96 144 L92 2']
}
const can=spray.querySelector("img"),plate=document.querySelector("#action img")
let paintFrame=0
function paintPoster(){
 cancelAnimationFrame(paintFrame)
 spray.style.transform=''
 const canvas=spray.querySelector("canvas#lettering"),ctx=canvas.getContext('2d')
 
 const ratio=spray.clientWidth/spray.clientHeight
 const width=1086,height=width/ratio
 const density=Math.min(2.5,Math.max(1,spray.clientWidth*devicePixelRatio/width),3100/height)
 canvas.width=Math.round(width*density)
 canvas.height=Math.round(height*density)
 ctx.scale(density,density)
 const scale=Math.min(1.05,height/1150)
 const tilt=Math.min(1.32,height/760)
 const spread=Math.min(1.035/scale,2.21)
 ctx.translate(width/2,0);ctx.scale(spread,1);ctx.translate(-width/2,0)
 const tips=[]
 // VER.35: 스프레이 글씨 속도. 1보다 작을수록 빠르다(.55 = 글자 완성 약 5.8초 → 3.3초).
 const pace=.55

 let seed=5027
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const events=[]
 let time=0
 function word(str,x,y,scale,ink){
  for(const letter of str){
   const base=y+rand()*10*tilt
   for(const d of strokes[letter]){
    const p=document.createElementNS('http://www.w3.org/2000/svg','path')
    p.setAttribute('d',d)
    const length=p.getTotalLength()
    for(let s=0;s<=length;s+=2.6){
     const pt=p.getPointAtLength(s)
     events.push([time,x+scale*(pt.x-pt.y*.16),base+scale*pt.y,ink])
     time+=1.65*pace
    }
    time+=44*pace
   }
   
   if('GPDIN'.includes(letter))tips.push([x+40*scale,base+scale*142,scale*(40+rand()*44)])
   x+=scale*133;y-=scale*32*tilt;time+=55*pace
  }
 }

 const margin=height*(ratio>1.9?.125:.094)
 const left=width*.5-447*scale
 word('GRAPHIC',left,margin+192*scale*tilt,scale,'#160f10')
 time+=380*pace
 const bottomScale=scale*1.085
 word('DESIGN',width*.5-378*bottomScale,height-margin-181*bottomScale,bottomScale,'#103dc1')
 const brushes={}
 function stamp(x,y,ink){
  if(!brushes[ink]){
   const brush=document.createElement('canvas');brush.width=brush.height=76
   const c=brush.getContext('2d'),g=c.createRadialGradient(38,38,0,38,38,38)
   g.addColorStop(0,ink+'dc');g.addColorStop(.38,ink+'70');g.addColorStop(.7,ink+'0a');g.addColorStop(1,ink+'00')
   c.fillStyle=g;c.fillRect(0,0,76,76);brushes[ink]=brush
  }
  const r=(25+rand()*6)*scale
  ctx.drawImage(brushes[ink],x-r,y-r,2*r,2*r)
  ctx.fillStyle=ink
  for(let i=0;i<62;i++){
   const a=rand()*6.283,dist=(10+rand()**2*32)*scale,size=(.4+rand()*1.9)*scale
   ctx.globalAlpha=.12+rand()*.69;ctx.fillRect(x+dist*Math.cos(a),y+dist*Math.sin(a),size,size)
  }
  ctx.globalAlpha=1
 }
 // Anchor drips to the actual lower edge of nearby strokes.
 const drops=tips.map(([x,y,h])=>{
  const point=events.filter(e=>Math.abs(e[1]-x)<17*scale&&Math.abs(e[2]-y)<62*scale).sort((a,b)=>b[2]-a[2])[0]
  return point&&{point,h,prev:0}
 }).filter(Boolean)
 let i=0,start
 const action=$('#action'),arm=$('#arm'),a=arm.getContext('2d')
 const still=spray.querySelector('img')
 still.style.transform=''
 action.hidden=true
 arm.width=canvas.width;arm.height=canvas.height
 a.scale(density,density)
 // Match the full-bleed crop; keep the shoulder fixed in source coordinates.
 const fit=Math.max(1,height/1448)
 const cover=fit*1.03
 const x0=(width-1086*fit)*.47*1.03-width*.015
 const y0=(height-1448*fit)*.37*1.03-height*.015
 const pivotX=611,pivotY=741
 const shoulderX=x0+pivotX*cover,shoulderY=y0+pivotY*cover
 const sleeve=new Path2D('M646 290 C642 245 726 193 778 210 Q820 214 927 334 Q1005 317 1086 373 L1086 1066 Q1026 1074 987 1034 L847 819 Q750 907 607 819 Q567 786 578 719 Q580 680 633 622 Q652 583 687 584 Q669 543 691 505 Q687 457 728 426 L686 317 Q655 316 646 290Z')
 let aimX=.5,aimY=.45,lastTick=-200
 const ease=v=>v*v*(3-2*v)
 function gesture(t,index){
  if(!Number.isFinite(t)||!can.complete||!can.naturalWidth||!plate.naturalWidth||t>=time+610){
   action.hidden=true;return
  }
  action.hidden=false
  const exit=Math.min(1,Math.max(0,(t-time)/610))
  action.style.opacity=Math.min(1,(t+190)/160,1-ease(exit))
  const curr=events[Math.max(0,index-1)],next=events[Math.min(events.length-1,index)]
  const gap=next[0]-curr[0]
  const progress=gap>0?ease(Math.max(0,Math.min(1,(t-curr[0])/gap))):0
  const px=543+(curr[1]+(next[1]-curr[1])*progress-543)*spread
  const py=curr[2]+(next[2]-curr[2])*progress
  // Follow the overall sweep with the arm; the mist carries smaller strokes.
  const rate=1-Math.exp(-Math.max(0,t-lastTick)/(89*pace));lastTick=t
  aimX+=(px/width-aimX)*rate
  aimY+=(py/height-aimY)*rate
  const weight=ease(Math.min(1,Math.max(0,(t+190)/310)))*(1-ease(exit))
  const angle=weight*(aimX-.5)*.38
  const pitch=weight*(aimY-.38)
  const zoom=1+weight*.025+Math.abs(angle)*.96
  const offsetY=weight*(aimY-.26)*153
  a.clearRect(0,0,width,height)
  a.save()
  a.translate(shoulderX,shoulderY)
  a.scale(cover,cover)
  a.rotate(angle)
  // Foreshortening as the nozzle comes down, anchored at the jacket.
  a.transform(zoom,0,0,1-.19*pitch,0,offsetY*.14)
  a.translate(-pivotX,-pivotY)
  const nozzle=a.getTransform().transformPoint({x:692,y:358})
  const handX=nozzle.x/density,handY=nozzle.y/density
  a.clip(sleeve)
  a.drawImage(can,0,0,1086,1448)
  a.restore()
  if(t>=0&&gap>0&&gap<9*pace){
   a.fillStyle=curr[3]
   for(let j=0;j<770;j++){
    const f=Math.random(),p=(6+32*f)*scale
    a.globalAlpha=.06+.35*f
    a.fillRect(handX+(px-handX)*f+p*(Math.random()+Math.random()-1),handY+(py-handY)*f+p*(Math.random()+Math.random()-1),2.25*scale,2.25*scale)
   }
   a.globalAlpha=1
  }
 }
 function draw(now){
  if(!reduce.matches&&(!can.complete||!plate.complete)){paintFrame=requestAnimationFrame(draw);return}
  start??=now
  const t=reduce.matches?Infinity:now-start-190
  while(i<events.length&&events[i][0]<=t){
   const [,x,y,ink]=events[i++];stamp(x,y,ink)
  }
  gesture(t,i)
  for(const drop of drops){
   const [at,x,y,ink]=drop.point
   const h=drop.h*Math.min(1,Math.max(0,(t-at-80*pace)/(650*pace))**.7)
   if(h<=drop.prev)continue
   ctx.fillStyle=ink;ctx.fillRect(x-2*scale,y+drop.prev,4*scale,h-drop.prev+1)
   if(h===drop.h){ctx.beginPath();ctx.ellipse(x,y+h,3.6*scale,6*scale,0,0,Math.PI*2);ctx.fill()}
   drop.prev=h
  }
  if(t<time+750)paintFrame=requestAnimationFrame(draw)
 }
 draw(performance.now())
}

let paintResize
window.addEventListener("resize",()=>{clearTimeout(paintResize);paintResize=setTimeout(()=>{if(mode===4)paintPoster()},130)})
