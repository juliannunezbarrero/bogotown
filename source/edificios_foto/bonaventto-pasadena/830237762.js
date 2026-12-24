export const medidas = { ancho: 9.0, fondo: 20.1, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x74402f, BRICK_D = 0x5c3127, BLUE = 0x1d4ea6, BLUE_D = 0x173f88, BLUE_L = 0x2c62bd;
  const RED = 0x9c4330, RED_D = 0x7f3426, WHITE = 0xd9d8d2, PLASTER = 0xb9b4a8, GREY = 0x8b8983;
  const GLASS = 0x8b8678, GLASS_D = 0x4a4c4a, FRAME = 0x3a2c25;
  const F = 5.0;      // house facade plane
  const R = 8.9;      // right end
  const B = 13.5;     // back of the main volume

  // ---------- main volumes ----------
  caja(0, R, 0, 5.6, F + 0.15, B, 'liso', PLASTER);
  caja(0, R, 0, 5.3, F, F + 0.15, 'ladrillo', BRICK);
  caja(0, 4.65, 0, 5.2, B, 19.9, 'liso', PLASTER);

  // main roof and parapets
  techo(0.15, R - 0.15, F + 0.1, B - 0.15, 5.62, 'concreto', GREY);
  caja(0, 0.15, 5.6, 5.9, F, B, 'liso', PLASTER);
  caja(R - 0.15, R, 5.6, 5.9, F, B, 'liso', PLASTER);
  caja(0, R, 5.6, 5.9, B - 0.15, B, 'liso', PLASTER);
  // rear wing roof
  techo(0.12, 4.53, B, 19.78, 5.22, 'concreto', GREY);
  caja(0, 0.12, 5.2, 5.4, B, 19.9, 'liso', PLASTER);
  caja(4.53, 4.65, 5.2, 5.4, B, 19.9, 'liso', PLASTER);
  caja(0, 4.65, 5.2, 5.4, 19.78, 19.9, 'liso', PLASTER);

  // ---------- blue fascia ----------
  caja(0, R, 5.2, 5.88, F - 0.4, F + 0.15, 'liso', BLUE);
  caja(0, R, 5.88, 5.97, F - 0.45, F + 0.15, 'liso', BLUE_L);
  for (let i = 1; i < 8; i++) {
    const x = i * R / 8;
    pano('frente', x - 0.012, x + 0.012, 5.2, 5.88, F - 0.41, 'liso', BLUE_D);
  }
  // blue band between storeys
  caja(0, R, 2.76, 3.04, F - 0.28, F, 'liso', BLUE);
  caja(0, R, 3.04, 3.09, F - 0.31, F, 'liso', BLUE_L);

  // ---------- upper floor windows: narrow / wide / narrow ----------
  const triple = (a, b, y0, y1, n, vid) => {
    const o = { vidrio: vid, marco: FRAME, grosor: 0.05, saliente: 0.05 };
    ventana('frente', a, a + n, y0, y1, F, o);
    ventana('frente', a + n, b - n, y0, y1, F, o);
    ventana('frente', b - n, b, y0, y1, F, o);
  };
  triple(0.35, 2.9, 3.62, 5.15, 0.6, GLASS);
  triple(5.05, 8.6, 3.62, 5.15, 0.72, GLASS);
  for (const [a, b] of [[0.35, 2.9], [5.05, 8.6]]) {
    caja(a - 0.08, b + 0.08, 3.5, 3.62, F - 0.12, F, 'ladrillo', BRICK_D);
    caja(a - 0.07, a, 3.62, 5.2, F - 0.08, F, 'ladrillo', BRICK_D);
    caja(b, b + 0.07, 3.62, 5.2, F - 0.08, F, 'ladrillo', BRICK_D);
  }
  // brick course shadow lines
  for (let i = 0; i < 9; i++) {
    const y = 3.66 + i * 0.17;
    pano('frente', 3.0, 4.95, y, y + 0.015, F - 0.01, 'liso', BRICK_D);
  }

  // ---------- ground floor ----------
  // panelled garage door
  caja(0.15, 1.85, 0, 2.3, F - 0.05, F, 'liso', RED_D);
  rejilla(0.2, 1.8, 0.1, 2.25, 4, 3, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, F - 0.08, F - 0.05, 'liso', RED);
  }, { margenX: 0.05, margenY: 0.05 });
  // blue pier
  caja(1.95, 2.4, 0, 2.76, F - 0.25, F, 'liso', BLUE_D);
  // entrance door between two ladder-like glazed strips
  caja(2.95, 3.8, 0, 2.2, F - 0.06, F, 'liso', 0x6b2f22);
  caja(3.66, 3.71, 0.95, 1.15, F - 0.1, F - 0.06, 'metal', 0xb8a878);
  ventana('frente', 2.6, 2.9, 0.15, 2.3, F, { vidrio: 0x9aa39f, marco: WHITE, grosor: 0.05, nx: 1, ny: 8 });
  ventana('frente', 3.85, 4.15, 0.15, 2.3, F, { vidrio: 0x9aa39f, marco: WHITE, grosor: 0.05, nx: 1, ny: 8 });
  // wide living-room window
  ventana('frente', 4.85, 8.65, 1.05, 2.66, F, { vidrio: GLASS_D, marco: FRAME, grosor: 0.07, nx: 5, ny: 1 });
  caja(4.77, 8.73, 0.93, 1.05, F - 0.12, F, 'ladrillo', BRICK_D);

  // ---------- forecourt ----------
  caja(0, 4.45, 0, 0.06, 0.02, F, 'concreto', 0xa39b8d);
  for (let i = 1; i < 4; i++) techo(0.1, 4.3, i * 1.25 - 0.05, i * 1.25 + 0.05, 0.07, 'liso', 0x9a5a48);
  for (let i = 1; i < 3; i++) techo(i * 1.48 - 0.05, i * 1.48 + 0.05, 0.1, F - 0.1, 0.072, 'liso', 0x9a5a48);
  caja(4.45, R, 0, 0.5, 3.6, F, 'concreto', 0x8f8a7e);

  // ---------- white retaining wall ----------
  caja(4.3, 4.48, 0, 0.85, 0.12, 3.6, 'concreto', WHITE);
  caja(4.3, R, 0, 0.95, 3.52, 3.7, 'concreto', WHITE);
  // meter boxes and weathered base
  caja(5.5, 5.95, 0.3, 0.8, 3.505, 3.52, 'metal', 0x9b9a86);
  caja(6.15, 6.5, 0.4, 0.78, 3.505, 3.52, 'metal', 0xb4b3a5);
  pano('frente', 4.5, R, 0, 0.16, 3.515, 'concreto', 0x77736a);

  // ---------- red street fence ----------
  const post = (x0, x1, z0, z1, y0, y1) => caja(x0, x1, y0, y1, z0, z1, 'metal', RED);
  post(0, 0.1, 0.02, 0.12, 0, 2.3);
  post(2.5, 2.64, 0, 0.14, 0, 2.3);
  post(4.34, 4.48, 0, 0.14, 0, 2.35);
  const tramo = (a, b) => {
    caja(a, b, 2.16, 2.26, 0.03, 0.11, 'metal', RED);
    caja(a, b, 0.42, 0.49, 0.03, 0.11, 'metal', RED);
    caja(a, b, 0.06, 0.13, 0.03, 0.11, 'metal', RED);
    caja(a, b, 0.13, 0.42, 0.055, 0.085, 'metal', RED_D);
    const np = Math.max(2, Math.round((b - a) / 0.4));
    for (let i = 1; i < np; i++) {
      const x = a + (b - a) * i / np;
      caja(x - 0.015, x + 0.015, 0.13, 0.42, 0.035, 0.055, 'metal', RED);
    }
    const n = Math.round((b - a) / 0.135);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.019, x + 0.019, 0.49, 2.16, 0.05, 0.09, 'metal', RED);
    }
  };
  tramo(0.1, 2.5);
  tramo(2.64, 3.45);
  post(3.45, 3.53, 0.02, 0.12, 0, 2.26);
  tramo(3.53, 4.34);
  // letter box on the gate
  caja(2.68, 2.98, 1.12, 1.42, 0.01, 0.16, 'metal', RED_D);

  // side return, on the white wall
  caja(4.35, 4.43, 2.16, 2.26, 0.14, 3.65, 'metal', RED);
  caja(4.35, 4.43, 0.85, 0.94, 0.14, 3.65, 'metal', RED);
  for (let i = 1; i < 25; i++) {
    const z = 0.14 + i * 0.139;
    caja(4.37, 4.41, 0.94, 2.16, z - 0.019, z + 0.019, 'metal', RED);
  }
  // right-hand stretch, up to the brick neighbour
  post(4.34, 4.46, 3.55, 3.67, 0.85, 2.35);
  post(R - 0.1, R, 3.55, 3.67, 0.95, 2.35);
  caja(4.46, R - 0.1, 2.2, 2.3, 3.57, 3.65, 'metal', RED);
  caja(4.46, R - 0.1, 0.95, 1.04, 3.57, 3.65, 'metal', RED);
  for (let i = 1; i < 32; i++) {
    const x = 4.46 + i * (R - 4.56) / 32;
    caja(x - 0.019, x + 0.019, 1.04, 2.2, 3.59, 3.63, 'metal', RED);
  }

  // ---------- white corrugated carport roof ----------
  const y0 = 2.37, y1 = 2.72, ondas = 22, w = 4.4 / ondas;
  for (let i = 0; i < ondas; i++) {
    const a = i * w, m = a + w / 2, b = a + w;
    cuad([a, y0, 0.02], [m, y0 + 0.05, 0.02], [m, y1 + 0.05, F], [a, y1, F], 'metal', 0xe2e2dc);
    cuad([m, y0 + 0.05, 0.02], [b, y0, 0.02], [b, y1, F], [m, y1 + 0.05, F], 'metal', 0xc4c5c0);
  }
  caja(0, 4.48, 2.26, 2.38, 0.04, 0.12, 'metal', RED_D);
  caja(0, 4.4, 2.6, 2.71, F - 0.1, F, 'metal', RED_D);
  for (const x of [0.02, 2.17, 4.32]) {
    cuad([x, 2.27, 0.05], [x, 2.38, 0.05], [x, 2.72, F], [x, 2.61, F], 'metal', RED_D);
    cuad([x + 0.06, 2.27, 0.05], [x + 0.06, 2.38, 0.05], [x + 0.06, 2.72, F], [x + 0.06, 2.61, F], 'metal', RED_D);
    cuad([x, 2.27, 0.05], [x + 0.06, 2.27, 0.05], [x + 0.06, 2.61, F], [x, 2.61, F], 'metal', RED_D);
  }

  // ---------- roof water tank ----------
  const cx = 5.9, cz = 7.4, r = 0.55, N = 12;
  caja(cx - 0.5, cx + 0.5, 5.6, 5.75, cz - 0.5, cz + 0.5, 'concreto', GREY);
  for (let i = 0; i < N; i++) {
    const t0 = i * 2 * Math.PI / N, t1 = (i + 1) * 2 * Math.PI / N;
    const xa = cx + r * Math.cos(t0), za = cz + r * Math.sin(t0);
    const xb = cx + r * Math.cos(t1), zb = cz + r * Math.sin(t1);
    cuad([xa, 5.7, za], [xb, 5.7, zb], [xb, 6.3, zb], [xa, 6.3, za], 'liso', 0x55585a);
    cuad([xa, 6.3, za], [xb, 6.3, zb], [cx, 6.45, cz], [cx, 6.45, cz], 'liso', 0x6a6d6e);
  }

  // ---------- back and courtyard windows (inferred) ----------
  const ob = { vidrio: GLASS_D, marco: FRAME, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1 };
  ventana('fondo', 5.3, 8.3, 3.65, 5.0, B, ob);
  ventana('fondo', 5.3, 8.3, 0.1, 2.35, B, ob);
  ventana('fondo', 0.9, 3.7, 3.55, 4.8, 19.9, ob);
  ventana('fondo', 0.9, 3.7, 0.9, 2.3, 19.9, ob);
  for (const z of [14.4, 17.2]) {
    ventana('der', z, z + 1.8, 3.55, 4.8, 4.65, { vidrio: GLASS_D, marco: FRAME, saliente: 0.04, nx: 2, ny: 1 });
    ventana('der', z, z + 1.8, 0.9, 2.3, 4.65, { vidrio: GLASS_D, marco: FRAME, saliente: 0.04, nx: 2, ny: 1 });
  }
}
