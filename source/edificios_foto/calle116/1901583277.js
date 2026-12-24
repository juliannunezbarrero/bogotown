export const medidas = { ancho: 19.0, fondo: 22.1, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xa8957f, PIEDRA2 = 0x95836f, AZUL = 0x1259c3, ROJO = 0xd0303a;
  const ACERO = 0xb4b8b8, OSCURO = 0x34383b, NEGRO = 0x1b1c1f, BLANCO = 0xe6e6e0;
  const VID = 0x6d8084, VIDOSC = 0x3b474c;
  const L = 0.05, R = 18.65, GR = 17.9, GZ = 1.3, B = 17;

  // ---------- massing ----------
  caja(L, GR, 0, 3.2, GZ, B, 'concreto', PIEDRA);
  caja(L, 5.0, 0, 3.2, 0.5, GZ, 'liso', 0x2a2a2b);
  caja(L, R, 3.2, 5.95, 0, B, 'liso', 0x585d5f);
  caja(L, 17.7, 5.95, 6.6, 1.0, B, 'concreto', 0x6a6c6c);
  caja(L, 16.75, 0, 5.9, B, 21.85, 'concreto', 0xa39a8c);
  caja(L, 16.85, 5.9, 6.2, B, 21.95, 'concreto', 0x8f8f8b);
  // soffits of the overhang
  cuad([L, 3.18, 0], [R, 3.18, 0], [R, 3.18, GZ], [L, 3.18, GZ], 'liso', 0xd6d3ca);
  cuad([GR, 3.18, GZ], [R, 3.18, GZ], [R, 3.18, B], [GR, 3.18, B], 'liso', 0xd6d3ca);

  // ---------- sloping glazed eaves ----------
  cuad([L, 5.97, -0.12], [18.82, 5.97, -0.12], [17.7, 6.6, 1.0], [L, 6.6, 1.0], 'metal', 0x4b5052);
  cuad([18.82, 5.97, -0.12], [18.82, 5.97, B], [17.7, 6.6, B], [17.7, 6.6, 1.0], 'metal', 0x4b5052);
  cuad([R, 5.95, B], [18.82, 5.97, B], [17.7, 6.6, B], [17.7, 5.95, B], 'liso', 0x585d5f);
  cuad([L, 5.95, 0], [L, 5.97, -0.12], [L, 6.6, 1.0], [L, 5.95, 1.0], 'liso', 0x585d5f);
  caja(L, 18.82, 5.89, 5.98, -0.12, 0, 'metal', 0x8b9091);
  caja(R, 18.82, 5.89, 5.98, 0, B, 'metal', 0x8b9091);
  caja(L, 17.75, 6.56, 6.68, 0.95, 1.1, 'metal', OSCURO);
  caja(17.6, 17.75, 6.56, 6.68, 1.1, B, 'metal', OSCURO);

  // low hipped roof
  const C = 0x56595a;
  cuad([L, 6.62, 1.1], [17.6, 6.62, 1.1], [11.5, 7.05, 8.5], [6, 7.05, 8.5], 'liso', C);
  cuad([17.6, 6.62, 1.1], [17.6, 6.62, B], [11.5, 7.05, 9.5], [11.5, 7.05, 8.5], 'liso', C);
  cuad([17.6, 6.62, B], [L, 6.62, B], [6, 7.05, 9.5], [11.5, 7.05, 9.5], 'liso', C);
  cuad([L, 6.62, B], [L, 6.62, 1.1], [6, 7.05, 8.5], [6, 7.05, 9.5], 'liso', C);
  techo(6, 11.5, 8.5, 9.5, 7.05, 'liso', C);

  // small rooftop housing with a tilted dark roof
  caja(5.2, 7.3, 6.5, 7.08, 2.2, 4.4, 'liso', 0xc9cac5);
  cuad([5.2, 7.08, 2.2], [7.3, 7.08, 2.2], [7.3, 7.38, 2.2], [5.2, 7.1, 2.2], 'liso', 0xc9cac5);
  cuad([7.3, 7.08, 2.2], [7.3, 7.08, 4.4], [7.3, 7.38, 4.4], [7.3, 7.38, 2.2], 'liso', 0xc9cac5);
  cuad([5.2, 7.08, 4.4], [7.3, 7.08, 4.4], [7.3, 7.38, 4.4], [5.2, 7.1, 4.4], 'liso', 0xc9cac5);
  cuad([4.9, 7.07, 1.9], [7.6, 7.44, 1.9], [7.6, 7.44, 4.6], [4.9, 7.07, 4.6], 'metal', 0x3c4042);
  caja(8.3, 9.2, 6.5, 7.2, 3.2, 4.2, 'liso', 0xd5d6d2);

  // ---------- upper storey ribbon glazing ----------
  const NF = 8, pf = (R - L) / NF;
  for (let i = 0; i < NF; i++) {
    const a = L + i * pf;
    ventana('frente', a + 0.03, a + pf - 0.03, 4.46, 5.88, 0, {vidrio: i < 2 ? VIDOSC : VID, marco: 0x70777a, grosor: 0.05, saliente: 0.04});
    if (i < 2) pano('frente', a + 0.1, a + pf - 0.1, 4.52, 5.1, -0.05, 'vidrio', 0x80958f);
  }
  for (let i = 0; i <= NF; i++) {
    const x = Math.min(R - 0.07, Math.max(L, L + i * pf - 0.035));
    caja(x, x + 0.07, 4.35, 5.95, -0.11, 0, 'metal', ACERO);
    const xt = Math.min(x, 17.6);
    cuad([x, 6.0, -0.12], [x + 0.07, 6.0, -0.12], [xt + 0.07, 6.63, 1.0], [xt, 6.63, 1.0], 'metal', 0x969b9c);
  }
  const NS = 7, ps = B / NS;
  for (let i = 0; i < NS; i++) {
    ventana('der', i * ps + 0.03, (i + 1) * ps - 0.03, 4.46, 5.88, R, {vidrio: VID, marco: 0x70777a, grosor: 0.05, saliente: 0.04});
  }
  for (let i = 0; i <= NS; i++) {
    const z = Math.min(B - 0.07, Math.max(0, i * ps - 0.035));
    caja(R, R + 0.11, 4.35, 5.95, z, z + 0.07, 'metal', ACERO);
    const zt = Math.max(z, 1.0);
    cuad([18.82, 6.0, z], [18.82, 6.0, z + 0.07], [17.7, 6.63, Math.min(B, zt + 0.07)], [17.7, 6.63, zt], 'metal', 0x969b9c);
  }
  // sills
  caja(L, 18.76, 4.32, 4.44, -0.1, 0, 'metal', 0x5c6163);
  caja(R, 18.76, 4.32, 4.44, 0, B, 'metal', 0x5c6163);

  // ---------- bank fascia, wrapping the corner ----------
  caja(4.85, 18.8, 3.14, 4.32, -0.12, 0, 'liso', AZUL);
  caja(R, 18.8, 3.14, 4.32, 0, 10.4, 'liso', AZUL);
  caja(R, 18.8, 3.14, 4.32, 10.4, B, 'liso', ROJO);
  aviso('frente', 8.15, 11.9, 3.42, 4.04, -0.14, 'Banco Caja Social', {fondo: AZUL, tinta: 0xffffff});
  aviso('der', 1.75, 5.5, 3.42, 4.04, 18.82, 'Banco Caja Social', {fondo: AZUL, tinta: 0xffffff});
  const logo = (cara, c, p) => {
    for (let ring = 0; ring < 2; ring++) {
      const r = ring ? 0.38 : 0.25, s = ring ? 0.04 : 0.032;
      for (let k = 0; k < 10; k++) {
        const t = (k + ring * 0.5) * Math.PI / 5;
        const a = c + r * Math.cos(t), y = 3.73 + r * Math.sin(t);
        pano(cara, a - s, a + s, y - s, y + s, p, 'liso', (k + ring) % 2 ? 0xe8505c : 0xffffff);
      }
    }
  };
  logo('frente', 7.6, -0.14);
  logo('der', 1.15, 18.82);
  // pale blue dot burst next to the corner
  for (let k = 0; k < 12; k++) {
    for (let q = 1; q < 4; q++) {
      const t = k * Math.PI / 6 + q * 0.2, r = q * 0.15;
      const a = 17.5 + 1.3 * r * Math.cos(t), y = 3.73 + r * Math.sin(t), s = 0.025 + q * 0.01;
      pano('frente', a - s, a + s, y - s, y + s, -0.14, 'liso', 0x4c8fe4);
    }
  }

  // ---------- Pescuezo.com sign ----------
  caja(L, 4.75, 3.14, 4.42, -0.1, 0, 'liso', BLANCO);
  aviso('frente', 1.3, 4.6, 3.27, 4.0, -0.12, 'Pescuezo.com', {fondo: BLANCO, tinta: 0x2f4a35});
  aviso('frente', 1.7, 2.5, 4.06, 4.3, -0.12, 'El Galpón', {fondo: BLANCO, tinta: 0xc8402f});
  const g = (a, b, c, d, col, z) => cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  g([0.3, 3.3], [0.85, 3.24], [0.98, 3.8], [0.6, 3.95], 0x4d5c50, -0.12);
  g([0.38, 3.35], [0.8, 3.3], [0.92, 3.77], [0.62, 3.88], 0xdfe6da, -0.13);
  g([0.55, 3.72], [0.98, 3.68], [1.0, 3.98], [0.62, 4.04], 0x8fa58c, -0.14);
  g([0.98, 3.72], [1.22, 3.8], [1.2, 3.84], [0.99, 3.93], 0xe0a62c, -0.14);
  for (let k = 0; k < 3; k++) g([0.62 + k * 0.12, 4.0], [0.72 + k * 0.12, 4.0], [0.72 + k * 0.13, 4.24], [0.68 + k * 0.13, 4.24], 0xd23c2c, -0.14);
  pano('frente', 0.8, 0.88, 3.84, 3.92, -0.15, 'liso', 0x1c1c1c);
  // sign lamps
  for (const x of [0.6, 2.3, 4.0]) {
    caja(x, x + 0.04, 4.42, 4.47, -0.4, 0, 'metal', OSCURO);
    caja(x - 0.08, x + 0.12, 4.36, 4.47, -0.5, -0.38, 'metal', OSCURO);
  }

  // awning
  const T = 0x24262b;
  cuad([L, 2.55, -0.95], [5.0, 2.55, -0.95], [5.0, 3.22, -0.02], [L, 3.22, -0.02], 'liso', T);
  cuad([L, 2.35, -0.95], [5.0, 2.35, -0.95], [5.0, 2.55, -0.95], [L, 2.55, -0.95], 'liso', 0x1d1f23);
  for (const x of [L, 5.0]) cuad([x, 2.35, -0.95], [x, 2.55, -0.95], [x, 3.22, 0], [x, 2.35, 0], 'liso', 0x1d1f23);

  // ---------- Pescuezo shopfront ----------
  const CREMA = 0xd9d0bd;
  pano('frente', 0.4, 0.85, 0.08, 2.9, 0.47, 'liso', CREMA);
  pano('frente', 2.85, 4.5, 0.08, 2.9, 0.47, 'liso', CREMA);
  const tintas = [0x2a2a28, 0x37503b, 0x2a2a28, 0xb5503f, 0x2a2a28, 0xb89a4a];
  rejilla(2.88, 4.47, 0.12, 2.85, 2, 9, (a0, a1, y0, y1, i, j) => {
    const d = j % 2 ? 0.1 : 0;
    aviso('frente', a0 + d, a1 - 0.1 + d, y0 + 0.02, y1 - 0.02, 0.45, 'Pescuezo', {fondo: CREMA, tinta: tintas[(i * 2 + j) % 6]});
  }, {margenX: 0.01, margenY: 0.01});
  for (let j = 0; j < 9; j++) aviso('frente', 0.42, 0.83, 0.15 + j * 0.3, 0.38 + j * 0.3, 0.45, 'Pescuezo', {fondo: CREMA, tinta: tintas[j % 6]});
  ventana('frente', 0.9, 1.7, 0.08, 2.6, 0.5, {vidrio: 0x2c3538, marco: NEGRO, grosor: 0.1});
  ventana('frente', 1.7, 2.8, 0.08, 2.6, 0.5, {vidrio: 0x37444a, marco: NEGRO, grosor: 0.08});
  caja(1.6, 1.64, 0.9, 1.5, 0.38, 0.5, 'metal', ACERO);
  caja(4.5, 5.0, 0, 3.18, 0.35, GZ, 'concreto', PIEDRA);

  // ---------- bank ground floor, main facade ----------
  caja(9.2, 9.85, 0, 3.18, 0.75, GZ, 'concreto', PIEDRA);
  const vitrina = (a0, a1, n) => {
    ventana('frente', a0, a1, 0.18, 2.8, GZ, {vidrio: 0x46565c, marco: 0xaab0b0, grosor: 0.07, nx: n});
    caja(a0, a1, 2.32, 2.38, GZ - 0.07, GZ, 'metal', 0xaab0b0);
    pano('frente', a0 + 0.08, a1 - 0.08, 1.15, 1.6, GZ - 0.05, 'vidrio', 0x8b9a9c);
    const m = Math.floor((a1 - a0 - 0.3) / 0.28);
    for (let k = 0; k < m; k++) {
      const x = a0 + 0.2 + k * 0.28, y = 1.3 + (k % 2) * 0.12;
      pano('frente', x, x + 0.1, y, y + 0.1, GZ - 0.065, 'liso', 0xb9c3c3);
    }
    caja(a0, a1, 0.08, 0.18, GZ - 0.06, GZ, 'concreto', 0x77746e);
  };
  vitrina(5.05, 9.15, 2);
  vitrina(9.9, 14.2, 3);
  // small service panels in the last pane
  for (let k = 0; k < 2; k++) caja(12.95, 14.05, 1.0 + k * 0.75, 1.06 + k * 0.75, GZ - 0.08, GZ, 'metal', 0xc2c6c6);

  // corner entrance
  caja(15.7, 17.45, 2.72, 2.85, GZ - 0.1, GZ, 'metal', ACERO);
  ventana('frente', 15.75, 16.6, 0.05, 2.72, GZ, {vidrio: 0x7e969f, marco: ACERO});
  ventana('frente', 16.6, 17.4, 0.05, 2.72, GZ, {vidrio: 0x1d3a6b, marco: ACERO});
  caja(16.5, 16.55, 0.9, 1.5, GZ - 0.12, GZ, 'metal', 0xd8dada);
  aviso('frente', 15.95, 16.4, 1.7, 1.95, GZ - 0.05, 'Banco', {fondo: AZUL, tinta: 0xffffff});

  // ---------- right side, ground floor ----------
  ventana('der', 1.75, 4.15, 0.05, 2.65, GR, {vidrio: 0x7f99a5, marco: 0xc3c8c8, grosor: 0.09, nx: 2});
  pano('der', 1.9, 4.0, 1.15, 1.35, GR + 0.05, 'vidrio', 0xa9bcc2);
  aviso('der', 2.6, 3.2, 2.78, 3.0, GR + 0.03, 'SALIDA', {fondo: 0x1f6a45, tinta: 0xffffff});
  // stone joints
  for (const y of [0.8, 1.6, 2.4]) {
    pano('der', 4.3, 7.4, y, y + 0.02, GR + 0.01, 'liso', PIEDRA2);
    pano('der', 14.4, B, y, y + 0.02, GR + 0.01, 'liso', PIEDRA2);
    pano('frente', 14.3, 15.65, y, y + 0.02, GZ - 0.01, 'liso', PIEDRA2);
  }
  for (const z of [5.3, 6.4, 15.5]) pano('der', z, z + 0.02, 0, 3.18, GR + 0.01, 'liso', PIEDRA2);
  // large advertising window
  caja(GR, GR + 0.08, 0.3, 2.95, 7.5, 14.3, 'liso', 0xe9e9e5);
  pano('der', 7.75, 14.05, 0.6, 2.75, GR + 0.1, 'vidrio', 0xa9c4b8);
  const xm = GR + 0.12;
  const m = (a, b, c, d, col, e) => cuad([xm + e, a[1], a[0]], [xm + e, b[1], b[0]], [xm + e, c[1], c[0]], [xm + e, d[1], d[0]], 'liso', col);
  m([8.0, 2.75], [9.6, 2.75], [9.0, 2.1], [8.2, 2.3], 0xc93445, 0);
  m([10.4, 0.6], [12.9, 0.6], [13.3, 1.7], [10.9, 2.0], 0xb52638, 0);
  m([10.9, 1.0], [12.1, 0.8], [12.5, 1.6], [11.2, 1.8], 0xe0606a, 0.01);
  m([12.6, 2.1], [14.05, 1.8], [14.05, 2.75], [12.9, 2.75], 0xd24a50, 0);
  // skirting
  caja(GR, GR + 0.04, 0, 0.15, 4.2, B, 'concreto', 0x7d7063);

  // ---------- rear volume, back and party side (inferred) ----------
  ventana('der', 18.0, 20.8, 4.3, 5.5, 16.75, {vidrio: VID, marco: ACERO, nx: 2});
  ventana('der', 18.9, 19.9, 0.05, 2.3, 16.75, {vidrio: VIDOSC, marco: OSCURO});
  rejilla(0.8, 16, 4.2, 5.5, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 21.85, {vidrio: VID, marco: ACERO, nx: 2});
  }, {margenX: 0.35, margenY: 0});
  rejilla(4.0, 16, 1.2, 2.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 21.85, {vidrio: VIDOSC, marco: OSCURO, nx: 2});
  }, {margenX: 0.5, margenY: 0});
  caja(1.4, 2.6, 0, 2.3, 21.85, 21.92, 'metal', 0x5b6062);
  caja(L, 16.75, 3.15, 3.35, 21.85, 21.92, 'concreto', 0x8b8579);

  // rear roof equipment
  caja(3, 4.6, 6.2, 6.95, 18.5, 19.7, 'metal', 0xb3b6b5);
  caja(10.5, 11.7, 6.2, 6.8, 19, 20.2, 'metal', 0xa7abab);
}
