export const medidas = { ancho: 23.8, fondo: 44.3, alto: 52.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xcfccc4, JUNTA = 0xb3b0a8, NEGRO = 0x23272c, BANDA = 0x33383d;
  const VID = 0x5f707e, VIDOSC = 0x2c363f, MARCO = 0x2a2e33, GRIS = 0x8d8c88;
  const X0 = 0.15, X1 = 16.3, ZF = 1.6, H = 3.2, TOP = 48.6, PAR = 49.4;
  const ZA = 17.5, ZB0 = 18.7, ZB1 = 25.5, ZC0 = 26.5, ZC1 = 42.4, XC = 14.7, TOPC = 45.8;
  const E0 = 4.0, E1 = 11.6, ZE = 5.0, YB = 6.1;

  // ---------- Tower: front block with recessed entrance ----------
  caja(X0, E0, 0, YB, ZF, ZA, 'concreto', PIEDRA);
  caja(E1, X1, 0, YB, ZF, ZA, 'concreto', PIEDRA);
  caja(E0, E1, 0, YB, ZE, ZA, 'liso', NEGRO);
  caja(X0, X1, YB, TOP, ZF, ZA, 'concreto', PIEDRA);
  // glazed vertical slots
  caja(X0 + 0.6, X1 - 0.6, 0, TOP - 0.4, ZA, ZB0, 'vidrio', VIDOSC);
  caja(X0, X1, 0, TOP, ZB0, ZB1, 'concreto', PIEDRA);
  caja(X0 + 0.6, XC - 0.6, 0, TOPC - 0.4, ZB1, ZC0, 'vidrio', VIDOSC);
  // rear block
  caja(X0, XC, 0, TOPC, ZC0, ZC1, 'concreto', PIEDRA);

  // ---------- Roofs and parapets ----------
  techo(X0 + 0.25, X1 - 0.25, ZF + 0.25, ZA - 0.25, TOP + 0.03, 'concreto', GRIS);
  techo(X0 + 0.25, X1 - 0.25, ZB0 + 0.25, ZB1 - 0.25, TOP + 0.03, 'concreto', GRIS);
  techo(X0 + 0.25, XC - 0.25, ZC0 + 0.25, ZC1 - 0.25, TOPC + 0.03, 'concreto', GRIS);
  const parapeto = (x0, x1, z0, z1, y0, y1) => {
    caja(x0, x1, y0, y1, z0, z0 + 0.25, 'concreto', PIEDRA);
    caja(x0, x1, y0, y1, z1 - 0.25, z1, 'concreto', PIEDRA);
    caja(x0, x0 + 0.25, y0, y1, z0 + 0.25, z1 - 0.25, 'concreto', PIEDRA);
    caja(x1 - 0.25, x1, y0, y1, z0 + 0.25, z1 - 0.25, 'concreto', PIEDRA);
  };
  parapeto(X0, X1, ZF, ZA, TOP, PAR);
  parapeto(X0, X1, ZB0, ZB1, TOP, PAR);
  parapeto(X0, XC, ZC0, ZC1, TOPC, TOPC + 0.8);
  // machine room
  caja(4.5, 12, TOP - 0.5, 52.2, 11, 24, 'concreto', 0xbdbab2);
  caja(4.3, 12.2, 52.2, 52.4, 10.8, 24.2, 'concreto', GRIS);
  for (let i = 0; i < 3; i++) ventana('frente', 5.2 + i * 2.2, 6.9 + i * 2.2, 50.2, 51.5, 11, {vidrio: VIDOSC, marco: MARCO});
  caja(5, 9.5, TOPC, TOPC + 2, 31, 36, 'metal', 0x9a9c9c);

  // ---------- Stone cladding joints on the front piers ----------
  const pj = ZF - 0.02;
  for (let y = 0.8; y < PAR - 0.2; y += 0.8) {
    const bajo = y < YB;
    pano('frente', X0, bajo ? E0 : 3.2, y, y + 0.025, pj, 'liso', JUNTA);
    pano('frente', E1, X1, y, y + 0.025, pj, 'liso', JUNTA);
  }
  for (let i = 1; i < 6; i++) {
    const x = X0 + i * 0.52;
    pano('frente', x, x + 0.02, 0, PAR, pj, 'liso', JUNTA);
  }
  for (let i = 1; i < 9; i++) {
    const x = E1 + i * 0.52;
    pano('frente', x, x + 0.02, 0, PAR, pj, 'liso', JUNTA);
  }

  // ---------- Dark band wrapping the tower ----------
  const b0 = 9.3, b1 = 9.72;
  pano('frente', X0, 3.2, b0, b1, ZF - 0.05, 'liso', BANDA);
  pano('frente', E1, X1, b0, b1, ZF - 0.05, 'liso', BANDA);
  for (const [z0, z1] of [[ZF, ZA], [ZB0, ZB1]]) {
    pano('izq', z0, z1, b0, b1, X0 - 0.04, 'liso', BANDA);
    pano('der', z0, z1, b0, b1, X1 + 0.04, 'liso', BANDA);
  }
  pano('izq', ZC0, ZC1, b0, b1, X0 - 0.04, 'liso', BANDA);
  pano('der', ZC0, ZC1, b0, b1, XC + 0.04, 'liso', BANDA);

  // ---------- Projecting glazed bay: 13 storeys ----------
  const BX0 = 3.2, BX1 = 11.65, BZ = 0.15;
  caja(BX0, BX1, YB, 48.9, BZ, ZF + 0.1, 'metal', BANDA);
  for (let k = 0; k < 13; k++) {
    const g0 = 6.9 + k * H, g1 = g0 + 2.4;
    ventana('frente', BX0 + 0.06, BX1 - 0.06, g0, g1, BZ, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 6, ny: 1});
    ventana('izq', BZ + 0.06, ZF - 0.08, g0, g1, BX0, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.04});
    ventana('der', BZ + 0.06, ZF - 0.08, g0, g1, BX1, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.04});
    // joint line in the spandrel
    pano('frente', BX0, BX1, g1 + 0.38, g1 + 0.42, BZ - 0.02, 'liso', 0x16191c);
  }
  // soffit with downlights
  cuad([BX0, YB - 0.01, BZ], [BX1, YB - 0.01, BZ], [BX1, YB - 0.01, ZF], [BX0, YB - 0.01, ZF], 'liso', 0x1b1e22);
  cuad([E0, YB - 0.01, ZF], [E1, YB - 0.01, ZF], [E1, YB - 0.01, ZE], [E0, YB - 0.01, ZE], 'liso', 0x1b1e22);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) {
    const x = 4.7 + i * 1.5, z = 0.8 + j * 2;
    cuad([x, YB - 0.04, z], [x + 0.18, YB - 0.04, z], [x + 0.18, YB - 0.04, z + 0.18], [x, YB - 0.04, z + 0.18], 'liso', 0xfff2d0);
  }

  // ---------- Entrance: steps, landing, black glass wall ----------
  for (let i = 0; i < 5; i++) {
    caja(E0, X1, i * 0.16, (i + 1) * 0.16, -0.2 + i * 0.36, ZF + 0.05, 'concreto', i % 2 ? 0xb5b0a3 : 0xbdb8ab);
  }
  caja(E0, E1, 0, 0.8, ZF, ZE, 'concreto', 0xb5b0a3);
  ventana('frente', E0 + 0.05, E1 - 0.05, 3.45, 6.0, ZE, {vidrio: 0x1d242b, marco: 0x15181b, nx: 5, ny: 2, grosor: 0.05});
  ventana('frente', E0 + 0.05, 6.4, 0.85, 3.4, ZE, {vidrio: 0x46525a, marco: 0x15181b, nx: 2, ny: 1});
  ventana('frente', 6.4, 9.2, 0.82, 3.4, ZE, {vidrio: 0x6b6555, marco: 0x15181b, nx: 2, ny: 1, grosor: 0.1, saliente: 0.12});
  ventana('frente', 9.2, E1 - 0.05, 0.85, 3.4, ZE, {vidrio: 0x46525a, marco: 0x15181b, nx: 2, ny: 1});
  caja(7.65, 7.71, 1.5, 2.4, ZE - 0.2, ZE, 'metal', 0xb8babb);
  caja(7.89, 7.95, 1.5, 2.4, ZE - 0.2, ZE, 'metal', 0xb8babb);

  // ---------- Lettering on the piers ----------
  aviso('frente', 0.7, 3.5, 2.75, 3.05, ZF - 0.05, 'CARRERA 7 Nº 74B-56/64', {fondo: PIEDRA, tinta: 0x3a3835});
  aviso('frente', 13.3, 14.7, 3.62, 3.82, ZF - 0.05, 'EDIFICIO', {fondo: PIEDRA, tinta: 0x3a3835});
  aviso('frente', 12.0, 16.0, 3.34, 3.58, ZF - 0.05, 'CORPORACION FINANCIERA DE CALDAS S.A.', {fondo: PIEDRA, tinta: 0x3a3835});
  aviso('frente', 12.4, 15.6, 2.88, 3.28, ZF - 0.05, 'CORFICALDAS S.A.', {fondo: PIEDRA, tinta: 0x2e2c2a});

  // ---------- Side facades ----------
  const op = {vidrio: 0x46535f, marco: MARCO, grosor: 0.06, saliente: 0.04};
  for (let s = 0; s < 15; s++) {
    const y0 = 0.55 + s * H, y1 = y0 + 1.95;
    for (let c = 0; c < 5; c++) {
      const z = 2.8 + c * 2.9;
      ventana('izq', z, z + 1.7, y0, y1, X0, op);
      if (s >= 2) ventana('der', z, z + 1.7, y0, y1, X1, op);
    }
    for (let c = 0; c < 2; c++) {
      const z = 19.7 + c * 3;
      ventana('izq', z, z + 1.7, y0, y1, X0, op);
      if (s >= 2) ventana('der', z, z + 1.7, y0, y1, X1, op);
    }
    // floor lines across the glazed slots
    const yl = (s + 1) * H - 0.3;
    if (s < 14) {
      pano('izq', ZA, ZB0, yl, yl + 0.4, X0 + 0.57, 'metal', MARCO);
      pano('izq', ZB1, ZC0, yl, yl + 0.4, X0 + 0.57, 'metal', MARCO);
      if (s >= 2) {
        pano('der', ZA, ZB0, yl, yl + 0.4, X1 - 0.57, 'metal', MARCO);
        pano('der', ZB1, ZC0, yl, yl + 0.4, XC - 0.57, 'metal', MARCO);
      }
      // rear block: flat glazing
      for (let c = 0; c < 5; c++) {
        const z = 27.6 + c * 2.95;
        pano('izq', z, z + 1.7, y0, y1, X0 - 0.03, 'vidrio', 0x46535f);
        if (s >= 2 || z > 38.2) pano('der', z, z + 1.7, y0, y1, XC + 0.03, 'vidrio', 0x46535f);
      }
      for (let c = 0; c < 5; c++) {
        const x = 1.2 + c * 2.75;
        pano('fondo', x, x + 1.7, y0, y1, ZC1 + 0.03, 'vidrio', 0x46535f);
      }
    }
  }

  // ---------- Two-storey side annex with terrace ----------
  const AZ = 8.2, AY = 6.4, AX = 22.0, AR = 23.5;
  caja(X1, AX, 2.9, AY, AZ, 14, 'concreto', PIEDRA);
  caja(X1, 18.8, 0, 2.9, AZ, 14, 'concreto', PIEDRA);
  caja(18.8, AX, 0, 2.9, 11.5, 14, 'liso', NEGRO);
  caja(AX, AR, 0, 6.7, 8.05, 14, 'concreto', 0xc6c3ba);
  caja(X1, 22.5, 0, AY, 14, ZB1, 'concreto', PIEDRA);
  caja(XC, 22.5, 0, AY, ZB1, 38, 'concreto', PIEDRA);
  cuad([18.8, 2.89, AZ], [AX, 2.89, AZ], [AX, 2.89, 11.5], [18.8, 2.89, 11.5], 'liso', 0x55534f);
  techo(X1, AX, AZ + 0.25, 14, AY + 0.03, 'concreto', GRIS);
  techo(X1, 22.25, 14, ZB1, AY + 0.03, 'concreto', GRIS);
  techo(XC, 22.25, ZB1, 37.75, AY + 0.03, 'concreto', GRIS);
  caja(X1, AX, AY, 6.7, AZ, AZ + 0.25, 'concreto', PIEDRA);
  caja(22.25, 22.5, AY, 6.7, 14, 38, 'concreto', PIEDRA);
  caja(XC, 22.25, AY, 6.7, 37.75, 38, 'concreto', PIEDRA);
  baranda('frente', X1, AX, 6.7, AZ + 0.12, {alto: 1.2, color: 0x2b2b2b, cada: 0.3});
  baranda('der', 8.3, 13.9, 6.7, 22.2, {alto: 1.2, color: 0x2b2b2b, cada: 0.4});
  baranda('der', 14, 37.9, 6.7, 22.38, {alto: 1.2, color: 0x2b2b2b, cada: 0.8});
  // ribbon window and ground floor
  ventana('frente', X1 + 0.1, AX - 0.1, 3.95, 5.65, AZ, {vidrio: 0x3a464f, marco: MARCO, nx: 5, ny: 1});
  ventana('frente', X1 + 0.1, 18.45, 0.9, 2.75, AZ, {vidrio: 0x2f3a42, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 18.9, AX - 0.1, 0.05, 2.75, 11.5, {vidrio: 0x3b4144, marco: 0x202326, nx: 4, ny: 2});
  aviso('frente', 22.7, 23.1, 2.5, 2.75, 8.02, '74B-64', {fondo: 0x1f7a4a, tinta: 0xffffff});
  // rear windows of the annex
  rejilla(15.2, 22.2, 0.6, 6.1, 3, 2, (a0, a1, y0, y1) => {
    pano('fondo', a0, a1, y0, y1, 38.03, 'vidrio', 0x46535f);
  }, {margenX: 0.35, margenY: 0.45});
}
