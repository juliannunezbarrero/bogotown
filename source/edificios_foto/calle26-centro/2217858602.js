export const medidas = { ancho: 36.1, fondo: 15.9, alto: 26.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedbd5, NARANJA = 0xec6f35, NARANJA2 = 0xe97a4e, BEIGE = 0x8f8a7a, GRIS = 0x6d6c6a;
  const VID = 0x8b9dab, VID2 = 0x66737e, OSC = 0x343c44, MARCO = 0x59636c, JUNTA = 0x4c4a46, ZOC = 0x9a6b52;
  const SOF = 6.0, Y0 = 7.2, PASO = 3.3, HV = 2.25, AZ = 23.8, TOP = 24.6, ZB = 15.8;
  const NP = 5;

  // ---------- main volumes ----------
  caja(0.3, 14.2, 0, SOF, 1.5, ZB, 'liso', BEIGE);            // left ground floor
  caja(0.3, 14.5, SOF, AZ, 0.6, ZB, 'liso', BLANCO);          // left upper wing
  caja(14.2, 21.8, 0, TOP, 2.2, ZB, 'liso', NARANJA);         // orange core
  caja(21.8, 30.7, 0, SOF, 2.0, ZB, 'liso', BEIGE);           // right ground floor
  caja(30.7, 35.2, 0, SOF, 4.8, ZB, 'liso', BLANCO);
  caja(21.8, 30.97, SOF, AZ, 1.12, ZB, 'liso', BLANCO);       // right upper wing
  caja(30.97, 35.68, SOF, AZ, 4.07, ZB, 'liso', BLANCO);

  // ---------- chamfered corner helpers ----------
  const nX = 0.53, nZ = -0.848;
  const quadLine = (A, B, t0, t1, y0, y1, off, mat, col) => {
    const q = (t, y) => [A[0] + (B[0] - A[0]) * t + nX * off, y, A[1] + (B[1] - A[1]) * t + nZ * off];
    cuad(q(t0, y0), q(t1, y0), q(t1, y1), q(t0, y1), mat, col);
  };
  const A = [31, 1], B = [35.8, 4];                // outer line of the bands
  const Ai = [30.97, 1.12], Bi = [35.68, 4.07];    // glass line
  const A2 = [30.915, 1.3], B2 = [35.5, 4.166];    // inner line of the parapet
  const Ag = [30.7, 2.0], Bg = [35.2, 4.8];        // recessed ground floor
  const tri = (P, Q, y, col) => cuad([P[0], y, P[1]], [(P[0] + Q[0]) / 2, y, (P[1] + Q[1]) / 2],
    [Q[0], y, Q[1]], [P[0], y, Q[1]], 'liso', col);

  quadLine(Ai, Bi, 0, 1, SOF, AZ, 0, 'liso', BLANCO);
  tri(A, B, SOF, 0xb9b3ab);
  tri(Ai, Bi, AZ, 0x8d8c88);

  // ---------- white bands wrapping the wings ----------
  const banda = (y0, y1) => {
    caja(0.3, 14.6, y0, y1, 0.48, 0.75, 'liso', BLANCO);
    caja(14.4, 14.6, y0, y1, 0.75, 2.2, 'liso', BLANCO);
    caja(21.7, 31, y0, y1, 1.0, 1.3, 'liso', BLANCO);
    caja(21.7, 21.9, y0, y1, 1.3, 2.2, 'liso', BLANCO);
    caja(35.5, 35.79, y0, y1, 4.0, ZB, 'liso', BLANCO);
    quadLine(A, B, 0, 1, y0, y1, 0, 'liso', BLANCO);
    quadLine(A2, B2, 0, 1, y0, y1, 0, 'liso', BLANCO);
    for (const y of [y0, y1])
      cuad([A[0], y, A[1]], [B[0], y, B[1]], [B2[0], y, B2[1]], [A2[0], y, A2[1]], 'liso', BLANCO);
    const g = y0 + (y1 - y0) * 0.66;
    pano('frente', 0.3, 14.6, g, g + 0.03, 0.47, 'liso', 0xa5a29c);
    pano('frente', 21.7, 31, g, g + 0.03, 0.99, 'liso', 0xa5a29c);
    pano('der', 4.0, ZB, g, g + 0.03, 35.8, 'liso', 0xa5a29c);
    quadLine(A, B, 0, 1, g, g + 0.03, 0.01, 'liso', 0xa5a29c);
  };
  banda(SOF, Y0);
  for (let f = 0; f < NP - 1; f++) banda(Y0 + f * PASO + HV, Y0 + (f + 1) * PASO);
  banda(Y0 + (NP - 1) * PASO + HV, TOP);

  // ---------- ribbon windows, 5 floors ----------
  const abiertaF = (x0, x1, y, p) => {
    cuad([x0, y + 0.5, p - 0.05], [x1, y + 0.5, p - 0.05], [x1, y + 0.14, p - 0.4], [x0, y + 0.14, p - 0.4], 'vidrio', VID2);
    pano('frente', x0, x1, y + 0.06, y + 0.48, p - 0.035, 'liso', 0x30363b);
  };
  const abiertaD = (z0, z1, y, p) => {
    cuad([p + 0.05, y + 0.5, z0], [p + 0.05, y + 0.5, z1], [p + 0.38, y + 0.14, z1], [p + 0.38, y + 0.14, z0], 'vidrio', VID2);
    pano('der', z0, z1, y + 0.06, y + 0.48, p + 0.035, 'liso', 0x30363b);
  };
  for (let f = 0; f < NP; f++) {
    const y0 = Y0 + f * PASO, y1 = y0 + HV;
    const v = f === 0 ? 0x7b8b98 : VID;
    const o = {marco: MARCO, grosor: 0.04, saliente: 0.04};
    ventana('frente', 0.35, 14.48, y0, y1, 0.6, {...o, vidrio: v, nx: 13});
    ventana('frente', 21.82, 30.95, y0, y1, 1.12, {...o, vidrio: v, nx: 9});
    ventana('der', 4.1, 15.7, y0, y1, 35.68, {...o, vidrio: f === 0 ? VID2 : 0x7d8d99, nx: 11});
    ventana('der', 0.62, 2.18, y0, y1, 14.5, {...o, vidrio: OSC, nx: 2});
    ventana('izq', 1.14, 2.18, y0, y1, 21.8, {...o, vidrio: OSC, nx: 2});
    // lower transom line
    const h = y0 + 0.52;
    pano('frente', 0.35, 14.48, h, h + 0.035, 0.555, 'liso', MARCO);
    pano('frente', 21.82, 30.95, h, h + 0.035, 1.075, 'liso', MARCO);
    pano('der', 4.1, 15.7, h, h + 0.035, 35.725, 'liso', MARCO);
    // chamfer: five panes
    for (let i = 0; i < 5; i++)
      quadLine(Ai, Bi, i / 5, (i + 1) / 5, y0, y1, 0.02, 'vidrio', f === 0 ? 0x3d464e : VID);
    for (let i = 0; i <= 5; i++) {
      const t = Math.min(0.992, Math.max(0, i / 5 - 0.004));
      quadLine(Ai, Bi, t, t + 0.008, y0, y1, 0.04, 'liso', MARCO);
    }
    quadLine(Ai, Bi, 0, 1, h, h + 0.035, 0.04, 'liso', MARCO);
    // a few open awning sashes
    const wl = 14.13 / 13, wr = 9.13 / 9, wd = 11.6 / 11;
    for (const k of [(f * 3 + 2) % 13, (f * 3 + 4) % 13])
      abiertaF(0.38 + k * wl, 0.32 + (k + 1) * wl, y0, 0.6);
    for (const k of [(f * 2 + 4) % 9, (f * 2 + 6) % 9])
      abiertaF(21.85 + k * wr, 21.79 + (k + 1) * wr, y0, 1.12);
    for (const k of [(f * 4 + 5) % 11, (f * 4 + 1) % 11])
      abiertaD(4.13 + k * wd, 4.07 + (k + 1) * wd, y0, 35.68);
  }

  // ---------- orange core: two glazed columns ----------
  const filas = [[0.3, 3.0], [3.4, 6.2]];
  for (let f = 0; f < NP; f++) filas.push([6.7 + f * PASO, 9.5 + f * PASO]);
  filas.forEach(([a, b], j) => {
    for (const x of [17.8, 19.85])
      ventana('frente', x, x + 1.7, a, b, 2.2, {vidrio: j < 3 ? 0x353c45 : 0x66727e, marco: 0x3b3431, grosor: 0.05, saliente: 0.04, nx: 2});
  });
  caja(17.5, 17.6, 0, TOP, 2.12, 2.2, 'liso', 0xd9622c);
  for (const y of [6.4, 13.0, 19.6]) pano('frente', 14.6, 17.5, y, y + 0.03, 2.19, 'liso', 0xb9542a);
  pano('frente', 16.8, 17.1, 1.8, 2.3, 2.18, 'liso', 0xeeeeea);

  // ---------- left ground floor ----------
  const gz = 1.5;
  pano('frente', 0.3, 14.2, 3.05, 4.0, gz - 0.02, 'liso', NARANJA2);
  ventana('frente', 0.6, 13.75, 4.0, 5.95, gz, {vidrio: 0x505a5c, marco: 0x3f4444, grosor: 0.04, saliente: 0.04, nx: 10});
  pano('frente', 13.75, 14.2, 4.0, 5.95, gz - 0.02, 'vidrio', 0x505a5c);
  pano('frente', 0.3, 0.6, 3.9, 6.0, gz - 0.03, 'liso', BLANCO);
  pano('der', 1.5, 2.2, 4.0, 5.95, 14.22, 'vidrio', 0x505a5c);
  pano('der', 1.5, 2.2, 3.05, 4.0, 14.22, 'liso', NARANJA2);
  for (let i = 0; i <= 10; i++) {
    const x = 0.6 + i * 1.315;
    pano('frente', x - 0.015, x + 0.015, 0.35, 4.0, gz - 0.03, 'liso', JUNTA);
  }
  const d0 = 0.6 + 7 * 1.315, d1 = d0 + 1.315, dm = (d0 + d1) / 2;
  pano('frente', d0, d1, 3.09, 3.13, gz - 0.035, 'liso', JUNTA);
  pano('frente', dm - 0.01, dm + 0.01, 0.35, 3.1, gz - 0.03, 'liso', JUNTA);
  for (const x of [dm - 0.12, dm + 0.08]) caja(x, x + 0.04, 1.0, 1.7, gz - 0.09, gz, 'metal', 0xa9a79d);
  for (const x of [d0, d1]) caja(x - 0.08, x + 0.08, 3.05, 3.15, gz - 0.06, gz, 'metal', 0xc4c4c0);
  caja(0.3, 14.2, 0, 0.35, gz - 0.06, gz, 'ladrillo', ZOC);
  caja(14.2, 17.6, 0, 0.3, 2.13, 2.2, 'ladrillo', ZOC);
  for (const x of [3.6, 9.2]) caja(x, x + 0.14, 4.0, 5.95, gz - 0.12, gz, 'metal', 0x9b9f9e);
  // soffit downlights
  for (const x of [1.6, 4.8, 8.0, 11.2, 13.6]) caja(x, x + 0.25, 5.96, 6.0, 0.9, 1.15, 'metal', 0x8b8178);

  // ---------- right ground floor: entrance ----------
  const rz = 2.0;
  ventana('frente', 21.85, 25.0, 4.0, 5.9, rz, {vidrio: 0x9db5ae, marco: 0x87958f, grosor: 0.04, saliente: 0.03, nx: 2});
  pano('frente', 21.8, 25.0, 3.05, 4.0, rz - 0.02, 'liso', NARANJA2);
  ventana('frente', 21.95, 23.9, 0.15, 3.0, rz, {vidrio: 0x3c4543, marco: 0x6a6d69, grosor: 0.06, saliente: 0.05, nx: 2});
  pano('frente', 23.0, 23.6, 1.7, 2.5, rz - 0.07, 'liso', 0xe6e6e0);
  aviso('frente', 22.5, 22.95, 3.1, 3.3, rz - 0.05, 'SALIDA', {fondo: 0x2c8a5a, tinta: 0xffffff});
  caja(25.0, 25.8, 0, SOF, 1.45, rz, 'liso', 0x7f7b6e);
  caja(25.2, 25.6, 3.1, 3.5, 1.38, 1.45, 'liso', 0xc06a45);
  // clad panels
  pano('frente', 25.8, 30.7, 4.0, 6.0, rz - 0.02, 'liso', GRIS);
  pano('frente', 25.8, 30.7, 3.05, 4.0, rz - 0.02, 'liso', NARANJA2);
  for (let i = 1; i < 4; i++) {
    const x = 25.8 + i * 1.225;
    pano('frente', x - 0.015, x + 0.015, 0.35, 6.0, rz - 0.03, 'liso', JUNTA);
  }
  caja(25.8, 30.7, 0, 0.35, rz - 0.06, rz, 'ladrillo', ZOC);

  // ---------- chamfer ground floor ----------
  quadLine(Ag, Bg, 0, 1, 0, 3.05, 0, 'liso', BEIGE);
  quadLine(Ag, Bg, 0, 1, 3.05, 4.0, 0, 'liso', NARANJA2);
  quadLine(Ag, Bg, 0, 1, 4.0, SOF, 0, 'liso', GRIS);
  quadLine(Ag, Bg, 0, 1, 0, 0.35, 0.03, 'ladrillo', ZOC);
  for (const t of [0.004, 0.25, 0.5, 0.75])
    quadLine(Ag, Bg, t, t + 0.006, 0.35, SOF, 0.015, 'liso', JUNTA);
  quadLine(Ag, Bg, 0.25, 0.5, 3.03, 3.08, 0.02, 'liso', JUNTA);
  quadLine(Ag, Bg, 0.374, 0.378, 0.35, 3.05, 0.015, 'liso', JUNTA);
  for (const t of [0.35, 0.392]) quadLine(Ag, Bg, t, t + 0.009, 1.0, 1.7, 0.04, 'metal', 0xb4b1a6);

  // ---------- right side ground floor ----------
  const rx = 35.2;
  caja(rx, rx + 0.06, 0, 0.35, 4.85, ZB, 'ladrillo', ZOC);
  // white piers projecting so that the bays read as recessed
  for (const [a, b] of [[4.85, 7.0], [9.7, 11.7], [14.7, ZB]]) caja(rx, rx + 0.18, 0.35, SOF, a, b, 'liso', 0xe2dfd9);
  for (const [a, b] of [[7.0, 9.7], [11.7, 14.7]]) caja(rx, rx + 0.18, 5.75, SOF, a, b, 'liso', 0xe2dfd9);
  ventana('der', 7.0, 9.7, 3.7, 5.75, rx, {vidrio: 0x7f8b8a, marco: 0x8a8d8c, grosor: 0.07, nx: 3});
  pano('der', 7.0, 9.7, 0.35, 3.1, rx + 0.03, 'metal', 0xa2a4a5);
  pano('der', 8.34, 8.37, 0.35, 3.1, rx + 0.04, 'liso', 0x6d6f70);
  pano('der', 7.0, 9.7, 3.1, 3.7, rx + 0.02, 'metal', 0x6f7170);
  for (let i = 0; i < 5; i++) caja(rx, rx + 0.07, 3.14 + i * 0.12, 3.19 + i * 0.12, 7.0, 9.7, 'metal', 0x9b9c9a);
  ventana('der', 11.7, 14.7, 3.5, 5.75, rx, {vidrio: 0x7f8b8a, marco: 0x8a8d8c, grosor: 0.07, nx: 4});
  pano('der', 11.7, 14.7, 0.35, 3.5, rx + 0.02, 'liso', 0x34383a);
  caja(rx, rx + 0.14, 3.0, 3.15, 11.7, 14.7, 'metal', 0x6f7273);
  caja(rx, rx + 0.1, 0.35, 0.45, 11.7, 14.7, 'metal', 0x8b8e8e);
  for (const z of [11.7, 13.17, 14.64]) caja(rx, rx + 0.1, 0.35, 3.0, z, z + 0.06, 'metal', 0x8b8e8e);
  for (let j = 0; j < 9; j++) {
    const y = 0.45 + j * 0.23, x = rx + 0.06;
    cuad([x, y, 11.76], [x, y + 0.55, 13.17], [x, y + 0.64, 13.17], [x, y + 0.09, 11.76], 'metal', 0xa3a6a5);
    cuad([x, y + 0.55, 13.23], [x, y, 14.64], [x, y + 0.09, 14.64], [x, y + 0.64, 13.23], 'metal', 0xa3a6a5);
  }
  aviso('der', 5.75, 6.3, 3.2, 3.5, rx + 0.2, 'SALIDA', {fondo: 0x3f8f3a, tinta: 0xffffff});
  // full-height downpipe at the joint with the neighbour
  caja(35.75, 35.92, SOF - 0.3, TOP, 15.55, 15.72, 'metal', 0xd3d3d0);
  caja(35.3, 35.92, SOF - 0.3, SOF - 0.12, 15.55, 15.72, 'metal', 0xd3d3d0);

  // ---------- signs and logos ----------
  aviso('der', 7.3, 12.0, 23.1, 24.3, 35.82, 'compensar', {fondo: BLANCO, tinta: 0x35343f});
  aviso('der', 12.25, 14.2, 23.1, 24.3, 35.82, 'eps salud', {fondo: BLANCO, tinta: 0x35343f});
  caja(35.78, 35.86, 23.1, 24.3, 12.08, 12.14, 'liso', 0xd9623c);
  aviso('frente', 4.4, 9.4, 23.1, 24.3, 0.455, 'compensar', {fondo: BLANCO, tinta: 0x35343f});
  for (const [u, w] of [[0, 0.32], [0, -0.32], [0.32, 0], [-0.32, 0]]) {
    caja(35.78, 35.88, 23.7 + w - 0.17, 23.7 + w + 0.17, 6.6 + u - 0.17, 6.6 + u + 0.17, 'liso', 0xc8553d);
    caja(3.7 + u - 0.17, 3.7 + u + 0.17, 23.7 + w - 0.17, 23.7 + w + 0.17, 0.4, 0.49, 'liso', 0xc8553d);
  }

  // ---------- back facade ----------
  for (let f = 0; f < NP; f++) {
    const y0 = Y0 + f * PASO + 0.4;
    for (const [a, b] of [[2, 6.5], [8, 12.5], [23.5, 28], [29.5, 34]])
      ventana('fondo', a, b, y0, y0 + 1.6, ZB, {vidrio: VID2, marco: MARCO, nx: 4});
    ventana('fondo', 17, 19, y0, y0 + 1.6, ZB, {vidrio: VID2, marco: MARCO, nx: 2});
  }

  // ---------- roof ----------
  techo(0.5, 14.2, 0.75, 15.6, AZ + 0.02, 'concreto', 0x8d8c88);
  techo(21.8, 30.9, 1.3, 15.6, AZ + 0.02, 'concreto', 0x8d8c88);
  techo(30.9, 35.5, 4.17, 15.6, AZ + 0.02, 'concreto', 0x8d8c88);
  techo(14.4, 21.6, 2.4, 15.6, TOP + 0.02, 'concreto', 0x8d8c88);
  caja(0.3, 0.5, AZ, TOP, 0.75, ZB, 'liso', BLANCO);
  caja(0.5, 14.2, AZ, TOP, 15.6, ZB, 'liso', BLANCO);
  caja(21.8, 35.5, AZ, TOP, 15.6, ZB, 'liso', BLANCO);
  caja(15.0, 21.2, TOP, 26.2, 6.5, 12.5, 'liso', 0xcfccc5);
  pano('frente', 16.0, 17.0, TOP, 26.0, 6.48, 'metal', 0x74787a);
  for (const x of [5, 25.5]) {
    caja(x, x + 2.4, AZ, AZ + 1.2, 9, 11, 'metal', 0xa4a7a7);
    caja(x + 0.4, x + 2.0, AZ + 1.2, AZ + 1.3, 9.3, 10.7, 'metal', 0x5c6062);
  }
  // slim rods along the parapet
  for (let i = 0; i < 5; i++) {
    caja(1.5 + i * 2.8, 1.54 + i * 2.8, TOP, TOP + 0.7, 0.58, 0.62, 'metal', 0x8d9092);
    caja(35.62, 35.66, TOP, TOP + 0.7, 5 + i * 2.4, 5.04 + i * 2.4, 'metal', 0x8d9092);
  }
  for (let i = 0; i < 4; i++)
    caja(22.6 + i * 2.6, 22.64 + i * 2.6, TOP, TOP + 0.7, 1.13, 1.17, 'metal', 0x8d9092);
}
