// Only a fresh visit to Home gets the intro. Keep shared project links instant.
;(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 if(reduced.matches || !['','#/'].includes(location.hash))return
 const screen=document.createElement('button')
 screen.type='button'
 screen.id='gumIntro'
 screen.setAttribute('aria-label','Skip intro')
 screen.innerHTML='<span class="gumReadout" aria-hidden="true"><strong><span>0</span><small>%</small></strong></span><span class="gumSkip"></span>'
 const number=screen.querySelector('strong span')
 const hint=screen.querySelector('.gumSkip')
 hint.textContent=matchMedia('(hover:hover)').matches?'Click to skip':'Tap to skip'
 const events=new AbortController()
 const options={signal:events.signal}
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
 const timeout=setTimeout(remove,8000)

 // The counter follows the homepage, independently of the gallery and videos.
 // Fire the first splash as soon as a texture is decoded, even on a cold visit.
 const tasks=[
  new Promise(resolve=>window.addEventListener('portfolio-ready',resolve,options)),
  document.fonts.load('500 24px Aeonik'),
  document.fonts.load('400 16px Aeonik'),
  ...['blossom.svg','assets/kemi-matte.png','assets/kemi.jpeg'].map(src=>{
   const image=new Image()
   image.src=src
   return image.decode()
  })
 ]
 function settled(){complete++}
 tasks.forEach(task=>task.then(settled,settled))
 for(let i=1;i<=6;i++){
  const img=new Image()
  img.src='assets/gum/'+i+'.webp'
  img.decode().then(()=>shapes.push(img),()=>{})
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
  // Continue hitting the glass while a slow resource is still pending.
  nextHit=now+(complete===tasks.length?46:88)+(hit%3)*6
 }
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
  const ready=complete===tasks.length
  if(shapes.length&&now>=nextHit&&(!ready||hit<hits.length))splat(now)
  const delta=previous?Math.min(now-previous,80):0
  previous=now
  const target=100*complete/tasks.length
  shown=Math.min(target,shown+delta*.085)
  number.textContent=Math.floor(shown)
  if(!ready||shown<100){
   frame=requestAnimationFrame(tick)
   return
  }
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
 frame=requestAnimationFrame(tick)
})()
