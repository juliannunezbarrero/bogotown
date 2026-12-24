export const medidas = { ancho: 21.5, fondo: 8.6, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLOQUE = 0xaa9c82, JUNTA = 0x8d816b, PILAR = 0xc2bbab, REMATE = 0x6f675b;
  const OSCURO = 0x51473f, BLANCO = 0xe4e4df, TECHO = 0xa9b0b3, NEGRO = 0x1d1f21;

  // ---------- yard slab (follows the notched lot) ----------
  caja(0.02, 9.4, 0, 0.08, 0.02, 8.45, 'concreto', 0x9a9270);
  caja(9.4, 16.1, 0, 0.08, 0.02, 5.05, 'concreto', 0x8f8b82);
  caja(16.1, 21.48, 0, 0.08, 0.02, 8.5, 'concreto', 0x8f8b82);

  // ---------- block perimeter wall ----------
  const X0 = 4.0, X1 = 21.5, H = 3.2, ZF = 0.06;
  caja(X0, X1, 0, H, ZF, 0.24, 'concreto', BLOQUE);
  caja(X0, X1, H, H + 0.08, 0.02, 0.28, 'concreto', REMATE);
  const curso = 0.2, largo = 0.4;
  for (let j = 1; j < 16; j++) {
    const y = j * curso;
    pano('frente', X0, X1, y - 0.008, y + 0.008, ZF - 0.006, 'liso', JUNTA);
  }
  for (let j = 0; j < 16; j++) {
    const y = j * curso;
    for (let x = X0 + (j % 2 ? 0.2 : 0.4); x < X1 - 0.1; x += largo) {
      pano('frente', x - 0.007, x + 0.007, y, y + curso, ZF - 0.006, 'liso', JUNTA);
    }
  }
  // concrete pilasters
  const n = 6, paso = (X1 - X0) / n;
  for (let i = 1; i < n; i++) {
    const x = X0 + i * paso;
    caja(x - 0.1, x + 0.1, 0, H, 0.015, 0.27, 'concreto', PILAR);
  }
  caja(X1 - 0.2, X1, 0, H, 0.015, 0.27, 'concreto', BLOQUE);
  // damp stains below the coping
  for (let i = 0; i < 22; i++) {
    const x = X0 + 0.3 + i * 0.78;
    const w = 0.18 + ((i * 7) % 5) * 0.07;
    const h = 0.12 + ((i * 11) % 6) * 0.07;
    pano('frente', x, x + w, H - h, H, ZF - 0.012, 'concreto', 0x81765f);
  }
  // damp base course
  pano('frente', X0, X1, 0, 0.14, ZF - 0.012, 'concreto', 0x857b69);

  // left return of the wall, up to the shed
  caja(X0, X0 + 0.2, 0, H, 0.24, 3.3, 'concreto', BLOQUE);
  caja(X0 - 0.03, X0 + 0.23, H, H + 0.08, 0.24, 3.2, 'concreto', REMATE);
  for (let j = 1; j < 16; j++) {
    pano('izq', 0.24, 3.2, j * curso - 0.008, j * curso + 0.008, X0 - 0.006, 'liso', JUNTA);
  }
  // right side, back and notch walls
  caja(21.3, 21.5, 0, H, 0.24, 8.55, 'concreto', BLOQUE);
  caja(21.27, 21.5, H, H + 0.08, 0.28, 8.55, 'concreto', REMATE);
  for (let i = 1; i < 3; i++) {
    const z = i * 2.85;
    caja(21.26, 21.5, 0, H + 0.02, z - 0.1, z + 0.1, 'concreto', PILAR);
  }
  caja(16.12, 21.5, 0, H, 8.37, 8.55, 'concreto', BLOQUE);
  caja(16.12, 21.5, H, H + 0.08, 8.34, 8.57, 'concreto', REMATE);
  caja(16.12, 16.3, 0, H, 4.9, 8.4, 'concreto', BLOQUE);
  caja(16.12, 16.33, H, H + 0.08, 4.9, 8.4, 'concreto', REMATE);

  // ---------- black mesh fence, left stretch ----------
  caja(0.02, X0, 0, 0.35, 0.05, 0.25, 'concreto', 0xb5b0a4);
  caja(0.02, 0.2, 0, 0.35, 0.25, 3.3, 'concreto', 0xb5b0a4);
  baranda('frente', 0.05, X0, 0.35, 0.15, { alto: 2.15, color: NEGRO, cada: 0.12 });
  baranda('izq', 0.15, 3.2, 0.35, 0.11, { alto: 2.15, color: NEGRO, cada: 0.14 });
  for (const x of [0.06, 1.35, 2.65, 3.88]) {
    caja(x, x + 0.1, 0.1, 2.6, 0.1, 0.2, 'metal', NEGRO);
  }
  for (const y of [0.42, 1.45, 2.45]) {
    caja(0.06, X0, y, y + 0.05, 0.13, 0.18, 'metal', NEGRO);
    caja(0.08, 0.13, y, y + 0.05, 0.15, 3.25, 'metal', NEGRO);
  }

  // ---------- dark brick shed with low gable roof ----------
  const sx0 = 0.12, sx1 = 9.3, sz0 = 3.2, sz1 = 8.35;
  const yE = 4.6, yR = 5.85, xr = 5.0;
  caja(sx0, sx1, 0, yE, sz0, sz1, 'ladrillo', OSCURO);
  const xm = (sx0 + xr) / 2, ym = (yE + yR) / 2;
  for (const z of [sz0, sz1]) {
    cuad([sx0, yE, z], [sx1, yE, z], [xr, yR, z], [xm, ym, z], 'ladrillo', OSCURO);
  }
  const rz0 = sz0 - 0.15, rz1 = sz1 + 0.08, rx0 = 0.02, rx1 = 9.4;
  const yl = yE + 0.02, yd = yE + 0.02, yt = yR + 0.06;
  cuad([rx0, yl, rz0], [xr, yt, rz0], [xr, yt, rz1], [rx0, yl, rz1], 'metal', TECHO);
  cuad([xr, yt, rz0], [rx1, yd, rz0], [rx1, yd, rz1], [xr, yt, rz1], 'metal', TECHO);
  // pale verge trims
  for (const z of [rz0, rz1]) {
    cuad([rx0, yl - 0.16, z], [xr, yt - 0.16, z], [xr, yt, z], [rx0, yl, z], 'liso', 0xd3d9dc);
    cuad([xr, yt - 0.16, z], [rx1, yd - 0.16, z], [rx1, yd, z], [xr, yt, z], 'liso', 0xd3d9dc);
  }
  // eaves gutters
  caja(rx0, sx0 + 0.02, yE - 0.12, yE + 0.02, rz0, rz1, 'metal', 0xc4cacc);
  caja(sx1 - 0.02, rx1, yE - 0.12, yE + 0.02, rz0, rz1, 'metal', 0xc4cacc);
  // roof sheet ribs
  for (let z = rz0 + 0.45; z < rz1; z += 0.6) {
    cuad([rx0, yl + 0.015, z], [xr, yt + 0.015, z], [xr, yt + 0.015, z + 0.05], [rx0, yl + 0.015, z + 0.05], 'metal', 0x8c9396);
    cuad([xr, yt + 0.015, z], [rx1, yd + 0.015, z], [rx1, yd + 0.015, z + 0.05], [xr, yt + 0.015, z + 0.05], 'metal', 0x8c9396);
  }
  // roof vents
  caja(1.9, 2.25, 4.9, 5.6, 4.6, 4.95, 'metal', 0x9b9384);
  caja(5.9, 6.25, 5.4, 6.2, 4.6, 4.95, 'metal', 0x9b9384);
  caja(5.84, 6.31, 6.2, 6.28, 4.54, 5.01, 'metal', 0x7f786c);
  // worn plaster patches on the front
  const parches = [[0.4, 0.9, 1.2, 2.5], [1.1, 1.9, 3.3, 3.7], [2.3, 2.7, 1.8, 2.9],
    [3.1, 3.9, 3.7, 4.0], [4.7, 5.5, 3.6, 4.2], [6.1, 6.5, 3.4, 4.1], [7.3, 8.3, 3.5, 3.8]];
  parches.forEach((q, i) => {
    pano('frente', q[0], q[1], q[2], q[3], sz0 - 0.012, 'concreto', i % 2 ? 0x5f554b : 0x6a6056);
  });
  // downpipe
  caja(7.0, 7.08, 0.05, 4.95, sz0 - 0.08, sz0 + 0.01, 'metal', 0x77736c);

  // ---------- white flat-roofed annex behind the wall ----------
  const ax0 = 9.3, ax1 = 16.12, az0 = 2.7, az1 = 5.02, aH = 4.75;
  caja(ax0, ax1, 0, aH, az0, az1, 'liso', BLANCO);
  techo(ax0 + 0.15, ax1 - 0.15, az0 + 0.15, az1 - 0.15, aH + 0.01, 'concreto', 0x9c9b96);
  caja(ax0, ax1, aH, aH + 0.2, az0, az0 + 0.14, 'liso', 0xf0f0ec);
  caja(ax0, ax1, aH, aH + 0.2, az1 - 0.14, az1, 'liso', 0xf0f0ec);
  caja(ax0, ax0 + 0.14, aH, aH + 0.2, az0 + 0.14, az1 - 0.14, 'liso', 0xf0f0ec);
  caja(ax1 - 0.14, ax1, aH, aH + 0.2, az0 + 0.14, az1 - 0.14, 'liso', 0xf0f0ec);
  // small upper windows seen above the wall
  rejilla(ax0 + 0.5, ax1 - 0.4, 3.55, 4.3, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, az0, { vidrio: 0x2b343b, marco: 0xcfd0cc, grosor: 0.06, nx: 2 });
  }, { margenX: 0.2, margenY: 0 });
  // yard-side glazing, screened from the street by the wall
  rejilla(ax0 + 0.5, ax1 - 1.7, 0.9, 2.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, az0, { vidrio: 0x34424b, marco: 0xb9bbb8, nx: 2, ny: 2 });
  }, { margenX: 0.12, margenY: 0 });
  caja(14.75, 15.7, 0.05, 2.3, az0 - 0.05, az0 + 0.02, 'metal', 0x5b6063);
  // side windows towards the right-hand yard
  ventana('der', 3.2, 4.4, 3.55, 4.3, ax1, { vidrio: 0x2b343b, marco: 0xcfd0cc, nx: 2 });
}
