export const medidas = { ancho: 17.1, fondo: 7.1, alto: 4.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.1, D = 7.1;
  const blanco = 0xe4e3dd, muro = 0xc9c8c1, zocalo = 0x85857f, verde = 0x14753a;
  const gris = 0x9a9c9a, vid = 0x35434a, marco = 0x5c6163, tinta = 0xf6f8f4;
  const x0 = 0.35, x1 = W - 0.35, zf = 1.3, zb = D - 0.25;

  // Recessed single-storey body and plinth
  caja(x0, x1, 0, 2.95, zf, zb, 'liso', muro);
  caja(x0 - 0.05, 3.0, 0, 0.35, zf - 0.05, zf + 0.1, 'concreto', zocalo);
  caja(5.4, x1 + 0.05, 0, 0.35, zf - 0.05, zf + 0.1, 'concreto', zocalo);
  caja(x0 - 0.05, x0 + 0.1, 0, 0.35, zf + 0.1, zb, 'concreto', zocalo);
  caja(x1 - 0.1, x1 + 0.05, 0, 0.35, zf + 0.1, zb, 'concreto', zocalo);
  caja(x0, x1, 0, 0.35, zb - 0.1, zb + 0.05, 'concreto', zocalo);

  // Roof slab / canopy soffit
  caja(0.25, W - 0.25, 2.93, 3.95, 0.35, D - 0.2, 'liso', 0xd2d1ca);
  techo(0.25, W - 0.25, 0.35, D - 0.2, 3.97, 'concreto', 0x8f908c);

  // Deep white fascia, wrapping the whole building as a parapet
  caja(0, W, 2.85, 4.3, 0.12, 0.37, 'liso', blanco);
  caja(0, 0.25, 2.85, 4.3, 0.37, D - 0.2, 'liso', blanco);
  caja(W - 0.25, W, 2.85, 4.3, 0.37, D - 0.2, 'liso', blanco);
  caja(0, W, 2.85, 4.3, D - 0.2, D, 'liso', blanco);

  // Metal coping
  caja(0, W, 4.3, 4.36, 0.1, 0.4, 'metal', 0xbfc1be);
  caja(0, 0.28, 4.3, 4.36, 0.4, D - 0.23, 'metal', 0xbfc1be);
  caja(W - 0.28, W, 4.3, 4.36, 0.4, D - 0.23, 'metal', 0xbfc1be);
  caja(0, W, 4.3, 4.36, D - 0.23, D, 'metal', 0xbfc1be);

  // Fine panel joints on the plain white left section
  for (const x of [2.3, 4.6]) {
    pano('frente', x - 0.01, x + 0.01, 2.87, 4.28, 0.11, 'liso', 0xc6c6c0);
  }

  // Long green Servientrega sign
  const s0 = 6.9, s1 = W;
  caja(s0, s1, 2.83, 4.4, 0, 0.13, 'liso', verde);

  // White rounded logo outline with the S inside
  const lx0 = 7.65, lx1 = 8.75, ly0 = 3.08, ly1 = 4.16, r = 0.22, g = 0.075, zp = -0.02;
  pano('frente', lx0 + r, lx1, ly0, ly0 + g, zp, 'liso', tinta);
  pano('frente', lx0, lx1 - r, ly1 - g, ly1, zp, 'liso', tinta);
  pano('frente', lx0, lx0 + g, ly0 + r, ly1, zp, 'liso', tinta);
  pano('frente', lx1 - g, lx1, ly0, ly1 - r, zp, 'liso', tinta);
  const arco = (cx, cy, a) => {
    for (let i = 0; i < 4; i++) {
      const t0 = a + i * Math.PI / 8, t1 = a + (i + 1) * Math.PI / 8, q = r - g;
      cuad([cx + r * Math.cos(t0), cy + r * Math.sin(t0), zp],
           [cx + r * Math.cos(t1), cy + r * Math.sin(t1), zp],
           [cx + q * Math.cos(t1), cy + q * Math.sin(t1), zp],
           [cx + q * Math.cos(t0), cy + q * Math.sin(t0), zp], 'liso', tinta);
    }
  };
  arco(lx0 + r, ly0 + r, Math.PI);
  arco(lx1 - r, ly1 - r, 0);
  aviso('frente', 7.86, 8.54, 3.2, 4.04, -0.015, 'S', {fondo: verde, tinta: tinta});
  aviso('frente', 9.0, 15.3, 3.02, 4.22, -0.015, 'servientrega', {fondo: verde, tinta: tinta});

  // Glazed entrance under the white canopy
  ventana('frente', 3.05, 5.35, 0.06, 2.55, zf, {vidrio: vid, marco: marco, nx: 2, ny: 1, grosor: 0.08});
  caja(4.05, 4.09, 0.95, 1.4, zf - 0.12, zf, 'metal', 0xc8cacb);
  caja(4.31, 4.35, 0.95, 1.4, zf - 0.12, zf, 'metal', 0xc8cacb);
  caja(2.95, 5.45, 0, 0.06, zf - 0.55, zf + 0.05, 'concreto', 0x9b9b95);
  ventana('frente', 0.9, 2.65, 0.85, 2.5, zf, {vidrio: vid, marco: marco, nx: 2});

  // Small dark high-level windows below the green sign
  rejilla(6.0, 16.6, 1.75, 2.5, 6, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, zf, {vidrio: vid, marco: marco, nx: 2, grosor: 0.05});
  }, {margenX: 0.3, margenY: 0});

  // Subtle wall pilasters
  for (const x of [5.75, 9.53, 13.07]) {
    caja(x - 0.08, x + 0.08, 0.35, 2.93, zf - 0.06, zf + 0.02, 'liso', 0xb8b8b1);
  }

  // Inferred side windows
  for (const z of [2.3, 4.7]) {
    ventana('izq', z, z + 1.3, 1.75, 2.5, x0, {vidrio: vid, marco: marco, nx: 2, grosor: 0.05});
    ventana('der', z, z + 1.3, 1.75, 2.5, x1, {vidrio: vid, marco: marco, nx: 2, grosor: 0.05});
  }

  // Inferred back: service door and high windows
  caja(2.0, 3.0, 0, 2.15, zb - 0.02, zb + 0.08, 'metal', 0x73797a);
  caja(2.82, 2.88, 1.0, 1.12, zb + 0.08, zb + 0.13, 'metal', 0xc8cacb);
  for (const x of [5.0, 8.4, 11.8, 14.4]) {
    ventana('fondo', x, x + 1.3, 1.8, 2.5, zb, {vidrio: vid, marco: marco, nx: 2, grosor: 0.05});
  }

  // Low roof details, hidden behind the parapet
  caja(12.8, 13.9, 3.95, 4.28, 4.3, 5.2, 'metal', gris);
  caja(4.2, 4.8, 3.95, 4.2, 4.8, 5.4, 'metal', gris);
}
