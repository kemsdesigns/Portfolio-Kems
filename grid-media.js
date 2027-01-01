import stills from './grid-stills.js?v=1'

// Keep a small copy of the actual artwork visible on the very first frame.
export function gridImage(original,alt='',first=false){
 const still=stills[original]
 const path=original.slice('assets/'.length).replaceAll('/','-').replace(/\.\w+$/,'.webp')
 const thumb=still?'assets/grid/'+path:original
 const src=first||!still?thumb:'data:image/webp;base64,'+still
 return `<img alt="${alt}" decoding="async" data-original="${original}" src="${src}"${first||!still?'':' data-thumb="'+thumb+'"'}>`
}

export function prepareImages(root){
 const observer=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting)continue
   observer.unobserve(target)
   // Do not replace the displayed image until its replacement is decoded.
   const image=new Image()
   image.fetchPriority='high'
   image.src=target.dataset.thumb
   image.decode().then(()=>{
    if(target.isConnected)target.src=image.src
   }).catch(()=>{
    if(target.isConnected)target.src=target.dataset.original
   })
   delete target.dataset.thumb
  }
 },{rootMargin:'1200px 900px'})
 root.querySelectorAll('img[data-thumb]').forEach(img=>observer.observe(img))
 return ()=>observer.disconnect()
}
