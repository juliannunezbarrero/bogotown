export const medidas = { ancho: 12.1, fondo: 21.3, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.1, ZM = 14.5, ZB = 21.2;
  const BR = 0x7d4a3a, BR2 = 0x5e382e, BR3 = 0x8b5542;
  const PU = 0x3a2b50, PU2 = 0x46356a, GRIS = 0x9a9b95, BLANCO = 0xdedfdc, NEGRO = 0x1e1f21;

  // diagonal lattice, clipped to its rectangle
  function celosia(a0, a1, y0, y1, z, paso, g, color){
    const h = y1 - y0;
    for (let c = a0 - h + paso / 2; c < a1 - 0.03; c += paso){
      const t0 = Math.max(0, a0 - c), t1 = Math.min(h, a1 - c);
      if (t1 - t0 < 0.08) continue;
      const xa = c + t0, xb = c + t1, ya = y0 + t0, yb = y0 + t1;
      cuad([xa, ya, z], [xa + g, ya, z], [xb, yb - g, z], [xb, yb, z], 'metal', color);
      const ma = a0 + a1 - xa, mb = a0 + a1 - xb;
      cuad([ma, ya, z], [ma - g, ya, z], [mb, yb - g, z], [mb, yb, z], 'metal', color);
    }
  }

  // ---------- Massing ----------
  caja(0, 5.5, 0, 3.1, 0.4, ZM, 'ladrillo', BR);
  caja(5.5, W, 0, 3.1, 0.5, ZM, 'ladrillo', BR);
  caja(0, W, 3.1, 5.8, 0.2, ZM, 'ladrillo', BR);
  caja(0, W, 0, 3.2, ZM, ZB, 'ladrillo', BR);
  techo(0.2, W - 0.2, 0.3, ZM - 0.2, 5.82, 'concreto', 0x85827b);
  techo(0.2, W - 0.2, ZM, ZB - 0.2, 3.22, 'concreto', 0x85827b);

  // ---------- Upper floor brick skin with recessed openings ----------
  const huecos = [[1.85, 4.05, 4.2, 5.4], [5.6, 7.8, 3.6, 5.4], [8.5, 10.3, 3.95, 5.3]];
  let x = 0;
  for (const [a, b, y0, y1] of huecos){
    caja(x, a, 3.1, 5.75, 0, 0.2, 'ladrillo', BR);
    caja(a, b, 3.1, y0, 0, 0.2, 'ladrillo', BR);
    caja(a, b, y1, 5.75, 0, 0.2, 'ladrillo', BR);
    caja(a - 0.05, b + 0.05, y0 - 0.08, y0, -0.06, 0.2, 'concreto', 0xa9a49a);
    x = b;
  }
  caja(x, W, 3.1, 5.75, 0, 0.2, 'ladrillo', BR);
  // lighter brick panels
  pano('frente', 4.2, 5.5, 3.12, 5.7, -0.01, 'ladrillo', BR3);
  pano('frente', 7.9, 8.4, 3.12, 5.7, -0.01, 'ladrillo', BR3);

  // window A: lattice grille and rental sign
  ventana('frente', 1.85, 4.05, 4.2, 5.4, 0.2, {vidrio: 0x4c565b, marco: 0xc9cbc8, nx: 4, ny: 1});
  celosia(2.65, 4.03, 4.22, 5.38, 0.07, 0.24, 0.035, 0xe2e2dd);
  caja(1.87, 4.03, 4.2, 4.25, 0.05, 0.2, 'metal', 0xd5d5d0);
  caja(1.87, 4.03, 5.35, 5.4, 0.05, 0.2, 'metal', 0xd5d5d0);
  caja(2.62, 2.67, 4.2, 5.4, 0.05, 0.2, 'metal', 0xd5d5d0);
  caja(1.88, 2.6, 4.32, 5.0, 0.08, 0.2, 'liso', 0xe8e4dc);
  aviso('frente', 1.88, 2.6, 4.66, 5.0, 0.07, 'ARRIENDO', {fondo: 0xe8e4dc, tinta: 0xc0281e});
  aviso('frente', 1.88, 2.6, 4.32, 4.66, 0.07, '311 477 79 37', {fondo: 0xe8e4dc, tinta: 0xc0281e});
  // window B: tall, pale panes
  ventana('frente', 5.6, 7.8, 3.6, 5.4, 0.2, {vidrio: 0x93a29f, marco: 0xb4b9b5, nx: 4, ny: 1});
  // window C
  ventana('frente', 8.5, 10.3, 3.95, 5.3, 0.2, {vidrio: 0x6d7a7c, marco: 0xd5d7d3, nx: 3, ny: 1});

  // ---------- Parapet ----------
  caja(0, W, 5.75, 6.36, -0.08, 0.2, 'ladrillo', BR2);
  caja(0, W, 6.36, 6.42, -0.12, 0.24, 'concreto', 0x59443c);
  caja(0, 0.2, 5.8, 6.2, 0.2, ZM, 'ladrillo', BR2);
  caja(W - 0.2, W, 5.8, 6.2, 0.2, ZM, 'ladrillo', BR2);
  caja(0.2, W - 0.2, 5.8, 6.2, ZM - 0.2, ZM, 'ladrillo', BR2);
  caja(0, 0.2, 3.2, 3.6, ZM, ZB, 'ladrillo', BR2);
  caja(W - 0.2, W, 3.2, 3.6, ZM, ZB, 'ladrillo', BR2);
  caja(0.2, W - 0.2, 3.2, 3.6, ZB - 0.2, ZB, 'ladrillo', BR2);

  // ---------- Shop (WOM) ----------
  caja(0, 1.0, 0, 2.5, 0, 0.4, 'liso', PU);
  caja(4.9, 5.5, 0, 2.5, 0, 0.4, 'liso', PU);
  caja(0, 5.5, 2.5, 3.1, 0, 0.4, 'liso', PU);
  caja(0, 5.6, 2.5, 2.98, -0.2, 0, 'liso', PU);
  caja(0, 5.65, 2.98, 3.12, -0.3, 0, 'liso', PU2);
  aviso('frente', 2.45, 3.75, 2.54, 2.94, -0.22, 'WOM', {fondo: PU, tinta: 0xffffff});
  caja(1.0, 4.9, 2.36, 2.5, 0.12, 0.4, 'metal', 0xc4c2bb);
  caja(1.0, 1.07, 0, 2.36, 0.12, 0.4, 'metal', BLANCO);
  caja(4.83, 4.9, 0, 2.36, 0.12, 0.4, 'metal', BLANCO);
  caja(3.0, 3.08, 0, 2.36, 0.15, 0.4, 'metal', BLANCO);
  caja(1.07, 4.83, 0, 0.06, 0.12, 0.4, 'concreto', 0xa8a39a);
  ventana('frente', 1.07, 3.0, 0.06, 2.36, 0.4, {vidrio: 0x9a9ca3, marco: BLANCO, nx: 2, ny: 1});
  ventana('frente', 3.08, 4.83, 0.06, 2.36, 0.4, {vidrio: 0xb0b1b5, marco: BLANCO, nx: 2, ny: 1});
  caja(1.75, 2.75, 0.06, 1.05, 0.28, 0.4, 'liso', 0xe6e4e6);
  aviso('frente', 1.85, 2.65, 0.55, 0.95, 0.27, 'WOM', {fondo: 0xe6e4e6, tinta: 0x5b2a86});
  caja(1.45, 1.95, 1.3, 1.75, 0.31, 0.4, 'liso', 0x6b3a94);
  caja(4.1, 4.55, 1.1, 1.95, 0.31, 0.4, 'liso', 0x7b4c93);

  // ---------- Ground floor, right: gate, garage, piers ----------
  caja(5.5, 5.6, 0, 3.1, 0.1, 0.5, 'ladrillo', BR);
  caja(7.35, 7.7, 0, 3.1, 0.1, 0.5, 'ladrillo', BR);
  caja(10.4, W, 0, 3.1, 0.1, 0.5, 'ladrillo', BR);
  caja(5.6, 7.35, 2.75, 3.1, 0.1, 0.5, 'ladrillo', BR);
  caja(7.7, 10.4, 2.75, 3.1, 0.1, 0.5, 'ladrillo', BR);

  // grey metal entrance gate
  caja(5.6, 7.35, 0, 0.95, 0.4, 0.5, 'metal', GRIS);
  ventana('frente', 5.6, 7.35, 0.95, 2.75, 0.5, {vidrio: 0x74807f, marco: 0xb5b8b3, nx: 3, ny: 1});
  celosia(5.63, 6.18, 0.97, 2.3, 0.4, 0.22, 0.03, 0xd2d4cf);
  celosia(6.77, 7.32, 0.97, 2.3, 0.4, 0.22, 0.03, 0xd2d4cf);
  caja(5.6, 7.35, 2.28, 2.36, 0.36, 0.5, 'metal', 0xb5b8b3);
  for (const px of [5.6, 6.18, 6.72, 7.3]) caja(px, px + 0.05, 0, 2.75, 0.36, 0.5, 'metal', 0xb5b8b3);
  for (let i = 1; i < 5; i++) caja(6.23 + i * 0.098, 6.25 + i * 0.098, 0.95, 2.3, 0.38, 0.5, 'metal', 0xc6c8c3);
  caja(6.62, 6.68, 1.0, 1.2, 0.3, 0.4, 'metal', 0x4a4a4a);

  // black garage door with graffiti
  caja(7.7, 10.4, 0, 2.75, 0.38, 0.5, 'metal', NEGRO);
  for (let i = 0; i <= 6; i++){
    const gx = 7.7 + i * 0.44;
    caja(gx, gx + 0.05, 0, 2.75, 0.34, 0.38, 'metal', 0x2d2e31);
  }
  caja(7.7, 10.4, 2.1, 2.16, 0.33, 0.38, 'metal', 0x2d2e31);
  const trazos = [
    [[8.35, 1.95], [8.05, 1.85], [8.0, 1.5], [8.3, 1.4], [8.4, 1.65]],
    [[8.55, 1.9], [8.6, 1.4], [8.85, 1.5], [8.9, 1.95]],
    [[9.0, 1.35], [9.15, 2.0], [9.35, 1.8], [9.1, 1.6], [9.5, 1.25]]
  ];
  for (const t of trazos) for (let i = 0; i + 1 < t.length; i++){
    const [ax, ay] = t[i], [bx, by] = t[i + 1];
    const dx = bx - ax, dy = by - ay, l = Math.sqrt(dx * dx + dy * dy);
    const ox = -dy / l * 0.025, oy = dx / l * 0.025;
    cuad([ax + ox, ay + oy, 0.325], [bx + ox, by + oy, 0.325], [bx - ox, by - oy, 0.325], [ax - ox, ay - oy, 0.325], 'liso', 0xc9cbc9);
  }

  // yellow plates, utility meters
  caja(7.43, 7.62, 2.2, 2.42, 0.07, 0.1, 'liso', 0xd9b52c);
  caja(10.46, 10.65, 2.2, 2.42, 0.07, 0.1, 'liso', 0xd9b52c);
  rejilla(10.8, 11.5, 0.75, 2.25, 2, 4, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.03, 0.1, 'metal', 0xa9a595);
    pano('frente', a0 + 0.07, a1 - 0.07, y0 + 0.12, y1 - 0.06, 0.02, 'liso', 0x4d4f4e);
  }, {margenX: 0.03, margenY: 0.03});
  caja(0.45, 0.75, 3.45, 3.72, -0.1, 0, 'metal', 0xb9b5a4);
  caja(0.52, 0.68, 3.52, 3.64, -0.12, -0.1, 'liso', 0x55564f);
  // conduit and service mast at the left corner
  caja(0.1, 0.15, 3.12, 5.75, -0.05, 0, 'metal', 0x3a3633);
  caja(0.2, 0.26, 5.8, 7.2, 0.22, 0.28, 'metal', 0x4a4744);
  caja(0.1, 0.36, 7.05, 7.11, 0.22, 0.28, 'metal', 0x4a4744);

  // ---------- Rooftop concrete volume ----------
  caja(2.8, 5.8, 5.8, 8.5, 6, 9.5, 'concreto', 0x85877c);
  caja(2.72, 5.88, 8.5, 8.6, 5.92, 9.58, 'concreto', 0x74766d);
  caja(3.7, 4.5, 5.8, 7.8, 9.5, 9.55, 'metal', 0x5d625f);
  ventana('der', 7.2, 8.3, 7.0, 7.8, 5.8, {vidrio: 0x56636a, marco: 0x8e918d, nx: 2, ny: 1});

  // ---------- Back (inferred) ----------
  for (const [a, b] of [[1.2, 3.2], [5.0, 7.0], [8.8, 10.8]])
    ventana('fondo', a, b, 4.1, 5.35, ZM, {vidrio: 0x5c686c, marco: 0xb9bcb8, nx: 3, ny: 1});
  ventana('fondo', 1.2, 3.4, 1.1, 2.4, ZB, {vidrio: 0x5c686c, marco: 0xb9bcb8, nx: 3, ny: 1});
  ventana('fondo', 8.4, 10.6, 1.1, 2.4, ZB, {vidrio: 0x5c686c, marco: 0xb9bcb8, nx: 3, ny: 1});
  caja(5.4, 6.4, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x6c706d);
}
