// Parts rendered from the same orthographic Blender camera. Coordinates are
// fractions of the image so hit testing and animation share one projection.
const layout={"keys": {"q": [0.254615, 0.607945], "w": [0.309145, 0.607945], "e": [0.363675, 0.607945], "r": [0.418205, 0.607945], "t": [0.472735, 0.607945], "y": [0.527265, 0.607945], "u": [0.581795, 0.607945], "i": [0.636325, 0.607945], "o": [0.690855, 0.607945], "p": [0.745385, 0.607945], "a": [0.28188, 0.671348], "s": [0.33641, 0.671348], "d": [0.39094, 0.671348], "f": [0.44547, 0.671348], "g": [0.5, 0.671348], "h": [0.55453, 0.671348], "j": [0.60906, 0.671348], "k": [0.66359, 0.671348], "l": [0.71812, 0.671348], "z": [0.33641, 0.734751], "x": [0.39094, 0.734751], "c": [0.44547, 0.734751], "v": [0.5, 0.734751], "b": [0.55453, 0.734751], "n": [0.60906, 0.734751], "m": [0.66359, 0.734751]}, "paper": [0.5, 0.222164], "guide": [0.5, 0.401587], "origin": [0.5, 0.732294], "unit": [0.584674, 0.732294]}
const keys=Object.entries(layout.keys)

async function layer(name){
 const img=new Image()
 img.fetchPriority='high'
 img.src='assets/letterpress/'+name+'.webp?v=phone2'
 try{await img.decode()}catch{
  img.src='assets/letterpress/'+name+'.png?v=candy2'
  await img.decode()
 }
 return img
}
export async function typewriter(canvas,reduced){
 const [body,carriage,caps]=await Promise.all(['base','carriage','keys'].map(layer))
 const ctx=canvas.getContext('2d')
 const label=canvas.parentElement.querySelector('.paperText')
 const pressed=new Map()
 const W=body.naturalWidth,H=body.naturalHeight
 let hammer=null
 let frame=0,advance=0,from=0,to=0,started=0,duration=0
 // Key faces sit a little above the centre of each stepped key.
 const buttons=keys.map(([key,[x,y]])=>({key,x:Math.round(x*W)-38,y:Math.round(y*H)-22}))
 // The metal arm pivots from the type basket to the ribbon, then rebounds.
 function strike(now){
  if(!hammer)return
  const p=(now-hammer.time)/160
  if(p>=1){hammer=null;return}
  const contact=Math.sin(Math.PI*Math.max(0,p)**.72)
  const a=contact*2.38
  const x=layout.guide[0]*W,y=layout.guide[1]*H
  const offset=hammer.side*(1-contact)
  const dx=offset*.72+7*contact,dy=76*Math.cos(a)-35*Math.sin(a)
  ctx.save()
  ctx.translate(x+offset-7,y+45)
  ctx.rotate(-Math.atan2(dx,dy))
  const reach=Math.hypot(dx,dy)
  const gleam=ctx.createLinearGradient(-6,0,6,0)
  ;['#20141a','#66535b','#fff3ea','#847780','#302932'].forEach((c,i)=>gleam.addColorStop(i/4,c))
  ctx.fillStyle=gleam
  ctx.fillRect(-4,0,8,reach)
  ctx.fillRect(-7,reach-9,14,15)
  ctx.restore()
 }
 function draw(now){
  frame=0
  const t=duration?Math.max(0,Math.min(1,(now-started)/duration)):1
  advance=from+(to-from)*(1-(1-t)**3)
  const fx=Math.round(advance)
  label.style.transform='translateX('+100*fx/W+'cqw)'
  ctx.clearRect(0,0,W,H)
  ctx.drawImage(body,0,0)
  ctx.drawImage(carriage,fx,0)
  strike(now)
  if(pressed.size){
   for(const {key,x,y} of buttons){
    const p=pressed.has(key)?Math.max(0,(now-pressed.get(key))/165):1
    const depth=Math.round(13*Math.sin(Math.PI*Math.min(1,p)**.7))
    ctx.drawImage(caps,x,y,76,66,x,y+depth,76,66)
    if(p>=1)pressed.delete(key)
   }
  }else ctx.drawImage(caps,0,0)
  if(!canvas.classList.contains('ready'))canvas.classList.add('ready')
  if(pressed.size||t<1)request()
 }
 function request(){if(!frame)frame=requestAnimationFrame(draw)}
 function move(target,ms){
  from=advance;to=target;started=performance.now();duration=ms
  request()
 }
 function size(){
  if(!canvas.clientWidth)return
  const ratio=Math.min(4,devicePixelRatio||1)
  canvas.width=Math.min(W,Math.round(canvas.clientWidth*ratio))
  canvas.height=Math.min(H,Math.round(canvas.clientHeight*ratio))
  ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0)
  ctx.imageSmoothingQuality='high'
  request()
 }
 canvas.addEventListener('contextlost',()=>canvas.classList.remove('ready'))
 canvas.addEventListener('contextrestored',size)
 new ResizeObserver(size).observe(canvas)
 size()
 return {
  letterAt(x,y){
   for(const [key,[u,v]] of keys)if(Math.hypot((x-u)/.026,(y-v)/.03)<1)return key
  },
  press(key){
   if(reduced.matches||!layout.keys[key])return
   hammer={time:performance.now(),side:(layout.keys[key][0]-.5)*260}
   pressed.set(key,hammer.time)
   move(Math.max(to-12,-66),95)
  },
  feed(){
   if(!reduced.matches)move(0,260)
  }
 }
}
