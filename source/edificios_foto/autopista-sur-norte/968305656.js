export const medidas = { ancho: 20.1, fondo: 35, alto: 21.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OSC = 0x3b382c, OSC2 = 0x4a4533, RAMA = 0x201f19, LAD = 0x9a5f48, LADR = 0xa3573d;
  const VID = 0x59616a, MAR = 0x6d6553, GRIS = 0xa9a69c, NEGRO = 0x1b1b1a;
  const VERDES = [0x3f5f26, 0x4d7030, 0x33501f, 0x5b7c38, 0x2b451c, 0x476a2b];
  const PB = 3.3, H = 2.9;
  let semilla = 1;
  const azar = () => { semilla++; const s = Math.sin(semilla * 12.9898) * 43758.5453; return s - Math.floor(s); };
  const signo = c => (c === 'frente' || c === 'izq') ? -1 : 1;
  const punto = (c, a, y, p) => (c === 'frente' || c === 'fondo') ? [a, y, p] : [p, y, a];
  // box growing outwards from a wall plane
  const relieve = (c, a0, a1, y0, y1, p, d, mat, col) => {
    const q = p + signo(c) * d, m = Math.min(p, q), n = Math.max(p, q);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, m, n, mat, col);
    else caja(m, n, y0, y1, a0, a1, mat, col);
  };
  // planted wall made of uneven tufts
  const verde = (c, a0, a1, y0, y1, p, dMin, dMax) => {
    const nx = Math.max(1, Math.round((a1 - a0) / 0.5)), ny = Math.max(1, Math.round((y1 - y0) / 0.5));
    const w = (a1 - a0) / nx, h = (y1 - y0) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const d = dMin + (dMax - dMin) * azar();
      relieve(c, a0 + i * w, a0 + (i + 1) * w, y0 + j * h, y0 + (j + 1) * h, p, d, 'concreto', VERDES[Math.floor(azar() * 6)]);
    }
  };
  // branch-like cut pattern of the dark metal screens
  const ramas = (c, a0, a1, y0, y1, p, n) => {
    const q = p + signo(c) * 0.012, w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const a = a0 + w * (i + 0.2 + 0.4 * azar());
      const b = Math.min(a1 - 0.05, Math.max(a0 + 0.02, a + (azar() - 0.5) * 0.35));
      cuad(punto(c, a, y0, q), punto(c, a + 0.035, y0, q), punto(c, b + 0.035, y1, q), punto(c, b, y1, q), 'liso', RAMA);
    }
  };

  // ---------- MASSING ----------
  caja(4.7, 14.7, 0, 17.9, 3.1, 13.7, 'liso', OSC);
  caja(4.7, 15.3, 0, 3.2, 2.9, 3.4, 'liso', OSC);
  caja(14.7, 15.3, 0, 3.2, 3.4, 6.2, 'liso', OSC);
  caja(5.95, 15.15, 3.1, 17.9, 2.5, 3.4, 'liso', OSC);
  caja(7.5, 12.8, 3.1, 15.1, 0.7, 3.1, 'liso', OSC);
  caja(14.7, 15.7, 3.1, 18.1, 3.4, 6.2, 'liso', OSC);
  caja(14.7, 15.95, 0, 18.3, 9.02, 12.15, 'liso', OSC2);
  caja(6.2, 14.68, 17.9, 20.4, 6.3, 13.7, 'liso', OSC2);
  caja(4.6, 10, 0, 17, 7.8, 13.9, 'ladrillo', LAD);
  caja(4.6, 19.85, 0, 17, 13.85, 34.9, 'ladrillo', LAD);
  caja(8, 14.68, 17, 19.8, 13.7, 18.5, 'ladrillo', LAD);
  caja(6, 18, 17, 18.1, 18.5, 31, 'metal', 0x8b9092);
  caja(0.05, 4.7, 0, 3.4, 2.9, 34.9, 'concreto', 0xd4d3cd);

  // ---------- PLANTED FRONT FRAME ----------
  const vF0 = 8.2, vF1 = 12.1;
  verde('frente', 7.5, vF0, 3.2, 15.2, 0.7, 0.2, 0.34);
  verde('frente', vF1, 12.8, 3.2, 15.2, 0.7, 0.2, 0.34);
  for (let k = 0; k <= 4; k++) {
    const y0 = k === 0 ? 3.2 : PB + H * (k - 1) + 2.7;
    const y1 = k === 4 ? 15.2 : PB + H * k + 0.85;
    verde('frente', vF0, vF1, y0, y1, 0.7, 0.2, 0.34);
  }
  for (let k = 0; k < 4; k++) {
    const a = PB + H * k + 0.85, b = PB + H * k + 2.7;
    ventana('frente', vF0, vF1, a, b, 0.7, { vidrio: VID, marco: MAR, grosor: 0.08 });
    relieve('frente', vF0 + 0.08, vF1 - 0.15, a + 0.45, a + 0.51, 0.7, 0.06, 'metal', MAR);
    for (const t of [0.05, 0.49, 0.9])
      relieve('frente', vF0 + 3.9 * t, vF0 + 3.9 * t + 0.06, a, b, 0.7, 0.07, 'metal', MAR);
    relieve('frente', vF1 - 0.12, vF1, a, b, 0.7, 0.24, 'concreto', GRIS);
    relieve('frente', vF0, vF1, b - 0.07, b, 0.7, 0.3, 'liso', NEGRO);
    relieve('frente', vF0, vF1, a, a + 0.05, 0.7, 0.2, 'concreto', GRIS);
  }
  // full-height dark fins and the pale strip below the frame
  caja(7.36, 7.5, 3.05, 15.7, 0.56, 2.6, 'liso', 0x2a2922);
  caja(12.8, 12.94, 3.05, 15.7, 0.56, 2.6, 'liso', 0x2a2922);
  caja(7.5, 12.8, 2.98, 3.14, 0.5, 1.0, 'liso', 0xc3c2bb);

  // ---------- CORNER BAYS ----------
  for (let k = 0; k < 4; k++) {
    const y = PB + H * k, s0 = k === 0 ? 3.1 : y - 0.5, s1 = y + 0.85, t = y + 2.4;
    caja(5.8, 7.36, s0, s1, 2.3, 3.12, 'liso', OSC2);
    caja(12.94, 15.3, s0, s1, 2.3, 3.42, 'liso', OSC2);
    ramas('frente', 5.8, 7.36, s0, s1, 2.3, 9);
    ramas('frente', 12.94, 15.3, s0, s1, 2.3, 13);
    ramas('der', 2.3, 3.4, s0, s1, 15.3, 6);
    caja(5.88, 7.36, t - 0.17, t, 2.36, 3.1, 'ladrillo', LADR);
    caja(12.94, 15.22, t - 0.17, t, 2.36, 3.4, 'ladrillo', LADR);
    caja(5.95, 6.12, s1, t - 0.17, 2.44, 2.55, 'ladrillo', LADR);
    ventana('frente', 6.12, 7.32, s1, t - 0.17, 2.5, { vidrio: VID, marco: 0x4a4035 });
    ventana('frente', 13.0, 15.13, s1, t - 0.17, 2.5, { vidrio: k === 2 ? 0x9da4a8 : VID, marco: 0x4a4035, nx: 2 });
    ventana('der', 2.52, 3.36, s1, t - 0.17, 15.15, { vidrio: VID, marco: LADR });
    ventana('izq', 2.52, 3.06, s1, t - 0.17, 5.95, { vidrio: VID, marco: LADR });
  }

  // ---------- TOP FLOOR AND SIGN BAND ----------
  caja(5.8, 15.3, 14.4, 15.7, 2.3, 3.12, 'liso', OSC2);
  caja(14.7, 15.3, 14.4, 15.7, 3.1, 3.42, 'liso', OSC2);
  ramas('frente', 5.8, 7.36, 14.4, 15.7, 2.3, 9);
  ramas('frente', 12.94, 15.3, 14.4, 15.7, 2.3, 13);
  ramas('der', 2.3, 3.4, 14.4, 15.7, 15.3, 6);
  ventana('frente', 6.0, 15.1, 15.7, 17.3, 2.5, { vidrio: 0x9b9285, marco: 0x6b5a48, nx: 8 });
  ventana('der', 2.52, 3.36, 15.7, 17.3, 15.15, { vidrio: 0x9b9285, marco: LADR });
  ventana('izq', 2.52, 3.06, 15.7, 17.3, 5.95, { vidrio: 0x9b9285, marco: LADR });
  caja(5.9, 15.22, 17.28, 17.45, 2.25, 3.4, 'ladrillo', LADR);
  caja(5.97, 15.27, 17.45, 18.9, 2.12, 3.4, 'liso', OSC);
  ramas('frente', 5.97, 8.5, 17.45, 18.9, 2.12, 13);
  ramas('frente', 12.3, 15.27, 17.45, 18.9, 2.12, 15);
  ramas('der', 2.12, 3.4, 17.45, 18.9, 15.27, 6);
  aviso('frente', 8.6, 12.2, 17.85, 18.5, 2.09, 'CECIMIN', { fondo: 0x3b382c, tinta: 0xe2e3e0 });
  for (let i = 0; i < 46; i++) {
    const x = 5.99 + i * 0.2;
    cuad([x, 18.88, 2.14], [x + 0.08, 18.88, 2.14], [x + 0.12, 19.05, 2.14], [x + 0.03, 19.05, 2.14], 'liso', OSC2);
  }
  for (const x of [6.9, 14.3]) {
    caja(x, x + 0.05, 18.85, 19.5, 2.3, 2.35, 'metal', NEGRO);
    caja(x - 0.5, x + 0.5, 19.47, 19.56, 2.25, 2.42, 'metal', NEGRO);
  }

  // ---------- LEFT SIDE OF THE TOWER ----------
  ramas('frente', 4.7, 5.78, 6.05, 17.9, 3.1, 7);
  caja(4.62, 5.95, 17.9, 18.25, 3.1, 7.8, 'liso', OSC);
  ramas('izq', 3.12, 4.2, 6, 17.9, 4.7, 6);
  caja(4.5, 4.7, 3.4, 18, 4.08, 4.2, 'liso', 0x2a2922);
  verde('izq', 4.2, 4.75, 6, 17.9, 4.7, 0.14, 0.3);
  verde('izq', 7.2, 7.8, 6, 17.9, 4.7, 0.14, 0.3);
  for (let k = 0; k <= 4; k++) {
    const y0 = k === 0 ? 6 : PB + H * k + 2.55;
    const y1 = k === 4 ? 17.9 : PB + H * (k + 1) + 0.85;
    verde('izq', 4.75, 7.2, y0, y1, 4.7, 0.14, 0.3);
    if (k > 0) {
      const a = PB + H * k + 0.85, b = PB + H * k + 2.55;
      ventana('izq', 4.75, 7.2, a, b, 4.7, { vidrio: VID, marco: GRIS, grosor: 0.1, nx: 2 });
      relieve('izq', 4.85, 7.1, a + 0.4, a + 0.46, 4.7, 0.05, 'metal', MAR);
    }
  }

  // ---------- RIGHT SIDE OF THE TOWER ----------
  caja(15.7, 15.93, 3.1, 18.3, 3.4, 3.7, 'liso', 0x2a2922);
  ramas('frente', 15.32, 15.9, 3.1, 18.1, 3.4, 3);
  verde('der', 3.7, 4.12, 3.2, 18.1, 15.7, 0.13, 0.27);
  verde('der', 5.8, 6.2, 3.2, 18.1, 15.7, 0.13, 0.27);
  for (let k = 0; k <= 5; k++) {
    const y0 = k === 0 ? 3.2 : PB + H * (k - 1) + 2.55;
    const y1 = k === 5 ? 18.1 : PB + H * k + 0.85;
    verde('der', 4.12, 5.8, y0, y1, 15.7, 0.13, 0.27);
    if (k < 5) {
      const a = PB + H * k + 0.85, b = PB + H * k + 2.55;
      ventana('der', 4.12, 5.8, a, b, 15.7, { vidrio: VID, marco: GRIS, grosor: 0.09 });
      relieve('der', 4.2, 5.72, a + 0.4, a + 0.46, 15.7, 0.05, 'metal', MAR);
    }
  }
  // recessed dark wall, side shaft and upper volume
  for (let j = 0; j < 6; j++) {
    ramas('der', 6.3, 9, 0.2 + j * 3, 3 + j * 3, 14.7, 5);
    ramas('der', 9.05, 12.1, 0.2 + j * 3, 3 + j * 3, 15.95, 8);
    ramas('frente', 14.75, 15.9, 0.2 + j * 3, 3 + j * 3, 9.02, 3);
  }
  ramas('der', 6.35, 13.65, 18, 20.35, 14.68, 20);
  ramas('frente', 6.25, 14.6, 18, 20.35, 6.3, 22);
  ramas('izq', 6.35, 13.65, 18, 20.35, 6.2, 18);

  // ---------- LEFT ANNEX: SCREEN AND PLANTED WALL ----------
  caja(0.05, 5.78, 3.1, 5.0, 2.65, 3.1, 'liso', OSC2);
  ramas('frente', 0.05, 5.78, 3.1, 5.0, 2.65, 32);
  for (let i = 0; i < 34; i++) {
    const x = 0.08 + i * 0.135, d = (azar() - 0.5) * 0.16;
    const b = Math.max(0.06, x + d);
    cuad([x, 4.98, 2.7], [x + 0.075, 4.98, 2.7], [b + 0.075, 6, 2.7], [b, 6, 2.7], 'liso', OSC2);
  }
  caja(0.05, 4.75, 5.94, 6.02, 2.67, 2.73, 'metal', OSC);
  caja(0.05, 4.75, 5.42, 5.47, 2.67, 2.73, 'metal', OSC);
  caja(4.7, 5.78, 4.98, 6.02, 2.65, 3.12, 'liso', OSC2);
  verde('frente', 0.05, 7.45, 0, 1.0, 2.9, 0.08, 0.24);
  verde('frente', 0.05, 7.45, 2.2, 3.1, 2.9, 0.08, 0.24);
  verde('frente', 4.0, 7.45, 1.0, 2.2, 2.9, 0.08, 0.24);
  for (const [a, b] of [[0.05, 0.4], [1.3, 1.65], [2.55, 2.9]]) verde('frente', a, b, 1.0, 2.2, 2.9, 0.08, 0.24);
  for (const a of [0.4, 1.65, 2.9])
    ventana('frente', a, a + (a > 2 ? 1.1 : 0.9), 1.0, 2.2, 2.9, { vidrio: 0x7d8890, marco: 0x4b4b46, ny: 2 });
  baranda('izq', 3.1, 34.8, 3.4, 0.12, { alto: 1.1, color: 0x35322c, cada: 0.5 });

  // ---------- GROUND FLOOR ----------
  ventana('frente', 7.55, 9.1, 0.1, 2.75, 2.9, { vidrio: 0x3f474c, marco: 0x2b2b29, nx: 2 });
  pano('frente', 9.1, 9.65, 0, 2.75, 2.88, 'liso', 0x0f0f0f);
  ventana('frente', 9.65, 11.35, 0.03, 2.75, 2.9, { vidrio: 0x3f474c, marco: 0x8b8b86, nx: 2 });
  aviso('frente', 10.1, 10.9, 2.3, 2.52, 2.82, '104-76', { fondo: 0x2d3336, tinta: 0xf0f0ec });
  pano('frente', 9.75, 11.25, 0.8, 1.12, 2.82, 'liso', 0xd8dad6);
  for (let i = 0; i < 4; i++) {
    const x = 9.95 + i * 0.37;
    cuad([x, 0.86, 2.81], [x + 0.12, 0.92, 2.81], [x + 0.13, 1.07, 2.81], [x + 0.01, 0.99, 2.81], 'liso', 0x30402c);
  }
  ramas('frente', 11.45, 12.55, 0.05, 3.05, 2.9, 7);
  ramas('frente', 12.55, 14.2, 0.05, 1.05, 2.9, 9);
  ramas('frente', 14.25, 15.28, 0.05, 3.05, 2.9, 6);
  ventana('frente', 12.6, 14.15, 1.15, 2.5, 2.9, { vidrio: 0xb4b9b8, marco: 0x4a4a45, nx: 2 });
  pano('der', 3.2, 4.0, 0.9, 2.5, 15.32, 'liso', 0xb3322b);
  pano('der', 4.3, 5.6, 1.3, 2.1, 15.32, 'liso', 0xb3322b);
  for (let i = 0; i < 3; i++) pano('der', 4.4, 5.5, 1.45 + i * 0.2, 1.5 + i * 0.2, 15.33, 'liso', 0xe6dfd8);

  // ---------- BRICK REAR WING ----------
  const vent = (c, a, y, p) => ventana(c, a, a + 1.05, y, y + 1.5, p, { vidrio: 0x4d565d, marco: 0x55504a, nx: 2 });
  for (let k = 0; k < 5; k++) {
    const y = 2.9 + H * k;
    for (let i = 0; i < 6; i++) vent('der', 15.1 + i * 3.25, y, 19.85);
    if (k > 0) {
      for (const z of [8.6, 10.6, 12.6, 16.4, 20.2, 24, 27.8, 31.6]) vent('izq', z, y, 4.6);
      for (let i = 0; i < 4; i++) vent('fondo', 6 + i * 3.7, y, 34.9);
      vent('frente', 17.2, y, 13.85);
    }
  }
  ventana('fondo', 1.2, 3.4, 1, 2.4, 34.9, { vidrio: 0x4d565d, marco: 0x55504a, nx: 2 });

  // ---------- ROOFS ----------
  techo(4.75, 19.8, 18.5, 34.8, 17.02, 'concreto', 0x85827a);
  caja(4.6, 4.8, 17, 17.35, 7.85, 34.9, 'concreto', 0x9b968c);
  caja(19.65, 19.85, 17, 17.35, 13.85, 34.9, 'concreto', 0x9b968c);
  caja(4.8, 19.65, 17, 17.35, 34.7, 34.9, 'concreto', 0x9b968c);
  caja(14.7, 19.65, 17, 17.35, 13.85, 14.05, 'concreto', 0x9b968c);
  techo(6.25, 14.6, 6.35, 13.65, 20.42, 'concreto', 0x6f6d66);
  baranda('der', 9.2, 13.6, 20.4, 14.6, { alto: 0.9, color: 0x55554f, cada: 1.1 });
  baranda('frente', 11.5, 14.6, 20.4, 9.2, { alto: 0.9, color: 0x55554f, cada: 1.1 });
  caja(8.2, 10.6, 20.4, 21.2, 8.5, 11.5, 'liso', OSC);
}
