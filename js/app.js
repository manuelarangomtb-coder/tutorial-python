/* =====================================================
   Tutorial Python · CupiMundial
   App principal: Pyodide, navegación, ejecución y editor
   ===================================================== */

let pyodide = null;

// CSV mini de ejemplo (para los editores de la lección 9 y 10)
const MINI_CSV = `name,age,team,pace,shooting,passing,dribbling,position,direction,joined,contract,preferred_foot,international_rep,wage
Lionel Messi,36,Argentina,85,92,91,95,Winger,Right,2021-08-10,2026,Left,5,320000
Robert Lewandowski,35,Poland,78,92,79,86,Striker,Center,2014-07-01,2025,Right,5,270000
Cristiano Ronaldo,38,Portugal,87,94,80,88,Striker,Center,2021-08-27,2024,Right,5,270000
Neymar Jr,31,Brazil,91,83,86,94,Winger,Left,2017-08-03,2025,Right,5,270000
James Rodriguez,32,Colombia,80,84,87,86,Midfielder,Center,2020-07-01,2024,Left,4,150000
Juan Cuadrado,35,Colombia,86,72,80,84,Winger,Right,2015-08-01,2025,Right,4,90000
Vinicius Jr,23,Brazil,95,82,79,93,Winger,Left,2018-07-01,2027,Right,5,250000
Kylian Mbappe,25,France,97,89,80,92,Striker,Center,2017-08-31,2025,Right,5,310000
Ángel Di Maria,35,Argentina,82,80,84,86,Winger,Left,2014-08-26,2024,Left,4,180000
Nicolas Otamendi,35,Argentina,55,52,65,60,Defender,Center,2014-08-20,2024,Right,4,90000
`;

/* ============== Cargar Pyodide ============== */
async function initPyodide() {
  pyodide = await loadPyodide({
    indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.2/full/"
  });

  // Escribir mini.csv en el sistema de archivos virtual de Pyodide
  pyodide.FS.writeFile("mini.csv", MINI_CSV);

  document.getElementById("loader").classList.add("hidden");
}

/* ============== Ejecutar código en Pyodide ============== */
async function runPython(code, outputEl) {
  if (!pyodide) {
    outputEl.textContent = "El entorno aún se está cargando. Espera un momento...";
    return { ok: false, output: "", error: "Pyodide no listo" };
  }
  outputEl.classList.remove("success", "error");
  outputEl.textContent = "Ejecutando...";

  // Capturar stdout
  pyodide.runPython(`
import sys, io
__buf = io.StringIO()
sys.stdout = __buf
sys.stderr = __buf
`);

  let result = { ok: true, output: "", error: null };
  try {
    await pyodide.runPythonAsync(code);
  } catch (err) {
    result.ok = false;
    result.error = err.message;
  }

  // Restaurar stdout y leer
  const captured = pyodide.runPython(`
sys.stdout = sys.__stdout__
sys.stderr = sys.__stderr__
__buf.getvalue()
`);
  result.output = captured;

  if (result.ok) {
    outputEl.classList.add("success");
    outputEl.textContent = (result.output || "(ejecución sin salida)").trimEnd();
  } else {
    outputEl.classList.add("error");
    // Limpiar el traceback para que sea más legible
    const cleanError = result.error
      .split('\n')
      .filter(l => !l.includes('await pyodide') && !l.includes('runPythonAsync'))
      .join('\n');
    outputEl.textContent = (result.output ? result.output + "\n" : "") +
      "❌ Error:\n" + cleanError;
  }
  return result;
}

/* ============== Navegación ============== */
function showLesson(id) {
  document.querySelectorAll('.lesson').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-list li').forEach(l => l.classList.remove('active'));
  const target = document.getElementById(id);
  const navItem = document.querySelector(`.nav-list li[data-target="${id}"]`);
  if (target) target.classList.add('active');
  if (navItem) navItem.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  updateProgress(id);
}

function updateProgress(currentId) {
  const items = document.querySelectorAll('.nav-list li');
  const total = items.length;
  let currentIndex = 0;
  items.forEach((li, i) => {
    if (li.dataset.target === currentId) currentIndex = i;
  });
  const pct = Math.round(((currentIndex + 1) / total) * 100);
  document.getElementById('progress').style.width = pct + '%';
  // Marca como done los anteriores
  items.forEach((li, i) => {
    li.classList.remove('done');
    if (i < currentIndex) li.classList.add('done');
  });
}

/* ============== Wire up event listeners ============== */
function setupListeners() {
  // Navegación sidebar
  document.querySelectorAll('.nav-list li').forEach(li => {
    li.addEventListener('click', () => showLesson(li.dataset.target));
  });

  // Botones "go" (siguiente / anterior)
  document.querySelectorAll('[data-go]').forEach(btn => {
    btn.addEventListener('click', () => showLesson(btn.dataset.go));
  });

  // Ejecutar código
  document.querySelectorAll('[data-run]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.run;
      const editor = document.querySelector(`[data-editor="${id}"]`);
      const output = document.querySelector(`[data-output="${id}"]`);
      await runPython(editor.value, output);
    });
  });

  // Limpiar salida
  document.querySelectorAll('[data-clear]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.clear;
      const output = document.querySelector(`[data-output="${id}"]`);
      output.classList.remove('success', 'error');
      output.textContent = '—';
    });
  });

  // Validar ejercicios
  document.querySelectorAll('[data-validate]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.validate;
      await validateExercise(id);
    });
  });

  // Mostrar solución
  document.querySelectorAll('[data-solution]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.solution;
      showSolution(id);
    });
  });
}

/* ============== Init ============== */
window.addEventListener('DOMContentLoaded', async () => {
  setupListeners();
  buildQuiz();          // construir el quiz (definido en quiz.js)
  await initPyodide();
});
