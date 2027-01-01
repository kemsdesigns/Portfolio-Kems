import {divider} from './divider.js?v=loops1'
import {posterRow,setupPosters} from './poster-row.js?v=drift3'
import {artwork} from './gallery-data.js?v=candy2'
import {decal,inlineStickers} from './stickers.js?v=explore1'
import {drops} from './drop-art.js'

// Each SVG needs its own local IDs for the halftone, clip path and bevel.
const serviceStickers=[...drops,...inlineStickers].map(svg=>svg.replaceAll('decal-','decal-service-')).join('')

const projects=artwork.filter(({posted})=>posted>='2025-07-01'&&posted<'2027-01-01')
const graphics=projects.filter(p=>p.category==='Graphics')
const studies=projects.filter(p=>p.category!=='Graphics')
const categories=['All','Motion','Mobile']
export function gallery(icon){
 return `<section id="explorations" aria-labelledby="explore-title">
  <div class="galleryHeading">
   <h2 id="explore-title">My <em>explorations</em></h2>
   <div><p>I use small projects to try out ideas. Watch a bookshelf come to life, play a round of Type Rift or make a beat in Mood Drum.</p>
    <a class="pill dark" href="#/contact">Start a project ${icon('arrow')}</a>
   </div>
  </div>
  <div class="collection">
   <div class="artGrid"></div>
   <div class="galleryDock" role="group" aria-label="Filter explorations">
    ${categories.map(name=>`<button aria-pressed="${name==='All'}">${name}</button>`).join('')}
   </div>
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
 <div class="serviceFinish" aria-hidden="true">
  <div class="scatter">${serviceStickers}</div>
  ${divider('serviceLine')}
 </div>`
}

export function setupGallery(section,reduced){
 const grid=section.querySelector('.artGrid')
 const dock=section.querySelector('.galleryDock')
 const viewer=section.querySelector('.artViewer')
 const stage=viewer.querySelector('.artStage')
 const links=viewer.querySelector('.originals')
 let filtered=studies,album=studies,selected=0,frame=0
 const clips=new Map()
 function source(file){
  // Blob URLs keep seeking and looping reliable on the local static server.
  if(!clips.has(file))clips.set(file,fetch(file).then(r=>{
   if(!r.ok)throw Error(r.status)
   return r.blob()
  }).then(blob=>URL.createObjectURL(blob)).catch(()=>file))
  return clips.get(file)
 }
 const visible=new Set()
 function canPlay(movie){
  return movie.isConnected && !document.hidden && (stage.contains(movie)
   ? viewer.open : visible.has(movie)&&!reduced.matches&&!viewer.open)
 }
 async function sync(movie){
  if(!canPlay(movie)){movie.pause();return}
  if(!movie.src){
   const url=await source(movie.dataset.file)
   if(!canPlay(movie))return
   if(!movie.src)movie.src=url
  }
  movie.play().catch(()=>{})
 }
 function refresh(){
  visible.forEach(sync)
 }
 const previews=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(isIntersecting&&target.isConnected)visible.add(target)
   else visible.delete(target)
   sync(target)
  }
 })
 reduced.addEventListener('change',refresh)
 document.addEventListener('visibilitychange',refresh)
 function render(reset=false){
  previews.disconnect()
  visible.forEach(movie=>movie.pause())
  visible.clear()
  grid.replaceChildren()
  for(const [n,project] of filtered.entries()){
   const {title,description,category,images,video}=project
   const button=document.createElement('button')
   button.className='piece'
   button.setAttribute('aria-haspopup','dialog')
   button.style.setProperty('--backdrop',project.background)
   if(project.previewRatio)button.style.setProperty('--preview-ratio',project.previewRatio)
   button.dataset.category=category
   button.innerHTML=`<span class="pieceImage"><img alt="" loading="lazy" src="${images[0]}"></span>
    <span class="pieceTitle"></span>
    <span class="pieceLabel"></span>`
   button.querySelector('.pieceTitle').textContent=title
   button.querySelector('.pieceLabel').textContent=description
   if(video){
    const movie=document.createElement('video')
    movie.muted=movie.loop=movie.playsInline=true
    movie.dataset.file=video
    movie.setAttribute('aria-hidden','true')
    button.querySelector('.pieceImage').append(movie)
    previews.observe(movie)
   }
   button.onclick=()=>open(filtered,n,0)
   grid.append(button)
  }
  if(reset)grid.scrollIntoView({block:'start',behavior:'instant'})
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
  stage.replaceChildren(media)
  if(video){
   media.controls=media.playsInline=media.loop=media.muted=true
   media.poster=images[0]
   media.setAttribute('aria-label',title)
   media.dataset.file=video
   sync(media)
  }else{
   media.alt=title
   media.src=images[frame]
  }
  links.replaceChildren()
  for(const [source,url] of Object.entries(sources)){
   const a=document.createElement('a')
   a.target='_blank';a.rel='noopener noreferrer';a.href=url
   a.textContent=source+' ↗'
   links.append(a)
  }
  if(!links.children.length&&category!=='Graphics')links.textContent='Motion study'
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
 viewer.onclose=()=>{stage.replaceChildren();refresh()}
 viewer.onkeydown=e=>{
  if(e.target.tagName==='VIDEO')return
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   e.preventDefault()
   step(e.key==='ArrowRight'?1:-1)
  }
 }
 for(const button of dock.querySelectorAll('button')){
  button.onclick=()=>{
   const type=button.textContent
   filtered=studies.filter(p=>type==='All'||p.category===type)
   for(const option of dock.querySelectorAll('button'))option.setAttribute('aria-pressed',option===button)
   render(true)
  }
 }
 render()
}
