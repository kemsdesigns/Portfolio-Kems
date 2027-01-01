import {campaigns} from './nexa.js?v=nexa16'

// Dates on X are publication dates. Local studies use export dates.
function post(title,description,category,posted,id,files,background,otherSources={}){
 const images=files.split(' ').map(file=>'assets/explore/'+file)
 return {title,description,category,posted,images,background,sources:{X:'https://x.com/kemsdesigns/status/'+id,...otherSources}}
}
function motion(title,description,posted,file,background,sources={}){
 return {title,description,posted,category:'Motion',images:['assets/'+file+'.webp'],video:'assets/'+file+'.mp4',background,sources}
}

function demo(title,description,file,posted,id,background,pairedId){
 const url='https://x.com/kemsdesigns/status/'
 const sources=pairedId?{'Lumi on X':url+pairedId,'Starla on X':url+id}:{X:url+id}
 return {...motion(title,description,posted,'motion/'+file,background),sources}
}

function shot(title,description,category,posted,slug,background='#fff'){
 return {title,description,category,posted,images:['assets/explore/'+slug.split('-')[0]+'.webp'],background,
  sources:{Dribbble:'https://dribbble.com/shots/'+slug}}
}
// The recordings and their first frames share a basename with the lighter grid clips.
function walkthrough(title,description,slug,background){
 const clip=motion(title,description,'2027-01-01','landings/web-'+slug,background)
 return {...clip,category:'Web',previewRatio:'8/5'}
}
function landing(title,description,file,background){
 return {title,description,category:'Web',posted:'2027-01-01',images:['assets/'+file+'.webp'],
  previewRatio:'8/5',background,sources:{}}
}
export const artwork=[
 demo('Course bookshelf','Flip through a book on colour theory.','bookshelf','2026-12-25','2136529912618226168','#eeede8'),
 demo('Morning routine','Set an alarm and plan your morning.','morning','2026-12-16','2133273162318221361','#eff2f1'),
 demo('Sound controls','Mix beats with pads and a tape deck.','sound','2026-12-14','2132537396063613204','#efeee9'),
 demo('Lumi & Starla · AI auto-replies','Lumi texts friends. Starla handles work.','agents','2026-12-31','2138546876412490102','#fff','2138373361411445241'),
 walkthrough('Rally','Step inside the 3D office and follow a lead from the field to the sales team.','rally','#2771c8'),
 walkthrough('Workspace','Move through the pixel grid and zoom into a travel team’s dashboard.','workspace','#fff'),
 walkthrough('Expense management','Watch an expense request and receipt turn into a spending report.','budget','#fff'),
 walkthrough('Consumer goods','Follow a field rep’s photo from an empty shelf to the team at headquarters.','distribution','#9acdfc'),
 walkthrough('Events OS','Turn the pages of a photo album to meet the people behind each event.','events','#fff'),
 walkthrough('Gopaddi Unified','Switch between mail, calendars, files and accounts from a single dock.','unified','#fff'),
 motion('Scent Studio II','Light a candle and watch the room glow.','2026-12-20','Scent-Studio-II','#2c140f'),
 demo('Token swap','A burst of colour confirms the exchange.','swap','2026-12-17','2133634582943547581','#0d0d0e'),
 {...demo('Stay a little wild','A furry mascot brings a landing page to life.','wild','2026-09-15','2099924688029769751','#182523'),web:true},
 motion('Carry On','Pack your bag for a flight to Santorini.','2026-12-17','Carry-On-Blue','#f3f5f7'),
 motion('Drip','Hold to pour a drink. Let go to stop.','2026-12-19','Drip','#e5f2ff'),
 demo('Pickup location','Track your ride from pickup to drop-off.','pickup','2026-12-14','2132400512251392431','#ebecec'),
 demo('Bakery checkout','Watch discounts change the total.','cart','2026-11-21','2124201177642611007','#fff'),
 motion('After Five','Save a Lagos gig to your weekend plans.','2026-12-17','After-Five','#070707'),
 // Game previews use the creation dates of the original public repositories.
 ...[
  motion('Type Rift','Race the clock and track your typing speed and accuracy.','2026-04-29','motion/type-rift','#191c28',{'Play game':'https://typerift-six.vercel.app/','View code':'https://github.com/kemsdesigns/typerift'}),
  motion('Mood Drum','Tap a pattern on the grid to loop a beat.','2026-04-26','motion/mood-drum','#131118',{'Try Mood Drum':'https://mood-drum.vercel.app/'}),
  motion('Crane Flight','Guide a crane through neon gates.','2026-05-03','motion/crane-flight','#0a0816',{'View code':'https://github.com/kemsdesigns/crane-flight'}),
  {title:'Whack-a-Mole',description:'Beat the clock to unlock the next level.',posted:'2026-05-12',category:'Game',images:['assets/whack.webp'],background:'#cd803f',sources:{'Play game':'https://whack-a-mole-bay.vercel.app/'}},
 ].map(project=>({...project,previewRatio:'16/9',web:true})),
 landing('Koffi','An illustrated coffee shop for people who brew at home.','landings/koffi','#07563f'),
 landing('Fleet','A roadside billboard brings fuel, routes and maintenance together.','landings/fleet','#152347'),
 shot('Team chat','Share files and reply in threads.','Web','2026-03-06','27155532-Chat-UI-Web'),
 post('Illustrated sign-in','A portrait fills the screen as you sign in.','Mobile','2026-05-29','2060420911539404972','login1.jpg login2.jpg login3.jpg','#0e0e0e'),
 post('Scan to pay','Scan a code to send money.','Mobile','2026-09-01','2094857823070917040','scan1.jpg scan2.jpg scan3.jpg scan4.jpg','#f6f7fb'),
 post('Clinical dashboard','Review symptoms and track outbreaks.','Web','2026-05-13','2054632769901527300','clinic1.jpg clinic2.jpg clinic3.png clinic4.jpg','#fff'),
 post('Wallet themes','Four colour palettes for the same wallet.','Mobile','2026-04-30','2049768215874883813','variants2.jpg variants1.jpg variants4.jpg variants3.jpg','#14151a'),
 post('Wallet & transfers','Send money in different currencies.','Mobile','2025-09-21','1969849108824486371','tweet0.jpg tweet1.jpg tweet2.jpg cards1.jpg cards2.jpg cards3.jpg cards4.jpg','#f5f7f6',{
  'More on X':'https://x.com/kemsdesigns/status/1972020919435657322',
  Dribbble:'https://dribbble.com/shots/26764574-Fintech-application'
 }),
 post('App Store screenshots','See how researchers earn rewards.','Mobile','2025-11-15','1989747726389583993','store1.jpg','#f5f7fa'),
 shot('Spleet · Split expenses','See who owes what after a group expense.','Mobile','2025-07-30','26338857-Spleet-Finances-split-application','#f7f7f7'),
 shot('Crypto transfer','Check the fee before sending USDC.','Mobile','2025-07-05','26233557-Crypto-transfer','#f5f5f5'),
 landing('ProofPage','See how sellers can show buyers a track record of verified work.','screens/proofpage','#fff'),
 ...campaigns
]
