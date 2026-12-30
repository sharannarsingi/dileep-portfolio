(()=>{
const $=s=>document.querySelector(s)
$('.hanging').remove()
for(const name of ['skills','projects','contact']){
 const el=document.createElement('div'),h=name!=='projects'
 el.className='actor '+(h?'swing':'stand')
 el.setAttribute('aria-hidden','true')
 el.innerHTML='<div class="rig"><div class="bodyArt"></div></div>'
 $('#'+name).append(el)
}
$('#contact .bodyArt').innerHTML=`<svg viewBox="0 0 584 859" class="farewell" aria-hidden="true">
<defs>
 <linearGradient id="sleeve"><stop stop-color="#4c0514"/><stop offset=".3" stop-color="#990a1d"/><stop offset=".76" stop-color="#d71931"/><stop offset="1" stop-color="#73081a"/></linearGradient>
 <radialGradient id="glove"><stop stop-color="#ed3041"/><stop offset=".8" stop-color="#b70e25"/><stop offset="1" stop-color="#810a1b"/></radialGradient>
 <pattern id="mesh" width="16" height="17" patternUnits="userSpaceOnUse"><path d="M0 0V17M0 6Q8 10 16 6" stroke="#250417" opacity=".65" stroke-width="1.6" fill="none"/></pattern>
 <path id="palm" d="M-25 -12Q-30 2 -34 9L-58 38Q-62 49 -50 48L-29 33L-43 93Q-44 105 -33 102L-13 52L-17 114Q-13 126 -4 117L4 54L12 109Q18 120 25 111L20 50L38 91Q49 98 51 88L34 28Q33 13 24 -12Z"/>
</defs>
<path fill="#9a1122" d="M299 674Q314 654 326 661L342 741L318 721Z"/>
<linearGradient id="upperArm" x1="0" y1="0" x2=".6" y2="1"><stop stop-color="#0c75ac"/><stop offset=".55" stop-color="#063566"/><stop offset="1" stop-color="#031733"/></linearGradient>
<path fill="url(#upperArm)" d="M326 634Q371 582 454 544L471 579Q421 625 357 672L336 661Z"/>
<path fill="url(#sleeve)" d="M308 627Q325 601 348 621L370 652L346 678L321 676Z"/>
<g class="elbow" stroke="#410813" stroke-width="2">
 <path id="forearm" fill="url(#sleeve)" d="M432 572Q432 538 468 538Q504 539 504 568Q505 614 486 695L436 695Q447 657 432 572Z"/>
 <use href="#forearm" fill="url(#mesh)" stroke="none"/>
 <path d="M433 569Q465 556 504 572L503 588Q469 571 434 586Z M439 671L490 675L486 699L435 696Z" fill="#17141e"/>
 <path d="M447 683L478 686" stroke="#8e98a6" stroke-width="5"/>
 <g transform="translate(461 701)"><g class="wrist">
 <use href="#palm" fill="url(#glove)"/><use href="#palm" fill="url(#mesh)"/>
 <path d="M-24 13Q0 26 27 12M-26 30Q0 43 30 30M0 0L4 54M-42 70L-22 73M-15 80H1M9 78H24M30 68L43 64" fill="none"/>
 </g></g>
</g></svg>`
document.querySelectorAll('.bands div').forEach((row,i)=>{
 let html=(i?['AI & ML engineer','Writer','Editor','UI design']:['Python','Machine learning','Computer vision','Hyderabad, India']).map(t=>'<b>'+t+'</b><i></i><em></em>').join('')
 row.innerHTML='<section><span>'+html+'</span><span>'+html+'</span></section>'
})
const observe=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting)e.target.classList.add('seen')
 else if(e.boundingClientRect.top>innerHeight)e.target.classList.remove('seen')
}),{threshold:.05})
document.querySelectorAll('.block > :is(h2,small,figure,.book),.duo>div,.skills>div,article,.actor,#contact>p,#contact>.actions,#contact>.email').forEach((el,i)=>{
 el.classList.add('enter')
 el.style.setProperty('--delay',((el.matches('article,.skills>div')?i%3:0)*85)+'ms')
 observe.observe(el)
})
const actors=[...document.querySelectorAll('.actor')]
let queued=false
function motion(){
 queued=false
 for(const actor of actors){
  let r=actor.parentNode.getBoundingClientRect()
  let t=Math.max(-1,Math.min(1,(r.top+r.height/2-innerHeight/2)/innerHeight))
  actor.style.setProperty('--travel',(t*(actor.classList.contains('stand')?75:-58))+'px')
 }
}
addEventListener('scroll',()=>{if(!queued)requestAnimationFrame(motion);queued=true},{passive:true})
motion()
})()
