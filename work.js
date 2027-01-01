import {gridImage,prepareImages} from './grid-media.js?v=phone2'
import {decal} from './stickers.js?v=explore1'
// Pair each dashboard with a supporting task from the same product.
const covers={
 'experience-os':{
  phone:'mobile/event-sales-cover.jpg', main:'gopaddi/event-workspace-cover.jpg',
  accents:['admit', 'petal'], palette:['#a998fc','#ffe3f4','#fa97c7']
 },
 'unified-workspace':{
  phone:'mobile/travel-progress.png', main:'gopaddi/workspace',
  accents:['folder', 'spark'], palette:['#80c5f8','#d1f7ff','#74a1fb']
 },
 'restaurant-os':{
  phone:'mobile/recent-orders.png', main:'screens/orders',
  accents:['smile', 'love'], palette:['#ffa477','#ffe4be','#ff9187']
 },
 rally:{
  phone:'mobile/operations-reports.png', main:'screens/reports',
  accents:['starburst', 'ink'], palette:['#a0bfff','#c7e5ff','#a4aaff']
 },
 'marketing-suite':{
  phone:'mobile/marketing-campaigns.png', main:'screens/campaigns',
  accents:['spark', 'petal'], palette:['#ac96ff','#e9dcff','#ee91dc']
 },
 'email-marketing':{
  phone:'mobile/segment', main:'gopaddi/email-dashboard.png',
  accents:['mail', 'starburst'], palette:['#88bdfe','#d6f6ff','#9d96ff']
 },
 'design-studio':{
  phone:'gopaddi/wayfind', main:'hall', layout:'wayfinding',
  accents:['ink', 'inspect'], palette:['#68b8ff','#caeaff','#6381ed']
 },
 payv3rse:{
  screens:['payv3rse/countries.png','payv3rse/wallet.png','payv3rse/receipt.png'], layout:'devices',
  accents:['key', 'spark'], palette:['#ffb044','#fff3be','#ffa563']
 },
 proofpage:{
  phone:'mobile/proofpage', main:'screens/proofpage', layout:'proof',
  accents:['inspect', 'smile'], palette:['#7bd6a7','#e6ffcf','#69c4b0']
 },
 nexascale:{
  phone:'nexa/one-thing.jpg', main:'nexa/danfo-1.jpg', layout:'prints',
  accents:['ink', 'petal'], palette:['#ffb05a','#ffe3ba','#c893fa']
 },
 copylint:{
  phone:'copylint0', main:'copylint3', layout:'plugin',
  accents:['inspect', 'ink'], palette:['#a898fb','#edddff','#88adfe']
 },
 'design-engineering-lab':{
  phone:'mobile/typing', main:'screens/typerift.png', layout:'arcade',
  accents:['brackets', 'spark'], palette:['#7163c4','#bcb4fa','#db8bd6']
 }
}

function projectCover(id,first){
 const {phone,main,screens,accents,palette,layout='desktop'}=covers[id]
 const theme=palette.map((color,i)=>'--tone'+i+':'+color).join(';')
 const picture=name=>gridImage('assets/'+(name.includes('.')?name:name+'.webp'),'',first)
 const art=screens
  ?screens.map(src=>`<div class="coverScreen device">${picture(src)}</div>`).join('')
  :`<div class="coverScreen handset"><div class="glass">${picture(phone)}</div></div>
  <div class="coverScreen front">${picture(main)}</div>`
 const ornaments=accents.map((name,i)=>
  `<span class="coverIcon ${i?'end':'start'}">${decal(name,id)}</span>`
 )
 return `<div class="projectArt ${layout}" data-cover="${id}" style="${theme}" aria-hidden="true">${art}${ornaments.join('')}</div>`
}

export function setupCoverMotion(root){
 prepareImages(root.querySelector('.projectStrip'))
 const motion=matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)')
 for(const art of root.querySelectorAll('.projectArt')){
  const [start,end]=art.querySelectorAll('.coverIcon')
  function reset(){
   start.style.removeProperty('--drift')
   end.style.removeProperty('--drift')
  }
  art.addEventListener('pointermove',event=>{
   if(!motion.matches||event.pointerType==='touch')return
   // The artwork ignores pointer events, keeping the origin on the fixed cover.
   const x=event.offsetX/art.clientWidth-.5
   const y=event.offsetY/art.clientHeight-.5
   start.style.setProperty('--drift',`${x*24}% ${y*18}%`)
   end.style.setProperty('--drift',`${x*17}% ${y*14}%`)
  })
  art.addEventListener('pointerleave',reset)
  art.addEventListener('pointercancel',reset)
 }
}

export function projectStrip(projects,stories,icon){
 const items=Object.entries(projects).map(([id,[title,category]],i)=>{
  return `<article class="projectSlide">
   <a href="#/work/${id}" aria-label="Read ${title} case study">
    ${projectCover(id,i===0)}
    <h2 aria-label="${title}"><span class="wordmark" aria-hidden="true"><span>${title}</span><span class="signature">${title}</span></span> ${icon('arrow')}</h2>
   </a>
   <p>${stories[id]?.summary||category}</p>
  </article>`
 })
 return '<div class="projectStrip">'+items.join('')+'</div>'
}
