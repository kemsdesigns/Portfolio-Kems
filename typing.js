import {loadSample,playSample} from './sound.js?v=phone2'
const words='pixel serif paper shape glyph frame click blush space curve spark draft stamp type ink touch font shift bloom press print color sketch keys'.split(' ')

// Reuse the mechanical strikes from the typewriter film. Separate voices let
// the next key hit while the previous one is still ringing.
function pressSounds(){
 const clips=['letterpress/key','letterpress/strike','letterpress/return']
 clips.forEach(loadSample)
 let n=0
 return feed=>{
  playSample(clips[feed?2:n++%2],feed?1:.96+Math.random()*.1,feed ? .32 : .6)
 }
}

export function setupGame(panel,reduced){
 const field=panel.querySelector('input'),paper=panel.querySelector('.paperText')
 const status=panel.querySelector('[role=status]')
 const hint=panel.querySelector('#typeHint')
 const clock=panel.querySelector('[role=timer] span')
 const ring=panel.querySelector('.typeRing')
 const canvas=panel.querySelector('canvas')
 let deck=words.slice(0,5),round=0,index=0,state='ready',machine,sound
 const limit=10000
 let remaining=limit,deadline=0,tick
 const finished=()=>state==='won'||state==='lost'||state==='timeout'
 function displayTime(){
  const seconds=Math.ceil(remaining/1000)
  clock.textContent='0:'+String(seconds).padStart(2,'0')
  ring.style.strokeDashoffset=1-seconds/(limit/1000)
 }
 // Share one deadline across all five words. Focus alone doesn't start it.
 function updateTime(){
  clearTimeout(tick)
  if(!deadline)return
  remaining=Math.max(0,deadline-performance.now())
  displayTime()
  if(!remaining){
   deadline=0
   state='timeout'
   show()
  }else if(state!=='playing'||document.hidden||!inView()){
   deadline=0
  }else{
   tick=setTimeout(updateTime,Math.ceil(remaining%1000||1000))
  }
 }
 function syncTime(){
  if(!deadline&&state==='playing'&&remaining<limit&&!document.hidden&&inView()){
   deadline=performance.now()+remaining
  }
  updateTime()
 }
 document.addEventListener('visibilitychange',syncTime)
 const lazy=new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting)return
  lazy.disconnect()
  sound??=pressSounds()
  import('./typewriter.js?v=phone2').then(async ({typewriter})=>{
   machine=await typewriter(canvas,reduced)
  }).catch(()=>canvas.classList.remove('ready'))
 },{rootMargin:'1500px'})
 lazy.observe(panel)
 function show(){
  const word=deck[round]
  const correct=document.createElement('b')
  correct.textContent=word.slice(0,index)
  paper.replaceChildren(correct,word.slice(index))
  field.setAttribute('aria-label','Type '+word)
  if(finished()){
   canvas.parentElement.dataset.result=state
   const result=state==='won'?'All 5 correct!':state==='timeout'?'Time’s up!':'Typo!'
   hint.textContent=result+(desktop.matches?' Press Enter to replay.':' Tap to replay.')
   status.textContent=hint.textContent
  }else{
   delete canvas.parentElement.dataset.result
   hint.textContent=!desktop.matches&&document.activeElement!==field?'Tap to type 5 words. No typos!':'Type all 5 words without a typo.'
   if(index===0)status.textContent='Word '+(round+1)+' of 5. Type '+word+(round===0?' You have '+limit/1000+' seconds.':'')
  }
 }
 function start(){
  if(finished()){
   const pool=words.slice()
   deck=Array.from({length:5},()=>pool.splice(Math.floor(Math.random()*pool.length),1)[0])
   round=index=0
   remaining=limit
   displayTime()
   machine?.feed()
  }
  state='playing'
  show()
 }
 function accept(letter){
  if(!/^[a-z]$/.test(letter))return
  if(state!=='playing')return
  if(!deadline)deadline=performance.now()+remaining
  if(performance.now()>=deadline){updateTime();return}
  sound??=pressSounds()
  sound(false)
  machine?.press(letter)
  if(letter!==deck[round][index]){
   state='lost'
   if(!reduced.matches)paper.animate([{translate:'-50% -50%'},{translate:'-60% -50%'},{translate:'-40% -50%'},{translate:'-50% -50%'}],{duration:210})
  }else if(++index===deck[round].length){
   sound(true)
   if(round===4)state='won'
   else{round++;index=0;machine?.feed()}
  }
  updateTime()
  show()
 }
 // The prompt reaches the viewport well before the middle of the keyboard.
 // Observe the paper for focus, and also check it synchronously on the first key.
 const header=document.querySelector('header')
 const desktop=matchMedia('(pointer:fine) and (min-width:721px)')
 let openingTap=false
 const inView=()=>{
  const rect=paper.getBoundingClientRect()
  return rect.height>0&&rect.bottom>header.offsetHeight&&rect.top<innerHeight
 }
 function blocked(target){
  if(document.querySelector('dialog[open],#slingIntro'))return true
  if(target===field)return false
  // The sticky chat can retain focus long after it has scrolled away.
  if(target.id==='question'&&target.getBoundingClientRect().bottom<=header.offsetHeight)return false
  return target.isContentEditable||target.closest('input,textarea,select,[role=textbox],[role=dialog]')
 }
 function activate(){
  if(!desktop.matches)return
  if(state==='ready')start()
  // Touch screens should only raise the software keyboard after a tap.
  if(document.activeElement===field)return
  field.focus({preventScroll:true})
 }
 let visibility
 function observePaper(){
  visibility?.disconnect()
  visibility=new IntersectionObserver(()=>{
   syncTime()
   if(!inView()){
    if(document.activeElement===field)field.blur()
    return
   }
   if(!blocked(document.activeElement))activate()
  },{rootMargin:'-'+header.offsetHeight+'px 0px 0px 0px'})
  visibility.observe(paper)
 }
 new ResizeObserver(observePaper).observe(header)
 document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return
  if(!desktop.matches&&document.activeElement!==field)return
  const restart=e.key==='Enter'&&state!=='playing'&&!e.target.closest('button,a')
  if((!restart&&!/^[a-z]$/i.test(e.key))||!inView()||blocked(e.target))return
  // Consume physical keys once. Software keyboards can still use oninput.
  e.preventDefault()
  if(e.repeat)return
  if(restart){start();return}
  activate()
  accept(e.key.toLowerCase())
 })
 // The first tap anywhere on the machine brings up the keyboard. It must
 // not also strike whichever letter happens to be under the finger.
 field.onpointerdown=()=>{openingTap=!desktop.matches&&document.activeElement!==field}
 field.onpointercancel=()=>{openingTap=false}
 field.onfocus=()=>{if(state==='ready')start();else show()}
 field.onblur=show
 field.onclick=e=>{
  const opening=openingTap
  openingTap=false
  if(state!=='playing'){start();return}
  if(opening||!e.detail)return
  const key=machine?.letterAt(e.offsetX/field.clientWidth,e.offsetY/field.clientHeight)
  if(key)accept(key)
 }
 field.onpointermove=e=>{
  field.style.cursor=machine?.letterAt(e.offsetX/field.clientWidth,e.offsetY/field.clientHeight)?'pointer':'text'
 }
 field.onkeydown=e=>{
  if(!inView()){field.blur();return}
  if(e.key==='Escape')field.blur()
 }
 field.oninput=()=>{
  const letters=field.value.toLowerCase()
  field.value=''
  if(!inView())return
  for(const char of letters){
   accept(char)
   if(state!=='playing')break
  }
 }
 field.onpaste=e=>e.preventDefault()
 desktop.addEventListener('change',show)
 displayTime()
 show()
}
