function campaignPost(title,posted,file,ratio,instagram,x){
 const sources={}
 if(instagram)sources['NexaScale on Instagram']='https://www.instagram.com/nexascale/p/'+instagram+'/'
 if(x)sources['NexaScale on X']='https://x.com/NexaScaleHQ/status/'+x
 return {brand:'NexaScale',title,posted,images:['assets/nexa/'+file+'.jpg'],sources,category:'Graphics',ratio,captions:[title]}
}
const spotlight=campaignPost('Community Spotlight · Ogochukwu Enem','2026-05-18','spotlight','3562/4096','DYe73eSMmvg')
const challenge=campaignPost('What has NexaScale helped you build?','2026-05-13','build-challenge','4087/4096','DYRy48jsXIl')
const anniversary=campaignPost('NexaScale at three','2026-05-11','anniversary','3793/4096','DYMijNrjNGi')
const library=campaignPost('Resource Library launch','2026-03-25','resource-library','1440/1555','DWToDLYDP3U')
const danfo=campaignPost('Tech terms on a danfo','2026-12-15','danfo-1','4/5',null,'2132811944361066681')
const fellowship=campaignPost('Applied AI Fellowship','2026-08-13','fellowship','4/5',null,'2087902885392646193')
const swap=campaignPost('Give to Gain · Tech Skills Swap Day','2026-02-26','give-to-gain','1113/1200',null,'2026979104248009118')
const reflection=campaignPost('One thing you’re glad you learned in 2026','2026-12-14','one-thing','4/5')
export const campaigns=[spotlight,challenge,anniversary,library,swap,reflection,fellowship,danfo]
const chapters=[[danfo],[anniversary,challenge],[library],[fellowship,swap],[spotlight,reflection]]
const images=chapters.flat().map(post=>({src:post.images[0],alt:post.title,ratio:post.ratio}))
export function graphicStrip(icon){
 return `<div class="graphics">
  <a href="#/work/nexascale" class="graphicsTitle"><span>NexaScale <span>Graphic design</span></span><span>View series ${icon('arrow')}</span></a>
  <div class="printRow">${[0,1,2].map(i=>`<a href="#/work/nexascale" aria-label="NexaScale — ${images[i].alt}"><img src="${images[i].src}" loading="lazy" width="960" height="1200" alt="${images[i].alt}"></a>`).join('')}</div>
 </div>`
}
const source=(url,label,icon)=>`<a href="${url}" class="originalPost" target="_blank" rel="noopener">${label} ${icon('arrow')}</a>`
export function campaign(icon,chapter){
 const posts=chapters[chapter]
 const credit=posts.flatMap(post=>Object.entries(post.sources).map(([label,url])=>
  source(url,post.title+' on '+label.replace('NexaScale on ',''),icon))).join('')
 return `<div class="printRow archivePrints">${posts.map(post=>{
  const src=post.images[0]
  const i=images.findIndex(item=>item.src===src)
  const {alt,ratio}=images[i]
  return `<button data-print="${i}" aria-label="Enlarge ${alt}"><img style="aspect-ratio:${ratio}" loading="lazy" src="${src}" alt="${alt}"></button>`
 }).join('')}</div>${credit?'<div class="credits">'+credit+'</div>':''}`
}
export function showGraphic(i){
 const box=document.querySelector('#lightbox')
 let n=i
 function change(step){
  n=(n+step+images.length)%images.length
  const el=box.querySelector('img')
  el.src=images[n].src
  el.alt=images[n].alt
  box.querySelector('output').textContent=images[n].alt
 }
 box.querySelector('div').innerHTML='<div class="posterView"><img alt=""><div><button aria-label="Previous graphic">←</button><output></output><button aria-label="Next graphic">→</button></div></div>'
 const view=box.querySelector('.posterView')
 view.querySelector('button').onclick=()=>change(-1)
 view.querySelector('button:last-child').onclick=()=>change(1)
 const onKey=e=>{
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();change(e.key==='ArrowLeft'?-1:1)}
 }
 box.addEventListener('keydown',onKey)
 box.addEventListener('close',()=>box.removeEventListener('keydown',onKey),{once:true})
 change(0)
 box.showModal()
}
