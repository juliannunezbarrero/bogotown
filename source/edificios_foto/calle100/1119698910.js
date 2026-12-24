export const medidas = { ancho: 18, fondo: 25, alto: 28.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9e5b41, LAD2 = 0x8b4e39, ROSA = 0xa9705a, CON = 0xa79d90;
  const OSC = 0x24282c, VID = 0x2b343b, CLARO = 0xa9b0ae, NEG = 0x1c1e20, GRIS = 0x74797b;
  const TOP = 16.8, ROOF = 16.3;

  // ---------- MAIN TOWER: MASSING ----------
  caja(5.7, 13.7, 0, ROOF, 0.3, 6.5, 'ladrillo', LAD);
  caja(5.8, 13.0, 0, ROOF, 6.5, 8.5, 'ladrillo', LAD2);
  caja(5.8, 13.7, 0, ROOF, 8.5, 13.5, 'ladrillo', LAD);
  caja(5.8, 13.0, 0, 15.6, 13.5, 23, 'ladrillo', LAD);
  caja(4.0, 5.8, 0, ROOF, 2.45, 7.95, 'ladrillo', LAD);
  techo(5.8, 13.6, 0.4, 13.4, ROOF + 0.02, 'concreto', 0x77736c);
  techo(5.9, 12.9, 13.6, 22.9, 15.63, 'concreto', 0x77736c);

  // parapets
  caja(13.45, 13.7, ROOF, TOP, 0.3, 6.5, 'ladrillo', LAD);
  caja(12.75, 13.0, ROOF, TOP, 6.5, 8.5, 'ladrillo', LAD2);
  caja(13.45, 13.7, ROOF, TOP, 8.5, 13.5, 'ladrillo', LAD);
  caja(5.8, 13.7, ROOF, TOP, 13.25, 13.5, 'ladrillo', LAD);
  caja(5.8, 6.05, ROOF, TOP, 7.95, 13.25, 'ladrillo', LAD);
  caja(4.0, 5.7, ROOF, TOP, 2.45, 2.7, 'ladrillo', LAD);
  caja(4.0, 4.25, ROOF, TOP, 2.7, 7.95, 'ladrillo', LAD);
  caja(4.25, 5.8, ROOF, TOP, 7.7, 7.95, 'ladrillo', LAD);
  caja(12.75, 13.0, 15.6, 16.1, 13.5, 23, 'ladrillo', LAD);
  caja(5.8, 6.05, 15.6, 16.1, 13.5, 23, 'ladrillo', LAD);
  caja(6.05, 12.75, 15.6, 16.1, 22.75, 23, 'ladrillo', LAD);

  // ---------- MAIN FACADE: brick bands in front of recessed ribbon windows ----------
  const pisos = [[6.4, 7.75, 6], [9.3, 10.65, 7], [12.1, 13.45, 7], [14.8, 16.1, 7]];
  const bandas = [[4.8, 6.4], [7.75, 9.3], [10.65, 12.1], [13.45, 14.8], [16.1, TOP]];
  for (const b of bandas) {
    caja(5.7, 13.7, b[0], b[1], 0, 0.3, 'ladrillo', LAD);
    pano('frente', 5.7, 13.7, b[0], b[0] + 0.07, -0.01, 'liso', 0x6e3f30);
  }
  pisos.forEach((f, i) => {
    caja(5.7, 5.82, f[0], f[1], 0, 0.3, 'ladrillo', LAD);
    caja(13.48, 13.7, f[0], f[1], 0, 0.3, 'ladrillo', LAD);
    ventana('frente', 5.84, 13.46, f[0], f[1], 0.27, {
      vidrio: i === 3 ? CLARO : VID, marco: i === 3 ? 0x55514c : OSC, grosor: 0.07, nx: f[2], ny: 1
    });
    caja(5.82, 13.48, f[0], f[0] + 0.05, -0.04, 0.3, 'concreto', 0xb0a698);
    // pale blinds behind some panes
    if (i < 3) {
      const w = 7.62 / f[2];
      const js = i === 0 ? [2] : i === 1 ? [1] : [4, 5];
      for (const j of js) pano('frente', 5.84 + j * w + 0.08, 5.84 + (j + 1) * w - 0.08, f[0] + 0.12, f[1] - 0.1, 0.235, 'vidrio', 0x7d868a);
    }
    // left set-back bay
    ventana('frente', 4.4, 5.2, f[0], f[1] - 0.05, 2.45, { vidrio: 0x56616a, marco: OSC });
    // right side: corner pane and small windows
    ventana('der', 0.5, 2.0, f[0], f[1], 13.7, { vidrio: i === 3 ? CLARO : VID, marco: OSC });
    if (i > 0) {
      ventana('der', 4.6, 5.8, f[0] + 0.2, f[1] - 0.1, 13.7, { vidrio: VID, marco: OSC, nx: 2 });
      ventana('der', 10.2, 11.6, f[0] + 0.2, f[1] - 0.1, 13.7, { vidrio: VID, marco: OSC, nx: 2 });
    }
    const t = Math.min(f[1], 15.4);
    ventana('der', 18.6, 20.0, f[0], t, 13.0, { vidrio: VID, marco: OSC, nx: 2 });
    // left side, rear part
    ventana('izq', 9.2, 11.0, f[0], f[1], 5.8, { vidrio: VID, marco: OSC, nx: 2 });
    ventana('izq', 12.8, 14.6, f[0], t, 5.8, { vidrio: VID, marco: OSC, nx: 2 });
    ventana('izq', 18.2, 20.0, f[0], t, 5.8, { vidrio: VID, marco: OSC, nx: 2 });
    // back
    for (let k = 0; k < 3; k++)
      ventana('fondo', 6.4 + k * 2.3, 8.0 + k * 2.3, f[0], t, 23, { vidrio: VID, marco: OSC, nx: 2 });
  });

  // ---------- RAISED GROUND FLOOR, TOSTAO SHOP ----------
  caja(5.7, 13.7, 0, 1.5, -1.2, 0.3, 'ladrillo', LAD2);
  techo(5.7, 13.7, -1.2, 0.3, 1.52, 'concreto', 0x9a9087);
  baranda('frente', 5.75, 13.65, 1.5, -1.12, { alto: 0.9, color: 0x3a3a3a, cada: 0.35 });
  caja(5.7, 6.0, 1.5, 4.8, 0, 0.3, 'ladrillo', LAD);
  caja(13.3, 13.7, 1.5, 4.8, 0, 0.3, 'ladrillo', LAD);
  caja(6.0, 7.9, 1.5, 2.3, 0.08, 0.3, 'ladrillo', LAD2);
  caja(9.3, 13.3, 1.5, 2.3, 0.08, 0.3, 'ladrillo', LAD2);
  ventana('frente', 6.0, 7.9, 2.3, 4.75, 0.27, { vidrio: VID, marco: NEG, nx: 2 });
  ventana('frente', 7.9, 9.3, 1.52, 4.75, 0.27, { vidrio: 0x353d42, marco: NEG, nx: 2 });
  ventana('frente', 9.3, 13.3, 2.3, 4.75, 0.27, { vidrio: VID, marco: NEG, nx: 3 });
  pano('frente', 8.12, 8.5, 2.5, 4.2, 0.2, 'liso', 0xc9c3b4);
  pano('frente', 11.0, 11.5, 2.7, 4.1, 0.2, 'liso', 0xb98a55);
  // corrugated light sign panel
  caja(7.3, 12.4, 5.3, 6.0, -0.14, 0, 'metal', 0xc9c9c5);
  for (let i = 0; i < 26; i++) {
    const x = 7.35 + i * 0.196;
    if (x < 8.65 || x > 10.95) pano('frente', x, x + 0.06, 5.32, 5.98, -0.15, 'metal', 0x9fa09d);
  }
  aviso('frente', 8.7, 10.95, 5.46, 5.98, -0.16, "TOSTAO'", { fondo: 0xd2d1cc, tinta: 0x1d1a18 });
  aviso('frente', 9.35, 10.3, 5.32, 5.46, -0.16, 'CAFÉ & PAN', { fondo: 0xd2d1cc, tinta: 0x4a4039 });
  // left bay entrance
  caja(4.05, 5.65, 0, 1.5, 1.5 + 0.95, 2.6, 'concreto', 0x8c8379);
  ventana('frente', 4.35, 5.25, 1.6, 4.2, 2.45, { vidrio: 0x59636a, marco: 0x3a3532 });
  pano('frente', 4.5, 5.1, 2.2, 3.8, 2.37, 'liso', 0xdedfdd);

  // ---------- GLAZED PENTHOUSE ----------
  caja(5.8, 12.6, ROOF, 18.65, 1.3, 8.2, 'liso', 0x34383b);
  caja(4.6, 5.8, ROOF, 18.65, 2.9, 7.6, 'liso', 0x34383b);
  ventana('frente', 5.8, 12.6, 16.5, 18.55, 1.3, { vidrio: 0x49555c, marco: NEG, nx: 6, ny: 2 });
  ventana('frente', 4.6, 5.8, 16.5, 18.55, 2.9, { vidrio: 0x49555c, marco: NEG, nx: 1, ny: 2 });
  ventana('der', 1.4, 8.0, 16.5, 18.55, 12.6, { vidrio: 0x49555c, marco: NEG, nx: 5, ny: 2 });
  ventana('izq', 3.0, 7.5, 16.5, 18.55, 4.6, { vidrio: 0x49555c, marco: NEG, nx: 4, ny: 2 });
  caja(5.6, 12.95, 18.65, 18.9, 0.95, 8.4, 'metal', 0x2d3033);
  caja(4.4, 5.6, 18.65, 18.9, 2.6, 7.8, 'metal', 0x2d3033);
  baranda('frente', 5.75, 13.6, TOP, 0.12, { alto: 0.8, color: NEG, vidrio: 0x50595e });
  baranda('der', 0.3, 6.4, TOP, 13.58, { alto: 0.8, color: NEG, vidrio: 0x50595e });
  // rear roof: white service volume and pergola
  caja(8.2, 11.0, ROOF, 19.0, 8.4, 10.8, 'liso', 0xd2d3d0);
  for (const x of [11.5, 13.2]) for (const z of [9.0, 13.0]) caja(x, x + 0.12, ROOF, 18.2, z, z + 0.12, 'metal', NEG);
  for (let i = 0; i < 9; i++) caja(11.3, 13.5, 18.2, 18.3, 8.9 + i * 0.52, 9.02 + i * 0.52, 'metal', NEG);
  caja(11.5, 11.62, 18.08, 18.2, 8.9, 13.2, 'metal', NEG);
  caja(13.2, 13.32, 18.08, 18.2, 8.9, 13.2, 'metal', NEG);

  // ---------- RIGHT ANNEX: garage + raised shop + terrace ----------
  caja(13.7, 18, 0, 5.6, 1.6, 16, 'ladrillo', ROSA);
  caja(13.0, 13.7, 0, 5.6, 6.5, 8.5, 'ladrillo', LAD2);
  caja(13.0, 13.7, 0, 5.6, 13.5, 16, 'ladrillo', LAD2);
  techo(13.7, 17.9, 1.6, 15.9, 5.62, 'concreto', 0x8d857b);
  caja(13.7, 18, 4.95, 6.4, 1.2, 1.6, 'concreto', 0xb07a64);
  caja(13.7, 18, 6.4, 6.48, 1.2, 1.65, 'concreto', 0xbd9a88);
  caja(17.7, 18, 5.6, 6.4, 1.6, 16, 'concreto', 0xb07a64);
  caja(13.7, 15.3, 0, 2.2, 1.2, 1.6, 'concreto', ROSA);
  caja(17.6, 18, 0, 4.95, 1.2, 1.6, 'concreto', CON);
  caja(13.7, 13.9, 2.2, 4.95, 1.2, 1.6, 'ladrillo', LAD);
  caja(13.9, 17.6, 2.2, 2.85, 1.25, 1.6, 'liso', 0x3b3c35);
  aviso('frente', 13.9, 17.6, 2.25, 2.8, 1.23, 'PARQUEADERO PÚBLICO', { fondo: 0xc5c43a, tinta: 0x23251d });
  ventana('frente', 13.9, 17.6, 2.9, 4.93, 1.55, { vidrio: VID, marco: NEG, nx: 4 });
  pano('frente', 14.98, 15.6, 3.05, 4.6, 1.47, 'liso', 0xd6b045);
  aviso('frente', 15.0, 15.58, 3.7, 4.1, 1.46, 'CAFÉ', { fondo: 0xd6b045, tinta: 0x4a2c1c });
  // garage mouth, recessed
  pano('frente', 15.3, 17.6, 0, 2.2, 1.58, 'liso', 0x17191a);
  for (let i = 0; i < 7; i++) caja(15.3, 17.6, 0.28 + i * 0.29, 0.31 + i * 0.29, 1.52, 1.6, 'metal', 0x44484a);
  // terrace room with metal roof
  caja(13.7, 17.0, 5.6, 8.1, 3.6, 8.5, 'ladrillo', LAD);
  ventana('frente', 13.9, 16.4, 5.75, 7.9, 3.6, { vidrio: VID, marco: NEG, nx: 3 });
  ventana('der', 4.4, 7.6, 6.4, 7.7, 17.0, { vidrio: VID, marco: OSC, nx: 3 });
  inclinado(13.7, 17.2, 8.1, 2.5, 8.8, 8.5, 'metal', 0x858d93);
  caja(13.7, 17.2, 8.0, 8.1, 2.5, 3.65, 'metal', 0x4b5054);
  pano('fondo', 13.7, 17.0, 8.1, 8.8, 8.5, 'metal', GRIS);
  cuad([17.0, 8.1, 2.5], [17.0, 8.1, 8.5], [17.0, 8.8, 8.5], [17.0, 8.1, 2.5], 'metal', GRIS);
  for (let i = 0; i <= 10; i++) {
    const x = 13.74 + i * 0.34;
    cuad([x, 8.11, 2.5], [x + 0.05, 8.11, 2.5], [x + 0.05, 8.83, 8.5], [x, 8.83, 8.5], 'metal', 0x5b6369);
  }
  caja(16.9, 17.02, 5.6, 8.05, 2.55, 2.67, 'metal', NEG);

  // ---------- LOW REAR VOLUMES ----------
  caja(0.15, 5.8, 0, 3.6, 16.2, 24.8, 'ladrillo', LAD2);
  techo(0.2, 5.75, 16.3, 24.7, 3.62, 'concreto', 0x817b73);
  caja(13.0, 17.0, 0, 3.8, 16, 24.8, 'ladrillo', LAD2);
  techo(13.05, 16.95, 16.1, 24.7, 3.82, 'concreto', 0x817b73);
  caja(5.8, 13.0, 0, 3.2, 23, 24.8, 'ladrillo', LAD2);
  techo(5.8, 13.0, 23, 24.7, 3.22, 'concreto', 0x817b73);
  for (let k = 0; k < 6; k++)
    ventana('fondo', 1.0 + k * 2.7, 2.6 + k * 2.7, 1.1, 2.6, 24.8, { vidrio: VID, marco: OSC, nx: 2 });
  ventana('frente', 1.2, 3.6, 1.0, 2.6, 16.2, { vidrio: VID, marco: OSC, nx: 3 });

  // ---------- BILLBOARD ON ITS MAST ----------
  const ACE = 0x25282b;
  const barra = (p, q, g) => {
    const dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2], h = Math.sqrt(dx * dx + dz * dz);
    const vert = Math.abs(dy) > h;
    const a = vert ? [g, 0, 0] : [0, g, 0];
    const b = vert ? [0, 0, g] : [-dz / h * g, 0, dx / h * g];
    for (const o of [a, b]) cuad(
      [p[0] - o[0], p[1] - o[1], p[2] - o[2]], [q[0] - o[0], q[1] - o[1], q[2] - o[2]],
      [q[0] + o[0], q[1] + o[1], q[2] + o[2]], [p[0] + o[0], p[1] + o[1], p[2] + o[2]], 'metal', ACE);
  };
  caja(13.2, 13.75, 0, 23.2, 16.0, 16.55, 'metal', ACE);
  caja(13.0, 13.3, 14.6, 14.9, 16.1, 16.45, 'metal', ACE);
  caja(13.0, 13.3, 9.0, 9.3, 16.1, 16.45, 'metal', ACE);
  // v = height fraction, u = left to right, o = distance in front of the face
  const P = (u, v, o) => [11.4 + 5.6 * u - 0.70 * o, 23.8 + 4.4 * v, 9.5 - 5.5 * u - 0.713 * o];
  const q = (u0, u1, v0, v1, o, c, m) => cuad(P(u0, v0, o), P(u1, v0, o), P(u1, v1, o), P(u0, v1, o), m || 'liso', c);
  // cabinet
  q(0, 1, 0, 1, 0, 0x1b1d1f);
  q(0, 1, 0, 1, -0.25, 0x33373a, 'metal');
  cuad(P(0, 0, 0), P(0, 0, -0.25), P(0, 1, -0.25), P(0, 1, 0), 'metal', ACE);
  cuad(P(1, 0, 0), P(1, 0, -0.25), P(1, 1, -0.25), P(1, 1, 0), 'metal', ACE);
  cuad(P(0, 1, 0), P(1, 1, 0), P(1, 1, -0.25), P(0, 1, -0.25), 'metal', ACE);
  cuad(P(0, 0, 0), P(1, 0, 0), P(1, 0, -0.25), P(0, 0, -0.25), 'metal', ACE);
  // artwork
  q(0.012, 0.988, 0.02, 0.98, 0.03, 0x4fc4bd);
  const disco = (cu, cv, ru, rv, o, c) => {
    const n = 8, pt = k => P(cu + ru * Math.cos(k * Math.PI / n), cv + rv * Math.sin(k * Math.PI / n), o);
    for (let k = 0; k < 2 * n; k += 2) cuad(P(cu, cv, o), pt(k), pt(k + 1), pt(k + 2), 'liso', c);
  };
  disco(0.82, 0.62, 0.16, 0.33, 0.05, 0x9fcfd6);
  disco(0.82, 0.62, 0.09, 0.19, 0.07, 0x4fc4bd);
  // portrait
  disco(0.25, 0.58, 0.115, 0.32, 0.06, 0xb98652);
  cuad(P(0.09, 0.08, 0.06), P(0.42, 0.08, 0.06), P(0.36, 0.6, 0.06), P(0.14, 0.6, 0.06), 'liso', 0xb07c4a);
  cuad(P(0.06, 0.02, 0.08), P(0.44, 0.02, 0.08), P(0.35, 0.2, 0.08), P(0.15, 0.2, 0.08), 'liso', 0x211f22);
  q(0.21, 0.3, 0.16, 0.4, 0.09, 0xd19c7d);
  disco(0.255, 0.53, 0.073, 0.23, 0.10, 0xe2b195);
  q(0.205, 0.238, 0.57, 0.595, 0.12, 0x4b3428);
  q(0.272, 0.305, 0.57, 0.595, 0.12, 0x4b3428);
  q(0.226, 0.286, 0.405, 0.435, 0.12, 0xf3e6df);
  // black name band with letter-like strokes
  cuad(P(0.47, 0.5, 0.09), P(0.96, 0.5, 0.09), P(0.96, 0.75, 0.09), P(0.54, 0.75, 0.09), 'liso', 0x17191c);
  for (let i = 0; i < 13; i++) {
    if (i !== 6) q(0.57 + i * 0.028, 0.59 + i * 0.028, 0.645, 0.71, 0.11, 0xf0f0ee);
    if (i !== 5) q(0.59 + i * 0.024, 0.605 + i * 0.024, 0.54, 0.6, 0.11, 0xc9cccc);
  }
  // QR and contact lines
  q(0.44, 0.535, 0.24, 0.45, 0.09, 0xe8efee);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++)
    if ((i * 3 + j * 5 + i * j) % 3 !== 1) q(0.446 + i * 0.017, 0.46 + i * 0.017, 0.255 + j * 0.038, 0.287 + j * 0.038, 0.11, 0x1b2326);
  q(0.56, 0.70, 0.41, 0.45, 0.09, 0x20484a);
  q(0.60, 0.93, 0.33, 0.375, 0.09, 0x20484a);
  q(0.60, 0.84, 0.24, 0.285, 0.09, 0x20484a);
  q(0.56, 0.585, 0.33, 0.38, 0.09, 0x17191c);
  q(0.56, 0.585, 0.235, 0.29, 0.09, 0x17191c);
  // rear lattice
  for (let i = 0; i <= 6; i++) {
    const u = i / 6;
    barra(P(u, 0, -0.7), P(u, 0.98, -0.7), 0.04);
    for (const v of [0.01, 0.33, 0.66, 0.97]) barra(P(u, v, -0.2), P(u, v, -0.72), 0.03);
    if (i < 6) barra(P(u, i % 2 ? 0.97 : 0.01, -0.7), P(u + 1 / 6, i % 2 ? 0.01 : 0.97, -0.7), 0.03);
  }
  for (const v of [0.01, 0.33, 0.66, 0.97]) barra(P(0, v, -0.7), P(1, v, -0.7), 0.04);
  // service catwalk under the screen
  cuad(P(0, 0, 0.7), P(1, 0, 0.7), P(1, 0, -0.7), P(0, 0, -0.7), 'metal', 0x3a3e41);
  barra(P(0, 0, 0.7), P(1, 0, 0.7), 0.07);
  barra(P(0, 0, -0.7), P(1, 0, -0.7), 0.07);
  // sloping lattice arm, from the mast to the screen
  const E = P(0.5, 0, 0);
  const L = (s, t, up) => [13.47 + (E[0] - 13.47) * t + s * 0.4, (up ? 22.8 : 21.7) + (up ? 1.0 : 1.6) * t, 16.25 + (E[2] - 16.25) * t];
  for (const s of [-1, 1]) {
    barra(L(s, 0, true), L(s, 1, true), 0.09);
    barra(L(s, 0, false), L(s, 1, false), 0.09);
    for (let i = 0; i < 7; i++) {
      barra(L(s, i / 7, false), L(s, i / 7, true), 0.04);
      barra(L(s, i / 7, i % 2 === 0), L(s, (i + 1) / 7, i % 2 !== 0), 0.04);
    }
    barra(L(s, 1, false), L(s, 1, true), 0.06);
  }
  for (let i = 0; i <= 7; i++) {
    barra(L(-1, i / 7, true), L(1, i / 7, true), 0.04);
    barra(L(-1, i / 7, false), L(1, i / 7, false), 0.04);
  }
  // diagonal strut
  barra([13.47, 17.5, 16.25], L(0, 0.55, false), 0.08);
  barra(L(-1, 0.55, false), L(1, 0.55, false), 0.06);
}
