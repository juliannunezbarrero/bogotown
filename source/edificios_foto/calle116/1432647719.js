export const medidas = { ancho: 13.4, fondo: 20.6, alto: 23.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e6e3, W2 = 0xd6d6d2, V = 0x3f3a38, M = 0x2b2725, LAD = 0x7d4a3c, GR = 0x8d8a84, OSC = 0x1e1d1d;
  const op = { vidrio: V, marco: M, grosor: 0.06, saliente: 0.05 };
  const win = (c, a0, a1, y0, y1, p, nx = 1, ny = 1) => ventana(c, a0, a1, y0, y1, p, { ...op, nx, ny });
  const T = 18.4, B = 5.7, X = 10.4, ZB = 20.5;
  const filas = [6.75, 9.75, 12.75, 15.75]; // upper window sills

  // ---------- ground floor / semi-basement ----------
  caja(0, 0.2, 0, B, 0.9, 2.4, 'liso', W);
  caja(2.4, 3.5, 0, B, 0.9, 2.4, 'liso', W);
  caja(3.5, 6.5, 2.0, B, 0.9, 2.4, 'liso', W);
  caja(6.5, X, 0, B, 0.9, 2.4, 'liso', W);
  caja(0, X, 0, B, 2.4, 9.3, 'liso', W);

  // ---------- upper body, with the patio notch on the left ----------
  caja(0, X, B, T, 0.9, 9.3, 'liso', W);
  caja(4.8, X, 0, T, 9.3, 15.5, 'liso', W);
  caja(0.1, 1.9, 0, T, 12.4, 15.5, 'liso', W);
  caja(0.1, X, 0, T, 15.5, ZB, 'liso', W);

  // projecting front bay with chamfered right corner
  caja(0, 9.5, B, T, 0, 0.9, 'liso', W);
  cuad([9.5, B, 0], [X, B, 0.9], [X, T, 0.9], [9.5, T, 0], 'liso', W2);
  for (const y of [B, T]) cuad([9.5, y, 0], [9.95, y, 0.45], [X, y, 0.9], [9.5, y, 0.9], 'liso', W2);
  cuad([0, B, 0], [9.5, B, 0], [9.5, B, 0.9], [0, B, 0.9], 'liso', W2);

  // ribbon windows of the main facade
  const cortes = [0.12, 2.5, 2.9, 3.25, 5.0, 6.7, 7.05, 7.4, 9.47];
  for (const y of filas) {
    for (let i = 0; i < cortes.length - 1; i++) win('frente', cortes[i], cortes[i + 1], y, y + 1.65, 0);
    // chamfer pane
    const q = (t0, t1, y0, y1, d, m, c) => {
      const a = [9.5 + 0.9 * t0 + d, 0.9 * t0 - d], b = [9.5 + 0.9 * t1 + d, 0.9 * t1 - d];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
    };
    q(0, 0.88, y, y + 1.65, 0.02, 'metal', M);
    q(0.05, 0.82, y + 0.06, y + 1.59, 0.04, 'vidrio', V);
  }

  // ground-floor window
  const cg = [2.7, 4.3, 4.6, 6.2, 6.5, 7.9, 9.3];
  for (let i = 0; i < cg.length - 1; i++) win('frente', cg[i], cg[i + 1], 3.4, 5.1, 0.9);

  // garage, recessed behind bars
  pano('frente', 3.5, 6.5, 0, 2.0, 2.37, 'metal', OSC);
  caja(3.5, 6.5, 1.88, 2.0, 0.98, 1.06, 'metal', OSC);
  caja(3.5, 6.5, 0.9, 0.98, 0.98, 1.06, 'metal', OSC);
  for (let i = 0; i <= 20; i++) {
    const x = 3.5 + i * 0.148;
    caja(x, x + 0.04, 0, 1.95, 1.0, 1.04, 'metal', 0x2c2c2c);
  }

  // entrance: brick stairs, recessed door, sign
  const n = 12;
  for (let i = 0; i < n; i++) {
    caja(0.2, 2.4, 0, 2.2 * (i + 1) / n, -1.5 + i * 0.2, -1.3 + i * 0.2, 'ladrillo', LAD);
  }
  caja(0.2, 2.4, 0, 2.2, 0.9, 2.4, 'ladrillo', LAD);
  win('frente', 0.4, 2.2, 2.2, 4.8, 2.4, 3, 1);
  caja(2.4, 2.65, 0, 2.5, -0.9, 0.9, 'ladrillo', LAD);
  caja(0, 2.4, 5.05, B, 0.02, 0.2, 'liso', W);
  aviso('frente', 0.1, 2.3, 5.1, 5.65, 0.0, 'EDIFICIO', { fondo: 0xe8e8e4, tinta: 0x333333 });

  // planters and stone corner pier
  caja(6.6, X, 0, 0.55, -0.9, 0.9, 'ladrillo', LAD);
  caja(6.7, 8.6, 0.55, 1.15, 0.1, 0.9, 'liso', W);
  techo(6.75, 8.55, 0.15, 0.88, 1.17, 'liso', 0x4e6a35);
  techo(8.7, 10.3, -0.8, 0.85, 0.57, 'liso', 0x4e6a35);
  caja(9.95, 10.46, 0, 3.0, 0.8, 1.3, 'concreto', GR);

  // ---------- low side extension ----------
  caja(X, 13.35, 0, B, 3.9, ZB, 'liso', W);
  caja(X, 13.4, B, B + 0.12, 3.82, ZB, 'liso', W2);
  win('frente', 10.7, 13.0, 3.3, 5.0, 3.9, 3, 1);
  win('frente', 10.6, 12.7, 0.6, 1.2, 3.9, 3, 1);

  // ---------- right facade ----------
  for (const y of filas) {
    win('der', 1.7, 4.0, y, y + 1.65, X);
    win('der', 4.0, 4.35, y, y + 1.65, X);
    win('der', 4.35, 6.4, y, y + 1.65, X);
    win('der', 6.85, 7.7, y + 0.6, y + 1.5, X);
    // middle strip
    win('der', 8.75, 9.35, y + 0.6, y + 1.5, X);
    win('der', 9.5, 11.3, y + 0.6, y + 1.5, X, 2, 1);
    win('der', 11.5, 12.9, y + 0.6, y + 1.5, X, 2, 1);
    win('der', 13.1, 14.0, y + 0.6, y + 1.5, X);
    // rear strip
    win('der', 14.4, 14.9, y + 0.6, y + 1.5, X);
    win('der', 15.6, 19.8, y + 0.2, y + 1.6, X, 3, 1);
    // small vents
    caja(X, X + 0.04, y - 0.55, y - 0.3, 7.1, 7.4, 'metal', 0x9a9a96);
  }
  caja(X, X + 0.12, B, 21.1, 8.4, 8.54, 'liso', W2);
  caja(X, X + 0.12, B, T, 15.2, 15.34, 'liso', W2);

  // ---------- set-back top storey ----------
  const P = 21.2;
  caja(0, X, T, P, 5.5, 9.3, 'liso', W);
  caja(4.8, X, T, P, 9.3, 15, 'liso', W);
  inclinado(4.8, X, P, 15, T, 19.5, 'liso', 0xc9c8c3);
  for (const x of [4.8, X]) {
    cuad([x, T, 15], [x, T, 19.5], [x, (P + T) / 2, 17.25], [x, P, 15], 'liso', W);
  }
  // roof edges
  caja(X - 0.12, X + 0.06, P, P + 0.12, 5.5, 15, 'liso', W2);
  caja(0, X, P, P + 0.12, 5.44, 5.6, 'liso', W2);
  techo(0.1, 10.2, 5.6, 9.2, P + 0.02, 'concreto', 0xa9a7a1);
  techo(4.9, 10.2, 9.2, 14.9, P + 0.02, 'concreto', 0xa9a7a1);
  win('der', 5.9, 8.2, 18.8, 20.6, X, 2, 1);
  win('der', 8.9, 14.2, 19.1, 20.4, X, 4, 1);
  win('frente', 5.2, 9.8, 18.6, 20.6, 5.5, 4, 1);

  // front terrace
  techo(4.65, 10.3, 0.95, 5.4, T + 0.02, 'concreto', 0xa58d7c);
  baranda('frente', 4.65, 9.5, T, 0.08, { alto: 0.7, color: OSC, cada: 0.16 });
  baranda('der', 0.9, 5.5, T, X - 0.08, { alto: 0.7, color: OSC, cada: 0.16 });
  cuad([9.5, T + 0.64, 0.08], [10.32, T + 0.64, 0.9], [10.32, T + 0.7, 0.9], [9.5, T + 0.7, 0.08], 'metal', OSC);
  for (let i = 0; i <= 7; i++) {
    const t = i / 7 * 0.82;
    caja(9.48 + t, 9.51 + t, T, T + 0.68, 0.08 + t, 0.11 + t, 'metal', OSC);
  }

  // glazed penthouse at the left
  caja(0.1, 4.6, T, 20.05, 0.12, 5.5, 'vidrio', 0x6f7c80);
  const gl = { vidrio: 0x75858a, marco: 0x37383a, grosor: 0.06, saliente: 0.05 };
  ventana('frente', 0.1, 4.6, T, 20.05, 0.12, { ...gl, nx: 4, ny: 2 });
  ventana('der', 0.12, 5.45, T, 20.05, 4.6, { ...gl, nx: 4, ny: 2 });
  caja(0.05, 4.68, 20.05, 20.15, 0.06, 5.5, 'metal', 0x4a4b4c);

  // rear terrace railing
  baranda('der', 19.5, 20.45, T, X - 0.06, { alto: 0.9, color: OSC, cada: 0.16 });
  baranda('fondo', 0.2, 10.3, T, 20.42, { alto: 0.9, color: OSC, cada: 0.2 });

  // water tank and antenna
  caja(7.3, 9.1, P, 21.7, 6.0, 7.6, 'liso', W2);
  caja(7.6, 8.8, 21.7, 22.5, 6.2, 7.4, 'liso', 0x2f3437);
  caja(7.75, 8.65, 22.5, 22.65, 6.35, 7.25, 'liso', 0x2f3437);
  caja(9.6, 9.65, P, 23.6, 8.8, 8.85, 'metal', 0x55565a);
  caja(9.1, 10.15, 23.3, 23.34, 8.8, 8.84, 'metal', 0x55565a);
  for (let i = 0; i < 5; i++) {
    caja(9.12 + i * 0.24, 9.15 + i * 0.24 > 10.15 ? 10.15 : 9.15 + i * 0.24, 23.31, 23.34, 8.5, 9.14, 'metal', 0x55565a);
  }

  // ---------- back facade ----------
  for (const y of [3.4, ...filas]) {
    win('fondo', 0.8, 3.4, y, y + 1.5, ZB, 3, 1);
    win('fondo', 4.4, 5.4, y + 0.5, y + 1.5, ZB);
    win('fondo', 6.6, 9.6, y, y + 1.5, ZB, 3, 1);
    // patio windows
    win('fondo', 2.2, 4.4, y, y + 1.4, 9.3, 2, 1);
    win('izq', 10.2, 12.0, y, y + 1.4, 4.8, 2, 1);
    win('izq', 13.0, 14.8, y, y + 1.4, 4.8, 2, 1);
  }
  win('fondo', 10.9, 12.9, 3.3, 4.8, ZB, 2, 1);
  pano('fondo', 4.4, 5.4, 0, 2.2, 20.52, 'metal', 0x3a3a3a);
}
