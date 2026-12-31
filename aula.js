// Menú del móvil y mirada del logo. Sin JavaScript, el menú se ve siempre abierto.
document.documentElement.classList.add('con-js');
{
  const boton = document.querySelector('.hambur'), menu = document.querySelector('.menu');
  const pon = abierto => { boton.setAttribute('aria-expanded', abierto); boton.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú'); menu.classList.toggle('abierto', abierto); document.body.style.overflow = abierto ? 'hidden' : ''; };
  boton.addEventListener('click', () => pon(boton.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', e => { if (e.target.closest('a')) pon(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('abierto')) { pon(false); boton.focus(); } });
  matchMedia('(min-width:861px)').addEventListener('change', () => pon(false));
  const pupila = document.getElementById('pupila'), ojo = document.getElementById('ojo');
  if (pupila) addEventListener('pointermove', e => {
    const c = ojo.getBoundingClientRect(), dx = e.clientX - c.left - c.width / 2, dy = e.clientY - c.top - c.height / 2, d = Math.hypot(dx, dy) || 1, f = Math.min(1, d / 160) * 13 / d;
    pupila.setAttribute('transform', `translate(${dx * f} ${dy * f})`);
  }, { passive: true });
}
