import {experience} from './about.js?v=phone2'
import {stories} from './pages.js?v=phone2'

// Local portfolio answers. No question is sent to a server or persisted.
function answer(question,projects){
 const text=question.toLowerCase().replace(/[’']/g,'')
 const key=text.replace(/[^a-z0-9]/g,'')
 if(/hotel|room service|smart lock/.test(text))return [experience[0][2],'#/about','My experience at Gopaddi']
 const topic=/restaurant|waiter|kitchen/.test(text)?'restaurant-os':/workspace|sprint|roadmap/.test(text)?'unified-workspace':null
 const project=Object.entries(projects).find(([id])=>key.includes(id.replaceAll('-','')))||Object.entries(projects).find(([id])=>id===topic)
 if(project){
  const [id,[title,desc]]=project
  return [stories[id]?.summary||desc,'#/work/'+id,'Explore '+title]
 }
 if(/contact|your email(?! marketing)|email address|reach|hire|hiring|available|availability|résumé|resume|\bcv\b|\brates?\b|pricing|can (i|we) work with/.test(text)){
  return ['For a project, a role or a copy of my résumé, send me a note with a few details about what you have in mind.','#/contact','Contact me']
 }
 if(/based|location|where.*(live|from|stay)|city|country|timezone|time zone/.test(text))return ['If you’d like to set up a call, send me a few times that work for you and include your time zone.','#/contact','Contact me']
 if(/sector|industr(y|ies)|verticals?|domains?/.test(text))return ['I’ve worked across travel, hospitality and events at Gopaddi, and in fintech at Payv3rse and KashBook. I’ve also designed tools for marketing teams and graphics for NexaScale’s tech community.','#work','See my work']
 if(/kashbook|cashbook/.test(key))return ['KashBook is one of the fintech clients I’ve freelanced for. My fintech work includes wallets and payments for KashBook and Payv3rse.','#/about','More about my experience']
 const job=experience.find(([company])=>key.includes(company.toLowerCase()))
 if(job)return [job[2],'#/about','My experience at '+job[0]]
 if(/where.*worked|past (jobs?|roles?|companies)|previous (jobs?|roles?|companies)/.test(text))return ['I’ve worked at '+experience.slice(0,-1).map(([company])=>company).join(', ')+' and '+experience.at(-1)[0]+'.','#/about','My experience']
 if(/gopad|go pad|current(ly)? (role|job|work)|where.*work|company|employer/.test(text))return [experience[0][2],'#work','See my work at Gopaddi']
 if(/freelanc|clients/.test(text))return ['I’ve freelanced for Kowaara, JB Farms and KashBook.','#/contact','Discuss a project']
 if(/school|studied|you study|educat|university|degree/.test(text))return ['I studied Computer Science at Babcock University.','#/about','More about my background']
 if(/typerift|tinygames|typography/.test(key))return ['I love typography and making tiny games. I built Type Rift to play with the rhythm of typing. Each keystroke adds a beat.','#/work/design-engineering-lab','Explore my games']
 if(/hobb|love|fun|interests/.test(text))return ['I love typography and making little games. I even built a typing game for this portfolio.','#/about','More about me']
 if(/graphic|poster|danfo|nexa/.test(text))return [stories.nexascale.summary,'#/work/nexascale','See the graphics']
 if(/tool|figma|cod(e|ing)|plugin|skills|process|engineer/.test(text))return ['I sketch workflows in Figma, then prototype interactions in code. I also build tools like CopyLint, a Figma plugin for catching UI copy issues.','#/work/copylint','View CopyLint']
 if(/payment|wallet|payverse|fintech/.test(text))return ['I’ve designed wallets and payments for Payv3rse and KashBook. At Payv3rse I also worked on cards and cross-border transfers.','#/work/payv3rse','View Payv3rse']
 if(/event|ticket/.test(text))return [stories['experience-os'].summary,'#/work/experience-os','View ExperienceOS']
 if(/experience|projects?|design|work|role|career|do you do/.test(text))return ['I’m a product designer at Gopaddi. I’ve designed wallets and payments for Payv3rse and KashBook, and I make graphics for NexaScale from time to time. Ask me about any of the projects on this page.','#/about','My experience']
 if(/who|name|esther|kemi|yourself|about you|^hi\b|^hey\b|hello/.test(text))return ['Hi, I’m Esther Omosehin Oluwakemi, a product designer and aspiring design engineer. What would you like to know about my work?']
 return ['I can answer questions about my projects, experience and background. For anything else, you can reach me directly.','#/contact','Send me a note']
}
export function setupChat(chat,projects){
 const log=chat.querySelector('.messages'),field=chat.querySelector('input'),clear=chat.querySelector('.askLabel button')
 clear.onclick=()=>{log.replaceChildren();clear.hidden=true;field.focus({preventScroll:true})}
 chat.querySelector('form').onsubmit=e=>{
  e.preventDefault()
  const value=field.value.trim()
  if(!value)return
  const question=document.createElement('div'),reply=document.createElement('div')
  question.className='question'
  question.textContent=value
  const [message,url,title]=answer(value,projects)
  reply.textContent=message
  if(url){
   const link=document.createElement('a')
   link.href=url
   link.textContent=title+' ↗'
   reply.append(link)
  }
  field.value=''
  clear.hidden=false
  log.append(question,reply)
  log.scrollTop=Math.min(log.scrollHeight-log.clientHeight,reply.offsetTop-log.firstElementChild.offsetTop)
  field.focus({preventScroll:true})
 }
}
