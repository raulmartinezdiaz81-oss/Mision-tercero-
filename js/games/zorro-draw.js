/* Misión Tercero — dibujo del plataformas del zorro (canvas) y bucle. */
"use strict";
/* ---------- Dibujo del mundo ---------- */
function rr(x,y,w,h,r){
  r=Math.min(r,w/2,h/2);
  ctx.beginPath();
  ctx.moveTo(x+r,y);
  ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r);
  ctx.closePath();
}
function starPath(cx,cy,r,rot){
  ctx.beginPath();
  for(var i=0;i<10;i++){
    var rad=i%2===0?r:r*0.48, ang=(rot||-Math.PI/2)+i*Math.PI/5;
    var x=cx+Math.cos(ang)*rad, y=cy+Math.sin(ang)*rad;
    if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
  }
  ctx.closePath();
}
function drawCloud(x,y,s){
  ctx.fillStyle="rgba(255,255,255,.95)";
  ctx.beginPath();
  ctx.ellipse(x,y,44*s,17*s,0,0,7);
  ctx.ellipse(x-26*s,y+5*s,28*s,13*s,0,0,7);
  ctx.ellipse(x+28*s,y+5*s,30*s,14*s,0,0,7);
  ctx.ellipse(x+2*s,y-13*s,27*s,16*s,0,0,7);
  ctx.fill();
}
function drawTree(x,base,s,color){
  ctx.fillStyle="#8a5a2e";
  ctx.fillRect(x-5*s,base-44*s,10*s,44*s);
  ctx.fillStyle=color;
  ctx.beginPath();
  ctx.arc(x,base-72*s,34*s,0,7);
  ctx.arc(x-26*s,base-50*s,24*s,0,7);
  ctx.arc(x+26*s,base-50*s,24*s,0,7);
  ctx.fill();
  ctx.fillStyle="rgba(255,255,255,.18)";
  ctx.beginPath(); ctx.arc(x-11*s,base-84*s,13*s,0,7); ctx.fill();
}
function drawSign(x,text){
  ctx.font="700 17px Fredoka, Nunito, sans-serif";
  var w=Math.max(152,ctx.measureText(text).width+34);
  ctx.fillStyle="#8a5a2e"; ctx.fillRect(x-4,GROUND-58,8,58);
  ctx.fillStyle="#c98a4b"; rr(x-w/2,GROUND-104,w,50,10); ctx.fill();
  ctx.strokeStyle="#8a5a2e"; ctx.lineWidth=3; rr(x-w/2,GROUND-104,w,50,10); ctx.stroke();
  ctx.fillStyle="#fff7e8";
  ctx.textAlign="center"; ctx.textBaseline="middle";
  ctx.fillText(text,x,GROUND-79);
}
function wrapLabel(label,maxW,fontPx){
  ctx.font="700 "+fontPx+"px Fredoka, Nunito, sans-serif";
  if(ctx.measureText(label).width<=maxW) return [label];
  var words=label.split(" "), lines=[], line="";
  words.forEach(function(w){
    var test=line?line+" "+w:w;
    if(ctx.measureText(test).width<=maxW || !line) line=test;
    else{ lines.push(line); line=w; }
  });
  if(line) lines.push(line);
  return lines.slice(0,3);
}
function drawBlock(block){
  var x=block.x-G.cam, y=block.y;
  if(x+block.w<-30||x>view.visibleW+30) return;
  if(block.shake>0) x+=Math.sin(G.time*70)*5*block.shake;
  if(block.bounce>0) y-=Math.sin(block.bounce*Math.PI)*16;
  var grad=ctx.createLinearGradient(x,y,x,y+block.h);
  if(block.state==="right"){ grad.addColorStop(0,"#5fd66a"); grad.addColorStop(1,"#23a83e"); }
  else if(block.state==="wrong"){ grad.addColorStop(0,"#b9c6d4"); grad.addColorStop(1,"#8496ab"); }
  else{ grad.addColorStop(0,"#ffb03a"); grad.addColorStop(1,"#ff8a1f"); }
  ctx.fillStyle="rgba(90,45,0,.25)";
  rr(x+3,y+7,block.w,block.h,14); ctx.fill();
  ctx.fillStyle=grad; rr(x,y,block.w,block.h,14); ctx.fill();
  ctx.strokeStyle=block.state==="right"?"#17632a":block.state==="wrong"?"#5d7189":"#c25e08";
  ctx.lineWidth=4; rr(x,y,block.w,block.h,14); ctx.stroke();
  ctx.fillStyle="rgba(255,255,255,.75)";
  [[x+11,y+11],[x+block.w-11,y+11],[x+11,y+block.h-11],[x+block.w-11,y+block.h-11]].forEach(function(p){
    ctx.beginPath(); ctx.arc(p[0],p[1],4,0,7); ctx.fill();
  });
  var label=block.label;
  var fontPx=label.length<=3?32:label.length<=6?25:label.length<=10?20:17;
  var lines=wrapLabel(label,block.w-20,fontPx);
  while(lines.length>2 && fontPx>13){ fontPx-=2; lines=wrapLabel(label,block.w-20,fontPx); }
  ctx.font="700 "+fontPx+"px Fredoka, Nunito, sans-serif";
  ctx.textAlign="center"; ctx.textBaseline="middle";
  ctx.fillStyle="rgba(120,50,0,.55)";
  lines.forEach(function(line,i){
    ctx.fillText(line,x+block.w/2,y+block.h/2+(i-(lines.length-1)/2)*(fontPx+3)+2);
  });
  ctx.fillStyle="#fff";
  lines.forEach(function(line,i){
    ctx.fillText(line,x+block.w/2,y+block.h/2+(i-(lines.length-1)/2)*(fontPx+3));
  });
  if(block.state==="wrong"){
    ctx.strokeStyle="#d63c47"; ctx.lineWidth=7; ctx.lineCap="round";
    ctx.beginPath();
    ctx.moveTo(x+block.w-30,y+12); ctx.lineTo(x+block.w-12,y+30);
    ctx.moveTo(x+block.w-12,y+12); ctx.lineTo(x+block.w-30,y+30);
    ctx.stroke();
  }
  if(block.state==="right"){
    ctx.fillStyle="#fff"; starPath(x+block.w-20,y+18,11); ctx.fill();
  }
}
function drawDoor(gate){
  var d=gate.door, x=d.x-G.cam;
  if(x+d.w<-40||x>view.visibleW+40) return;
  /* marco de piedra */
  ctx.fillStyle="#9db4c8";
  rr(x-10,d.y-16,d.w+20,22,8); ctx.fill();
  ctx.fillRect(x-10,d.y,d.w+20,GROUND-d.y);
  ctx.fillStyle="#7e97ad";
  for(var i=0;i<5;i++) ctx.fillRect(x-10,d.y+34+i*38,d.w+20,4);
  /* hueco oscuro cuando se abre */
  ctx.fillStyle="#274b66";
  ctx.fillRect(x+3,d.y+8,d.w-6,GROUND-d.y-8);
  /* puerta de madera que se hunde */
  var sink=d.open*(d.h-14);
  var dy=d.y+8+sink, dh=GROUND-dy;
  if(dh>6){
    var grad=ctx.createLinearGradient(x,dy,x+d.w,dy);
    grad.addColorStop(0,"#b8793c"); grad.addColorStop(.5,"#d29a55"); grad.addColorStop(1,"#a5682f");
    ctx.fillStyle=grad; ctx.fillRect(x+3,dy,d.w-6,dh);
    ctx.strokeStyle="rgba(90,50,15,.55)"; ctx.lineWidth=3;
    for(var j=1;j<3;j++){
      ctx.beginPath(); ctx.moveTo(x+3+j*(d.w-6)/3,dy); ctx.lineTo(x+3+j*(d.w-6)/3,dy+dh); ctx.stroke();
    }
    ctx.fillStyle="#6e4517";
    ctx.fillRect(x+3,dy+26,d.w-6,9);
    if(dh>90) ctx.fillRect(x+3,dy+dh-42,d.w-6,9);
  }
  /* cartel con candado o visto bueno */
  var cx=x+d.w/2, cy=d.y-38;
  ctx.fillStyle=gate.solved?"#23a83e":"#ffc93c";
  ctx.beginPath(); ctx.arc(cx,cy,21,0,7); ctx.fill();
  ctx.strokeStyle="#fff"; ctx.lineWidth=4; ctx.stroke();
  ctx.fillStyle=gate.solved?"#fff":"#7a5200";
  ctx.font="700 21px Fredoka, Nunito, sans-serif";
  ctx.textAlign="center"; ctx.textBaseline="middle";
  ctx.fillText(gate.solved?"✓":"🔒",cx,cy+1);
}
function drawEnemy(en){
  var x=en.x-G.cam, y=en.y;
  if(x+en.w<-30||x>view.visibleW+30) return;
  var squash=1+Math.sin(G.time*9+en.phase)*0.10;
  ctx.save();
  ctx.translate(x+en.w/2,y+en.h);
  ctx.scale(2-squash,squash);
  var grad=ctx.createLinearGradient(0,-en.h,0,0);
  grad.addColorStop(0,"#c39bff"); grad.addColorStop(1,"#7c5cff");
  ctx.fillStyle=grad;
  ctx.beginPath();
  ctx.moveTo(-en.w/2,0);
  ctx.quadraticCurveTo(-en.w/2,-en.h,0,-en.h);
  ctx.quadraticCurveTo(en.w/2,-en.h,en.w/2,0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle="#4c2fb8"; ctx.lineWidth=3.5; ctx.stroke();
  ctx.fillStyle="rgba(255,255,255,.35)";
  ctx.beginPath(); ctx.ellipse(-9,-en.h+11,9,6,-0.5,0,7); ctx.fill();
  ctx.fillStyle="#fff";
  ctx.beginPath(); ctx.arc(-9,-19,7.5,0,7); ctx.arc(10,-19,7.5,0,7); ctx.fill();
  ctx.fillStyle="#17324f";
  ctx.beginPath(); ctx.arc(-9+en.dir*2.5,-19,3.6,0,7); ctx.arc(10+en.dir*2.5,-19,3.6,0,7); ctx.fill();
  ctx.strokeStyle="#4c2fb8"; ctx.lineWidth=3; ctx.lineCap="round";
  ctx.beginPath(); ctx.arc(1,-9,7,0.25,Math.PI-0.25); ctx.stroke();
  ctx.restore();
}
function drawFox(){
  var fox=G.fox;
  var cx=fox.x+fox.w/2-G.cam, bottom=fox.y+fox.h;
  /* sombra */
  var hAbove=clamp((GROUND-bottom)/240,0,1);
  ctx.fillStyle="rgba(20,70,40,"+(0.30-hAbove*0.18)+")";
  ctx.beginPath();
  ctx.ellipse(cx,GROUND+11,30-hAbove*11,7-hAbove*2.5,0,0,7);
  ctx.fill();
  ctx.save();
  ctx.translate(cx,bottom);
  ctx.scale(fox.face*0.82,0.82);
  if(fox.inv>0 && Math.floor(G.time*14)%2===0) ctx.globalAlpha=0.45;
  var run=fox.onGround && Math.abs(fox.vx)>24;
  var legSwing=run?Math.sin(fox.runT)*15:0;
  var armSwing=run?Math.sin(fox.runT)*11:Math.sin(G.time*2.4)*3;
  var bob=run?Math.abs(Math.sin(fox.runT))*4:Math.sin(G.time*2.4)*1.6;
  ctx.translate(0,-bob);
  ctx.scale(1+fox.squash*0.10,1-fox.squash*0.10);
  /* cola */
  var wag=Math.sin((run?fox.runT*1.4:G.time*3))*7;
  ctx.save();
  ctx.translate(-20,-34); ctx.rotate(-0.5+wag*0.012);
  ctx.fillStyle="#f07f35";
  ctx.beginPath(); ctx.ellipse(-24,4,34,17,-0.35,0,7); ctx.fill();
  ctx.fillStyle="#fff1dc";
  ctx.beginPath(); ctx.ellipse(-50,-4,17,12,-0.35,0,7); ctx.fill();
  ctx.restore();
  /* mochila */
  ctx.fillStyle="#ffc93c"; rr(-33,-72,21,40,9); ctx.fill();
  ctx.strokeStyle="#d99a16"; ctx.lineWidth=3; rr(-33,-72,21,40,9); ctx.stroke();
  ctx.fillStyle="#ff8a3c"; rr(-33,-52,21,12,5); ctx.fill();
  /* piernas */
  ctx.fillStyle="#f07f35";
  if(!fox.onGround){
    rr(-16,-30,15,26,7); ctx.fill();
    rr(4,-24,15,22,7); ctx.fill();
    ctx.fillStyle="#8a4a1d";
    ctx.beginPath(); ctx.ellipse(-7,-3,11,6,0,0,7); ctx.ellipse(14,-1,11,6,0,0,7); ctx.fill();
  }else{
    rr(-16+legSwing*0.55,-32,15,29,7); ctx.fill();
    rr(3-legSwing*0.55,-32,15,29,7); ctx.fill();
    ctx.fillStyle="#8a4a1d";
    ctx.beginPath();
    ctx.ellipse(-6+legSwing,-3,12,6,0,0,7);
    ctx.ellipse(13-legSwing,-3,12,6,0,0,7);
    ctx.fill();
  }
  /* cuerpo con chaqueta */
  var bodyGrad=ctx.createLinearGradient(0,-76,0,-28);
  bodyGrad.addColorStop(0,"#17b8a6"); bodyGrad.addColorStop(1,"#0d8f83");
  ctx.fillStyle=bodyGrad; rr(-23,-76,46,50,17); ctx.fill();
  ctx.fillStyle="#fff1dc";
  ctx.beginPath(); ctx.ellipse(7,-42,13,17,0,0,7); ctx.fill();
  ctx.strokeStyle="#0a6e64"; ctx.lineWidth=3;
  ctx.beginPath(); ctx.moveTo(2,-74); ctx.lineTo(2,-30); ctx.stroke();
  ctx.fillStyle="#ffc93c"; starPath(14,-60,8); ctx.fill();
  /* brazo trasero */
  ctx.save(); ctx.translate(-14,-66); ctx.rotate((armSwing-4)*0.035);
  ctx.fillStyle="#0d8f83"; rr(-7,0,14,30,7); ctx.fill();
  ctx.fillStyle="#f07f35"; ctx.beginPath(); ctx.arc(0,32,8,0,7); ctx.fill();
  ctx.restore();
  /* cabeza */
  ctx.fillStyle="#f07f35";
  ctx.beginPath();
  ctx.moveTo(-24,-104); ctx.lineTo(-30,-140); ctx.lineTo(-4,-118); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(8,-116); ctx.lineTo(24,-142); ctx.lineTo(30,-104); ctx.closePath(); ctx.fill();
  ctx.fillStyle="#ffe3c2";
  ctx.beginPath();
  ctx.moveTo(-21,-110); ctx.lineTo(-25,-130); ctx.lineTo(-10,-116); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(14,-114); ctx.lineTo(23,-131); ctx.lineTo(26,-109); ctx.closePath(); ctx.fill();
  var headGrad=ctx.createRadialGradient(-6,-112,8,2,-96,42);
  headGrad.addColorStop(0,"#ffa25e"); headGrad.addColorStop(1,"#f07f35");
  ctx.fillStyle=headGrad;
  ctx.beginPath(); ctx.arc(2,-96,31,0,7); ctx.fill();
  ctx.fillStyle="#fff1dc";
  ctx.beginPath(); ctx.ellipse(15,-83,19,13,0,0,7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-14,-84,13,11,0,0,7); ctx.fill();
  ctx.fillStyle="rgba(255,130,130,.55)";
  ctx.beginPath(); ctx.ellipse(-8,-82,7,4.5,0,0,7); ctx.fill();
  /* ojo, nariz y boca */
  ctx.fillStyle="#fff";
  ctx.beginPath(); ctx.ellipse(13,-99,8,10,0,0,7); ctx.fill();
  ctx.fillStyle="#3a2113";
  ctx.beginPath(); ctx.ellipse(15,-98,4.6,6.4,0,0,7); ctx.fill();
  ctx.fillStyle="#fff";
  ctx.beginPath(); ctx.arc(16.5,-101,1.8,0,7); ctx.fill();
  ctx.strokeStyle="#8a4a1d"; ctx.lineWidth=3; ctx.lineCap="round";
  ctx.beginPath(); ctx.moveTo(6,-112); ctx.quadraticCurveTo(13,-116,20,-112); ctx.stroke();
  ctx.fillStyle="#2b1a10";
  ctx.beginPath(); ctx.ellipse(31,-88,6,4.6,0,0,7); ctx.fill();
  ctx.strokeStyle="#8a4a1d"; ctx.lineWidth=2.6;
  ctx.beginPath(); ctx.arc(22,-80,7,0.15,Math.PI*0.72); ctx.stroke();
  /* brazo delantero */
  ctx.save(); ctx.translate(15,-64); ctx.rotate((-armSwing+6)*0.035);
  ctx.fillStyle="#12a594"; rr(-7,0,14,30,7); ctx.fill();
  ctx.fillStyle="#f07f35"; ctx.beginPath(); ctx.arc(0,32,8.5,0,7); ctx.fill();
  ctx.restore();
  ctx.restore();
}
function draw(){
  if(!G) return;
  ctx.setTransform(view.dpr,0,0,view.dpr,0,0);
  var sky=ctx.createLinearGradient(0,0,0,view.h);
  sky.addColorStop(0,G.world.sky[0]); sky.addColorStop(1,G.world.sky[1]);
  ctx.fillStyle=sky; ctx.fillRect(0,0,view.w,view.h);
  ctx.scale(view.scale,view.scale);
  var vw=view.visibleW, cam=G.cam;
  /* sol y nubes */
  ctx.fillStyle="#fff3b0";
  ctx.beginPath(); ctx.arc(vw-96,66,34,0,7); ctx.fill();
  ctx.fillStyle="#ffe27a";
  ctx.beginPath(); ctx.arc(vw-96,66,27,0,7); ctx.fill();
  for(var ci=0;ci<7;ci++){
    var cloudX=((ci*360+120-cam*0.22)%(vw+360)+vw+360)%(vw+360)-180;
    drawCloud(cloudX,52+(ci%3)*42,0.75+(ci%3)*0.22);
  }
  /* colinas y árboles de fondo */
  ctx.fillStyle=G.world.hill2;
  for(var hi=-1;hi<5;hi++){
    var hx=hi*430-((cam*0.35)%430);
    ctx.beginPath(); ctx.ellipse(hx+210,GROUND+26,300,150,0,Math.PI,0); ctx.fill();
  }
  ctx.fillStyle=G.world.hill;
  for(var hj=-1;hj<5;hj++){
    var hx2=hj*520+180-((cam*0.55)%520);
    ctx.beginPath(); ctx.ellipse(hx2+240,GROUND+34,340,128,0,Math.PI,0); ctx.fill();
  }
  for(var ti=-1;ti<7;ti++){
    var tx=ti*330+150-((cam*0.72)%330);
    drawTree(tx,GROUND+8,0.82+(ti%2)*0.24,G.world.hill);
  }
  /* suelo */
  ctx.fillStyle="#9a5a2e"; ctx.fillRect(0,GROUND,vw,H-GROUND);
  ctx.fillStyle="#7c4520";
  var tile=58, off=-(cam%tile);
  for(var gx=off;gx<vw;gx+=tile) ctx.fillRect(gx,GROUND+18,3,H-GROUND-18);
  ctx.fillRect(0,GROUND+42,vw,3);
  ctx.fillStyle="#43c94f"; ctx.fillRect(0,GROUND,vw,19);
  ctx.fillStyle="#2fae45"; ctx.fillRect(0,GROUND+15,vw,5);
  ctx.fillStyle="rgba(255,255,255,.5)";
  for(var fi=0;fi<16;fi++){
    var fx=((fi*173+60-cam)%(vw+80)+vw+80)%(vw+80)-40;
    ctx.beginPath(); ctx.arc(fx,GROUND+8,3,0,7); ctx.fill();
  }
  /* carteles */
  drawSign(240-cam,"¡A correr! ▶");
  drawSign(610-cam,"Salta al bloque bueno");
  /* plataformas y cajas */
  G.solids.forEach(function(s){
    var x=s.x-cam;
    if(x+s.w<-30||x>vw+30) return;
    if(s.kind==="crate"){
      ctx.fillStyle="#d29a55"; rr(x,s.y,s.w,s.h,7); ctx.fill();
      ctx.strokeStyle="#8a5a2e"; ctx.lineWidth=4; rr(x,s.y,s.w,s.h,7); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x+5,s.y+5); ctx.lineTo(x+s.w-5,s.y+s.h-5);
      ctx.moveTo(x+s.w-5,s.y+5); ctx.lineTo(x+5,s.y+s.h-5);
      ctx.stroke();
    }else{
      ctx.fillStyle="#9a5a2e"; rr(x,s.y+8,s.w,s.h-8,8); ctx.fill();
      ctx.fillStyle="#43c94f"; rr(x-3,s.y,s.w+6,17,8); ctx.fill();
      ctx.fillStyle="#2fae45"; ctx.fillRect(x-3,s.y+13,s.w+6,4);
    }
  });
  /* puertas y bloques */
  G.gates.forEach(drawDoor);
  G.gates.forEach(function(gate){ gate.blocks.forEach(drawBlock); });
  /* estrellas coleccionables */
  G.coinsArr.forEach(function(c){
    if(c.taken) return;
    var x=c.x-cam, y=c.y+Math.sin(G.time*3+c.phase)*5;
    if(x<-30||x>vw+30) return;
    ctx.save(); ctx.translate(x,y);
    ctx.scale(Math.abs(Math.cos(G.time*4+c.phase))*0.75+0.25,1);
    ctx.fillStyle="rgba(255,201,60,.35)";
    ctx.beginPath(); ctx.arc(0,0,21,0,7); ctx.fill();
    var grad=ctx.createLinearGradient(0,-16,0,16);
    grad.addColorStop(0,"#ffe27a"); grad.addColorStop(1,"#ffb02e");
    ctx.fillStyle=grad; starPath(0,0,16); ctx.fill();
    ctx.strokeStyle="#d98a16"; ctx.lineWidth=2.5; starPath(0,0,16); ctx.stroke();
    ctx.restore();
  });
  /* meta: bandera y casita del árbol */
  var flagX=G.flagX-cam;
  ctx.fillStyle="#8a5a2e"; ctx.fillRect(flagX-4,GROUND-238,8,238);
  ctx.fillStyle="#ffc93c"; ctx.beginPath(); ctx.arc(flagX,GROUND-246,10,0,7); ctx.fill();
  var wave=Math.sin(G.time*6)*7;
  ctx.fillStyle="#ff6257";
  ctx.beginPath();
  ctx.moveTo(flagX+4,GROUND-238);
  ctx.quadraticCurveTo(flagX+48,GROUND-230+wave,flagX+88,GROUND-216+wave);
  ctx.quadraticCurveTo(flagX+48,GROUND-204+wave,flagX+4,GROUND-192);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle="#fff"; starPath(flagX+34,GROUND-216+wave*0.6,11); ctx.fill();
  var houseX=flagX+150;
  drawTree(houseX+70,GROUND+6,1.55,"#2fae45");
  ctx.fillStyle="#c98a4b"; rr(houseX,GROUND-148,140,96,12); ctx.fill();
  ctx.strokeStyle="#8a5a2e"; ctx.lineWidth=4; rr(houseX,GROUND-148,140,96,12); ctx.stroke();
  ctx.fillStyle="#ff6257";
  ctx.beginPath();
  ctx.moveTo(houseX-16,GROUND-146); ctx.lineTo(houseX+70,GROUND-206); ctx.lineTo(houseX+156,GROUND-146);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle="#6e4517"; rr(houseX+48,GROUND-104,44,52,16); ctx.fill();
  ctx.fillStyle="#ffe9a8"; rr(houseX+14,GROUND-128,30,30,7); ctx.fill();
  rr(houseX+98,GROUND-128,30,30,7); ctx.fill();
  /* bichitos, zorro, partículas */
  G.enemies.forEach(function(en){ if(en.alive) drawEnemy(en); });
  drawFox();
  G.particles.forEach(function(p){
    ctx.globalAlpha=Math.max(p.life,0);
    ctx.fillStyle=p.c;
    ctx.beginPath(); ctx.arc(p.x-cam,p.y,p.r*p.life+0.6,0,7); ctx.fill();
  });
  ctx.globalAlpha=1;
  ctx.font="700 25px Fredoka, Nunito, sans-serif";
  ctx.textAlign="center"; ctx.textBaseline="middle";
  G.floats.forEach(function(f){
    ctx.globalAlpha=Math.max(f.life,0);
    ctx.fillStyle="#fff";
    ctx.fillText(f.text,f.x-cam,f.y+2);
    ctx.fillStyle=f.color;
    ctx.fillText(f.text,f.x-cam,f.y);
  });
  ctx.globalAlpha=1;
}
function loop(ts){
  rafId=requestAnimationFrame(loop);
  if(!G) return;
  var dt=Math.min((ts-lastTs)/1000||0.016,0.033);
  lastTs=ts;
  update(dt);
  draw();
}
function startLoop(){
  if(rafId) return;
  lastTs=performance.now();
  rafId=requestAnimationFrame(loop);
}
function stopLoop(){
  if(rafId) cancelAnimationFrame(rafId);
  rafId=null;
}
