export const medidas = { ancho: 9.0, fondo: 23.9, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe3e6ea, W2 = 0xd3d6d8, CAP = 0x77766a, IRON = 0x3d2925, DARK = 0x35201f;
  const GL = 0x59636d, WH = 0xe8e8e4, ROOF = 0x8d8b84, CON = 0x9b978d;
  const F = 0.1, G = 1.0; // upper facade plane, recessed ground floor plane

  // ---------- Main volumes ----------
  caja(3.1, 9, 3.1, 6.1, F, 12.6, 'concreto', W);
  caja(3.1, 4.33, 0, 3.1, G, 12.6, 'concreto', W);
  caja(5.45, 9, 0, 3.1, G, 12.6, 'concreto', W);
  caja(4.33, 5.45, 0, 3.1, 1.5, 12.6, 'liso', DARK);
  // garage wing
  caja(0.1, 3.1, 0, 3.6, 1.3, 6, 'concreto', W);
  caja(0.1, 3.1, 3.1, 3.7, 0.7, 1.5, 'liso', W);
  caja(0.1, 0.24, 0, 3.1, 0.75, 1.3, 'concreto', W2);
  // rear two-storey part of the left side
  caja(0.1, 3.1, 0, 6.1, 6, 12.6, 'concreto', W2);
  // rear wing
  caja(5.8, 9, 0, 5.9, 12.6, 18, 'concreto', W2);
  caja(5.8, 9, 0, 3.2, 18, 23.85, 'concreto', W2);

  // ---------- Roofs and copings ----------
  techo(3.1, 9, F, 12.6, 6.11, 'concreto', ROOF);
  techo(0.1, 3.1, 6, 12.6, 6.11, 'concreto', ROOF);
  techo(5.8, 9, 12.6, 18, 5.91, 'concreto', ROOF);
  techo(5.8, 9, 18, 23.85, 3.21, 'concreto', ROOF);
  caja(3.05, 9, 6.08, 6.2, 0.02, 0.25, 'concreto', CAP);
  caja(3.05, 3.22, 6.08, 6.2, 0.25, 6, 'concreto', CAP);
  caja(8.85, 9, 6.08, 6.2, 0.25, 12.6, 'concreto', CAP);
  caja(0.1, 3.22, 6.08, 6.2, 6, 6.15, 'concreto', CAP);
  caja(0.1, 0.25, 6.08, 6.2, 6.15, 12.6, 'concreto', CAP);
  caja(0.25, 8.85, 6.08, 6.2, 12.45, 12.6, 'concreto', CAP);
  caja(5.8, 9, 5.88, 6.0, 17.85, 18, 'concreto', CAP);
  caja(5.8, 9, 3.18, 3.3, 23.7, 23.85, 'concreto', CAP);

  // ---------- Clay tile roof over garage ----------
  const zA = 0.72, zB = 6, yA = 3.72, yB = 5.3, rows = 11, cols = 15;
  const tones = [0xa8674a, 0x945640, 0xb67a58, 0x855040, 0xa06048];
  cuad([0.1, 3.6, zA], [0.1, 3.6, zB], [0.1, yB, zB], [0.1, yA, zA], 'liso', W2);
  const cw = 3.0 / cols;
  for (let r = 0; r < rows; r++) {
    const z0 = zA + (zB - zA) * r / rows, z1 = zA + (zB - zA) * (r + 1) / rows;
    const y0 = yA + (yB - yA) * r / rows + 0.04, y1 = yA + (yB - yA) * (r + 1) / rows;
    for (let c = 0; c < cols; c++) {
      const a = 0.1 + c * cw, m = a + cw / 2, b = a + cw;
      const t = tones[(r * 3 + c * 7 + r * c) % 5];
      cuad([a, y0, z0], [m, y0 + 0.07, z0], [m, y1 + 0.07, z1], [a, y1, z1], 'liso', t);
      cuad([m, y0 + 0.07, z0], [b, y0, z0], [b, y1, z1], [m, y1 + 0.07, z1], 'liso', t);
    }
  }
  caja(0.1, 3.1, 3.66, 3.76, 0.7, 0.78, 'liso', 0x8a5540);

  // ---------- Upper front window ----------
  ventana('frente', 6.2, 8.2, 4.28, 5.64, F, {vidrio: GL, marco: WH, grosor: 0.06, nx: 1, ny: 1});
  pano('frente', 6.26, 8.14, 5.2, 5.58, F - 0.035, 'liso', 0xcfd3d4);
  for (const x of [7.03, 7.32]) caja(x - 0.03, x + 0.03, 4.3, 5.62, F - 0.07, F, 'metal', WH);
  for (let i = 1; i < 14; i++) {
    const x = 6.2 + i * 2 / 14;
    caja(x - 0.008, x + 0.008, 4.32, 5.2, F - 0.075, F - 0.055, 'metal', 0xc9ccd0);
  }
  for (const y of [4.6, 4.9, 5.2]) caja(6.24, 8.16, y - 0.01, y + 0.01, F - 0.075, F - 0.03, 'metal', 0xc9ccd0);
  caja(6.1, 8.3, 4.18, 4.28, F - 0.13, F, 'concreto', 0x85857f);

  // floodlights, vent, conduit and downpipe
  for (const x of [3.72, 8.35]) {
    caja(x - 0.03, x + 0.03, 5.9, 6.06, F - 0.12, F, 'metal', 0x55534e);
    caja(x - 0.14, x + 0.14, 5.82, 5.95, F - 0.24, F - 0.04, 'metal', 0x55534e);
  }
  caja(5.71, 5.8, 3.36, 3.45, F - 0.05, F, 'metal', 0x3a3530);
  caja(8.84, 8.89, 3.1, 6.08, F - 0.05, F, 'metal', 0xd4d7da);

  // ---------- Ground floor front ----------
  ventana('frente', 5.67, 8.74, 1.98, 3.0, G, {vidrio: 0x4e5550, marco: WH, grosor: 0.07});
  for (const x of [7.0, 7.38]) caja(x - 0.035, x + 0.035, 2.0, 2.98, G - 0.07, G, 'metal', WH);
  for (let i = 1; i < 22; i++) {
    const x = 5.67 + i * 3.07 / 22;
    caja(x - 0.008, x + 0.008, 2.03, 2.95, G - 0.075, G - 0.055, 'metal', 0xc6c7c0);
  }
  for (const y of [2.25, 2.5, 2.75]) caja(5.7, 8.7, y - 0.01, y + 0.01, G - 0.075, G - 0.03, 'metal', 0xc6c7c0);
  caja(5.6, 8.8, 1.9, 1.98, G - 0.1, G, 'concreto', W2);

  // entrance door with glazed transom
  caja(4.42, 5.36, 0.5, 2.6, 1.44, 1.5, 'liso', 0x3f2824);
  for (const y of [0.65, 1.3, 1.95]) caja(4.55, 5.23, y, y + 0.5, 1.41, 1.44, 'liso', 0x4b302a);
  caja(5.2, 5.25, 1.45, 1.6, 1.37, 1.44, 'metal', 0xb09a60);
  ventana('frente', 4.4, 5.38, 2.65, 3.05, 1.5, {vidrio: 0x59645f, marco: 0x3f2824, grosor: 0.05, nx: 3});

  // garage door: maroon panels
  caja(0.24, 2.95, 0.4, 3.1, 1.22, 1.3, 'liso', DARK);
  ventana('frente', 0.35, 2.85, 2.8, 3.05, 1.22, {vidrio: 0x353a3b, marco: 0x442827, grosor: 0.04, nx: 6});
  rejilla(0.3, 2.9, 0.55, 2.75, 8, 5, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 1.18, 1.22, 'liso', 0x4a2828);
  }, {margenX: 0.03, margenY: 0.03});

  // ---------- Porch, steps, driveway ----------
  caja(3.1, 5.5, 0, 0.5, 0.1, 1.5, 'liso', 0x855548);
  caja(4.2, 5.5, 0, 0.33, -0.25, 0.1, 'liso', 0x855548);
  caja(4.2, 5.5, 0, 0.16, -0.6, -0.25, 'liso', 0x855548);
  inclinado(0.24, 3.1, 0.03, -1.15, 0.5, 1.3, 'liso', 0x8b5a4c);
  for (const x of [0.24, 3.1]) {
    cuad([x, 0, -1.15], [x, 0, 1.3], [x, 0.5, 1.3], [x, 0.03, -1.15], 'concreto', CON);
  }

  // ---------- Brick planter ----------
  caja(5.5, 9, 0, 0.75, -1.35, 1.0, 'ladrillo', 0x9a5141);
  caja(5.46, 9, 0.75, 0.83, -1.4, -1.15, 'concreto', 0xa89b88);
  techo(5.5, 9, -1.15, 1.0, 0.77, 'liso', 0x5d6b3c);

  // ---------- Iron fence ----------
  const zf = -1.25;
  const post = (x, y0, y1) => caja(x - 0.035, x + 0.035, y0, y1, zf - 0.035, zf + 0.035, 'metal', IRON);
  const rail = (a, b, y) => caja(a, b, y - 0.02, y + 0.02, zf - 0.02, zf + 0.02, 'metal', IRON);
  const tramo = (a, b, y0, y1, rise, n) => {
    const top = t => y1 + rise * Math.sin(Math.PI * t);
    rail(a, b, y0 + 0.08);
    rail(a, b, y1);
    for (let i = 1; i < n; i++) {
      const t = i / n, x = a + (b - a) * t;
      caja(x - 0.01, x + 0.01, y0 + 0.06, top(t) + (rise ? 0 : 0.12), zf - 0.01, zf + 0.01, 'metal', IRON);
    }
    if (rise) {
      for (let i = 0; i < 12; i++) {
        const t0 = i / 12, t1 = (i + 1) / 12;
        const xa = a + (b - a) * t0, xb = a + (b - a) * t1;
        cuad([xa, top(t0) - 0.02, zf], [xb, top(t1) - 0.02, zf], [xb, top(t1) + 0.025, zf], [xa, top(t0) + 0.025, zf], 'metal', IRON);
      }
    }
  };
  for (const x of [0.14, 2.05, 3.95, 5.42]) post(x, 0, 2.3);
  for (const x of [6.35, 8.05, 8.95]) post(x, 0.8, 2.3);
  tramo(0.14, 2.05, 0.03, 2.05, 0.22, 14);
  tramo(2.05, 3.95, 0.03, 2.05, 0.22, 14);
  tramo(3.95, 5.42, 0.03, 2.05, 0.25, 11);
  rail(0.14, 5.42, 0.85);
  tramo(5.42, 6.35, 0.83, 2.05, 0, 7);
  tramo(6.35, 8.05, 0.83, 2.05, 0.2, 13);
  tramo(8.05, 8.95, 0.83, 2.05, 0, 7);
  baranda('der', -1.25, 1.0, 0.77, 8.95, {alto: 1.3, color: IRON, cada: 0.14});
  caja(0.1, 0.2, 0, 0.3, -1.25, 0.78, 'concreto', CON);
  baranda('izq', -1.25, 0.75, 0.3, 0.15, {alto: 1.75, color: IRON, cada: 0.14});

  // garden lantern
  caja(3.37, 3.43, 0.5, 2.35, 0.3, 0.36, 'metal', 0x25231f);
  caja(3.3, 3.5, 2.35, 2.62, 0.23, 0.43, 'vidrio', 0xb9b59c);
  caja(3.27, 3.53, 2.62, 2.67, 0.2, 0.46, 'metal', 0x25231f);
  caja(3.36, 3.44, 2.67, 2.78, 0.29, 0.37, 'metal', 0x25231f);

  // ---------- Left side window above tile roof ----------
  ventana('izq', 1.5, 3.0, 4.6, 5.75, 3.1, {vidrio: GL, marco: WH, nx: 3});
  caja(3.0, 3.1, 4.52, 4.6, 1.42, 3.08, 'concreto', 0x85857f);

  // ---------- Rear elevations ----------
  ventana('fondo', 0.8, 2.6, 4.2, 5.5, 12.6, {vidrio: GL, marco: WH, nx: 3});
  ventana('fondo', 3.4, 5.2, 4.2, 5.5, 12.6, {vidrio: GL, marco: WH, nx: 3});
  ventana('fondo', 0.8, 2.8, 0.9, 2.5, 12.6, {vidrio: GL, marco: WH, nx: 3});
  ventana('fondo', 3.6, 5.2, 0.1, 2.5, 12.6, {vidrio: GL, marco: WH, nx: 2});
  ventana('izq', 14, 15.6, 4.1, 5.3, 5.8, {vidrio: GL, marco: WH, nx: 3});
  ventana('izq', 14, 15.6, 1.0, 2.4, 5.8, {vidrio: GL, marco: WH, nx: 3});
  ventana('izq', 19.5, 21.3, 1.0, 2.4, 5.8, {vidrio: GL, marco: WH, nx: 3});
  caja(5.75, 5.8, 0, 2.15, 16.6, 17.5, 'liso', 0x4b302a);
  ventana('fondo', 6.6, 8.2, 4.1, 5.3, 18, {vidrio: GL, marco: WH, nx: 3});

  // ---------- Rooftop water tank and antenna ----------
  const cx = 7.6, cz = 1.9, N = 16;
  caja(7.2, 8.0, 6.1, 6.25, 1.5, 2.3, 'concreto', CON);
  const anillo = (r, y0, y1, col) => {
    for (let i = 0; i < N; i++) {
      const a = 2 * Math.PI * i / N, b = 2 * Math.PI * (i + 1) / N;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'concreto', col);
    }
  };
  const tapa = (r, y, col) => {
    for (let i = 0; i < N; i += 2) {
      const p = k => [cx + r * Math.cos(2 * Math.PI * k / N), y, cz + r * Math.sin(2 * Math.PI * k / N)];
      cuad([cx, y, cz], p(i), p(i + 1), p(i + 2), 'concreto', col);
    }
  };
  anillo(0.4, 6.25, 6.95, 0x9d9a8e);
  anillo(0.44, 6.93, 7.02, 0x88857a);
  tapa(0.44, 7.02, 0xa5a297);
  tapa(0.44, 6.93, 0x88857a);
  caja(8.28, 8.31, 6.1, 7.38, 1.9, 1.93, 'metal', 0x77777a);
  caja(8.05, 8.54, 7.2, 7.22, 1.9, 1.93, 'metal', 0x77777a);
  caja(8.13, 8.46, 7.02, 7.04, 1.9, 1.93, 'metal', 0x77777a);
}
