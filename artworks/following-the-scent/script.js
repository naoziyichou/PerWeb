const pictures=['Scent_Decoy','Barn_Chase','Seeker_View'].map(n=>'assets/'+n+'.png');
const buttons=document.querySelectorAll('.options button');
buttons.forEach((b,i)=>b.onclick=()=>{
buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
document.querySelectorAll('.answer p').forEach((x,j)=>x.hidden=i!==j);
const img=document.querySelector('#scene img');img.src=pictures[i];img.alt=b.textContent.slice(3);
});
const nav=[...document.querySelectorAll('nav a')];
function markSection(){let current=nav.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<160).pop();nav.forEach(a=>a.classList.toggle('current',a===current))}
addEventListener('scroll',markSection,{passive:true});markSection();
