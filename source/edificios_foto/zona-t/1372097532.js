export const medidas = { ancho: 10.9, fondo: 13.1, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.9, D = 13.1;
  const blanco = 0xe2e2df, liso = 0xe9e9e6, gris = 0x89877e, grisOsc = 0x77756d;
  const negro = 0x1d1d20, toldo = 0x4b3e3b, marco = 0xb9b7ae, cortina = 0xa9b1b8;
  const F = 1.0;   // front wall plane, set back behind the fenced terrace
  const R = 1.25;  // recessed window plane

  // ---------- main volume ----------
  caja(0.12, 10.8, 0, 6.3, R, D - 0.05, 'liso', 0xdcdcd8);

  // front skin in painted brick, leaving real window recesses
  caja(0.12, 10.8, 0, 3.4, F, R, 'ladrillo', blanco);
  caja(0.12, 10.8, 5.0, 6.45, F, R, 'ladrillo', blanco);
  caja(0.12, 0.5, 3.4, 5.0, F, R, 'ladrillo', blanco);
  caja(2.9, 4.0, 3.4, 5.0, F, R, 'ladrillo', blanco);
  caja(4.0, 5.6, 3.4, 3.95, F, R, 'ladrillo', blanco);
  caja(5.6, 7.1, 3.4, 5.0, F, R, 'ladrillo', blanco);
  caja(9.6, 10.8, 3.4, 5.0, F, R, 'ladrillo', blanco);

  // left party wall, grey panels
  caja(0, 0.12, 0, 6.7, F, D, 'liso', gris);
  for (let i = 1; i < 6; i++) {
    const z = F + i * (D - F) / 6;
    pano('izq', z - 0.015, z + 0.015, 0, 6.7, 0, 'liso', grisOsc);
  }

  // ---------- roof ----------
  techo(0.12, 10.8, R, D - 0.05, 6.32, 'concreto', 0x8b8780);
  caja(0.12, 10.8, 6.3, 6.6, R, R + 0.15, 'liso', liso);
  caja(10.65, 10.8, 6.3, 6.6, R, D, 'liso', liso);
  caja(0.12, 10.8, 6.3, 6.6, D - 0.2, D, 'liso', liso);
  // front cornice slab with weathered cap
  caja(0, W, 6.45, 6.72, 0.68, R + 0.15, 'concreto', 0xdad8d1);
  caja(0, W, 6.72, 6.8, 0.64, R + 0.2, 'concreto', 0x9b948a);
  // side and rear copings
  caja(0, 0.2, 6.7, 6.76, R + 0.2, D, 'concreto', 0x9b948a);
  caja(10.6, 10.88, 6.6, 6.68, R + 0.2, D, 'concreto', 0x9b948a);
  caja(0.2, 10.6, 6.6, 6.68, D - 0.25, D, 'concreto', 0x9b948a);
  // roof seams, skylight and vent
  for (let i = 1; i < 6; i++) {
    const z = R + i * 1.95;
    caja(0.12, 10.65, 6.3, 6.35, z - 0.04, z + 0.04, 'concreto', 0x77736c);
  }
  caja(4.4, 6.2, 6.3, 6.55, 7.4, 8.8, 'metal', 0x8d9092);
  techo(4.5, 6.1, 7.5, 8.7, 6.56, 'vidrio', 0x8fa3ad);
  caja(8.6, 9.0, 6.3, 6.72, 10.2, 10.6, 'metal', 0x9a9c9c);

  // ---------- projecting arch ----------
  const cx = 1.7, cy = 4.9, ro = 1.55, ri = 1.2, zA = 0.66;
  caja(cx - ro, cx - ri, 2.9, cy, zA, F, 'liso', liso);
  caja(cx + ri, cx + ro, 2.9, cy, zA, F, 'liso', liso);
  const N = 18;
  for (let i = 0; i < N; i++) {
    const a = Math.PI * i / N, b = Math.PI * (i + 1) / N;
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    const P = (r, c, s, z) => [cx + r * c, cy + r * s, z];
    cuad(P(ri, ca, sa, zA), P(ro, ca, sa, zA), P(ro, cb, sb, zA), P(ri, cb, sb, zA), 'liso', liso);
    cuad(P(ro, ca, sa, zA), P(ro, ca, sa, F), P(ro, cb, sb, F), P(ro, cb, sb, zA), 'liso', 0xd6d6d2);
    cuad(P(ri, ca, sa, zA), P(ri, ca, sa, F), P(ri, cb, sb, F), P(ri, cb, sb, zA), 'liso', 0xc9c9c5);
  }
  // lintel and sill of the arched bay
  caja(0.5, 2.9, 4.93, 5.03, F - 0.06, F, 'liso', 0xcfcec8);
  caja(0.5, 2.9, 3.3, 3.4, F - 0.12, R, 'concreto', 0xcfcdc6);

  // ---------- upper windows ----------
  const op = { vidrio: cortina, marco: marco, grosor: 0.06, saliente: 0.06 };
  ventana('frente', 0.5, 0.98, 3.4, 4.95, R, op);
  ventana('frente', 0.98, 2.42, 3.4, 4.95, R, op);
  ventana('frente', 2.42, 2.9, 3.4, 4.95, R, op);
  // blue poster
  caja(1.15, 2.27, 3.78, 4.82, 1.17, R, 'liso', 0x3f9bd8);
  aviso('frente', 1.15, 2.27, 4.12, 4.62, 1.16, 'atomy', { fondo: 0x3f9bd8, tinta: 0xffffff });
  for (let i = 0; i < 3; i++)
    pano('frente', 1.32, 2.1, 3.87 + i * 0.08, 3.9 + i * 0.08, 1.16, 'liso', 0xd5ebf7);

  // small middle window with transom
  ventana('frente', 4.0, 5.6, 3.95, 4.66, R, { vidrio: 0x9da5a8, marco: marco, grosor: 0.06 });
  ventana('frente', 4.0, 5.6, 4.66, 5.0, R, { vidrio: 0xaab2b5, marco: marco, grosor: 0.06 });
  caja(3.95, 5.65, 3.87, 3.95, F - 0.08, R, 'liso', 0xd2d1cb);

  // large right window
  ventana('frente', 7.1, 7.62, 3.4, 5.0, R, op);
  ventana('frente', 7.62, 9.12, 3.4, 5.0, R, op);
  ventana('frente', 9.12, 9.6, 3.4, 5.0, R, op);
  caja(7.05, 9.65, 3.31, 3.4, F - 0.08, R, 'liso', 0xd2d1cb);
  // light security grilles behind the glass, expressed as fine lines
  for (let i = 1; i < 8; i++) {
    const x = 7.68 + i * 0.172;
    pano('frente', x - 0.008, x + 0.008, 3.47, 4.93, R - 0.045, 'metal', 0xc8cbcb);
  }

  // ---------- upper ARIGATO sign ----------
  caja(5.74, 6.94, 3.95, 5.08, F - 0.1, F, 'liso', 0x1f3f82);
  pano('frente', 5.8, 6.88, 4.01, 5.02, F - 0.11, 'liso', 0xf4f4f1);
  aviso('frente', 5.84, 6.84, 4.14, 4.44, F - 0.12, 'ARIGATO', { fondo: 0xf4f4f1, tinta: 0xd3262b });
  pano('frente', 6.3, 6.62, 4.46, 4.62, F - 0.12, 'liso', 0xd84a45);
  pano('frente', 6.33, 6.59, 4.62, 4.8, F - 0.12, 'liso', 0xefc6a4);
  pano('frente', 6.3, 6.62, 4.8, 4.92, F - 0.12, 'liso', 0x2a2020);
  pano('frente', 5.95, 6.14, 4.6, 4.65, F - 0.12, 'liso', 0x2a2020);
  pano('frente', 6.03, 6.22, 4.71, 4.76, F - 0.12, 'liso', 0x2a2020);
  // spotlights above and below it
  caja(6.32, 6.38, 5.3, 5.36, 0.72, F, 'metal', 0x44464a);
  caja(6.2, 6.5, 5.27, 5.38, 0.62, 0.74, 'metal', 0x55575a);
  caja(6.1, 6.35, 3.55, 3.64, 0.8, F, 'metal', 0x44464a);
  // lamp beside the arch
  caja(3.55, 3.67, 5.0, 5.25, 0.86, F, 'metal', 0xb9bbbb);
  // cable at the right end
  caja(10.42, 10.45, 3.0, 6.45, F - 0.03, F, 'liso', 0x55555a);

  // ---------- ground floor behind the terrace ----------
  const gf = { vidrio: 0x3d484c, marco: 0x3a2c25, grosor: 0.08 };
  ventana('frente', 0.6, 4.3, 0.6, 2.6, F, { ...gf, nx: 4 });
  ventana('frente', 4.8, 6.3, 0.05, 2.6, F, { ...gf, nx: 2 });
  ventana('frente', 6.8, 10.3, 0.6, 2.6, F, { ...gf, nx: 4 });
  caja(0.12, 4.7, 0, 0.5, F - 0.05, F, 'liso', 0x5b4636);
  caja(6.4, 10.8, 0, 0.5, F - 0.05, F, 'liso', 0x5b4636);
  // terrace floor
  caja(0, W, 0, 0.1, -1.35, F, 'concreto', 0x8f8a82);

  // ---------- awning ----------
  const yb = 3.08, yf = 2.42, zf = -1.42;
  cuad([0, yb, F], [W, yb, F], [W, yf, zf], [0, yf, zf], 'liso', toldo);
  caja(0, W, yf - 0.12, yf, zf, zf + 0.06, 'liso', 0xc9c6c0);
  caja(0, W, yb - 0.08, yb + 0.04, F - 0.07, F, 'metal', 0x3a3130);
  for (let i = 0; i <= 8; i++) {
    const x = 0.02 + i * (W - 0.08) / 8;
    cuad([x, yb + 0.012, F], [x + 0.04, yb + 0.012, F],
         [x + 0.04, yf + 0.012, zf], [x, yf + 0.012, zf], 'liso', 0x352b2a);
  }
  for (const x of [0, W])
    cuad([x, yb, F], [x, yf, zf], [x, yf - 0.12, zf], [x, yf - 0.12, F], 'liso', toldo);

  // ---------- black fence ----------
  const zc = -1.28;
  caja(0.25, W, 0, 0.2, zc - 0.06, zc + 0.06, 'concreto', 0x6f6b66);
  baranda('frente', 0.25, 10.86, 0.2, zc, { alto: 1.98, color: negro, cada: 0.14 });
  caja(0.25, 10.86, 0.42, 0.47, zc - 0.03, zc + 0.03, 'metal', negro);
  caja(0.25, 10.86, 1.86, 1.91, zc - 0.03, zc + 0.03, 'metal', negro);
  for (const x of [0.28, 2.4, 4.5, 6.6, 8.0, 10.8])
    caja(x - 0.04, x + 0.04, 0, yf, zc - 0.04, zc + 0.04, 'metal', negro);
  baranda('der', zc, F, 0.1, 10.84, { alto: 2.08, color: negro, cada: 0.16 });

  // brick wall closing the left end of the terrace
  caja(0, 0.25, 0, 2.3, -1.35, F, 'ladrillo', 0x9a7b58);
  caja(0.25, 0.8, 0, 0.75, -1.36, -1.2, 'concreto', 0xb9b09c);

  // ---------- banners tied to the fence ----------
  const zs = zc - 0.09;
  caja(1.0, 1.95, 0.75, 2.05, zs, zc, 'liso', 0x7fb4d2);
  aviso('frente', 1.04, 1.91, 1.55, 1.9, zs - 0.01, 'ARIGATO', { fondo: 0x7fb4d2, tinta: 0xffffff });
  for (let i = 0; i < 4; i++)
    pano('frente', 1.15, 1.8, 0.92 + i * 0.13, 0.97 + i * 0.13, zs - 0.01, 'liso', 0xe4f0f6);

  // yellow ABIERTO sign
  caja(4.9, 6.1, 0.82, 1.9, zs, zc, 'liso', 0xe9d84a);
  aviso('frente', 4.95, 6.05, 1.58, 1.86, zs - 0.01, 'ABIERTO', { fondo: 0xe9d84a, tinta: 0x2b2a22 });
  pano('frente', 5.02, 5.36, 1.2, 1.54, zs - 0.01, 'liso', 0x55534a);
  aviso('frente', 5.42, 6.05, 1.26, 1.48, zs - 0.01, '305 346 3363', { fondo: 0xe9d84a, tinta: 0x2b2a22 });
  aviso('frente', 4.95, 6.05, 0.87, 1.13, zs - 0.01, 'ARIGATO', { fondo: 0xf1e6cf, tinta: 0xd3262b });

  // tall ARIGATO sign
  caja(8.2, 9.4, 0.3, 2.02, zs, zc, 'liso', 0x7d94b5);
  pano('frente', 8.27, 9.33, 0.37, 1.95, zs - 0.01, 'liso', 0xf0f0ec);
  aviso('frente', 8.32, 9.28, 1.73, 1.9, zs - 0.02, 'AUTENTICA', { fondo: 0xf0f0ec, tinta: 0xc8373a });
  aviso('frente', 8.32, 9.28, 1.55, 1.72, zs - 0.02, 'COMIDA JAPONESA', { fondo: 0xf0f0ec, tinta: 0xc8373a });
  pano('frente', 8.8, 9.1, 1.36, 1.48, zs - 0.02, 'liso', 0x2a2020);
  pano('frente', 8.83, 9.07, 1.18, 1.36, zs - 0.02, 'liso', 0xefc6a4);
  pano('frente', 8.77, 9.13, 0.98, 1.18, zs - 0.02, 'liso', 0xd84a45);
  pano('frente', 8.42, 8.65, 1.15, 1.2, zs - 0.02, 'liso', 0x2a2020);
  aviso('frente', 8.3, 9.3, 0.62, 0.94, zs - 0.02, 'ARIGATO', { fondo: 0xf0f0ec, tinta: 0xd3262b });

  // ---------- right side: plain party wall ----------
  pano('der', R, D - 0.05, 0, 0.5, 10.81, 'liso', 0xb9b8b3);
  caja(10.8, 10.88, 0, 6.45, 1.3, 1.4, 'metal', 0xa33a36);

  // ---------- back (inferred) ----------
  const pb = D - 0.05;
  const bw = { vidrio: 0x7f8b91, marco: marco, grosor: 0.05, saliente: 0.04 };
  rejilla(0.8, 10.2, 3.6, 5.0, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, pb, { ...bw, nx: 2 });
  }, { margenX: 0.6, margenY: 0 });
  ventana('fondo', 1.4, 3.4, 1.0, 2.3, pb, { ...bw, nx: 2 });
  ventana('fondo', 7.6, 9.6, 1.0, 2.3, pb, { ...bw, nx: 2 });
  pano('fondo', 5.0, 6.0, 0, 2.2, pb + 0.01, 'metal', 0x6a6c6c);
}
