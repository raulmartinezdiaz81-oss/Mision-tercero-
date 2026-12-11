/* Misión Tercero — datos (mundos, misiones, preguntas), utilidades,
   sonidos, estrellas y mapa de mundos. */
"use strict";
var $ = function(id){ return document.getElementById(id); };
function shuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i];a[i]=a[j];a[j]=t; } return a; }
function rand(min,max){ return Math.floor(Math.random()*(max-min+1))+min; }
function pick(a){ return a[Math.floor(Math.random()*a.length)]; }
var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ================= Datos: mundos, misiones y preguntas =================
   Cada pregunta: [pregunta, respuesta buena, respuesta mala, respuesta mala] */
var WORLDS = [
{ id:"mates", cls:"w-mates", badge:"×7", name:"Valle de los Números", subject:"Matemáticas",
  desc:"Corre entre bloques de números: tablas, sumas, el reloj y la tienda.",
  sky:["#5fc9ff","#bdefff"], hill:"#55c95e", hill2:"#93e887",
  missions:[
    {n:"Bloques de tablas", s:"Tablas 1–10", d:"Golpea el bloque con el resultado de la multiplicación.", gen:"tablas"},
    {n:"Sumas y restas", s:"Cálculo mental", d:"Suma y resta corriendo, sin pararte a pensar en una ficha.", gen:"sumas"},
    {n:"El reloj del valle", s:"Las horas", d:"La puerta solo se abre si sabes qué hora es.", gen:"reloj"},
    {n:"La tienda del zorro", s:"Dinero y vueltos", d:"Compra, paga y calcula cuánto te devuelven.", gen:"dinero"},
    {n:"Jefe final numérico", s:"Repaso general", d:"Un poco de todo para ganar la medalla del valle.", gen:"mixto"}
  ]},
{ id:"lengua", cls:"w-lengua", badge:"Aa", name:"Bosque de las Palabras", subject:"Lengua castellana",
  desc:"Ortografía, sílabas y frases escondidas entre los árboles.",
  sky:["#8f7bff","#d9ccff"], hill:"#7a5fd0", hill2:"#a68bf0",
  missions:[
    {n:"Bloques de ortografía", s:"Ortografía", d:"Elige la palabra bien escrita y abre la puerta.", q:[
      ["¿Cómo se escribe? 🚲","bicicleta","vizicleta","bicikleta"],
      ["¿Cómo se escribe? 🥚","huevo","uevo","guevo"],
      ["¿Cómo se escribe? 🌳","árbol","arbol","hárbol"],
      ["¿Cómo se escribe? 👟","zapato","sapato","zapatoh"],
      ["¿Cómo se escribe? 🎸","guitarra","gitarra","guitarha"],
      ["¿Cómo se escribe? 🧀","queso","keso","quesoh"]]},
    {n:"Río de sílabas", s:"Sílabas", d:"Cuenta las sílabas de cada palabra antes de saltar.", q:[
      ["¿Cuántas sílabas tiene «mariposa»?","4","3","5"],
      ["¿Cuántas sílabas tiene «sol»?","1","2","3"],
      ["¿Cuántas sílabas tiene «escuela»?","3","2","4"],
      ["¿Cuántas sílabas tiene «elefante»?","4","3","5"],
      ["¿Cuántas sílabas tiene «libro»?","2","3","1"],
      ["¿Cuántas sílabas tiene «ventana»?","3","2","4"]]},
    {n:"Atrapa la palabra", s:"Clases de palabras", d:"Verbos, sustantivos y adjetivos entre los bloques.", q:[
      ["En «El perro corre», ¿qué palabra es un verbo?","corre","perro","el"],
      ["¿Cuál de estas palabras es un sustantivo?","casa","corre","bonito"],
      ["En «La flor bonita», ¿qué palabra es un adjetivo?","bonita","flor","la"],
      ["¿Cuál de estas palabras es un verbo?","saltar","mesa","grande"],
      ["En «Mi hermano juega», ¿qué palabra es un sustantivo?","hermano","juega","mi"],
      ["¿Cuál de estas palabras es un adjetivo?","rápido","coche","conducir"]]},
    {n:"El tren de frases", s:"Orden de la frase", d:"Golpea la frase que está bien ordenada.", q:[
      ["¿Qué frase está bien?","El zorro salta alto","Salta zorro el alto","Alto el salta zorro"],
      ["¿Qué frase está bien?","María lee un cuento","Lee María cuento un","Un cuento María lee"],
      ["¿Qué frase está bien?","Los pájaros vuelan lejos","Vuelan los lejos pájaros","Lejos pájaros los vuelan"],
      ["¿Qué frase está bien?","Mi abuela cocina sopa","Cocina mi sopa abuela","Sopa abuela mi cocina"],
      ["¿Qué frase está bien?","El tren llega tarde","Llega el tarde tren","Tarde tren el llega"],
      ["¿Qué frase está bien?","Nosotros jugamos en el parque","Jugamos nosotros parque el en","En el jugamos parque nosotros"]]},
    {n:"Cuento a medias", s:"Comprensión lectora", d:"Lee el trocito y responde para seguir la historia.", q:[
      ["Lucía cogió el paraguas porque el cielo estaba gris. ¿Por qué lo cogió?","Porque podía llover","Porque hacía sol","Porque era de noche"],
      ["El zorro guardó las bellotas en su madriguera para el invierno. ¿Para cuándo las guardó?","Para el invierno","Para el verano","Para mañana"],
      ["Tomás llegó tarde porque el autobús se averió. ¿Por qué llegó tarde?","Se averió el autobús","Se quedó dormido","Perdió la mochila"],
      ["La tortuga ganó la carrera porque no se paró nunca. ¿Por qué ganó?","No se paró nunca","Corrió muy rápido","La liebre la ayudó"],
      ["Ana puso la planta al sol y la regó cada día. ¿Qué hacía cada día?","Regarla","Podarla","Esconderla"],
      ["El faro se enciende de noche para guiar a los barcos. ¿A quién guía?","A los barcos","A los pájaros","A los coches"]]}
  ]},
{ id:"english", cls:"w-english", badge:"Hi!", name:"English Island", subject:"English",
  desc:"Animales, colores y frases cortas saltando de bloque en bloque.",
  sky:["#4fc3ff","#c9f2ff"], hill:"#2f8cff", hill2:"#7cc4ff",
  missions:[
    {n:"Animal blocks", s:"Vocabulario · animales", d:"¿Cómo se dice cada animal en inglés?", q:[
      ["¿Cómo se dice «perro» en inglés?","dog","cat","bird"],
      ["¿Cómo se dice «gato» en inglés?","cat","dog","fish"],
      ["¿Cómo se dice «pájaro» en inglés?","bird","frog","bear"],
      ["¿Cómo se dice «pez» en inglés?","fish","bird","cat"],
      ["¿Cómo se dice «rana» en inglés?","frog","bear","dog"],
      ["¿Cómo se dice «oso» en inglés?","bear","frog","fish"]]},
    {n:"School blocks", s:"El cole y la casa", d:"Objetos del cole y de casa en inglés.", q:[
      ["¿Cómo se dice «libro» en inglés?","book","pencil","door"],
      ["¿Cómo se dice «lápiz» en inglés?","pencil","chair","book"],
      ["¿Cómo se dice «puerta» en inglés?","door","window","table"],
      ["¿Cómo se dice «silla» en inglés?","chair","door","pencil"],
      ["¿Cómo se dice «ventana» en inglés?","window","table","book"],
      ["¿Cómo se dice «mesa» en inglés?","table","window","chair"]]},
    {n:"Colours and numbers", s:"Colores y números", d:"Colores y números en inglés, a toda velocidad.", q:[
      ["¿Cómo se dice «rojo» en inglés?","red","blue","green"],
      ["¿Cómo se dice «azul» en inglés?","blue","yellow","red"],
      ["¿Cómo se dice «siete» en inglés?","seven","eight","six"],
      ["¿Cómo se dice «verde» en inglés?","green","blue","pink"],
      ["¿Cómo se dice «diez» en inglés?","ten","nine","two"],
      ["¿Cómo se dice «amarillo» en inglés?","yellow","green","red"]]},
    {n:"Frases locas", s:"Frases cortas", d:"Frases sencillas en inglés para abrir cada puerta.", q:[
      ["«I like apples» significa…","Me gustan las manzanas","No tengo manzanas","Quiero agua"],
      ["Completa: «I am eight years ___»","old","years","am"],
      ["«My name is Ana» significa…","Me llamo Ana","Tengo ocho años","Vivo en Ana"],
      ["Completa: «She ___ my friend»","is","am","are"],
      ["«Today is Friday» significa…","Hoy es viernes","Hoy es lunes","Mañana es viernes"],
      ["Completa: «I ___ a dog»","have","has","is"]]},
    {n:"Simon says", s:"Acciones", d:"Saltar, correr, nadar… ¿cómo se dice en inglés?", q:[
      ["¿Cómo se dice «saltar» en inglés?","jump","run","swim"],
      ["¿Cómo se dice «correr» en inglés?","run","read","sing"],
      ["¿Cómo se dice «nadar» en inglés?","swim","dance","jump"],
      ["¿Cómo se dice «leer» en inglés?","read","run","swim"],
      ["¿Cómo se dice «cantar» en inglés?","sing","read","dance"],
      ["¿Cómo se dice «bailar» en inglés?","dance","sing","jump"]]}
  ]},
{ id:"valencia", cls:"w-valencia", badge:"Val", name:"Terra Valenciana", subject:"Valencià",
  desc:"Vocabulari, ortografia i lectures curtes amb el zorro de guia.",
  sky:["#ffb35c","#ffe6bd"], hill:"#e86a4e", hill2:"#f59a76",
  missions:[
    {n:"El cofre valencià", s:"Ortografia", d:"Tria l'escriptura correcta en valencià.", q:[
      ["Com s'escriu «perro» en valencià? 🐶","gos","goss","goz"],
      ["Com s'escriu «queso» en valencià? 🧀","formatge","formache","formatxe"],
      ["Com s'escriu «mariposa» en valencià? 🦋","papallona","papayona","papallonna"],
      ["Com s'escriu «libro» en valencià? 📚","llibre","libre","llivra"],
      ["Com s'escriu «lluvia» en valencià? 🌧️","pluja","pluya","pluha"],
      ["Com s'escriu «escuela» en valencià? 🏫","escola","escuela","escol·la"]]},
    {n:"Colors i números", s:"Vocabulari", d:"Colors i números en valencià, saltant blocs.", q:[
      ["Com es diu «rojo» en valencià?","roig","blau","verd"],
      ["Com es diu «azul» en valencià?","blau","groc","roig"],
      ["Com es diu «verde» en valencià?","verd","blau","rosa"],
      ["Com es diu «amarillo» en valencià?","groc","verd","roig"],
      ["Com es diu «siete» en valencià?","set","vuit","sis"],
      ["Com es diu «diez» en valencià?","deu","nou","dos"]]},
    {n:"Completa la frase", s:"Gramàtica bàsica", d:"Tria la paraula que falta en cada frase.", q:[
      ["Jo ___ a l'escola cada dia","vaig","vas","va"],
      ["La meua germana ___ Anna","es diu","em dic","et dius"],
      ["Nosaltres ___ al parc","anem","aneu","van"],
      ["El gos ___ molt ràpid","corre","corren","correm"],
      ["Tu ___ un llibre nou","tens","tinc","té"],
      ["Ells ___ a futbol els divendres","juguen","juguem","jugue"]]},
    {n:"Traductor exprés", s:"Traducció", d:"Passa les paraules del castellà al valencià.", q:[
      ["«Ventana» en valencià és…","finestra","porta","taula"],
      ["«Puerta» en valencià és…","porta","finestra","cadira"],
      ["«Silla» en valencià és…","cadira","taula","porta"],
      ["«Mesa» en valencià és…","taula","cadira","finestra"],
      ["«Niño» en valencià és…","xiquet","xiqueta","home"],
      ["«Casa» en valencià és…","casa","carrer","poble"]]},
    {n:"Llig i respon", s:"Comprensió lectora", d:"Una lectura curta i preguntes per avançar.", q:[
      ["Marta va agafar el paraigua perquè plovia. Per què el va agafar?","Perquè plovia","Perquè feia sol","Perquè era de nit"],
      ["El zorro va guardar les aglans per a l'hivern. Per a quan les va guardar?","Per a l'hivern","Per a l'estiu","Per a demà"],
      ["Pau va arribar tard perquè l'autobús es va avariar. Per què va arribar tard?","Es va avariar l'autobús","Es va adormir","Va perdre la motxilla"],
      ["La tortuga va guanyar perquè no es va parar mai. Per què va guanyar?","No es va parar mai","Va córrer molt ràpid","La llebre la va ajudar"],
      ["Anna regava la planta cada dia. Què feia cada dia?","Regar-la","Podar-la","Amagar-la"],
      ["El far s'encén de nit per a guiar els vaixells. A qui guia?","Als vaixells","Als ocells","Als cotxes"]]}
  ]},
{ id:"medio", cls:"w-medio", badge:"🌿", name:"Bosque Vivo", subject:"Conocimiento del Medio",
  desc:"Animales, el agua, el cuerpo humano y los mapas, en modo explorador.",
  sky:["#63d8c8","#d2f7ee"], hill:"#12a56b", hill2:"#5fd68f",
  missions:[
    {n:"Clasifica el animal", s:"Grupos de animales", d:"¿Mamífero, ave, pez, reptil o anfibio?", q:[
      ["🐶 El perro es un…","Mamífero","Ave","Pez"],
      ["🦅 El águila es un…","Ave","Mamífero","Reptil"],
      ["🦈 El tiburón es un…","Pez","Mamífero","Anfibio"],
      ["🐸 La rana es un…","Anfibio","Reptil","Pez"],
      ["🐍 La serpiente es un…","Reptil","Anfibio","Ave"],
      ["🐳 La ballena es un…","Mamífero","Pez","Ave"]]},
    {n:"¿Quién se come a quién?", s:"Cadenas alimentarias", d:"Ordena quién se come a quién en el bosque.", q:[
      ["¿Quién se come la hierba?","El conejo","El zorro","El águila"],
      ["¿Quién puede comerse al conejo?","El zorro","La hierba","La mariposa"],
      ["Las plantas fabrican su comida con…","La luz del sol","La lluvia de noche","La tierra sola"],
      ["¿Quién se come a los insectos?","El pájaro","La hierba","La flor"],
      ["En una cadena alimentaria, las plantas son…","Productoras","Carnívoras","Depredadoras"],
      ["Un animal que solo come plantas es…","Herbívoro","Carnívoro","Omnívoro"]]},
    {n:"Laboratorio del agua", s:"Estados del agua", d:"Calienta, enfría y mira cómo cambia el agua.", q:[
      ["El hielo es agua en estado…","Sólido","Líquido","Gas"],
      ["El vapor es agua en estado…","Gas","Sólido","Líquido"],
      ["Al calentar el agua, se convierte en…","Vapor","Hielo","Nieve"],
      ["Al enfriar mucho el agua, se convierte en…","Hielo","Vapor","Lluvia"],
      ["Las nubes están formadas por…","Gotitas de agua","Humo","Algodón"],
      ["El agua de un vaso está en estado…","Líquido","Sólido","Gas"]]},
    {n:"Explorador de mapas", s:"Orientación y mapas", d:"Puntos cardinales y planos para no perderse.", q:[
      ["¿Por dónde sale el sol?","Por el este","Por el oeste","Por el norte"],
      ["¿Por dónde se pone el sol?","Por el oeste","Por el este","Por el sur"],
      ["¿Qué instrumento sirve para orientarse?","La brújula","El termómetro","La regla"],
      ["En un mapa, el norte suele estar…","Arriba","Abajo","A la izquierda"],
      ["Un plano sirve para ver…","Un lugar desde arriba","Las estrellas","El interior del cuerpo"],
      ["El punto cardinal contrario al norte es…","El sur","El este","El oeste"]]},
    {n:"El cuerpo humano", s:"El cuerpo", d:"Huesos, corazón y sentidos entre los bloques.", q:[
      ["¿Qué órgano bombea la sangre?","El corazón","El pulmón","El estómago"],
      ["¿Con qué respiramos?","Con los pulmones","Con el corazón","Con los huesos"],
      ["El conjunto de huesos se llama…","Esqueleto","Músculo","Piel"],
      ["¿Qué sentido usamos para oír?","El oído","La vista","El olfato"],
      ["¿Dónde se digiere la comida?","En el estómago","En el corazón","En los pulmones"],
      ["Los músculos sirven para…","Mover el cuerpo","Respirar","Ver"]]}
  ]}
];
function worldById(id){ for(var i=0;i<WORLDS.length;i++) if(WORLDS[i].id===id) return WORLDS[i]; return WORLDS[0]; }

/* ---------- Generadores de Matemáticas ---------- */
function optsAround(answer, spread){
  var opts=[answer];
  while(opts.length<3){
    var fake=answer+rand(-spread,spread);
    if(fake>=0 && opts.indexOf(fake)<0) opts.push(fake);
  }
  return opts;
}
function genQuestion(kind){
  var a,b,ans;
  if(kind==="tablas"){
    a = Math.random()<0.45 ? pick([7,8]) : rand(2,10);
    b = rand(2,10); ans=a*b;
    return {text:"¿Cuánto es "+a+" × "+b+"?", options:optsAround(ans,12), answer:ans};
  }
  if(kind==="sumas"){
    if(Math.random()<0.5){ a=rand(24,486); b=rand(18,379); ans=a+b;
      return {text:"¿Cuánto es "+a+" + "+b+"?", options:optsAround(ans,30), answer:ans}; }
    a=rand(120,890); b=rand(35,a-20); ans=a-b;
    return {text:"¿Cuánto es "+a+" − "+b+"?", options:optsAround(ans,30), answer:ans};
  }
  if(kind==="reloj"){
    var h=rand(1,12), half=Math.random()<0.5;
    var good=h+":"+(half?"30":"00");
    var w1=(h%12+1)+":"+(half?"30":"00");
    var w2=h+":"+(half?"00":"30");
    return {text:"La aguja corta está en el "+h+" y la larga en el "+(half?"6":"12")+". ¿Qué hora es?",
      options:[good,w1,w2], answer:good};
  }
  if(kind==="dinero"){
    var price=rand(2,17), pay=pick([5,10,20,20,50]);
    if(pay<=price) pay=price+rand(1,9);
    ans=pay-price;
    return {text:"Algo cuesta "+price+" € y pagas con "+pay+" €. ¿Cuánto te devuelven?",
      options:optsAround(ans,4).map(function(v){return v+" €";}), answer:ans+" €"};
  }
  return genQuestion(pick(["tablas","sumas","reloj","dinero"]));
}
function missionQuestions(world, missionIdx){
  var m=world.missions[missionIdx], out=[], i;
  if(m.gen){
    var seen={};
    while(out.length<6){
      var q=genQuestion(m.gen);
      if(!seen[q.text]){ seen[q.text]=1; out.push(q); }
    }
    return out;
  }
  var list=shuffle(m.q);
  for(i=0;i<Math.min(6,list.length);i++){
    out.push({text:list[i][0], options:[list[i][1],list[i][2],list[i][3]], answer:list[i][1]});
  }
  return out;
}

/* ================= Progreso guardado (siempre) =================
   Se guarda en localStorage con la clave mision-tercero-progreso-v1
   y se recupera al cargar la página, para que las estrellas, los
   puntos, las misiones y las medallas no se pierdan al cerrar la web. */
var PROGRESS_KEY="mision-tercero-progreso-v1";
function defaultProgress(){
  return {stars:0, points:0, level:1, completed:{}, unlocked:{}, medals:{},
    totals:{missions:0, stars:0, correct:0, stomps:0, wins:0}, last:null};
}
var progress=defaultProgress();
function levelFor(points){ return Math.floor(points/1000)+1; }
function loadProgress(){
  try{
    var raw=localStorage.getItem(PROGRESS_KEY);
    if(!raw) return;
    var p=JSON.parse(raw);
    if(!p || typeof p!=="object") return;
    progress=defaultProgress();
    if(typeof p.stars==="number" && p.stars>0) progress.stars=Math.floor(p.stars);
    if(typeof p.points==="number" && p.points>0) progress.points=Math.floor(p.points);
    if(p.completed && typeof p.completed==="object") progress.completed=p.completed;
    if(p.unlocked && typeof p.unlocked==="object") progress.unlocked=p.unlocked;
    if(p.medals && typeof p.medals==="object") progress.medals=p.medals;
    if(p.totals && typeof p.totals==="object"){
      var t=p.totals;
      progress.totals.missions=t.missions|0; progress.totals.stars=t.stars|0;
      progress.totals.correct=t.correct|0; progress.totals.stomps=t.stomps|0;
      progress.totals.wins=t.wins|0;
    }
    if(p.last && p.last.world && typeof p.last.mission==="number") progress.last=p.last;
    progress.level=levelFor(progress.points);
  }catch(e){ progress=defaultProgress(); }
}
function saveProgress(){
  try{ localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress)); }catch(e){}
}
function missionKey(worldId,missionIdx){ return worldId+":"+missionIdx; }
function nextMissionIndex(worldId){
  var w=worldById(worldId), i;
  for(i=0;i<w.missions.length;i++) if(!progress.completed[missionKey(worldId,i)]) return i;
  return w.missions.length;
}
function progressCorrect(){ progress.totals.correct++; saveProgress(); }
function progressStomp(){ progress.totals.stomps++; saveProgress(); }
function progressLast(worldId,missionIdx){
  progress.last={world:worldId, mission:missionIdx};
  saveProgress();
}
function completeMission(worldId,missionIdx,runStars,hearts){
  var key=missionKey(worldId,missionIdx);
  var prev=progress.completed[key];
  var best=prev ? Math.max(prev.best||0, runStars||0) : (runStars||0);
  progress.completed[key]={best:best, hearts:hearts, date:Date.now()};
  progress.totals.missions=Object.keys(progress.completed).length;
  progress.totals.wins++;
  var w=worldById(worldId);
  progress.unlocked[worldId]=nextMissionIndex(worldId);
  var allDone=true;
  for(var i=0;i<w.missions.length;i++) if(!progress.completed[missionKey(worldId,i)]) allDone=false;
  if(allDone) progress.medals[worldId]={date:Date.now()};
  saveProgress();
  renderProgress();
  renderWorld(w);
}
function resetProgress(){
  try{ localStorage.removeItem(PROGRESS_KEY); }catch(e){}
  progress=defaultProgress();
  saveProgress();
  renderProgress();
  renderWorld(currentWorld);
  var msg=$("resetMsg");
  if(msg) msg.textContent="Progreso borrado. ¡A empezar de cero, explorador!";
}

/* ================= Estrellas y sonido ================= */
function addStars(n, el){
  n=n||0;
  progress.stars+=n;
  progress.points+=n*10;
  progress.totals.stars+=n;
  progress.level=levelFor(progress.points);
  $("hudStars").textContent=progress.stars;
  $("hudPoints").textContent=progress.points;
  $("modalStars").textContent=progress.stars;
  $("hudLevel").textContent=progress.level;
  var hud=$("hud"); hud.classList.remove("pop"); void hud.offsetWidth; hud.classList.add("pop");
  if(el){
    var r=el.getBoundingClientRect(), f=document.createElement("div");
    f.className="float-star"; f.textContent="+"+n+" ★";
    f.style.left=(r.left+r.width/2-26)+"px"; f.style.top=(r.top-8)+"px";
    document.body.appendChild(f);
    setTimeout(function(){ f.remove(); },1200);
  }
  saveProgress();
  renderProgress();
}
function confetti(){
  if(REDUCED) return;
  var box=$("confetti"), colors=["#ffc93c","#ff6257","#2ee6c8","#8b6cf0","#2f8cff","#ff6b9d"];
  for(var i=0;i<80;i++){
    var p=document.createElement("i");
    p.style.left=Math.random()*100+"vw";
    p.style.background=colors[i%colors.length];
    p.style.animationDuration=(1.6+Math.random()*1.7)+"s";
    p.style.animationDelay=(Math.random()*0.5)+"s";
    box.appendChild(p);
  }
  setTimeout(function(){ box.innerHTML=""; },4400);
}
var audioCtx=null;
function ac(){
  if(!audioCtx) audioCtx=new (window.AudioContext||window.webkitAudioContext)();
  if(audioCtx.state==="suspended") audioCtx.resume();
  return audioCtx;
}
function tone(freq,dur,delay,type,vol,slideTo){
  try{
    var c=ac(), t=c.currentTime+(delay||0);
    var o=c.createOscillator(), g=c.createGain();
    o.type=type||"sine";
    o.frequency.setValueAtTime(freq,t);
    if(slideTo) o.frequency.exponentialRampToValueAtTime(slideTo,t+dur);
    g.gain.setValueAtTime(vol||.12,t);
    g.gain.exponentialRampToValueAtTime(.001,t+dur);
    o.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t+dur+.02);
  }catch(e){}
}
function sndJump(){ tone(340,.22,0,"sine",.13,780); }
function sndCoin(){ tone(1046,.12,0,"triangle",.13); tone(1568,.24,.08,"triangle",.13); }
function sndGood(){ [660,880,1320].forEach(function(f,i){ tone(f,.24,i*.09,"triangle",.14); }); }
function sndBad(){ tone(240,.26,0,"sawtooth",.06,150); }
function sndStomp(){ tone(520,.18,0,"square",.08,140); tone(880,.2,.1,"triangle",.12); }
function sndHurt(){ tone(420,.3,0,"sawtooth",.07,180); }
function sndWin(){ [523,659,784,1046,1318].forEach(function(f,i){ tone(f,.36,i*.12,"triangle",.15); }); }

/* ================= Mapa de mundos y niveles ================= */
var worldsEl=$("worlds"), panelEl=$("missionPanel"), launchersEl=$("launchers"), chipsEl=$("levelChips");
WORLDS.forEach(function(w,i){
  var b=document.createElement("button");
  b.type="button";
  b.className="world "+w.cls+(i===0?" active":"");
  b.setAttribute("role","tab");
  b.setAttribute("aria-label","Ver las misiones de "+w.subject);
  b.innerHTML='<span class="w-check">✓</span><span class="w-medal" data-medal="'+w.id+'"></span><span class="w-badge">'+w.badge+'</span><h3>'+w.name+'</h3><p>'+w.subject+'</p>'+
    '<span class="w-count" data-wcount="'+w.id+'">5 MISIONES</span>';
  b.addEventListener("click",function(){
    worldsEl.querySelectorAll(".world").forEach(function(x){ x.classList.remove("active"); });
    b.classList.add("active");
    renderWorld(w);
    tone(720,.14,0,"triangle",.09,1080);
  });
  worldsEl.appendChild(b);

  var l=document.createElement("button");
  l.type="button";
  l.className="launcher "+w.cls;
  l.setAttribute("data-open-level",w.id);
  l.setAttribute("data-mission","0");
  l.innerHTML='<span class="l-block" aria-hidden="true">?</span><h3>'+w.subject+'</h3><p>'+w.desc+'</p>'+
    '<span class="l-play">▶ Jugar este mundo</span><span class="l-done" data-wdone="'+w.id+'"></span>';
  launchersEl.appendChild(l);

  var chip=document.createElement("button");
  chip.type="button";
  chip.className="level-chip";
  chip.textContent=w.subject;
  chip.setAttribute("data-open-level",w.id);
  chip.setAttribute("data-mission","0");
  chip.setAttribute("data-chip",w.id);
  chipsEl.appendChild(chip);
});
var currentWorld=WORLDS[0];
function renderWorld(w){
  currentWorld=w;
  var medal=progress.medals[w.id]?" 🏅 ¡Medalla de este mundo conseguida!":"";
  var html="<h3>"+w.name+" · "+w.subject+"</h3><p class='mp-sub'>"+w.desc+
    " Toca una misión y se abrirá el juego del zorro en una ventana."+medal+"</p><div class='missions'>";
  w.missions.forEach(function(m,i){
    var done=progress.completed[missionKey(w.id,i)];
    var next=nextMissionIndex(w.id);
    var status, cls="";
    if(done){ status="✓ Completada · mejor: "+done.best+" ★"; cls=" done"; }
    else if(i===next){ status="★ Desbloqueada · ¡a por ella!"; cls=" next"; }
    else { status="▶ Jugar"; }
    html+="<button type='button' class='mission"+cls+"' data-open-level='"+w.id+"' data-mission='"+i+"'>"+
      "<span class='m-num'>MISIÓN "+(i+1)+"</span><h4>"+m.n+"</h4><p>"+m.d+"</p>"+
      "<span class='m-skill'>"+m.s+"</span><span class='m-status'>"+status+"</span><span class='m-play'>▶ Jugar</span></button>";
  });
  panelEl.innerHTML=html+"</div>";
}
renderWorld(WORLDS[0]);

/* ================= Resumen de progreso y «Seguir jugando» ================= */
function renderProgress(){
  var stars=progress.stars, points=progress.points, level=progress.level;
  var intoLevel=points-(level-1)*1000;
  var pct=Math.min(100,Math.round(intoLevel/10));
  var set=function(id,txt){ var el=$(id); if(el) el.textContent=txt; };
  set("progStars",stars);
  set("progPoints",points);
  set("progLevel",level);
  set("progMissions",progress.totals.missions+" / 25");
  set("progMedals",Object.keys(progress.medals).length+" / 5");
  set("progNext","Faltan "+(1000-intoLevel)+" puntos para el nivel "+(level+1));
  var bar=$("progBarFill"); if(bar) bar.style.width=pct+"%";
  var resume=$("resumeBtn");
  if(resume){
    if(progress.last){
      var w=worldById(progress.last.world);
      var m=w.missions[Math.max(0,Math.min(progress.last.mission,w.missions.length-1))];
      resume.hidden=false;
      resume.setAttribute("data-open-level",w.id);
      resume.setAttribute("data-mission",String(progress.last.mission));
      set("resumeLabel","▶ Seguir jugando: "+m.n+" · "+w.subject);
    }else resume.hidden=true;
  }
  document.querySelectorAll("[data-medal]").forEach(function(el){
    el.textContent=progress.medals[el.getAttribute("data-medal")]?"🏅":"";
  });
  document.querySelectorAll("[data-wcount]").forEach(function(el){
    var wid=el.getAttribute("data-wcount"), w=worldById(wid), done=0;
    for(var i=0;i<w.missions.length;i++) if(progress.completed[missionKey(wid,i)]) done++;
    el.textContent=done===0?"5 MISIONES":done+" / 5 COMPLETADAS"+(progress.medals[wid]?" · 🏅 MEDALLA":"");
  });
  document.querySelectorAll("[data-wdone]").forEach(function(el){
    var wid=el.getAttribute("data-wdone"), w=worldById(wid), done=0;
    for(var i=0;i<w.missions.length;i++) if(progress.completed[missionKey(wid,i)]) done++;
    el.textContent=done>0?done+" ✓ completada"+(done>1?"s":""):"";
  });
}

/* Borrar mi progreso: hay que tocar dos veces para confirmar. */
var resetBtn=$("resetProgressBtn");
if(resetBtn){
  var resetArmed=false, resetTimer=null;
  resetBtn.addEventListener("click",function(){
    if(!resetArmed){
      resetArmed=true;
      resetBtn.textContent="¿Seguro? Toca otra vez para borrarlo todo";
      resetBtn.classList.add("armed");
      resetTimer=setTimeout(function(){
        resetArmed=false;
        resetBtn.textContent="Borrar mi progreso";
        resetBtn.classList.remove("armed");
      },4000);
    }else{
      clearTimeout(resetTimer);
      resetArmed=false;
      resetBtn.textContent="Borrar mi progreso";
      resetBtn.classList.remove("armed");
      resetProgress();
    }
  });
}

/* ================= Arranque: recuperar el progreso guardado ================= */
loadProgress();
$("hudStars").textContent=progress.stars;
$("hudPoints").textContent=progress.points;
$("modalStars").textContent=progress.stars;
$("hudLevel").textContent=progress.level;
renderWorld(currentWorld);
renderProgress();
