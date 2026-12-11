/* Meteoritos de tablas — tablas del 1 al 10, mezcladas, nunca en orden.
   FIX vs vista previa: antes los factores eran rand(2,9); ahora rand(1,10). */
const Meteoritos = {
  state: null,
  start(area, mission, onDone){
    const tables = [1,2,3,4,5,6,7,8,9,10];
    area.innerHTML = `
      <h4>☄️ Meteoritos de tablas</h4>
      <p>Elige una tabla o juega con todas mezcladas (1–10).</p>
      <div class="choices" id="tablePick">${tables.map(t=>`<button class="choice" data-t="${t}">Tabla del ${t}</button>`).join('')}<button class="choice" data-t="0">🎲 ¡Todas mezcladas!</button></div>`;
    area.querySelectorAll('#tablePick .choice').forEach(b=>b.onclick=()=>{
      this.play(area, mission, onDone, parseInt(b.dataset.t,10));
    });
  },
  play(area, mission, onDone, table){
    const rounds = 10;
    this.state = {round:0, score:0, lives:3, streak:0, correct:0, table, onDone, mission};
    this.next(area);
  },
  next(area){
    const s = this.state;
    if(s.round >= 10 || s.lives <= 0){ this.finish(area); return; }
    s.round++;
    // Factores 1–10, mezclados. Si se eligió una tabla, esa es fija y el otro factor varía 1–10.
    let a, b;
    if(s.table > 0){ a = s.table; b = 1 + Math.floor(Math.random()*10); }
    else { a = 1 + Math.floor(Math.random()*10); b = 1 + Math.floor(Math.random()*10); }
    const correct = a*b;
    const opts = new Set([correct]);
    while(opts.size < 3){
      const d = correct + (Math.floor(Math.random()*9)-4);
      if(d >= 0 && d !== correct) opts.add(d);
      else opts.add(correct + 10 + Math.floor(Math.random()*5));
    }
    const shuffled = [...opts].sort(()=>Math.random()-.5);
    App.setMeta(`Puntos: ${s.score}`, `Ronda ${s.round}/10`, '❤️'.repeat(s.lives));
    area.innerHTML = `
      <div class="meteor">☄️</div>
      <h4>¡Derriba el meteorito!</h4>
      <div class="big-q">${a} × ${b} = ?</div>
      <div class="progress"><div style="width:${s.round*10}%"></div></div>
      <div class="choices">${shuffled.map(v=>`<button class="choice" data-v="${v}">${v}</button>`).join('')}</div>
      <p class="feedback" id="fb"></p>`;
    area.querySelectorAll('.choice').forEach(btn=>btn.onclick=()=>{
      const fb = area.querySelector('#fb');
      if(parseInt(btn.dataset.v,10) === correct){
        s.correct++; s.streak++; const pts = 10 + Math.min(s.streak-1,5)*2;
        s.score += pts;
        btn.classList.add('correct');
        fb.textContent = `¡Bien! +${pts} puntos 🎉`; fb.className='feedback good';
        App.sound('good'); App.burst();
        setTimeout(()=>this.next(area), 650);
      } else {
        s.streak = 0; s.lives--;
        btn.classList.add('wrong');
        fb.textContent = `Casi… ${a} × ${b} = ${correct}. Sigue, ¡tú puedes!`; fb.className='feedback bad';
        App.sound('bad');
        setTimeout(()=>this.next(area), 1200);
      }
    });
  },
  finish(area){
    const s = this.state;
    const win = s.lives > 0;
    const bonus = win ? 30 : 0;
    const total = s.score + bonus;
    App.setMeta(`Puntos: ${total}`, '¡Fin!', win?'⭐⭐⭐':'⭐');
    area.innerHTML = `<h4>${win?'🏆 ¡Misión superada!':'🌟 ¡Buen intento!'}</h4>
      <p class="big-q">${total} puntos</p>
      <p>Has acertado ${s.correct} de 10 meteoritos. ${win?'Bonus +30 por terminar con vidas.':''}</p>
      <p>Las tablas van del 1 al 10 y salen mezcladas: practica la que más te cueste.</p>`;
    if(win) App.confetti();
    App.sound(win?'win':'bad');
    s.onDone(total, win);
  }
};
