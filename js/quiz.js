/* =====================================================
   Quiz final · 10 preguntas de selección múltiple
   ===================================================== */

const QUIZ_QUESTIONS = [
  {
    q: "¿Cuál es el resultado de <code>10 // 3</code> en Python?",
    options: ["3.33", "3", "1", "Error"],
    correct: 1,
    explain: "El operador <code>//</code> es la división entera: descarta los decimales y devuelve solo la parte entera del cociente."
  },
  {
    q: "Tienes <code>jugadores = [\"Messi\", \"James\", \"Mbappé\"]</code>. ¿Qué imprime <code>print(jugadores[1])</code>?",
    options: ["Messi", "James", "Mbappé", "Error: índice fuera de rango"],
    correct: 1,
    explain: "Los índices de las listas empiezan en 0. <code>jugadores[0]</code> es Messi, <code>jugadores[1]</code> es James y <code>jugadores[2]</code> es Mbappé."
  },
  {
    q: "¿Cuál es la forma correcta de comparar si la variable <code>edad</code> es igual a 18?",
    options: ["<code>edad = 18</code>", "<code>edad == 18</code>", "<code>edad === 18</code>", "<code>edad equal 18</code>"],
    correct: 1,
    explain: "<code>=</code> asigna un valor; <code>==</code> compara. Python no usa <code>===</code> (eso es de JavaScript)."
  },
  {
    q: "En la estructura de CupiMundial, ¿qué tipo de dato es el valor asociado a la llave <code>\"Argentina\"</code>?",
    options: [
      "Un string con los nombres separados por coma",
      "Un diccionario con un único jugador",
      "Una lista de diccionarios (uno por jugador)",
      "Un entero con la cantidad de jugadores"
    ],
    correct: 2,
    explain: "Cada selección apunta a una <strong>lista</strong> de <strong>diccionarios</strong>, donde cada diccionario representa un jugador con todos sus atributos."
  },
  {
    q: "¿Qué hace <code>linea.strip()</code> al leer un CSV?",
    options: [
      "Convierte la línea a mayúsculas",
      "Separa la línea por comas",
      "Elimina espacios y saltos de línea al inicio y al final",
      "Borra el archivo"
    ],
    correct: 2,
    explain: "<code>.strip()</code> elimina los espacios en blanco y caracteres como <code>\\n</code> al inicio y al final del string. Es esencial para no arrastrar saltos de línea al separar."
  },
  {
    q: "Para extraer el AÑO de una fecha en formato <code>\"2021-08-10\"</code>, ¿cuál es la opción correcta?",
    options: [
      "<code>fecha[0:3]</code>",
      "<code>fecha.split(\"-\")[0]</code>",
      "<code>fecha.year</code>",
      "<code>int(fecha)</code>"
    ],
    correct: 1,
    explain: "<code>split(\"-\")</code> separa la fecha en <code>[\"2021\", \"08\", \"10\"]</code>; el índice <code>[0]</code> da el año. Las fechas en CSV son strings, no objetos de fecha."
  },
  {
    q: "¿Qué imprime el siguiente código?<br><pre class=\"codeblock\">total = 0\nfor i in range(1, 4):\n    total = total + i\nprint(total)</pre>",
    options: ["0", "3", "6", "10"],
    correct: 2,
    explain: "<code>range(1, 4)</code> genera <code>1, 2, 3</code> (sin incluir 4). Suma: 1 + 2 + 3 = <strong>6</strong>."
  },
  {
    q: "Tienes <code>jugador = {\"name\": \"Messi\", \"age\": 36}</code>. ¿Qué hace <code>jugador.get(\"goles\")</code>?",
    options: [
      "Lanza <code>KeyError</code>",
      "Devuelve <code>None</code> porque no existe la llave",
      "Devuelve un string vacío",
      "Devuelve <code>0</code>"
    ],
    correct: 1,
    explain: "<code>.get(llave)</code> devuelve <code>None</code> si la llave no existe (a diferencia de <code>jugador[\"goles\"]</code>, que sí lanza <code>KeyError</code>)."
  },
  {
    q: "En la función <code>buscar_jugadores_por_posicion_salario</code>, la búsqueda <strong>NO es sensible a mayúsculas/minúsculas</strong>. ¿Cuál es la mejor forma de comparar la posición?",
    options: [
      "<code>jugador[\"position\"] == posicion</code>",
      "<code>jugador[\"position\"].lower() == posicion.lower()</code>",
      "<code>jugador[\"position\"].upper() == posicion</code>",
      "<code>posicion in jugador</code>"
    ],
    correct: 1,
    explain: "Aplicar <code>.lower()</code> a ambos lados garantiza que <code>\"Winger\"</code> y <code>\"winger\"</code> sean tratados como iguales."
  },
  {
    q: "¿Cuál es el formato CORRECTO del hashtag para Lionel Messi (Argentina, joined 2021-08-10, contract 2026)?",
    options: [
      "<code>#Vamos_Lionel_Argentina_2021_2026</code>",
      "<code>#Vamos_lionel_argentina_2021_2026</code>",
      "<code>#vamos_lionel_argentina_2021_2026</code>",
      "<code>#Vamos-lionel-argentina-2021-2026</code>"
    ],
    correct: 1,
    explain: "El prefijo es <code>#Vamos</code> (con V mayúscula). El primer nombre y la selección van en minúsculas. Los separadores son guiones bajos <code>_</code>. Los años: 2021 (de <code>joined.split(\"-\")[0]</code>) y 2026 (de <code>contract</code>)."
  }
];

function buildQuiz() {
  const container = document.getElementById('quiz-container');
  if (!container) return;

  QUIZ_QUESTIONS.forEach((item, idx) => {
    const qDiv = document.createElement('div');
    qDiv.className = 'quiz-q';
    qDiv.dataset.index = idx;

    const title = document.createElement('div');
    title.className = 'q-title';
    title.innerHTML = `<strong>Pregunta ${idx + 1}.</strong> ${item.q}`;
    qDiv.appendChild(title);

    item.options.forEach((opt, oi) => {
      const label = document.createElement('label');
      label.className = 'quiz-opt';
      label.innerHTML = `<input type="radio" name="q-${idx}" value="${oi}"> ${opt}`;
      qDiv.appendChild(label);
    });

    const exp = document.createElement('div');
    exp.className = 'quiz-explanation';
    exp.innerHTML = `<strong>Explicación:</strong> ${item.explain}`;
    qDiv.appendChild(exp);

    container.appendChild(qDiv);
  });

  document.getElementById('quiz-submit').addEventListener('click', gradeQuiz);
  document.getElementById('quiz-reveal').addEventListener('click', revealQuiz);
  document.getElementById('quiz-reset').addEventListener('click', resetQuiz);
}

function gradeQuiz() {
  let score = 0;
  QUIZ_QUESTIONS.forEach((item, idx) => {
    const qDiv = document.querySelector(`.quiz-q[data-index="${idx}"]`);
    const selected = qDiv.querySelector(`input[name="q-${idx}"]:checked`);
    const opts = qDiv.querySelectorAll('.quiz-opt');
    opts.forEach(o => o.classList.remove('correct', 'wrong'));

    if (selected) {
      const sel = parseInt(selected.value, 10);
      const labels = qDiv.querySelectorAll('.quiz-opt');
      if (sel === item.correct) {
        score++;
        labels[sel].classList.add('correct');
      } else {
        labels[sel].classList.add('wrong');
        labels[item.correct].classList.add('correct');
      }
    } else {
      qDiv.querySelectorAll('.quiz-opt')[item.correct].classList.add('correct');
    }
    qDiv.querySelector('.quiz-explanation').classList.add('show');
  });

  const result = document.getElementById('quiz-result');
  result.style.display = 'block';
  document.getElementById('quiz-score').textContent = `${score} / ${QUIZ_QUESTIONS.length}`;
  const msgEl = document.getElementById('quiz-message');
  if (score === 10) msgEl.textContent = '🏆 ¡Perfecto! Dominas los conceptos clave.';
  else if (score >= 8) msgEl.textContent = '🎉 ¡Muy bien! Estás listo(a) para el examen.';
  else if (score >= 6) msgEl.textContent = '👍 Vas bien, pero te conviene repasar las preguntas falladas.';
  else if (score >= 4) msgEl.textContent = '📚 Repasa las lecciones marcadas y vuelve a intentar.';
  else msgEl.textContent = '💪 No te desanimes. Vuelve a las lecciones, practica y reintenta. ¡Tú puedes!';

  result.scrollIntoView({ behavior: 'smooth' });
}

function revealQuiz() {
  QUIZ_QUESTIONS.forEach((item, idx) => {
    const qDiv = document.querySelector(`.quiz-q[data-index="${idx}"]`);
    const opts = qDiv.querySelectorAll('.quiz-opt');
    opts.forEach(o => o.classList.remove('correct', 'wrong'));
    opts[item.correct].classList.add('correct');
    qDiv.querySelector('.quiz-explanation').classList.add('show');
  });
}

function resetQuiz() {
  QUIZ_QUESTIONS.forEach((item, idx) => {
    const qDiv = document.querySelector(`.quiz-q[data-index="${idx}"]`);
    qDiv.querySelectorAll('.quiz-opt').forEach(o => o.classList.remove('correct', 'wrong'));
    qDiv.querySelectorAll('input[type="radio"]').forEach(r => r.checked = false);
    qDiv.querySelector('.quiz-explanation').classList.remove('show');
  });
  document.getElementById('quiz-result').style.display = 'none';
}
