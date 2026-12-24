export const medidas = { ancho: 18.9, fondo: 28.7, alto: 22.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9633f, LAD2 = 0x8f5134, NEG = 0x181a20, NEG2 = 0x101216, JUN = 0x34373f;
  const VID = 0xa9bcc9, MAR = 0xd9dcdc, OSC = 0x2b333a, GRIS = 0x8a8883, MET = 0xc9d0d2;
  const H = 19.7, F = 0.2, B = 28.5, PISO = 2.95, S0 = 5.2, HV = 1.92;
  const XD = 4.3, YD = 5.5;                       // diagonal between granite and brick
  const diagY = x => x <= XD ? H : H - (x - XD) * (H - YD) / (15 - XD);
  const diagX = y => y <= YD ? 15 : XD + (H - y) * (15 - XD) / (H - YD);

  // ---------- main tower ----------
  caja(4, 15, 0, 3.5, 0.9, B, 'liso', NEG);
  caja(4, 15, 3.5, 19.2, F, B, 'ladrillo', LAD);
  cuad([4, 3.49, F], [15, 3.49, F], [15, 3.49, 0.95], [4, 3.49, 0.95], 'liso', 0x3a3c40);
  // parapets and roof
  caja(4, 15, 19.2, H, F, F + 0.25, 'ladrillo', LAD);
  caja(4, 15, 19.2, H, B - 0.25, B, 'ladrillo', LAD);
  caja(4, 4.25, 19.2, H, F + 0.25, B - 0.25, 'ladrillo', LAD);
  caja(14.75, 15, 19.2, H, F + 0.25, B - 0.25, 'ladrillo', LAD);
  techo(4.25, 14.75, F + 0.25, B - 0.25, 19.22, 'concreto', GRIS);

  // black granite skin with the diagonal cut
  const zg = F - 0.03;
  cuad([4, 3.5, zg], [XD, 3.5, zg], [XD, H, zg], [4, H, zg], 'liso', NEG);
  cuad([XD, 3.5, zg], [15, 3.5, zg], [15, YD, zg], [XD, H, zg], 'liso', NEG);

  // panel joints
  const zj = zg - 0.012;
  const vx = [4.8, 6.85, 8.45, 10.5, 12.05, 14.1];
  for (const x of [4.75, 6.9, 7.65, 8.4, 10.55, 11.3, 12.0, 14.15]) {
    const y = diagY(x);
    pano('frente', x - 0.012, x + 0.012, 3.5, y, zj, 'liso', JUN);
    if (y < H - 0.2) pano('frente', x - 0.01, x + 0.01, y, H, zj, 'liso', LAD2);
  }
  for (let i = 0; i < 5; i++) {
    const s = S0 + i * PISO;
    for (const y of [s - 0.06, s + HV + 0.06, s + HV + 0.55]) {
      const x = diagX(y);
      pano('frente', 4, x, y - 0.012, y + 0.012, zj, 'liso', JUN);
      if (x < 14.9) pano('frente', x, 15, y - 0.01, y + 0.01, zj, 'liso', LAD2);
    }
  }

  // main facade windows: narrow opening sash at left + large fixed pane
  for (let i = 0; i < 5; i++) {
    const s = S0 + i * PISO;
    for (let c = 0; c < 3; c++) {
      const a = vx[c * 2], b = vx[c * 2 + 1];
      ventana('frente', a, a + 0.36, s, s + HV, zg - 0.015, {vidrio: 0x8fa5b5, marco: MAR, grosor: 0.06, saliente: 0.09});
      ventana('frente', a + 0.36, b, s, s + HV, zg - 0.015, {vidrio: VID, marco: MAR, grosor: 0.06, saliente: 0.06});
    }
  }

  // ---------- ground floor of the tower ----------
  caja(4, 4.5, 0, 3.5, F, 0.95, 'liso', NEG);
  caja(11.3, 12.2, 0, 3.5, F, 0.95, 'liso', NEG);
  caja(14.8, 15, 0, 3.5, F, 0.95, 'liso', NEG);
  ventana('frente', 4.5, 7.05, 0.05, 3.4, 0.88, {vidrio: 0x66757c, marco: MET, grosor: 0.05, nx: 2});
  ventana('frente', 8.6, 11.3, 0.05, 3.4, 0.88, {vidrio: 0x66757c, marco: MET, grosor: 0.05, nx: 2});
  ventana('frente', 7.05, 8.6, 0.05, 3.4, 0.89, {vidrio: 0x33261d, marco: 0x4a3a2c, grosor: 0.06, nx: 2});
  ventana('frente', 12.2, 14.8, 0.05, 3.4, 0.88, {vidrio: 0x56636b, marco: MET, grosor: 0.05, nx: 3});
  // frosted bands on the shopfront glass
  pano('frente', 4.7, 6.9, 1.2, 1.32, 0.8, 'liso', 0xb9c2c4);
  pano('frente', 8.8, 11.1, 1.2, 1.32, 0.8, 'liso', 0xb9c2c4);
  aviso('frente', 12.7, 14.3, 2.75, 3.05, 0.8, '93 PARK', {fondo: 0x56636b, tinta: 0xd8dcdc});

  // canopy: glass sheet with a white tubular edge
  inclinado(3.2, 14.8, 4.5, -1.0, 4.62, F, 'vidrio', 0x9fb0b4);
  cuad([3.2, 4.47, -1.0], [14.8, 4.47, -1.0], [14.8, 4.58, F], [3.2, 4.58, F], 'vidrio', 0x8b9da2);
  caja(3.1, 14.9, 4.42, 4.62, -1.16, -0.98, 'metal', 0xdfe5e5);
  cuad([3.1, 4.42, -1.16], [14.9, 4.42, -1.16], [14.9, 4.42, -0.98], [3.1, 4.42, -0.98], 'metal', 0xdfe5e5);
  for (const x of [4.3, 6.4, 8.5, 10.6, 12.7, 14.6]) {
    caja(x - 0.04, x + 0.04, 4.36, 4.5, -1.0, F, 'metal', MET);
    cuad([x - 0.04, 4.36, -1], [x + 0.04, 4.36, -1], [x + 0.04, 4.36, F], [x - 0.04, 4.36, F], 'metal', MET);
  }

  // ---------- left low wing ----------
  caja(0, 4, 0, 6.0, 1.3, 1.75, 'liso', NEG);
  caja(0, 4, 0, 4.5, 1.75, 28.6, 'ladrillo', LAD);
  techo(0, 4, 1.75, 28.6, 4.52, 'concreto', GRIS);
  for (const x of [1.0, 2.2, 3.4]) pano('frente', x - 0.012, x + 0.012, 0.8, 6.0, 1.285, 'liso', JUN);
  for (const y of [3.65, 4.6, 5.3]) pano('frente', 0, 4, y - 0.012, y + 0.012, 1.285, 'liso', JUN);
  ventana('frente', 1.15, 3.2, 0.95, 3.4, 1.27, {vidrio: OSC, marco: 0x4b5055, grosor: 0.06});
  aviso('frente', 1.05, 2.35, 3.86, 4.2, 1.26, '13-71/85', {fondo: NEG, tinta: 0xe4e6e6});
  // granite planter / bench
  caja(0, 4, 0, 0.3, 0.75, 1.3, 'liso', NEG2);
  caja(0, 4, 0.3, 0.72, 0.45, 1.3, 'liso', NEG);
  cuad([0, 0.3, 0.45], [4, 0.3, 0.45], [4, 0.3, 0.76], [0, 0.3, 0.76], 'liso', NEG2);
  for (let i = 0; i < 7; i++) {
    caja(0.3 + i * 0.42, 0.72 + i * 0.42, 0.72, 0.92 + (i % 3) * 0.05, 0.85, 1.2, 'liso', i % 2 ? 0x8f9c2e : 0xa5ab35);
  }

  // ---------- left side of the tower ----------
  pano('izq', F, 4.6, 3.5, H, 3.97, 'vidrio', 0x3a4048);
  pano('izq', F, 1.3, 3.5, 6, 3.96, 'liso', NEG);
  for (let i = 0; i < 5; i++) {
    const s = S0 + i * PISO;
    pano('izq', F, 4.6, s + HV + 0.5, s + HV + 0.53, 3.955, 'liso', JUN);
    pano('izq', 4.6, B, s + HV + 0.5, s + HV + 0.53, 3.985, 'liso', LAD2);
    for (let k = 0; k < 6; k++) {
      const z = 6.2 + k * 3.65;
      ventana('izq', z, z + 1.5, s, s + HV, 3.98, {vidrio: 0x8fa3b0, marco: MAR, nx: 2});
    }
  }
  pano('izq', 1.7, 1.73, 6, H, 3.955, 'liso', JUN);
  pano('izq', 3.15, 3.18, 6, H, 3.955, 'liso', JUN);

  // ---------- right side: portal with the hotel sign ----------
  caja(15, 18.9, 4.7, 8.6, 5.0, B, 'ladrillo', LAD);
  caja(15, 18.9, 3.9, 4.7, 5.0, 14, 'liso', NEG);
  cuad([15, 3.89, 5], [18.9, 3.89, 5], [18.9, 3.89, 14], [15, 3.89, 14], 'liso', 0xb5b2aa);
  caja(15, 18.9, 0, 4.7, 14, B, 'ladrillo', LAD2);
  caja(18.65, 18.9, 0, 3.9, 5.0, 14, 'ladrillo', LAD2);
  pano('frente', 15, 18.65, 0, 3.89, 13.96, 'liso', 0x211f1f);
  pano('der', 5, 14, 0, 3.89, 15.03, 'liso', 0x3a2a24);
  techo(15, 18.9, 5, B, 8.62, 'concreto', GRIS);
  caja(15, 18.9, 8.6, 8.8, 5.0, 5.2, 'ladrillo', LAD);
  caja(18.7, 18.9, 8.6, 8.8, 5.2, B, 'ladrillo', LAD);
  // ground glass and granite band wrapping the corner
  pano('der', F, 5, 3.5, 4.7, 15.02, 'liso', NEG);
  ventana('der', 1.0, 4.8, 0.05, 3.4, 15.01, {vidrio: 0x74858a, marco: MET, grosor: 0.05, nx: 3});
  // sign: red diamond + lettering
  const dia = (r, z, c) => cuad([16.15, 6.75 - r, z], [16.15 + r, 6.75, z], [16.15, 6.75 + r, z], [16.15 - r, 6.75, z], 'liso', c);
  dia(0.72, 4.96, 0xd9d4cf);
  dia(0.65, 4.945, 0x8c1d2c);
  aviso('frente', 15.84, 16.46, 6.57, 6.93, 4.93, 'BW', {fondo: 0x8c1d2c, tinta: 0xffffff});
  aviso('frente', 17.2, 18.3, 7.02, 7.45, 4.95, 'Best', {fondo: LAD, tinta: 0x25262b});
  aviso('frente', 16.9, 18.7, 6.55, 7.0, 4.95, 'Western', {fondo: LAD, tinta: 0x25262b});
  aviso('frente', 17.15, 18.45, 6.08, 6.5, 4.95, 'PLUS', {fondo: LAD, tinta: 0x8c1d2c});
  aviso('frente', 16.7, 18.7, 5.6, 5.93, 4.95, '93 Park Hotel', {fondo: LAD, tinta: 0x25262b});
  aviso('frente', 15.4, 17.4, 4.05, 4.4, 4.97, 'Bienvenidos', {fondo: 0x3b8fc4, tinta: 0xffffff});

  // rear volume, slightly wider than the front body
  caja(15, 16.2, 8.6, 19.5, 14, B, 'ladrillo', LAD);
  techo(15, 16.2, 14, B, 19.52, 'concreto', GRIS);
  // right side windows: blank front wall, vertical strip, small windows behind
  for (let i = 1; i < 5; i++) {
    const s = S0 + i * PISO;
    const y0 = Math.max(s, 8.75);
    if (i < 4) ventana('der', 11.9, 13.5, y0, s + 2.3, 15.02, {vidrio: 0x93a7b3, marco: MAR, nx: 2});
    for (let k = 0; k < 4; k++) {
      const z = 16 + k * 3.2;
      ventana('der', z, z + 0.8, y0 + 0.2, s + 1.7, 16.22, {vidrio: 0x93a7b3, marco: MAR});
    }
    pano('der', F, 14, s + HV + 0.5, s + HV + 0.525, 15.012, 'liso', LAD2);
  }

  // dark footbridge leaving the right side near the top
  caja(15, 18.9, 16.9, 17.8, 11.9, 13.8, 'metal', 0x25252b);
  cuad([15, 16.9, 11.9], [18.9, 16.9, 11.9], [18.9, 16.9, 13.8], [15, 16.9, 13.8], 'metal', 0x202026);
  baranda('frente', 15, 18.9, 17.8, 11.95, {alto: 1.1, color: MET, vidrio: 0xb9cdd4});
  baranda('fondo', 15, 18.9, 17.8, 13.75, {alto: 1.1, color: MET, vidrio: 0xb9cdd4});
  ventana('der', 12.2, 13.5, 17.82, 19.1, 15.02, {vidrio: OSC, marco: 0x55585c});

  // ---------- back facade ----------
  for (let i = 0; i < 5; i++) {
    const s = S0 + i * PISO;
    for (let c = 0; c < 3; c++) {
      ventana('fondo', vx[c * 2], vx[c * 2 + 1], s, s + HV, B + 0.01, {vidrio: 0x93a7b3, marco: MAR, nx: 2});
    }
    pano('fondo', 4, 15, s + HV + 0.5, s + HV + 0.53, B + 0.015, 'liso', LAD2);
  }
  ventana('fondo', 6, 8, 0.05, 2.5, B + 0.01, {vidrio: OSC, marco: 0x55585c, nx: 2});
  ventana('fondo', 10, 13, 1, 2.8, B + 0.01, {vidrio: OSC, marco: 0x55585c, nx: 3});

  // ---------- roof ----------
  baranda('frente', 4.3, 14.8, H, F + 0.15, {alto: 0.4, color: MET, vidrio: 0xb9cdd4});
  baranda('der', 0.4, 11.5, H, 14.88, {alto: 0.4, color: MET, vidrio: 0xb9cdd4});
  // roof planting behind the parapet
  for (let i = 0; i < 9; i++) {
    const x = 7.6 + i * 0.6;
    caja(x, x + 0.3, 19.2, 19.85 + (i % 3) * 0.1, 0.6, 0.85, 'liso', i % 2 ? 0x56663c : 0x6a7547);
  }
  // stair / lift core
  caja(10.5, 16, 19.2, 22.0, 16, 21, 'ladrillo', LAD);
  caja(10.4, 16.1, 22.0, 22.2, 15.9, 21.1, 'concreto', 0x77736c);
  ventana('frente', 11.2, 12.2, 19.3, 21.4, 15.98, {vidrio: OSC, marco: 0x55585c});
  ventana('izq', 17.5, 19.5, 20.2, 21.3, 10.48, {vidrio: 0x93a7b3, marco: MAR, nx: 2});
  // terrace pergola
  for (const x of [11.2, 14.6]) for (const z of [12.2, 15.6])
    caja(x, x + 0.14, 19.2, 21.2, z, z + 0.14, 'metal', 0x3a3632);
  caja(11.1, 14.85, 21.2, 21.38, 12.1, 12.35, 'metal', 0x3a3632);
  caja(11.1, 14.85, 21.2, 21.38, 15.55, 15.8, 'metal', 0x3a3632);
  for (let i = 0; i < 10; i++) {
    const x = 11.15 + i * 0.4;
    caja(x, x + 0.08, 21.38, 21.52, 11.9, 16, 'metal', 0x4a443e);
  }
  // mechanical units
  caja(5.5, 7.5, 19.2, 20.4, 18, 20, 'metal', 0x9a9d9d);
  caja(5.5, 7.0, 19.2, 20.2, 22, 23.6, 'metal', 0x9a9d9d);
}
