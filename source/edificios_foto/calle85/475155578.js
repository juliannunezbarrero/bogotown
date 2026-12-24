export const medidas = { ancho: 10.1, fondo: 37.4, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e6e2, W2 = 0xd6d7d4, NEGRO = 0x24272a, GRIS = 0x9a9ea0;
  const AZUL = 0x3f6fa5, AMAR = 0xe0b83a, VID = 0x4a5a66;
  const L = 0.12, R = 10.05;

  // paved yard behind the gate, ties everything together
  caja(L, R, 0, 0.06, 0.02, 9.1, 'concreto', 0x8f8d88);

  // ---- street front: left pier, gate, poster wall ----
  caja(L, 1.6, 0, 4.9, 0, 2.6, 'liso', W);
  caja(L, 1.66, 4.9, 5.02, -0.06, 2.6, 'concreto', 0xb9b8b2);
  pano('frente', L, 1.6, 0, 0.3, -0.015, 'liso', 0xa9aaa6);
  // small notices on the pier
  pano('frente', 0.45, 1.15, 2.7, 3.35, -0.03, 'liso', 0xc9c6a4);
  pano('frente', 0.52, 1.08, 2.8, 3.05, -0.04, 'liso', 0x7c8a6a);
  pano('frente', 0.5, 1.1, 1.75, 2.45, -0.03, 'liso', 0xb8bcb8);

  // gate: three white sheet-metal leaves
  caja(1.6, 6.3, 0.06, 3.0, 0.1, 0.18, 'metal', 0xe3e4e2);
  caja(1.6, 6.3, 2.95, 3.08, 0.04, 0.24, 'metal', 0xcfd1d0);
  caja(1.6, 6.3, 0.02, 0.14, 0.05, 0.22, 'metal', 0x9b9d9c);
  rejilla(1.6, 6.3, 0.14, 2.95, 3, 1, (a0, a1, y0, y1) => {
    caja(a0, a0 + 0.06, y0, y1, 0.04, 0.12, 'metal', 0xbfc2c1);
    caja(a1 - 0.06, a1, y0, y1, 0.04, 0.12, 'metal', 0xbfc2c1);
    caja(a0, a1, 1.45, 1.52, 0.05, 0.12, 'metal', 0xc6c9c8);
    for (let k = 1; k < 5; k++) {
      const x = a0 + (a1 - a0) * k / 5;
      pano('frente', x - 0.012, x + 0.012, y0, y1, 0.085, 'metal', 0xc3c6c5);
    }
  }, { margenX: 0, margenY: 0 });
  caja(4.45, 4.55, 1.2, 1.5, 0.0, 0.12, 'metal', 0x55595a);

  // perimeter wall
  caja(6.3, R, 0, 3.05, 0, 0.22, 'liso', W);
  caja(6.3, R, 3.05, 3.13, -0.04, 0.26, 'concreto', 0xc6c6c1);
  pano('frente', 6.3, R, 0, 0.25, -0.015, 'liso', 0xb4b5b1);
  caja(6.3, 6.45, 0, 3.05, -0.05, 0.1, 'liso', W2);
  // framed landscape poster: yellow flowers under blue sky
  caja(7.1, 9.1, 0.6, 2.75, -0.05, 0.05, 'liso', 0xc9ccca);
  pano('frente', 7.18, 9.02, 0.68, 2.67, -0.06, 'liso', 0x5f87ad);
  pano('frente', 7.18, 9.02, 0.68, 1.65, -0.07, 'liso', 0xb7a53a);
  pano('frente', 7.18, 9.02, 0.68, 0.98, -0.08, 'liso', 0x66713a);
  cuad([7.18, 1.65, -0.075], [9.02, 1.65, -0.075], [8.6, 2.0, -0.075], [7.7, 2.3, -0.075], 'liso', 0x58697a);
  for (let i = 0; i < 12; i++) {
    const x = 7.25 + i * 0.145, y = 1.05 + ((i * 5) % 7) * 0.12;
    pano('frente', x, x + 0.11, y, y + 0.16, -0.085, 'liso', 0xe6cc3c);
  }
  // side walls of the yard
  caja(R - 0.2, R, 0, 3.05, 0.2, 9.1, 'liso', W2);

  // ---- white low building behind the gate ----
  caja(L, 5.2, 0, 4.75, 2.5, 9.1, 'liso', W);
  caja(L, 5.25, 4.75, 4.87, 2.42, 9.1, 'concreto', 0xb5b4ae);
  techo(L + 0.1, 5.1, 2.6, 9, 4.885, 'concreto', 0x96958f);
  ventana('frente', 2.2, 4.4, 3.35, 4.25, 2.5, { vidrio: VID, marco: 0xb9a884, nx: 3, ny: 1 });
  pano('frente', 2.3, 2.85, 3.43, 3.8, 2.46, 'liso', 0xc98743);
  ventana('frente', 3.4, 4.9, 0.9, 2.4, 2.5, { vidrio: VID, marco: 0x6a6e70, nx: 2, ny: 1 });
  caja(2.0, 2.95, 0.06, 2.3, 2.44, 2.55, 'metal', 0x7d8386);
  ventana('der', 3.6, 5.2, 1, 2.4, 5.2, { vidrio: VID, marco: 0x6a6e70, nx: 2 });
  ventana('der', 6.2, 7.8, 1, 2.4, 5.2, { vidrio: VID, marco: 0x6a6e70, nx: 2 });

  // ---- metal canopy, high at the street, falling to the back ----
  const cx0 = 2.6, cx1 = R, zf = -1.0, zb = 7.2, yf = 5.95, yb = 5.3;
  const yc = z => yf + (yb - yf) * (z - zf) / (zb - zf);
  const n = 38;
  for (let i = 0; i < n; i++) {
    const a = cx0 + (cx1 - cx0) * i / n, b = cx0 + (cx1 - cx0) * (i + 1) / n;
    const d0 = i % 2 ? 0.05 : 0, d1 = i % 2 ? 0 : 0.05;
    cuad([a, yf + d0, zf], [b, yf + d1, zf], [b, yb + d1, zb], [a, yb + d0, zb],
      'metal', i % 2 ? 0xa9aeb0 : 0x8d9395);
  }
  caja(cx0, cx1, yf - 0.16, yf + 0.02, zf, zf + 0.09, 'metal', NEGRO);
  caja(cx0, cx1, yb - 0.16, yb + 0.02, zb - 0.09, zb, 'metal', NEGRO);
  for (const z of [1.0, 3.1, 5.2]) {
    caja(cx0, cx1, yc(z) - 0.13, yc(z) + 0.01, z - 0.04, z + 0.04, 'metal', NEGRO);
  }
  // sloping rafters
  for (const x of [2.66, 6.1, 8.05, 9.93]) {
    for (const s of [-0.05, 0.05]) {
      cuad([x + s, yf - 0.2, zf + 0.03], [x + s, yf, zf + 0.03], [x + s, yb, zb - 0.03], [x + s, yb - 0.2, zb - 0.03], 'metal', NEGRO);
    }
    cuad([x - 0.05, yf - 0.2, zf + 0.03], [x + 0.05, yf - 0.2, zf + 0.03], [x + 0.05, yb - 0.2, zb - 0.03], [x - 0.05, yb - 0.2, zb - 0.03], 'metal', NEGRO);
  }
  // posts and knee braces
  for (const x of [6.1, 8.05, 9.93]) {
    for (const z of [1.0, 6.4]) {
      caja(x - 0.07, x + 0.07, 0, yc(z) - 0.02, z - 0.07, z + 0.07, 'metal', NEGRO);
    }
    cuad([x, 4.3, 1.0], [x, 4.42, 1.0], [x, yc(-0.5) - 0.08, -0.5], [x, yc(-0.5) - 0.2, -0.5], 'metal', NEGRO);
    cuad([x, 4.3, 1.0], [x, 4.42, 1.0], [x, yc(2.4) - 0.08, 2.4], [x, yc(2.4) - 0.2, 2.4], 'metal', NEGRO);
    cuad([x, 4.3, 0.95], [x, 4.42, 0.95], [x - 1.0, yc(1) - 0.04, 0.95], [x - 1.0, yc(1) - 0.16, 0.95], 'metal', NEGRO);
  }
  // left end of the canopy rests on the white building
  caja(2.6, 2.74, 4.8, yc(3.1) - 0.02, 3.03, 3.17, 'metal', NEGRO);
  caja(2.6, 2.74, 4.8, yc(6.4) - 0.02, 6.33, 6.47, 'metal', NEGRO);

  // ---- tall shed with the blue and yellow front ----
  const z0 = 9, z1 = 22.35, zm = 15.7, H = 7.4;
  caja(L, R, 0, H, z0, z1, 'liso', 0xc9cbc9);
  pano('frente', L, R, 4.4, H, z0 - 0.02, 'metal', AZUL);
  cuad([L, 5.6, z0 - 0.035], [3.0, H, z0 - 0.035], [1.0, H, z0 - 0.035], [L, 6.7, z0 - 0.035], 'liso', 0x6fa0c8);
  cuad([5.6, 4.4, z0 - 0.035], [8.2, 4.4, z0 - 0.035], [R, 6.6, z0 - 0.035], [R, H, z0 - 0.035], 'liso', AMAR);
  cuad([8.2, 4.4, z0 - 0.04], [R, 4.4, z0 - 0.04], [R, 6.6, z0 - 0.04], [9.1, 5.5, z0 - 0.04], 'liso', 0xd9dcda);
  for (let i = 1; i < 12; i++) {
    const x = L + (R - L) * i / 12;
    pano('frente', x - 0.012, x + 0.012, 4.4, H, z0 - 0.05, 'metal', 0x345b86);
  }
  caja(L, R, H - 0.08, H + 0.06, z0 - 0.08, z0 + 0.1, 'metal', 0xd4d7d6);
  // glazed ground floor facing the covered yard
  rejilla(5.4, 9.8, 0.4, 3.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, z0, { vidrio: VID, marco: 0x3a3f42, nx: 2, ny: 2 });
  }, { margenX: 0.1, margenY: 0.05 });

  // low double-pitched sheet roof
  inclinado(L, R, H, z0, 8.12, zm, 'metal', GRIS);
  cuad([L, 8.12, zm], [R, 8.12, zm], [R, H, z1], [L, H, z1], 'metal', 0x8f9496);
  for (const x of [L, R]) {
    cuad([x, H, z0], [x, 8.12, zm], [x, H, z1], [x, H, zm], 'liso', 0xc0c3c1);
  }
  caja(L, R, 8.06, 8.18, zm - 0.12, zm + 0.12, 'metal', 0x7f8587);
  for (let i = 0; i < 4; i++) {
    const x = 1.2 + i * 2.3;
    cuad([x, H + 0.15, 10.2], [x + 0.9, H + 0.15, 10.2], [x + 0.9, 8.07, 14.8], [x, 8.07, 14.8], 'liso', 0xc8d2d3);
  }
  // party-wall pilasters
  for (let i = 0; i < 4; i++) {
    const z = z0 + 0.3 + i * 4.2;
    pano('izq', z, z + 0.3, 0, H, L - 0.015, 'concreto', 0xaaa9a4);
    pano('der', z, z + 0.3, 0, H, R + 0.015, 'concreto', 0xaaa9a4);
  }

  // ---- rear: link beside the light court, then the back volume ----
  caja(4.05, R, 0, 5.2, z1, 27.0, 'liso', W2);
  techo(4.05, R, z1, 27.0, 5.22, 'concreto', 0x8e8d88);
  ventana('izq', 23.3, 26.0, 1.0, 2.4, 4.05, { vidrio: VID, marco: 0x6a6e70, nx: 3 });
  ventana('izq', 23.3, 26.0, 3.4, 4.6, 4.05, { vidrio: VID, marco: 0x6a6e70, nx: 3 });

  caja(L, R, 0, 5.8, 27.0, 36.9, 'ladrillo', 0xa9674a);
  techo(L, R, 27.0, 36.9, 5.82, 'concreto', 0x8e8d88);
  caja(L, R, 5.8, 6.15, 27.0, 27.18, 'concreto', 0xb0aea8);
  caja(L, R, 5.8, 6.15, 36.72, 36.9, 'concreto', 0xb0aea8);
  caja(L, L + 0.18, 5.8, 6.15, 27.18, 36.72, 'concreto', 0xb0aea8);
  caja(R - 0.18, R, 5.8, 6.15, 27.18, 36.72, 'concreto', 0xb0aea8);
  rejilla(0.6, 9.6, 0.4, 5.6, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.5, y1, 36.9, { vidrio: VID, marco: 0xd0d2d0, nx: 2 });
  }, { margenX: 0.35, margenY: 0.3 });
  caja(7.2, 8.8, 5.8, 7.1, 30, 31.6, 'concreto', 0xb7b5ae);
}
