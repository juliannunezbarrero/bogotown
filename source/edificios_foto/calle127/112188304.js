export const medidas = { ancho: 13.1, fondo: 25.5, alto: 9.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xc4252d, ROJO_OSC = 0x9c1d24, BLANCO = 0xdcdedd, GRIS = 0xa3a5a2;
  const GRIS_OSC = 0x7c7f7e, NEGRO = 0x24282b, VID = 0x3c4a51, VID2 = 0x55666e, MARCO = 0xc9cdcd;
  const W = 13.1, D = 25.5, X0 = 0.5, YB = 6.1, H = 9.1, ZF = -1.0, YR = 8.2;

  // main volume
  caja(X0, W, 0, YR, 0.1, D, 'liso', GRIS);
  // plinth
  caja(X0, W, 0, 0.15, -0.05, 0.1, 'concreto', 0x8d8d88);

  // red fascia: front and left return
  caja(0, W, YB, H, ZF, 0.3, 'liso', ROJO);
  caja(0, X0 + 0.25, YB, H, 0.3, 6, 'liso', ROJO);
  // soffits
  cuad([0, YB - 0.01, ZF], [W, YB - 0.01, ZF], [W, YB - 0.01, 0.12], [0, YB - 0.01, 0.12], 'liso', BLANCO);
  cuad([0, YB - 0.01, 0.12], [X0, YB - 0.01, 0.12], [X0, YB - 0.01, 6], [0, YB - 0.01, 6], 'liso', BLANCO);
  // lower edge trim and panel joints
  pano('frente', 0, W, YB, YB + 0.1, ZF - 0.01, 'liso', ROJO_OSC);
  pano('izq', ZF, 6, YB, YB + 0.1, -0.0, 'liso', ROJO_OSC);

  // sign lettering
  aviso('frente', 3.9, 10.5, 7.0, 8.25, ZF - 0.02, 'MG MOTOR', {fondo: ROJO, tinta: 0xf0eeee});
  // octagonal MG logo
  const cx = 2.8, cy = 7.62, zl = ZF - 0.03;
  const ro = 0.78, ri = 0.65, n = 8;
  for (let i = 0; i < n; i++) {
    const a = (i + 0.5) * 2 * Math.PI / n, b = (i + 1.5) * 2 * Math.PI / n;
    cuad([cx + ro * Math.cos(a), cy + ro * Math.sin(a), zl],
         [cx + ro * Math.cos(b), cy + ro * Math.sin(b), zl],
         [cx + ri * Math.cos(b), cy + ri * Math.sin(b), zl],
         [cx + ri * Math.cos(a), cy + ri * Math.sin(a), zl], 'liso', 0xf0eeee);
  }
  aviso('frente', cx - 0.5, cx + 0.5, cy - 0.32, cy + 0.32, zl, 'MG', {fondo: ROJO, tinta: 0xf0eeee});

  // glazed front
  const bahias = [[0.6, 2.35], [2.35, 4.1], [4.1, 6.1], [6.1, 7.9], [8.7, 10.8], [10.8, 12.85]];
  for (let i = 0; i < bahias.length; i++) {
    const a = bahias[i][0], b = bahias[i][1];
    ventana('frente', a, b, 3.75, YB - 0.05, 0.09, {vidrio: VID2, marco: MARCO, grosor: 0.06, nx: 1, ny: 1});
    if (i > 2) {
      ventana('frente', a, b, 0.15, 3.6, 0.09, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 1, ny: 1});
    }
  }
  // transom beam
  caja(X0, W, 3.58, 3.77, -0.06, 0.1, 'metal', MARCO);

  // dark framed entrance portal
  caja(0.6, 0.78, 0, 3.6, -0.25, 0.1, 'liso', NEGRO);
  caja(5.95, 6.13, 0, 3.6, -0.25, 0.1, 'liso', NEGRO);
  caja(0.6, 6.13, 3.38, 3.62, -0.25, 0.1, 'liso', NEGRO);
  cuad([0.6, 3.37, -0.25], [6.13, 3.37, -0.25], [6.13, 3.37, 0.1], [0.6, 3.37, 0.1], 'liso', NEGRO);
  ventana('frente', 0.78, 2.35, 0.15, 3.38, 0.09, {vidrio: VID, marco: NEGRO, nx: 1, ny: 1});
  ventana('frente', 4.1, 5.95, 0.15, 3.38, 0.09, {vidrio: VID, marco: NEGRO, nx: 1, ny: 1});
  // double glass doors with transom light
  ventana('frente', 2.35, 4.1, 0.05, 2.5, -0.06, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 2.35, 4.1, 2.5, 3.38, 0.09, {vidrio: VID, marco: NEGRO, nx: 1, ny: 1});
  caja(3.1, 3.14, 0.9, 1.6, -0.17, -0.05, 'metal', 0xd8dada);
  caja(3.31, 3.35, 0.9, 1.6, -0.17, -0.05, 'metal', 0xd8dada);

  // white columns
  caja(7.9, 8.7, 0, YB, -0.3, 0.1, 'liso', BLANCO);
  caja(12.85, W, 0, YB, -0.1, 0.1, 'liso', BLANCO);
  caja(X0, 0.62, 0, YB, -0.05, 0.1, 'liso', BLANCO);

  // left side: glazed return, then ribbed grey wall
  for (let i = 0; i < 2; i++) {
    const a = 0.35 + i * 2.7;
    ventana('izq', a, a + 2.6, 0.15, 3.6, X0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('izq', a, a + 2.6, 3.75, YB - 0.05, X0, {vidrio: VID2, marco: MARCO, nx: 2, ny: 1});
  }
  for (let i = 0; i < 7; i++) {
    const z = 6 + i * 3.2;
    caja(X0 - 0.12, X0, 0, YR, z, z + 0.25, 'liso', GRIS_OSC);
    if (i < 6) {
      ventana('izq', z + 0.6, z + 2.8, 5.3, 6.5, X0, {vidrio: VID2, marco: MARCO, nx: 3, ny: 1});
    }
  }
  pano('izq', 6, D, 0, 0.8, X0 - 0.01, 'concreto', 0x858681);

  // right side: blank party wall with shallow joints
  for (let i = 1; i < 8; i++) {
    pano('der', i * 3.2 - 0.03, i * 3.2 + 0.03, 0, YR, W, 'liso', GRIS_OSC);
  }

  // parapets
  caja(X0, X0 + 0.2, YR, 8.75, 6, D, 'liso', GRIS);
  caja(W - 0.2, W, YR, 8.75, 0.3, D, 'liso', GRIS);
  caja(X0, W, YR, 8.95, D - 0.2, D, 'liso', GRIS);

  // low metal gable roof behind the red fascia
  const xa = X0 + 0.2, xb = W - 0.2, xm = (xa + xb) / 2, z0 = 0.3, z1 = D - 0.2, yr = 8.85;
  const ROOF = 0xb4b8b8;
  cuad([xa, YR + 0.02, z0], [xm, yr, z0], [xm, yr, z1], [xa, YR + 0.02, z1], 'metal', ROOF);
  cuad([xm, yr, z0], [xb, YR + 0.02, z0], [xb, YR + 0.02, z1], [xm, yr, z1], 'metal', ROOF);
  // ridge cap and translucent skylight strips
  caja(xm - 0.15, xm + 0.15, yr - 0.05, yr + 0.05, z0, z1, 'metal', 0x9da2a2);
  const yEn = x => YR + 0.02 + (yr - YR - 0.02) * (1 - Math.abs(x - xm) / (xm - xa)) + 0.02;
  for (let i = 0; i < 4; i++) {
    const z = 4 + i * 5.2;
    const l0 = xa + 1.2, l1 = xm - 1, r0 = xm + 1, r1 = xb - 1.2;
    cuad([l0, yEn(l0), z], [l1, yEn(l1), z], [l1, yEn(l1), z + 0.9], [l0, yEn(l0), z + 0.9], 'liso', 0xd9dfdf);
    cuad([r0, yEn(r0), z], [r1, yEn(r1), z], [r1, yEn(r1), z + 0.9], [r0, yEn(r0), z + 0.9], 'liso', 0xd9dfdf);
  }

  // back: roller door, service door and high windows
  const zb = D - 0.06;
  pano('fondo', 1.8, 6.0, 0, 4.0, D, 'metal', 0x8f9596);
  for (let i = 1; i < 10; i++) {
    pano('fondo', 1.8, 6.0, i * 0.4 - 0.02, i * 0.4 + 0.02, D, 'metal', 0x6c7273);
  }
  pano('fondo', 8.0, 9.0, 0, 2.2, D, 'metal', 0x565c5e);
  rejilla(1.5, 12.1, 5.2, 6.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, zb, {vidrio: VID2, marco: MARCO, nx: 2, ny: 1, saliente: 0.05});
  }, {margenX: 0.25, margenY: 0.1});
}
