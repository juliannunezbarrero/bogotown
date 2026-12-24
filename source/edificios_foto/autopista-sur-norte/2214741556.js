export const medidas = { ancho: 25.2, fondo: 13.6, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CLARO = 0xb9bcbf, JUNTA = 0x8d9195, RIB = 0xa9adb0;
  const NEGRO = 0x25272c, OSC = 0x3a3d43, OSC2 = 0x4b4f55;
  const GRIS = 0x85888a, VID = 0x4a5a66, MARCO = 0x9a9da0;

  // ---------- main volumes ----------
  // dark base, recessed below the cladding
  caja(0, 24, 0, 8.4, 3.2, 13.6, 'liso', NEGRO);
  // light clad left wing
  caja(0, 15.2, 8.4, 15.3, 2, 13.6, 'metal', CLARO);
  // core behind the corner box
  caja(15.2, 24, 8.4, 15.1, 3.2, 13.6, 'liso', OSC);
  // tall dark fin
  caja(15, 18.2, 0, 16.6, 0, 5.4, 'liso', OSC);
  // cantilevered corrugated corner box
  caja(18.2, 25.1, 8.4, 15.6, 2, 6.1, 'metal', CLARO);
  pano('frente', 18.2, 25.1, 8.4, 8.6, 1.97, 'liso', NEGRO);
  pano('der', 2, 6.1, 8.4, 8.6, 25.13, 'liso', NEGRO);
  // dark side panel, down to the ground
  caja(23.8, 24.6, 0, 15.4, 6.1, 10.6, 'liso', OSC2);
  // light rear section on the right side
  caja(23.8, 24.8, 4.2, 14.8, 10.6, 13.6, 'metal', CLARO);

  // ---------- light stripe on the fin ----------
  caja(15.65, 17.45, 3.4, 16.2, -0.06, 0.05, 'metal', CLARO);
  for (let y = 4.2; y < 16; y += 0.8) {
    pano('frente', 15.65, 17.45, y, y + 0.05, -0.075, 'liso', RIB);
  }

  // ---------- cladding: fine ribs and strong joints ----------
  for (let i = 1; i < 24; i++) {
    const y = 8.4 + i * 0.3;
    if (i % 6 === 0) {
      caja(18.2, 25.15, y - 0.04, y + 0.04, 1.95, 6.1, 'metal', JUNTA);
      if (y < 15.2) caja(0, 15.05, y - 0.04, y + 0.04, 1.95, 2.1, 'metal', JUNTA);
    } else {
      pano('frente', 18.2, 25.1, y - 0.025, y + 0.025, 1.98, 'liso', RIB);
      pano('der', 2, 6.1, y - 0.025, y + 0.025, 25.12, 'liso', RIB);
      if (y < 15.2) pano('frente', 0, 15, y - 0.025, y + 0.025, 1.98, 'liso', RIB);
    }
  }
  // corner trims of the box
  caja(25.04, 25.16, 8.4, 15.6, 1.94, 2.06, 'metal', JUNTA);
  caja(25.04, 25.16, 8.4, 15.6, 6.0, 6.12, 'metal', JUNTA);
  // vertical joints of the left wing
  for (let x = 3; x < 15; x += 3) {
    pano('frente', x - 0.03, x + 0.03, 8.4, 15.3, 1.94, 'liso', JUNTA);
  }
  // rear light section: horizontal lines
  for (let y = 4.7; y < 14.7; y += 0.5) {
    pano('der', 10.6, 13.6, y, y + 0.08, 24.82, 'liso', JUNTA);
  }
  // dark side panel joints
  for (let y = 1.8; y < 15.2; y += 1.8) {
    pano('der', 6.1, 10.6, y, y + 0.05, 24.62, 'liso', NEGRO);
  }
  pano('der', 8.32, 8.38, 0, 15.4, 24.625, 'liso', NEGRO);

  // ---------- front, lower floors ----------
  // small window under the box
  ventana('frente', 19.6, 21.3, 5.7, 6.8, 3.2, {vidrio: VID, marco: MARCO, nx: 2});
  // glazed entrance and light column
  ventana('frente', 19.2, 21.6, 0.05, 2.7, 3.2, {vidrio: 0x2f3a42, marco: 0x15171a, nx: 2, ny: 2});
  caja(18.9, 22.2, 2.85, 3.0, 2.3, 3.25, 'metal', 0x1b1d20);
  caja(22.4, 22.75, 0, 3.4, 2.9, 3.25, 'liso', 0xd2d3d0);
  pano('frente', 18.2, 24, 4.2, 4.28, 3.18, 'liso', OSC2);
  // left wing base
  rejilla(0.6, 14.6, 5.2, 7.0, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.2, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.5, margenY: 0.15});
  // roller door and shop-type glazing
  caja(0.8, 5.4, 0, 3.6, 3.12, 3.25, 'metal', 0x555a5f);
  for (let y = 0.4; y < 3.5; y += 0.4) {
    pano('frente', 0.8, 5.4, y, y + 0.05, 3.1, 'liso', 0x3b3f43);
  }
  ventana('frente', 6.4, 9.8, 0.4, 3.2, 3.2, {vidrio: VID, marco: 0x15171a, nx: 3});
  ventana('frente', 10.6, 14.0, 0.4, 3.2, 3.2, {vidrio: VID, marco: 0x15171a, nx: 3});
  pano('frente', 0, 15, 4.2, 4.28, 3.18, 'liso', OSC2);

  // ---------- right side, lower floors ----------
  ventana('der', 3.9, 5.5, 5.7, 6.8, 24, {vidrio: VID, marco: MARCO, nx: 2});
  caja(23.9, 24.06, 0, 2.6, 11.2, 13.0, 'metal', 0x555a5f);

  // ---------- dark railing fence with gate ----------
  baranda('frente', 18.2, 25.05, 0, 0.12, {alto: 2.5, color: 0x17181b, cada: 0.22});
  baranda('der', 0.12, 13.5, 0, 25.05, {alto: 2.5, color: 0x17181b, cada: 0.22});
  for (const x of [18.25, 21.6, 25.05]) {
    caja(x - 0.07, x + 0.07, 0, 2.65, 0.05, 0.19, 'metal', 0x17181b);
  }
  for (const z of [3.5, 6.9, 10.2, 13.45]) {
    caja(24.98, 25.12, 0, 2.65, z - 0.07, z + 0.07, 'metal', 0x17181b);
  }

  // ---------- back and left party wall ----------
  rejilla(1, 23, 1.0, 8.0, 6, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 13.6, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.9, margenY: 0.9});
  pano('izq', 3.2, 13.6, 0, 8.4, -0.0, 'concreto', GRIS);
  for (let y = 10.2; y < 15; y += 1.8) {
    pano('fondo', 0, 15.2, y, y + 0.07, 13.6, 'liso', JUNTA);
  }

  // ---------- roof ----------
  techo(0.2, 15, 2.2, 13.4, 15.32, 'concreto', GRIS);
  techo(15.2, 23.8, 6.2, 13.4, 15.12, 'concreto', GRIS);
  techo(18.4, 24.9, 2.2, 5.9, 15.62, 'concreto', GRIS);
  // parapet caps
  caja(0, 15, 15.3, 15.5, 2, 2.2, 'metal', JUNTA);
  caja(0, 0.2, 15.3, 15.5, 2.2, 13.6, 'metal', JUNTA);
  caja(0.2, 15.2, 15.3, 15.5, 13.4, 13.6, 'metal', JUNTA);
  caja(15.2, 23.8, 15.1, 15.4, 13.4, 13.6, 'metal', OSC);
  caja(18.2, 25.1, 15.6, 15.7, 2, 2.15, 'metal', JUNTA);
  caja(24.95, 25.1, 15.6, 15.7, 2.15, 6.1, 'metal', JUNTA);
  // low rooftop equipment
  caja(4, 6.2, 15.3, 16.2, 8, 9.8, 'metal', 0x9a9da0);
  caja(8, 9.6, 15.3, 16.1, 8, 9.6, 'metal', 0x9a9da0);
}
