// Each entry uses the original page artwork. Keep the longer Events OS
// capture scrollable in the viewer while showing its hero in the strip.
function page(title,description,src,options={}){
 return {title,description,category:'Landing pages',images:[src],sources:{},ratio:'8/5',...options}
}
export const landingPages=[
 page('Rally','An interactive tour of a revenue team','assets/rally.webp'),
 page('Koffi','Coffee blends and the story behind the brand','assets/landings/koffi.webp'),
 page('Soft Matter','A little wild, with an animated mascot','assets/motion/wild.webp',{
  video:'assets/motion/wild.mp4',ratio:'16/9',sources:{X:'https://x.com/kemsdesigns/status/2099924688029769751'}
 }),
 page('ProofPage','Seller profiles and verified work','assets/screens/proofpage.webp'),
 page('Gopaddi Unified','Stock and promotions for distributors','assets/landings/consumer-goods.webp'),
 page('Events OS','Event creation and ticket sales','public/case-studies/events-os/actual/landing-page.jpg',{fullPage:true,cover:'assets/landings/events.webp'}),
 page('Fleet','A connected view of fleet operations','assets/landings/fleet.webp')
]
