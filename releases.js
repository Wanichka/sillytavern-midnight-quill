(()=>{
 // Published releases, newest first. Each has version, date (ISO), ru and en.
 const releases=[]
 const list=document.getElementById('releases')
 const locale=document.documentElement.lang.startsWith('ru')?'ru':'en'
 if(releases.length)list.replaceChildren()
 for(const release of releases){
  const title=document.createElement('h3')
  title.textContent='Sora v'+release.version+' · '+new Date(release.date+'T00:00:00Z').toLocaleDateString(locale,{dateStyle:'long',timeZone:'UTC'})
  const note=document.createElement('p')
  note.textContent=release[locale]
  list.append(title,note)
 }
 if(location.hash==='#changelog')list.parentElement.open=true
})()
