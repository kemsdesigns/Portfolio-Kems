export function encore(stage,reduce){
 const canvas=stage.querySelector('canvas')
 const photo=stage.querySelector('.returnPhoto')
 let returning=false
 function home(){
  if(returning||reduce.matches||stage.closest('[hidden]'))return
  returning=true
  history.replaceState(null,'','#/')
  window.scrollTo({top:0,behavior:'instant'})
  document.querySelector('#hello .snapshot').focus({preventScroll:true})
  document.querySelector('#hello').animate([{opacity:.15},{opacity:1}],{duration:540})
  setTimeout(()=>returning=false,700)
 }
 let ready=false,frame=0,active=false,render,position,lastTime
 const phone=matchMedia('(max-width:700px)')
 const lazy=new IntersectionObserver(([e])=>{
  active=e.isIntersecting
  if(!active)position=undefined
  if(active&&!ready){
   ready=true
   fallback()
   if(!reduce.matches)init().catch(fallback)
  }
  request()
 },{rootMargin:'1800px 0px'})
 lazy.observe(stage)
 new ResizeObserver(request).observe(canvas)
 canvas.addEventListener('webglcontextlost',fallback)
 function request(){
  if(!active||!render||frame)return
  frame=requestAnimationFrame(time=>{
   frame=0
   const r=stage.getBoundingClientRect()
   const top=parseFloat(getComputedStyle(canvas.parentElement).top)
   const travel=r.height-(innerHeight-top)
   const p=reduce.matches ? .105 : Math.min(1,Math.max(0,(top-r.top)/Math.max(1,travel)))
   // Smooth stepped mouse wheels without keeping a continuous render loop.
   const dt=Math.min(100,time-lastTime)
   lastTime=time
   const delta=p-position
   if(position==null||reduce.matches||Math.abs(delta)<.00004||(!phone.matches&&Math.abs(delta)>.32))position=p
   else{
    // Keep a fast upward swipe from jumping straight past the portrait.
    const step=delta*(1-Math.exp(-dt/54))
    position+=phone.matches?Math.min(step,dt/640):step
   }
   const reveal=Math.min(1,Math.max(0,(position-.76)/.204))
   photo.style.opacity=reduce.matches?1:Math.min(1,reveal*7)
   photo.style.transform='translate(-50%,-50%) scale('+(reduce.matches?.65:.05+.95*reveal*reveal)+')'
   photo.inert=!reduce.matches&&reveal<.06
   render(position)
   if(p>=.999&&position>.994&&!document.hidden){home();return}
   if(position!==p)request()
  })
 }
 // Use the actual tunnel as a scrollable fallback while the texture arrives
 // and on devices where WebGL is unavailable or loses its context.
 function fallback(){
  canvas.style.background='url(assets/tunnel-still.webp) center/cover'
  render=p=>{
   canvas.style.transform='scale('+(1+p*.95+p*p*1.45)+') rotate('+(p*18)+'deg)'
   canvas.style.opacity=1-Math.min(1,Math.max(0,(p-.8)/.17))
  }
  request()
 }
 async function init(){
  // Pack all 36 designs in one 2048px WebP with six 341px tiles per row.
  const atlas=new Image()
  atlas.fetchPriority='high'
  atlas.src='assets/tunnel-atlas.webp'
  await atlas.decode()
  const gl=canvas.getContext('webgl',{antialias:false,alpha:false})
  if(!gl)return
  const program=gl.createProgram()
  function shader(type,src){
   const s=gl.createShader(type)
   gl.shaderSource(s,src);gl.compileShader(s)
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
   gl.attachShader(program,s)
  }

  // Arc length follows the sheet from the outer table across a rounded
  // quarter-circle lip and into the curved shaft. UV spacing scales with
  // circumference so individual prints shrink as they curl into the mouth.
  const columns=18,segments=columns*8,vertices=[],indices=[]
  let row=0,v=0,previousRadius,previousS
  function ring(s){
   const angle=Math.min(Math.PI/2,Math.max(0,s/2))
   const radius=3-2*Math.sin(angle)-Math.min(0,s)
   const y=2*Math.cos(angle)-2-Math.max(0,s-Math.PI)
   if(row)v+=(s-previousS)*columns*1.32/(Math.PI*(radius+previousRadius))
   previousRadius=radius;previousS=s
   for(let i=0;i<=segments;i++){
    const a=i/segments*2*Math.PI
    vertices.push(radius*Math.sin(a),y,-radius*Math.cos(a),i/8,v)
    if(row&&i){
     const n=row*(segments+1)+i,m=n-segments-1
     indices.push(m-1,m,n,n,n-1,m-1)
    }
   }
   row++
  }
  for(let i=48;i>0;i--)ring(-3*(Math.exp(i/24)-1))
  for(let i=0;i<=88;i++)ring(Math.PI*i/88)
  for(let i=1;i<=180;i++)ring(Math.PI+i*.1)
  shader(gl.VERTEX_SHADER,`
   attribute vec3 point;
   attribute vec2 coord;
   uniform float progress,aspect;
   varying vec2 uv;
   varying float range;
   vec2 bend(float y){
    float t=max(0.,-y-2.);
    return vec2(.98*(cos(.31*t)-1.),.52*(1.-cos(.42*t)));
   }
   void main(){
    float p=progress;
    float dive=smoothstep(.25,1.,p);
    float fly=smoothstep(-.13,.37,p);
    float drop=smoothstep(.02,.43,p);
    // On tall screens, approach from above and keep the vanishing point in view.
    float portrait=1.-smoothstep(.68,1.05,aspect);
    fly=mix(fly,.84+.16*fly,portrait);
    drop=mix(drop,.26+.74*drop,portrait);
    float y=2.85-drop*3.45-dive*17.9;
    float z=4.65*(1.-fly);
    vec3 pos=point;
    float turn=(1.-smoothstep(.65,.83,p))*(1.-.8*portrait);
    pos.xz+=bend(pos.y)*turn;
    pos-=vec3(0.,y,z);
    pos.xz-=bend(y)*turn;
    float pitch=mix(.42,1.5707963,fly);
    float d=-pos.z*cos(pitch)-pos.y*sin(pitch);
    vec2 xy=vec2(pos.x,pos.y*cos(pitch)-pos.z*sin(pitch));
    float roll=drop*.38+dive*1.8;
    xy=mat2(cos(roll),sin(roll),-sin(roll),cos(roll))*xy;
    float focal=mix(1.72,1.28,drop)*min(1.,sqrt(aspect/.96));
    focal=mix(focal,aspect*mix(1.83,1.46,drop),portrait);
    gl_Position=vec4(xy*vec2(focal/aspect,focal),1.003*d-.1,d);
    range=d;
    uv=coord*(aspect<.8 ? 12./18. : 1.)-vec2(0.,smoothstep(0.,.42,p)*2.6);
   }`)
  shader(gl.FRAGMENT_SHADER,`
   precision highp float;
   varying vec2 uv;
   varying float range;
   uniform sampler2D atlas;
   uniform vec3 paper;
   uniform float progress;
   void main(){
    vec2 tile=floor(uv);
    float n=mod(tile.x*7.+tile.y*11.+floor(tile.y/3.)*6.,36.);
    vec2 st=fract(uv);
    vec2 tex=(vec2(mod(n,6.),floor(n/6.))+.016+.968*st)*vec2(341./2048.);
    vec3 col=texture2D(atlas,tex).rgb;
    vec2 edge=min(st,1.-st);
    float seam=smoothstep(0.,.004,min(edge.x,edge.y));
    float fog=max(smoothstep(6.3,12.,range),smoothstep(.855,.978,progress));
    gl_FragColor=vec4(mix(col*(.84+.16*seam),paper,fog),1.);
   }`)
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))return
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW)
  for(const [name,size,offset] of [['point',3,0],['coord',2,12]]){
   const loc=gl.getAttribLocation(program,name)
   gl.enableVertexAttribArray(loc)
   gl.vertexAttribPointer(loc,size,gl.FLOAT,false,20,offset)
  }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer())
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW)
  gl.enable(gl.DEPTH_TEST)
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas)
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
  const paper=gl.getUniformLocation(program,'paper')
  new MutationObserver(request).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})
  for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)
  const progress=gl.getUniformLocation(program,'progress'),aspect=gl.getUniformLocation(program,'aspect')
  canvas.style.background=canvas.style.opacity=canvas.style.transform=''
  render=p=>{
   const d=Math.min(canvas.clientWidth<700?2:1.6,devicePixelRatio),w=Math.round(canvas.clientWidth*d),h=Math.round(canvas.clientHeight*d)
   if(!w||!h)return
   if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}
   gl.uniform1f(progress,p);gl.uniform1f(aspect,w/h)
   const bg=document.documentElement.dataset.theme==='dark'?[.036,.036,.032]:[1,.996,.98]
   gl.uniform3fv(paper,bg)
   gl.clearColor(...bg,1)
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
   gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0)
  }
  request()
 }
 return request
}
