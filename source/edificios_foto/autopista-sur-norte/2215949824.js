export const medidas = { ancho: 42.5, fondo: 109.6, alto: 11.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xc9cbcb, GRIS = 0xa9aaa6, AZUL = 0x1c63b8, AZUL2 = 0x174f96, NEGRO = 0x25272b,
    NEGRO2 = 0x1a1c1f, BEIGE = 0xc4c0b4, LAMA = 0xdcdedd, VID = 0x4a5a5e, VIDN = 0x2a3236,
    MENTA = 0xa8c6bd, GRANATE = 0x3a2530, PLATA = 0xc6cacd, JUNTA = 0x8d9091;
  // box with a closed underside, for projecting parts
  const vol = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };
  const corbatin = (cx, cy, w, h, z, c) => {
    cuad([cx - w * 0.5, cy - h * 0.22, z], [cx + w * 0.42, cy - h * 0.22, z],
      [cx + w * 0.5, cy + h * 0.22, z], [cx - w * 0.42, cy + h * 0.22, z], 'liso', c);
    cuad([cx - w * 0.2, cy - h * 0.5, z], [cx + w * 0.17, cy - h * 0.5, z],
      [cx + w * 0.2, cy + h * 0.5, z], [cx - w * 0.17, cy + h * 0.5, z], 'liso', c);
  };

  // ===== CHEVROLET SHOWROOM (left, on the corner) =====
  caja(0.5, 21.9, 0, 7.9, 0.3, 19.2, 'liso', 0x6d7272);
  caja(14.9, 21.9, 0, 7.9, 19.2, 32, 'liso', GRIS);
  // white fascia / parapet
  vol(0.2, 21.9, 6.65, 8.5, 0, 0.5, 'liso', BLANCO);
  vol(0.2, 0.7, 6.65, 8.5, 0.5, 19.2, 'liso', BLANCO);
  caja(21.6, 21.9, 7.9, 8.5, 0.5, 32, 'liso', GRIS);
  // blue line
  vol(0.17, 21.9, 6.4, 6.65, -0.03, 0.5, 'liso', AZUL);
  vol(0.17, 0.7, 6.4, 6.65, 0.5, 19.2, 'liso', AZUL);
  // panel joints
  for (let i = 1; i <= 7; i++) {
    const x = 0.2 + i * 2.85;
    pano('frente', x - 0.02, x + 0.02, i >= 3 && i <= 5 ? 7.25 : 6.65, 8.5, -0.01, 'liso', JUNTA);
  }
  for (let i = 1; i <= 6; i++) {
    const z = i * 2.75;
    pano('izq', z - 0.02, z + 0.02, 6.65, 8.5, 0.19, 'liso', JUNTA);
  }
  // columns
  caja(0.2, 0.9, 0, 6.4, 0, 0.7, 'concreto', BEIGE);
  caja(4.25, 4.55, 0, 6.4, 0, 0.35, 'concreto', BEIGE);
  caja(21.65, 21.9, 0, 6.4, 0, 0.35, 'liso', GRIS);
  const cz = [0.7, 5.2, 9.8, 14.4, 19.2];
  for (let i = 1; i < 5; i++) caja(0.2, 0.55, 0, 6.4, cz[i] - 0.4, cz[i], 'concreto', BEIGE);

  // glazed bays: louvres, upper glass, frosted band, lower glass
  const vano = (cara, a0, a1, p, nx) => {
    ventana(cara, a0, a1, 0.1, 3.1, p, { vidrio: VID, marco: 0x83898a, nx: nx, ny: 1 });
    pano(cara, a0, a1, 3.1, 4.2, p - 0.04, 'liso', MENTA);
    ventana(cara, a0, a1, 4.2, 5.9, p, { vidrio: VID, marco: 0x83898a, nx: nx, ny: 1 });
    pano(cara, a0, a1, 5.9, 6.4, p - 0.02, 'liso', 0x4b4f50);
    for (let k = 0; k < 4; k++) {
      const y = 5.92 + k * 0.125;
      if (cara === 'frente') vol(a0, a1, y, y + 0.075, p - 0.22, p, 'metal', LAMA);
      else vol(p - 0.22, p, y, y + 0.075, a0, a1, 'metal', LAMA);
    }
  };
  vano('frente', 0.9, 4.25, 0.3, 2);
  vano('frente', 4.55, 8.6, 0.3, 2);
  vano('frente', 17.4, 21.65, 0.3, 2);
  for (let i = 0; i < 4; i++) vano('izq', cz[i], cz[i + 1] - 0.4, 0.5, 2);

  // blue poster in the corner bay
  caja(0.95, 4.2, 2.8, 5.88, 0.2, 0.3, 'liso', 0x1d4f9e);
  corbatin(2.6, 4.25, 2.7, 1.35, 0.18, 0xa9cfc6);
  corbatin(2.6, 4.25, 2.1, 0.95, 0.165, 0x5f9c9a);
  aviso('frente', 1.05, 3.1, 5.35, 5.75, 0.18, 'No elijas dónde naces', { fondo: 0x1d4f9e, tinta: 0xffffff });
  pano('frente', 3.2, 4.15, 2.85, 3.15, 0.18, 'liso', 0xc93a3a);

  aviso('frente', 0.75, 4.75, 6.9, 7.65, -0.03, 'CONTINAUTOS', { fondo: BLANCO, tinta: 0x24487f });
  aviso('izq', 1.2, 6.2, 6.9, 7.65, 0.17, 'CONTINAUTOS', { fondo: BLANCO, tinta: 0x24487f });

  // blue entrance portal
  caja(8.6, 9.8, 0, 7.25, -0.9, 0.3, 'liso', AZUL);
  caja(16.2, 17.4, 0, 7.25, -0.9, 0.3, 'liso', AZUL);
  vol(9.8, 16.2, 4.75, 7.25, -0.9, 0.3, 'liso', AZUL);
  for (let k = 1; k < 6; k++) {
    const y = k * 1.2;
    if (y < 4.75) {
      pano('frente', 8.6, 9.8, y, y + 0.03, -0.91, 'liso', AZUL2);
      pano('frente', 16.2, 17.4, y, y + 0.03, -0.91, 'liso', AZUL2);
    } else pano('frente', 8.6, 17.4, y, y + 0.03, -0.91, 'liso', AZUL2);
    pano('izq', -0.9, 0, y, y + 0.03, 8.59, 'liso', AZUL2);
    pano('der', -0.9, 0, y, y + 0.03, 17.41, 'liso', AZUL2);
  }
  // pale frame
  caja(9.8, 10.05, 0, 4.75, -0.98, 0.3, 'liso', BEIGE);
  caja(15.95, 16.2, 0, 4.75, -0.98, 0.3, 'liso', BEIGE);
  vol(10.05, 15.95, 4.5, 4.75, -0.98, 0.3, 'liso', BEIGE);
  // louvres above the doors
  vol(10.05, 15.95, 3.4, 4.5, -0.6, 0.3, 'liso', 0x55595a);
  for (let k = 0; k < 7; k++) {
    const y = 3.46 + k * 0.15;
    vol(10.05, 15.95, y, y + 0.09, -0.78, -0.6, 'metal', LAMA);
  }
  vol(10.05, 15.95, 3.1, 3.4, -0.8, 0.3, 'liso', AZUL);
  // doors
  ventana('frente', 10.05, 11.9, 0.05, 3.1, 0.1, { vidrio: VID, marco: PLATA });
  ventana('frente', 11.9, 14.3, 0.05, 3.1, 0.2, { vidrio: 0x2f3a3e, marco: PLATA, nx: 2, ny: 1 });
  ventana('frente', 14.3, 15.95, 0.05, 3.1, 0.1, { vidrio: VID, marco: PLATA });
  caja(11.83, 11.97, 0, 3.1, 0, 0.3, 'metal', PLATA);
  caja(14.23, 14.37, 0, 3.1, 0, 0.3, 'metal', PLATA);
  // Chevrolet logo and lettering
  corbatin(9.85, 5.95, 1.75, 0.68, -0.93, PLATA);
  corbatin(9.85, 5.95, 1.5, 0.5, -0.95, 0xb5823c);
  aviso('frente', 10.9, 16.8, 5.55, 6.4, -0.93, 'CHEVROLET', { fondo: AZUL, tinta: 0xf2f4f5 });

  // ===== MERCEDES-BENZ SHOWROOM (right) =====
  caja(21.9, 42.5, 0, 8.1, 0.3, 32, 'liso', 0x3a3c40);
  vol(21.9, 42.5, 6, 8.5, -0.25, 0.6, 'liso', NEGRO);
  caja(38.6, 42.5, 0, 6, -0.25, 0.3, 'liso', NEGRO);
  caja(21.9, 22.2, 8.1, 8.5, 0.6, 32, 'liso', NEGRO);
  caja(42.2, 42.5, 8.1, 8.5, 0.6, 32, 'liso', 0x7d8082);
  // panel joints
  pano('frente', 21.9, 42.5, 7.22, 7.25, -0.26, 'liso', NEGRO2);
  for (let k = 1; k < 5; k++) pano('frente', 38.6, 42.5, k * 1.2, k * 1.2 + 0.03, -0.26, 'liso', NEGRO2);
  for (let i = 1; i < 6; i++) {
    const x = 21.9 + i * 3.43;
    pano('frente', x, x + 0.03, 6, 8.5, -0.26, 'liso', NEGRO2);
  }
  // columns
  caja(21.9, 22.15, 0, 6, -0.1, 0.3, 'metal', NEGRO);
  caja(28.45, 28.8, 0, 6, 0, 0.3, 'metal', NEGRO);
  caja(35.35, 35.65, 0, 6, 0, 0.3, 'metal', NEGRO);
  const on = { vidrio: VIDN, marco: NEGRO2 };
  const vn = (a0, a1, y0, y1, nx) =>
    ventana('frente', a0, a1, y0, y1, 0.3, { vidrio: on.vidrio, marco: on.marco, nx: nx, ny: 1 });
  // bay 1
  vn(22.15, 28.45, 4.25, 6, 2);
  vn(22.15, 27.4, 0.05, 2.6, 2);
  pano('frente', 22.15, 27.4, 2.6, 4.25, 0.22, 'liso', GRANATE);
  aviso('frente', 22.4, 23.4, 3.5, 3.8, 0.2, 'CONOCE', { fondo: GRANATE, tinta: 0xe6e0e2 });
  aviso('frente', 23.6, 25.5, 3.4, 4.0, 0.2, 'MATCH', { fondo: GRANATE, tinta: 0x6fb4dc });
  aviso('frente', 25.7, 27.1, 3.5, 3.8, 0.2, 'Y DESCUBRE:', { fondo: GRANATE, tinta: 0xe6e0e2 });
  aviso('frente', 22.6, 27.0, 2.7, 3.05, 0.2, '¿EN QUÉ NIVEL ESTÁ TU LADO ELÉCTRICO?', { fondo: GRANATE, tinta: 0xe6e0e2 });
  // vertical light panels
  const luces = (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.22, 'liso', 0x23455f);
    const t = [0x6fa9c9, 0xc9c79a, 0x3f7ba3, 0xa8d0de];
    const w = (a1 - a0) / 8;
    for (let k = 0; k < 4; k++)
      pano('frente', a0 + w * (2 * k + 0.6), a0 + w * (2 * k + 1.3), y0, y1, 0.2, 'liso', t[k]);
  };
  luces(27.4, 28.45, 0.05, 4.25);
  // bay 2, with the entrance
  vn(28.8, 35.35, 4.25, 6, 3);
  pano('frente', 28.8, 35.35, 3.15, 4.25, 0.22, 'liso', GRANATE);
  luces(31.5, 33.1, 3.15, 4.25);
  vn(28.8, 30.8, 0.05, 3.15, 1);
  caja(30.8, 30.92, 0, 3.15, 0.05, 0.3, 'metal', NEGRO2);
  caja(33.88, 34, 0, 3.15, 0.05, 0.3, 'metal', NEGRO2);
  ventana('frente', 30.92, 33.88, 0.03, 3.1, 0.3, { vidrio: 0x14181b, marco: NEGRO2, nx: 2, ny: 1 });
  vn(34, 35.35, 0.05, 3.15, 1);
  caja(34.35, 35.2, 0, 2.1, 0.1, 0.3, 'liso', 0xc3cbc8);
  pano('frente', 29, 30.6, 1.45, 1.6, 0.22, 'liso', 0xb9bdbf);
  // bay 3, closed by the curved edge
  vn(35.65, 38.6, 4.25, 6, 1);
  pano('frente', 35.65, 38.6, 3.15, 4.25, 0.22, 'liso', GRANATE);
  vn(35.65, 38.6, 0.05, 3.15, 1);
  aviso('frente', 36.2, 37.3, 2.05, 2.3, 0.2, 'AMG', { fondo: VIDN, tinta: 0xe4e6e8 });
  const curva = [[36.5, 6], [36.95, 5.85], [37.25, 5.55], [37.42, 5.1], [37.55, 4.5], [37.85, 3.1], [38.2, 1.5], [38.5, 0]];
  for (let i = 0; i < curva.length - 1; i++) {
    const a = curva[i], b = curva[i + 1];
    cuad([a[0], a[1], -0.25], [38.6, a[1], -0.25], [38.6, b[1], -0.25], [b[0], b[1], -0.25], 'liso', NEGRO);
    cuad([a[0], a[1], -0.25], [a[0], a[1], 0.3], [b[0], b[1], 0.3], [b[0], b[1], -0.25], 'liso', NEGRO2);
  }
  // lettering
  aviso('frente', 23.1, 29.3, 4.75, 5.65, -0.03, 'Mercedes-Benz', { fondo: VIDN, tinta: 0xf0f0ee });
  aviso('frente', 33.1, 36.5, 4.8, 5.45, -0.03, 'Automercol', { fondo: VIDN, tinta: 0xf0f0ee });
  // three-pointed star
  const sx = 40.3, sy = 6.35, R = 1.02, r = 0.9, N = 28;
  const pt = (rad, ang, z) => [sx + rad * Math.sin(ang), sy + rad * Math.cos(ang), z];
  for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
    cuad(pt(R, a, -0.38), pt(R, b, -0.38), pt(r, b, -0.38), pt(r, a, -0.38), 'metal', PLATA);
    cuad(pt(R, a, -0.38), pt(R, b, -0.38), pt(R, b, -0.25), pt(R, a, -0.25), 'metal', 0x9da2a6);
  }
  for (let k = 0; k < 3; k++) {
    const a = k * Math.PI * 2 / 3;
    for (let s = -1; s <= 1; s += 2) {
      cuad([sx, sy, -0.42], pt(0.95, a, -0.36), pt(0.5, a + s * 0.13, -0.32), pt(0.2, a + s * Math.PI / 3, -0.28),
        'metal', s < 0 ? 0xe2e5e7 : 0xa4a9ad);
    }
  }
  // right side: party wall with panel joints
  for (let i = 1; i < 8; i++) pano('der', i * 4, i * 4 + 0.04, 0, 8.1, 42.5, 'liso', 0x2c2e31);

  // ===== TALLER CONCRETE VOLUME ON THE SIDE STREET =====
  caja(0.9, 15, 0, 11.1, 19.9, 32, 'concreto', 0x9c9a92);
  caja(0.1, 15, 0, 11.6, 19.2, 20, 'concreto', 0xb3b0a7);
  caja(0.1, 1.2, 0, 11.6, 31.2, 32, 'concreto', 0xb3b0a7);
  vol(0.1, 1.2, 9.9, 11.6, 20, 31.2, 'concreto', 0xb3b0a7);
  caja(14.6, 15, 11.1, 11.6, 20, 32, 'concreto', 0xb3b0a7);
  caja(1.2, 14.6, 11.1, 11.6, 31.6, 32, 'concreto', 0xb3b0a7);
  ventana('izq', 20, 31.2, 5.5, 9.9, 0.9, { vidrio: VID, marco: 0x7a7f80, nx: 6, ny: 2 });
  vol(0.35, 0.9, 4, 5.5, 20, 31.2, 'liso', 0x55585a);
  for (let k = 0; k < 7; k++) vol(0.22, 0.35, 4.05 + k * 0.2, 4.17 + k * 0.2, 20, 31.2, 'metal', 0x7b7f80);
  corbatin(3, 9.2, 0.01, 0.01, 19.19, BLANCO);
  aviso('izq', 21, 24, 4.4, 5.1, 0.2, 'CHEVROLET', { fondo: AZUL, tinta: 0xffffff });
  ventana('izq', 20.1, 23.6, 0.1, 3.9, 0.9, { vidrio: VID, marco: 0x7a7f80, nx: 2, ny: 1 });
  ventana('izq', 24, 26.8, 0.05, 3.4, 0.9, { vidrio: 0x242b2e, marco: 0x55585a, nx: 2, ny: 1 });
  pano('izq', 27.2, 31, 0, 3.6, 0.88, 'metal', 0x8b8f90);
  for (let k = 1; k < 9; k++) pano('izq', 27.2, 31, k * 0.4, k * 0.4 + 0.04, 0.87, 'metal', 0x65696a);

  // ===== LONG WORKSHOP BUILDING AT THE BACK =====
  const ZF = 108.4;
  caja(0.5, 42.5, 0, 6.6, 32, ZF, 'liso', 0xc6c8c6);
  vol(0.3, 0.6, 5.3, 7.1, 32, ZF, 'liso', 0xaeb1b2);
  vol(0.27, 0.6, 5.1, 5.3, 32, ZF, 'liso', AZUL);
  caja(42.2, 42.5, 6.6, 7.1, 32, ZF, 'liso', GRIS);
  caja(0.6, 42.2, 6.6, 7.1, ZF - 0.3, ZF, 'liso', GRIS);
  const nb = 12, pb = (ZF - 32) / nb;
  for (let i = 0; i < nb; i++) {
    const z0 = 32 + i * pb;
    caja(0.32, 0.5, 0, 5.1, z0, z0 + 0.4, 'concreto', BEIGE);
    if (i % 3 === 1) {
      pano('izq', z0 + 1, z0 + 5.4, 0, 4.2, 0.48, 'metal', 0x2f62a4);
      for (let k = 1; k < 7; k++) pano('izq', z0 + 1, z0 + 5.4, k * 0.6, k * 0.6 + 0.04, 0.47, 'metal', 0x234a7d);
    } else {
      ventana('izq', z0 + 1, z0 + 5.4, 3.2, 4.6, 0.5, { vidrio: VID, marco: 0x83898a, nx: 4, ny: 1 });
      if (i % 3 === 0) ventana('izq', z0 + 1.6, z0 + 4.6, 0.1, 2.6, 0.5, { vidrio: VID, marco: 0x83898a, nx: 3, ny: 1 });
    }
    pano('der', z0, z0 + 0.05, 0, 6.6, 42.5, 'liso', JUNTA);
  }
  aviso('izq', 36, 43, 5.7, 6.7, 0.28, 'CONTINAUTOS', { fondo: 0xaeb1b2, tinta: 0x24487f });
  aviso('izq', 62, 69, 5.7, 6.7, 0.28, 'CHEVROLET', { fondo: 0xaeb1b2, tinta: 0x24487f });
  // rear facade
  rejilla(1.5, 41.5, 0, 6.2, 7, 1, (a0, a1, y0, y1, i) => {
    ventana('fondo', a0 + 0.6, a1 - 0.6, 4.4, 5.7, ZF, { vidrio: VID, marco: 0x83898a, nx: 4, ny: 1 });
    if (i === 1 || i === 5) pano('fondo', a0 + 0.6, a1 - 0.6, 0, 3.9, ZF + 0.02, 'metal', 0x8b8f90);
  });

  // workshop roof: low metal gables with skylights
  const ng = 5, zi = 32.1, pg = (ZF - 0.4 - zi) / ng;
  for (let i = 0; i < ng; i++) {
    const a = zi + i * pg, c = a + pg, m = (a + c) / 2, e = 6.75, h = 8.1;
    inclinado(0.7, 42.1, e, a, h, m, 'metal', 0x9a9fa1);
    inclinado(0.7, 42.1, h, m, e, c, 'metal', 0x9a9fa1);
    for (const x of [0.7, 42.1]) {
      cuad([x, 6.6, a], [x, e, a], [x, h, m], [x, 6.6, m], 'liso', 0xb4b7b7);
      cuad([x, 6.6, m], [x, h, m], [x, e, c], [x, 6.6, c], 'liso', 0xb4b7b7);
    }
    const yr = (z) => e + (h - e) * (z - a) / (m - a) + 0.04;
    for (let k = 0; k < 5; k++) {
      const x = 5 + k * 8;
      inclinado(x, x + 1.4, yr(a + 1.5), a + 1.5, yr(m - 1), m - 1, 'liso', 0xd5dedf);
    }
  }
  // showroom roofs and equipment
  techo(0.7, 21.6, 0.5, 19.2, 7.92, 'concreto', 0x8c8d8a);
  techo(22.2, 42.2, 0.6, 32, 8.12, 'concreto', 0x7c7e7e);
  techo(1.2, 14.6, 20, 31.6, 11.12, 'concreto', 0x8c8d8a);
  caja(6, 8.2, 7.9, 9, 12, 13.8, 'metal', 0xb2b6b7);
  caja(17, 19, 7.9, 9, 13, 15, 'metal', 0xb2b6b7);
  caja(27, 29.4, 8.1, 9.3, 18, 20, 'metal', 0xa6aaab);
  caja(34, 36.4, 8.1, 9.3, 18, 20, 'metal', 0xa6aaab);
}
