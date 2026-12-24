export const medidas = { ancho: 31.0, fondo: 31.7, alto: 33.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const N = 12, HP = 2.55, H = N * HP, FL = 1.3;
  const CREMA = 0xeeddb0, NARANJA = 0xbd8150, GRIS = 0x9d9587, BLANCO = 0xcdcfcb;
  const JUNTA = 0xd8c79c, MARCO = 0xe4e4de, OSCURO = 0x4a4844, LOSA = 0x8b8478;
  const VID = [0x8fa3ad, 0x5d6f7a, 0xb9c2c4, 0x71838d, 0xa5b1b5];

  // Local frame on an oblique wall: s along it, d outwards
  function muro(a, b, ref){
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    let nx = uz, nz = -ux;
    if (nx * ((a[0] + b[0]) / 2 - ref[0]) + nz * ((a[1] + b[1]) / 2 - ref[1]) < 0) { nx = -nx; nz = -nz; }
    const P = (s, y, d) => [a[0] + ux * s + nx * d, y, a[1] + uz * s + nz * d];
    return {
      L, P,
      q: (s0, s1, y0, y1, d, m, c) => cuad(P(s0, y0, d), P(s1, y0, d), P(s1, y1, d), P(s0, y1, d), m, c),
      h: (s0, s1, y, d0, d1, m, c) => cuad(P(s0, y, d0), P(s1, y, d0), P(s1, y, d1), P(s0, y, d1), m, c),
      l: (s, y0, y1, d0, d1, m, c) => cuad(P(s, y0, d0), P(s, y0, d1), P(s, y1, d1), P(s, y1, d0), m, c)
    };
  }

  // Window on an oblique wall: frame and two panes
  function vent(w, s0, s1, y0, y1, d, color){
    const g = 0.06, m = (s0 + s1) / 2;
    w.q(s0, s1, y0, y1, d, 'liso', MARCO);
    w.q(s0 + g, m - g / 2, y0 + g, y1 - g, d + 0.02, 'vidrio', color);
    w.q(m + g / 2, s1 - g, y0 + g, y1 - g, d + 0.02, 'vidrio', color);
  }

  // Long side of a wing: a = outer corner, b = inner corner, c = corner of the central bay
  function lateral(a, b, ref, c, balcon, k){
    const w = muro(a, b, ref), L = w.L, f = L / 9.7;
    const s1 = 1.6 * f, s2 = 4.3 * f, s3 = 6.5 * f, s4 = 8.0 * f;
    if (balcon) {
      w.q(0, s4, 0, H, 0, 'liso', CREMA);
      w.q(s4, L, 0, H, -1, 'liso', GRIS);
      w.l(s4, 0, H, -1, 0, 'liso', GRIS);
      const e = w.P(L, 0, -1);
      cuad(e, [c[0], 0, c[1]], [c[0], H, c[1]], [e[0], H, e[2]], 'liso', GRIS);
    } else {
      w.q(0, L, 0, H, 0, 'liso', CREMA);
      w.q(s4, L, 0, H, 0.02, 'liso', GRIS);
      cuad([b[0], 0, b[1]], [c[0], 0, c[1]], [c[0], H, c[1]], [b[0], H, b[1]], 'liso', GRIS);
    }
    w.q(0, s1, 0, H, 0.02, 'liso', GRIS);
    w.q(s2, s3, 0, H - 0.3, 0.03, 'liso', NARANJA);
    w.q(0, L, H - 0.18, H, 0.07, 'liso', LOSA);
    const m = (s2 + s3) / 2;
    for (let i = 0; i < N; i++) {
      const y = i * HP, v = n => VID[(i * 3 + k * 2 + n * 7 + ((i * i + n) % 3)) % 5];
      if (i > 0) w.q(s1, s4, y - 0.02, y + 0.02, 0.012, 'liso', JUNTA);
      // projecting corner window
      const b0 = 0.14, b1 = s1 - 0.12, y0 = y + 0.72, y1 = y + 2.3;
      w.l(b0, y0, y1, 0, 0.14, 'liso', MARCO);
      w.l(b1, y0, y1, 0, 0.14, 'liso', MARCO);
      w.h(b0, b1, y0, 0, 0.14, 'liso', LOSA);
      w.h(b0, b1, y1, 0, 0.14, 'liso', LOSA);
      vent(w, b0, b1, y0, y1, 0.14, v(0));
      // paired bedroom windows between orange spandrels
      let c1 = v(1), c2 = v(2);
      if (k === 0 && i === 3) { c1 = 0xd0457f; c2 = 0x8fc04a; }
      vent(w, s2 + 0.03, m - 0.04, y + 0.85, y + 2.25, 0.05, c1);
      vent(w, m + 0.04, s3 - 0.03, y + 0.85, y + 2.25, 0.05, c2);
      if (balcon) {
        vent(w, s4 + 0.15, L - 0.12, y + 0.08, y + 2.2, -0.96, v(3));
        if (i > 0) {
          w.h(s4, L, y, -1, 0.06, 'liso', LOSA);
          w.h(s4, L, y - 0.18, -1, 0.06, 'liso', LOSA);
          w.q(s4, L, y - 0.18, y, 0.06, 'liso', GRIS);
          w.q(s4, L, y + 0.95, y + 1.02, 0.03, 'metal', 0x2e2e2e);
          for (let j = 0; j < 5; j++) {
            const s = s4 + 0.03 + (L - s4 - 0.1) * j / 4;
            w.q(s, s + 0.04, y, y + 0.97, 0.03, 'metal', 0x2e2e2e);
          }
        }
      } else {
        vent(w, s4 + 0.12, L - 0.15, y + 0.4, y + 2.3, 0.05, v(3));
      }
    }
  }

  // Complete wing. p = end corner on the front/back court, q = end corner on the side court
  function ala(p, q, pi, qi, cp, cq, k){
    const mid = [(pi[0] + qi[0]) / 2, (pi[1] + qi[1]) / 2];
    const w = muro(p, q, mid), L = w.L;
    w.q(0, L, 0, H, 0, 'concreto', BLANCO);
    // arched gable and barrel vault
    const n = 8, R = (L * L / 4 + FL * FL) / (2 * FL);
    const alt = t => {
      const x = (t - 0.5) * L;
      return H + Math.max(0, Math.sqrt(R * R - x * x) - (R - FL));
    };
    const inn = (t, y) => [pi[0] + (qi[0] - pi[0]) * t, y, pi[1] + (qi[1] - pi[1]) * t];
    for (let j = 0; j < n; j++) {
      const t0 = j / n, t1 = (j + 1) / n, y0 = alt(t0), y1 = alt(t1);
      const a = t0 * L, b = t1 * L;
      cuad(w.P(a, H, 0), w.P(b, H, 0), w.P(b, y1, 0), w.P(a, y0, 0), 'concreto', BLANCO);
      cuad(w.P(a, y0, 0.08), w.P(b, y1, 0.08), inn(t1, y1), inn(t0, y0), 'liso', 0x77736c);
      cuad(inn(t0, H), inn(t1, H), inn(t1, y1), inn(t0, y0), 'liso', GRIS);
      cuad(w.P(a, y0 - 0.13, 0.08), w.P(b, y1 - 0.13, 0.08), w.P(b, y1, 0.08), w.P(a, y0, 0.08), 'liso', OSCURO);
    }
    // vertical orange rib
    const r0 = L * 0.53, r1 = r0 + 0.65, yt = H + 0.35;
    w.q(r0, r1, 0, yt, 0.16, 'liso', NARANJA);
    w.l(r0, 0, yt, 0, 0.16, 'liso', 0xa66f44);
    w.l(r1, 0, yt, 0, 0.16, 'liso', 0xa66f44);
    w.h(r0, r1, yt, 0, 0.16, 'liso', NARANJA);
    for (let i = 0; i < N; i++) {
      const y = i * HP, s = L * 0.41;
      if (i > 0) w.q(0, L, y - 0.015, y + 0.015, 0.012, 'liso', 0xb9bbb7);
      vent(w, s, s + 0.62, y + 1.4, y + 2.02, 0.03, 0x4f5c64);
    }
    lateral(p, pi, [(q[0] + qi[0]) / 2, (q[1] + qi[1]) / 2], cp, false, k * 2);
    lateral(q, qi, [(p[0] + pi[0]) / 2, (p[1] + pi[1]) / 2], cq, true, k * 2 + 1);
    // flat roof joining wing and core
    cuad([pi[0], H, pi[1]], [cp[0], H, cp[1]], [cq[0], H, cq[1]], [qi[0], H, qi[1]], 'concreto', 0x85817a);
  }

  // Solid central core
  caja(9.1, 22.4, 0, H - 0.04, 9.1, 22.4, 'concreto', GRIS);

  // Four wings of the X plan
  ala([5.7, 1.1], [0.3, 6.7], [12.7, 7.4], [7.2, 13.65], [13.0, 8.9], [8.9, 14.0], 0);
  ala([24.5, 0.3], [30.6, 6.25], [17.2, 7.3], [23.9, 13.6], [17.0, 8.9], [22.6, 13.9], 1);
  ala([25.25, 30.6], [30.7, 25.1], [18.1, 23.8], [24.0, 17.9], [17.8, 22.6], [22.6, 17.6], 2);
  ala([6.7, 31.4], [0.9, 25.8], [13.5, 24.6], [7.6, 18.6], [13.8, 22.6], [8.9, 18.2], 3);

  // Recessed central bays at the bottom of each court
  const centros = [
    ['frente', 13.0, 17.0, 8.9, -1],
    ['der', 13.9, 17.6, 22.6, 1],
    ['fondo', 13.8, 17.8, 22.6, 1],
    ['izq', 14.0, 18.2, 8.9, -1]
  ];
  for (let c = 0; c < 4; c++) {
    const [cara, a0, a1, p, o] = centros[c];
    const m = (a0 + a1) / 2;
    pano(cara, a0, a1, 0, H, p, 'liso', GRIS);
    pano(cara, m - 1.25, m + 1.25, 0, H - 0.3, p + o * 0.03, 'liso', NARANJA);
    pano(cara, a0, a1, H - 0.18, H, p + o * 0.05, 'liso', LOSA);
    for (let i = 0; i < N; i++) {
      const y = i * HP;
      if (i === 0 && (c === 0 || c === 2)) {
        // access at the foot of the court
        ventana(cara, m - 1.1, m + 1.1, 0.05, 2.25, p + o * 0.03, {vidrio: 0x55656d, marco: 0x3c3c3c, nx: 2});
        continue;
      }
      ventana(cara, m - 1.12, m - 0.08, y + 0.95, y + 2.2, p + o * 0.03, {vidrio: VID[(i + c) % 5], marco: MARCO});
      ventana(cara, m + 0.08, m + 1.12, y + 0.95, y + 2.2, p + o * 0.03, {vidrio: VID[(i * 2 + c + 1) % 5], marco: MARCO});
    }
  }
  // Small entrance canopy
  caja(13.4, 16.6, 2.36, 2.5, 7.9, 8.95, 'concreto', LOSA);

  // Lift housing and water tank above the core
  caja(12.6, 18.6, H - 0.1, 33.0, 12.8, 18.8, 'concreto', 0xa8a294);
  caja(12.45, 18.75, 33.0, 33.18, 12.65, 18.95, 'concreto', LOSA);
  ventana('frente', 14.6, 16.6, 31.7, 32.4, 12.8, {vidrio: 0x55656d, marco: OSCURO, nx: 3});
  ventana('der', 14.8, 16.8, 31.7, 32.4, 18.6, {vidrio: 0x55656d, marco: OSCURO, nx: 3});
  caja(14.8, 16.0, 33.18, 33.36, 15.0, 16.2, 'metal', 0x8c8c88);
}
