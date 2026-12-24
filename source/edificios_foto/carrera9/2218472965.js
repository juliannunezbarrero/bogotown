export const medidas = { ancho: 11.9, fondo: 13.2, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xdcdcd8, W2 = 0xcfd0cd, W3 = 0xe6e6e2, CAP = 0xb4b4b0, BASE = 0xa5a5a1;
  const T1 = 0xa9573f, T2 = 0x96493a, T3 = 0xb96b50, D1 = 0x8c3b32, D2 = 0x7c332d;
  const GL = 0x3b454c, MR = 0x6a5648, ROOF = 0x8f8f8b;

  // Clay-tile slope: ridged strips running up the slope, split in courses
  function tejas(x0, x1, y0, z0, y1, z1, cols, filas){
    const n = Math.max(2, Math.round((x1 - x0) / 0.27));
    const w = (x1 - x0) / n, h = 0.07;
    for (let r = 0; r < filas; r++){
      const a = r / filas, b = (r + 1) / filas;
      const ya = y0 + (y1 - y0) * a, yb = y0 + (y1 - y0) * b;
      const za = z0 + (z1 - z0) * a, zb = z0 + (z1 - z0) * b;
      for (let i = 0; i < n; i++){
        const p = x0 + i * w, m = p + w / 2, q = p + w;
        const c = cols[(i * 3 + r * 5 + ((i * r) % 4)) % cols.length];
        cuad([p, ya, za], [m, ya + h, za], [m, yb + h, zb], [p, yb, zb], 'liso', c);
        cuad([m, ya + h, za], [q, ya, za], [q, yb, zb], [m, yb + h, zb], 'liso', c);
      }
    }
  }

  // ---------- Front single-storey volume: tall blank white wall ----------
  caja(0, 7.6, 0, 3.4, 0.2, 5.0, 'liso', W);
  caja(0, 7.6, 3.4, 3.7, 0.2, 0.42, 'liso', W);
  caja(0, 7.6, 3.7, 3.77, 0.16, 0.46, 'concreto', CAP);
  caja(0, 0.2, 3.4, 3.7, 0.42, 5.0, 'liso', W);
  caja(0, 7.6, 0, 0.28, 0.15, 0.2, 'concreto', BASE);
  techo(0.2, 1.2, 0.42, 5.0, 3.42, 'concreto', ROOF);

  // Lean-to tile roof behind the parapet: dark painted left, clay right
  tejas(1.2, 4.7, 3.55, 0.42, 5.1, 4.8, [D1, D2, 0x853730], 5);
  tejas(4.7, 7.6, 3.55, 0.42, 5.1, 4.8, [T1, T2, T3, 0xa35f49], 5);
  for (const x of [1.2, 7.6]){
    cuad([x, 3.4, 0.42], [x, 3.4, 4.8], [x, 5.1, 4.8], [x, 3.55, 0.42], 'liso', W2);
  }
  // Ridge between the two roof colours
  cuad([4.62, 3.66, 0.42], [4.78, 3.66, 0.42], [4.78, 5.21, 4.8], [4.62, 5.21, 4.8], 'liso', T2);

  // ---------- Left intermediate volume with raked parapet ----------
  caja(0, 3.0, 0, 4.7, 4.8, 12.0, 'liso', W2);
  caja(0, 3.0, 4.7, 4.78, 4.76, 12.0, 'concreto', CAP);
  caja(1.2, 3.0, 4.7, 5.12, 4.8, 5.0, 'liso', W);
  cuad([1.3, 4.7, 4.79], [3.0, 4.7, 4.79], [3.0, 6.7, 4.79], [1.3, 5.1, 4.79], 'liso', W3);
  cuad([1.3, 4.7, 5.0], [3.0, 4.7, 5.0], [3.0, 6.7, 5.0], [1.3, 5.1, 5.0], 'liso', W2);
  cuad([1.3, 5.1, 4.79], [3.0, 6.7, 4.79], [3.0, 6.7, 5.0], [1.3, 5.1, 5.0], 'concreto', CAP);

  // ---------- Main two-storey white volume ----------
  caja(3.0, 8.2, 0, 6.75, 4.8, 12.95, 'liso', W3);
  caja(3.0, 8.2, 6.75, 7.0, 4.8, 5.0, 'liso', W3);
  caja(3.0, 8.2, 6.75, 7.0, 12.75, 12.95, 'liso', W3);
  caja(3.0, 3.2, 6.75, 7.0, 5.0, 12.75, 'liso', W3);
  caja(8.0, 8.2, 6.75, 7.0, 5.0, 12.75, 'liso', W3);
  caja(3.0, 8.2, 7.0, 7.06, 4.75, 5.03, 'concreto', CAP);
  caja(3.0, 8.2, 7.0, 7.06, 12.72, 12.98, 'concreto', CAP);
  caja(3.0, 3.23, 7.0, 7.06, 5.03, 12.72, 'concreto', CAP);
  caja(7.97, 8.23, 7.0, 7.06, 5.03, 12.72, 'concreto', CAP);
  techo(3.2, 8.0, 5.0, 12.75, 6.77, 'concreto', ROOF);

  // Upper window with security grille
  ventana('frente', 3.6, 5.3, 5.3, 6.5, 4.8, {vidrio: GL, marco: MR, grosor: 0.08, nx: 3, ny: 1});
  for (let i = 0; i <= 8; i++){
    const x = 3.66 + i * 0.1975;
    caja(x - 0.015, x + 0.015, 5.3, 6.5, 4.7, 4.8, 'metal', 0x5b4d44);
  }
  for (const y of [5.32, 5.7, 6.1, 6.46]){
    caja(3.6, 5.3, y - 0.015, y + 0.015, 4.68, 4.8, 'metal', 0x5b4d44);
  }
  caja(3.5, 5.4, 5.2, 5.28, 4.68, 4.8, 'concreto', CAP);

  // ---------- Right gabled volume with clay-tile roof ----------
  caja(8.2, 11.75, 0, 3.9, 4.8, 12.0, 'liso', W);
  tejas(8.2, 11.6, 3.92, 4.6, 5.6, 8.4, [T1, T3, T2, 0xa35f49], 5);
  tejas(8.2, 11.6, 3.92, 12.15, 5.6, 8.4, [T1, T3, T2, 0xa35f49], 5);
  caja(8.2, 11.6, 5.58, 5.72, 8.3, 8.5, 'liso', T2);
  caja(8.2, 11.75, 3.8, 3.93, 4.6, 4.8, 'liso', W2);
  caja(8.2, 11.75, 3.8, 3.93, 12.0, 12.15, 'liso', W2);
  // Raked white gable parapet on the street side
  for (const x of [11.58, 11.76]){
    cuad([x, 3.8, 4.7], [x, 3.8, 8.4], [x, 5.85, 8.4], [x, 4.12, 4.7], 'liso', W3);
    cuad([x, 3.8, 12.1], [x, 3.8, 8.4], [x, 5.85, 8.4], [x, 4.12, 12.1], 'liso', W3);
  }
  cuad([11.58, 4.12, 4.7], [11.76, 4.12, 4.7], [11.76, 5.85, 8.4], [11.58, 5.85, 8.4], 'concreto', CAP);
  cuad([11.58, 4.12, 12.1], [11.76, 4.12, 12.1], [11.76, 5.85, 8.4], [11.58, 5.85, 8.4], 'concreto', CAP);
  cuad([11.58, 3.8, 4.7], [11.76, 3.8, 4.7], [11.76, 4.12, 4.7], [11.58, 4.12, 4.7], 'liso', W3);

  // White chimney with tiled cap
  caja(11.0, 11.55, 3.9, 6.3, 7.0, 7.6, 'liso', W3);
  caja(10.92, 11.63, 6.3, 6.4, 6.92, 7.68, 'concreto', CAP);
  caja(11.08, 11.47, 6.4, 6.58, 7.08, 7.52, 'liso', T2);

  // Windows onto the front patio
  ventana('frente', 8.7, 9.9, 2.3, 3.5, 4.8, {vidrio: GL, marco: MR, nx: 2, ny: 1});
  ventana('frente', 10.3, 11.3, 2.3, 3.5, 4.8, {vidrio: GL, marco: MR, nx: 2, ny: 1});

  // ---------- Front patio and lower perimeter wall ----------
  caja(7.6, 11.9, 0, 0.08, 0.2, 4.8, 'concreto', 0x8d8a84);
  caja(7.6, 11.9, 0, 2.6, 0.22, 0.42, 'liso', W);
  caja(7.6, 11.9, 2.6, 2.67, 0.2, 0.46, 'liso', T2);
  caja(11.68, 11.88, 0, 2.6, 0.42, 4.8, 'liso', W);
  caja(11.65, 11.9, 2.6, 2.67, 0.46, 4.8, 'liso', T2);
  caja(7.6, 11.9, 0, 0.25, 0.2, 0.22, 'concreto', BASE);
  // Pilaster where the tall and low walls meet
  caja(7.45, 7.65, 0, 3.7, 0.15, 0.42, 'liso', W2);

  // ---------- Street wall details ----------
  // Small dark grille and meter box at the left end
  caja(0.45, 1.15, 1.45, 2.05, 0.15, 0.2, 'metal', 0x555a5e);
  for (let i = 0; i < 4; i++){
    caja(0.5, 1.1, 1.52 + i * 0.13, 1.56 + i * 0.13, 0.12, 0.15, 'metal', 0x34383b);
  }
  // Wall lamp
  caja(6.8, 7.0, 3.1, 3.25, 0.05, 0.2, 'metal', 0x45484a);
  // Faded greenish tag on the tall wall
  const tag = (x, y, s, z, c) => {
    const k = [[0, 0, 0.12, 0.5], [0.12, 0.5, 0.3, 0.05], [0.3, 0.05, 0.42, 0.45], [0.42, 0.45, 0.62, 0.4], [0.62, 0.4, 0.55, 0], [0.55, 0, 0.8, 0.1]];
    for (const [a, b, d, e] of k){
      cuad([x + a * s, y + b * s, z], [x + a * s + 0.05, y + b * s, z],
           [x + d * s + 0.05, y + e * s, z], [x + d * s, y + e * s, z], 'liso', c);
    }
  };
  tag(3.4, 0.85, 0.9, 0.19, 0x8f9a86);
  tag(4.1, 0.8, 0.8, 0.19, 0x9aa08e);
  // Blue graffiti on the low wall
  tag(8.2, 1.0, 1.2, 0.21, 0x6f9cc4);
  tag(9.1, 0.95, 1.3, 0.21, 0x5f8fbd);
  tag(10.1, 1.05, 1.0, 0.21, 0x7fa9cb);

  // ---------- Right side facade ----------
  caja(11.75, 11.82, 0, 2.15, 5.4, 6.4, 'metal', 0x6d5f55);
  ventana('der', 7.2, 8.5, 1.1, 2.3, 11.75, {vidrio: GL, marco: MR, nx: 2, ny: 1});
  ventana('der', 9.6, 10.9, 1.1, 2.3, 11.75, {vidrio: GL, marco: MR, nx: 2, ny: 1});
  caja(11.75, 11.8, 0, 0.25, 6.4, 12.0, 'concreto', BASE);
  ventana('der', 5.4, 6.2, 5.3, 6.3, 8.2, {vidrio: GL, marco: MR});

  // ---------- Back facade (inferred) ----------
  ventana('fondo', 3.7, 5.1, 4.2, 5.5, 12.95, {vidrio: GL, marco: MR, nx: 2, ny: 1});
  ventana('fondo', 6.1, 7.5, 4.2, 5.5, 12.95, {vidrio: GL, marco: MR, nx: 2, ny: 1});
  ventana('fondo', 3.7, 5.1, 1.0, 2.3, 12.95, {vidrio: GL, marco: MR, nx: 2, ny: 1});
  caja(6.3, 7.2, 0, 2.1, 12.95, 13.0, 'metal', 0x6d5f55);
  ventana('fondo', 9.4, 10.7, 1.1, 2.3, 12.0, {vidrio: GL, marco: MR, nx: 2, ny: 1});

  // Rooftop water tank, set back from the street
  caja(6.0, 7.2, 6.75, 7.05, 10.6, 11.8, 'concreto', 0xa8a8a4);
}
