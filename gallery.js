import {gridImage,prepareImages} from './grid-media.js?v=web2'
import {divider} from './divider.js?v=loops1'
import {posterRow,setupPosters} from './poster-row.js?v=phone2'
import {artwork} from './gallery-data.js?v=web1'
import {decal,inlineStickers} from './stickers.js?v=explore1'
import {drops} from './drop-art.js'

// Each SVG needs its own local IDs for the halftone, clip path and bevel.
const serviceStickers=[...drops,...inlineStickers].map(svg=>svg.replaceAll('decal-','decal-service-')).join('')

const projects=artwork.filter(({posted})=>posted>='2025-07-01')
const graphics=projects.filter(p=>p.category==='Graphics')
const studies=projects.filter(p=>p.category!=='Graphics')
const categories=['All','Motion','Web','Mobile']
export function gallery(icon){
 return `<section id="explorations" aria-labelledby="explore-title">
  <div class="galleryHeading">
   <h2 id="explore-title">My <em>explorations</em></h2>
   <div><p>I experiment with motion, websites and tiny games. Take a tour of Rally’s 3D office, flip through a book or make a beat in Mood Drum.</p>
    <a class="pill dark" href="#/contact">Start a project ${icon('arrow')}</a>
   </div>
  </div>
  <div class="collection">
   <div class="galleryDock" role="group" aria-label="Filter explorations">
    ${categories.map(name=>`<button aria-pressed="${name==='All'}">${name}</button>`).join('')}
   </div>
   <div class="artGrid"></div>
  </div>
  ${divider('exploreLine')}
  ${posterRow(icon,graphics)}
  <dialog class="artViewer" aria-labelledby="pieceTitle">
   <div class="viewerTop"><div aria-live="polite"><strong id="pieceTitle"></strong><small></small></div>
    <button aria-label="Close artwork" autofocus>×</button></div>
   <div class="artStage"></div>
   <div class="viewerFoot">
    <button aria-label="Previous image">${icon('right')}</button>
    <div class="originals"></div>
    <button aria-label="Next image">${icon('right')}</button>
   </div>
  </dialog>
 </section>
 <section id="services" class="collaborate" aria-labelledby="collab-title">
  <h2 id="collab-title">Working <em>with me</em></h2>
  <p>${decal('ink','collab')}<span><strong>Product design.</strong> I follow a task from one person to the next, then map out what each person needs to see and do.</span></p>
  <p>${decal('brackets','collab')}<span><strong>Design engineering.</strong> I build a working prototype so we can try the interactions together, then ship the front end.</span></p>
  <p>${decal('petal','collab')}<span><strong>Visual design.</strong> I turn a product demo or a launch brief into landing pages, illustrations and campaign graphics.</span></p>
  <a class="pill dark" href="#/contact">Tell me about your project ${icon('arrow')}</a>
 </section>
 <div class="serviceFinish">
  <div class="scatter" aria-hidden="true">${serviceStickers}</div>
  ${divider('serviceLine')}
  <button class="replayDrop" aria-label="Replay the service stickers" hidden></button>
 </div>`
}

export function setupGallery(section,reduced){
 const grid=section.querySelector('.artGrid')
 const dock=section.querySelector('.galleryDock')
 const viewer=section.querySelector('.artViewer')
 const stage=viewer.querySelector('.artStage')
 const links=viewer.querySelector('.originals')
 let filtered=studies,album=studies,selected=0,frame=0
 // Use the browser's range requests. Loading whole movies into blobs used to
 // hold up every poster behind clips that had already left the screen.
 const visible=new Set()
 let stopImages,queued
 const conserve=navigator.connection?.saveData
 function attach(movie){
  if(!movie.hasAttribute('src'))movie.src='assets/grid/'+movie.dataset.file.split('/').pop()
 }
 // Let the visible movies start first, then prepare at most one upcoming
 // preview. Never compete with the viewer or keep downloading a skipped clip.
 function warm(movie){
  if(conserve||document.hidden||viewer.open||!movie?.isConnected||visible.has(movie))return
  if(reduced.matches&&movie.dataset.played)return
  if(queued&&queued!==movie&&!visible.has(queued))release(queued)
  queued=movie
  movie.preload='auto'
  attach(movie)
 }
 function prepareNext(){
  if(!visible.size||[...visible].some(v=>v.readyState<3&&!v.ended))return
  const last=[...grid.querySelectorAll('video')].filter(v=>visible.has(v)).at(-1)
  warm(last?.closest('.piece').nextElementSibling?.querySelector('video'))
 }
 const approach=new IntersectionObserver(([entry])=>{
  if(entry.isIntersecting&&!visible.size)warm(entry.target)
 },{rootMargin:'0px 0px 1350px'})
 function release(movie){
  if(queued===movie)queued=null
  if(!movie?.hasAttribute('src'))return
  movie.pause()
  movie.preload='none'
  movie.removeAttribute('src')
  movie.load()
  movie.classList.remove('started')
 }
 function sync(movie){
  if(!visible.has(movie)||!movie.isConnected||viewer.open||document.hidden){
   movie.pause()
   if(movie===queued&&!viewer.open&&!document.hidden)return
   // Pausing by itself can leave a large download running. Only retain
   // nearby clips that have already buffered to the end.
   const loaded=movie.buffered
   if(!loaded.length||loaded.end(loaded.length-1)<movie.duration-.1)release(movie)
   return
  }
  // Reduced motion gets one pass per clip with no continuous loop.
  movie.loop=!reduced.matches
  if(reduced.matches&&movie.dataset.played)return
  if(queued===movie)queued=null
  attach(movie)
  // Keep the still visible if autoplay is blocked. The viewer has controls.
  movie.play().catch(()=>{})
 }
 function refresh(){
  if(viewer.open||document.hidden)release(queued)
  visible.forEach(sync)
 }
 const previews=new IntersectionObserver(entries=>{
  for(const {target,intersectionRatio} of entries){
   if(intersectionRatio>=.1&&target.isConnected)visible.add(target)
   else visible.delete(target)
   sync(target)
  }
 },{threshold:.1})
 // Keep nearby videos ready for a short scroll back, then free the decoder
 // and stop any outstanding transfer once a clip is more than a screen away.
 const nearby=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting)release(target)
  }
 },{rootMargin:'800px 0px 1350px'})
 reduced.addEventListener('change',refresh)
 document.addEventListener('visibilitychange',refresh)
 window.addEventListener('pageshow',refresh)
 // Retry a visible preview after a trusted gesture on browsers that blocked autoplay.
 function retry(){
  for(const movie of visible)if(movie.paused&&!movie.ended)sync(movie)
 }
 section.addEventListener('touchend',retry,{passive:true})
 section.addEventListener('click',retry)
 function render(reset=false){
  previews.disconnect()
  nearby.disconnect()
  approach.disconnect()
  stopImages?.()
  grid.querySelectorAll('video').forEach(release)
  visible.clear()
  grid.replaceChildren()
  // Avoid downloading several rows while the first two films are starting.
  const openingWeb=dock.querySelector('[aria-pressed=true]').textContent==='Web'
  for(const [n,project] of filtered.entries()){
   const {title,description,category,images,video}=project
   const button=document.createElement('button')
   button.className='piece'
   button.setAttribute('aria-haspopup','dialog')
   button.style.setProperty('--backdrop',project.background)
   if(project.previewRatio)button.style.setProperty('--preview-ratio',project.previewRatio)
   button.dataset.category=category
   button.innerHTML=`<span class="pieceImage">${gridImage(images[0],'',openingWeb&&n<2,n>=2)}</span>
    <span class="pieceTitle"></span>
    <span class="pieceLabel"></span>`
   button.querySelector('.pieceTitle').textContent=title
   button.querySelector('.pieceLabel').textContent=description
   if(video){
    const movie=document.createElement('video')
    movie.muted=movie.defaultMuted=movie.loop=movie.playsInline=true
    movie.preload='none'
    movie.onplaying=()=>{
     movie.classList.add('started')
     if(visible.has(movie))prepareNext()
    }
    movie.onended=()=>{movie.dataset.played='yes'}
    movie.onerror=()=>{
     movie.classList.remove('started')
     if(movie.getAttribute('src')?.startsWith('assets/grid/')){
      movie.src=video
      sync(movie)
     }
    }
    movie.dataset.file=video
    movie.setAttribute('aria-hidden','true')
    button.querySelector('.pieceImage').append(movie)
    previews.observe(movie)
    nearby.observe(movie)
    if(n===0)approach.observe(movie)
   }
   button.onclick=()=>open(filtered,n,0)
   grid.append(button)
  }
  stopImages=prepareImages(grid)
  if(reset)dock.parentElement.scrollIntoView({block:'start',behavior:'instant'})
 }
 function open(list,index,image){
  album=list
  selected=index
  frame=image
  viewer.showModal()
  refresh()
  display()
 }
 setupPosters(section.querySelector('#graphics'),src=>{
  const index=graphics.findIndex(p=>p.images.includes(src))
  open(graphics,index,graphics[index].images.indexOf(src))
 })
 function display(){
  const {title,description,sources,images,video,category,posted,brand,credit,captions}=album[selected]
  viewer.querySelector('strong').textContent=captions?.[frame]||title
  viewer.querySelector('small').textContent=[brand||description||category,credit,description?'':posted.slice(0,4),category!=='Graphics'&&images.length>1?`Image ${frame+1} of ${images.length}`:''].filter(Boolean).join(' · ')
  const media=document.createElement(video?'video':'img')
  release(stage.querySelector('video'))
  stage.classList.toggle('webPage',category==='Web'&&album[selected].previewRatio==='8/5')
  stage.replaceChildren(media)
  if(video){
   media.controls=media.playsInline=media.loop=media.muted=true
   media.poster=images[0]
   media.setAttribute('aria-label',title)
   media.src=video
   media.onerror=()=>{
    if(media.getAttribute('src')!==video)return
    media.src='assets/grid/'+video.split('/').pop()
    media.play().catch(()=>{})
   }
   media.play().catch(()=>{})
  }else{
   media.alt=title
   const src=images[frame]
   const thumb=[...section.querySelectorAll('img[data-original]')].find(img=>img.dataset.original===src)
   if(thumb?.hasAttribute('src'))media.src=thumb.currentSrc||thumb.src
   const full=new Image()
   full.src=src
   full.decode().then(()=>{if(media.isConnected)media.src=src}).catch(()=>{
    if(!thumb&&media.isConnected)media.src=src
   })
  }
  links.replaceChildren()
  for(const [source,url] of Object.entries(sources)){
   const a=document.createElement('a')
   a.target='_blank';a.rel='noopener noreferrer';a.href=url
   a.textContent=source+' ↗'
   links.append(a)
  }
  if(!links.children.length&&category!=='Graphics')links.textContent=category==='Web'?'Landing page':'Motion study'
 }
 function step(by){
  frame+=by
  if(frame<0||frame===album[selected].images.length){
   selected=(selected+by+album.length)%album.length
   frame=by===1?0:album[selected].images.length-1
  }
  display()
 }
 viewer.querySelector('.viewerTop button').onclick=()=>viewer.close()
 viewer.querySelector('.viewerFoot button:first-child').onclick=()=>step(-1)
 viewer.querySelector('.viewerFoot button:last-child').onclick=()=>step(1)
 viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
 viewer.onclose=()=>{release(stage.querySelector('video'));stage.replaceChildren();refresh()}
 viewer.onkeydown=e=>{
  if(e.target.tagName==='VIDEO')return
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   e.preventDefault()
   step(e.key==='ArrowRight'?1:-1)
  }
 }
 const buttons=[...dock.querySelectorAll('button')]
 function select(key,reset=false){
  const type=categories.find(name=>name.toLowerCase()===key)||'All'
  const current=buttons.find(button=>button.textContent===type)
  if(grid.childElementCount&&current.getAttribute('aria-pressed')==='true')return
  filtered=type==='All'?studies:studies.filter(p=>p.category===type)
  // Browser games and the mascot animation also belong in Web.
  if(type==='Web')filtered.push(...studies.filter(p=>p.web))
  for(const option of buttons)option.setAttribute('aria-pressed',option===current)
  render(reset)
 }
 for(const button of buttons){
  button.onclick=()=>{
   const key=button.textContent.toLowerCase()
   history.replaceState(history.state,'',key==='all'?'#explorations':'#explorations/'+key)
   select(key,true)
  }
 }
 select(location.hash.startsWith('#explorations/')?location.hash.split('/')[1]:'all')
 return select
}
