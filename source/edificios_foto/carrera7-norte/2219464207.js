export const medidas = { ancho: 68.7, fondo: 18, alto: 28.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd8d0bc, CREMA2 = 0xc9c1ad, SOMBRA = 0xaaa392, ZOCALO = 0x9c9483;
  const VID = 0x66757d, VIDOSC = 0x353d41, MARCO = 0x3b3e3f, GRIS = 0x8b8d8a;
  const NP = 9, HP = 2.8, H = NP * HP, TOP = H + 1.0;

  // Openings: [start, end, panes, type] type 0 = window, 1 = deep loggia, 2 = small window
  const segs = [
    // Main facade, left to right
    { p: [1.0, 5.0], v: [[0.8, 6.8, 4, 0], [7.8, 13.8, 4, 0], [14.8, 20.8, 4, 0]] },
    { p: [22.1, 0.0], v: [[1.0, 7.1, 3, 1]] },
    { p: [28.1, 5.4], v: [[0.8, 4.5, 3, 0], [5.0, 8.6, 3, 0], [9.1, 12.8, 3, 0]], entrada: true },
    { p: [41.7, 5.1], v: [[1.0, 6.5, 3, 1]] },
    { p: [47.2, 0.0], v: [[0.8, 6.7, 4, 0], [7.7, 13.5, 4, 0]] },
    { p: [60.4, 5.6], v: [[0.7, 7.5, 4, 0]] },
    // Right side
    { p: [68.6, 5.3], v: [[3.7, 4.6, 1, 2], [7.0, 10.1, 2, 0]] },
    // Back, right to left
    { p: [68.7, 15.9], v: [[0.9, 5.3, 3, 0], [6.5, 11.0, 3, 0]] },
    { p: [56.9, 18.0], v: [[0.9, 5.6, 3, 0], [6.9, 11.6, 3, 0]] },
    { p: [44.3, 17.9], v: [[1.0, 6.0, 3, 0], [7.2, 12.2, 3, 0], [13.4, 18.4, 3, 0]] },
    { p: [24.8, 17.8], v: [[1.6, 8.3, 4, 0]] },
    { p: [15.5, 14.4], v: [[1.7, 3.2, 1, 2]] },
    { p: [12.1, 17.9], v: [[0.9, 5.3, 3, 0], [6.6, 11.1, 3, 0]] },
    // Left side
    { p: [0.1, 15.9], v: [[0.5, 3.6, 2, 0], [6.2, 7.1, 1, 2]] }
  ];
  const n = segs.length;
  for (let i = 0; i < n; i++) {
    const a = segs[i].p, b = segs[(i + 1) % n].p;
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    segs[i].L = L;
    segs[i].d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
    segs[i].n = [-segs[i].d[1], segs[i].d[0]]; // inward
  }

  // Walls with truly recessed openings
  for (let i = 0; i < n; i++) {
    const s = segs[i];
    const P = (t, y, w) => [
      s.p[0] + s.d[0] * t + s.n[0] * w,
      y,
      s.p[1] + s.d[1] * t + s.n[1] * w
    ];
    const muro = (t0, t1, y0, y1, w, mat, col) =>
      cuad(P(t0, y0, w), P(t1, y0, w), P(t1, y1, w), P(t0, y1, w), mat, col);
    const logia = s.v[0][3] === 1;
    let previo = 0;
    for (let f = 0; f < NP; f++) {
      const base = f * HP;
      const ent = s.entrada && f === 0;
      const y0 = base + (ent ? 0.12 : 0.95);
      const y1 = base + (logia ? 2.5 : 2.32);
      muro(0, s.L, previo, y0, 0, 'liso', f === 0 ? ZOCALO : CREMA);
      previo = y1;
      let t = 0;
      for (const [a, b, paneles, tipo] of s.v) {
        muro(t, a, y0, y1, 0, 'liso', CREMA);
        t = b;
        const w = tipo === 1 ? 1.1 : 0.18;
        const borde = tipo === 1 ? SOMBRA : CREMA2;
        muro(a, b, y0, y1, w, 'vidrio', tipo === 1 || ent ? VIDOSC : VID);
        cuad(P(a, y0, 0), P(b, y0, 0), P(b, y0, w), P(a, y0, w), 'liso', CREMA2);
        cuad(P(a, y1, 0), P(b, y1, 0), P(b, y1, w), P(a, y1, w), 'liso', borde);
        cuad(P(a, y0, 0), P(a, y0, w), P(a, y1, w), P(a, y1, 0), 'liso', borde);
        cuad(P(b, y0, 0), P(b, y0, w), P(b, y1, w), P(b, y1, 0), 'liso', borde);
        for (let k = 1; k < paneles; k++) {
          const m = a + (b - a) * k / paneles;
          muro(m - 0.04, m + 0.04, y0, y1, w - 0.03, 'metal', MARCO);
        }
      }
      muro(t, s.L, y0, y1, 0, 'liso', CREMA);
    }
    muro(0, s.L, previo, TOP, 0, 'liso', CREMA);
  }

  // Parapet thickness and coping, mitred at the corners
  const inner = segs.map((s, i) => {
    const q = segs[(i + n - 1) % n];
    const k = 0.25 / (1 + s.n[0] * q.n[0] + s.n[1] * q.n[1]);
    return [s.p[0] + (s.n[0] + q.n[0]) * k, s.p[1] + (s.n[1] + q.n[1]) * k];
  });
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const a = segs[i].p, b = segs[j].p, c = inner[j], d = inner[i];
    cuad([a[0], TOP, a[1]], [b[0], TOP, b[1]], [c[0], TOP, c[1]], [d[0], TOP, d[1]], 'concreto', CREMA2);
    cuad([d[0], H, d[1]], [c[0], H, c[1]], [c[0], TOP, c[1]], [d[0], TOP, d[1]], 'liso', CREMA2);
  }

  // Flat roof following the irregular plan
  const v = segs.map(s => s.p);
  const medio = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const losa = (a, b, c, d) => cuad(
    [a[0], H, a[1]], [b[0], H, b[1]], [c[0], H, c[1]], [d[0], H, d[1]], 'concreto', GRIS);
  losa(v[0], v[1], v[11], v[12]);
  losa(v[0], medio(v[0], v[12]), v[12], v[13]);
  losa(v[1], v[2], v[10], v[11]);
  losa(v[2], v[3], v[9], v[10]);
  losa(v[3], v[4], v[8], v[9]);
  losa(v[4], v[5], v[7], v[8]);
  losa(v[5], v[6], v[7], medio(v[5], v[7]));

  // Structural core
  caja(30, 40, 0, H - 0.1, 7.5, 15.5, 'concreto', CREMA2);

  // Lift and machine room
  caja(30, 40, H - 0.15, 28.4, 8, 15, 'liso', CREMA);
  caja(29.8, 40.2, 28.4, 28.6, 7.8, 15.2, 'concreto', CREMA2);
  ventana('frente', 31, 34.4, H + 1.2, H + 2.4, 8, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('frente', 35.6, 39, H + 1.2, H + 2.4, 8, { vidrio: VID, marco: MARCO, nx: 3 });

  // Glazed roof rooms at both ends
  for (const [x0, x1] of [[5, 13], [61.8, 67.4]]) {
    caja(x0, x1, H - 0.05, H + 2.25, 8, 14, 'liso', 0x85898a);
    caja(x0 - 0.2, x1 + 0.2, H + 2.25, H + 2.43, 7.8, 14.2, 'metal', 0x5d6263);
    ventana('frente', x0 + 0.3, x1 - 0.3, H + 0.5, H + 2.05, 8, { vidrio: VID, marco: MARCO, nx: 4 });
    ventana('fondo', x0 + 0.3, x1 - 0.3, H + 0.5, H + 2.05, 14, { vidrio: VID, marco: MARCO, nx: 4 });
    ventana('der', 8.3, 13.7, H + 0.5, H + 2.05, x1, { vidrio: VID, marco: MARCO, nx: 4 });
    ventana('izq', 8.3, 13.7, H + 0.5, H + 2.05, x0, { vidrio: VID, marco: MARCO, nx: 4 });
  }

  // Small canopy over the lobby entrance
  caja(32.4, 37.4, 2.42, 2.64, 4.1, 5.5, 'concreto', CREMA2);
}
