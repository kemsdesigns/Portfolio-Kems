// Offset each settled sticker from its own spot on the line. Keep the
// original drop transform intact so replay and resize can always restore it.
export function stickerPhysics(stage,line,reduced,sounds){
 const pieces=new Map(),moving=new Set()
 let drag,frame,lastTime,lastSound=0,previous
 const limit=(n,min,max)=>Math.max(min,Math.min(max,n))
 function paint(b){
  b.art.style.transform='translate3d('+b.x+'px,'+b.y+'px,0) '+b.rest+' rotate('+b.angle+'deg)'
 }
 function clear(){
  if(drag&&drag.b.art.hasPointerCapture(drag.id))drag.b.art.releasePointerCapture(drag.id)
  drag=previous=null
  cancelAnimationFrame(frame)
  frame=0
  for(const b of pieces.values()){
   b.art.classList.remove('loose','held')
   b.art.style.transform=b.rest
  }
  pieces.clear()
  moving.clear()
 }
 function attach(paths){
  if(pieces.size)return
  const floor=line.getBoundingClientRect()
  for(const path of paths){
   const {art,size,scale}=path
   const x=path.start+path.x-floor.left,r=size*scale*.5
   pieces.set(art,{art,rest:art.style.transform,left:r-x,right:floor.width-x-r,
    x:0,y:0,vx:0,vy:0,angle:0,spin:0})
   art.classList.add('loose')
  }
 }
 function throwPiece(b,vx,vy){
  b.vx=limit(vx,-1150,1150)
  b.vy=limit(vy,-Math.min(1150,innerHeight*1.22),850)
  b.spin=limit(b.vx*.9,-720,720)
  moving.add(b)
  if(!frame){
   lastTime=performance.now()
   frame=requestAnimationFrame(step)
  }
 }
 function step(time){
  const dt=limit((time-lastTime)/1000,0,.032)
  lastTime=time
  for(const b of moving){
   if(b===drag?.b)continue
   const resting=b.y===0&&b.vy===0
   if(resting){
    // A soft sideways spring tidies the row once the rebounds die out.
    b.vx+=(-105*b.x-18*b.vx)*dt
    b.angle*=Math.exp(-12*dt)
   }else{
    b.vy+=2650*dt
    b.vx*=Math.exp(-1.8*dt)
    b.y+=b.vy*dt
    b.angle=(b.angle+b.spin*dt+540)%360-180
    if(b.y>=0&&b.vy>=0){
     if(b.vy>340&&time-lastSound>95){
      sounds.playDrop(1.04+Math.min(.42,b.vy/2900),.32)
      lastSound=time
     }
     b.y=0
     b.vy=b.vy>135?-b.vy*.36:0
     b.vx*=.68
     b.spin*=-.48
    }
   }
   b.x+=b.vx*dt
   if(b.x<b.left||b.x>b.right){
    b.x=limit(b.x,b.left,b.right)
    b.vx*=-.52
    b.spin*=-.6
   }
   if(resting&&Math.abs(b.x)<.35&&Math.abs(b.vx)<3&&Math.abs(b.angle)<1){
    b.x=b.y=b.angle=b.vx=b.vy=0
    b.art.style.transform=b.rest
    moving.delete(b)
   }else paint(b)
  }
  frame=moving.size?requestAnimationFrame(step):0
 }
 const hit=e=>pieces.get(e.target.closest('.loose'))
 stage.addEventListener('pointerdown',e=>{
  const b=hit(e)
  if(!b||drag||e.button!==0)return
  sounds.prepareSound()
  moving.delete(b)
  b.art.setPointerCapture(e.pointerId)
  b.art.classList.add('held')
  drag={b,id:e.pointerId,x:e.clientX,y:e.clientY,dx:b.x,dy:b.y,time:e.timeStamp,vx:0,vy:0}
  previous=null
 })
 stage.addEventListener('pointermove',e=>{
  if(!pieces.size)return
  if(drag){
   if(e.pointerId!==drag.id)return
   const {b}=drag
   const x=limit(drag.dx+e.clientX-drag.x,b.left,b.right)
   const y=limit(drag.dy+e.clientY-drag.y,-innerHeight*.76,0)
   const dt=Math.max(8,e.timeStamp-drag.time)
   drag.vx=(x-b.x)*1000/dt
   drag.vy=(y-b.y)*1000/dt
   drag.time=e.timeStamp
   b.x=x;b.y=y;b.angle=limit(drag.vx*.022,-22,22)
   paint(b)
   return
  }
  if(e.pointerType!=='mouse'||e.buttons||reduced.matches)return
  const b=hit(e),last=previous
  previous={x:e.clientX,y:e.clientY,time:e.timeStamp}
  if(!b||moving.has(b)||!last||e.timeStamp-last.time>100)return
  const dt=Math.max(8,e.timeStamp-last.time)
  const vx=(e.clientX-last.x)*1000/dt,vy=(e.clientY-last.y)*1000/dt
  const speed=Math.hypot(vx,vy)
  if(speed>130)throwPiece(b,vx*.36,-Math.min(720,240+speed*.32))
 })
 function release(e){
  if(!drag||drag.id!==e.pointerId)return
  const {b,vx,vy,time}=drag
  drag=null
  b.art.classList.remove('held')
  if(reduced.matches){
   b.x=b.y=b.angle=0
   b.art.style.transform=b.rest
   return
  }
  const flick=e.type==='pointerup'&&e.timeStamp-time<95
  throwPiece(b,flick?vx:0,flick&&vy<0?vy:b.y===0?-440:0)
 }
 for(const event of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(event,release)
 return {attach,clear}
}
