(()=>{
const names=['wheel-of-the-wind','echoes-of-quanzhou','following-the-scent','before-heat-death']
const i=names.indexOf(location.pathname.split('/').at(-2))
if(i<0)return
const root=document.documentElement
const nav=document.createElement('div')
nav.role='navigation';nav.id='project-links'
document.body.append(nav)
const css=document.createElement('style')
css.textContent=`
:root{--reading:"Segoe UI",Arial,Helvetica,sans-serif;--rhythm:1.62}
:root:lang(zh){--reading:"Microsoft YaHei","PingFang SC",sans-serif;--rhythm:1.8}
main p:not([class]),main li:not([class]){font-family:var(--reading);line-height:var(--rhythm)}
main p:not([class]){font-size:clamp(16px,1.14vw,18px)}
main figcaption{font-family:var(--reading);line-height:1.55}
#project-links{display:flex;position:static;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;padding:26px 5%;background:#faf4db;color:#29392d;font:600 16px/1.5 var(--reading);letter-spacing:0;text-transform:none}
#project-links a{color:inherit;text-decoration:none;padding:9px 0}
#project-links a:hover,#project-links a:focus-visible{text-decoration:underline;text-underline-offset:5px}
@media(max-width:740px){#project-links{flex-direction:column;align-items:flex-start;gap:4px}}
`
document.head.append(css)
function sync(){
 const zh=root.lang.startsWith('zh'),lang=zh?'zh':'en'
 const titles=zh?['风轮之旅','刺桐旧梦','Following the Scent','8号诊所']:['Windwheel Journey','Echoes of Quanzhou','Following the Scent','Clinic No. 8']
 const home='../../index.html?lang='+lang+'#work'
 const logo=document.querySelector('#portfolio-home')
 if(logo)logo.href=home
 nav.replaceChildren()
 nav.ariaLabel=zh?'作品导航':'Project navigation'
 function link(text,url){const a=document.createElement('a');a.href=url;a.textContent=text;nav.append(a)}
 function project(n){link((n<i?'← ':'')+'0'+(n+1)+' · '+titles[n]+(n>i?' →':''),'../'+names[n]+'/'+(zh&&(n===0||n===2)?'index_zh.html':'index.html')+'?lang='+lang)}
 if(i>0)project(i-1)
 link(zh?'全部作品':'All games',home)
 if(i<3)project(i+1)
}
sync()
new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['lang']})
})()
