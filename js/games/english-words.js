/* Juegos de English — usan el motor genérico de preguntas con bancos en inglés.
   Archivo propio por mundo (ver juegos/english/README.md) para ampliarlo fácil. */
const EnglishGames = {
  // Escucha y toca, ¿Qué falta?, Frases locas, Simon says
  start(area, mission, onDone, bank){
    QuizGame.start(area, mission, onDone, bank);
  }
};
