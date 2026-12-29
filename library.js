const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],ru=document.documentElement.lang==='ru',d=$('dialog'),f=$('dialog input'),mode=$('#mode')
function theme(light){document.body.classList.toggle('light',light);mode.textContent=light?'☾':'☼';try{localStorage.mqLight=light?'1':'0'}catch{}}
try{theme(localStorage.mqLight==='1')}catch{}
mode.onclick=()=>theme(!document.body.classList.contains('light'))
const results=d.querySelector('div')
const prefix=ru?'ru-':''
const suggestions=['index.html','mechanics.html','guides.html#parallel','extensions.html#lorebook-studio','regex.html#koi-pond','appearance.html']
 .map(path=>index.find(item=>item[0]===prefix+path)).filter(Boolean)
function normalizeQuery(s){return s.trim().toLowerCase().replaceAll('ё','е')}
function search(){
 const term=normalizeQuery(f.value)
 const items=term?index.filter(item=>normalizeQuery(item.slice(1).join(' ')).includes(term)):suggestions
 results.replaceChildren()
 if(!term){
  const label=document.createElement('p')
  label.textContent=ru?'Быстрые ссылки':'Quick links'
  results.append(label)
 }
 if(!items.length)results.textContent=ru?'Ничего не найдено':'No matches'
 for(const [url,name,category] of items){
  const link=document.createElement('a'),tag=document.createElement('small')
  link.href=url
  tag.textContent=category
  link.append(tag,name)
  results.append(link)
 }
 results.scrollTop=0
}
f.oninput=search
$('#find').onclick=()=>{
 if(document.querySelector('dialog[open]'))return
 f.value=''
 search()
 d.showModal()
 f.focus()
}
$('#close').onclick=()=>d.close()
results.onclick=e=>{if(e.target.closest('a'))d.close()}
document.addEventListener('keydown',e=>{
 if(e.isComposing)return
 if((e.ctrlKey||e.metaKey)&&e.code==='KeyK'){
  e.preventDefault()
  if(d.open)f.select()
  else $('#find').click()
  return
 }
 if(!d.open)return
 if(e.key==='Enter'&&e.target===f){
  e.preventDefault()
  results.querySelector('a')?.click()
 }
 if(['ArrowDown','ArrowUp'].includes(e.key)){
  e.preventDefault()
  const options=[f,...results.querySelectorAll('a')]
  const next=options.indexOf(e.target)+(e.key==='ArrowDown'?1:-1)
  options[(next+options.length)%options.length].focus()
 }
})

// The address is authoritative even when the browser restores an old form value.
function bindFilters(field,buttons,defaultId,apply){
 const language=$('#lang'),other=language.getAttribute('href')
 let selection=defaultId
 field.autocomplete='off'
 function display(){
  buttons.forEach((b,i)=>{
   b.setAttribute('aria-pressed',String(i===selection))
   b.classList.toggle('chosen',i===selection)
  })
  apply(selection,normalizeQuery(field.value))
  language.href=other+location.search+location.hash
 }
 function restore(){
  const params=new URLSearchParams(location.search)
  field.value=params.get('q')||''
  const category=Number(params.get('category'))
  selection=Number.isInteger(category)&&buttons[category]?category:defaultId
  display()
 }
 function save(){
  const url=new URL(location.href)
  if(field.value)url.searchParams.set('q',field.value)
  else url.searchParams.delete('q')
  if(selection===defaultId)url.searchParams.delete('category')
  else url.searchParams.set('category',selection)
  history.replaceState(history.state,'',url)
  display()
 }
 buttons.forEach((b,i)=>b.onclick=()=>{selection=i;save()})
 field.oninput=save
 restore()
 addEventListener('pageshow',restore)
 addEventListener('popstate',restore)
 addEventListener('hashchange',restore)
}
document.addEventListener('click',async e=>{let b=e.target;if(!b.matches('[data-copy]'))return;let v=b.previousElementSibling.textContent;try{await navigator.clipboard.writeText(v)}catch{let z=document.createElement('textarea');z.value=v;document.body.append(z);z.select();let ok=document.execCommand('copy');z.remove();if(!ok){b.textContent=ru?'Выдели текст выше':'Select the text above';return}}b.textContent=ru?'Скопировано':'Copied'})
all('[data-png]').forEach(b=>b.onclick=async()=>{let img=b.parentElement.querySelector('img');await img.decode();let c=document.createElement('canvas');c.width=3840;c.height=2160;c.getContext('2d').drawImage(img,0,0,c.width,c.height);c.toBlob(blob=>{let a=document.createElement('a');a.download='Harbor-'+b.dataset.png+'.png';a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)})})
