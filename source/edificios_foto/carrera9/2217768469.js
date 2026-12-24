export const medidas = { ancho: 13.0, fondo: 6.2, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const crema = 0xd9cfa8, cremaOsc = 0xc2b78f, verde = 0x1f4a3c, verdeOsc = 0x173a2f;
  const blanco = 0xd8d9d6, blancoOsc = 0xb4b7b5, gris = 0x77777a, grisOsc = 0x5f6063;
  const teja = 0x9c4a38, tejaOsc = 0x793527, marco = 0xe6e6e0, vid = 0x4a5a63;

  // ---------- base slab and boundary walls ----------
  caja(0, 13, 0, 0.08, 0, 6.2, 'concreto', 0x85837d);
  caja(0, 0.15, 0, 2.8, 0.15, 6.2, 'ladrillo', 0x9a5a45);
  caja(12.85, 13, 0, 2.8, 0.15, 6.2, 'concreto', 0x8d8a82);

  // ---------- cream gabled house ----------
  const xL = 0.35, xR = 7.6, xP = 4.8, zF = 1.7, zB = 6.05;
  const hL = 5.1, hR = 5.6, hP = 6.7;
  caja(xL, xR, 0, hL, zF, zB, 'liso', crema);
  for (const z of [zF, zB]) {
    cuad([xL, hL, z], [xR, hL, z], [xR, hR, z], [xP, hP, z], 'liso', crema);
  }
  pano('der', zF, zB, hL, hR, xR, 'liso', crema);

  // two-slope grey roof with small overhangs
  const sL = (hP - hL) / (xP - xL), sR = (hP - hR) / (xR - xP);
  const yRoof = (x) => (x <= xP ? hP - (xP - x) * sL : hP - (x - xP) * sR) + 0.03;
  const rx0 = 0.1, rx1 = 7.85, rz0 = 1.45, rz1 = 6.18;
  const falda = (a, b) => {
    cuad([a, yRoof(a), rz0], [b, yRoof(b), rz0], [b, yRoof(b), rz1], [a, yRoof(a), rz1], 'concreto', gris);
    // roof edge at front and back
    for (const z of [rz0, rz1]) {
      cuad([a, yRoof(a) - 0.14, z], [b, yRoof(b) - 0.14, z], [b, yRoof(b), z], [a, yRoof(a), z], 'liso', grisOsc);
    }
    // soffit of the front overhang
    cuad([a, yRoof(a) - 0.14, rz0], [b, yRoof(b) - 0.14, rz0], [b, yRoof(b) - 0.14, zF], [a, yRoof(a) - 0.14, zF], 'liso', cremaOsc);
    // corrugation lines
    for (let i = 1; i < 16; i++) {
      const z = rz0 + (rz1 - rz0) * i / 16;
      cuad([a, yRoof(a) + 0.015, z - 0.03], [b, yRoof(b) + 0.015, z - 0.03],
           [b, yRoof(b) + 0.015, z + 0.03], [a, yRoof(a) + 0.015, z + 0.03], 'liso', grisOsc);
    }
  };
  falda(rx0, xP);
  falda(xP, rx1);
  pano('izq', rz0, rz1, yRoof(rx0) - 0.14, yRoof(rx0), rx0, 'liso', grisOsc);
  pano('der', rz0, rz1, yRoof(rx1) - 0.14, yRoof(rx1), rx1, 'liso', grisOsc);
  caja(xP - 0.12, xP + 0.12, hP - 0.05, hP + 0.1, rz0, rz1, 'concreto', grisOsc);

  // house windows: front
  ventana('frente', 0.9, 2.1, 3.35, 4.7, zF, {vidrio: vid, marco: marco, nx: 2, ny: 1});
  caja(0.8, 2.2, 3.25, 3.35, zF - 0.1, zF, 'concreto', cremaOsc);
  ventana('frente', 1.0, 2.8, 0.95, 2.3, zF, {vidrio: vid, marco: marco, nx: 3, ny: 1});
  ventana('frente', 5.0, 6.8, 0.95, 2.3, zF, {vidrio: vid, marco: marco, nx: 3, ny: 1});
  caja(3.5, 4.4, 0.08, 2.2, zF - 0.05, zF, 'metal', 0x6b5644);
  // back
  rejilla(0.9, 7.0, 3.2, 4.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, zB, {vidrio: vid, marco: marco, nx: 2, ny: 1});
  }, {margenX: 0.45, margenY: 0.05});
  // right side, above the tiled roof
  ventana('der', 2.5, 3.4, 4.25, 5.05, xR, {vidrio: vid, marco: marco, nx: 2, ny: 1});

  // ---------- low annex with red clay tile roof ----------
  const ax0 = 7.6, ax1 = 12.85, az0 = 1.3, az1 = 6.05, axP = 9.7;
  const aE = 2.75, aP = 3.75;
  caja(ax0, ax1, 0, aE, az0, az1, 'ladrillo', 0xa06a52);
  for (const z of [az0, az1]) {
    cuad([ax0, aE, z], [ax1, aE, z], [axP, aP, z], [ax0, aE + 0.02, z], 'liso', crema);
  }
  const yT = (x) => (x <= axP ? aP - (axP - x) * (aP - aE) / (axP - ax0)
                              : aP - (x - axP) * (aP - aE) / (ax1 - axP)) + 0.03;
  const tz0 = 1.0, tz1 = 6.15;
  const tejado = (a, b) => {
    cuad([a, yT(a), tz0], [b, yT(b), tz0], [b, yT(b), tz1], [a, yT(a), tz1], 'ladrillo', teja);
    cuad([a, yT(a) - 0.12, tz0], [b, yT(b) - 0.12, tz0], [b, yT(b), tz0], [a, yT(a), tz0], 'liso', tejaOsc);
    cuad([a, yT(a) - 0.12, tz1], [b, yT(b) - 0.12, tz1], [b, yT(b), tz1], [a, yT(a), tz1], 'liso', tejaOsc);
    for (let i = 0; i < 22; i++) {
      const z = tz0 + 0.06 + (tz1 - tz0 - 0.12) * i / 21;
      cuad([a, yT(a) + 0.02, z - 0.035], [b, yT(b) + 0.02, z - 0.035],
           [b, yT(b) + 0.02, z + 0.035], [a, yT(a) + 0.02, z + 0.035], 'liso', tejaOsc);
    }
  };
  tejado(ax0, axP);
  tejado(axP, ax1);
  caja(axP - 0.1, axP + 0.1, aP - 0.03, aP + 0.1, tz0, tz1, 'liso', teja);
  ventana('frente', 8.2, 9.8, 0.95, 2.2, az0, {vidrio: vid, marco: marco, nx: 2, ny: 1});
  caja(10.6, 11.6, 0.08, 2.2, az0 - 0.05, az0, 'metal', 0x5b5148);
  ventana('fondo', 8.6, 9.8, 1.1, 2.1, az1, {vidrio: vid, marco: marco, nx: 2, ny: 1});

  // ---------- street wall: white ribbed section with fruit banner ----------
  const wx = 4.6;
  caja(0, wx, 0, 3.0, 0, 0.15, 'metal', blanco);
  caja(0, wx, 3.0, 3.07, -0.04, 0.19, 'metal', blancoOsc);
  for (let i = 0; i <= 22; i++) {
    const x = 0.06 + i * (wx - 0.16) / 22;
    caja(x, x + 0.05, 0.1, 1.55, -0.03, 0, 'metal', blancoOsc);
  }
  // pedestrian door in the white section
  caja(3.35, 4.3, 0.05, 1.52, -0.05, 0, 'metal', 0xc6c9c7);
  caja(4.12, 4.18, 0.75, 0.95, -0.09, -0.05, 'metal', 0x444444);

  // banner
  caja(0.2, 4.45, 1.6, 2.92, -0.05, 0, 'liso', 0x2f5a26);
  const fruta = (cx, cy, rx, ry, color, z) => {
    const p = [];
    for (let k = 0; k < 8; k++) {
      const t = Math.PI * (k / 4 + 0.125);
      p.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t), z]);
    }
    cuad(p[0], p[1], p[2], p[3], 'liso', color);
    cuad(p[0], p[3], p[4], p[7], 'liso', color);
    cuad(p[4], p[5], p[6], p[7], 'liso', color);
  };
  fruta(0.55, 2.55, 0.28, 0.28, 0x8fb536, -0.06);
  fruta(0.48, 1.95, 0.22, 0.26, 0xd9a92c, -0.065);
  fruta(1.05, 2.74, 0.32, 0.14, 0xe0c63a, -0.07);
  fruta(1.75, 2.76, 0.26, 0.13, 0x6fa02f, -0.06);
  fruta(2.4, 2.75, 0.3, 0.13, 0xd8792a, -0.065);
  fruta(3.05, 2.75, 0.28, 0.14, 0xb7c84a, -0.07);
  fruta(3.7, 2.72, 0.32, 0.16, 0xe3cb45, -0.06);
  fruta(4.18, 2.4, 0.22, 0.38, 0xe6d35a, -0.065);
  fruta(4.18, 1.86, 0.22, 0.2, 0x86ab34, -0.06);
  aviso('frente', 0.85, 3.85, 2.12, 2.56, -0.08, 'FRUTAS Y', {fondo: 0x2f5a26, tinta: 0xffffff});
  aviso('frente', 0.85, 3.85, 1.66, 2.12, -0.08, 'VERDURAS', {fondo: 0x2f5a26, tinta: 0xffffff});

  // ---------- street wall: dark green panel fence ----------
  caja(wx, 13, 0, 2.85, 0, 0.15, 'metal', verde);
  caja(wx, 13, 2.85, 2.93, -0.05, 0.2, 'metal', verdeOsc);
  caja(wx, 13, 0, 0.14, -0.04, 0, 'concreto', 0x5d605b);
  for (let i = 0; i <= 7; i++) {
    const x = wx + i * (13 - wx - 0.08) / 7;
    caja(x, x + 0.08, 0.14, 2.85, -0.05, 0, 'metal', verdeOsc);
  }
  for (let i = 0; i < 42; i++) {
    const x = wx + 0.14 + i * 0.197;
    pano('frente', x, x + 0.025, 0.16, 2.83, -0.008, 'metal', verdeOsc);
  }
  // sliding vehicle gate frame
  caja(9.45, 12.9, 2.55, 2.63, -0.06, 0, 'metal', verdeOsc);
  caja(9.45, 12.9, 0.2, 0.28, -0.06, 0, 'metal', verdeOsc);
  caja(9.6, 9.67, 1.0, 1.3, -0.1, 0, 'metal', 0x8a8d8c);

  // small plaques on the fence
  caja(5.95, 6.75, 1.65, 2.3, -0.07, 0, 'liso', 0xc9a184);
  pano('frente', 6.03, 6.67, 1.73, 2.22, -0.08, 'liso', 0xa8683f);
  caja(7.75, 9.25, 1.45, 2.35, -0.07, 0, 'liso', 0x17191a);
  aviso('frente', 7.8, 9.2, 1.92, 2.3, -0.08, 'PUNTO DE', {fondo: 0x17191a, tinta: 0xd8d8d0});
  aviso('frente', 7.8, 9.2, 1.5, 1.92, -0.08, 'PAGO', {fondo: 0x17191a, tinta: 0xd8d8d0});
  caja(10.9, 11.5, 1.65, 2.15, -0.07, 0, 'liso', 0xb59a3c);
}
