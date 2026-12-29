(()=>{
const grid=document.querySelector('main .grid'), cards=[...grid.children], groups=new Map()
const [all,albums]=document.querySelectorAll('.views button')
const ru=document.documentElement.lang.startsWith('ru')
const covers=document.createElement('div'),heading=document.createElement('h2')
covers.className='grid covers'
grid.before(covers,heading)
const viewer=document.createElement('dialog')
viewer.className='wall-view'
viewer.innerHTML='<div><strong id="wall-name"></strong><button autofocus type="button">×</button></div><img alt="">'
viewer.setAttribute('aria-labelledby','wall-name')
const closeView=viewer.querySelector('button'), photo=viewer.querySelector('img')
closeView.setAttribute('aria-label',ru?'Закрыть':'Close')
closeView.onclick=()=>viewer.close()
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
document.body.append(viewer)
cards.forEach(card=>{
 const name=card.dataset.group
 card.id='harbor-'+card.querySelector('[data-png]').dataset.png
 if(!groups.has(name))groups.set(name,[])
 groups.get(name).push(card)
 const thumb=card.querySelector('.wall-thumb'),img=thumb.querySelector('img')
 img.alt=card.querySelector('h3').textContent
 thumb.setAttribute('aria-label',(ru?'Увеличить · ':'Enlarge · ')+img.alt)
 thumb.onclick=()=>{
  photo.src=img.src
  viewer.querySelector('strong').textContent=img.alt
  viewer.showModal()
 }
})
function render(){
 const hash=location.hash.slice(1)
 const selected=[...groups.keys()].find(id=>id===hash||encodeURIComponent(groups.get(id)[0].dataset.album)===hash)
 const target=cards.find(card=>card.id===hash)
 document.querySelector('#lang').hash=selected||hash
 const list=hash==='albums'
 covers.hidden=!list;grid.hidden=list;heading.hidden=!selected
 heading.textContent=selected?groups.get(selected)[0].dataset.album:''
 cards.forEach(card=>card.hidden=!!selected&&card.dataset.group!==selected)
 if(target)requestAnimationFrame(()=>target.scrollIntoView({block:'center'}))
 albums.setAttribute('aria-pressed',String(list||!!selected))
 all.setAttribute('aria-pressed',String(!list&&!selected))
 albums.textContent=selected?(ru?'← К альбомам':'← Back to albums'):(ru?'По альбомам':'By album')
}
for(const [name,items] of groups){
 const b=document.createElement('button'),images=document.createElement('span')
 items.slice(0,3).forEach(item=>{const img=item.querySelector('img').cloneNode();img.alt='';images.append(img)})
 b.append(images,items[0].dataset.album+' · '+items.length)
 b.onclick=()=>location.hash=encodeURIComponent(name)
 covers.append(b)
}
albums.onclick=()=>location.hash='albums'
all.onclick=()=>location.hash='all'
window.addEventListener('hashchange',render);render()
})()
