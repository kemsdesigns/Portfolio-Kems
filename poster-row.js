import {gridImage,prepareImages} from './grid-media.js?v=phone2'
export function posterRow(icon,{id,heading,items}){
 const cards=items.flatMap((item,index)=>item.images.map((src,frame)=>{
  const title=item.brand||item.title
  const caption=item.credit||item.captions?.[frame]||item.description
  return `<button style="--ratio:${item.ratio}" data-item="${index}" data-frame="${frame}" type="button" aria-haspopup="dialog" aria-label="Open ${title} — ${caption}">
   ${gridImage(item.cover||src,caption,location.hash==='#'+id&&index<2&&frame===0)}
   <span class="posterCaption">${title} <span>${caption}</span></span>
  </button>`
 }))
 return `<section class="posterRow" id="${id}" aria-labelledby="${id}-title">
  <div class="posterPin">
   <div class="posterHeader">
    <h2 id="${id}-title">${heading}</h2>
    <a href="#/contact" class="pill dark">Contact me ${icon('arrow')}</a>
   </div>
   <div class="posterWindow">
    <div class="posterTrack">${cards.join('')}</div>
   </div>
  </div>
 </section>`
}

export function setupPosters(section,open){
 prepareImages(section)
 const pin=section.querySelector('.posterPin')
 const viewport=section.querySelector('.posterWindow')
 const track=viewport.firstElementChild
 const cards=[...track.children]
 let travel=0,pinned=false,frame=0,visible=false
 function paint(){
  frame=0
  if(!travel||!section.clientWidth)return
  // Read the current offset so filtering the grid above never invalidates the start.
  if(pinned){
   const offset=parseFloat(getComputedStyle(pin).top)-section.getBoundingClientRect().top
   viewport.scrollLeft=Math.max(0,Math.min(travel,offset))
  }
 }
 function refresh(){
  if(!frame)frame=requestAnimationFrame(paint)
 }
 function measure(){
  if(!section.clientWidth)return
  pinned=getComputedStyle(pin).position==='sticky'
  travel=Math.max(0,viewport.scrollWidth-viewport.clientWidth)
  section.style.setProperty('--travel',travel+'px')
  paint()
 }
 cards.forEach(card=>{
  card.onclick=()=>open(Number(card.dataset.item),Number(card.dataset.frame))
  card.onfocus=()=>{
   if(!card.matches(':focus-visible'))return
   const x=Math.max(0,Math.min(travel,card.offsetLeft+(card.clientWidth-viewport.clientWidth)/2))
   if(pinned){
    const top=section.getBoundingClientRect().top+scrollY-parseFloat(getComputedStyle(pin).top)
    window.scrollTo({top:top+x,behavior:'instant'})
   }
   viewport.scrollLeft=x
  }
 })
 // Horizontal trackpad gestures should advance the same strip as a vertical wheel.
 viewport.addEventListener('wheel',event=>{
  if(!pinned||event.ctrlKey||Math.abs(event.deltaX)<=Math.abs(event.deltaY))return
  const y=section.getBoundingClientRect().top-parseFloat(getComputedStyle(pin).top)
  if(y>1||y< -travel-1)return
  event.preventDefault()
  window.scrollBy({top:event.deltaX,behavior:'instant'})
 },{passive:false})
 const observer=new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  if(visible)refresh()
 },{rootMargin:'150px'})
 observer.observe(section)
 window.addEventListener('scroll',()=>{if(pinned&&visible)refresh()},{passive:true})
 const resize=new ResizeObserver(measure)
 resize.observe(track)
 resize.observe(pin)
 window.addEventListener('resize',measure)
 measure()
}
