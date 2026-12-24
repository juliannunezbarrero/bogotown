export const medidas = { ancho: 18.6, fondo: 25.5, alto: 5.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x8f5443, BRICK2 = 0x7a4639, TEJA = 0x7b4a3a, ALERO = 0x3d2c25;
  const MADERA = 0x6e4a38, VERDE = 0x4a5236, MARCO = 0x3a2c24, VID = 0x5f7480;
  const AZUL = 0x1d3a78, AMAR = 0xe6dc3c, REJA = 0x35504a, CONC = 0xa39c90;

  // ---------- Volumes ----------
  caja(0.5, 10.9, 0, 2.95, 0.9, 22.2, 'ladrillo', BRICK);
  caja(10.9, 12.9, 0, 2.95, 5.7, 22.2, 'ladrillo', BRICK);
  caja(12.9, 18.0, 0, 2.95, 5.7, 25.0, 'ladrillo', BRICK);

  // concrete plinths
  caja(0.45, 10.95, 0, 0.25, 0.85, 22.25, 'concreto', CONC);
  caja(12.85, 18.05, 0, 0.25, 5.65, 25.05, 'concreto', CONC);
  caja(10.9, 12.9, 0, 0.25, 5.65, 22.25, 'concreto', CONC);

  // ---------- Tiled hip roofs with dark eaves ----------
  function cubierta(x0, x1, z0, z1, y0, y1){
    const xm = (x0 + x1) / 2, d = (x1 - x0) / 2, zm0 = z0 + d, zm1 = z1 - d;
    caja(x0, x1, y0 - 0.17, y0, z0, z1, 'liso', ALERO);
    cuad([x0, y0, z0], [x0, y0, z1], [xm, y1, zm1], [xm, y1, zm0], 'ladrillo', TEJA);
    cuad([x1, y0, z1], [x1, y0, z0], [xm, y1, zm0], [xm, y1, zm1], 'ladrillo', TEJA);
    cuad([x0, y0, z0], [xm, y0, z0], [x1, y0, z0], [xm, y1, zm0], 'ladrillo', TEJA);
    cuad([x1, y0, z1], [xm, y0, z1], [x0, y0, z1], [xm, y1, zm1], 'ladrillo', TEJA);
    caja(xm - 0.12, xm + 0.12, y1 - 0.12, y1 + 0.06, zm0, zm1, 'ladrillo', BRICK2);
  }
  cubierta(0.05, 11.25, 0.4, 22.6, 3.08, 5.1);
  cubierta(12.45, 18.4, 5.2, 25.4, 3.08, 4.6);
  caja(11.2, 12.5, 2.9, 3.05, 5.3, 22.5, 'concreto', 0x77706a);

  // ---------- Main facade ----------
  rejilla(0.8, 7.4, 1.5, 2.65, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.9, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.15, margenY: 0});
  // entrance
  ventana('frente', 8.0, 10.3, 0.25, 2.65, 0.9, {vidrio: VID, marco: MARCO, nx: 3, grosor: 0.1});
  caja(7.8, 10.5, 0, 0.15, 0.4, 0.95, 'concreto', CONC);

  // set-back right wing
  ventana('frente', 11.3, 12.6, 0.25, 2.55, 5.7, {vidrio: VID, marco: MARCO, nx: 2});
  rejilla(13.1, 17.8, 1.0, 2.6, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 5.7, {vidrio: VID, marco: MARCO, nx: 2});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.1, y0, 5.6, 5.72, 'concreto', CONC);
  }, {margenX: 0.3, margenY: 0});

  // ---------- Ivy-covered front wall ----------
  caja(0.0, 7.5, 0, 1.4, 0.2, 0.92, 'ladrillo', BRICK2);
  const verdes = [0x4a5236, 0x565a3a, 0x3f4a30, 0x5d5140];
  for (let i = 0; i < 15; i++){
    const h = 1.42 + ((i * 7) % 5) * 0.03, s = ((i * 3) % 4) * 0.03;
    caja(i * 0.5, i * 0.5 + 0.5, 0, h, 0.02 + s, 0.8, 'concreto', verdes[(i * 5 + (i >> 2)) % 4]);
    caja(i * 0.5 + 0.05, i * 0.5 + 0.45, h - 0.02, h + 0.06, 0.15, 0.7, 'concreto', 0x74604a);
  }
  // brick pier closing the wall, ivy on the corner
  caja(7.5, 7.8, 0, 1.7, 0.15, 0.92, 'ladrillo', BRICK);
  caja(7.45, 7.85, 1.7, 1.78, 0.1, 0.95, 'concreto', CONC);
  caja(10.5, 10.95, 0, 1.6, 0.6, 0.92, 'concreto', VERDE);

  // ---------- MultiParque sign on its steel frame ----------
  const s0 = 1.4, s1 = 5.4;
  for (const x of [s0 - 0.15, s1 + 0.07])
    caja(x, x + 0.08, 0, 5.65, 0.0, 0.1, 'metal', REJA);
  for (const y of [2.05, 5.57])
    caja(s0 - 0.15, s1 + 0.15, y, y + 0.08, 0.0, 0.1, 'metal', REJA);
  // braces to the facade
  for (const x of [s0 - 0.15, s1 + 0.07])
    caja(x, x + 0.08, 2.05, 2.13, 0.05, 0.95, 'metal', REJA);
  // wooden boards
  for (let i = 0; i < 10; i++)
    caja(s0 + i * 0.4, s0 + (i + 1) * 0.4, 2.13, 5.5 - (i % 2) * 0.04, 0.02, 0.09,
      'liso', [MADERA, 0x7b5542, 0x60402f][i % 3]);
  caja(s0, s1, 5.4, 5.58, 0.03, 0.08, 'liso', MADERA);
  // painted leaves in the upper corners
  for (const r of [[1.4, 2.35, 4.95, 5.5], [1.4, 1.95, 4.6, 4.95], [4.45, 5.4, 4.95, 5.5], [4.75, 5.4, 4.3, 4.95]])
    pano('frente', r[0], r[1], r[2], r[3], 0.005, 'liso', 0x66804a);
  // blue shield
  caja(2.35, 4.45, 3.45, 5.55, -0.04, 0.03, 'liso', AZUL);
  cuad([2.35, 3.45, -0.04], [4.45, 3.45, -0.04], [3.95, 3.08, -0.04], [2.85, 3.08, -0.04], 'liso', AZUL);
  cuad([2.35, 3.45, 0.02], [4.45, 3.45, 0.02], [3.95, 3.08, 0.02], [2.85, 3.08, 0.02], 'liso', AZUL);
  // three dots of the logo
  function punto(cx, cy, r, color){
    const k = r * 0.414, z = -0.055;
    cuad([cx - k, cy - r, z], [cx + k, cy - r, z], [cx + r, cy - k, z], [cx - r, cy - k, z], 'liso', color);
    cuad([cx - r, cy - k, z], [cx + r, cy - k, z], [cx + r, cy + k, z], [cx - r, cy + k, z], 'liso', color);
    cuad([cx - r, cy + k, z], [cx + r, cy + k, z], [cx + k, cy + r, z], [cx - k, cy + r, z], 'liso', color);
  }
  punto(2.92, 4.98, 0.25, AMAR);
  punto(3.4, 5.13, 0.25, AMAR);
  punto(3.88, 4.98, 0.25, 0x3f7fc4);
  aviso('frente', 2.5, 4.3, 4.1, 4.66, -0.055, 'MultiParque', {fondo: AZUL, tinta: 0xffffff});
  // smile
  const sm = [[2.7, 3.98], [3.0, 3.77], [3.4, 3.68], [3.8, 3.77], [4.1, 3.98]];
  for (let i = 0; i < 4; i++){
    const a = sm[i], b = sm[i + 1];
    const ga = i === 0 ? 0.03 : 0.12, gb = i === 3 ? 0.03 : 0.12;
    cuad([a[0], a[1] - ga, -0.055], [b[0], b[1] - gb, -0.055], [b[0], b[1], -0.055], [a[0], a[1], -0.055], 'liso', AMAR);
  }
  aviso('frente', 2.75, 4.05, 3.3, 3.5, -0.055, 'DIVERSIÓN PARA TODOS', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 1.9, 4.9, 2.3, 2.95, -0.01, 'ENTRADA', {fondo: MADERA, tinta: AMAR});
  // fixing bolts
  for (const x of [1.55, 5.13]) for (const y of [2.3, 3.4])
    caja(x, x + 0.12, y, y + 0.12, -0.02, 0.04, 'metal', 0x8a8580);

  // ---------- Left side ----------
  rejilla(2.0, 21.4, 1.1, 2.5, 6, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.5, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.75, margenY: 0});

  // ---------- Right side ----------
  ventana('der', 1.8, 4.4, 1.1, 2.6, 10.9, {vidrio: VID, marco: MARCO, nx: 3});
  rejilla(6.3, 24.4, 1.1, 2.5, 6, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 18.0, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.7, margenY: 0});

  // ---------- Back ----------
  rejilla(1.0, 10.4, 1.1, 2.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 22.2, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.45, margenY: 0});
  pano('fondo', 11.4, 12.4, 0.25, 2.4, 22.23, 'metal', 0x4a3a30);
  rejilla(13.1, 17.8, 1.1, 2.5, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 25.0, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.4, margenY: 0});
}
