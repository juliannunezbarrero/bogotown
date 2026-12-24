export const medidas = { ancho: 17.9, fondo: 35.1, alto: 8.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x1f5fbe, AZUL_OSC = 0x17357c, AZUL_COST = 0x184c9c, BLANCO = 0xdcdee0;
  const NEGRO = 0x191a1d, VINO = 0x4c231f, VINO_J = 0x2a1412, VID = 0x27302f, ACERO = 0xa9adb0;
  const CONC = 0xb3b2ab, JUNTA = 0x34383d, MADERA = 0x9a7446;

  // ---------- volumes ----------
  caja(0.3, 17.6, 0, 4.6, 1.6, 35, 'concreto', CONC);        // main body
  caja(4.2, 17.6, 0, 4.2, 0, 1.6, 'liso', NEGRO);            // glazed dining front
  caja(0.3, 1.5, 0, 4.2, 0, 1.6, 'liso', NEGRO);             // glazed left corner
  caja(1.5, 4.2, 3.4, 4.2, 0, 1.6, 'liso', NEGRO);           // entrance lintel
  caja(1.2, 16.8, 4.6, 7.1, 1.6, 9, 'liso', BLANCO);         // white upper volume
  techo(0.3, 17.6, 9, 35, 4.61, 'concreto', 0x85857f);

  // ---------- dining front: plinth, glass, slats ----------
  caja(4.2, 17.6, 0, 1.4, -0.08, 0, 'metal', VINO);
  caja(4.2, 17.6, 0.72, 0.745, -0.09, -0.08, 'liso', VINO_J);
  for (let i = 1; i < 5; i++) {
    const x = 4.2 + i * 2.68;
    caja(x - 0.012, x + 0.012, 0, 1.4, -0.09, -0.08, 'liso', VINO_J);
  }
  caja(4.2, 17.6, 1.4, 1.44, -0.1, 0, 'metal', 0x2b2422);
  const nP = 10, wP = (16.6 - 4.2) / nP;
  for (let i = 0; i < nP; i++) {
    const a = 4.2 + i * wP;
    ventana('frente', a, a + wP, 1.44, 3.9, 0, {vidrio: VID, marco: 0x4b4f52, grosor: 0.025, saliente: 0.04});
    if (i > 0) {
      // spider fittings at the glass joints
      caja(a - 0.11, a + 0.11, 2.55, 2.58, -0.07, 0, 'metal', ACERO);
    }
  }
  for (let i = 0; i < 8; i++) {
    const x = 16.62 + i * 0.122;
    caja(x, x + 0.08, 1.44, 3.9, -0.06, 0, 'liso', MADERA);
  }
  aviso('frente', 4.45, 6.15, 2.95, 3.25, -0.055, 'PESQUERA', {fondo: 0x0d1220, tinta: 0x3b6cff});
  aviso('frente', 4.45, 6.15, 2.65, 2.95, -0.055, 'JARAMILLO', {fondo: 0x0d1220, tinta: 0x3b6cff});

  // ---------- glazed left corner ----------
  caja(0.3, 1.5, 0, 0.5, -0.06, 0, 'metal', VINO);
  ventana('frente', 0.3, 1.5, 0.5, 3.4, 0, {vidrio: VID, marco: 0x6a6e70, grosor: 0.03, saliente: 0.04, nx: 2});
  ventana('izq', 0.05, 1.55, 0.5, 3.4, 0.3, {vidrio: VID, marco: 0x6a6e70, grosor: 0.03, saliente: 0.04, nx: 2});
  aviso('frente', 0.45, 1.4, 2.8, 3.15, -0.055, 'JARAMILLO', {fondo: 0x0d1220, tinta: 0x3b6cff});

  // ---------- recessed entrance with steps ----------
  for (let i = 0; i < 6; i++) {
    const z = 0.02 + i * 0.2;
    caja(1.5, 2.8, i * 0.16, (i + 1) * 0.16, z, 1.6, 'concreto', 0x4a4744);
    caja(1.5, 2.8, (i + 1) * 0.16 - 0.025, (i + 1) * 0.16 + 0.004, z - 0.015, z + 0.03, 'metal', 0x8a8371);
  }
  caja(2.8, 4.2, 0, 0.55, 0.05, 1.6, 'concreto', 0x55514d);
  baranda('frente', 2.86, 4.18, 0.55, 0.12, {alto: 1.15, color: ACERO, vidrio: 0xb4c0bd});
  caja(2.76, 2.84, 0, 3.4, 0.02, 0.1, 'metal', ACERO);
  caja(4.12, 4.2, 0, 3.4, 0.0, 0.08, 'metal', ACERO);
  pano('frente', 1.5, 4.2, 0.96, 3.4, 1.585, 'liso', 0x1d1a19);
  ventana('frente', 1.55, 2.8, 0.96, 3.3, 1.58, {vidrio: 0x2c3432, marco: 0x6a6e70, nx: 2});
  ventana('frente', 2.85, 4.15, 0.96, 3.3, 1.58, {vidrio: 0x2c3432, marco: 0x6a6e70, nx: 1});

  // ---------- lower awning ----------
  const yB = 3.35, zB = -1.35, yT = 4.1, zT = 0;
  cuad([0.02, yB, zB], [17.88, yB, zB], [17, yT, zT], [0.9, yT, zT], 'liso', AZUL);
  cuad([0.02, yB, zB], [0.02, yB, 0], [0.3, 3.589, 0], [0.9, yT, 0], 'liso', AZUL_COST);
  cuad([17.88, yB, zB], [17.88, yB, 0], [17.6, 3.589, 0], [17, yT, 0], 'liso', AZUL_COST);
  caja(0.02, 17.88, yB - 0.07, yB + 0.01, zB - 0.05, zB + 0.03, 'metal', 0xd9dcde);
  caja(0.02, 0.07, yB - 0.05, yB, zB, 0, 'metal', 0xc4c8ca);
  caja(17.83, 17.88, yB - 0.05, yB, zB, 0, 'metal', 0xc4c8ca);
  caja(0.07, 0.35, yB - 0.05, yB, -0.05, 0.02, 'metal', 0xc4c8ca);
  caja(17.55, 17.83, yB - 0.05, yB, -0.05, 0.02, 'metal', 0xc4c8ca);
  for (let i = 1; i < 12; i++) {
    const xb = 0.02 + 17.86 * i / 12, xt = 0.9 + 16.1 * i / 12;
    cuad([xb - 0.015, yB + 0.012, zB - 0.005], [xb + 0.015, yB + 0.012, zB - 0.005],
         [xt + 0.015, yT + 0.012, zT - 0.005], [xt - 0.015, yT + 0.012, zT - 0.005], 'liso', AZUL_COST);
  }
  // slanted steel stays from the plinth to the awning edge
  for (const x of [5.9, 7.2, 11.7, 16.1]) {
    cuad([x - 0.025, 1.3, -0.08], [x + 0.025, 1.3, -0.08], [x - 0.055, yB, zB + 0.02], [x - 0.105, yB, zB + 0.02], 'metal', ACERO);
    caja(x - 0.06, x + 0.06, 1.24, 1.36, -0.12, -0.08, 'metal', ACERO);
  }

  // ---------- upper barrel awning ----------
  const N = 6, perf = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N * Math.PI / 2;
    perf.push({ z: 1.6 - 1.85 * Math.cos(t), y: 4.2 + 0.88 * Math.sin(t), d: 0.4 + 0.8 * (1 - Math.cos(t)) });
  }
  cuad([0.4, 4.2, -0.25], [17.5, 4.2, -0.25], [17.5, 4.2, 1.6], [0.4, 4.2, 1.6], 'liso', 0x101a30);
  for (let i = 0; i < N; i++) {
    const a = perf[i], b = perf[i + 1];
    cuad([a.d, a.y, a.z], [17.9 - a.d, a.y, a.z], [17.9 - b.d, b.y, b.z], [b.d, b.y, b.z], 'liso', AZUL);
    if (i < N - 1) {
      cuad([a.d, a.y, a.z], [b.d, b.y, b.z], [b.d, b.y, 1.6], [a.d, a.y, 1.6], 'liso', AZUL_COST);
      cuad([17.9 - a.d, a.y, a.z], [17.9 - b.d, b.y, b.z], [17.9 - b.d, b.y, 1.6], [17.9 - a.d, a.y, 1.6], 'liso', AZUL_COST);
    }
    for (let k = 1; k < 13; k++) {
      const xa = a.d + (17.9 - 2 * a.d) * k / 13, xb = b.d + (17.9 - 2 * b.d) * k / 13;
      cuad([xa - 0.014, a.y + 0.01, a.z - 0.012], [xa + 0.014, a.y + 0.01, a.z - 0.012],
           [xb + 0.014, b.y + 0.01, b.z - 0.012], [xb - 0.014, b.y + 0.01, b.z - 0.012], 'liso', AZUL_COST);
    }
  }
  caja(0.45, 17.45, 4.17, 4.24, -0.27, -0.22, 'metal', 0x173f86);
  caja(0.9, 17, 5.06, 5.13, 1.42, 1.62, 'metal', 0x1d5c86);   // flashing at the wall

  // ---------- white panel wall: joints ----------
  caja(1.2, 16.8, 6.13, 6.18, 1.585, 1.6, 'liso', JUNTA);
  for (const f of [0.18, 0.47, 0.777]) {
    const x = 1.2 + 15.6 * f;
    caja(x - 0.03, x + 0.03, 5.1, 7.2, 1.583, 1.6, 'liso', JUNTA);
  }
  for (const c of [['izq', 1.19], ['der', 16.81]]) {
    pano(c[0], 1.6, 9, 6.13, 6.18, c[1], 'liso', JUNTA);
    for (const z of [4.1, 6.6]) pano(c[0], z - 0.025, z + 0.025, 4.6, 7.1, c[1], 'liso', JUNTA);
  }

  // ---------- main sign ----------
  caja(6.2, 11.05, 5.42, 6.74, 1.44, 1.6, 'metal', 0x2c62ae);
  aviso('frente', 7.45, 10.97, 6.08, 6.68, 1.43, 'PESQUERA', {fondo: 0x2c62ae, tinta: 0xf0f0ea});
  aviso('frente', 7.45, 10.97, 5.48, 6.08, 1.43, 'JARAMILLO', {fondo: 0x2c62ae, tinta: 0xf0f0ea});
  const L = 0xd5d8d8, zl = 1.425;
  // fish emblem: head, body, tail, waves
  cuad([6.3, 6.45, zl], [6.5, 6.62, zl], [6.85, 6.5, zl], [6.42, 6.18, zl], 'liso', L);
  cuad([6.42, 6.18, zl], [6.85, 6.5, zl], [7.2, 6.15, zl], [6.85, 5.92, zl], 'liso', L);
  cuad([6.85, 5.92, zl], [7.2, 6.15, zl], [7.36, 5.68, zl], [7.2, 5.7, zl], 'liso', L);
  cuad([6.3, 6.05, zl], [6.42, 6.12, zl], [6.8, 5.85, zl], [6.3, 5.75, zl], 'liso', 0xb9bfc3);
  cuad([7.0, 6.45, zl], [7.1, 6.62, zl], [7.36, 6.62, zl], [7.3, 6.35, zl], 'liso', 0xb9bfc3);
  cuad([6.45, 6.42, 1.415], [6.52, 6.48, 1.415], [6.58, 6.42, 1.415], [6.51, 6.36, 1.415], 'liso', 0x24508f);
  for (let i = 0; i < 4; i++) {
    const x = 6.3 + i * 0.26;
    cuad([x, 5.5, zl], [x + 0.08, 5.62, zl], [x + 0.18, 5.62, zl], [x + 0.24, 5.5, zl], 'liso', L);
  }

  // ---------- curved blue crown ----------
  const M = 7, cor = [];
  for (let i = 0; i <= M; i++) {
    const t = i / M;
    cor.push({ y: 7.15 + 1.55 * t, z: 1.55 - 0.75 * Math.sin(t * Math.PI / 2) });
  }
  for (let i = 0; i < M; i++) {
    const a = cor[i], b = cor[i + 1];
    cuad([1.0, a.y, a.z], [17.0, a.y, a.z], [17.0, b.y, b.z], [1.0, b.y, b.z], 'metal', AZUL_OSC);
    for (const x of [1.0, 17.0]) {
      cuad([x, a.y, a.z], [x, b.y, b.z], [x, Math.min(b.y, 8.54), 1.62], [x, Math.min(a.y, 8.5), 1.62], 'metal', 0x2c4c8c);
    }
  }
  cuad([1.0, 7.15, 1.55], [17, 7.15, 1.55], [17, 7.15, 1.62], [1.0, 7.15, 1.62], 'liso', 0x122755);
  // roof falling toward the back, and its gables
  cuad([1.0, 8.7, 0.8], [17, 8.7, 0.8], [17, 7.1, 9.2], [1.0, 7.1, 9.2], 'metal', 0x33415f);
  for (const x of [1.2, 16.8]) {
    cuad([x, 7.1, 1.6], [x, 8.53, 1.6], [x, 7.14, 9], [x, 7.1, 9], 'liso', 0x3a4354);
  }
  for (const x of [1.0, 17.0]) {
    cuad([x, 8.7, 0.8], [x, 7.1, 9.2], [x, 6.95, 9.2], [x, 8.4, 1.6], 'metal', 0x1f3568);
  }
  for (let i = 1; i < 16; i++) {
    const x = 1 + i;
    cuad([x - 0.02, 8.715, 0.82], [x + 0.02, 8.715, 0.82], [x + 0.02, 7.115, 9.18], [x - 0.02, 7.115, 9.18], 'metal', 0x26324c);
  }

  // ---------- sides ----------
  // greenish translucent screen on the left flank
  pano('izq', 1.75, 5.6, 3.1, 4.5, 0.285, 'vidrio', 0xa9bba6);
  for (const z of [1.75, 3.03, 4.31, 5.55]) caja(0.24, 0.3, 3.1, 4.5, z, z + 0.05, 'metal', 0x8f9890);
  caja(0.24, 0.3, 4.48, 4.54, 1.75, 5.6, 'metal', 0x8f9890);
  caja(0.24, 0.3, 3.06, 3.12, 1.75, 5.6, 'metal', 0x8f9890);
  // party wall joints
  for (let i = 1; i < 6; i++) {
    const z = 5.8 + i * 4.8;
    pano('izq', z - 0.03, z + 0.03, 0, 4.6, 0.29, 'liso', 0x8d8c86);
    pano('der', z - 0.03, z + 0.03, 0, 4.6, 17.61, 'liso', 0x8d8c86);
  }
  ventana('der', 0.1, 1.5, 1.44, 3.4, 17.6, {vidrio: VID, marco: 0x4b4f52, grosor: 0.03});

  // ---------- parapet of the rear roof ----------
  caja(0.3, 0.5, 4.6, 4.95, 1.8, 35, 'concreto', 0x9c9b94);
  caja(17.4, 17.6, 4.6, 4.95, 1.8, 35, 'concreto', 0x9c9b94);
  caja(0.5, 17.4, 4.6, 4.95, 34.8, 35, 'concreto', 0x9c9b94);

  // ---------- roof equipment ----------
  for (const z of [13, 19]) {
    caja(6.5, 11.5, 4.6, 4.9, z, z + 2.4, 'metal', 0x8b9093);
    techo(6.65, 11.35, z + 0.15, z + 2.25, 4.92, 'vidrio', 0x71868f);
  }
  caja(2.5, 4.2, 4.6, 5.6, 25, 26.5, 'metal', 0xa7aaab);
  caja(4.8, 6.5, 4.6, 5.6, 25, 26.5, 'metal', 0xa7aaab);
  caja(13.2, 13.9, 4.6, 6.2, 27, 27.7, 'metal', 0x8e9294);
  caja(13.05, 14.05, 6.2, 6.3, 26.85, 27.85, 'metal', 0x74787a);

  // ---------- back ----------
  rejilla(1.2, 12.2, 2.3, 3.6, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 35, {vidrio: 0x39464a, marco: 0x55595b, nx: 2});
  }, {margenX: 0.35, margenY: 0.05});
  caja(13.4, 15.6, 0, 2.6, 35, 35.05, 'metal', 0x6b6f71);
  pano('fondo', 14.48, 14.52, 0, 2.6, 35.06, 'liso', 0x3a3d3f);
}
