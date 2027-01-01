import {withLogos} from './tools.js?v=press7'
import {decal} from './stickers.js?v=explore1'
import {signature} from './closing.js?v=phone2'

const companies={
 THOQ:['proofpage','proof.svg'],
 Klone:[null,'klone.svg'],
 Trakka:[null,'trakka.jpg'],
 Gopaddi:['unified-workspace','gopaddi.svg'],
 Payv3rse:['payv3rse','payv3rse.svg'],
 NexaScale:['nexascale','nexa.png']
}

export function companyLink(name,hero=false){
 const company=companies[name]
 if(!company)return name
 const [slug,logo]=company
 if(!slug)return `<span class="companyLink"><img class="${name.toLowerCase()}" src="assets/${logo}" alt="">${name}</span>`
 const attr=hero?'data-hero="'+name.toLowerCase()+'"':'class="companyLink"'
 return `<a href="#/work/${slug}" ${attr}><img class="${name==='NexaScale'?'nx':name.toLowerCase()}" src="assets/${logo}" alt="">${name}</a>`
}

export const experience=[
 ['Gopaddi','Product Designer','I design the tools hotel teams use to assign rooms, restaurant staff use to manage orders and event organisers use to sell tickets and check guests in. I built interfaces for planning campaigns and tracking team projects, along with a design system in Figma for nine designers.'],
 ['Payv3rse','Product Designer','I design mobile wallets, cards and cross-border transfers. I worked through what happens when a quote expires mid-payment, then checked both themes across 354 frames as I moved over 32,000 uses of colour to semantic variables.'],
 ['THOQ','Product Designer','I designed how buyers check a seller’s identity and past work before booking. I also worked on community voting, planning outings with friends and discovering people nearby. For one of those products, I reviewed 82 screens for consistency in typography and copy.'],
 ['NexaScale','Product & Graphic Designer','I work on product and visual design for a community of people building careers in tech. I’ve made graphics for the resource library, fellowship announcements and member spotlights, and turned conversations on a Lagos danfo into a carousel explaining tech terms.'],
 ['Klone','Product Designer & Design Lead','I designed both sides of a service booking, from a customer searching with a photo to a vendor confirming a payment. As design lead, I reviewed work with junior designers and helped the team decide which stakeholder feedback to act on.'],
 ['Trakka','Product Design Intern → Product Designer','I researched and prototyped web and mobile payment flows. I worked with developers on the details of a transaction, from the information someone has to enter to the status they see afterwards and how they recover from an error.']
]

const skills=[
 ['Product strategy','I map out who needs the product, what the business needs from it and which decisions have to come first. For hotel events, that meant prioritising room layouts, guest lists and menus, then working through the rules for budget approvals.',['folder','starburst']],
 ['User research','I run interviews, surveys and usability tests, compare competing products and turn recurring patterns into journey maps. I use those maps to spot where someone loses information or has to ask a colleague for help.',['inspect','smile']],
 ['Interaction design','I sketch the steps in a task, organise the navigation and build responsive prototypes. I work through keyboard access, loading, empty states and errors alongside the main flow.',['ink','spark']],
 ['Design systems','In Figma, I build components with variants, auto layout and variables for colour and spacing. I document how they behave across themes and screen sizes so designers and engineers can use the same rules.',['lilac','folder']],
 ['Design engineering','I prototype interactions in code to get the timing right. I use Codex and Claude to try different approaches, then test how each one feels with a mouse, a keyboard and touch. I also build plugins for Figma with Preact.',['brackets','spark']],
 ['Web development','I build responsive interfaces with HTML, CSS, JavaScript, React and TypeScript. I use Chrome to check layouts and debug interactions, and Git to track changes.',['brackets','key']],
 ['Mobile development','I use Flutter and Dart to build mobile prototypes and Firebase to connect them to data. I check how forms respond to the keyboard and how layouts hold up on smaller phones.',['ink','love']],
 ['Visual design & motion','I work with type, illustration and layout across product screens, campaign graphics and brand identities. I also use code and sound to explore how a key press, a drag or a button should feel.',['petal','starburst']],
 ['Design leadership','I run critiques, mentor junior designers and review work against the brief. I work with developers to compare the build with the design, document gaps and check fixes across screen sizes.',['smile','admit']]
]
export function about(icon){
 return `<div class="bio">
  <div>
   <div class="lead"><h1>Hi, I’m <em>Esther.</em></h1></div>
   <p>I’m Esther Omosehin Oluwakemi, a product designer at ${companyLink('Gopaddi')} and an aspiring design engineer.</p>
   <p>I design for travel, hospitality and events. My work ranges from helping a hotel receptionist assign a room to giving an event organiser a way to <a href="#/work/experience-os" class="under">check tickets at the door</a>.</p>
   <p>In fintech, I’ve designed mobile wallets and payments for ${companyLink('Payv3rse')} and KashBook. For cross-border transfers, I worked out how to show senders what changed when a rate expired before they confirmed a payment.</p>
   <p>I studied Computer Science at Babcock University. I still like building things I can play with. In <a href="#/work/design-engineering-lab" class="under">Crane Flight</a>, I kept adjusting how slowly the paper crane fell until it felt light.</p>
   <p>I also built <a href="#/work/copylint" class="under">CopyLint</a>, a ${withLogos('Figma')} plugin, after spotting “Delete” and “Remove” used for the same action across our designs.</p>
   <h3>What I’m looking for</h3><p>I’d love to work with teams where I can follow a product from the first conversation to the finished interface, designing and writing code along the way.</p>
   <h3>Things I love</h3><p>Typography, making tiny games and finding just the right rhythm for an interaction.</p>
  </div>
  <div class="print"><img src="assets/grid/study-kemi.webp" data-original="assets/kemi.jpeg" alt="Esther Omosehin Oluwakemi"></div>
 </div>
 <section aria-labelledby="experienceTitle"><h2 id="experienceTitle">Experience</h2>
  ${experience.map(([company,role,description])=>`<div class="job"><h3>${companyLink(company)}</h3><div><strong>${role}</strong><p>${withLogos(description)}</p></div></div>`).join('')}
 </section>
 <section class="job education"><h2>Education</h2><div><strong>Babcock University</strong><p>BSc Computer Science, First Class Honours<br>CGPA 4.72/5.00</p></div></section>
 <section class="expertise" aria-labelledby="skillsTitle"><h2 id="skillsTitle">Skills</h2>
  <div>${skills.map(([title,description,stickers],i)=>`<div><h3>${title}<span class="skillArt" aria-hidden="true">${stickers.map(kind=>decal(kind,'skill-'+i)).join('')}</span></h3><p>${withLogos(description)}</p></div>`).join('')}</div>
 </section>
 <a href="#/contact" class="pill dark talkButton">Let’s talk ${icon('arrow')}</a>
 <footer id="aboutContact" tabindex="-1" aria-label="Kems Designs">
  ${signature}
 </footer>`
}
