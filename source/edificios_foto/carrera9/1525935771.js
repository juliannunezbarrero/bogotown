export const medidas = { ancho: 12, fondo: 16.6, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x8f5a45, WHITE = 0xd9d6cc, CREAM = 0xc9bd9c, DARK = 0x33322f;
  const GLASS = 0x2f3a40, TILE = 0x8a5a48, GREY = 0x8d8b85, FENCE = 0xc8c7c0;
  const X0 = 0.02, X1 = 11.88, ZB = 10.48;

  // ---------- Main volumes ----------
  caja(X0, X1, 0, 2.75, 0.8, ZB, 'ladrillo', BRICK);
  caja(X0, X1, 2.75, 3.0, -0.25, ZB, 'concreto', WHITE);
  caja(X0, X1, 3.0, 5.4, 0, ZB, 'ladrillo', BRICK);
  caja(X0, X1, 5.4, 5.72, -0.45, ZB, 'concreto', WHITE);
  // party wall fins and brick pier framing the recessed ground floor
  caja(X0, 0.25, 0, 2.75, 0, 0.8, 'ladrillo', BRICK);
  caja(11.65, X1, 0, 2.75, 0, 0.8, 'ladrillo', BRICK);
  caja(5.8, 6.1, 0, 2.75, 0, 0.8, 'ladrillo', BRICK);

  // ---------- Rear wing around the patio ----------
  caja(6.62, 9.98, 0, 2.9, ZB, 12.62, 'liso', CREAM);
  caja(6.62, X1, 0, 2.9, 12.62, 16.38, 'liso', CREAM);
  caja(6.62, 9.98, 2.9, 3.05, ZB, 12.62, 'concreto', GREY);
  caja(6.62, X1, 2.9, 3.05, 12.62, 16.38, 'concreto', GREY);

  // ---------- Low gabled roof, ridge parallel to the street ----------
  const yE = 5.72, yR = 6.65, zF = -0.45, zR = 5.0;
  inclinado(X0, X1, yE, zF, yR, zR, 'ladrillo', TILE);
  inclinado(X0, X1, yR, zR, yE, ZB, 'ladrillo', TILE);
  for (const x of [X0, X1]) {
    cuad([x, yE, zR], [x, yE, zF], [x, yR, zR], [x, yE, ZB], 'ladrillo', BRICK);
  }
  caja(X0, X1, yR - 0.08, yR + 0.07, zR - 0.13, zR + 0.13, 'liso', 0x75493b);
  // tile ribs on the street slope
  for (let i = 0; i <= 24; i++) {
    const x = X0 + 0.02 + i * (X1 - X0 - 0.12) / 24;
    inclinado(x, x + 0.08, yE + 0.035, zF, yR + 0.035, zR, 'liso', 0x75493b);
  }
  // chimney and water tank base
  caja(9.3, 9.95, 5.7, 7.15, 6.2, 6.85, 'ladrillo', BRICK);
  caja(9.22, 10.03, 7.15, 7.28, 6.12, 6.93, 'concreto', GREY);
  caja(3.0, 4.2, 5.7, 7.1, 6.6, 7.8, 'liso', 0x55585a);

  // ---------- Upper floor, main facade ----------
  const win = { vidrio: GLASS, marco: DARK, grosor: 0.07, saliente: 0.06 };
  ventana('frente', 0.45, 3.05, 3.95, 5.3, 0, { ...win, nx: 4, ny: 1 });
  ventana('frente', 3.3, 5.75, 3.95, 5.3, 0, { ...win, nx: 4, ny: 1 });
  ventana('frente', 6.35, 8.75, 3.95, 5.3, 0, { ...win, nx: 4, ny: 1 });
  ventana('frente', 9.35, 11.35, 3.95, 5.3, 0, { ...win, nx: 3, ny: 1 });
  caja(0.35, 5.85, 3.83, 3.94, -0.12, 0, 'concreto', WHITE);
  caja(6.25, 8.85, 3.83, 3.94, -0.12, 0, 'concreto', WHITE);
  caja(9.25, 11.45, 3.83, 3.94, -0.12, 0, 'concreto', WHITE);

  // ---------- Ground floor, recessed ----------
  // living room window
  ventana('frente', 0.6, 3.6, 0.8, 2.45, 0.8, { ...win, nx: 4, ny: 1 });
  caja(0.5, 3.7, 0.68, 0.79, 0.68, 0.8, 'concreto', WHITE);
  // entrance door with side light
  caja(4.05, 5.1, 0, 2.3, 0.72, 0.8, 'liso', 0x4c3426);
  caja(4.92, 4.98, 0.95, 1.2, 0.67, 0.72, 'metal', 0xb0aca0);
  ventana('frente', 5.15, 5.65, 0.1, 2.3, 0.8, { ...win, nx: 1, ny: 3 });
  caja(3.95, 5.75, 0, 0.12, 0.35, 0.8, 'concreto', GREY);
  // garage door
  caja(6.4, 9.0, 0, 2.4, 0.72, 0.8, 'metal', 0xb9b6ac);
  for (let i = 1; i < 10; i++) {
    const x = 6.4 + i * 0.26;
    caja(x - 0.015, x + 0.015, 0.05, 2.35, 0.69, 0.72, 'metal', 0x86847c);
  }
  // right-hand window
  ventana('frente', 9.5, 11.3, 0.9, 2.4, 0.8, { ...win, nx: 3, ny: 1 });
  caja(9.4, 11.4, 0.78, 0.89, 0.68, 0.8, 'concreto', WHITE);

  // ---------- White barred front enclosure ----------
  const f0 = -1.42, f1 = -1.3;
  caja(X0, X1, 0, 0.3, f0, f1, 'concreto', GREY);
  caja(X0, 0.18, 0, 2.0, f1, 0, 'ladrillo', BRICK);
  caja(11.72, X1, 0, 2.0, f1, 0, 'ladrillo', BRICK);
  for (const x of [X0, 3.85, 5.8, 9.1, 11.58]) {
    caja(x, x + 0.3, 0, 2.2, -1.46, -1.24, 'concreto', FENCE);
  }
  caja(X0, X1, 0.42, 0.5, -1.4, -1.32, 'metal', FENCE);
  caja(X0, X1, 1.86, 1.94, -1.4, -1.32, 'metal', FENCE);
  for (let i = 0; i < 66; i++) {
    const x = 0.2 + i * 0.175;
    caja(x, x + 0.065, 0.28, 2.1, -1.39, -1.33, 'metal', FENCE);
  }

  // ---------- Back facade ----------
  ventana('fondo', 0.8, 2.8, 3.9, 5.1, ZB, { ...win, nx: 3, ny: 1 });
  ventana('fondo', 3.7, 5.7, 3.9, 5.1, ZB, { ...win, nx: 3, ny: 1 });
  ventana('fondo', 7.0, 8.6, 3.9, 5.1, ZB, { ...win, nx: 2, ny: 1 });
  ventana('fondo', 10.2, 11.3, 4.1, 5.1, ZB, { ...win, nx: 2, ny: 1 });
  ventana('fondo', 0.8, 3.2, 0.1, 2.3, ZB, { ...win, nx: 3, ny: 1 });
  ventana('fondo', 4.0, 5.8, 0.9, 2.3, ZB, { ...win, nx: 2, ny: 1 });
  ventana('fondo', 7.4, 8.9, 1.0, 2.2, 16.38, { ...win, nx: 2, ny: 1 });
  ventana('fondo', 9.8, 11.2, 1.0, 2.2, 16.38, { ...win, nx: 2, ny: 1 });

  // Patio light; both long side facades stay as blank party walls
  ventana('der', 10.9, 12.2, 0.9, 2.2, 9.98, { ...win, saliente: 0.03, nx: 2, ny: 1 });
}
