export const medidas = { ancho: 10.0, fondo: 15.9, alto: 7.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10, D = 15.9;
  const BLANCO = 0xe4e1d8, VERDE = 0xc3d6a4, NEGRO = 0x2b2a2e, GRIS = 0x56555f;
  const VID = 0x8fa8a2, MARCO = 0xe9e9e4, HIERRO = 0x1d1c20, PELADO = 0xc9c6bd;

  // ---------- Massing ----------
  caja(0, W, 0, 2.7, 1.0, D, 'liso', 0xcfccc2);
  caja(0, W, 2.7, 5.85, 0, D, 'liso', BLANCO);
  techo(0.15, W - 0.15, 0.2, D - 0.15, 5.87, 'concreto', 0x8b8984);

  // Low parapets: sides and back
  caja(0, 0.15, 5.85, 6.25, 0.13, D, 'liso', 0xd2cfc6);
  caja(W - 0.15, W, 5.85, 6.25, 0.13, D, 'liso', 0xd2cfc6);
  caja(0.15, W - 0.15, 5.85, 6.25, D - 0.15, D, 'liso', 0xd2cfc6);

  // ---------- Black wavy parapet ----------
  const zf = -0.22, zb = 0.13, yb = 5.82;
  const top = (x) => 6.7 + 0.02 * (x - 4.6) + 1.05 * Math.exp(-Math.pow((x - 4.6) / 1.9, 2));
  const N = 40;
  for (let i = 0; i < N; i++) {
    const a = W * i / N, b = W * (i + 1) / N;
    const ta = top(a), tb = top(b);
    cuad([a, yb, zf], [b, yb, zf], [b, tb, zf], [a, ta, zf], 'liso', NEGRO);
    cuad([b, yb, zb], [a, yb, zb], [a, ta, zb], [b, tb, zb], 'liso', 0x3a393c);
    cuad([a, ta, zf], [b, tb, zf], [b, tb, zb], [a, ta, zb], 'liso', 0x343337);
  }
  cuad([0, yb, zb], [0, yb, zf], [0, top(0), zf], [0, top(0), zb], 'liso', NEGRO);
  cuad([W, yb, zf], [W, yb, zb], [W, top(W), zb], [W, top(W), zf], 'liso', NEGRO);
  cuad([0, yb, zf], [W, yb, zf], [W, yb, 0], [0, yb, 0], 'liso', 0x232226);

  // Peeling paint patches on the parapet: [x, y, width, height]
  const manchas = [
    [0.05, 6.0, 0.65, 0.32], [0.55, 6.12, 0.6, 0.26], [1.2, 5.95, 0.35, 0.22],
    [1.55, 6.25, 0.3, 0.2], [2.15, 6.3, 0.55, 0.2], [2.7, 6.1, 0.25, 0.22],
    [5.75, 6.35, 0.12, 0.3], [6.05, 6.0, 0.38, 0.24], [6.1, 6.3, 0.16, 0.25],
    [7.1, 6.15, 0.2, 0.3], [7.5, 5.98, 0.3, 0.2], [7.65, 6.4, 0.18, 0.15],
    [8.3, 6.45, 0.25, 0.12], [9.0, 5.92, 0.5, 0.17], [9.4, 6.3, 0.14, 0.2]
  ];
  for (const [x, y, w, h] of manchas) {
    const z = zf - 0.012;
    cuad([x, y + h * 0.25, z], [x + w * 0.7, y, z], [x + w, y + h * 0.6, z], [x + w * 0.25, y + h, z], 'liso', PELADO);
  }

  // ---------- Green pilaster ----------
  caja(3.05, 3.6, 2.8, 7.32, -0.38, 0.05, 'liso', VERDE);

  // ---------- Stone-clad central panel ----------
  caja(3.6, 5.87, 2.9, 5.82, -0.08, 0.02, 'liso', 0xb5a79a);
  const piedra = [0xd2c8bb, 0x9b8576, 0xc0afa0, 0x857268, 0xdcd5ca, 0xab9688];
  const filas = 29, alto = 2.9 / filas;
  for (let j = 0; j < filas; j++) {
    const y0 = 2.91 + j * alto, y1 = y0 + alto * 0.88;
    const enVentana = y1 > 3.98 && y0 < 5.5;
    let x = enVentana ? 5.56 : 3.61;
    let k = 0;
    while (x < 5.84) {
      const w = 0.2 + 0.07 * ((j * 5 + k * 3) % 5);
      const x1 = Math.min(x + w, 5.86);
      pano('frente', x, x1 - 0.01, y0, y1, -0.088, 'liso', piedra[(j * 7 + k * 5 + ((j * k) % 3)) % 6]);
      x = x1;
      k++;
    }
  }
  ventana('frente', 3.62, 5.54, 3.98, 5.48, -0.09, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05});

  // ---------- Upper side windows with transoms ----------
  const alta = (a0, a1) => {
    ventana('frente', a0, a1, 3.9, 5.17, 0, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2, ny: 1});
    ventana('frente', a0, a1, 5.17, 5.47, 0, {vidrio: 0x5f716f, marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
    caja(a0 - 0.05, a1 + 0.05, 3.84, 3.9, -0.1, 0.02, 'liso', 0xd8d5cc);
  };
  alta(0.55, 3.0);
  alta(5.92, 9.55);
  // Vent grilles under the left window
  for (const vx of [0.5, 2.35]) {
    for (let i = 0; i < 3; i++) {
      pano('frente', vx + i * 0.22, vx + i * 0.22 + 0.17, 3.12, 3.28, -0.012, 'liso', 0xb9b5aa);
    }
  }
  // Lower drip edge and downpipe
  caja(0, 3.05, 2.66, 2.74, -0.04, 0.05, 'liso', 0xc9c6bc);
  caja(5.87, W, 2.66, 2.74, -0.04, 0.05, 'liso', 0xc9c6bc);
  caja(9.86, 9.93, 2.7, 5.83, -0.07, 0.01, 'metal', 0x39383b);

  // ---------- Sign and pinwheel ----------
  aviso('frente', 3.72, 4.62, 3.4, 3.78, -0.11, 'el recreo', {fondo: 0xc4b7aa, tinta: 0x242226});
  aviso('frente', 3.8, 4.62, 3.02, 3.38, -0.11, 'de adán', {fondo: 0xc4b7aa, tinta: 0x242226});
  const cx = 4.9, cy = 3.82, zp = -0.17;
  caja(cx - 0.05, cx + 0.05, cy - 0.05, cy + 0.05, -0.2, -0.07, 'liso', 0x2a282a);
  const aspas = [[0, 1, 0xd9a04a], [1, 0, 0xb9c79a], [0, -1, 0xc98a35], [-1, 0, 0x4a4540]];
  for (const [ux, uy, col] of aspas) {
    const vx = -uy, vy = ux;
    cuad([cx, cy, zp],
      [cx + ux * 0.2 + vx * 0.17, cy + uy * 0.2 + vy * 0.17, zp],
      [cx + ux * 0.44 + vx * 0.13, cy + uy * 0.44 + vy * 0.13, zp],
      [cx + ux * 0.2 - vx * 0.03, cy + uy * 0.2 - vy * 0.03, zp], 'liso', col);
  }

  // ---------- Ground floor: recessed sides ----------
  pano('frente', 0, 2.75, 0.1, 2.7, 0.985, 'liso', 0x77736e);
  pano('frente', 6.25, W, 0.1, 2.7, 0.985, 'liso', 0x77736e);
  ventana('frente', 0.4, 2.5, 0.8, 2.4, 0.97, {vidrio: 0x3f4a4b, marco: 0x35302e, nx: 4, ny: 2});
  ventana('frente', 6.7, 9.5, 0.8, 2.4, 0.97, {vidrio: 0x3f4a4b, marco: 0x35302e, nx: 5, ny: 2});

  // ---------- Green entrance portal ----------
  caja(2.75, 3.8, 0, 2.7, -0.45, 1.0, 'liso', VERDE);
  caja(6.0, 6.25, 0, 2.7, -0.45, 1.0, 'liso', VERDE);
  caja(3.8, 6.0, 2.4, 2.7, -0.45, 1.0, 'liso', VERDE);
  caja(3.8, 6.0, 0, 2.4, 0.1, 1.0, 'liso', 0x4b4744);
  ventana('frente', 3.8, 6.0, 0.12, 2.05, 0.1, {vidrio: 0x46524f, marco: 0x8f918c, nx: 3, ny: 1});
  ventana('frente', 3.8, 6.0, 2.05, 2.4, 0.1, {vidrio: 0x5d6b68, marco: 0x8f918c, nx: 2, ny: 1});

  // Small corrugated canopy
  caja(2.65, 6.4, 2.64, 2.8, -0.75, 0.02, 'liso', 0x3b3a40);
  const ondas = 26, cw = (5.9 - 3.45) / ondas;
  for (let i = 0; i < ondas; i++) {
    const a = 3.45 + i * cw;
    inclinado(a, a + cw, 2.81, -0.74, 2.98, 0, 'liso', i % 2 ? 0xb5b19c : 0xdedac6);
  }
  inclinado(2.65, 3.45, 2.81, -0.74, 2.95, 0, 'liso', 0x4a494e);
  inclinado(5.9, 6.4, 2.81, -0.74, 2.95, 0, 'liso', 0x4a494e);

  // ---------- Front yard enclosure ----------
  caja(0, W, 0, 0.1, -1.45, 1.0, 'concreto', 0x9c9488);
  caja(0, 3.6, 0, 1.45, -1.45, -1.27, 'liso', GRIS);
  caja(6.1, W, 0, 1.45, -1.45, -1.27, 'liso', GRIS);
  caja(0, 0.15, 0, 1.45, -1.27, 1.0, 'liso', GRIS);
  caja(W - 0.15, W, 0, 1.45, -1.27, 1.0, 'liso', GRIS);
  baranda('frente', 0.02, 3.6, 1.45, -1.36, {alto: 0.4, color: HIERRO, cada: 0.14});
  baranda('frente', 6.1, W - 0.02, 1.45, -1.36, {alto: 0.4, color: HIERRO, cada: 0.14});

  // Entrance gate, two leaves
  caja(3.6, 3.66, 0, 1.95, -1.4, -1.33, 'metal', HIERRO);
  caja(6.04, 6.1, 0, 1.95, -1.4, -1.33, 'metal', HIERRO);
  caja(4.82, 4.88, 0.08, 1.9, -1.4, -1.33, 'metal', HIERRO);
  for (const y of [0.16, 0.95, 1.68]) {
    caja(3.66, 6.04, y, y + 0.05, -1.39, -1.34, 'metal', HIERRO);
  }
  for (let i = 1; i < 18; i++) {
    const x = 3.63 + i * (2.44 / 18);
    caja(x - 0.011, x + 0.011, 0.1, 1.88, -1.376, -1.354, 'metal', HIERRO);
  }

  // Worn paint on the front wall
  const gastado = [[1.0, 0.85, 0.35, 0.14], [1.7, 0.82, 0.6, 0.12], [2.2, 0.76, 0.6, 0.2], [3.15, 0.9, 0.35, 0.18], [9.3, 0.85, 0.5, 0.13]];
  for (const [x, y, w, h] of gastado) {
    cuad([x, y + h * 0.3, -1.462], [x + w * 0.75, y, -1.462], [x + w, y + h * 0.6, -1.462], [x + w * 0.2, y + h, -1.462], 'liso', 0xb9bac0);
  }

  // ---------- Roof details ----------
  caja(8.0, 8.05, 5.85, 7.15, 0.13, 0.18, 'metal', 0x4a4a4c);
  cuad([7.7, 7.02, 0.12], [8.2, 6.96, 0.12], [8.3, 7.12, 0.3], [7.8, 7.18, 0.3], 'metal', 0x6d7072);
  caja(8.15, 8.18, 5.85, 7.42, 0.13, 0.16, 'metal', 0x4a4a4c);
  caja(8.11, 8.22, 7.32, 7.46, 0.11, 0.2, 'metal', 0x333335);
  // Inferred skylight and water tank housing
  caja(3.8, 6.2, 5.85, 6.1, 6.2, 8.6, 'liso', 0xb9b6ad);
  techo(3.9, 6.1, 6.3, 8.5, 6.12, 'vidrio', 0x8fa8a8);
  caja(1.0, 2.8, 5.85, 6.75, 11.8, 13.6, 'liso', 0xc9c6bc);

  // ---------- Back facade (inferred) ----------
  for (const [a, b] of [[0.8, 3.2], [3.9, 6.1], [6.8, 9.2]]) {
    ventana('fondo', a, b, 3.8, 5.2, D, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0});
  }
  ventana('fondo', 0.8, 3.2, 0.95, 2.3, D, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0});
  ventana('fondo', 6.8, 9.2, 0.95, 2.3, D, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0});
  ventana('fondo', 4.4, 5.6, 0.05, 2.3, D, {vidrio: 0x5d6b68, marco: 0x8f918c, nx: 2, ny: 1, saliente: 0});
}
