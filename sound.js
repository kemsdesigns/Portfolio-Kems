// Keep the context unlocked by the first gesture for the lifetime of the page.
// A mobile browser can interrupt it during a call or a switch to another app.
const AudioEngine=window.AudioContext||window.webkitAudioContext
let context,resuming
function engine(){
 if(!AudioEngine)return
 if(!context||context.state==='closed'){
  try{context=new AudioEngine({latencyHint:'interactive'})}catch{return}
  resuming=null
 }
 return context
}
export function prepareSound(event){
 if(document.hidden)return
 const audio=engine()
 if(!audio)return
 // A blocked resume can stay pending until a gesture. Retry inside that
 // gesture, but don't stack resume requests for every frame of a drag.
 if(audio.state!=='running'&&(!resuming||event)){
  const attempt=audio.resume().catch(()=>{})
  resuming=attempt
  attempt.then(()=>{if(resuming===attempt)resuming=null})
 }
 return audio
}
for(const event of ['pointerdown','pointerup','touchstart','touchend','keydown','click']){
 window.addEventListener(event,prepareSound,{passive:true,capture:true})
}
function restore(event){
 if(context&&context.state!=='running')prepareSound(event)
}
document.addEventListener('visibilitychange',restore)
window.addEventListener('focus',restore)
window.addEventListener('pageshow',restore)

const samples=new Map()
export function loadSample(name){
 if(!samples.has(name)){
  const sample=fetch(new URL('./assets/'+name+'.wav',import.meta.url))
   .then(r=>r.ok?r.arrayBuffer():null)
   .then(bytes=>bytes&&engine()?.decodeAudioData(bytes))
   .catch(()=>null)
  samples.set(name,sample)
  sample.then(buffer=>{if(!buffer)samples.delete(name)})
 }
 return samples.get(name)
}

// Allow a first tap to finish unlocking audio, without queuing old sounds
// if autoplay is blocked or an interrupted page comes back much later.
export async function playSample(sample,rate,volume,delay=0){
 const audio=prepareSound()
 if(!audio)return
 const deadline=performance.now()+160
 const buffer=typeof sample==='string'?await loadSample(sample):sample
 if(!buffer)return
 if(audio.state!=='running'&&navigator.userActivation?.hasBeenActive!==false)await resuming
 if(audio.state!=='running'||document.hidden||performance.now()>deadline)return
 const source=audio.createBufferSource(),level=audio.createGain()
 source.buffer=buffer
 source.playbackRate.value=rate
 level.gain.value=volume
 source.connect(level).connect(audio.destination)
 source.start(audio.currentTime+delay)
}
