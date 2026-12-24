export const medidas = { ancho: 38.5, fondo: 33.8, alto: 31.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xb3aaa0, PIEDRA2 = 0xa89f95, JUNTA = 0x8d857c, MARRON = 0x76594f, MARRON2 = 0x5d463e;
  const MARCO = 0x2e2a27, BRONCE = 0x453a33, VID = 0x9fb4c4, VIDOSC = 0x34424b, OSC = 0x1f1e1d, TECHO = 0x77736d;
  const sof = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------------- TOWER ----------------
  const TW = 10.4, TD = 33.8, TH = 28.9, B = 4.0;
  // ground floor: recessed under the curtain wall on the side street
  caja(0, TW, 0, B, 0, 1.4, 'concreto', PIEDRA);
  caja(1.6, TW, 0, B, 1.4, TD - 0.9, 'concreto', PIEDRA2);
  caja(0, TW, 0, B, TD - 0.9, TD, 'concreto', PIEDRA);
  caja(0.5, 1.6, 0, 0.5, 1.4, TD - 0.9, 'concreto', 0x8b6f66);
  sof(0, 1.6, 1.4, TD - 0.9, B, BRONCE);
  // body
  caja(0.12, TW, B, TH, 0.6, TD - 0.6, 'concreto', PIEDRA);
  caja(0, TW, B, TH, 0, 0.6, 'concreto', PIEDRA);
  caja(0, TW, B, TH, TD - 0.6, TD, 'concreto', PIEDRA);
  techo(0.4, TW - 0.3, 3.2, TD - 0.3, TH + 0.02, 'concreto', TECHO);

  // side-street curtain wall, 8 storeys of two rows
  for (let s = 0; s < 8; s++) {
    const y = B + s * 3.1125;
    ventana('izq', 0.6, TD - 0.6, y, y + 1.7, 0.12, {vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.06, nx: 23, ny: 1});
    ventana('izq', 0.6, TD - 0.6, y + 1.7, y + 3.1125, 0.12, {vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.06, nx: 23, ny: 1});
    caja(0.01, 0.14, y - 0.01, y + 0.12, 0.6, TD - 0.6, 'metal', BRONCE);
  }
  // recessed dark glazed lobby on the side street
  rejilla(1.8, TD - 1.2, 0.5, 3.9, 10, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 1.6, {vidrio: VIDOSC, marco: OSC, nx: 2});
  }, {margenX: 0.05, margenY: 0});

  // projecting glass strip on the main facade: 4 columns x 17 rows
  const G0 = 3.0, G1 = 9.1, GZ = -0.45, GT = 30.5;
  caja(G0, G1, B, GT, GZ, 3.2, 'liso', BRONCE);
  sof(G0, G1, GZ, 0, B, BRONCE);
  let y = B + 0.05;
  for (let r = 0; r < 17; r++) {
    const h = r % 2 === 0 ? 1.68 : 1.42;
    const y1 = Math.min(y + h, GT - 0.06);
    ventana('frente', G0 + 0.03, G1 - 0.03, y + 0.1, y1, GZ, {vidrio: VID, marco: BRONCE, grosor: 0.07, nx: 4});
    pano('izq', GZ + 0.05, -0.03, y + 0.1, y1, G0 - 0.015, 'vidrio', VID);
    pano('der', GZ + 0.05, -0.03, y + 0.1, y1, G1 + 0.015, 'vidrio', VID);
    caja(G0 - 0.03, G1 + 0.03, y - 0.05, y + 0.08, GZ - 0.1, GZ + 0.02, 'metal', BRONCE);
    y += h;
  }
  caja(G0 - 0.08, G1 + 0.08, GT - 0.02, GT + 0.12, GZ - 0.1, 3.25, 'metal', MARCO);
  // large ground-floor window below the strip
  pano('frente', 3.4, 8.75, 0.95, 4.0, -0.012, 'liso', OSC);
  ventana('frente', 3.5, 8.6, 1.1, 3.75, -0.015, {vidrio: VIDOSC, marco: BRONCE, grosor: 0.1});
  caja(3.3, 8.8, 0.92, 1.08, -0.15, 0.05, 'concreto', PIEDRA2);
  // stone joints
  for (let i = 0; i < 9; i++) {
    const yj = B + i * 3.1;
    pano('frente', 0, G0, yj, yj + 0.035, -0.012, 'liso', JUNTA);
    pano('frente', G1, TW, yj, yj + 0.035, -0.012, 'liso', JUNTA);
    pano('der', 0, TD, yj, yj + 0.035, TW + 0.012, 'liso', JUNTA);
    pano('fondo', 0, TW, yj, yj + 0.035, TD + -0.0 , 'liso', JUNTA);
  }
  // parapet
  caja(0, G0, TH, TH + 0.25, 0, 0.3, 'concreto', PIEDRA);
  caja(G1, TW, TH, TH + 0.25, 0, 0.3, 'concreto', PIEDRA);
  caja(TW - 0.3, TW, TH, TH + 0.25, 0.3, TD - 0.3, 'concreto', PIEDRA);
  caja(0, 0.3, TH, TH + 0.25, 0.3, TD - 0.3, 'metal', MARCO);
  caja(0, TW, TH, TH + 0.25, TD - 0.3, TD, 'concreto', PIEDRA);
  // lift and machine room
  caja(3.2, 9.0, TH, 31.8, 13, 21, 'concreto', PIEDRA2);
  techo(3.3, 8.9, 13.1, 20.9, 31.83, 'concreto', TECHO);
  caja(4, 6.5, TH, 30.1, 25, 28, 'metal', 0x8f9192);
  // courtyard side and back windows of the tower
  for (let s = 0; s < 8; s++) {
    const yy = B + s * 3.1 + 0.9;
    rejilla(14.5, 32.5, yy, yy + 1.6, 5, 1, (a0, a1, y0, y1) => {
      ventana('der', a0, a1, y0, y1, TW, {vidrio: VID, marco: MARCO, nx: 2});
    }, {margenX: 0.4, margenY: 0});
    ventana('fondo', 3.0, 7.6, yy, yy + 1.6, TD - 0.07, {vidrio: VID, marco: MARCO, nx: 4});
  }

  // ---------------- LOWER WING ----------------
  const WX = 37.7, WD = 13.0, WH = 18.4, F = 1.0, C = 1.3;
  const E0 = 19.8, E1 = 25.5;
  // ground floor with recessed entrance
  caja(TW, E0, 0, B, C, WD, 'concreto', PIEDRA2);
  caja(E1, WX, 0, B, C, WD, 'concreto', PIEDRA2);
  caja(E0, E1, 0, B, 2.6, WD, 'concreto', PIEDRA2);
  // upper body
  caja(TW, WX, B, WH, C, WD, 'concreto', PIEDRA);
  techo(TW + 0.1, WX - 0.3, C + 0.3, WD - 0.3, WH + 0.02, 'concreto', TECHO);
  // ground stone walls
  caja(TW, E0, 0, 3.4, F - 0.1, C, 'concreto', PIEDRA);
  caja(E1, WX, 0, 3.4, F - 0.1, C, 'concreto', PIEDRA);
  for (const yj of [1.15, 2.3]) {
    pano('frente', TW, E0, yj, yj + 0.03, F - 0.112, 'liso', JUNTA);
    pano('frente', E1, WX, yj, yj + 0.03, F - 0.112, 'liso', JUNTA);
  }
  caja(32.0, 32.5, 0, B, F - 0.2, C, 'concreto', PIEDRA);
  // dark clerestory slot between base and upper wall
  ventana('frente', TW + 0.1, E0 - 0.1, 3.42, 3.98, C, {vidrio: VIDOSC, marco: OSC, nx: 7});
  ventana('frente', E1 + 0.1, 31.95, 3.42, 3.98, C, {vidrio: VIDOSC, marco: OSC, nx: 5});
  ventana('frente', 32.55, WX - 0.1, 3.42, 3.98, C, {vidrio: VIDOSC, marco: OSC, nx: 4});

  // stone piers
  const pilas = [[TW, 12.4], [17.7, 22.3], [27.4, 32.1], [37.2, WX]];
  for (const [a, b] of pilas) {
    caja(a, b, B, WH, F, C + 0.02, 'concreto', PIEDRA);
    sof(a, b, F, C, B, PIEDRA2);
    for (let i = 1; i < 12; i++) {
      const yj = B + i * 1.2;
      pano('frente', a, b, yj, yj + 0.025, F - 0.012, 'liso', JUNTA);
    }
  }
  // cameras/lamps on the central pier
  caja(21.0, 21.15, 9.4, 9.7, F - 0.25, F + 0.02, 'metal', OSC);
  caja(21.0, 21.15, 7.9, 8.05, F - 0.15, F + 0.02, 'metal', OSC);

  // glazed bays with brown projecting balconies
  const bahias = [[12.4, 17.7], [22.3, 27.4], [32.1, 37.2]];
  for (const [a, b] of bahias) {
    pano('frente', a, b, B, WH, C - 0.012, 'liso', OSC);
    for (let r = 0; r < 4; r++) {
      const y0 = B + 0.05 + r * 1.48;
      ventana('frente', a, b, y0, y0 + 1.46, C - 0.02, {vidrio: r === 3 ? 0x7f929e : VID, marco: MARCO, grosor: 0.07, nx: 5});
    }
    // operable vent leaf
    ventana('frente', a + 0.1, a + 1.0, 8.6, 9.8, C - 0.09, {vidrio: VIDOSC, marco: OSC, grosor: 0.06});
    // lower and upper balconies
    for (const [y0, y1] of [[10.3, 11.85], [13.0, 14.5]]) {
      caja(a - 0.02, b + 0.25, y0, y1, 0.05, C, 'concreto', MARRON);
      sof(a - 0.02, b + 0.25, 0.05, C, y0, MARRON2);
      pano('frente', a, b + 0.23, (y0 + y1) / 2, (y0 + y1) / 2 + 0.025, 0.038, 'liso', MARRON2);
      for (let k = 1; k < 4; k++) {
        const xx = a + k * (b + 0.25 - a) / 4;
        pano('frente', xx, xx + 0.025, y0, y1, 0.038, 'liso', MARRON2);
      }
    }
    ventana('frente', a, b, 11.9, 12.95, C - 0.02, {vidrio: VIDOSC, marco: OSC, nx: 5});
    // upper glazing
    ventana('frente', a, b, 14.5, 15.0, C - 0.02, {vidrio: VID, marco: MARCO, nx: 5});
    for (let r = 0; r < 3; r++) {
      const y0 = 15.0 + r * 1.12;
      ventana('frente', a, b, y0, y0 + 1.1, C - 0.02, {vidrio: VID, marco: MARCO, nx: 5});
    }
    caja(a, b, WH - 0.05, WH + 0.06, F, C + 0.3, 'metal', MARCO);
  }

  // ---------------- ENTRANCE ----------------
  for (let i = 0; i < 4; i++) {
    caja(E0, E1, i * 0.225, (i + 1) * 0.225, -0.35 + i * 0.35, 2.6, 'concreto', i % 2 ? 0xb9b0a2 : 0xaea595);
  }
  sof(E0, E1, F, 2.6, B, PIEDRA2);
  sof(E0, E1, F, C, 3.45, PIEDRA2);
  caja(E0, E1, 3.45, B, F, C, 'concreto', PIEDRA);
  aviso('frente', 21.4, 23.9, 3.5, 3.95, F - 0.02, 'DESPACHO PARROQUIAL La Porciúncula', {fondo: 0xb3aaa0, tinta: 0x2a2522});
  pano('frente', E0, E1, 0.9, B, 2.585, 'liso', OSC);
  ventana('frente', 20.4, 21.45, 0.92, 3.4, 2.57, {vidrio: 0x9a9a3c, marco: BRONCE});
  ventana('frente', 21.45, 23.5, 0.92, 3.4, 2.57, {vidrio: VIDOSC, marco: BRONCE, nx: 2});
  ventana('frente', 23.5, 24.65, 0.92, 3.4, 2.57, {vidrio: VIDOSC, marco: BRONCE});
  pano('frente', 23.6, 24.55, 1.05, 3.3, 2.48, 'liso', 0xd5d6da);
  pano('frente', 23.95, 24.25, 2.2, 2.5, 2.47, 'liso', 0x5b78b5);
  pano('frente', 24.2, 24.5, 1.9, 2.2, 2.47, 'liso', 0xc75c4c);
  pano('frente', 23.9, 24.2, 1.75, 2.05, 2.47, 'liso', 0xd9b257);
  baranda('izq', -0.3, 0.88, 0.225, E0 + 0.08, {alto: 1.5, color: OSC, cada: 0.3});
  baranda('der', -0.3, 0.88, 0.225, E1 - 0.08, {alto: 1.5, color: OSC, cada: 0.3});

  // ---------------- RIGHT SIDE: projecting glazed volume ----------------
  const R = 38.4, Z0 = 3.2, Z1 = 12.4;
  caja(WX - 0.05, R, 4.6, 15.6, Z0, Z1, 'liso', BRONCE);
  sof(WX, R, Z0, Z1, 4.6, MARRON2);
  for (let s = 0; s < 3; s++) {
    const y0 = 4.75 + s * 3.62;
    ventana('der', Z0 + 0.05, Z1 - 0.05, y0 + 0.75, y0 + 3.3, R - 0.03, {vidrio: s === 1 ? 0x7f9fb8 : VID, marco: MARCO, nx: 7, ny: 2});
    pano('frente', WX + 0.03, R - 0.03, y0 + 0.75, y0 + 3.3, Z0 - 0.015, 'vidrio', VID);
    pano('fondo', WX + 0.03, R - 0.03, y0 + 0.75, y0 + 3.3, Z1 + 0.015, 'vidrio', VID);
    caja(WX, 38.48, y0, y0 + 0.65, Z0 - 0.08, Z1 + 0.08, 'metal', MARRON2);
  }
  caja(WX, 38.48, 15.5, 15.75, Z0 - 0.08, Z1 + 0.08, 'metal', MARCO);
  for (let i = 1; i < 6; i++) {
    pano('der', F, WD, B + i * 2.4, B + i * 2.4 + 0.03, WX + 0.012, 'liso', JUNTA);
  }
  ventana('der', 4.5, 11.5, 1.0, 3.3, WX, {vidrio: VIDOSC, marco: MARCO, nx: 5});

  // ---------------- WING BACK AND ROOF ----------------
  for (let s = 0; s < 5; s++) {
    const y0 = s === 0 ? 1.2 : 4.9 + (s - 1) * 3.5;
    rejilla(11.2, 37.0, y0, y0 + 1.7, 7, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, WD, {vidrio: VID, marco: MARCO, nx: 2});
    }, {margenX: 0.5, margenY: 0});
  }
  for (const [a, b] of pilas) caja(a, b, WH, WH + 0.2, F, C + 0.3, 'concreto', PIEDRA);
  caja(TW, WX, WH, WH + 0.2, WD - 0.3, WD, 'concreto', PIEDRA);
  caja(WX - 0.3, WX, WH, WH + 0.2, C + 0.3, WD - 0.3, 'concreto', PIEDRA);
  caja(18, 22, WH, WH + 1.6, 7.5, 11, 'concreto', PIEDRA2);
  caja(28, 30, WH, WH + 1.0, 8, 10, 'metal', 0x8f9192);
}
