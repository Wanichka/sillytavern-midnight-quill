(()=>{
 const stories=[
 [
  "Ветер срывает со столика салфетки. На одной проступает отпечаток свежей помады.",
  "A gust scatters the napkins. One bears a fresh lipstick print."
 ],
 [
  "Ливень загоняет под ваш крошечный навес уличный квартет вместе с контрабасом.",
  "A downpour sends a street quartet scrambling under your tiny awning, double bass and all."
 ],
 [
  "Прилив отрезал дорогу домой. Последняя лодка отплывает с другого конца бухты через полчаса.",
  "The tide has cut off the road home. The last boat leaves from across the bay in half an hour."
 ],
 [
  "Обвал перекрыл перевал. Проводник знает тропу через пещеры, но просит дождаться рассвета.",
  "A rockslide blocks the pass. The guide knows a cave route but wants to wait until dawn."
 ],
 [
  "Река сменила русло. Теперь мимо ваших окон каждый день проходят грузовые баржи.",
  "The river has changed course. Cargo barges now pass your windows every day."
 ],
 [
  "Зимний шторм снёс единственный мост. До весны два берега будет связывать только паром.",
  "A winter storm has swept away the only bridge. Until spring, a ferry will be the sole link between the banks."
 ],
 [
  "Море отступило, обнажив затопленный город. К вечеру в его окнах зажглись огни.",
  "The sea recedes, exposing a drowned city. By dusk, lights begin to glow in its windows."
 ],
 [
  "На горизонте вырос горный хребет. Из деревень по ту сторону уже неделю нет вестей.",
  "A mountain range has risen on the horizon. No word has come from the villages beyond it in a week."
 ],
 [
  "Официант приносит два десерта. За второй уже заплатил кто-то из гостей.",
  "The waiter brings two desserts. Another guest has already paid for the second."
 ],
 [
  "Из кармана свежевыстиранного пальто доносится жалобное мяуканье.",
  "A plaintive meow comes from the pocket of a freshly washed coat."
 ],
 [
  "В гостинице перепутали чемоданы. Владелец вашего через час садится на поезд.",
  "The hotel mixed up the luggage. The person with your suitcase boards a train in an hour."
 ],
 [
  "На кухне прорвало трубу. Сосед снизу стучит в дверь с ведром и разводным ключом.",
  "A kitchen pipe bursts. The downstairs neighbor knocks with a bucket and a wrench."
 ],
 [
  "Хозяин продаёт дом. У жильцов месяц на переезд или выкуп здания.",
  "The landlord is selling the building. Tenants have a month to move or buy it together."
 ],
 [
  "Пекарь сломал руку и предлагает вам до конца сезона вести его лавку за долю выручки.",
  "The baker broke his arm and offers you a share of the takings to run his shop for the season."
 ],
 [
  "В наследство вам достаётся гостиница. Все комнаты оплачены на десять лет вперёд одним человеком, который ни разу здесь не ночевал.",
  "You inherit an inn. One guest has paid for every room for the next decade and has never spent a night there."
 ],
 [
  "При ремонте под полом находят старую станцию. Утром к кассе выстраивается очередь людей с билетами вековой давности.",
  "Renovations uncover a station beneath the floor. By morning, passengers with century-old tickets are lining up at the counter."
 ],
 [
  "Знакомый машет вам из кафе. Напротив него свободный стул и остывающая чашка кофе.",
  "A familiar face waves from a café. An empty chair and a cooling cup of coffee sit opposite him."
 ],
 [
  "Уличный художник дарит вам набросок. На полях оставлен комплимент чужим почерком.",
  "A street artist hands you a sketch. Someone else has written a compliment in the margin."
 ],
 [
  "Старый друг просит встретить его на вокзале сегодня вечером и никому не говорить о приезде.",
  "An old friend asks you to meet him at the station tonight and keep his arrival quiet."
 ],
 [
  "За час до церемонии невеста просит поменяться с ней одеждой и отвлечь гостей.",
  "An hour before the ceremony, the bride asks you to swap clothes with her and distract the guests."
 ],
 [
  "Давний соперник предлагает на год объединить мастерские. На договоре уже стоит его подпись.",
  "A longtime rival proposes merging workshops for a year. His signature is already on the contract."
 ],
 [
  "Наставница уезжает навсегда. Перед отъездом она просит вас взять её последнего ученика.",
  "Your mentor is leaving for good. She asks you to take on her last apprentice."
 ],
 [
  "Человек, которого семья похоронила десять лет назад, приходит на ужин. За столом для него уже накрыто.",
  "A relative buried ten years ago arrives for dinner. A place has already been set for him."
 ],
 [
  "Два враждующих дома назначили вас посредником. Каждый прислал письмо с одной и той же просьбой сорвать переговоры.",
  "Two feuding families name you as mediator. Both send letters asking you to sabotage the talks."
 ],
 [
  "В честь победы местной команды сегодня весь транспорт бесплатный. Водитель раздаёт флажки.",
  "The local team won, so all rides are free today. The driver hands out flags."
 ],
 [
  "Городские часы впервые за полвека отбивают полдень вовремя. На площади аплодируют.",
  "For the first time in fifty years, the town clock strikes noon on time. The square erupts in applause."
 ],
 [
  "Из-за визита посла центр закрыли до вечера. Пройти можно только в составе праздничного шествия.",
  "The ambassador’s visit closes downtown until evening. The only way through is to join the parade."
 ],
 [
  "Портовые рабочие объявили забастовку. Капитан ищет добровольцев для разгрузки лекарств до заката.",
  "Dockworkers go on strike. A captain needs volunteers to unload medicine before sunset."
 ],
 [
  "Граница открылась впервые за поколение. На вокзале вывесили списки тех, кто ищет родных.",
  "The border opens for the first time in a generation. Lists of people seeking relatives go up at the station."
 ],
 [
  "Совет отменил монополию гильдии. Теперь любой житель может открыть свою мастерскую.",
  "The council abolishes the guild monopoly. Anyone can now open a workshop."
 ],
 [
  "На коронацию прибывает второй наследник с подлинной печатью. Стража раскалывается на два лагеря.",
  "A second heir arrives at the coronation carrying the genuine seal. The guard splits into two camps."
 ],
 [
  "Столица объявляет о заключении мира. В тот же день с фронта возвращаются солдаты, уверенные, что война началась вчера.",
  "The capital announces peace. That same day, soldiers return from the front convinced the war began yesterday."
 ],
 [
  "Карманник зацепился рукавом за вашу сумку. Теперь он изо всех сил изображает случайного прохожего.",
  "A pickpocket snags his sleeve on your bag. He tries very hard to look like an innocent passerby."
 ],
 [
  "Двое спорят о результате дуэли на деревянных мечах. Вас зовут рассудить их.",
  "Two wooden-sword duelists dispute the score. They ask you to settle it."
 ],
 [
  "Курьер бросает вам свёрток и исчезает в толпе. Из-за угла уже выбегают его преследователи.",
  "A courier tosses you a parcel and vanishes into the crowd. His pursuers round the corner."
 ],
 [
  "Соперник предлагает гонку до маяка. На кону последнее место на корабле.",
  "A rival challenges you to a race to the lighthouse. The last berth aboard ship is at stake."
 ],
 [
  "За вашу поимку назначена награда. На объявлении верный портрет, но чужое имя.",
  "A bounty goes up for your capture. The poster bears your face and someone else’s name."
 ],
 [
  "После нападения на караван торговцы предлагают вам постоянное место в охране северного пути.",
  "After a caravan raid, merchants offer you a permanent post guarding the northern route."
 ],
 [
  "Из пропавшей экспедиции возвращается один человек. Он ведёт спасателей обратно и требует, чтобы вы шли первым, ведь на всех ловушках стоит ваша подпись.",
  "One explorer returns from a lost expedition. He wants you to lead the rescue party because every trap bears your signature."
 ],
 [
  "Крепость сдаётся без боя. Внутри гарнизон готовится к осаде со стороны подземных ходов и просит у победителей помощи.",
  "A fortress surrenders without a fight. Inside, the garrison is bracing for a siege from below and begs the victors for help."
 ],
 [
  "Между страницами библиотечной книги лежит засушенный цветок с запиской «Верни на страницу 42».",
  "A pressed flower falls from a library book. A note reads “Put me back on page 42.”"
 ],
 [
  "На дне чашки под тонким слоем сахара спрятан крошечный серебряный ключ.",
  "A tiny silver key lies beneath a thin layer of sugar at the bottom of the cup."
 ],
 [
  "На обороте билета проступает план здания. Одну комнату обвели и подписали «До полуночи».",
  "A floor plan appears on the back of your ticket. One room is circled and marked “Before midnight.”"
 ],
 [
  "Фотограф приносит снимки со вчерашней встречи. На каждом кто-то за окном держит табличку с новым словом.",
  "The photographer delivers yesterday’s pictures. In each one, someone outside the window holds up a different word."
 ],
 [
  "В семейном архиве находится договор о ежегодной выплате незнакомцу. Завтра срок очередного платежа.",
  "A family contract promises annual payments to a stranger. The next one is due tomorrow."
 ],
 [
  "Ключ от дома открывает ещё шесть дверей в городе. За каждой из них висит ваш портрет в разном возрасте.",
  "Your house key opens six other doors in town. Behind each hangs a portrait of you at a different age."
 ],
 [
  "В старой книге лежит письмо, адресованное вам через три года. Внутри подробный отчёт о поисках человека, который сейчас стоит рядом.",
  "An old book holds a letter addressed to you, dated three years from now. It details the search for the person standing beside you."
 ],
 [
  "В обсерватории находят вторую карту звёздного неба. Каждую ночь ещё одна звезда над городом меняет положение, совпадая с картой.",
  "A second star chart turns up at the observatory. Each night another star above the city moves to match it."
 ]
]
 const byId=id=>document.getElementById(id)
 const scene=byId('scene-rate'), out=byId('outcome')
 const topics=document.querySelectorAll('#category + p + table tr')
 const levels=ru?['Мелочь','Смена планов','Долгосрочные последствия','Новая сюжетная арка']:['Minor detail','Change of plans','Lasting consequences','New story arc']
 const roll=n=>1+Math.floor(Math.random()*n)
 let previous=-1
 function hint(){
   out.textContent=(ru?'Шанс события — ':'Event chance — ')+scene.value+(ru?'%. «Сразу получить событие» пропускает проверку D100.':'%. “Get an event now” skips the D100 check.')
 }
 function generate(skip){
   const rate=Number(scene.value), check=skip?null:roll(100)
   if(!skip && check>rate){
     out.textContent='D100 · '+check+' > '+rate+(ru?' — случайного события нет.':' — no random event.')
     return
   }
   const topic=roll(6), scale=roll(20), level=scale<=8?0:scale<=15?1:scale<=19?2:3
   let index=(topic-1)*8+level*2+roll(2)-1
   if(index===previous) index^=1
   previous=index
   out.textContent='D100 · '+(skip?(ru?'без проверки':'skipped'):check+' ≤ '+rate)+'\nD6 · '+topic+' — '+topics[topic].cells[1].textContent+'\nD20 · '+scale+' — '+levels[level]
   const story=document.createElement('strong')
   story.textContent=stories[index][ru?0:1]
   out.append(story)
 }
 scene.onchange=hint
 byId('roll-btn').onclick=()=>generate(false)
 byId('skip').onclick=()=>generate(true)
 hint()
})()