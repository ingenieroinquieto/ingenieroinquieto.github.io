// Fórmulas de cada herramienta, separadas del dibujo para poder comprobarlas con Node.
const Calculos = {
  // Compuerta rectangular plana, agua por una cara y aire por las dos
  compuerta({ a, L, b, ang, rho }) {
    const g = 9.81, sen = Math.sin(ang * Math.PI / 180), sc = a / sen + L / 2, hc = sc * sen;
    const F = rho * g * hc * L * b, scp = sc + L * L / (12 * sc);
    return { hc, F, scp, hcp: scp * sen, desdeAbajo: a / sen + L - scp, p1: rho * g * a, p2: rho * g * (a + L * sen) };
  },
  tuberia({ D, V, L, eps, nu, rho }) {
    const g = 9.81, d = D / 1000, Re = V * d / nu, Q = V * Math.PI * d * d / 4;
    let f = 64 / Re, regimen = 'laminar';
    if (Re >= 2300) {
      // Colebrook-White por iteración, arrancando en Haaland
      const e = eps / D;
      let x = -1.8 * Math.log10((e / 3.7) ** 1.11 + 6.9 / Re);
      for (let i = 0; i < 40; i++) x = -2 * Math.log10(e / 3.7 + 2.51 * x / Re);
      f = 1 / (x * x); regimen = Re < 4000 ? 'transición' : 'turbulento';
    }
    const hf = f * L / d * V * V / (2 * g);
    return { Re, Q, f, regimen, hf, dp: rho * g * hf };
  },
  potencias({ P, c1, c2, U, f }) {
    const t = c => Math.tan(Math.acos(c)), Q1 = P * t(c1), Q2 = P * t(c2), Qc = Math.max(0, Q1 - Q2), w = 2 * Math.PI * f;
    const S1 = P / c1, S2 = Math.hypot(P, Q1 - Qc), I = S => S * 1000 / (Math.sqrt(3) * U);
    // Tres condensadores en triángulo, por fase
    return { Q1, Q2: Q1 - Qc, Qc, S1, S2, I1: I(S1), I2: I(S2), C: Qc * 1000 / (3 * w * U * U) };
  },
  motor({ P, U, cos, eta, polos, s, f }) {
    const ns = 120 * f / polos, n = ns * (1 - s / 100), Pabs = P / (eta / 100);
    return { ns, n, I: Pabs * 1000 / (Math.sqrt(3) * U * cos), T: P * 1000 / (n * 2 * Math.PI / 60), Pabs, perdidas: Pabs - P, fr: s / 100 * f };
  },
  engranajes({ z1, z2, m, n1, T1 }) {
    return { i: z2 / z1, n2: n1 * z1 / z2, T2: T1 * z2 / z1, d1: m * z1, d2: m * z2, a: m * (z1 + z2) / 2, v: Math.PI * m * z1 / 1000 * n1 / 60, P: T1 * n1 * 2 * Math.PI / 60 };
  },
  // Viga biapoyada con carga puntual P en a y repartida q en toda la luz
  viga({ L, P, a, q }) {
    const x0 = Math.min(a, L), RB = P * x0 / L + q * L / 2, RA = P + q * L - RB;
    const V = x => RA - q * x - (x > x0 ? P : 0), M = x => RA * x - q * x * x / 2 - (x > x0 ? P * (x - x0) : 0);
    // El máximo está donde se anula el cortante o bajo la carga
    const c = [x0]; if (q > 0) { c.push(RA / q, (RA - P) / q); }
    const xm = c.filter(x => x >= 0 && x <= L).reduce((m, x) => M(x) > M(m) + 1e-9 ? x : m, x0);
    return { RA, RB, V, M, xm, Mmax: M(xm), x0 };
  },
  orden2({ z, wn, K }) {
    const y = t => {
      if (t <= 0) return 0;
      if (Math.abs(z - 1) < 1e-6) return K * (1 - Math.exp(-wn * t) * (1 + wn * t));
      if (z < 1) { const r = Math.sqrt(1 - z * z), wd = wn * r; return K * (1 - Math.exp(-z * wn * t) * (Math.cos(wd * t) + z / r * Math.sin(wd * t))); }
      const r = Math.sqrt(z * z - 1), p1 = wn * (z - r), p2 = wn * (z + r);
      return K * (1 - (p2 * Math.exp(-p1 * t) - p1 * Math.exp(-p2 * t)) / (p2 - p1));
    };
    const osc = z < 1, wd = osc ? wn * Math.sqrt(1 - z * z) : 0;
    // Tiempo de establecimiento al 2 %: última vez que la salida está fuera de la banda
    const lento = osc ? z * wn : wn * (z - Math.sqrt(Math.max(0, z * z - 1)));
    let ts = NaN;
    if (z > 0) { const fin = 8 / lento, N = 20000; ts = 0; for (let i = N; i > 0; i--) if (Math.abs(y(fin * i / N) / K - 1) > 0.02) { ts = fin * i / N; break; } }
    return { y, Mp: osc ? Math.exp(-Math.PI * z / Math.sqrt(1 - z * z)) * 100 : 0, tp: osc ? Math.PI / wd : NaN, ts, wd,
      polos: osc ? [[-z * wn, wd], [-z * wn, -wd]] : [[-wn * (z - Math.sqrt(z * z - 1)), 0], [-wn * (z + Math.sqrt(z * z - 1)), 0]] };
  },
  resistencia({ b1, b2, mult, tol }) {
    const R = (b1 * 10 + b2) * 10 ** mult;
    return { R, min: R * (1 - tol / 100), max: R * (1 + tol / 100) };
  }
};
if (typeof module !== 'undefined') module.exports = Calculos;
