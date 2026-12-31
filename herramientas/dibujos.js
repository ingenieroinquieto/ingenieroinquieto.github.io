// Dibujo de cada herramienta. Las fórmulas están en calculos.js.
{
  const { n, s, monta, flecha, texto } = Taller, T = '#14161a', N = '#ff6a13';
  const linea = (x1, y1, x2, y2, c = T, w = 3, extra = '') => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" fill="none" ${extra}/>`;
  const f1 = x => x.toFixed(1);

  /* Compuerta sumergida */
  monta('compuerta', { calcula(v) {
    const r = Calculos.compuerta(v), t = v.ang * Math.PI / 180, alto = v.a + v.L * Math.sin(t);
    const e = Math.min(330 / Math.max(alto, 1), 300 / (v.L * Math.cos(t) + .01), 130), y0 = 80;
    // La compuerta arranca abajo a la derecha del agua y se inclina hacia ella
    const xa = 440, ya = y0 + v.a * e, xb = xa - v.L * Math.cos(t) * e, yb = ya + v.L * Math.sin(t) * e;
    const nx = -Math.sin(t), ny = -Math.cos(t), pmax = r.p2, k = 150 / pmax;
    const pt = (u, p) => [xa + (xb - xa) * u + nx * p * k, ya + (yb - ya) * u + ny * p * k];
    let fl = ''; for (let i = 0; i <= 6; i++) { const u = i / 6, p = r.p1 + (r.p2 - r.p1) * u, [x, y] = pt(u, p); if (p * k > 12) fl += flecha(f1(x), f1(y), f1(xa + (xb - xa) * u + nx * 4), f1(ya + (yb - ya) * u + ny * 4), '#1f5fd0', 2.4); }
    const A = pt(0, r.p1), B = pt(1, r.p2), uc = 1 - r.desdeAbajo / v.L, cx = xa + (xb - xa) * uc, cy = ya + (yb - ya) * uc;
    const svg = `<path d="M-900 ${y0}H${xa}V${f1(ya)}L${f1(xb)} ${f1(yb)}H-900Z" fill="#cfe6ff"/><path d="M-900 ${f1(yb)}H1600V480H-900Z" fill="#e4e7ea"/>${linea(-900, f1(yb), 1600, f1(yb))}`
      + (v.a > 0 ? linea(xa, 40, xa, f1(ya), T, 12) : '') + linea(-900, y0, xa, y0, '#1f5fd0', 3) + `<path d="M60 ${y0 - 4}l-10-16h20z" fill="#1f5fd0"/>`
      + `<path d="M${f1(A[0])} ${f1(A[1])}L${f1(B[0])} ${f1(B[1])}L${f1(xb)} ${f1(yb)}L${xa} ${f1(ya)}Z" fill="#1f5fd0" fill-opacity=".16"/>${fl}`
      + linea(xa, f1(ya), f1(xb), f1(yb), N, 11, 'stroke-linecap="round"')
      + flecha(f1(cx + nx * 150), f1(cy + ny * 150), f1(cx + nx * 6), f1(cy + ny * 6), T, 7) + `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="8" fill="#fff" stroke="${T}" stroke-width="4"/>`
      + texto(f1(cx - nx * 24), f1(cy - ny * 24 + 6), 'Centro de presiones', { t: 18 }) + texto(f1(cx + nx * 158), f1(cy + ny * 158 + 6), 'F', { t: 26, w: 800, a: 'end' }) + texto(82, y0 - 10, 'Superficie libre', { c: '#1f5fd0' });
    return { svg, titulo: `Compuerta a ${n(v.ang, 0)} grados con fuerza ${s(r.F / 1000)} kilonewtons`,
      datos: { F: s(r.F / 1000, 4) + ' kN', hc: n(r.hc, 3) + ' m', cp: n(r.desdeAbajo, 3) + ' m', p2: n(r.p2 / 1000, 2) + ' kPa' },
      aviso: v.a === 0 ? 'La compuerta llega a la superficie: el centro de presiones queda a un tercio desde abajo.' : 'Cuanto más honda está, más se acerca el centro de presiones al centro de la compuerta.' };
  } });

  /* Flujo en tubería */
  {
    const P = Array.from({ length: 110 }, (_, i) => ({ x: (i * 97) % 700, r: ((i * 37) % 100) / 50 - .98, f: i * 1.7 }));
    monta('tuberia', { calcula(v) {
      const F = { agua: [1e-6, 998], aceite: [1e-4, 880], aire: [1.5e-5, 1.2] }[v.fluido], r = Calculos.tuberia({ ...v, nu: F[0], rho: F[1] });
      const lam = r.regimen === 'laminar', perf = u => lam ? 1 - u * u : (1 - u * u) ** (1 / 7) * .82;
      let d = 'M470 140'; for (let i = 0; i <= 60; i++) { const u = -1 + i / 30; d += `L${f1(470 + 170 * perf(u))} ${f1(240 + u * 100)}`; }
      const col = lam ? '#1f5fd0' : r.regimen === 'transición' ? '#b06a00' : '#c9341f';
      return { lam, perf, col, titulo: `Flujo ${r.regimen} en una tubería, con su perfil de velocidad`,
        svg: `<rect x="-900" y="140" width="2500" height="200" fill="#eaf4ff"/><rect x="-900" y="118" width="2500" height="22" fill="${T}"/><rect x="-900" y="340" width="2500" height="22" fill="${T}"/><g class="gotas"></g><path d="${d}L470 340Z" fill="${col}" fill-opacity=".18" stroke="${col}" stroke-width="5" stroke-linejoin="round"/>${linea(470, 140, 470, 340, col, 3)}`
          + texto(24, 90, 'Régimen ' + r.regimen, { t: 32, w: 800, c: col }) + texto(470, 396, 'Perfil de velocidad medio', { t: 18 }),
        datos: { Re: n(r.Re, 0), f: n(r.f, 4), hf: s(r.hf, 3) + ' m', dp: s(r.dp / 1000, 3) + ' kPa', Q: s(r.Q * 1000, 3) + ' L/s' },
        aviso: lam ? 'En laminar la rugosidad no influye.' : r.regimen === 'transición' ? 'Entre 2300 y 4000 el flujo no es estable: toma el resultado como orientativo.' : 'En turbulento el perfil se aplana y la rugosidad cuenta.' };
    }, anima(v, t, svg) {
      const g = svg.querySelector('.gotas'), vel = 60 + 190 * Math.min(1, Math.log10(1 + v.V) / Math.log10(6));
      g.innerHTML = P.map(p => { const w = v.r.lam ? 0 : Math.sin(t * 7 + p.f) * 9 + Math.sin(t * 13 + p.f * 3) * 5, x = (p.x * 1.7 + t * vel * (.15 + v.r.perf(p.r))) % 1240 - 260;
        return `<circle cx="${f1(x)}" cy="${f1(Math.max(146, Math.min(334, 240 + p.r * 95 + w)))}" r="4.5" fill="${v.r.col}"/>`; }).join('');
    } });
  }

  /* Triángulo de potencias */
  monta('potencias', { calcula(v) {
    const c2 = Math.max(v.c1, v.c2), r = Calculos.potencias({ ...v, c2 }), e = Math.min(470 / v.P, 300 / r.Q1), x0 = 70, y0 = 400, x1 = x0 + v.P * e, yq = y0 - r.Q1 * e, y2 = y0 - r.Q2 * e;
    const arco = (R, c, col) => { const a = Math.acos(c); return `<path d="M${x0 + R} ${y0}A${R} ${R} 0 0 0 ${f1(x0 + R * Math.cos(a))} ${f1(y0 - R * Math.sin(a))}" fill="none" stroke="${col}" stroke-width="4"/>`; };
    const svg = `<path d="M${x0} ${y0}H${f1(x1)}V${f1(yq)}Z" fill="#6b3fc0" fill-opacity=".13"/><path d="M${x0} ${y0}H${f1(x1)}V${f1(y2)}Z" fill="#08734f" fill-opacity=".2"/>`
      + linea(x0, y0, f1(x1), f1(yq), '#6b3fc0', 6) + linea(x0, y0, f1(x1), f1(y2), '#08734f', 6) + linea(x0, y0, f1(x1), y0, T, 7) + arco(74, v.c1, '#6b3fc0') + arco(104, c2, '#08734f')
      + (r.Qc * e > 14 ? flecha(f1(x1 + 22), f1(yq), f1(x1 + 22), f1(y2), N, 6) + texto(f1(x1 + 40), f1((yq + y2) / 2 + 6), 'Qc', { t: 24, w: 800, c: '#c94300' }) : '') + (r.Q2 > 0 ? linea(f1(x1), y0, f1(x1), f1(y2), '#08734f', 5) : '')
      + texto((x0 + x1) / 2, y0 + 34, `P = ${n(v.P, 0)} kW`, { t: 21, w: 800, a: 'middle' }) + texto(x0, 52, `Antes: S = ${n(r.S1, 1)} kVA`, { t: 21, w: 800, c: '#6b3fc0' }) + texto(x0, 82, `Después: S = ${n(r.S2, 1)} kVA`, { t: 21, w: 800, c: '#08734f' });
    return { svg, titulo: 'Triángulo de potencias antes y después de compensar', datos: { Qc: n(r.Qc, 1) + ' kvar', C: n(r.C * 1e6, 0) + ' µF', I1: n(r.I1, 1) + ' A', I2: n(r.I2, 1) + ' A' },
      aviso: v.c2 <= v.c1 ? 'El objetivo tiene que ser mayor que el factor de potencia actual.' : `La línea lleva un ${n(100 * (1 - r.I2 / r.I1), 0)} % menos de corriente con la misma potencia útil.` };
  } });

  /* Motor asíncrono trifásico */
  monta('motor', { calcula(v) {
    v.polos = +v.polos; const r = Calculos.motor(v), C = ['#c9341f', '#1f5fd0', '#08734f'];
    let ondas = ''; C.forEach((c, k) => { let d = ''; for (let i = 0; i <= 80; i++) d += `${i ? 'L' : 'M'}${f1(420 + i * 3.4)} ${f1(240 - 95 * Math.sin(i / 80 * 4 * Math.PI - k * 2 * Math.PI / 3))}`; ondas += `<path d="${d}" fill="none" stroke="${c}" stroke-width="5"/>`; });
    let ran = ''; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, k = [0, 2, 1][Math.floor(i / 2) % 3]; ran += `<circle cx="${f1(200 + 128 * Math.cos(a))}" cy="${f1(240 + 128 * Math.sin(a))}" r="13" fill="${C[k]}"/>`; }
    return { C, titulo: 'Motor trifásico con el campo giratorio y el rotor', svg: `<circle cx="200" cy="240" r="165" fill="#d9dde1" stroke="${T}" stroke-width="6"/><circle cx="200" cy="240" r="104" fill="#fff" stroke="${T}" stroke-width="4"/>${ran}<g class="rotor"><circle cx="200" cy="240" r="94" fill="#ffb98f" stroke="${T}" stroke-width="4"/>${Array.from({ length: 14 }, (_, i) => `<circle cx="${f1(200 + 78 * Math.cos(i * Math.PI / 7))}" cy="${f1(240 + 78 * Math.sin(i * Math.PI / 7))}" r="7" fill="${T}"/>`).join('')}<rect x="194" y="150" width="12" height="40" fill="${T}"/><circle cx="200" cy="240" r="20" fill="${T}"/></g><g class="campo">${flecha(200, 316, 200, 164, N, 9)}</g>${linea(420, 240, 692, 240, '#8a939c', 2)}${ondas}<g class="cursor"></g>`
        + texto(420, 116, 'Corrientes de las tres fases', { t: 18 }) + texto(420, 386, 'Flecha naranja: campo del estátor', { t: 17, c: '#c94300' }) + texto(420, 412, 'Disco: rotor, siempre por detrás', { t: 17 }),
      datos: { ns: n(r.ns, 0) + ' rpm', n: n(r.n, 0) + ' rpm', I: n(r.I, 1) + ' A', T: n(r.T, 1) + ' N·m', Pabs: n(r.Pabs, 2) + ' kW' },
      aviso: v.eta > 100 - v.s ? `Datos incompatibles: con un ${n(v.s, 1)} % de deslizamiento, el rendimiento no puede pasar de ${n(100 - v.s, 1)} %.` : 'El dibujo es un motor de 2 polos muy ralentizado; los números usan tus polos.' };
  }, anima(v, t, svg) {
    const g = t * 70; svg.querySelector('.campo').setAttribute('transform', `rotate(${f1(g % 360)} 200 240)`);
    svg.querySelector('.rotor').setAttribute('transform', `rotate(${f1(g * (1 - v.s / 100) % 360)} 200 240)`);
    const x = 420 + (g % 720) / 720 * 272; svg.querySelector('.cursor').innerHTML = linea(f1(x), 138, f1(x), 342, T, 3) + v.r.C.map((c, k) => `<circle cx="${f1(x)}" cy="${f1(240 - 95 * Math.sin((g - k * 120) * Math.PI / 180))}" r="8" fill="${c}" stroke="#fff" stroke-width="3"/>`).join('');
  } });

  /* Engranajes con flancos de evolvente, 20 grados */
  {
    const rueda = (z, m) => {
      const al = 20 * Math.PI / 180, R = m * z / 2, rb = R * Math.cos(al), ra = R + m, rf = R - 1.25 * m, inv = x => Math.tan(x) - x, p0 = Math.PI / (2 * z) + inv(al), paso = 2 * Math.PI / z;
      const psi = r => r <= rb ? p0 : p0 - inv(Math.acos(rb / r)), pol = (r, a) => `${f1(r * Math.cos(a))} ${f1(r * Math.sin(a))}`, rs = [rf, ...Array.from({ length: 6 }, (_, i) => Math.max(rb, rf) + (ra - Math.max(rb, rf)) * i / 5)];
      let d = ''; for (let i = 0; i < z; i++) { const c = i * paso; rs.forEach((r, j) => { d += `${i || j ? 'L' : 'M'}${pol(r, c - psi(r))}`; }); [...rs].reverse().forEach(r => { d += `L${pol(r, c + psi(r))}`; }); }
      return d + 'Z';
    };
    monta('engranajes', { calcula(v) {
      const r = Calculos.engranajes({ m: 2, T1: 10, ...v }), M = Math.min(660 / (v.z1 + v.z2 + 2), 400 / (Math.max(v.z1, v.z2) + 2)), R1 = M * v.z1 / 2, R2 = M * v.z2 / 2, x1 = 360 - (R1 + R2) + R1, x2 = x1 + R1 + R2;
      const radios = (R, c) => Array.from({ length: 5 }, (_, i) => `<circle cx="${f1(.58 * R * Math.cos(i * 1.2566))}" cy="${f1(.58 * R * Math.sin(i * 1.2566))}" r="${f1(R * .17)}" fill="#fff"/>`).join('') + `<circle r="${f1(R * .2)}" fill="${T}"/><circle r="${f1(R * .09)}" fill="#fff"/>`;
      const min = Math.min(v.z1, v.z2);
      return { x1, x2, titulo: `Dos ruedas de ${v.z1} y ${v.z2} dientes engranadas`, svg: `<g class="r1"><path d="${rueda(v.z1, M)}" fill="${N}" stroke="${T}" stroke-width="2.5"/>${radios(R1)}</g><g class="r2"><path d="${rueda(v.z2, M)}" fill="#8fd0d8" stroke="${T}" stroke-width="2.5"/>${radios(R2)}</g>`,
        datos: { i: n(r.i, 3), n2: n(r.n2, 1) + ' rpm', T2: n(r.T2, 2) + ' N·m', a: n(r.a, 2) + ' mm', v: n(r.v, 2) + ' m/s' },
        aviso: min < 17 ? 'Con menos de 17 dientes y 20° de presión, el tallado normal rebaja el pie del diente.' : r.i > 1 ? 'Reduce: gira más despacio y con más par.' : r.i < 1 ? 'Multiplica: gira más rápido y con menos par.' : 'Las dos giran igual, en sentidos contrarios.' };
    }, anima(v, t, svg) {
      const a1 = t * (v.n1 ? 10 + 35 * Math.min(1, v.n1 / 3000) : 0), a2 = 180 + 180 / v.z2 - a1 * v.z1 / v.z2;
      svg.querySelector('.r1').setAttribute('transform', `translate(${f1(v.r.x1)} 240) rotate(${(a1 % 360).toFixed(2)})`);
      svg.querySelector('.r2').setAttribute('transform', `translate(${f1(v.r.x2)} 240) rotate(${(a2 % 360).toFixed(2)})`);
    } });
  }

  /* Viga biapoyada */
  monta('viga', { calcula(v) {
    const r = Calculos.viga(v), X = x => 60 + 600 * x / v.L, xs = [...Array.from({ length: 121 }, (_, i) => v.L * i / 120), r.x0, r.x0 + 1e-9].sort((a, b) => a - b);
    const Vm = Math.max(Math.abs(r.V(0)), Math.abs(r.V(v.L)), .001), Mm = Math.max(r.Mmax, .001);
    const cv = xs.map(x => `${f1(X(x))} ${f1(268 - 52 * r.V(x) / Vm)}`).join('L'), cm = xs.map(x => `${f1(X(x))} ${f1(372 + 78 * r.M(x) / Mm)}`).join('L');
    let q = ''; if (v.q > 0) { q = linea(60, 74, 660, 74, '#1f5fd0', 3); for (let i = 0; i <= 12; i++) q += flecha(60 + i * 50, 74, 60 + i * 50, 104, '#1f5fd0', 2.4); }
    const apoyo = x => `<path d="M${x} 126l-18 30h36z" fill="${T}"/>`;
    const svg = q + (v.P > 0 ? flecha(f1(X(r.x0)), 22, f1(X(r.x0)), 104, N, 8) + texto(f1(X(r.x0) + (X(r.x0) > 560 ? -16 : 16)), 40, `P = ${n(v.P, 1)} kN`, { t: 19, w: 800, a: X(r.x0) > 560 ? 'end' : 'start' }) : '') + `<rect x="54" y="106" width="612" height="20" fill="#ffd166" stroke="${T}" stroke-width="3"/>` + apoyo(60) + `<circle cx="660" cy="140" r="14" fill="${T}"/>${linea(638, 156, 682, 156)}`
      + texto(60, 184, `R = ${n(r.RA, 2)} kN`, { t: 17 }) + texto(660, 184, `R = ${n(r.RB, 2)} kN`, { t: 17, a: 'end' })
      + `<path d="M60 268L${cv}L660 268Z" fill="#1f5fd0" fill-opacity=".2" stroke="#1f5fd0" stroke-width="3.5" stroke-linejoin="round"/>${linea(60, 268, 660, 268, T, 2)}` + `<path d="M60 372L${cm}L660 372Z" fill="#b3176a" fill-opacity=".18" stroke="#b3176a" stroke-width="4" stroke-linejoin="round"/>${linea(60, 372, 660, 372, T, 2)}`
      + texto(664, 222, 'Cortante V', { t: 17, a: 'end', c: '#1f5fd0' }) + texto(664, 362, 'Flector M (hacia la fibra traccionada)', { t: 17, a: 'end', c: '#b3176a' })
      + linea(f1(X(r.xm)), 372, f1(X(r.xm)), 450, '#b3176a', 2.5, 'stroke-dasharray="7 6"') + `<circle cx="${f1(X(r.xm))}" cy="450" r="7" fill="#b3176a"/>`;
    return { svg, titulo: `Viga con momento máximo de ${n(r.Mmax, 2)} kilonewtons metro`, datos: { RA: n(r.RA, 2) + ' kN', RB: n(r.RB, 2) + ' kN', M: n(r.Mmax, 2) + ' kN·m', xm: n(r.xm, 2) + ' m' },
      aviso: v.a > v.L ? 'La carga estaba fuera de la viga: la he puesto en el apoyo derecho.' : v.P === 0 && v.q === 0 ? 'Sin cargas no hay esfuerzos. Añade una.' : 'El momento es máximo donde el cortante cambia de signo.' };
  } });

  /* Respuesta de segundo orden */
  monta('orden2', { calcula(v) {
    const r = Calculos.orden2({ K: 1, ...v }), fin = v.z > 0 ? Math.min(40, Math.max(4 / v.wn * Math.PI, 1.35 * r.ts)) : 24 / v.wn, tope = 1 + Math.max(.12, r.Mp / 100) + .06, X = t => 56 + 420 * t / fin, Y = y => 420 - 350 * y / tope;
    let d = ''; for (let i = 0; i <= 400; i++) d += `${i ? 'L' : 'M'}${f1(X(fin * i / 400))} ${f1(Y(r.y(fin * i / 400)))}`;
    const m = Math.max(...r.polos.flat().map(Math.abs), .1) * 1.2, px = x => 640 + 75 * x / m * 1, py = y => 240 - 110 * y / m;
    const svg = `<rect x="56" y="${f1(Y(1.02))}" width="420" height="${f1(Y(.98) - Y(1.02))}" fill="#08734f" fill-opacity=".16"/>${linea(56, f1(Y(1)), 476, f1(Y(1)), '#08734f', 2.5, 'stroke-dasharray="8 6"')}${linea(56, 40, 56, 420)}${linea(56, 420, 484, 420)}<path d="${d}" fill="none" stroke="${N}" stroke-width="6" stroke-linejoin="round"/>`
      + (r.Mp > .5 && r.tp < fin ? linea(f1(X(r.tp)), f1(Y(1)), f1(X(r.tp)), f1(Y(1 + r.Mp / 100)), T, 3) + `<circle cx="${f1(X(r.tp))}" cy="${f1(Y(1 + r.Mp / 100))}" r="7" fill="${T}"/>` : '') + (r.ts < fin ? linea(f1(X(r.ts)), f1(Y(1)), f1(X(r.ts)), 420, '#08734f', 3, 'stroke-dasharray="4 5"') : '')
      + texto(266, 446, 'tiempo', { t: 16, a: 'middle' }) + texto(56, 446, '0', { t: 16, a: 'middle' }) + texto(476, 446, s(fin, 2) + ' s', { t: 16, a: 'end' }) + texto(44, f1(Y(1) + 6), '1', { t: 16, a: 'end' }) + texto(56, 28, 'salida', { t: 16 }) + `<rect x="528" y="90" width="${f1(640 - 528)}" height="300" fill="#08734f" fill-opacity=".1"/>${linea(640, 90, 640, 390)}${linea(520, 240, 706, 240)}${texto(614, 70, 'Polos en el plano s', { t: 17, a: 'middle' })}${texto(584, 416, 'estable', { t: 16, a: 'middle', c: '#08734f' })}`
      + r.polos.map(([x, y]) => { const a = px(x * 1.25), b = py(y); return `<path d="M${f1(a - 9)} ${f1(b - 9)}l18 18m0-18l-18 18" stroke="#c9341f" stroke-width="5"/>`; }).join('');
    const tipo = v.z === 0 ? 'No amortiguado: oscila sin parar.' : v.z < 1 ? 'Subamortiguado: llega antes, pero se pasa.' : v.z === 1 ? 'Críticamente amortiguado: lo más rápido sin pasarse.' : 'Sobreamortiguado: no se pasa, pero es lento.';
    return { svg, aviso: tipo, titulo: `Respuesta a un escalón con sobreimpulso del ${n(r.Mp, 1)} por ciento`, datos: { Mp: n(r.Mp, 1) + ' %', tp: Number.isFinite(r.tp) ? s(r.tp, 3) + ' s' : 'no hay', ts: Number.isFinite(r.ts) ? s(r.ts, 3) + ' s' : 'nunca', wd: r.wd ? s(r.wd, 3) + ' rad/s' : 'no oscila' } };
  } });

  /* Código de colores */
  {
    const COL = ['#17191c', '#7a4320', '#d92b1f', '#f07d14', '#f7d21c', '#1f8a3b', '#1c56c9', '#7b3fb5', '#8b9299', '#ffffff'], TOL = { 1: '#7a4320', 2: '#d92b1f', 5: '#c8a13a', 10: '#c3c8cd' };
    monta('resistencia', { calcula(v) {
      const e = { b1: +v.b1, b2: +v.b2, mult: +v.mult, tol: +v.tol }, r = Calculos.resistencia(e), O = x => x >= 1e6 ? n(x / 1e6, 3) + ' MΩ' : x >= 1e3 ? n(x / 1e3, 3) + ' kΩ' : n(x, 2) + ' Ω';
      const banda = (x, c, w = 34) => `<rect x="${x}" y="150" width="${w}" height="180" fill="${c}" stroke="${T}" stroke-width="3"/>`, mc = e.mult === -1 ? '#c8a13a' : e.mult === -2 ? '#c3c8cd' : COL[e.mult];
      return { titulo: 'Resistencia de ' + O(r.R), svg: linea(-900, 240, 1600, 240, '#8a939c', 12) + `<path d="M150 150h60q20 0 34 12h232q14-12 34-12h60q30 0 30 30v120q0 30-30 30h-60q-20 0-34-12H244q-14 12-34 12h-60q-30 0-30-30V180q0-30 30-30z" fill="#e9cfa0" stroke="${T}" stroke-width="6"/>` + banda(160, COL[e.b1]) + `<rect x="262" y="164" width="34" height="152" fill="${COL[e.b2]}" stroke="${T}" stroke-width="3"/><rect x="340" y="164" width="34" height="152" fill="${mc}" stroke="${T}" stroke-width="3"/>` + banda(526, TOL[e.tol]) + texto(360, 90, O(r.R), { t: 58, w: 800, a: 'middle' }) + texto(360, 400, `Tolerancia ±${e.tol} %`, { t: 22, a: 'middle' }),
        datos: { R: O(r.R), min: O(r.min), max: O(r.max) }, aviso: e.b1 === 0 ? 'La primera banda no suele ser negra: la cifra inicial sería cero.' : '' };
    } });
  }
}
