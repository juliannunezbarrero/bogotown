export const medidas = { ancho: 15.1, fondo: 27.8, alto: 16.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd8caa8, CREMA2 = 0xcdbd98, JUNTA = 0x9c8f72, OCRE = 0xc99f69, LAD = 0xa9613d;
  const ALU = 0xc6cac9, GRIS = 0x9da19f, OSC = 0x25282a, VID = 0x9fb0b4, VOSC = 0x4b5659;
  const F = 0.1, H = 2.6, B0 = 4.15, TOP = 14.55, PAR = 14.95;
  const base = i => B0 + H * i;

  // ---------- Ground floor volumes ----------
  caja(0.1, 3.9, 0, 3.5, 1.0, 10.3, 'liso', CREMA);
  caja(0.1, 2.35, 0, 3.5, 10.3, 13.45, 'liso', CREMA2);
  caja(3.9, 5.8, 0, 3.5, 3.2, 10.3, 'liso', CREMA);
  caja(5.5, 6.1, 0, 3.5, 1.0, 3.2, 'liso', CREMA);
  caja(5.8, 14.4, 0, 3.5, 1.25, 27.7, 'liso', CREMA);
  caja(9.9, 10.5, 0, 3.5, 1.0, 1.25, 'liso', CREMA);
  caja(14.0, 14.4, 0, 3.5, 1.0, 1.25, 'liso', CREMA);

  // ---------- First floor slab, projecting over the ground floor ----------
  caja(0.1, 5.8, 3.5, B0, F, 10.3, 'liso', CREMA);
  caja(0.1, 2.35, 3.5, B0, 10.3, 13.45, 'liso', CREMA2);
  caja(5.8, 15.05, 3.5, B0, F, 27.7, 'liso', CREMA);

  // ---------- Upper volumes ----------
  caja(0.1, 5.8, B0, TOP, F, 10.3, 'liso', CREMA);
  caja(0.1, 2.35, B0, TOP, 10.3, 13.45, 'liso', CREMA2);
  caja(5.8, 13.9, B0, TOP, F, 27.7, 'liso', CREMA);
  // brick strips on both ends of the facade
  caja(0.1, 0.88, B0, 14.15, F - 0.03, F, 'ladrillo', LAD);
  caja(13.6, 14.4, B0, 14.15, F - 0.03, 0.95, 'ladrillo', LAD);
  caja(13.9, 14.4, 14.15, PAR, F, 0.95, 'liso', CREMA);

  // ---------- Roof ----------
  techo(0.3, 5.8, 0.3, 10.1, TOP + 0.02, 'concreto', 0x8f8c85);
  techo(0.3, 2.15, 10.1, 13.25, TOP + 0.02, 'concreto', 0x8f8c85);
  techo(5.8, 13.7, 0.3, 27.5, TOP + 0.02, 'concreto', 0x8f8c85);
  caja(0.1, 13.9, TOP, PAR, F, 0.3, 'liso', CREMA);
  caja(0.1, 0.3, TOP, PAR, 0.3, 13.45, 'liso', CREMA2);
  caja(0.3, 2.35, TOP, PAR, 13.25, 13.45, 'liso', CREMA2);
  caja(2.15, 2.35, TOP, PAR, 10.1, 13.25, 'liso', CREMA2);
  caja(2.35, 6.0, TOP, PAR, 10.1, 10.3, 'liso', CREMA2);
  caja(5.8, 6.0, TOP, PAR, 10.3, 27.7, 'liso', CREMA2);
  caja(6.0, 13.9, TOP, PAR, 27.5, 27.7, 'liso', CREMA2);
  caja(13.7, 13.9, TOP, PAR, 0.3, 27.5, 'liso', CREMA);
  caja(6.6, 9.8, TOP, 16.4, 10, 14, 'liso', CREMA2);
  caja(6.5, 9.9, 16.4, 16.5, 9.9, 14.1, 'concreto', 0x8f8c85);
  pano('frente', 7.0, 7.9, TOP + 0.02, 16.2, 9.98, 'metal', 0x6d7070);

  // ---------- Main facade, upper floors ----------
  const barandaFrente = (a, b, y) => {
    for (let k = 0; k < 5; k++)
      caja(a, b, y + 0.2 + k * 0.19, y + 0.245 + k * 0.19, -0.14, -0.09, 'metal', ALU);
    for (let k = 0; k < 4; k++) {
      const x = a + 0.1 + (b - a - 0.25) * k / 3;
      const largo = k === 1 || k === 2;
      caja(x, x + 0.05, y + (largo ? -0.12 : 0.12), y + 1.0, -0.09, -0.05, 'metal', ALU);
      caja(x, x + 0.05, y + (largo ? -0.12 : 0.16), y + (largo ? -0.05 : 0.22), -0.09, F, 'metal', ALU);
    }
  };
  const libresBajo = [[2.95, 3.65], [5.45, 13.6]];
  const libresMed = [[2.95, 3.65], [5.45, 6.05], [7.75, 8.35], [10.35, 11.45], [13.55, 13.6]];
  for (let i = 0; i < 4; i++) {
    const y = base(i);
    ventana('frente', 0.9, 2.95, y + 0.1, y + 2.15, F, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
    ventana('frente', 3.65, 5.45, y + 0.1, y + 2.15, F, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
    barandaFrente(0.78, 3.05, y);
    barandaFrente(3.53, 5.57, y);
    ventana('frente', 6.05, 7.75, y + 0.95, y + 2.15, F, {vidrio: VID, marco: ALU});
    caja(6.42, 6.47, y + 0.97, y + 2.13, F - 0.05, F, 'metal', ALU);
    ventana('frente', 8.35, 10.35, y + 0.95, y + 2.15, F, {vidrio: VID, marco: ALU});
    caja(8.68, 8.74, y + 0.97, y + 2.13, F - 0.05, F, 'metal', ALU);
    ventana('frente', 11.45, 13.55, y + 0.95, y + 2.15, F, {vidrio: VID, marco: ALU});
    caja(13.12, 13.18, y + 0.97, y + 2.13, F - 0.05, F, 'metal', ALU);
    // vertical vents
    pano('frente', 8.0, 8.1, y + 1.65, y + 2.07, F - 0.015, 'liso', 0x7b705b);
    pano('frente', 8.0, 8.1, y + 0.3, y + 0.72, F - 0.015, 'liso', 0x7b705b);
    // panel joints
    for (const d of [0.05, 0.5, 0.9, 1.35, 1.8, 2.25]) {
      const tr = d < 0.08 || d > 2.2 ? [[0.88, 13.6]] : d < 0.95 ? libresBajo : libresMed;
      for (const [a, b] of tr) pano('frente', a, b, y + d, y + d + 0.025, F - 0.01, 'liso', JUNTA);
    }
  }
  pano('frente', 0.1, 14.4, 14.5, 14.525, F - 0.01, 'liso', JUNTA);
  caja(0.1, 14.4, PAR - 0.06, PAR, F - 0.04, F, 'liso', CREMA2);

  // ---------- Main facade, ground floor ----------
  ventana('frente', 0.35, 3.6, 1.5, 3.35, 1.0, {vidrio: VOSC, marco: 0xd9dcda, nx: 3, ny: 4});
  aviso('frente', 2.35, 3.6, 1.12, 1.36, 0.98, 'PARQUE 107', {fondo: CREMA, tinta: 0x1c1a18});
  aviso('frente', 2.7, 3.6, 0.96, 1.09, 0.98, 'CRA. 50 Nº 106 93', {fondo: CREMA, tinta: 0x1c1a18});
  // entrance stairs and recessed door
  for (let k = 0; k < 8; k++)
    caja(3.9, 5.5, 0, 0.15 * (k + 1), 0.75 + k * 0.27, 3.2, 'liso', k % 2 ? 0xd9d3c4 : 0xe2dccd);
  ventana('frente', 3.95, 5.45, 1.2, 3.3, 3.2, {vidrio: VOSC, marco: ALU, nx: 3, ny: 1});
  caja(4.3, 4.34, 1.7, 2.7, 3.1, 3.2, 'metal', ALU);
  ventana('der', 1.35, 2.9, 1.9, 3.3, 3.9, {vidrio: VOSC, marco: ALU, nx: 2, ny: 3});
  cuad([4.0, 0.95, 0.95], [4.0, 1.0, 0.95], [4.0, 2.15, 2.9], [4.0, 2.1, 2.9], 'metal', ALU);
  caja(3.98, 4.02, 0.1, 1.0, 0.93, 0.97, 'metal', ALU);
  caja(3.98, 4.02, 1.1, 2.15, 2.86, 2.9, 'metal', ALU);
  // wall lamps
  caja(5.72, 5.82, 2.35, 2.6, 0.9, 1.0, 'metal', OSC);
  caja(10.12, 10.26, 3.05, 3.25, 0.88, 1.0, 'metal', OSC);

  // wheelchair lift
  caja(0.12, 1.45, 1.05, 1.2, 0.0, 1.0, 'metal', GRIS);
  caja(0.12, 0.3, 0, 3.0, 0.35, 1.0, 'metal', GRIS);
  caja(0.35, 1.2, 1.2, 2.1, 0.0, 0.06, 'metal', ALU);
  aviso('frente', 0.53, 1.02, 1.42, 1.91, -0.02, '♿', {fondo: 0x1f5fd0, tinta: 0xffffff});
  caja(0.2, 1.4, 2.16, 2.21, 0.0, 0.05, 'metal', ALU);
  caja(0.22, 0.27, 1.2, 2.2, 0.0, 0.05, 'metal', ALU);
  caja(1.33, 1.38, 1.2, 2.2, 0.0, 0.05, 'metal', ALU);

  // louvred garage gates
  const porton = (a, b) => {
    const m = (a + b) / 2;
    pano('frente', a, b, 0.02, 3.48, 1.235, 'liso', OSC);
    for (let k = 0; k < 31; k++) {
      const y = 0.14 + k * 0.107;
      if (y > 2.32 && y < 2.46) continue;
      caja(a, b, y, y + 0.06, 1.13, 1.18, 'metal', GRIS);
    }
    for (const x of [a, m - 0.075, m + 0.015, b - 0.06]) caja(x, x + 0.06, 0.03, 3.5, 1.09, 1.25, 'metal', ALU);
    caja(a, b, 2.34, 2.45, 1.09, 1.25, 'metal', ALU);
    caja(a, b, 0.03, 0.1, 1.09, 1.25, 'metal', ALU);
    caja(a, b, 3.42, 3.5, 1.09, 1.25, 'metal', ALU);
    for (const x of [m - 0.5, m + 0.2]) {
      caja(x, x + 0.32, 1.32, 1.5, 1.08, 1.14, 'liso', 0xf0eee4);
      pano('frente', x, x + 0.32, 1.32, 1.37, 1.07, 'liso', 0xe0b52c);
    }
  };
  porton(6.1, 9.9);
  porton(10.5, 14.0);

  // ---------- Right side (park) ----------
  // blank panelled wall on the ground floor
  for (let k = 0; k < 7; k++)
    pano('der', 1.0, 11.0, 0.45 + k * 0.43, 0.475 + k * 0.43, 14.41, 'liso', JUNTA);
  // parking louvres
  const lamas = (z0, z1, y0, y1) => {
    pano('der', z0, z1, y0, y1, 14.415, 'liso', 0x3b4142);
    const n = Math.floor((y1 - y0) / 0.125);
    for (let k = 0; k < n; k++) {
      const y = y0 + 0.04 + k * 0.125;
      caja(14.4, 14.46, y, y + 0.065, z0, z1, 'metal', GRIS);
    }
    for (let k = 0; k <= 4; k++) {
      const z = z0 + (z1 - z0 - 0.07) * k / 4;
      caja(14.4, 14.49, y0, y1, z, z + 0.07, 'metal', ALU);
    }
  };
  lamas(11.2, 20.6, 0.95, 3.3);
  lamas(11.2, 20.6, 0.25, 0.75);
  lamas(21.3, 26.8, 0.95, 3.3);
  lamas(21.3, 26.8, 0.25, 0.75);

  // horizontal-rail balustrade on the side
  const barandaLado = (z0, z1, y, alto, x, n) => {
    for (let k = 0; k < n; k++) {
      const yy = y + alto - 0.05 - k * (alto - 0.1) / n;
      caja(x, x + 0.045, yy, yy + 0.045, z0, z1, 'metal', ALU);
    }
    const m = Math.max(2, Math.round((z1 - z0) / 1.3));
    for (let k = 0; k <= m; k++) {
      const z = z0 + (z1 - z0 - 0.05) * k / m;
      caja(x - 0.04, x, y, y + alto, z, z + 0.05, 'metal', ALU);
    }
  };

  // ochre central body and brick piers
  caja(13.9, 13.94, B0, TOP, 7.0, 20.6, 'liso', OCRE);
  caja(13.9, 13.94, TOP, PAR, 7.0, 20.6, 'liso', OCRE);
  caja(13.9, 14.65, B0, PAR, 6.6, 7.0, 'ladrillo', LAD);
  caja(13.9, 14.65, B0, PAR, 20.6, 21.4, 'ladrillo', LAD);
  caja(13.9, 14.5, B0, PAR, 26.8, 27.7, 'ladrillo', LAD);
  for (let k = 1; k < 4; k++)
    caja(13.94, 14.55, B0, TOP, 7.0 + 3.4 * k - 0.09, 7.0 + 3.4 * k + 0.09, 'liso', OCRE);

  // first floor terrace: solid corner upstand and continuous rail
  caja(14.4, 15.05, B0, 5.0, F, 0.28, 'liso', CREMA);
  caja(14.93, 15.05, B0, 4.35, 0.28, 27.7, 'liso', CREMA);
  barandaLado(0.28, 27.65, 4.35, 0.85, 14.98, 5);
  // ochre edge of the slab along the central body
  pano('der', 7.0, 20.6, 3.55, 4.3, 15.06, 'liso', OCRE);

  for (let i = 0; i < 4; i++) {
    const y = base(i);
    // cream front section
    ventana('der', 1.0, 1.8, y + 0.6, y + 2.15, 13.9, {vidrio: VID, marco: ALU});
    ventana('der', 2.3, 3.8, y + 1.05, y + 2.15, 13.9, {vidrio: VOSC, marco: ALU, nx: 2});
    ventana('der', 4.6, 6.5, y + 0.08, y + 2.2, 13.9, {vidrio: VID, marco: ALU, nx: 2});
    pano('der', 4.15, 4.25, y + 1.6, y + 2.05, 13.915, 'liso', 0x7b705b);
    for (const d of [0.5, 0.9, 2.3])
      pano('der', 1.85, d > 2 ? 6.6 : 4.55, y + d, y + d + 0.025, 13.91, 'liso', JUNTA);
    // ochre bays
    for (let k = 0; k < 4; k++) {
      const z = 7.0 + 3.4 * k;
      ventana('der', z + 0.2, z + 3.2, y + 0.08, y + 2.25, 13.94, {vidrio: k % 2 ? VID : 0x82949a, marco: ALU, nx: 3});
    }
    // cream rear section
    ventana('der', 21.6, 23.1, y + 0.6, y + 2.2, 13.9, {vidrio: VID, marco: ALU, nx: 2});
    ventana('der', 23.7, 26.6, y + 0.08, y + 2.2, 13.9, {vidrio: VID, marco: ALU, nx: 3});

    if (i > 0) {
      // projecting front balcony with solid upstand
      caja(13.9, 14.98, y - 0.25, y + 0.03, 1.95, 6.6, 'liso', CREMA);
      caja(14.86, 14.98, y + 0.03, y + 0.42, 1.95, 6.6, 'liso', CREMA);
      caja(13.9, 14.86, y + 0.03, y + 0.42, 1.95, 2.07, 'liso', CREMA);
      barandaLado(1.97, 6.6, y + 0.42, 0.55, 14.92, 3);
      for (let k = 0; k < 3; k++)
        caja(13.9, 14.92, y + 0.55 + k * 0.17, y + 0.59 + k * 0.17, 1.98, 2.02, 'metal', ALU);
      // ochre balconies
      caja(13.94, 14.8, y - 0.25, y + 0.05, 7.0, 20.6, 'liso', OCRE);
      barandaLado(7.0, 20.6, y + 0.05, 0.95, 14.74, 5);
      // rear projecting balcony
      caja(13.9, 14.98, y - 0.25, y + 0.03, 23.4, 26.8, 'liso', CREMA);
      caja(14.86, 14.98, y + 0.03, y + 0.35, 23.4, 26.8, 'liso', CREMA);
      caja(13.9, 14.86, y + 0.03, y + 0.35, 23.4, 23.52, 'liso', CREMA);
      barandaLado(23.42, 26.8, y + 0.35, 0.6, 14.92, 3);
      for (let k = 0; k < 3; k++)
        caja(13.9, 14.92, y + 0.5 + k * 0.17, y + 0.54 + k * 0.17, 23.43, 23.47, 'metal', ALU);
    }
  }

  // ---------- Back and inner courtyard (inferred) ----------
  for (let i = 0; i < 4; i++) {
    const y = base(i);
    rejilla(6.2, 13.5, y + 0.9, y + 2.15, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 27.7, {vidrio: VID, marco: ALU, nx: 2});
    }, {margenX: 0.35, margenY: 0});
    pano('fondo', 5.8, 13.9, y + 2.4, y + 2.425, 27.71, 'liso', JUNTA);
    ventana('fondo', 3.2, 5.0, y + 0.95, y + 2.15, 10.3, {vidrio: VID, marco: ALU, nx: 2});
    for (const z of [12.5, 16.5, 20.5, 24.5])
      ventana('izq', z, z + 1.5, y + 0.95, y + 2.15, 5.8, {vidrio: VID, marco: ALU, nx: 2});
  }
  pano('fondo', 7.0, 8.0, 0.02, 2.2, 27.715, 'metal', 0x6d7070);
  ventana('fondo', 9.5, 12.5, 1.6, 2.8, 27.7, {vidrio: VOSC, marco: ALU, nx: 3});
}
