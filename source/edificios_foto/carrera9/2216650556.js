export const medidas = { ancho: 8.2, fondo: 7.7, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xc6bba6, BEIGE2 = 0xb3a890, VERDE = 0x2b5a39, VERDE2 = 0x234a30;
  const MARCO = 0x4a443c, PERSIANA = 0x837a70, OSCURO = 0x25282a, REJA = 0xb5ab98;
  const F = 0.4, W = 0.65, R = 7.9, S = 7.65, L = 0.2, B = 7.6;
  const pisos = [[3.95, 5.55], [6.6, 8.15], [9.2, 10.7]];
  const bandas = [[2.8, 3.95], [5.55, 6.6], [8.15, 9.2], [10.7, 11.8]];

  // ---------- main volumes ----------
  caja(L, 7.45, 0, 2.8, 0.75, B, 'concreto', BEIGE);
  caja(L, S, 2.8, 10.95, W, B, 'concreto', BEIGE);
  techo(L + 0.25, S, W, B - 0.25, 10.97, 'concreto', 0x8b8880);

  // front beige pier, side pier and blank rear section
  caja(3.03, 5.76, 2.8, 11.8, F, W, 'concreto', BEIGE);
  caja(S, R, 2.8, 11.8, 2.7, 4.0, 'concreto', BEIGE);
  caja(S, R, 2.8, 11.8, 5.8, B, 'concreto', BEIGE);
  for (const y of [5.55, 8.15, 10.7]) {
    pano('frente', 3.03, 5.76, y - 0.02, y + 0.02, F - 0.01, 'liso', 0x857b69);
    pano('der', 2.7, 4.0, y - 0.02, y + 0.02, R + 0.01, 'liso', 0x857b69);
    pano('der', 5.8, B, y - 0.02, y + 0.02, R + 0.01, 'liso', 0x857b69);
  }

  // green spandrel bands
  bandas.forEach(([y0, y1], i) => {
    const yl = i === 3 ? 11.45 : y1;
    caja(L, 3.03, y0, yl, F, W, 'concreto', VERDE);
    caja(5.76, R, y0, y1, F, W, 'concreto', VERDE);
    caja(S, R, y0, y1, W, 2.7, 'concreto', VERDE);
    caja(S, R, y0, y1, 4.0, 5.8, 'concreto', VERDE);
    if (i > 0) {
      // cream edge above the windows
      pano('frente', L, 3.03, y0, y0 + 0.07, F - 0.01, 'liso', BEIGE);
      pano('frente', 5.76, R, y0, y0 + 0.07, F - 0.01, 'liso', BEIGE);
      pano('der', F, 2.7, y0, y0 + 0.07, R + 0.01, 'liso', BEIGE);
      pano('der', 4.0, 5.8, y0, y0 + 0.07, R + 0.01, 'liso', BEIGE);
    }
  });

  // parapets and copings
  caja(L, L + 0.25, 10.95, 11.45, W, B, 'concreto', BEIGE);
  caja(L + 0.25, S, 10.95, 11.45, B - 0.25, B, 'concreto', BEIGE);
  caja(L, 3.03, 11.45, 11.49, F - 0.03, W + 0.02, 'liso', 0x6d7068);
  caja(3.03, R + 0.03, 11.8, 11.84, F - 0.03, W + 0.02, 'liso', 0x6d7068);
  caja(S - 0.02, R + 0.03, 11.8, 11.84, W + 0.02, B, 'liso', 0x6d7068);

  // ---------- upper windows ----------
  const paño = (cara, a0, a1, y0, y1, p, piso) => {
    const d = cara === 'frente' ? -1 : 1;
    ventana(cara, a0, a1, y0, y1, p, {vidrio: piso === 0 ? OSCURO : PERSIANA, marco: MARCO, grosor: 0.05, saliente: 0.06});
    if (piso === 0) {
      const n = Math.max(2, Math.round((a1 - a0) / 0.17));
      for (let k = 1; k < n; k++) {
        const a = a0 + (a1 - a0) * k / n;
        pano(cara, a - 0.011, a + 0.011, y0 + 0.05, y1 - 0.05, p + d * 0.035, 'metal', 0x77716a);
        const h = y0 + (k % 2 ? 0.5 : 0.95);
        pano(cara, a, Math.min(a1 - 0.04, a + (a1 - a0) / n), h, h + 0.022, p + d * 0.036, 'metal', 0x77716a);
      }
    } else {
      for (let k = 1; k < 11; k++) {
        const y = y0 + (y1 - y0) * k / 11;
        pano(cara, a0 + 0.05, a1 - 0.05, y - 0.022, y + 0.022, p + d * 0.03, 'liso', k % 2 ? 0x5f574f : 0x9d9388);
      }
    }
  };
  pisos.forEach(([y0, y1], i) => {
    for (const [a, b] of [[0.25, 0.85], [0.85, 2.6], [2.6, 3.03]]) paño('frente', a, b, y0, y1, W, i);
    for (const [a, b] of [[5.76, 6.13], [6.13, 7.58]]) paño('frente', a, b, y0, y1, W, i);
    for (const [a, b] of [[0.73, 2.2], [2.2, 2.7]]) paño('der', a, b, y0, y1, S, i);
    for (const [a, b] of [[4.0, 4.45], [4.45, 5.8]]) paño('der', a, b, y0, y1, S, i);
  });
  // second-floor curtains
  pano('frente', 1.05, 1.65, 4.0, 5.5, W - 0.025, 'liso', 0x9b8f80);
  pano('frente', 2.72, 2.98, 4.0, 5.5, W - 0.025, 'liso', 0x9b8f80);

  // ---------- ground floor, front ----------
  caja(L, 1.1, 0, 2.35, 0.45, 0.75, 'concreto', BEIGE);
  caja(L, 3.1, 2.35, 2.8, 0.45, 0.75, 'concreto', BEIGE);
  caja(3.1, 3.45, 0, 2.8, 0.45, 0.75, 'concreto', VERDE);
  caja(3.45, 4.46, 0, 2.8, 0.45, 0.75, 'concreto', BEIGE);
  caja(7.07, 7.45, 0, 2.8, 0.45, 0.75, 'concreto', VERDE);
  caja(4.46, 7.07, 2.4, 2.8, 0.55, 0.75, 'concreto', BEIGE2);
  caja(1.1, 3.1, 0, 0.12, 0.45, 0.75, 'concreto', 0x8a8378);
  caja(4.46, 7.07, 0, 0.1, 0.45, 0.75, 'concreto', 0x8a8378);

  // pet shop: dark door and blue-framed display window
  ventana('frente', 1.14, 2.0, 0.12, 2.35, 0.75, {vidrio: 0x1d1f20, marco: 0x2e2a27, grosor: 0.08, nx: 2});
  pano('frente', 1.24, 1.54, 0.3, 0.95, 0.68, 'liso', 0x8d9490);
  pano('frente', 1.66, 1.92, 1.35, 1.7, 0.68, 'liso', 0xc9c4b4);
  caja(2.03, 3.1, 0.12, 0.45, 0.6, 0.75, 'liso', 0x2467a8);
  ventana('frente', 2.03, 3.08, 0.45, 2.35, 0.75, {vidrio: 0x54636a, marco: 0x2b78bd, grosor: 0.07, nx: 2, ny: 3});
  const prod = [0xc9b26a, 0x7fa06a, 0xc7d0cf, 0xa7603e, 0x6f9bb5];
  rejilla(2.13, 2.98, 0.6, 2.25, 6, 4, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.715, 'liso', prod[(i * 2 + j * 3) % 5]);
  }, {margenX: 0.03, margenY: 0.08});

  // small barred window
  ventana('frente', 3.72, 4.4, 1.2, 2.4, 0.45, {vidrio: 0x3a3d3c, marco: REJA, grosor: 0.05});
  for (let k = 1; k < 6; k++) {
    const a = 3.72 + 0.68 * k / 6;
    pano('frente', a - 0.012, a + 0.012, 1.24, 2.36, 0.4, 'metal', REJA);
  }
  // graffiti marks
  cuad([3.62, 0.88, 0.44], [4.3, 0.95, 0.44], [4.34, 1.0, 0.44], [3.64, 0.94, 0.44], 'liso', 0xc9743a);
  cuad([3.7, 1.08, 0.44], [4.25, 1.02, 0.44], [4.25, 1.07, 0.44], [3.72, 1.13, 0.44], 'liso', 0xc9743a);

  // corner store: recessed barred gate
  ventana('frente', 4.48, 7.05, 0.1, 2.4, 0.75, {vidrio: 0x191b1c, marco: REJA, grosor: 0.06});
  for (let k = 1; k < 19; k++) {
    const a = 4.48 + 2.57 * k / 19;
    pano('frente', a - 0.016, a + 0.016, 0.14, 2.36, 0.68, 'metal', REJA);
  }
  for (const y of [0.5, 1.2, 1.9]) pano('frente', 4.52, 7.01, y, y + 0.035, 0.675, 'metal', REJA);
  for (const a of [5.3, 6.15]) caja(a, a + 0.06, 0.1, 2.4, 0.66, 0.75, 'metal', REJA);
  for (let k = 0; k < 5; k++) pano('frente', 4.5, 7.03, 2.45 + k * 0.065, 2.47 + k * 0.065, 0.54, 'liso', 0x7f7768);
  // round emblem on the green pilaster
  for (let k = 0; k < 12; k++) {
    const t = k * Math.PI / 6, u = (k + 1) * Math.PI / 6;
    const q = (r, w) => [7.26 + r * 0.6 * Math.cos(w), 1.35 + r * 1.7 * Math.sin(w), 0.44];
    cuad(q(0.2, t), q(0.2, u), q(0.27, u), q(0.27, t), 'liso', 0xd5dbd2);
  }

  // ---------- signs ----------
  caja(0.95, 2.68, 2.93, 3.67, 0.32, F, 'liso', 0x123f86);
  aviso('frente', 1.38, 2.3, 3.4, 3.65, 0.31, 'ZEUS', {fondo: 0x123f86, tinta: 0xffffff});
  aviso('frente', 1.32, 2.3, 3.2, 3.39, 0.31, 'PELUQUERIA PROFESIONAL DE MASCOTAS', {fondo: 0x123f86, tinta: 0x7fce6a});
  aviso('frente', 1.32, 2.3, 2.96, 3.19, 0.31, '674 7970 - 313 4558934', {fondo: 0x123f86, tinta: 0xffffff});
  aviso('frente', 0.98, 1.27, 3.05, 3.2, 0.31, 'VISA', {fondo: 0xf2f2f2, tinta: 0x1b3f91});
  pano('frente', 1.03, 1.25, 3.33, 3.5, 0.31, 'liso', 0xf0f0f0);
  pano('frente', 2.34, 2.62, 3.42, 3.6, 0.31, 'liso', 0xe2cf72);
  pano('frente', 2.36, 2.6, 3.0, 3.28, 0.31, 'liso', 0xf0f0f0);

  caja(1.0, 3.2, 2.36, 2.76, 0.38, 0.45, 'liso', 0x27264f);
  aviso('frente', 1.02, 2.38, 2.56, 2.75, 0.37, 'DROGUERIA', {fondo: 0x27264f, tinta: 0xf0ece0});
  aviso('frente', 1.02, 2.38, 2.37, 2.56, 0.37, 'ALIMENTOS', {fondo: 0x27264f, tinta: 0xf0ece0});
  aviso('frente', 2.4, 3.18, 2.52, 2.74, 0.37, 'PET SHOP', {fondo: 0x27264f, tinta: 0xf0ece0});
  aviso('frente', 2.5, 3.08, 2.38, 2.51, 0.37, 'VISA', {fondo: 0xe8e8ec, tinta: 0x1b3f91});
  aviso('frente', 0.45, 1.08, 1.75, 2.2, 0.43, 'DROGUERIA', {fondo: 0x1f3f8a, tinta: 0xffffff});
  pano('frente', 0.75, 1.08, 1.15, 1.72, 0.43, 'liso', 0xb9a98c);

  caja(3.12, 3.43, 1.15, 2.4, 0.42, 0.45, 'liso', 0xd3cf55);
  pano('frente', 3.17, 3.38, 1.25, 1.75, 0.41, 'liso', 0x6d8a45);
  aviso('frente', 3.14, 3.41, 2.12, 2.32, 0.41, 'Dog Chow', {fondo: 0xe6df79, tinta: 0x3c6b35});

  caja(3.9, 7.14, 2.8, 3.62, 0.28, F, 'liso', 0xd9d0cb);
  pano('frente', 3.92, 4.14, 2.83, 3.59, 0.27, 'liso', 0xe5d8d6);
  aviso('frente', 3.93, 4.23, 3.12, 3.3, 0.265, 'POKER', {fondo: 0xe5d8d6, tinta: 0x7e2440});
  aviso('frente', 4.25, 6.0, 3.34, 3.58, 0.27, 'LA TIENDA DE LA ESQUINA', {fondo: 0xd9d0cb, tinta: 0x3b3235});
  aviso('frente', 4.25, 5.85, 3.0, 3.33, 0.27, 'DEL FERROCARRIL', {fondo: 0xd9d0cb, tinta: 0xcf7fa6});
  pano('frente', 4.25, 6.9, 2.87, 2.9, 0.27, 'liso', 0x9b8d8d);
  cuad([6.05, 3.0, 0.27], [6.5, 3.04, 0.27], [6.48, 3.45, 0.27], [6.03, 3.4, 0.27], 'liso', 0xf1ece6);
  aviso('frente', 6.58, 7.08, 3.05, 3.5, 0.27, 'POKER', {fondo: 0xd9a0ad, tinta: 0xffffff});

  caja(7.26, 7.86, 3.06, 3.37, 0.37, F, 'metal', 0xc8d2c8);
  aviso('frente', 7.28, 7.84, 3.22, 3.35, 0.36, 'AV CARRERA 9', {fondo: 0x17553f, tinta: 0xffffff});
  aviso('frente', 7.28, 7.84, 3.08, 3.22, 0.36, 'CALLE 164', {fondo: 0x17553f, tinta: 0xffffff});
  aviso('frente', 3.34, 3.6, 3.08, 3.24, 0.39, '164-06', {fondo: 0x2b7796, tinta: 0xffffff});
  pano('frente', 2.88, 3.02, 2.92, 3.27, 0.39, 'liso', 0xd8d4cb);

  // ---------- ground floor, side street ----------
  caja(7.45, 7.5, 0, 2.8, 0.75, 1.0, 'concreto', VERDE);
  const reja = (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 7.45, {vidrio: 0x2a2b2a, marco: REJA, grosor: 0.06});
    const n = Math.round((a1 - a0) / 0.16);
    for (let k = 1; k < n; k++) {
      const a = a0 + (a1 - a0) * k / n;
      pano('der', a - 0.014, a + 0.014, y0 + 0.04, y1 - 0.04, 7.53, 'metal', REJA);
    }
    pano('der', a0, a1, (y0 + y1) / 2, (y0 + y1) / 2 + 0.035, 7.532, 'metal', REJA);
  };
  reja(1.15, 2.6, 0.95, 2.45);
  caja(7.45, 7.5, 0, 2.8, 2.8, 3.15, 'concreto', VERDE);
  reja(3.3, 4.2, 0.05, 2.45);
  reja(4.4, 5.7, 0.95, 2.45);
  ventana('der', 6.35, 7.05, 1.1, 2.2, 7.45, {vidrio: 0x4b5254, marco: 0xd5d0c4, nx: 2, ny: 2});
  pano('der', 1.02, 2.78, 0, 0.35, 7.46, 'liso', 0x8f8674);

  // ---------- back (inferred) ----------
  for (const [y0, y1] of pisos) {
    ventana('fondo', 1.4, 2.6, y0 + 0.2, y1 - 0.1, B, {vidrio: 0x4d555a, marco: MARCO, nx: 2});
    ventana('fondo', 5.0, 5.8, y0 + 0.5, y1 - 0.1, B, {vidrio: 0x4d555a, marco: MARCO});
  }
  for (const y of [2.8, 5.55, 8.15, 10.7]) {
    pano('izq', 0.75, B, y - 0.03, y + 0.03, L - 0.01, 'liso', BEIGE2);
    pano('fondo', L, S, y - 0.03, y + 0.03, B + 0.01, 'liso', BEIGE2);
  }

  // ---------- roof: translucent rear enclosure ----------
  const X0 = 4.4, X1 = 7.6, Z0 = 4.0, Z1 = 7.3, Y0 = 10.95, Y1 = 13.0;
  caja(X0, X1, Y0, Y1, Z0, Z1, 'liso', 0x8c7c6b);
  caja(X0 - 0.06, X1 + 0.08, Y1, Y1 + 0.08, Z0 - 0.08, Z1 + 0.06, 'metal', 0x6b6259);
  rejilla(Z0, Z1, 11.9, Y1, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, X1, {vidrio: 0x9c8d7c, marco: 0x5d4f43, grosor: 0.05, saliente: 0.05});
  });
  rejilla(X0, X1, 11.9, Y1, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, Z0, {vidrio: 0x9c8d7c, marco: 0x5d4f43, grosor: 0.05, saliente: 0.05});
  });
  pano('frente', 4.7, 5.5, 10.97, 11.88, Z0 - 0.01, 'metal', 0x5b554e);
  caja(5.6, 6.5, Y1 + 0.08, Y1 + 0.3, 5.2, 6.1, 'liso', 0x303335);

  // ---------- roof: telecom antennas ----------
  const mx = 2.75, mz = 1.5, m = 0.6, t = 0.05;
  caja(mx - 0.1, 4.1, 10.95, 11.1, mz - 0.1, mz + m + 0.15, 'concreto', 0x99958c);
  for (const x of [mx, mx + m]) for (const z of [mz, mz + m]) {
    caja(x, x + t, 11.1, x > mx && z > mz ? 15.6 : 14.9, z, z + t, 'metal', 0xa9adb0);
  }
  for (let k = 0; k < 6; k++) {
    const y = 11.6 + k * 0.6;
    caja(mx, mx + m + t, y, y + 0.04, mz, mz + t, 'metal', 0xa9adb0);
    caja(mx, mx + m + t, y, y + 0.04, mz + m, mz + m + t, 'metal', 0xa9adb0);
    caja(mx, mx + t, y, y + 0.04, mz, mz + m + t, 'metal', 0xa9adb0);
    caja(mx + m, mx + m + t, y, y + 0.04, mz, mz + m + t, 'metal', 0xa9adb0);
    if (k < 5) {
      const a = k % 2 ? mx : mx + m, b = k % 2 ? mx + m : mx;
      cuad([a, y, mz], [a + t, y, mz], [b + t, y + 0.6, mz], [b, y + 0.6, mz], 'metal', 0xa9adb0);
      const c = k % 2 ? mz : mz + m, d = k % 2 ? mz + m : mz;
      cuad([mx + m + t, y, c], [mx + m + t, y, c + t], [mx + m + t, y + 0.6, d + t], [mx + m + t, y + 0.6, d], 'metal', 0xa9adb0);
    }
  }
  // white panel antennas on their own supports
  caja(3.7, 3.78, 11.1, 14.7, 1.75, 1.83, 'metal', 0xa9adb0);
  caja(3.6, 3.88, 12.2, 14.6, 1.5, 1.75, 'liso', 0xe6e8e8);
  caja(mx + 0.15, mx + 0.45, 12.7, 14.7, mz + m + t, mz + m + 0.25, 'liso', 0xe6e8e8);
  caja(mx - 0.18, mx, 12.8, 14.6, mz + 0.15, mz + 0.45, 'liso', 0xe6e8e8);
  caja(mx - 0.18, mx + 0.05, 13.2, 13.24, mz, mz + 0.45, 'metal', 0xa9adb0);
  caja(mx + m, 3.78, 13.2, 13.25, 1.76, 1.82, 'metal', 0xa9adb0);
}
