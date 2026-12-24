export const medidas = { ancho: 12, fondo: 19.6, alto: 6.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e9e6, CORNISA = 0xb9b3a2, TAPA = 0x6f6a5e, MARCO = 0x35332f;
  const VID = 0x8b9494, VOSC = 0x3d4649, GRIS = 0x9a9a98, OSC = 0x2b2b2a, LOSA = 0xc9c7c0;
  const W = 11.9, F = 14.2, Y1 = 2.6, YS = 3.95, YD = 5.38, YT = 5.72;
  const X = 5.2, R = 1.3;

  // security grille embedded in the window plane
  function reja(a0, a1, y0, y1, p, paso, pasoY, color){
    const n = Math.max(2, Math.round((a1 - a0) / paso));
    for (let i = 1; i < n; i++){
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.01, x + 0.01, y0, y1, p - 0.045, p + 0.02, 'metal', color);
    }
    const m = Math.max(2, Math.round((y1 - y0) / pasoY));
    for (let j = 1; j < m; j++){
      const y = y0 + (y1 - y0) * j / m;
      caja(a0, a1, y - 0.01, y + 0.01, p - 0.04, p + 0.02, 'metal', color);
    }
  }

  // ---------- Volumes ----------
  caja(0, W, 0, Y1, 1.0, F, 'concreto', BLANCO);            // recessed ground floor
  caja(0, X, Y1, YT, 0, F, 'concreto', BLANCO);             // upper floor, left
  caja(X, W, Y1, YT, R, F, 'concreto', BLANCO);             // upper floor, right (behind balcony)
  caja(0, 5.7, 0, 5.3, F, 19.4, 'concreto', 0xdedcd6);      // rear wing

  // Balcony on the right half
  caja(X, W, Y1, 2.85, 0, R, 'concreto', BLANCO);
  caja(X, W, 2.85, YS, 0, 0.16, 'concreto', BLANCO);
  caja(X, W, YS, YS + 0.05, -0.05, 0.2, 'concreto', LOSA);
  caja(X, W, YD, YT, 0, R, 'concreto', BLANCO);
  caja(11.6, W, 2.85, YS, 0.16, R, 'ladrillo', GRIS);
  caja(11.6, W, YS + 0.05, YD, 0, R, 'ladrillo', GRIS);

  // Ground floor side walls and central pier
  caja(0, 0.18, 0, Y1, 0, 1.0, 'concreto', BLANCO);
  caja(W - 0.18, W, 0, Y1, 0, 1.0, 'concreto', BLANCO);
  caja(5.0, 5.4, 0, Y1, 0.05, 1.0, 'ladrillo', GRIS);

  // ---------- Cornice and roof ----------
  caja(0, X, YD + 0.06, YT, -0.14, 0, 'concreto', CORNISA);
  caja(X, W, YD + 0.06, YT, -0.1, 0, 'concreto', CORNISA);
  caja(0, W, YT, YT + 0.08, -0.2, 0.25, 'metal', TAPA);
  caja(0, 0.18, YT, YT + 0.08, 0.25, F, 'concreto', CORNISA);
  caja(W - 0.18, W, YT, YT + 0.08, 0.25, F, 'concreto', CORNISA);
  caja(0.18, W - 0.18, YT, YT + 0.08, F - 0.2, F, 'concreto', CORNISA);
  techo(0.18, W - 0.18, 0.25, F - 0.2, YT + 0.02, 'concreto', 0x85827a);
  caja(X - 0.08, X + 0.08, YT, YT + 0.12, 0.25, F - 0.2, 'concreto', CORNISA);
  for (const x of [2.2, 8.2]){
    caja(x, x + 1.4, YT, 5.95, 6.5, 8.1, 'concreto', LOSA);
    techo(x + 0.1, x + 1.3, 6.6, 8.0, 5.97, 'vidrio', 0x9fb0b5);
  }
  caja(0, 5.7, 5.3, 5.38, F, 19.5, 'concreto', CORNISA);

  // ---------- Upper floor, left: long gridded window ----------
  ventana('frente', 1.02, 4.88, 4.0, 5.38, 0, {vidrio: VID, marco: MARCO, nx: 5, ny: 1, grosor: 0.06});
  reja(1.08, 4.82, 4.06, 5.32, 0, 0.19, 0.21, 0x5b5b57);
  caja(0.96, 4.94, 3.9, 3.99, -0.1, 0, 'concreto', 0x8d877a);

  // ---------- Upper floor, right: recessed windows ----------
  ventana('frente', 5.3, 7.15, 3.75, 5.34, R, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.07});
  reja(5.37, 7.08, 3.82, 5.27, R, 0.19, 0.21, 0x5b5b57);
  ventana('frente', 7.95, 8.75, 2.88, 5.34, R, {vidrio: VOSC, marco: OSC, nx: 1, ny: 1, grosor: 0.09});
  ventana('frente', 8.75, 11.3, 3.6, 5.34, R, {vidrio: 0x727c7e, marco: OSC, nx: 3, ny: 1, grosor: 0.07});
  reja(8.82, 11.23, 4.45, 5.27, R, 0.2, 0.21, 0x5b5b57);

  // ---------- Downpipes, lamps ----------
  caja(5.12, 5.27, Y1, 5.98, -0.17, 0.0, 'liso', 0xd6d6d2);
  caja(5.07, 5.32, 5.95, 6.08, -0.22, 0.05, 'liso', 0xc6c6c2);
  caja(5.27, 11.5, Y1 + 0.02, Y1 + 0.12, -0.09, 0, 'liso', 0xd6d6d2);
  caja(0.03, 0.11, 0, 6.0, -0.1, 0, 'metal', 0x9b9d9c);
  caja(0.2, 0.26, Y1, 5.95, -0.1, 0, 'metal', 0x8b8d8c);
  caja(0.55, 0.75, 3.5, 3.6, -0.22, 0, 'liso', 0xc9c6bd);
  caja(8.5, 8.82, 2.76, 2.96, -0.2, 0, 'metal', OSC);
  pano('frente', 8.53, 8.79, 2.79, 2.93, -0.205, 'liso', 0xd9dcd8);
  caja(6.5, 6.62, 2.8, 2.95, -0.18, 0, 'liso', 0xbdbbb4);
  caja(10.6, 10.72, 2.8, 2.95, -0.18, 0, 'liso', 0xbdbbb4);
  caja(11.1, 11.22, 3.45, 3.58, -0.18, 0, 'liso', 0xbdbbb4);

  // ---------- Ground floor (dark, behind the garden fence) ----------
  caja(0.18, 5.0, 2.3, Y1, 0.94, 1.0, 'liso', OSC);
  caja(5.4, W - 0.18, 2.3, Y1, 0.94, 1.0, 'liso', OSC);
  ventana('frente', 0.45, 3.35, 0.5, 2.28, 1.0, {vidrio: VOSC, marco: OSC, nx: 4, ny: 1});
  reja(0.52, 3.28, 0.57, 2.21, 1.0, 0.16, 0.55, 0x1d1d1d);
  caja(0.4, 3.4, 0.42, 0.5, 0.9, 1.0, 'concreto', LOSA);
  caja(3.7, 4.7, 0, 2.28, 0.93, 1.0, 'liso', 0x4a3427);
  ventana('frente', 3.95, 4.45, 1.3, 2.1, 0.93, {vidrio: VOSC, marco: OSC, grosor: 0.05, saliente: 0.03});
  caja(5.75, 6.75, 0, 2.28, 0.93, 1.0, 'liso', 0x4a3427);
  ventana('frente', 6.0, 6.5, 1.3, 2.1, 0.93, {vidrio: VOSC, marco: OSC, grosor: 0.05, saliente: 0.03});
  ventana('frente', 7.15, 11.4, 0.3, 2.28, 1.0, {vidrio: VOSC, marco: OSC, nx: 5, ny: 1});
  reja(7.22, 11.33, 0.37, 2.21, 1.0, 0.16, 0.6, 0x1d1d1d);
  caja(7.1, 11.45, 0.22, 0.3, 0.9, 1.0, 'concreto', LOSA);

  // ---------- Back ----------
  for (const [a, b] of [[6.4, 8.4], [9.2, 11.2]]){
    ventana('fondo', a, b, 3.75, 5.1, F, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    caja(a - 0.05, b + 0.05, 3.65, 3.74, F, F + 0.0 + 0.04, 'concreto', LOSA);
  }
  ventana('fondo', 6.4, 8.6, 0.1, 2.25, F, {vidrio: VOSC, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 9.4, 11.2, 0.9, 2.25, F, {vidrio: VOSC, marco: MARCO, nx: 2, ny: 1});
  rejilla(0.5, 5.2, 0.9, 2.2, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 19.4, {vidrio: VOSC, marco: MARCO, nx: 2});
    ventana('fondo', a0, a1, y0 + 2.8, y1 + 2.8, 19.4, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.3, margenY: 0});
  // Rear wing windows facing the patio
  ventana('der', 15.4, 17.6, 0.9, 2.2, 5.7, {vidrio: VOSC, marco: MARCO, nx: 3});
  ventana('der', 15.4, 17.6, 3.7, 5.0, 5.7, {vidrio: VID, marco: MARCO, nx: 3});
}
