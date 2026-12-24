export const medidas = { ancho: 6.1, fondo: 14.2, alto: 6.98 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const muro = 0xd9d4c8, blanco = 0xe9e7e0, teja = 0xa9593c, tejaOsc = 0x8a452e;
  const ladrillo = 0xa4593f, vid = 0x3d4a52, zoc = 0x8b857b, gris = 0x9a958b;
  const X0 = 0.1, X1 = 6.05, F = 0.2, B = 10.95, H = 5.3;
  const ZR = 5.6, YR = 6.9, m = (YR - 5.15) / (ZR + 0.3);

  // Main two-storey volume and rear wing
  caja(X0, X1, 0, H, F, B, 'liso', muro);
  caja(3.15, X1, 0, 2.8, B, 14.05, 'liso', muro);
  caja(3.15, X1, 2.8, 2.95, B, 14.05, 'concreto', gris);

  // Gables
  for (const x of [X0, X1]) {
    cuad([x, H, F], [x, H, ZR], [x, H, B], [x, YR, ZR], 'liso', muro);
    cuad([x, H, F], [x, H + 0.01, ZR], [x, YR, ZR], [x, (H + YR) / 2, (F + ZR) / 2], 'liso', muro);
  }

  // Pitched clay tile roof
  const yB = YR - (B - ZR) * m;
  inclinado(X0, X1, 5.15, -0.3, YR, ZR, 'ladrillo', teja);
  inclinado(X0, X1, yB, B, YR, ZR, 'ladrillo', teja);
  for (let i = 0; i < 20; i++) {
    const x = X0 + 0.1 + i * 0.3;
    inclinado(x, x + 0.08, 5.17, -0.3, YR + 0.02, ZR, 'liso', tejaOsc);
    inclinado(x, x + 0.08, yB + 0.02, B, YR + 0.02, ZR, 'liso', tejaOsc);
  }
  caja(X0, X1, YR - 0.07, YR + 0.07, ZR - 0.13, ZR + 0.13, 'liso', tejaOsc);
  // Eave, soffit and gutter
  caja(X0, X1, 5.02, 5.14, -0.3, F, 'liso', blanco);
  caja(X0, X1, 5.04, 5.16, -0.38, -0.3, 'metal', blanco);
  caja(5.93, 6.02, 0.1, 5.04, 0.1, F, 'metal', blanco);

  // Ground floor brick facing and plinth
  caja(3.1, 5.9, 0, 2.5, 0.14, F, 'ladrillo', ladrillo);
  caja(X0, X1, 0, 0.25, 0.1, F, 'concreto', zoc);

  // White garage door with panels and upper lattice
  caja(0.35, 2.95, 0, 2.4, 0.1, F, 'metal', blanco);
  rejilla(0.42, 2.88, 0.1, 1.75, 4, 3, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.06, 0.1, 'metal', 0xdcdad2);
  }, {margenX: 0.04, margenY: 0.04});
  rejilla(0.42, 2.88, 1.82, 2.34, 10, 2, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.09, 'vidrio', vid);
  }, {margenX: 0.03, margenY: 0.03});

  // Entrance
  caja(3.3, 4.3, 0, 2.35, 0.08, F, 'liso', blanco);
  caja(3.38, 4.22, 0.05, 2.0, 0.04, 0.08, 'liso', 0x65432f);
  pano('frente', 3.4, 4.2, 2.05, 2.29, 0.07, 'vidrio', vid);
  caja(4.08, 4.13, 0.95, 1.15, 0, 0.04, 'metal', 0xb9b5aa);
  caja(3.2, 4.4, 0, 0.12, -0.15, F, 'concreto', zoc);

  // Ground-floor window with white security grille
  ventana('frente', 4.55, 5.75, 0.95, 2.2, 0.14, {vidrio: vid, marco: blanco, nx: 2, ny: 1});
  caja(4.48, 5.82, 0.85, 0.95, 0.02, 0.14, 'concreto', blanco);
  caja(4.48, 5.82, 2.2, 2.27, 0.02, 0.14, 'metal', blanco);
  for (let i = 0; i < 9; i++) {
    const x = 4.55 + i * 0.146;
    caja(x, x + 0.025, 0.95, 2.2, 0.03, 0.055, 'metal', blanco);
  }

  // Floor slab and balcony
  caja(X0, X1, 2.5, 2.7, 0.05, F, 'concreto', blanco);
  caja(0.3, 3.1, 2.52, 2.7, -0.55, F, 'concreto', blanco);
  baranda('frente', 0.35, 3.05, 2.7, -0.5, {alto: 0.9, color: blanco, cada: 0.14});
  baranda('izq', -0.5, F, 2.7, 0.35, {alto: 0.9, color: blanco, cada: 0.14});
  baranda('der', -0.5, F, 2.7, 3.05, {alto: 0.9, color: blanco, cada: 0.14});

  // Upper floor openings
  ventana('frente', 0.65, 2.75, 2.75, 4.7, F, {vidrio: vid, marco: blanco, nx: 3, ny: 1});
  ventana('frente', 3.65, 5.55, 3.45, 4.7, F, {vidrio: vid, marco: blanco, nx: 3, ny: 1});
  caja(3.55, 5.65, 3.35, 3.45, 0.08, F, 'concreto', blanco);

  // Rear elevation
  ventana('fondo', 0.6, 2.6, 0.3, 2.2, B, {vidrio: vid, marco: blanco, nx: 3});
  ventana('fondo', 0.7, 2.5, 3.5, 4.7, B, {vidrio: vid, marco: blanco, nx: 2});
  ventana('fondo', 3.7, 5.5, 3.5, 4.7, B, {vidrio: vid, marco: blanco, nx: 2});
  ventana('fondo', 3.8, 5.4, 1.0, 2.2, 14.05, {vidrio: vid, marco: blanco, nx: 2});
  ventana('izq', 11.7, 13.2, 1.0, 2.2, 3.15, {vidrio: vid, marco: blanco, nx: 2});

  // Rear wing parapet
  caja(3.15, X1, 2.95, 3.2, 13.93, 14.05, 'liso', muro);
  caja(3.15, 3.27, 2.95, 3.2, B, 13.93, 'liso', muro);
  caja(5.93, X1, 2.95, 3.2, B, 13.93, 'liso', muro);
}
