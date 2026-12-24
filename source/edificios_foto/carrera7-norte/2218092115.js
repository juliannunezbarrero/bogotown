export const medidas = { ancho: 10.3, fondo: 20.4, alto: 16.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xc6a477, BROWN = 0x67504a, CONC = 0x8f8b82, FRAME = 0xa59f8b;
  const WHITE = 0xd4d5d3, IRON = 0x25211f, SIDE = 0x8a8379, GRAYW = 0x96958f;
  const H = 14.0, TOP = 14.6, B = 2.8, FL = 2.6;
  const zBrick = 0.15, zRec = 0.42, zBrown = 0.6, zG = 1.3;

  // ---------- Main volumes ----------
  // set-back ground floor
  caja(0, 10.3, 0, B, 3.0, 7.2, 'concreto', SIDE);
  caja(0, 8.2, 0, B, zG, 3.0, 'concreto', GRAYW);
  caja(10.1, 10.3, 0, B, zG, 3.0, 'concreto', GRAYW);
  // upper floors, front block
  caja(0, 3.85, B, H, zBrown, 7.2, 'concreto', SIDE);
  caja(3.85, 10.3, B, H, zRec, 7.2, 'concreto', SIDE);
  // connecting core and rear block
  caja(3.8, 7.0, 0, H, 7.2, 10.8, 'concreto', SIDE);
  caja(0.1, 10.3, 0, H, 10.8, 20.2, 'concreto', SIDE);
  // soffits of the overhang
  cuad([0, B - 0.01, zBrown], [3.85, B - 0.01, zBrown], [3.85, B - 0.01, 3.0], [0, B - 0.01, 3.0], 'liso', 0xb5b3ab);
  cuad([3.85, B - 0.01, zBrick], [10.3, B - 0.01, zBrick], [10.3, B - 0.01, 3.0], [3.85, B - 0.01, 3.0], 'liso', 0xb5b3ab);

  // ---------- Brown rendered bay ----------
  pano('frente', 0.16, 3.85, 3.3, H, zBrown - 0.01, 'liso', BROWN);
  caja(0, 3.85, B, 3.3, zBrown - 0.05, zBrown + 0.05, 'concreto', 0x9a9a92);
  caja(0, 0.16, 3.3, TOP, zBrown - 0.03, zBrown + 0.1, 'concreto', 0x8d887b);
  caja(0.16, 3.85, H, TOP - 0.05, zBrown - 0.01, zBrown + 0.16, 'liso', BROWN);
  caja(0, 3.85, TOP - 0.05, TOP, zBrown - 0.05, zBrown + 0.2, 'concreto', 0x625850);

  const curtains = [0x77736b, 0x747079, 0xa39f94, 0x9a9b9d];
  for (let f = 0; f < 4; f++) {
    const y0 = 3.6 + f * FL, y1 = y0 + 2.05, g = curtains[f];
    // narrow left column: fixed pane below, vent above
    ventana('frente', 0.55, 1.45, y0, y0 + 1.3, zBrown - 0.01, {vidrio: g, marco: WHITE, grosor: 0.05});
    ventana('frente', 0.55, 1.45, y0 + 1.3, y1, zBrown - 0.01, {vidrio: 0x8e969a, marco: WHITE, grosor: 0.05});
    ventana('frente', 1.45, 3.8, y0, y1, zBrown - 0.01, {vidrio: g, marco: WHITE, grosor: 0.05, nx: 2, ny: 1});
    // louvres on the vent and at the foot of the narrow column
    for (let k = 0; k < 5; k++) {
      if (f > 0) {
        const ly = y0 + 1.72 + k * 0.055;
        caja(0.6, 1.4, ly, ly + 0.022, zBrown - 0.06, zBrown, 'metal', 0xc3c5c4);
      }
      const by = y0 + 0.08 + k * 0.08;
      caja(0.6, 1.4, by, by + 0.025, zBrown - 0.06, zBrown, 'metal', 0x8c8c89);
    }
    // projecting iron railing
    const rz = 0.33, ry = y0 - 0.05;
    baranda('frente', 0.42, 3.85, ry, rz, {alto: 0.7, color: IRON, cada: 0.55});
    caja(0.42, 3.85, ry, ry + 0.04, rz - 0.02, rz + 0.02, 'metal', IRON);
    caja(0.42, 3.85, ry + 0.35, ry + 0.38, rz - 0.015, rz + 0.015, 'metal', IRON);
    for (const h of [0, 0.35, 0.66]) {
      caja(0.42, 0.46, ry + h, ry + h + 0.04, rz - 0.02, zBrown, 'metal', IRON);
      caja(3.8, 3.85, ry + h, ry + h + 0.04, rz - 0.02, zBrown, 'metal', IRON);
    }
  }
  // security bars, first upper floor
  for (const y of [3.68, 4.6, 5.55]) caja(1.45, 3.85, y, y + 0.03, 0.49, zBrown, 'metal', IRON);
  for (let i = 0; i < 17; i++) {
    const x = 1.52 + i * 0.14;
    caja(x, x + 0.022, 3.65, 5.6, 0.49, 0.515, 'metal', IRON);
  }

  // ---------- Two brick bays with framed vertical window strips ----------
  const bays = [[3.85, 6.98, 4.75, 6.4], [7.17, 10.3, 8.0, 9.65]];
  const yf0 = 4.08, yf1 = 13.55, fw = 0.15;
  const glass = [
    [0x3b3f40, 0x4c5358, 0xa9b1b5, 0x4a545c],
    [0x34383a, 0x30435a, 0xb0bcc5, 0x596169]
  ];
  bays.forEach(function (b, n) {
    const x0 = b[0], x1 = b[1], s0 = b[2], s1 = b[3];
    caja(x0, s0, B, TOP, zBrick, zRec, 'ladrillo', BRICK);
    caja(s1, x1, B, TOP, zBrick, zRec, 'ladrillo', BRICK);
    caja(s0, s1, B, yf0, zBrick, zRec, 'ladrillo', BRICK);
    caja(s0, s1, yf1, TOP, zBrick, zRec, 'ladrillo', BRICK);
    caja(x0, x1, H, TOP, zRec, zRec + 0.15, 'ladrillo', BRICK);
    caja(x0, x1, TOP, TOP + 0.05, zBrick - 0.02, zRec + 0.18, 'concreto', 0xa08a6c);
    // concrete surround
    const zf = zBrick - 0.08;
    caja(s0, s0 + fw, yf0, yf1, zf, zRec, 'concreto', FRAME);
    caja(s1 - fw, s1, yf0, yf1, zf, zRec, 'concreto', FRAME);
    caja(s0, s1, yf1 - fw, yf1, zf, zRec, 'concreto', FRAME);
    caja(s0, s1, yf0, yf0 + fw, zf, zRec, 'concreto', FRAME);
    cuad([s0, yf0, zf], [s1, yf0, zf], [s1, yf0, zBrick], [s0, yf0, zBrick], 'concreto', FRAME);
    cuad([s0 + fw, yf1 - fw, zf], [s1 - fw, yf1 - fw, zf], [s1 - fw, yf1 - fw, zRec], [s0 + fw, yf1 - fw, zRec], 'concreto', FRAME);
    // recessed strip: windows and spandrels
    const w0 = s0 + fw, w1 = s1 - fw;
    pano('frente', w0, w1, yf0 + fw, yf1 - fw, zRec - 0.01, 'liso', BROWN);
    pano('frente', w0, w1, 10.7, 12.05, zRec - 0.015, 'liso', n === 1 ? 0x66635f : BROWN);
    for (let f = 0; f < 4; f++) {
      const y0 = 4.25 + f * FL, y1 = y0 + 1.27;
      ventana('frente', w0, w1, y0, y1, zRec - 0.02, {vidrio: glass[n][f], marco: WHITE, grosor: 0.05, nx: 2, ny: 1});
      caja(w0, w1, y0 - 0.04, y0, zRec - 0.1, zRec, 'concreto', 0x77675f);
      if (f === 2) {
        for (let k = 1; k < 8; k++) {
          pano('frente', w0 + 0.06, w1 - 0.06, y0 + k * 0.15, y0 + k * 0.15 + 0.03, zRec - 0.065, 'liso', 0x818b92);
        }
      }
    }
    // iron security bars on the lowest window
    for (const y of [4.32, 4.85, 5.42]) caja(w0, w1, y, y + 0.025, 0.29, 0.315, 'metal', IRON);
    for (let i = 0; i < 10; i++) {
      const x = w0 + 0.055 + i * 0.13;
      caja(x, x + 0.022, 4.25, 5.5, 0.29, 0.315, 'metal', IRON);
    }
  });
  // recessed joint between the brick bays
  pano('frente', 6.98, 7.17, B, H, zRec - 0.01, 'ladrillo', 0x74503a);
  caja(6.98, 7.17, H, TOP, zRec - 0.01, zRec + 0.15, 'ladrillo', 0x74503a);
  // light slab edge below the brick
  caja(3.85, 10.3, B, B + 0.06, zBrick - 0.015, zBrick + 0.05, 'concreto', 0xb9b2a2);

  // ---------- Ground floor ----------
  caja(0, 0.85, 0, B, zG - 0.12, zG, 'liso', 0xd6d6d2);
  caja(0, 0.86, 0, 0.75, zG - 0.14, zG, 'liso', 0x343536);
  // garage door
  pano('frente', 0.85, 3.9, 0, 2.5, zG - 0.02, 'metal', 0x6c6b6d);
  for (let k = 0; k < 4; k++) {
    const y = 0.42 + k * 0.6;
    caja(0.95, 3.8, y, y + 0.13, zG - 0.05, zG, 'metal', 0xb4b5b4);
  }
  caja(2.32, 2.37, 0, 2.5, zG - 0.055, zG, 'metal', 0x505052);
  caja(0.85, 0.95, 0, 2.5, zG - 0.07, zG, 'metal', 0x88898a);
  caja(3.8, 3.9, 0, 2.5, zG - 0.07, zG, 'metal', 0x88898a);
  caja(0.85, 3.9, 2.42, 2.52, zG - 0.07, zG, 'metal', 0x88898a);
  // concrete wall with horizontal joints
  for (let k = 1; k < 5; k++) {
    pano('frente', 3.95, 8.2, k * 0.54, k * 0.54 + 0.025, zG - 0.01, 'liso', 0x716f6a);
  }
  // building name plate
  caja(4.1, 5.6, 1.6, 2.55, zG - 0.06, zG, 'metal', 0x7f8a85);
  aviso('frente', 4.13, 5.57, 2.1, 2.52, zG - 0.07, 'Edificio Cierzo 63', {fondo: 0x7f8a85, tinta: 0x24292a});
  aviso('frente', 4.13, 5.57, 1.68, 2.1, zG - 0.07, 'Ak. 7 No. 163 - 27', {fondo: 0x7f8a85, tinta: 0x24292a});
  // lobby strip window
  ventana('frente', 5.75, 8.1, 1.65, 2.3, zG, {vidrio: 0x1d2428, marco: 0x3a3b3b, grosor: 0.05});
  // recessed entrance
  pano('frente', 8.2, 10.1, 0, B, 2.99, 'liso', 0x3c3835);
  ventana('frente', 8.3, 10.0, 0.05, 2.45, 2.98, {vidrio: 0x23292b, marco: 0x4a4a49, nx: 3, ny: 1});
  caja(8.2, 10.1, 0, 0.08, zG, 3.0, 'concreto', 0x9b9992);
  // built-in planters
  caja(4.1, 7.3, 0, 0.42, 0.45, zG, 'concreto', 0x77787a);
  caja(4.2, 7.2, 0.42, 0.75, 0.55, 1.2, 'liso', 0x65713f);
  caja(8.95, 10.3, 0, 0.6, 0.35, zG + 0.05, 'concreto', 0x6e7175);
  caja(9.03, 10.22, 0.6, 0.95, 0.43, 1.25, 'liso', 0x50632f);

  // ---------- Roof ----------
  techo(0, 10.3, 0.8, 7.2, H + 0.02, 'concreto', 0x79756e);
  techo(0.1, 10.3, 10.8, 20.2, H + 0.02, 'concreto', 0x79756e);
  const P = 0.15, PC = 0x8a8379;
  caja(0, P, H, TOP, 0.7, 7.2, 'concreto', PC);
  caja(10.3 - P, 10.3, H, TOP, zRec + 0.15, 7.2, 'concreto', PC);
  caja(P, 3.8, H, TOP, 7.2 - P, 7.2, 'concreto', PC);
  caja(7.0, 10.3 - P, H, TOP, 7.2 - P, 7.2, 'concreto', PC);
  caja(0.1, 0.1 + P, H, TOP, 10.8, 20.2, 'concreto', PC);
  caja(10.3 - P, 10.3, H, TOP, 10.8, 20.2, 'concreto', PC);
  caja(0.1 + P, 10.3 - P, H, TOP, 20.2 - P, 20.2, 'concreto', PC);
  caja(0.1 + P, 3.8, H, TOP, 10.8, 10.8 + P, 'concreto', PC);
  caja(7.0, 10.3 - P, H, TOP, 10.8, 10.8 + P, 'concreto', PC);
  // stair head, out of sight from the street
  caja(3.8, 7.0, H, 16.1, 7.5, 10.6, 'concreto', 0x918b81);
  caja(3.8, 7.0, 16.1, 16.2, 7.4, 10.7, 'concreto', 0x74706a);
  pano('fondo', 4.3, 5.2, H + 0.02, 16.0, 10.61, 'metal', 0x55585a);
  ventana('frente', 5.2, 6.4, 14.9, 15.6, 7.5, {vidrio: 0x59656b, marco: WHITE});

  // ---------- Rear facade and light wells ----------
  for (let f = 0; f < 4; f++) {
    const y0 = 3.8 + f * FL;
    ventana('fondo', 0.8, 3.0, y0, y0 + 1.5, 20.2, {vidrio: 0x5d6a72, marco: WHITE, nx: 2, ny: 1});
    ventana('fondo', 4.5, 5.9, y0 + 0.4, y0 + 1.5, 20.2, {vidrio: 0x6c777c, marco: WHITE, nx: 2, ny: 1});
    ventana('fondo', 7.3, 9.6, y0, y0 + 1.5, 20.2, {vidrio: 0x5d6a72, marco: WHITE, nx: 2, ny: 1});
    ventana('fondo', 1.0, 2.8, y0, y0 + 1.3, 7.2, {vidrio: 0x5d6a72, marco: WHITE, nx: 2, ny: 1});
    ventana('fondo', 7.8, 9.5, y0, y0 + 1.3, 7.2, {vidrio: 0x5d6a72, marco: WHITE, nx: 2, ny: 1});
    ventana('frente', 1.0, 2.8, y0, y0 + 1.3, 10.8, {vidrio: 0x5d6a72, marco: WHITE, nx: 2, ny: 1});
    ventana('frente', 7.8, 9.5, y0, y0 + 1.3, 10.8, {vidrio: 0x5d6a72, marco: WHITE, nx: 2, ny: 1});
    ventana('izq', 8.4, 9.6, y0 + 0.3, y0 + 1.3, 3.8, {vidrio: 0x6c777c, marco: WHITE});
    ventana('der', 8.4, 9.6, y0 + 0.3, y0 + 1.3, 7.0, {vidrio: 0x6c777c, marco: WHITE});
    // slab lines on the rear
    caja(0.1, 10.3, B + f * FL, B + f * FL + 0.12, 20.2, 20.23, 'concreto', 0x7b756c);
  }
  ventana('fondo', 1.0, 3.6, 0.1, 2.3, 20.2, {vidrio: 0x4b565c, marco: WHITE, nx: 3, ny: 1});
  pano('fondo', 7.6, 8.6, 0, 2.2, 20.21, 'metal', 0x5b5e60);
}
