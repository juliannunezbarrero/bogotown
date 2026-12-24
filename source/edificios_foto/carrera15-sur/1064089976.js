export const medidas = { ancho: 12, fondo: 21.3, alto: 13.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0704f, BR2 = 0x9c5f43, GR = 0xb8b09e, GR2 = 0x9a958a, OSC = 0x34363a;
  const MARCO = 0xd2d3cf, VID = 0x7d8a90, BLANCO = 0xe9ebea, AZUL = 0x1f3f86, ROJO = 0xc8322f;
  const X = 11.7, XG = 11.4, ZB = 6.8;
  const pisos = [4.05, 6.7, 9.3];

  // ---------- Volumes ----------
  caja(0, 11.2, 0, 3.6, 0.5, ZB, 'liso', 0x77746d);
  caja(0, X, 3.6, 11.35, 0, ZB, 'ladrillo', BR);
  caja(0, XG, 0, 10.75, ZB, 14.4, 'concreto', GR);
  caja(5.1, XG, 0, 10.75, 14.4, 15.9, 'concreto', GR);
  caja(0, XG, 10.75, 11.35, ZB, 14.4, 'ladrillo', BR);
  caja(5.1, XG, 10.75, 11.35, 14.4, 15.9, 'ladrillo', BR);
  // low rear body and its link to the main block
  caja(0.1, 10, 0, 3.6, 16.1, 21.3, 'concreto', GR2);
  caja(5.1, 10, 0, 3.6, 15.9, 16.1, 'concreto', GR2);
  techo(0.1, 10, 16.1, 21.3, 3.62, 'concreto', 0x85817a);

  // ---------- Parapets and copings ----------
  const pret = (x0, x1, z0, z1) => {
    caja(x0, x1, 11.35, 11.7, z0, z1, 'ladrillo', BR);
    caja(x0, x1, 11.7, 11.78, z0, z1, 'concreto', 0x99968c);
  };
  pret(0, X, 0, 0.22);
  pret(X - 0.22, X, 0.22, ZB);
  pret(XG - 0.22, XG, ZB, 15.9);
  pret(0, 0.22, 0.22, 14.4);
  pret(0.22, 5.1, 14.18, 14.4);
  pret(5.1, XG - 0.22, 15.68, 15.9);
  techo(0.22, XG - 0.22, 0.22, 14.18, 11.37, 'concreto', 0x807d76);

  // Set-back attic with grey fascia and sloping roof
  caja(0.8, 10.1, 11.35, 12.2, 1.7, 8.6, 'liso', 0x8d8c84);
  caja(0.6, 10.3, 12.2, 12.42, 1.4, 8.8, 'concreto', 0xa5a398);
  inclinado(0.6, 10.3, 12.43, 1.4, 12.75, 5.1, 'concreto', 0x85847d);
  inclinado(0.6, 10.3, 12.75, 5.1, 12.43, 8.8, 'concreto', 0x85847d);
  cuad([10.3, 12.42, 1.4], [10.3, 12.75, 5.1], [10.3, 12.42, 8.8], [10.3, 12.42, 5.1], 'concreto', 0xa5a398);
  cuad([0.6, 12.42, 1.4], [0.6, 12.75, 5.1], [0.6, 12.42, 8.8], [0.6, 12.42, 5.1], 'concreto', 0xa5a398);
  // Brick chimney
  caja(10.4, 11.0, 11.35, 13.4, 3.6, 4.2, 'ladrillo', BR2);
  caja(10.25, 11.15, 13.4, 13.52, 3.45, 4.35, 'ladrillo', BR2);
  caja(10.35, 11.05, 13.52, 13.68, 3.55, 4.25, 'concreto', 0x7d6a5e);
  // Grey flues and tank housing at the rear
  caja(10.2, 11.0, 11.35, 12.4, 9.2, 10.4, 'concreto', 0xb9b196);
  caja(10.4, 10.9, 11.35, 12.9, 11.0, 11.5, 'concreto', 0xb9b196);
  caja(10.4, 10.9, 11.35, 12.7, 12.0, 12.5, 'concreto', 0xb9b196);

  // ---------- Upper floors, main facade and brick side ----------
  for (let i = 0; i < 3; i++) {
    const y = pisos[i], h = 1.32;
    // corner window wrapping onto the side street
    ventana('frente', 8.2, 8.9, y, y + h, 0, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.09});
    ventana('frente', 8.9, 10.3, y, y + h, 0, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.09});
    ventana('frente', 10.3, X, y, y + h, 0, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.09});
    ventana('der', 0, 1.15, y, y + h, X, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.09});
    caja(8.12, X + 0.1, y - 0.09, y, -0.13, 0, 'concreto', 0xb5b2a8);
    caja(X, X + 0.1, y - 0.09, y, 0, 1.22, 'concreto', 0xb5b2a8);
    // pair at the left: tall window and shorter one
    ventana('frente', 2.2, 3.9, y, y + h, 0, {vidrio: 0x5f6a6e, marco: MARCO, nx: 2});
    ventana('frente', 4.2, 5.8, y + 0.48, y + h, 0, {vidrio: 0x5f6a6e, marco: MARCO, nx: 2});
    caja(2.15, 3.95, y - 0.07, y, -0.08, 0, 'ladrillo', BR2);
    caja(4.15, 5.85, y + 0.41, y + 0.48, -0.08, 0, 'ladrillo', BR2);
    // side window
    ventana('der', 4.1, 5.6, y, y + h, X, {vidrio: VID, marco: MARCO, nx: 2});
    caja(X, X + 0.08, y - 0.07, y, 4.05, 5.65, 'ladrillo', BR2);
  }

  // ---------- Grey part of the side facade ----------
  for (let i = 0; i < 3; i++) {
    const y = pisos[i];
    ventana('der', 7.1, 9.9, y - 0.25, y + 1.45, XG, {vidrio: i === 0 ? 0xc9cecd : VID, marco: MARCO, nx: 4});
    if (i > 0) {
      caja(XG, 11.73, y - 0.62, y - 0.5, 6.95, 10.05, 'concreto', 0x8f8b81);
      caja(11.64, 11.73, y - 0.5, y - 0.22, 6.95, 10.05, 'concreto', 0xa59f91);
      caja(XG, 11.64, y - 0.5, y - 0.22, 6.95, 7.05, 'concreto', 0xa59f91);
      caja(XG, 11.64, y - 0.5, y - 0.22, 9.95, 10.05, 'concreto', 0xa59f91);
    }
    ventana('der', 10.6, 12.1, y + 0.1, y + 1.3, XG, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('der', 12.3, 13.6, y + 0.35, y + 1.3, XG, {vidrio: VID, marco: BLANCO, nx: 2});
  }
  pano('der', 14.1, 15.9, 3.5, 10.75, XG + 0.02, 'ladrillo', BR);
  for (let i = 0; i < 3; i++) {
    ventana('der', 14.6, 15.4, pisos[i] + 0.3, pisos[i] + 1.3, XG + 0.02, {vidrio: VID, marco: BLANCO});
  }

  // ---------- Sign band ----------
  caja(2.8, X + 0.09, 2.7, 3.62, -0.3, 0.5, 'liso', BLANCO);
  caja(11.2, X + 0.09, 2.7, 3.62, 0.5, 6.5, 'liso', BLANCO);
  caja(0, 2.8, 3.2, 3.6, 0, 0.5, 'liso', 0x6a4a3c);
  aviso('frente', 2.9, 5.2, 3.2, 3.56, -0.32, 'ALQUILER', {fondo: BLANCO, tinta: AZUL});
  aviso('frente', 2.9, 5.2, 2.98, 3.2, -0.32, 'EQUIPOS DE COMPUTO', {fondo: BLANCO, tinta: AZUL});
  aviso('frente', 2.9, 5.2, 2.74, 2.98, -0.32, '310 312 73 62', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 5.5, 7.05, 2.86, 3.46, -0.32, 'MIAMI', {fondo: BLANCO, tinta: AZUL});
  aviso('frente', 7.6, 9.4, 2.86, 3.46, -0.32, 'SYSTEM', {fondo: BLANCO, tinta: ROJO});
  aviso('frente', 10.2, 11.3, 3.14, 3.46, -0.32, 'OUTLET', {fondo: 0x3a4660, tinta: 0xffffff});
  aviso('frente', 9.9, 11.6, 2.8, 3.02, -0.32, 'hp  lenovo  ASUS', {fondo: BLANCO, tinta: 0x4a4d55});
  aviso('der', 0.1, 2.4, 3.2, 3.56, 11.81, 'ALQUILER', {fondo: BLANCO, tinta: AZUL});
  aviso('der', 0.1, 2.4, 2.98, 3.2, 11.81, 'EQUIPOS DE COMPUTO', {fondo: BLANCO, tinta: AZUL});
  aviso('der', 0.1, 2.4, 2.74, 2.98, 11.81, '310 312 73 62', {fondo: AZUL, tinta: 0xffffff});
  aviso('der', 2.7, 3.9, 2.86, 3.46, 11.81, 'MIAMI', {fondo: BLANCO, tinta: AZUL});
  aviso('der', 4.35, 5.7, 2.86, 3.46, 11.81, 'SYSTEM', {fondo: BLANCO, tinta: ROJO});
  // five-pointed star between the words
  const estrella = (cx, cy, r, f) => {
    for (let k = 0; k < 5; k++) {
      const a = Math.PI / 2 + k * Math.PI * 2 / 5, b = Math.PI / 5;
      const q = (t, s) => f(cx + Math.cos(t) * s, cy + Math.sin(t) * s);
      cuad(f(cx, cy), q(a - b, r * 0.42), q(a, r), q(a + b, r * 0.42), 'liso', k < 2 ? ROJO : AZUL);
    }
  };
  estrella(7.32, 3.16, 0.32, (u, v) => [u, v, -0.33]);
  estrella(4.12, 3.16, 0.27, (u, v) => [11.82, v, u]);

  // Green oval mural on the brick, left end
  const ovalo = (rx, ry, z, col) => {
    const n = 12, cx = 1.1, cy = 4.3;
    const p = k => [cx + Math.cos(k * Math.PI * 2 / n) * rx, cy + Math.sin(k * Math.PI * 2 / n) * ry, z];
    for (let k = 0; k < n; k += 2) cuad([cx, cy, z], p(k), p(k + 1), p(k + 2), 'liso', col);
  };
  ovalo(0.75, 0.46, -0.015, 0x3f5f4b);
  ovalo(0.62, 0.34, -0.025, 0x8f9f88);
  ovalo(0.45, 0.18, -0.035, 0x3f5f4b);

  // ---------- Ground floor, main facade ----------
  caja(0, 0.25, 0, 3.6, 0, 0.5, 'liso', 0x8b8377);
  caja(2.5, 2.85, 0, 3.6, 0, 0.5, 'liso', 0x8b8377);
  caja(5.55, 5.85, 0, 2.7, 0, 0.5, 'liso', 0xa9a69c);
  caja(10.5, 10.95, 0, 2.7, 0, 0.5, 'liso', 0x9b988e);
  // left shop, with the end of the red awning
  ventana('frente', 0.3, 1.5, 0.35, 2.9, 0.5, {vidrio: 0x4b4a45, marco: 0x6b5846, nx: 2, ny: 2});
  ventana('frente', 1.55, 2.45, 0.02, 2.9, 0.5, {vidrio: 0x3c3d3d, marco: 0x6b5846, ny: 2});
  inclinado(0, 1.4, 2.65, -1.2, 3.25, 0, 'liso', 0x8e2430);
  pano('frente', 0, 1.4, 2.42, 2.65, -1.2, 'liso', 0x7c1d29);
  cuad([1.4, 2.65, -1.2], [1.4, 3.25, 0], [1.4, 2.65, 0], [1.4, 2.65, -0.6], 'liso', 0x7c1d29);
  // roller shutter with graffiti
  pano('frente', 2.85, 5.55, 0, 2.7, 0.47, 'metal', 0xa2a5a5);
  for (let k = 0; k < 13; k++) caja(2.85, 5.55, 0.1 + k * 0.2, 0.13 + k * 0.2, 0.44, 0.47, 'metal', 0x858989);
  const trazo = [[3.1, 0.7], [3.5, 1.8], [3.9, 1.0], [4.2, 2.0], [4.7, 1.5], [4.4, 0.8], [5.1, 0.7], [5.3, 1.9]];
  for (let k = 0; k < trazo.length - 1; k++) {
    const a = trazo[k], b = trazo[k + 1];
    cuad([a[0], a[1], 0.43], [b[0], b[1], 0.43], [b[0] + 0.07, b[1] + 0.07, 0.43], [a[0] + 0.07, a[1] + 0.07, 0.43], 'liso', 0x4c5256);
  }
  // computer shop: glazing, display counter, entrance
  ventana('frente', 5.9, 8.6, 0.95, 2.65, 0.5, {vidrio: 0x3d4a55, marco: 0x8d9092, nx: 3, ny: 2});
  caja(5.95, 8.5, 0, 0.9, 0.15, 0.5, 'liso', 0xdfe2e4);
  pano('frente', 6.0, 8.45, 0.08, 0.38, 0.14, 'liso', AZUL);
  pano('frente', 6.05, 8.4, 0.45, 0.84, 0.14, 'vidrio', 0x7f929d);
  ventana('frente', 8.65, 10.45, 0.02, 2.65, 0.5, {vidrio: 0x24282c, marco: 0x55585a, nx: 2});

  // ---------- Ground floor, side street ----------
  caja(11.2, 11.6, 0, 2.7, 1.3, 1.65, 'liso', 0x9b988e);
  caja(11.2, X, 0, 3.6, 6.5, ZB, 'liso', 0x9b988e);
  pano('der', 0.55, 1.3, 0, 2.7, 11.22, 'liso', OSC);
  ventana('der', 1.7, 3.9, 0.3, 2.65, 11.2, {vidrio: 0x3a4146, marco: 0x8d9092, nx: 3});
  pano('der', 4.0, 6.45, 0, 2.7, 11.22, 'metal', 0x6f7375);
  for (let k = 0; k <= 12; k++) caja(11.2, 11.27, 0.02, 2.68, 4.0 + k * 0.2, 4.03 + k * 0.2, 'metal', 0xb4b7b7);
  for (let k = 0; k < 8; k++) caja(11.2, 11.27, 0.15 + k * 0.33, 0.18 + k * 0.33, 1.7, 6.45, 'metal', 0xb4b7b7);

  // grey section: entrance and small shops
  caja(XG, 11.55, 3.05, 3.2, 6.9, 13.9, 'concreto', 0x8f8b81);
  pano('der', 7.0, 9.6, 2.5, 3.0, XG + 0.03, 'liso', 0x26272a);
  ventana('der', 7.1, 8.2, 0.02, 2.45, XG, {vidrio: 0x2e3336, marco: 0x55585a});
  ventana('der', 8.4, 9.6, 0.5, 2.45, XG, {vidrio: 0x3a4146, marco: 0x8d9092, nx: 2});
  pano('der', 10.1, 13.6, 2.5, 3.0, XG + 0.03, 'liso', 0xdde5ee);
  pano('der', 10.3, 13.4, 2.65, 2.85, XG + 0.04, 'liso', 0x3b62a6);
  ventana('der', 10.2, 11.7, 0.4, 2.45, XG, {vidrio: 0x3a4146, marco: BLANCO, nx: 2});
  ventana('der', 11.9, 12.9, 0.02, 2.45, XG, {vidrio: 0x2e3336, marco: 0x55585a});
  pano('der', 14.2, 15.7, 0, 2.5, XG + 0.03, 'metal', 0x5d6062);

  // ---------- Back (inferred) ----------
  for (let i = 0; i < 3; i++) {
    const y = pisos[i];
    ventana('fondo', 5.8, 7.4, y + 0.1, y + 1.3, 15.9, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 8.7, 10.5, y + 0.1, y + 1.3, 15.9, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 1.4, 3.4, y + 0.1, y + 1.3, 14.4, {vidrio: VID, marco: MARCO, nx: 2});
  }
  ventana('fondo', 1.5, 3.6, 1.0, 2.5, 21.2, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 6.2, 8.3, 1.0, 2.5, 21.2, {vidrio: VID, marco: MARCO, nx: 2});
}
