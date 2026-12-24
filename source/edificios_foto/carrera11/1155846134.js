export const medidas = { ancho: 16.7, fondo: 33.4, alto: 28.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1b1e21, MARCO = 0x23282c, LOSA = 0xc9cac4, PANEL = 0x9fb6c2, JUNTA = 0x56646c;
  const CREMA = 0xbfb3a6, PARDO = 0x8f7d70, VID = 0x46545c, VID2 = 0x5f6e75, VID3 = 0x37434a;
  const Y0 = 5.7, H = 3.25, N = 6;
  const YT = Y0 + N * H; // 25.2
  const X0 = 4.87, X1 = 16.63, Z0 = 0.12, ZP = 28.1;
  const GX0 = 5.6, GX1 = 15.7, GZ = 1.1;

  // ---------- main volumes ----------
  caja(GX0, GX1, 0, Y0 + 0.1, GZ, 28.8, 'liso', NEGRO);
  caja(5.15, 16.35, Y0 + 0.05, YT + 0.1, 0.4, 28.8, 'liso', MARCO);
  // plain rear-left volume and rear core
  caja(0.15, 5.4, 0, 24.7, 13.5, 28.95, 'liso', CREMA);
  caja(0.15, 15.95, 0, 24.7, 28.85, 33.25, 'liso', CREMA);
  // end pier closing the side curtain wall
  caja(15.6, 16.63, 0, 26.6, ZP, 28.9, 'liso', PARDO);

  // ---------- floor bands: slab edge + pale glass spandrels ----------
  const tono = (i, k) => [VID, VID3, VID, VID2, VID3][(i * 3 + k * 2) % 5];
  for (let k = 0; k <= N; k++) {
    const y = Y0 + k * H;
    const s = k === 0 ? 0.36 : 0.25;
    if (k < N) {
      caja(X0, X1, y, y + s, Z0, ZP, 'concreto', LOSA);
      caja(X0 + 0.04, X1 - 0.04, y + s, y + 1.15, Z0 + 0.04, ZP, 'liso', JUNTA);
    } else {
      caja(X0, X1, y, y + s, Z0, 28.85, 'concreto', LOSA);
      // hollow parapet
      caja(X0 + 0.04, X1 - 0.04, y + s, y + 1.15, Z0 + 0.04, Z0 + 0.24, 'liso', JUNTA);
      caja(X1 - 0.24, X1 - 0.04, y + s, y + 1.15, Z0 + 0.24, ZP, 'liso', JUNTA);
      caja(X0 + 0.04, X0 + 0.24, y + s, y + 1.15, Z0 + 0.24, 28.65, 'liso', JUNTA);
      caja(X0 + 0.04, 15.7, y + s, y + 1.15, 28.65, 28.85, 'liso', CREMA);
    }
    rejilla(X0 + 0.04, X1 - 0.04, y + s + 0.03, y + 1.12, 9, 1, (a, b, c, d) => {
      pano('frente', a + 0.03, b - 0.03, c, d, Z0 + 0.02, 'liso', PANEL);
    });
    rejilla(Z0 + 0.04, ZP, y + s + 0.03, y + 1.12, 21, 1, (a, b, c, d) => {
      pano('der', a + 0.03, b - 0.03, c, d, X1 - 0.02, 'liso', PANEL);
    });
    rejilla(Z0 + 0.04, 13.5, y + s + 0.03, y + 1.12, 10, 1, (a, b, c, d) => {
      pano('izq', a + 0.03, b - 0.03, c, d, X0 + 0.02, 'liso', PANEL);
    });
  }

  // ---------- recessed ribbon windows ----------
  for (let k = 0; k < N; k++) {
    const a0 = Y0 + k * H + 1.15, a1 = Y0 + (k + 1) * H;
    rejilla(5.15, 16.35, a0, a1, 9, 1, (a, b, c, d, i) => {
      ventana('frente', a, b, c, d, 0.4, { vidrio: tono(i, k), marco: MARCO, grosor: 0.06, saliente: 0.07 });
    });
    rejilla(0.4, ZP, a0, a1, 21, 1, (a, b, c, d, i) => {
      ventana('der', a, b, c, d, 16.35, { vidrio: tono(i + 2, k), marco: MARCO, grosor: 0.06, saliente: 0.07 });
    });
    rejilla(0.4, 13.5, a0, a1, 10, 1, (a, b, c, d, i) => {
      ventana('izq', a, b, c, d, 5.15, { vidrio: tono(i + 1, k), marco: MARCO, grosor: 0.06, saliente: 0.07 });
    });
  }

  // ---------- ground floor: bank front ----------
  const S0 = 6.4, S1 = 14.3;
  rejilla(S0, S1, 0.12, 3.3, 4, 1, (a, b, c, d, i) => {
    ventana('frente', a, b, c, d, GZ, {
      vidrio: i === 1 ? 0x8b8f80 : 0x6f7d7c, marco: NEGRO, grosor: 0.07, saliente: 0.06, nx: i === 1 ? 2 : 1, ny: 1
    });
  });
  rejilla(S0, S1, 4.1, 5.5, 4, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, GZ, { vidrio: 0xa3aba2, marco: NEGRO, grosor: 0.07, saliente: 0.06 });
  });
  // door handles
  caja(9.28, 9.32, 0.9, 1.7, GZ - 0.1, GZ, 'metal', 0xc4c8ca);
  caja(9.46, 9.5, 0.9, 1.7, GZ - 0.1, GZ, 'metal', 0xc4c8ca);
  // sign band, navy with bright blue slanted end
  const zs = GZ - 0.16;
  caja(5.75, 14.75, 3.3, 4.1, zs, GZ, 'liso', 0x14294d);
  cuad([11.9, 3.3, zs - 0.02], [14.75, 3.3, zs - 0.02], [14.75, 4.1, zs - 0.02], [12.7, 4.1, zs - 0.02], 'liso', 0x2f78d0);
  cuad([7.95, 3.7, zs - 0.02], [8.25, 3.42, zs - 0.02], [8.55, 3.7, zs - 0.02], [8.25, 3.98, zs - 0.02], 'liso', 0x2f8cf0);
  aviso('frente', 8.65, 11.85, 3.38, 4.02, zs - 0.02, 'Banco de Occidente', { fondo: 0x14294d, tinta: 0xffffff });
  // window poster
  pano('frente', 11.75, 13.3, 0.95, 2.65, GZ - 0.04, 'liso', 0x1d69bd);
  aviso('frente', 11.9, 13.15, 1.75, 2.35, GZ - 0.06, 'Banco de Occidente', { fondo: 0x1d69bd, tinta: 0xffffff });
  // street numbers
  aviso('frente', 14.75, 15.5, 2.45, 2.8, GZ - 0.02, '90-55', { fondo: NEGRO, tinta: 0xe8e8e8 });
  aviso('der', 1.35, 2.45, 2.45, 2.8, GX1 + 0.02, 'CALLE 91', { fondo: NEGRO, tinta: 0xe8e8e8 });

  // ---------- ground floor: right side ----------
  rejilla(2.6, 27.8, 0.6, 5.4, 9, 1, (a, b, c, d, i) => {
    ventana('der', a + 0.2, b - 0.2, c, 3.3, GX1, { vidrio: 0x5f6d70, marco: NEGRO, nx: 2 });
    ventana('der', a + 0.2, b - 0.2, 4.1, d, GX1, { vidrio: 0x87918d, marco: NEGRO, nx: 2 });
  });
  caja(GX1 - 0.05, GX1 + 0.14, 3.3, 4.1, 2.6, 8.2, 'liso', 0x2f78d0);
  aviso('der', 3.4, 7.2, 3.38, 4.02, GX1 + 0.16, 'Banco de Occidente', { fondo: 0x2f78d0, tinta: 0xffffff });
  // low plinth along the side
  caja(GX1 - 0.05, 16.55, 0, 0.55, 5.4, 22, 'concreto', 0xa39c92);

  // ---------- ground floor: left side ----------
  rejilla(2.2, 13, 4.1, 5.4, 4, 1, (a, b, c, d) => {
    ventana('izq', a + 0.2, b - 0.2, c, d, GX0, { vidrio: VID, marco: MARCO, nx: 2 });
  });

  // ---------- plain rear volume: small windows ----------
  for (let k = 0; k < 7; k++) {
    const y = k === 0 ? 2 : Y0 + (k - 1) * H + 1.2;
    ventana('izq', 16.6, 17.8, y, y + 1.2, 0.15, { vidrio: VID, marco: 0xe2ded6, nx: 2 });
    ventana('izq', 23.6, 24.8, y, y + 1.2, 0.15, { vidrio: VID, marco: 0xe2ded6, nx: 2 });
    rejilla(0.9, 15.2, y, y + 1.5, 5, 1, (a, b, c, d) => {
      ventana('fondo', a + 0.5, b - 0.5, c, d, 33.25, { vidrio: VID, marco: MARCO, nx: 2 });
    });
  }

  // ---------- roofs ----------
  techo(X0 + 0.24, X1 - 0.24, Z0 + 0.24, 28.65, YT + 0.28, 'concreto', 0x8b8a85);
  // rear roof coping
  caja(0.15, 0.35, 24.7, 25.2, 13.5, 33.25, 'liso', CREMA);
  caja(0.35, 4.87, 24.7, 25.2, 13.5, 13.7, 'liso', CREMA);
  caja(0.35, 15.95, 24.7, 25.2, 33.05, 33.25, 'liso', CREMA);
  caja(15.75, 15.95, 24.7, 25.2, 28.9, 33.05, 'liso', CREMA);
  techo(0.35, 4.87, 13.7, 33.05, 24.73, 'concreto', 0x85837e);
  techo(4.87, 15.75, 28.95, 33.05, 24.73, 'concreto', 0x85837e);
  // lift and machine room
  caja(7, 12.5, YT + 0.2, 28.2, 16, 23, 'liso', CREMA);
  caja(6.85, 12.65, 28.2, 28.4, 15.85, 23.15, 'concreto', 0xa9a49a);
  ventana('der', 18.5, 19.5, YT + 0.3, YT + 2.4, 12.5, { vidrio: VID3, marco: MARCO });
  // air-conditioning units
  for (let i = 0; i < 3; i++) {
    caja(8 + i * 2, 9.3 + i * 2, YT + 0.2, YT + 1.1, 10.5, 11.6, 'metal', 0xb4b8b9);
  }
}
