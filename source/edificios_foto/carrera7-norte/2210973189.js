export const medidas = { ancho: 28.8, fondo: 19.3, alto: 7.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8553a, MAD = 0x9a6038, MADO = 0x4a3022, OSC = 0x2a201b, ZOC = 0x7d766b;
  const VID = 0x2c3840, ROJO = 0x9c2f2a;
  const TR = [0xa2624f, 0x94543f, 0xad705c, 0x8a4c3b, 0x9d5b47];
  const TV = [0x86695a, 0x775a4b, 0x927566, 0x6c5145, 0x80604f];

  // Clay tile slope: a-b is the eave, d-c the ridge; raised rows run up the slope
  const mez = (p, q, t) => [p[0]+(q[0]-p[0])*t, p[1]+(q[1]-p[1])*t, p[2]+(q[2]-p[2])*t];
  const teja = (a, b, c, d, n, cols) => {
    for (let i = 0; i < n; i++) {
      const e0 = mez(a, b, i/n), e1 = mez(a, b, (i+1)/n);
      const r0 = mez(d, c, i/n), r1 = mez(d, c, (i+1)/n);
      const em = mez(e0, e1, 0.5), rm = mez(r0, r1, 0.5);
      em[1] += 0.08; rm[1] += 0.08;
      const col = cols[(i*7 + (i%3)*2) % cols.length];
      cuad(e0, em, rm, r0, 'liso', col);
      cuad(em, e1, r1, rm, 'liso', cols[(i*3+1) % cols.length]);
    }
  };
  // Triangular gable made of two quads
  const hastial = (a, b, c, mat, col) => {
    const m = mez(a, b, 0.5);
    cuad(a, m, c, mez(a, c, 0.5), mat, col);
    cuad(m, b, mez(b, c, 0.5), c, mat, col);
  };

  // ===== 1. A-FRAME, front left =====
  caja(0.35, 7.25, 0, 0.2, 0.65, 10, 'concreto', ZOC);
  caja(0.4, 7.2, 0, 2.42, 0.7, 10, 'ladrillo', LAD);
  hastial([0.4, 2.42, 0.7], [7.2, 2.42, 0.7], [3.8, 7.18, 0.7], 'liso', MAD);
  hastial([0.4, 2.42, 10], [7.2, 2.42, 10], [3.8, 7.18, 10], 'liso', MAD);
  teja([0.1, 2.0, 0.05], [0.1, 2.0, 10.3], [3.8, 7.2, 10.3], [3.8, 7.2, 0.05], 34, TV);
  teja([7.5, 2.0, 0.05], [7.5, 2.0, 10.3], [3.8, 7.2, 10.3], [3.8, 7.2, 0.05], 34, TV);
  caja(3.66, 3.94, 7.1, 7.33, 0.05, 10.3, 'liso', 0x7a5a4a);
  // bargeboards
  for (const z of [0.05, 10.3]) {
    cuad([0.1, 1.72, z], [0.1, 2.05, z], [3.8, 7.25, z], [3.8, 6.85, z], 'liso', 0xa8693f);
    cuad([7.5, 1.72, z], [7.5, 2.05, z], [3.8, 7.25, z], [3.8, 6.85, z], 'liso', 0xa8693f);
  }
  // tie beam between brick and timber
  caja(0.42, 7.18, 2.42, 2.62, 0.58, 0.72, 'liso', MADO);
  // timber board joints on the gable
  for (let i = 1; i < 14; i++) {
    const x = 0.4 + i*6.8/14;
    const h = 7.1 - Math.abs(x - 3.8)*1.4;
    if (h > 2.8) pano('frente', x-0.015, x+0.015, 2.62, h, 0.685, 'liso', 0x774626);
  }
  // attic glazing
  ventana('frente', 2.45, 4.6, 3.1, 4.85, 0.68, {vidrio: VID, marco: 0xb58250, nx: 3, ny: 1, grosor: 0.1});
  hastial([2.65, 5.02, 0.66], [4.95, 5.02, 0.66], [3.8, 6.6, 0.66], 'vidrio', VID);
  caja(2.55, 5.05, 4.92, 5.04, 0.6, 0.7, 'liso', 0xb58250);
  caja(3.76, 3.84, 5.0, 6.5, 0.6, 0.7, 'liso', 0xb58250);
  // vertical sign
  caja(4.9, 5.32, 2.72, 4.72, 0.6, 0.7, 'liso', 0x5b3820);
  const letras = "BRANDEY'S";
  for (let i = 0; i < 9; i++) {
    const y = 4.66 - i*0.21;
    aviso('frente', 4.95, 5.27, y-0.2, y, 0.585, letras[i], {fondo: 0x5b3820, tinta: 0xe8d6ae});
  }
  // ground floor
  ventana('frente', 0.9, 2.1, 0.85, 2.15, 0.7, {vidrio: VID, marco: MADO, nx: 2, ny: 2});
  ventana('frente', 2.5, 4.5, 0.2, 2.3, 0.7, {vidrio: VID, marco: MADO, nx: 4, ny: 1});
  ventana('frente', 5.2, 6.5, 0.95, 2.1, 0.7, {vidrio: VID, marco: MADO, nx: 2, ny: 2});
  caja(5.1, 6.6, 0.83, 0.93, 0.58, 0.72, 'liso', MADO);
  for (let i = 0; i < 3; i++) {
    const z = 1.7 + i*2.6;
    ventana('izq', z, z+1.3, 0.85, 1.85, 0.4, {vidrio: VID, marco: MADO, nx: 2});
  }
  for (let i = 0; i < 2; i++) {
    const z = 1.6 + i*2.8;
    ventana('der', z, z+1.4, 0.85, 1.85, 7.2, {vidrio: VID, marco: MADO, nx: 2});
  }

  // ===== 2. LOW LINK, set back =====
  caja(0.5, 13.95, 0, 2.7, 7.95, 14.7, 'ladrillo', 0x9c5038);
  hastial([0.5, 2.7, 7.95], [0.5, 2.7, 14.7], [0.5, 4.08, 11.3], 'liso', MAD);
  teja([0.1, 2.6, 7.52], [13.95, 2.6, 7.52], [13.95, 4.1, 11.3], [0.1, 4.1, 11.3], 46, TV);
  teja([0.1, 2.6, 15.1], [13.95, 2.6, 15.1], [13.95, 4.1, 11.3], [0.1, 4.1, 11.3], 46, TV);
  caja(0.1, 13.9, 4.02, 4.22, 11.17, 11.43, 'liso', 0x7f5a4a);
  caja(7.5, 13.6, 2.48, 2.62, 7.52, 7.64, 'liso', MADO);
  caja(7.5, 13.6, 2.55, 2.7, 7.6, 8.0, 'liso', MADO);
  ventana('frente', 7.8, 9.3, 0.9, 2.3, 7.95, {vidrio: VID, marco: MADO, nx: 3, ny: 2});
  ventana('frente', 9.8, 11.3, 0.05, 2.3, 7.95, {vidrio: VID, marco: MADO, nx: 2, ny: 1});
  ventana('frente', 11.8, 13.3, 0.9, 2.3, 7.95, {vidrio: VID, marco: MADO, nx: 3, ny: 2});
  ventana('izq', 11.2, 12.8, 0.9, 2.1, 0.5, {vidrio: VID, marco: MADO, nx: 2});
  ventana('fondo', 1.6, 3.4, 0.9, 2.1, 14.7, {vidrio: VID, marco: MADO, nx: 3});
  // black grill chimney
  caja(9.05, 9.5, 2.6, 6.1, 8.9, 9.35, 'metal', 0x25252a);
  caja(8.95, 9.6, 2.9, 3.35, 8.8, 9.45, 'metal', 0x35353a);
  caja(8.95, 9.6, 6.1, 6.22, 8.8, 9.45, 'metal', 0x1c1c20);

  // ===== 3. REAR ANNEX =====
  caja(5.3, 13.7, 0, 2.1, 14.65, 19.0, 'ladrillo', 0x9c5038);
  for (const x of [5.3, 13.7])
    cuad([x, 2.1, 14.7], [x, 2.1, 19.0], [x, 2.14, 19.0], [x, 2.62, 14.7], 'liso', MAD);
  teja([5.02, 2.1, 19.28], [13.98, 2.1, 19.28], [13.98, 2.66, 14.7], [5.02, 2.66, 14.7], 30, TV);
  for (let i = 0; i < 3; i++) {
    const x = 6 + i*2.6;
    ventana('fondo', x, x+1.4, 0.9, 1.85, 19.0, {vidrio: VID, marco: MADO, nx: 2});
  }

  // ===== 4. LONG DINING HALL, right, with front veranda =====
  caja(13.75, 28.5, 0, 0.18, 0.25, 14.8, 'concreto', ZOC);
  caja(13.95, 28.3, 0.1, 2.85, 2.8, 14.7, 'liso', 0x6a4632);
  for (const x of [13.95, 28.3])
    hastial([x, 2.82, 0.35], [x, 2.82, 14.75], [x, 5.47, 7.55], 'liso', x < 20 ? MAD : 0x70482f);
  teja([13.65, 2.7, 0.02], [28.68, 2.7, 0.02], [28.68, 5.5, 7.55], [13.65, 5.5, 7.55], 50, TR);
  teja([13.65, 2.7, 15.08], [28.68, 2.7, 15.08], [28.68, 5.5, 7.55], [13.65, 5.5, 7.55], 50, TR);
  caja(13.65, 28.68, 5.42, 5.64, 7.41, 7.69, 'liso', 0x9a5743);
  // gable edge boards
  for (const x of [13.65, 28.68]) {
    cuad([x, 2.5, 0.02], [x, 2.74, 0.02], [x, 5.54, 7.55], [x, 5.28, 7.55], 'liso', MADO);
    cuad([x, 2.5, 15.08], [x, 2.74, 15.08], [x, 5.54, 7.55], [x, 5.28, 7.55], 'liso', MADO);
  }
  // pale translucent sheets in the tiles
  const yr = z => 2.7 + z*2.8/7.53 + 0.11;
  inclinado(15.0, 17.6, yr(1.3), 1.3, yr(2.3), 2.3, 'liso', 0xd3d6d4);
  // eave beams, veranda ceiling and posts
  caja(13.7, 28.6, 2.52, 2.72, 0.05, 0.17, 'liso', MADO);
  caja(13.95, 28.3, 2.55, 2.8, 0.35, 0.55, 'liso', OSC);
  caja(13.95, 28.3, 2.72, 2.8, 0.3, 2.85, 'liso', OSC);
  const nP = 6, paso = 14.15/nP;
  for (let i = 0; i <= nP; i++) {
    const x = 13.97 + i*paso;
    caja(x, x+0.18, 0.1, 2.6, 0.36, 0.54, 'liso', MADO);
    if (i < nP) {
      if (i !== 2) baranda('frente', x+0.18, x+paso, 0.18, 0.45, {alto: 0.9, color: ROJO, cada: 0.22});
      // windows, with the entrance in the third bay
      if (i === 2) {
        ventana('frente', x+0.35, x+paso-0.15, 0.2, 2.45, 2.8, {vidrio: VID, marco: 0x8a5a38, nx: 2, ny: 1, grosor: 0.1});
      } else {
        ventana('frente', x+0.3, x+paso-0.1, 0.95, 2.4, 2.8, {vidrio: VID, marco: 0xd8d0c0, nx: 3, ny: 2});
        pano('frente', x+0.3, x+paso-0.1, 0.2, 0.88, 2.78, 'ladrillo', LAD);
      }
    }
  }
  baranda('der', 0.54, 2.8, 0.18, 28.2, {alto: 0.9, color: ROJO, cada: 0.22});
  baranda('izq', 0.54, 2.8, 0.18, 14.05, {alto: 0.9, color: ROJO, cada: 0.22});
  // right side
  pano('der', 2.8, 14.7, 0.18, 0.88, 28.32, 'ladrillo', LAD);
  for (let i = 0; i < 4; i++) {
    const z = 3.5 + i*2.8;
    ventana('der', z, z+1.8, 0.98, 2.35, 28.3, {vidrio: VID, marco: 0xd8d0c0, nx: 3, ny: 2});
  }
  ventana('der', 6.7, 8.4, 3.35, 4.3, 28.3, {vidrio: VID, marco: MADO, nx: 2});
  // left side, facing the recessed court
  for (let i = 0; i < 2; i++) {
    const z = 3.2 + i*2.2;
    ventana('izq', z, z+1.6, 0.95, 2.3, 13.95, {vidrio: VID, marco: 0xd8d0c0, nx: 2, ny: 2});
  }
  // back
  for (let i = 0; i < 5; i++) {
    const x = 14.9 + i*2.7;
    ventana('fondo', x, x+1.6, 1.0, 2.2, 14.7, {vidrio: VID, marco: MADO, nx: 2});
  }
}
