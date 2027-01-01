import {prepareSound,playSample} from './sound.js?v=phone2'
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
 // Build the first impact synchronously, including when the network is slow.
 let slap
 function playHit(size,delay,first=false){
  const audio=prepareSound()
  if(!audio)return
  slap??=gumClip(audio)
  const rate=first ? .92 : 1.27-size*.012+Math.random()*.12
  const gain=first ? 1 : .48+size*.009
  playSample(slap,rate,gain,delay)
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

// Mono 24 kHz PCM from assets/gum-splat.wav, packed with the intro to avoid
// a second request racing the first visible splat.
function gumClip(audio){
 const bytes=atob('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AAD//wIA/f8AAP///f///wIABAACAPv/AgAIAP3//P8AAAQA/v/7/wYAAQD1//7/BAADAAEA/f/9/wAABgD//wIABAD//wYACQABAPz/AAAIAAIA//8BAAEA/v8AAAMAAAAAAAEAAwD+//3//f/+/wIA/P/7/wEA/f/6//n//v/8//j/AAD8//r//f8FAP///P8AAP7/AAD+/wMA/////wQA/f/7/wQABAD//wAAAAACAAMA//8BAAEA//8CAAIA//8BAAMA/v8AAAQA///+//z/AQD//wEAAQAAAAMAAgD//////v8DAAMA///+//z//f8AAP7///8BAAIAAAD+/wIAAAABAAMA//8AAAMA/v8AAAIAAQD/////BQAAAAAABAAGAAMAAwACAAEABQADAAAAAAABAAAA/f//////AAD///3/////////AAADAAEAAgAEAAAA//8BAAMAAQABAAQACwD1//H/EgADAPv//v8EAAYA///+/wEA/v8CAAIAAAAAAAAAAAAAAAAAAQAAAAQABgAAAAIABAACAAUAAwACAAQABAADAAIAAgAAAAAAAgACAAAA/v8DAAIA//8CAAIAAgD//wIAAgABAAIAAgAAAAAAAwADAAEAAAABAP//AQADAAEAAQACAAAAAgD//wEABQD+////AQABAAEA/v8BAAIA//8AAAQAAQAAAAEAAgABAAIAAgABAAAAAQACAAEAAQACAAIAAQABAAIAAAACAAEAAAABAAEAAAAAAAEAAAD+/wAAAQD//wAA//8AAAAAAAD/////AQABAAAAAAAAAAAAAAAAAAAAAQAAAAAAAQAAAAAAAQAAAAEAAAAAAAAAAAD//wAAAAD//wAA//8AAAAAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA')
 const clip=audio.createBuffer(1,bytes.length/2,24000)
 const samples=clip.getChannelData(0)
 for(let i=0;i<samples.length;i++){
  const sample=bytes.charCodeAt(2*i)|(bytes.charCodeAt(2*i+1)<<8)
  samples[i]=(sample>=32768?sample-65536:sample)/32768
 }
 return clip
}
