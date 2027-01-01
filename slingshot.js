import {inlineStickers} from './stickers.js?v=explore1'
import {drops} from './drop-art.js'
import {prepareSound,loadSample,playSample} from './sound.js?v=phone2'

const clamp=n=>Math.max(0,Math.min(1,n))
const mix=(a,b,t)=>a+(b-a)*t
const easeOut=t=>1-(1-clamp(t))**3
const ease=t=>t<.5?4*clamp(t)**3:1-4*(1-clamp(t))**3
const bowl=u=>Math.sin(Math.PI*clamp(u))**1.5
const countTime=1450,holdTime=140,pullTime=310,flightTime=990

// Last frame matches the actual 64px loops in divider.js.
function cordPath(width,base,sag){
 const point=(x,y)=>x+' '+(base+y+sag*bowl(x/width)).toFixed(1)
 let d='M'+point(0,0)
 for(let x=0;x<width;x+=64){
  d+=' C'+point(x+18,-9)+' '+point(x+43,-27)+' '+point(x+30,-26)
  d+=' C'+point(x+13,-25)+' '+point(x+21,12)+' '+point(x+45,7)
  d+=' Q'+point(x+55,5)+' '+point(x+64,0)
 }
 return d
}

function intro(){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const gentle=reduced.matches
 const width=innerWidth,height=innerHeight
 const narrow=width<700
 const size=Math.min(narrow?50:78,width*.136,height*.142)
 const base=height*.69+30,depth=gentle?Math.min(32,height*.05):height*.125
 const screen=document.createElement('button')
 screen.type='button'
 screen.id='slingIntro'
 screen.setAttribute('aria-label','Launch stickers')
 screen.style.setProperty('--cutout',size+'px')
 screen.innerHTML='<span class="slingBackdrop"></span><svg class="slingCord" aria-hidden="true"><path/></svg><span class="slingPercent" aria-hidden="true"><span>0</span><small>%</small></span>'
 const background=screen.querySelector('.slingBackdrop')
 const cord=screen.querySelector('path')
 const counter=screen.querySelector('.slingPercent')
 const number=counter.firstElementChild
 const events=new AbortController()
 const options={signal:events.signal}
 const reveals=[]
 let frame,backup,timeout,removed=false
 function remove(){
  if(removed)return
  removed=true
  cancelAnimationFrame(frame)
  clearTimeout(backup)
  clearTimeout(timeout)
  events.abort()
  for(const animation of reveals)animation.cancel()
  screen.remove()
 }

 // These three paper cutouts become the existing hero stickers.
 const homes={ink:'pointer',spark:'bolt',petal:'bloom'}
 const art=[...inlineStickers,...drops].slice(0,narrow?13:22)
 const pieces=art.map((svg,i)=>{
  const el=document.createElement('span')
  el.className='slingPiece'
  el.innerHTML=svg.replaceAll('decal-','decal-sling-')
  screen.insertBefore(el,counter)
  const home=homes[el.firstElementChild.classList.item(1)]
  const lane=(i+.5)/art.length-.5
  // Visit lanes out of order, alternating rows so the pile interlocks.
  const slot=(i*7+3)%art.length
  return {el,home,lane,row:i%2,angle:i*37%50-25,impact:countTime*(.2+.7*slot/art.length)}
 })

 // Fan out across the entire screen, including the lower corners. Give each
 // flying piece a distinct vanishing point so they pass the viewer in waves.
 const fliers=pieces.filter(p=>!p.home)
 const rows=narrow?4:3,cols=Math.ceil(fliers.length/rows)
 fliers.forEach((piece,i)=>{
  const col=Math.floor(i/rows),row=i%rows
  const stripe=(col-row+rows*2)%rows
  piece.u=.5+.86*((col+.5+((2*row+col)%3-1)*.22)/cols-.5)
  piece.v=.06+.8*(stripe+(col%2 ? .65 : .35))/rows
  piece.lag=(i*5%7)*.018
  piece.spin=i%2?1:-1
 })

 let endY,launched=false,pulled=false,lastSound=-100
 function release(){
  launched=true
  playSample('portrait-pop',.93,.8)
  if(gentle)return
  const line=document.querySelector('.introLine')?.getBoundingClientRect()
  endY=line?.height?Math.min(height+48,line.top+30):height+48
  for(const piece of pieces){
   if(!piece.home)continue
   const target=document.querySelector('.pinboard>.'+piece.home)
   if(!target)return remove()
   const rect=target.getBoundingClientRect()
   const matrix=new DOMMatrixReadOnly(getComputedStyle(target).transform)
   piece.target={x:rect.left+rect.width/2,y:rect.top+rect.height/2,
    size:parseFloat(getComputedStyle(target).width)/size,angle:Math.atan2(matrix.b,matrix.a)*180/Math.PI}
  }
  // Animate translate independently of the transforms set by splitView.
  const hero=document.querySelectorAll('header,#hello>.portrait,#hello>h1,#hello>.role,#hello>.introCopy,#hello>.elsewhere')
  hero.forEach((el,i)=>reveals.push(el.animate(
   [{opacity:0,translate:i?'0 18px':'none'},{opacity:1,translate:'none'}],
   {duration:480,delay:180+45*i,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}
  )))
 }
 function place(piece,x,y,angle,scale=1,opacity=1){
  const style=piece.el.style
  style.transform='translate3d('+(x-size/2)+'px,'+(y-size/2)+'px,0) rotate('+angle+'deg) scale('+scale+')'
  style.opacity=opacity
 }
 function rest(piece,sag){
  const weight=clamp(sag/depth)
  const u=.5+piece.lane*.88*(1-(gentle?.1:.42)*weight)
  return [u*width,base+sag*bowl(u)-size*(.29+piece.row*.5*weight)]
 }
 function collect(ms){
  // Each impact adds weight and a short damped vibration to the line.
  let weight=0
  for(const piece of pieces){
   const s=(ms-piece.impact)/1000
   if(s>0)weight+=1-Math.exp(-5*s)*Math.cos(15*s)
  }
  const sag=depth*weight/pieces.length
  cord.setAttribute('d',cordPath(width,base,sag))
  for(const piece of pieces){
   const age=ms-piece.impact
   const fall=clamp(1+age/(countTime*.18))
   const [x,y]=rest(piece,sag)
   if(age<0){
    if(gentle){
     // A short drop onto the cord, without crossing the whole viewport.
     place(piece,x,y-size*.8*(1-fall*fall),piece.angle-8*(1-fall),1,clamp(fall*2))
     continue
    }
    const origin=width*(.5+.88*piece.lane)
    place(piece,mix(origin,x,fall),mix(-size,y,fall*fall),piece.angle-130*(1-fall))
   }else{
    if(!piece.landed){
     piece.landed=true
     if(age<90&&ms-lastSound>72){
      lastSound=ms
      playSample('candy-drop',1.04+piece.lane*.35,.38)
     }
    }
    const s=age/1000
    const bounce=Math.abs(Math.sin(s*11))*(gentle?6:Math.min(30,size*.52))*Math.exp(-6*s)
    place(piece,x,y-bounce,piece.angle+14*Math.exp(-5*s)*Math.sin(s*16))
   }
  }
 }
 function fling(piece,progress,x,y){
  if(piece.target){
   const dest=piece.target
   const t=easeOut(progress),arc=Math.sin(t*Math.PI)
   place(piece,mix(x,dest.x,t),mix(y,dest.y,t)-height*.16*arc,
    mix(piece.angle+360,dest.angle,t),mix(1,dest.size,t)+.9*arc)
   return
  }
  const t=clamp((progress-piece.lag)*1.125)
  const fan=easeOut(t/.62)
  const zoom=clamp((t-.3)/.7)**2.6
  const px=mix(x,piece.u*width,fan),py=mix(y,piece.v*height,fan)
  place(piece,px+(px-width*.5)*zoom*1.9,py+(py-height*.47)*zoom*1.9,
   piece.angle+piece.spin*(70*fan+80*zoom),1+fan*.45+zoom*4.2,clamp((1-t)/.14))
 }
 // The browser can spend seconds laying out a cold page before its first paint.
 // Only advance time while the visitor can actually see the intro.
 let ms=0,lastFrame
 collect(0)
 let pullAt=countTime+holdTime
 function tick(){
  clearTimeout(backup)
  cancelAnimationFrame(frame)
  if(document.hidden)return
  const now=performance.now()
  if(lastFrame!=null)ms+=Math.min(80,now-lastFrame)
  lastFrame=now
  draw()
  if(removed)return
  frame=requestAnimationFrame(tick)
  backup=setTimeout(tick,120)
 }
 function draw(){
  const pull=ms-pullAt,air=pull-pullTime
  if(air>=(gentle?420:flightTime))return remove()
  if(pull<0){
   number.textContent=Math.min(100,Math.floor(ms*100/countTime))
   collect(ms)
  }else{
   if(!pulled){
    pulled=true
    number.textContent='100'
    playSample('portrait-stretch',3.25,.52)
    counter.animate([{opacity:1},{opacity:0,transform:'translateY(-14px)'}],
     {duration:200,easing:'ease-out',fill:'forwards'})
   }
   const load=depth*(1+.45*ease(pull/pullTime))
   if(air<0){
    cord.setAttribute('d',cordPath(width,base,load))
    for(const piece of pieces)place(piece,...rest(piece,load),piece.angle)
   }else{
    if(!launched)release()
    if(removed)return
    if(gentle){
     // Keep the spring and staggered release. Avoid full-screen zoom and spin.
     const sag=load*(1-easeOut(air/210))
     cord.setAttribute('d',cordPath(width,base,sag))
     for(const piece of pieces){
      const t=clamp((air-piece.row*45)/290)
      const [x,y]=rest(piece,load)
      place(piece,x,y-size*.9*easeOut(t),piece.angle+9*t,1,1-t)
     }
     screen.style.opacity=1-clamp((air-140)/280)
     return
    }
    const travel=ease((air-80)/780)
    const sag=load*Math.exp(-air*.0055)*Math.cos(air*.019)
    cord.setAttribute('d',cordPath(width,mix(base,endY,travel),sag))
    background.style.opacity=1-clamp((air-140)/260)
    if(air>=400)screen.style.pointerEvents='none'
    for(const piece of pieces)fling(piece,air/flightTime,...rest(piece,load))
   }
  }
 }
 // A tap fast-forwards the count, never the spring or the landing.
 function launch(){
  if(pulled||removed)return
  prepareSound()
  pullAt=ms
  tick()
 }
 screen.onclick=launch
 window.addEventListener('keydown',e=>{
  if(e.key==='Tab'||e.key==='Escape'){remove();return}
  if(!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.repeat&&!launched){e.preventDefault();launch()}
 },options)
 window.addEventListener('hashchange',remove,options)
 window.addEventListener('pagehide',remove,options)
 window.addEventListener('orientationchange',remove,options)
 // Initial scroll restoration and the browser toolbar can both emit scroll.
 let fingerY
 screen.addEventListener('touchstart',e=>{fingerY=e.touches[0]?.clientY},{passive:true,...options})
 screen.addEventListener('touchmove',e=>{
  if(Math.abs(e.touches[0]?.clientY-fingerY)>12)remove()
 },{passive:true,...options})
 document.addEventListener('visibilitychange',()=>{
  lastFrame=undefined
  clearTimeout(timeout)
  if(!document.hidden)start()
 },options)
 screen.addEventListener('wheel',remove,{passive:true,...options})
 reduced.addEventListener('change',remove,options)
 document.body.prepend(screen)
 prepareSound()
 for(const clip of ['candy-drop','portrait-stretch','portrait-pop'])loadSample(clip)
 function start(){
  cancelAnimationFrame(frame)
  clearTimeout(backup)
  timeout=setTimeout(remove,8500)
  frame=requestAnimationFrame(tick)
 }
 if(!document.hidden)start()
}
if(['','#/'].includes(location.hash))intro()
