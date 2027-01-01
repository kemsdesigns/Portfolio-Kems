export function interactions(home,box,reduce){
 companyPreviews(home)
 const $=s=>home.querySelector(s)
 const photo=$('.snapshot')
 const samples=['portrait-pop','portrait-stretch','candy-drop'].map(name=>fetch(new URL('./assets/'+name+'.wav',import.meta.url))
  .then(r=>r.ok?r.arrayBuffer():null).catch(()=>null))
 let context,popBuffer,stretchBuffer,candyBuffer,voice
 function prepareSound(){
  if(!window.AudioContext||reduce.matches)return
  if(!context){
   context=new AudioContext({latencyHint:'interactive'})
   samples.forEach(async (sample,index)=>{
    const bytes=await sample
    if(!bytes)return
    const decoded=await context.decodeAudioData(bytes).catch(()=>null)
    if(index===0)popBuffer=decoded
    else if(index===1)stretchBuffer=decoded
    else candyBuffer=decoded
   })
  }
  if(context.state!=='running')context.resume().catch(()=>{})
 }
 function stopPull(){
  if(!voice)return
  const {source,gain}=voice
  const now=context.currentTime
  gain.setTargetAtTime(0,now,.006)
  source.stop(now+.035)
  voice=null
 }
 function playPull(distance,speed){
  if(!stretchBuffer||context.state!=='running'||document.hidden)return
  const now=context.currentTime
  const tension=Math.min(1,distance/230)
  if(!voice){
   const source=context.createBufferSource()
   const filter=context.createBiquadFilter()
   const level=context.createGain()
   source.buffer=stretchBuffer
   source.loop=true
   filter.type='lowpass'
   filter.Q.value=11
   filter.frequency.value=440+1100*tension
   level.gain.value=0
   source.connect(filter).connect(level)
   source.connect(level)
   level.connect(context.destination)
   source.start()
   voice={source,filter,gain:level.gain}
  }
  const {gain,source,filter}=voice
  source.playbackRate.setTargetAtTime(.78+.63*tension,now,.04)
  filter.frequency.setTargetAtTime(440+1100*tension,now,.035)
  // Each movement renews the short envelope. Holding still lets it fade out.
  gain.cancelScheduledValues(now)
  gain.setTargetAtTime(.22+.56*Math.min(1,speed/450),now,.012)
  gain.setTargetAtTime(0,now+.042,.021)
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPull()})
 window.addEventListener('blur',stopPull)
 // A gesture anywhere on the page can unlock sound before the reader scrolls.
 for(const event of ['pointerdown','keydown','touchend','click']){
  window.addEventListener(event,()=>{
   if(context?.state!=='running')prepareSound()
  },{passive:true,capture:true})
 }
 function playSample(buffer,rate,volume){
  if(!buffer||context.state!=='running'||document.hidden||reduce.matches)return
  const source=context.createBufferSource()
  source.buffer=buffer
  source.playbackRate.value=rate
  const level=context.createGain()
  level.gain.value=volume
  source.connect(level).connect(context.destination)
  source.start()
 }
 function pop(distance){
  playSample(popBuffer,1+.06*Math.max(0,1-distance/180),Math.min(.8,.36+distance/320))
 }
 const portrait=photo.parentElement, band=$('.tether'), anchor=$('.pullMark')
 let start,dragged,frame,dx=0,dy=0
 // Stay under the pointer until the last third of the available travel.
 function resist(delta,limit){
  if(limit<=0)return 0
  const free=limit*.67,tail=limit-free
  if(Math.abs(delta)<=free)return delta
  return Math.sign(delta)*(free+tail*Math.tanh((Math.abs(delta)-free)/tail))
 }
 function stretch(x,y,active=Math.hypot(x,y)>2,compression=0){
  dx=x;dy=y
  const d=Math.hypot(x,y), strength=Math.min(1,d/144)
  const zoom=1+.29*strength
  photo.style.transform=`translate(${x}px,${y}px) rotate(${-x*.068}deg) scale(${zoom+compression},${zoom-compression})`
  band.style.width=d+'px'
  band.style.transform='rotate('+Math.atan2(y,x)+'rad)'
  anchor.style.transform='scale('+Math.min(1,d/60)+') rotate('+x*.6+'deg)'
  portrait.style.setProperty('--tension',Math.max(0,(strength-.32)/.68))
  portrait.classList.toggle('stretched',active)
 }
 const handle=portrait.querySelector('span')
 photo.onpointerdown=handle.onpointerdown=e=>{
  if(start||!e.isPrimary||e.button!==0)return
  prepareSound()
  cancelAnimationFrame(frame)
  const r=portrait.getBoundingClientRect()
  start={id:e.pointerId,lastMove:e.timeStamp,x:e.clientX,y:e.clientY,ox:dx,oy:dy,scale:r.width/portrait.offsetWidth,
   left:r.x,top:r.y-document.querySelector('header').offsetHeight,right:innerWidth-r.right,bottom:innerHeight-r.bottom}
  dragged=Math.hypot(dx,dy)>5
  e.currentTarget.setPointerCapture(e.pointerId)
 }
 photo.onpointermove=handle.onpointermove=e=>{
  if(!start||start.id!==e.pointerId)return
  const x=e.clientX-start.x,y=e.clientY-start.y
  if(Math.hypot(x,y)>5)dragged=true
  if(!dragged)return
  const pull=(v,room,origin)=>{
   const clearance=Math.min(portrait.offsetWidth*.21,Math.max(0,room*.22))
   const limit=Math.min(280,room/start.scale-clearance)-Math.sign(v)*origin
   return resist(v,limit)
  }
  const before=Math.hypot(dx,dy)
  stretch(start.ox+pull(x/start.scale,x>0?start.right:start.left,start.ox),
          start.oy+pull(y/start.scale,y>0?start.bottom:start.top,start.oy))
  const distance=Math.hypot(dx,dy)
  const outward=distance-before
  const elapsed=Math.max(5,e.timeStamp-start.lastMove)
  start.lastMove=e.timeStamp
  if(outward>.1)playPull(distance,1000*outward/elapsed)
 }
 function release(e){
  if(!start||start.id!==e.pointerId)return
  const {left,right,top,bottom,scale,x:startX,y:startY}=start
  start=null
  stopPull()
  if(reduce.matches||(!dx&&!dy))return stretch(0,0)
  const x=dx,y=dy
  const distance=Math.hypot(x,y)
  let playOnce=dragged&&distance>8&&e.type==='pointerup'&&
   Math.hypot(e.clientX-startX,e.clientY-startY)>5
  if(playOnce)prepareSound()
  let begin
  frame=requestAnimationFrame(function recoil(time){
   begin??=time
   const t=(time-begin)/1000
   if(t>1||reduce.matches)return stretch(0,0)
   const k=Math.exp(-6.8*t)*(Math.cos(17*t)+.4*Math.sin(17*t))
   // Sound only on the first crossing, before the smaller settling bounces.
   if(playOnce&&k<=0){
    playOnce=false
    if(t<.26)pop(distance)
   }
   // Briefly compress on landing, then settle without a second impact.
   const impact=Math.min(1,distance/130)*.055*Math.exp(-(((t-.12)/.05)**2))
   const rebound=(v,space)=>resist(v,(space-5)/scale)
   stretch(k<0?rebound(x*k,x>0?left:right):x*k,k<0?rebound(y*k,y>0?top:bottom):y*k,t<.39,impact)
   frame=requestAnimationFrame(recoil)
  })
 }
 for(const el of [photo,handle])el.onpointerup=el.onpointercancel=el.onlostpointercapture=release
 photo.onclick=e=>{
  if(dragged&&e.detail)return
  box.querySelector('div').innerHTML='<img class="fullPhoto" src="assets/kemi.jpeg" alt="Esther Omosehin Oluwakemi">'
  box.showModal()
 }
 return {prepareSound,playDrop:(rate,volume)=>playSample(candyBuffer,rate,volume)}
}

// Keep the preview outside the transformed, clipped intro as it moves.
function companyPreviews(home){
 const peek=document.createElement('div')
 peek.className='companyPeek'
 peek.setAttribute('aria-hidden','true')
 document.body.append(peek)
 let active
 function close(){
  active=null
  peek.classList.remove('shown')
 }
 function show(link,image){
  if(link===active||home.hidden||link.closest('[inert]'))return
  const rect=link.getBoundingClientRect()
  const top=document.querySelector('header').getBoundingClientRect().bottom+12
  const above=rect.top-top-16,below=innerHeight-rect.bottom-28
  const up=above>=225||above>=below
  const width=Math.floor(Math.min(354,innerWidth-32,(up?above:below)*1.6))
  if(width<160)return close()
  const center=rect.left+rect.width/2
  const x=Math.max(16,Math.min(center-width/2,innerWidth-width-16))
  const y=up?rect.top-16-width/1.6:rect.bottom+16
  active=link
  peek.style.width=width+'px'
  peek.style.left=Math.round(x)+'px'
  peek.style.top=Math.round(y)+'px'
  peek.style.transformOrigin=(center-x)+'px '+(up?'bottom':'top')
  peek.classList.toggle('below',!up)
  peek.replaceChildren(image)
  peek.classList.add('shown')
 }
 for(const link of home.querySelectorAll('.introCopy [data-hero]')){
  const image=new Image()
  image.alt=''
  image.src='assets/previews/'+link.dataset.hero+'.jpg'
  image.onerror=()=>{if(active===link)close()}
  const open=()=>{
   if(image.naturalWidth)show(link,image)
   else if(!image.complete)image.onload=()=>{
    if(link.matches(':hover,:focus-visible'))show(link,image)
   }
  }
  link.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')open()})
  link.addEventListener('focus',()=>{if(link.matches(':focus-visible'))open()})
  for(const type of ['pointerleave','blur','click','pointercancel']){
   link.addEventListener(type,()=>{if(active===link)close()})
  }
 }
 addEventListener('keydown',e=>{if(e.key==='Escape')close()})
 for(const type of ['scroll','resize','blur','hashchange'])addEventListener(type,()=>{if(active)close()},{passive:true})
}
