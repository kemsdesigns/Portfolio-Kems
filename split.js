const clamp=n=>Math.max(0,Math.min(n,1))
const ease=n=>n*n*(3-2*n)
const mix=(a,b,t)=>a+(b-a)*t
const range=(n,start,end)=>ease(clamp((n-start)/(end-start)))
const move=(el,x,y,s=1,r=0)=>el.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+s+') rotate('+r+'deg)'

export function splitView(home,reduced){
 const find=s=>home.querySelector(s)
 const scene=find('#journey'),pin=find('.pinboard'),intro=find('#hello')
 const ink=find('.introLine')
 const photo=find('.portrait'),name=find('h1'),role=find('.role'),copy=find('.introCopy')
 const socials=find('.elsewhere'),links=[...socials.children]
 const chat=find('.ask'),works=find('.works'),rail=find('.rail'),strip=find('.projectStrip')
 const finalSlide=strip.lastElementChild,finalArt=finalSlide.querySelector('.projectArt')
 const bloom=find('.bloom'),pointer=find('.pointer'),bolt=find('.bolt')
 const decals=[bloom,pointer,bolt]
 const phone=matchMedia('(max-width:720px), (pointer:coarse) and (max-width:960px)')
 let native=false
 let frame=0,position=0,lastTime=0,dock=0,travel=0,lead=0,paintIntro,previous

 // Measure at layout changes only. The animation loop only writes transforms and opacity.
 function measure(){
  if(home.hidden)return
  const flow=phone.matches
  scene.classList.toggle('flow',flow)
  if(flow&&!native){
   cancelAnimationFrame(frame)
   frame=0
   for(const el of [scene,ink,intro,photo,name,role,copy,socials,...links,works,strip,bloom,pointer,bolt]){
    el.style.removeProperty('transform')
    el.style.removeProperty('opacity')
    el.style.removeProperty('clip-path')
    el.inert=false
   }
   scene.style.removeProperty('height')
   photo.classList.remove('docked')
   for(const a of links)a.lastElementChild.removeAttribute('style')
   chat.inert=true
   ink.hidden=false
  }
  native=flow
  if(native){
   // The phone page scrolls as a single document, with no pinned or translated rail.
   const edge=intro.offsetLeft+intro.offsetWidth
   const middle=intro.offsetTop+photo.offsetHeight/2
   const width=parseFloat(getComputedStyle(bloom).width)
   decals.forEach((el,i)=>{
    move(el,edge-width-(2-i)*width*1.2,middle-width/2,1,[13,-12,9][i])
   })
   dock=scene.getBoundingClientRect().top+scrollY+works.offsetTop-document.querySelector('header').offsetHeight
   return
  }
  const w=pin.clientWidth,h=pin.clientHeight
  const small=h<410
  const side=chat.offsetWidth,contentWidth=intro.offsetWidth
  const startX=(w-contentWidth)/2,startY=Math.max(20,(h-intro.offsetHeight)/2-10)
  const targetX=chat.offsetLeft,targetY=parseFloat(getComputedStyle(chat).bottom)
  const roomBelow=h-startY-intro.offsetHeight
  ink.hidden=roomBelow<68
  const distance=w-works.offsetLeft
  const photoSize=small?44:Math.min(78,side*.29)
  const photoScale=photoSize/photo.offsetHeight
  const nameY=photoSize+(small?10:19)
  const size=Math.min(1,side/name.offsetWidth)
  const roleY=nameY+name.offsetHeight*size+7
  const roleSize=Math.min(.91,side/role.offsetWidth)
  const socialY=roleY+role.offsetHeight*roleSize+11
  const nameTop=name.offsetTop,roleTop=role.offsetTop
  const copyTop=copy.offsetTop,socialTop=socials.offsetTop
  const positions=links.map(a=>[a.offsetLeft,a.offsetTop])
  const narrow=w<885,edge=startX+contentWidth
  const stickerLayout=decals.map((el,i)=>{
   const {width,height}=el.getBoundingClientRect()
   const style=getComputedStyle(el)
   const sw=parseFloat(style.width)||width,sh=parseFloat(style.height)||height
   if(narrow){
    const pitch=sw*1.2
    return [edge-sw-(2-i)*pitch,(photo.offsetHeight-sh)/2]
   }
   return [[edge-sw-25,5],[edge+14,intro.offsetHeight*.65],[startX-sw-26,copyTop-sw*.24]][i]
  })

  lead=Math.max(0,startY+intro.offsetHeight+24-h)
  dock=Math.ceil(lead+(reduced.matches?80:Math.max(580,h+document.querySelector("header").offsetHeight)))
  // Reserve the measured caption so the last screen and text finish together.
  const caption=finalSlide.getBoundingClientRect().bottom-finalArt.getBoundingClientRect().bottom
  finalSlide.style.setProperty('--caption',Math.ceil(caption)+'px')
  travel=Math.max(0,strip.getBoundingClientRect().height-rail.getBoundingClientRect().height)
  scene.style.height=h+dock+travel+'px'

  paintIntro=y=>{
   // A single reversible timeline carries the profile and the incoming work.
   const p=reduced.matches?Number(y>=dock):clamp((y-lead)/(dock-lead))
   const t=ease(p)
   const introY=startY-Math.min(lead,y)
   const fade=1-range(t,.27,.71)
   ink.style.opacity=1-range(t,0,.26)
   ink.style.transform='translateY('+(-24*t)+'px)'
   const fold=range(t,.6,1)
   const bodyScale=mix(1,Math.min(1,side/contentWidth),t)
   move(intro,mix(startX,targetX,t),mix(introY,targetY,t))
   move(photo,0,0,mix(1,photoScale,t))
   move(name,0,(nameY-nameTop)*t,mix(1,size,t))
   move(role,0,(roleY-roleTop)*t,mix(1,roleSize,t))
   copy.style.opacity=fade
   copy.inert=fade<.4
   move(copy,0,(socialY-copyTop)*t,bodyScale)
   const hideIcons=small
   socials.style.opacity=hideIcons?fade:1
   socials.inert=hideIcons&&fade<.4
   const flowY=mix(copyTop,socialY,t)+(socialTop-copyTop)*bodyScale
   links.forEach((a,i)=>{
    const [left,up]=positions[i]
    a.style.clipPath=fade?'none':'inset(0 calc(100% - 25px) 0 0)'
    a.lastElementChild.style.opacity=1-range(t,.24,.58)
    a.lastElementChild.style.visibility=fade?'visible':'hidden'
    move(a,mix(left*bodyScale,i*39,fold)-left,mix(flowY+up-socialTop,socialY,fold)-up,mix(bodyScale,1,fold))
   })
   const away=range(t,.01,.37)
   decals.forEach((el,i)=>{
    const [x,y]=stickerLayout[i]
    el.style.opacity=1-away
    move(el,x,introY+y-away*24,1-away*.24,[13,-12,9][i]*(1+away))
   })
   photo.classList.toggle('docked',t>.12)
   const showChat=range(t,.38,1)
   works.style.opacity=range(t,0,.42)
   works.inert=t<.84
   chat.style.opacity=showChat
   chat.inert=showChat<.85
   move(works,distance*(1-t),0)
   move(chat,0,52*(1-showChat))
  }
  sync()
 }
 function paint(y){
  const phase=Math.min(dock,y)
  if(phase!==previous)paintIntro(phase)
  previous=phase
  // After the entrance, each pixel of document scroll moves the stack one pixel.
  const offset=Math.min(travel,Math.max(0,y-dock))
  rail.classList.toggle('atEnd',travel-offset<32)
  move(strip,0,-offset)
 }
 function sync(){
  if(native)return
  previous=undefined
  position=scene.classList.contains('closing-loop')?0:scrollY
  paint(position)
 }
 function draw(){
  if(!native&&!frame&&!home.hidden)frame=requestAnimationFrame(update)
 }
 function update(time){
  frame=0
  if(home.hidden)return
  const target=scene.classList.contains('closing-loop')?0:scrollY
  const delta=target-position
  const dt=Math.min(32,time-lastTime)
  lastTime=time
  const inIntro=position<dock||target<dock
  if(reduced.matches||!inIntro||Math.abs(delta)>dock*1.5||Math.abs(delta)<.5)position=target
  else{
   const pixels=Math.min(Math.abs(delta)*(1-Math.exp(-dt/102)),dock*dt/405)
   position+=Math.sign(delta)*pixels
   draw()
  }
  paint(position)
 }
 // The clipped stack has no scrollbar of its own. Keep tabbed links in view.
 rail.addEventListener('focusin',e=>{
  const item=e.target.closest('.projectSlide')
  if(native||!item||!e.target.matches(':focus-visible'))return
  // The browser may also scroll the document as part of focusing the link.
  // Align it after that default action, using the same framing as the first item.
  const link=e.target
  requestAnimationFrame(()=>{
   if(home.hidden||document.activeElement!==link)return
   const top=item.offsetTop-strip.firstElementChild.offsetTop
   window.scrollTo({top:dock+Math.min(top,travel),behavior:'instant'})
   sync()
  })
 })
 window.addEventListener('resize',measure)
 const observer=new ResizeObserver(measure)
 observer.observe(intro)
 observer.observe(rail)
 observer.observe(strip)
 reduced.addEventListener('change',measure)
 measure()
 document.fonts.ready.then(measure)
 return {draw,sync,get looping(){return scene.classList.contains('closing-loop')},get native(){return native},get dock(){return dock}}
}
