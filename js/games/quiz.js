/* Juego genérico de preguntas (opción múltiple) para las misiones de quiz.
   Bancos en js/data.js → QUIZ_BANKS. Fallo amable: muestra la correcta y sigue. */
const QuizGame = {
  start(area, mission, onDone, bank){
    const bankQs = QUIZ_BANKS[bank] || [];
    const qs = [...bankQs].sort(()=>Math.random()-.5).slice(0,10);
    let i = 0, score = 0, correct = 0;
    const show = ()=>{
      if(i >= qs.length || qs.length === 0){
        const total = score + (correct >= 8 ? 30 : 0);
        area.innerHTML = `<h4>${correct>=8?'🏆 ¡Misión superada!':'🌟 ¡Buen trabajo!'}</h4>
          <p class="big-q">${total} puntos</p><p>Has acertado ${correct} de ${qs.length} preguntas.${correct>=8?' Bonus +30.':''}</p>`;
        if(correct>=6){ App.confetti(); App.sound('win'); } else App.sound('bad');
        onDone(total, correct>=6); return;
      }
      const q = qs[i];
      App.setMeta(`Puntos: ${score}`, `Pregunta ${i+1}/${qs.length}`, '❓');
      area.innerHTML = `<h4>🎯 ${mission.title}</h4>
        <p style="font-size:1.15rem">${q.q}</p>
        ${q.speak ? `<button class="btn ghost" id="speakBtn">🔊 Escuchar en inglés</button>` : ''}
        <div class="choices">${q.options.map((o,idx)=>`<button class="choice" data-i="${idx}">${o}</button>`).join('')}</div>
        <p class="feedback" id="fb"></p>`;
      if(q.speak){
        area.querySelector('#speakBtn').onclick = ()=>{
          if('speechSynthesis' in window){
            const u = new SpeechSynthesisUtterance(q.speak); u.lang='en-GB'; u.rate=.85;
            speechSynthesis.cancel(); speechSynthesis.speak(u);
          } else {
            area.querySelector('#fb').textContent = 'Tu dispositivo no tiene voz en inglés; lee la palabra y elige.';
          }
        };
      }
      area.querySelectorAll('.choice').forEach(btn=>btn.onclick=()=>{
        const fb = area.querySelector('#fb');
        if(parseInt(btn.dataset.i,10) === q.a){
          correct++; score += 10; btn.classList.add('correct');
          fb.textContent = '¡Correcto! +10 puntos 🎉'; fb.className='feedback good';
          App.sound('good'); App.burst();
        } else {
          btn.classList.add('wrong');
          fb.textContent = `La correcta era: “${q.options[q.a]}”. ¡Se aprende fallando!`; fb.className='feedback bad';
          App.sound('bad');
        }
        i++;
        setTimeout(show, 1300);
      });
    };
    show();
  }
};
