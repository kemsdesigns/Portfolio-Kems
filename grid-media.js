// Use the artwork directly, including on a slow connection. The very large
// email screenshot has a 2560px copy for display and opens at full resolution.
export function gridImage(original,alt='',first=false){
 const src=original==='assets/gopaddi/email-dashboard.png'?'assets/grid/study-email-dashboard.webp':original
 return `<img alt="${alt}" decoding="async" data-original="${original}" src="${src}" ${first?'fetchpriority="high"':'loading="lazy"'}>`
}

// Native lazy loading can wait for the exact edge of a clipped or moving
// strip. Warm the next card as soon as its neighbour approaches the screen.
export function prepareImages(root){
 const cards=[...root.querySelectorAll('.projectSlide,.piece,.posterTrack button')]
 const observer=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting)continue
   observer.unobserve(target)
   for(const card of [target,target.nextElementSibling]){
    card?.querySelectorAll('img[loading="lazy"]').forEach(img=>{img.loading='eager'})
   }
  }
 },{rootMargin:'850px 520px'})
 cards.forEach(card=>observer.observe(card))
 return ()=>observer.disconnect()
}
