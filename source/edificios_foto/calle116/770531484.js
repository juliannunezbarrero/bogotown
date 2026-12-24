export const medidas = { ancho: 14.3, fondo: 7.4, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa3583f, BRD = 0x7d4433, CON = 0x9a9184, MAR = 0x5d4e3b, CREMA = 0xc9bda0;
  const GRIS = 0x8fa09b, AZUL = 0x3f6fa8, OSC = 0x23272a, PUERTA = 0xa39c82, ROJO = 0xc4202e;
  const Y1 = 3.1, YC = 5.7, YP = 6.95, YT = 8.3;

  // ---------- local frames for walls (straight or oblique) ----------
  const marco = (ax, az, bx, bz) => {
    const L = Math.sqrt((bx - ax) * (bx - ax) + (bz - az) * (bz - az));
    const ux = (bx - ax) / L, uz = (bz - az) / L;
    return { L, P: (s, y, o) => [ax + ux * s + uz * o, y, az + uz * s - ux * o] };
  };
  const F = marco(0, 0, 8.7, 0);
  const O = marco(8.7, 0, 13.9, 2.05);
  const B = marco(13.9, 7.1, 2.6, 7.3);
  const I = marco(1.6, 6.5, 0, 0);
  const q = (f, s0, s1, y0, y1, o, m, c) =>
    cuad(f.P(s0, y0, o), f.P(s1, y0, o), f.P(s1, y1, o), f.P(s0, y1, o), m, c);
  const bloque = (f, s0, s1, y0, y1, o0, o1, m, c) => {
    q(f, s0, s1, y0, y1, o1, m, c);
    cuad(f.P(s0, y0, o0), f.P(s0, y0, o1), f.P(s0, y1, o1), f.P(s0, y1, o0), m, c);
    cuad(f.P(s1, y0, o0), f.P(s1, y0, o1), f.P(s1, y1, o1), f.P(s1, y1, o0), m, c);
    cuad(f.P(s0, y1, o0), f.P(s1, y1, o0), f.P(s1, y1, o1), f.P(s0, y1, o1), m, c);
    cuad(f.P(s0, y0, o0), f.P(s1, y0, o0), f.P(s1, y0, o1), f.P(s0, y0, o1), m, c);
  };
  const vent = (f, s0, s1, y0, y1, vid, mar, nx, ny) => {
    const g = 0.06;
    q(f, s0, s1, y0, y1, 0.02, 'vidrio', vid);
    bloque(f, s0, s1, y0, y0 + g, 0, 0.07, 'metal', mar);
    bloque(f, s0, s1, y1 - g, y1, 0, 0.07, 'metal', mar);
    for (let i = 0; i <= nx; i++) {
      const s = s0 + (s1 - s0 - g) * i / nx;
      bloque(f, s, s + g, y0, y1, 0, 0.07, 'metal', mar);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      q(f, s0, s1, y - 0.02, y + 0.02, 0.05, 'metal', mar);
    }
  };
  // Perforated ornamental blocks
  const celosia = (f, s0, s1, y0, y1) => {
    q(f, s0, s1, y0, y1, 0.012, 'liso', 0x3a2c26);
    q(f, s0, s1, y0, y0 + 0.035, 0.035, 'concreto', CREMA);
    q(f, s0, s1, y1 - 0.035, y1, 0.035, 'concreto', CREMA);
    const n = Math.max(1, Math.round((s1 - s0) / 0.4)), w = (s1 - s0) / n, t = 0.025;
    for (let i = 0; i < n; i++) {
      const a = s0 + i * w, b = a + w;
      q(f, a, a + 0.035, y0, y1, 0.035, 'concreto', CREMA);
      cuad(f.P(a, y0, 0.03), f.P(a, y0 + 2 * t, 0.03), f.P(b, y1, 0.03), f.P(b, y1 - 2 * t, 0.03), 'concreto', CREMA);
      cuad(f.P(a, y1, 0.03), f.P(a, y1 - 2 * t, 0.03), f.P(b, y0, 0.03), f.P(b, y0 + 2 * t, 0.03), 'concreto', CREMA);
    }
    q(f, s1 - 0.035, s1, y0, y1, 0.035, 'concreto', CREMA);
  };
  // Pixel lettering for the oblique sign
  const LET = {
    P: [6, 5, 6, 4, 4], I: [7, 2, 2, 2, 7], Z: [7, 1, 2, 4, 7], E: [7, 4, 6, 4, 7], R: [6, 5, 6, 5, 5],
    A: [2, 5, 7, 5, 5], '&': [2, 5, 2, 5, 3], O: [7, 5, 5, 5, 7], C: [7, 4, 4, 4, 7], S: [7, 4, 7, 1, 7],
    H: [5, 5, 7, 5, 5], N: [7, 5, 5, 5, 5], '-': [0, 0, 7, 0, 0]
  };
  const texto = (f, str, s0, s1, y0, y1, o, c) => {
    const cw = (s1 - s0) / (str.length * 4 - 1), ch = (y1 - y0) / 5;
    for (let k = 0; k < str.length; k++) {
      const g = LET[str[k]];
      if (!g) continue;
      for (let r = 0; r < 5; r++) {
        let ini = -1;
        for (let b = 0; b <= 3; b++) {
          const on = b < 3 && ((g[r] >> (2 - b)) & 1) === 1;
          if (on && ini < 0) ini = b;
          if (!on && ini >= 0) {
            q(f, s0 + (k * 4 + ini) * cw, s0 + (k * 4 + b) * cw, y1 - (r + 1) * ch, y1 - r * ch, o, 'liso', c);
            ini = -1;
          }
        }
      }
    }
  };

  // ---------- massing ----------
  caja(1.7, 8.6, 0, 8.3, 0.4, 6.2, 'ladrillo', BRD);
  caja(8.6, 13.8, 0, 8.3, 2.2, 7.0, 'ladrillo', BRD);
  // Front wall, with real openings for the shop and the door
  q(F, 0, 0.9, 0, 2.5, 0, 'ladrillo', BR);
  q(F, 3.4, 6.6, 0, 2.5, 0, 'ladrillo', BR);
  q(F, 7.7, 8.7, 0, 2.5, 0, 'ladrillo', BR);
  q(F, 0, 8.7, 2.5, YP, 0, 'ladrillo', BR);
  q(F, 0, 8.7, YP, 8.5, 0, 'liso', MAR);
  // Oblique wall
  q(O, 0, O.L, 0, YP, 0, 'ladrillo', BR);
  q(O, 0, O.L, YP, 8.5, 0, 'liso', MAR);
  // Right side
  pano('der', 2.05, 4.2, 0, YP, 13.9, 'ladrillo', BR);
  pano('der', 2.05, 4.2, YP, 8.5, 13.9, 'liso', MAR);
  pano('der', 4.2, 7.1, 7.9, 8.5, 13.9, 'liso', 0x8b8378);
  caja(13.7, 14.15, 0, 7.95, 4.2, 7.1, 'ladrillo', BR);
  // Back and left party walls
  q(B, 0, B.L, 0, 8.5, 0, 'ladrillo', 0x9a5a45);
  cuad([2.6, 0, 7.3], [2.5, 0, 6.3], [2.5, 8.5, 6.3], [2.6, 8.5, 7.3], 'concreto', 0xa7a39a);
  cuad([2.5, 0, 6.3], [1.6, 0, 6.5], [1.6, 8.5, 6.5], [2.5, 8.5, 6.3], 'concreto', 0xa7a39a);
  q(I, 0, I.L, 0, 8.5, 0, 'concreto', 0xb0aca2);

  // ---------- roof ----------
  const R = 8.5, TC = 0x77736c;
  cuad([0, R, 0], [8.7, R, 0], [2.5, R, 6.3], [1.6, R, 6.5], 'metal', TC);
  cuad([8.7, R, 0], [8.7, R, 7.192], [2.6, R, 7.3], [2.5, R, 6.3], 'metal', TC);
  cuad([8.7, R, 0], [13.9, R, 2.05], [13.9, R, 7.1], [8.7, R, 7.192], 'metal', TC);
  bloque(F, 0, 8.72, YT, 8.54, -0.05, 0.22, 'metal', 0x4b423a);
  bloque(O, -0.02, O.L + 0.05, YT, 8.54, -0.05, 0.22, 'metal', 0x4b423a);
  caja(13.85, 14.1, YT, 8.54, 2.0, 4.3, 'metal', 0x4b423a);
  caja(13.65, 14.25, 7.9, 8.08, 4.1, 7.15, 'metal', 0x5b534a);

  // ---------- concrete slabs and brick courses ----------
  const franja = (y0, y1, sal, m, c) => {
    bloque(F, 0, 8.7 + sal * 0.19, y0, y1, 0, sal, m, c);
    bloque(O, -sal * 0.19, O.L, y0, y1, 0, sal, m, c);
    caja(13.88, 13.9 + sal, y0, y1, 2.03, 4.2, m, c);
  };
  franja(2.92, Y1, 0.2, 'concreto', CON);
  franja(YC, 5.97, 0.25, 'concreto', CON);
  franja(5.5, 5.57, 0.05, 'ladrillo', BRD);
  franja(6.86, YP, 0.06, 'ladrillo', BRD);
  franja(0, 0.22, 0.04, 'concreto', 0x85796d);
  for (let i = 0; i < 28; i++) q(F, 0.1 + i * 0.31, 0.24 + i * 0.31, 5.57, 5.66, 0.03, 'ladrillo', BRD);
  for (let i = 0; i < 18; i++) q(O, 0.1 + i * 0.31, 0.24 + i * 0.31, 5.57, 5.66, 0.03, 'ladrillo', BRD);

  // ---------- perforated parapet ----------
  const filas = [[6.1, 6.35], [6.5, 6.75]];
  for (const [y0, y1] of filas) {
    celosia(F, 0.65, 2.95, y0, y1);
    celosia(F, 3.25, 5.65, y0, y1);
    celosia(F, 5.95, 8.45, y0, y1);
    celosia(O, 0.25, 2.4, y0, y1);
    celosia(O, 2.7, 5.35, y0, y1);
  }

  // ---------- glazed top storey ----------
  const tramoF = (a0, a1, n, vid) => {
    ventana('frente', a0, a1, YP, 7.93, 0, { vidrio: vid, marco: MAR, grosor: 0.06, nx: n, ny: 1 });
    ventana('frente', a0, a1, 7.93, YT, 0, { vidrio: vid, marco: MAR, grosor: 0.05, nx: Math.max(1, Math.round(n / 2)), ny: 1 });
  };
  tramoF(0.03, 2.2, 3, AZUL);
  tramoF(2.2, 4.4, 3, GRIS);
  tramoF(4.4, 6.6, 3, GRIS);
  tramoF(6.6, 8.68, 3, GRIS);
  // Ochre curtains / panels seen in the gallery
  ventana('frente', 2.93, 3.67, 7.0, 7.9, -0.02, { vidrio: 0xb99a62, marco: MAR, grosor: 0.05, nx: 1, ny: 2 });
  ventana('frente', 7.3, 7.99, 7.0, 7.9, -0.02, { vidrio: 0xb5a07a, marco: MAR, grosor: 0.05, nx: 1, ny: 2 });
  vent(O, 0.02, 2.4, YP, 7.93, GRIS, MAR, 4, 1);
  vent(O, 0.02, 2.4, 7.93, YT, GRIS, MAR, 2, 1);
  vent(O, 2.4, O.L, YP, 7.93, AZUL, MAR, 4, 1);
  vent(O, 2.4, O.L, 7.93, YT, AZUL, MAR, 3, 1);
  // Small-paned casements
  for (const s of [0.62, 2.43]) {
    for (let j = 1; j < 3; j++) q(O, s, s + 0.6, YP + j * 0.33 - 0.02, YP + j * 0.33 + 0.02, 0.06, 'metal', MAR);
    q(O, s + 0.29, s + 0.33, YP, 7.93, 0.06, 'metal', MAR);
  }
  ventana('der', 2.12, 4.15, YP, YT, 13.9, { vidrio: AZUL, marco: MAR, nx: 3, ny: 2 });

  // ---------- second-floor windows ----------
  const CORT = 0x8d948c;
  for (const [a0, a1] of [[0.95, 2.55], [3.35, 5.05], [5.9, 7.7]]) {
    ventana('frente', a0, a1, 4.3, 5.4, 0, { vidrio: CORT, marco: 0x6d6049, nx: 3, ny: 1 });
    caja(a0 - 0.06, a1 + 0.06, 4.22, 4.3, -0.09, 0, 'ladrillo', BRD);
  }
  vent(O, 0.3, 2.6, 4.3, 5.4, CORT, 0x6d6049, 3, 1);
  bloque(O, 0.24, 2.66, 4.22, 4.3, 0, 0.09, 'ladrillo', BRD);
  // Security grilles, diamond pattern
  const rombos = (f, s0, s1, n) => {
    const w = (s1 - s0) / n, t = 0.014;
    for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) {
      const a = s0 + i * w, b = a + w, y0 = 4.36 + j * 0.326, y1 = y0 + 0.326;
      cuad(f.P(a, y0, 0.04), f.P(a + t, y0, 0.04), f.P(b, y1, 0.04), f.P(b - t, y1, 0.04), 'metal', 0x70695c);
      cuad(f.P(a, y1, 0.04), f.P(a + t, y1, 0.04), f.P(b, y0, 0.04), f.P(b - t, y0, 0.04), 'metal', 0x70695c);
    }
  };
  rombos(F, 1.0, 2.5, 7);
  rombos(F, 3.4, 5.0, 8);
  rombos(F, 5.95, 7.65, 8);
  rombos(O, 0.35, 2.55, 10);
  // Dark brick infill below the oblique window
  q(O, 0.45, 2.85, 3.2, 3.85, 0.015, 'ladrillo', 0x5c4035);

  // ---------- ground floor, main street ----------
  const hueco = (a0, a1) => {
    cuad([a0, 0, 0], [a0, 0, 0.35], [a0, 2.5, 0.35], [a0, 2.5, 0], 'ladrillo', BRD);
    cuad([a1, 0, 0], [a1, 0, 0.35], [a1, 2.5, 0.35], [a1, 2.5, 0], 'ladrillo', BRD);
    cuad([a0, 2.5, 0], [a1, 2.5, 0], [a1, 2.5, 0.35], [a0, 2.5, 0.35], 'concreto', CON);
    caja(a0, a1, 0, 0.12, 0, 0.4, 'concreto', CON);
    pano('frente', a0, a1, 0.12, 2.5, 0.38, 'liso', OSC);
  };
  hueco(0.9, 3.4);
  ventana('frente', 0.9, 1.95, 0.12, 2.5, 0.36, { vidrio: 0x2f383b, marco: 0x4a4a48, nx: 1, ny: 1 });
  ventana('frente', 1.95, 3.4, 0.75, 2.5, 0.36, { vidrio: 0x46545a, marco: 0x4a4a48, nx: 2, ny: 1 });
  caja(1.95, 3.4, 0.12, 0.75, 0.2, 0.4, 'ladrillo', BR);
  hueco(6.6, 7.7);
  ventana('frente', 6.6, 7.7, 0.12, 2.5, 0.36, { vidrio: 0x2a2527, marco: 0x7a2525, nx: 2, ny: 1 });
  ventana('frente', 4.2, 5.95, 1.2, 2.5, 0, { vidrio: 0x5e6b6c, marco: 0x8b8672, nx: 3, ny: 4 });
  aviso('frente', 4.5, 4.9, 1.35, 1.7, -0.075, 'ABIERTO', { fondo: 0xe8e8e4, tinta: 0x333333 });
  aviso('frente', 5.02, 5.42, 1.3, 2.05, -0.075, 'GIROS', { fondo: 0xd8322c, tinta: 0xffd83a });
  aviso('frente', 5.48, 5.86, 1.3, 2.05, -0.075, 'PAGOS', { fondo: 0x3b86bb, tinta: 0xffffff });
  aviso('frente', 6.15, 6.45, 2.05, 2.45, -0.02, 'SU RED', { fondo: ROJO, tinta: 0xffe04a });
  aviso('frente', 7.8, 8.28, 1.6, 2.4, -0.02, 'aquí', { fondo: 0xd9503f, tinta: 0xffffff });
  bloque(F, 8.36, 8.7, 0, 2.92, 0, 0.05, 'concreto', 0x8a8573);
  bloque(O, 0, 0.15, 0, 2.92, 0, 0.05, 'concreto', 0x8a8573);

  // Signs over the shops
  caja(1.0, 4.5, 3.12, 4.05, -0.18, 0, 'metal', 0xd8d8d4);
  aviso('frente', 1.0, 1.85, 3.15, 4.02, -0.19, 'SE VENDE', { fondo: 0xd23a35, tinta: 0xffffff });
  aviso('frente', 1.85, 3.7, 3.15, 4.02, -0.19, 'Fritanguería', { fondo: 0xf0eeea, tinta: 0x3a3a44 });
  aviso('frente', 3.7, 4.5, 3.15, 4.02, -0.19, 'SE VENDE', { fondo: 0xd23a35, tinta: 0xffffff });
  caja(4.6, 8.3, 3.12, 4.08, -0.24, 0, 'metal', 0xb9b9b9);
  aviso('frente', 4.62, 6.95, 3.15, 4.05, -0.25, 'PAGA TODO', { fondo: ROJO, tinta: 0xffffff });
  aviso('frente', 6.95, 8.28, 3.15, 4.05, -0.25, 'SU RED', { fondo: 0x27348b, tinta: 0xffffff });
  cuad([6.3, 3.9, -0.26], [6.42, 3.72, -0.26], [6.54, 3.9, -0.26], [6.42, 4.02, -0.26], 'liso', 0xf5b52c);
  cuad([6.78, 3.15, -0.255], [6.95, 3.15, -0.255], [7.15, 4.05, -0.255], [6.98, 4.05, -0.255], 'liso', 0xe8e4ea);

  // ---------- ground floor, oblique wall ----------
  vent(O, 0.7, 2.5, 1.3, 2.5, 0x65706e, 0x9a947f, 3, 5);
  q(O, 0.85, 1.2, 1.95, 2.25, 0.08, 'liso', 0xe8e6df);
  q(O, 0.75, 1.0, 1.36, 1.75, 0.08, 'liso', 0xdfe3e8);
  q(O, 2.1, 2.4, 1.36, 1.6, 0.08, 'liso', 0x2f62a8);
  // Metal door with vertical glass slits and steps
  bloque(O, 2.95, 4.35, 0, 0.13, 0, 0.55, 'concreto', 0xa09a8e);
  bloque(O, 3.05, 4.2, 0.13, 0.27, 0, 0.3, 'concreto', 0xa09a8e);
  bloque(O, 3.15, 4.1, 0.27, 2.55, 0, 0.06, 'metal', 0x8a8370);
  q(O, 3.22, 4.03, 0.29, 2.48, 0.07, 'metal', PUERTA);
  for (let i = 0; i < 4; i++) {
    const s = 3.3 + i * 0.18;
    q(O, s, s + 0.1, 1.4, 2.38, 0.08, 'vidrio', 0x3d4440);
    q(O, s + 0.03, s + 0.055, 0.38, 1.25, 0.08, 'metal', 0x7d7764);
  }
  bloque(O, 3.98, 4.02, 1.2, 1.38, 0.06, 0.12, 'metal', 0x3a3a38);
  // Electricity meters and vent
  bloque(O, 4.6, 5.15, 1.0, 2.42, 0, 0.1, 'metal', 0xb3b0a2);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++)
    q(O, 4.67 + i * 0.25, 4.83 + i * 0.25, 1.12 + j * 0.45, 1.36 + j * 0.45, 0.11, 'liso', 0x3a3d3c);
  bloque(O, 4.45, 4.9, 0.3, 0.75, 0, 0.03, 'metal', 0x766656);
  for (let j = 0; j < 4; j++) q(O, 4.49, 4.86, 0.35 + j * 0.1, 0.39 + j * 0.1, 0.04, 'liso', 0x3b332c);
  // Pizzeria sign
  bloque(O, 3.35, 5.45, 3.13, 4.08, 0, 0.14, 'metal', 0x8f1f22);
  q(O, 3.37, 5.43, 3.15, 4.06, 0.15, 'liso', 0xb01f27);
  texto(O, 'PIZZERIA & ARROCES', 3.43, 5.37, 3.82, 4.01, 0.16, 0xffe03a);
  texto(O, 'ARROZ PAISA - CHINO', 3.95, 5.3, 3.67, 3.76, 0.16, 0xffffff);
  q(O, 4.2, 5.0, 3.55, 3.61, 0.16, 'liso', 0x3fae49);
  q(O, 4.2, 5.05, 3.44, 3.5, 0.16, 'liso', 0x4aa3dc);
  q(O, 4.05, 5.1, 3.33, 3.39, 0.16, 'liso', 0xffe03a);
  q(O, 3.43, 5.25, 3.19, 3.26, 0.16, 'liso', 0xf3efe2);
  // Burger picture
  q(O, 3.44, 3.9, 3.58, 3.71, 0.16, 'liso', 0xd08a3c);
  q(O, 3.42, 3.92, 3.51, 3.58, 0.165, 'liso', 0x5f9a3a);
  q(O, 3.45, 3.89, 3.43, 3.51, 0.16, 'liso', 0x5a2e1c);
  q(O, 3.44, 3.9, 3.33, 3.43, 0.16, 'liso', 0xd08a3c);
  // Graffiti shield
  const INK = 0x2f3350;
  const trazo = (a, b, c, d) => cuad(O.P(a, b, 0.02), O.P(a + 0.03, b + 0.03, 0.02), O.P(c + 0.03, d + 0.03, 0.02), O.P(c, d, 0.02), 'liso', INK);
  trazo(2.15, 1.1, 2.2, 0.55);
  trazo(2.2, 0.55, 2.53, 0.35);
  trazo(2.53, 0.35, 2.86, 0.55);
  trazo(2.86, 0.55, 2.9, 1.1);
  trazo(2.15, 1.1, 2.53, 1.02);
  trazo(2.53, 1.02, 2.9, 1.1);

  // ---------- right side ----------
  caja(13.88, 13.98, 0, 2.92, 2.08, 2.4, 'liso', 0x25262a);
  caja(13.9, 13.99, 0, 8.3, 4.08, 4.18, 'metal', 0x3a3734);
  ventana('der', 2.6, 3.8, 4.3, 5.4, 13.9, { vidrio: CORT, marco: 0x6d6049, nx: 2, ny: 1 });
  pano('der', 2.6, 3.85, 0.1, 2.5, 13.92, 'metal', 0x5b5d5c);
  for (let j = 0; j < 8; j++) pano('der', 2.6, 3.85, 0.3 + j * 0.28, 0.33 + j * 0.28, 13.93, 'metal', 0x3d3f3f);
  ventana('der', 4.35, 6.95, 6.65, 7.88, 14.15, { vidrio: AZUL, marco: MAR, nx: 4, ny: 3 });
  caja(14.1, 14.25, YC, 5.92, 4.2, 7.1, 'concreto', CON);
  caja(14.1, 14.25, 2.92, Y1, 4.2, 7.1, 'concreto', CON);
  for (const y of [6.02, 6.33]) {
    pano('der', 4.4, 6.9, y, y + 0.24, 14.16, 'concreto', CREMA);
    for (let i = 0; i < 7; i++) pano('der', 4.45 + i * 0.35, 4.72 + i * 0.35, y + 0.05, y + 0.19, 14.17, 'liso', 0x3a2c26);
  }
  ventana('der', 4.8, 6.5, 4.3, 5.4, 14.15, { vidrio: CORT, marco: 0x6d6049, nx: 3, ny: 1 });
  ventana('der', 4.5, 6.8, 0.15, 2.5, 14.15, { vidrio: 0x30383a, marco: 0x55534e, nx: 3, ny: 1 });

  // ---------- back ----------
  for (const s of [1.2, 4.6, 8.0]) {
    vent(B, s, s + 1.5, 4.3, 5.4, CORT, 0x6d6049, 2, 1);
    vent(B, s, s + 1.5, 7.0, 8.0, GRIS, MAR, 2, 1);
  }
  q(B, 0, B.L, 2.92, Y1, 0.03, 'concreto', CON);
  q(B, 0, B.L, YC, 5.92, 0.03, 'concreto', CON);

  // ---------- galvanized kitchen duct at the left end ----------
  const DU = 0xaeb3b3;
  caja(0.1, 0.52, 5.0, 9.05, -0.55, 0, 'metal', DU);
  for (const z of [-0.55, -0.05])
    cuad([0.1, 5.0, z], [0.52, 5.0, z], [0.85, 3.7, z], [0.43, 3.7, z], 'metal', DU);
  cuad([0.1, 5.0, -0.55], [0.1, 5.0, 0], [0.43, 3.7, 0], [0.43, 3.7, -0.55], 'metal', DU);
  cuad([0.52, 5.0, -0.55], [0.52, 5.0, 0], [0.85, 3.7, 0], [0.85, 3.7, -0.55], 'metal', DU);
  caja(0.43, 0.85, 2.65, 3.7, -0.55, 0, 'metal', DU);
  for (const y of [5.0, 5.9, 6.8, 7.7, 8.6]) caja(0.07, 0.55, y, y + 0.05, -0.58, 0, 'metal', 0x8c9191);
  caja(0.2, 0.42, 9.0, 9.2, -0.42, -0.14, 'metal', 0x6f7373);
  caja(0.0, 0.66, 9.18, 9.28, -0.65, 0.08, 'metal', 0x5f6262);
}
