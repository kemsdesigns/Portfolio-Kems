import {inlineStickers} from './stickers.js?v=explore1'
import {drops} from './drop-art.js'
import {prepareSound,loadSample,playSample} from './sound.js?v=phone2'

const clamp=n=>Math.max(0,Math.min(1,n))
function smooth(n){
 const t=clamp(n)
 return t*t*(3-2*t)
}

// The string and its cargo share the same curve. As the load increases,
// open the loops in the middle and let the ends hold their shape.
function cordPath(width,base,sag,tension){
 const pitch=64
 const point=(x,y)=>{
  const weight=Math.sin(Math.PI*x/width)**2
  const h=1-.62*weight*tension
  return x.toFixed(1)+' '+(base+sag*weight+y*h).toFixed(1)
 }
 let d='M'+point(-pitch,0)
 for(let x=-pitch;x<width;x+=pitch){
  const p=(dx,y)=>point(x+dx,y)
  d+=' C'+p(18,-9)+' '+p(43,-27)+' '+p(30,-26)
  d+=' C'+p(13,-25)+' '+p(21,12)+' '+p(45,7)
  d+=' Q'+p(55,5)+' '+p(64,0)
 }
 return d
}

function intro(){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const width=innerWidth,height=innerHeight
 const narrow=width<height*.95
 const size=Math.min(width*(narrow ? .155 : .082),height*.12,144)
 const base=height*.735
 const depth=height*(narrow ? .15 : .125)
 const duration=reduced.matches?420:1150
 const release=duration+35
 const end=release+(reduced.matches?100:560)
 const screen=document.createElement('button')
 screen.type='button'
 screen.id='slingIntro'
 screen.setAttribute('aria-label','Skip intro')
 screen.style.setProperty('--cutout',size+'px')
 screen.innerHTML='<span class="slingBackdrop"></span><svg class="slingCord" aria-hidden="true"><path/></svg><span class="slingPercent" aria-hidden="true"><span>0</span><small>%</small></span>'
 const background=screen.querySelector('.slingBackdrop')
 const cord=screen.querySelector('path')
 const counter=screen.querySelector('.slingPercent')
 const number=counter.firstElementChild
 const art=[...inlineStickers,...drops]
 // Stagger the drops across the span, filling a second row only once
 // the lower stickers have landed. The centre stays open for the number.
 const order=narrow?[0,3,6,9,10,11,1,7,4,8,12,2,5]:
  [0,3,6,9,10,13,16,19,1,7,4,8,11,14,17,20,2,5,12,15,18,21]
 const columns=narrow?7:12
 const span=Math.min(width*.55,(columns-1)*size*.66)
 const pieces=order.map((id,i)=>{
  const el=document.createElement('span')
  el.className='slingPiece'
  el.innerHTML=art[id].replaceAll('decal-','decal-sling-')
  screen.insertBefore(el,counter)
  const upper=i>=columns
  const slots=upper?order.length-columns:columns
  // Coprime strides scatter each row without dropping two onto one slot.
  const col=(i*(slots===10?3:5)+1)%slots
  const lane=(col-(slots-1)/2)/(columns-1)
  const impact=245+720*i/(order.length-1)
  return {el,lane,upper,impact,turn:Math.sin(i*20.1)*21,
   arc:Math.sin(i*8.25+1.8),lag:(i*43)%83,
   drift:Math.sin(i*5.4)*.18,flight:295+35*Math.cos(i*2.3),spin:i%2?1:-1}
 })
 const events=new AbortController()
 const options={signal:events.signal}
 let frame,backup,timeout,lastSound=-100,launched=false,landing=base
 function remove(){
  cancelAnimationFrame(frame)
  clearTimeout(backup)
  clearTimeout(timeout)
  events.abort()
  screen.remove()
 }
 function skip(){
  if(!reduced.matches)playSample('portrait-pop',1.18,.48)
  remove()
 }
 screen.onclick=skip
 window.addEventListener('keydown',e=>{
  if(e.key==='Tab'){remove();return}
  if(['Escape','Enter',' '].includes(e.key)){e.preventDefault();skip()}
 },options)
 window.addEventListener('hashchange',remove,options)
 window.addEventListener('pagehide',remove,options)
 window.addEventListener('orientationchange',remove,options)
 screen.addEventListener('wheel',remove,{passive:true,...options})
 screen.addEventListener('touchmove',remove,{passive:true,...options})
 reduced.addEventListener('change',remove,options)
 document.body.prepend(screen)
 if(!reduced.matches){
  prepareSound()
  loadSample('candy-drop')
  loadSample('portrait-pop')
 }
 const start=performance.now()
 timeout=setTimeout(remove,end+250)
 function tick(){
  clearTimeout(backup)
  cancelAnimationFrame(frame)
  const ms=performance.now()-start
  if(ms>=end)return remove()
  const after=Math.max(0,ms-release)
  const fade=reduced.matches?smooth(after/100):smooth((after-85)/175)
  number.textContent=Math.min(100,Math.floor(ms*100/duration))
  if(reduced.matches){
   screen.style.opacity=1-fade
  }else{
   if(after&&!launched){
    launched=true
    // Meet the real divider, which may sit below the fold on a phone.
    const line=document.querySelector('.introLine')?.getBoundingClientRect()
    landing=line?.height?Math.min(height+50,line.top+30):height+50
    screen.style.pointerEvents='none'
    playSample('portrait-pop',.93,.78)
   }
   background.style.opacity=1-fade
   counter.style.opacity=1-smooth(after/115)
  }
  const load=reduced.matches?1:smooth((ms-180)/(duration-180))
  // The band overshoots, rebounds, then settles along the hero divider.
  const spring=reduced.matches?1:Math.cos(after/57)*Math.exp(-after/145)
  const sag=depth*load*spring*(1-smooth((after-155)/60))
  const rest=base+(landing-base)*smooth(after/215)
  cord.setAttribute('d',cordPath(width,rest,sag,load*Math.max(0,spring)))
  if(after>=215&&!screen.classList.contains('settled'))screen.classList.add('settled')
  for(const piece of pieces){
   const {el,lane,upper,impact,turn,drift,flight,spin,arc,lag}=piece
   const age=reduced.matches?600:ms-impact
   const fall=clamp(1+age/flight)
   const approach=1-fall
   const distance=lane*span*(1.36-.36*load)
   const basin=base+sag*Math.cos(Math.PI*distance/width)**2
   const bounce=age<0?0:Math.abs(Math.sin(age/42))*Math.exp(-age/95)
   // Start near-centre pieces on either side of the digits. They glide
   // inward only on the last part of the fall, below the readout.
   const side=Math.sign(lane)||spin
   const clearance=Math.min(width*.3,size*.65+Math.max(64,height*.1))
   const offset=Math.max(0,clearance-Math.abs(distance))
   let x=width/2+distance+side*offset*smooth(approach*8)+approach*size*drift
   let y=-size+(basin+size*(upper ? .19 : .72)+size*drift*.45)*fall*fall-size*.65*bounce
   let angle=turn+spin*approach*95+spin*bounce*18
   let scale=1+drift*.38
   if(!reduced.matches&&age>=0&&!piece.landed){
    piece.landed=true
    if(age<100&&ms-lastSound>76){
     lastSound=ms
     playSample('candy-drop',1.05+drift,.36)
    }
   }
   if(after&&!reduced.matches){
    const fly=clamp((after-lag)/(395+drift*250))
    x+=width*(lane*1.5+arc*.26)*fly
    y-=height*fly*(1.29+arc*.34)-height*.24*fly*fly
    angle+=spin*fly*125
    scale*=1+fly*fly*1.65
    el.style.opacity=1-smooth((fly-.68)/.32)
   }
   el.style.transform='translate3d('+(x-size/2)+'px,'+(y-size/2)+'px,0) rotate('+angle+'deg) scale('+scale+')'
  }
  frame=requestAnimationFrame(tick)
  // WebKit can defer animation frames during a cold load.
  backup=setTimeout(tick,80)
 }
 tick()
}

// Shared links, including the typewriter itself, open immediately.
if(['','#/'].includes(location.hash))intro()
