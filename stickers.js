// Die-cut paper, a coloured bevel and a screen-printed gloss layer.
export function print(name,shape,front,edge,detail){
 const id='decal-'+name
 return `<svg aria-hidden="true" class="decal ${name}" viewBox="0 0 120 120">
  <defs>
   <path id="${id}" d="${shape}"/>
   <clipPath id="${id}-clip"><use href="#${id}"/></clipPath>
   <pattern id="${id}-dots" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(24)">
    <circle cx="1" cy="1" r=".85" fill="#360324" opacity=".19"/>
   </pattern>
  </defs>
  <g stroke-linejoin="round">
   <g fill="white" stroke="white" stroke-width="12">
    <use href="#${id}" x="-5" y="6"/><use href="#${id}"/>
   </g>
   ${Array.from({length:7},(_,i)=>`<use href="#${id}" fill="${edge}" x="${(i-6)*.85}" y="${6-i}"/>`).join('')}
   <use href="#${id}" fill="${front}"/>
   <g clip-path="url(#${id}-clip)">
    ${detail}
    <path fill="white" opacity=".3" d="M-25 124 48 -5h27L2 124ZM12 124 85 -5h8L20 124Z"/>
    <path fill="url(#${id}-dots)" d="M0 0h120v120H0z"/>
    <use href="#${id}" stroke="#fff" stroke-width="3.4" fill="none" opacity=".38"/>
   </g>
  </g>
 </svg>`
}
const flower='M62 21 69 12Q86 13 83 36Q102 28 109 48L99 52 107 62Q104 74 85 72Q99 88 81 99L73 91 68 102Q57 103 51 82Q39 99 24 87L29 76 17 75Q13 61 32 54Q13 42 29 26L40 29 39 18Q49 9 62 21Z'
const petals=`<path fill="#ff4094" d="M61 53 62 21 70 48 99 52 72 62 73 91 57 65 29 76 51 56 40 29Z"/>
 <circle cx="61" cy="56" r="14" fill="#c82370"/>
 <circle cx="63" cy="54" r="11" fill="#ffbb09"/>
 ${[0,72,144,216,288].map(r=>`<g transform="rotate(${r} 62 55)"><path stroke="#fff1aa" stroke-width="2" d="M62 47V35"/><circle fill="#ffed96" cx="62" cy="35" r="3.6"/></g>`).join('')}`
const pen='M107 11 93 75 73 88 68 85 54 100 48 94 37 105 13 81 24 70 18 64 34 50 30 46 43 26Z'
const facets=`<path fill="#075ae6" d="M107 11 58 59 83 82 95 76Z"/>
 <path fill="#073eaf" d="M30 46 72 88 61 94 22 55Z"/>
 <path fill="#ffb406" d="M12 62 31 47 72 87 55 103Z"/>
 <path fill="#ff7400" d="M47 97 64 80 72 87 55 103Z"/>
 <path stroke="white" stroke-width="5" d="M111 7 61 57"/>
 <circle cx="62" cy="56" r="11" fill="#043dbe"/><circle cx="61" cy="58" r="9" fill="white"/>`
const bolt='M72 9 26 61 55 63 45 105 101 46 70 44Z'
const bevel=`<path fill="#ffe969" d="M72 9 26 61 62 53Z"/>
 <path fill="#ff9900" d="M62 53 101 46 45 105Z"/>
 <path fill="#fff1a6" d="M70 44 101 46 62 53Z"/>`
export const stickers=print('bloom',flower,'#ff85be','#bb175a',petals)
 +print('pointer',pen,'#21a6ff','#0035a1',facets)
 +print('bolt',bolt,'#ffc400','#a45100',bevel)

// The reading section needs its own SVG IDs for the ink and die-cut paths.
const ticket='M11 26H107V49C88 49 88 73 107 73V96H11V73C30 73 30 49 11 49Z'
const ticketPrint='<path d="M78 27V96" stroke="#91303e" stroke-dasharray="5 4" stroke-width="4"/><path fill="#fff6c4" d="M49 38 55 53 71 54 58 65 63 81 49 72 35 81 39 65 27 54 43 53Z"/>'
const lens='M76 66 107 94 94 107 64 76A36 36 0 1 1 76 66Z'
const glass='<circle cx="48" cy="47" r="27" fill="#b6f8ff"/><path d="M30 47Q30 31 47 30" fill="none" stroke="white" stroke-width="6" stroke-linecap="round"/><path d="M68 79 80 67 104 90 92 102Z" fill="#ff7b41"/>'
export const inlineStickers=[
 print('ink',pen,'#21a6ff','#0035a1',facets),
 print('spark',bolt,'#ffc400','#a45100',bevel),
 print('inspect',lens,'#7355ff','#3d229c',glass),
 print('petal',flower,'#ff85be','#bb175a',petals)
]

// These unfold from behind the four marks when the reader reaches the last line.
export const extraStickers=[
 print('starburst','M62 8 77 39 111 44 86 68 92 102 62 86 31 102 37 68 13 44 47 39Z','#ffd02e','#bd5410',
  '<path fill="#ff9512" d="M62 8 62 59 111 44 86 68 92 102 62 59 31 102 37 68 13 44 62 59Z"/>'),
 print('admit',ticket,'#ff7a53','#bf2337',ticketPrint),
 print('brackets','M21 21H101Q109 21 109 29V88Q109 96 101 96H21Q13 96 13 88V29Q13 21 21 21Z','#6551e1','#231683',
  '<path fill="none" stroke="white" stroke-width="8" stroke-linecap="round" d="M41 44 27 58 41 72M81 44 95 58 81 72M68 37 54 79"/>'),
 print('love','M61 103 22 65C-7 30 34 -4 61 28C88 -4 128 30 101 65Z','#ff468a','#9c1649',
  '<path fill="#e81258" d="M61 103 94 54 109 36 104 70Z"/><path d="M28 43Q28 30 41 30" stroke="#ffcddd" stroke-width="8" stroke-linecap="round" fill="none"/>'),
 print('smile','M62 11A47 47 0 1 1 61.9 11Z','#a3e639','#48851c',
  '<path d="M45 38V51M77 38V51M34 65C42 92 80 92 88 65" stroke="#193432" stroke-width="8" stroke-linecap="round" fill="none"/>'),
 print('lilac',flower,'#bc97ff','#662694',petals.replace('#ff4094','#8955f3'))
]

// Reuse the intro's paper, gloss and halftone print on every project.
const designs=[...inlineStickers,...extraStickers,
 print('mail','M15 26H109V91H15Z','#2487ff','#1534ad',
 '<path d="M15 91 62 44 109 91" fill="#85ccff"/><path d="M15 26 62 70 109 26" fill="#edfaff"/><path d="M15 26 62 68 109 26" fill="none" stroke="#1146bd" stroke-width="4"/>'),
 print('key','M18 40A29 29 0 1 1 71 56L107 92 95 104 85 94 77 102 66 91 74 83 57 66A29 29 0 0 1 18 40Z','#ffbd23','#ad4905',
 '<circle cx="42" cy="33" r="10" fill="#c75f00"/><path d="M63 56 100 93" stroke="#fff095" stroke-width="5"/>'),
 print('folder','M13 24H51L64 36H106L100 93H15Z','#ffc000','#b2440b',
 '<path d="M10 41H109V90H10Z" fill="#fff3ac"/><path d="M13 52H120L101 96H13Z" fill="#ff8523"/>')
]
export function decal(kind,instance){
 const svg=designs.find(art=>art.includes('class="decal '+kind+'"'))
 return svg.replaceAll('decal-'+kind,'decal-'+instance+'-'+kind)
}
