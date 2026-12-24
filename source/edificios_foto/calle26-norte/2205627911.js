export const medidas = { ancho: 12.5, fondo: 22.3, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xdd7038, NAR2 = 0xc4502a, BLANCO = 0xe6e5e1, GRIS = 0xb4b5b4,
        AMAR = 0xdc8f2c, AZUL = 0x34439a, NAVY = 0x2b2f5e, VID = 0x39444c,
        NEGRO = 0x17191c, TEAL = 0x16818c, MARCO = 0xd5d7d8;

  // ---------- FORECOURT SLAB (joins totem, pump islands and shop) ----------
  caja(0.15, 12.3, 0, 0.06, 2.2, 14.65, 'concreto', 0x8b8c8b);

  // ---------- PRICE TOTEM (thin slab, broad faces look along the street) ----------
  const tx0 = 0.15, tx1 = 0.65, tz0 = 0.32, tz1 = 2.27, TW = tz1 - tz0;
  caja(tx0, tx1, 0, 1.3, tz0, tz1, 'concreto', 0xa9adb3);
  caja(tx0, tx1, 1.3, 9.22, tz0, tz1, 'liso', BLANCO);
  caja(tx0 + 0.05, tx1 - 0.05, 9.22, 9.3, tz0 + 0.06, tz1 - 0.06, 'liso', BLANCO);
  caja(tx0 - 0.02, tx1 + 0.02, 1.27, 1.38, tz0 - 0.02, tz1 + 0.02, 'liso', AZUL);
  for (let k = 1; k < 5; k++) {
    pano('frente', tx0, tx1, 1.4 + k * 1.57, 1.42 + k * 1.57, tz0 - 0.01, 'liso', 0xa8a9a8);
  }

  const caraTotem = (cara) => {
    const der = cara === 'der';
    const px = (d) => der ? tx1 + d : tx0 - d;
    const Z = (u) => der ? tz0 + u * TW : tz1 - u * TW;
    const q = (pts, d, col) => {
      const v = pts.map(([u, y]) => [px(d), y, Z(u)]);
      cuad(v[0], v[1], v[2], v[3], 'liso', col);
    };
    const letrero = (u0, u1, y0, y1, d, t, fondo, tinta) => {
      const a = Z(u0), b = Z(u1);
      aviso(cara, Math.min(a, b), Math.max(a, b), y0, y1, px(d), t, { fondo, tinta });
    };
    // orange swoosh
    const N = 12;
    const sup = (u) => 5.4 + 1.8 * Math.pow(u, 0.6);
    const inf = (u) => 4.1 - 1.2 * Math.pow(u, 0.9);
    for (let i = 0; i < N; i++) {
      const a = i / N, b = (i + 1) / N;
      q([[a, inf(a)], [b, inf(b)], [b, sup(b)], [a, sup(a)]], 0.02, NAR);
    }
    // darker lower leaf
    for (let i = 0; i < 6; i++) {
      const a = i / 6, b = (i + 1) / 6;
      q([[a, inf(a)], [b, inf(b)], [b, inf(b) + 0.9 * b], [a, inf(a) + 0.9 * a]], 0.03, NAR2);
    }
    // logo
    q([[0.9, 9.02], [0.5, 8.88], [0.42, 8.4], [0.64, 8.62]], 0.02, NAR);
    q([[0.5, 8.88], [0.24, 8.42], [0.2, 7.8], [0.42, 8.4]], 0.02, NAR);
    q([[0.5, 8.32], [0.62, 8.45], [0.82, 7.78], [0.58, 7.82]], 0.02, NAR2);
    letrero(0.08, 0.94, 7.22, 7.68, 0.02, 'PRIMAX', BLANCO, NAVY);
    // prices
    const precios = ['16.199', '10.649', '11.499', '15.390'];
    for (let i = 0; i < 4; i++) {
      const y = 5.42 - i * 0.47;
      letrero(0.38, 0.93, y, y + 0.4, 0.045, precios[i], NEGRO, 0xf2f6ff);
      q([[0.08, y + 0.14], [0.31, y + 0.14], [0.31, y + 0.21], [0.08, y + 0.21]], 0.045, 0xeed9c8);
    }
    letrero(0.2, 0.86, 1.98, 2.5, 0.02, 'Tumarket', TEAL, 0xf3e36a);
    letrero(0.2, 0.86, 1.5, 1.9, 0.02, 'Mobil Super', 0xf2f2f0, NAVY);
  };
  caraTotem('der');
  caraTotem('izq');

  // ---------- CANOPY ----------
  const cx0 = 0.95, cx1 = 12.35, cz0 = 2.6, cz1 = 13.8, yb = 4.8, yt = 5.78;
  caja(cx0 + 0.1, cx1 - 0.1, yb, 5.5, cz0 + 0.1, cz1 - 0.1, 'metal', 0x9fa2a2);
  // perimeter fascia
  caja(cx0, cx1, yb, yt, cz0, cz0 + 0.16, 'liso', BLANCO);
  caja(cx0, cx1, yb, yt, cz1 - 0.16, cz1, 'liso', BLANCO);
  caja(cx0, cx0 + 0.16, yb, yt, cz0 + 0.16, cz1 - 0.16, 'liso', BLANCO);
  caja(cx1 - 0.16, cx1, yb, yt, cz0 + 0.16, cz1 - 0.16, 'liso', BLANCO);
  // soffit with panel joints and lights
  cuad([cx0, yb, cz0], [cx1, yb, cz0], [cx1, yb, cz1], [cx0, yb, cz1], 'metal', 0xb9bbb9);
  for (let i = 1; i < 19; i++) {
    const z = cz0 + i * (cz1 - cz0) / 19;
    cuad([cx0 + 0.2, yb - 0.01, z], [cx1 - 0.2, yb - 0.01, z],
         [cx1 - 0.2, yb - 0.01, z + 0.04], [cx0 + 0.2, yb - 0.01, z + 0.04], 'liso', 0x868988);
  }
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
    const x = 1.8 + i * 2.95, z = 3.7 + j * 3.9;
    cuad([x, yb - 0.02, z], [x + 0.6, yb - 0.02, z],
         [x + 0.6, yb - 0.02, z + 0.6], [x, yb - 0.02, z + 0.6], 'liso', 0xf7f7f0);
  }
  // orange cladding, white strip left below
  const o0 = yb + 0.14, o1 = yt - 0.03, ym = (o0 + o1) / 2;
  // front
  const zf = cz0 - 0.03;
  pano('frente', 2.5, cx1, o0, o1, zf, 'liso', NAR);
  cuad([2.05, o0, zf], [2.5, o0, zf], [2.5, o1, zf], [2.32, o1, zf], 'liso', NAR);
  cuad([1.2, o0 + 0.05, zf], [1.4, ym, zf], [1.95, o1 - 0.03, zf], [1.45, o1 - 0.12, zf], 'liso', NAR);
  cuad([1.48, ym, zf], [1.62, ym + 0.08, zf], [1.86, o0 + 0.05, zf], [1.6, o0 + 0.05, zf], 'liso', NAR2);
  aviso('frente', 2.6, 5.9, o0 + 0.06, o1 - 0.06, zf - 0.03, 'PRIMAX', { fondo: NAR, tinta: 0xffffff });
  // right side
  const xr = cx1 + 0.03;
  pano('der', 4.2, cz1, o0, o1, xr, 'liso', NAR);
  cuad([xr, o0, 3.75], [xr, o0, 4.2], [xr, o1, 4.2], [xr, o1, 4.02], 'liso', NAR);
  cuad([xr, o0 + 0.05, 2.85], [xr, ym, 3.05], [xr, o1 - 0.03, 3.6], [xr, o1 - 0.12, 3.1], 'liso', NAR);
  cuad([xr, ym, 3.13], [xr, ym + 0.08, 3.27], [xr, o0 + 0.05, 3.51], [xr, o0 + 0.05, 3.25], 'liso', NAR2);
  aviso('der', 4.3, 7.5, o0 + 0.06, o1 - 0.06, xr + 0.03, 'PRIMAX', { fondo: NAR, tinta: 0xffffff });
  // left side: orange with white front corner
  const xl = cx0 - 0.03;
  pano('izq', 4.6, cz1, o0, o1, xl, 'liso', NAR);
  cuad([xl, o0, 3.7], [xl, o0, 4.6], [xl, o1, 4.6], [xl, o1, 4.3], 'liso', NAR);
  // back
  pano('fondo', cx0, cx1, o0, o1, cz1 + 0.03, 'liso', NAR);
  // cladding joints
  for (let i = 1; i < 6; i++) {
    const x = 5.9 + i * 1.08;
    pano('frente', x, x + 0.02, o0, o1, zf - 0.01, 'liso', 0xb95c2d);
  }

  // columns, islands and pumps
  const surtidor = (x, z) => {
    caja(x - 0.42, x + 0.42, 0.18, 1.5, z - 0.26, z + 0.26, 'metal', 0xd9dbdc);
    caja(x - 0.46, x + 0.46, 1.5, 2.1, z - 0.29, z + 0.29, 'liso', NAR);
    caja(x - 0.46, x + 0.46, 2.1, 2.2, z - 0.29, z + 0.29, 'liso', AZUL);
    for (const [c, s] of [['frente', -1], ['fondo', 1]]) {
      pano(c, x - 0.3, x + 0.3, 1.6, 1.98, z + s * 0.31, 'vidrio', 0x27323a);
      pano(c, x - 0.34, x + 0.34, 0.35, 0.95, z + s * 0.28, 'liso', 0x8f9499);
      for (let k = 0; k < 3; k++) {
        const a = x - 0.3 + k * 0.23;
        pano(c, a, a + 0.12, 1.02, 1.42, z + s * 0.28, 'liso', k === 1 ? NAR2 : NEGRO);
      }
    }
  };
  for (const z of [4.9, 11.2]) {
    caja(2.0, 12.0, 0, 0.18, z - 0.55, z + 0.55, 'concreto', 0xa7a59e);
    pano('frente', 2.0, 12.0, 0.02, 0.16, z - 0.565, 'liso', 0xe0b02c);
    for (const x of [2.9, 9.75]) {
      caja(x - 0.42, x + 0.42, 0.18, yb, z - 0.25, z + 0.25, 'liso', AMAR);
      caja(x - 0.45, x + 0.45, 0.18, 0.75, z - 0.28, z + 0.28, 'liso', 0x3a3b3c);
    }
    surtidor(4.9, z);
    surtidor(7.6, z);
    surtidor(11.1, z);
    for (const x of [2.1, 11.9]) {
      caja(x - 0.06, x + 0.06, 0.18, 1.0, z - 0.4, z + 0.4, 'metal', 0xe0a22c);
    }
  }
  // "Max Pro" sign bracketed to the front right column
  caja(10.17, 11.85, 2.95, 3.65, 4.84, 4.94, 'liso', 0x35352f);
  cuad([10.2, 3.3, 4.81], [10.5, 3.62, 4.81], [10.78, 3.62, 4.81], [10.48, 3.3, 4.81], 'liso', NAR);
  cuad([10.2, 3.3, 4.81], [10.48, 3.3, 4.81], [10.78, 2.98, 4.81], [10.5, 2.98, 4.81], 'liso', NAR);
  aviso('frente', 10.82, 11.8, 3.08, 3.54, 4.81, 'Max Pro', { fondo: 0x35352f, tinta: 0xffffff });

  // ---------- SHOP / SERVICE BUILDING AT THE BACK ----------
  const sz = 14.6, sx0 = 0.15, sx1 = 12.3, H = 3.3, PZ = 16.9;
  caja(sx0, sx1, 0, H, sz, PZ, 'liso', 0xd9dadb);
  caja(sx0, 8.35, 0, H, PZ, 21.85, 'liso', 0xcfd0cf);
  // grey plinth
  caja(sx0, 7.5, 0, 0.45, sz - 0.04, sz, 'liso', 0x8f959c);
  // blue fascia
  caja(sx0 - 0.05, sx1 + 0.05, 2.75, 3.5, sz - 0.3, sz + 0.1, 'liso', AZUL);
  cuad([sx0 - 0.05, 2.75, sz - 0.3], [sx1 + 0.05, 2.75, sz - 0.3],
       [sx1 + 0.05, 2.75, sz], [sx0 - 0.05, 2.75, sz], 'liso', 0xc8cacb);
  pano('frente', sx0 - 0.05, sx1 + 0.05, 2.78, 2.85, sz - 0.315, 'liso', 0xe9e9ee);
  aviso('frente', 2.6, 9.2, 2.92, 3.4, sz - 0.33, 'Aeropuerto Internacional El Dorado', { fondo: AZUL, tinta: 0xffffff });
  aviso('frente', 10.1, 12.0, 2.92, 3.4, sz - 0.33, 'ReDH', { fondo: AZUL, tinta: 0xffffff });
  // shopfront glazing
  rejilla(0.45, 5.85, 0.85, 2.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, sz, { vidrio: VID, marco: MARCO, nx: 1, ny: 1 });
  }, { margenX: 0.04, margenY: 0 });
  aviso('frente', 3.4, 4.2, 1.75, 2.35, sz - 0.08, 'PROMO', { fondo: 0xc8322e, tinta: 0xffffff });
  pano('frente', 3.4, 4.2, 1.2, 1.7, sz - 0.08, 'liso', 0xe3cf3a);
  // blue square emblem on the white pier
  pano('frente', 6.4, 7.0, 1.45, 2.05, sz - 0.02, 'liso', 0x3a63b0);
  pano('frente', 6.5, 6.9, 1.7, 1.8, sz - 0.03, 'liso', 0xe8ecf4);
  // entrance
  caja(7.55, 7.65, 0, 2.7, sz - 0.12, sz, 'metal', MARCO);
  caja(10.05, 10.15, 0, 2.7, sz - 0.12, sz, 'metal', MARCO);
  ventana('frente', 7.65, 10.05, 2.15, 2.65, sz, { vidrio: 0x59666e, marco: MARCO, nx: 2 });
  ventana('frente', 7.65, 8.85, 0.07, 2.12, sz, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 8.85, 10.05, 0.07, 2.12, sz, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 10.3, 12.1, 0.12, 2.6, sz, { vidrio: 0x4c5a62, marco: MARCO, nx: 2, ny: 2 });
  // sides
  ventana('der', 14.95, 16.6, 0.9, 2.5, sx1, { vidrio: VID, marco: MARCO, nx: 2 });
  for (let i = 0; i < 3; i++) {
    const z = 17.4 + i * 1.5;
    ventana('izq', z, z + 0.9, 1.7, 2.4, sx0, { vidrio: VID, marco: MARCO, nx: 2 });
  }
  pano('der', 17.5, 18.4, 0, 2.1, 8.37, 'metal', 0x6d747a);
  ventana('der', 19.2, 20.4, 1.5, 2.3, 8.35, { vidrio: VID, marco: MARCO, nx: 2 });
  // back
  ventana('fondo', 1.2, 2.2, 1.7, 2.3, 21.85, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 3.4, 4.4, 1.7, 2.3, 21.85, { vidrio: VID, marco: MARCO, nx: 2 });
  pano('fondo', 5.8, 6.8, 0, 2.1, 21.87, 'metal', 0x6d747a);
  // roof parapets
  const P = 3.5, w = 0.15;
  caja(sx0, sx0 + w, H, P, sz + 0.1, 21.85, 'liso', GRIS);
  caja(sx1 - w, sx1, H, P, sz + 0.1, PZ, 'liso', GRIS);
  caja(8.35, sx1 - w, H, P, PZ - w, PZ, 'liso', GRIS);
  caja(8.35 - w, 8.35, H, P, PZ - w, 21.85, 'liso', GRIS);
  caja(sx0 + w, 8.35 - w, H, P, 21.85 - w, 21.85, 'liso', GRIS);
  techo(sx0 + w, sx1 - w, sz + 0.1, PZ - w, H + 0.02, 'concreto', 0x85868a);
  techo(sx0 + w, 8.35 - w, PZ - w, 21.85 - w, H + 0.02, 'concreto', 0x85868a);
  // rooftop equipment
  caja(2.0, 3.1, H, 4.05, 18.4, 19.3, 'metal', 0xb9bcbc);
  caja(5.2, 6.3, H, 4.05, 18.4, 19.3, 'metal', 0xb9bcbc);
  pano('frente', 2.1, 3.0, 3.45, 3.95, 18.38, 'liso', 0x55595c);
  pano('frente', 5.3, 6.2, 3.45, 3.95, 18.38, 'liso', 0x55595c);
}
