export const medidas = { ancho: 19.9, fondo: 52.1, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1d20, NEGRO2 = 0x26262a, JUNTA = 0x101012;
  const ROJO = 0xb5322f, TEJA = 0xb8483f, GRIS = 0x77777a;
  const VID = 0x9fb0b6, VIDO = 0x3a464d, MARCO = 0xc4c8c8, OSC = 0x2c2c30;

  // ---------- main volumes ----------
  const F = 4.2, X0 = 2.3, X1 = 11.1, XR = 19.8, R = 6.0, H = 6.4;
  caja(X0, X1, 0, R, F, 32, 'liso', NEGRO);
  caja(X1, 12.1, 0, R, F, 7.4, 'liso', NEGRO);
  caja(12.1, XR, 0, R, F, 8.6, 'liso', NEGRO);
  caja(X0, X1, 0, 4.9, 32, 50, 'liso', NEGRO2);

  // roof surfaces
  techo(X0, X1, F, 32, R + 0.02, 'concreto', GRIS);
  techo(X1, 12.1, F, 7.4, R + 0.02, 'concreto', GRIS);
  techo(12.1, XR, F, 8.6, R + 0.02, 'concreto', GRIS);
  techo(X0, X1, 32, 50, 4.92, 'concreto', GRIS);

  // parapets with a thin metal cap
  function parapeto(x0, x1, z0, z1, y0, y1) {
    caja(x0, x1, y0, y1 - 0.05, z0, z1, 'liso', NEGRO);
    caja(x0, x1, y1 - 0.05, y1, z0, z1, 'metal', 0x3b3b3e);
  }
  parapeto(X0, XR, F, F + 0.2, R, H);
  parapeto(X0, X0 + 0.2, F + 0.2, 32, R, H);
  parapeto(X1 - 0.2, X1, 7.4, 32, R, H);
  parapeto(X0 + 0.2, X1 - 0.2, 31.8, 32, R, H);
  parapeto(XR - 0.2, XR, F + 0.2, 8.6, R, H);
  parapeto(12.1, XR - 0.2, 8.4, 8.6, R, H);
  parapeto(X1 - 0.2, 12.1, 7.2, 7.4, R, H);
  parapeto(12.1, 12.3, 7.4, 8.4, R, H);
  parapeto(X0, X0 + 0.2, 32, 50, 4.9, 5.25);
  parapeto(X1 - 0.2, X1, 32, 50, 4.9, 5.25);
  parapeto(X0 + 0.2, X1 - 0.2, 49.8, 50, 4.9, 5.25);

  // ---------- subtle cladding joints ----------
  for (let y = 0.9; y < 6; y += 0.9) {
    pano('frente', X0, XR, y, y + 0.025, F - 0.012, 'liso', JUNTA);
    pano('izq', F, 32, y, y + 0.025, X0 - 0.012, 'liso', JUNTA);
    pano('der', 8.7, 32, y, y + 0.025, X1 + 0.012, 'liso', JUNTA);
  }
  for (let z = 8.2; z < 31; z += 4) {
    pano('izq', z, z + 0.025, 0, R, X0 - 0.014, 'liso', JUNTA);
  }

  // ---------- main facade: red bands and windows ----------
  function franja(a0, a1, y) { caja(a0, a1, y, y + 0.17, F - 0.22, F, 'liso', ROJO); }
  caja(X0, X0 + 0.55, 0, H, F - 0.12, F, 'liso', ROJO); // red corner panel
  franja(2.85, 5.6, 5.3);
  franja(5.4, 10.4, 3.62);
  franja(11.7, 16.3, 5.3);
  franja(12.7, 16.8, 3.62);

  // upper floor
  ventana('frente', 4.35, 5.0, 3.95, 5.15, F, {vidrio: VID, marco: MARCO});
  ventana('frente', 5.2, 5.85, 3.95, 5.15, F, {vidrio: VID, marco: MARCO});
  ventana('frente', 8.1, 9.8, 3.95, 5.2, F, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 12.6, 15.4, 3.9, 5.1, F, {vidrio: VIDO, marco: OSC, nx: 3});
  ventana('frente', 17.7, 18.7, 3.95, 5.1, F, {vidrio: VIDO, marco: OSC});

  // ground floor, mostly hidden by the street wall
  ventana('frente', 4.3, 5.9, 1.0, 2.7, F, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 8.1, 9.8, 1.0, 2.9, F, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 12.8, 15.2, 0.05, 2.7, F, {vidrio: VIDO, marco: OSC, nx: 2});
  caja(12.4, 15.6, 2.85, 3.0, F - 0.8, F, 'metal', OSC);
  ventana('frente', 16.8, 18.7, 1.0, 2.7, F, {vidrio: VIDO, marco: OSC, nx: 2});

  // ---------- left side: blank black wall with one long red band ----------
  caja(X0 - 0.2, X0, 4.75, 4.95, 9, 18.5, 'liso', ROJO);
  caja(X0 - 0.2, X0, 4.75, 4.95, 23, 29, 'liso', ROJO);

  // ---------- right side and rear (inferred) ----------
  for (let i = 0; i < 4; i++) {
    const z = 11 + i * 5.2;
    ventana('der', z, z + 1.7, 3.95, 5.15, X1, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('der', z, z + 1.7, 1.0, 2.6, X1, {vidrio: VID, marco: MARCO, nx: 2});
    caja(X1, X1 + 0.15, 3.62, 3.79, z - 0.4, z + 2.1, 'liso', ROJO);
  }
  for (let i = 0; i < 3; i++) {
    const z = 34.5 + i * 5;
    ventana('der', z, z + 2, 2.6, 3.9, X1, {vidrio: VIDO, marco: OSC, nx: 2});
  }
  ventana('fondo', 3.6, 5.6, 2.6, 3.9, 50, {vidrio: VIDO, marco: OSC, nx: 2});
  ventana('fondo', 7.8, 9.8, 2.6, 3.9, 50, {vidrio: VIDO, marco: OSC, nx: 2});
  pano('fondo', 6.2, 7.2, 0, 2.2, 50.02, 'metal', 0x3c3c40);
  ventana('fondo', 13.6, 15.2, 3.95, 5.1, 8.6, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 16.8, 18.4, 3.95, 5.1, 8.6, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- street wall with red coping ----------
  const h1 = 2.7, h2 = 3.3;
  caja(1.6, 10.8, 0, h1, 0.12, 0.37, 'liso', NEGRO);
  caja(1.6, 10.8, h1, h1 + 0.14, 0.02, 0.45, 'liso', TEJA);
  caja(1.6, 1.85, 0, h1, 0.37, F, 'liso', NEGRO);
  caja(1.6, 1.93, h1, h1 + 0.14, 0.45, F, 'liso', TEJA);
  caja(1.6, X0, 0, h1, F - 0.2, F, 'liso', NEGRO);
  caja(1.93, X0, h1, h1 + 0.14, F - 0.22, F, 'liso', TEJA);
  // step up
  caja(10.8, 11.02, 0, h2, 0.12, 1.4, 'liso', NEGRO);
  caja(10.75, 11.05, h2, h2 + 0.14, 0.12, 1.42, 'liso', TEJA);
  // oblique stretch following the lot
  const xa = 11.0, xb = 19.85, za = 1.14, zb = 2.83, g = 0.27;
  function oblicuo(y0, y1, d, color) {
    const a = za + d, b = zb + d, c = za + g, e = zb + g;
    cuad([xa, y0, a], [xb, y0, b], [xb, y1, b], [xa, y1, a], 'liso', color);
    cuad([xb, y0, e], [xa, y0, c], [xa, y1, c], [xb, y1, e], 'liso', color);
    cuad([xa, y1, a], [xb, y1, b], [xb, y1, e], [xa, y1, c], 'liso', color);
    cuad([xb, y0, b], [xb, y0, e], [xb, y1, e], [xb, y1, b], 'liso', color);
  }
  oblicuo(0, h2, 0.03, NEGRO);
  oblicuo(h2, h2 + 0.14, 0, TEJA);
  caja(19.6, 19.85, 0, h2, 3.0, F + 0.1, 'liso', NEGRO);
  caja(19.55, 19.87, h2, h2 + 0.14, 3.0, F, 'liso', TEJA);

  // ---------- rooftop flues and equipment ----------
  caja(3.4, 3.6, R, 7.15, 13, 13.2, 'metal', 0x85888a);
  caja(3.33, 3.67, 7.15, 7.3, 12.93, 13.27, 'metal', 0x6b6e70);
  caja(4.2, 4.45, R, 6.9, 29, 29.25, 'metal', 0x85888a);
  caja(7.2, 8.6, R, 6.75, 20, 21.2, 'metal', 0x9a9c9c);
  caja(7.2, 8.6, R, 6.75, 22.2, 23.4, 'metal', 0x9a9c9c);
}
