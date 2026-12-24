export const medidas = { ancho: 10.8, fondo: 11.6, alto: 13.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa8694a, BRICK2 = 0x96593d, GREY = 0x53565c, DARK = 0x393b41, RED = 0x9c2b30;
  const CREAM = 0xdcd8cc, WHITE = 0xe9e9e6, GLASS = 0x4a5a68, FRAME = 0xc9cbca, BLACK = 0x1d1e21;
  const B = 11.5, R = 10.73;

  // ---------- main volumes ----------
  // recessed ground floor
  caja(0.3, 10.2, 0, 2.95, 0.6, 11.45, 'liso', 0x3a3734);
  // cream slab / soffit under the brick
  caja(0.3, 10.8, 2.95, 3.2, -0.04, B, 'liso', CREAM);
  caja(0, 0.3, 2.95, 3.2, -0.04, 0.25, 'liso', CREAM);
  // second floor brick block
  caja(0.3, R, 3.2, 6.8, 0, B, 'ladrillo', BRICK);
  caja(0, 0.3, 3.2, 6.8, 0, 0.25, 'ladrillo', BRICK);
  // floors 3 and 4, wall set back behind the pilasters
  caja(0.3, 10.55, 6.8, 10.85, 0.25, B, 'ladrillo', BRICK2);
  // grey party wall on the left
  caja(0.07, 0.3, 0, 10.85, 0.25, B, 'liso', GREY);

  // ---------- floors 3 and 4: pilasters, spandrels, windows ----------
  const wf = [];
  for (let i = 0; i < 6; i++) wf.push([0.85 + 1.75 * i, i === 5 ? 10.55 : 2.1 + 1.75 * i]);
  const ws = [[0.25, 1.35]];
  for (let i = 0; i < 5; i++) ws.push([1.9 + 1.95 * i, 3.3 + 1.95 * i]);

  caja(0, 0.85, 6.8, 10.85, 0, 0.25, 'ladrillo', BRICK);
  for (let i = 0; i < 5; i++) caja(wf[i][1], wf[i + 1][0], 6.8, 10.85, 0, 0.25, 'ladrillo', BRICK);
  for (let i = 0; i < 6; i++) {
    const z1 = i < 5 ? ws[i + 1][0] : B;
    caja(10.55, 10.8, 6.8, 10.85, ws[i][1], z1, 'ladrillo', BRICK);
  }
  const bands = [[6.8, 6.95], [8.5, 9.25], [10.75, 10.85]];
  for (const [y0, y1] of bands) {
    caja(0.85, 10.7, y0, y1, 0.1, 0.25, 'ladrillo', BRICK2);
    caja(10.55, 10.7, y0, y1, 0.25, 11.2, 'ladrillo', BRICK2);
  }
  // corbelled brick course under the upper windows
  for (let i = 0; i < 6; i++) {
    const e = i === 5 ? 10.76 : wf[i][1];
    caja(wf[i][0], e, 9.08, 9.25, 0.04, 0.1, 'ladrillo', BRICK);
    caja(10.7, 10.76, 9.08, 9.25, i === 0 ? 0.1 : ws[i][0], ws[i][1], 'ladrillo', BRICK);
  }
  for (const [y0, y1] of [[6.95, 8.45], [9.25, 10.75]]) {
    for (const [a, b] of wf) {
      caja(a, b, y0, y0 + 0.28, 0.13, 0.25, 'liso', WHITE);
      ventana('frente', a, b, y0 + 0.28, y1, 0.25, { vidrio: GLASS, marco: FRAME, grosor: 0.06, nx: 1, ny: 1 });
    }
    for (const [a, b] of ws) {
      caja(10.55, 10.67, y0, y0 + 0.28, a, b, 'liso', WHITE);
      ventana('der', a, b, y0 + 0.28, y1, 10.55, { vidrio: GLASS, marco: FRAME, grosor: 0.06, nx: 1, ny: 1 });
    }
    // small white corner block below the wrapping corner window
    caja(10.55, 10.67, y0, y0 + 0.28, 0.13, 0.25, 'liso', WHITE);
  }

  // ---------- second floor: billboards on the front ----------
  const Y0 = 4.05, Y1 = 5.9;
  const poster = (a, b, col) => {
    caja(a, b, Y0, Y1, -0.06, 0, 'metal', 0xb9b6ae);
    pano('frente', a + 0.05, b - 0.05, Y0 + 0.05, Y1 - 0.05, -0.07, 'liso', col);
  };
  const P = -0.085;
  // 1: dark brown whisky photograph
  poster(0.95, 4.35, 0x49332a);
  pano('frente', 1.0, 1.95, 4.75, 5.7, P, 'liso', 0x8a6a52);
  pano('frente', 1.15, 1.7, 5.0, 5.5, P - 0.01, 'liso', 0xc7a07a);
  pano('frente', 2.75, 3.35, 4.45, 5.25, P, 'liso', 0xb87a3c);
  pano('frente', 2.8, 3.3, 5.25, 5.6, P, 'liso', 0xcdb9a0);
  pano('frente', 3.5, 4.2, 4.2, 5.55, P, 'liso', 0x281c19);
  pano('frente', 1.0, 4.3, 4.1, 4.35, P, 'liso', 0x2c1f1b);
  aviso('frente', 1.2, 2.4, 4.4, 4.68, P - 0.01, 'BARTENDING', { fondo: 0x49332a, tinta: 0xffffff });
  // 2: light panel with a row of knives
  poster(4.6, 7.7, 0xcfcbc2);
  for (let i = 0; i < 6; i++) {
    const x = 4.95 + i * 0.44, h = 4.95 + (i % 2) * 0.1;
    cuad([x, h, P], [x + 0.2, h, P], [x + 0.17, 5.5, P], [x + 0.02, 5.72, P], 'liso', 0x8d9296);
    pano('frente', x + 0.03, x + 0.16, 4.25, h, P, 'liso', i % 3 === 1 ? 0x5a3524 : 0x2b2725);
  }
  // 3: brown panel with knives
  poster(7.95, 9.4, 0x6d584b);
  for (let i = 0; i < 4; i++) {
    const x = 8.15 + i * 0.3;
    cuad([x, 4.9, P], [x + 0.15, 4.9, P], [x + 0.13, 5.5, P], [x + 0.02, 5.7, P], 'liso', 0xb9b7b2);
    pano('frente', x + 0.02, x + 0.12, 4.3, 4.9, P, 'liso', 0x2c211c);
  }
  // 4: pale narrow poster and corner window
  poster(9.5, 10.12, 0xb5c4c2);
  pano('frente', 9.68, 9.94, 4.25, 5.1, P, 'liso', 0x9a6f45);
  pano('frente', 9.76, 9.86, 5.1, 5.45, P, 'liso', 0x554434);
  ventana('frente', 10.18, 10.68, Y0, Y1, 0, { vidrio: 0x35404a, marco: FRAME });

  // second floor glazing on the right side
  ventana('der', 0.12, 2.1, Y0, Y1, R, { vidrio: 0x35404a, marco: FRAME, nx: 2, ny: 1 });
  ventana('der', 2.6, 6.4, Y0, Y1, R, { vidrio: 0x35404a, marco: FRAME, nx: 3, ny: 1 });
  ventana('der', 6.9, 10.8, Y0, Y1, R, { vidrio: 0x35404a, marco: FRAME, nx: 3, ny: 1 });

  // ---------- ground floor, front ----------
  caja(0, 0.45, 0, 2.95, 0, 0.25, 'liso', CREAM);
  caja(0.3, 0.45, 0, 2.95, 0.25, 0.6, 'liso', CREAM);
  caja(3.75, 4.05, 0, 2.95, 0.15, 0.6, 'liso', CREAM);
  caja(10.2, 10.6, 0, 2.95, 0.1, 0.55, 'liso', 0x4a4440);
  caja(0.45, 10.2, 0, 0.2, 0.5, 0.6, 'concreto', 0x77736c);
  caja(0.45, 10.2, 2.7, 2.95, 0.48, 0.6, 'liso', BLACK);
  // main shop window
  ventana('frente', 0.5, 3.7, 0.2, 2.7, 0.6, { vidrio: 0x2f3a3f, marco: BLACK, nx: 3, ny: 1 });
  pano('frente', 0.85, 1.35, 2.25, 2.5, 0.52, 'liso', WHITE);
  // bottle display
  ventana('frente', 4.1, 5.5, 0.2, 2.7, 0.6, { vidrio: 0x57564d, marco: 0x8d8a82, nx: 2, ny: 5 });
  // food poster
  caja(5.6, 6.95, 0.2, 2.7, 0.5, 0.6, 'liso', BLACK);
  pano('frente', 5.68, 6.87, 0.3, 2.62, 0.485, 'liso', 0x26304a);
  aviso('frente', 5.75, 6.8, 2.0, 2.45, 0.475, 'ESPECIAL', { fondo: 0x26304a, tinta: 0xf3c13a });
  pano('frente', 5.85, 6.7, 1.42, 1.72, 0.475, 'liso', 0xd98a35);
  pano('frente', 5.8, 6.75, 1.2, 1.42, 0.475, 'liso', 0x7c3a20);
  pano('frente', 5.85, 6.7, 0.95, 1.2, 0.475, 'liso', 0xe0a04c);
  pano('frente', 5.8, 6.75, 0.45, 0.8, 0.475, 'liso', 0xc6502b);
  // entrance doors
  ventana('frente', 7.05, 8.45, 0.02, 2.7, 0.6, { vidrio: 0x2a3136, marco: 0x2a2a2c, saliente: 0.12, nx: 2, ny: 1 });
  caja(7.66, 7.7, 0.9, 1.5, 0.42, 0.5, 'metal', 0xc8c8c8);
  caja(7.8, 7.84, 0.9, 1.5, 0.42, 0.5, 'metal', 0xc8c8c8);
  caja(7.66, 7.84, 1.17, 1.23, 0.48, 0.6, 'metal', 0xc8c8c8);
  ventana('frente', 8.55, 10.15, 0.2, 2.7, 0.6, { vidrio: 0x39393a, marco: BLACK, nx: 2, ny: 1 });

  // ---------- ground floor, right side ----------
  ventana('der', 0.75, 3.2, 0.2, 2.7, 10.2, { vidrio: 0x3b3833, marco: BLACK, nx: 3, ny: 4 });
  ventana('der', 3.5, 5.9, 0.2, 2.7, 10.2, { vidrio: 0x3b3833, marco: BLACK, nx: 3, ny: 4 });
  caja(10.2, 10.4, 0, 2.95, 6.05, 7.1, 'liso', CREAM);
  ventana('der', 7.3, 10.9, 0.2, 2.7, 10.2, { vidrio: 0x3b3833, marco: BLACK, nx: 4, ny: 4 });
  for (const z of [3.2, 11.0]) caja(10.2, 10.6, 0, 2.95, z, z + 0.3, 'liso', 0x4a4440);

  // ---------- left party wall ----------
  for (const y of [3.2, 6.8]) caja(0.03, 0.07, y, y + 0.06, 0.25, B, 'liso', 0x44474c);
  for (let i = 0; i < 3; i++)
    ventana('izq', 7.2 + i * 1.3, 8.2 + i * 1.3, 9.1, 10.2, 0.07, { vidrio: 0x59636b, marco: 0x82868a, saliente: 0.05 });

  // ---------- back ----------
  for (const y of [4.1, 7.2, 9.4])
    for (let i = 0; i < 4; i++)
      ventana('fondo', 1.2 + i * 2.4, 2.7 + i * 2.4, y, y + 1.3, B, { vidrio: GLASS, marco: FRAME, nx: 2, ny: 1 });
  pano('fondo', 4.6, 5.7, 0, 2.2, 11.47, 'metal', 0x6d6f72);

  // ---------- dark parapet and roof ----------
  const T = 12.6, PB = 10.85;
  caja(0.04, 10.76, PB, T, 0, 0.25, 'liso', DARK);
  caja(0.04, 10.76, PB, T, 11.3, 11.55, 'liso', DARK);
  caja(0.04, 0.29, PB, T, 0.25, 11.3, 'liso', DARK);
  caja(10.51, 10.76, PB, T, 0.25, 11.3, 'liso', DARK);
  caja(0.29, 10.51, PB, 11.6, 0.25, 11.3, 'concreto', 0x85837d);
  // red line around the base of the parapet
  caja(0, 10.8, 10.95, 11.04, -0.05, 0, 'liso', RED);
  caja(10.76, 10.8, 10.95, 11.04, 0, 11.55, 'liso', RED);
  caja(0, 0.04, 10.95, 11.04, 0, 11.55, 'liso', RED);
  // metal coping
  caja(0.02, 10.78, T, T + 0.05, -0.03, 0.27, 'metal', 0x4b4d53);
  caja(0.02, 0.31, T, T + 0.05, 0.27, 11.57, 'metal', 0x4b4d53);
  caja(10.49, 10.78, T, T + 0.05, 0.27, 11.57, 'metal', 0x4b4d53);
  caja(0.31, 10.49, T, T + 0.05, 11.28, 11.57, 'metal', 0x4b4d53);
  // stair block at the rear left, and rooftop equipment
  caja(0.4, 3.4, 11.6, 13.05, 8, 11.2, 'liso', GREY);
  caja(0.35, 3.45, 13.05, 13.1, 7.95, 11.25, 'concreto', 0x6e6f70);
  pano('frente', 1.4, 2.3, 11.6, 12.95, 7.98, 'metal', 0x8a8c8e);
  caja(6.2, 7.6, 11.6, 12.4, 7.5, 8.5, 'metal', 0xa9acad);
  caja(8.2, 9.3, 11.6, 12.3, 7.5, 8.4, 'metal', 0x9da0a2);

  // ---------- signs ----------
  aviso('frente', 0.75, 4.95, 11.88, 12.45, -0.02, 'LA CUCHILLERIA', { fondo: DARK, tinta: 0xf4f4f2 });
  // knife logo: [x, bottom, top]
  const K = [
    [0.55, 11.42, 11.62], [0.72, 11.27, 11.72], [1.0, 11.27, 11.7], [1.5, 11.34, 11.68],
    [1.95, 11.32, 11.7], [2.1, 11.2, 11.72], [3.0, 11.18, 11.73], [3.8, 11.23, 11.75],
    [4.5, 11.38, 11.77], [4.95, 11.58, 11.79], [5.25, 11.79, 11.81]
  ];
  const kz = -0.04;
  for (let i = 0; i < K.length - 1; i++) {
    const a = K[i], b = K[i + 1];
    cuad([a[0], a[1], kz], [b[0], b[1], kz], [b[0], b[2], kz], [a[0], a[2], kz], 'liso', 0xf2f2ef);
  }
  for (const x of [0.85, 1.25, 1.65]) pano('frente', x, x + 0.1, 11.46, 11.56, -0.055, 'liso', DARK);
  cuad([1.97, 11.3, -0.055], [2.01, 11.3, -0.055], [2.01, 11.71, -0.055], [1.97, 11.71, -0.055], 'liso', DARK);

  // round Bartending emblem
  const cx = 6.2, cy = 11.8, r = 0.54, N = 20;
  for (let i = 0; i < N; i += 2) {
    const q = k => [cx + r * Math.cos(k * 2 * Math.PI / N), cy + r * Math.sin(k * 2 * Math.PI / N), kz];
    cuad([cx, cy, kz], q(i), q(i + 1), q(i + 2), 'liso', 0xf2f2ef);
  }
  const g = -0.055;
  cuad([cx - 0.24, cy + 0.32, g], [cx + 0.2, cy + 0.32, g], [cx + 0.03, cy + 0.04, g], [cx - 0.05, cy + 0.04, g], 'liso', 0x55575c);
  cuad([cx - 0.05, cy + 0.04, g], [cx + 0.03, cy + 0.04, g], [cx + 0.05, cy - 0.4, g], [cx - 0.01, cy - 0.4, g], 'liso', 0x55575c);
  cuad([cx - 0.02, cy - 0.08, g], [cx + 0.03, cy - 0.02, g], [cx + 0.26, cy - 0.2, g], [cx + 0.22, cy - 0.25, g], 'liso', 0x55575c);

  aviso('frente', 6.9, 10.55, 11.75, 12.35, -0.02, 'BARTENDING', { fondo: DARK, tinta: 0xf4f4f2 });
  aviso('frente', 7.9, 10.45, 11.25, 11.73, -0.02, 'COLOMBIA', { fondo: DARK, tinta: 0xf4f4f2 });
}
