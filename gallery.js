// Each entry can have an optional fourth value, a local artwork URL.
const collection=[[],[
 ['MORF','Identity','조인트 하나로 연결되는 모듈 가구의 구조를 심벌과 조립식 서체에 담은 아이덴티티.'],
 ['Soft Index','Visual system','서로 다른 색면을 겹쳐 계절에 따라 달라지는 라이프스타일 브랜드의 표정을 실험한다.'],
 ['Orbit','Packaging','동심원의 간격과 잉크 색으로 향의 농도를 구분하는 패키지 시리즈.'],
 ['Forma','Typography','굵기가 일정한 기하학적 획을 조합해 만든 가구 스튜디오의 워드마크.'],
 ['After Noon','Art direction','부드러운 오후의 빛을 따뜻한 색면과 여백으로 옮긴 카페 비주얼 시스템.']
],[
 ['CODE : SUGAR','Character IP','쌍둥이 외계인 눌라와 룰라의 지구 당분 탐사기. 탐지와 채집이라는 역할을 두 가지 색과 실루엣으로 나눴다.'],
 ['Spiked','Costume','크림색 스파이크 백팩과 둥근 부츠로 공중에 멈춘 순간을 강조한 캐릭터 의상 연구.','character-pose.png'],
 ['Studio Muse','Base pose','재킷과 니트, 스케치북으로 디자이너의 일상을 표현한 기본 포즈.','standing.png'],
 ['Low Angle','Pose study','광각 카메라를 향해 뻗은 구두와 뒤로 물러난 얼굴의 크기 차이로 속도감을 표현했다.','motion.png'],
 ['Ink','Expression','선글라스와 스프레이 캔을 든 캐릭터의 표정과 손동작을 연구한 하이앵글 장면.','graphic.png']
],[
 ['Play in Motion','Title sequence','재생 버튼에서 출발해 박자에 따라 회전과 확장을 반복하는 타이틀 시퀀스.'],
 ['Echo','Motion study','하나의 선을 조금씩 늦게 따라오는 잔상으로 소리의 깊이를 시각화한다.'],
 ['Phase','Loop','반복되는 궤도와 서로 다른 주기로 만든 루프의 키프레임.'],
 ['Interval','Kinetic type','같은 글자의 자간과 크기를 달리하며 긴장과 이완을 번갈아 보여준다.'],
 ['Pulse','Visual music','음의 높낮이를 파동의 폭과 컬러 변화로 연결하는 뮤직 비주얼.']
],[
 ['Form & Color','Poster','원과 직선의 겹침으로 색의 무게와 균형을 실험한 포스터.'],
 ['Offset','Print series','인쇄판이 미세하게 어긋날 때 생기는 색의 층을 반복 패턴으로 확장했다.'],
 ['Frequency','Editorial','진동의 간격과 굵기를 페이지의 시각적 리듬으로 사용한 편집 실험.'],
 ['Open Type','Lettering','하나의 문자가 포스터의 주요 이미지로 읽히도록 획의 비율을 바꿨다.'],
 ['Spectrum','Color study','색의 경계가 맞닿는 지점에서 나타나는 대비와 잔상을 기록한 그래픽.']
]]
function study(m,i,large=false){
 const [title,,,src,video]=collection[m][i]
 if(video)return '<div class="art"><video muted loop playsinline preload="metadata" aria-hidden="true" src="'+video+'#t=0.1"></video></div>'
 if(src)return '<div class="art"><img draggable="false" alt="'+title+'" src="'+src+'"></div>'
 const palettes=[['173d79','d5fec4','ff5851'],['ff875f','5422aa','ffdb9d'],['191929','91aaff','f5efa1'],['d0f86a','122422','fd604a'],['5021ce','ffafef','fc6530'],['271c51','e2fac1','fe7e7e'],['fdcc67','ee4528','faf4da'],['172693','ecfd70','62dfea'],['110f17','ad89ff','ff7041'],['82d9ff','08339a','edfaff'],['100f19','fdfffc','6b62ff'],['110d20','f34591','f9db4f'],['daf2ff','124cc1','fd7460'],['ff6633','1c1713','ffebad'],['0c1350','7cf4f8','edafff'],['fb542c','251c14','fff0c5'],['fef4d4','e72b65','145ffa'],['202425','fcffdd','6385ee'],['fdc1e6','4515a6','ff4600'],['3232bf','ffcdeb','ccff34']]
 const [bg,a,b]=palettes[(m-1)*5+i].map(x=>'#'+x),id='tone'+m+i+(large==="zoom"?2:large==="next"?3:Number(large))
 const repeat=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('')
 let art=''
 if(m===2)art=repeat(2,j=>'<g transform="translate('+(210+j*180)+' '+(270+j*65)+') rotate('+(j?12:-14)+')"><rect x="-103" y="-120" width="206" height="240" rx="98" fill="'+(j?b:a)+'"/><path d="M0 -90V-165" stroke="white" stroke-width="7"/><circle cy="-165" r="16" fill="'+(j?a:b)+'"/><g fill="'+bg+'"><ellipse cx="-31" rx="10" ry="20"/><ellipse cx="31" rx="10" ry="20"/></g></g>')
 else if(i===0)art=repeat(m===1?4:18,j=>'<g transform="rotate('+j*(m===1?90:20)+')"><rect x="12" y="-215" width="'+(m===1?185:68)+'" height="'+(m===1?190:208)+'" rx="'+(m===1?44:32)+'" fill="'+(j%2?a:b)+'" transform="rotate('+(m===1?0:28)+')"/></g>')
 else if(i===1)art=repeat(42,j=>'<ellipse rx="'+(70+j*4)+'" ry="'+(200-j*2)+'" cx="'+(j*10-205)+'" transform="rotate('+(j*2+m*8)+')" stroke="'+(j%2?a:b)+'" stroke-width="'+(m===1?19:6)+'" fill="none"/>')
 else if(i===2)art=repeat(28,j=>'<ellipse rx="'+(245-j*6)+'" ry="'+(200-j*6)+'" transform="rotate('+(j*5*m)+')" fill="none" stroke="'+(j%5?a:b)+'" stroke-width="4"/>')
 else if(i===3)art=repeat(6,j=>'<text text-anchor="middle" y="'+(j*60-118)+'" fill="'+(j===2?b:a)+'" font-family="Arial" font-size="104" font-weight="900" letter-spacing="-9">'+title.toUpperCase()+'</text>')
 else art=repeat(32,j=>'<rect x="'+(j*21-336)+'" y="'+(125*Math.sin(j*.24*m)-205)+'" width="22" height="390" rx="11" fill="url(#'+id+')" />')
 return '<div class="art" style="background:'+bg+'"><svg aria-hidden="true" viewBox="0 0 600 600" preserveAspectRatio="xMidYMid '+(large&&large!=="next"?'meet':'slice')+'"><defs><linearGradient id="'+id+'" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs><g transform="'+(m===2?'':'translate(300 286) rotate('+(i===3?-10:0)+')')+'"><g class="mv">'+art+'</g></g></svg></div>'
}
// 모션 분야 가안 영상. 영상 파일이 없으면 썸네일 그래픽을 8초 반복 영상처럼 움직인다.
// collection의 모션 행에 다섯째 값으로 영상 경로를 넣으면 그 영상을 같은 미리보기와 플레이어에서 재생한다.
const CLIP=8000
const icons={
 play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>',
 pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z" fill="currentColor"/></svg>',
 mute:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3.5 9h4l5-4v14l-5-4h-4z" fill="currentColor" stroke="none"/><path d="M16.5 9.5l5 5m0-5l-5 5"/></svg>',
 sound:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3.5 9h4l5-4v14l-5-4h-4z" fill="currentColor" stroke="none"/><path d="M16 8.5a5 5 0 0 1 0 7M19 5.5a9 9 0 0 1 0 13"/></svg>',
 expand:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>'}
function motionClip(art,i){
 const video=art.querySelector('video')
 if(video)return {video,
  get duration(){return (video.duration||CLIP/1000)*1000},get playing(){return !video.paused},
  play(){video.play().catch(()=>{})},pause(){video.pause()},stop(){video.pause();video.currentTime=0},
  seek(t){video.currentTime=t/1000},time(){return video.currentTime*1000}}
 const root=art.querySelector('.mv');let anims=null
 function make(){
  const list=[root.animate([{opacity:1},{opacity:1}],{duration:CLIP,iterations:Infinity})] // 재생 위치 기준
  const kids=[...root.children]
  const add=(el,frames,o={})=>{el.style.transformBox='fill-box';el.style.transformOrigin='center';list.push(el.animate(frames,{duration:CLIP,iterations:Infinity,...o}))}
  if(i===0){ // 박자마다 튀어 오르며 한 바퀴 회전
   add(root,Array.from({length:17},(_,k)=>({offset:k/16,transform:'rotate('+22.5*k+'deg) scale('+(k%2?1:k%16?1.14:1)+')',easing:k%2?'ease-in':'cubic-bezier(.2,.9,.3,1)'})))
  }else if(i===1){ // 늦게 따라오는 잔상
   add(root,[{transform:'rotate(0deg)'},{transform:'rotate(-36deg)'},{transform:'rotate(0deg)'}],{easing:'ease-in-out'})
   kids.forEach((el,j)=>list.push(el.animate([{opacity:1},{opacity:.12},{opacity:1}],{duration:CLIP/2,iterations:Infinity,delay:-j*CLIP/2/kids.length})))
  }else if(i===2){ // 서로 다른 주기의 궤도. 타원은 180도마다 같은 모양이라 이음매 없이 반복된다
   kids.forEach((el,j)=>{const base=parseFloat((el.getAttribute('transform')||'').replace(/[^\d.-]/g,''))||0
    add(el,[{transform:'rotate('+base+'deg)'},{transform:'rotate('+(base+(j%3+1)*180)+'deg)'}],{easing:'linear'})})
  }else if(i===3){ // 글자 폭이 좁아졌다 풀린다
   kids.forEach((el,j)=>add(el,[{transform:'scale(1,1)'},{transform:'scale(.58,1)',offset:.35},{transform:'scale(1.16,1)',offset:.7},{transform:'scale(1,1)'}],{duration:CLIP/2,delay:-j*170,easing:'ease-in-out'}))
  }else{ // 음에 반응하는 막대
   kids.forEach((el,j)=>add(el,[{transform:'scaleY(1)'},{transform:'scaleY(.32)'},{transform:'scaleY(1.22)'},{transform:'scaleY(1)'}],{duration:CLIP/4,delay:-j*85,easing:'ease-in-out'}))
  }
  return list
 }
 return {
  duration:CLIP,get playing(){return !!anims&&anims[0].playState==='running'},
  play(){anims??=make();anims.forEach(a=>a.play())},
  pause(){anims?.forEach(a=>a.pause())},
  stop(){anims?.forEach(a=>a.cancel());anims=null},
  seek(t){anims??=make();anims.forEach(a=>{a.pause();a.currentTime=t})},
  time(){return anims?anims[0].currentTime%CLIP:0}}
}
// 모션 카드: 마우스를 올리거나 포커스하면 소리 없이 미리 재생한다. 터치 화면에서는 카드가 화면에 충분히 보일 때 재생한다.
const touchOnly=matchMedia('(hover:none)')
const previewWatch=new IntersectionObserver(list=>list.forEach(x=>x.target.preview?.[x.intersectionRatio>.6?'on':'off']()),{threshold:[0,.6]})
function preview(card,i){
 card.insertAdjacentHTML('beforeend','<span class="preview" aria-hidden="true">'+icons.mute+'<span>0:08</span></span>')
 const clip=motionClip(card.querySelector('.art'),i)
 if(clip.video)clip.video.addEventListener('loadedmetadata',()=>{const s=Math.round(clip.video.duration);card.querySelector('.preview span').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')})
 card.preview={on(){if(reduce.matches)return;clip.play();card.classList.add('live')},off(){clip.stop();card.classList.remove('live')}}
 card.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')card.preview.on()})
 card.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')card.preview.off()})
 card.addEventListener('focus',()=>{if(card.matches(':focus-visible'))card.preview.on()});card.addEventListener('blur',()=>card.preview.off())
 if(touchOnly.matches)previewWatch.observe(card)
}
// 작업물 그리드가 있는 화면인지. 인트로와 Contact는 그리드가 없다.
const hasWork=m=>!!collection[m]?.length
const shelf=document.querySelector('#shelf'),tiles=document.querySelector('#tiles')
let shelfTimer,scrollGoal=null
function goShelf(open=true){
 clearTimeout(shelfTimer)
 lastDir=open?1:-1;scrollGoal=open?stage.offsetHeight:0
 window.scrollTo({top:scrollGoal,behavior:reduce.matches?'instant':'smooth'})
}
function shade(){
 const p=Math.max(0,Math.min(1,scrollY/stage.offsetHeight))
 stage.style.opacity=1-.94*p
 stage.inert=p>.94
 if(scrollGoal!==null&&Math.abs(scrollY-scrollGoal)<2)scrollGoal=null
}
window.addEventListener('scroll',()=>{
 shade()
 clearTimeout(shelfTimer)
 if(!hasWork(mode)||scrollY>=stage.offsetHeight-1||scrollY<=0)return
 shelfTimer=setTimeout(()=>{if(!drag&&!shelfDrag&&!dialog.open)goShelf(lastDir?lastDir>0:scrollY>stage.offsetHeight*.5)},170)
},{passive:true})
let lastDir=0
window.addEventListener("touchstart",()=>{lastDir=0},{passive:true})
window.addEventListener('wheel',e=>{
 if(!hasWork(mode)||dialog.open||e.ctrlKey||Math.abs(e.deltaY)<=Math.abs(e.deltaX))return
 lastDir=Math.sign(e.deltaY)
 if((e.deltaY>0&&scrollY<stage.offsetHeight-1)||(e.deltaY<0&&scrollY>0&&scrollY<=stage.offsetHeight+1)){
  e.preventDefault()
  const target=e.deltaY>0?stage.offsetHeight:0
  if(scrollGoal!==target||scrollY===0||scrollY===stage.offsetHeight)goShelf(target>0)
 }
},{passive:false})
function resetShelf(m){
 clearTimeout(shelfTimer);lastDir=0;scrollGoal=null
 window.scrollTo({top:0,behavior:'instant'})
 stage.inert=false;stage.style.opacity=1
 const has=hasWork(m)
 shelf.hidden=!has;previewWatch.disconnect();tiles.replaceChildren()
 if(!has)return
 $('#category').textContent=titles[m][0]+' Design'
 collection[m].forEach(([name],i)=>{
  const card=button(tiles,'',()=>project(m,i))
  card.className="tile";card.setAttribute("aria-label",name+" 가제 0"+(i+1))
  card.innerHTML=study(m,i)+'<i aria-hidden="true">↗</i><b>'+name+'</b><small>가제 · 0'+(i+1)+'</small>'
  if(m===3)preview(card,i)
 })
}
// 작업물 목록도 마우스로 위아래로 끌어서 스크롤한다(터치는 기본 스크롤). 빠르게 놓으면 관성으로 더 움직이고,
// 맨 위에서 아래로 끌어 분야 화면 쪽으로 넘어가면 분야 첫 화면으로 돌아간다. 끈 뒤에는 카드가 열리지 않는다.
let shelfDrag=null
shelf.addEventListener('pointerdown',e=>{
 if(e.pointerType!=='mouse'||e.button||dialog.open||e.target.closest('.shelfTop,#endTop,#contactNext'))return
 shelfDrag={y:e.clientY,top:scrollY,moved:false,v:0,last:e.clientY,at:performance.now()}
})
window.addEventListener('pointermove',e=>{
 const d=shelfDrag;if(!d)return
 const dy=e.clientY-d.y
 if(!d.moved&&Math.abs(dy)>6){d.moved=true;shelf.classList.add('dragging');clearTimeout(shelfTimer);scrollGoal=null;try{shelf.setPointerCapture(e.pointerId)}catch{}}
 if(!d.moved)return
 const now=performance.now(),dt=Math.max(1,now-d.at)
 d.v=d.v*.6+((e.clientY-d.last)/dt)*.4;d.last=e.clientY;d.at=now
 lastDir=dy<0?1:-1
 window.scrollTo(0,Math.max(0,d.top-dy))
})
function endShelfDrag(e){
 const d=shelfDrag;if(!d)return
 shelfDrag=null;shelf.classList.remove('dragging')
 if(!d.moved)return
 // 끌기 직후의 클릭은 카드 열기로 처리하지 않는다
 const eat=x=>{x.stopPropagation();x.preventDefault()}
 shelf.addEventListener('click',eat,{capture:true,once:true})
 setTimeout(()=>shelf.removeEventListener('click',eat,{capture:true}),0)
 if(scrollY<stage.offsetHeight-1){goShelf(lastDir>0);return}
 if(Math.abs(d.v)>.25&&performance.now()-d.at<90&&!reduce.matches)window.scrollBy({top:-d.v*320,behavior:'smooth'})
}
window.addEventListener('pointerup',endShelfDrag);window.addEventListener('pointercancel',endShelfDrag)
document.querySelector('#backTop').onclick=document.querySelector('#endTop').onclick=()=>goShelf(false)
document.querySelector('#browse').onclick=()=>openIndex()
document.querySelector('dialog').addEventListener('close',e=>{e.target.classList.remove("project");e.target.removeAttribute("aria-labelledby");article.replaceChildren()})
window.addEventListener('keydown',e=>{
 if(!hasWork(mode)||dialog.open)return
 if(['ArrowDown','PageDown'].includes(e.key)&&scrollY<stage.offsetHeight-2){e.preventDefault();goShelf()}
 if((['ArrowUp','PageUp'].includes(e.key)&&scrollY<=stage.offsetHeight+2)||e.key==='Escape'){e.preventDefault();goShelf(false)}
})
