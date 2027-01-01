import {withLogos} from './tools.js'
const email='estheromosehin05@gmail.com'
const xProfile='https://x.com/kemsdesigns'
const mail='mailto:'+email+'?subject=Hello%20Esther'
const portrait='<img class="contactPortrait" alt="" src="assets/kemi-small.jpeg">'
const social=name=>`<svg aria-hidden="true" class="contactLogo"><use href="assets/social.svg?v=solidX#${name}"/></svg>`
const envelope='<svg aria-hidden="true" viewBox="0 0 32 26"><rect x="1" y="2" width="30" height="22" rx="4" fill="currentColor" stroke="none"/><path d="M1 5 16 15 31 5" stroke="var(--seal)" stroke-width="2.4"/></svg>'
const gamepad='<svg aria-hidden="true" viewBox="0 0 32 32"><path d="M9 7h14c4 0 5 6 6 15 .4 4-3.4 5-6 2l-3-4h-8l-3 4c-2.6 3-6.4 2-6-2C4 13 5 7 9 7Z"/><path d="M8 14h6m-3-3v6"/><g fill="currentColor" stroke="none"><circle cx="20" cy="15" r="1.4"/><circle cx="23.5" cy="12" r="1.4"/></g></svg>'

export function contactCards(icon){
 const action=label=>`<span class="contactAction">${label} ${icon('arrow')}</span>`
 const profile=label=>`<span class="contactIdentity">${portrait}<span>${label}<span>@kemsdesigns</span></span></span>`
 return `<div class="ways">
   <a class="contactCard emailCard" href="${mail}" aria-label="Email me">
    <span class="cardHead"><span class="contactIdentity"><span>Esther Omosehin<span>Email</span></span></span><span class="appMark">${envelope}</span></span>
    <span class="mailPaper"><span><b>To</b> ${email}</span><span>Hello Esther</span><span class="draftPreview">Say hello</span></span>
    ${action('Email me')}
   </a>
   <a class="contactCard xCard" href="${xProfile}" target="_blank" rel="noopener" aria-label="DM me on X">
    <span class="cardHead">${profile('X')}<span class="appMark">${social('x')}</span></span>
    <span class="profileBio">I design products at <span class="inlineTool"><img alt="" src="assets/gopaddi.svg">Gopaddi</span>. I also make ${withLogos('Figma')} plugins and tiny games.</span>
    ${action('DM me')}
   </a>
   <a class="contactCard instagramCard" href="https://www.instagram.com/kemsdesigns/" target="_blank" rel="noopener" aria-label="Instagram">
    <span class="cardHead">${profile('Instagram')}<span class="appMark">${social('instagram')}</span></span>
    <span class="photoRow" aria-hidden="true">
     <span><img src="assets/grid/explore-login1.webp" alt=""></span>
     <span><img src="assets/grid/Scent-Studio-II.webp" alt=""></span>
     <span><img src="assets/grid/Carry-On-Blue.webp" alt=""></span>
    </span>
    ${action('Instagram')}
   </a>
   <a class="contactCard playCard" href="#play" aria-label="Let’s play the typing game">
    <span class="cardHead"><span class="contactIdentity"><span>No typos allowed<span>Typing game</span></span></span><span class="appMark">${gamepad}</span></span>
    <span class="playPreview"><img src="assets/grid/study-typewriter.webp" loading="lazy" alt=""></span>
    ${action('Let’s play')}
   </a>
  </div>`
}

export function contact(icon){
 return `<div class="inbox">
  <h1>Contact Esther</h1>
  <section class="thread" aria-label="Write to Esther">
   <div class="contactMessages" role="log" aria-label="Conversation">
    <div class="incoming">${portrait}<div><span>Esther</span><div class="message">Have a project in mind, or just want to say hi?</div></div></div>
    <button type="button" class="message outgoing opener">Let’s chat 👋</button>
   </div>
   <form class="composer">
    <a aria-label="Email Esther" href="${mail}">${envelope}</a>
    <a aria-label="Esther on X" href="${xProfile}" target="_blank" rel="noopener">${social('x')}</a>
    <div class="entry"><textarea rows="1" maxlength="1600" aria-label="Message for Esther" placeholder="Message"></textarea>
     <button type="submit" aria-label="Continue" disabled>${icon('arrow')}</button></div>
   </form>
  </section>
  ${contactCards(icon)}
 </div>`
}

// Keep the conversation local. Only the visitor's mail app can send the draft.
export function setupContact(page){
 const find=selector=>page.querySelector(selector)
 const form=find('.composer'),field=find('textarea'),send=find('.entry button')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const log=find('.contactMessages'),opener=find('.opener'),preview=find('.draftPreview')
 let step='start',name='',message=''
 function update(){
  const value=field.value.trim()
  send.disabled=!value
  field.style.height='auto'
  field.style.height=field.scrollHeight+'px'
  const body=step==='name'||step==='draft'?message:value
  preview.textContent=body||'Say hello'
  find('.emailCard').href=mail+'&body='+encodeURIComponent([body,name].filter(Boolean).join('\n\n'))
 }
 function reply(value,question){
  const answer=document.createElement('div')
  answer.className='message outgoing'
  answer.textContent=value
  const prompt=log.firstElementChild.cloneNode(true)
  prompt.querySelector('.message').textContent=question
  log.append(answer,prompt)
  field.value=''
  field.placeholder=step==='name'?'Your name':'Your message'
  field.maxLength=step==='name'?80:1600
  if(step!=='draft')field.focus({preventScroll:true})
  update()
  log.scrollTo({top:log.scrollHeight,behavior:reduced.matches?'instant':'smooth'})
 }
 function finish(){
  form.hidden=true
  const actions=document.createElement('div')
  actions.className='draftActions'
  actions.innerHTML='<button type="button">Edit message</button><a class="message outgoing">Open email draft ↗</a>'
  actions.querySelector('a').href=find('.emailCard').href
  actions.querySelector('button').onclick=()=>{
   step='message'
   actions.remove()
   form.hidden=false
   field.maxLength=1600
   field.placeholder='Your message'
   field.value=message
   update()
   field.focus()
  }
  find('.thread').append(actions)
  actions.querySelector('a').focus({preventScroll:true})
 }
 opener.onclick=()=>{
  const greeting=opener.textContent
  opener.remove()
  message=field.value.trim()
  step='name'
  reply(message||greeting,'What’s your name?')
 }
 field.oninput=update
 field.onkeydown=e=>{
  if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();if(!send.disabled)form.requestSubmit()}
 }
 form.onsubmit=e=>{
  e.preventDefault()
  const value=field.value.trim()
  if(!value)return
  if(step==='start'){opener.click();return}
  if(step==='name'){
   name=value
   if(!message){
    step='message'
    reply(name,'Nice to meet you! What would you like to talk about?')
    return
   }
  }else message=value
  step='draft'
  reply(value,'Your draft is ready. Open it in your email app to review and send.')
  finish()
 }
}
