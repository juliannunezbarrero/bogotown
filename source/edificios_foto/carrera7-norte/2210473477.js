// NOTE: the building between the marks is almost entirely hidden by trees in all four photos.
// Only a low masonry structure with a corrugated roof and a grey metal cabinet is glimpsed
// (photos 1 and 2, lower left, mostly outside the marks). Its materials and colours are used here;
// the full footprint comes from the cadastre, and the openings, sides, back and roof shape are inferred.
export const medidas = { ancho: 7.3, fondo: 15.9, alto: 3.68 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xa89f8b, JUNTA = 0x8a826f, ZOCALO = 0x77715f;
  const TEJA = 0x99938a, TEJA2 = 0x7d776e, GRIS = 0x8f938f, OSCURO = 0x3a3d3b;
  const X0 = 0.15, X1 = 7.15, ZB = 15.6, H = 2.66;
  const ZF = -0.35, ZC = 7.8, ZT = 15.9, YA = 2.65, YC = 3.55;

  // Main volume and plinth
  caja(X0, X1, 0, H, 0, ZB, 'concreto', MURO);
  caja(X0 - 0.04, X1 + 0.04, 0, 0.25, -0.04, ZB + 0.04, 'concreto', ZOCALO);

  // Gable ends
  for (const x of [X0, X1]) {
    cuad([x, H - 0.02, 0], [x, H - 0.02, ZC], [x, YC, ZC], [x, H + 0.03, 0], 'concreto', MURO);
    cuad([x, H - 0.02, ZC], [x, H - 0.02, ZB], [x, H + 0.03, ZB], [x, YC, ZC], 'concreto', MURO);
  }

  // Masonry block courses
  for (let k = 1; k <= 11; k++) {
    const y = 0.25 + k * 0.2;
    pano('frente', X0, X1, y, y + 0.014, -0.006, 'concreto', JUNTA);
    pano('fondo', X0, X1, y, y + 0.014, ZB + 0.006, 'concreto', JUNTA);
    pano('izq', 0, ZB, y, y + 0.014, X0 - 0.006, 'concreto', JUNTA);
    pano('der', 0, ZB, y, y + 0.014, X1 + 0.006, 'concreto', JUNTA);
  }

  // Corrugated roof: two slopes with real waves
  const n = 36, w = 7.3 / n, a = 0.065;
  for (let i = 0; i < n; i++) {
    const xa = i * w, xm = xa + w / 2, xb = Math.min(7.3, xa + w);
    for (const ze of [ZF, ZT]) {
      cuad([xa, YA, ze], [xm, YA + a, ze], [xm, YC + a, ZC], [xa, YC, ZC], 'concreto', TEJA);
      cuad([xm, YA + a, ze], [xb, YA, ze], [xb, YC, ZC], [xm, YC + a, ZC], 'concreto', TEJA2);
    }
  }
  // Ridge cap
  inclinado(0, 7.3, 3.59, ZC - 0.25, 3.67, ZC, 'concreto', TEJA);
  inclinado(0, 7.3, 3.67, ZC, 3.59, ZC + 0.25, 'concreto', TEJA);

  // Timber beams under the front eave
  for (let i = 0; i < 6; i++) {
    const x = 0.4 + i * 1.26;
    caja(x, x + 0.09, 2.52, 2.64, -0.28, 0.02, 'liso', 0x65523e);
  }

  // Front windows, with sills, lintels and security bars
  for (const [a0, a1] of [[0.6, 2.35], [4.05, 5.5]]) {
    ventana('frente', a0, a1, 0.95, 2.15, -0.01, {vidrio: 0x3d4a4c, marco: 0x6f726d, nx: 2, ny: 1});
    caja(a0 - 0.1, a1 + 0.1, 0.85, 0.95, -0.12, 0.02, 'concreto', 0xb5ad9b);
    caja(a0 - 0.1, a1 + 0.1, 2.15, 2.3, -0.05, 0.02, 'concreto', 0x958c79);
    const m = 8;
    for (let i = 1; i < m; i++) {
      const x = a0 + (a1 - a0) * i / m;
      caja(x - 0.01, x + 0.01, 0.93, 2.17, -0.1, -0.08, 'metal', OSCURO);
    }
  }

  // Metal entrance door
  caja(2.72, 3.73, 0, 2.2, -0.06, 0.02, 'metal', 0x5e625f);
  caja(2.79, 3.66, 0.04, 2.13, -0.085, -0.05, 'metal', GRIS);
  pano('frente', 2.9, 3.55, 0.25, 1.0, -0.09, 'metal', 0x7f8480);
  pano('frente', 2.9, 3.55, 1.15, 1.95, -0.09, 'metal', 0x7f8480);
  caja(3.55, 3.61, 1.0, 1.14, -0.13, -0.08, 'metal', OSCURO);
  caja(2.6, 3.85, 0, 0.12, -0.35, 0.02, 'concreto', 0x99917f);

  // Grey metal service cabinet with its small dark viewing pane
  caja(5.78, 6.98, 0.95, 1.95, -0.2, 0.02, 'metal', 0x9a9d98);
  caja(5.74, 7.02, 1.95, 2.0, -0.24, 0.02, 'metal', 0x858984);
  pano('frente', 6.37, 6.39, 0.98, 1.92, -0.206, 'metal', 0x5f6460);
  pano('frente', 6.58, 6.84, 1.5, 1.75, -0.207, 'vidrio', 0x262b2c);
  caja(6.29, 6.33, 1.38, 1.5, -0.23, -0.19, 'metal', OSCURO);

  // Side windows (inferred)
  for (const z of [2.2, 6.0, 9.8, 13.1]) {
    ventana('izq', z, z + 1.2, 1.15, 2.05, X0 - 0.01, {vidrio: 0x3d4a4c, marco: 0x6f726d, nx: 2});
    caja(X0 - 0.09, X0 + 0.02, 1.06, 1.15, z - 0.08, z + 1.28, 'concreto', 0xb5ad9b);
  }
  for (const z of [4.0, 11.0]) {
    ventana('der', z, z + 1.2, 1.15, 2.05, X1 + 0.01, {vidrio: 0x3d4a4c, marco: 0x6f726d, nx: 2});
    caja(X1 - 0.02, X1 + 0.09, 1.06, 1.15, z - 0.08, z + 1.28, 'concreto', 0xb5ad9b);
  }

  // Back door and window (inferred)
  caja(1.2, 2.1, 0, 2.1, ZB - 0.02, ZB + 0.06, 'metal', 0x737873);
  ventana('fondo', 4.1, 5.7, 1.0, 2.05, ZB + 0.01, {vidrio: 0x3d4a4c, marco: 0x6f726d, nx: 2});
  caja(4.0, 5.8, 0.91, 1.0, ZB - 0.02, ZB + 0.1, 'concreto', 0xb5ad9b);
}
