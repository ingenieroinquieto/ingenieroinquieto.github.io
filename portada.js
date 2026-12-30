// La pupila de la Q sigue al ratón o al dedo
{
  const pupila = document.getElementById('pupila'), ojo = document.getElementById('ojo');
  addEventListener('pointermove', e => {
    const c = ojo.getBoundingClientRect(), dx = e.clientX - c.left - c.width / 2, dy = e.clientY - c.top - c.height / 2;
    const d = Math.hypot(dx, dy) || 1, f = Math.min(1, d / 160) * 32 / d;
    pupila.style.transform = `translate(${dx * f}px, ${dy * f}px)`;
  }, { passive: true });
}

// Al bajar, la pupila crece hasta convertirse en la sección de redes
{
  const escena = document.querySelector('.escena'), panel = document.querySelector('.panel'), portada = document.querySelector('.portada');
  const pupila = document.getElementById('pupila').firstElementChild, ancla = document.getElementById('redes');
  const quieto = matchMedia('(prefers-reduced-motion:reduce)');
  let viva = false, p = 0;

  const pinta = () => {
    if (!viva) return;
    p = Math.min(1, Math.max(0, scrollY / ((escena.offsetHeight - innerHeight) * 0.8)));
    escena.classList.toggle('dentro', p > 0.02);
    escena.classList.toggle('abierta', p > 0.68);
    portada.style.setProperty('--p', p);
    const o = pupila.getBoundingClientRect(), x = o.left + o.width / 2, y = o.top + o.height / 2;
    const lejos = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    panel.style.clipPath = p === 1 ? 'none' : `circle(${p ? o.width * 0.4 + (lejos - o.width * 0.4) * p ** 2.2 : 0}px at ${x}px ${y}px)`;
  };
  const ajusta = () => {
    // Solo si el contenido cabe entero en pantalla
    escena.classList.add('viva');
    viva = !quieto.matches && innerHeight >= 540 && panel.scrollHeight <= innerHeight + 1;
    escena.classList.toggle('viva', viva);
    if (viva) { escena.append(ancla); pinta(); } else { panel.prepend(ancla); panel.style.clipPath = ''; portada.style.removeProperty('--p'); }
  };
  ajusta();
  // La escena cambia la altura de la página: se recoloca el destino del enlace
  if (/^#[a-z]+$/.test(location.hash)) document.querySelector(location.hash)?.scrollIntoView({ behavior: 'instant' });
  addEventListener('scroll', () => requestAnimationFrame(pinta), { passive: true });
  addEventListener('resize', ajusta);
  quieto.addEventListener('change', ajusta);
  // Con teclado: enseña la parte que recibe el foco
  panel.addEventListener('focusin', () => { if (viva && p < 1) ancla.scrollIntoView(); });
  portada.addEventListener('focusin', () => { if (viva && p > 0.2) scrollTo(0, 0); });
}
