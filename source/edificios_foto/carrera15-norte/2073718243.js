export const medidas = { ancho: 17.5, fondo: 38.7, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.5, D = 38.7;
  const ROJO = 0xb23a3a, ROJO_OSC = 0x8f2c2e, BLANCO = 0xe9e9ea, JUNTA = 0xcfd0d2;
  const LATERAL = 0xc9c7c2, VID = 0x4b5654, VIDBAJO = 0x66736f, ALU = 0xc4c8ca, OSCURO = 0x3a3c3e;
  const ZV = 0.55;

  // ---------- volumes ----------
  caja(0, W, 0, 7.2, ZV, D, 'concreto', LATERAL);
  // projecting red portal
  caja(0, 1.35, 0, 6.3, 0, ZV, 'liso', ROJO);
  caja(15.4, W, 0, 6.3, 0, ZV, 'liso', ROJO);
  caja(0, W, 6.3, 7.75, 0, ZV, 'liso', ROJO);
  caja(0, W, 7.75, 7.82, 0, ZV, 'metal', 0x4a3436);
  // side and back parapets
  caja(0, 0.25, 7.2, 7.75, ZV, D, 'concreto', LATERAL);
  caja(W - 0.25, W, 7.2, 7.75, ZV, D, 'concreto', LATERAL);
  caja(0.25, W - 0.25, 7.2, 7.75, D - 0.25, D, 'concreto', LATERAL);

  // white piers
  const piers = [[4.95, 6.6], [10.2, 11.8]];
  for (const [a, b] of piers) {
    caja(a, b, 0, 6.3, 0.08, ZV, 'liso', BLANCO);
    pano('frente', a, b, 3.1, 3.12, 0.072, 'liso', JUNTA);
    pano('frente', a, b, 5.42, 5.44, 0.072, 'liso', JUNTA);
  }

  // white lintels and spandrels, upper windows
  const bays = [[1.35, 4.95], [6.6, 10.2], [11.8, 15.4]];
  for (const [a, b] of bays) {
    caja(a, b, 5.4, 6.3, 0.2, ZV, 'liso', BLANCO);
    caja(a, b, 2.8, 3.45, 0.2, ZV, 'liso', BLANCO);
    ventana('frente', a, b, 3.45, 5.4, ZV, {vidrio: VID, marco: 0x6d7272, grosor: 0.06, saliente: 0.06, nx: 3, ny: 1});
    caja(a, b, 2.66, 2.8, 0.3, ZV, 'metal', ALU);
  }

  // red cladding joints
  for (const x of [2.55, 4.95, 6.6, 10.75, 12.3, 14.9]) {
    pano('frente', x, x + 0.02, 6.3, 7.75, -0.008, 'liso', ROJO_OSC);
  }
  for (const y of [3.0, 6.3]) {
    pano('frente', 0, 1.35, y, y + 0.02, -0.008, 'liso', ROJO_OSC);
    pano('frente', 15.4, W, y, y + 0.02, -0.008, 'liso', ROJO_OSC);
  }
  // small floodlights below the coping
  for (const x of [1.1, 5.9, 10.7, 15.4]) {
    caja(x - 0.15, x + 0.15, 7.36, 7.62, -0.16, 0, 'metal', 0x6e2528);
  }

  // ---------- drawing helpers (street-facing) ----------
  const disco = (cx, cy, r, z, color) => {
    const n = 20;
    for (let i = 0; i < n; i += 2) {
      const p = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', color);
    }
  };
  const rect = (a, b, y0, y1, z, color) => pano('frente', a, b, y0, y1, z, 'liso', color);

  // ---------- ground floor, bay 1: sliding entrance ----------
  ventana('frente', 1.35, 3.6, 0, 2.66, ZV, {vidrio: VIDBAJO, marco: ALU, grosor: 0.06, saliente: 0.06, nx: 2, ny: 1});
  ventana('frente', 3.6, 4.95, 0, 2.66, ZV, {vidrio: VID, marco: 0xe4e6e7, grosor: 0.08, saliente: 0.12, nx: 1, ny: 1});
  rect(1.43, 2.43, 0.95, 1.12, 0.52, 0xc23a3c);
  rect(3.7, 4.85, 0.96, 1.1, 0.5, 0xd0282e);
  disco(4.28, 1.62, 0.33, 0.5, 0xd8262e);
  // hand symbol
  rect(4.17, 4.39, 1.42, 1.63, 0.485, 0xffffff);
  for (let i = 0; i < 4; i++) {
    const x = 4.17 + i * 0.058;
    rect(x, x + 0.043, 1.63, 1.79 + (i === 1 || i === 2 ? 0.05 : 0), 0.485, 0xffffff);
  }
  cuad([4.17, 1.46, 0.485], [4.17, 1.54, 0.485], [4.07, 1.65, 0.485], [4.05, 1.6, 0.485], 'liso', 0xffffff);
  disco(1.95, 2.72, 0.11, 0.285, 0xa8242b);

  // ---------- bay 2: shop window with posters ----------
  ventana('frente', 6.6, 10.2, 0, 2.66, ZV, {vidrio: VID, marco: ALU, grosor: 0.06, saliente: 0.06, nx: 2, ny: 1});
  rect(6.68, 8.36, 0.07, 1.12, 0.525, 0x82908c);
  rect(8.44, 10.12, 0.07, 1.12, 0.525, 0x82908c);
  rect(6.68, 10.12, 1.12, 1.17, 0.48, 0xb9bdbd);
  rect(6.68, 10.12, 1.3, 1.34, 0.48, 0xa84545);
  // poster 1
  rect(6.72, 7.53, 1.38, 2.5, 0.47, 0xf0f1ee);
  rect(6.72, 7.53, 1.38, 1.51, 0.46, 0xcf2c31);
  rect(6.82, 7.43, 2.32, 2.41, 0.46, 0x4a5a58);
  [0x3aa7a0, 0xe5a63a, 0x64a844].forEach((c, i) => {
    rect(6.79 + i * 0.235, 6.98 + i * 0.235, 1.6, 2.22, 0.46, c);
  });
  // poster 2
  rect(7.62, 8.4, 1.38, 2.5, 0.47, 0xf4f4f2);
  rejilla(7.67, 8.35, 1.45, 2.42, 3, 4, (a, b, y0, y1, i, j) => {
    rect(a, b, y0, y1, 0.46, (i + j) % 2 ? 0x9da5a6 : 0xc6c4bd);
  }, {margenX: 0.03, margenY: 0.04});
  // poster 3
  rect(8.52, 9.32, 1.38, 2.5, 0.47, 0xf4f4f2);
  rect(8.52, 9.32, 1.82, 2.5, 0.46, 0xcc2930);
  aviso('frente', 8.57, 9.27, 2.2, 2.42, 0.45, 'EL CÓDIGO QR', {fondo: 0xcc2930, tinta: 0xffffff});
  cuad([8.67, 1.96, 0.45], [9.09, 1.9, 0.45], [9.17, 2.08, 0.45], [8.76, 2.14, 0.45], 'liso', 0xe6e6e6);
  for (let i = 0; i < 3; i++) rect(8.62 + i * 0.22, 8.76 + i * 0.22, 1.54, 1.69, 0.46, 0x353a3a);

  // ---------- bay 3: exit doors ----------
  ventana('frente', 11.8, 12.85, 0, 2.66, ZV, {vidrio: VIDBAJO, marco: ALU, grosor: 0.05, saliente: 0.06, nx: 1, ny: 1});
  ventana('frente', 12.85, 13.98, 0, 2.6, ZV, {vidrio: VID, marco: 0xe4e6e7, grosor: 0.08, saliente: 0.12, nx: 1, ny: 1});
  ventana('frente', 13.98, 15.1, 0, 2.6, ZV, {vidrio: VID, marco: 0xe4e6e7, grosor: 0.08, saliente: 0.12, nx: 1, ny: 1});
  ventana('frente', 15.1, 15.4, 0, 2.66, ZV, {vidrio: VIDBAJO, marco: ALU, grosor: 0.04, saliente: 0.06, nx: 1, ny: 1});
  for (const c of [13.41, 14.54]) {
    disco(c, 1.62, 0.32, 0.5, 0x7dc13c);
    cuad([c - 0.13, 1.63, 0.485], [c, 1.83, 0.485], [c + 0.13, 1.63, 0.485], [c, 1.67, 0.485], 'liso', 0xffffff);
    rect(c - 0.18, c + 0.18, 1.48, 1.54, 0.485, 0xe8f4da);
    rect(c - 0.46, c + 0.46, 0.96, 1.1, 0.5, 0xd0282e);
  }
  rect(13.12, 13.68, 0.3, 0.74, 0.5, 0xeeeeea);
  caja(13.75, 14.2, 2.62, 2.73, 0.2, 0.3, 'metal', OSCURO);
  disco(12.6, 2.72, 0.11, 0.285, 0xa8242b);

  // ---------- D1 sign ----------
  const S0 = 7.15, S1 = 9.55, T0 = 5.62, T1 = 7.9, ZS = -0.3;
  caja(S0, S1, T0, T1, ZS, 0, 'liso', 0xf3f3f3);
  caja(S0 + 0.3, S1 - 0.3, T0 + 0.1, 6.3, 0, 0.2, 'metal', 0x888b8d);
  rect(S0 + 0.12, S1 - 0.12, T0 + 0.12, T1 - 0.12, ZS - 0.012, 0xd3292e);
  // tilted D as a ring between two contours
  const ang = 24 * Math.PI / 180, ca = Math.cos(ang), sa = Math.sin(ang);
  const giro = (u, v) => [8.13 + u * ca - v * sa, 6.7 + u * sa + v * ca, ZS - 0.025];
  const contorno = (x0, xm, rx, ry) => {
    const pts = [[x0, -ry], [x0, ry], [xm, ry]];
    for (let i = 1; i < 14; i++) {
      const t = Math.PI / 2 - i * Math.PI / 14;
      pts.push([xm + rx * Math.cos(t), ry * Math.sin(t)]);
    }
    pts.push([xm, -ry]);
    return pts;
  };
  const ext = contorno(-0.58, -0.08, 0.74, 0.77);
  const int = contorno(-0.17, -0.06, 0.32, 0.39);
  for (let i = 0; i < ext.length; i++) {
    const k = (i + 1) % ext.length;
    cuad(giro(...ext[i]), giro(...ext[k]), giro(...int[k]), giro(...int[i]), 'liso', 0xffffff);
  }
  // yellow disc with blue 1
  disco(8.74, 7.22, 0.38, ZS - 0.04, 0xeaa13c);
  const g1 = (u, v) => {
    const c = Math.cos(0.25), s = Math.sin(0.25);
    return [8.74 + u * c - v * s, 7.22 + u * s + v * c, ZS - 0.055];
  };
  const AZ = 0x2b45a8;
  cuad(g1(-0.05, -0.24), g1(0.08, -0.24), g1(0.08, 0.26), g1(-0.05, 0.26), 'liso', AZ);
  cuad(g1(-0.15, -0.26), g1(0.18, -0.26), g1(0.18, -0.15), g1(-0.15, -0.15), 'liso', AZ);
  cuad(g1(-0.05, 0.26), g1(-0.18, 0.15), g1(-0.18, 0.04), g1(-0.05, 0.12), 'liso', AZ);

  // security camera on the right pier
  caja(15.75, 15.87, 4.95, 5.1, -0.12, 0, 'metal', 0xe8e8e8);
  caja(15.6, 16.0, 4.86, 4.96, -0.25, -0.1, 'metal', 0xf0f0f0);

  // ---------- side party walls ----------
  for (const [cara, p] of [['izq', -0.0], ['der', W]]) {
    const q = cara === 'izq' ? p + 0.0 : p;
    const e = cara === 'izq' ? 0.03 : -0.03;
    // flush coping strip above the parapet
    caja(Math.min(q, q + e * 9), Math.max(q, q + e * 9), 7.75, 7.8, ZV, D, 'metal', 0x8b8d8e);
  }
  caja(0.27, W - 0.27, 7.75, 7.8, D - 0.27, D, 'metal', 0x8b8d8e);

  // ---------- back ----------
  for (const [a, b] of [[1.5, 4.7], [7.1, 10.3], [12.7, 15.9]]) {
    ventana('fondo', a, b, 4.2, 5.4, D - 0.06, {vidrio: VID, marco: 0x6d7272, grosor: 0.06, saliente: 0.06, nx: 3, ny: 1});
    pano('fondo', a, b, 4.2, 5.4, D, 'vidrio', VID);
  }
  pano('fondo', 7.2, 10.2, 0, 3, D, 'metal', 0x8d9193);
  pano('fondo', 13.4, 14.4, 0, 2.2, D, 'metal', 0x6b6f71);

  // ---------- roof ----------
  techo(0.25, W - 0.25, ZV, D - 0.25, 7.215, 'metal', 0x9a9d9c);
  for (let i = 0; i < 6; i++) {
    const z = 5 + i * 5.3;
    for (const x of [3.4, 11.6]) {
      caja(x, x + 2.5, 7.2, 7.36, z, z + 1.2, 'metal', 0xb5b8b8);
      techo(x + 0.1, x + 2.4, z + 0.1, z + 1.1, 7.375, 'vidrio', 0x9fb0b4);
    }
  }
  for (const z of [16, 24]) {
    caja(7.7, 9.5, 7.2, 7.85, z, z + 1.3, 'metal', 0xb9bcbc);
    techo(8.0, 9.2, z + 0.2, z + 1.1, 7.865, 'metal', 0x55595b);
  }
}
