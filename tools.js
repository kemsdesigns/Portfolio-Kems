const tools={Figma:'figma',Codex:'codex',Claude:'claude',HTML:'html5',CSS:'css3',JavaScript:'javascript',React:'react',TypeScript:'typescript',Preact:'preact',Chrome:'chrome',Git:'git',Flutter:'flutter',Dart:'dart',Firebase:'firebase'}
const toolPattern=new RegExp('\\b('+Object.keys(tools).join('|')+')\\b','g')
export const withLogos=text=>text.replace(toolPattern,name=>`<span class="inlineTool ${tools[name]}"><img src="assets/tools/${tools[name]}.svg" width="20" height="20" alt="">${name}</span>`)

