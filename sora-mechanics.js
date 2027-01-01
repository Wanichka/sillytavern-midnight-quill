(()=>{
 const scene=document.getElementById('scene-rate'),die=document.getElementById('die')
 function show(){
 const a=Number(die.value),b=Number(scene.value),hit=a<=b
 document.getElementById('face').textContent=a
 document.getElementById('outcome').textContent=a+(hit?' ≤ ':' > ')+b+' · '+(ru?(hit?'Событие сработало. Дальше идут D6 и D20.':'Случайного события нет.'):(hit?'Event triggered. Use D6 and D20 next.':'No random event.'))
 }
 scene.onchange=die.oninput=show
 document.getElementById('roll-btn').onclick=()=>{die.value=1+Math.floor(Math.random()*100);show()}
 show()
})()