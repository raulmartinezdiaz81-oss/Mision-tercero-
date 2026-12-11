/* Misión Tercero — motor del plataformas del zorro: correr, saltar,
   puertas con pregunta, bloques, bichitos, corazones y victoria. */
"use strict";
/* ================= El juego del zorro (plataformas) ================= */
var H=440, GROUND=372;
var canvas=$("gameCanvas"), ctx=canvas.getContext("2d");
var view={w:900,h:440,scale:1,visibleW:900,dpr:1};
var G=null, rafId=null, lastTs=0;
var keys={left:false,right:false,jump:false};
var lastTrigger=null;

function clamp(v,a,b){ return Math.max(a,Math.min(b,v)); }
function overlap(a,b){ return a.x<b.x+b.w && a.x+a.w>b.x && a.y<b.y+b.h && a.y+a.h>b.y; }
function setFeedback(text,cls){
  var f=$("gameFeedback"); f.textContent=text; f.className="feedback"+(cls?" "+cls:"");
}
function updateHearts(){
  $("heartsPill").textContent="❤️".repeat(Math.max(G.hearts,0))+"🤍".repeat(Math.max(3-G.hearts,0));
}
function updateBanner(){
  var dots=$("progressDots"); dots.innerHTML="";
  for(var i=0;i<G.gates.length;i++){
    var d=document.createElement("i");
    if(G.gates[i].solved) d.className="done";
    else if(i===G.solved) d.className="now";
    dots.appendChild(d);
  }
  if(G.solved<G.gates.length){
    $("questionStep").textContent="Pregunta "+(G.solved+1)+" de "+G.gates.length+
      " · Salta y golpea el bloque con la respuesta correcta";
    $("questionText").textContent=G.gates[G.solved].q.text;
  }else{
    $("questionStep").textContent="¡Todas las puertas abiertas!";
    $("questionText").textContent="Corre hasta la bandera 🏁";
  }
  $("coinCount").textContent=G.coins;
}

function buildLevel(worldId,missionIdx){
  var world=worldById(worldId);
  missionIdx=clamp(missionIdx||0,0,world.missions.length-1);
  var mission=world.missions[missionIdx];
  var questions=missionQuestions(world,missionIdx);
  G={
    world:world, mission:mission, missionIdx:missionIdx,
    fox:{x:90,y:GROUND-68,w:48,h:68,vx:0,vy:0,face:1,onGround:true,coyote:0,jumpBuffer:0,inv:0,runT:0,squash:0},
    hearts:3, coins:0, solved:0, cam:0, time:0, won:false,
    gates:[], solids:[], coinsArr:[], enemies:[], particles:[], floats:[],
    checkpointX:90, flagX:0, worldW:0
  };
  questions.forEach(function(q,i){
    var gateX=920+i*780;
    var options=shuffle(q.options.map(function(label){
      return {label:String(label), correct:String(label)===String(q.answer)};
    }));
    var blocks=options.map(function(o,j){
      var cx=gateX+(j-1)*148;
      return {x:cx-63,y:GROUND-176,w:126,h:64,label:o.label,correct:o.correct,
        state:"idle",shake:0,bounce:0};
    });
    G.gates.push({q:q,x:gateX,blocks:blocks,solved:false,
      door:{x:gateX+252,y:GROUND-196,w:46,h:196,open:0}});
    /* plataformas, caja, estrellas y bichito del tramo */
    G.solids.push({x:gateX-575,y:GROUND-104,w:154,h:26,kind:"platform"});
    G.solids.push({x:gateX-372,y:GROUND-168,w:132,h:26,kind:"platform"});
    G.solids.push({x:gateX-668,y:GROUND-52,w:52,h:52,kind:"crate"});
    var coinSpots=[
      [gateX-540,GROUND-150],[gateX-498,GROUND-166],[gateX-456,GROUND-150],
      [gateX-330,GROUND-214],[gateX-288,GROUND-214],
      [gateX-238,GROUND-56],[gateX+196,GROUND-56]
    ];
    coinSpots.forEach(function(s,k){
      G.coinsArr.push({x:s[0],y:s[1],r:15,taken:false,phase:k*0.9+i});
    });
    G.enemies.push({x:gateX-470,y:GROUND-38,w:46,h:38,min:gateX-492,max:gateX-292,
      dir:1,speed:40+i*5,alive:true,phase:Math.random()*6});
  });
  G.flagX=G.gates[G.gates.length-1].x+660;
  G.worldW=G.flagX+380;
  recordLastPlayed(world.id,missionIdx);
  $("gameModalTitle").textContent="🦊 "+world.subject+" · "+mission.n;
  document.querySelectorAll("[data-chip]").forEach(function(chip){
    chip.classList.toggle("active",chip.getAttribute("data-chip")===world.id);
  });
  $("winOverlay").hidden=true;
  updateHearts(); updateBanner();
  setFeedback("Corre con ▶, salta con el botón verde y golpea el bloque bueno.");
}
function fitCanvas(){
  var wrap=$("stageWrap");
  var w=wrap.clientWidth||900, h=wrap.clientHeight||440;
  view.dpr=Math.min(window.devicePixelRatio||1,2);
  view.w=w; view.h=h; view.scale=h/H; view.visibleW=w/view.scale;
  canvas.width=Math.round(w*view.dpr);
  canvas.height=Math.round(h*view.dpr);
}
function openLevel(worldId,missionIdx,trigger){
  lastTrigger=trigger||document.activeElement;
  buildLevel(worldId,missionIdx);
  var modal=$("gameModal");
  modal.hidden=false;
  document.body.classList.add("modal-open");
  document.documentElement.classList.add("modal-open");
  fitCanvas();
  tone(620,.14,0,"triangle",.09,990);
  startLoop();
  $("gameModalWindow").focus({preventScroll:true});
}
function closeGame(){
  var modal=$("gameModal");
  if(modal.hidden) return;
  modal.hidden=true;
  document.body.classList.remove("modal-open");
  document.documentElement.classList.remove("modal-open");
  keys.left=keys.right=keys.jump=false;
  document.querySelectorAll(".pad-btn,.jump-btn").forEach(function(b){ b.classList.remove("pressed"); });
  stopLoop();
  tone(520,.12,0,"triangle",.07,340);
  /* Al cerrar se guarda otra vez, por si algo quedaba pendiente */
  if(saveDirty) persistProgress();
  /* El mapa se pone al día con lo ganado y completado en esta partida */
  refreshProgressUI();
  var target=lastTrigger;
  if(target && !document.contains(target)){
    var lvl=target.getAttribute&&target.getAttribute("data-open-level");
    var mis=target.getAttribute&&target.getAttribute("data-mission");
    target=document.querySelector(
      ".mission[data-open-level='"+lvl+"'][data-mission='"+mis+"']")||$("continueBtn");
  }
  if(target && target.focus) target.focus({preventScroll:true});
  lastTrigger=null;
}
/* Un solo sitio escucha todos los botones que abren el juego:
   portada, tarjetas de nivel, misiones y cambios de mundo. */
document.addEventListener("click",function(e){
  var opener=e.target.closest ? e.target.closest("[data-open-level]") : null;
  if(opener){
    e.preventDefault();
    openLevel(opener.getAttribute("data-open-level"),
      parseInt(opener.getAttribute("data-mission")||"0",10),opener);
  }
});
$("gameModalClose").addEventListener("click",closeGame);
$("gameModalBackdrop").addEventListener("click",closeGame);
$("winClose").addEventListener("click",closeGame);
$("gameRestart").addEventListener("click",function(){
  if(G) buildLevel(G.world.id,G.missionIdx);
});
$("winReplay").addEventListener("click",function(){
  if(G) buildLevel(G.world.id,G.missionIdx);
});
document.addEventListener("keydown",function(e){
  if($("gameModal").hidden) return;
  var k=e.key.toLowerCase();
  if(e.key==="Escape"){ closeGame(); return; }
  if(e.key==="ArrowLeft"||k==="a"){ keys.left=true; e.preventDefault(); }
  if(e.key==="ArrowRight"||k==="d"){ keys.right=true; e.preventDefault(); }
  if(e.key==="ArrowUp"||e.key===" "||k==="w"){
    if(!keys.jump) queueJump();
    keys.jump=true; e.preventDefault();
  }
});
document.addEventListener("keyup",function(e){
  var k=e.key.toLowerCase();
  if(e.key==="ArrowLeft"||k==="a") keys.left=false;
  if(e.key==="ArrowRight"||k==="d") keys.right=false;
  if(e.key==="ArrowUp"||e.key===" "||k==="w"){
    keys.jump=false;
    if(G && G.fox.vy<-280) G.fox.vy=-280;
  }
});
function bindPad(id,prop,isJump){
  var btn=$(id);
  function down(e){
    e.preventDefault();
    btn.classList.add("pressed");
    if(isJump){ if(!keys.jump) queueJump(); }
    keys[prop]=true;
    try{ btn.setPointerCapture(e.pointerId); }catch(err){}
  }
  function up(e){
    e.preventDefault();
    btn.classList.remove("pressed");
    keys[prop]=false;
    if(isJump && G && G.fox.vy<-280) G.fox.vy=-280;
  }
  btn.addEventListener("pointerdown",down);
  btn.addEventListener("pointerup",up);
  btn.addEventListener("pointercancel",up);
  btn.addEventListener("contextmenu",function(e){ e.preventDefault(); });
}
bindPad("btnLeft","left",false);
bindPad("btnRight","right",false);
bindPad("btnJump","jump",true);
function queueJump(){ if(G && !G.won) G.fox.jumpBuffer=0.14; }
window.addEventListener("resize",function(){ if(!$("gameModal").hidden) fitCanvas(); });
if("ResizeObserver" in window){
  new ResizeObserver(function(){ if(!$("gameModal").hidden) fitCanvas(); }).observe($("stageWrap"));
}

/* ---------- Partículas y textos flotantes ---------- */
function burst(x,y,colors,count,speed){
  if(REDUCED) return;
  for(var i=0;i<(count||24);i++){
    var ang=Math.random()*Math.PI*2, v=(0.35+Math.random())*(speed||260);
    G.particles.push({x:x,y:y,vx:Math.cos(ang)*v,vy:Math.sin(ang)*v-90,
      r:3+Math.random()*5,life:1,decay:1.1+Math.random()*0.9,c:colors[i%colors.length]});
  }
}
function floatText(x,y,text,color){
  G.floats.push({x:x,y:y,text:text,color:color||"#e8a00c",life:1});
}

/* ---------- Lógica del nivel ---------- */
function solveGate(gate,block){
  block.state="right"; block.bounce=1;
  gate.solved=true; G.solved++;
  G.checkpointX=gate.door.x+86;
  G.fox.vy=-470;
  burst(block.x+block.w/2,block.y+block.h/2,["#ffe27a","#3ee08a","#ffffff","#ffc93c"],42,330);
  floatText(block.x+block.w/2,block.y-16,"+10 ★","#0d7a44");
  sndGood();
  addStars(10,$("modalStars"),"gate");
  if(G.solved<G.gates.length){
    setFeedback("✅ ¡Bloque correcto! La puerta se abre… ¡a por la siguiente!","good");
  }else{
    setFeedback("✅ ¡Última puerta abierta! Corre hasta la bandera 🏁","good");
  }
  updateBanner();
}
function wrongBlock(block){
  block.state="wrong"; block.shake=1;
  G.fox.vy=280;
  G.fox.vx=(G.fox.x+G.fox.w/2<block.x+block.w/2?-1:1)*150;
  burst(block.x+block.w/2,block.y+block.h/2,["#ff8a94","#ffffff"],14,190);
  sndBad();
  setFeedback("Ese bloque no es. Queda marcado con una X: prueba con otro.","bad");
}
function hurtFox(enemy){
  G.hearts--; updateHearts(); sndHurt();
  burst(G.fox.x+24,G.fox.y+30,["#ff8a94","#ffffff"],18,220);
  if(G.hearts<=0){
    G.hearts=3; updateHearts();
    G.fox.x=G.checkpointX; G.fox.y=GROUND-G.fox.h; G.fox.vx=0; G.fox.vy=0; G.fox.inv=1.6;
    G.cam=clamp(G.fox.x-view.visibleW*0.38,0,Math.max(0,G.worldW-view.visibleW));
    setFeedback("¡Ay! Vuelves a la última puerta abierta, con los corazones llenos.","bad");
  }else{
    G.fox.inv=1.4;
    G.fox.vx=(G.fox.x<enemy.x?-1:1)*240;
    G.fox.vy=-390;
    setFeedback("¡Un bichito te ha tocado! Salta encima de él para aplastarlo.","bad");
  }
}
function update(dt){
  G.time+=dt;
  var fox=G.fox;
  var dir=(keys.right?1:0)-(keys.left?1:0);
  var maxSpeed=288, accel=fox.onGround?2500:1650;
  if(dir!==0 && !G.won){
    fox.vx=clamp(fox.vx+dir*accel*dt,-maxSpeed,maxSpeed);
    fox.face=dir;
  }else if(fox.onGround){
    var dec=2300*dt;
    fox.vx=Math.abs(fox.vx)<=dec?0:fox.vx-Math.sign(fox.vx)*dec;
  }
  if(fox.onGround) fox.coyote=0.11; else fox.coyote-=dt;
  fox.jumpBuffer-=dt;
  if(fox.jumpBuffer>0 && (fox.onGround||fox.coyote>0) && !G.won){
    fox.vy=-795; fox.onGround=false; fox.coyote=0; fox.jumpBuffer=0; fox.squash=-1;
    sndJump();
    burst(fox.x+24,fox.y+fox.h,["#ffffff","#d9f2ff"],8,120);
  }
  fox.vy=Math.min(fox.vy+1850*dt,990);
  if(fox.inv>0) fox.inv-=dt;
  fox.squash*=Math.pow(0.0018,dt);
  if(fox.onGround && Math.abs(fox.vx)>24) fox.runT+=Math.abs(fox.vx)*dt*0.05;

  /* movimiento horizontal y choques */
  fox.x+=fox.vx*dt;
  fox.x=clamp(fox.x,18,G.worldW-70);
  G.solids.forEach(function(s){
    if(overlap(fox,s)){
      if(fox.vx>0) fox.x=s.x-fox.w;
      else if(fox.vx<0) fox.x=s.x+s.w;
      fox.vx=0;
    }
  });
  G.gates.forEach(function(gate){
    var d=gate.door;
    if(!gate.solved && overlap(fox,d)){
      if(fox.vx>=0) fox.x=d.x-fox.w; else fox.x=d.x+d.w;
      fox.vx=0;
      setFeedback("🔒 Puerta cerrada: golpea el bloque con la respuesta correcta.","bad");
    }
  });
  /* movimiento vertical y aterrizajes */
  var prevBottom=fox.y+fox.h, prevTop=fox.y, wasGround=fox.onGround;
  fox.y+=fox.vy*dt;
  fox.onGround=false;
  if(fox.y+fox.h>=GROUND){
    if(!wasGround && fox.vy>540){ fox.squash=1; burst(fox.x+24,GROUND,["#ffffff","#cdeffd"],10,130); }
    fox.y=GROUND-fox.h; fox.vy=0; fox.onGround=true;
  }
  G.solids.forEach(function(s){
    if(overlap(fox,s)){
      if(fox.vy>=0 && prevBottom<=s.y+20){
        if(!wasGround && fox.vy>540) fox.squash=1;
        fox.y=s.y-fox.h; fox.vy=0; fox.onGround=true;
      }else if(fox.vy<0 && prevTop>=s.y+s.h-20){
        fox.y=s.y+s.h; fox.vy=60;
      }
    }
  });

  /* bloques de respuestas: se resuelve saltando contra ellos */
  var hitbox={x:fox.x+5,y:fox.y+3,w:fox.w-10,h:fox.h-5};
  var best=null,bestArea=0;
  G.gates.forEach(function(gate){
    if(gate.solved) return;
    gate.blocks.forEach(function(block){
      if(block.state!=="idle") return;
      if(overlap(hitbox,block)){
        var area=(Math.min(hitbox.x+hitbox.w,block.x+block.w)-Math.max(hitbox.x,block.x))*
                 (Math.min(hitbox.y+hitbox.h,block.y+block.h)-Math.max(hitbox.y,block.y));
        if(area>bestArea){ bestArea=area; best={gate:gate,block:block}; }
      }
    });
    if(gate.solved===false && gate.door.open<1) gate.door.open=Math.max(0,gate.door.open-dt);
  });
  G.gates.forEach(function(gate){
    if(gate.solved && gate.door.open<1) gate.door.open=Math.min(1,gate.door.open+dt*1.7);
    gate.blocks.forEach(function(block){
      if(block.shake>0) block.shake=Math.max(0,block.shake-dt*2.6);
      if(block.bounce>0) block.bounce=Math.max(0,block.bounce-dt*2.2);
    });
  });
  if(best){
    if(best.block.correct) solveGate(best.gate,best.block);
    else wrongBlock(best.block);
  }

  /* estrellas coleccionables */
  G.coinsArr.forEach(function(c){
    if(c.taken) return;
    var dx=(fox.x+fox.w/2)-c.x, dy=(fox.y+fox.h/2)-c.y;
    if(dx*dx+dy*dy<52*52){
      c.taken=true; G.coins++; $("coinCount").textContent=G.coins;
      burst(c.x,c.y,["#ffe27a","#ffc93c","#ffffff"],16,210);
      floatText(c.x,c.y-24,"★","#e8a00c");
      sndCoin(); addStars(2,null,"coin");
    }
  });
  /* bichitos */
  G.enemies.forEach(function(en){
    if(!en.alive) return;
    en.x+=en.dir*en.speed*dt;
    if(en.x<en.min){ en.x=en.min; en.dir=1; }
    if(en.x>en.max){ en.x=en.max; en.dir=-1; }
    if(overlap(hitbox,en)){
      if(fox.vy>110 && fox.y+fox.h-en.y<30){
        en.alive=false; fox.vy=-570; fox.squash=-1;
        burst(en.x+23,en.y+18,["#b18cff","#e6dcff","#ffffff"],26,260);
        floatText(en.x+23,en.y-14,"+5 ★","#0d7a44");
        sndStomp(); addStars(5,null,"stomp");
        setFeedback("¡Bichito aplastado! +5 estrellas ★","good");
      }else if(fox.inv<=0 && !G.won){
        hurtFox(en);
      }
    }
  });
  /* partículas y textos */
  G.particles=G.particles.filter(function(p){ return p.life>0; });
  G.particles.forEach(function(p){
    p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=620*dt; p.life-=p.decay*dt;
  });
  G.floats=G.floats.filter(function(f){ return f.life>0; });
  G.floats.forEach(function(f){ f.y-=46*dt; f.life-=dt*0.85; });

  /* cámara */
  var target=clamp(fox.x+fox.w/2-view.visibleW*0.38,0,Math.max(0,G.worldW-view.visibleW));
  G.cam+=(target-G.cam)*Math.min(1,dt*7);

  /* meta */
  if(!G.won && G.solved>=G.gates.length && fox.x+fox.w>=G.flagX){
    G.won=true;
    var bonus=20+G.hearts*5;
    var doneInfo=markMissionCompleted(G.world.id,G.missionIdx,G.coins,G.hearts);
    addStars(bonus,$("modalStars"),"win");
    confetti(); sndWin();
    burst(G.flagX,GROUND-190,["#ffe27a","#ff6b9d","#2ee6c8","#ffffff"],60,380);
    var extra="";
    if(doneInfo.worldComplete) extra=" 🏅 ¡Mundo completado! Medalla desbloqueada.";
    else if(doneInfo.firstTime&&doneInfo.nextMission)
      extra=" Has desbloqueado la siguiente misión: "+doneInfo.nextMission+".";
    $("winText").textContent="Has abierto las "+G.gates.length+" puertas de "+G.world.subject+
      " y te quedan "+G.hearts+" corazón(es). Bonus: +"+bonus+" estrellas ★."+extra+
      " Tu progreso ha quedado guardado.";
    $("winOverlay").hidden=false;
    setFeedback("🏆 ¡Nivel superado!","good");
  }
}
