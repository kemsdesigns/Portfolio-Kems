export function divider(name){
 return `<svg class="flourish ${name}" aria-hidden="true" width="100%" height="48">
    <defs><pattern id="inkLoops-${name}" x="0" y="0" width="64" height="48" patternUnits="userSpaceOnUse">
     <path d="M0 30 C18 21 43 3 30 4 C13 5 21 42 45 37 Q55 35 64 30" fill="none" stroke="currentColor" stroke-width="2"/>
    </pattern></defs>
    <rect width="100%" height="48" fill="url(#inkLoops-${name})"/>
   </svg>`
}
