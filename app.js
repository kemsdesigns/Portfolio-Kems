import {divider} from './divider.js?v=loops1'
import {closing,setupClosing} from './closing.js?v=phone2'
import {setupSections} from './sections.js?v=loop11'
import {setupGallery} from './gallery.js?v=web1'
import {interlude,setupReading,setupServiceDrop} from './interlude.js?v=loop11'
import {encore} from './encore.js?v=loop11'
import {companyLink} from './about.js?v=phone2'
import {render,projects,stories,disposeChapters} from './pages.js?v=phone2'
const $=s=>document.querySelector(s)
const paths={arrow:'M5 19 19 5M5 5h14v14',right:'M3 12h18m-7-7 7 7-7 7',menu:'M3 8h18M3 16h18',down:'M12 3v18m-7-7 7 7 7-7',download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',pause:'M8 5v14m8-14v14',play:'M6 4v16l13-8z'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon))
const landing=$('#landing'),page=$('#page'),menu=$('#menu'),box=$('#lightbox')
const sectionLinks=[...document.querySelectorAll('nav a,.contact')]
import {stickers} from './stickers.js?v=explore1'
import {splitView} from './split.js?v=loop11'
import {setupChat} from './ask.js?v=phone2'
import {projectStrip,setupCoverMotion} from './work.js?v=phone2'

const reduced=matchMedia('(prefers-reduced-motion: reduce)')
// Retry interrupted local or network transfers without blocking the rest of the page.
document.addEventListener('error',e=>{
 const image=e.target
 if(!(image instanceof HTMLImageElement))return
 if(image.dataset.original&&image.getAttribute('src')!==image.dataset.original){
  image.src=image.dataset.original
  return
 }
 const count=Number(image.dataset.attempt||0)
 if(count>=2)return
 image.dataset.attempt=count+1
 setTimeout(()=>{if(image.isConnected)image.src=image.src},300*(count+1))
},true)
landing.innerHTML=`

<div id="journey">
 <div class="pinboard">
 ${divider('introLine')}
<section id="hello">
 <div class="portrait">
  <svg class="tether" viewBox="0 -32 100 64" preserveAspectRatio="none" aria-hidden="true">
   <path fill="#f85696" d="M0 -10 Q58 -1 100 -28 V28 Q58 1 0 10Z"/>
   <path fill="#ffafcd" d="M0 -8 Q58 1 100 -26 V-18 Q58 2 0 -4Z"/>
  </svg>
  <img class="pullMark" src="blossom.svg" alt="">
  <button class="snapshot" aria-label="Drag my photo or click to enlarge"><i class="portraitPrint"><img draggable="false" src="assets/kemi-small.jpeg" alt="Esther Omosehin Oluwakemi"></i>
   <svg class="pullRays" viewBox="0 0 42 40" aria-hidden="true"><path d="M5 18 9 4M15 22 30 10M20 32 38 31" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>
  </button>
  <span aria-hidden="true">Pull me ↙</span>
 </div>
 <h1>Esther Omosehin Oluwakemi</h1>
 <div class="role">Product Designer &amp; Design Engineer</div>
 <div class="introCopy">
 <p>I’m a product designer at ${companyLink('Gopaddi',true)}, where I work across travel, hospitality and events. My fintech work includes mobile wallets and payment flows for ${companyLink('Payv3rse',true)} and KashBook.</p>
 <p>I love typography and making tiny games. I put the two together in <a href="#/work/design-engineering-lab">Type Rift</a>, a game I built where every key you press adds a beat.</p>
 <p>I’ve also freelanced for Kowaara and JB&nbsp;Farms. From time to time, I design graphics for ${companyLink('NexaScale',true)}.</p>
 </div>
 <div class="elsewhere">${[['Twitter','https://x.com/kemsdesigns','x'],['GitHub','https://github.com/kemsdesigns'],['LinkedIn','https://www.linkedin.com/in/kemsdesigns/'],['Instagram','https://www.instagram.com/kemsdesigns/'],['Pinterest','https://www.pinterest.com/kemsdesigns/']].map(([name,url,logo=name.toLowerCase()])=>`<a aria-label="${name}" href="${url}" target="_blank" rel="noopener"><svg class="socialLogo" aria-hidden="true"><use href="assets/social.svg?v=solidX#${logo}"/></svg><span>${name} ${icon('arrow')}</span></a>`).join('')}</div>
</section>

 ${stickers}
 <div class="ask" inert>
  <div class="askLabel"><label for="question">Ask about me</label><button hidden aria-label="Clear conversation">Clear</button></div>
  <div class="messages" role="log" aria-label="Conversation"></div>
  <form><input id="question" type="text" aria-label="Ask about me" placeholder="Type a message…" autocomplete="off" required maxlength="400">
   <button type="submit" aria-label="Send question"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3.7 21 12 3 20.3 5 12Z" fill="currentColor"/><path d="M4 12h8" stroke="#db3276"/></svg></button>
  </form>
 </div>
 <section class="works" aria-label="Projects" inert>
  <div class="rail">${projectStrip(projects,stories,icon)}</div>
 </section>
 </div>
</div>
${interlude(icon)}
${closing()}
<div id="after"><div class="endFrame"><canvas aria-label="A tunnel of Esther’s designs"></canvas><a href="#/" aria-label="Return to the top" class="returnPhoto"></a></div></div>
`
import {interactions} from './motion.js?v=phone2'
const split=splitView(landing,reduced)
const refreshEncore=encore($('#after'),reduced,split)
setupCoverMotion(landing)
const sounds=interactions(landing,box,reduced)
setupReading($('#why'),reduced,sounds)
setupServiceDrop($('#services'),reduced,sounds)
const selectGallery=setupGallery($('#explorations'),reduced)
setupClosing(landing,reduced)
const sections=setupSections(landing,split)
setupChat($('.ask'),projects)
box.querySelector('button').onclick=()=>box.close()
box.onclick=e=>{if(e.target===box)box.close()}
box.onclose=()=>box.querySelector('div').replaceChildren()
function toggleNav(v){menu.setAttribute('aria-expanded',v);$('#nav').classList.toggle('open',v)}
menu.onclick=()=>toggleNav(menu.getAttribute('aria-expanded')==='false')
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))toggleNav(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleNav(false)})
const titles={work:'Work',about:'About me',contact:'Contact',playground:'Playground'}
function active(key){
 for(const a of sectionLinks){
  if(a.hash===(key==='hello'?'#/':key==='work'?'#work':'#/'+key))a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
 }
}
function track(){
 if(landing.hidden)return
 split.draw()
 sections.track()
 active(!split.looping&&scrollY>=split.dock*.7?'work':'hello')
 refreshEncore()
}
window.addEventListener('scroll',track,{passive:true})
window.addEventListener('resize',track)
reduced.onchange=track
function route(initial=false){
 const hash=({'#/work':'#work','#contact':'#/contact','#/resume':'#/contact'})[location.hash]||location.hash
 if(hash==='#content'){$('#content').focus();return}
 if(box.open)box.close()
 $('.artViewer[open]')?.close()
 const [,id,slug]=hash.split('/')
 const inside=Object.hasOwn(titles,id),wasInside=landing.hidden
 disposeChapters()
 landing.hidden=inside;page.hidden=!inside;page.replaceChildren()
 document.body.classList.toggle('inside',inside)
 document.title=inside?titles[id]+' · Kems Designs':'Esther Omosehin Oluwakemi · Product Designer & Design Engineer'
 if(inside){
  document.documentElement.style.setProperty('--progress',0)
  active(id);render(page,id,slug,icon);window.scrollTo(0,0)
  $('#content').focus({preventScroll:true})
 }else{
  const key=hash.startsWith('#explorations/')?'explorations':hash.slice(1)
  if(key==='explorations')selectGallery(id)
  window.dispatchEvent(new Event('resize'))
  const top=sections.top(key)
  if(wasInside&&history.state?.fromHome!=null)window.scrollTo(0,history.state.fromHome)
  else window.scrollTo({top,behavior:initial||wasInside||reduced.matches?'instant':'smooth'})
  if(initial||wasInside)split.sync()
  track()
 }
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return
 if(!landing.hidden&&a.hash.startsWith('#/')&&a.hash!=='#/'){
  history.replaceState({fromHome:window.scrollY},'',location.href)
 }
 if(!a.matches('.sectionIndex a')&&!['#/','#work'].includes(a.hash))return
 e.preventDefault()
 if(location.hash!==a.hash)history.pushState(null,'',a.hash)
 if(landing.hidden)transition(true);else route()
})
history.scrollRestoration='manual'
window.onhashchange=()=>transition(true)
function transition(back){
 route(back)
 if(!reduced.matches){
  const entering=landing.hidden?page:landing.querySelector('.pinboard')
  entering.animate([{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}],
   {duration:310,easing:'cubic-bezier(.22,.68,.24,1)'})
 }
}
route(true)
window.dispatchEvent(new Event('portfolio-ready'))

// A late font swap can change the combined height of the project summaries.
if(location.hash.startsWith('#explorations/')||location.hash.startsWith('#cover-')||['#why','#explorations','#graphics','#services','#kind-words','#dream-teams','#play','#encore'].includes(location.hash)){
 const at=scrollY,hash=location.hash
 document.fonts.ready.then(()=>{
  if(location.hash===hash&&Math.abs(at-scrollY)<2)route(true)
 })
}
