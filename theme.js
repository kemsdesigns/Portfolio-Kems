;(()=>{
 const root=document.documentElement

 const key='kems-appearance'
 let choice
 try{choice=localStorage.getItem(key)}catch{}
 function apply(){
  const dark=choice!=='light'
  root.dataset.theme=dark?'dark':'light'
  root.style.colorScheme=root.dataset.theme
  document.querySelector('meta[name="theme-color"]').content=dark?'#090908':'#fffefa'
  const control=document.getElementById('appearance')
  if(control){
   control.setAttribute('aria-checked',String(dark))
   control.title=dark?'Switch to light mode':'Switch to dark mode'
  }
 }
 apply()
 document.addEventListener('DOMContentLoaded',()=>{
  apply()
  document.getElementById('appearance').onclick=()=>{
   choice=root.dataset.theme==='dark'?'light':'dark'
   apply()
   try{localStorage.setItem(key,choice)}catch{}
  }
 })

 window.addEventListener('storage',e=>{
  if(e.key===key){choice=e.newValue;apply()}
 })
})()
