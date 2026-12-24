export const medidas = { ancho: 10, fondo: 13.2, alto: 10.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0x8f3a35, ROJO2 = 0x7c2f2c, OSC = 0x56282a, NEGRO = 0x222326;
  const BLANCO = 0xe4e4df, GRIS = 0x8d8a84, PANEL = 0xd3d7d5, AMAR = 0xe6cf45;
  const F = 13.1;

  // ---------- main volumes ----------
  caja(0, 10, 0, 3.1, 1.2, F, 'liso', ROJO);
  caja(0, 10, 3.1, 6.4, 0.2, F, 'liso', ROJO);
  caja(0, 10, 6.4, 6.55, 0.5, F, 'concreto', GRIS);
  // projecting roof slab
  caja(0, 10, 6.4, 6.66, -0.42, 0.5, 'liso', OSC);
  caja(0, 10, 6.32, 6.4, -0.2, 0.2, 'liso', ROJO2);
  // low parapet and stubs behind the slab
  caja(0, 10, 6.55, 6.74, 0.5, 0.65, 'liso', ROJO2);
  for (const x of [1.4, 2.9, 5.45]) caja(x, x + 0.4, 6.55, 6.9, 0.45, 0.75, 'liso', ROJO);
  // fibre-cement roof ribs on the low roof
  techo(0.15, 5.3, 0.7, 12.9, 6.6, 'concreto', 0x77746e);
  for (let i = 0; i < 17; i++) caja(0.25 + i * 0.3, 0.33 + i * 0.3, 6.55, 6.65, 0.7, 12.9, 'concreto', 0x85827b);

  // ---------- upper floor frame ----------
  caja(0, 0.2, 3.1, 6.4, 0, 0.2, 'liso', ROJO);
  caja(2.75, 3.08, 3.1, 6.4, 0, 0.2, 'liso', ROJO);
  caja(5.42, 5.8, 3.1, 6.4, 0, 0.2, 'liso', ROJO);
  caja(9.7, 10, 3.1, 6.4, 0, 0.2, 'liso', ROJO);
  caja(0.2, 2.75, 3.1, 3.9, 0, 0.2, 'liso', ROJO);
  caja(3.08, 5.42, 3.1, 3.62, 0, 0.2, 'liso', ROJO);
  caja(5.8, 9.7, 3.1, 3.92, 0, 0.2, 'liso', ROJO);
  caja(5.8, 9.7, 5.9, 5.99, 0.02, 0.2, 'liso', ROJO2);

  // left bay: pale panelled glazing
  ventana('frente', 0.2, 2.75, 3.9, 6.3, 0.2, {vidrio: PANEL, marco: 0x77423d, grosor: 0.05});
  for (let i = 1; i < 12; i++) {
    const x = 0.2 + i * 2.55 / 12;
    pano('frente', x - 0.01, x + 0.01, 3.96, 6.24, 0.13, 'liso', 0xa9afad);
  }
  // middle bay: 3 x 3 glass grid with black mullions
  ventana('frente', 3.08, 5.42, 3.62, 6.3, 0.2, {vidrio: 0xaebabd, marco: 0x25282a, grosor: 0.06, nx: 3, ny: 3});
  // right bay: clerestory plus staggered white panels
  ventana('frente', 5.8, 9.7, 5.99, 6.32, 0.2, {vidrio: 0x8d9692, marco: 0x5b3a36, grosor: 0.04, nx: 4});
  ventana('frente', 5.8, 9.7, 3.92, 5.9, 0.2, {vidrio: PANEL, marco: 0x9a5a54, grosor: 0.05});
  const cols = 15, cw = 3.8 / cols;
  for (let i = 0; i < cols; i++) {
    const x = 5.85 + i * cw;
    if (i > 0) pano('frente', x - 0.011, x + 0.011, 3.97, 5.85, 0.13, 'liso', 0x9fa5a2);
    for (let j = 0; j < 4; j++) {
      const y = 4.2 + j * 0.46 + (i % 2) * 0.23;
      if (y < 5.82) pano('frente', x, x + cw, y - 0.01, y + 0.01, 0.13, 'liso', 0xa6aca9);
    }
  }

  // ---------- ground floor walls ----------
  caja(0, 0.2, 0, 3.1, 0, 1.2, 'liso', ROJO);
  caja(0.2, 1.75, 2.8, 3.1, 0, 1.2, 'liso', ROJO);
  caja(1.75, 3.35, 0, 3.1, 0, 1.2, 'liso', ROJO);
  caja(3.35, 4.75, 2.6, 3.1, 0, 1.2, 'liso', ROJO);
  caja(4.75, 6.05, 0, 3.1, 0, 1.2, 'liso', ROJO);
  caja(6.05, 9.2, 0, 0.7, 0, 1.2, 'liso', ROJO2);
  caja(9.2, 10, 0, 3.1, 0, 1.2, 'liso', ROJO);
  caja(4.76, 10, 0, 0.3, -0.03, 0, 'liso', 0x6b3a38);

  // cafe shopfront, recessed
  caja(0.2, 1.75, 0, 0.1, 0.05, 1.2, 'concreto', 0x4a4643);
  ventana('frente', 0.2, 1.0, 0.1, 2.8, 1.0, {vidrio: 0x2c3233, marco: NEGRO, ny: 2});
  ventana('frente', 1.0, 1.75, 0.1, 2.8, 1.0, {vidrio: 0x262b2c, marco: NEGRO});
  caja(0.2, 1.0, 0.1, 1.0, 0.65, 1.2, 'liso', 0x3b3432);
  pano('fondo', 0.2, 1.75, 0.1, 2.8, 1.19, 'liso', NEGRO);

  // red wall with two little windows and a gas cabinet
  ventana('frente', 2.0, 2.4, 2.03, 2.42, 0, {vidrio: 0x5a6665, marco: 0x6d2e2b, grosor: 0.05});
  ventana('frente', 2.65, 3.05, 2.03, 2.42, 0, {vidrio: 0x5a6665, marco: 0x6d2e2b, grosor: 0.05});
  caja(2.2, 2.75, 0.55, 1.1, -0.04, 0, 'metal', 0x6d2c2a);
  for (let i = 0; i < 4; i++) pano('frente', 2.27, 2.68, 0.65 + i * 0.1, 0.68 + i * 0.1, -0.05, 'liso', 0x3f1c1b);

  // white entrance, recessed
  caja(3.35, 4.75, 0, 2.6, 0.6, 1.2, 'liso', 0x39332f);
  caja(3.72, 4.62, 0.05, 2.15, 0.5, 0.6, 'metal', BLANCO);
  pano('frente', 4.16, 4.18, 0.05, 2.15, 0.49, 'liso', 0x8c8c88);
  caja(4.24, 4.29, 1.0, 1.2, 0.45, 0.5, 'metal', 0x444444);
  caja(3.35, 3.43, 0, 2.6, -0.03, 0.6, 'liso', BLANCO);
  caja(4.69, 4.75, 0, 2.6, -0.03, 0.6, 'liso', BLANCO);
  caja(3.43, 4.69, 2.53, 2.6, -0.03, 0.6, 'liso', BLANCO);
  aviso('frente', 3.95, 4.3, 2.63, 2.75, -0.02, '78-22', {fondo: 0x222222, tinta: 0xffffff});

  // restaurant: recessed door on the left, barred window on the right
  caja(6.05, 6.9, 0.7, 3.1, 1.05, 1.2, 'liso', 0x4b4038);
  ventana('frente', 6.1, 6.86, 0.7, 3.0, 1.05, {vidrio: 0x39413f, marco: 0x8f8f89, ny: 2});
  caja(6.9, 6.98, 0.7, 3.1, 0.05, 1.2, 'liso', BLANCO);
  caja(6.98, 9.2, 0.7, 3.1, 0.4, 1.2, 'liso', 0x3a3a36);
  ventana('frente', 6.98, 9.2, 1.3, 3.05, 0.4, {vidrio: 0x3b4745, marco: BLANCO, nx: 3});
  ventana('frente', 6.98, 9.2, 0.72, 1.24, 0.4, {vidrio: 0x55605c, marco: BLANCO, nx: 3});
  caja(6.98, 9.2, 1.22, 1.32, 0.08, 0.4, 'metal', BLANCO);
  caja(6.98, 9.2, 0.7, 0.77, 0.08, 0.4, 'metal', BLANCO);
  caja(6.98, 9.2, 3.02, 3.1, 0.08, 0.4, 'metal', BLANCO);
  caja(9.12, 9.2, 0.7, 3.1, 0.08, 0.4, 'metal', BLANCO);
  const nb = 13, bw = 2.14 / nb;
  for (let i = 0; i < nb; i++) {
    const x = 6.98 + i * bw;
    if (i > 0) caja(x - 0.011, x + 0.011, 0.75, 3.04, 0.12, 0.145, 'metal', BLANCO);
    for (let j = 0; j < 4; j++) {
      const y = 1.55 + j * 0.42 + (i % 2) * 0.21;
      if (y < 3) pano('frente', x, x + bw, y - 0.012, y + 0.012, 0.125, 'metal', BLANCO);
    }
    for (let j = 0; j < 3; j++) {
      const y = 0.85 + j * 0.13;
      pano('frente', x, x + bw, y - 0.01, y + 0.01, 0.125, 'metal', BLANCO);
    }
  }
  // raised roller shutter box
  caja(6.05, 9.2, 2.98, 3.1, 0.0, 0.12, 'metal', 0xa5a5a0);

  // window notices
  aviso('frente', 7.45, 8.65, 2.68, 2.98, 0.07, 'ABIERTO', {fondo: AMAR, tinta: 0x1c1c1c});
  aviso('frente', 7.45, 8.65, 2.48, 2.68, 0.07, 'Almuerzos', {fondo: AMAR, tinta: 0x355a2c});
  pano('frente', 7.1, 7.42, 2.35, 2.65, 0.07, 'liso', 0x9ec04a);
  pano('frente', 8.48, 8.66, 0.8, 2.48, 0.07, 'liso', 0xd9b654);

  // brick entrance steps
  caja(4.85, 7.45, 0, 0.23, -1.15, 0, 'ladrillo', 0x82594d);
  caja(5.1, 7.45, 0.23, 0.46, -0.7, 0, 'ladrillo', 0x82594d);
  caja(6.0, 7.0, 0.46, 0.7, -0.3, 0, 'ladrillo', 0x8b6254);
  caja(4.85, 7.45, 0.19, 0.235, -1.18, -1.15, 'concreto', 0x6a5148);

  // meter cabinet
  caja(9.32, 9.86, 0.5, 1.1, -0.14, 0, 'metal', 0xd2d1ca);
  pano('frente', 9.4, 9.78, 0.72, 1.02, -0.15, 'liso', 0x8f9490);
  pano('frente', 9.47, 9.71, 0.79, 0.95, -0.16, 'liso', 0xe0e0da);

  // ---------- main sign ----------
  caja(5.72, 9.42, 3.12, 3.8, -0.1, 0, 'metal', AMAR);
  aviso('frente', 6.65, 8.5, 3.41, 3.78, -0.11, 'Todo Rico', {fondo: AMAR, tinta: 0xb5264f});
  aviso('frente', 6.9, 8.3, 3.25, 3.41, -0.11, 'RESTAURANTE', {fondo: AMAR, tinta: 0x25442b});
  aviso('frente', 7.3, 7.8, 3.13, 3.24, -0.11, '78-20', {fondo: 0x2d6a3a, tinta: 0xffffff});
  aviso('frente', 8.65, 9.38, 3.62, 3.76, -0.11, 'DOMICILIOS', {fondo: AMAR, tinta: 0xb5262f});
  aviso('frente', 8.65, 9.38, 3.47, 3.61, -0.11, '(601) 218 0113', {fondo: AMAR, tinta: 0x222222});
  aviso('frente', 8.65, 9.38, 3.32, 3.46, -0.11, '314 391 0156', {fondo: AMAR, tinta: 0x222222});
  aviso('frente', 8.65, 9.38, 3.17, 3.31, -0.11, '313 456 0640', {fondo: AMAR, tinta: 0x222222});
  // pot drawing on the sign
  pano('frente', 6.02, 6.42, 3.42, 3.62, -0.11, 'liso', 0xb9b49a);
  pano('frente', 5.96, 6.48, 3.62, 3.66, -0.11, 'liso', 0x5a5a48);
  pano('frente', 6.17, 6.27, 3.66, 3.71, -0.11, 'liso', 0x5a5a48);
  pano('frente', 5.74, 6.85, 3.13, 3.23, -0.11, 'liso', 0xb5303a);

  // ---------- awnings ----------
  const toldo = (a, b, yT, yB, z, col) => {
    inclinado(a, b, yB, z, yT, 0, 'liso', col);
    cuad([a, yB, z], [b, yB, z], [b, yT - 0.05, 0], [a, yT - 0.05, 0], 'liso', 0x17181a);
    caja(a, b, yB - 0.2, yB, z - 0.02, z + 0.01, 'liso', col);
    for (const x of [a, b]) cuad([x, yT, 0], [x, yB, z], [x, yB - 0.2, z], [x, yB - 0.2, 0], 'liso', col);
  };
  toldo(0.04, 1.58, 3.65, 3.05, -1.0, 0x292a2d);
  pano('frente', 0.04, 1.58, 3.0, 3.05, -1.03, 'liso', 0xc9c9c5);
  toldo(1.62, 5.3, 3.6, 2.95, -0.85, NEGRO);
  aviso('frente', 1.75, 3.55, 2.77, 2.94, -0.88, 'BRUNCH CAFE', {fondo: NEGRO, tinta: 0xf0f0ea});
  // worn lettering remains on the awning slope
  for (let i = 0; i < 7; i++) {
    const x = 2.65 + i * 0.27, w = 0.1 + (i % 3) * 0.04;
    cuad([x, 3.16, -0.59], [x + w, 3.16, -0.59], [x + w + 0.03, 3.38, -0.3], [x + 0.03, 3.38, -0.3], 'liso', 0xb9b9b5);
  }

  // ---------- vertical banners ----------
  caja(1.77, 2.17, 0.45, 2.45, -0.06, 0, 'liso', 0xe9e4c4);
  const p1 = 'PANADERIA', p2 = 'DESAYUNOS';
  for (let i = 0; i < 9; i++) {
    const y = 2.4 - (i + 1) * 0.21;
    aviso('frente', 1.78, 1.96, y, y + 0.2, -0.07, p1[i], {fondo: 0xe9e4c4, tinta: 0x26262a});
    aviso('frente', 1.98, 2.16, y, y + 0.2, -0.07, p2[i], {fondo: 0xe9e4c4, tinta: 0x26262a});
  }
  caja(5.42, 5.97, 0.95, 2.9, -0.06, 0, 'liso', 0xd07a2f);
  aviso('frente', 5.45, 5.94, 2.6, 2.85, -0.07, 'MENU', {fondo: 0xd07a2f, tinta: 0xfff2c0});
  for (let i = 0; i < 6; i++) pano('frente', 5.5, 5.89 - (i % 2) * 0.08, 1.25 + i * 0.21, 1.35 + i * 0.21, -0.07, 'liso', i % 3 ? 0xf0d48a : 0x8a2f22);

  // ---------- set-back third storey ----------
  const Z3 = 4.7, X3 = 5.4;
  caja(X3, 10, 6.5, 9.2, Z3, F, 'liso', ROJO);
  ventana('frente', 5.95, 9.55, 7.85, 8.85, Z3, {vidrio: 0x7d8c94, marco: 0xc9cbc7, grosor: 0.06, nx: 4});
  caja(5.85, 9.65, 7.75, 7.85, Z3 - 0.08, Z3, 'liso', ROJO2);
  ventana('izq', 6.2, 7.6, 7.85, 8.85, X3, {vidrio: 0x74828a, marco: 0xc9cbc7, nx: 2});
  ventana('izq', 9.6, 11, 7.85, 8.85, X3, {vidrio: 0x74828a, marco: 0xc9cbc7, nx: 2});
  // corrugated roof, gently rising to the back
  const xr = X3 - 0.15, zr = Z3 - 0.25;
  inclinado(xr, 10, 9.28, zr, 9.65, F, 'concreto', 0x8a7f76);
  for (const x of [xr, 10]) cuad([x, 9.15, zr], [x, 9.28, zr], [x, 9.65, F], [x, 9.15, F], 'liso', ROJO2);
  pano('fondo', xr, 10, 9.15, 9.65, F, 'liso', ROJO2);
  caja(xr, 10, 9.15, 9.27, zr, Z3 + 0.05, 'liso', 0x5d3b36);
  for (let i = 0; i < 19; i++) {
    const x = xr + 0.06 + i * 0.245;
    caja(x, x + 0.12, 9.24, 9.33, zr - 0.04, zr + 0.12, 'concreto', 0x9a8d83);
    inclinado(x, x + 0.12, 9.33, zr, 9.69, F, 'concreto', 0x9a8d83);
  }
  // TV antenna
  caja(5.7, 5.74, 9.2, 10.75, 5.2, 5.24, 'metal', 0x4a4a4a);
  caja(5.42, 6.05, 10.5, 10.53, 5.2, 5.24, 'metal', 0x4a4a4a);
  for (let i = 0; i < 5; i++) caja(5.44 + i * 0.14, 5.46 + i * 0.14, 10.5, 10.53, 4.95, 5.49, 'metal', 0x4a4a4a);

  // ---------- inferred back facade ----------
  rejilla(0.5, 9.5, 3.7, 5.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.4, y1, F, {vidrio: 0x74828a, marco: 0xc9cbc7, nx: 3});
  }, {margenX: 0.5, margenY: 0.1});
  ventana('fondo', 6.2, 9.2, 7.7, 8.8, F, {vidrio: 0x74828a, marco: 0xc9cbc7, nx: 3});
  ventana('fondo', 1.2, 3.4, 1.1, 2.4, F, {vidrio: 0x74828a, marco: 0xc9cbc7, nx: 2});
  ventana('fondo', 6.4, 8.6, 1.1, 2.4, F, {vidrio: 0x74828a, marco: 0xc9cbc7, nx: 2});
  caja(4.5, 5.4, 0, 2.15, F, F + 0.05, 'metal', 0x5a3431);
}
