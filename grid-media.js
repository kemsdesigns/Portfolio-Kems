// Use the artwork directly, including on a slow connection. The very large
// email screenshot has a 2560px copy for display and opens at full resolution.
export function gridImage(original,alt='',first=false,defer=false){
 const src=original==='assets/gopaddi/email-dashboard.png'?'assets/grid/study-email-dashboard.webp':original
 return `<img alt="${alt}" decoding="async" data-original="${original}" ${defer?'data-src':'src'}="${src}" ${first?'fetchpriority="high"':'loading="lazy"'}>`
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
    card?.querySelectorAll('img[loading="lazy"]').forEach(img=>{
     if(img.dataset.src){
      img.src=img.dataset.src
      delete img.dataset.src
     }
     img.loading='eager'
    })
   }
  }
 },{rootMargin:root.matches('.artGrid')?'340px 0px':'850px 520px'})
 cards.forEach(card=>observer.observe(card))
 return ()=>observer.disconnect()
}
