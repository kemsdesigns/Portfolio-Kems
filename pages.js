import {scrubIndex} from './sections.js?v=touch4'
import {about} from './about.js?v=phone2'
import {contact,setupContact} from './contact.js?v=media1'
import {rallyGallery,connectRally} from './rally.js'
import {campaign,showGraphic} from './nexa.js?v=nexa16'
export const stories=await fetch('stories.json?v=press7',{cache:'no-cache'}).then(r=>r.json())
export const projects={
 'experience-os':['ExperienceOS','Event operations, exhibitions and ticketing · Gopaddi','gopaddi/organiser'],
 'unified-workspace':['Unified Workspace','People, projects and planning · Gopaddi','gopaddi/workspace'],
 'restaurant-os':['Restaurant OS','Dining, orders and delivery · Gopaddi','screens/restaurant'],
 rally:['Rally','Revenue workspace · Gopaddi','rally'],
 'marketing-suite':['Marketing Suite','Campaigns, budgets and field teams · Gopaddi','marketing-suite'],
 'email-marketing':['Email Marketing','Campaign builder and reporting · Gopaddi','email-marketing'],
 'design-studio':['Design Studio','Exhibition planning in 2D and 3D · Gopaddi','hall'],
 payv3rse:['Payv3rse','Wallets, cards and transfers · Mobile','pay-0'],
 proofpage:['ProofPage','Marketplace trust · THOQ','screens/proofpage'],
 nexascale:['NexaScale','Graphic design · Social campaigns','nexa/danfo-1'],
 copylint:['CopyLint','Figma plugin','copylint0'],
 'design-engineering-lab':['Design engineering lab','Browser experiments','crane-flight']
}
// Give each lazy image its intrinsic ratio so chapter links stay put as it loads.
const screenSizes={"booth": [2048, 1152], "budget": [1510, 930], "campaigns": [1510, 930], "copylint0": [1006, 1800], "copylint1": [1480, 1227], "copylint2": [1480, 1227], "copylint3": [1480, 989], "crane-flight": [1480, 833], "email-marketing": [2048, 1307], "event-detail": [2048, 1152], "experience": [1540, 942], "experience-list": [1540, 942], "field": [1510, 930], "floor-plan": [2048, 1152], "hall": [2048, 1152], "marketing-suite": [1510, 930], "pay-0": [222, 480], "pay-1": [222, 480], "pay-2": [222, 480], "pay-3": [222, 480], "pay-4": [222, 480], "pay-5": [222, 480], "proofpage0": [1480, 1028], "proofpage1": [1480, 1052], "proofpage3": [1480, 1052], "rally": [1650, 994], "rally-district": [1920, 1080], "rally-meeting": [1920, 1080], "rally-team": [1920, 1080], "ticket-design": [2048, 1152], "ticket-price": [2048, 1152], "type-rift": [1480, 833], "whack": [769, 720]}
Object.assign(screenSizes,{
 "gopaddi/event-workspace.png": [5760,4096],
 "gopaddi/event-details.png": [5760,6052],
 "gopaddi/email-dashboard.png": [5760,3676],
 "gopaddi/restaurant": [2240, 1258],
 "gopaddi/kitchen": [2240, 1486],
 "gopaddi/order": [1740, 1600],
 "gopaddi/workspace": [2240, 1429],
 "gopaddi/tasks": [2240, 1430],
 "gopaddi/organiser": [2240, 1260],
 "gopaddi/essentials": [2240, 1260],
 "gopaddi/booth-setup": [2240, 1260],
 "gopaddi/access": [2240, 1260],
 "gopaddi/direct-sale": [2240, 1260],
 "gopaddi/ticket": [2240, 1260],
 "gopaddi/matches": [2240, 1260],
 "gopaddi/meeting": [2240, 1260],
 "gopaddi/duplicate": [2240, 1260],
 "gopaddi/attendance": [2240, 1260],
 "gopaddi/settlement": [2240, 1260],
 "gopaddi/wayfind": [2240, 1260]
})
Object.assign(screenSizes,{
 'screens/territories':[2220, 1380],
 'screens/wait':[2220, 1058],
 'screens/vendor':[2070, 1260],
 'payv3rse/quote.png':[723,1575],
 'screens/event':[2220, 1380],
 'screens/programme':[2220, 1380],
 'screens/ticket-prices':[6656, 3744],
 'screens/checkout':[9088, 5112],
 'screens/match-questions':[6400, 3600],
 'screens/check-in':[4800, 2700],
 'screens/wayfind':[5760, 3240],
 'screens/create-space':[2220, 1380],
 'screens/member':[2220, 1380],
 'screens/goals':[2220, 510],
 'screens/advance':[2220, 1380],
 'screens/notepad':[2220, 1380],
 'screens/restaurant':[2220, 1380],
 'screens/reservations':[2220, 1380],
 'screens/menu':[2220, 1380],
 'screens/orders':[2220, 1380],
 'screens/kitchen':[1980, 900],
 'screens/receipt':[1035, 1380],
 'screens/delivery':[2220, 1380],
 'screens/campaigns':[2220, 1380],
 'screens/review':[2220, 1380],
 'screens/calendar':[2220, 1380],
 'screens/budget':[2220, 1380],
 'screens/visits':[2220, 1380],
 'screens/reports':[2220, 1380],
 'screens/dial':[2220, 1380],
 'screens/escalations':[2220, 1380],
 'screens/segment':[2220, 1380],
 'screens/compose':[2220, 1380],
 'screens/html':[2220, 1380],
 'screens/automation':[2220, 1058],
 'screens/metrics':[2220, 1380],
 'screens/proofpage':[2070, 1260],
 'screens/protection':[2070, 1260],
 'screens/business':[2070, 1260],
 'screens/typing':[2070, 1260],
 'screens/game':[2070, 1260],
 'payv3rse/wallet.png':[1086,2364],
 
'payv3rse/confirm.png':[723,1575], 'payv3rse/receipt.png':[723,1575],
"screens/event-page": [2400, 1350],
"screens/interests": [2400, 1350],
"screens/unknown": [2400, 1350],
"screens/qr": [2400, 1350],
"rally/sales.jpg": [1633, 963],
"rally/reports.jpg": [1633, 963]

})
Object.assign(screenSizes,{
 'events-os1':[1480,1052], 'events-os2':[1480,1052],
 'payv3rse/countries.png':[723,1575], 'screens/exhibitor':[2400,1350],
 'proofpage2':[1077,2960], 'mobile/travel-overview.png':[688,1348],
 'mobile/travel-progress.png':[720,1420], 'mobile/recent-orders.png':[612,1116],
 'mobile/operations-reports.png':[780,1688],
 'mobile/marketing-campaigns.png':[780,1688], 'mobile/marketing-budget.png':[780,1688],
 'mobile/segment':[780,1688], 'mobile/proofpage':[780,1688]
})
// Keep the 4K–9K originals for the full-size viewer. The article only
// needs a screen-sized image and the original aspect ratio for layout.
const articleCopies=new Set([
 'gopaddi/event-workspace.png','gopaddi/event-details.png','gopaddi/email-dashboard.png',
 'screens/ticket-prices','screens/checkout','screens/match-questions','screens/check-in','screens/wayfind'
])
function img(file,title){
 const [w,h]=screenSizes[file]||[]
 const size=w?`width="${w}" height="${h}"`:''
 const original='assets/'+(file.includes('.')?file:file+'.webp')
 const copy=articleCopies.has(file)
 const src=copy?'assets/grid/study-'+file.split('/').pop().replace('.png','')+'.webp':original
 return `<img loading="lazy" decoding="async" ${size} src="${src}" ${copy?`data-original="${original}"`:''} alt="${title}">`
}
const lead=(title,desc='')=>'<div class="lead"><h1>'+title+'</h1>'+(desc?'<p>'+desc+'</p>':'')+'</div>'
export function cover(id){
 if(id==='rally')return img('rally-team','Rally campaign team')
 if(id==='payv3rse')return '<div class="phoneSet">'+[1,0,4].map(i=>img('pay-'+i,'Payv3rse app screen')).join('')+'</div>'
 return img(projects[id][2],projects[id][0])
}
// A focus rectangle is expressed as percentages of the original screen.
// It only affects the article. The viewer always opens the entire image.
const focusAreas={
 'screens/exhibitor':[29,2,42,96,620],
 'ticket-design':[19,2,62,96,900],
 'proofpage2':[0,0,100,40,730],
 'gopaddi/order':[0,0,100,100,680],
 'pay-5':[0,0,100,100,410], 'pay-3':[0,0,100,100,410],
 'gopaddi/event-details.png':[0,0,100,84,1420,920],
 // left, top, width, height, preferred maximum width, minimum readable width
 'gopaddi/access':[24,21,52,58,850],
 'gopaddi/direct-sale':[71,0,29,100,550],
 'screens/ticket-prices':[60,0,40,100,670],
 'screens/checkout':[22,8,56,91,980,680],
 'gopaddi/ticket':[27,0,46,100,720],
 'screens/qr':[35,23,30,55,480],
 'screens/interests':[18,6,64,88,890],
 'gopaddi/matches':[19,2,65,96,970,560],
 'gopaddi/meeting':[26,0,48,100,695],
 'screens/check-in':[25,21,50,58,840],
 'screens/unknown':[25,26,50,48,840],
 'gopaddi/duplicate':[25,26,50,48,840],
 'screens/create-space':[10,3,80,74,1260,750],
 'screens/advance':[22,2,56,69,900],
 'screens/notepad':[0,0,85,56,1320,740],
 'screens/receipt':[0,0,100,100,640],
 'screens/reservations':[2,2,96,60,1680,1020],
 'screens/menu':[29,15,42,70,665],
 'screens/segment':[24,16,52,68,820],
 'screens/compose':[16,7,84,65,1380,850],
 'screens/html':[16,6,83,34,1260,760],
 'screens/automation':[42,23,50,59,1100,560],
 'screens/wait':[76,8,24,36,565],
 'screens/wayfind':[25,29,50,42,865],
 'screens/orders':[2,35,96,65,1680,1050],
 'screens/visits':[20,6,80,94,1620,940],
 'screens/calendar':[20,6,80,94,1580,990],
 'screens/review':[20,6,80,94,1500,920],
 'screens/reports':[20,6,80,94,1560,980],
 'screens/metrics':[17,8,83,92,1480,790],
 'screens/typing':[16,13,68,70,1100,620],
 'screens/game':[28,5,44,90,700],
 'screens/protection':[23,10,54,90,780],
 copylint3:[0,0,100,100,780],copylint1:[0,0,100,100,780],
 copylint0:[0,0,100,100,600],
 'rally-team':[0,0,100,100,1520],
 'crane-flight':[0,0,100,100,1480],
}
function figure({file,caption,video},title=caption){
 if(video)return `<figure class="demo">
  <video muted loop playsinline controls preload="none" poster="assets/${file}.webp" aria-label="${caption}" src="assets/${file}.mp4"></video>
  <figcaption>${caption}</figcaption></figure>`
 const [w,h]=screenSizes[file]
 const phone=file.startsWith('payv3rse/')||file.startsWith('mobile/')
 const [x,y,width,height,max,min=0]=focusAreas[file]|| (phone?[0,0,100,100,400]:[0,0,100,100,1680,980])
 const style=`--frame:${w*width}/${h*height};--scale:${10000/width}%;--x:${-100*x/width}%;--y:${-100*y/height}%;--limit:${max}px;--minimum:${min}px`
 return `<figure class="productShot${phone?' appScreen':''}" style="${style}">
  <div class="pan"><button class="full" data-img="${file}" aria-label="View full screenshot · ${title}">${img(file,title)}</button></div>
  ${caption?`<figcaption>${caption}</figcaption>`:''}
 </figure>`
}
// Keep the main workspace in view on phones. Only the image can pan.
const sidebarScreens=new Set([
 'events-os1','events-os2','gopaddi/workspace','gopaddi/tasks','gopaddi/organiser',
 'gopaddi/essentials','gopaddi/settlement','screens/event-page','screens/match-questions',
 'screens/budget','screens/campaigns','screens/territories','screens/escalations','marketing-suite'
])
function sizeScreens(page,signal){
 const resize=new ResizeObserver(entries=>{
  for(const {target} of entries){
   const extra=target.scrollWidth-target.clientWidth
   target.classList.toggle('wide',extra>1)
   // Only skip navigation in captures that actually contain a sidebar.
   const file=target.firstElementChild.dataset.img
   const inset=sidebarScreens.has(file) ? .19 : 0
   target.scrollLeft=Math.min(extra,target.scrollWidth*inset)
  }
 })
 page.querySelectorAll('.productShot .pan').forEach(el=>resize.observe(el))
 signal.addEventListener('abort',()=>resize.disconnect(),{once:true})
}
function storyMedia(frames){
 let html=''
 for(let i=0;i<frames.length;i++){
  const shot=frames[i]
  if(shot.pair && shot.pair===frames[i+1]?.pair){
   html+=`<div class="studyPair">${figure(shot)}${figure(frames[++i])}</div>`
  }else html+=figure(shot)
 }
 return html
}
function storyChapter(item,i,extra=''){
 const frames=item.frames||[]
 const compact=frames.length===1 && !frames[0].video &&
  (/^(mobile|payv3rse)\//.test(frames[0].file)||focusAreas[frames[0].file]?.[4]<=700)
 const paragraphs=item.text.map(t=>'<p>'+t+'</p>')
 const lead=compact?paragraphs.length:Math.min(...frames.map(f=>f.after),paragraphs.length)
 let body=`<div class="chapterLead">
   <div><small>${String(i+1).padStart(2,'0')} &nbsp; / &nbsp; ${item.label}</small><h2>${item.title}</h2></div>
   <div>${paragraphs.slice(0,lead).join('')}</div>
  </div>`
 for(let n=lead;n<=paragraphs.length;n++){
  if(n>lead)body+='<div class="continuation">'+paragraphs[n-1]+'</div>'
  body+=storyMedia(compact?frames:frames.filter(f=>f.after===n))
 }
 return `<section class="chapter${compact?' compactStory':''}" data-chapter>${body}${extra}</section>`
}
function storyHero(id,s){
 if(id==='rally')return rallyGallery()
 if(id==='nexascale')return `<div class="artSpread" aria-hidden="true">
  ${['anniversary','spotlight','one-thing'].map(file=>`<img src="assets/nexa/${file}.jpg" alt="">`).join('')}
 </div>`
 return `<div class="openingShot">${figure(s.introFrame)}</div>`
}
function study(id,icon){
 const s=stories[id],ids=Object.keys(projects),next=ids[(ids.indexOf(id)+1)%ids.length]
 const labels=['Overview',...s.sections.map(item=>item.label),'Reflection']
 document.title=s.title+' · Kems Designs'
 const contents=`<aside class="chapterIndex" aria-label="Case study sections">
  <div id="chapterLinks">${labels.map((label,i)=>`<button data-part="${i}" aria-label="${label}"><span>${label}</span></button>`).join('')}</div>
 </aside>`
 const chapters=s.sections.map((item,i)=>storyChapter(item,i,id==='nexascale'?campaign(icon,i):'')).join('')
 return `${contents}<div class="storyBody" style="--tint:${s.tint}">
  <div class="storyIntro" data-chapter>
   <div class="crumbs"><a href="#/">Home</a> / <a href="#work">Work</a></div>
   <div class="projectHeader">
    <div><h1>${s.title}</h1><div class="projectName">${s.headline}</div></div>
    <dl>${s.facts.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
   </div>
   ${storyHero(id,s)}
   <div class="context">${s.description.split('\n\n').map(text=>'<p>'+text+'</p>').join('')}</div>
  </div>
  ${chapters}
  <section class="chapter reflection" data-chapter>
   <div class="chapterLead"><div><small>Reflection</small><h2>${s.reflection.title}</h2></div><div><p>${s.reflection.text}</p></div></div>
  </section>
  <a class="next" href="#/work/${next}"><small>Next project</small>${projects[next][0]}${icon('right')}</a>
 </div>`
}
let chapterEvents
export function disposeChapters(){chapterEvents?.abort()}
function connectChapters(page){
 disposeChapters()
 const chapters=[...page.querySelectorAll('[data-chapter]')]
 if(!chapters.length)return
 chapterEvents=new AbortController()
 const buttons=[...page.querySelectorAll('[data-part]')]
 if(!buttons.length)return
 const {signal}=chapterEvents
 sizeScreens(page,signal)
 const recordings=page.querySelectorAll('.demo video')
 if(recordings.length){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const observer=new IntersectionObserver(entries=>{
   for(const {target,intersectionRatio} of entries){
    if(intersectionRatio<.01)target.pause()
    else if(intersectionRatio>=.35 && target.muted && !reduced.matches)target.play().catch(()=>{})
   }
  },{threshold:[.01,.35]})
  recordings.forEach(video=>observer.observe(video))
  signal.addEventListener('abort',()=>{
   observer.disconnect()
   recordings.forEach(video=>video.pause())
  },{once:true})
 }
 const index=page.querySelector('.chapterIndex')
 scrubIndex(index,buttons)
 index.onpointerleave=()=>index.classList.remove('dismissed')
 index.onfocusin=()=>index.classList.remove('dismissed')
 function jump(i){
  if(index.matches(':hover'))index.classList.add('dismissed')
  const section=chapters[i]
  section.tabIndex=-1
  section.focus({preventScroll:true})
  const heading=section.querySelector('small')||section
  const offset=i?heading.getBoundingClientRect().top-document.querySelector('header').offsetHeight-24:-scrollY
  window.scrollTo({top:scrollY+offset,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
 buttons.forEach((b,i)=>b.onclick=()=>jump(i))
 if(page.querySelector('.rallyGallery'))connectRally(page)
 let current=-1
 function highlight(){
  const atEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-2
  const n=atEnd?chapters.length-1:chapters.reduce((a,el,i)=>el.getBoundingClientRect().top<innerHeight*.33?i:a,0)
  if(current===n)return
  current=n
  buttons.forEach((b,i)=>b.setAttribute('aria-current',i===n?'location':'false'))
 }
 addEventListener('scroll',highlight,{passive:true,signal})
 addEventListener('resize',highlight,{signal})
 requestAnimationFrame(highlight)
}
const num=i=>String(i+1).padStart(2,'0')
function list(icon){
 return `<div class="portfolio">
  <div><h1>Work</h1>
  <div class="directory">${Object.entries(projects).map(([id,[title,category,file]],i)=>
   `<a href="#/work/${id}" data-file="${file}" class="${i?'':'current'}">
   <small>${num(i)}</small><span>${title}<small>${category}</small></span>${icon('arrow')}</a>`).join('')}</div></div>
  <a class="display" href="#/work/experience-os"><div class="monitor"><img id="preview" src="assets/gopaddi/organiser.webp" alt="ExperienceOS"></div><span>View case study ${icon('right')}</span></a>
 </div>`
}
function directory(page){
 const monitor=page.querySelector('.display'),preview=page.querySelector('#preview')
 for(const a of page.querySelectorAll('.directory a')){
  a.onpointerenter=a.onfocus=()=>{
   page.querySelector('.current').classList.remove('current')
   a.classList.add('current')
   monitor.href=a.href
   preview.src='assets/'+a.dataset.file+(a.dataset.file.startsWith('nexa/')?'.jpg':'.webp')
   preview.alt=a.querySelector('span').firstChild.textContent
  }
 }
}

function playground(icon){
 return '<div class="labTitle">'+lead('Play<em>ground.</em>')+'</div>'+'<section class="toy"><div><h2>Type in motion</h2><p>Move across the letters or tap to send a ripple through them.</p><label>Text<input maxlength="14" value="Kems" id="words"></label><label>Wave height<input type="range" min="0" max="90" value="40" id="amp"></label><button id="wave" class="under">Play wave</button></div><canvas tabindex="0" aria-label="Animated type. Press Enter to play a wave." id="type"></canvas></section><div class="project-grid">'+[['Whack-a-Mole','whack','https://whack-a-mole-bay.vercel.app/'],['Mood Drum','mood-drum','https://mood-drum.vercel.app'],['Type Rift','type-rift','https://typerift-six.vercel.app']].map(([name,file,url])=>'<a target="_blank" rel="noopener" href="'+url+'"><figure>'+img(file,name)+'</figure><h2>'+name+icon('arrow')+'</h2><p>Play live</p></a>').join('')+'</div>'
}
function toy(){
 const canvas=document.querySelector('#type'),input=document.querySelector('#words'),amp=document.querySelector('#amp'),ctx=canvas.getContext('2d')
 let x=.5,start=-5000,raf
 function draw(now){
  if(!canvas.isConnected)return
  const w=canvas.width=canvas.clientWidth*2,h=canvas.height=canvas.clientHeight*2
  const text=Array.from(input.value||'Kems')
  ctx.font='700 100px Aeonik';const size=Math.min(h*.55,w*81/ctx.measureText(text.join('')).width)
  ctx.font='700 '+size+'px Aeonik';ctx.textBaseline='middle';ctx.fillStyle='#27151e'
  let left=(w-ctx.measureText(text.join('')).width)/2
  text.forEach(ch=>{
   const width=ctx.measureText(ch).width,d=Math.abs(x-(left+width/2)/w),t=Math.max(0,(now-start)/195-2.8*d)
   ctx.fillText(ch,left,h*.535-Math.sin(t*3.6)*Math.exp(-.68*t)*amp.value*h/250);left+=width
  })
  if(now-start<2100)raf=requestAnimationFrame(draw)
 }
 function play(e){cancelAnimationFrame(raf);x=e?.target===canvas&&e.clientX?(e.clientX-canvas.getBoundingClientRect().left)/canvas.clientWidth:.5;start=performance.now();draw(start)}
 canvas.onpointerdown=play;canvas.onpointermove=e=>{if(performance.now()-start>260)play(e)}
 canvas.onkeydown=e=>{if(e.key==='Enter')play()};input.oninput=amp.oninput=document.querySelector('#wave').onclick=play
 const observer=new ResizeObserver(()=>{if(!canvas.isConnected)return observer.disconnect();cancelAnimationFrame(raf);draw(performance.now())});observer.observe(canvas)
}
export function render(page,id,slug,icon){
 if(slug==='events-os')slug='experience-os'
 page.onkeydown=null
 page.innerHTML='<article class="'+(id==='work'&&stories[slug]?'case':id+'Page')+'">'+(id==='work'&&Object.hasOwn(projects,slug)?study(slug,icon):({work:list,about,contact,playground})[id](icon))+'</article>'+ (id==='about'||id==='contact'||(id==='work'&&stories[slug])?'':'<footer><a href="#/">← Back home</a><a href="#/contact">Let’s talk '+icon('arrow')+'</a></footer>')
 connectChapters(page)
 if(id==='contact')setupContact(page)
 if(page.querySelector('.directory'))directory(page)
 if(id==='playground')toy()
 page.onclick=e=>{const print=e.target.closest('[data-print]');if(print)return showGraphic(Number(print.dataset.print));const btn=e.target.closest('[data-img]');if(!btn)return;const b=document.querySelector('#lightbox');const picture=btn.querySelector('img').cloneNode()
 picture.loading='eager'
 if(picture.dataset.original){
  const full=new Image()
  full.src=picture.dataset.original
  full.decode().then(()=>{if(picture.isConnected)picture.src=full.src}).catch(()=>{})
 }
 const view=document.createElement('div')
 view.className='screenView'
 const zoom=document.createElement('button')
 zoom.className='zoomButton'
 zoom.setAttribute('aria-label','Zoom screenshot')
 zoom.setAttribute('aria-pressed','false')
 zoom.append(picture)
 view.append(zoom)
 b.querySelector('div').replaceChildren(view)
 b.showModal()
 zoom.onclick=event=>{
  const rect=picture.getBoundingClientRect()
  const x=event.detail?(event.clientX-rect.left)/rect.width:.5
  const y=event.detail?(event.clientY-rect.top)/rect.height:.5
  const on=zoom.classList.toggle('detail')
  zoom.setAttribute('aria-pressed',String(on))
  if(on){
   view.scrollLeft=x*picture.width-view.clientWidth/2
   view.scrollTop=y*picture.height-view.clientHeight/2
  }
 }}
}
