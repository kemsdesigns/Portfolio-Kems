// Local product previews, with the original tour for sales and customer service.
const screens={
 marketingOverview:['Marketing','Marketing overview and active campaigns'],
 sales:['Sales','Deal details and opportunity health'],
 field:['Field','Field agents and territories on the Lagos map'],
 dial:['Calls','Call Connect softphone and call queue'],
 reports:['Service','Customer success activity and case resolution'],
 escalations:['Escalations','Escalations by status and owner'],
 budgets:['Budget','Allocations, commitments and available budget'],
 contentCalendar:['Calendar','Publishing calendar with scheduled posts'],
 trends:['Performance','Campaign spend, leads and conversions']
}
const tour=['marketingOverview','sales','dial','escalations','reports','field']
const previews={marketingOverview:'campaigns',field:'territories',dial:'dial',escalations:'escalations',budgets:'budget',contentCalendar:'calendar',trends:'reports'}
function screen(key){
 if(previews[key])return `<img width="2220" height="1380" src="assets/screens/${previews[key]}.webp" alt="${screens[key][1]}" decoding="async">`
 return `<img width="1633" height="963" src="assets/rally/${key}.jpg" alt="${screens[key][1]}" decoding="async">`
}
function position(index,active,count){
 if(index===active)return 'current'
 if(index===(active+1)%count)return 'right'
 if(index===(active+count-1)%count)return 'left'
 return 'away'
}
export function rallyGallery(keys=tour){
 const feature=keys===tour
 return `<div class="rallyGallery">
  <div class="rallyStage ${feature?'feature':'pair'}">${keys.map((key,i)=>
   `<button class="rallyScreen" data-position="${position(i,0,keys.length)}" data-img="${key}" aria-label="Enlarge ${screens[key][1]}">${screen(key)}</button>`).join('')}
  </div>
  <div class="screenOptions" role="group" aria-label="Choose a Rally screen">${keys.map(key=>`<button>${screens[key][0]}</button>`).join('')}</div>
 </div>`
}
export function connectRally(page){
 page.querySelectorAll('.rallyGallery').forEach(gallery=>{
  const shots=[...gallery.querySelectorAll('.rallyScreen')]
  const options=[...gallery.querySelectorAll('.screenOptions button')]
  function select(n){
   shots.forEach((shot,i)=>{
    const pos=position(i,n,shots.length)
    shot.dataset.position=pos
    shot.inert=pos==='away'||(shots.length===2&&i!==n)
    shot.tabIndex=i===n?0:-1
    shot.setAttribute('aria-label',(i===n?'Enlarge ':'Show ')+shot.querySelector('img').alt)
    options[i].setAttribute('aria-pressed',String(i===n))
   })
  }
  options.forEach((button,i)=>{
   button.onclick=()=>select(i)
   shots[i].onclick=e=>{
    if(shots[i].dataset.position==='current')return
    e.stopPropagation()
    select(i)
   }
  })
  select(0)
 })
}
