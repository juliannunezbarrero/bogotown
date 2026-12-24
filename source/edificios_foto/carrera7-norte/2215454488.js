export const medidas = { ancho: 8, fondo: 22, alto: 12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0x967d72, PIEDRA2 = 0xa8978d, PERSIANA = 0x736856, PERSIANA2 = 0x5d5344;
  const BLANCO = 0xe6e5e0, VIDRIO = 0x59636b, LADR = 0xa9654a, OSCURO = 0x2b2c2d;
  const F = 0.2;

  // ---------- GROUND FLOOR: core and front wall with recessed openings ----------
  caja(0.3, 8, 0, 4.5, 0.45, 4.7, 'ladrillo', PIEDRA);
  cuad([0.03,0,0.45],[0.3,0,4.7],[0.3,4.5,4.7],[0.03,4.5,0.45], 'ladrillo', PIEDRA);
  caja(0.03, 0.7, 0, 4.5, F, 0.46, 'ladrillo', PIEDRA);
  caja(2.8, 4.6, 0, 4.5, F, 0.46, 'ladrillo', PIEDRA);
  caja(6.3, 6.65, 0, 4.5, F, 0.46, 'ladrillo', PIEDRA);
  caja(7.7, 8, 0, 4.5, F, 0.46, 'ladrillo', PIEDRA);
  caja(0.7, 2.8, 3.3, 4.5, F, 0.46, 'ladrillo', PIEDRA);
  caja(4.6, 6.3, 3.25, 4.5, F, 0.46, 'ladrillo', PIEDRA);
  caja(6.65, 7.7, 3.05, 4.5, F, 0.46, 'ladrillo', PIEDRA);
  caja(0.7, 2.8, 0, 0.7, F, 0.46, 'concreto', 0x77706a);
  caja(4.6, 6.3, 0, 0.6, F, 0.46, 'ladrillo', PIEDRA);
  caja(6.65, 7.7, 0, 0.5, F, 0.46, 'concreto', 0x77706a);

  // Multicoloured stone-effect tiles
  const tonos = [0xbcaca0, 0x6b5650, 0xa88d82, 0x7d6864, 0xc4b5a6, 0x84604f];
  const hash = (i, j) => (i * 73 + j * 151 + i * j * 37 + i * i * 11 + j * j * 17) % 101;
  const losetas = (x0, x1, y0, y1, p, w, h, umbral, huecos) => {
    const ny = Math.floor((y1 - y0) / h), nx = Math.floor((x1 - x0) / w);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const k = hash(i + 1, j + 1);
      if (k >= umbral) continue;
      const a = x0 + i * w + (j % 2) * w * 0.5, b = a + w - 0.015;
      const c = y0 + j * h, d = c + h - 0.012;
      if (b > x1) continue;
      let libre = true;
      for (const q of huecos) if (b > q[0] && a < q[1] && d > q[2] && c < q[3]) libre = false;
      if (libre) pano('frente', a, b, c, d, p, 'ladrillo', tonos[k % 6]);
    }
  };
  losetas(0.04, 7.99, 0.02, 4.48, F - 0.008, 0.29, 0.11, 58, [
    [0.6, 2.9, 0, 3.4], [4.5, 6.4, 0.55, 3.35], [6.6, 7.75, 0, 3.15],
    [1.7, 5.85, 3.33, 4.05], [3.2, 3.95, 3.7, 4.5], [0, 3.1, 0, 0.7], [6.3, 8, 0, 0.5]
  ]);

  // Roller shutters
  const persiana = (x0, x1, y0, y1, dintel) => {
    pano('frente', x0, x1, y0, y1, 0.42, 'metal', PERSIANA2);
    const n = Math.round((y1 - dintel - y0) / 0.1), h = (y1 - dintel - y0) / n;
    for (let i = 0; i < n; i++)
      caja(x0 + 0.05, x1 - 0.05, y0 + i * h + 0.015, y0 + (i + 1) * h - 0.012, 0.385, 0.43, 'metal', PERSIANA);
    caja(x0, x1, y1 - dintel, y1, 0.3, 0.43, 'metal', 0x81745f);
    caja(x0, x0 + 0.06, y0, y1, 0.24, 0.43, 'metal', 0x81745f);
    caja(x1 - 0.06, x1, y0, y1, 0.24, 0.43, 'metal', 0x81745f);
  };
  persiana(0.7, 2.8, 0.7, 3.3, 0.26);
  caja(1.65, 1.95, 0.78, 0.98, 0.36, 0.4, 'metal', 0x827761);
  persiana(4.6, 6.3, 0.6, 3.25, 0.34);
  for (let i = 0; i < 20; i++)
    caja(4.68 + i * 0.079, 4.71 + i * 0.079, 2.94, 3.22, 0.28, 0.31, 'metal', 0x958870);

  // Entrance door with metal grille
  pano('frente', 6.65, 7.7, 0.5, 3.05, 0.43, 'metal', 0x4b4036);
  pano('frente', 6.75, 7.6, 1.55, 2.95, 0.42, 'vidrio', 0x4b4d49);
  for (let i = 0; i <= 9; i++)
    caja(6.66 + i * 0.111, 6.69 + i * 0.111, 0.5, 3.05, 0.35, 0.43, 'metal', 0x938268);
  for (const y of [0.5, 1.05, 1.55, 2.1, 2.55, 3.0])
    caja(6.65, 7.7, y, y + 0.045, 0.34, 0.43, 'metal', 0x938268);
  caja(7.12, 7.22, 0.5, 3.05, 0.33, 0.43, 'metal', 0x857459);
  caja(7.78, 7.9, 1.75, 2.0, 0.15, F, 'metal', 0x4c4c4a);
  caja(7.78, 7.9, 2.15, 2.35, 0.15, F, 'metal', 0x4c4c4a);
  // Door canopy
  inclinado(6.5, 8, 3.14, -0.65, 3.4, F, 'metal', 0xb9bab5);
  caja(6.5, 8, 3.09, 3.15, -0.67, -0.63, 'metal', 0xd0d0ca);
  for (const x of [6.5, 7.96])
    cuad([x,3.08,-0.65],[x,3.16,-0.65],[x,3.4,F],[x,3.3,F], 'metal', 0x8f908c);

  // Steps with red and white tiled edging
  const gradas = (x0, x1, h) => {
    caja(x0, x1, 0, h / 2, -0.75, F, 'concreto', 0x716b65);
    caja(x0, x1, h / 2, h, -0.35, F, 'concreto', 0x7a736c);
    const n = Math.round((x1 - x0) / 0.3), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const c = i % 2 ? 0xaaa198 : 0x9b5145;
      pano('frente', x0 + i * w, x0 + (i + 1) * w, h / 2 - 0.08, h / 2, -0.76, 'liso', c);
      pano('frente', x0 + i * w, x0 + (i + 1) * w, h - 0.08, h, -0.36, 'liso', c);
    }
  };
  gradas(0.05, 3.05, 0.7);
  gradas(6.4, 7.98, 0.5);

  // ---------- SIGN AND EAGLE LOGO ----------
  aviso('frente', 1.75, 3.24, 3.72, 4.02, 0.17, 'TEAM', {fondo: PIEDRA, tinta: 0x213d30});
  aviso('frente', 3.92, 5.8, 3.72, 4.02, 0.17, 'SECURITY', {fondo: PIEDRA, tinta: 0x213d30});
  aviso('frente', 1.8, 5.4, 3.53, 3.69, 0.17, 'INGENIERIA & CONTROL', {fondo: PIEDRA, tinta: 0x33291f});
  aviso('frente', 2.3, 5.1, 3.35, 3.51, 0.17, 'Alarmas - cctv - Redes - Automatizacion', {fondo: PIEDRA, tinta: 0x26382b});
  const disco = (cx, cy, rx, ry, z, mat, col) => {
    const P = t => [cx + rx * Math.cos(t), cy + ry * Math.sin(t), z];
    const s = Math.PI / 8;
    for (let i = 0; i < 8; i++)
      cuad([cx, cy, z], P(2 * i * s), P((2 * i + 1) * s), P((2 * i + 2) * s), mat, col);
  };
  disco(3.58, 4.12, 0.34, 0.36, 0.175, 'liso', 0x35463e);
  disco(3.58, 4.12, 0.3, 0.32, 0.16, 'liso', 0x171b1b);
  const EZ = 0.145;
  cuad([3.42,4.28,EZ],[3.55,4.41,EZ],[3.7,4.36,EZ],[3.74,4.2,EZ], 'liso', 0xe2e4e2);
  cuad([3.42,4.28,EZ],[3.74,4.2,EZ],[3.79,3.95,EZ],[3.45,4.08,EZ], 'liso', 0xd2d5d4);
  cuad([3.45,4.08,EZ],[3.79,3.95,EZ],[3.68,3.84,EZ],[3.56,3.74,EZ], 'liso', 0xc0c4c3);
  cuad([3.42,4.29,EZ],[3.33,4.23,EZ],[3.34,4.12,EZ],[3.44,4.18,EZ], 'liso', 0x9da19d);
  cuad([3.43,4.25,EZ-0.01],[3.52,4.29,EZ-0.01],[3.54,4.26,EZ-0.01],[3.45,4.22,EZ-0.01], 'liso', 0x1b1d1d);
  for (let i = 0; i < 4; i++)
    cuad([3.52+i*0.06,4.16-i*0.02,EZ-0.01],[3.54+i*0.06,4.16-i*0.02,EZ-0.01],[3.6+i*0.045,3.88,EZ-0.01],[3.585+i*0.045,3.88,EZ-0.01], 'liso', 0x6c7472);

  // ---------- CORRUGATED LOW ROOF ----------
  const N = 38, zA = -0.3, zB = 4.7;
  const xl = (u, izq) => izq + (8 - izq) * u;
  for (let i = 0; i < N * 2; i++) {
    const u0 = i / (2 * N), u1 = (i + 1) / (2 * N);
    const h0 = i % 2 ? 0.075 : 0, h1 = i % 2 ? 0 : 0.075;
    cuad([xl(u0,0.02),4.47+h0,zA],[xl(u1,0.02),4.47+h1,zA],[xl(u1,0.3),4.9+h1,zB],[xl(u0,0.3),4.9+h0,zB], 'concreto', i % 2 ? 0x6b655e : 0x7d766e);
  }
  caja(0.03, 8, 4.4, 4.5, 0.08, F, 'concreto', 0x4d4640);
  cuad([8,4.4,F],[8,4.4,4.7],[8,4.92,4.7],[8,4.53,F], 'ladrillo', PIEDRA);
  cuad([0.03,4.4,F],[0.3,4.4,4.7],[0.3,4.92,4.7],[0.03,4.53,F], 'ladrillo', PIEDRA);

  // ---------- SET-BACK UPPER STOREYS ----------
  caja(1.0, 6.4, 0, 9.3, 4.7, 16, 'ladrillo', PIEDRA2);
  caja(0.3, 1.0, 0, 7.1, 4.7, 4.8, 'ladrillo', PIEDRA2);
  caja(0.3, 6.4, 7.1, 9.3, 4.55, 4.8, 'ladrillo', PIEDRA2);
  cuad([0.3,0,4.8],[1.0,0,16],[1.0,9.3,16],[0.3,9.3,4.8], 'ladrillo', 0x9b7565);
  cuad([0.3,9.3,4.8],[1.01,9.3,4.8],[1.01,9.3,16],[1.0,9.3,16], 'concreto', 0x8b8780);
  techo(1.0, 6.4, 4.8, 16, 9.305, 'concreto', 0x8b8780);
  caja(0.3, 6.4, 7.06, 7.12, 4.52, 4.7, 'concreto', 0x7d706a);
  caja(0.3, 6.4, 9.27, 9.34, 4.52, 4.8, 'concreto', 0x9b9088);

  const tonosHuecos3 = [[0.5, 2.85, 7.85, 9.2], [3.35, 5.65, 7.85, 9.2], [2.8, 3.1, 7.4, 7.7]];
  losetas(0.31, 6.38, 7.13, 9.26, 4.542, 0.3, 0.12, 46, tonosHuecos3);
  losetas(0.31, 6.38, 4.95, 7.04, 4.692, 0.3, 0.12, 46, [[0.7, 2.7, 5.3, 6.9], [3.6, 5.45, 5.3, 6.9]]);

  // Third storey: wide windows, narrow side panes and small lower row
  const ventanal = (x0, x1) => {
    const y0 = 7.92, y1 = 9.12, p = 4.55, w = x1 - x0;
    ventana('frente', x0, x1, y0, y1, p, {vidrio: VIDRIO, marco: BLANCO, grosor: 0.07, saliente: 0.07});
    for (const t of [0.15, 0.5, 0.84])
      caja(x0 + w * t - 0.025, x0 + w * t + 0.025, y0, y1, p - 0.06, p, 'metal', BLANCO);
    caja(x0, x1, y0 + 0.3, y0 + 0.35, p - 0.06, p, 'metal', BLANCO);
    for (const t of [0.325, 0.67])
      caja(x0 + w * t - 0.018, x0 + w * t + 0.018, y0, y0 + 0.3, p - 0.05, p, 'metal', BLANCO);
    pano('frente', x0 + w * 0.17, x0 + w * 0.82, y1 - 0.24, y1 - 0.07, p - 0.035, 'liso', 0xa7a7a1);
    caja(x0 - 0.04, x1 + 0.04, y0 - 0.06, y0, p - 0.09, p, 'concreto', 0xb0a59c);
  };
  ventanal(0.6, 2.6);
  ventanal(3.45, 5.55);
  // Open sash of the left window
  cuad([2.6,8.27,4.5],[2.76,8.27,4.15],[2.76,9.1,4.15],[2.6,9.1,4.5], 'metal', BLANCO);
  cuad([2.605,8.33,4.46],[2.74,8.33,4.18],[2.74,9.04,4.18],[2.605,9.04,4.46], 'vidrio', VIDRIO);
  // Small vent
  caja(2.86, 3.04, 7.48, 7.63, 4.52, 4.55, 'liso', 0x2c2826);

  // Second storey: windows with white security grilles
  const enrejada = (x0, x1, negra) => {
    const y0 = 5.4, y1 = 6.8, p = 4.7, w = x1 - x0;
    ventana('frente', x0, x1, y0, y1, p, {vidrio: 0x50575b, marco: BLANCO, grosor: 0.06, saliente: 0.06});
    pano('frente', x0 + w * 0.3, x0 + w * 0.7, y0 + 0.06, y1 - 0.06, p - 0.03, 'liso', 0xa4a39d);
    for (let i = 1; i < 8; i++)
      caja(x0 + w * i / 8 - 0.018, x0 + w * i / 8 + 0.018, y0, y1, p - 0.1, p - 0.02, 'metal', BLANCO);
    for (const y of [5.75, 6.12, 6.48])
      caja(x0, x1, y, y + 0.035, p - 0.1, p - 0.02, 'metal', BLANCO);
    if (negra) for (const t of [0.0625, 0.3125, 0.6875, 0.9375]) for (let k = 0; k < 4; k++) {
      const cx = x0 + w * t, cy = 5.58 + k * 0.35;
      cuad([cx-0.07,cy,p-0.11],[cx,cy+0.14,p-0.11],[cx+0.07,cy,p-0.11],[cx,cy+0.09,p-0.11], 'metal', 0x222222);
    }
    caja(x0 - 0.04, x1 + 0.04, y0 - 0.06, y0, p - 0.1, p, 'concreto', 0xb0a59c);
  };
  enrejada(0.8, 2.55, true);
  enrejada(3.75, 5.3, false);

  // Downpipe at the right edge
  caja(6.31, 6.38, 4.9, 9.2, 4.48, 4.7, 'metal', 0x8b8984);

  // ---------- RIGHT SIDE: low white volume and shed roof ----------
  caja(6.4, 8, 0, 4.92, 4.7, 6.2, 'concreto', 0x85807a);
  caja(6.4, 8, 0, 6.7, 6.2, 16, 'liso', 0xd9d8d2);
  techo(6.4, 8, 6.2, 16, 6.71, 'concreto', 0x96928b);
  caja(6.4, 8, 6.62, 6.78, 6.15, 6.3, 'concreto', 0xbab7af);
  ventana('frente', 7.1, 7.7, 5.5, 6.2, 6.2, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  for (const z of [6.35, 9.3]) caja(7.88, 7.96, 6.7, 7.75, z, z + 0.08, 'metal', 0x55504b);
  inclinado(6.4, 8, 7.72, 6.0, 8.0, 9.5, 'metal', 0x5c5b58);
  caja(6.4, 8, 7.66, 7.73, 5.98, 6.05, 'metal', 0x494846);
  caja(6.4, 8, 6.7, 7.95, 9.4, 9.5, 'ladrillo', LADR);
  // Satellite dish
  caja(6.73, 6.78, 5.55, 5.6, 5.88, 6.2, 'metal', 0x777777);
  disco(6.76, 5.6, 0.27, 0.29, 5.88, 'metal', 0x65747f);

  // ---------- ROOF TERRACE ----------
  baranda('frente', 0.7, 6.3, 9.3, 7.5, {alto: 0.85, color: OSCURO, cada: 0.16});
  baranda('der', 7.5, 12, 9.3, 6.3, {alto: 0.85, color: OSCURO, cada: 0.2});
  for (const x of [0.85, 3.7]) caja(x, x + 0.08, 9.3, 11.1, 8.1, 8.18, 'metal', OSCURO);
  inclinado(0.75, 3.9, 11.05, 7.9, 11.35, 12.05, 'metal', 0x383838);
  caja(0.75, 3.9, 10.97, 11.07, 7.9, 7.98, 'metal', OSCURO);
  caja(1.0, 6.4, 9.3, 11.8, 12, 16, 'ladrillo', LADR);
  caja(1.0, 6.4, 11.8, 11.92, 11.8, 16, 'concreto', 0x716e69);
  ventana('frente', 4.2, 6.0, 10.35, 11.5, 12, {vidrio: VIDRIO, marco: BLANCO, nx: 4, ny: 2});
  pano('frente', 1.6, 2.5, 9.3, 11.2, 11.98, 'metal', 0x4a4541);
  ventana('der', 13, 14.6, 10.3, 11.3, 6.4, {vidrio: VIDRIO, marco: BLANCO, nx: 2});

  // ---------- REAR VOLUME AND BACK FACADE ----------
  caja(1.3, 8, 0, 6.9, 16, 21.6, 'ladrillo', LADR);
  techo(1.3, 8, 16, 21.6, 6.91, 'concreto', 0x8e8a83);
  caja(1.3, 8, 6.9, 7.2, 21.45, 21.6, 'ladrillo', LADR);
  caja(7.85, 8, 6.9, 7.2, 16, 21.45, 'ladrillo', LADR);
  caja(1.3, 1.45, 6.9, 7.2, 16, 21.45, 'ladrillo', LADR);
  rejilla(1.7, 7.6, 4.6, 6.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 21.6, {vidrio: VIDRIO, marco: BLANCO, nx: 3});
  }, {margenX: 0.3, margenY: 0.15});
  ventana('fondo', 4.2, 6.8, 1.2, 2.5, 21.6, {vidrio: VIDRIO, marco: BLANCO, nx: 3});
  pano('fondo', 2.1, 3.1, 0, 2.3, 21.62, 'metal', 0x5b5650);
  caja(1.3, 8, 3.7, 3.85, 21.55, 21.63, 'concreto', 0x918b83);
  ventana('fondo', 1.7, 3.3, 7.8, 8.9, 16, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  ventana('fondo', 4.2, 5.8, 7.8, 8.9, 16, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  ventana('der', 10.5, 12.2, 7.9, 9.0, 6.4, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
}
