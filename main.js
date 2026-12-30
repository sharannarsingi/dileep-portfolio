const avatar=document.querySelector('#avatar'),face=document.querySelector('#face'),menu=document.querySelector('#menu'),nav=document.querySelector('nav')
const reveal=on=>avatar.setAttribute('aria-pressed',String(on))
function follow(e){
 const r=avatar.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
 face.style.setProperty('--x',100*x+'%')
 face.style.setProperty('--y',100*y+'%')
 avatar.classList.toggle('tracking',Math.abs(x-.5)<.29&&y<.67)
}
let startX,drag=false
avatar.onpointerdown=e=>{startX=e.clientX;drag=false}
avatar.onpointermove=e=>{
 if(e.buttons&&Math.abs(startX-e.clientX)>6)drag=true
 if(avatar.getAttribute('aria-pressed')!=='true'&&(e.pointerType==='mouse'||drag))follow(e)
}
avatar.onpointerleave=avatar.onpointercancel=()=>avatar.classList.remove('tracking')
avatar.onclick=e=>{
 avatar.classList.remove('tracking')
 if(!drag||!e.detail)reveal(avatar.getAttribute('aria-pressed')!=='true')
 drag=false
}
if(matchMedia('(pointer:coarse)').matches)document.querySelector('.hint').innerHTML='Tap to reveal <b>⤴</b>'
function toggle(on){nav.classList.toggle('open',on);menu.setAttribute('aria-expanded',String(on));menu.textContent=on?'Close ×':'Menu ☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
nav.onclick=()=>toggle(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape'){toggle(false);reveal(false);avatar.classList.remove('tracking')}})
const links=[...nav.querySelectorAll('a')],sections=links.map(l=>document.querySelector(l.hash))
function update(){
 document.querySelector('header').classList.toggle('scrolled',scrollY>45)
 let k=sections.reduce((a,s,i)=>s.getBoundingClientRect().top<innerHeight*.36?i:a,0)
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)k=links.length-1
 links.forEach((a,i)=>a.classList.toggle('active',i===k))
}
addEventListener('scroll',update,{passive:true});update()
const pt=(i,r)=>[Math.cos(i*Math.PI/20)*r,Math.sin(i*Math.PI/20)*r].join(' ')
let path=''
for(let i=0;i<=10;i++){
 path+='M0 0L'+pt(i,300)
 if(i)for(let r of [22,42,67,95,130,170,220])path+='M'+pt(i-1,r)+'Q'+pt(i-.5,r*.88)+' '+pt(i,r)
}
document.querySelectorAll('.web').forEach(el=>el.innerHTML='<svg viewBox="0 0 300 300" aria-hidden="true"><path d="'+path+'" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>')
