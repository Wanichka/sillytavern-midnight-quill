(()=>{
const body=document.body, arts=all('#pages article'),lang=$('#lang'),other=lang.getAttribute('href')
let heads=[],current,timer
function closeMenus(){body.classList.remove('drawer','outline')}
$('#fold').onclick=()=>{if(innerWidth<=1020)closeMenus();else{body.classList.add('wide');$('#restore').focus()}}
$('#restore').onclick=()=>{body.classList.remove('wide');$('#fold').focus()}
$('#menu').onclick=()=>{body.classList.remove('outline');body.classList.toggle('drawer')}
$('#mobile').onclick=()=>{body.classList.remove('drawer');body.classList.toggle('outline')}
function track(){
 const end=document.documentElement.scrollHeight-innerHeight
 $('#progress').style.width=(end>0?100*scrollY/end:0)+'%'
 const chosen=heads.find(h=>location.hash.endsWith('/'+h.id));const active=scrollY>=end-2&&chosen&&chosen.getBoundingClientRect().top>0?chosen:end>0&&scrollY>0&&scrollY>=end-2?heads.at(-1):heads.filter(h=>h.getBoundingClientRect().top<=$('header').offsetHeight+80).pop()||heads[0]
 all('#toc a').forEach((a,i)=>a.setAttribute('aria-current',heads[i]===active))
}
const covers=arts.map(a=>a.querySelector('.cover'))
function go(){
 closeMenus()
 const [id,part]=location.hash.slice(1).split('/')
 current=arts.find(a=>a.id===id)||arts[0]
 arts.forEach(a=>a.hidden=a!==current)
 all('#left a[href^="#"]').forEach(a=>{let match=a.hash==='#'+current.id;a.setAttribute('aria-current',match);if(match)a.closest('details')?.setAttribute('open','')})
 heads=[...current.querySelectorAll('h2')]
 $('#toc').replaceChildren(...heads.map(h=>{let a=document.createElement('a');a.textContent=h.textContent;a.href='#'+current.id+'/'+h.id;return a}))
 lang.href=other+location.hash
 const cover=covers[arts.indexOf(current)]
 cover.className='banner section-title'
 $('#doc-title').replaceChildren(cover)
 document.title=cover.querySelector('h1').textContent+' · Midnight Quill'
 const next=arts[(arts.indexOf(current)+1)%arts.length]
 if(arts.length>1)$('.nextTopic').innerHTML='<a href="#'+next.id+'">'+covers[arts.indexOf(next)].querySelector('h1').textContent+' →</a>'
 else $('.nextTopic').hidden=true
 const target=heads.find(h=>h.id===part)
 if(target)target.scrollIntoView();else scrollTo(0,0)
 track()
}
all('#pages h2').forEach(h=>{
 const b=document.createElement('button')
 b.title=ru?'Скопировать ссылку на раздел':'Copy section link'
 b.setAttribute('aria-label',b.title)
 b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 14l4-4M7 12l-2 2a4 4 0 0 0 6 6l3-3M17 12l2-2a4 4 0 0 0-6-6l-3 3"/></svg>'
 b.onclick=async()=>{const url=location.href.split('#')[0]+'#'+current.id+'/'+h.id;try{await navigator.clipboard.writeText(url);$('#status').textContent=ru?'Ссылка скопирована':'Link copied';clearTimeout(timer);timer=setTimeout(()=>$('#status').textContent='',1900)}catch{prompt(b.title,url)}}
 h.append(b)
})
function jump(hash){if(hash!==location.hash)history.pushState(null,'',hash);go()}
document.addEventListener('click',e=>{const a=e.target.closest('main a[href^="#"]');if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();jump(a.hash)}})
$('#up').onclick=()=>jump('#'+current.id)
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenus()})
function measure(){body.style.setProperty('--bar',$('header').offsetHeight+'px');track()}
new ResizeObserver(measure).observe($('header'))
history.scrollRestoration='manual';onpopstate=go;onhashchange=go;onscroll=track;onresize=measure;measure();go()
})()
