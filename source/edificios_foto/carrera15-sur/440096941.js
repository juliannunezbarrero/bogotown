export const medidas = { ancho: 29.7, fondo: 27.4, alto: 25.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const DARK = 0x2b2e33, DARK2 = 0x3a3e44, CON = 0x8d8f92, CONL = 0xb9bab6;
  const GL = 0x5f7a8c, GD = 0x35444f, AL = 0xb6bec2, ROOF = 0x77787a;

  // ---------- MASSING ----------
  // low glazed volume facing the street, over a recessed ground floor
  caja(2.2, 7.25, 0, 3.05, 1.0, 13.6, 'liso', DARK2);
  caja(1.06, 7.25, 3.0, 12.4, 0.12, 7.6, 'liso', DARK2);
  caja(1.06, 14.6, 3.0, 12.4, 7.5, 13.6, 'concreto', CON);
  caja(2.2, 14.6, 0, 3.05, 7.5, 13.6, 'concreto', CON);
  // tall volume
  caja(2.2, 14.6, 0, 21.5, 13.5, 27.15, 'concreto', CON);
  // dark tower
  caja(14.5, 28.2, 0, 25.1, 7.5, 21, 'metal', DARK);
  // rear right volume
  caja(14.5, 29.5, 0, 18, 16.85, 27.15, 'concreto', CON);

  // ---------- ROOFS ----------
  techo(1.1, 7.2, 0.2, 7.5, 12.43, 'concreto', ROOF);
  techo(1.1, 14.5, 7.5, 13.4, 12.43, 'concreto', ROOF);
  techo(2.3, 14.5, 13.6, 27.0, 21.53, 'concreto', ROOF);
  techo(14.6, 28.1, 7.6, 20.9, 25.13, 'concreto', 0x55585c);
  techo(14.6, 29.4, 21, 27.0, 18.03, 'concreto', ROOF);
  // parapets and rooftop equipment
  caja(14.5, 28.2, 25.1, 25.4, 7.5, 7.7, 'metal', DARK);
  caja(14.5, 28.2, 25.1, 25.4, 20.8, 21, 'metal', DARK);
  caja(14.5, 14.7, 25.1, 25.4, 7.7, 20.8, 'metal', DARK);
  caja(28.0, 28.2, 25.1, 25.4, 7.7, 20.8, 'metal', DARK);
  caja(14.6, 29.5, 18, 18.6, 26.95, 27.15, 'concreto', CON);
  caja(29.3, 29.5, 18, 18.6, 16.85, 26.95, 'concreto', CON);
  caja(6.5, 11.5, 21.5, 23.3, 20, 24.5, 'concreto', CON);
  caja(18, 20.5, 18, 19.4, 23, 25, 'metal', 0x9a9fa2);
  caja(23, 25.5, 18, 19.4, 23, 25, 'metal', 0x9a9fa2);

  // ---------- STREET GLASS SKIN: LOW VOLUME (left side) ----------
  const lowZ = 0.12, midZ = 13.5, endZ = 26.3;
  caja(1.0, 1.08, 3.0, 13.2, lowZ, midZ, 'vidrio', GL);
  rejilla(lowZ, midZ, 3.0, 13.2, 5, 3, (a0, a1, y0, y1, i, j) => {
    ventana('izq', a0, a1, y0, y1, 1.0, {
      vidrio: (i + j) % 3 === 0 ? 0x57707f : GL, marco: AL, grosor: 0.07, saliente: 0.08, nx: 2, ny: 1
    });
  });
  // front end of the low volume
  caja(1.0, 7.25, 3.0, 13.2, 0.1, 0.18, 'vidrio', GL);
  rejilla(1.0, 7.25, 3.0, 13.2, 3, 3, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.1, { vidrio: GL, marco: AL, grosor: 0.07, saliente: 0.08, nx: 1, ny: 1 });
  });
  // steel cap along the glass edge
  caja(0.94, 1.12, 13.15, 13.28, 0.1, midZ, 'metal', AL);
  caja(1.0, 7.25, 13.15, 13.28, 0.06, 0.2, 'metal', AL);
  // open steel frame on the low roof
  for (let k = 0; k <= 4; k++) {
    const z = 0.3 + k * 1.75;
    caja(7.05, 7.2, 12.4, 14.2, z, z + 0.12, 'metal', AL);
    caja(4.3, 4.42, 12.4, 14.2, z, z + 0.12, 'metal', AL);
    caja(4.3, 7.2, 14.1, 14.22, z, z + 0.12, 'metal', AL);
  }
  caja(7.05, 7.2, 14.1, 14.22, 0.3, 7.42, 'metal', AL);
  caja(4.3, 4.42, 14.1, 14.22, 0.3, 7.42, 'metal', AL);

  // ---------- STREET GLASS SKIN: TALL VOLUME ----------
  caja(1.0, 2.25, 2.85, 3.05, midZ - 0.1, endZ, 'metal', DARK2);
  caja(1.0, 1.08, 3.0, 22.1, midZ, endZ, 'vidrio', GL);
  const levels = [3.0, 6.4, 9.8, 13.2, 16.4, 19.6, 22.1];
  for (let j = 0; j < 6; j++) {
    for (let i = 0; i < 4; i++) {
      const w = (endZ - midZ) / 4;
      ventana('izq', midZ + i * w, midZ + (i + 1) * w, levels[j], levels[j + 1], 1.0, {
        vidrio: (i * 2 + j) % 3 === 0 ? 0x6d8896 : GL, marco: AL, grosor: 0.08, saliente: 0.08, nx: 2, ny: 1
      });
    }
  }
  // horizontal tubes in the gap between glass skin and wall
  for (let y = 13.3; y < 21.5; y += 0.68) {
    caja(1.0, 2.3, y, y + 0.09, midZ - 0.06, midZ + 0.04, 'metal', 0xd2d6d6);
  }
  caja(1.0, 1.14, 13.2, 22.1, midZ - 0.08, midZ + 0.06, 'metal', AL);
  caja(1.65, 1.73, 13.2, 21.7, midZ - 0.02, midZ + 0.06, 'metal', AL);
  // glazed crown sloping back to the roof
  cuad([1.0, 22.1, midZ], [1.0, 22.1, endZ], [2.8, 21.55, endZ], [2.8, 21.55, midZ], 'vidrio', 0x8aa6b4);
  for (let k = 0; k <= 8; k++) {
    const z = midZ + k * (endZ - midZ - 0.1) / 8;
    cuad([1.0, 22.15, z], [1.0, 22.15, z + 0.1], [2.8, 21.6, z + 0.1], [2.8, 21.6, z], 'metal', 0xd2d6d6);
  }
  caja(0.93, 1.1, 22.05, 22.2, midZ, endZ, 'metal', AL);

  // ---------- GROUND FLOOR, STREET SIDE ----------
  for (let i = 0; i < 9; i++) {
    const a = 1.3 + i * 2.75;
    if (i === 5) {
      ventana('izq', a, a + 2.55, 0.05, 2.75, 2.2, { vidrio: GD, marco: 0x9aa1a4, nx: 2, ny: 1, grosor: 0.09 });
      caja(1.1, 2.25, 2.6, 2.75, a - 0.1, a + 2.65, 'metal', AL);
    } else {
      ventana('izq', a, a + 2.55, 0.5, 2.75, 2.2, { vidrio: GD, marco: DARK, nx: 2, ny: 1 });
    }
  }
  for (let i = 0; i < 6; i++) {
    const z = 0.3 + i * 2.62;
    caja(1.25, 1.6, 0, 3.05, z, z + 0.35, 'concreto', CONL);
  }
  for (let i = 1; i < 4; i++) {
    const z = midZ + i * 3.2;
    caja(1.25, 1.6, 0, 2.95, z, z + 0.35, 'concreto', CONL);
  }
  rejilla(2.4, 7.1, 0.2, 2.8, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.0, { vidrio: GD, marco: AL, nx: 2 });
  }, { margenX: 0.1, margenY: 0 });
  caja(6.85, 7.2, 0, 3.05, 0.3, 0.65, 'concreto', CONL);

  // ---------- DARK SIGN SLAB ----------
  caja(0.13, 2.3, 0, 18.3, 26.3, 27.15, 'concreto', 0x35373b);
  for (let k = 1; k < 6; k++) {
    caja(0.13, 2.2, k * 3.05, k * 3.05 + 0.04, 26.28, 26.32, 'liso', 0x24262a);
  }
  const texto = 'UNIVERSIDAD SERGIO ARBOLEDA';
  for (let i = 0; i < texto.length; i++) {
    const c = texto.charAt(i);
    if (c === ' ') continue;
    const y = 17.7 - i * 0.53;
    aviso('frente', 0.25, 0.8, y - 0.5, y, 26.26, c, { fondo: 0x35373b, tinta: 0xe8e8e4 });
  }

  // ---------- UPPER RETURN WALL FACING THE FRONT ----------
  // dark crown box
  caja(2.2, 8.7, 19.5, 21.75, 13.2, 14.2, 'metal', DARK);
  for (let k = 1; k < 5; k++) {
    caja(2.2, 8.7, 19.5 + k * 0.44, 19.53 + k * 0.44, 13.17, 13.22, 'metal', 0x43474d);
  }
  caja(2.2, 2.45, 19.5, 21.75, 13.5, 26.3, 'metal', DARK);
  // light structural frame
  caja(2.2, 2.65, 12.4, 19.5, 13.2, 13.55, 'concreto', 0xd0d0ca);
  caja(8.3, 8.75, 12.4, 19.5, 13.2, 13.55, 'concreto', 0xd0d0ca);
  for (const y of [12.7, 15.95, 19.2]) {
    caja(2.65, 8.3, y, y + 0.3, 13.25, 13.55, 'concreto', 0xd0d0ca);
  }
  ventana('frente', 2.7, 8.25, 13.05, 15.9, 13.48, { vidrio: 0x5b5f60, marco: DARK2, nx: 3, ny: 1 });
  ventana('frente', 2.7, 8.25, 16.3, 19.15, 13.48, { vidrio: 0x5b5f60, marco: DARK2, nx: 3, ny: 1 });
  // X bracing on the top bay
  cuad([2.65, 16.25, 13.34], [2.8, 16.25, 13.34], [8.3, 19.2, 13.34], [8.15, 19.2, 13.34], 'metal', DARK);
  cuad([8.15, 16.25, 13.32], [8.3, 16.25, 13.32], [2.8, 19.2, 13.32], [2.65, 19.2, 13.32], 'metal', DARK);
  // textured concrete wall with light edge column
  caja(8.75, 14.1, 12.4, 21.6, 13.3, 13.6, 'concreto', 0x85878a);
  for (let k = 1; k < 4; k++) {
    caja(8.75, 14.1, 12.4 + k * 2.3, 12.44 + k * 2.3, 13.28, 13.32, 'liso', 0x6e7073);
  }
  caja(14.1, 14.5, 12.4, 21.6, 13.2, 13.6, 'concreto', 0xd0d0ca);

  // ---------- DARK TOWER ----------
  for (let k = 1; k < 9; k++) {
    const y = 21 + k * 0.45;
    pano('frente', 14.5, 28.2, y, y + 0.05, 7.47, 'metal', 0x454a50);
    pano('izq', 7.5, 21, y, y + 0.05, 14.47, 'metal', 0x454a50);
  }
  for (let j = 0; j < 6; j++) {
    const y = 0.5 + j * 3.4;
    for (let i = 0; i < 4; i++) {
      const a = 14.9 + i * 3.28;
      ventana('frente', a, a + 3.05, y, y + 2.7, 7.5, { vidrio: GL, marco: AL, nx: 2, ny: 1 });
    }
    caja(14.5, 28.2, y + 2.85, y + 3.05, 7.43, 7.55, 'concreto', CONL);
  }
  for (let j = 0; j < 2; j++) {
    ventana('izq', 8.0, 12.9, 13.3 + j * 3.4, 16.2 + j * 3.4, 14.5, { vidrio: GL, marco: AL, nx: 3 });
  }
  // low concrete wall over the neighbouring lot
  rejilla(7.6, 14.3, 3.0, 12.2, 2, 3, (a0, a1, y0, y1) => {
    ventana('frente', a0 + 0.3, a1 - 0.3, y0 + 0.7, y1 - 0.5, 7.5, { vidrio: GD, marco: AL, nx: 2 });
  });
  baranda('frente', 7.3, 14.4, 12.4, 7.6, { alto: 1.0, color: AL, vidrio: 0x8aa6b4 });
  // low volume, right side (over the neighbour)
  for (let j = 0; j < 3; j++) {
    ventana('der', 1.2, 6.4, 3.8 + j * 3.0, 5.7 + j * 3.0, 7.25, { vidrio: GD, marco: AL, nx: 4 });
  }

  // ---------- RIGHT SIDE ----------
  for (let j = 0; j < 6; j++) {
    const y = 0.9 + j * 3.4;
    for (let i = 0; i < 2; i++) {
      ventana('der', 8.4 + i * 4.1, 11.6 + i * 4.1, y, y + 1.9, 28.2, { vidrio: GD, marco: AL, nx: 3 });
    }
    if (j < 5) {
      for (let i = 0; i < 3; i++) {
        ventana('der', 17.6 + i * 3.15, 20.0 + i * 3.15, y, y + 1.9, 29.5, { vidrio: GD, marco: AL, nx: 2 });
      }
    }
  }

  // ---------- BACK ----------
  for (let j = 0; j < 6; j++) {
    const y = 0.9 + j * 3.4;
    for (let i = 0; i < 8; i++) {
      if (j === 5 && i > 3) continue;
      const a = 2.7 + i * 3.32 + (i > 3 ? 0.4 : 0);
      ventana('fondo', a, a + 2.4, y, y + 1.9, 27.15, { vidrio: GD, marco: AL, nx: 2 });
    }
  }
}
