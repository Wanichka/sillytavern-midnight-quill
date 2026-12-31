(()=>{
 const view=document.createElement('dialog')
 view.id='st-view'
 view.setAttribute('aria-label','Просмотр скриншота')
 view.innerHTML='<div><span></span><button aria-label="Исходный размер">⤢</button><button aria-label="Закрыть">×</button></div><div class="pan"><img alt=""></div>'
 document.body.append(view)
 const img=view.querySelector('img'),pan=img.parentNode,[zoom,close]=view.querySelectorAll('button')
 img.onclick=zoom.onclick=()=>{zoom.setAttribute('aria-pressed',String(pan.classList.toggle('zoom')))}
 close.onclick=()=>view.close()
 view.onclick=e=>{if(e.target===view)view.close()}
 document.querySelectorAll('.st .photo').forEach(button=>button.onclick=()=>{
  const source=button.querySelector('img')
  view.querySelector('span').textContent=img.alt=source.alt
  img.src=source.src
  pan.classList.remove('zoom')
  zoom.setAttribute('aria-pressed','false')
  view.showModal()
  pan.scrollTo(0,0)
 })
 document.querySelectorAll('.st .snippet button').forEach(button=>button.onclick=async()=>{
  const code=button.closest('.snippet').querySelector('code')
  try{await navigator.clipboard.writeText(code.textContent);button.textContent='Скопировано'}
  catch{const selection=getSelection();selection.selectAllChildren(code);button.textContent='Нажмите Ctrl+C'}
  setTimeout(()=>button.textContent='Копировать',2000)
 })
})()