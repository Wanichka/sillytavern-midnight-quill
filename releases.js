(()=>{
 const releases=[{"version": "4.1", "date": "2026-12-29", "ru": "Первая версия Sora на сайте. Пресет рассчитан прежде всего на ролевые с Gemini. По умолчанию включены медленный темп, параллельные сцены и динамические события. Язык ответов — русский.", "en": "First release of Sora on this site. Designed primarily for roleplay with Gemini. Slow-Burn, Parallel Scene Mode and Dynamic Events are enabled by default. Responses are in Russian by default."}] // newest first, with version, date, ru, en
 if(!releases.length)return
 const root=document.querySelector('#history'), menu=root.querySelector('aside'), body=root.querySelector('section')
 root.classList.add('ready')
 menu.hidden=false
 const heading=document.createElement('h2')
 heading.textContent=ru?'Версии':'Versions'
 menu.append(heading)
 const links=releases.map(r=>{
  const a=document.createElement('a')
  a.href='#v'+encodeURIComponent(r.version)
  a.textContent='Sora v'+r.version
  menu.append(a)
  return a
 })
 function display(){
  const index=Math.max(0,links.findIndex(a=>a.hash===location.hash))
  const item=releases[index]
  links.forEach((a,i)=>i===index?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
  document.querySelector('#lang').hash=links[index].hash
  const title=document.createElement('h2'),date=document.createElement('time'),text=document.createElement('p')
  title.textContent=links[index].textContent
  date.dateTime=item.date
  date.textContent=new Date(item.date+'T00:00:00Z').toLocaleDateString(ru?'ru':'en',{dateStyle:'long',timeZone:'UTC'})
  text.textContent=item[ru?'ru':'en']
  body.replaceChildren(title,date,text)
  if(location.hash)body.scrollIntoView({block:'start'})
 }
 window.addEventListener('hashchange',display)
 display()
})()
