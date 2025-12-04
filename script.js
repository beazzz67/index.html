const massaEl = document.getElementById('massa');
const mmolarEl = document.getElementById('mmolar');
const molsEl = document.getElementById('mols');
const resEl = document.getElementById('resultado');

function show(msg) { if (resEl) resEl.textContent = msg; }
function toNum(el) {
  const v = el ? parseFloat(el.value) : NaN;
  return isNaN(v) ? null : v;
}

function calcN() {
  const m = toNum(massaEl), M = toNum(mmolarEl);
  if (m == null || M == null || M === 0) return show('Preencha massa (m) e massa molar (M). M deve ser diferente de 0.');
  const n = m / M;
  if (molsEl) molsEl.value = n;
  show(n = m / M → n = ${m} / ${M} = ${n} mol);
}

function calcM() {
  const n = toNum(molsEl), M = toNum(mmolarEl);
  if (n == null || M == null) return show('Preencha quantidade (n) e massa molar (M).');
  const m = n * M;
  if (massaEl) massaEl.value = m;
  show(m = n · M → m = ${n} · ${M} = ${m} g);
}

function calcMolar() {
  const m = toNum(massaEl), n = toNum(molsEl);
  if (m == null || n == null || n === 0) return show('Preencha massa (m) e quantidade (n). n deve ser diferente de 0.');
  const M = m / n;
  if (mmolarEl) mmolarEl.value = M;
  show(M = m / n → M = ${m} / ${n} = ${M} g/mol);
}

function clearAll() {
  if (massaEl) massaEl.value = '';
  if (mmolarEl) mmolarEl.value = '';
  if (molsEl) molsEl.value = '';
  show('');
}

const btnN = document.getElementById('calcN');
const btnM = document.getElementById('calcM');
const btnMol = document.getElementById('calcMolar');
const btnClear = document.getElementById('clear');

if (btnN) btnN.addEventListener('click', calcN);
if (btnM) btnM.addEventListener('click', calcM);
if (btnMol) btnMol.addEventListener('click', calcMolar);
if (btnClear) btnClear.addEventListener('click', clearAll);