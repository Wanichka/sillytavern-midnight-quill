const tools=all('.tool')
bindFilters($('#query'),all('[data-cat]'),0,(category,term)=>{
 let visible=0
 for(const tool of tools){
  tool.hidden=!!(category&&category!==Number(tool.dataset.category))||!normalizeQuery([...tool.querySelectorAll('span')].map(e=>e.textContent).join(' ')+' '+tool.dataset.alias).includes(term)
  if(!tool.hidden)visible++
 }
 $('#count').textContent=visible
 $('#none').hidden=!!visible
})
const main=$('main'),listing=document.createElement('div'),page=document.createElement('div'),base=document.title,lang=$('#lang'),other=lang.getAttribute('href').split(/[?#]/)[0]
listing.append(...main.children);main.append(listing,page)
let current,originTool,position=history.state?.gridY||0
history.scrollRestoration='manual'
for(const b of all('.tool')){
 b.removeAttribute('aria-expanded');b.removeAttribute('aria-controls')
 b.onclick=()=>{history.replaceState({...history.state,gridY:scrollY},'');history.pushState({fromGrid:true,gridY:scrollY},'','#'+b.id);render()}
}
const directory=document.createElement('aside')
directory.className='directory'
directory.id='extension-index'
directory.setAttribute('aria-labelledby','index-title')
directory.innerHTML='<h2 id="index-title">'+(ru?'Расширения':'Extensions')+'</h2>'
const menuIcon='<svg aria-hidden="true" viewBox="0 0 20 20"><rect x="2" y="3" width="16" height="14" rx="2"/><path d="M8 3v14"/></svg>'
function menuButton(label){
 const button=document.createElement('button')
 button.className='index-toggle'
 button.setAttribute('aria-controls',directory.id)
 button.innerHTML=menuIcon+label
 return button
}
const hideIndex=menuButton(ru?'Скрыть меню':'Hide menu')
const showIndex=menuButton(ru?'Показать меню':'Show menu')
for(const category of listing.querySelectorAll('[data-cat]')){
 const group=tools.filter(t=>t.dataset.category===category.dataset.cat)
 if(!group.length)continue
 const box=document.createElement('details'),summary=document.createElement('summary')
 summary.textContent=category.textContent
 box.open=true
 box.append(summary)
 for(const tool of group){
  const a=document.createElement('a')
  a.href='#'+tool.id
  a.textContent=tool.querySelector('.name').textContent
  a.onclick=e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
   e.preventDefault()
   if(location.hash!==a.hash)history.pushState({gridY:position},'',a.hash)
   render()
  }
  box.append(a)
 }
 directory.append(box)
}
directory.append(hideIndex)
const narrow=matchMedia('(max-width:1020px)')
let folded=false
function setDirectory(visible){
 directory.hidden=!visible
 showIndex.hidden=visible
 page.classList.toggle('indexed',visible)
}
hideIndex.onclick=()=>{
 if(!narrow.matches)folded=true
 setDirectory(false)
 showIndex.focus({preventScroll:true})
}
showIndex.onclick=()=>{
 if(!narrow.matches)folded=false
 setDirectory(true)
 directory.querySelector('[aria-current]').focus({preventScroll:true})
}
directory.onkeydown=e=>{if(e.key==='Escape')hideIndex.click()}
narrow.onchange=()=>{if(current)setDirectory(!narrow.matches&&!folded)}
function mountDirectory(){
 const row=document.createElement('div')
 row.className='index-bar'
 page.prepend(row)
 row.append(page.querySelector('.return-link'),showIndex)
 page.querySelector('.reader').prepend(directory)
 for(const a of directory.querySelectorAll('a')){
  if(a.hash==='#'+current.id){
   a.setAttribute('aria-current','page')
   a.parentElement.open=true
  }else a.removeAttribute('aria-current')
 }
 setDirectory(!narrow.matches&&!folded)
 if(!directory.hidden){
  const a=directory.querySelector('[aria-current]')
  directory.scrollTop=Math.max(0,a.offsetTop-directory.clientHeight*0.55)
 }
}
function render(){
 const [slug,section]=location.hash.slice(1).split('/')
 const b=document.getElementById(slug)
 if(!b?.matches('.tool')){
 page.classList.remove("indexed");page.replaceChildren();listing.hidden=false;lang.href=other+location.search;document.title=base
 if(current){(originTool||current).focus({preventScroll:true});window.scrollTo(0,position);current=null}
 return
 }
 if(!current){originTool=b;position=history.state?.gridY??scrollY}
 current=b;listing.hidden=true;lang.href=other+location.search+location.hash
 const panel=document.getElementById('panel-'+b.id).cloneNode(true)
 const name=b.querySelector('.name').textContent
 document.title=name+' · Midnight Quill'
 page.innerHTML='<a class="return-link" href="#">'+(ru?'← Все расширения':'← All extensions')+'</a><div class="banner section-title"><div><small></small><h1 tabindex="-1"></h1></div></div><div class="reader"><article></article><aside></aside></div>'
 page.querySelector('.return-link').onclick=e=>{e.preventDefault();if(history.state?.fromGrid)history.back();else{history.replaceState(null,'',location.pathname+location.search);render()}}
 page.querySelector('small').textContent=b.querySelector('.badge').textContent
 const title=page.querySelector('h1');title.textContent=name
 const body=page.querySelector('article'),side=page.querySelector('aside')
 if(panel instanceof HTMLTemplateElement){
  const reader=page.querySelector('.reader')
  reader.classList.add('with-manual')
  reader.replaceChildren(panel.content)
  reader.querySelector('details').open=innerWidth>820
  mountDirectory();title.focus({preventScroll:true})
  jumpToSection(section)
  return
 }
 const repo=panel.querySelector('pre').textContent.trim()
 body.append(panel.querySelector('p'))
 for(const img of panel.querySelectorAll('img')){
 const link=img.closest('a')
 link.href=img.src;img.className='screen';body.append(link)
 }
 const read=document.createElement('a');read.href=repo+'#readme';read.textContent=ru?'Открыть README на GitHub ↗':'Read the full README on GitHub ↗';read.target='_blank';read.rel='noopener';body.append(read)
 side.append(...panel.querySelector('div').children)
 mountDirectory();title.focus({preventScroll:true});window.scrollTo(0,0)
}
function highlightSection(){
 const heads=[...page.querySelectorAll('.manual h2')]
 if(!heads.length)return
 const boundary=$('header').getBoundingClientRect().bottom+48
 const active=scrollY+innerHeight>=document.documentElement.scrollHeight-2
  ?heads.at(-1):heads.filter(h=>h.getBoundingClientRect().top<=boundary).at(-1)
 for(const link of page.querySelectorAll('.manual-links a')){
  if(active&&link.hash.endsWith('/'+active.id))link.setAttribute('aria-current','location')
  else link.removeAttribute('aria-current')
 }
}
function jumpToSection(id){
 const target=[...page.querySelectorAll('.manual h2')].find(h=>h.id===id)
 if(target){
  if(innerWidth<=820)page.querySelector('.resources details').open=false
  target.tabIndex=-1
  target.focus({preventScroll:true})
  target.scrollIntoView({block:'start'})
 }else scrollTo(0,0)
 highlightSection()
}
window.addEventListener('scroll',highlightSection,{passive:true})
page.addEventListener('click',e=>{
 const link=e.target.closest('.manual-links a')
 if(link&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
  e.preventDefault()
  history.replaceState(history.state,'',link.hash)
  lang.href=other+location.search+link.hash
  jumpToSection(link.hash.split('/')[1])
 }
 const photo=e.target.closest('.manual-photo')
 if(photo)openPhoto(photo.querySelector('img'))
})
function openPhoto(img){
 const view=document.createElement('dialog')
 view.className='photo-view'
 view.setAttribute('aria-label',img.alt)
 const close=document.createElement('button')
 close.textContent='×'
 close.setAttribute('aria-label',ru?'Закрыть':'Close')
 const full=img.cloneNode()
 const zoom=document.createElement('button')
 zoom.className='photo-zoom'
 zoom.setAttribute('aria-label',ru?'Изменить масштаб':'Toggle zoom')
 zoom.setAttribute('aria-pressed','false')
 zoom.append(full)
 view.append(close,zoom)
 close.onclick=()=>view.close()
 view.onclick=e=>{if(e.target===view)view.close()}
 view.onclose=()=>view.remove()
 zoom.onclick=()=>{
  const large=view.classList.toggle('large')
  zoom.setAttribute('aria-pressed',String(large))
  if(!large)view.scrollTo(0,0)
 }
 document.body.append(view)
 view.showModal()
}
window.onhashchange=()=>{document.querySelector('.photo-view')?.close();render()}
render()
