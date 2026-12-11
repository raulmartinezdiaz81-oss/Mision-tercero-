/* Misión Tercero — núcleo: mapa, misiones, progreso guardado, sonidos y confeti.
   Progreso guardado en el propio aparato (localStorage), como prometía la Fase 1. */
const App = {
  KEY: 'mision-tercero-v1',
  state: { points: 0, stars: 0, done: {}, sound: true, world: 'mates' },
  load(){
    try { const raw = localStorage.getItem(this.KEY); if(raw) this.state = {...this.state, ...JSON.parse(raw)}; } catch(e){}
  },
  save(){ try { localStorage.setItem(this.KEY, JSON.stringify(this.state)); } catch(e){} },
  sound(type){
    if(!this.state.sound) return;
    try {
      const ctx = this._ctx || (this._ctx = new (window.AudioContext||window.webkitAudioContext)());
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      const f = {click:600, good:880, bad:220, win:1040}[type] || 600;
      o.frequency.value = f; g.gain.value = .12;
      o.start(); g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + (type==='win'?.5:.18));
      o.stop(ctx.currentTime + (type==='win'?.5:.18));
    } catch(e){}
  },
  burst(){ /* pequeña explosión de partículas: un confeti corto */
    this.confetti(18);
  },
  confetti(n=80){
    const box = document.getElementById('confetti');
    const colors = ['#ffcf3f','#ff5fa2','#38e1ff','#4ade80','#a78bfa','#ff9f43'];
    for(let k=0;k<n;k++){
      const s = document.createElement('span');
      s.style.left = Math.random()*100+'vw';
      s.style.background = colors[k % colors.length];
      s.style.animationDelay = (Math.random()*.6)+'s';
      box.appendChild(s);
      setTimeout(()=>s.remove(), 3200);
    }
  },
  toast(msg){
    const t = document.getElementById('toast');
    t.textContent = msg; t.hidden = false;
    setTimeout(()=>{ t.hidden = true; }, 2600);
  },
  setMeta(score, round, lives){
    document.getElementById('gameScore').textContent = score;
    document.getElementById('gameRound').textContent = round;
    document.getElementById('gameLives').textContent = lives;
  },
  levelFor(points){
    if(points >= 500) return 'Leyenda de la misión';
    if(points >= 250) return 'Héroe de tercero';
    if(points >= 100) return 'Cazador de estrellas';
    return 'Explorador novato';
  },
  updateHUD(){
    const doneCount = Object.keys(this.state.done).length;
    document.getElementById('totalStars').textContent = this.state.stars;
    document.getElementById('totalMissions').textContent = `${doneCount}/25`;
    document.getElementById('totalPoints').textContent = this.state.points;
    document.getElementById('levelName').textContent = this.levelFor(this.state.points);
    const pct = Math.min(100, this.state.points/500*100);
    document.getElementById('levelBar').style.width = pct+'%';
    document.getElementById('levelBarText').textContent = `${this.state.points} puntos · siguiente nivel a los ${this.state.points<100?100:this.state.points<250?250:500} puntos`;
    document.getElementById('btnSound').textContent = this.state.sound ? '🔊 Sonido: sí' : '🔇 Sonido: no';
  },
  renderWorlds(){
    const box = document.getElementById('worlds');
    box.innerHTML = '';
    WORLDS.forEach(w=>{
      const done = w.missions.filter(m=>this.state.done[`${w.id}-${m.n}`]).length;
      const b = document.createElement('button');
      b.className = `world-card ${w.cls} ${this.state.world===w.id?'active':''}`;
      b.innerHTML = `<span class="emoji">${w.emoji}</span><h3>${w.name}</h3><p>${w.subject}</p><p>${w.desc}</p><span class="done">⭐ ${done}/5 misiones</span>`;
      b.onclick = ()=>{ this.state.world = w.id; this.save(); this.renderWorlds(); this.renderMissions(); this.sound('click'); };
      box.appendChild(b);
    });
  },
  renderMissions(){
    const w = WORLDS.find(x=>x.id===this.state.world);
    document.getElementById('missionsTitle').textContent = `🎯 Misiones · ${w.name}`;
    document.getElementById('missionsSub').textContent = w.desc;
    const box = document.getElementById('missions');
    box.innerHTML = '';
    w.missions.forEach(m=>{
      const key = `${w.id}-${m.n}`;
      const done = !!this.state.done[key];
      const d = document.createElement('div');
      d.className = 'mission' + (done?' done':'');
      d.innerHTML = `<h4>${done?'✅':'🎯'} Misión ${m.n}: ${m.title}</h4><p>${m.desc}</p>
        <div class="row"><span class="stars-line">${done?'⭐⭐⭐':'☆☆☆'}</span>
        <button class="btn primary">${done?'Repetir':'Jugar ▶'}</button></div>`;
      d.querySelector('button').onclick = ()=>this.openMission(w, m);
      box.appendChild(d);
    });
  },
  renderGames(){
    const games = [
      {emoji:'☄️', name:'Meteoritos de tablas', desc:'Tablas del 1 al 10 mezcladas. Derriba meteoritos con la respuesta correcta.', tag:'Matemáticas', world:'mates', n:1},
      {emoji:'🏁', name:'Carrera de sumas y restas', desc:'10 operaciones contrarreloj con sumas y restas.', tag:'Matemáticas', world:'mates', n:2},
      {emoji:'🃏', name:'Memory de animales', desc:'Une cada animal en inglés con su palabra en español.', tag:'English', world:'english', n:1},
      {emoji:'🐾', name:'Clasifica el animal', desc:'Mamífero, ave, pez, reptil o anfibio: clasifica 10 animales con datos curiosos.', tag:'Conocimiento', world:'cono', n:1},
      {emoji:'🗝️', name:'El cofre de palabras', desc:'Escribe bien la palabra en castellano o en valencià y gana llaves.', tag:'Lengua · Valencià', world:'lengua', n:1},
      {emoji:'🎯', name:'Preguntas de misión', desc:'Relojes, tiendas, sílabas, ortografía, frases, agua, mapas, cuerpo… 10 preguntas por misión.', tag:'Todas', world:'mates', n:5},
      {emoji:'🔊', name:'Escucha y toca', desc:'Escucha la palabra en inglés (voz del dispositivo) y toca la correcta.', tag:'English', world:'english', n:2},
    ];
    const box = document.getElementById('gamesGrid');
    box.innerHTML = '';
    games.forEach(g=>{
      const w = WORLDS.find(x=>x.id===g.world);
      const m = w.missions.find(x=>x.n===g.n);
      const d = document.createElement('div');
      d.className='game-card';
      d.innerHTML = `<span class="emoji">${g.emoji}</span><h3>${g.name}</h3><p>${g.desc}</p>
        <span class="tag">${g.tag}</span><span class="tag">Misión ${g.n} · ${w.name}</span>
        <div style="margin-top:12px"><button class="btn primary">Jugar ▶</button></div>`;
      d.querySelector('button').onclick = ()=>this.openMission(w, m);
      box.appendChild(d);
    });
  },
  openMission(world, mission){
    const modal = document.getElementById('gameModal');
    const area = document.getElementById('gameArea');
    document.getElementById('gameTitle').textContent = `${world.emoji} ${mission.title} · ${world.subject}`;
    modal.hidden = false;
    document.getElementById('btnRestartGame').onclick = ()=>this.openMission(world, mission);
    const done = (points, won)=>{
      this.state.points += points;
      if(won && !this.state.done[`${world.id}-${mission.n}`]){ this.state.done[`${world.id}-${mission.n}`] = true; this.state.stars += 3; }
      else if(won){ this.state.stars += 1; }
      this.save(); this.updateHUD(); this.renderWorlds(); this.renderMissions();
      if(won) this.toast(`¡Misión superada! +${points} puntos ⭐`);
    };
    this.sound('click');
    try {
      if(mission.game==='meteoritos') Meteoritos.start(area, mission, done);
      else if(mission.game==='memory') MemoryEnglish.start(area, mission, done);
      else if(mission.game==='clasifica') Clasifica.start(area, mission, done);
      else if(mission.game==='cofre') Cofre.start(area, mission, done, mission.bank);
      else if(mission.game==='sumas') SumasRestas.start(area, mission, done);
      else QuizGame.start(area, mission, done, mission.bank);
    } catch(e){
      area.innerHTML = `<h4>⚠️ Este juego no se pudo cargar</h4><p>${e.message}</p><p>Prueba a recargar la página.</p>`;
    }
  },
  closeGame(){
    document.getElementById('gameModal').hidden = true;
    if('speechSynthesis' in window) speechSynthesis.cancel();
  },
  init(){
    this.load();
    this.renderWorlds(); this.renderMissions(); this.renderGames(); this.updateHUD();
    document.getElementById('btnCloseGame').onclick = ()=>this.closeGame();
    document.getElementById('btnExitGame').onclick = ()=>this.closeGame();
    document.getElementById('btnSound').onclick = ()=>{
      this.state.sound = !this.state.sound; this.save(); this.updateHUD(); this.sound('click');
    };
    document.getElementById('btnContinue').onclick = ()=>{
      // primera misión sin completar
      for(const w of WORLDS){
        for(const m of w.missions){
          if(!this.state.done[`${w.id}-${m.n}`]){ this.state.world = w.id; this.renderWorlds(); this.renderMissions(); this.openMission(w, m); return; }
        }
      }
      this.toast('¡Has completado las 25 misiones! 🏆 Eres una leyenda.');
      this.confetti();
    };
    document.getElementById('gameModal').addEventListener('click', e=>{
      if(e.target.id === 'gameModal') this.closeGame();
    });
    if('serviceWorker' in navigator){ navigator.serviceWorker.register('sw.js').catch(()=>{}); }
  }
};
document.addEventListener('DOMContentLoaded', ()=>App.init());
