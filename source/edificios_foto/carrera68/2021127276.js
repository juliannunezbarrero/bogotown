export const medidas = { ancho: 9.0, fondo: 37.3, alto: 20.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xc3202c, AMAR = 0xe9b52c, BEIGE = 0xb9ab9b, BLANCO = 0xd9d9d4,
        GRIS = 0x8d8f90, NEGRO = 0x2b2c30, CREMA = 0xe6c98c, POSTE = 0x6a6c71,
        VID = 0x59666b, VERDE = 0x2f8a3e, MARCO = 0xd4d6d6;
  const L = 0.05, R = 8.8;      // side wall planes
  const F = 3.6, S = 15.6, M = 21, B = 37.2; // store front, store end, annex end, back

  // ---------- STORE MASSING ----------
  caja(L, R, 0, 4.3, F, S, 'liso', BEIGE);
  techo(L + 0.2, R - 0.2, F + 0.2, S - 0.2, 4.32, 'concreto', 0x85847f);
  // yellow band and red fascia
  caja(0.1, R + 0.04, 2.7, 3.2, F - 0.05, F + 0.1, 'liso', AMAR);
  caja(R - 0.1, R + 0.04, 2.7, 3.2, F - 0.05, S, 'liso', AMAR);
  caja(0.02, R + 0.08, 3.2, 4.6, F - 0.1, F + 0.12, 'liso', ROJO);
  caja(R - 0.12, R + 0.08, 3.2, 4.6, F - 0.1, S, 'liso', ROJO);
  caja(0.02, 0.2, 3.2, 4.6, F - 0.1, F + 3.2, 'liso', ROJO);
  caja(0.02, 0.2, 0, 4.6, F + 3.2, S, 'metal', NEGRO);
  caja(0.02, R, 4.2, 4.6, S - 0.15, S, 'liso', GRIS);
  // fascia panel joints
  for (let i = 1; i < 6; i++) {
    const x = 0.1 + i * 1.46;
    if (x < 3.1 || x > 5.9) pano('frente', x, x + 0.025, 3.22, 4.58, F - 0.11, 'liso', 0x9b1822);
  }
  for (let i = 1; i < 8; i++) {
    const z = F + i * 1.5;
    if (z < 6.4 || z > 9.4) pano('der', z, z + 0.025, 3.22, 4.58, R + 0.09, 'liso', 0x9b1822);
  }

  // OXXO sign, front
  caja(3.15, 5.75, 3.15, 4.72, F - 0.24, F - 0.05, 'liso', CREMA);
  pano('frente', 3.22, 5.68, 4.42, 4.6, F - 0.25, 'liso', ROJO);
  pano('frente', 3.22, 5.68, 3.25, 3.4, F - 0.25, 'liso', AMAR);
  aviso('frente', 3.22, 5.68, 3.45, 4.38, F - 0.26, 'OXXO', {fondo: ROJO, tinta: 0xffffff});
  // OXXO sign, right side
  caja(R, R + 0.12, 3.15, 4.72, 6.6, 9.2, 'liso', CREMA);
  pano('der', 6.67, 9.13, 4.42, 4.6, R + 0.125, 'liso', ROJO);
  pano('der', 6.67, 9.13, 3.25, 3.4, R + 0.125, 'liso', AMAR);
  aviso('der', 6.67, 9.13, 3.45, 4.38, R + 0.13, 'OXXO', {fondo: ROJO, tinta: 0xffffff});
  aviso('der', 3.85, 5.0, 3.72, 4.42, R + 0.095, '24', {fondo: ROJO, tinta: 0xffffff});
  aviso('der', 3.85, 5.0, 3.42, 3.7, R + 0.095, 'HORAS', {fondo: ROJO, tinta: 0xffffff});

  // ---------- RIGHT SIDE GROUND FLOOR ----------
  pano('der', F, S, 0, 0.18, R + 0.01, 'liso', 0x77706a);
  ventana('der', 6.4, 8.4, 0.2, 2.65, R, {vidrio: VID, marco: 0x3a3c3f, nx: 2, ny: 2});
  ventana('der', 8.4, 10.4, 0.03, 2.65, R, {vidrio: 0x46545a, marco: 0xb8babb, nx: 2, saliente: 0.08});
  pano('der', 9.32, 9.36, 0.9, 1.5, R + 0.09, 'metal', 0xdddddd);
  pano('der', 9.46, 9.5, 0.9, 1.5, R + 0.09, 'metal', 0xdddddd);
  ventana('der', 10.4, 12.7, 0.2, 2.65, R, {vidrio: VID, marco: 0x3a3c3f, nx: 3, ny: 2});
  // yellow poster panel
  caja(R - 0.02, R + 0.04, 0.1, 2.7, 12.8, 15.1, 'liso', AMAR);
  aviso('der', 13.1, 14.8, 1.95, 2.4, R + 0.05, 'ABIERTO', {fondo: AMAR, tinta: 0x222222});
  aviso('der', 13.1, 14.8, 1.5, 1.92, R + 0.05, '24 HORAS', {fondo: AMAR, tinta: 0x222222});
  cuad([R + 0.05, 0.6, 13.1], [R + 0.05, 0.5, 14.7], [R + 0.05, 1.1, 14.9], [R + 0.05, 1.3, 13.5], 'liso', 0x25221e);

  // ---------- FRONT TERRACE ----------
  // store wall behind the terrace
  ventana('frente', 2.6, 4.2, 0.9, 2.4, F, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 4.8, 6.0, 0.05, 2.4, F, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 6.6, 8.3, 0.9, 2.4, F, {vidrio: VID, marco: MARCO, nx: 2});
  techo(0.1, 8.7, 1.0, F, 0.06, 'concreto', 0x8f8a82);
  caja(0.1, 8.7, 0, 0.3, 1.0, 1.12, 'concreto', 0x96918a);
  caja(0.1, 8.7, 2.6, 2.74, 1.0, 1.12, 'metal', MARCO);
  // canopy
  cuad([0.05, 2.7, 0.5], [8.8, 2.7, 0.5], [8.8, 3.2, F - 0.08], [0.05, 3.2, F - 0.08], 'metal', 0xd2d3cf);
  caja(0.05, 8.8, 2.62, 2.71, 0.48, 0.56, 'metal', 0xe2e2de);
  for (let i = 0; i < 22; i++) {
    const x = 0.25 + i * 0.39;
    cuad([x, 2.715, 0.5], [x + 0.05, 2.715, 0.5], [x + 0.05, 3.215, F - 0.08], [x, 3.215, F - 0.08], 'metal', 0xb0b2af);
  }
  cuad([8.7, 2.6, 1.0], [8.7, 2.6, F], [8.7, 3.18, F], [8.7, 2.77, 1.0], 'liso', BLANCO);
  cuad([0.1, 2.6, 1.0], [0.1, 2.6, F], [0.1, 3.18, F], [0.1, 2.77, 1.0], 'liso', BLANCO);
  // painted mural panel and louvred door at the left end
  caja(0.1, 1.1, 0, 2.65, 1.0, 1.1, 'liso', 0x7fa05a);
  pano('frente', 0.15, 1.05, 1.75, 2.5, 0.99, 'liso', 0xa9c274);
  pano('frente', 0.25, 0.55, 1.4, 1.65, 0.985, 'liso', 0xe8e8df);
  pano('frente', 0.65, 0.95, 1.4, 1.65, 0.985, 'liso', 0xe8e8df);
  pano('frente', 0.36, 0.46, 1.44, 1.6, 0.98, 'liso', 0x222222);
  pano('frente', 0.76, 0.86, 1.44, 1.6, 0.98, 'liso', 0x222222);
  pano('frente', 0.35, 0.85, 0.65, 0.85, 0.985, 'liso', 0x8c2f3c);
  caja(0.05, 0.15, 0, 2.65, 1.0, F, 'metal', NEGRO);
  caja(1.1, 2.2, 0, 2.65, 1.0, 1.1, 'metal', 0x74777a);
  for (let i = 0; i < 16; i++) {
    pano('frente', 1.17, 2.13, 0.2 + i * 0.15, 0.25 + i * 0.15, 0.99, 'metal', 0x4d5053);
  }
  // glazed front
  rejilla(2.2, 8.7, 0.3, 2.6, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.06, {vidrio: 0x8b9896, marco: MARCO, nx: 2, grosor: 0.06});
    pano('frente', a0 + 0.08, a1 - 0.08, 1.05, 1.1, 0.99, 'metal', MARCO);
  }, {margenX: 0, margenY: 0});
  for (let i = 0; i <= 5; i++) {
    const x = 2.2 + i * 1.284;
    caja(x, x + 0.08, 0, 2.7, 0.96, 1.08, 'metal', MARCO);
  }
  // glazed right end
  caja(8.6, 8.7, 0, 0.3, 1.0, F, 'concreto', 0x96918a);
  ventana('der', 1.1, 2.35, 0.3, 2.6, 8.66, {vidrio: 0x8b9896, marco: MARCO, nx: 2});
  ventana('der', 2.35, F, 0.3, 2.6, 8.66, {vidrio: 0x8b9896, marco: MARCO, nx: 2});

  // ---------- MIDDLE ANNEX ----------
  caja(L, R - 0.1, 0, 3.7, S, M, 'liso', BLANCO);
  techo(L, R - 0.1, S, M, 3.72, 'concreto', 0x85847f);
  caja(R - 0.2, R, 3.0, 3.9, S, M, 'liso', GRIS);
  pano('der', S + 0.2, S + 1.9, 0.3, 2.7, R - 0.09, 'liso', 0xe9e9e6);
  pano('der', S + 0.2, S + 1.9, 1.9, 2.3, R - 0.08, 'liso', ROJO);
  pano('der', S + 0.2, S + 1.9, 0.5, 0.75, R - 0.08, 'liso', ROJO);
  ventana('der', S + 2.2, S + 3.2, 0.05, 2.4, R - 0.1, {vidrio: VID, marco: 0x55585a});
  ventana('der', S + 3.6, S + 5.0, 1.0, 2.4, R - 0.1, {vidrio: VID, marco: 0x55585a, nx: 2});

  // ---------- REAR WORKSHOP (SERVITECA) ----------
  caja(L, 7.0, 0, 4.7, M, B, 'liso', 0xa9a7a2);
  caja(L, R, 3.5, 5.0, M, B, 'liso', 0x9b9d9d);
  techo(L + 0.2, R - 0.2, M + 0.2, B - 0.2, 5.02, 'metal', 0x7f8284);
  pano('der', M, B, 3.5, 3.72, R + 0.01, 'liso', 0x6c6e70);
  caja(R - 0.02, R + 0.06, 3.85, 4.75, M + 0.6, M + 5.6, 'liso', ROJO);
  aviso('der', M + 0.8, M + 5.4, 3.95, 4.65, R + 0.07, 'SERVITECA', {fondo: ROJO, tinta: 0xffffff});
  for (let i = 0; i <= 4; i++) {
    const z = M + i * ((B - M - 0.35) / 4);
    caja(R - 0.4, R - 0.05, 0, 3.5, z, z + 0.35, 'concreto', BLANCO);
    if (i < 4) {
      if (i === 3) {
        ventana('der', z + 0.6, z + 3.8, 0.9, 2.8, 7.0, {vidrio: VID, marco: 0x55585a, nx: 3});
      } else {
        pano('der', z + 0.5, z + 3.9, 0, 3.2, 7.02, 'metal', 0x3b3d40);
        for (let k = 1; k < 8; k++) pano('der', z + 0.5, z + 3.9, k * 0.4, k * 0.4 + 0.04, 7.03, 'metal', 0x5b5e61);
      }
    }
  }
  caja(6.9, R - 0.05, 0, 3.5, M, M + 0.12, 'liso', BLANCO);
  caja(6.9, R - 0.05, 0, 3.5, B - 0.12, B, 'liso', BLANCO);

  // left party wall: dark corrugated cladding
  caja(0.01, 0.07, 0, 3.9, S, M, 'metal', NEGRO);
  caja(0.01, 0.07, 0, 5.0, M, B, 'metal', 0x4a4b4e);
  for (let i = 0; i < 38; i++) {
    const z = 7.0 + i * 0.79;
    pano('izq', z, z + 0.06, 0.1, 3.7, 0.005, 'metal', 0x3d3f44);
  }
  // back
  ventana('fondo', 1.2, 2.8, 2.2, 3.1, B, {vidrio: VID, marco: 0x55585a, nx: 2});
  ventana('fondo', 5.6, 7.2, 2.2, 3.1, B, {vidrio: VID, marco: 0x55585a, nx: 2});
  pano('fondo', 3.7, 4.7, 0, 2.2, B + 0.02, 'metal', 0x55585c);

  // roof equipment
  caja(5.6, 6.8, 4.3, 5.0, 9.0, 9.9, 'metal', 0xb4b6b5);
  caja(5.6, 6.8, 4.3, 5.0, 10.6, 11.5, 'metal', 0xb4b6b5);
  pano('der', 9.12, 9.78, 4.4, 4.9, 6.81, 'metal', 0x4d5053);
  pano('der', 10.72, 11.38, 4.4, 4.9, 6.81, 'metal', 0x4d5053);
  caja(3.0, 3.9, 4.3, 4.8, 12.5, 13.4, 'metal', 0xa3a5a4);

  // ---------- BILLBOARD ON STEEL COLUMN ----------
  const px = 1.5, pz = 2.7;
  const tubo = (r, y0, y1, col) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const xa = px + r * Math.cos(a), za = pz + r * Math.sin(a);
      const xb = px + r * Math.cos(b), zb = pz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'liso', col);
    }
  };
  tubo(0.42, 0, 10, POSTE);
  tubo(0.54, 9.85, 10.15, 0x5c5e63);
  caja(px - 0.36, px + 0.36, 9.95, 10.13, pz - 0.36, pz + 0.36, 'metal', 0x5c5e63);
  tubo(0.36, 10, 14.65, POSTE);
  // ladder, on the rear side of the column
  const ez = pz + 0.68;
  caja(px - 0.22, px - 0.18, 3.1, 14.7, ez, ez + 0.04, 'metal', 0x77797d);
  caja(px + 0.18, px + 0.22, 3.1, 14.7, ez, ez + 0.04, 'metal', 0x77797d);
  for (let i = 0; i < 28; i++) {
    const y = 3.4 + i * 0.4;
    pano('fondo', px - 0.2, px + 0.2, y, y + 0.04, ez + 0.02, 'metal', 0x77797d);
    pano('frente', px - 0.2, px + 0.2, y, y + 0.04, ez + 0.02, 'metal', 0x77797d);
  }
  for (let i = 0; i < 5; i++) {
    const y = 4.8 + i * 2.2;
    caja(px - 0.2, px + 0.2, y, y + 0.06, pz + 0.3, ez + 0.02, 'metal', 0x77797d);
  }
  // support frame and catwalks
  const z0 = -1.3, z1 = 10.7;
  caja(px - 0.2, px + 0.2, 14.5, 14.85, z0, z1, 'metal', 0x66686c);
  for (const x of [0.3, 2.62]) {
    caja(x, x + 0.08, 14.72, 14.82, z0, z1, 'metal', 0x7b7d80);
    caja(x, x + 0.05, 15.2, 15.25, z0, z1, 'metal', 0x7b7d80);
  }
  for (let i = 0; i <= 10; i++) {
    const z = z0 + i * (z1 - z0 - 0.08) / 10;
    caja(0.3, 2.7, 14.72, 14.82, z, z + 0.08, 'metal', 0x7b7d80);
    caja(0.3, 0.35, 14.8, 15.22, z, z + 0.05, 'metal', 0x7b7d80);
    caja(2.62, 2.67, 14.8, 15.22, z, z + 0.05, 'metal', 0x7b7d80);
    if (i < 10) {
      const zb = z + 1.19;
      cuad([2.65, 14.82, z], [2.65, 14.86, z], [2.65, 15.24, zb], [2.65, 15.2, zb], 'metal', 0x7b7d80);
      cuad([0.32, 14.82, z], [0.32, 14.86, z], [0.32, 15.24, zb], [0.32, 15.2, zb], 'metal', 0x7b7d80);
    }
  }
  // two back-to-back display faces
  const y0 = 14.8, y1 = 19.2;
  caja(0.95, 1.07, y0, y1, z0, z1, 'liso', 0x55585e);
  caja(1.93, 2.05, y0, y1, z0, z1, 'liso', 0x55585e);
  for (let i = 0; i <= 5; i++) {
    const z = z0 + 0.1 + i * 2.33;
    caja(1.05, 1.95, 15.0, 15.08, z, z + 0.08, 'metal', 0x66686c);
    caja(1.05, 1.95, 18.7, 18.78, z, z + 0.08, 'metal', 0x66686c);
    caja(1.46, 1.54, 14.8, 18.75, z, z + 0.08, 'metal', 0x66686c);
  }
  for (const c of ['der', 'izq']) {
    const s = c === 'der' ? 1 : -1, p = c === 'der' ? 2.05 : 0.95;
    pano(c, z0 + 0.05, z1 - 0.05, y0 + 0.05, y1 - 0.05, p + s * 0.01, 'liso', 0xd5d8de);
    pano(c, 3.2, 8.7, y0 + 0.05, y1 - 0.05, p + s * 0.02, 'liso', 0x9fb2cb);
    pano(c, 3.2, 8.7, y0 + 0.05, 15.7, p + s * 0.03, 'liso', 0x5c6d62);
    // pictured towers
    pano(c, 4.0, 5.3, 15.2, 18.1, p + s * 0.04, 'liso', 0x59657f);
    pano(c, 5.3, 6.5, 15.2, 19.1, p + s * 0.04, 'liso', 0xaaa9ad);
    pano(c, 6.5, 7.7, 15.2, 17.9, p + s * 0.04, 'liso', 0x6d7690);
    for (let k = 0; k < 9; k++) {
      pano(c, 4.1, 7.6, 15.6 + k * 0.25, 15.66 + k * 0.25, p + s * 0.05, 'liso', 0x444e66);
    }
    for (let k = 0; k < 3; k++) {
      pano(c, 5.45 + k * 0.35, 5.6 + k * 0.35, 15.4, 18.9, p + s * 0.055, 'liso', 0x646c80);
    }
    // lettering
    aviso(c, z0 + 0.1, 4.9, 18.65, 19.1, p + s * 0.06, 'NUEVOS TIPOS DE APTOS', {fondo: 0x8794ad, tinta: 0xffffff});
    aviso(c, -0.9, 3.1, 17.1, 18.3, p + s * 0.06, '39 y 97 m²', {fondo: 0xd5d8de, tinta: 0x2d3553});
    aviso(c, -0.5, 2.7, 15.55, 16.8, p + s * 0.06, '$405', {fondo: 0xd5d8de, tinta: 0x2d3553});
    aviso(c, -0.2, 2.4, 15.1, 15.5, p + s * 0.06, 'MILLONES', {fondo: 0xd5d8de, tinta: 0x2d3553});
    // purple corner and green house-shaped logo
    pano(c, 8.7, z1 - 0.05, y0 + 0.05, 17.0, p + s * 0.03, 'liso', 0x3d3b6b);
    aviso(c, 8.85, 10.5, 15.6, 16.2, p + s * 0.06, 'La Finca', {fondo: 0x3d3b6b, tinta: 0xffffff});
    const q = p + s * 0.12;
    caja(Math.min(p, q), Math.max(p, q), 16.8, 19.5, 8.6, z1, 'liso', VERDE);
    cuad([q, 19.5, 8.6], [q, 19.5, z1], [q, 20.25, 9.7], [q, 20.25, 9.6], 'liso', VERDE);
    cuad([p, 19.5, 8.6], [p, 19.5, z1], [p, 20.25, 9.7], [p, 20.25, 9.6], 'liso', 0x236a30);
    cuad([p, 19.5, 8.6], [q, 19.5, 8.6], [q, 20.25, 9.6], [p, 20.25, 9.6], 'liso', 0x27753a);
    cuad([p, 19.5, z1], [q, 19.5, z1], [q, 20.25, 9.7], [p, 20.25, 9.7], 'liso', 0x27753a);
    pano(c, 9.2, 10.1, 18.2, 19.2, q + s * 0.01, 'liso', 0xe2c04a);
    aviso(c, 8.75, 10.55, 17.3, 17.9, q + s * 0.01, 'BOLÍVAR', {fondo: VERDE, tinta: 0xf0e6a0});
  }
  // floodlights on arms
  for (const z of [-0.6, 3.2, 6.8, 10.2]) {
    caja(2.6, 4.1, 14.76, 14.81, z, z + 0.05, 'metal', 0x55575a);
    caja(3.95, 4.25, 14.75, 15.0, z - 0.15, z + 0.2, 'metal', 0x2e3033);
    caja(0.1, 0.4, 14.76, 14.81, z, z + 0.05, 'metal', 0x55575a);
    caja(0.03, 0.28, 14.75, 15.0, z - 0.15, z + 0.2, 'metal', 0x2e3033);
  }
}
