let a = null, op = null, fresh = true;
const d = document.getElementById('display');
const pad = document.getElementById('pad');

function calc(o, x, y) {
  if (o === '+') return x + y;
  if (o === '-') return x - y;
  if (o === '×' || o === '*') return x * y;
  if (o === '÷' || o === '/') return y === 0 ? Infinity : x / y;
  if (o === '%') return x % y;
  return y;
}

pad.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;

  const g = (n) => b.getAttribute(n);
  const digit = g('data-digit');
  const act = g('data-action');
  const next = g('data-op');

  if (digit !== null) {
    d.textContent = (fresh || d.textContent === '0') ? digit : d.textContent + digit;
    fresh = false;
    return;
  }

  if (act === 'dot') {
    if (!d.textContent.includes('.')) d.textContent += fresh ? '0.' : '.';
    fresh = false;
    return;
  }

  if (act === 'clear') {
    a = null;
    op = null;
    d.textContent = '0';
    fresh = true;
    return;
  }

  if (act === 'back') {
    d.textContent = d.textContent.length > 1 ? d.textContent.slice(0, -1) : '0';
    return;
  }

  if (act === 'equals') {
    if (a == null || !op) return;
    const r = calc(op, a, Number(d.textContent));
    d.textContent = isFinite(r) ? String(r) : 'Deviding by 0? i see what u doing there cuh';
    a = null;
    op = null;
    fresh = true;
    return;
  }

  if (act === 'op') {
    if (a == null) {
      a = Number(d.textContent);
      op = next;
      fresh = true;
      return;
    }
    if (!fresh) {
      const r = calc(op, a, Number(d.textContent));
      d.textContent = isFinite(r) ? String(r) : 'Deviding by 0? i see what u doing there cuh';
      a = isFinite(r) ? r : null;
    }
    op = next;
    fresh = true;
    return;
  }
});

d.textContent = '0';