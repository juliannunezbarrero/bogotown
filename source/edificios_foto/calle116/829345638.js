export const medidas = { ancho: 20.1, fondo: 32.4, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xdb5a2b, NAR2 = 0xc24a22, GRIS = 0xa8a39a, PIER = 0x75675c, PIER2 = 0x5f534a;
  const MARCO = 0x34383a, VID = 0x3a474c, BLANCO = 0xf2efe9, ROJO = 0xd8262f;
  const X0 = 0.1, X1 = 19.7, ZW = 0.8, ZF = 0.22;
  const GX0 = 3.95, GX1 = 19.1, N = 11, B = (GX1 - GX0) / N;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 6.8, ZW, 20.4, 'concreto', GRIS);
  caja(X0, 15.5, 0, 6.3, 20.4, 32.3, 'concreto', GRIS);

  // ---------- projecting orange fascia and parapets ----------
  caja(X0, 20.1, 6.72, 7.6, -0.9, 0.95, 'liso', NAR);
  caja(X0, 20.1, 6.66, 6.74, -0.82, 0.9, 'liso', NAR2);
  caja(X0, 20.1, 7.52, 7.6, -0.94, -0.88, 'metal', 0xe57a4c);
  caja(19.55, 20.1, 6.72, 7.6, 0.95, 20.4, 'liso', NAR);
  caja(X0, 0.35, 6.75, 7.5, 0.95, 20.4, 'concreto', GRIS);
  caja(0.35, 19.55, 6.75, 7.5, 20.15, 20.4, 'concreto', GRIS);
  caja(X0, 0.35, 6.25, 6.75, 20.4, 32.3, 'concreto', GRIS);
  caja(15.25, 15.5, 6.25, 6.75, 20.4, 32.3, 'concreto', GRIS);
  caja(0.35, 15.25, 6.25, 6.75, 32.05, 32.3, 'concreto', GRIS);

  // ---------- left pier, timber-look cladding ----------
  caja(X0, GX0, 0, 6.7, ZF, ZW, 'liso', PIER);
  for (let i = 1; i < 24; i++) {
    const y = i * 0.28;
    pano('frente', X0, GX0, y - 0.015, y + 0.015, ZF - 0.01, 'liso', PIER2);
  }
  for (let i = 0; i < 23; i += 3) {
    const a = 0.1 + ((i * 7) % 5) * 0.45;
    pano('frente', a, a + 1.6, i * 0.28 + 0.02, i * 0.28 + 0.26, ZF - 0.008, 'liso', 0x7e6f63);
  }
  caja(X0, GX0, 0, 0.18, ZF - 0.04, ZF, 'concreto', 0x6b6762);

  // ---------- striped timber band above the glazing ----------
  caja(GX0, GX1, 4.75, 6.7, ZF, ZW, 'liso', 0x7a6048);
  const tonos = [0x8f7359, 0x5e4a3b, 0xa58a6c, 0x73594a, 0x9a7a5c, 0x4f4037, 0x86705d];
  const filas = 9, hf = 1.93 / filas;
  for (let j = 0; j < filas; j++) {
    let x = GX0, k = 0;
    while (x < GX1 - 0.01) {
      let e = x + 1.5 + ((j * 5 + k * 3) % 7) * 0.42;
      if (e > GX1 - 0.6) e = GX1;
      const y = 4.77 + j * hf;
      pano('frente', x, e, y + 0.012, y + hf - 0.012, ZF - 0.012, 'liso', tonos[(j * 3 + k * 2) % 7]);
      x = e; k++;
    }
  }
  caja(GX0, GX1, 4.68, 4.78, ZF - 0.03, ZW, 'metal', MARCO);

  // ---------- right orange pier and side wall ----------
  caja(GX1, X1, 0, 6.7, ZF, ZW, 'liso', NAR);
  pano('der', ZF, 20.4, 0, 6.72, X1 + 0.012, 'liso', NAR);
  caja(X1, X1 + 0.05, 0, 0.45, ZF, 20.4, 'concreto', 0x77716a);
  for (let i = 1; i < 5; i++) {
    pano('der', i * 4.05 - 0.02, i * 4.05 + 0.02, 0.45, 6.7, X1 + 0.02, 'liso', NAR2);
  }

  // ---------- shopfront: 11 bays, entrance in bays 4 to 6 ----------
  const dx0 = GX0 + 4 * B, dx1 = GX0 + 7 * B;
  caja(GX0, dx0, 0, 0.72, ZF + 0.03, ZW, 'liso', NAR);
  caja(dx1, GX1, 0, 0.72, ZF + 0.03, ZW, 'liso', NAR);
  caja(GX0, dx0, 0.72, 0.78, ZF, ZW, 'metal', MARCO);
  caja(dx1, GX1, 0.72, 0.78, ZF, ZW, 'metal', MARCO);
  for (let i = 0; i < N; i++) {
    const a = GX0 + i * B, b = a + B;
    const puerta = i >= 4 && i < 7;
    ventana('frente', a, b, 3.35, 4.7, ZW - 0.01, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.07});
    if (!puerta) {
      ventana('frente', a, b, 0.78, 3.35, ZW - 0.01, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.07});
    } else {
      ventana('frente', a, b, 2.65, 3.35, ZW - 0.01, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.07});
      ventana('frente', a, b, 0.04, 2.6, ZW - 0.01, {vidrio: 0x50626a, marco: 0xb9bdbd, grosor: 0.07, saliente: 0.1, nx: 2});
    }
    if (i > 0) caja(a - 0.035, a + 0.035, puerta || i === 7 ? 2.6 : 0.78, 4.7, ZW - 0.16, ZW, 'metal', MARCO);
  }
  // entrance portal
  caja(dx0 - 0.06, dx0 + 0.08, 0, 2.75, ZF + 0.05, ZW, 'metal', 0xb4b8b8);
  caja(dx1 - 0.08, dx1 + 0.06, 0, 2.75, ZF + 0.05, ZW, 'metal', 0xb4b8b8);
  caja(dx0 - 0.06, dx1 + 0.06, 2.6, 2.8, ZF + 0.05, ZW, 'metal', 0xb4b8b8);
  caja(dx0, dx1, 0, 0.04, ZF, ZW, 'concreto', 0x8c8881);
  for (let i = 0; i < 3; i++) {
    const c = dx0 + (i + 0.5) * B;
    caja(c - 0.1, c - 0.06, 0.9, 1.5, ZW - 0.16, ZW, 'metal', 0xd5d8d8);
    caja(c + 0.06, c + 0.1, 0.9, 1.5, ZW - 0.16, ZW, 'metal', 0xd5d8d8);
  }

  // ---------- posters on the glass ----------
  const PZ = ZW - 0.05;
  const bay = i => GX0 + i * B;
  aviso('frente', bay(0) + 0.15, bay(1) - 0.15, 1.3, 2.4, PZ, 'ofertas', {fondo: 0xa9d3c4, tinta: 0xffffff});
  pano('frente', bay(1) + 0.1, bay(2) - 0.1, 0.85, 2.85, PZ, 'liso', 0xe9a931);
  pano('frente', bay(1) + 0.2, bay(2) - 0.2, 0.95, 1.7, PZ - 0.01, 'liso', 0x6fa245);
  pano('frente', bay(1) + 0.35, bay(2) - 0.35, 1.1, 1.55, PZ - 0.02, 'liso', 0xd9552c);
  aviso('frente', bay(1) + 0.2, bay(2) - 0.2, 2.05, 2.7, PZ - 0.01, 'ara', {fondo: 0xf4d779, tinta: 0xc2352b});
  aviso('frente', bay(7) + 0.1, bay(8) - 0.08, 0.85, 2.8, PZ, 'Sí', {fondo: 0x45b7ae, tinta: 0xffffff});
  pano('frente', bay(8) + 0.12, bay(8) + 0.68, 1.75, 2.75, PZ, 'liso', 0xe8e4da);
  pano('frente', bay(8) + 0.18, bay(8) + 0.62, 2.2, 2.65, PZ - 0.01, 'liso', 0xd4483a);
  pano('frente', bay(8) + 0.76, bay(9) - 0.1, 1.75, 2.75, PZ, 'liso', 0xe6e6e0);
  pano('frente', bay(8) + 0.12, bay(9) - 0.1, 0.95, 1.6, PZ, 'liso', 0xc9d6d4);
  pano('frente', bay(9) + 0.25, bay(10) - 0.25, 1.3, 2.7, PZ, 'liso', 0x2f6fae);
  pano('frente', bay(9) + 0.35, bay(10) - 0.35, 1.9, 2.5, PZ - 0.01, 'liso', 0xe9eef0);
  pano('frente', bay(10) + 0.25, bay(11) - 0.3, 1.5, 2.6, PZ, 'liso', 0xe7b23a);

  // ---------- "ara" logo ----------
  const arco = (cx, cy, r, w, g0, g1, n, p, col) => {
    for (let i = 0; i < n; i++) {
      const t0 = (g0 + (g1 - g0) * i / n) * Math.PI / 180;
      const t1 = (g0 + (g1 - g0) * (i + 1) / n) * Math.PI / 180;
      const ri = r - w / 2, ro = r + w / 2;
      cuad([cx + ri * Math.cos(t0), cy + ri * Math.sin(t0), p],
           [cx + ro * Math.cos(t0), cy + ro * Math.sin(t0), p],
           [cx + ro * Math.cos(t1), cy + ro * Math.sin(t1), p],
           [cx + ri * Math.cos(t1), cy + ri * Math.sin(t1), p], 'liso', col);
    }
  };
  const letras = (p, w, col, e) => {
    const cy = 5.62;
    arco(0.9, cy, 0.27, w, 0, 360, 16, p, col);
    pano('frente', 1.17 - w / 2, 1.17 + w / 2, cy - 0.36 - e, cy + 0.36 + e, p, 'liso', col);
    pano('frente', 1.5 - w / 2, 1.5 + w / 2, cy - 0.36 - e, cy + 0.36 + e, p, 'liso', col);
    arco(1.74, cy + 0.03, 0.25, w, 50, 170, 7, p, col);
    arco(2.22, cy, 0.27, w, 0, 360, 16, p, col);
    pano('frente', 2.49 - w / 2, 2.49 + w / 2, cy - 0.36 - e, cy + 0.36 + e, p, 'liso', col);
  };
  letras(ZF - 0.022, 0.29, BLANCO, 0.06);
  letras(ZF - 0.034, 0.17, ROJO, 0);
  pano('frente', 0.55, 2.62, 4.98, 5.14, ZF - 0.022, 'liso', BLANCO);
  pano('frente', 0.6, 2.57, 5.02, 5.1, ZF - 0.034, 'liso', ROJO);
  // parrot
  const pl = (a, b, c, d, z, col) => cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  pl([2.68, 5.55], [3.02, 5.3], [3.72, 6.2], [3.25, 6.5], ZF - 0.022, BLANCO);
  pl([2.55, 6.1], [2.85, 5.45], [3.2, 5.75], [2.95, 6.42], ZF - 0.024, BLANCO);
  pl([2.95, 5.6], [3.2, 5.0], [3.62, 5.0], [3.3, 5.72], ZF - 0.026, BLANCO);
  pl([2.62, 6.07], [2.87, 5.55], [3.1, 5.76], [2.92, 6.34], ZF - 0.034, ROJO);
  pl([2.8, 5.6], [2.98, 5.42], [3.4, 5.95], [3.15, 6.28], ZF - 0.038, 0xf08a24);
  pl([3.0, 5.44], [3.14, 5.5], [3.64, 6.16], [3.36, 6.32], ZF - 0.042, 0x6aa83a);
  pl([3.0, 5.58], [3.22, 5.07], [3.38, 5.07], [3.2, 5.62], ZF - 0.042, ROJO);
  pl([3.2, 5.6], [3.4, 5.07], [3.54, 5.07], [3.28, 5.64], ZF - 0.046, 0xf2c230);

  // ---------- soffit lights ----------
  for (let i = 0; i < 6; i++) {
    const x = GX0 + B * (1 + i * 1.8);
    caja(x - 0.12, x + 0.12, 6.6, 6.68, -0.4, -0.16, 'metal', 0xe4e0d4);
  }

  // ---------- main roof: low-pitched metal behind the parapet ----------
  const CUB = 0x9a9e9f;
  inclinado(0.35, 19.55, 6.82, 0.95, 7.3, 10.5, 'metal', CUB);
  inclinado(0.35, 19.55, 7.3, 10.5, 6.82, 20.15, 'metal', CUB);
  cuad([0.35, 6.8, 0.95], [0.35, 7.3, 10.5], [0.35, 6.8, 20.15], [0.35, 6.75, 10.5], 'metal', CUB);
  cuad([19.55, 6.8, 0.95], [19.55, 7.3, 10.5], [19.55, 6.8, 20.15], [19.55, 6.75, 10.5], 'metal', CUB);
  caja(0.35, 19.55, 7.24, 7.34, 10.3, 10.7, 'metal', 0x84898a);
  for (let i = 1; i < 16; i++) {
    const x = 0.35 + i * 1.2;
    inclinado(x - 0.03, x + 0.03, 6.85, 0.95, 7.33, 10.5, 'metal', 0x7f8485);
    inclinado(x - 0.03, x + 0.03, 7.33, 10.5, 6.85, 20.15, 'metal', 0x7f8485);
  }
  for (let i = 0; i < 4; i++) {
    const x = 2.95 + i * 4.8;
    inclinado(x - 0.45, x + 0.45, 6.98, 3.5, 7.26, 9, 'vidrio', 0xaec3c8);
    inclinado(x - 0.45, x + 0.45, 7.26, 12, 6.98, 17.5, 'vidrio', 0xaec3c8);
  }

  // ---------- rear roof and equipment ----------
  techo(0.35, 15.25, 20.4, 32.05, 6.32, 'concreto', 0x85837e);
  for (let i = 0; i < 3; i++) {
    const x = 3 + i * 3.6;
    caja(x, x + 1.8, 6.3, 7.35, 24, 25.3, 'metal', 0xc3c6c5);
    pano('frente', x + 0.15, x + 1.65, 6.5, 7.2, 23.98, 'metal', 0x5b6062);
    techo(x + 0.45, x + 1.35, 24.2, 25.1, 7.37, 'metal', 0x4c5152);
  }
  caja(12.5, 13.1, 6.3, 7.2, 28.5, 29.1, 'metal', 0x9fa3a3);

  // ---------- inferred rear and hidden sides ----------
  ventana('der', 22, 24, 4.2, 5.2, 15.5, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 25.5, 27.5, 4.2, 5.2, 15.5, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 29, 31, 4.2, 5.2, 15.5, {vidrio: VID, marco: MARCO, nx: 2});
  for (let i = 0; i < 4; i++) {
    const a = 1.4 + i * 3.6;
    ventana('fondo', a, a + 2, 4.2, 5.2, 32.3, {vidrio: VID, marco: MARCO, nx: 2});
  }
  pano('fondo', 5, 8.4, 0, 3.2, 32.32, 'metal', 0x868b8c);
  for (let i = 1; i < 10; i++) {
    pano('fondo', 5, 8.4, i * 0.32 - 0.015, i * 0.32 + 0.015, 32.33, 'metal', 0x65696a);
  }
  pano('fondo', 10.5, 11.5, 0, 2.2, 32.32, 'metal', 0x5b6062);
  pano('fondo', 16.6, 18.4, 0, 2.5, 20.42, 'metal', 0x6a6f70);
  ventana('fondo', 16.4, 18.8, 4.2, 5.2, 20.4, {vidrio: VID, marco: MARCO, nx: 2});
}
