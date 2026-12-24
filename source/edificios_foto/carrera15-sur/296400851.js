export const medidas = { ancho: 12, fondo: 23.5, alto: 14.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xc69f78, LAD2 = 0xb48c67, REV = 0xb8a78f, AZUL = 0x7196b3, VID = 0x2f4350;
  const MARCO = 0xb4bdc2, BLANCO = 0xe9ebea, NEGRO = 0x17191c, ROT = 0x1c3fc4, CUB = 0xd3d5d3;
  const H0 = 2.8, P = 2.75, HT = 11.05, ZB = 1.2;

  // ---------- main massing ----------
  caja(0, 12, H0, HT, ZB, 6.2, 'liso', REV);
  caja(0, 12, 0, H0, 2.4, 6.2, 'liso', REV);
  caja(0, 3.2, 0, H0, 1.0, 2.4, 'liso', 0x8d8172);
  caja(4.5, 12, 0, H0, 1.0, 2.4, 'liso', 0x8d8172);
  caja(1.9, 12, 0, HT, 6.2, 9, 'liso', REV);
  caja(0, 12, 0, HT, 9, 14.6, 'liso', REV);
  caja(0, 3.8, 0, HT, 14.6, 15.4, 'liso', REV);
  caja(3.82, 6.78, 0, 5.55, 14.6, 23.35, 'liso', REV);
  caja(3.82, 6.78, 5.55, 5.8, 23.15, 23.35, 'liso', REV);
  techo(3.82, 6.78, 14.6, 23.15, 5.57, 'concreto', 0x8f8f8b);

  // ---------- brick towers of the facade ----------
  const torres = [[0, 2.4, 12.2], [4.0, 8.05, 12.8], [9.7, 12, 12.2]];
  for (const [a, b, h] of torres) {
    caja(a, b, H0, h, 0, ZB, 'ladrillo', LAD);
    caja(a, b, h - 0.07, h + 0.03, -0.03, ZB, 'liso', LAD2);
  }
  // soffit of the overhang
  cuad([0, 2.795, 0], [12, 2.795, 0], [12, 2.795, 2.4], [0, 2.795, 2.4], 'liso', 0xa7a096);

  // ---------- recessed balconies ----------
  const balcones = [[2.4, 4.0], [8.05, 9.7]];
  for (const [a, b] of balcones) {
    const bandas = [[2.8, 3.15], [5.35, 5.9], [8.1, 8.65], [10.5, HT]];
    bandas.forEach(([y0, y1], k) => {
      caja(a, b, y0, y1, 0, ZB, 'ladrillo', LAD);
      if (k > 0) cuad([a, y0 - 0.005, 0], [b, y0 - 0.005, 0], [b, y0 - 0.005, ZB], [a, y0 - 0.005, ZB], 'liso', 0xd5cdbf);
      if (k < 3) {
        const top = bandas[k + 1][0];
        ventana('frente', a + 0.12, b - 0.12, y1, top - 0.08, ZB, { vidrio: 0x26343c, marco: 0x9aa1a4, nx: 3, ny: 1 });
        techo(a, b, 0, ZB, y1 + 0.01, 'concreto', 0x9a958c);
        baranda('frente', a + 0.03, b - 0.03, y1, 0.06, { alto: 0.9, color: 0xb9c0c2, vidrio: 0x9db6ba });
      } else {
        baranda('frente', a + 0.03, b - 0.03, y1, 0.06, { alto: 0.95, color: 0xc9cfd0, vidrio: 0xaec5c8 });
      }
    });
  }
  techo(0, 12, ZB, 1.9, HT + 0.01, 'concreto', 0x9a9a96);

  // ---------- vertical glazed strips ----------
  const franjas = [[0.4, 2.05], [4.35, 6.03], [6.07, 7.75], [10.1, 11.65]];
  for (const [a, b] of franjas) {
    for (let i = 0; i < 3; i++) {
      const y = H0 + P * i;
      caja(a, b, y + 0.02, y + 0.4, -0.05, 0, 'liso', AZUL);
      ventana('frente', a, b, y + 0.4, i === 2 ? 10.75 : y + P + 0.02, 0, { vidrio: VID, marco: MARCO, grosor: 0.05 });
    }
    caja(a, b, 10.75, HT, -0.05, 0, 'liso', 0x86a5ba);
  }
  caja(6.0, 6.1, H0, HT, -0.09, 0, 'metal', 0xd4d9db);
  // inner rails at window foot, top floor
  for (const [a, b] of franjas) caja(a + 0.05, b - 0.05, 9.4, 9.44, -0.05, 0, 'metal', 0x9fb0b8);

  // ---------- posters on the glass ----------
  const G = 0x8fd03a, zp = -0.07;
  aviso('frente', 0.5, 1.95, 7.65, 8.2, zp, 'REACONDICIONADOS', { fondo: 0x10180f, tinta: G });
  aviso('frente', 0.5, 1.95, 7.0, 7.3, zp, 'CIRCULARTECH', { fondo: 0xa9cbe0, tinta: 0x1d3c52 });
  aviso('frente', 0.5, 1.95, 6.5, 7.0, zp, 'PORTÁTILES · IMPRESORAS', { fondo: 0x14171a, tinta: 0xe4e6e6 });
  aviso('frente', 0.5, 1.95, 6.02, 6.48, zp, 'ECONOMÍA CIRCULAR', { fondo: 0x10180f, tinta: G });
  pano('frente', 0.46, 1.99, 3.26, 5.5, -0.065, 'liso', 0x12305c);
  aviso('frente', 0.5, 1.95, 5.05, 5.48, -0.08, 'ESPECIALISTAS PORTÁTILES', { fondo: 0x1b4a86, tinta: 0x9fd0f2 });
  pano('frente', 0.46, 1.99, 3.26, 3.75, -0.075, 'liso', 0x1d5fc0);
  // apple-shaped logo
  const manzana = (cx, cy, s, z, col) => {
    const q = (a, b, c, d) => cuad([cx + a[0]*s, cy + a[1]*s, z], [cx + b[0]*s, cy + b[1]*s, z], [cx + c[0]*s, cy + c[1]*s, z], [cx + d[0]*s, cy + d[1]*s, z], 'liso', col);
    q([-0.35, 0.38], [0.35, 0.38], [0.36, 0.18], [-0.5, 0.18]);
    q([-0.5, 0.18], [0.36, 0.18], [0.36, -0.08], [-0.5, -0.08]);
    q([-0.5, -0.08], [0.36, -0.08], [0.48, -0.2], [-0.45, -0.2]);
    q([-0.45, -0.2], [0.48, -0.2], [0.25, -0.5], [-0.25, -0.5]);
    q([0, 0.44], [0.03, 0.62], [0.2, 0.72], [0.17, 0.53]);
  };
  manzana(1.22, 4.4, 0.62, -0.08, 0xd5ecfa);

  aviso('frente', 4.75, 5.95, 7.6, 8.2, zp, 'TÓNER E IMPRESORAS', { fondo: 0x11160f, tinta: G });
  aviso('frente', 4.75, 5.95, 6.95, 7.6, zp, 'COMPRA VENTA', { fondo: 0x11160f, tinta: 0xeef0ee });
  aviso('frente', 4.75, 5.95, 6.3, 6.95, zp, 'SERVICIO TÉCNICO', { fondo: 0x11160f, tinta: 0xeef0ee });
  aviso('frente', 4.8, 5.9, 5.1, 5.35, zp, 'SERVICIO TÉCNICO', { fondo: 0x1c2b22, tinta: G });
  pano('frente', 6.6, 7.25, 7.15, 7.65, zp, 'liso', 0xc9dbe6);
  pano('frente', 6.65, 7.2, 4.5, 4.85, zp, 'liso', 0xc9dbe6);
  pano('frente', 10.4, 11.3, 6.5, 7.0, zp, 'liso', 0xb9cbd6);
  aviso('frente', 10.2, 11.55, 4.95, 5.35, zp, 'TECNOLOGÍA', { fondo: 0x16261b, tinta: G });

  // ---------- "Centro Lago 79" in raised letters ----------
  const L = {
    C: [0.64, [[0, .28, .12, .88], [.12, 1, .76, 1], [.12, 1, 0, .24]]],
    e: [0.5, [[0, .3, .06, .64], [.12, .95, .56, .72], [.7, 1, .3, .62], [.2, 1, .28, .41], [.12, .95, 0, .16]]],
    n: [0.5, [[0, .32, 0, .72], [.3, .92, .53, .72], [.68, 1, 0, .62]]],
    t: [0.36, [[.25, .7, 0, .98], [0, 1, .54, .72], [.6, 1, 0, .16]]],
    r: [0.36, [[0, .44, 0, .72], [.4, 1, .5, .72]]],
    o: [0.52, [[0, .3, .08, .64], [.7, 1, .08, .64], [.12, .88, .55, .72], [.12, .88, 0, .17]]],
    L: [0.5, [[0, .34, 0, 1], [.3, 1, 0, .22]]],
    a: [0.5, [[0, .3, .08, .64], [.68, 1, 0, .72], [.12, .72, .55, .72], [.12, .72, 0, .17]]],
    g: [0.5, [[0, .3, .08, .64], [.68, 1, -.22, .72], [.12, .72, .55, .72], [.12, .72, .02, .18], [.05, .9, -.28, -.12]]],
    7: [0.5, [[0, 1, .78, 1], [.62, .98, .55, .8], [.42, .78, .28, .57], [.25, .6, 0, .3]]],
    9: [0.52, [[0, .3, .5, .92], [.68, 1, .1, .92], [.12, .88, .82, 1], [.12, .72, .42, .58], [.1, .88, 0, .18]]]
  };
  let cx = 2.5;
  for (const ch of 'Centro Lago 79') {
    if (ch === ' ') { cx += 0.3; continue; }
    const [w, tr] = L[ch];
    for (const [u0, u1, v0, v1] of tr)
      caja(cx + u0 * w, cx + u1 * w, 5.42 + v0 * 0.82, 5.42 + v1 * 0.82, -0.24, 0, 'liso', ROT);
    cx += w + 0.05;
  }

  // ---------- CL79 emblem on the central tower ----------
  caja(4.95, 7.1, 11.5, 12.3, -0.08, 0, 'liso', 0x25272a);
  caja(4.83, 7.22, 11.62, 12.18, -0.08, 0, 'liso', 0x25272a);
  const lx = 5.03, ly = 11.67, t = 0.09;
  const logo = [
    [0, .55, .37, .46], [0, t, 0, .46], [0, .55, 0, t],
    [.64, .73, .1, .46], [.55, 1.08, 0, t], [.99, 1.08, 0, .46], [.99, 1.4, .37, .46], [1.31, 1.4, 0, .46],
    [1.5, 2.0, .37, .46], [1.5, 1.59, .18, .46], [1.5, 2.0, .16, .25], [1.91, 2.0, 0, .46], [1.5, 2.0, 0, .08]
  ];
  for (const [a, b, c, d] of logo) caja(lx + a, lx + b, ly + c, ly + d, -0.14, -0.06, 'liso', 0xf2f3f2);

  // ---------- ground floor ----------
  const zg = 1.0;
  aviso('frente', 0.08, 0.95, 0.1, 2.65, zg - 0.05, 'MAC TECHNOLOGY', { fondo: 0x121214, tinta: 0xf0f0f0 });
  ventana('frente', 1.0, 3.15, 0.12, 2.35, zg, { vidrio: 0x53646a, marco: 0xc4c9ca, nx: 3, ny: 1 });
  aviso('frente', 1.0, 3.15, 2.4, 2.72, zg - 0.05, 'TECHNOLOGY', { fondo: 0x23252a, tinta: 0xe0473c });
  for (let k = 0; k < 4; k++) caja(1.1, 3.05, 0.5 + k * 0.45, 0.54 + k * 0.45, zg - 0.05, zg, 'liso', 0xd9dedd);
  // recessed entrance
  ventana('frente', 3.25, 4.45, 0.03, 2.45, 2.4, { vidrio: 0x1d272c, marco: 0xaab0b2, nx: 2, ny: 1 });
  ventana('der', 1.1, 2.35, 0.12, 2.45, 3.2, { vidrio: 0x53646a, marco: 0xc4c9ca });
  ventana('izq', 1.1, 2.35, 0.12, 2.45, 4.5, { vidrio: 0x53646a, marco: 0xc4c9ca });
  // central display window
  ventana('frente', 4.55, 5.85, 0.12, 2.6, zg, { vidrio: 0x46565c, marco: 0xc4c9ca, nx: 2, ny: 1 });
  for (let k = 0; k < 3; k++) caja(4.65, 5.75, 0.65 + k * 0.55, 0.69 + k * 0.55, zg - 0.05, zg, 'liso', 0xd2d7d6);
  // beige pillar with the street number
  caja(5.9, 6.4, 0, H0, 0.75, zg, 'ladrillo', LAD);
  aviso('frente', 5.97, 6.33, 1.95, 2.35, 0.73, '79-55', { fondo: LAD, tinta: 0x3a2a20 });
  // right-hand shops
  aviso('frente', 6.45, 8.5, 2.38, 2.72, zg - 0.06, 'AÑOS DE CREDIBILIDAD', { fondo: 0x1d2024, tinta: 0xf4f4f0 });
  ventana('frente', 6.45, 8.5, 0.12, 2.34, zg, { vidrio: 0x46565c, marco: 0xc4c9ca, nx: 2, ny: 1 });
  caja(6.55, 8.4, 0.9, 0.94, zg - 0.05, zg, 'liso', 0xd2d7d6);
  caja(8.52, 8.72, 0, H0, 0.9, zg, 'liso', 0x3a3a40);
  ventana('frente', 8.75, 10.2, 0.03, 2.65, zg, { vidrio: 0x1f2534, marco: 0x4a4d55, nx: 2, ny: 1 });
  ventana('frente', 10.25, 11.7, 0.12, 2.65, zg, { vidrio: 0x1f2534, marco: 0x4a4d55, nx: 2, ny: 1 });
  aviso('frente', 10.35, 10.85, 0.9, 2.3, zg - 0.08, 'PC', { fondo: 0x8db6dc, tinta: 0x18345c });
  caja(11.72, 12, 0, H0, 0.7, zg, 'ladrillo', LAD);

  // ---------- pale vaulted roof ----------
  const h = x => 12.2 + 2 * (1 - Math.pow((x - 6) / 6, 2));
  const tramos = [[1.9, 6.2, 0], [6.2, 9, 2], [9, 14.6, 0]];
  for (const [z0, z1, ini] of tramos) {
    for (let i = ini; i < 12; i++)
      cuad([i, h(i), z0], [i + 1, h(i + 1), z0], [i + 1, h(i + 1), z1], [i, h(i), z1], 'metal', CUB);
    cuad([ini, HT, z0], [ini, HT, z1], [ini, h(ini), z1], [ini, h(ini), z0], 'liso', CUB);
    cuad([12, HT, z0], [12, HT, z1], [12, h(12), z1], [12, h(12), z0], 'liso', CUB);
  }
  const timpano = (z, n) => {
    for (let i = 0; i < n; i++)
      cuad([i, HT, z], [i + 1, HT, z], [i + 1, h(i + 1), z], [i, h(i), z], 'liso', 0xdcdedc);
  };
  timpano(1.9, 12);
  timpano(6.2, 2);
  timpano(9, 2);
  timpano(14.6, 12);
  caja(6.9, 7.4, 13.6, 14.45, 3.2, 3.7, 'metal', 0x8b9092);

  // ---------- rear and light well ----------
  for (let i = 0; i < 4; i++) {
    const y = i === 0 ? 0.9 : H0 + P * (i - 1) + 0.95;
    ventana('fondo', 7.4, 9.2, y, y + 1.35, 14.6, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('fondo', 9.8, 11.6, y, y + 1.35, 14.6, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('fondo', 0.8, 3.0, y, y + 1.35, 15.4, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('izq', 6.9, 8.3, y, y + 1.2, 1.9, { vidrio: VID, marco: MARCO, nx: 2 });
    if (i < 2) {
      ventana('fondo', 4.4, 6.2, y, y + 1.3, 23.35, { vidrio: VID, marco: MARCO, nx: 2 });
      for (let k = 0; k < 2; k++)
        ventana('der', 16.2 + k * 3.4, 18 + k * 3.4, y, y + 1.3, 6.78, { vidrio: VID, marco: MARCO, nx: 2 });
    }
  }
}
