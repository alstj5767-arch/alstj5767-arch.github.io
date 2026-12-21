// Brand performance. All coordinates use a 720 × 960 artboard.
function createBrandPlayer(root){
 const src=root.querySelector('img'),canvas=document.createElement('canvas')
 canvas.width=1086;canvas.height=1545
 root.append(canvas)
 const c=canvas.getContext('2d'),k=1086/720
 c.setTransform(k,0,0,k,0,97)
 const path=s=>new Path2D(s)
 const head=path('M210 0H578V195L470 233L389 232L386 203Q350 214 311 206L294 210L251 214H220Z')
 const fingers=path('M283 353L320 334Q327 331 337 335L351 337Q357 338 372 363Q375 369 366 365L370 373Q370 379 361 374L354 368Q350 373 343 367L334 361L321 361L299 374Q275 380 283 353Z')
 const screen=path('M389 397L434 269Q435 264 441 264L548 251Q553 251 550 258L507 376Q506 380 499 381L468 386Q463 379 458 385Q450 368 444 383Q435 377 429 394L394 399Z')
 function cut(p,transform){
  c.save();transform();c.clip(p);c.drawImage(src,0,0,720,960);c.restore()
 }
 function fill(p,color){c.fillStyle=color;c.fill(p)}
 function pivot(x,y,r){c.translate(x,y);c.rotate(r);c.translate(-x,-y)}
 function gaze(u){
  if(!u)return
  c.save();c.translate(285,105);c.scale(.25,.25);c.globalAlpha=u
  function eye(outline,x,y,r){
   const p=path(outline)
   fill(p,'#e9cdbc')
   c.save();c.clip(p)
   const iris=c.createRadialGradient(x,y,2,x,y,r)
   iris.addColorStop(0,'#17100d');iris.addColorStop(.43,'#221511');iris.addColorStop(.5,'#533122');iris.addColorStop(.8,'#764326');iris.addColorStop(1,'#2c160e')
   c.fillStyle=iris;c.beginPath();c.arc(x,y,r,0,7);c.fill()
   c.fillStyle='#fff1d7';c.beginPath();c.ellipse(x-16,y-10,6,4,.3,0,7);c.fill()
   c.restore()
  }
  eye('M233 247 Q245 235 281 250 Q357 279 401 286 Q367 321 309 306 Q263 289 233 247',345-16*u,287-10*u,42)
  eye('M57 42 Q85 98 126 139 Q138 154 132 165 Q87 155 63 113 Q50 84 57 42',111-9*u,132-16*u,35)
  c.restore()
 }
 // Feather the studio backdrop around the moving hair once per source.
 let portrait
 function preparePortrait(){
  if(portrait)return
  const layer=document.createElement('canvas')
  layer.width=src.naturalWidth;layer.height=Math.ceil(234*k)
  const ctx=layer.getContext('2d')
  ctx.drawImage(src,0,0)
  try{
   const img=ctx.getImageData(0,0,layer.width,layer.height)
   for(let i=0;i<img.data.length;i+=4){
    const d=Math.hypot(img.data[i]-240,img.data[i+1]-218,img.data[i+2]-206)
    img.data[i+3]*=ease((d-14)/30)
   }
   ctx.putImageData(img,0,0)
   portrait=layer
  }catch{portrait=src}
 }
 const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
 function draw(t){
  const lift=ease((t-810)/475)*1.09-.09*ease((t-1285)/260)
  const eyes=ease((t-720)/165)
  const tilt=ease((t-965)/410)*1.1-.1*ease((t-1375)/210)
  c.clearRect(0,-64,720,1025)
  c.drawImage(src,0,0,720,960)
  if(lift){
   fill(head,'#f0dace');fill(path('M388 213H456V250H402L388 235Z'),'#f0dace')
   const neck=c.createLinearGradient(316,0,370,0)
   neck.addColorStop(0,'#492014');neck.addColorStop(.27,'#975538');neck.addColorStop(1,'#361810')
   fill(path('M319 212L322 194L366 182L365 216Q340 225 319 212'),neck)
  }
  c.save()
  c.translate(4*lift,-3*lift);pivot(338,205,-.179*lift)
  c.clip(head)
  if(lift)c.drawImage(portrait,0,0,720,portrait.height/k)
  gaze(eyes);c.restore()
  if(lift){
   cut(path("M185 222H221L282 222L310 206Q315 217 341 219Q366 219 378 205L384 230L400 250L420 260V280H185Z"),()=>{})
  }
  if(t<810){
   const tap=[155,305,492,662].reduce((a,v)=>a+Math.max(0,1-Math.abs(t-v)/73)**2,0)
   if(tap){
    c.save();c.clip(fingers);c.drawImage(src,0,4,720,960);c.restore()
    cut(fingers,()=>pivot(285,362,.054*tap))
   }
  }
  // Enlarge the lid around the hinge, leaving the keyboard and grip fixed.
  cut(screen,()=>{
   c.translate(407,395)
   c.transform(1.11,0,.065*tilt,1.12,0,0)
   c.translate(-407,-395)
  })
 }
 let frame=0,run=0
 function stop(){run++;cancelAnimationFrame(frame);root.classList.remove('acting')}
 async function play(reduced){
  stop();const ticket=run
  try{await src.decode()}catch{return}
  if(ticket!==run)return
  preparePortrait()
  root.classList.add('acting')
  const start=performance.now()
  function tick(now){
   const t=reduced?1600:now-start
   draw(t)
   if(t<1600)frame=requestAnimationFrame(tick)
  }
  tick(start)
 }
 return {play,stop,draw}
}
