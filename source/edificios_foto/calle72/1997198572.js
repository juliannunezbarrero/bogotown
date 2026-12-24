export const medidas = { ancho: 19.7, fondo: 17.8, alto: 23.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xcbb88f, PIEDRA2 = 0xbba77e, GRIS = 0x8f8e88, BLANCO = 0xe6e3da;
  const OSC = 0x2b2a2b, MED = 0x59605f, CLARO = 0x8fa9b8, CORT = 0x8d8c83;
  const MARCO = 0xc9c8c2, MOSC = 0x3a3632, TECHO = 0x77746c;
  const F = 0.1, B = 17.7, T = 12.9, R = 19.3;
  const X1 = 0.8, X2 = 1.6, X3 = 0.2;

  // ---------- Volumes ----------
  // ground floor, set back under the upper storeys
  caja(X2, R, 0, 3.5, 1.1, B, 'concreto', PIEDRA2);
  caja(X3, X2, 0, 3.5, 8.5, B, 'concreto', PIEDRA2);
  cuad([X1, 3.5, F], [R, 3.5, F], [R, 3.5, 1.1], [X1, 3.5, 1.1], 'liso', 0xb9b2a2);
  cuad([X1, 3.5, 1.1], [X2, 3.5, 1.1], [X2, 3.5, 1.8], [X1, 3.5, 1.8], 'liso', 0xb9b2a2);
  // main tower, floors 2 to 6, following the stepped left boundary
  caja(X1, T, 3.5, 16.9, F, 1.8, 'concreto', PIEDRA);
  caja(X2, T, 3.5, 16.9, 1.8, B, 'concreto', PIEDRA);
  caja(X3, X2, 3.5, 16.9, 8.5, B, 'concreto', PIEDRA);
  // lower right wing with parapet
  caja(T, R, 3.5, 10.4, F, B, 'concreto', PIEDRA);
  caja(T, R, 10.4, 11.1, F, F + 0.25, 'concreto', PIEDRA);
  caja(R - 0.25, R, 10.4, 11.1, F + 0.25, B - 0.25, 'concreto', GRIS);
  caja(T, R, 10.4, 11.1, B - 0.25, B, 'concreto', PIEDRA);
  techo(T, R - 0.25, F + 0.25, B - 0.25, 10.43, 'concreto', TECHO);
  // grey blank party wall on the right, with panel joints
  pano('der', F, B, 0, 11.1, R + 0.02, 'concreto', GRIS);
  for (let y = 1.4; y < 11; y += 1.4) pano('der', F, B, y, y + 0.03, R + 0.035, 'liso', 0x74736e);
  for (let z = 1.9; z < 17; z += 1.8) pano('der', z, z + 0.03, 0, 11.1, R + 0.035, 'liso', 0x7b7a75);
  // penthouse: set-back body and projecting centre block
  caja(2.4, T, 16.9, 21, 2.2, B, 'concreto', PIEDRA);
  caja(4.1, 8.6, 16.9, 20.3, F, 2.2, 'concreto', PIEDRA);
  caja(4.0, 8.7, 20.3, 20.5, F - 0.08, 2.2, 'concreto', PIEDRA2);
  techo(X1, 4.1, F, 2.2, 16.93, 'concreto', TECHO);
  techo(8.6, T, F, 2.2, 16.93, 'concreto', TECHO);
  techo(X2, 2.4, 2.2, B, 16.93, 'concreto', TECHO);
  techo(X3, X2, 8.5, B, 16.93, 'concreto', TECHO);

  // ---------- Roof ----------
  techo(2.6, T - 0.2, 2.4, B - 0.2, 21.03, 'concreto', TECHO);
  caja(2.4, T, 21, 21.3, 2.2, 2.4, 'concreto', PIEDRA2);
  caja(2.4, T, 21, 21.3, B - 0.2, B, 'concreto', PIEDRA2);
  caja(2.4, 2.6, 21, 21.3, 2.4, B - 0.2, 'concreto', PIEDRA2);
  caja(T - 0.2, T, 21, 21.3, 2.4, B - 0.2, 'concreto', PIEDRA2);
  caja(5.5, 8.7, 21, 22, 9.5, 13, 'concreto', PIEDRA2);
  techo(5.5, 8.7, 9.5, 13, 22.02, 'concreto', TECHO);
  for (const [x, z] of [[4, 4.5], [6.8, 5.5]]) {
    caja(x, x + 0.05, 21, 23.1, z, z + 0.05, 'metal', 0x6d6d6d);
    caja(x - 0.6, x + 0.65, 22.8, 22.84, z, z + 0.04, 'metal', 0x6d6d6d);
    caja(x - 0.4, x + 0.45, 22.4, 22.44, z, z + 0.04, 'metal', 0x6d6d6d);
  }
  // plant on the wing roof
  caja(16.6, 18.4, 10.4, 11.5, 11, 13, 'metal', 0x8b8d8d);

  // ---------- Main facade ----------
  const sill = (a, b, y) => caja(a, b, y - 0.12, y, F - 0.14, F, 'concreto', PIEDRA2);
  const pier = (a, b, y0, y1) => caja(a, b, y0, y1, F - 0.1, F, 'liso', BLANCO);

  // floors 2 and 3: three window groups separated by white piers
  for (const [y0, y1, izq, cen] of [[4.2, 5.75, MED, CORT], [7.0, 8.6, CORT, 0x4a4340]]) {
    ventana('frente', 0.9, 6.15, y0, y1, F, {vidrio: izq, marco: MARCO, nx: 6});
    ventana('frente', 6.6, 12.1, y0, y1, F, {vidrio: cen, marco: MARCO, nx: 4});
    ventana('frente', 12.6, 17.0, y0, y1, F, {vidrio: CORT, marco: MARCO, nx: 4});
    pier(6.15, 6.6, y0 - 0.05, y1 + 0.05);
    pier(12.1, 12.6, y0 - 0.05, y1 + 0.05);
    sill(X1, 17.1, y0 - 0.05);
    ventana('izq', 0.25, 1.7, y0, y1, X1, {vidrio: izq, marco: MARCO, nx: 2});
  }

  // floors 4 and 5
  ventana('frente', 1.0, 2.1, 9.6, 11.1, F, {vidrio: MED, marco: MARCO});
  aviso('frente', 1.1, 2.0, 10.1, 10.8, F - 0.09, 'SE ARRIENDA', {fondo: 0xe9e4e0, tinta: 0xb3262b});
  ventana('frente', 2.6, 5.9, 9.5, 11.3, F, {vidrio: MED, marco: BLANCO, nx: 4, ny: 2});
  ventana('frente', 2.6, 5.9, 11.75, 13.7, F, {vidrio: MED, marco: BLANCO, nx: 4, ny: 2});
  caja(2.5, 5.9, 11.35, 11.7, F - 0.16, F, 'liso', BLANCO);
  pano('frente', 3.9, 4.6, 10.55, 10.85, F - 0.09, 'liso', 0xd9c51f);
  pier(5.9, 6.4, 9.35, 13.85);
  // double-height window
  ventana('frente', 6.4, 10.3, 9.4, 13.8, F, {vidrio: 0x504e4a, marco: MARCO, nx: 5, ny: 2, saliente: 0.08});
  caja(6.4, 10.3, 11.5, 11.62, F - 0.12, F, 'metal', MARCO);
  sill(2.5, 10.4, 9.35);
  // small window just above the wing parapet
  ventana('frente', 10.7, 12.6, 11.15, 11.75, F, {vidrio: OSC, marco: BLANCO, nx: 2});
  caja(10.3, T, 11.8, 12.0, F - 0.12, F, 'concreto', PIEDRA2);

  // floor 6
  ventana('frente', 0.9, 6.1, 14.9, 16.15, F, {vidrio: OSC, marco: MOSC, nx: 5});
  pier(6.1, 6.4, 14.85, 16.2);
  ventana('frente', 6.4, 11.9, 14.9, 16.15, F, {vidrio: CLARO, marco: BLANCO, nx: 4});
  sill(X1, 12.0, 14.85);
  ventana('izq', 0.25, 1.7, 14.9, 16.15, X1, {vidrio: OSC, marco: MOSC, nx: 2});

  // floor 7: centre block, terraces and set-back glazing
  ventana('frente', 4.4, 8.35, 17.1, 19.5, F, {vidrio: OSC, marco: MOSC, nx: 4, ny: 2});
  ventana('frente', 2.6, 4.0, 17.1, 19.6, 2.2, {vidrio: OSC, marco: MOSC, nx: 2});
  ventana('frente', 8.9, 12.5, 17.1, 19.7, 2.2, {vidrio: MED, marco: MOSC, nx: 4, ny: 2});
  baranda('frente', X1 + 0.05, 4.1, 16.9, F + 0.08, {alto: 1.25, color: MOSC, vidrio: 0x3b3a3a});
  baranda('frente', 8.6, T - 0.05, 16.9, F + 0.08, {alto: 1.2, color: MOSC, vidrio: 0x55585a});
  baranda('der', F + 0.1, 2.2, 16.9, T - 0.08, {alto: 1.2, color: MOSC, vidrio: 0x55585a});
  baranda('izq', F + 0.1, 1.8, 16.9, X1 + 0.08, {alto: 1.25, color: MOSC, vidrio: 0x3b3a3a});
  baranda('izq', 1.8, 8.5, 16.9, X2 + 0.08, {alto: 1.25, color: MOSC, vidrio: 0x3b3a3a});
  baranda('izq', 8.5, B - 0.05, 16.9, X3 + 0.08, {alto: 1.25, color: MOSC, vidrio: 0x3b3a3a});
  // slanted glass screen at the right end of the terrace
  cuad([T - 0.06, 18.1, F + 0.15], [T - 0.06, 18.1, 2.2], [T - 0.06, 20.2, 2.2], [T - 0.06, 18.3, F + 0.15], 'vidrio', 0x45484a);

  // ---------- Ground floor ----------
  const G = 1.1;
  for (const x of [X1, 6.15, 12.1, 18.75])
    caja(x, x + 0.5, 0, 3.5, F + 0.05, F + 0.55, 'concreto', PIEDRA2);
  // corner shop, green
  pano('frente', X2, 6.15, 2.6, 3.4, G - 0.03, 'liso', 0x24523a);
  ventana('frente', 1.7, 3.2, 0.5, 2.5, G, {vidrio: MED, marco: MOSC, nx: 2});
  ventana('frente', 3.35, 4.6, 0.05, 2.5, G, {vidrio: OSC, marco: MOSC, nx: 2});
  ventana('frente', 4.75, 6.1, 0.5, 2.5, G, {vidrio: MED, marco: MOSC, nx: 2});
  inclinado(X1, 6.1, 2.75, -0.5, 3.35, F, 'liso', 0x3f8a62);
  // central shop, light fascia
  pano('frente', 6.6, 9.3, 2.6, 3.4, G - 0.03, 'liso', 0xe4e1d8);
  ventana('frente', 6.7, 8.0, 0.05, 2.5, G, {vidrio: OSC, marco: MARCO, nx: 2});
  ventana('frente', 8.1, 9.25, 0.5, 2.5, G, {vidrio: MED, marco: MARCO, nx: 2});
  // restaurant, red-brown fascia
  pano('frente', 9.4, 12.6, 2.6, 3.4, G - 0.03, 'liso', 0x8a3527);
  ventana('frente', 9.5, 11.0, 0.5, 2.5, G, {vidrio: MED, marco: MOSC, nx: 2});
  ventana('frente', 11.1, 12.5, 0.05, 2.5, G, {vidrio: OSC, marco: MOSC, nx: 2});
  // dark glazed entrance at the right
  pano('frente', 12.7, 18.7, 2.75, 3.4, G - 0.03, 'liso', 0x4a3b30);
  ventana('frente', 12.8, 15.2, 0.05, 2.7, G, {vidrio: OSC, marco: MOSC, nx: 3});
  ventana('frente', 15.4, 18.6, 0.05, 2.7, G, {vidrio: OSC, marco: MOSC, nx: 4});

  // ---------- Left facade ----------
  // ground-floor shops
  pano('izq', 1.9, 8.2, 2.6, 3.4, X2 - 0.03, 'liso', 0x24523a);
  ventana('izq', 2.0, 4.8, 0.4, 2.5, X2, {vidrio: MED, marco: MOSC, nx: 3});
  ventana('izq', 5.2, 8.0, 0.05, 2.5, X2, {vidrio: OSC, marco: MOSC, nx: 3});
  ventana('izq', 9.2, 12.4, 0.4, 2.5, X3, {vidrio: MED, marco: MOSC, nx: 3});
  pano('izq', 13.2, 16.6, 0, 2.7, X3 - 0.03, 'metal', 0x7d7b74);
  // narrow high strips on floors 2, 3 and 5
  for (const [y0, y1] of [[5.05, 5.7], [7.9, 8.55], [12.6, 13.4]]) {
    ventana('izq', 2.2, 8.1, y0, y1, X2, {vidrio: MED, marco: MARCO, nx: 6});
    ventana('izq', 9.0, 13.0, y0, y1, X3, {vidrio: MED, marco: MARCO, nx: 4});
    ventana('izq', 14.4, 16.6, y0 - 0.7, y1, X3, {vidrio: OSC, marco: MARCO, nx: 2});
  }
  // floor 4: larger windows
  for (const [a, b] of [[2.2, 4.9], [5.4, 8.1]])
    ventana('izq', a, b, 9.6, 11.2, X2, {vidrio: MED, marco: BLANCO, nx: 3});
  for (const [a, b] of [[9.1, 11.6], [12.1, 14.2], [14.8, 16.8]])
    ventana('izq', a, b, 9.6, 11.2, X3, {vidrio: MED, marco: BLANCO, nx: 2});
  aviso('izq', 2.4, 4.0, 10, 10.8, X2 - 0.09, 'SE ARRIENDA', {fondo: 0xe9e4e0, tinta: 0xb3262b});
  // floor 6: dark windows
  ventana('izq', 2.0, 4.6, 14.9, 16.15, X2, {vidrio: OSC, marco: MOSC, nx: 3});
  ventana('izq', 5.4, 7.6, 14.9, 16.15, X2, {vidrio: OSC, marco: MOSC, nx: 2});
  ventana('izq', 9.4, 11.2, 14.9, 16.15, X3, {vidrio: OSC, marco: MOSC, nx: 2});
  ventana('izq', 12.8, 15.6, 14.9, 16.15, X3, {vidrio: OSC, marco: MOSC, nx: 3});
  // penthouse
  ventana('izq', 3.0, 6.6, 17.3, 19.8, 2.4, {vidrio: OSC, marco: MOSC, nx: 4});
  ventana('izq', 9.5, 13, 17.3, 19.8, 2.4, {vidrio: OSC, marco: MOSC, nx: 4});

  // ---------- Right facade of the tower, above the wing ----------
  ventana('der', 1.2, 7.2, 12.0, 13.5, T, {vidrio: OSC, marco: MARCO, nx: 5});
  ventana('der', 1.6, 4.5, 14.8, 16.2, T, {vidrio: MED, marco: MARCO, nx: 2});
  ventana('der', 4.9, 8.0, 15.0, 16.0, T, {vidrio: MED, marco: MARCO, nx: 3});
  ventana('der', 9.0, 12.6, 15.0, 16.0, T, {vidrio: OSC, marco: MARCO, nx: 3});
  ventana('der', 4.0, 7.0, 17.0, 18.4, T, {vidrio: OSC, marco: MOSC, nx: 3});
  ventana('der', 8.5, 15.2, 17.4, 18.3, T, {vidrio: OSC, marco: MARCO, nx: 7});
  ventana('der', 3.4, 5.0, 19.0, 20.3, T, {vidrio: MED, marco: MOSC, nx: 2});
  ventana('der', 9.2, 12.0, 19.3, 20.2, T, {vidrio: OSC, marco: MOSC, nx: 2});
  ventana('der', 15.7, 17.2, 18.8, 20.4, T, {vidrio: OSC, marco: MOSC});

  // ---------- Back facade (inferred) ----------
  for (const y of [4.3, 7.1, 9.8, 12.3, 14.9, 17.7]) {
    const x0 = y > 17 ? 3.0 : 1.2;
    rejilla(x0, 12.3, y, y + 1.4, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, B, {vidrio: MED, marco: MARCO, nx: 2});
    }, {margenX: 0.35, margenY: 0});
  }
  for (const y of [4.3, 7.1])
    ventana('fondo', 14.2, 17.4, y, y + 1.4, B, {vidrio: MED, marco: MARCO, nx: 3});
  pano('fondo', 8.5, 9.6, 0, 2.3, B + 0.03, 'metal', 0x5b5a56);
}
