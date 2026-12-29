// La pupila de la Q sigue al ratón o al dedo
{
  const pupila = document.getElementById('pupila'), ojo = document.getElementById('ojo');
  addEventListener('pointermove', e => {
    const c = ojo.getBoundingClientRect(), dx = e.clientX - c.left - c.width / 2, dy = e.clientY - c.top - c.height / 2;
    const d = Math.hypot(dx, dy) || 1, f = Math.min(1, d / 160) * 32 / d;
    pupila.style.transform = `translate(${dx * f}px, ${dy * f}px)`;
  }, { passive: true });
}
