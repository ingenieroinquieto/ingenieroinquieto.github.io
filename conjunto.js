// Conjunto mecánico propio, en corte. Cada pieza se desplaza por el eje al despiezar.
{
  const G = 'stroke="#14161a" stroke-width="3" stroke-linejoin="round"';
  const F = 'stroke="#14161a" stroke-width="1.2" fill="none"';
  // Contorno por encima del eje y su simétrico por debajo. La trama "m" va espejada
  // para que, tras el scale(1,-1), el rayado de la pieza conserve el mismo sentido.
  const sim = (d, trama) => [['', ''], ['scale(1,-1)', 'm']].map(([t, m]) => `<path transform="${t}" d="${d}" fill="url(#${trama}${m})" ${G}/>`).join('');
  const aro = (x, r1, r2, w, relleno) => `<rect x="${x}" y="${r1}" width="${w}" height="${r2 - r1}" fill="${relleno}" ${G}/>`;
  const lineas = d => `<path d="${d}" stroke="#14161a" stroke-width="3" fill="none"/>`;

  const eje = `<path d="M124-32H200V-44H325V-40H385V-34H436L440-30V30L436 34H385V40H325V44H200V32H124L120 28V-28Z" fill="#dfe4e8" ${G}/>`
    + lineas('M124-32V32M200-32V32M325-40V40M385-34V34M436-34V34') + `<path d="M385-29H438M385 29H438" ${F}/>`;
  const soporte = id => lineas('M300-45V45M325-70V70M460-70V70') + sim('M300-45V-100H320V-130H460V-70H325V-45Z', id + 'a');
  const rod = id => lineas('M325-40V40M385-40V40')
    + [1, -1].map(s => `<g transform="scale(1,${s})">${[40, 59].map(r => aro(325, r, r + 11, 60, `url(#${id}c${s > 0 ? '' : 'm'})`)).join('')}<circle cx="355" cy="55" r="10" fill="#fff" ${G}/></g>`).join('');
  const tuerca = `<rect x="386" y="-52" width="30" height="104" rx="4" fill="#eef1f3" ${G}/>` + lineas('M386-26H416M386 26H416');
  const tapa = id => lineas('M385-56V56M480-44V44') + sim('M385-56V-70H460V-130H480V-44H460V-56Z', id + 'b');

  // En orden de pintado: número, dibujo, desplazamiento, x del globo, radio de la pieza
  const piezas = id => [[2, soporte(id), 0, 385, 130], [5, tapa(id), 330, 470, 130], [3, rod(id), 165, 355, 70], [1, eje, -190, 230, 44], [4, tuerca, 230, 401, 52]];

  document.querySelectorAll('svg[data-conjunto]').forEach((svg, n) => {
    const id = 'c' + n;
    const grande = svg.id === 'dibujo' || 'scroll' in svg.dataset;
    const lista = piezas(id);
    svg.setAttribute('viewBox', grande ? '-90 -200 920 350' : '80 -160 440 320');
    const trama = (k, giro, paso) => `<pattern id="${id}${k}" width="${paso}" height="${paso}" patternUnits="userSpaceOnUse" patternTransform="rotate(${giro})"><rect width="${paso}" height="${paso}" fill="#fff"/><path d="M0 0V${paso}" stroke="#14161a" stroke-width="2"/></pattern>`;
    const globo = (num, x, r) => `<g class="num"><path d="M${x} ${-r + 8}V-162" ${F}/><circle cx="${x}" cy="-178" r="16" fill="#fff" ${G}/><text x="${x}" y="-171" text-anchor="middle" font-size="20" font-weight="700" fill="#14161a">${num}</text></g>`;
    svg.innerHTML = `<defs>${[['a', 45, 11], ['b', -45, 8], ['c', 45, 6]].map(([k, g, p]) => trama(k, g, p) + trama(k + 'm', -g, p)).join('')}</defs>`
      + lista.map(([num, dib, , x, r]) => `<g>${dib}${grande ? globo(num, x, r) : ''}</g>`).join('')
      + `<path d="${grande ? 'M-85 0H825' : 'M90 0H510'}" stroke="#d64500" stroke-width="1.6" stroke-dasharray="26 6 4 6"/>`;
    const grupos = [...svg.children].filter(e => e.tagName === 'g');
    const mover = v => {
      lista.forEach(([, , dx], i) => grupos[i].setAttribute('transform', `translate(${dx * v})`));
      svg.querySelectorAll('.num').forEach(e => e.setAttribute('opacity', v < 0.5 ? 0 : 1)); // montado, los globos se solapan
    };
    mover(+svg.dataset.conjunto);
    if (svg.id === 'dibujo') document.getElementById('despiece').addEventListener('input', e => mover(+e.target.value));
    // En la portada se despieza al bajar por la página
    if ('scroll' in svg.dataset && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
      const avance = () => {
        const r = svg.getBoundingClientRect(), a = (innerHeight * 0.8 - r.top) / (innerHeight * 0.55), v = Math.min(1, Math.max(0, a));
        mover(v * v * (3 - 2 * v));
      };
      addEventListener('scroll', () => requestAnimationFrame(avance), { passive: true });
      addEventListener('resize', avance);
      avance();
    }
  });
}
