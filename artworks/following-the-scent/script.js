const scene=document.getElementById('scene');
const choices=[...document.querySelectorAll('.options button[data-i]')];
const outcomes=[...document.querySelectorAll('.answer p')];
function choose(index){
  if(scene.dataset.choice===String(index)) index=-1;
  choices.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
  outcomes.forEach((p,i)=>p.hidden=i!==index);
  if(index===-1) delete scene.dataset.choice;
  else scene.dataset.choice=String(index);
}
choices.forEach((b,i)=>b.addEventListener('click',()=>choose(i)));
const nav=[...document.querySelectorAll('header nav a')];
function markSection(){let current=nav.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<160).pop();nav.forEach(a=>a.classList.toggle('current',a===current))}
addEventListener('scroll',markSection,{passive:true});markSection();
