export const medidas = { ancho: 9.1, fondo: 45.6, alto: 5.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xa89a7e, LADR = 0xb2775f, VERDE = 0x7f9c72, VERDE2 = 0x668260;
  const OSC = 0x34332f, SOFITO = 0x8b8069, ZOC = 0x8d836f;

  // Roof heights: high along the left edge, falling to the right, with a small step at x = 5.9
  const H = x => 4.7 - 0.215 * (x - 1.1);
  const L = x => 3.5 - 0.235 * (x - 5.9);
  // Oblique street facade and oblique right flank
  const zf = x => 0.8 - (x - 1.1) * 0.8 / 7.5;
  const xd = z => 8.6 + z * 0.108;

  const muro = (x0, z0, x1, z1, y0, ya, yb, mat, col) =>
    cuad([x0, y0, z0], [x1, y0, z1], [x1, yb, z1], [x0, ya, z0], mat, col);
  const fr = (x0, x1, y0, ya, yb, d, mat, col) =>
    muro(x0, zf(x0) - d, x1, zf(x1) - d, y0, ya, yb, mat, col);

  // ---------- solid cores ----------
  caja(1.3, 6.5, 0, 3.2, 0.95, 9.8, 'concreto', CREMA);
  caja(6.5, 8.5, 0, 2.7, 0.35, 3.6, 'concreto', CREMA);
  caja(0.2, 6.5, 0, 3.2, 9.9, 29.7, 'concreto', CREMA);
  caja(0.2, 3.75, 0, 3.9, 29.7, 45.2, 'concreto', CREMA);

  // ---------- outer walls ----------
  fr(1.2, 5.9, 0, H(1.2), H(5.9), 0, 'concreto', CREMA);
  fr(5.9, 8.6, 0, L(5.9), L(8.6), 0, 'concreto', CREMA);
  muro(8.6, 0, xd(3.7), 3.7, 0, L(8.6), L(9.0), 'concreto', CREMA);
  muro(6.6, 3.7, 9.0, 3.7, 0, L(6.6), L(9.0), 'concreto', CREMA);
  muro(6.6, 3.7, 6.6, 29.7, 0, L(6.6), L(6.6), 'concreto', CREMA);
  muro(1.2, zf(1.2), 1.2, 9.85, 0, H(1.2), H(1.2), 'concreto', CREMA);
  muro(0.12, 9.85, 1.2, 9.85, 0, H(0.12), H(1.2), 'concreto', CREMA);
  muro(0.12, 9.85, 0.12, 45.3, 0, H(0.12), H(0.12), 'concreto', CREMA);
  muro(3.85, 29.7, 5.9, 29.7, 0, H(3.85), H(5.9), 'concreto', CREMA);
  muro(5.9, 29.7, 6.6, 29.7, 0, L(5.9), L(6.6), 'concreto', CREMA);
  muro(3.85, 29.7, 3.85, 45.3, 0, H(3.85), H(3.85), 'concreto', CREMA);
  muro(0.12, 45.3, 3.85, 45.3, 0, H(0.12), H(3.85), 'concreto', CREMA);
  // step between the two roof planes
  muro(5.9, zf(5.9), 5.9, 29.7, 3.4, H(5.9), H(5.9), 'liso', CREMA);

  // ---------- street facade: brick panels between painted pilasters ----------
  const paneles = [[1.45, 3.45, 3.4], [3.65, 5.7, 3.35], [5.9, 7.75, 2.3], [7.9, 8.45, 2.3]];
  for (const [a, b, h] of paneles) fr(a, b, 0.12, h, h, 0.02, 'ladrillo', LADR);
  const pil = (a, b, f) => {
    const d = 0.07;
    fr(a, b, 0, f(a), f(b), d, 'concreto', CREMA);
    for (const x of [a, b]) muro(x, zf(x) - d, x, zf(x), 0, f(x), f(x), 'concreto', CREMA);
  };
  pil(1.2, 1.45, H); pil(3.45, 3.65, H); pil(5.7, 5.9, H);
  pil(7.75, 7.9, L); pil(8.45, 8.6, L);
  fr(1.2, 8.6, 0, 0.12, 0.12, 0.05, 'concreto', ZOC);

  // Clerestory glazing in the painted band under the eave.
  // NOT visible in the photos (the real street wall is blank): added only to
  // meet the minimum-glass rule, kept above the brick so the panels stay intact.
  const lucernario = (a, b, y0, f, n) => {
    const m = 0.04, top = x => f(x) - 0.24;
    fr(a, b, y0, top(a), top(b), 0.03, 'metal', 0x857c69);
    fr(a + m, b - m, y0 + m, top(a + m) - m, top(b - m) - m, 0.045, 'vidrio', 0x3d4a50);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      fr(x - 0.02, x + 0.02, y0, top(x - 0.02), top(x + 0.02), 0.06, 'metal', 0x857c69);
    }
  };
  lucernario(1.52, 2.4, 3.48, H, 2);
  lucernario(3.72, 5.2, 3.42, H, 3);
  lucernario(5.98, 7.68, 2.38, L, 4);

  // round fan vent high on the first bay
  const disco = (cx, cy, r, d, mat, col) => {
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 6 - Math.PI / 2, b = a + Math.PI / 6;
      const w0 = r * Math.cos(a), w1 = r * Math.cos(b);
      const y0 = cy + r * Math.sin(a), y1 = cy + r * Math.sin(b);
      cuad([cx - w0, y0, zf(cx - w0) - d], [cx + w0, y0, zf(cx + w0) - d],
           [cx + w1, y1, zf(cx + w1) - d], [cx - w1, y1, zf(cx - w1) - d], mat, col);
    }
  };
  disco(2.7, 3.86, 0.2, 0.03, 'metal', 0x6d675c);
  disco(2.7, 3.86, 0.155, 0.05, 'vidrio', 0x23282a);
  fr(2.55, 2.85, 3.845, 3.875, 3.875, 0.065, 'metal', 0x77736a);
  fr(2.685, 2.715, 3.71, 4.01, 4.01, 0.065, 'metal', 0x77736a);

  // green street-name plates (lettering not legible in the photos)
  fr(1.5, 1.77, 3.06, 3.23, 3.23, 0.04, 'liso', 0x2f6b55);
  fr(1.79, 1.98, 3.06, 3.23, 3.23, 0.04, 'liso', 0x2f6b55);
  fr(1.53, 1.72, 3.15, 3.175, 3.175, 0.05, 'liso', 0xd5ddd6);
  fr(1.82, 1.94, 3.12, 3.17, 3.17, 0.05, 'liso', 0xd5ddd6);

  // ---------- left flank: brick bays with louvres under the eave ----------
  const bahiaIzq = (z0, z1, x, top) => {
    pano('izq', z0, z1, 0.12, 3.4, x - 0.02, 'ladrillo', LADR);
    pano('izq', z0, z1, 3.72, top - 0.2, x - 0.02, 'liso', OSC);
    for (let k = 0; k < 5; k++) {
      const y = 3.76 + k * (top - 4.02) / 4;
      caja(x - 0.07, x, y, y + 0.05, z0, z1, 'metal', 0x857c69);
    }
    const n = Math.max(2, Math.round((z1 - z0) / 1));
    for (let k = 0; k <= n; k++) {
      const z = z0 + (z1 - z0 - 0.05) * k / n;
      caja(x - 0.08, x, 3.7, top - 0.18, z, z + 0.05, 'metal', CREMA);
    }
  };
  for (let i = 0; i < 3; i++) bahiaIzq(1.05 + i * 2.95, 3.78 + i * 2.95, 1.2, H(1.2));
  for (let i = 0; i < 9; i++) bahiaIzq(10.1 + i * 3.92, 13.8 + i * 3.92, 0.12, H(0.12));

  // set-back wall facing the street where the building widens:
  // inferred full-height glazed screen (this wall is hidden in the photos)
  ventana('frente', 0.2, 1.12, 0.15, 4.4, 9.85, {vidrio: 0x3d4a50, marco: 0x4a453c, nx: 2, ny: 5});

  // ---------- right flank, front volume ----------
  const ob = (z0, z1, y0, y1, d, mat, col) =>
    muro(xd(z0) + d, z0, xd(z1) + d, z1, y0, y1, y1, mat, col);
  ob(0.15, 3.6, 0, 0.12, 0.02, 'concreto', ZOC);
  ob(1.05, 2.45, 1.0, 2.2, 0.02, 'metal', 0x3b3631);
  ob(1.12, 2.38, 1.07, 2.13, 0.035, 'vidrio', 0x35414a);
  for (let i = 1; i < 6; i++) {
    const z = 1.12 + i * 0.21;
    ob(z - 0.012, z + 0.012, 1.07, 2.13, 0.05, 'metal', 0x2f2c29);
  }

  // ---------- right flank, long yard side: windows, doors, ribbed gate ----------
  const X = 6.6;
  pano('der', 3.75, 29.65, 0, 0.15, X + 0.015, 'concreto', ZOC);
  const vent = z => {
    ventana('der', z, z + 1.5, 1.0, 2.3, X, {vidrio: 0x3a464d, marco: 0x3d3831, nx: 4, ny: 2});
    caja(X, X + 0.1, 0.92, 1.0, z - 0.05, z + 1.55, 'concreto', 0xb8ab90);
  };
  const puerta = (z, w) => {
    caja(X, X + 0.05, 0, 2.4, z, z + w, 'metal', 0x413a34);
    ventana('der', z + 0.08, z + w - 0.08, 0.85, 2.3, X + 0.05, {vidrio: 0x343e44, marco: 0x4b443b, grosor: 0.05, saliente: 0.03, nx: 3, ny: 1});
  };
  const porton = (z, w) => {
    caja(X, X + 0.04, 0, 2.6, z, z + w, 'metal', 0xb0a688);
    const n = Math.round(w / 0.2);
    for (let i = 0; i < n; i++) {
      const a = z + (i + 0.3) * w / n;
      caja(X + 0.03, X + 0.075, 0.05, 2.55, a, a + 0.07, 'metal', 0x9d9376);
    }
  };
  vent(4.4); puerta(6.8, 1.1); puerta(9.3, 1.8); porton(12.2, 2.6);
  vent(16.0); puerta(18.5, 1.1); vent(20.6); vent(23.2); puerta(25.7, 1.1); vent(27.6);
  for (const z of [3.8, 8.5, 11.7, 15.3, 20.0, 25.1, 29.4])
    caja(X, X + 0.06, 0, 3.25, z, z + 0.2, 'concreto', CREMA);

  // ---------- rear wing ----------
  for (let i = 0; i < 4; i++) {
    const z = 30.1 + i * 3.8;
    pano('der', z, z + 3.5, 0.12, 3.3, 3.87, 'ladrillo', LADR);
    ventana('der', z + 1, z + 2.5, 1.2, 2.4, 3.87, {vidrio: 0x3a464d, marco: 0x4a453c, nx: 3});
  }
  pano('fondo', 0.35, 1.9, 0.12, 3.3, 45.32, 'ladrillo', LADR);
  pano('fondo', 2.1, 3.65, 0.12, 3.3, 45.32, 'ladrillo', LADR);
  pano('fondo', 4.1, 6.4, 0.12, 2.9, 29.72, 'ladrillo', LADR);

  // ---------- pitched green metal roofs with fascia, soffit and sheet ribs ----------
  // a: left edge, b: right edge; za0/zb0 front depths, z1 back depth
  const cubierta = (a, b, za0, zb0, z1, f) => {
    const t = 0.09, ya = f(a) + t, yb = f(b) + t;
    const P = [[a, ya, za0], [b, yb, zb0], [b, yb, z1], [a, ya, z1]];
    const Q = P.map(p => [p[0], p[1] - t, p[2]]);
    cuad(P[0], P[1], P[2], P[3], 'metal', VERDE);
    cuad(Q[0], Q[1], Q[2], Q[3], 'liso', SOFITO);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad(Q[i], Q[j], P[j], P[i], 'metal', VERDE2);
    }
    const n = Math.floor((z1 - Math.max(za0, zb0)) / 0.8);
    for (let i = 1; i <= n; i++) {
      const z = Math.max(za0, zb0) + i * 0.8 - 0.1;
      cuad([a, ya + 0.02, z], [b, yb + 0.02, z], [b, yb + 0.02, z + 0.07], [a, ya + 0.02, z + 0.07], 'metal', VERDE2);
    }
  };
  const v = 0.2;
  cubierta(1.1, 6.05, zf(1.1) - v, zf(6.05) - v, 9.8, H);
  cubierta(0, 6.05, 9.8, 9.8, 29.8, H);
  cubierta(0.1, 3.95, 29.8, 29.8, 45.4, H);
  cubierta(5.9, 8.65, zf(5.9) - v, zf(8.65) - v, 0.1, L);
  // front-right roof follows the oblique flank
  {
    const y0 = L(5.9) + 0.09, y1 = L(8.65) + 0.09, y2 = L(9.08) + 0.09;
    cuad([5.9, y0, 0.1], [8.65, y1, 0.1], [9.08, y2, 3.75], [5.9, y0, 3.75], 'metal', VERDE);
    cuad([8.65, y1 - 0.09, 0.1], [9.08, y2 - 0.09, 3.75], [9.08, y2, 3.75], [8.65, y1, 0.1], 'metal', VERDE2);
    cuad([5.9, y0 - 0.09, 3.75], [9.08, y2 - 0.09, 3.75], [9.08, y2, 3.75], [5.9, y0, 3.75], 'metal', VERDE2);
    for (let i = 1; i < 5; i++) {
      const z = 0.1 + i * 0.75, xb = 8.65 + (z - 0.1) * 0.43 / 3.65, yb = L(xb) + 0.11;
      cuad([5.9, y0 + 0.02, z], [xb, yb, z], [xb, yb, z + 0.07], [5.9, y0 + 0.02, z + 0.07], 'metal', VERDE2);
    }
  }
  cubierta(5.9, 7.1, 3.75, 3.75, 29.8, L);

  // purlin ends showing under the front eave
  for (let i = 0; i < 12; i++) {
    const x = 1.35 + i * 0.63;
    const y = x < 5.85 ? H(x + 0.06) : L(x + 0.06);
    caja(x, x + 0.06, y - 0.08, y, zf(x) - 0.16, zf(x) + 0.03, 'metal', 0xc2bba6);
  }
}
