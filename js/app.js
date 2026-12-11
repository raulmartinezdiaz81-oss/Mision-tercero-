/* Misión Tercero — datos (mundos, misiones, preguntas), utilidades,
   sonidos, estrellas, progreso guardado y mapa de mundos. */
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

/* ================= Progreso guardado (localStorage) =================
   Se guarda todo, siempre, en este dispositivo: estrellas, puntos,
   nivel, misiones completadas, desbloqueos (siguiente misión, niveles
   y medallas de mundo), totales y la última misión jugada. Se guarda
   en cada premio y se restaura al cargar la página. */
var SAVE_KEY="mision-tercero-progreso-v1";
var saveDirty=false;
/* En la vista previa dentro de la app el almacenamiento puede estar
   bloqueado o borrarse al cerrar: antes eso fallaba en silencio y el
   progreso se perdía sin aviso. Ahora se comprueba de verdad (escribir
   y leer de vuelta) y, si no se puede guardar aquí, se avisa en la
   página y se ofrece el código de progreso para recuperarlo siempre. */
function probeStorage(){
  try{
    var k=SAVE_KEY+"-test";
    window.localStorage.setItem(k,"1");
    var ok=window.localStorage.getItem(k)==="1";
    window.localStorage.removeItem(k);
    return ok;
  }catch(e){ return false; }
}
var storageAvailable=probeStorage();
var lastSaveVerified=null;
function updateSaveStatus(){
  var el=$("saveStatus"); if(!el) return;
  if(lastSaveVerified===true){
    el.className=""; el.id="saveStatus";
    el.textContent="✓ Progreso guardado en este navegador. Copia tu código por si cambias de móvil o de navegador.";
  }else if(!storageAvailable||lastSaveVerified===false){
    el.className="warn";
    el.textContent="⚠️ Aquí el navegador no deja guardar el progreso entre visitas. Copia tu código de progreso y pégalo al volver para recuperarlo todo.";
  }else{
    el.className="";
    el.textContent="El progreso se guarda en este navegador; copia tu código para no perderlo nunca.";
  }
}
function cleanNum(v){ v=Math.floor(Number(v)); return isFinite(v)&&v>0?v:0; }
function defaultProgress(){
  var p={version:1,stars:0,points:0,level:1,completed:{},
    unlocked:{worlds:[],missions:{},levels:[1],medals:[]},
    totals:{coins:0,gates:0,stomps:0,wins:0},lastPlayed:null,updatedAt:null};
  WORLDS.forEach(function(w){ p.unlocked.worlds.push(w.id); p.unlocked.missions[w.id]=[0]; });
  return p;
}
function deriveUnlocked(p){
  p.level=Math.floor(p.stars/100)+1;
  var medals=[];
  WORLDS.forEach(function(w){
    var done=0;
    if(!Array.isArray(p.unlocked.missions[w.id])) p.unlocked.missions[w.id]=[0];
    w.missions.forEach(function(m,i){
      if(p.completed[w.id+":"+i]){
        done++;
        if(i+1<w.missions.length && p.unlocked.missions[w.id].indexOf(i+1)<0)
          p.unlocked.missions[w.id].push(i+1);
      }
    });
    p.unlocked.missions[w.id].sort(function(a,b){ return a-b; });
    if(done>=w.missions.length) medals.push(w.id);
  });
  p.unlocked.medals=medals;
  p.unlocked.levels=[];
  for(var l=1;l<=p.level;l++) p.unlocked.levels.push(l);
  return p;
}
function sanitizeProgress(raw){
  var p=defaultProgress();
  if(!raw||typeof raw!=="object") return deriveUnlocked(p);
  p.stars=cleanNum(raw.stars);
  p.points=cleanNum(raw.points);
  if(!p.points&&p.stars) p.points=p.stars*10;
  if(raw.completed&&typeof raw.completed==="object"){
    WORLDS.forEach(function(w){ w.missions.forEach(function(m,i){
      var c=raw.completed[w.id+":"+i];
      if(c&&typeof c==="object"&&cleanNum(c.completions)>0){
        p.completed[w.id+":"+i]={completions:cleanNum(c.completions),
          bestCoins:cleanNum(c.bestCoins),
          bestHearts:Math.min(3,cleanNum(c.bestHearts)),
          lastCompletedAt:typeof c.lastCompletedAt==="string"?c.lastCompletedAt:null};
      }else if(c&&typeof c==="object"&&(typeof c.best==="number"||typeof c.hearts==="number"||typeof c.date==="number")){
        /* Progreso guardado por la versión anterior del repo
           (misma clave, forma {best, hearts, date}): se conserva
           como una misión completada, para no perder lo jugado. */
        p.completed[w.id+":"+i]={completions:1,
          bestCoins:cleanNum(c.best),bestHearts:Math.min(3,cleanNum(c.hearts)),
          lastCompletedAt:typeof c.date==="number"?new Date(c.date).toISOString():null};
      }else if(c===true){
        p.completed[w.id+":"+i]={completions:1,bestCoins:0,bestHearts:0,lastCompletedAt:null};
      }
    }); });
  }
  if(raw.unlocked&&raw.unlocked.missions&&typeof raw.unlocked.missions==="object"){
    WORLDS.forEach(function(w){
      var list=raw.unlocked.missions[w.id];
      if(Array.isArray(list)) list.forEach(function(i){
        i=cleanNum(i);
        if(i<w.missions.length&&p.unlocked.missions[w.id].indexOf(i)<0)
          p.unlocked.missions[w.id].push(i);
      });
    });
  }
  if(raw.totals&&typeof raw.totals==="object"){
    ["coins","gates","stomps","wins"].forEach(function(k){ p.totals[k]=cleanNum(raw.totals[k]); });
    if(typeof raw.totals.correct==="number") p.totals.gates=Math.max(p.totals.gates,cleanNum(raw.totals.correct));
  }
  if(raw.lastPlayed&&typeof raw.lastPlayed==="object"){
    var lw=worldById(raw.lastPlayed.worldId);
    if(lw.id===raw.lastPlayed.worldId){
      var mi=cleanNum(raw.lastPlayed.missionIdx);
      if(mi<lw.missions.length) p.lastPlayed={worldId:lw.id,missionIdx:mi};
    }
  }
  else if(raw.last&&typeof raw.last==="object"){
    /* Última misión de la versión anterior: {world, mission} */
    var lw2=worldById(raw.last.world);
    if(lw2.id===raw.last.world){
      var mi2=cleanNum(raw.last.mission);
      if(mi2<lw2.missions.length) p.lastPlayed={worldId:lw2.id,missionIdx:mi2};
    }
  }
  p.updatedAt=typeof raw.updatedAt==="string"?raw.updatedAt:null;
  return deriveUnlocked(p);
}
function loadProgress(){
  try{
    var raw=window.localStorage.getItem(SAVE_KEY);
    if(raw) return sanitizeProgress(JSON.parse(raw));
  }catch(e){ /* almacenamiento no disponible: se juega en memoria */ }
  return defaultProgress();
}
var save=loadProgress();
var totalStars=save.stars, totalPoints=save.points;
var currentWorldId="mates";
function persistProgress(){
  save.stars=totalStars; save.points=totalPoints;
  deriveUnlocked(save);
  save.updatedAt=new Date().toISOString();
  try{
    var raw=JSON.stringify(save);
    window.localStorage.setItem(SAVE_KEY,raw);
    /* Leer de vuelta: solo se da por guardado si lo leído coincide */
    var back=JSON.parse(window.localStorage.getItem(SAVE_KEY));
    lastSaveVerified=!!back&&back.stars===save.stars&&
      back.points===save.points&&back.updatedAt===save.updatedAt;
    storageAvailable=lastSaveVerified;
    if(lastSaveVerified) saveDirty=false;
  }catch(e){
    lastSaveVerified=false; storageAvailable=false;
  }
  updateSaveStatus();
  return lastSaveVerified;
}
function completedCount(){ return Object.keys(save.completed).length; }
function worldCompletedCount(worldId){
  var n=0;
  worldById(worldId).missions.forEach(function(m,i){ if(save.completed[worldId+":"+i]) n++; });
  return n;
}
function fmt(n){ return n.toLocaleString("es-ES"); }
function refreshProgressUI(skipPanel){
  deriveUnlocked(save);
  updateSaveStatus();
  $("hudStars").textContent=fmt(totalStars);
  $("modalStars").textContent=fmt(totalStars);
  $("hudLevel").textContent=save.level;
  if($("hudPoints")) $("hudPoints").textContent=fmt(totalPoints);
  if($("progStars")){
    $("progStars").textContent=fmt(totalStars);
    $("progPoints").textContent=fmt(totalPoints);
    $("progMissions").textContent=completedCount()+"/25";
    $("progLevel").textContent=save.level;
    $("progBarFill").style.width=(totalStars%100)+"%";
    $("progNext").textContent="Te faltan "+(100-(totalStars%100))+
      " ★ para el nivel "+(save.level+1);
  }
  document.querySelectorAll("[data-world-count]").forEach(function(el){
    var done=worldCompletedCount(el.getAttribute("data-world-count"));
    el.textContent=done>=5?"🏅 Mundo completado · 5/5":
      done>0?"✓ "+done+"/5 misiones completadas":"5 MISIONES";
  });
  document.querySelectorAll("[data-launcher-progress]").forEach(function(el){
    var done=worldCompletedCount(el.getAttribute("data-launcher-progress"));
    el.hidden=!done;
    el.textContent=done>=5?"🏅 Mundo completado":"✓ "+done+"/5 misiones completadas";
  });
  var lp=save.lastPlayed;
  ["continueBtn","navPlayBtn"].forEach(function(id){
    var b=$(id); if(!b) return;
    b.setAttribute("data-open-level",lp?lp.worldId:"mates");
    b.setAttribute("data-mission",lp?String(lp.missionIdx):"0");
  });
  var cb=$("continueBtn");
  if(cb){
    if(lp){
      var w=worldById(lp.worldId);
      cb.textContent="▶ Seguir jugando";
      cb.title=w.subject+" · "+w.missions[lp.missionIdx].n;
      cb.setAttribute("aria-label","Seguir jugando: "+w.subject+" · "+w.missions[lp.missionIdx].n);
    }else{
      cb.textContent="▶ Jugar con el zorro";
      cb.removeAttribute("title");
      cb.removeAttribute("aria-label");
    }
  }
  if(!skipPanel && typeof renderWorld==="function" &&
     $("missionPanel") && $("missionPanel").innerHTML)
    renderWorld(worldById(currentWorldId));
}
function recordLastPlayed(worldId,missionIdx){
  var w=worldById(worldId);
  if(w.id!==worldId) return;
  missionIdx=Math.max(0,Math.min(cleanNum(missionIdx),w.missions.length-1));
  if(!save.lastPlayed||save.lastPlayed.worldId!==worldId||
     save.lastPlayed.missionIdx!==missionIdx){
    save.lastPlayed={worldId:worldId,missionIdx:missionIdx};
    saveDirty=true; persistProgress(); refreshProgressUI(true);
  }
}
function markMissionCompleted(worldId,missionIdx,coins,hearts){
  var key=worldId+":"+missionIdx, prev=save.completed[key];
  save.completed[key]={
    completions:(prev?prev.completions:0)+1,
    bestCoins:Math.max(prev?prev.bestCoins:0,cleanNum(coins)),
    bestHearts:Math.max(prev?prev.bestHearts:0,Math.min(3,cleanNum(hearts))),
    lastCompletedAt:new Date().toISOString()};
  save.totals.wins++;
  save.lastPlayed={worldId:worldId,missionIdx:missionIdx};
  deriveUnlocked(save);
  saveDirty=true; persistProgress(); refreshProgressUI(true);
  var w=worldById(worldId);
  return {firstTime:!prev,
    worldComplete:worldCompletedCount(worldId)>=w.missions.length,
    nextMission:missionIdx+1<w.missions.length?w.missions[missionIdx+1].n:null};
}
/* Si se juega en otra pestaña, este mapa se pone al día solo */
window.addEventListener("storage",function(e){
  if(e.key!==SAVE_KEY) return;
  try{
    save=e.newValue?sanitizeProgress(JSON.parse(e.newValue)):defaultProgress();
  }catch(err){ return; }
  totalStars=save.stars; totalPoints=save.points;
  refreshProgressUI();
});
document.addEventListener("visibilitychange",function(){
  if(document.hidden&&saveDirty) persistProgress();
});
window.addEventListener("beforeunload",function(){
  if(saveDirty) persistProgress();
});
window.addEventListener("pagehide",function(){
  if(saveDirty) persistProgress();
});
/* Borrar el progreso: dos pulsaciones, para que no sea un accidente */
var resetArmed=false, resetTimer=null, resetBtn=$("resetProgress");
if(resetBtn) resetBtn.addEventListener("click",function(){
  if(!resetArmed){
    resetArmed=true;
    resetBtn.textContent="¿Seguro? Pulsa otra vez para borrar todo el progreso";
    resetBtn.classList.add("armed");
    resetTimer=setTimeout(function(){
      resetArmed=false;
      resetBtn.textContent="Borrar mi progreso";
      resetBtn.classList.remove("armed");
    },4000);
    return;
  }
  clearTimeout(resetTimer);
  resetArmed=false;
  resetBtn.textContent="Borrar mi progreso";
  resetBtn.classList.remove("armed");
  try{ window.localStorage.removeItem(SAVE_KEY); }catch(e){}
  save=defaultProgress(); totalStars=0; totalPoints=0; saveDirty=false;
  lastSaveVerified=null; storageAvailable=probeStorage();
  refreshProgressUI();
});

/* ================= Código de progreso =================
   Un código copiable con todo el progreso (estrellas, puntos,
   misiones completadas, desbloqueos y última misión). Es la garantía
   cuando el navegador no deja guardar entre visitas —como pasa en la
   vista previa dentro de la app— y sirve para pasar el progreso a
   otro móvil, a la tablet o a la web. */
function codeChecksum(s){
  var h=5381;
  for(var i=0;i<s.length;i++) h=((h<<5)+h+s.charCodeAt(i))>>>0;
  return h.toString(36);
}
function makeProgressCode(){
  save.stars=totalStars; save.points=totalPoints;
  deriveUnlocked(save);
  var json=JSON.stringify(save);
  var b64=btoa(unescape(encodeURIComponent(json)))
    .replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
  return "MT1-"+b64+"."+codeChecksum(json);
}
function readProgressCode(code){
  code=String(code||"").trim().replace(/\s+/g,"");
  if(code.indexOf("MT1-")!==0) return null;
  var parts=code.slice(4).split(".");
  if(parts.length!==2) return null;
  try{
    var b64=parts[0].replace(/-/g,"+").replace(/_/g,"/");
    while(b64.length%4) b64+="=";
    var json=decodeURIComponent(escape(atob(b64)));
    if(codeChecksum(json)!==parts[1]) return null;
    return sanitizeProgress(JSON.parse(json));
  }catch(e){ return null; }
}
function setRestoreMsg(text,cls){
  var m=$("restoreMsg"); if(!m) return;
  m.textContent=text; m.className=cls||"";
}
var copyCodeBtn=$("copyProgressCode"), toggleRestoreBtn=$("toggleRestore"),
    restoreBox=$("restoreBox"), codeInput=$("progressCodeInput"),
    applyCodeBtn=$("applyProgressCode");
function openRestoreBox(open){
  if(!restoreBox) return;
  restoreBox.hidden=!open;
  if(toggleRestoreBtn) toggleRestoreBtn.setAttribute("aria-expanded",open?"true":"false");
}
if(toggleRestoreBtn) toggleRestoreBtn.addEventListener("click",function(){
  openRestoreBox(restoreBox.hidden);
  if(!restoreBox.hidden&&codeInput) codeInput.focus();
});
if(copyCodeBtn) copyCodeBtn.addEventListener("click",function(){
  persistProgress();
  var code=makeProgressCode();
  function showCode(msg){
    openRestoreBox(true);
    if(codeInput){ codeInput.value=code; codeInput.focus(); codeInput.select(); }
    setRestoreMsg(msg,"good");
  }
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(code).then(function(){
      setRestoreMsg("✓ Código copiado. Guárdalo (por ejemplo en una nota) y pégalo aquí al volver para recuperar tu progreso.","good");
      openRestoreBox(true);
      if(codeInput) codeInput.value=code;
    },function(){
      showCode("No se ha podido copiar solo: mantén pulsado el código y cópialo a mano.");
    });
  }else{
    showCode("Mantén pulsado el código y cópialo a mano para guardarlo.");
  }
});
if(applyCodeBtn) applyCodeBtn.addEventListener("click",function(){
  var restored=readProgressCode(codeInput?codeInput.value:"");
  if(!restored){
    setRestoreMsg("Ese código no vale: cópialo entero, sin que falte ningún trozo, y vuelve a intentarlo.","bad");
    return;
  }
  save=restored; totalStars=save.stars; totalPoints=save.points;
  saveDirty=true; persistProgress();
  refreshProgressUI();
  setRestoreMsg("✓ Progreso recuperado: ★ "+fmt(totalStars)+" estrellas, "+
    fmt(totalPoints)+" puntos y "+completedCount()+"/25 misiones completadas."+
    (lastSaveVerified?" Ya ha quedado guardado en este navegador.":
     " Aquí no se puede guardar entre visitas, así que guarda el código para la próxima vez."),"good");
});

/* ================= Estrellas, puntos y sonido ================= */
function addStars(n, el, kind){
  n=cleanNum(n);
  if(!n) return;
  totalStars+=n;
  totalPoints+=n*10;
  if(kind==="coin") save.totals.coins++;
  else if(kind==="gate") save.totals.gates++;
  else if(kind==="stomp") save.totals.stomps++;
  saveDirty=true;
  persistProgress();
  refreshProgressUI(true);
  var hud=$("hud"); hud.classList.remove("pop"); void hud.offsetWidth; hud.classList.add("pop");
  if(el){
    var r=el.getBoundingClientRect(), f=document.createElement("div");
    f.className="float-star"; f.textContent="+"+n+" ★";
    f.style.left=(r.left+r.width/2-26)+"px"; f.style.top=(r.top-8)+"px";
    document.body.appendChild(f);
    setTimeout(function(){ f.remove(); },1200);
  }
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
  b.innerHTML='<span class="w-check">✓</span><span class="w-badge">'+w.badge+'</span><h3>'+w.name+'</h3><p>'+w.subject+'</p>'+
    '<span class="w-count" data-world-count="'+w.id+'">5 MISIONES</span>';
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
    '<span class="l-play">▶ Jugar este mundo</span>'+
    '<span class="l-progress" data-launcher-progress="'+w.id+'" hidden></span>';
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
function renderWorld(w){
  currentWorldId=w.id;
  var done=worldCompletedCount(w.id);
  var html="<h3>"+w.name+" · "+w.subject+"</h3><p class='mp-sub'>"+w.desc+
    " Toca una misión y se abrirá el juego del zorro en una ventana."+
    (done?" Llevas "+done+"/5 misiones completadas en este mundo."+
      (done>=5?" 🏅 ¡Medalla conseguida!":""):"")+
    "</p><div class='missions'>";
  w.missions.forEach(function(m,i){
    var c=save.completed[w.id+":"+i];
    var unlocked=save.unlocked.missions[w.id]&&
      save.unlocked.missions[w.id].indexOf(i)>=0;
    var badge=c?"<span class='m-done'>✓ Completada"+
        (c.completions>1?" ×"+c.completions:"")+"</span>":
      (unlocked&&i>0?"<span class='m-new'>★ Desbloqueada</span>":"");
    var best=c&&c.bestCoins?
      "<span class='m-best'>Mejor marca: "+c.bestCoins+" ★ cogidas</span>":"";
    html+="<button type='button' class='mission"+(c?" completed":"")+
      "' data-open-level='"+w.id+"' data-mission='"+i+"'>"+
      "<span class='m-num'>MISIÓN "+(i+1)+"</span>"+badge+"<h4>"+m.n+"</h4><p>"+m.d+"</p>"+
      "<span class='m-skill'>"+m.s+"</span><span class='m-play'>"+
      (c?"▶ Jugar otra vez":"▶ Jugar")+"</span>"+best+"</button>";
  });
  panelEl.innerHTML=html+"</div>";
}
renderWorld(WORLDS[0]);
/* Restaura el progreso guardado en toda la página al cargar */
refreshProgressUI();
