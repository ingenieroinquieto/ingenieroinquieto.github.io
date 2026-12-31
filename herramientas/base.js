// Piezas comunes de las herramientas. Todo se calcula en el navegador; no se envía nada.
const Taller = (() => {
  const G = 9.81;
  const n = (x, d = 2) => !Number.isFinite(x) ? '—' : x.toLocaleString('es-ES', { minimumFractionDigits: 0, maximumFractionDigits: d });
  // Cifras significativas, para magnitudes que cambian mucho de tamaño
  const s = (x, c = 3) => !Number.isFinite(x) ? '—' : x.toLocaleString('es-ES', { maximumSignificantDigits: c });
  const quieto = matchMedia('(prefers-reduced-motion:reduce)');

  // calcula(v) -> { datos: {id: texto}, aviso, svg } ; anima(v, t) es opcional
  function monta(nombre, { calcula, anima }) {
    document.querySelectorAll(`[data-taller="${nombre}"]`).forEach(caja => {
      const campos = [...caja.querySelectorAll('[data-v]')], svg = caja.querySelector('.vista>svg');
      const aviso = caja.querySelector('.avisoh'), pausa = caja.querySelector('.pausa');
      let v = {}, t = 0, antes = 0, visible = false, parado = quieto.matches, pedido = 0;
      const lee = () => {
        campos.forEach(c => { v[c.dataset.v] = c.type === 'range' ? parseFloat(c.value) : c.value; });
        const r = calcula(v);
        for (const [k, texto] of Object.entries(r.datos)) { const e = caja.querySelector(`[data-r="${k}"]`); if (e) e.textContent = texto; }
        if (aviso) aviso.textContent = r.aviso || '';
        if (r.svg != null) svg.innerHTML = r.svg;
        if (r.titulo) svg.setAttribute('aria-label', r.titulo);
        v.r = r;
        if (anima) anima(v, t, svg);
      };
      campos.filter(c => c.type === 'range').forEach(c => {
        const num = caja.querySelector(`[data-n="${c.dataset.v}"]`);
        c.addEventListener('input', () => { num.value = c.value; lee(); });
        num.addEventListener('input', () => { if (num.value !== '' && num.checkValidity()) { c.value = num.value; lee(); } });
        num.addEventListener('change', () => { c.value = num.value; num.value = c.value; lee(); });
      });
      campos.filter(c => c.type !== 'range').forEach(c => c.addEventListener('change', lee));
      const paso = ahora => {
        pedido = 0;
        if (parado || !visible) return;
        t += Math.min(0.05, (ahora - antes) / 1000); antes = ahora;
        anima(v, t, svg); pedido = requestAnimationFrame(paso);
      };
      const sigue = () => { if (anima && !parado && visible && !pedido) { antes = performance.now(); pedido = requestAnimationFrame(paso); } };
      if (anima && pausa) {
        pausa.hidden = false;
        const pon = () => { pausa.textContent = parado ? 'Poner en marcha' : 'Pausar'; };
        pausa.addEventListener('click', () => { parado = !parado; pon(); sigue(); }); pon();
      }
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; sigue(); }).observe(svg);
      lee();
    });
  }
  const flecha = (x1, y1, x2, y2, color = '#14161a', w = 4) => {
    const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1), h = Math.min(4 * w, L);
    const p = (d, b) => `${(x2 - h * Math.cos(a) + d * b * Math.sin(a)).toFixed(1)} ${(y2 - h * Math.sin(a) - d * b * Math.cos(a)).toFixed(1)}`;
    return `<path d="M${x1} ${y1}L${(x2 - h * .8 * Math.cos(a)).toFixed(1)} ${(y2 - h * .8 * Math.sin(a)).toFixed(1)}" stroke="${color}" stroke-width="${w}" fill="none"/><path d="M${x2} ${y2}L${p(1, 1.7 * w)}L${p(-1, 1.7 * w)}Z" fill="${color}"/>`;
  };
  const texto = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.t || 17}" font-weight="${o.w || 600}" fill="${o.c || '#14161a'}" text-anchor="${o.a || 'start'}">${t}</text>`;
  return { n, s, monta, flecha, texto, G };
})();
