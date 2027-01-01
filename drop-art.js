import {print,decal,extraStickers} from './stickers.js?v=explore1'

// The same white cut edge, halftone and gloss used for the portrait stickers.
export const drops=[
 ...extraStickers,
 ...['mail','key','folder'].map(kind=>decal(kind,'rain')),
 print('orbit','M25 58A38 38 0 0 1 97 38Q132 29 94 66A38 38 0 0 1 25 77Q-5 88 25 58Z','#906dff','#34229c',
  '<path fill="#6443ce" d="M32 78Q80 70 92 21L110 90H21Z"/><path d="M23 58Q-14 101 71 60Q122 31 95 37" stroke="#ffd453" stroke-width="10" fill="none"/><circle cx="43" cy="38" r="7" fill="#d9bbff"/>'),
 print('snap','M13 39Q13 31 21 31H37L43 20H78L84 31H101Q109 31 109 39V90Q109 98 101 98H21Q13 98 13 90Z','#ff6e98','#b61752',
  '<path fill="#3b2862" d="M11 45H111V82H11Z"/><circle cx="60" cy="63" r="26" fill="#291942" stroke="#fff8ed" stroke-width="6"/><circle cx="60" cy="63" r="16" fill="#6353db"/><circle cx="54" cy="56" r="6" fill="#d9ffff"/><circle cx="95" cy="39" r="5" fill="#ffdf64"/>'),
 print('gem','M12 46 34 19H88L110 46 61 102Z','#0ae2d1','#027496',
  '<path fill="#007ddb" d="M12 46H110L61 102Z"/><path fill="#69fff3" d="M34 19 46 46 61 19 76 46 88 19Z"/><path fill="#1ac8fa" d="M46 46H76L61 102Z"/><path fill="#e0ffff" d="M12 46 34 19 46 46Z"/>'),
 print('playpad','M25 29Q36 21 46 31H76Q96 17 103 48L111 83Q109 108 86 88L76 76H46L35 90Q11 107 12 80L19 44Z','#a2ee39','#297c47',
  '<path d="M26 54H50M38 42V66" stroke="#283164" stroke-width="9"/><circle cx="79" cy="60" r="7" fill="#6540db"/><circle cx="92" cy="46" r="7" fill="#fa3479"/>'),
 print('rainbow','M11 87V64A50 50 0 0 1 111 64V87H72V64A11 11 0 0 0 50 64V87Z','#ff558c','#bb285d',
  '<path fill="none" stroke="#ffbb0a" stroke-width="11" d="M25 87V64A36 36 0 0 1 97 64V87"/><path fill="none" stroke="#23caaa" stroke-width="10" d="M35 87V64A26 26 0 0 1 87 64V87"/><path fill="none" stroke="#6c5bff" stroke-width="10" d="M45 87V64A16 16 0 0 1 77 64V87"/>'),
 print('talkie','M36 19H86Q108 19 108 41V65Q108 86 86 86H56L29 103 32 86Q13 86 13 65V41Q13 19 36 19Z','#24baff','#0745ad',
  '<path fill="#1484fd" d="M10 63Q81 90 109 34V104H10Z"/><g fill="white"><circle cx="38" cy="52" r="7"/><circle cx="61" cy="52" r="7"/><circle cx="84" cy="52" r="7"/></g>'),
 print('pencil','M14 101 20 70 79 12Q87 6 100 19Q113 32 106 39L47 97Z','#ffcb21','#ba4d21',
  '<path fill="#ff7f06" d="M35 88 97 24 108 37 47 99Z"/><path fill="#ffe7a5" d="M20 70 47 97 13 105Z"/><path fill="#25275c" d="M12 85 31 104 12 107Z"/><path fill="#ff5289" d="M68 22 97 51 117 30 88 3Z"/><path stroke="#512a77" stroke-width="9" d="M63 26 92 55"/>'),
 print('cherries','M31 58Q38 26 68 12Q100 9 106 32Q91 42 74 31L87 52A23 23 0 1 1 75 55L61 30Q46 39 43 59A23 23 0 1 1 31 58Z','#59bb3b','#29642a',
  '<circle fill="#ff275c" cx="36" cy="80" r="24"/><circle fill="#dd134e" cx="87" cy="75" r="24"/><path stroke="#ffdbce" stroke-linecap="round" stroke-width="7" fill="none" d="M24 78Q25 71 32 69M75 71Q77 65 84 64"/>'),
 print('butterfly','M61 49C26 -7 -7 21 24 66C1 105 49 111 61 78C76 111 121 102 99 66C126 19 98 -6 61 49Z','#ff83cb','#962380',
  '<path d="M60 60Q13 8 34 54L61 66Q32 65 35 84ZM62 60Q109 8 88 54L61 66Q90 65 87 84Z" fill="#8844e9"/><ellipse cx="61" cy="64" rx="6" ry="19" fill="#431458"/>')
]
