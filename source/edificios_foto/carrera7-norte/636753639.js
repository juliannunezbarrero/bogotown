export const medidas = { ancho: 18.2, fondo: 24.1, alto: 27.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OSC = 0x2c3238, OSC2 = 0x3a4148, JUNTA = 0x1c2125;
  const GRIS = 0x9fa8b5, CLARO = 0xc5cad0, BLANCO = 0xd9dbda, LOSA = 0x85878a;
  const MARCO = 0xaeb4b7, VID = 0x46535c, PERS = 0xb9c1c2, PERS2 = 0x96a2a7;
  const H0 = 3.2, HP = 2.95, TOP = 20.9, PAR = 21.6;
  const X0 = 0.3, X1 = 18.0, ZB = 24.0;

  // ---------- Main volumes, following the L/U shaped lot ----------
  caja(1.5, 10.3, 0, H0, 0, ZB, 'liso', 0x383d42);
  caja(X0, 10.3, H0, TOP, 0, ZB, 'liso', OSC);
  caja(10.3, 13.1, 0, TOP, 0, 9.4, 'liso', GRIS);
  caja(13.1, X1, 0, TOP, 0, 16.5, 'liso', GRIS);
  caja(X0, 1.5, 0, H0, 0, 0.7, 'liso', OSC);
  // soffit over the recessed ground floor
  cuad([X0, H0, 0.7], [1.5, H0, 0.7], [1.5, H0, ZB], [X0, H0, ZB], 'liso', 0x6d7174);

  // Roofs and parapets
  techo(X0, 10.3, 0, ZB, TOP + 0.02, 'concreto', LOSA);
  techo(13.1, X1, 0, 16.5, TOP + 0.02, 'concreto', LOSA);
  caja(X0, X0 + 0.25, TOP, PAR, 0, ZB, 'liso', OSC);
  caja(X0, 10.3, TOP, PAR, ZB - 0.25, ZB, 'liso', OSC);
  caja(10.05, 10.3, TOP, PAR, 9.4, ZB, 'liso', GRIS);
  caja(13.1, 13.35, TOP, PAR, 9.4, 16.5, 'liso', GRIS);
  caja(13.1, X1, TOP, PAR, 16.25, 16.5, 'liso', GRIS);
  caja(X1 - 0.25, X1, TOP, PAR, 0, 16.5, 'liso', GRIS);
  pano('izq', 0, ZB, PAR - 0.12, PAR, X0 - 0.02, 'metal', 0x4d555b);

  // ---------- Long dark facade (left side) ----------
  // cladding joints
  for (let k = 0; k < 6; k++) {
    const y = H0 + k * HP;
    pano('izq', 0, ZB, y + 0.42, y + 0.45, X0 - 0.01, 'liso', JUNTA);
    pano('izq', 0, ZB, y + 2.68, y + 2.71, X0 - 0.01, 'liso', JUNTA);
  }
  for (let i = 1; i < 16; i++) {
    pano('izq', i * 1.5 - 0.015, i * 1.5 + 0.015, H0, PAR, X0 - 0.008, 'liso', JUNTA);
  }
  // four continuous window bands on the upper floors
  for (let k = 2; k < 6; k++) {
    const y = H0 + k * HP;
    rejilla(1.0, 22.6, y + 0.85, y + 2.4, 14, 1, (a0, a1, y0, y1, i) => {
      const m = (i * 5 + k * 3) % 7;
      let v = m < 4 ? PERS : (m < 6 ? PERS2 : VID);
      if (i === 13) v = k === 2 ? PERS : VID;
      ventana('izq', a0, a1, y0, y1, X0, { vidrio: v, marco: MARCO, grosor: 0.05, saliente: 0.05 });
    }, { margenX: 0, margenY: 0 });
    pano('izq', 0.95, 22.65, y + 0.75, y + 0.85, X0 - 0.03, 'metal', MARCO);
  }
  // third storey: long pale sloping louvre above a recessed-looking dark strip
  {
    const y = H0 + HP;
    pano('izq', 1.0, 22.7, y + 0.8, y + 2.1, X0 - 0.015, 'vidrio', 0x36434a);
    for (let r = 0; r < 4; r++) {
      const ya = y + 0.95 + r * 0.32;
      cuad([0.03, ya, 1.0], [0.03, ya, 22.7], [X0, ya + 0.27, 22.7], [X0, ya + 0.27, 1.0], 'metal', r % 2 ? 0xa9b8ae : 0xbfcac1);
    }
    for (let i = 0; i <= 10; i++) {
      const z = 1.0 + i * 2.16;
      caja(0.08, X0, y + 0.9, y + 2.2, z, z + 0.06, 'metal', 0x7c8783);
    }
  }
  // second storey: large windows, pale blinds and balcony
  {
    const y0 = H0 + 0.3, y1 = H0 + 2.6;
    ventana('izq', 19.2, 23.3, y0, y1, X0, { vidrio: VID, marco: MARCO, nx: 4 });
    ventana('izq', 15.2, 18.9, y0, y1, X0, { vidrio: 0xc4c5bd, marco: MARCO, nx: 2 });
    ventana('izq', 12.4, 14.9, y0, y1, X0, { vidrio: PERS, marco: MARCO, nx: 2 });
    ventana('izq', 7.8, 11.9, H0 + 0.1, y1, X0, { vidrio: 0x303d45, marco: 0x737c81, nx: 4 });
    caja(0.02, X0, H0 - 0.15, H0 + 0.08, 7.6, 12.1, 'concreto', 0xb5b8b7);
    baranda('izq', 7.6, 12.1, H0 + 0.08, 0.08, { alto: 1.0, color: 0xb8bfc2, cada: 0.3 });
    ventana('izq', 1.0, 7.3, y0, y1, X0, { vidrio: PERS2, marco: MARCO, nx: 5 });
  }
  // recessed ground floor, columns, entrance and garage grille
  for (const z of [23.4, 19.0, 12.2, 7.6, 3.6]) {
    caja(X0 + 0.02, X0 + 0.45, 0, H0, z, z + 0.45, 'concreto', 0xc3c5c2);
  }
  pano('izq', 0, ZB, H0, H0 + 0.22, X0 - 0.02, 'liso', 0x596067);
  ventana('izq', 19.7, 23.2, 0.15, 2.8, 1.5, { vidrio: 0x34424a, marco: 0x8d9496, nx: 3 });
  pano('izq', 13.0, 18.7, 0.05, 2.65, 1.47, 'metal', 0x4b4039);
  for (let i = 0; i <= 14; i++) {
    const z = 13.0 + i * 0.4;
    pano('izq', z, z + 0.07, 0.05, 2.65, 1.44, 'metal', 0x8a7967);
  }
  for (let j = 0; j < 4; j++) {
    pano('izq', 13.0, 18.7, 0.55 + j * 0.6, 0.62 + j * 0.6, 1.43, 'metal', 0x8a7967);
  }
  caja(X0, 0.5, 2.7, H0, 12.65, 19.0, 'liso', 0x33383d);
  aviso('izq', 13.0, 18.6, 2.74, 3.16, X0 - 0.03, 'Edificio de Especialistas', { fondo: 0x33383d, tinta: 0xd8dada });
  ventana('izq', 8.3, 11.9, 0.05, 2.7, 1.5, { vidrio: 0x3c4c54, marco: 0xb0b6b8, nx: 4 });
  ventana('izq', 4.3, 7.4, 0.4, 2.7, 1.5, { vidrio: VID, marco: 0x8d9496, nx: 3 });
  ventana('izq', 1.0, 3.4, 0.4, 2.7, 1.5, { vidrio: VID, marco: 0x8d9496, nx: 2 });

  // ---------- Set-back white upper floors ----------
  const Y8 = 23.9, Y9 = 26.7;
  caja(1.0, X1, TOP, Y8, 0, 12, 'liso', BLANCO);
  // keep the open notch of the lot free: this floor is closed at z 9.4 behind it
  caja(2.8, 10.3, Y8, Y9, 0, 10.2, 'liso', BLANCO);
  caja(10.3, X1, Y8, Y9, 0, 9.4, 'liso', GRIS);
  techo(1.0, X1, 0, 12, Y8 + 0.02, 'concreto', 0x9a9b99);
  rejilla(0.8, 11.4, 22.0, 23.3, 6, 1, (a0, a1, y0, y1, i) => {
    ventana('izq', a0, a1, y0, y1, 1.0, { vidrio: i % 3 === 1 ? VID : PERS2, marco: 0xe2e3e1, grosor: 0.06 });
  }, { margenX: 0, margenY: 0 });
  rejilla(0.8, 9.6, 24.05, 26.3, 5, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 2.8, { vidrio: VID, marco: 0x9aa1a4 });
  }, { margenX: 0.04, margenY: 0 });
  baranda('izq', 0.1, 11.9, Y8, 1.1, { alto: 1.0, color: 0xb6bdc0, vidrio: 0x9fb2b8 });
  baranda('fondo', 1.1, 10.2, Y8, 11.9, { alto: 1.0, color: 0xb6bdc0, vidrio: 0x9fb2b8 });
  for (const z of [0.15, 5.8, 11.6]) caja(1.15, 1.33, Y8, Y9, z, z + 0.18, 'metal', 0xd0d3d3);
  // dark projecting roof
  caja(0.8, 10.3, Y9, Y9 + 0.3, 0, 12.2, 'metal', 0x373d42);
  cuad([0.8, Y9, 0], [10.3, Y9, 0], [10.3, Y9, 12.2], [0.8, Y9, 12.2], 'liso', 0x596066);
  caja(10.3, X1, Y9, Y9 + 0.3, 0, 9.4, 'liso', GRIS);
  techo(10.5, X1 - 0.2, 0.2, 9.2, Y9 + 0.32, 'concreto', LOSA);
  caja(12.5, 16.0, Y9 + 0.3, 27.5, 4, 7.5, 'concreto', 0xa2a5a5);

  // ---------- Main-street facade: glazed edge and pale blank panels ----------
  pano('frente', 4.0, 11.0, H0, TOP, -0.02, 'liso', CLARO);
  pano('frente', 11.0, X1, H0, TOP, -0.02, 'liso', GRIS);
  pano('frente', 4.0, 11.0, TOP, Y9 + 0.3, -0.02, 'liso', CLARO);
  pano('frente', 11.0, X1, TOP, Y9 + 0.3, -0.02, 'liso', GRIS);
  pano('frente', X0, 4.0, TOP, PAR, -0.02, 'liso', OSC);
  for (let k = 0; k < 6; k++) {
    const y = H0 + k * HP;
    ventana('frente', 0.9, 3.7, y + 0.55, y + 2.6, 0, { vidrio: k % 2 ? PERS2 : 0x596b75, marco: MARCO, nx: 2 });
    pano('frente', X0, 4.0, y, y + 0.12, -0.02, 'liso', OSC2);
  }
  ventana('frente', 1.4, 3.7, 22.0, 23.4, 0, { vidrio: PERS2, marco: 0xe2e3e1, nx: 2 });
  for (let j = 0; j <= 15; j++) {
    const y = H0 + j * 1.475;
    pano('frente', 4.0, X1, y, y + 0.03, -0.035, 'liso', 0x8993a0);
  }
  for (let i = 0; i <= 5; i++) {
    const x = 4.0 + i * 2.333;
    pano('frente', x, x + 0.03, H0, Y9 + 0.3, -0.035, 'liso', 0x8993a0);
  }
  caja(10.92, 11.08, H0, Y9 + 0.3, -0.08, 0, 'metal', 0x77818d);
  // ground floor on this side
  pano('frente', X0, X1, 0, 0.35, -0.02, 'concreto', 0x777b7e);
  pano('frente', X0, X1, 2.95, H0, -0.03, 'liso', OSC2);
  for (let i = 0; i < 5; i++) {
    const x = 1.8 + i * 3.1;
    ventana('frente', x, x + 2.7, 0.45, 2.8, 0, { vidrio: 0x40505a, marco: 0x8d9496, nx: 3 });
  }

  // ---------- Right party wall ----------
  for (let k = 0; k < 7; k++) {
    const y = H0 + k * HP;
    pano('der', 0, k < 6 ? 16.5 : 12, y, y + 0.05, X1 + 0.01, 'liso', 0x858f9b);
  }
  for (let i = 1; i < 5; i++) {
    pano('der', i * 3.3, i * 3.3 + 0.04, 0, TOP, X1 + 0.01, 'liso', 0x858f9b);
  }

  // ---------- Back and inner light well ----------
  for (let k = 0; k < 6; k++) {
    const y = H0 + k * HP;
    for (let i = 0; i < 3; i++) {
      const x = 1.2 + i * 3.0;
      ventana('fondo', x, x + 2.3, y + 0.9, y + 2.4, ZB, { vidrio: (i + k) % 2 ? PERS2 : VID, marco: MARCO, nx: 2 });
    }
    ventana('fondo', 14.1, 17.0, y + 0.9, y + 2.4, 16.5, { vidrio: PERS2, marco: MARCO, nx: 2 });
    ventana('fondo', 10.8, 12.5, y + 0.9, y + 2.4, 9.4, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('der', 13.0, 15.2, y + 0.9, y + 2.4, 10.3, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('der', 18.5, 21.5, y + 0.9, y + 2.4, 10.3, { vidrio: PERS2, marco: MARCO, nx: 2 });
  }
  pano('fondo', 4.4, 5.6, 0, 2.3, ZB + 0.02, 'metal', 0x61686c);

  // ---------- Rooftop equipment and light pergola at the far corner ----------
  caja(5.5, 9.0, TOP, 23.1, 15.5, 19.0, 'concreto', 0x8f9393);
  caja(3.2, 4.6, TOP, 22.1, 17, 18.6, 'metal', 0xb1b6b7);
  caja(14.6, 16.4, TOP, 22.0, 13.2, 15.0, 'metal', 0xb1b6b7);
  for (const x of [0.6, 3.4]) {
    for (const z of [20.6, 23.5]) caja(x, x + 0.14, TOP, 23.0, z, z + 0.14, 'metal', 0x8b9296);
    caja(x, x + 0.14, 23.0, 23.15, 20.4, 23.8, 'metal', 0x8b9296);
  }
  for (let i = 0; i < 6; i++) {
    const z = 20.5 + i * 0.6;
    caja(0.45, 3.7, 23.15, 23.25, z, z + 0.1, 'metal', 0x8b9296);
  }
}
