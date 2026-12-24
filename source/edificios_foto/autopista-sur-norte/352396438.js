export const medidas = { ancho: 19.0, fondo: 29.1, alto: 22.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8634b, BR2 = 0x8a4c39, BR3 = 0x9c5a44;
  const MARCO = 0x1d2024, GRIS = 0x8d8a84, BLANCO = 0xd6d6d0;
  const S = 2.7;            // underside of the upper storeys
  const H = 2.7;            // storey pitch
  const RF = 19.0;          // roof slab
  const PT = 19.9;          // general parapet
  const F = 0.2;            // main wall plane
  const G = 1.6;            // recessed ground floor plane
  const B = -0.5;           // projecting bay plane
  const bx0 = 2.7, bx1 = 12.3;

  // ---------- Main volumes ----------
  caja(0, 18.9, S, RF, F, 9.6, 'ladrillo', BR);
  caja(0, 14.9, 0, RF, 9.6, 16.75, 'ladrillo', BR3);
  caja(0, 18.9, 0, RF, 16.75, 28.85, 'ladrillo', BR3);

  // Ground floor: recessed under the upper storeys
  caja(0, 18.9, 0, S, 2.8, 9.6, 'ladrillo', BR);
  caja(0, 1.6, 0, S, F, 2.8, 'ladrillo', BR);
  caja(3.3, 18.9, 0, S, G, 2.8, 'ladrillo', BR);
  caja(18.0, 18.55, 0, S, F, G, 'liso', BLANCO);
  caja(18.55, 18.9, 0, S, F, G, 'ladrillo', BR);

  // ---------- Entrance ----------
  caja(1.6, 3.3, 0, 0.15, 0.6, 2.8, 'concreto', 0x9a7b6c);
  pano('frente', 1.6, 3.3, 0.15, S, 2.78, 'liso', 0x211b19);
  ventana('frente', 1.75, 2.45, 0.15, 2.4, 2.76, {vidrio: 0x34383a, marco: 0x2b211c});
  ventana('frente', 2.45, 3.15, 0.15, 2.4, 2.76, {vidrio: 0x34383a, marco: 0x2b211c});

  // ---------- Shopfront ----------
  const vit = 0xa9b0a6;
  ventana('frente', 3.35, 5.5, 0.85, 2.62, G, {vidrio: vit, marco: MARCO});
  ventana('frente', 5.5, 5.88, 0.85, 2.62, G, {vidrio: vit, marco: MARCO});
  ventana('frente', 5.88, 11.0, 0.85, 2.62, G, {vidrio: vit, marco: MARCO});
  ventana('frente', 11.0, 13.55, 0.85, 2.62, G, {vidrio: vit, marco: MARCO});

  // Brick planters with hedge
  caja(7.6, 13.5, 0, 0.4, 0.35, G, 'ladrillo', BR2);
  caja(7.7, 13.4, 0.4, 0.78, 0.45, 1.45, 'liso', 0x2f4526);
  caja(3.4, 5.6, 0, 0.5, 0.35, G, 'ladrillo', BR2);
  caja(3.5, 5.5, 0.5, 0.85, 0.45, 1.45, 'liso', 0x48663a);

  // ---------- Timber garage door with diagonal slats ----------
  pano('frente', 13.62, 18.0, 0, 2.66, G - 0.02, 'liso', 0x2c1a10);
  const slats = (a, b, lo, hi) => {
    const h = 0.2, top = hi - h, z = G - 0.045;
    for (let c = a - (top - lo) + 0.05; c < b - 0.05; c += 0.31) {
      const xa = Math.max(a, c), xb = Math.min(b, c + top - lo);
      if (xb - xa < 0.08) continue;
      const ya = top - (xa - c), yb = top - (xb - c);
      cuad([xa, ya, z], [xb, yb, z], [xb, yb + h, z], [xa, ya + h, z], 'liso', 0x8d5630);
    }
  };
  slats(13.72, 14.28, 0.1, 2.58);
  slats(14.42, 17.92, 0.1, 2.58);
  caja(13.6, 13.72, 0, 2.66, G - 0.08, G, 'liso', 0x4a2c1a);
  caja(14.28, 14.42, 0, 2.66, G - 0.08, G, 'liso', 0x4a2c1a);
  caja(17.9, 18.0, 0, 2.66, G - 0.08, G, 'liso', 0x4a2c1a);
  caja(13.72, 17.9, 2.56, 2.66, G - 0.08, G, 'liso', 0x4a2c1a);
  aviso('frente', 15.95, 16.45, 1.55, 1.85, G - 0.07, 'GARAJE', {fondo: 0xd8d4c8, tinta: 0x333333});

  // ---------- Projecting glazed bay ----------
  const gz = B + 0.07;
  caja(bx0, bx1, S, 3.4, B, F, 'ladrillo', BR);
  // glass colours per storey, for the three bay sections
  const cols = [
    [0xaeb8c0, 0xb4bcc2, 0xb3bab8],
    [0x9fb0bc, 0x91a3b1, 0xd3d5d4],
    [0xbccad4, 0xc3ced6, 0xc4c6c6],
    [0x7f92a3, 0x8294a4, 0xb9bfc3],
    [0xc3cbd0, 0x9aa6b2, 0x3f4a5c],
    [0xb9bbbb, 0x5d6878, 0x3c4557]
  ];
  for (let k = 0; k < 6; k++) {
    const y0 = 3.4 + H * k, y1 = y0 + 2.0, yt = y0 + 0.43;
    const topBand = k === 5 ? 20.4 : y1 + 0.7;
    caja(bx0, bx1, y1, topBand, B, F, 'ladrillo', BR);
    // dark core carrying the glazing
    caja(bx0 + 0.07, bx1 - 0.07, y0, y1, gz, F, 'liso', 0x23272d);
    // soldier-course shadow lines
    pano('frente', bx0, bx1, y0 - 0.09, y0, B - 0.012, 'ladrillo', BR2);
    pano('frente', bx0, bx1, y1, y1 + 0.07, B - 0.012, 'ladrillo', BR2);

    const v = (a, b, c, d, col) =>
      ventana('frente', bx0 + a, bx0 + b, c, d, gz, {vidrio: col, marco: MARCO, grosor: 0.045, saliente: 0.05});
    const c = cols[k];
    // left section
    v(0.07, 2.15, yt, y1, c[0]);
    v(2.15, 2.5, yt, y1, c[0]);
    v(0.07, 0.5, y0, yt, c[0]);
    v(0.5, 2.5, y0, yt, c[0]);
    // centre section
    v(2.85, 3.12, yt, y1, c[1]);
    v(3.12, 5.4, yt, y1, c[1]);
    v(5.4, 5.75, yt, y1, c[1]);
    v(2.85, 5.4, y0, yt, c[1]);
    v(5.4, 5.75, y0, yt, c[1]);
    // right section
    v(6.1, 9.53, yt, y1, c[2]);
    v(6.1, 8.4, y0, yt, c[2]);
    v(8.4, 9.53, y0, yt, c[2]);
    // glazed returns
    ventana('izq', gz, F, y0, y1, bx0 + 0.07, {vidrio: c[0], marco: MARCO, grosor: 0.045, saliente: 0.05});
    ventana('der', gz, F, y0, y1, bx1 - 0.07, {vidrio: c[2], marco: MARCO, grosor: 0.045, saliente: 0.05});
  }

  // Sign on the lower band
  aviso('frente', 2.75, 5.25, 2.78, 3.28, B - 0.025, 'Prados del Chicó', {fondo: 0xa0593f, tinta: 0xe0b85c});
  aviso('frente', 1.3, 2.4, 2.85, 3.15, F - 0.02, '94-30', {fondo: 0xa0593f, tinta: 0xe0b85c});

  // ---------- Punched windows of the main facade ----------
  const colA = [0xb5bcbb, 0xd6d8da, 0xbfc3c8, 0xd0d3d5, 0x465062, 0x3d475a];
  const colB = [0xb9c3c8, 0xc9cfd0, 0xdcdcdd, 0xc5ced6, 0x475366, 0x7f8d9b];
  const colL = [0xa9b3bb, 0xb0bcc6, 0xc2ced8, 0xb7c3cc, 0xc6cfd6, 0x9aa8b4];
  const hueco = (a, b, y0, y1, estrechoIzq, col) => {
    const w = 0.42, m = estrechoIzq ? a + w : b - w;
    const o = {vidrio: col, marco: MARCO, grosor: 0.06, saliente: 0.03};
    ventana('frente', a, m, y0, y1, F, o);
    ventana('frente', m, b, y0, y1, F, o);
    caja(a - 0.05, b + 0.05, y0 - 0.1, y0, F - 0.05, F, 'ladrillo', BR2);
    pano('frente', a - 0.05, b + 0.05, y1, y1 + 0.16, F - 0.012, 'ladrillo', BR3);
  };
  for (let k = 0; k < 6; k++) {
    const y0 = 3.8 + H * k, y1 = y0 + 1.58;
    hueco(0.4, 2.3, y0, y1, true, colL[k]);
    hueco(12.5, 14.68, y0, y1, false, colA[k]);
    hueco(15.2, 17.5, y0, y1, true, colB[k]);
  }

  // Right-hand brick pilaster and downpipe
  caja(17.75, 18.9, S, 20.1, 0, F, 'ladrillo', BR);
  caja(14.92, 15.03, S, 19.95, F - 0.11, F, 'metal', 0xb39c92);

  // ---------- Parapets ----------
  const t = 0.2;
  caja(0, bx0, RF, PT, F, F + t, 'ladrillo', BR);
  caja(bx1, 18.9, RF, PT, F, F + t, 'ladrillo', BR);
  caja(17.75, 18.9, PT, 20.1, F, F + t, 'ladrillo', BR);
  caja(bx0, bx1, RF, 20.4, F, F + t, 'ladrillo', BR);
  caja(bx0, bx0 + t, RF, 20.4, F + t, 3.0, 'ladrillo', BR);
  caja(bx1 - t, bx1, RF, 20.4, F + t, 3.0, 'ladrillo', BR);
  caja(0, t, RF, PT, F + t, 28.85, 'ladrillo', BR3);
  caja(18.9 - t, 18.9, RF, PT, F + t, 9.6, 'ladrillo', BR3);
  caja(14.9, 18.9 - t, RF, PT, 9.6 - t, 9.6, 'ladrillo', BR3);
  caja(14.9 - t, 14.9, RF, PT, 9.6 - t, 16.75 + t, 'ladrillo', BR3);
  caja(14.9, 18.9 - t, RF, PT, 16.75, 16.75 + t, 'ladrillo', BR3);
  caja(18.9 - t, 18.9, RF, PT, 16.75, 28.85, 'ladrillo', BR3);
  caja(t, 18.9 - t, RF, PT, 28.85 - t, 28.85, 'ladrillo', BR3);
  // copings visible from the street
  caja(bx0, bx1, 20.4, 20.46, B, F + t, 'concreto', 0x8c6558);
  caja(0, bx0, PT, PT + 0.05, F, F + t, 'concreto', 0x8c6558);
  caja(bx1, 17.75, PT, PT + 0.05, F, F + t, 'concreto', 0x8c6558);

  // ---------- Roof ----------
  techo(t, 18.9 - t, F + t, 9.6 - t, RF + 0.02, 'concreto', GRIS);
  techo(t, 14.9 - t, 9.6 - t, 16.75 + t, RF + 0.02, 'concreto', GRIS);
  techo(t, 18.9 - t, 16.75 + t, 28.85 - t, RF + 0.02, 'concreto', GRIS);
  // stair and lift housing, water tank room, vents
  caja(6.2, 10.6, RF, 21.8, 10.5, 15.5, 'ladrillo', BR3);
  caja(6.1, 10.7, 21.8, 21.95, 10.4, 15.6, 'concreto', GRIS);
  pano('frente', 7.0, 7.9, RF + 0.02, 21.0, 10.48, 'metal', 0x55585a);
  ventana('frente', 8.6, 10.0, 20.3, 21.1, 10.5, {vidrio: 0x7d8b96, marco: MARCO});
  caja(3.0, 5.0, RF, 20.3, 20.0, 22.0, 'concreto', 0x9a958c);
  caja(13.0, 13.7, RF, 20.4, 19.0, 19.7, 'ladrillo', BR2);
  caja(12.9, 13.8, 20.4, 20.5, 18.9, 19.8, 'concreto', GRIS);

  // ---------- Light well on the right side ----------
  for (let k = 0; k < 6; k++) {
    const y0 = 3.8 + H * k, y1 = y0 + 1.5;
    const o = {vidrio: 0x8f9ea9, marco: MARCO, nx: 2};
    ventana('der', 10.4, 12.4, y0, y1, 14.9, o);
    ventana('der', 13.8, 15.8, y0, y1, 14.9, o);
    ventana('fondo', 15.8, 17.8, y0, y1, 9.6, o);
    ventana('frente', 15.8, 17.8, y0, y1, 16.75, o);
  }

  // ---------- Rear facade ----------
  for (let k = 0; k < 6; k++) {
    const y0 = 3.7 + H * k, y1 = y0 + 1.6;
    const o = {vidrio: k % 2 ? 0x9fadb8 : 0xb2bcc2, marco: MARCO};
    ventana('fondo', 0.9, 3.5, y0, y1, 28.85, {...o, nx: 2});
    ventana('fondo', 4.9, 8.5, y0, y1, 28.85, {...o, nx: 3});
    ventana('fondo', 10.4, 14.0, y0, y1, 28.85, {...o, nx: 3});
    ventana('fondo', 15.4, 18.0, y0, y1, 28.85, {...o, nx: 2});
    pano('fondo', 0, 18.9, y0 - 0.75, y0 - 0.63, 28.865, 'ladrillo', BR2);
  }
  ventana('fondo', 1.2, 4.2, 0.9, 2.4, 28.85, {vidrio: 0x9fadb8, marco: MARCO, nx: 2});
  ventana('fondo', 5.4, 8.4, 0.1, 2.4, 28.85, {vidrio: 0x9fadb8, marco: MARCO, nx: 3});
  ventana('fondo', 10.5, 13.5, 0.1, 2.4, 28.85, {vidrio: 0x9fadb8, marco: MARCO, nx: 3});
  pano('fondo', 15.6, 16.6, 0, 2.2, 28.87, 'metal', 0x4b4f52);

  // ---------- Party walls: faint slab lines ----------
  for (let k = 0; k < 6; k++) {
    const y = 2.9 + H * k;
    pano('izq', F, 28.85, y, y + 0.15, 0.0, 'concreto', 0x96705f);
    pano('der', F, 9.6, y, y + 0.15, 18.912, 'concreto', 0x96705f);
    pano('der', 16.75, 28.85, y, y + 0.15, 18.912, 'concreto', 0x96705f);
  }
}
