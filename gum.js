// Only a fresh visit to Home gets the intro. Keep shared project links instant.
;(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 if(reduced.matches || !['','#/'].includes(location.hash))return
 const screen=document.createElement('button')
 screen.type='button'
 screen.id='gumIntro'
 screen.setAttribute('aria-label','Skip loading animation')
 screen.innerHTML='<span class="gumReadout" aria-hidden="true"><em>Loading</em><strong><span>0</span><small>%</small></strong></span><span class="gumSkip"></span>'
 const number=screen.querySelector('strong span')
 const hint=screen.querySelector('.gumSkip')
 hint.textContent=matchMedia('(hover:hover)').matches?'Click to skip':'Tap to skip'
 const events=new AbortController()
 const options={signal:events.signal}
 const duration=2500
 // Position the hits around the type. On phones the long axis runs vertically.
 const hits=[
  [23,30,26],[82,67,29],[57,3,21],[4,76,38],[85,13,33],[31,89,22],
  [99,44,28],[8,5,36],[65,83,18],[26,61,12],[73,34,15],[12,48,18],
  [40,14,13],[95,97,32],[74,95,11],[3,26,15],[55,77,10],[33,39,9],
  [68,58,12],[20,92,17],[64,20,9],[89,43,10],[36,70,9],[50,21,6]
 ]
 const portrait=innerHeight>innerWidth
 const pieces=hits.map(([x,y,size],i)=>{
  const piece=new Image()
  piece.src='assets/gum/'+(1+(5*i+2)%6)+'.webp'
  piece.alt=''
  piece.className='gumPiece'
  if(portrait)[x,y]=[y,x]
  const delay=Math.round((duration-350)*(1-(1-i/hits.length)**1.32))
  piece.style.cssText='left:'+x+'%;top:'+y+'%;rotate:'+(i*137%360)+'deg;--size:'+size+';--delay:'+delay+'ms;--dx:'+(i%2?36:-34)+'%;--dy:-65%'
  screen.insertBefore(piece,screen.firstChild)
  return piece
 })
 document.body.prepend(screen)
 let frame,ending=false,ready=false
 const start=performance.now()
 const timeout=setTimeout(remove,5500)
 function remove(){
  clearTimeout(timeout)
  cancelAnimationFrame(frame)
  events.abort()
  screen.remove()
 }
 function skip(){
  if(ending){remove();return}
  ending=true
  cancelAnimationFrame(frame)
  screen.animate([{opacity:1},{opacity:0}],{duration:120,fill:'forwards'}).onfinish=remove
 }
 function tick(now){
  const elapsed=now-start
  // Wait for the app and portrait to be usable on slower connections.
  const progress=Math.floor(Math.min(100,elapsed/duration*100))
  number.textContent=ready?progress:Math.min(96,progress)
  if(progress<100||!ready){frame=requestAnimationFrame(tick);return}
  ending=true
  pieces.forEach((piece,i)=>{
   piece.animate([{scale:'1'},{scale:'1.08 .95',offset:.26},{scale:'.08 .7',translate:'-50% 80%',opacity:0}],
    {delay:i*6,duration:260,easing:'ease-in',fill:'forwards'})
  })
  screen.animate([{opacity:1},{opacity:0}],{delay:215,duration:215,fill:'forwards'}).onfinish=remove
 }
 screen.onclick=skip
 screen.onpointermove=e=>{
  if(e.pointerType!=='mouse')return
  const x=Math.max(6,Math.min(e.clientX+16,innerWidth-hint.offsetWidth-6))
  const y=Math.max(6,Math.min(e.clientY+18,innerHeight-hint.offsetHeight-6))
  hint.style.transform='translate('+x+'px,'+y+'px) rotate(-4deg)'
 }
 window.addEventListener('keydown',e=>{
  if(e.key==='Tab'){remove();return}
  if(['Escape','Enter',' '].includes(e.key)){e.preventDefault();skip()}
 },options)
 window.addEventListener('hashchange',remove,options)
 window.addEventListener('pagehide',remove,options)
 screen.addEventListener('wheel',skip,{passive:true,...options})
 reduced.addEventListener('change',remove,options)
 window.addEventListener('portfolio-ready',async()=>{
  const photo=document.querySelector('#hello .portraitPrint img')
  if(photo)await photo.decode().catch(()=>{})
  ready=true
 },options)
 frame=requestAnimationFrame(tick)
})()
