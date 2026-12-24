export const medidas = { ancho: 10.1, fondo: 16.3, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const A = 10.1, W = 1.2, F = -1.35, B = 13.0, L = 16.3;
  const TEAL = 0x4dbfae, NEGRO = 0x1f1f22, GRIS = 0xa9a59b, MARCO = 0x4b4b48;
  const VERDE = 0x3f9a45, LIMA = 0x9cc93f, OSC = 0x1f5f4c, MORADO = 0x6b3f8c, ROSA = 0xd58aa6, NARANJA = 0xe9a02f, PIEDRA = 0x66788a;

  // ---------- Massing ----------
  caja(0, A, 3.1, 5.9, W, B, 'liso', GRIS);            // upper storey
  caja(0, A, 0, 3.1, W + 1.2, B, 'liso', GRIS);        // ground storey core
  caja(0, A, 0, 3.2, B, L, 'concreto', 0x9d988d);      // low rear volume
  caja(0, A, 5.9, 6.55, W, W + 0.2, 'liso', TEAL);     // front parapet
  caja(0, 0.15, 5.9, 6.4, W + 0.2, B, 'liso', GRIS);
  caja(A - 0.15, A, 5.9, 6.4, W + 0.2, B, 'liso', GRIS);
  caja(0.15, A - 0.15, 5.9, 6.05, B - 0.15, B, 'liso', GRIS);
  caja(0, A, 6.55, 6.6, W, W + 0.24, 'liso', 0x3fa596);

  // Main roof: low pitched sheets behind the parapet
  for (let i = 0; i < 14; i++) {
    const x0 = 0.15 + i * 0.7, x1 = x0 + 0.7;
    inclinado(x0, x1, 6.3, W + 0.2, 5.95, B - 0.15, 'metal', i % 3 === 1 ? 0x97948c : 0xa8a59d);
  }
  techo(0.1, A - 0.1, B + 0.1, L - 0.1, 3.22, 'concreto', 0x8a867d);
  caja(0, 0.15, 3.2, 3.5, B, L, 'concreto', 0x9d988d);
  caja(A - 0.15, A, 3.2, 3.5, B, L, 'concreto', 0x9d988d);
  caja(0.15, A - 0.15, 3.2, 3.5, L - 0.15, L, 'concreto', 0x9d988d);

  // ---------- Ground floor piers and recesses ----------
  const pier = (a, b, c) => caja(a, b, 0, 3.1, W, W + 1.2, 'liso', c);
  pier(0, 0.35, 0x3d8650);
  pier(2.62, 2.75, 0xb99a3c);
  pier(4.2, 5.0, 0x3f8d5a);
  pier(6.7, 8.0, 0xd9a583);
  pier(9.95, A, 0xe5e0d6);
  caja(0.35, 2.62, 2.75, 3.1, W, W + 0.2, 'liso', 0x35784a);
  caja(2.75, 4.2, 2.75, 3.1, W, W + 0.2, 'liso', 0x35784a);
  caja(5.0, 6.7, 2.6, 3.1, W, W + 0.2, 'liso', 0x2c2a2a);
  caja(8.0, 9.95, 2.85, 3.1, W, W + 0.2, 'liso', 0xe5e0d6);
  // restaurant opening
  pano('frente', 0.35, 2.62, 0, 3.1, W + 1.17, 'liso', 0x2b1d18);
  caja(0.45, 1.5, 1.7, 2.6, W + 1.05, W + 1.2, 'liso', 0x4a2f20);
  ventana('frente', 1.65, 2.5, 0.05, 2.5, W + 1.16, { vidrio: 0x2d3436, marco: 0x3b2a20, nx: 1, ny: 2 });
  // second bay, glazed
  caja(2.75, 4.2, 0, 0.7, W + 0.1, W + 0.25, 'liso', 0x3f8d5a);
  caja(2.75, 4.2, 0.7, 2.75, W + 0.15, W + 0.25, 'liso', 0x2a2a2a);
  ventana('frente', 2.8, 4.15, 0.72, 2.72, W + 0.15, { vidrio: 0x3a4648, marco: NEGRO, nx: 3, ny: 2 });
  // dark slatted door
  caja(5.0, 6.7, 0, 2.6, W + 0.15, W + 0.3, 'liso', 0x19191b);
  for (let i = 0; i < 12; i++) caja(5.05, 6.65, 0.12 + i * 0.205, 0.2 + i * 0.205, W + 0.1, W + 0.15, 'metal', 0x303034);
  caja(5.82, 5.88, 0, 2.6, W + 0.07, W + 0.15, 'metal', NEGRO);
  // cafe
  pano('frente', 8.0, 9.95, 0, 3.1, W + 1.17, 'liso', 0xe8e2d8);
  pano('frente', 8.0, 9.95, 0, 1.35, W + 1.14, 'liso', 0xd8935f);
  caja(8.0, 8.1, 0, 2.85, W + 0.02, W + 0.14, 'liso', 0x7a4c2c);
  aviso('frente', 8.2, 9.8, 1.7, 2.3, W + 1.13, 'CRISÁLIDAS', { fondo: 0xe8e2d8, tinta: 0x5b3b2c });
  aviso('frente', 8.6, 9.4, 1.42, 1.7, W + 1.13, 'café', { fondo: 0xe8e2d8, tinta: 0x5b3b2c });
  // planter
  caja(6.8, 7.9, 0, 0.75, W - 0.45, W, 'concreto', 0x9a978f);
  caja(6.9, 7.8, 0.75, 1.75, W - 0.38, W, 'liso', 0x35522f);

  // ---------- Mural base ----------
  const z = n => W - 0.008 * n;
  pano('frente', 0, A, 3.1, 4.05, z(1), 'liso', OSC);
  pano('frente', 0, A, 4.05, 5.45, z(1), 'liso', 0x3a8b6a);
  pano('frente', 0, A, 5.45, 6.55, z(1), 'liso', TEAL);

  const lim = (v, a, b) => Math.max(a, Math.min(b, v));
  const hoja = (x, y, len, ang, an, color, n, y0, y1, x0 = 0.02, x1 = A - 0.02) => {
    const c = Math.cos(ang), s = Math.sin(ang);
    const P = (u, v) => [lim(x + u * c - v * s, x0, x1), lim(y + u * s + v * c, y0, y1), z(n)];
    cuad(P(0, 0), P(len * 0.45, an / 2), P(len, 0), P(len * 0.45, -an / 2), 'liso', color);
  };
  const mata = (x, y, len, k, color, n, y0, y1, x0, x1) => {
    for (let i = 0; i < k; i++) {
      hoja(x, y, len, 0.2 + (Math.PI - 0.4) * i / (k - 1), len * 0.3, color, n, y0, y1, x0, x1);
    }
  };
  const cols = [VERDE, LIMA, NARANJA, 0x2f8f78, ROSA, LIMA, VERDE, MORADO];

  // Foliage along the bottom of the parapet band
  for (let i = 0; i < 27; i++) {
    const x = 0.9 + i * 0.345;
    const h = x > 6.2 ? 0.62 : 0.36;
    hoja(x, 5.45, h + 0.08 * (i % 3), 1.57 + ((i * 5) % 7 - 3) * 0.24, 0.2, cols[(i * 3) % 8], 2 + i % 2, 5.45, 6.5);
  }
  mata(6.55, 5.6, 0.75, 6, NARANJA, 3, 5.45, 6.5);
  mata(8.25, 5.5, 0.8, 5, LIMA, 3, 5.45, 6.5);
  mata(9.65, 5.5, 0.7, 5, VERDE, 3, 5.45, 6.5);

  // Stone figures
  const figura = (x0, x1, y0, y1) => {
    const w = x1 - x0, h = y1 - y0, m = (x0 + x1) / 2;
    const p = (a, b, c, d, n, col) => pano('frente', x0 + a * w, x0 + b * w, y0 + c * h, y0 + d * h, z(n), 'liso', col);
    p(0.05, 0.95, 0, 0.8, 4, PIEDRA);
    cuad([x0 + 0.05 * w, y0 + 0.8 * h, z(4)], [x0 + 0.95 * w, y0 + 0.8 * h, z(4)], [m + 0.28 * w, y1, z(4)], [m - 0.28 * w, y1, z(4)], 'liso', 0x7b8d9c);
    p(0.15, 0.43, 0.55, 0.72, 5, 0x2f3b48);
    p(0.57, 0.85, 0.55, 0.72, 5, 0x2f3b48);
    p(0.22, 0.36, 0.6, 0.67, 6, 0xb4c2cb);
    p(0.64, 0.78, 0.6, 0.67, 6, 0xb4c2cb);
    p(0.38, 0.62, 0.36, 0.54, 5, 0x93a4b1);
    p(0.2, 0.8, 0.14, 0.29, 5, 0x2f3b48);
    for (let i = 0; i < 4; i++) p(0.25 + i * 0.14, 0.34 + i * 0.14, 0.17, 0.26, 6, 0xb4c2cb);
  };
  figura(0.15, 0.95, 5.47, 6.3);
  figura(7.05, 8.05, 5.5, 6.4);
  figura(8.45, 9.55, 5.5, 6.45);

  // Lower band: foliage
  for (let i = 0; i < 20; i++) {
    const x = 3.75 + i * 0.325;
    hoja(x, 3.2, 0.62 + 0.1 * (i % 3), 1.57 + ((i * 4) % 7 - 3) * 0.25, 0.26, cols[(i * 5) % 8], 2 + i % 2, 3.12, 4.03);
  }
  mata(4.3, 3.25, 0.75, 6, MORADO, 4, 3.12, 4.03);
  mata(5.5, 3.3, 0.7, 7, LIMA, 4, 3.12, 4.03);
  mata(7.1, 3.25, 0.65, 6, ROSA, 4, 3.12, 4.03);
  mata(8.1, 3.3, 0.75, 7, LIMA, 4, 3.12, 4.03);
  mata(9.65, 3.25, 0.8, 6, MORADO, 4, 3.12, 4.03);
  mata(0.25, 3.2, 0.8, 5, NARANJA, 3, 3.12, 4.03);
  hoja(0.6, 3.25, 0.7, 2.0, 0.25, ROSA, 4, 3.12, 4.03);

  // Jaguar eyes
  pano('frente', 0.7, 3.6, 3.14, 3.98, z(4), 'liso', 0xd9a441);
  cuad([1.75, 3.98, z(5)], [2.5, 3.98, z(5)], [2.4, 3.14, z(5)], [1.85, 3.14, z(5)], 'liso', 0xe6bd62);
  for (let j = 0; j < 5; j++) for (let i = 0; i < 17; i++) {
    const x = 0.8 + i * 0.165 + (j % 2) * 0.07, y = 3.22 + j * 0.165;
    const r = 0.035 + 0.012 * ((i * 3 + j * 5) % 3);
    cuad([x - r, y, z(6)], [x, y - r * 0.8, z(6)], [x + r * 1.1, y + 0.01, z(6)], [x, y + r, z(6)], 'liso', 0x2a1c14);
  }
  const lente = (x, y, a, b, n, c) => {
    cuad([x - a, y, z(n)], [x - a * 0.45, y - b, z(n)], [x + a * 0.45, y - b, z(n)], [x + a, y, z(n)], 'liso', c);
    cuad([x - a, y, z(n)], [x - a * 0.45, y + b, z(n)], [x + a * 0.45, y + b, z(n)], [x + a, y, z(n)], 'liso', c);
  };
  for (const x of [1.15, 3.1]) {
    lente(x, 3.53, 0.46, 0.29, 7, 0x17120f);
    lente(x, 3.54, 0.36, 0.2, 8, 0x49b9b4);
    lente(x, 3.55, 0.17, 0.17, 9, 0x9fe0c8);
    lente(x, 3.55, 0.07, 0.1, 10, 0x0c0c0c);
  }

  // Painted piers between the windows
  const franja = (a, b, d) => {
    for (let i = 0; i < 6; i++) {
      hoja((a + b) / 2, 4.05 + i * 0.22, 0.42, 1.57 + (i % 2 ? 0.45 : -0.45), 0.17, cols[(i * 3 + d) % 8], 2 + i % 2, 4.05, 5.45, a, b);
    }
  };
  franja(0.02, 0.29, 1);
  franja(4.02, 4.28, 2);
  franja(6.53, 6.83, 5);
  franja(9.77, 10.08, 7);

  // ---------- Upper windows ----------
  const banda = (a, b, n) => {
    ventana('frente', a, b, 4.08, 5.42, W - 0.02, { vidrio: 0x8a9294, marco: MARCO, nx: n, ny: 1, grosor: 0.06 });
    caja(a, b, 4.98, 5.03, W - 0.07, W, 'metal', MARCO);
    caja(a - 0.03, b + 0.03, 4.02, 4.08, W - 0.12, W, 'liso', 0x8c8f86);
  };
  banda(0.3, 4.0, 6);
  banda(4.3, 6.5, 3);
  banda(6.85, 9.75, 4);
  // security bars and louvres in the left window
  const q = 3.7 / 6;
  for (let k = 0; k < 3; k++) for (let i = 1; i < 5; i++) {
    const x = 0.3 + k * q + i * q / 5;
    caja(x - 0.008, x + 0.008, 4.14, 4.98, W - 0.05, W, 'metal', 0x65655f);
  }
  for (let i = 0; i < 9; i++) caja(0.35 + 5 * q, 3.94, 4.18 + i * 0.13, 4.24 + i * 0.13, W - 0.05, W, 'liso', 0xb9b8b0);
  // open pane with curtain
  pano('frente', 0.34 + 4 * q, 0.26 + 5 * q, 4.14, 5.36, W - 0.035, 'liso', 0x17181a);
  cuad([2.95, 5.34, W - 0.045], [3.34, 5.34, W - 0.045], [3.34, 4.25, W - 0.045], [3.2, 4.65, W - 0.045], 'liso', 0xd9d6cf);

  // ---------- Painted name ----------
  aviso('frente', 1.4, 4.4, 5.93, 6.28, W - 0.04, '·LA GATA·PARRILLA·', { fondo: TEAL, tinta: 0x17324a });
  // floodlights on the parapet
  for (const x of [1.75, 7.35]) {
    caja(x - 0.02, x + 0.02, 6.6, 6.68, W + 0.05, W + 0.1, 'metal', NEGRO);
    caja(x - 0.1, x + 0.1, 6.66, 6.8, W, W + 0.14, 'metal', NEGRO);
  }

  // ---------- Porch ----------
  caja(0, A, 0, 0.05, F, W, 'ladrillo', 0xb5a284);
  // corrugated canopy
  const yF = 2.82, yB = 3.2, N = 40, paso = A / N;
  const tonos = [0xd6d3c8, 0xc3bfb2, 0xe2e0d8, 0xaaa395, 0xd0ccc0, 0xb8ad98, 0xdedbd2];
  for (let i = 0; i < N; i++) {
    const x0 = i * paso, xm = x0 + paso / 2, x1 = Math.min(A, x0 + paso), c = tonos[(i * 4 + (i >> 2)) % 7];
    cuad([x0, yF, F - 0.1], [xm, yF + 0.07, F - 0.1], [xm, yB + 0.07, W], [x0, yB, W], 'liso', c);
    cuad([xm, yF + 0.07, F - 0.1], [x1, yF, F - 0.1], [x1, yB, W], [xm, yB + 0.07, W], 'liso', c - 0x101010);
  }
  caja(0, A, 2.67, 2.83, F - 0.05, F + 0.05, 'metal', NEGRO);
  caja(0, A, 2.98, 3.1, W - 0.08, W, 'metal', NEGRO);
  for (const x of [0.02, 2.6, 5.27, 8.15, 10.0]) {
    cuad([x, 2.72, F], [x + 0.08, 2.72, F], [x + 0.08, 3.08, W], [x, 3.08, W], 'metal', NEGRO);
    cuad([x, 2.72, F], [x, 2.83, F], [x, 3.19, W], [x, 3.08, W], 'metal', NEGRO);
  }
  // posts
  for (const x of [0, 5.25, 8.12, 9.98]) caja(x, x + 0.12, 0, 2.7, F - 0.04, F + 0.08, 'metal', NEGRO);

  // Fences
  const rejaZ = (x, z0, z1) => {
    const n = Math.round((z1 - z0) / 0.16);
    for (let i = 0; i <= n; i++) {
      const c = z0 + 0.03 + (z1 - z0 - 0.06) * i / n;
      caja(x, x + 0.04, 0.05, 2.62, c - 0.025, c + 0.025, 'metal', NEGRO);
    }
    for (const y of [0.18, 1.3, 2.55]) caja(x - 0.005, x + 0.045, y, y + 0.07, z0, z1, 'metal', NEGRO);
  };
  const rejaX = (x0, x1, p) => {
    const n = Math.round((x1 - x0) / 0.16);
    for (let i = 0; i <= n; i++) {
      const c = x0 + 0.03 + (x1 - x0 - 0.06) * i / n;
      caja(c - 0.025, c + 0.025, 0.05, 2.62, p, p + 0.04, 'metal', NEGRO);
    }
    for (const y of [0.18, 1.3, 2.55]) caja(x0, x1, y, y + 0.07, p - 0.005, p + 0.045, 'metal', NEGRO);
  };
  rejaZ(0.03, F + 0.08, W);
  rejaZ(5.29, F + 0.08, W);
  rejaZ(8.16, F + 0.08, F + 1.1);
  rejaZ(10.03, F + 0.08, W);
  rejaX(0.12, 0.6, F);
  rejaX(5.37, 8.12, F);
  // gate frame and lock
  caja(5.5, 5.58, 0.05, 2.67, F - 0.03, F + 0.06, 'metal', NEGRO);
  caja(7.2, 7.3, 0.05, 2.67, F - 0.03, F + 0.06, 'metal', NEGRO);
  caja(7.08, 7.22, 1.15, 1.4, F - 0.03, F + 0.06, 'metal', 0x3a3a3d);

  // Cafe blade sign on the canopy edge
  caja(9.55, 10.05, 2.8, 3.25, F - 0.1, F - 0.04, 'liso', 0xe08a4a);
  aviso('frente', 9.58, 10.02, 2.9, 3.15, F - 0.115, 'CAFÉ', { fondo: 0xe08a4a, tinta: 0xfff3e2 });

  // ---------- Rear ----------
  rejilla(0.6, A - 0.6, 3.95, 5.35, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, { vidrio: 0x7f8a8d, marco: MARCO, nx: 3, ny: 2 });
  }, { margenX: 0.4, margenY: 0.05 });
  ventana('fondo', 1.0, 3.6, 1.1, 2.4, L - 0.06, { vidrio: 0x7f8a8d, marco: MARCO, nx: 3, ny: 1 });
  pano('fondo', 6.6, 7.6, 0, 2.2, L - 0.0, 'metal', 0x55585a);
}
