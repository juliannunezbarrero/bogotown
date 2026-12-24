export const medidas = { ancho: 25.2, fondo: 13.6, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x4b4e53, GRIS2 = 0x424549, NEGRO = 0x25272a, JUNTA = 0x383b3f;
  const REJA = 0x8d949b, MALLA = 0x2c2f34, VID = 0x8fa3ad, VIDO = 0x3d4a52;
  const PIEDRA = 0x77726a;
  const ZF = 4.0, XI = 9.0, XD = 24.9, H = 7.3;

  // yard slab joining the fence and the volumes
  caja(0, 25.2, 0, 0.1, 0, 13.6, 'concreto', 0x7d7d7a);

  // ---------- main dark grey volume ----------
  caja(XI, XD, 0, H, ZF, 13.6, 'liso', GRIS);
  caja(XI, XD, H, H + 0.2, ZF, ZF + 0.2, 'metal', GRIS2);
  caja(XI, XD, H, H + 0.2, 13.4, 13.6, 'metal', GRIS2);
  caja(XI, XI + 0.2, H, H + 0.2, ZF + 0.2, 13.4, 'metal', GRIS2);
  caja(XD - 0.2, XD, H, H + 0.2, ZF + 0.2, 13.4, 'metal', GRIS2);
  techo(XI + 0.2, XD - 0.2, ZF + 0.2, 13.4, H + 0.02, 'concreto', 0x6d6e6e);

  // cladding panel joints
  for (let x = XI + 2.15; x < 21.8; x += 2.15)
    pano('frente', x, x + 0.04, 3.1, H, ZF - 0.012, 'liso', JUNTA);
  pano('frente', XI, 21.9, 5.2, 5.24, ZF - 0.012, 'liso', JUNTA);
  for (let z = ZF + 2.4; z < 13; z += 2.4) {
    pano('der', z, z + 0.04, 0.1, H, XD + 0.012, 'liso', JUNTA);
    pano('izq', z, z + 0.04, 4.4, H, XI - 0.012, 'liso', JUNTA);
    }
  for (let x = XI + 2.65; x < XD - 1; x += 2.65)
    pano('fondo', x, x + 0.04, 0.1, H, 13.6 + 0.0, 'liso', JUNTA);

  // ground floor glazing behind the fence
  caja(XI, 21.9, 2.85, 3.1, ZF - 0.25, ZF, 'metal', NEGRO);
  rejilla(XI + 0.4, 20.2, 0.3, 2.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZF, {vidrio: VIDO, marco: NEGRO, nx: 2, ny: 1});
  }, {margenX: 0.15, margenY: 0.05});
  // entrance door below the bay
  ventana('frente', 20.6, 22.4, 0.12, 2.6, ZF, {vidrio: VIDO, marco: 0x1b1d1f, nx: 2, grosor: 0.09});
  ventana('frente', 22.8, 24.6, 0.9, 2.5, ZF, {vidrio: VIDO, marco: NEGRO, nx: 2});

  // ---------- projecting corner bay window ----------
  const bx0 = 21.6, bx1 = 25.2, bz0 = 2.8, bz1 = 6.6;
  caja(bx0, bx1, 5.75, 6.2, bz0, bz1, 'liso', NEGRO);
  caja(bx0, bx1, 2.7, 3.15, bz0, bz1, 'liso', NEGRO);
  caja(bx0, bx0 + 0.42, 3.15, 5.75, bz0, ZF, 'liso', NEGRO);
  caja(XD, bx1, 3.15, 5.75, bz1 - 0.3, bz1, 'liso', NEGRO);
  caja(bx0 + 0.42, 24.98, 3.15, 5.75, 3.1, bz1 - 0.3, 'vidrio', VID);
  ventana('frente', bx0 + 0.42, 24.98, 3.15, 5.75, 3.1, {vidrio: VID, marco: NEGRO, nx: 2, grosor: 0.06});
  ventana('der', 3.1, bz1 - 0.3, 3.15, 5.75, 24.98, {vidrio: VID, marco: NEGRO, nx: 2, grosor: 0.06});
  // small yellow notice on the lower beam
  aviso('frente', 24.3, 24.8, 2.75, 3.1, bz0 - 0.02, 'AVISO', {fondo: 0xe0b51c, tinta: 0x222222});

  // right side and back openings
  ventana('der', 8.2, 10.0, 3.9, 5.4, XD, {vidrio: VIDO, marco: NEGRO, nx: 2});
  ventana('der', 11.0, 12.8, 3.9, 5.4, XD, {vidrio: VIDO, marco: NEGRO, nx: 2});
  ventana('der', 8.2, 10.0, 0.9, 2.4, XD, {vidrio: VIDO, marco: NEGRO, nx: 2});

  // ---------- lower left wing ----------
  const HL = 4.4, ZL = 6.5;
  caja(0, XI, 0, HL, ZL, 13.6, 'liso', 0x3b424b);
  inclinado(0, XI, HL + 0.02, ZL, HL + 0.75, 13.6, 'metal', 0x59616a);
  cuad([0, HL, ZL], [0, HL, 13.6], [0, HL + 0.75, 13.6], [0, HL + 0.02, ZL], 'liso', 0x3b424b);
  cuad([0, HL, 13.6], [XI, HL, 13.6], [XI, HL + 0.75, 13.6], [0, HL + 0.75, 13.6], 'liso', 0x3b424b);
  caja(0, XI, HL - 0.35, HL + 0.05, ZL - 0.12, ZL, 'metal', NEGRO);
  rejilla(0.3, 8.7, 0.3, 2.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZL, {vidrio: VIDO, marco: NEGRO, nx: 3});
  }, {margenX: 0.2, margenY: 0.05});
  // blue covered bay over the yard
  inclinado(0.4, XI, 3.1, 3.9, 3.8, ZL, 'metal', 0x2d4c70);
  caja(0.4, XI, 3.0, 3.12, 3.85, 3.97, 'metal', NEGRO);
  for (const x of [0.4, 4.6, 8.8]) caja(x, x + 0.12, 0.1, 3.05, 3.85, 3.97, 'metal', NEGRO);

  // ---------- roof equipment ----------
  caja(12, 13.6, H, H + 0.8, 9.5, 10.8, 'metal', 0x9a9d9e);
  caja(14.2, 15.4, H, H + 0.7, 9.6, 10.7, 'metal', 0x8b8e90);
  for (let i = 0; i < 3; i++) {
    const x = 17 + i * 2.2;
    caja(x, x + 1.3, H, H + 0.25, 7.2, 10.4, 'metal', 0x777b7e);
    techo(x + 0.1, x + 1.2, 7.3, 10.3, H + 0.27, 'vidrio', VID);
  }

  // ---------- stone wall and fence ----------
  const HM = 0.9;
  caja(0, 25.2, 0, HM, 0.05, 0.3, 'concreto', PIEDRA);
  caja(0, 25.2, HM, HM + 0.07, 0.02, 0.33, 'concreto', 0x8f8b83);
  const tonos = [0x6a655d, 0x857f74, 0x5d5a55, 0x7d7668, 0x908a7f];
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 36; i++) {
      const x = 0.1 + i * 0.69 + (j % 2) * 0.3;
      const w = 0.42 + ((i * 7 + j * 3) % 5) * 0.045;
      if (x + w < 25.15)
        pano('frente', x, x + w, 0.06 + j * 0.28, 0.29 + j * 0.28, 0.035, 'concreto', tonos[(i * 3 + j * 2) % 5]);
    }
  }
  baranda('frente', 0, 25.2, HM + 0.07, 0.17, {alto: 1.95, color: REJA, cada: 0.17});
  caja(0, 25.2, 1.1, 1.17, 0.14, 0.2, 'metal', REJA);
  caja(0, 25.2, 2.55, 2.62, 0.14, 0.2, 'metal', REJA);
  for (let i = 0; i <= 9; i++) {
    const x = i * (25.1 / 9);
    caja(x, x + 0.1, HM, 3.6, 0.12, 0.22, 'metal', REJA);
  }
  for (const y of [3.1, 3.32, 3.54])
    caja(0, 25.2, y, y + 0.02, 0.16, 0.18, 'metal', 0x55585b);

  // side returns of the fence
  caja(0, 0.2, 0, HM, 0.3, ZL, 'concreto', PIEDRA);
  baranda('izq', 0.3, ZL, HM, 0.1, {alto: 2.0, color: REJA, cada: 0.2});
  caja(25.0, 25.2, 0, HM, 0.3, ZF + 0.2, 'concreto', PIEDRA);
  // stops short of the overhanging bay
  baranda('der', 0.3, 2.7, HM, 25.1, {alto: 2.0, color: REJA, cada: 0.2});

  // ---------- slanted mesh screens on the fence ----------
  function pantalla(t0, t1, b0, b1, y0, y1) {
    const z = -0.1;
    cuad([b0, y0, z], [b1, y0, z], [t1, y1, z], [t0, y1, z], 'liso', MALLA);
    const g = 0.1, f = z - 0.02;
    cuad([b0, y0, f], [b0 + g, y0, f], [t0 + g, y1, f], [t0, y1, f], 'metal', NEGRO);
    cuad([b1 - g, y0, f], [b1, y0, f], [t1, y1, f], [t1 - g, y1, f], 'metal', NEGRO);
    caja(t0, t1, y1 - 0.1, y1, z - 0.03, z + 0.05, 'metal', NEGRO);
    caja(b0, b1, y0, y0 + 0.1, z - 0.03, 0.08, 'metal', NEGRO);
    const m0 = Math.max(t0, b0) + 0.4, m1 = Math.min(t1, b1) - 0.5;
    for (const x of [m0, m1]) caja(x, x + 0.1, 0, y1 - 0.05, z + 0.01, 0.15, 'metal', NEGRO);
    // horizontal weave lines
    for (let k = 1; k < 8; k++) {
      const s = k / 8, y = y0 + (y1 - y0) * s;
      pano('frente', b0 + (t0 - b0) * s, b1 + (t1 - b1) * s, y, y + 0.025, z - 0.01, 'metal', 0x3a3e44);
    }
  }
  pantalla(0.05, 7.5, 1.3, 6.8, 0.1, 6.0);
  pantalla(12.6, 16.4, 14.2, 16.2, 0.1, 5.5);

  // drop-shaped logo
  function gota(cx, cy, a, b, z, colIzq, colDer) {
    const n = 12;
    for (let k = 0; k < n; k++) {
      const t0 = Math.PI * k / n, t1 = Math.PI * (k + 1) / n;
      const w0 = a * Math.sin(t0) * Math.sin(t0 / 2), w1 = a * Math.sin(t1) * Math.sin(t1 / 2);
      const h0 = cy + b * Math.cos(t0), h1 = cy + b * Math.cos(t1);
      cuad([cx, h0, z], [cx + w0, h0, z], [cx + w1, h1, z], [cx, h1, z], 'liso', colDer);
      cuad([cx, h0, z], [cx - w0, h0, z], [cx - w1, h1, z], [cx, h1, z], 'liso', colIzq);
    }
  }
  gota(4.1, 4.65, 0.88, 0.85, -0.14, 0x1f78c8, 0x2a9fe0);
  gota(4.18, 4.42, 0.58, 0.56, -0.155, 0x7cc142, 0x1a4f9c);
  gota(4.22, 4.3, 0.32, 0.32, -0.17, MALLA, MALLA);
  aviso('frente', 1.15, 6.95, 2.75, 3.65, -0.15, 'IMPECABLE', {fondo: MALLA, tinta: 0xf4f6f8});
  aviso('frente', 1.6, 6.6, 2.2, 2.65, -0.15, 'CUIDAMOS LOS DETALLES', {fondo: MALLA, tinta: 0xdfe4e8});
}
