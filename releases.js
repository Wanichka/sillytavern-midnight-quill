(()=>{
 const releases=[{"version":"4.1","date":"2027-01-01","ru":"Обновление без смены версии. Переработаны Prose Style, Anti-AI Tropes и правила употребления мата. В Reasoning уточнена проверка лексики и повторов. В Output = Russian расширены ограничения на архаизмы. Этот блок по умолчанию выключен. Output = English сохранён в файле вне текущего порядка промтов. Параметр show_thoughts отключён.","en":"Same version, updated file. Revised Prose Style, Anti-AI Tropes and profanity guidance. Reasoning now checks diction and repetition. Output = Russian adds restrictions on archaic language and is off by default. Output = English remains in the file outside the current prompt order. The show_thoughts setting is off."},{"version": "4.1", "date": "2026-12-29", "ru": "Первая версия Sora на сайте. Пресет рассчитан прежде всего на ролевые с Gemini. По умолчанию включены медленный темп, параллельные сцены и динамические события. Язык ответов — русский.", "en": "First release of Sora on this site. Designed primarily for roleplay with Gemini. Slow-Burn, Parallel Scene Mode and Dynamic Events are enabled by default. Responses are in Russian by default."}] // newest first, with version, date, ru, en
 if(!releases.length)return
 const root=document.querySelector('#history'), menu=root.querySelector('aside'), body=root.querySelector('section')
 root.classList.add('ready')
 menu.hidden=false
 const heading=document.createElement('h2')
 heading.textContent=ru?'Версии':'Versions'
 menu.append(heading)
 const links=releases.map(r=>{
  const a=document.createElement('a')
  a.href='#v'+encodeURIComponent(r.version)+(r.date==='2027-01-01'?'-20270101':'')
  a.textContent='Sora v'+r.version+(r.version==='4.1'?' · '+new Date(r.date+'T00:00:00Z').toLocaleDateString(ru?'ru':'en',{day:'numeric',month:'short',timeZone:'UTC'}):'')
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
