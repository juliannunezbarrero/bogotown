export const medidas = { ancho: 17.5, fondo: 22.2, alto: 8.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.3, L = 17.5, F = 22.2;
  const AZUL = 0x7f8f9d, MURO = 0xa9afb6, CLARO = 0xb9c0c6, CONC = 0xb4b3ae;
  const BLANCO = 0xdfe5e6, VID = 0x5d7678, VIDCL = 0x7d9a9d, PERS = 0x8fabb1, OSC = 0x4b4a47;

  // ---------- main volume ----------
  caja(0, W, 0, 7.75, 0.4, F, 'concreto', MURO);
  // side pillars framing the facade
  caja(0, 0.65, 3.4, 7.6, -0.05, 0.4, 'liso', AZUL);
  caja(12.65, W, 3.4, 7.6, -0.05, 0.4, 'liso', AZUL);
  caja(0, 0.2, 0, 3.4, -0.05, 0.4, 'liso', AZUL);
  caja(12.95, W, 0, 3.4, -0.05, 0.4, 'liso', AZUL);
  // body behind the curtain wall
  caja(0.65, 12.65, 4.35, 7.4, 0.12, 0.4, 'liso', OSC);
  // dark soffit beam and projecting concrete fascia
  caja(0.65, 12.65, 7.4, 7.6, 0.02, 0.4, 'liso', 0x6d655b);
  caja(0, W, 7.6, 8.05, -0.35, 0.4, 'concreto', CONC);
  caja(0, W, 7.98, 8.1, -0.42, 0.4, 'concreto', 0xcac9c4);

  // ---------- roof ----------
  caja(0, 0.2, 7.75, 8.05, 0.4, F, 'concreto', CONC);
  caja(W - 0.2, W, 7.75, 8.05, 0.4, F, 'concreto', CONC);
  caja(0.2, W - 0.2, 7.75, 8.05, F - 0.2, F, 'concreto', CONC);
  techo(0.2, W - 0.2, 0.4, F - 0.2, 7.77, 'concreto', 0x8d8d89);
  for (let z = 3; z < 21; z += 3) caja(0.2, W - 0.2, 7.75, 7.84, z, z + 0.08, 'metal', 0x9b9d9d);
  // small posts along the front edge
  [0.15, 3.8, 6.65, 9.5, 13.1].forEach(x => caja(x - 0.035, x + 0.035, 8.05, 8.45, -0.2, -0.13, 'metal', 0x77797a));

  // ---------- upper curtain wall ----------
  const ex = [0.65, 2.47, 3.7, 5.52, 7.27, 9.09, 10.84, 12.65];
  for (let i = 0; i < 7; i++) {
    const a = ex[i], b = ex[i + 1];
    ventana('frente', a, b, 6.5, 7.4, 0.12, { vidrio: VIDCL, marco: BLANCO, grosor: 0.05, saliente: 0.07 });
    if (i < 5) {
      ventana('frente', a, b, 5.6, 6.5, 0.12, { vidrio: VID, marco: BLANCO, grosor: 0.045, saliente: 0.06, nx: i === 1 || i === 3 ? 2 : 1 });
      ventana('frente', a, b, 4.35, 5.6, 0.12, { vidrio: VID, marco: BLANCO, grosor: 0.045, saliente: 0.06, nx: i === 1 || i === 3 ? 2 : 1 });
    } else {
      ventana('frente', a, b, 4.35, 6.5, 0.12, { vidrio: 0x4d6062, marco: BLANCO, grosor: 0.05, saliente: 0.06 });
    }
  }
  // posters on the glass
  aviso('frente', 9.75, 10.72, 5.75, 6.15, 0.09, 'CLASES DE ESGRIMA', { fondo: 0x4d5a5c, tinta: 0xffffff });
  aviso('frente', 9.25, 10.72, 5.2, 5.6, 0.09, 'Niños, jóvenes y adultos', { fondo: 0x4d5a5c, tinta: 0xe8eeee });
  aviso('frente', 9.25, 10.72, 4.5, 4.8, 0.09, 'Sab y Dom 8 a 10:00 am', { fondo: 0x4d5a5c, tinta: 0xe8eeee });
  pano('frente', 9.35, 9.7, 5.8, 6.15, 0.09, 'liso', 0xeeeeee);
  pano('frente', 11.45, 12.5, 4.6, 6.05, 0.09, 'liso', 0x2c3585);
  aviso('frente', 11.55, 12.4, 5.55, 5.85, 0.07, 'ESGRIMA', { fondo: 0x2c3585, tinta: 0xe0445a });
  pano('frente', 11.65, 12.3, 4.95, 5.35, 0.07, 'liso', 0x5a78c4);
  pano('frente', 11.0, 11.38, 4.7, 5.7, 0.09, 'liso', 0x8c93ab);

  // ---------- sign band ----------
  caja(0.2, 12.95, 3.4, 4.35, -0.04, 0.4, 'liso', 0x8b949c);
  caja(0.3, 5.45, 3.47, 4.3, -0.16, -0.04, 'liso', 0x9a5b4e);
  caja(5.5, 9.02, 3.47, 4.3, -0.16, -0.04, 'liso', 0xf0eeea);
  caja(9.15, 12.62, 3.5, 4.15, -0.16, -0.04, 'liso', 0x2f2b68);
  aviso('frente', 1.85, 5.3, 3.52, 4.2, -0.18, 'romper el hielo', { fondo: 0x9a5b4e, tinta: 0xf5e6dc });
  aviso('frente', 7.0, 8.55, 3.62, 4.15, -0.18, 'serteinsa', { fondo: 0xf0eeea, tinta: 0x85808a });
  aviso('frente', 9.25, 12.52, 3.55, 4.1, -0.18, 'ACADEMIA DE ESGRIMA', { fondo: 0x2f2b68, tinta: 0xffffff });
  // round logo
  const disco = (cx, cy, r, z, col) => {
    const n = 20;
    for (let i = 0; i < n; i += 2) {
      const q = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
      cuad([cx, cy, z], q(i), q(i + 1), q(i + 2), 'liso', col);
    }
  };
  disco(1.15, 3.88, 0.54, -0.18, 0xf3e9e2);
  disco(1.15, 3.88, 0.42, -0.195, 0x9a5b4e);
  disco(1.15, 3.88, 0.38, -0.21, 0xf3e9e2);
  aviso('frente', 0.95, 1.35, 3.7, 4.06, -0.225, 'ॐ', { fondo: 0xf3e9e2, tinta: 0x9a5b4e });
  // serteinsa waves and coloured corners
  const onda = (dy, fase, col) => {
    for (let i = 0; i < 8; i++) {
      const f = k => 3.88 + dy + 0.11 * Math.sin(k / 8 * 2 * Math.PI + fase);
      const g = k => 0.015 + 0.045 * Math.sin(k / 8 * Math.PI);
      const x0 = 6.05 + i * 0.11, x1 = x0 + 0.11;
      cuad([x0, f(i) - g(i), -0.18], [x1, f(i + 1) - g(i + 1), -0.18], [x1, f(i + 1) + g(i + 1), -0.18], [x0, f(i) + g(i), -0.18], 'liso', col);
    }
  };
  onda(0.05, 3.14, 0x7a3f74);
  onda(-0.08, 3.5, 0xd9a648);
  cuad([5.5, 3.47, -0.18], [5.72, 3.47, -0.18], [5.88, 4.3, -0.18], [5.5, 4.3, -0.18], 'liso', 0xc8483a);
  cuad([5.72, 3.47, -0.18], [5.8, 3.47, -0.18], [5.96, 4.3, -0.18], [5.88, 4.3, -0.18], 'liso', 0xe5a23c);
  cuad([8.75, 3.47, -0.18], [9.02, 3.47, -0.18], [9.02, 4.3, -0.18], [8.62, 4.3, -0.18], 'liso', 0xc8483a);
  cuad([8.67, 3.47, -0.18], [8.75, 3.47, -0.18], [8.62, 4.3, -0.18], [8.54, 4.3, -0.18], 'liso', 0xe5a23c);

  // ---------- ground floor: recessed glazing with blinds behind a white grille ----------
  caja(0.2, 12.95, 0, 0.14, -0.05, 0.4, 'concreto', 0x9a6a5c);
  const gx = [0.2, 2.1, 3.35, 5.5, 7.3, 9.2, 11.1, 12.95];
  for (let i = 0; i < 7; i++) {
    const a = gx[i], b = gx[i + 1];
    ventana('frente', a, b, 2.55, 3.4, 0.4, { vidrio: 0x587d86, marco: BLANCO, grosor: 0.05 });
    if (i !== 1) ventana('frente', a, b, 0.14, 2.55, 0.4, { vidrio: PERS, marco: BLANCO, grosor: 0.05, nx: 2 });
  }
  // entrance door, white frame with glass
  caja(2.1, 3.35, 0.14, 2.55, 0.12, 0.4, 'metal', 0xe6eaea);
  ventana('frente', 2.28, 3.17, 0.95, 2.4, 0.12, { vidrio: 0x6f8580, marco: 0xf2f4f4, grosor: 0.08 });
  ventana('frente', 2.28, 3.17, 0.25, 0.9, 0.12, { vidrio: 0x6f8580, marco: 0xf2f4f4, grosor: 0.08 });
  caja(3.03, 3.09, 1.05, 1.35, 0.02, 0.12, 'metal', 0x55585a);
  // grille rails
  caja(0.2, 12.95, 3.28, 3.4, 0.0, 0.1, 'metal', BLANCO);
  caja(0.2, 12.95, 2.5, 2.6, 0.0, 0.1, 'metal', BLANCO);
  caja(0.2, 2.1, 1.3, 1.35, 0.03, 0.08, 'metal', BLANCO);
  caja(3.35, 12.95, 1.3, 1.35, 0.03, 0.08, 'metal', BLANCO);
  // grille posts
  gx.forEach(x => {
    const a = Math.max(0.2, x - 0.04);
    caja(a, a + 0.08, 0.14, 3.4, 0.0, 0.1, 'metal', BLANCO);
  });
  // grille bars
  for (let i = 1; i < 85; i++) {
    const x = 0.2 + i * 0.15;
    const puerta = x > 2.05 && x < 3.4;
    caja(x - 0.012, x + 0.012, puerta ? 2.55 : 0.14, 3.3, 0.04, 0.065, 'metal', 0xd3dbdd);
  }
  // central gate frame and lock
  caja(7.34, 9.16, 2.38, 2.46, 0.0, 0.1, 'metal', 0xf0f3f3);
  caja(8.22, 8.28, 0.14, 2.5, 0.0, 0.1, 'metal', 0xf0f3f3);
  caja(8.05, 8.22, 1.15, 1.4, 0.0, 0.08, 'metal', 0xc3cacc);
  pano('frente', 8.7, 8.95, 2.1, 2.3, 0.02, 'liso', 0xd9b63a);

  // ---------- low annex on the right with metal gate ----------
  caja(W, L, 0, 4.2, 0.3, F, 'concreto', CLARO);
  caja(W, 13.9, 0, 3.45, 0.05, 0.3, 'liso', AZUL);
  caja(17.32, L, 0, 3.45, 0.05, 0.3, 'liso', CLARO);
  caja(W, L, 3.45, 4.2, 0.05, 0.3, 'liso', CLARO);
  caja(W, L, 4.12, 4.24, 0.0, 0.3, 'concreto', 0xcfd3d6);
  // gate: ribbed sheet in four leaves
  caja(13.9, 17.32, 0, 3.45, 0.22, 0.3, 'metal', 0x9fb1ba);
  for (let i = 0; i <= 26; i++) {
    const x = 13.93 + i * 0.128;
    caja(x, x + 0.035, 0.05, 3.42, 0.18, 0.22, 'metal', i % 13 === 0 ? 0x8499a3 : 0xb1c1c8);
  }
  caja(13.9, 17.32, 2.45, 2.53, 0.15, 0.22, 'metal', 0x8da1ab);
  caja(13.9, 17.32, 0, 0.1, 0.15, 0.22, 'metal', 0x8da1ab);
  caja(13.9, 17.32, 1.2, 1.27, 0.15, 0.22, 'metal', 0x8da1ab);
  pano('frente', 15.45, 15.72, 2.12, 2.38, 0.16, 'liso', 0xd9b63a);
  caja(15.45, 15.7, 3.6, 3.75, -0.08, 0.05, 'metal', 0x4a4d50);
  // set-back blue parapet with glass balustrade
  caja(W, L, 4.2, 5.2, 1.2, 1.45, 'liso', 0x71879a);
  caja(W, L, 5.14, 5.24, 1.15, 1.5, 'liso', 0x8c9dab);
  baranda('frente', 14.75, L, 5.24, 1.25, { alto: 0.75, color: 0xc9d0d3, vidrio: 0xa9bcc0 });
  caja(W, 14.75, 5.2, 6.15, 1.2, 1.45, 'liso', AZUL);
  pano('frente', 13.45, 14.6, 5.4, 6.0, 1.18, 'liso', 0xd4d9dc);
  // terrace
  techo(W, L, 1.45, F, 4.22, 'concreto', 0x8f918f);
  caja(L - 0.18, L, 4.2, 5.2, 1.45, F, 'concreto', CLARO);
  caja(W, L - 0.18, 4.2, 5.2, F - 0.18, F, 'concreto', CLARO);

  // ---------- right side of the main volume, over the terrace ----------
  ventana('der', 3.5, 5.5, 5.2, 6.8, W, { vidrio: VID, marco: BLANCO, nx: 2 });
  ventana('der', 9.5, 11.5, 5.2, 6.8, W, { vidrio: VID, marco: BLANCO, nx: 2 });
  ventana('der', 15.5, 17.5, 5.2, 6.8, W, { vidrio: VID, marco: BLANCO, nx: 2 });

  // ---------- back ----------
  rejilla(0.6, 12.7, 4.9, 6.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, F, { vidrio: VID, marco: BLANCO, nx: 3, saliente: 0 });
  }, { margenX: 0.4, margenY: 0.1 });
  rejilla(0.6, 12.7, 1.0, 2.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, F, { vidrio: VID, marco: BLANCO, nx: 3, saliente: 0 });
  }, { margenX: 0.4, margenY: 0.1 });
}
