import {playSample} from './sound.js?v=phone2'
import {decal,print} from './stickers.js?v=explore1'
import {setupGame} from './typing.js?v=clean1'

// Each mark goes through the same die-cut, bevel and halftone as the hero.
const disc='M62 10a48 48 0 1 0 .01 0Z'
const quaver='M64 23H77Q79 42 96 43V56Q84 56 77 50V76A23 23 0 1 1 58 53V67A10 10 0 1 0 64 76Z'
const brands=[
 ['Apple',19,19,-13,'M99 42Q76 57 104 76Q94 103 83 104C73 105 71 96 56 101Q37 111 27 91C7 58 24 24 48 31Q61 37 70 32Q88 24 99 42ZM61 28Q61 11 83 6Q83 24 61 28Z','#313036','#06040a',''],
 ['Google',71,23,12,'M106 51H62V69H87A28 28 0 1 1 81 38L95 24A47 47 0 1 0 106 51Z','#4285f4','#164eac',
 '<path fill="#ea4335" d="M5 4H103V42H39L16 57Z"/><path fill="#fbbc04" d="M8 28 46 57 40 73 15 89 7 76Z"/><path fill="#34a853" d="M13 87 42 65 77 76 103 96V110H20Z"/>'],
 ['Spotify',42,46,9,disc,'#1ed760','#096a38',
 '<path d="M30 46Q64 35 95 52M34 62Q62 53 89 68M39 77Q61 70 83 82" stroke="#0a221e" fill="none" stroke-width="8" stroke-linecap="round"/>'],
 ['Figma',89,59,16,'M62 10H78A16 16 0 1 1 78 42A16 16 0 1 1 62 58V90A16 16 0 1 1 46 74A16 16 0 1 1 46 42A16 16 0 1 1 46 10Z','#a259ff','#582181',
 '<path fill="#f24e1e" d="M20 6H62V42H20Z"/><path fill="#ff7262" d="M62 6H100V42H62Z"/><circle cx="78" cy="58" r="16" fill="#1abcfe"/><path fill="#0acf83" d="M24 74H64V110H24Z"/>'],
 ['Microsoft',14,74,11,'M20 16H104V100H20Z','#fff','#9e5833',
 '<path fill="#f25022" d="M20 16h40v40H20Z"/><path fill="#7fba00" d="M64 16h40v40H64Z"/><path fill="#00a4ef" d="M20 60h40v40H20Z"/><path fill="#ffb900" d="M64 60h40v40H64Z"/>'],
 ['Airbnb',63,79,-11,'M62 10C72 10 75 15 83 31L105 78C114 105 87 116 62 93C37 116 10 105 19 78L41 31C49 15 52 10 62 10Z','#ff5367','#a21f48',
 '<path d="M62 86C55 80 32 54 62 50C92 54 69 80 62 86C43 105 21 101 29 79L52 29Q62 8 72 29L95 79C103 101 81 105 62 86" fill="none" stroke="white" stroke-width="6"/>'],
 ['Meta',42,17,-7,'M60 44C49 29 42 24 34 24C19 24 10 47 10 69C10 85 17 94 29 94C41 94 48 85 60 65C73 85 79 94 91 94C103 94 110 85 110 69C110 47 101 24 86 24C77 24 69 31 60 44ZM52 55C41 72 36 81 29 81C18 81 23 37 34 37C39 37 45 44 52 55ZM68 55C75 44 81 37 86 37C97 37 102 81 91 81C84 81 79 72 68 55Z','#1877ff','#1249ab',''],
 ['TikTok',39,81,8,'M36 10H88Q110 10 110 32V84Q110 106 88 106H36Q14 106 14 84V32Q14 10 36 10Z','#141219','#06050a',
 `<path fill="#25f4ee" d="${quaver}" transform="translate(-4 -3)"/><path fill="#fe2c55" d="${quaver}" transform="translate(3 3)"/><path fill="white" d="${quaver}"/>`]
]

export const signature=`<div class="siteSignature"><a href="#/" aria-label="Kems Designs, back to home">Kems<img alt="" src="blossom.svg">Designs</a></div>`

export function closing(){
 return `
 <section id="kind-words" class="feedback" aria-labelledby="kindHeading">
   <h2 id="kindHeading">Kind <em>words</em></h2>
   <p class="closingIntro">Feedback from the people I’ve designed and built products with.</p>
   <div class="notes" id="teamNotes" role="list" tabindex="0" aria-label="Feedback from colleagues">
    <article role="listitem">
     ${decal('inspect','gopaddi')}
     <span>Esther works fast. What impresses me is <strong>how much she gets done</strong> and how well she does it. She asks smart questions and digs into the research.</span>
     <b>Gopaddi</b>
    </article>
    <article role="listitem">
     ${decal('starburst','thoq')}
     <span>My favourite thing about working with Esther on ProofPage? If she says she’s got it, <strong>she’s got it.</strong></span>
     <b>THOQ</b>
    </article>
    <article role="listitem">
     ${decal('spark','kash')}
     <span>Esther, you’re <strong>so fast.</strong> How did you get those payment screens looking that good in so little time?</span>
     <b>KashBook</b>
    </article>
    <article role="listitem">
     ${decal('petal','pay')}
     <span>Esther takes her time with the details. She’s already thinking about <strong>what happens if the rate changes</strong> while you’re still checking the transfer.</span>
     <b>Payv3rse</b>
    </article>
   </div>
 </section>
 <section id="dream-teams" class="dreams" aria-labelledby="dreamHeading">
   <div class="dreamIntro">
    <h2 id="dreamHeading">Where I’d love to <em>work</em></h2>
    <p class="closingIntro">I’d love to join the teams behind the tools I design with, the playlists I work to and the apps I use to plan trips.</p>
   </div>
   <div class="stickerDesk">${brands.map(([name,,,tilt,...art])=>
    `<button type="button" aria-label="${name}" style="--tilt:${tilt}deg">${print('dream-'+name,...art)}</button>`).join('')}</div>
 </section>
 <section id="play" class="typing" aria-label="Typing game">
   <div class="typeGuide">
    <span role="timer" aria-label="Time remaining">
     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
      <path d="M10 2h4m-2 0v3m6 2 1.5-1.5M12 9v4l2 1"/>
      <circle cx="12" cy="13.5" r="8.5" opacity=".25"/>
      <circle class="typeRing" cx="12" cy="13.5" r="8.5" pathLength="1" stroke-dasharray="1" transform="rotate(-90 12 13.5)"/>
     </svg>
     <span></span>
    </span>
    <label id="typeHint" for="typeEntry"></label>
   </div>
   <div class="machine">
    <img class="machinePrint" src="assets/grid/study-typewriter.webp" alt="" width="700" height="490">
    <canvas aria-hidden="true"></canvas>
    <div class="paperText" aria-hidden="true"></div>
    <input id="typeEntry" type="text" aria-label="Type the word on the paper" aria-describedby="typeHint typeStatus" autocapitalize="none" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done">
   </div>
   <span role="status" id="typeStatus"></span>
 </section>
 <footer id="signature">${signature}</footer>`
}

export function setupClosing(section,reduced){
 setupGame(section.querySelector('.typing'),reduced)
 setupNotes(section.querySelector('.notes'),reduced)
 const desk=section.querySelector('.stickerDesk')
 const marks=[...desk.children].map((el,i)=>({
  el,x:brands[i][1]/100,y:brands[i][2]/100,vx:0,vy:0,spin:0,angle:i*2.4+.6,rate:.89+i*.06
 }))
 let visible=false
 new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  wake()
 }).observe(desk)
 reduced.addEventListener('change',wake)
 let w,h,r,frame,last
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,v))
 function paint(m){
  m.el.style.transform='translate('+m.x+'px,'+m.y+'px)'
  m.el.style.setProperty('--turn',m.spin+'deg')
 }
 function resize(){
  if(!desk.clientWidth||!desk.clientHeight)return
  const oldWidth=w||1,oldHeight=h||1
  w=desk.clientWidth;h=desk.clientHeight;r=marks[0].el.offsetWidth*.51
  for(const m of marks){
   m.x=clamp(w*m.x/oldWidth,r,w-r)
   m.y=clamp(h*m.y/oldHeight,r,h-r)
   paint(m)
  }
  wake()
 }
 new ResizeObserver(resize).observe(desk)
 function wake(){
  if(visible&&!frame){last=performance.now();frame=requestAnimationFrame(step)}
 }
 function step(now){
  frame=0
  if(!w||!h||!visible)return
  const dt=clamp((now-last)/1000,.001,.032)
  last=now
  for(const m of marks){
   if(m.drag)continue
   const speed=Math.hypot(m.vx,m.vy)
   if(speed>1)m.angle=Math.atan2(m.vy,m.vx)
   const drift=w*.052*m.rate
   const next=reduced.matches?0:drift+(speed-drift)*Math.exp(-3.6*dt)
   m.vx=next*Math.cos(m.angle);m.vy=next*Math.sin(m.angle)
   m.x+=m.vx*dt;m.y+=m.vy*dt
   m.spin=reduced.matches?0:Math.sin(now*.0012+m.rate*20)*8+clamp(m.vx*.045,-24,24)
  }
  for(let i=0;i<marks.length;i++)for(let j=0;j<i;j++){
   const a=marks[i],b=marks[j],dx=b.x-a.x,dy=b.y-a.y
   const d=Math.hypot(dx,dy)||.01
   if(d>=2*r||a.drag&&b.drag)continue
   const nx=dx/d,ny=dy/d
   const shift=(2*r-d)/(a.drag||b.drag?1:2)
   const push=Math.max(0,(a.vx-b.vx)*nx+(a.vy-b.vy)*ny)*.78
   if(!a.drag){a.x-=shift*nx;a.y-=shift*ny;a.vx-=push*nx;a.vy-=push*ny}
   if(!b.drag){b.x+=shift*nx;b.y+=shift*ny;b.vx+=push*nx;b.vy+=push*ny}
  }
  for(const m of marks){
   if(m.x<r||m.x>w-r)m.vx*=-.72
   if(m.y<r||m.y>h-r)m.vy*=-.72
   m.x=clamp(m.x,r,w-r);m.y=clamp(m.y,r,h-r)
   paint(m)
  }
  if(!reduced.matches)frame=requestAnimationFrame(step)
 }
 for(const m of marks){
  const {el}=m
  el.onpointerdown=e=>{
   if(e.button!==0||!w)return
   el.setPointerCapture(e.pointerId)
   m.drag={x:e.clientX,y:e.clientY,time:e.timeStamp}
   m.vx=m.vy=0;m.moved=false
  }
  el.onpointermove=e=>{
   if(!m.drag)return
   const dx=e.clientX-m.drag.x,dy=e.clientY-m.drag.y
   if(!m.moved&&Math.hypot(dx,dy)<4)return
   const dt=Math.max(10,e.timeStamp-m.drag.time)/1000
   m.moved=true;m.x+=dx;m.y+=dy
   m.vx=clamp(dx/dt,-900,900);m.vy=clamp(dy/dt,-900,900)
   m.drag={x:e.clientX,y:e.clientY,time:e.timeStamp}
   wake()
  }
  el.onlostpointercapture=e=>{
   if(!m.drag)return
   if(reduced.matches||e.timeStamp-m.drag.time>100)m.vx=m.vy=0
   m.drag=null;wake()
  }
  el.onclick=e=>{
   if(m.moved&&e.detail)return
   playSample('candy-drop',m.rate,.88)
   if(reduced.matches)return
   m.vx=(m.x>w/2?-1:1)*w*.85
   m.vy=(m.y>h/2?-1:1)*h*1.45
   wake()
  }
 }
}

function setupNotes(row,reduced){
 let pull
 const step=()=>row.children[1].offsetLeft-row.children[0].offsetLeft
 const moveTo=left=>row.scrollTo({left,behavior:reduced.matches?'instant':'smooth'})
 row.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key)||row.scrollWidth<=row.clientWidth)return
  e.preventDefault()
  moveTo(row.scrollLeft+(e.key==='ArrowLeft'?-1:1)*step())
 }
 // Leave touch scrolling and inertia to the browser.
 row.onpointerdown=e=>{
  if(e.pointerType!=='mouse'||e.button!==0||!e.isPrimary)return
  const note=e.target.closest('article')
  if(!note)return
  pull={note,id:e.pointerId,x:e.clientX,y:e.clientY,left:row.scrollLeft}
  note.setPointerCapture(e.pointerId)
  note.classList.add('pulling')
  row.classList.add('dragging')
 }
 row.onpointermove=e=>{
  if(pull?.id!==e.pointerId)return
  const dx=e.clientX-pull.x
  row.scrollLeft=pull.left-dx
  if(reduced.matches)return
  const x=Math.tanh((dx+row.scrollLeft-pull.left)/70)*8
  const y=Math.tanh((e.clientY-pull.y)/65)*16
  pull.note.style.translate=x+'px '+y+'px'
 }
 row.onlostpointercapture=e=>{
  if(pull?.id!==e.pointerId)return
  const {note,left}=pull
  pull=null
  note.classList.remove('pulling')
  note.style.removeProperty('translate')
  const shift=row.scrollLeft-left
  row.classList.remove('dragging')
  if(Math.abs(shift)>24)moveTo(left+Math.sign(shift)*Math.max(1,Math.round(Math.abs(shift)/step()))*step())
 }
}
