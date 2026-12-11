/* Memory de animales en inglés — 6 parejas EN–ES (de la vista previa). */
const MemoryEnglish = {
  start(area, mission, onDone){
    const cards = [];
    MEMORY_PAIRS.forEach((p,i)=>{
      cards.push({key:i, text:p.en, lang:'EN'});
      cards.push({key:i, text:p.es, lang:'ES'});
    });
    cards.sort(()=>Math.random()-.5);
    let first = null, lock = false, found = 0, moves = 0, score = 0;
    App.setMeta('Puntos: 0', 'Parejas 0/6', '🧠');
    area.innerHTML = `<h4>🃏 Memory de animales</h4><p>Une cada animal en inglés con su palabra en español.</p>
      <div class="memory-grid" id="grid"></div><p class="feedback" id="fb"></p>`;
    const grid = area.querySelector('#grid');
    cards.forEach((c,idx)=>{
      const b = document.createElement('button');
      b.className='mem-card'; b.textContent='❓'; b.dataset.idx=idx;
      b.onclick=()=>{
        if(lock || b.classList.contains('open') || b.classList.contains('matched')) return;
        b.classList.add('open'); b.textContent = c.text + (c.lang==='EN'?' 🇬🇧':'');
        App.sound('click');
        if(!first){ first = {b, c}; return; }
        moves++;
        if(first.c.key === c.key){
          first.b.classList.add('matched'); b.classList.add('matched');
          found++; score += 10;
          area.querySelector('#fb').textContent = `¡Pareja! ${MEMORY_PAIRS[c.key].en} = ${MEMORY_PAIRS[c.key].es} 🎉`;
          App.setMeta(`Puntos: ${score}`, `Parejas ${found}/6`, '🧠');
          App.sound('good'); App.burst();
          first = null;
          if(found === 6){
            const bonus = moves <= 10 ? 40 : moves <= 16 ? 25 : 10;
            const total = score + bonus;
            setTimeout(()=>{
              area.innerHTML = `<h4>🏆 ¡Memory completado!</h4><p class="big-q">${total} puntos</p><p>Lo has hecho en ${moves} movimientos. Bonus +${bonus}.</p>`;
              App.confetti(); App.sound('win'); onDone(total, true);
            }, 600);
          }
        } else {
          lock = true;
          area.querySelector('#fb').textContent = 'No es pareja… ¡inténtalo otra vez!';
          setTimeout(()=>{
            first.b.classList.remove('open'); first.b.textContent='❓';
            b.classList.remove('open'); b.textContent='❓';
            first = null; lock = false;
          }, 900);
        }
      };
      grid.appendChild(b);
    });
  }
};
