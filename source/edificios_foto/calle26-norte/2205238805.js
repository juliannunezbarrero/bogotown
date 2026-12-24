export const medidas = { ancho: 22.6, fondo: 45.4, alto: 31.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x50545b, GRIS2 = 0x575b62, GRIS3 = 0x494d54, JUNTA = 0x34373c;
  const NEGRO = 0x1d1f22, OSC = 0x282a2e, JOSC = 0x15171a, LAT = 0x41454b;
  const VID = 0x9fb0b4, VOSC = 0x20272b, MARCO = 0x15171a, BLANCO = 0xd4d6d4;
  const XL = 1.4, XR = 22.1, ZF = 0.4, W = XR - XL;

  // cladding joints on a wall (p is already slightly proud of it)
  const juntas = (cara, a0, a1, y0, y1, p, da, dy, col) => {
    const n = Math.max(1, Math.round((a1 - a0) / da));
    for (let i = 1; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      pano(cara, a - 0.012, a + 0.012, y0, y1, p, 'liso', col);
    }
    const m = Math.max(1, Math.round((y1 - y0) / dy));
    for (let j = 1; j < m; j++) {
      const y = y0 + (y1 - y0) * j / m;
      pano(cara, a0, a1, y - 0.012, y + 0.012, p, 'liso', col);
    }
  };
  const sofito = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // ---------- MASSING ----------
  // lower core and black stone block on the left
  caja(1.6, 21.2, 0, 7, 1.8, 18.4, 'liso', NEGRO);
  caja(1.6, 6.3, 0, 7, 0.8, 1.8, 'liso', NEGRO);
  // front tower
  caja(XL, XR, 7, 27.8, ZF, 8, 'liso', GRIS);
  caja(14, XR, 3.9, 7, ZF, 8, 'liso', GRIS);
  caja(XL, 21.3, 7, 27.8, 8, 18.4, 'liso', OSC);
  sofito(XL, 14, ZF, 1.8, 7, 0x8b8d8c);
  sofito(14, XR, ZF, 8, 3.9, 0x55585b);
  sofito(XL, 1.6, 1.8, 18.4, 7, NEGRO);
  // ribbed volume hanging on the left side
  caja(0.1, 2.2, 4.2, 28.6, 9, 18.3, 'liso', 0x2c2e33);
  sofito(0.1, 1.7, 9, 18.3, 4.2, BLANCO);
  // right wing joining the front and back blocks
  caja(17.3, 22.5, 4, 27.2, 10.8, 34.2, 'liso', LAT);
  caja(17.5, 22.2, 0, 4, 10.8, 34.2, 'liso', NEGRO);
  sofito(17.3, 22.5, 10.8, 34.2, 4, 0x777a7b);
  // back block, raised over the parking access
  caja(0.1, 22, 4.2, 27.2, 27.5, 45.1, 'liso', OSC);
  caja(6, 21.8, 0, 4.2, 28.5, 44.9, 'liso', NEGRO);
  sofito(0.1, 22, 27.5, 45.1, 4.2, 0x6d7071);
  for (let i = 0; i < 5; i++) {
    const z = 27.9 + i * 4.05;
    caja(0.5, 1.05, 0, 4.2, z, z + 0.55, 'liso', NEGRO);
  }

  // ---------- MAIN FACADE CLADDING ----------
  for (let j = 0; j < 36; j++) {
    for (let i = 0; i < 18; i++) {
      const h = (i * 37 + j * 53 + i * j * 11) % 13;
      if (h > 2) continue;
      const y = 3.9 + j * 0.6639;
      const x = XL + i * W / 18;
      if (y < 7 && x < 14) continue;
      pano('frente', x, x + W / 18, y, y + 0.6639, ZF - 0.008, 'liso', h === 1 ? GRIS3 : GRIS2);
    }
  }
  for (let i = 1; i < 18; i++) {
    const x = XL + i * W / 18;
    pano('frente', x - 0.012, x + 0.012, x > 14 ? 3.9 : 7, 27.8, ZF - 0.015, 'liso', JUNTA);
  }
  for (let j = 1; j < 36; j++) {
    const y = 3.9 + j * 0.6639;
    pano('frente', y < 7 ? 14 : XL, XR, y - 0.012, y + 0.012, ZF - 0.015, 'liso', JUNTA);
  }

  // ---------- STAGGERED WINDOWS: six per floor, three repeating patterns ----------
  const B = [0.047, 0.243, 0.346, 0.563, 0.675, 0.914];
  const C = [0.098, 0.243, 0.398, 0.56, 0.733, 0.852];
  const D = [0.097, 0.194, 0.396, 0.504, 0.731, 0.852];
  const filas = [[0.743, 0.859], B, C, D, B, C, D];
  filas.forEach((fila, k) => {
    const y = 4.95 + 3.3 * k;
    fila.forEach(u => {
      const c = XL + u * W;
      ventana('frente', c - 0.6, c + 0.6, y, y + 1.95, ZF - 0.025,
        { vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.05 });
    });
  });

  // ---------- GROUND FLOOR AND ENTRANCE ----------
  juntas('frente', 1.6, 6.3, 0, 7, 0.785, 1.18, 0.78, 0x3a3d41);
  // curtained double-height glazing
  rejilla(6.3, 21.2, 0.1, 3.9, 11, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.77,
      { vidrio: 0x4a5052, marco: MARCO, grosor: 0.06, saliente: 0.06, nx: 2, ny: 1 });
  });
  for (let i = 0; i < 11; i++) {
    const x = 6.3 + i * 14.9 / 11;
    pano('frente', x + 0.05, x + 1.3, 3.05, 3.12, 1.69, 'metal', MARCO);
  }
  // main doors under the canopy
  ventana('frente', 9.05, 10.3, 0.05, 2.6, 1.68, { vidrio: 0x5c6668, marco: 0x0f1012, grosor: 0.09 });
  ventana('frente', 10.3, 11.55, 0.05, 2.6, 1.68, { vidrio: 0x5c6668, marco: 0x0f1012, grosor: 0.09 });
  // mezzanine glazing above the canopy
  rejilla(6.3, 13, 4.9, 6.95, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.77, { vidrio: 0xa9b8b6, marco: MARCO, grosor: 0.06 });
  });
  // canopy
  caja(6.3, 14, 4.2, 4.92, -1.4, 1.8, 'liso', 0x111214);
  sofito(6.3, 14, -1.4, 1.8, 4.2, 0xb9bbb9);
  caja(6.6, 13.8, 4.02, 4.2, -1.0, 1.8, 'liso', BLANCO);
  sofito(6.6, 13.8, -1.0, 1.8, 4.02, BLANCO);
  aviso('frente', 9.5, 13.9, 4.27, 4.86, -1.43, 'COURTYARD BY MARRIOTT', { fondo: 0x111214, tinta: 0xffffff });
  // small plates and hose connections on the black wall
  pano('frente', 2.5, 2.9, 1.65, 1.9, 0.76, 'liso', 0xe4e4e0);
  pano('frente', 3.4, 3.8, 1.65, 1.9, 0.76, 'liso', 0xe4e4e0);
  for (let i = 0; i < 4; i++)
    caja(2.3 + i * 0.5, 2.55 + i * 0.5, 1.15, 1.4, 0.6, 0.8, 'metal', i < 2 ? 0x9a7a45 : 0xa3322a);
  // camera at the corner
  caja(1.55, 1.8, 6.8, 7, 0.5, 0.8, 'liso', 0xe8e8e6);

  // ---------- LEFT SIDE ----------
  juntas('izq', ZF, 9, 7, 27.8, XL - 0.015, 1.25, 0.664, JOSC);
  juntas('izq', 0.8, 18.4, 0, 7, 1.585, 1.35, 0.78, 0x303337);
  ventana('izq', 4.4, 5.1, 5.4, 6.3, 1.57, { vidrio: 0x76827f, marco: MARCO });
  // side entrance and service openings under the ribbed volume
  ventana('izq', 6.2, 7.6, 0.05, 2.9, 1.57, { vidrio: VOSC, marco: 0x0d0e10, nx: 2 });
  ventana('izq', 9.6, 12.4, 0.05, 3.3, 1.57, { vidrio: VOSC, marco: 0x0d0e10, nx: 3 });
  ventana('izq', 13.2, 17.6, 0.5, 3.3, 1.57, { vidrio: VOSC, marco: 0x0d0e10, nx: 4 });
  aviso('izq', 7.8, 9.3, 2.7, 3.2, 1.55, 'MARRIOTT', { fondo: 0x1d1f22, tinta: 0xd8d8d8 });
  // fine horizontal ribs
  for (let i = 1; i < 76; i++) {
    const y = 4.2 + i * 0.32;
    pano('izq', 9, 18.3, y - 0.035, y + 0.035, 0.085, 'liso', 0x3b3e44);
    pano('frente', 0.1, XL, y - 0.035, y + 0.035, 8.985, 'liso', 0x17191c);
  }
  // narrow window at the bottom of the ribbed volume
  ventana('izq', 15.6, 16.7, 7.6, 9.3, 0.075, { vidrio: VID, marco: MARCO });

  // ---------- RIGHT SIDE ----------
  juntas('der', ZF, 8, 3.9, 27.8, XR + 0.015, 1.27, 0.664, JOSC);
  pano('der', ZF, 8, 3.9, 27.8, XR + 0.008, 'liso', 0x2f3237);
  // recessed slot with two columns of staggered dark windows
  for (let k = 0; k < 7; k++) {
    const y = 4.6 + k * 3.3;
    if (k > 0) ventana('der', 8.15, 9.25, y, y + 2.4, 21.33, { vidrio: VOSC, marco: 0x0d0e10 });
    if (k > 0) ventana('der', 9.55, 10.65, y - 1, y + 1.4, 21.33, { vidrio: VOSC, marco: 0x0d0e10 });
  }
  // glass box at the top of the slot
  caja(20.4, 22, 27.8, 29.2, 8.2, 10.7, 'vidrio', 0x65777a);
  sofito(21.3, 22, 8.2, 10.7, 27.8, NEGRO);
  // large panelled side wall
  juntas('der', 10.8, 34.2, 4, 27.2, 22.515, 1.3, 0.664, 0x2d3034);
  pano('der', 10.8, 34.2, 25.9, 26.25, 22.53, 'liso', 0x0f1012);
  juntas('frente', 21.3, 22.5, 4, 27.2, 10.785, 1.2, 0.664, JOSC);
  // ground-floor glass pavilion
  caja(21.2, 22.4, 0, 3.3, 3.2, 10.8, 'vidrio', 0x39474a);
  caja(21.2, 22.5, 3.3, 3.45, 3.1, 10.8, 'metal', 0x26292c);
  for (let i = 0; i <= 5; i++) {
    const z = 3.2 + i * 1.5;
    caja(22.38, 22.46, 0, 3.3, z, z + 0.06, 'metal', 0xb8bcbc);
  }
  rejilla(11, 34, 0.1, 3.7, 12, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 22.22, { vidrio: 0x35413f, marco: MARCO, grosor: 0.05 });
  });

  // ---------- BACK BLOCK AND COURTYARD ----------
  juntas('izq', 27.5, 45.1, 4.2, 27.2, 0.085, 1.45, 1.1, JOSC);
  juntas('fondo', 0.1, 22, 4.2, 27.2, 45.115, 1.45, 1.1, JOSC);
  juntas('der', 34.2, 45.1, 4.2, 27.2, 22.015, 1.4, 1.1, JOSC);
  for (let k = 0; k < 7; k++) {
    const y = 4.95 + 3.3 * k;
    const s = (k % 3) * 0.55;
    for (let i = 0; i < 6; i++) {
      const a = 1.2 + i * 3.4 + s;
      ventana('fondo', a, a + 1.2, y, y + 1.8, 45.13, { vidrio: 0x7e8c90, marco: MARCO });
    }
    for (let i = 0; i < 4; i++) {
      const a = 28.8 + i * 4.1 + s;
      ventana('izq', a, a + 1.2, y, y + 1.8, 0.075, { vidrio: 0x7e8c90, marco: MARCO });
    }
    for (let i = 0; i < 4; i++) {
      const a = 2.6 + i * 3.5 + s;
      if (k > 0) ventana('fondo', a, a + 1.2, y, y + 1.8, 18.43, { vidrio: 0x7e8c90, marco: MARCO });
      ventana('frente', a, a + 1.2, y, y + 1.8, 27.47, { vidrio: 0x7e8c90, marco: MARCO });
    }
    for (let i = 0; i < 2; i++) {
      const a = 19.6 + i * 3.6 + s;
      ventana('izq', a, a + 1.2, y, y + 1.8, 17.27, { vidrio: 0x7e8c90, marco: MARCO });
    }
  }
  rejilla(6.4, 21.4, 0.3, 3.4, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 44.93, { vidrio: VOSC, marco: MARCO });
  }, { margenX: 0.3 });

  // ---------- CROWN, SIGNS AND ROOF ----------
  // dark shadow gap and set-back sign parapet
  caja(XL + 0.15, 21.4, 27.8, 28.05, 0.75, 8.9, 'liso', NEGRO);
  caja(XL + 0.05, 21.3, 28.05, 30.8, 0.65, 9, 'liso', 0x45494f);
  sofito(XL + 0.05, 21.3, 0.65, 9, 28.05, NEGRO);
  juntas('frente', XL + 0.05, 21.3, 28.05, 30.8, 0.635, 1.18, 0.69, JUNTA);
  juntas('izq', 0.65, 9, 28.05, 30.8, XL + 0.035, 1.2, 0.69, JOSC);
  juntas('der', 0.65, 9, 28.05, 30.8, 21.315, 1.2, 0.69, JOSC);
  aviso('frente', 12.6, 20.7, 29.3, 30.6, 0.6, 'COURTYARD', { fondo: 0x3a3d42, tinta: 0xffffff });
  aviso('frente', 15.8, 20.7, 28.45, 29.25, 0.6, 'BY MARRIOTT', { fondo: 0x3a3d42, tinta: 0xffffff });
  aviso('izq', 1.2, 8.4, 29.3, 30.6, XL, 'COURTYARD', { fondo: 0x282a2e, tinta: 0xffffff });
  aviso('izq', 1.2, 5.6, 28.45, 29.25, XL, 'BY MARRIOTT', { fondo: 0x282a2e, tinta: 0xffffff });
  techo(XL + 0.3, 21.05, 0.9, 8.75, 30.82, 'concreto', 0x6f7170);
  // machine room and rooftop plant
  caja(8, 15, 30.8, 31.4, 3, 8, 'liso', 0x3a3d41);
  caja(6, 14, 27.8, 30.2, 11, 16.5, 'liso', 0x3a3d41);
  techo(2.3, 17.2, 9.1, 18.3, 27.82, 'concreto', 0x6f7170);
  techo(17.5, 22.3, 18.5, 34, 27.22, 'concreto', 0x6f7170);
  techo(0.4, 21.8, 34.3, 44.9, 27.22, 'concreto', 0x6f7170);
  // low parapets around the rear roofs
  caja(22.3, 22.5, 27.2, 27.8, 10.8, 34.2, 'liso', LAT);
  caja(17.3, 17.5, 27.2, 27.8, 18.4, 27.5, 'liso', OSC);
  caja(0.1, 0.3, 27.2, 27.8, 27.5, 45.1, 'liso', OSC);
  caja(21.8, 22, 27.2, 27.8, 34.2, 45.1, 'liso', OSC);
  caja(0.3, 21.8, 27.2, 27.8, 44.9, 45.1, 'liso', OSC);
  caja(0.3, 17.3, 27.2, 27.8, 27.5, 27.7, 'liso', OSC);
  for (let i = 0; i < 4; i++) {
    const x = 3.5 + i * 4;
    caja(x, x + 2.2, 27.2, 28.7, 33, 35.2, 'metal', 0x8b8f90);
  }
  caja(13, 18, 27.2, 29.8, 38, 42.5, 'liso', 0x3a3d41);
}
