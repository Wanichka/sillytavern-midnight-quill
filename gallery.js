(()=>{
const t=(a,b)=>ru?b:a, lang=Number(ru),zoom=$('#zoom'),input=$('.gallery-search input'),cache=new Map()
const swatches=['#8ecced','#88c59a','#be9277','linear-gradient(120deg,#af90da,#8bcecb)','#e1a3d8','#627bde','#eab580','#474354']
const make=(tag,label='',cls='')=>{let e=document.createElement(tag);e.className=cls;e.textContent=label;return e}
const sample=`<general_stats>
<location>${t('North observatory','Северная обсерватория')}</location>
<time>23:45</time>
<weather>${t('Light rain','Мелкий дождь')}</weather>
</general_stats>
<user_stats>
<outfit>${t('Wool coat, scarf','Шерстяное пальто, шарф')}</outfit>
<inventory>${t('Notebook, key','Блокнот, ключ')}</inventory>
<fatigue>32 / 100 (${t('Mild','Лёгкая')})</fatigue>
<phys_state>86 / 100 (${t('Good','Хорошее')})</phys_state>
</user_stats>
<char_stats>
<char_info>${t('Travelling archivist','Странствующий архивист')}</char_info>
<char_personality>${t('Observant and patient','Наблюдательность и терпение')}</char_personality>
<char_skills>${t('Cartography','Картография')}</char_skills>
</char_stats>`
const pictures=new Map()
function imageData(file){
 if(!pictures.has(file)) pictures.set(file,fetch('img/'+file).then(async response=>{
 if(!response.ok)throw Error(file)
 const blob=await response.blob()
 const image=await createImageBitmap(blob);image.close()
 return new Promise((resolve,reject)=>{
 const reader=new FileReader()
 reader.onload=()=>resolve('data:image/png;base64,'+reader.result.split(',')[1])
 reader.onerror=reject;reader.readAsDataURL(blob)
 })
 }))
 return pictures.get(file)
}
function source(row){
 if(!cache.has(row.id))cache.set(row.id,fetch('collection/'+row.id+'.json').then(r=>r.json()).then(async json=>{
 let html=RegexPreview.buildPreview(json,{sample,user:'Player',char:'Character'}).html
 let css=''
 for(const file of row.images){
 const uri=await imageData(file)
 css+=':root{--art:url("'+uri+'")}'
 html=html.replaceAll("url('/img/"+file+"')",'var(--art)')
 }
 return `<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none';style-src 'unsafe-inline';img-src data:;base-uri 'none';form-action 'none'"><style>${css}
 *{box-sizing:border-box}body{margin:0;padding:2px;color:#eee;font:14px/1.35 "Segoe UI",sans-serif;display:grid;gap:8px;overflow-wrap:anywhere}summary{cursor:pointer;list-style:none}details{margin:0!important;min-width:0}summary::-webkit-details-marker{display:none}html{overflow:hidden;color-scheme:dark;background:#1a1b2b}
 </style><body>${html}</body>`
 }))
 return cache.get(row.id)
}
function frameFor(row,big=false){
 const frame=make('iframe');frame.title=row.name[lang];frame.setAttribute('sandbox','allow-same-origin')
 if(!big){frame.tabIndex=-1;frame.setAttribute('aria-hidden','true')}
 frame.onload=()=>{
 const body=frame.contentDocument?.body
 if(!body?.querySelector('details'))return
 body.querySelectorAll('details').forEach((el,i)=>el.open=big&&i===0)
 const resize=()=>{const h=Math.ceil(body.getBoundingClientRect().height);if(h)frame.style.height=h+'px'}
 new ResizeObserver(resize).observe(body);resize()
 }
 source(row).then(html=>frame.srcdoc=html).catch(()=>frame.replaceWith(make('p',t('Preview unavailable','Превью недоступно'))))
 return frame
}
function download(path,label,name){
 const link=make('a',label);link.href=path;link.download=name;return link
}
function jsonLink(row){return download('collection/'+row.id+'.json','↓ JSON',row.name[lang]+'.json')}
const closeButton=$('#dismiss')
function show(row){
 const content=zoom.querySelector('section'),bar=make('div','','sample-bar')
 const heading=make('h2',row.name[lang]);heading.id='theme-name'
 zoom.setAttribute('aria-labelledby',heading.id)
 bar.append(heading,jsonLink(row),closeButton)
 content.replaceChildren(bar)
 if(row.images.length){
 const note=make('div','','install')
 bar.insertBefore(download('img/'+row.images[0],'↓ PNG',row.images[0]),closeButton)
 const line=make('span',t('Save the PNG without renaming it to ','Сохрани PNG без переименования в '))
 line.append(make('code','SillyTavern/public/img/'))
 note.append(line);content.append(note)
 }
 content.append(frameFor(row,true))
 if(!zoom.open)zoom.showModal()
 zoom.scrollTop=0
}
function openTheme(row){
 history.pushState({preview:true},'','#'+row.id)
 deep()
}
const lazy=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){
 const tile=entry.target
 lazy.unobserve(tile);tile.querySelector('.preview').append(frameFor(collection.find(r=>r.id===tile.id)))
}},{rootMargin:'380px'})
for(const row of collection){
 const tile=make('section','','sample'),bar=make('div','','sample-bar'),title=make('button',row.name[lang])
 tile.id=row.id;tile.dataset.kind=row.folder
 tile.dataset.query=[...row.name,...palettes.map(a=>a[row.folder])].join(' ').toLowerCase()
 title.onclick=()=>openTheme(row)
 const preview=make('div','','preview'),large=make('button','','expand')
 large.setAttribute('aria-label',t('Preview ','Открыть тему ')+row.name[lang])
 large.onclick=title.onclick;preview.append(large)
 bar.append(title);tile.append(bar,preview)
 const note=make("div","","install")
 if(row.images.length){
 note.append(download('img/'+row.images[0],'↓ PNG',row.images[0]),make('span',t('Save to ','Сохрани в ')))
 note.lastChild.append(make('code','SillyTavern/public/img/'))
 }
 note.append(jsonLink(row));tile.append(note)
 $('#samples').append(tile);lazy.observe(tile)
}
function filter(category,term){
 const folder=category-1
 let n=0
 for(const el of all('#samples>.sample')){
 el.hidden=(folder!==-1&&folder!==+el.dataset.kind)||!normalizeQuery(el.dataset.query).includes(term)
 if(!el.hidden)n++
 }
 $('#results').textContent=n+' / '+collection.length
 $('#empty').hidden=!!n
}
for(let i=-1;i<palettes[lang].length;i++){
 const b=make('button'),dot=make('i')
 dot.style.background=swatches[i]||'conic-gradient(#e1a3d8,#8ecced,#88c59a,#eab580,#e1a3d8)'
 b.append(dot,make('strong',i<0?t('All themes','Все темы'):palettes[lang][i]),make('span',collection.filter(r=>i<0||r.folder===i).length))
 b.setAttribute('aria-pressed',i<0)
 $('.folders').append(b)
}
bindFilters(input,all('.folders button'),0,filter)
function deep(){
 const row=collection.find(x=>'#'+x.id===location.hash)
 if(row)show(row)
 else if(zoom.open)zoom.close()
}
function dismiss(){
 if(history.state?.preview)history.back()
 else{
  // Direct links have no preceding gallery entry.
  history.replaceState(null,'',location.pathname+location.search)
  zoom.close()
 }
}
closeButton.onclick=dismiss
zoom.oncancel=e=>{e.preventDefault();dismiss()}
zoom.onclick=e=>{if(e.target===zoom)dismiss()}
addEventListener('hashchange',deep)
deep()
})()
