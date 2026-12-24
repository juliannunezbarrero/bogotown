export const medidas = { ancho: 10.9, fondo: 26.6, alto: 12.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb5694f, LAD2 = 0x9c5540, CRUDO = 0xc08263, CON = 0xa3937c, CON2 = 0x8d8272;
  const VID = 0x2c3136, MAR = 0x2e2622, AZUL = 0x2f86b8, GRIS = 0x8a8780;
  const X0 = 0.35, X1 = 10.3, ZB = 17, R = 9.7;

  // ---------- massing ----------
  caja(X0, X1, 0, 4.1, 0.6, ZB, 'ladrillo', LAD);
  caja(X0, X1, 4.1, R, 0, ZB, 'ladrillo', LAD);
  caja(X0, X1, 0, 6.9, ZB, 23.8, 'ladrillo', CRUDO);
  caja(3.7, X1, 0, 6.9, 23.8, 26.4, 'ladrillo', CRUDO);
  techo(X0, X1, 0.25, ZB, R + 0.02, 'concreto', GRIS);
  techo(X0, X1, ZB, 23.8, 6.92, 'concreto', GRIS);
  techo(3.7, X1, 23.8, 26.4, 6.92, 'concreto', GRIS);

  // ---------- stepped front parapet ----------
  const pasos = [[X0, 1.35, 10.05], [1.35, 3.4, 10.55], [3.4, 7.25, 11.0], [7.25, 9.3, 10.55], [9.3, X1, 10.05]];
  for (const [a, b, h] of pasos) {
    caja(a, b, R, h - 0.1, 0, 0.25, 'ladrillo', LAD);
    caja(a, b, h - 0.1, h, -0.06, 0.29, 'ladrillo', LAD2);
  }
  // low side and rear parapets
  caja(X0, X0 + 0.15, R, 9.95, 0.25, ZB, 'concreto', CON2);
  caja(X1 - 0.15, X1, R, 9.95, 0.25, ZB, 'concreto', CON2);
  caja(X0, X1, R, 9.95, ZB - 0.15, ZB, 'concreto', CON2);

  // ---------- third floor ----------
  caja(X0, X1, 6.98, 7.42, -0.06, 0.02, 'concreto', CON);
  caja(X0, X1, 9.42, 9.64, -0.05, 0.02, 'concreto', CON);
  caja(X0, X0 + 0.2, 7.42, 9.42, -0.04, 0.02, 'concreto', CON);
  caja(X1 - 0.2, X1, 7.42, 9.42, -0.04, 0.02, 'concreto', CON);
  // concrete surround of the central pair
  for (const [a, b] of [[3.6, 3.77], [5.13, 5.47], [6.83, 7.0]])
    caja(a, b, 7.42, 9.42, -0.04, 0.02, 'concreto', CON);
  for (const [a, b] of [[1.25, 3.15], [3.77, 5.13], [5.47, 6.83], [7.45, 9.35]]) {
    caja(a - 0.03, b + 0.03, 7.47, 7.56, -0.1, 0.02, 'concreto', CON2);
    ventana('frente', a, b, 7.56, 9.36, 0, {vidrio: VID, marco: MAR, grosor: 0.06});
    const m = (a + b) / 2;
    caja(m - 0.025, m + 0.025, 7.6, 9.32, -0.05, 0.01, 'metal', MAR);
    caja(a + 0.05, b - 0.05, 8.2, 8.25, -0.05, 0.01, 'metal', MAR);
  }

  // ---------- second floor: continuous strip of windows ----------
  const s0 = 0.85, s1 = 9.85, n = 8, w = (s1 - s0) / n;
  for (let i = 0; i < n; i++) {
    const a = s0 + i * w;
    ventana('frente', a, a + w, 4.95, 6.95, 0, {vidrio: 0x34383a, marco: 0x4a4038, grosor: 0.05});
    caja(a + 0.04, a + w - 0.04, 6.3, 6.35, -0.05, 0.01, 'metal', 0x4a4038);
  }
  caja(s0 - 0.05, s1 + 0.05, 4.86, 4.95, -0.09, 0.02, 'concreto', CON2);
  caja(X0, X1, 4.1, 4.22, -0.04, 0.02, 'concreto', CON);

  // ---------- ground floor ----------
  // main shop sign
  caja(1.2, 9.7, 3.15, 4.08, 0.4, 0.62, 'liso', AZUL);
  aviso('frente', 1.3, 9.6, 3.42, 4.03, 0.38, 'La Manada Pet', {fondo: 0x2f86b8, tinta: 0xffffff});
  aviso('frente', 1.3, 9.6, 3.19, 3.41, 0.38, 'SALA DE BELLEZA - ALIMENTOS - MEDICAMENTOS - CONSULTA MEDICA', {fondo: 0x1f6f9f, tinta: 0xffffff});
  // shallow striped awning
  const t0 = 1.2, nt = 14, tw = (X1 - t0) / nt;
  for (let i = 0; i < nt; i++) {
    const a = t0 + i * tw, c = i % 2 ? 0xe9f1f4 : 0x9fcde2;
    inclinado(a, a + tw, 2.75, -1.2, 3.12, 0.6, 'liso', c);
    pano('frente', a, a + tw, 2.53, 2.75, -1.2, 'liso', c);
  }
  caja(t0, X1, 2.71, 2.75, -1.2, -1.16, 'metal', 0xc9cdd0);
  for (const x of [1.25, 5.6, 10.2])
    cuad([x, 2.7, -1.18], [x + 0.05, 2.7, -1.18], [x + 0.05, 2.3, 0.6], [x, 2.3, 0.6], 'metal', 0xb9bdc0);

  // left bay: blue hanging sign and grey service door
  caja(0.4, 1.15, 2.35, 3.3, 0.5, 0.62, 'liso', 0x1f6fc0);
  aviso('frente', 0.42, 1.13, 2.4, 3.25, 0.48, 'La Manada Pet', {fondo: 0x1f6fc0, tinta: 0xffffff});
  caja(0.5, 1.1, 0, 2.2, 0.55, 0.62, 'metal', 0x77777a);

  // meter cabinets
  caja(0.6, 2.7, 0, 1.3, 0.05, 0.62, 'concreto', 0xb9ab94);
  caja(0.55, 2.75, 1.3, 1.38, 0, 0.62, 'concreto', CON2);
  rejilla(0.7, 2.6, 0.2, 1.22, 4, 1, (a, b, c, d, i) => {
    pano('frente', a, b, c, d, 0.035, 'metal', i % 2 ? 0x4c86ad : 0xc7b58d);
  }, {margenX: 0.04, margenY: 0.02});

  // glazed shopfront
  caja(1.4, 9.7, 0, 0.12, 0.5, 0.62, 'concreto', CON2);
  ventana('frente', 1.5, 5.3, 0.12, 2.9, 0.6, {vidrio: 0x3a4850, marco: 0x26678f, nx: 3, ny: 1});
  ventana('frente', 5.45, 6.75, 0.12, 2.9, 0.6, {vidrio: 0x263038, marco: 0x1e5f9a, grosor: 0.12, nx: 2, ny: 1});
  ventana('frente', 6.9, 9.6, 0.12, 2.9, 0.6, {vidrio: 0x3a4850, marco: 0x26678f, nx: 2, ny: 1});
  // posters on the glass
  pano('frente', 2.85, 3.95, 0.9, 2.5, 0.53, 'liso', 0xc8683a);
  aviso('frente', 4.15, 5.1, 0.7, 2.4, 0.53, '+20', {fondo: 0xc9473f, tinta: 0xffffff});
  pano('frente', 8.4, 9.4, 0.5, 2.3, 0.53, 'liso', 0x9a8a72);
  // right pier
  caja(9.75, X1, 0, 4.1, 0.45, 0.62, 'ladrillo', LAD);

  // ---------- left party wall: raw block infill with concrete frame ----------
  pano('izq', 0.02, ZB, 4.1, R, 0.34, 'ladrillo', CRUDO);
  for (const z of [0.02, 4.2, 8.4, 12.6, 16.65])
    pano('izq', z, z + 0.33, 4.1, R, 0.33, 'concreto', CON2);
  for (const y of [4.1, 6.95, 9.4])
    pano('izq', 0.02, ZB, y, y + 0.3, 0.32, 'concreto', CON2);

  // ---------- right side wall ----------
  for (const z of [0.62, 4.2, 8.4, 12.6, 16.65])
    pano('der', z, z + 0.33, 0, R, 10.31, 'concreto', CON2);
  for (const y of [4.1, 6.95, 9.4])
    pano('der', 0.02, ZB, y, y + 0.3, 10.32, 'concreto', CON2);
  pano('der', ZB, 26.4, 3.4, 3.65, 10.31, 'concreto', CON2);

  // ---------- back ----------
  for (const [a, b] of [[1.3, 3.1], [4.3, 6.2], [7.4, 9.3]])
    ventana('fondo', a, b, 7.7, 9.2, ZB, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  pano('fondo', X0, X1, 9.4, R, ZB + 0.01, 'concreto', CON2);
  for (const [a, b] of [[4.4, 6.2], [7.6, 9.4]]) {
    ventana('fondo', a, b, 4.5, 6.0, 26.4, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    ventana('fondo', a, b, 1.1, 2.6, 26.4, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  }
  ventana('fondo', 1.2, 2.8, 4.5, 6.0, 23.8, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  pano('fondo', 3.7, X1, 3.4, 3.65, 26.41, 'concreto', CON2);
  // rear terrace parapet
  caja(X0, X0 + 0.15, 6.9, 7.5, ZB, 23.8, 'ladrillo', CRUDO);
  caja(X1 - 0.15, X1, 6.9, 7.5, ZB, 26.4, 'ladrillo', CRUDO);
  caja(X0, 3.85, 6.9, 7.5, 23.65, 23.8, 'ladrillo', CRUDO);
  caja(3.7, 3.85, 6.9, 7.5, 23.8, 26.4, 'ladrillo', CRUDO);
  caja(3.7, X1, 6.9, 7.5, 26.25, 26.4, 'ladrillo', CRUDO);

  // ---------- roof objects ----------
  // stair head and water tank
  caja(6.8, 9.6, R, 11.7, 11.5, 15.5, 'ladrillo', CRUDO);
  caja(6.7, 9.7, 11.7, 11.82, 11.4, 15.6, 'concreto', CON2);
  caja(7.7, 8.6, R, 11.6, 11.46, 11.52, 'metal', 0x6d6f70);
  caja(2.2, 3.6, R, 10.0, 12, 13.4, 'concreto', CON2);
  caja(2.3, 3.5, 10.0, 11.2, 12.1, 13.3, 'liso', 0x30383d);

  // satellite dishes behind the right-hand steps
  const plato = (x, y, z, r, c) => {
    caja(x - 0.03, x + 0.03, R, y, z, z + 0.06, 'metal', 0x55585a);
    const p = [];
    for (let i = 0; i < 8; i++) {
      const t = Math.PI * (i + 0.5) / 4;
      p.push([x + r * Math.cos(t), y + r * Math.sin(t), z + 0.03 + 0.3 * r * Math.sin(t)]);
    }
    cuad(p[0], p[1], p[2], p[3], 'metal', c);
    cuad(p[0], p[3], p[4], p[7], 'metal', c);
    cuad(p[4], p[5], p[6], p[7], 'metal', c);
    cuad([x - 0.02, y, z], [x + 0.02, y, z], [x + 0.02, y + 0.1, z - 0.4], [x - 0.02, y + 0.1, z - 0.4], 'metal', 0x55585a);
  };
  plato(7.65, 11.05, 0.75, 0.42, 0x4a565c);
  plato(8.6, 11.15, 0.9, 0.48, 0x3b3d40);

  // thin rods at the left front corner
  caja(0.5, 0.53, R, 11.6, 0.4, 0.43, 'metal', 0x4c4640);
  caja(0.8, 0.83, R, 12.0, 0.6, 0.63, 'metal', 0x4c4640);
}
