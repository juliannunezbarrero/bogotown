export const medidas = { ancho: 10, fondo: 15.3, alto: 6.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcdbd9c, PIEDRA = 0xc6b48f, SURCO = 0x8a7455, NEGRO = 0x1d1c1f;
  const GRIS = 0x99958b, BLANCO = 0xe4e4df, VID = 0x71808a, ESMER = 0x9fb3b5, MURO = 0xc4bba8;
  const H = 5.85, ZB = 12.3;

  // ---------- Main volumes ----------
  caja(0, 10, 0, H, 0.2, ZB, 'liso', MURO);
  caja(0, 10, 0, 3.1, ZB, 15.3, 'liso', MURO);
  techo(0.15, 9.85, 0.4, ZB - 0.15, H + 0.02, 'concreto', 0x7d7a74);
  techo(0.1, 9.9, ZB + 0.02, 15.2, 3.12, 'concreto', 0x85817a);

  // ---------- Front skin: piers and spandrels ----------
  const pilares = [[0, 0.2], [3.65, 4.15], [6.45, 6.92], [9.74, 10]];
  for (const [a, b] of pilares) {
    caja(a, b, 0, H, 0, 0.2, 'liso', PIEDRA);
    // groups of horizontal grooves in the stone cladding
    for (let g = 0; g < 13; g++) {
      const y = 0.25 + g * 0.42;
      if (y > 5.3) break;
      const izq = g % 2 === 0;
      const m = (a + b) / 2;
      const ancho = b - a > 0.3;
      const x0 = ancho ? (izq ? a + 0.03 : m - 0.05) : a + 0.03;
      const x1 = ancho ? (izq ? m + 0.05 : b - 0.03) : b - 0.03;
      for (let k = 0; k < 4; k++) {
        pano('frente', x0, x1, y + k * 0.07, y + k * 0.07 + 0.022, -0.006, 'liso', SURCO);
      }
    }
  }
  caja(0.2, 3.65, 2.68, H, 0.05, 0.2, 'liso', CREMA);
  caja(6.92, 9.74, 2.95, H, 0.05, 0.2, 'liso', CREMA);
  caja(4.15, 6.45, 2.68, 3.32, 0.05, 0.2, 'liso', CREMA);
  caja(4.15, 6.45, 5.7, H, 0.05, 0.2, 'liso', CREMA);

  // fluted bands
  const estrias = (a, b, y0, y1, p) => {
    for (let x = a + 0.05; x < b - 0.04; x += 0.11) {
      pano('frente', x, x + 0.04, y0, y1, p, 'liso', SURCO);
    }
  };
  estrias(0, 4.15, 5.5, 5.72, -0.008);
  estrias(6.45, 10, 5.5, 5.72, -0.008);
  caja(0.2, 3.65, 5.48, 5.74, 0, 0.05, 'liso', PIEDRA);
  caja(6.92, 9.74, 5.48, 5.74, 0, 0.05, 'liso', PIEDRA);
  estrias(0.2, 3.65, 2.74, 3.06, 0.042);
  estrias(4.15, 6.45, 2.74, 3.18, 0.042);

  // ---------- Diagonal security lattice, clipped to a rectangle ----------
  const rombos = (a0, a1, y0, y1, p, paso, color) => {
    const w = a1 - a0, h = y1 - y0, t = 0.018;
    for (let c = paso / 2; c < w + h; c += paso) {
      const u0 = Math.max(0, c - h), u1 = Math.min(w, c);
      if (u1 - u0 < 0.06) continue;
      const v0 = c - u0, v1 = c - u1;
      const ya = Math.min(v0, h - t), yb = Math.max(v1, 0);
      cuad([a0 + u0, y0 + ya, p], [a0 + u1, y0 + yb, p],
        [a0 + u1, y0 + yb + t, p], [a0 + u0, y0 + ya + t, p], 'metal', color);
      cuad([a1 - u0, y0 + ya, p], [a1 - u1, y0 + yb, p],
        [a1 - u1, y0 + yb + t, p], [a1 - u0, y0 + ya + t, p], 'metal', color);
    }
  };

  // ---------- Upper floor windows ----------
  const op = { vidrio: VID, marco: BLANCO, grosor: 0.06, saliente: 0.07 };
  const osc = { vidrio: 0x3c444b, marco: BLANCO, grosor: 0.06, saliente: 0.07 };
  const REJA = 0xc3c8c8;
  // left
  ventana('frente', 0.24, 1.08, 4.08, 5.08, 0.05, op);
  ventana('frente', 0.24, 1.08, 5.08, 5.44, 0.05, op);
  ventana('frente', 1.08, 2.88, 4.08, 5.44, 0.05, op);
  ventana('frente', 2.88, 3.62, 4.08, 5.08, 0.05, op);
  ventana('frente', 2.88, 3.62, 5.08, 5.44, 0.05, op);
  rombos(0.31, 1.01, 4.15, 5.02, 0.02, 0.24, REJA);
  rombos(1.15, 2.81, 4.15, 5.37, 0.02, 0.24, REJA);
  rombos(2.95, 3.55, 4.15, 5.02, 0.02, 0.24, REJA);
  caja(0.2, 3.65, 3.98, 4.08, -0.08, 0.05, 'liso', 0xd8d0bd);
  // right
  ventana('frente', 6.96, 7.66, 4.08, 5.04, 0.05, op);
  ventana('frente', 6.96, 7.66, 5.04, 5.44, 0.05, { vidrio: 0xa79c8b, marco: BLANCO, grosor: 0.06, saliente: 0.07 });
  ventana('frente', 7.66, 8.95, 4.08, 5.04, 0.05, op);
  ventana('frente', 7.66, 8.95, 5.04, 5.44, 0.05, osc);
  ventana('frente', 8.95, 9.7, 4.08, 5.04, 0.05, op);
  ventana('frente', 8.95, 9.7, 5.04, 5.44, 0.05, { vidrio: 0xc9cbc7, marco: BLANCO, grosor: 0.06, saliente: 0.07 });
  rombos(7.03, 7.59, 4.15, 4.97, 0.02, 0.24, REJA);
  rombos(7.73, 8.88, 4.15, 5.37, 0.02, 0.24, REJA);
  rombos(9.02, 9.63, 4.15, 4.97, 0.02, 0.24, REJA);
  caja(6.92, 9.74, 3.98, 4.08, -0.08, 0.05, 'liso', 0xd8d0bd);

  // central tall recessed glazing
  ventana('frente', 4.15, 6.45, 3.32, 5.36, 0.2, { vidrio: 0x93a6ad, marco: 0xb9c0c0, grosor: 0.06, saliente: 0.06 });
  ventana('frente', 4.15, 6.45, 5.36, 5.7, 0.2, { vidrio: 0x7d8987, marco: 0xb9c0c0, grosor: 0.06, saliente: 0.06, nx: 2 });
  rombos(4.23, 6.37, 3.4, 4.1, 0.17, 0.26, 0xb4c3c8);

  // ---------- Ground floor ----------
  // left: frosted glass shopfront
  ventana('frente', 0.2, 3.65, 0.08, 2.56, 0.2, { vidrio: ESMER, marco: 0x4b5150, grosor: 0.05, saliente: 0.05, nx: 4 });
  caja(0.2, 3.65, 2.56, 2.68, 0.08, 0.2, 'metal', NEGRO);
  caja(0.2, 3.65, 0, 0.08, 0.08, 0.2, 'concreto', 0x77736c);
  // centre: double frosted door
  ventana('frente', 4.15, 6.45, 0.04, 2.56, 0.2, { vidrio: ESMER, marco: 0x4b5150, grosor: 0.05, saliente: 0.05, nx: 3 });
  caja(4.15, 6.45, 2.56, 2.68, 0.08, 0.2, 'metal', NEGRO);
  caja(4.96, 5.02, 1.0, 1.45, 0.1, 0.2, 'metal', NEGRO);
  // right: dark shop with open door
  caja(6.92, 9.74, 2.6, 2.95, 0.05, 0.2, 'liso', NEGRO);
  ventana('frente', 6.92, 8.0, 0.04, 2.6, 0.2, { vidrio: 0x23262b, marco: NEGRO, grosor: 0.07, saliente: 0.06 });
  ventana('frente', 8.0, 9.74, 0.35, 2.6, 0.2, { vidrio: 0x2b2f35, marco: NEGRO, grosor: 0.07, saliente: 0.06, nx: 2 });
  caja(8.0, 9.74, 0, 0.35, 0.08, 0.2, 'liso', 0x2a2729);
  caja(7.82, 7.87, 0.95, 1.35, 0.1, 0.2, 'metal', 0x9a9a98);

  // black awning over the right shop
  const TOLDO = 0x1b1b24;
  inclinado(6.82, 10, 3.12, -0.6, 3.86, -0.01, 'liso', TOLDO);
  caja(6.82, 10, 2.94, 3.12, -0.6, -0.56, 'liso', TOLDO);
  for (const x of [6.83, 9.99]) {
    cuad([x, 2.96, -0.01], [x, 2.96, -0.58], [x, 3.12, -0.58], [x, 3.84, -0.01], 'liso', TOLDO);
  }
  caja(6.82, 10, 3.8, 3.88, -0.04, 0.06, 'metal', NEGRO);

  // ---------- Signs ----------
  // Carretel: thread-spool logo and lettering
  caja(0.48, 1.02, 3.72, 3.81, 0, 0.05, 'liso', NEGRO);
  caja(0.57, 0.93, 3.31, 3.72, 0, 0.05, 'liso', NEGRO);
  caja(0.48, 1.02, 3.22, 3.31, 0, 0.05, 'liso', NEGRO);
  aviso('frente', 1.12, 3.2, 3.2, 3.72, 0.035, 'Carretel', { fondo: CREMA, tinta: NEGRO });
  // house number plaque
  aviso('frente', 3.78, 4.02, 2.4, 2.64, -0.015, '82', { fondo: 0x2a2521, tinta: 0xe8dfca });

  // ---------- Cornice and front parapet ----------
  caja(0, 10, 5.74, 5.88, -0.35, 0.2, 'liso', NEGRO);
  caja(4.0, 6.7, 5.72, 5.9, -0.45, -0.35, 'liso', NEGRO);
  caja(0, 4.0, 5.88, 6.35, -0.12, 0.15, 'concreto', GRIS);
  caja(6.7, 10, 5.88, 6.35, -0.12, 0.15, 'concreto', GRIS);
  caja(4.0, 6.7, 5.88, 6.45, -0.24, 0.15, 'concreto', 0xa19d92);
  caja(0, 4.0, 6.35, 6.43, -0.17, 0.2, 'liso', NEGRO);
  caja(6.7, 10, 6.35, 6.43, -0.17, 0.2, 'liso', NEGRO);
  caja(3.95, 6.75, 6.45, 6.55, -0.3, 0.2, 'liso', NEGRO);
  // small floodlights resting on the cornice
  for (const x of [2.3, 4.8, 5.85, 7.4]) {
    caja(x, x + 0.18, 5.88, 6.0, -0.34, -0.22, 'metal', 0x2c2c2e);
    pano('frente', x + 0.02, x + 0.16, 5.9, 5.98, -0.346, 'liso', 0xd9dad5);
  }

  // ---------- Side and rear parapets ----------
  caja(0, 0.15, H, 6.2, 0.2, ZB, 'liso', MURO);
  caja(9.85, 10, H, 6.2, 0.2, ZB, 'liso', MURO);
  caja(0.15, 9.85, H, 6.1, ZB - 0.15, ZB, 'liso', MURO);
  caja(0, 0.1, 3.1, 3.4, ZB, 15.3, 'liso', MURO);
  caja(9.9, 10, 3.1, 3.4, ZB, 15.3, 'liso', MURO);
  caja(0.1, 9.9, 3.1, 3.4, 15.2, 15.3, 'liso', MURO);

  // ---------- Roof details ----------
  caja(4.2, 5.8, H, 6.15, 5.2, 7.4, 'liso', 0xb0aca2);
  techo(4.3, 5.7, 5.3, 7.3, 6.17, 'vidrio', 0x8fa3aa);
  caja(7.6, 8.6, H, 6.4, 9.4, 10.6, 'concreto', 0x8f8b83);

  // ---------- Back ----------
  rejilla(0.8, 9.2, 3.95, 5.25, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: VID, marco: BLANCO, nx: 3 });
  }, { margenX: 0.45, margenY: 0.05 });
  ventana('fondo', 1.2, 3.6, 1.0, 2.4, 15.3, { vidrio: VID, marco: BLANCO, nx: 3, saliente: 0 });
  ventana('fondo', 6.4, 8.8, 1.0, 2.4, 15.3, { vidrio: VID, marco: BLANCO, nx: 3, saliente: 0 });
}
