export const medidas = { ancho: 19.3, fondo: 12.0, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 19.3, X = 13.9, F = 1.2, B = 11.9;
  const blanco = 0xdcdcd8, beige = 0xb9a27c, gris = 0x77797a, negro = 0x1d1e20;
  const vid = 0x46525a, marcoB = 0xe6e6e2, crema = 0xcbb994, barra = 0xd6d4cb;

  // ---------- main volumes ----------
  caja(0, X, 0, 6.2, F, B, 'liso', blanco);
  caja(X, W, 0, 6.5, F, B, 'ladrillo', beige);

  // front yard slab and side walls
  caja(0, W, 0, 0.12, 0, F, 'concreto', 0x8b8880);
  caja(0, 0.2, 0, 2.8, 0, F, 'liso', blanco);
  caja(X - 0.12, X + 0.12, 0, 3.0, 0, F, 'liso', 0xc9c5ba);
  caja(W - 0.18, W, 0, 3.0, 0, F, 'ladrillo', beige);

  // ---------- roofs and parapets ----------
  techo(0.2, X - 0.1, F + 0.2, B - 0.2, 6.22, 'concreto', 0x74736f);
  caja(0, X, 6.2, 6.6, F, F + 0.2, 'liso', blanco);
  caja(0, X, 6.2, 6.6, B - 0.2, B, 'liso', blanco);
  caja(0, 0.2, 6.2, 6.6, F + 0.2, B - 0.2, 'liso', blanco);
  caja(0, X, 6.6, 6.7, F - 0.08, F + 0.25, 'concreto', 0x8d8d89);
  techo(X + 0.2, W - 0.2, F + 0.2, B - 0.2, 6.52, 'concreto', 0x7d7870);
  caja(X, W, 6.5, 6.88, F, F + 0.2, 'ladrillo', beige);
  caja(X, W, 6.5, 6.88, B - 0.2, B, 'ladrillo', beige);
  caja(X, X + 0.2, 6.2, 6.88, F + 0.2, B - 0.2, 'ladrillo', beige);
  caja(W - 0.2, W, 6.5, 6.88, F + 0.2, B - 0.2, 'ladrillo', beige);
  caja(X, W, 6.88, 7.0, F - 0.1, F + 0.25, 'concreto', 0xa39780);

  // ---------- white house: upper floor ----------
  const altas = [[1.0, 4.4], [5.4, 8.8], [9.9, 13.4]];
  for (const [a, b] of altas) {
    ventana('frente', a, b, 4.2, 5.6, F, {vidrio: vid, marco: 0x85898b, nx: 4, ny: 2, grosor: 0.07});
    caja(a - 0.1, b + 0.1, 4.08, 4.2, F - 0.14, F, 'concreto', 0xa9a9a5);
    caja(a - 0.1, b + 0.1, 5.62, 5.86, F - 0.12, F, 'liso', gris);
  }
  caja(0, X, 3.0, 3.14, F - 0.12, F, 'liso', 0xb9bab7);

  // white house: ground floor behind the gate
  ventana('frente', 0.9, 3.6, 0.9, 2.5, F, {vidrio: vid, marco: marcoB, nx: 3});
  ventana('frente', 4.8, 7.4, 0.9, 2.5, F, {vidrio: vid, marco: marcoB, nx: 3});
  caja(8.2, 9.2, 0.12, 2.4, F - 0.06, F, 'metal', 0x3a3431);
  caja(10.0, 13.2, 0.12, 2.6, F - 0.06, F, 'metal', 0x303236);
  for (let i = 1; i < 6; i++)
    caja(10.0, 13.2, 0.12 + i * 0.41, 0.15 + i * 0.41, F - 0.09, F - 0.06, 'metal', 0x4b4e52);

  // black street gate
  const g0 = 0.2, g1 = X - 0.12, gh = 2.65;
  for (const y of [0.16, 1.0, 1.85, gh - 0.07])
    caja(g0, g1, y, y + 0.07, 0.04, 0.1, 'metal', negro);
  const nb = 84;
  for (let i = 0; i <= nb; i++) {
    const x = g0 + (g1 - g0 - 0.035) * i / nb;
    caja(x, x + 0.035, 0.12, gh + 0.1, 0.05, 0.09, 'metal', negro);
  }
  for (let i = 0; i <= 6; i++) {
    const x = g0 + (g1 - g0 - 0.1) * i / 6;
    caja(x, x + 0.1, 0.12, gh + 0.12, 0.02, 0.12, 'metal', negro);
  }
  caja(g0, g1, 0.12, 0.62, 0.06, 0.08, 'metal', 0x25272a);

  // ---------- beige brick house: upper floor ----------
  caja(X, W, 6.15, 6.3, F - 0.08, F, 'concreto', crema);
  caja(X, W, 3.75, 3.9, F - 0.08, F, 'concreto', crema);
  const v0 = 15.5, v1 = 18.6;
  ventana('frente', v0, v1, 4.3, 6.0, F, {vidrio: 0x59646a, marco: marcoB, nx: 2, grosor: 0.09, saliente: 0.08});
  caja(v0 - 0.12, v1 + 0.12, 4.16, 4.3, F - 0.16, F, 'concreto', crema);
  // orange curtain and for-sale sign seen in the window
  pano('frente', 17.35, 18.48, 4.42, 5.88, F - 0.05, 'liso', 0xc99a78);
  aviso('frente', 15.75, 16.85, 4.45, 5.2, F - 0.05, 'SE VENDE', {fondo: 0xf0eeea, tinta: 0xc02a26});

  // sloping grey canopy
  const c0 = X - 0.12;
  inclinado(c0, W, 3.0, -0.4, 3.72, F, 'metal', gris);
  caja(c0, W, 2.86, 3.0, -0.4, -0.32, 'metal', 0x5f6263);
  cuad([c0, 2.96, -0.36], [W, 2.96, -0.36], [W, 3.66, F], [c0, 3.66, F], 'metal', 0x55585a);
  cuad([c0, 2.9, -0.38], [c0, 3.0, -0.38], [c0, 3.72, F], [c0, 2.9, F], 'metal', gris);
  cuad([W, 2.9, -0.38], [W, 3.0, -0.38], [W, 3.72, F], [W, 2.9, F], 'metal', gris);
  for (let i = 1; i < 8; i++) {
    const x = c0 + (W - c0) * i / 8;
    cuad([x - 0.02, 3.02, -0.4], [x + 0.02, 3.02, -0.4], [x + 0.02, 3.74, F], [x - 0.02, 3.74, F], 'metal', 0x8c8f90);
  }

  // ground floor behind the white bars
  pano('frente', X + 0.12, W - 0.18, 0.12, 2.9, F - 0.01, 'liso', 0x55504a);
  ventana('frente', 14.4, 16.6, 0.8, 2.5, F - 0.01, {vidrio: 0x30383d, marco: 0x8f8b82, nx: 3});
  caja(17.2, 18.3, 0.12, 2.45, F - 0.08, F, 'metal', 0x2c2a29);

  // white bar fence
  const f0 = X + 0.12, f1 = W - 0.18;
  caja(f0, f1, 0.12, 0.35, 0.02, 0.18, 'concreto', 0x9b968a);
  caja(f0, f1, 2.72, 2.86, 0.03, 0.15, 'metal', barra);
  caja(f0, f1, 1.4, 1.46, 0.07, 0.11, 'metal', barra);
  const nf = 17;
  for (let i = 0; i <= nf; i++) {
    const x = f0 + (f1 - f0 - 0.11) * i / nf;
    caja(x, x + 0.11, 0.35, 2.72, 0.04, 0.14, 'metal', barra);
  }
  // posts carrying the canopy edge
  for (const x of [f0, (f0 + f1) / 2 - 0.05, f1 - 0.1])
    caja(x, x + 0.1, 2.8, 3.12, -0.1, 0.12, 'metal', 0x5f6263);

  // ---------- back facade (inferred) ----------
  for (const [a, b] of [[1.2, 3.4], [5.8, 8.0], [10.4, 12.6]]) {
    ventana('fondo', a, b, 4.2, 5.5, B, {vidrio: vid, marco: marcoB, nx: 2});
    ventana('fondo', a, b, 1.0, 2.4, B, {vidrio: vid, marco: marcoB, nx: 2});
  }
  ventana('fondo', 15.4, 17.8, 4.3, 5.8, B, {vidrio: vid, marco: marcoB, nx: 2});
  caja(16.0, 17.0, 0, 2.3, B, B + 0.05, 'metal', 0x4a4743);
}
