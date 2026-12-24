export const medidas = { ancho: 9.7, fondo: 32.1, alto: 12.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.7, D = 32.1, ZB = 23;
  const beige = 0xc2ab7c, beigeCl = 0xd2c19a, blanco = 0xe4e5e4, gris = 0x8d8b86;
  const oscuro = 0x2b2d30, marron = 0x5a4030, azul = 0x1f4f86, rojo = 0xb52a2c;
  const vid = 0x46545c, marco = 0x4a4540;

  // ---- Main volumes ----
  caja(0, W, 0, 3.4, 0.35, ZB, 'liso', beige);        // recessed ground floor
  caja(0, W, 3.4, 9.5, 0, ZB, 'liso', beige);         // upper storeys
  caja(0, W, 0, 3.6, ZB, D, 'liso', 0xcfcbc0);        // low rear volume
  caja(2.6, W, 9.5, 12.1, 4.2, 18, 'liso', blanco);   // set-back top level
  caja(2.5, W, 12.1, 12.3, 4.0, 18.2, 'concreto', 0xb5b2aa);

  // ---- White party wall on the right, plain render on the left ----
  pano('der', 0.36, ZB, 0.02, 3.4, W, 'liso', blanco);
  pano('der', 0.02, ZB, 3.4, 9.5, W, 'liso', blanco);
  pano('izq', 0.36, ZB, 0.02, 3.4, 0, 'liso', 0xb9b2a2);
  pano('izq', 0.02, ZB, 3.4, 9.5, 0, 'liso', 0xb9b2a2);

  // ---- Main roof, parapets ----
  techo(0.2, W - 0.2, 0.2, ZB - 0.2, 9.52, 'concreto', gris);
  caja(0, W, 9.5, 10.1, 0, 0.2, 'liso', beige);
  caja(0, W, 10.1, 10.22, -0.1, 0.25, 'concreto', beigeCl);
  caja(0, 0.2, 9.5, 10.1, 0.2, ZB, 'liso', 0xb9b2a2);
  caja(W - 0.2, W, 9.5, 10.1, 0.2, 4.2, 'liso', blanco);
  caja(W - 0.2, W, 9.5, 10.1, 18, ZB, 'liso', blanco);
  caja(0.2, W - 0.2, 9.5, 10.1, ZB - 0.2, ZB, 'liso', beige);

  // ---- Piers of the ground floor ----
  const piers = [[0, 0.35], [2.75, 3.1], [4.35, 4.7], [9.35, W]];
  for (const q of piers) caja(q[0], q[1], 0, 3.4, 0, 0.35, 'liso', beigeCl);

  // ---- Floor bands on the facade ----
  caja(0, W, 3.3, 3.6, -0.14, 0, 'concreto', beigeCl);
  caja(0, W, 6.42, 6.62, -0.08, 0, 'concreto', beigeCl);
  caja(0, W, 9.3, 9.5, -0.08, 0, 'concreto', beigeCl);

  // ---- Upper windows: a small one on the left, a wide one on the right ----
  for (let f = 0; f < 2; f++) {
    const y = 4.35 + f * 3.0;
    ventana('frente', 1.0, 2.75, y, y + 1.6, 0, {vidrio: vid, marco: marco, nx: 2, ny: 1});
    ventana('frente', 4.3, 8.8, y, y + 1.6, 0, {vidrio: vid, marco: marco, nx: 4, ny: 1});
    caja(0.9, 2.85, y - 0.12, y, -0.12, 0, 'concreto', beigeCl);
    caja(4.2, 8.9, y - 0.12, y, -0.12, 0, 'concreto', beigeCl);
  }

  // ---- Left shop, red ----
  pano('frente', 0.35, 2.75, 2.5, 3.3, 0.34, 'liso', rojo);
  ventana('frente', 0.4, 1.7, 0.35, 2.45, 0.35, {vidrio: 0x35424a, marco: 0xd8d8d6, nx: 1, ny: 1});
  ventana('frente', 1.75, 2.7, 0.05, 2.45, 0.35, {vidrio: 0x35424a, marco: 0xd8d8d6, nx: 1, ny: 1});
  pano('frente', 0.35, 1.72, 0.02, 0.35, 0.34, 'liso', rojo);

  // ---- Brown entrance door to the upper floors ----
  pano('frente', 3.1, 4.35, 0.02, 2.45, 0.33, 'metal', marron);
  pano('frente', 3.71, 3.74, 0.05, 2.4, 0.32, 'liso', 0x2c1f18);
  caja(3.84, 3.89, 0.95, 1.35, 0.27, 0.35, 'metal', 0xb8b4a8);
  ventana('frente', 3.15, 4.3, 2.52, 3.2, 0.35, {vidrio: vid, marco: marron, nx: 2, ny: 1});

  // ---- Right shop, dark front with blue fascia ----
  pano('frente', 4.7, 9.35, 0.02, 3.3, 0.34, 'liso', oscuro);
  ventana('frente', 4.8, 7.0, 0.4, 2.45, 0.34, {vidrio: 0x33454f, marco: 0x24272b, nx: 2, ny: 1});
  ventana('frente', 7.08, 8.15, 0.05, 2.45, 0.34, {vidrio: 0x33454f, marco: 0x24272b, nx: 1, ny: 1});
  ventana('frente', 8.23, 9.28, 0.4, 2.45, 0.34, {vidrio: 0x33454f, marco: 0x24272b, nx: 1, ny: 1});
  caja(4.7, 9.35, 2.55, 3.25, -0.1, 0.35, 'liso', azul);
  pano('frente', 4.7, 9.35, 2.55, 2.63, -0.11, 'liso', 0xd9dde0);

  // ---- Top level: front and rear windows ----
  ventana('frente', 3.3, 5.5, 10.4, 11.7, 4.2, {vidrio: vid, marco: marco, nx: 2, ny: 1});
  ventana('frente', 6.3, 8.9, 10.4, 11.7, 4.2, {vidrio: vid, marco: marco, nx: 2, ny: 1});
  ventana('fondo', 4.2, 7.8, 10.4, 11.7, 18, {vidrio: vid, marco: marco, nx: 3, ny: 1});
  pano('izq', 6, 6.95, 9.55, 11.65, 2.58, 'metal', 0x77736b);

  // ---- Back facade ----
  for (let f = 0; f < 2; f++) {
    const y = 4.4 + f * 3.0;
    ventana('fondo', 0.9, 3.5, y, y + 1.4, ZB, {vidrio: vid, marco: marco, nx: 2, ny: 1});
    ventana('fondo', 4.4, 5.3, y + 0.5, y + 1.4, ZB, {vidrio: vid, marco: marco});
    ventana('fondo', 6.2, 8.8, y, y + 1.4, ZB, {vidrio: vid, marco: marco, nx: 2, ny: 1});
  }
  ventana('fondo', 1.2, 4.0, 1.0, 2.4, D - 0.06, {vidrio: vid, marco: marco, nx: 3, ny: 1, saliente: 0.05});
  pano('fondo', 1.2, 4.0, 1.0, 2.4, D, 'vidrio', vid);
  pano('fondo', 6.0, 7.1, 0.02, 2.3, D, 'metal', 0x77736b);

  // ---- Rear low roof and skylight ----
  techo(0.15, W - 0.15, ZB, D - 0.15, 3.62, 'concreto', gris);
  caja(3.3, 6.4, 3.6, 3.9, 25.5, 29.5, 'metal', 0x9a9c9c);
  techo(3.45, 6.25, 25.65, 29.35, 3.92, 'vidrio', 0x7d9097);

  // ---- Roof details ----
  caja(0.8, 1.9, 9.5, 10.7, 19.5, 20.6, 'liso', 0x33383c);
  caja(6.6, 7.6, 9.5, 10.3, 19.8, 20.8, 'metal', 0xa7a9a8);
}
