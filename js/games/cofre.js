/* El cofre de palabras — escribe la palabra y gana una llave (Lengua y Valencià). */
const Cofre = {
  start(area, mission, onDone, bank){
    const list = (bank === 'valencia' ? COFRE_VALENCIA : COFRE_LENGUA);
    const words = [...list].sort(()=>Math.random()-.5).slice(0,8);
    let i = 0, keys = 0, score = 0;
    const lang = bank === 'valencia' ? 'valencià' : 'castellano';
    const show = ()=>{
      if(i >= words.length){
        const open = keys >= 6;
        const total = score + (open ? 30 : 0);
        area.innerHTML = `<h4>${open?'🗝️ ¡El cofre se abre! 🏆':'🔒 El cofre casi se abre…'}</h4>
          <p class="big-q">${keys}/8 llaves · ${total} puntos</p>
          <p>${open?'Has conseguido 6 o más llaves: ¡tesoro conseguido! Bonus +30.':'Necesitas 6 llaves para abrirlo. ¡Repite y lo conseguirás!'}</p>`;
        if(open){ App.confetti(); App.sound('win'); } else App.sound('bad');
        onDone(total, open); return;
      }
      const w = words[i];
      App.setMeta(`Puntos: ${score}`, `Palabra ${i+1}/8 · 🗝️ ${keys}`, '🔑');
      area.innerHTML = `<h4>🗝️ El cofre de palabras (${lang})</h4>
        <p>💡 ${w.hint}</p>
        <p>Escribe la palabra:</p>
        <input class="answer" id="ans" autocomplete="off" placeholder="…">
        <div class="choices"><button class="choice" id="check">Comprobar ✓</button></div>
        <p class="feedback" id="fb"></p>`;
      const input = area.querySelector('#ans'); input.focus();
      const check = ()=>{
        const v = input.value.trim().toLowerCase();
        const fb = area.querySelector('#fb');
        if(v === w.word){
          keys++; score += 10;
          fb.textContent = `¡Correcto! “${w.word}” 🗝️ +10 puntos`; fb.className='feedback good';
          App.sound('good'); App.burst();
        } else {
          fb.textContent = `Era “${w.word}”. ¡No pasa nada, se aprende!`; fb.className='feedback bad';
          App.sound('bad');
        }
        i++;
        setTimeout(show, 1300);
      };
      area.querySelector('#check').onclick = check;
      input.addEventListener('keydown', e=>{ if(e.key==='Enter') check(); });
    };
    show();
  }
};
