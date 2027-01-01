import {gridImage,prepareImages} from './grid-media.js?v=phone2'
export function posterRow(icon,graphics){
 const images=graphics.flatMap(p=>p.images.map((src,i)=>({src,alt:p.captions[i],ratio:p.ratio,brand:p.brand,credit:p.credit})))
 return `<section id="graphics" aria-labelledby="graphics-title">
  <div class="posterPin">
   <div class="posterHeader">
    <h2 id="graphics-title">Social media designs</h2>
    <a href="#/contact" class="pill dark">Contact me ${icon('arrow')}</a>
   </div>
   <div class="posterWindow">
    <div class="posterTrack">
     ${images.map(({alt,src,ratio,brand,credit})=>`<button style="--ratio:${ratio}" type="button" aria-haspopup="dialog" aria-label="Open ${brand} graphic — ${alt}">
      ${gridImage(src,alt)}
      <span class="posterCaption">${brand} <span>${credit||alt}</span></span>
     </button>`).join('')}
    </div>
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
  card.onclick=()=>open(card.querySelector('img').dataset.original)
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
