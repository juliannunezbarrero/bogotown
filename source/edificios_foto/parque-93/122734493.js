export const medidas = { ancho: 19, fondo: 36.8, alto: 6.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xe3dcc8, CREMA2 = 0xeae4d2, GRIS = 0xa3a8b4, NEGRO = 0x1b1d20, JUNTA = 0x43474c;
  const VERDE = 0x5fa08a, VERDE2 = 0x74b39b, VID = 0x2b3636, TECHO = 0x7d7c78;
  const W = 5.3; // front wall plane of the main body

  // ---------- main body ----------
  caja(0.1, 18.9, 0, 5.1, W, 33.6, 'liso', CREMA);
  caja(0.1, 6.5, 0, 5.1, 33.6, 36.6, 'liso', GRIS);
  caja(17.7, 18.9, 0, 5.1, 33.6, 36.6, 'liso', GRIS);
  // painted brick party walls
  caja(0.05, 0.1, 0, 5.1, W, 36.6, 'ladrillo', GRIS);
  caja(18.9, 18.95, 0, 5.1, W, 36.6, 'ladrillo', 0xb9b7b0);
  techo(0.1, 18.9, W, 33.6, 5.12, 'concreto', TECHO);
  techo(0.1, 6.5, 33.6, 36.6, 5.12, 'concreto', TECHO);
  techo(17.7, 18.9, 33.6, 36.6, 5.12, 'concreto', TECHO);

  // black tiled front parapet, returning along the sides
  caja(0.02, 18.98, 5.0, 5.62, 5.13, 5.45, 'liso', NEGRO);
  caja(0.02, 0.3, 5.0, 5.62, 5.45, 9, 'liso', NEGRO);
  caja(18.7, 18.98, 5.0, 5.62, 5.45, 9, 'liso', NEGRO);
  caja(0.01, 18.99, 5.62, 5.67, 5.11, 5.48, 'metal', 0x2b2d30);
  for (let x = 0.2; x < 18.9; x += 0.2) pano('frente', x, x + 0.018, 5.02, 5.6, 5.122, 'liso', JUNTA);
  pano('frente', 0.05, 18.95, 5.3, 5.318, 5.12, 'liso', JUNTA);
  for (let z = 5.5; z < 8.95; z += 0.2) {
    pano('izq', z, z + 0.018, 5.02, 5.6, 0.012, 'liso', JUNTA);
    pano('der', z, z + 0.018, 5.02, 5.6, 18.988, 'liso', JUNTA);
  }
  // plain parapets on the remaining edges
  caja(0.05, 0.3, 5.0, 5.45, 9, 36.6, 'liso', GRIS);
  caja(18.7, 18.95, 5.0, 5.45, 9, 36.6, 'liso', 0xb9b7b0);
  caja(0.05, 6.5, 5.0, 5.45, 36.35, 36.6, 'liso', GRIS);
  caja(17.7, 18.95, 5.0, 5.45, 36.35, 36.6, 'liso', GRIS);
  caja(6.5, 17.7, 5.0, 5.45, 33.35, 33.6, 'liso', GRIS);
  caja(6.25, 6.5, 5.0, 5.45, 33.35, 36.35, 'liso', GRIS);
  caja(17.7, 17.95, 5.0, 5.45, 33.35, 36.35, 'liso', GRIS);

  // ---------- right part of the facade ----------
  caja(18.05, 18.95, 0, 5.0, 5.14, W, 'liso', CREMA2);
  caja(15.6, 18.05, 4.6, 5.0, 5.14, W, 'liso', CREMA2);
  ventana('frente', 16.05, 17.9, 2.75, 4.5, W, {vidrio: 0x20282a, marco: 0x15171a, grosor: 0.09, saliente: 0.08, nx: 2});
  caja(16.0, 17.95, 2.66, 2.75, 5.18, W, 'liso', CREMA2);
  // green service door
  caja(16.72, 17.82, 0, 2.08, 5.22, W, 'metal', 0x4c8a75);
  caja(16.8, 17.74, 0.03, 2.0, 5.19, 5.22, 'metal', VERDE2);
  caja(17.58, 17.66, 0.95, 1.08, 5.15, 5.19, 'metal', 0xc8c8c4);
  // basement window with stone surround and grille
  caja(15.6, 16.66, 0.2, 1.08, 5.2, W, 'concreto', 0x9a9c9e);
  ventana('frente', 15.72, 16.56, 0.32, 0.92, 5.2, {vidrio: 0x24292b, marco: 0xd0d0cc, grosor: 0.04, saliente: 0.05, nx: 6, ny: 4});
  // round yellow window stickers
  const disco = (cx, cy, r, z) => {
    const n = 5;
    for (let i = 0; i < n; i++) {
      const a = -r + 2 * r * i / n, b = -r + 2 * r * (i + 1) / n, m = (a + b) / 2;
      const h = Math.sqrt(r * r - m * m);
      caja(cx + a, cx + b, cy - h, cy + h, z, W, 'liso', 0xe5cf3a);
    }
  };
  disco(16.32, 3.05, 0.13, 5.22);

  // ---------- left part of the facade ----------
  caja(0.05, 0.75, 2.25, 5.0, 5.14, W, 'liso', CREMA2);
  caja(2.85, 3.9, 2.25, 5.0, 5.14, W, 'liso', CREMA2);
  caja(0.75, 2.85, 4.55, 5.0, 5.14, W, 'liso', CREMA2);
  ventana('frente', 0.95, 2.65, 2.65, 4.4, W, {vidrio: 0x20282a, marco: 0x15171a, grosor: 0.09, saliente: 0.08, nx: 2});
  caja(0.9, 2.7, 2.56, 2.65, 5.18, W, 'liso', CREMA2);
  disco(1.25, 3.0, 0.13, 5.22);
  caja(0.05, 3.9, 2.05, 2.25, 5.1, W, 'liso', NEGRO);
  caja(0.05, 3.9, 0, 2.05, 5.24, W, 'liso', 0x3b3f47);
  for (let x = 0.08; x < 3.85; x += 0.17) caja(x, x + 0.09, 0, 2.05, 5.15, 5.24, 'liso', GRIS);

  // ---------- raised terrace base ----------
  const X0 = 3.9, X1 = 15.6, Z0 = 1.0;
  caja(X0, X1, 0, 2.05, Z0, W, 'ladrillo', 0xe9e0c6);
  caja(X1, X1 + 0.03, 0, 2.05, Z0, 5.2, 'ladrillo', 0xb4b9c6);
  // left flank: vertical slats over a dark backing
  caja(X0 - 0.03, X0, 0, 2.05, Z0, 5.2, 'liso', 0x3b3f47);
  for (let z = Z0; z < 5.05; z += 0.17) caja(X0 - 0.11, X0 - 0.03, 0, 2.05, z, z + 0.09, 'liso', GRIS);
  // black tiled band
  caja(X0 - 0.14, X1 + 0.14, 2.05, 2.25, Z0 - 0.12, W, 'liso', NEGRO);
  for (let x = X0; x < X1 + 0.1; x += 0.2) pano('frente', x, x + 0.018, 2.06, 2.23, Z0 - 0.128, 'liso', JUNTA);
  for (let z = Z0; z < 5.1; z += 0.2) {
    pano('der', z, z + 0.018, 2.06, 2.23, X1 + 0.148, 'liso', JUNTA);
    pano('izq', z, z + 0.018, 2.06, 2.23, X0 - 0.148, 'liso', JUNTA);
  }
  // warm light strip under the band
  caja(X0 + 0.1, X1 - 0.1, 2.015, 2.05, Z0 - 0.05, Z0, 'liso', 0xffdf9a);
  // restaurant sign
  aviso('frente', 4.05, 5.6, 1.5, 1.96, Z0 - 0.02, 'La Fabbrica', {fondo: 0xe9e0c6, tinta: 0x1a1a1a});
  // green service panel with louvre on the right flank
  caja(X1 + 0.03, X1 + 0.08, 0, 1.98, 4.0, 4.95, 'metal', VERDE2);
  for (let k = 0; k < 7; k++) caja(X1 + 0.08, X1 + 0.11, 1.4 + k * 0.07, 1.435 + k * 0.07, 4.12, 4.83, 'metal', 0x4c8a75);

  // ---------- glass pavilion ----------
  const H0 = 4.62, H1 = 4.97, ZB = 5.14; // roof height at the front and at the back
  const hy = z => H0 + (H1 - H0) * (z - Z0) / (ZB - Z0);
  caja(X0, X1, 2.25, H0, Z0, ZB, 'vidrio', VID);
  cuad([X0, H0, Z0], [X0, H0, ZB], [X0, H1, ZB], [X0, H0, Z0 + 0.01], 'vidrio', VID);
  cuad([X1, H0, Z0], [X1, H0, ZB], [X1, H1, ZB], [X1, H0, Z0 + 0.01], 'vidrio', VID);
  // front posts: 7 bays
  const paso = (X1 - X0) / 7;
  for (let i = 0; i <= 7; i++) {
    const c = X0 + i * paso, r = (i === 0 || i === 7) ? 0.085 : 0.06;
    caja(c - r, c + r, 2.25, H0, Z0 - 0.09, Z0 + 0.05, 'metal', VERDE);
    pano('frente', c - r + 0.03, c - r + 0.045, 2.27, H0 - 0.1, Z0 - 0.095, 'metal', 0x3f7a66);
  }
  caja(X0, X1, H0 - 0.1, H0, Z0 - 0.06, Z0, 'metal', VERDE);
  caja(X0, X1, 2.25, 2.31, Z0 - 0.05, Z0, 'metal', 0x2c4a41);
  // flank posts, sills and sloping beams
  const zs = [1.05, 3.1, 4.95];
  for (const z of zs) {
    caja(X1, X1 + 0.08, 2.25, hy(z), z - 0.065, z + 0.065, 'metal', VERDE);
    caja(X0 - 0.08, X0, 2.25, hy(z), z - 0.065, z + 0.065, 'metal', VERDE);
  }
  caja(X1, X1 + 0.05, 2.25, 2.31, Z0, ZB, 'metal', 0x2c4a41);
  caja(X0 - 0.05, X0, 2.25, 2.31, Z0, ZB, 'metal', 0x2c4a41);
  for (const x of [X0 - 0.085, X1 + 0.085])
    cuad([x, H0 - 0.13, Z0 - 0.08], [x, H1 - 0.13, ZB], [x, H1 + 0.01, ZB], [x, H0 + 0.01, Z0 - 0.08], 'metal', VERDE);

  // thin dark sloping roof with overhang
  const RA = X0 - 0.22, RB = X1 + 0.22, ZF = 0.74, yf = H0 + 0.0, yb = H1 + 0.02, t = 0.07;
  cuad([RA, yf + t, ZF], [RB, yf + t, ZF], [RB, yb + t, ZB], [RA, yb + t, ZB], 'metal', 0x33383a);
  cuad([RA, yf, ZF], [RB, yf, ZF], [RB, yb, ZB], [RA, yb, ZB], 'metal', 0x26302d);
  cuad([RA, yf, ZF], [RB, yf, ZF], [RB, yf + t, ZF], [RA, yf + t, ZF], 'metal', 0x202325);
  cuad([RA, yf, ZF], [RA, yb, ZB], [RA, yb + t, ZB], [RA, yf + t, ZF], 'metal', 0x202325);
  cuad([RB, yf, ZF], [RB, yb, ZB], [RB, yb + t, ZB], [RB, yf + t, ZF], 'metal', 0x202325);
  // roof ribs in line with the posts
  for (let i = 0; i <= 7; i++) {
    const c = X0 + i * paso;
    cuad([c - 0.04, yf + t + 0.012, ZF], [c + 0.04, yf + t + 0.012, ZF], [c + 0.04, yb + t + 0.012, ZB], [c - 0.04, yb + t + 0.012, ZB], 'metal', 0x4f5a57);
  }

  // ---------- built-in planter ----------
  const PX = 14.9;
  caja(3.05, PX, 0, 0.7, 0.14, Z0, 'ladrillo', 0xa9aebb);
  caja(3.05, X0 - 0.11, 0, 0.7, Z0, 5.0, 'ladrillo', 0xa9aebb);
  caja(3.05, PX, 0.7, 0.86, 0.14, 0.3, 'liso', 0xb4b8c2);
  caja(PX - 0.16, PX, 0.7, 0.86, 0.3, Z0, 'liso', 0xb4b8c2);
  caja(3.05, 3.2, 0.7, 0.86, 0.3, 5.0, 'liso', 0xc9c4b2);
  techo(3.2, PX - 0.16, 0.3, Z0, 0.72, 'liso', 0x3d4a2a);
  techo(3.2, X0 - 0.11, Z0, 5.0, 0.72, 'liso', 0x3d4a2a);
  const hojas = [0x4f7a35, 0x3f6a30, 0x6b9440, 0x35592c];
  const mata = (cx, cz, h, r, k) => {
    for (let j = 0; j < 7; j++) {
      const a = j * 0.898 + k * 0.7, dx = Math.cos(a), dz = Math.sin(a);
      const w = 0.09, hh = h * (0.75 + 0.25 * ((j * 3 + k) % 4) / 3);
      cuad([cx, 0.7, cz],
        [cx + dx * r * 0.55 - dz * w, 0.7 + hh * 0.75, cz + dz * r * 0.55 + dx * w],
        [cx + dx * r, 0.7 + hh, cz + dz * r],
        [cx + dx * r * 0.55 + dz * w, 0.7 + hh * 0.75, cz + dz * r * 0.55 - dx * w],
        'liso', hojas[(j + k) % 4]);
    }
  };
  for (let i = 0; i < 38; i++) mata(3.5 + i * 0.295, 0.6 + 0.06 * ((i * 5) % 3 - 1), 0.42 + 0.07 * ((i * 7) % 5), 0.32, i);
  for (let i = 0; i < 10; i++) mata(3.46, 1.2 + i * 0.38, 0.55 + 0.1 * ((i * 3) % 5), 0.3, i);

  // ---------- back ----------
  rejilla(7.0, 17.2, 2.5, 4.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 33.6, {vidrio: 0x2d393c, marco: 0x24272a, nx: 2});
  }, {margenX: 0.5, margenY: 0.1});
  ventana('fondo', 1.2, 2.9, 2.5, 4.2, 36.6, {vidrio: 0x2d393c, marco: 0x24272a, nx: 2});
  caja(4.2, 5.3, 0, 2.15, 36.6, 36.66, 'metal', VERDE);

  // ---------- roof equipment ----------
  for (let i = 0; i < 3; i++) {
    const z = 12 + i * 6;
    caja(5.5, 8.5, 5.1, 5.4, z, z + 2, 'liso', 0xb5b3ac);
    techo(5.6, 8.4, z + 0.1, z + 1.9, 5.42, 'vidrio', 0x6f8587);
  }
  caja(12.5, 14.2, 5.1, 6.0, 20, 21.3, 'metal', 0xb2b5b5);
  pano('frente', 12.7, 14.0, 5.3, 5.85, 19.98, 'metal', 0x55595a);
  caja(12.8, 13.3, 5.1, 5.6, 21.3, 26, 'metal', 0x9da1a1);
  caja(15.6, 16.1, 5.1, 6.15, 27, 27.5, 'metal', 0x8b8f90);
}
