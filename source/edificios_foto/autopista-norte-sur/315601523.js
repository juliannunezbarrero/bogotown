export const medidas = { ancho: 10, fondo: 28.1, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xc6b88f, CREMA2 = 0xb3a57e, OCRE = 0xc99c48, REMATE = 0x8f7740;
  const ALU = 0xb9bcba, OSC = 0x3b3a36, VID = 0x4b565c, CORT = 0xd3d6d2, GRIS = 0x6b6f6c;

  // vertical quad standing over the plan segment a-b
  const muro = (a, b, y0, y1, mat, col) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);

  // prism with a faceted front, closed at the back by a straight plane zb
  const prisma = (pts, zb, y0, y1, mat, col) => {
    const n = pts.length;
    for (let i = 0; i < n - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      muro(a, b, y0, y1, mat, col);
      for (const y of [y0, y1])
        cuad([a[0], y, a[1]], [b[0], y, b[1]], [b[0], y, zb], [a[0], y, zb], mat, col);
    }
    muro(pts[0], [pts[0][0], zb], y0, y1, mat, col);
    muro(pts[n - 1], [pts[n - 1][0], zb], y0, y1, mat, col);
  };

  // window on an oblique plan line, with frame, mullions and optional security bars
  const vent = (a, b, y0, y1, divs, vidrio, marco, rejas) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const P = (s, o) => [a[0] + dx * s / L + dz / L * o, a[1] + dz * s / L - dx / L * o];
    muro(P(0, 0.02), P(L, 0.02), y0, y1, 'vidrio', vidrio);
    const g = 0.06;
    muro(P(0, 0.05), P(L, 0.05), y0, y0 + g, 'metal', marco);
    muro(P(0, 0.05), P(L, 0.05), y1 - g, y1, 'metal', marco);
    for (const t of [0, ...divs, 1]) {
      const s = Math.max(0, Math.min(L - g, t * L - g / 2));
      muro(P(s, 0.05), P(s + g, 0.05), y0, y1, 'metal', marco);
    }
    if (rejas) {
      const n = Math.max(2, Math.round(L / 0.17));
      for (let i = 1; i < n; i++) {
        const s = i * L / n;
        muro(P(s - 0.01, 0.04), P(s + 0.01, 0.04), y0, y1, 'metal', 0x9a9c96);
      }
      for (const f of [0.33, 0.67]) {
        const y = y0 + (y1 - y0) * f;
        muro(P(0, 0.04), P(L, 0.04), y - 0.012, y + 0.012, 'metal', 0x9a9c96);
      }
    }
  };

  // ---------- main massing ----------
  caja(0.2, 10, 0, 12.2, 5.1, 27.9, 'concreto', CREMA);
  caja(2.42, 10, 0, 12.4, 4.3, 5.1, 'concreto', CREMA);
  caja(0.2, 10, 12.2, 14.2, 8, 27.9, 'concreto', CREMA);
  techo(0.2, 10, 8, 27.9, 14.21, 'concreto', 0x99958a);
  caja(3.4, 3.85, 12.2, 15.6, 7, 9.2, 'concreto', CREMA);
  caja(9.8, 10, 12.2, 13.7, 4.3, 8, 'concreto', CREMA);
  caja(0.2, 0.38, 12.2, 13.5, 5.3, 8, 'concreto', CREMA);

  // faceted front line
  const A = [2.5, 3.05], B = [7.4, 1.1], C = [9, 1.35], D = [10, 1.5];

  // piers beside the balconies
  caja(2.42, 3.0, 0, 12.4, 3.7, 4.4, 'concreto', CREMA);
  prisma([C, D], 4.3, 0, 12.4, 'concreto', CREMA);

  // ground floor
  prisma([A, B, C], 4.3, 0, 3.7, 'concreto', CREMA);

  // sloping sill under the second floor windows
  cuad([2.5, 3.7, 3.05], [7.4, 3.7, 1.1], [6.7, 4.1, 2.1], [2.5, 4.1, 3.7], 'concreto', 0xd0c49f);
  cuad([7.4, 3.7, 1.1], [9, 3.7, 1.35], [9, 4.1, 2.45], [6.7, 4.1, 2.1], 'concreto', 0xd0c49f);
  cuad([2.5, 4.1, 3.7], [6.7, 4.1, 2.1], [6.7, 4.1, 4.3], [2.5, 4.1, 4.3], 'concreto', CREMA);
  cuad([2.5, 3.7, 3.05], [2.5, 4.1, 3.7], [2.5, 4.1, 4.3], [2.5, 3.7, 4.3], 'concreto', CREMA);

  // projecting window box on the right half of the balcony bay
  const E = [6.7, 2.1], F = [9, 2.45];
  prisma([E, F], 4.3, 3.7, 11.2, 'concreto', CREMA2);

  // ochre balcony bands
  for (const y of [5.65, 8.4]) {
    prisma([A, B, C], 4.3, y, y + 1.25, 'concreto', OCRE);
    const o = 0.025;
    const a = [A[0], A[1] - o], b = [B[0], B[1] - o], c = [C[0], C[1] - o];
    muro(a, b, y + 1.17, y + 1.25, 'liso', REMATE);
    muro(b, c, y + 1.17, y + 1.25, 'liso', REMATE);
  }
  // cream top parapet, running to the right corner
  prisma([A, B, D], 4.3, 11.15, 12.4, 'concreto', CREMA);

  // ---------- balcony bay windows ----------
  const G = [3.0, 3.75], H = [6.7, 4.2];
  const pisos = [
    [4.1, 5.65, 0x4f5350, 0x5b5148, true],
    [6.9, 8.4, CORT, CORT, false],
    [9.65, 11.15, 0x6f7577, VID, false]
  ];
  for (const [y0, y1, v1, v2, r] of pisos) {
    const M = [G[0] + (H[0] - G[0]) * 0.69, G[1] + (H[1] - G[1]) * 0.69];
    vent(G, M, y0, y1, r ? [0.5] : [], v1, ALU, r);
    vent(M, H, y0, y1, [0.35, 0.68], 0x34393b, ALU, false);
    vent([6.75, 2.108], [8.95, 2.442], y0, y1, [0.84], v2, ALU, r);
  }

  // ---------- left bay ----------
  pano('frente', 0.5, 2.42, 5.75, 6.7, 5.08, 'concreto', OCRE);
  pano('frente', 0.5, 2.42, 8.5, 9.4, 5.08, 'concreto', OCRE);
  const izqV = [[1.0, 2.8, true], [3.95, 5.75, true], [6.7, 8.5, true], [9.4, 11.2, false]];
  for (const [y0, y1, r] of izqV)
    vent([0.5, 5.09], [2.38, 5.09], y0, y1, [0.66, 0.83], r ? 0x555b5a : VID, ALU, r);

  // ---------- ground floor openings ----------
  const en = t => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];
  const p0 = en(0.05), p1 = en(0.22);
  muro([p0[0], p0[1] - 0.03], [p1[0], p1[1] - 0.03], 0, 2.3, 'metal', 0x4a4742);
  vent(p0, p1, 2.3, 2.8, [0.5], 0x40474a, 0x4a4742, false);
  vent(en(0.28), en(0.98), 1.0, 2.8, [0.25, 0.5, 0.75], 0x454b4b, 0x8f918c, true);
  vent([7.5, 1.116], [8.9, 1.334], 1.0, 2.8, [0.5], 0x454b4b, 0x8f918c, true);

  // ---------- glazed terrace ----------
  const TV = 0x737a78, yb = 12.4, yt = 13.5;
  pano('frente', 0.2, 2.5, 12.2, 12.4, 5.12, 'liso', OSC);
  const a2 = [2.5, 3.12], b2 = [7.4, 1.17], d2 = [9.97, 1.57];
  const l0 = [0.2, 5.13], l1 = [2.5, 5.13];
  muro(l0, l1, 12.2, yt, 'vidrio', TV);
  muro(l1, a2, 12.2, yt, 'vidrio', TV);
  muro(a2, b2, yb, yt, 'vidrio', TV);
  muro(b2, d2, yb, yt, 'vidrio', TV);
  muro(d2, [9.97, 4.35], yb, yt, 'vidrio', TV);

  const zt = 8, yr = 13.95;
  const cubierta = (a, b, n) => {
    cuad([a[0], yt, a[1]], [b[0], yt, b[1]], [b[0], yr, zt], [a[0], yr, zt], 'vidrio', 0x80867f);
    for (const y of [yb, yt - 0.07])
      muro([a[0], a[1] - 0.02], [b[0], b[1] - 0.02], y, y + 0.07, 'metal', OSC);
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const x = Math.max(0.24, Math.min(9.95, a[0] + (b[0] - a[0]) * t));
      const z = a[1] + (b[1] - a[1]) * t;
      caja(x - 0.03, x + 0.03, 12.35, yt + 0.03, z - 0.02, z + 0.04, 'metal', OSC);
      // roof rafters
      cuad([x - 0.03, yt + 0.02, z], [x + 0.03, yt + 0.02, z],
           [x + 0.03, yr + 0.02, zt], [x - 0.03, yr + 0.02, zt], 'metal', OSC);
    }
  };
  cubierta(l0, l1, 3);
  cubierta(a2, b2, 7);
  cubierta(b2, d2, 4);
  // side closures under the sloping glass
  cuad([9.97, yt, 1.57], [9.97, yt, 8], [9.97, yr, 8], [9.97, yt, 1.57], 'vidrio', TV);
  cuad([0.22, yt, 5.13], [0.22, yt, 8], [0.22, yr, 8], [0.22, yt, 5.13], 'vidrio', TV);

  // ---------- small spotlights ----------
  for (const y of [5.95, 8.85, 11.65])
    caja(0.95, 1.12, y, y + 0.13, 5.0, 5.15, 'metal', 0x5a4a35);
  caja(3.55, 3.72, 11.75, 11.88, 2.55, 2.75, 'metal', 0x5a4a35);
  caja(8.1, 8.27, 11.75, 11.88, 1.05, 1.3, 'metal', 0x5a4a35);

  // ---------- side details ----------
  pano('izq', 20, 20.5, 13.1, 13.5, 0.19, 'liso', 0x5c574b);

  // ---------- rear facade (inferred) ----------
  for (let k = 0; k < 4; k++) {
    const y = 1.1 + k * 2.8;
    rejilla(0.8, 9.4, y, y + 1.5, 3, 1, (x0, x1, y0, y1) => {
      ventana('fondo', x0, x1, y0, y1, 27.9, { vidrio: VID, marco: ALU, nx: 3, ny: 1 });
    }, { margenX: 0.4, margenY: 0 });
  }

  // ---------- rooftop ----------
  caja(8.55, 8.62, 14.2, 14.75, 8.4, 8.47, 'metal', GRIS);
  cuad([8.25, 14.65, 8.38], [8.92, 14.65, 8.38], [8.82, 15.15, 8.55], [8.35, 15.15, 8.55], 'metal', 0x55585a);
  caja(5.5, 7.5, 14.2, 14.9, 19, 21.5, 'concreto', CREMA2);
  caja(8.8, 9.5, 14.2, 14.8, 15, 15.7, 'concreto', 0x9b958a);
}
