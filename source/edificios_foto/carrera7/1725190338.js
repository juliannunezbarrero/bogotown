export const medidas = { ancho: 26.9, fondo: 69.7, alto: 35.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1d20, PIEDRA = 0x2b2b2f, JUNTA = 0x121214, MARCO = 0x111214;
  const VID = 0x3b4650, VIDC = 0x5a6b70, VIDO = 0x20262c;
  const BLANCO = 0xc9c6be, SOFITO = 0xdedcd5, GRIS = 0x8b8a86;
  const N = 8, B0 = 5.5, H = 3.6, HV = 2.65, SOF = 4.4, TOP = 33.6, PAR = 34.3;
  const base = i => B0 + H * i;

  // ---------- Massing ----------
  caja(11, 21.45, SOF, TOP, 0.2, 5.5, 'liso', NEGRO);      // front tower
  caja(11, 21.0, SOF, TOP, 5.5, 7, 'liso', 0x0e0e10);      // recessed vertical slot
  caja(11, 21.6, SOF, TOP, 7, 18, 'liso', NEGRO);          // middle of the tower
  caja(11, 21.0, 0, SOF, 9, 18, 'liso', NEGRO);            // ground floor core
  caja(0.3, 21.6, 0, TOP, 18, 46, 'liso', NEGRO);          // rear wing
  caja(0.3, 26.2, 0, 5, 46, 69.5, 'concreto', GRIS);       // rear podium
  caja(21.6, 26.2, 0, 5.6, 22.2, 46, 'liso', 0x29292c);    // garage at the end of the driveway

  // white soffit over the entrance
  cuad([11, SOF - 0.02, 0.05], [21.45, SOF - 0.02, 0.05], [21.45, SOF - 0.02, 5.5], [11, SOF - 0.02, 5.5], 'liso', SOFITO);
  cuad([11, SOF - 0.02, 5.5], [21, SOF - 0.02, 5.5], [21, SOF - 0.02, 9], [11, SOF - 0.02, 9], 'liso', SOFITO);
  cuad([21, SOF - 0.02, 7], [21.6, SOF - 0.02, 7], [21.6, SOF - 0.02, 18], [21, SOF - 0.02, 18], 'liso', SOFITO);

  // ---------- Main facade ----------
  const gx0 = 11.0, gx1 = 20.1, gw = gx1 - gx0;
  caja(gx1, 21.45, SOF, PAR, 0.03, 0.2, 'liso', PIEDRA);   // stone border on the right
  for (let y = SOF + 1.1; y < PAR; y += 1.2) pano('frente', gx1, 21.45, y, y + 0.025, 0.02, 'liso', JUNTA);
  caja(gx0, gx1, SOF, B0, 0.03, 0.2, 'liso', PIEDRA);      // band above the ground floor
  for (let k = 1; k < 16; k++) {
    const x = gx0 + gw * k / 16;
    pano('frente', x, x + 0.025, SOF, B0, 0.02, 'liso', JUNTA);
  }
  const cortes = [
    [0, 0.23, 0.37, 0.48, 0.73, 1],
    [0, 0.19, 0.44, 0.52, 0.73, 1],
    [0, 0.25, 0.5, 0.75, 1]
  ];
  for (let i = 0; i < N; i++) {
    const y = base(i), c = cortes[Math.min(i, 2)];
    // tall upper panes with an irregular rhythm
    for (let k = 0; k < c.length - 1; k++) {
      const claro = (i + k * 2) % 5 === 1 || (i === 0 && k < 4);
      ventana('frente', gx0 + gw * c[k], gx0 + gw * c[k + 1], y + 0.82, y + HV, 0.2,
        { vidrio: claro ? VIDC : VID, marco: MARCO, grosor: 0.05, saliente: 0.05 });
    }
    // lower strip with four panes
    ventana('frente', gx0, gx1, y, y + 0.76, 0.2, { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 4 });
    caja(gx0, gx1, y + 0.74, y + 0.84, 0.08, 0.2, 'metal', 0x34363a);
    // black stone band above the glass
    const yb1 = i === N - 1 ? PAR : y + H;
    caja(gx0, gx1, y + HV, yb1, 0.03, 0.2, 'liso', PIEDRA);
    pano('frente', gx0, gx1, y + HV + 0.04, y + HV + 0.09, 0.015, 'metal', 0x4a4c50);
    for (let k = 1; k < 12; k++) {
      const x = gx0 + gw * k / 12;
      pano('frente', x, x + 0.02, y + HV + 0.1, yb1, 0.02, 'liso', JUNTA);
    }
    if (i % 2 === 1) {
      // projecting ledges on alternate storeys, left half
      caja(gx0, gx0 + 5.6, y - 0.55, y - 0.12, -0.5, 0.05, 'liso', 0x222225);
      cuad([gx0, y - 0.55, -0.5], [gx0 + 5.6, y - 0.55, -0.5], [gx0 + 5.6, y - 0.55, 0.05], [gx0, y - 0.55, 0.05], 'liso', 0x161618);
    } else if (i > 0) {
      // glazed strip at the left end of the band
      ventana('frente', gx0, gx0 + 2.9, y - 0.8, y - 0.1, 0.03, { vidrio: 0x4c5c5c, marco: MARCO, grosor: 0.05, saliente: 0.04 });
    }
  }
  aviso('frente', 11.05, 13.35, 4.48, 5.42, -0.01, 'BIGG', { fondo: 0x151517, tinta: 0xf4f4f4 });

  // ---------- Right side ----------
  pano('der', 0.75, 5.45, SOF, TOP, 21.47, 'vidrio', 0x4a525b);
  pano('der', 0.2, 0.75, SOF, TOP, 21.47, 'liso', PIEDRA);
  for (let i = 0; i < N; i++) {
    const y = base(i);
    pano('der', 0.2, 5.45, y - 0.02, y + 0.02, 21.49, 'liso', JUNTA);
    pano('der', 0.2, 5.45, y + 1.78, y + 1.81, 21.49, 'liso', JUNTA);
    for (let k = 0; k < 6; k++) {
      const a = 7.4 + k * 6.4;
      ventana('der', a, a + 6.2, y, y + HV, 21.6, { vidrio: VID, marco: MARCO, saliente: 0.05, nx: 4 });
    }
    caja(21.6, 21.76, y + HV + 0.1, y + H - 0.1, 7, 46, 'liso', PIEDRA);
  }
  pano('der', 2.4, 2.43, SOF, TOP, 21.485, 'liso', JUNTA);
  pano('der', 3.9, 3.93, SOF, TOP, 21.485, 'liso', JUNTA);
  caja(21.5, 21.77, SOF, PAR, 7, 7.35, 'liso', 0x77756f);  // light vertical edge of the rear body
  for (let k = 0; k < 3; k++) {
    ventana('der', 9.4 + k * 2.8, 12 + k * 2.8, 0.3, 3.6, 21.0, { vidrio: VIDO, marco: MARCO, nx: 2 });
  }

  // ---------- Left side of the tower ----------
  for (let i = 0; i < N; i++) {
    const y = base(i);
    ventana('izq', 0.3, 3.2, y, y + HV, 11, { vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2 });
    for (let k = 0; k < 3; k++) {
      const a = 4.4 + k * 4.4;
      ventana('izq', a, a + 3.4, y + 0.4, y + HV, 11, { vidrio: VIDO, marco: MARCO, saliente: 0.05, nx: 2 });
    }
    pano('izq', 0.2, 18, y + HV + 0.1, y + HV + 0.16, 10.98, 'metal', 0x3c3e42);
  }

  // ---------- Rear wing: pale street-facing wall with square windows ----------
  caja(0.3, 11, 4.6, PAR, 17.8, 18, 'concreto', BLANCO);
  for (let i = 0; i < N; i++) {
    const y = base(i);
    pano('frente', 0.3, 11, y - 0.45, y - 0.42, 17.78, 'liso', 0xa19e96);
    pano('frente', 0.3, 11, y + 1.35, y + 1.38, 17.785, 'liso', 0xb0ada5);
    for (let k = 0; k < 3; k++) {
      const a = 2.3 + k * 2.95;
      ventana('frente', a, a + 1.8, y + 0.5, y + 2.4, 17.78, { vidrio: VIDO, marco: 0x2a2b2d, grosor: 0.08, saliente: 0.04 });
    }
  }
  // glazed left side with dark horizontal bands
  caja(0.12, 0.3, 0, PAR, 17.8, 18.7, 'concreto', BLANCO);
  caja(0.12, 0.3, 0, PAR, 45.4, 46, 'concreto', BLANCO);
  for (let i = 0; i < N; i++) {
    const y = base(i);
    for (let k = 0; k < 4; k++) {
      const a = 18.7 + k * 6.675;
      ventana('izq', a, a + 6.675, y, y + HV, 0.3, { vidrio: (i + k) % 3 === 0 ? VIDC : 0x465460, marco: MARCO, saliente: 0.05, nx: 4 });
    }
    caja(0.16, 0.3, y + HV + 0.1, y + H - 0.1, 18.7, 45.4, 'liso', PIEDRA);
  }
  caja(0.12, 0.3, B0, TOP, 31.2, 32.6, 'metal', 0x232427);
  caja(0.12, 0.3, B0, TOP, 37.8, 38.6, 'metal', 0x232427);
  for (let k = 0; k < 5; k++) {
    ventana('izq', 19.2 + k * 5.2, 23.4 + k * 5.2, 1, 3.6, 0.3, { vidrio: VIDO, marco: MARCO, nx: 3 });
  }

  // ---------- Back ----------
  for (let i = 0; i < N; i++) {
    const y = base(i);
    for (let k = 0; k < 4; k++) {
      const a = 1 + k * 5.05;
      ventana('fondo', a, a + 4.7, y + 0.3, y + HV, 46, { vidrio: VID, marco: MARCO, nx: 3 });
    }
    pano('fondo', 0.3, 21.6, y + HV + 0.2, y + H - 0.1, 46.03, 'liso', PIEDRA);
  }
  for (let k = 0; k < 5; k++) {
    ventana('fondo', 1.5 + k * 4.9, 4.7 + k * 4.9, 1.6, 3.6, 69.5, { vidrio: VIDO, marco: MARCO, nx: 2 });
  }

  // ---------- Ground floor: glass shop ----------
  caja(7.8, 16, 0, SOF, 3, 9, 'liso', 0x151719);
  caja(7.8, 11, 0, SOF, 9, 18, 'liso', 0x151719);
  caja(7.6, 11, 3.95, 5.1, 2.7, 18, 'liso', NEGRO);        // black fascia left of the tower
  pano('frente', 7.8, 8.15, 0, 3.95, 2.9, 'liso', 0xb9c5bc);
  ventana('frente', 8.2, 16, 0.12, 3.93, 3, { vidrio: 0x262d30, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: 4 });
  pano('frente', 8.25, 15.95, 1.45, 2.3, 2.94, 'liso', 0x5d6038);
  for (let k = 0; k < 4; k++) pano('frente', 8.25, 15.95, 1.56 + k * 0.2, 1.61 + k * 0.2, 2.93, 'liso', 0x33381f);
  aviso('frente', 9.5, 13.1, 3.35, 3.8, 2.92, 'UNDER ARMOUR', { fondo: 0x1b1f22, tinta: 0xf2f2f2 });
  aviso('frente', 13.5, 15.5, 2.65, 3.0, 2.92, 'THE ONLY WAY IS THROUGH', { fondo: 0x1b1f22, tinta: 0xb8b8b8 });
  pano('frente', 11.3, 12.4, 0.35, 0.47, 2.93, 'liso', 0xa9c52c);
  pano('frente', 13.9, 14.9, 0.45, 0.57, 2.93, 'liso', 0xc9a324);
  ventana('der', 3, 6.2, 0.12, 4.2, 16, { vidrio: 0x262d30, marco: MARCO, grosor: 0.05, nx: 2 });
  ventana('der', 6.3, 8.8, 0.05, 4.2, 16, { vidrio: 0x2c3438, marco: 0x3a3c40, nx: 2 });
  caja(16, 16.12, 1.0, 2.2, 7.35, 7.41, 'metal', 0xb8babd);
  caja(16, 16.12, 1.0, 2.2, 7.69, 7.75, 'metal', 0xb8babd);
  pano('der', 3.1, 6.1, 1.45, 2.3, 16.07, 'liso', 0x3d4236);
  ventana('izq', 3.2, 8.8, 0.12, 3.9, 7.8, { vidrio: 0x262d30, marco: MARCO, nx: 3 });

  // entrance lobby at the back of the covered passage
  ventana('frente', 16.4, 20.7, 0.05, 3.7, 9, { vidrio: VIDO, marco: 0x36383c, nx: 4 });

  // stone columns carrying the tower
  caja(19.9, 21.2, 0, SOF, 1.1, 2.3, 'liso', PIEDRA);
  caja(20.2, 21.2, 0, SOF, 5.6, 7.2, 'liso', PIEDRA);
  for (let k = 1; k < 5; k++) {
    pano('frente', 19.9, 21.2, k * 0.88, k * 0.88 + 0.025, 1.08, 'liso', JUNTA);
    pano('der', 1.1, 2.3, k * 0.88, k * 0.88 + 0.025, 21.22, 'liso', JUNTA);
  }
  pano('frente', 20.2, 20.65, 2.75, 3.2, 1.07, 'liso', 0xc9c9c6);
  pano('frente', 20.2, 20.65, 2.25, 2.65, 1.07, 'liso', 0xe2e2df);
  caja(20.42, 20.68, 0.75, 0.98, 1.0, 1.1, 'metal', 0xb58a45);
  aviso('der', 1.35, 2.05, 2.75, 3.25, 21.23, '66', { fondo: PIEDRA, tinta: 0xc8c8c8 });

  // ---------- Low gym front behind the garden ----------
  caja(0.3, 7.8, 0, 4.6, 9, 18, 'liso', NEGRO);
  rejilla(0.6, 7.6, 0.1, 3.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 9, { vidrio: VIDO, marco: MARCO, nx: 2 });
  }, { margenX: 0.05, margenY: 0 });
  aviso('frente', 5.4, 7.2, 3.55, 4.25, 8.95, 'BIGG', { fondo: 0x151517, tinta: 0xf4f4f4 });
  aviso('frente', 1.2, 4.8, 3.6, 4.15, 8.95, 'ENTRENAMIENTO GRUPAL', { fondo: 0x151517, tinta: 0xcfcfcf });
  techo(0.4, 7.7, 9.1, 17.7, 4.63, 'concreto', 0x55555a);

  // ---------- Garage ----------
  pano('frente', 21.8, 25.9, 0, 2.9, 22.17, 'liso', 0x08080a);
  caja(21.7, 26.1, 2.9, 3.15, 22.12, 22.2, 'metal', 0x3a3b3e);
  for (let k = 0; k < 3; k++) pano('frente', 22.1 + k * 1.3, 23.0 + k * 1.3, 2.45, 2.55, 22.14, 'liso', 0x5f9fd8);
  ventana('frente', 22.2, 25.7, 3.6, 5.0, 22.2, { vidrio: VIDO, marco: MARCO, nx: 4, saliente: 0.04 });
  pano('der', 22.2, 46, 0, 5.6, 26.22, 'ladrillo', 0x7a6248);

  // ---------- Roof ----------
  const GRAVA = 0x6d6c69;
  techo(11.2, 21.2, 0.4, 5.5, TOP + 0.03, 'concreto', GRAVA);
  techo(11.2, 20.8, 5.5, 7, TOP + 0.03, 'concreto', GRAVA);
  techo(11.2, 21.4, 7, 18, TOP + 0.03, 'concreto', GRAVA);
  techo(0.5, 21.4, 18, 45.8, TOP + 0.03, 'concreto', GRAVA);
  techo(0.5, 26, 46.1, 69.3, 5.03, 'concreto', 0x77756f);
  caja(11, 21.45, TOP, PAR, 0.2, 0.42, 'liso', PIEDRA);
  caja(21.22, 21.45, TOP, PAR, 0.2, 5.5, 'liso', PIEDRA);
  caja(20.78, 21.0, TOP, PAR, 5.5, 7, 'liso', PIEDRA);
  caja(21.0, 21.6, TOP, PAR, 7, 7.2, 'liso', 0x77756f);
  caja(21.38, 21.6, TOP, PAR, 7, 46, 'liso', PIEDRA);
  caja(11, 11.22, TOP, PAR, 0.2, 18, 'liso', PIEDRA);
  caja(0.3, 0.52, TOP, PAR, 18, 46, 'liso', PIEDRA);
  caja(0.3, 21.6, TOP, PAR, 45.78, 46, 'liso', PIEDRA);
  caja(12.5, 18.5, TOP, 35.8, 22, 29, 'concreto', GRIS);
  pano('frente', 13.2, 14.2, TOP + 0.05, 35.5, 21.97, 'metal', 0x4b4d50);
  caja(5, 7.4, TOP, 34.9, 31, 34, 'metal', 0x9a9c9e);
  caja(8.4, 10.8, TOP, 34.9, 31, 34, 'metal', 0x9a9c9e);
}
