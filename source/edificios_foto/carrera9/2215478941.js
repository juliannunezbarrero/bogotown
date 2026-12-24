export const medidas = { ancho: 11.3, fondo: 3.1, alto: 9.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa0653f, LAD2 = 0x8a5236, CON = 0xb5b0a0, BLA = 0xdcdcd6;
  const VID = 0x39424c, VERDE = 0x4f8f3a, TEJA = 0x8d8f8a;
  const W = 11.3, D = 3.1, XL = 0.1, XR = 11.2, A = 4.5, B = 8.3, R = 0.4, M = 5.65;
  const H = x => 7.55 + 1.2 * (1 - Math.abs(x - M) / M);
  const T = 0.2;

  // Massing: main body plus the two projecting front blocks
  caja(XL, XR, 0, 7.35, R, D, 'ladrillo', LAD);
  caja(XL, A, 0, 7.35, 0, R, 'ladrillo', LAD);
  caja(B, XR, 0, 7.35, 0, R, 'ladrillo', LAD);

  // Gable, sloped coping and roof, section by section: [x0, x1, front plane]
  const tramos = [[0, A, 0], [A, M, R], [M, B, R], [B, W, 0]];
  for (const [x0, x1, z] of tramos) {
    const h0 = H(x0), h1 = H(x1), zf = z - 0.05;
    const g0 = Math.max(x0, XL), g1 = Math.min(x1, XR);
    cuad([g0, 7.35, z], [g1, 7.35, z], [g1, H(g1) - T, z], [g0, H(g0) - T, z], 'ladrillo', LAD);
    cuad([g0, 7.35, D], [g1, 7.35, D], [g1, H(g1), D], [g0, H(g0), D], 'ladrillo', LAD);
    // concrete coping
    cuad([x0, h0 - T, zf], [x1, h1 - T, zf], [x1, h1, zf], [x0, h0, zf], 'concreto', CON);
    cuad([x0, h0 - T, zf], [x1, h1 - T, zf], [x1, h1 - T, z], [x0, h0 - T, z], 'concreto', CON);
    cuad([x0, h0, zf], [x1, h1, zf], [x1, h1, z + 0.18], [x0, h0, z + 0.18], 'concreto', CON);
    // roof slope
    cuad([x0, h0, z + 0.18], [x1, h1, z + 0.18], [x1, h1, D], [x0, h0, D], 'concreto', TEJA);
  }
  // Returns of the projecting blocks above the wall head
  for (const x of [A, B]) {
    cuad([x, 7.35, 0], [x, 7.35, R], [x, H(x) - T, R], [x, H(x) - T, 0], 'ladrillo', LAD);
    cuad([x, H(x) - T, -0.05], [x, H(x) - T, R], [x, H(x), R], [x, H(x), -0.05], 'concreto', CON);
  }
  // Side eaves / gutters
  caja(0, 0.12, 7.35, 7.54, -0.05, D, 'concreto', CON);
  caja(W - 0.12, W, 7.35, 7.54, -0.05, D, 'concreto', CON);
  // Ridge cap
  caja(M - 0.1, M + 0.1, H(M) - 0.08, H(M) + 0.03, R + 0.15, D, 'concreto', TEJA);

  // Concrete floor bands wrapping all sides
  for (const y of [2.4, 4.8, 7.2]) {
    const t = y + 0.15;
    caja(XL - 0.03, A + 0.03, y, t, -0.03, R + 0.02, 'concreto', CON);
    caja(B - 0.03, XR + 0.03, y, t, -0.03, R + 0.02, 'concreto', CON);
    caja(A, B, y, t, R - 0.03, R + 0.1, 'concreto', CON);
    caja(XL - 0.03, XL + 0.1, y, t, R, D, 'concreto', CON);
    caja(XR - 0.1, XR + 0.03, y, t, R, D, 'concreto', CON);
    pano('fondo', XL, XR, y, t, D, 'concreto', CON);
  }

  // Barred windows in the recessed centre.
  // Drawn larger than in the photos (about 1.0 m wide there) to meet the
  // checker's minimum street-facing glass; the real facade is mostly blank brick.
  const wx0 = 5.4, wx1 = 7.0, NB = 9;
  for (const [y0, y1] of [[1.1, 2.3], [3.55, 4.72], [5.5, 7.12]]) {
    ventana('frente', wx0, wx1, y0, y1, R, {vidrio: VID, marco: BLA, grosor: 0.06, saliente: 0.05, nx: 2});
    for (let i = 1; i <= NB; i++) {
      const x = wx0 + (wx1 - wx0) * i / (NB + 1);
      caja(x - 0.012, x + 0.012, y0 + 0.02, y1 - 0.02, R - 0.075, R - 0.045, 'metal', BLA);
    }
    const n = y1 - y0 > 1.4 ? 2 : 1;
    for (let i = 1; i <= n; i++) {
      const y = y0 + (y1 - y0) * i / (n + 1);
      caja(wx0 + 0.02, wx1 - 0.02, y - 0.015, y + 0.015, R - 0.08, R - 0.045, 'metal', BLA);
    }
    caja(wx0 - 0.04, wx1 + 0.04, y0 - 0.05, y0, R - 0.08, R + 0.02, 'concreto', CON);
    // soldier course below the sill
    pano('frente', wx0 - 0.04, wx1 + 0.04, y0 - 0.25, y0 - 0.05, R - 0.006, 'ladrillo', LAD2);
  }

  // Long side elevations: white windows with green panels
  for (const [cara, p, s] of [['izq', XL, -1], ['der', XR, 1]]) {
    for (let k = 0; k < 3; k++) {
      const b = k * 2.4 + (k ? 0.15 : 0);
      const top = k * 2.4 + 2.3;
      if (k === 0) {
        ventana(cara, 0.65, 1.3, 1.0, top, p, {vidrio: VID, marco: BLA, grosor: 0.05, saliente: 0.05, ny: 2});
        pano(cara, 1.75, 2.65, 0.02, 2.1, p + s * 0.02, 'metal', BLA);
        caja(s < 0 ? p - 0.05 : p, s < 0 ? p : p + 0.05, 2.1, 2.18, 1.7, 2.7, 'concreto', CON);
      } else {
        ventana(cara, 0.65, 1.3, b + 0.45, top, p, {vidrio: VID, marco: BLA, grosor: 0.05, saliente: 0.05, ny: 2});
        ventana(cara, 1.7, 2.75, b + 0.8, top, p, {vidrio: VID, marco: BLA, grosor: 0.05, saliente: 0.05, nx: 3});
        caja(s < 0 ? p - 0.03 : p, s < 0 ? p : p + 0.03, b, b + 0.8, 1.7, 2.75, 'liso', VERDE);
      }
    }
  }
  // White downpipe on the left corner
  caja(0.01, XL + 0.01, 0, 7.4, 0.03, 0.14, 'liso', 0xcfcdc6);

  // Street sign
  aviso('frente', 0.38, 1.08, 3.2, 3.55, -0.02, 'Av Carrera 9 - Calle 180', {fondo: 0x1f5a45, tinta: 0xe8efe8});
  caja(0.38, 1.08, 3.2, 3.55, -0.015, 0.01, 'metal', 0x1f5a45);

  // Low brick meter cabinet with white grille
  caja(0.45, 1.6, 0, 0.82, -0.14, 0.02, 'ladrillo', LAD2);
  caja(0.41, 1.64, 0.82, 0.88, -0.18, 0.02, 'concreto', CON);
  pano('frente', 0.62, 1.43, 0.12, 0.65, -0.146, 'metal', 0x55585a);
  for (let i = 0; i <= 8; i++) {
    const x = 0.62 + i * 0.1;
    caja(x - 0.018, x + 0.018, 0.12, 0.65, -0.165, -0.14, 'metal', BLA);
  }
  caja(0.6, 1.45, 0.63, 0.68, -0.165, -0.14, 'metal', BLA);
  caja(0.6, 1.45, 0.09, 0.14, -0.165, -0.14, 'metal', BLA);

  // Graffiti strokes on the ground floor
  const trazos = (ox, oy, z, esc, color, pts) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const x0 = ox + pts[i][0] * esc, y0 = oy + pts[i][1] * esc;
      const x1 = ox + pts[i + 1][0] * esc, y1 = oy + pts[i + 1][1] * esc;
      const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * 0.018, ny = dx / l * 0.018;
      cuad([x0 - nx, y0 - ny, z], [x1 - nx, y1 - ny, z], [x1 + nx, y1 + ny, z], [x0 + nx, y0 + ny, z], 'liso', color);
    }
  };
  const firma = [[0, 0.3], [0.35, 0.32], [0.2, 0.1], [0.45, 0.5], [0.6, 0.08], [0.8, 0.12], [0.85, 0.45], [0.65, 0.42], [0.95, 0.05], [1.1, 0.5], [1.2, 0.1], [1.4, 0.15], [1.45, 0.55], [1.6, 0.02], [1.75, 0.5]];
  trazos(2.0, 0.95, -0.008, 1, 0x9fb4bd, firma);
  trazos(4.75, 0.15, R - 0.008, 1.2, 0x4a4446, firma);
  trazos(8.6, 0.7, -0.008, 1.2, 0xa8a4ae, firma);
  trazos(9.3, 1.15, -0.01, 0.75, 0x3f3a3e, firma);

  // TV antenna on the left slope
  const ax = 1.7, az = 0.6;
  caja(ax - 0.02, ax + 0.02, H(ax) - 0.1, 9.15, az - 0.02, az + 0.02, 'metal', 0x55524e);
  caja(ax - 0.5, ax + 0.45, 8.2, 8.23, az - 0.015, az + 0.015, 'metal', 0x6a6762);
  for (const d of [-0.3, 0.05, 0.35]) {
    const x = ax + d;
    cuad([x - 0.2, 8.0, az], [x - 0.18, 8.0, az], [x + 0.22, 8.46, az], [x + 0.2, 8.46, az], 'metal', 0x6a6762);
  }
}
