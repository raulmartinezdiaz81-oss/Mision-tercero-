/* Carrera de sumas y restas — 10 operaciones contrarreloj, con respuesta escrita. */
const SumasRestas = {
  start(area, mission, onDone){
    let i = 0, score = 0, correct = 0;
    const show = ()=>{
      if(i >= 10){
        const total = score + (correct >= 8 ? 30 : 0);
        area.innerHTML = `<h4>${correct>=8?'🏆 ¡Carrera ganada!':'🌟 ¡Buena carrera!'}</h4>
          <p class="big-q">${total} puntos</p><p>Has acertado ${correct} de 10 operaciones.${correct>=8?' Bonus +30.':''}</p>`;
        App.confetti(); App.sound('win'); onDone(total, correct>=6); return;
      }
      const isSum = Math.random() < .5;
      let a, b, ans;
      if(isSum){ a = 5 + Math.floor(Math.random()*90); b = 5 + Math.floor(Math.random()*90); ans = a+b; }
      else { a = 20 + Math.floor(Math.random()*80); b = 1 + Math.floor(Math.random()*a); ans = a-b; }
      App.setMeta(`Puntos: ${score}`, `Operación ${i+1}/10`, '➕➖');
      area.innerHTML = `<h4>🏁 Carrera de sumas y restas</h4>
        <div class="big-q">${a} ${isSum?'+':'−'} ${b} = ?</div>
        <input class="answer" id="ans" type="number" inputmode="numeric" autocomplete="off" placeholder="?">
        <div class="choices"><button class="choice" id="check">Comprobar ✓</button></div>
        <p class="feedback" id="fb"></p>`;
      const input = area.querySelector('#ans'); input.focus();
      const check = ()=>{
        const fb = area.querySelector('#fb');
        if(parseInt(input.value,10) === ans){
          correct++; score += 10;
          fb.textContent = '¡Correcto! +10 puntos 🎉'; fb.className='feedback good';
          App.sound('good'); App.burst();
        } else {
          fb.textContent = `Era ${ans}. ¡La siguiente sale!`; fb.className='feedback bad';
          App.sound('bad');
        }
        i++;
        setTimeout(show, 1100);
      };
      area.querySelector('#check').onclick = check;
      input.addEventListener('keydown', e=>{ if(e.key==='Enter') check(); });
    };
    show();
  }
};
