/* Clasifica el animal — 10 animales, 5 grupos, con dato curioso (de la vista previa). */
const Clasifica = {
  start(area, mission, onDone){
    const animals = [...ANIMALES].sort(()=>Math.random()-.5);
    let i = 0, score = 0, correct = 0;
    const show = ()=>{
      if(i >= animals.length){
        const total = score + (correct >= 8 ? 30 : 0);
        area.innerHTML = `<h4>${correct>=8?'🏆 ¡Clasificador experto!':'🌟 ¡Buen trabajo!'}</h4>
          <p class="big-q">${total} puntos</p><p>Has clasificado bien ${correct} de 10 animales.${correct>=8?' Bonus +30.':''}</p>`;
        App.confetti(); App.sound('win'); onDone(total, correct>=6); return;
      }
      const a = animals[i];
      App.setMeta(`Puntos: ${score}`, `Animal ${i+1}/10`, '🐾');
      area.innerHTML = `<h4>🐾 Clasifica el animal</h4>
        <div class="big-q">${a.name}</div>
        <p>¿A qué grupo pertenece?</p>
        <div class="choices">${GRUPOS_ANIMALES.map(g=>`<button class="choice" data-g="${g}">${g}</button>`).join('')}</div>
        <p class="feedback" id="fb"></p>`;
      area.querySelectorAll('.choice').forEach(btn=>btn.onclick=()=>{
        const fb = area.querySelector('#fb');
        if(btn.dataset.g === a.group){
          correct++; score += 10; btn.classList.add('correct');
          fb.textContent = `¡Correcto! ${a.fact}`; fb.className='feedback good';
          App.sound('good'); App.burst();
        } else {
          btn.classList.add('wrong');
          fb.textContent = `Es un ${a.group}. ${a.fact}`; fb.className='feedback bad';
          App.sound('bad');
        }
        i++;
        setTimeout(show, 1400);
      });
    };
    show();
  }
};
