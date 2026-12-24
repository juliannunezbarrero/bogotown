export const medidas = { ancho: 11.9, fondo: 5.1, alto: 4.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0x99968a, FAS = 0x8b8a7f, SOF = 0x67665f, LAD = 0x8a4b38;
  const MET = 0xa3a8a9, OSC = 0x2b2c2b, VID = 0x25302f, MAR = 0x35332f;
  const W = 11.9, D = 5.1;
  const bx0 = 3.0, bx1 = 9.0, bz0 = 0.8, bz1 = 4.3;   // enclosed booth
  const rx0 = 2.4, rx1 = 9.6;                         // main roof
  const gx0 = 3.7, gx1 = 8.3, gc = 6.0;               // cross gable
  const e0 = 2.5, e1 = 3.0, pk = 4.2;                 // eaves and peak

  // Booth: brick base, dark upper body
  caja(bx0, bx1, 0, 1.0, bz0, bz1, 'ladrillo', LAD);
  caja(bx0 + 0.04, bx1 - 0.04, 1.0, e0, bz0 + 0.04, bz1 - 0.04, 'liso', OSC);
  caja(bx0 - 0.04, bx1 + 0.04, 0.97, 1.05, bz0 - 0.05, bz1 + 0.05, 'concreto', CON);
  caja(bx0 - 0.03, bx1 + 0.03, 0, 0.12, bz0 - 0.03, bz1 + 0.03, 'concreto', 0x77756c);

  // Concrete posts on front and back
  const posts = [bx0, 4.9, 7.1, bx1];
  for (const x of posts) {
    caja(x - 0.13, x + 0.13, 0, e0, bz0 - 0.14, bz0 + 0.14, 'concreto', CON);
    caja(x - 0.13, x + 0.13, 0, e0, bz1 - 0.14, bz1 + 0.14, 'concreto', CON);
  }

  // Windows between posts
  for (let i = 0; i < 3; i++) {
    const a = posts[i] + 0.15, b = posts[i + 1] - 0.15;
    const o = {vidrio: VID, marco: MAR, grosor: 0.05, nx: i === 1 ? 3 : 2, ny: 1};
    ventana('frente', a, b, 1.07, 2.46, bz0 + 0.03, o);
    ventana('fondo', a, b, 1.07, 2.46, bz1 - 0.03, o);
  }
  // Small service counter and transaction hatch
  caja(7.55, 8.5, 1.0, 1.07, bz0 - 0.28, bz0 + 0.05, 'metal', 0xb0b0aa);

  // Sides: window plus door
  ventana('izq', 0.98, 4.12, 1.07, 2.46, bx0 + 0.03, {vidrio: VID, marco: MAR, grosor: 0.05, nx: 3, ny: 1});
  ventana('der', 0.98, 2.85, 1.07, 2.46, bx1 - 0.03, {vidrio: VID, marco: MAR, grosor: 0.05, nx: 2, ny: 1});
  caja(bx1 - 0.06, bx1 + 0.05, 0, 2.3, 3.05, 4.0, 'metal', 0x3a3833);
  ventana('der', 3.18, 3.87, 1.15, 2.15, bx1 + 0.05, {vidrio: VID, marco: MAR, grosor: 0.04, saliente: 0.03});
  caja(bx1 + 0.04, bx1 + 0.1, 1.0, 1.06, 3.12, 3.24, 'metal', 0xb5b5b0);

  // Deep concrete eaves, open below the cross gable
  caja(rx0, gx0, e0, e1, 0, D, 'concreto', FAS);
  caja(gx1, rx1, e0, e1, 0, D, 'concreto', FAS);
  caja(gx0, gx1, e0, e1, bz0, bz1, 'concreto', SOF);

  // Main metal roof with ridge along the facade
  const rz = D / 2, ry = 3.85;
  inclinado(rx0, rx1, e1, 0, ry, rz, 'metal', MET);
  inclinado(rx0, rx1, e1, D, ry, rz, 'metal', MET);
  for (const x of [rx0, rx1]) {
    cuad([x, e1, 0], [x, e1, D], [x, ry, rz + 0.03], [x, ry, rz - 0.03], 'concreto', FAS);
  }
  caja(rx0, rx1, ry - 0.04, ry + 0.03, rz - 0.07, rz + 0.07, 'metal', 0x898e8f);

  // Standing seams on the slopes
  for (let i = 0; i <= 12; i++) {
    const x = rx0 + 0.02 + i * (rx1 - rx0 - 0.08) / 12;
    if (x > gx0 - 0.05 && x < gx1 + 0.05) continue;
    inclinado(x, x + 0.04, e1 + 0.015, 0, ry + 0.015, rz, 'metal', 0x858b8c);
    inclinado(x, x + 0.04, e1 + 0.015, D, ry + 0.015, rz, 'metal', 0x858b8c);
  }

  // Cross gable: slopes, thick chevron fascias, recessed dark tympanums
  const th = 0.5;
  for (const x of [gx0, gx1]) {
    cuad([x, e1, 0], [gc, pk, 0], [gc, pk, D], [x, e1, D], 'metal', MET);
    for (const f of [0, 1]) {
      const z = f ? D : 0;
      const zi = f ? bz1 : bz0;
      const zt = f ? bz1 + 0.02 : bz0 - 0.02;
      const zb = f ? D - 0.18 : 0.18;
      // outer and inner faces of the chevron beam
      cuad([x, e1 - th, z], [gc, pk - th, z], [gc, pk, z], [x, e1, z], 'concreto', FAS);
      cuad([x, e1 - th, zb], [gc, pk - th, zb], [gc, pk - 0.02, zb], [x, e1 - 0.02, zb], 'concreto', SOF);
      // sloped soffit
      cuad([x, e1 - th, z], [gc, pk - th, z], [gc, pk - th, zi], [x, e1 - th, zi], 'concreto', SOF);
      // recessed tympanum
      cuad([x, e0, zt], [gc, e0, zt], [gc, pk - th, zt], [x, e0 + 0.03, zt], 'liso', 0x34332f);
    }
  }
  caja(gc - 0.07, gc + 0.07, pk - 0.06, pk + 0.04, 0, D, 'metal', 0x898e8f);
  // Beam above the windows, under the gable
  caja(gx0, gx1, e0 - 0.06, e0 + 0.12, bz0 - 0.08, bz0 + 0.05, 'concreto', CON);
  caja(gx0, gx1, e0 - 0.06, e0 + 0.12, bz1 - 0.05, bz1 + 0.08, 'concreto', CON);

  // Flat side canopies over the gates
  const cz0 = 0.55, cz1 = 4.55, ct = 2.94;
  caja(0, rx0, e0, ct, cz0, cz1, 'concreto', FAS);
  caja(rx1, W, e0, ct, cz0, cz1, 'concreto', FAS);
  caja(0, rx0, ct, ct + 0.05, cz0, cz1, 'metal', MET);
  caja(rx1, W, ct, ct + 0.05, cz0, cz1, 'metal', MET);

  // Canopy columns
  for (const x of [0.45, 11.15]) {
    for (const z of [0.8, 4.0]) {
      caja(x, x + 0.3, 0, e0, z, z + 0.3, 'concreto', CON);
      caja(x - 0.04, x + 0.34, 0, 0.15, z - 0.04, z + 0.34, 'concreto', 0x7b796f);
    }
  }

  // Address lettering on the left fascia
  aviso('frente', 0.45, 2.15, 2.58, 2.86, cz0 - 0.02, 'No. 179-03', {fondo: FAS, tinta: 0x25251f});
}
