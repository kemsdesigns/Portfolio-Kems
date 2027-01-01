import {stickerPhysics} from './sticker-physics.js'
import {divider} from './divider.js?v=loops1'
import {drops} from './drop-art.js'
import {inlineStickers} from './stickers.js?v=explore1'
import {gallery} from './gallery.js?v=clean1'

const copy='I’m particularly good at seeing how the different parts of a product fit together.* I bring the thinking of a product designer,* the curiosity of someone who loves experimenting,* and the technical ability to build what I imagine.*'

function reading(){
 let i=0
 return copy.split(' ').map(word=>{
  const mark=word.endsWith('*')?`<span class="dropSlot" aria-hidden="true">${inlineStickers[i++]}</span>`:''
  return `<span class="readWord"><span>${word.replace('*','')}</span>${mark}</span>`
 }).join(' ')
}

export function interlude(icon){
 return `<section id="why" aria-labelledby="why-title">
  <div class="readingStage">
   <h2 id="why-title">Why me?</h2>
   <p class="readingCopy">${reading()}</p>
   <div class="scatter" aria-hidden="true">${drops.join('')}</div>
   <a class="pill dark invite" href="#/contact">Contact me ${icon('arrow')}</a>
   ${divider('whyLine')}
   <button class="replayDrop" aria-label="Replay the sticker drop" hidden></button>
  </div>
 </section>
 ${gallery(icon)}`
}

const flight=.64, impact=.64, waveGap=.058
// Piecewise free fall, with a smaller rebound after each ground contact.
function fall(t){
 if(t<impact)return (t/impact)**2
 if(t<.88)return 1-.14*(1-((t-.76)/.12)**2)
 return 1-.025*(1-((t-.94)/.06)**2)
}
const unit=x=>Math.max(0,Math.min(1,x))
const rates=[1.04,1.36,.95,1.19,1.54,1.1,1.42]
function placeStickers(paths,floor,preferredSize){
  // Alternate high and low on narrow screens so the silhouettes stay distinct.
  const rows=floor.width<paths.length*30?2:1
  const inset=rows===2?12:6
  const pitch=(floor.width-inset*2)/paths.length
  const size=Math.min(pitch*rows*.81,Math.max(21,preferredSize))
  paths.forEach((path,i)=>{
   const row=i%rows
   const width=size*[.97,1.06,.9,1,.93][i%5]
   path.scale=width/path.size
   path.x=floor.left+inset+pitch*(i+.5+(rows===2?(row?-.16:.16):0))-path.start
   path.y=floor.top+floor.height*.55-path.top-width*.4-row*size*1.12+Math.sin(i*2.2)*size*.13
  })
}
// Sample each arc once. The browser interpolates the transforms independently
// of scroll events, video decoding and the main thread's frame rate.
function stickerTransform({x,y,scale,rotation,extra},t){
 const descent=unit(t/impact)
 const lift=extra?Math.min(62,y*.25)*Math.sin(Math.PI*descent):0
 const lateral=1-(1-descent)**2
 const zoom=(extra?unit(t*5):1)*(1+(scale-1)*lateral)
 return `translate3d(${x*lateral}px,${y*fall(t)-lift}px,0) rotate(${rotation*lateral}deg) scale(${zoom})`
}
const stops=[0,.05,.1,.15,.2,.26,.32,.38,.44,.5,.55,.6,.64,.68,.72,.76,.8,.84,.88,.91,.94,.97,1]
function moveStickers(paths,from,to,duration=0,quiet=false){
 for(const path of paths){
  const {art,delay,slot,extra}=path
  path.motion?.cancel()
  const t=unit((from-delay)/flight)
  art.style.transform=stickerTransform(path,to)
  if(!extra)slot.style.setProperty('--accent-in',String(to))
  if(!duration||t===to)continue
  // Reduced motion keeps the artwork near the line. Stagger each landing
  // at the same instant as its sound, without sweeping across the text.
  if(quiet){
   if(to){
    const end=art.style.transform
    const hit=delay+flight*impact
    if(hit>from)path.motion=art.animate([
     {transform:'translateY(-22px) '+end,opacity:0},
     {transform:end,opacity:1}
    ],{delay:Math.max(0,(hit-from)*duration-215),duration:215,fill:'backwards'})
   }
   continue
  }
  const times=stops.filter(n=>to?n>t:n<t)
  if(!to)times.reverse()
  times.unshift(t)
  const frames=times.map(n=>({offset:(n-t)/(to-t),transform:stickerTransform(path,n)}))
  path.motion=art.animate(frames,{
   delay:duration*Math.abs(delay+flight*t-from),
   duration:duration*flight*Math.abs(to-t),fill:'backwards'
  })
 }
}
function impacts(line,sounds,pitches,previous,release){
 if(release<=previous)return
 for(const [i,rate] of pitches.entries()){
  const hit=waveGap*i+flight*impact
  if(previous>=hit||release<hit)continue
  const floor=line.getBoundingClientRect()
  if(floor.top>=0&&floor.top<innerHeight)sounds.playDrop(rate,i===0 ? .65 : .46)
  break
 }
}

export function setupReading(section,reduced,sounds){
 const stage=section.firstElementChild
 const words=[...stage.querySelectorAll('.readWord>span:first-child')]
 const slots=[...stage.querySelectorAll('.dropSlot')]
 const line=stage.querySelector('.flourish')
 const replay=stage.querySelector('.replayDrop')
 const physics=stickerPhysics(stage,line,reduced,sounds)
 replay.onclick=()=>{
  sounds.prepareSound()
  release=0
  destination=null
  request()
 }
 const phone=matchMedia('(max-width:720px), (pointer:coarse)')
 const cta=stage.querySelector('.invite')
 let frame,active=false,paths=[],release=0,lastTime=0,destination=null,lastCursor
 function measure(){
  if(!stage.clientWidth)return
  const floor=line.getBoundingClientRect()
  const origin=stage.getBoundingClientRect()
  const extras=[...stage.querySelectorAll('.scatter .decal')]
  const starts=slots.map(slot=>slot.getBoundingClientRect())
  const simple=reduced.matches||section.offsetHeight<=stage.offsetHeight
  physics.clear()
  paths.forEach(path=>path.motion?.cancel())
  destination=null
  lastCursor=undefined
  const inline=simple?[]:slots.map(slot=>slot.querySelector('svg'))
  if(simple)slots.forEach(slot=>{
   slot.style.removeProperty('--accent-in')
   slot.querySelector('svg').style.removeProperty('transform')
  })
  const angles=[-43,31,16,-27,32,-18,-21,21,-33,12,-8,18,14,-25,22,9,-14,-23,6,-17,21,16]
  paths=[...inline,...extras].map((art,i)=>{
   const extra=i>=inline.length
   const slot=slots[i%slots.length]
   const r=starts[i%slots.length]
   if(extra){
    art.style.left=r.left-origin.left+'px'
    art.style.top=r.top-origin.top+'px'
    art.style.width=r.width+'px'
    art.style.height=r.height+'px'
   }
   // Each wave comes from several different words.
   const wave=i%rates.length
   return {slot,extra,art,start:r.left+r.width/2,top:r.top+r.height/2,
    size:r.height,rotation:angles[i],delay:wave*waveGap}
  }).sort((a,b)=>a.start-b.start)
  placeStickers(paths,floor,starts[0].height*1.16)
  request()
 }
 function request(){
  if(!frame&&active)frame=requestAnimationFrame(paint)
 }
 function paint(time){
  frame=0
  if(!stage.clientWidth)return
  const height=stage.offsetHeight, distance=section.offsetHeight-height
  const simple=reduced.matches||distance<1
  const progress=simple?1:unit((parseFloat(getComputedStyle(stage).top)-section.getBoundingClientRect().top)/distance)
  const threshold=phone.matches ? .54 : .71
  const cursor=unit((progress+.045)/(threshold+.045))*(words.length+2)
  if(cursor!==lastCursor)words.forEach((word,i)=>{
   const opacity=simple?1:.26+.74*unit((cursor-i)/2)
   word.style.opacity=opacity.toFixed(2)
  })
  lastCursor=cursor
  // A small dead zone prevents a thumb resting near the trigger from
  // repeatedly reversing the entire drop.
  const floor=line.getBoundingClientRect()
  const target=simple?Number(floor.top<innerHeight-8):
   progress>=threshold?1:progress<threshold-.07?0:destination??0
  const duration=target?(phone.matches||simple?1150:1460):simple?0:480
  const previous=release
  if(simple&&!target)release=0
  if(target!==destination){
   physics.clear()
   if(target&&!release)sounds.prepareSound()
   moveStickers(paths,release,target,duration,reduced.matches)
   destination=target
   lastTime=time
  }
  if(release!==target){
   const step=Math.min(Math.abs(target-release),(time-lastTime)/duration)
   release+=Math.sign(target-release)*step
   lastTime=time
   impacts(line,sounds,rates,previous,release)
   request()
  }
  replay.hidden=release<1||!target
  if(!replay.hidden)physics.attach(paths)
  cta.style.opacity=unit((progress-threshold+.06)/.08)
  cta.style.pointerEvents=progress<threshold-.02?'none':''
 }
 // Keep Contact me reachable when someone tabs through the project list.
 cta.addEventListener('focus',()=>{
  if(!cta.matches(':focus-visible')||reduced.matches)return
  const distance=section.offsetHeight-stage.offsetHeight
  if(distance<=0)return
  const offset=section.getBoundingClientRect().top-parseFloat(getComputedStyle(stage).top)
  if(offset>-.69*distance)window.scrollBy({top:offset+.85*distance,behavior:'instant'})
 })
 const observer=new IntersectionObserver(([e])=>{
  active=e.isIntersecting
  if(active)measure()
 },{rootMargin:'200px'})
 observer.observe(section)
 const resize=new ResizeObserver(measure)
 resize.observe(stage)
 resize.observe(stage.querySelector('p'))
 window.addEventListener('scroll',request,{passive:true})
 reduced.addEventListener('change',measure)
 document.fonts.ready.then(measure)
}
