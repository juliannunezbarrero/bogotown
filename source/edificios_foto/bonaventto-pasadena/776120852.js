export const medidas = { ancho: 13.5, fondo: 20.9, alto: 4.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e9e6, BLANCO2 = 0xdcdcd8, SOMBRA = 0xbfc0be;
  const VIDRIO = 0x36424a, MARCO = 0xf2f2ef;
  const TEJAS = [0x9a6a50, 0x8a5c46, 0xa87860, 0x7c5442, 0xb08a70, 0x936350];
  const W = 13.5;

  // ---------- Main volumes ----------
  caja(7.3, W, 0, 3.2, 0, 9.6, 'liso', BLANCO);          // garage body
  caja(0, 3.1, 0, 3.05, 3.0, 9.6, 'liso', BLANCO);       // left bay
  caja(3.1, 5.9, 0, 3.05, 4.4, 9.6, 'liso', BLANCO);     // recessed living room
  caja(5.9, 7.3, 0, 3.05, 5.2, 9.6, 'liso', BLANCO2);    // back of the entrance porch
  caja(4.0, W, 0, 3.0, 9.6, 20.9, 'liso', BLANCO2);      // rear wing

  // Eaves and white fascias
  caja(6.0, W, 3.0, 3.24, -0.64, 0.02, 'liso', BLANCO);
  caja(6.0, 7.3, 3.0, 3.24, 0.02, 5.2, 'liso', BLANCO);
  caja(0, 6.0, 2.98, 3.19, 2.36, 4.5, 'liso', BLANCO);
  caja(7.3, W, 2.9, 3.0, -0.12, 0, 'liso', BLANCO2);

  // Porch floor and step
  caja(3.1, 7.3, 0, 0.1, 2.5, 5.2, 'liso', 0x6d5148);
  caja(5.7, 7.3, 0, 0.06, 2.1, 2.5, 'liso', 0x7a5a4e);

  // ---------- Clay tile roofs ----------
  function tejas(x0, x1, ye, ze, yr, zr, cols, rows){
    inclinado(x0, x1, ye, ze, yr, zr, 'liso', 0x6e4a3b);
    const w = (x1 - x0) / cols;
    for (let j = 0; j < rows; j++){
      const t0 = j / rows, t1 = (j + 1) / rows;
      const ya = ye + (yr - ye) * t0 + 0.045, yb = ye + (yr - ye) * t1 + 0.01;
      const za = ze + (zr - ze) * t0, zb = ze + (zr - ze) * t1;
      for (let i = 0; i < cols; i++){
        const a = x0 + i * w, m = a + w / 2, b = a + w;
        const c = TEJAS[(i * 7 + j * 11 + ((i * j) % 5) * 3) % TEJAS.length];
        cuad([a, ya, za], [m, ya + 0.08, za], [m, yb + 0.08, zb], [a, yb, zb], 'liso', c);
        cuad([m, ya + 0.08, za], [b, ya, za], [b, yb, zb], [m, yb + 0.08, zb], 'liso', c);
      }
    }
  }
  // Higher front roof over garage and entrance
  tejas(6.0, W, 3.25, -0.7, 4.75, 4.8, 28, 10);
  tejas(6.0, W, 3.2, 9.9, 4.75, 4.8, 28, 2);
  caja(6.0, W, 4.7, 4.88, 4.68, 4.92, 'liso', 0x8f624d);
  // Lower, set-back left roof
  tejas(0, 6.0, 3.2, 2.3, 4.25, 5.6, 22, 7);
  tejas(0, 6.0, 3.2, 9.9, 4.25, 5.6, 22, 2);
  caja(0, 6.0, 4.2, 4.38, 5.48, 5.72, 'liso', 0x8f624d);

  // Gable ends
  for (const x of [6.0, W]){
    cuad([x, 3.0, -0.64], [x, 3.0, 4.8], [x, 4.74, 4.8], [x, 3.25, -0.7], 'liso', BLANCO);
    cuad([x, 3.0, 4.8], [x, 3.0, 9.6], [x, 3.28, 9.6], [x, 4.74, 4.8], 'liso', BLANCO);
  }
  cuad([0, 2.98, 2.36], [0, 2.98, 5.6], [0, 4.24, 5.6], [0, 3.2, 2.3], 'liso', BLANCO);
  cuad([0, 2.98, 5.6], [0, 2.98, 9.6], [0, 3.27, 9.6], [0, 4.24, 5.6], 'liso', BLANCO);

  // Rear wing: gable roof with its ridge running front to back
  const rows = 8;
  for (let j = 0; j < rows; j++){
    const za = 7 + 13.9 * j / rows, zb = 7 + 13.9 * (j + 1) / rows;
    const c = TEJAS[(j * 5) % TEJAS.length];
    cuad([3.7, 3.0, za], [3.7, 3.0, zb], [8.7, 4.1, zb], [8.7, 4.1, za], 'liso', c);
    cuad([W, 3.0, za], [W, 3.0, zb], [8.7, 4.1, zb], [8.7, 4.1, za], 'liso', c);
  }
  caja(8.58, 8.82, 4.04, 4.17, 7.2, 20.9, 'liso', 0x8f624d);
  cuad([4.0, 2.98, 20.9], [W, 2.98, 20.9], [8.72, 4.09, 20.9], [8.68, 4.09, 20.9], 'liso', BLANCO2);

  // ---------- Garage: six white leaves with small paned windows ----------
  const g0 = 7.7, g1 = 13.24, paso = (g1 - g0) / 6;
  caja(g0 - 0.1, g0, 0, 2.75, -0.05, 0, 'liso', BLANCO2);
  caja(g1, g1 + 0.1, 0, 2.75, -0.05, 0, 'liso', BLANCO2);
  caja(g0 - 0.1, g1 + 0.1, 2.65, 2.75, -0.07, 0, 'liso', BLANCO2);
  for (let i = 0; i < 6; i++){
    const a = g0 + i * paso, b = a + paso;
    caja(a + 0.015, b - 0.015, 0.05, 2.65, -0.03, 0, 'liso', 0xf0f0ee);
    if (i > 0) pano('frente', a - 0.015, a + 0.015, 0.05, 2.65, -0.005, 'liso', 0x8e9090);
    ventana('frente', a + 0.15, b - 0.15, 1.78, 2.46, -0.03,
      {vidrio: 0x27323a, marco: MARCO, grosor: 0.045, saliente: 0.035, nx: 3, ny: 2});
  }
  pano('frente', g0, g1, 0, 0.05, -0.01, 'liso', 0x55504c);
  // House number plaque and lock
  caja(10.28, 10.66, 2.78, 2.93, -0.15, -0.11, 'liso', 0x4b3a30);
  caja(10.4, 10.44, 1.15, 1.3, -0.06, -0.03, 'metal', 0x77736b);

  // ---------- Left bay and living room windows ----------
  ventana('frente', 0.75, 2.6, 1.2, 2.72, 3.0,
    {vidrio: VIDRIO, marco: MARCO, grosor: 0.07, nx: 6, ny: 4});
  caja(0.65, 2.7, 1.1, 1.2, 2.88, 3.0, 'liso', BLANCO2);
  ventana('frente', 3.25, 5.3, 1.1, 2.72, 4.4,
    {vidrio: VIDRIO, marco: MARCO, grosor: 0.07, nx: 7, ny: 4});
  caja(3.18, 5.38, 1.0, 1.1, 4.28, 4.4, 'liso', BLANCO2);

  // ---------- Entrance ----------
  caja(6.0, 6.95, 0.1, 2.4, 5.12, 5.2, 'liso', 0x4a3226);
  for (let k = 0; k < 3; k++)
    caja(6.12, 6.83, 0.25 + k * 0.7, 0.8 + k * 0.7, 5.09, 5.12, 'liso', 0x5b3e2f);
  caja(6.8, 6.86, 1.1, 1.22, 5.04, 5.12, 'metal', 0xb49a5c);
  ventana('frente', 6.0, 6.95, 2.45, 2.85, 5.2,
    {vidrio: VIDRIO, marco: 0x4a3226, grosor: 0.05, nx: 3, ny: 1});
  // Porch side window in the garage wall
  ventana('izq', 2.4, 3.5, 1.2, 2.4, 7.3,
    {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 3});

  // Round porch column with flared base and capital
  const cx = 5.4, cz = 2.8, lados = 10;
  const perfil = [[0, 0.36], [0.16, 0.34], [0.36, 0.2], [2.7, 0.17], [2.82, 0.25], [3.0, 0.27]];
  for (let k = 0; k < perfil.length - 1; k++){
    const [ya, ra] = perfil[k], [yb, rb] = perfil[k + 1];
    for (let i = 0; i < lados; i++){
      const p = i * 2 * Math.PI / lados, q = (i + 1) * 2 * Math.PI / lados;
      cuad([cx + ra * Math.cos(p), ya, cz + ra * Math.sin(p)],
           [cx + ra * Math.cos(q), ya, cz + ra * Math.sin(q)],
           [cx + rb * Math.cos(q), yb, cz + rb * Math.sin(q)],
           [cx + rb * Math.cos(p), yb, cz + rb * Math.sin(p)], 'liso', BLANCO);
    }
  }

  // Dark-grey plinth line
  pano('frente', 7.3, g0 - 0.1, 0, 0.12, -0.01, 'liso', SOMBRA);
  pano('frente', 0, 3.1, 0, 0.15, 2.99, 'liso', SOMBRA);
  pano('frente', 3.1, 5.9, 0.1, 0.25, 4.39, 'liso', SOMBRA);

  // ---------- Rear patio and inferred back faces ----------
  caja(0, 0.15, 0, 2.5, 9.6, 20.9, 'liso', BLANCO2);
  caja(0.15, 4.0, 0, 2.5, 20.75, 20.9, 'liso', BLANCO2);
  techo(0.15, 4.0, 9.6, 20.75, 0.03, 'concreto', 0x8a7568);
  ventana('fondo', 0.8, 3.2, 0.1, 2.4, 9.6,
    {vidrio: VIDRIO, marco: MARCO, nx: 4, ny: 2});
  for (let i = 0; i < 3; i++){
    const a = 10.8 + i * 3.4;
    ventana('izq', a, a + 1.8, 1.0, 2.4, 4.0,
      {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 2});
    ventana('fondo', 4.9 + i * 2.9, 6.7 + i * 2.9, 1.0, 2.4, 20.84,
      {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 2, saliente: 0.05});
  }
}
