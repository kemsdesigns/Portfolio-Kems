// Project covers move inside a sticky scene. Use the scene's scroll coordinates,
// not the transformed positions of its children, for both links and tracking.
export function setupSections(home,split){
 const header=document.querySelector('header')
 const covers=new Map([...home.querySelectorAll('.projectSlide')].map(slide=>
  ['cover-'+slide.querySelector('a').hash.split('/').pop(),slide]
 ))
 const entries=[
  ['/','Home'],['work','Work'],
  ['why','Why me?'],['explorations','Explorations'],['graphics','Social media'],['landing-pages','Landing pages'],
  ['services','Working with me'],['kind-words','Kind words'],['dream-teams','Where I’d love to work'],['play','Typing game'],['encore','Design tunnel']
 ]
 const nav=document.createElement('nav')
 nav.className='sectionIndex'
 nav.setAttribute('aria-label','Sections')
 nav.innerHTML=`<div id="indexLinks">${entries.map(([key,title],i)=>`
   <a href="#${key}" aria-label="Go to ${title}"><span><b>${String(i+1).padStart(2,'0')}</b>${title}</span></a>`).join('')}
  </div>`
 home.prepend(nav)
 const links=[...nav.querySelectorAll('a')]
 let active=-1,positions=new Map()
 scrubIndex(nav,links)
 function track(){
  if(home.hidden)return
  const index=entries.findLastIndex(([key])=>scrollY+(key==='work'?split.dock*.3:innerHeight*.28)>=positions.get(key))
  if(index===active||index<0)return
  links[active]?.removeAttribute('aria-current')
  active=index
  links[index].setAttribute('aria-current','location')
 }
 function measure(){
  if(home.hidden)return
  const bar=header.offsetHeight
  positions=new Map(entries.map(([key])=>{
   if(key==='/')return [key,0]
   if(key==='work')return [key,split.dock]
   const section=home.querySelector(key==='encore'?'#after':'#'+key)
   return [key,Math.round(section.getBoundingClientRect().top+scrollY-bar)]
  }))
  track()
 }
 const observer=new ResizeObserver(measure)
 for(const el of [home,header,home.querySelector('#journey'),...home.querySelectorAll('.posterRow')])observer.observe(el)
 function top(key){
  measure()
  // Direct cover URLs still work, while every case study shares the Work marker.
  const slide=covers.get(key)
  if(!slide)return positions.get(key)??0
  if(split.native)return slide.getBoundingClientRect().top+scrollY-header.offsetHeight-16
  const end=home.querySelector('#journey').offsetHeight-home.querySelector('.pinboard').offsetHeight
  return Math.min(end,split.dock+slide.offsetTop-slide.parentElement.firstElementChild.offsetTop)
 }
 measure()
 return {track,top}
}

// A finger can slide between markers before committing to a destination.
// Capture on the rail so the native click cannot also activate the first line.
export function scrubIndex(rail,items){
 let pointer=null,selected
 function clear(){
  selected?.classList.remove('scrubbing')
  selected=null
  pointer=null
 }
 function follow(e){
  if(e.pointerId!==pointer)return
  const rect=rail.getBoundingClientRect()
  const n=Math.floor((e.clientY-rect.top)*items.length/rect.height)
  const item=e.clientX<rect.left-80?null:items[Math.max(0,Math.min(items.length-1,n))]
  if(item===selected)return
  selected?.classList.remove('scrubbing')
  selected=item
  item?.classList.add('scrubbing')
 }
 rail.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse'||!e.isPrimary)return
  e.preventDefault()
  pointer=e.pointerId
  rail.setPointerCapture(pointer)
  follow(e)
 })
 rail.addEventListener('pointermove',follow)
 rail.addEventListener('pointerup',e=>{
  if(e.pointerId!==pointer)return
  const target=selected
  clear()
  target?.click()
 })
 rail.addEventListener('lostpointercapture',clear)
}
