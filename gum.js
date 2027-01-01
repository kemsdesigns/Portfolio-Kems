import {prepareSound,playSample,loadSample} from './sound.js?v=phone2'
// Only a fresh visit to Home gets the intro. Keep shared project links instant.
;(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 if(!['','#/'].includes(location.hash))return
 const screen=document.createElement('button')
 screen.type='button'
 screen.id='gumIntro'
 screen.setAttribute('aria-label','Skip intro')
 screen.innerHTML='<span class="gumReadout" aria-hidden="true"><strong><span>0</span><small>%</small></strong></span>'
 const number=screen.querySelector('strong span')
 const events=new AbortController()
 const options={signal:events.signal}
 // Keep the procedural slap as an offline fallback for the short recording.
 let slap
 function makeSlap(){
  const audio=prepareSound()
  if(!audio||slap)return
  const hz=audio.sampleRate
  slap=audio.createBuffer(1,Math.ceil(.14*hz),hz)
  const data=slap.getChannelData(0)
  let noise=0
  for(let i=0;i<data.length;i++){
   const t=i/hz
   noise=.68*noise+.32*(Math.random()*2-1)
   const thump=Math.sin(2*Math.PI*(108*t+3.4*(1-Math.exp(-t*74))))
   const tail=Math.exp(-(((t-.041)/.012)**2))
   data[i]=Math.min(1,i/(hz*.001))*(.46*thump*Math.exp(-t*43)+noise*(1.25*Math.exp(-t*63)+.32*tail))
  }
 }
 const sample=loadSample('gum-splat').then(buffer=>{slap=buffer})
 function playHit(size,delay,first=false){
  if(!slap)makeSlap()
  if(slap)playSample(slap,first ? .92 : 1.27-size*.012+Math.random()*.12,first ? 1 : .48+size*.009,delay)
 }

 // Let the page and artwork load while waiting for browser audio permission.
 // Start the clock *after* permission so even a late tap gets the first hit.
 const startLabel=matchMedia('(pointer:coarse)').matches?'Tap to start':'Click to start'
 const hint=document.createElement('span')
 hint.className='gumSound'
 hint.innerHTML='<span class="gumPlay" aria-hidden="true"></span>'+startLabel
 let waiting=true,starting=false,timeout,pressedStart=false
 function prompt(){
  screen.classList.add('waiting')
  screen.append(hint)
  screen.setAttribute('aria-label',startLabel)
 }
 function begin(){
  if(!waiting||!screen.isConnected)return
  waiting=false
  hint.remove()
  screen.classList.remove('waiting')
  screen.setAttribute('aria-label','Skip intro')
  timeout=setTimeout(remove,8000)
  frame=requestAnimationFrame(tick)
 }
 async function start(event){
  if(starting||!waiting||document.hidden)return
  starting=true
  const audio=prepareSound(event)
  if(audio&&audio.state!=='running'){
   // Give an already permitted context a chance to start before showing a prompt.
   await new Promise(resolve=>{
    const done=()=>{
     clearTimeout(limit)
     audio.removeEventListener('statechange',done)
     resolve()
    }
    const limit=setTimeout(done,event?750:130)
    audio.addEventListener('statechange',done,{once:true})
   })
   if(!screen.isConnected)return
   if(audio.state!=='running'&&!event){
    starting=false
    prompt()
    // Some browsers start audio asynchronously even when autoplay is allowed.
    const onReady=()=>{
     if(audio.state!=='running'||!waiting||document.hidden)return
     audio.removeEventListener('statechange',onReady)
     start()
    }
    audio.addEventListener('statechange',onReady,options)
    return
   }
  }
  // A slow or missing WAV must not hold up the portfolio.
  await Promise.race([sample,new Promise(resolve=>setTimeout(resolve,850))])
  begin()
 }
 // Position the hits around the type. On phones the long axis runs vertically.
 const hits=[
  [23,30,26],[82,67,29],[57,3,21],[4,76,38],[85,13,33],[31,89,22],
  [99,44,28],[8,5,36],[65,83,18],[26,61,12],[73,34,15],[12,48,18],
  [40,14,13],[95,97,32],[74,95,11],[3,26,15],[55,77,10],[33,39,9],
  [68,58,12],[20,92,17],[64,20,9],[89,43,10],[36,70,9],[50,21,6]
 ]
 const portrait=innerHeight>innerWidth
 document.body.prepend(screen)
 let frame,ending=false,complete=0,shown=0,hit=0,nextHit=0,previous=0
 const pieces=[]
 const shapes=[]
 let failed=0

 // The counter follows the homepage, independently of the gallery and videos.
 // Fire the first splash as soon as a texture is decoded, even on a cold visit.
 const tasks=[
  new Promise(resolve=>window.addEventListener('portfolio-ready',resolve,options)),
  document.fonts.load('500 24px Aeonik'),
  document.fonts.load('400 16px Aeonik'),
  ...['blossom.svg','assets/kemi-matte-small.png','assets/kemi-small.jpeg'].map(src=>{
   const image=new Image()
   image.src=src
   return image.decode()
  })
 ]
 function settled(){complete++}
 tasks.forEach(task=>task.then(settled,settled))
 for(let i=1;i<=6;i++){
  const img=new Image()
  if(i===1)img.fetchPriority='high'
  img.src='assets/gum/'+i+'.webp'
  img.decode().then(()=>shapes.push(img),()=>{failed++})
 }
 function splat(now){
  const i=hit%hits.length
  let [x,y,size]=hits[i]
  if(portrait)[x,y]=[y,x]
  const piece=shapes[hit%shapes.length].cloneNode()
  piece.alt=''
  piece.className='gumPiece'
  piece.style.cssText='left:'+x+'%;top:'+y+'%;rotate:'+(hit*137%360)+'deg;--size:'+size+';--dx:'+(i%2?36:-34)+'%;--dy:-65%'
  pieces[i]?.remove()
  screen.insertBefore(piece,screen.querySelector('.gumReadout'))
  pieces[i]=piece
  hit++
  playHit(size,reduced.matches ? .025 : .14,hit===1)
  // Continue hitting the glass while a slow resource is still pending.
  nextHit=now+(complete===tasks.length?72:104)+(hit%3)*6
 }
 function remove(){
  clearTimeout(timeout)
  cancelAnimationFrame(frame)
  events.abort()
  screen.remove()
 }
 function skip(){
  if(ending||waiting){remove();return}
  playHit(26,0)
  ending=true
  cancelAnimationFrame(frame)
  screen.animate([{opacity:1},{opacity:0}],{duration:120,fill:'forwards'}).onfinish=remove
 }
 function tick(now){
  const ready=complete===tasks.length
  if(shapes.length){
   if(now>=nextHit&&(!ready||hit<hits.length))splat(now)
  }
  const delta=previous?Math.min(now-previous,80):0
  previous=now
  // A fast cached page can finish before the first image decodes on a phone.
  // Keep the percentage in step with the visible splats as well as the assets.
  const target=100*Math.min(complete/tasks.length,failed===6?1:(hit+1)/18)
  shown=Math.min(target,shown+delta*.046)
  number.textContent=Math.floor(shown)
  if(!ready||shown<100){
   frame=requestAnimationFrame(tick)
   return
  }
  if(reduced.matches)return remove()
  ending=true
  pieces.forEach((piece,i)=>{
   piece.animate([{scale:'1'},{scale:'1.08 .95',offset:.26},{scale:'.08 .7',translate:'-50% 80%',opacity:0}],
    {delay:i*6,duration:260,easing:'ease-in',fill:'forwards'})
  })
  screen.animate([{opacity:1},{opacity:0}],{delay:215,duration:215,fill:'forwards'}).onfinish=remove
 }
 // Tapping the gum unlocks sound on phones without ending the sequence.
 // The background and keyboard shortcuts still skip it.
 // A touch can unlock audio on pointerdown, before its click arrives.
 screen.onpointerdown=()=>{pressedStart=waiting}
 screen.onclick=e=>{
  const wasStart=pressedStart
  pressedStart=false
  if(waiting){start(e);return}
  if(wasStart)return
  if(ending||!e.target.closest('.gumPiece'))return skip()
  if(reduced.matches)return playHit(30,0)
  const piece=e.target
  piece.animate([{scale:'1'},{scale:'1.13 .86',offset:.28},{scale:'.97 1.06',offset:.63},{scale:'1'}],{duration:260})
  playHit(30,0)
 }
 window.addEventListener('keydown',e=>{
  if(e.key==='Tab'){remove();return}
  if(waiting&&['Enter',' '].includes(e.key)){e.preventDefault();start(e);return}
  if(['Escape','Enter',' '].includes(e.key)){e.preventDefault();skip()}
 },options)
 window.addEventListener('hashchange',remove,options)
 window.addEventListener('pagehide',remove,options)
 screen.addEventListener('wheel',skip,{passive:true,...options})
 reduced.addEventListener('change',remove,options)
 document.addEventListener('visibilitychange',()=>{
  if(!document.hidden&&waiting)start()
 },options)
 start()
})()
