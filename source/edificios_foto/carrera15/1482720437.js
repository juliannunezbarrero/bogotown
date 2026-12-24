export const medidas = { ancho: 22.5, fondo: 30.1, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xc9a873, PIEDRAS = [0xcdac76, 0xc4a26b, 0xd3b482, 0xc8a56f, 0xbf9c66];
  const GRIS = 0x8f8d88, GRIS2 = 0x7d7b77, MARRON = 0x3b2c29, NEGRO = 0x1f1e20;
  const VID = 0x27323b, TINTA = 0x4a3524;
  const ZB = 28.1;
  // oblique lot sides, slightly inset
  const xl = z => 0.06 + 2.7 * z / 30.1;
  const xr = z => 22.44 - 1.1 * z / 28.2;
  const k = v => () => v;

  // prism with possibly oblique sides
  function prisma(fa, fb, y0, y1, z0, z1, mat, col, colTecho){
    const a0 = fa(z0), a1 = fa(z1), b0 = fb(z0), b1 = fb(z1);
    cuad([a0,y0,z0],[b0,y0,z0],[b0,y1,z0],[a0,y1,z0],mat,col);
    cuad([b1,y0,z1],[a1,y0,z1],[a1,y1,z1],[b1,y1,z1],mat,col);
    cuad([a1,y0,z1],[a0,y0,z0],[a0,y1,z0],[a1,y1,z1],mat,col);
    cuad([b0,y0,z0],[b1,y0,z1],[b1,y1,z1],[b0,y1,z0],mat,col);
    cuad([a0,y1,z0],[b0,y1,z0],[b1,y1,z1],[a1,y1,z1],mat,colTecho === undefined ? col : colTecho);
    if (y0 > 0.01) cuad([a0,y0,z0],[a1,y0,z1],[b1,y0,z1],[b0,y0,z0],mat,col);
  }

  // ---------- massing ----------
  prisma(xl, xr, 0, 5.9, 3, ZB, 'concreto', GRIS);
  prisma(xl, k(10.7), 0, 3.0, 0.35, 3, 'liso', 0x6f675d);
  prisma(xl, k(10.7), 3.0, 5.9, 0, 3, 'liso', PIEDRA);
  prisma(k(17.3), xr, 3.0, 5.9, 0, 3, 'liso', PIEDRA);
  prisma(xl, xr, 5.9, 15.6, 0.5, ZB, 'concreto', GRIS, 0x77756f);

  // ---------- stone cladding ----------
  function piedra(a0, a1, nx){
    rejilla(a0, a1, 3.02, 5.88, nx, 5, (x0, x1, y0, y1, i, j) => {
      pano('frente', x0, x1, y0, y1, -0.02, 'liso', PIEDRAS[(i * 3 + j * 7 + i * j) % 5]);
    }, {margenX: 0.008, margenY: 0.008});
  }
  piedra(0.08, 10.7, 12);
  piedra(17.3, 22.42, 6);
  caja(0.08, 10.7, 5.86, 5.94, -0.05, 0.5, 'liso', 0xa98a5a);
  caja(17.3, 22.4, 5.86, 5.94, -0.05, 0.5, 'liso', 0xa98a5a);
  aviso('frente', 8.2, 10.0, 3.95, 5.35, -0.04, 'Gph', {fondo: 0xc9a873, tinta: TINTA});
  aviso('frente', 17.7, 21.6, 4.35, 5.45, -0.04, 'Chicó Plaza', {fondo: 0xc9a873, tinta: TINTA});
  aviso('frente', 17.7, 20.3, 3.95, 4.3, -0.04, 'CENTRO DE COMERCIO Y NEGOCIOS', {fondo: 0xc9a873, tinta: TINTA});

  // ---------- left block shops ----------
  [[0.08,0.4],[3.2,3.7],[7.1,7.4],[10.2,10.7]].forEach(p =>
    caja(p[0], p[1], 0, 3.02, 0, 0.4, 'liso', PIEDRA));
  // envia
  caja(0.4, 3.2, 2.2, 3.0, 0.02, 0.38, 'liso', 0xb3202b);
  aviso('frente', 0.45, 3.15, 2.25, 2.95, 0.0, 'envia', {fondo: 0xb3202b, tinta: 0xffffff});
  ventana('frente', 0.4, 3.2, 0.08, 2.2, 0.34, {vidrio: 0x3a4146, marco: 0x9a9d9f, nx: 3, ny: 1});
  for (let i = 0; i < 6; i++) {
    caja(0.5 + i * 0.13, 0.54 + i * 0.13, 0.05, 2.2, 0.2, 0.25, 'metal', 0xa9adae);
    caja(2.42 + i * 0.13, 2.46 + i * 0.13, 0.05, 2.2, 0.2, 0.25, 'metal', 0xa9adae);
  }
  caja(0.45, 1.2, 1.1, 1.15, 0.2, 0.36, 'metal', 0xa9adae);
  caja(2.4, 3.15, 1.1, 1.15, 0.2, 0.36, 'metal', 0xa9adae);
  // traducciones oficiales
  caja(3.7, 7.1, 2.25, 3.0, 0.02, 0.38, 'liso', 0x24558f);
  aviso('frente', 4.6, 7.05, 2.3, 2.95, 0.0, 'TRADUCCIONES OFICIALES', {fondo: 0x24558f, tinta: 0xffffff});
  aviso('frente', 3.75, 4.55, 2.45, 2.85, 0.0, 'DHL', {fondo: 0xe0b63a, tinta: 0xb3202b});
  ventana('frente', 3.75, 5.75, 1.7, 2.25, 0.34, {vidrio: 0x39434a, marco: 0x9fa3a6, nx: 3});
  caja(3.75, 5.75, 0, 1.7, 0.22, 0.36, 'metal', 0x989da1);
  for (let i = 1; i < 6; i++) caja(3.75, 5.75, i * 0.28, i * 0.28 + 0.03, 0.19, 0.23, 'metal', 0x7c8185);
  ventana('frente', 5.8, 7.05, 0.05, 2.25, 0.34, {vidrio: 0x2a3035, marco: 0x8d9194, nx: 2});
  // Gold's
  caja(7.4, 10.2, 2.4, 3.0, 0.02, 0.38, 'liso', 0x55585a);
  aviso('frente', 7.45, 10.15, 2.45, 2.95, 0.0, "Gold's", {fondo: 0x55585a, tinta: 0xe4e4e0});
  ventana('frente', 7.4, 8.4, 0.05, 2.4, 0.34, {vidrio: 0x20282c, marco: 0xa4a8aa});
  ventana('frente', 8.4, 10.2, 0.05, 2.4, 0.34, {vidrio: 0x20282c, marco: 0xa4a8aa, nx: 2});
  aviso('frente', 8.55, 10.05, 2.0, 2.28, 0.26, 'DUPLICADO DE LLAVES', {fondo: 0x1d3a2c, tinta: 0xe8e8e0});

  // ---------- central recessed entrance ----------
  for (let i = 0; i < 4; i++)
    caja(10.7, 17.3, i * 0.15, (i + 1) * 0.15, 0.4 + i * 0.32, 3, 'concreto', i % 2 ? 0x6d6862 : 0x77716a);
  // stone return walls
  pano('der', 0.4, 3, 0, 3.0, 10.72, 'liso', PIEDRA);
  // glass shopfronts at the back of the recess
  ventana('frente', 10.9, 12.3, 0.6, 2.9, 2.98, {vidrio: 0x2b3338, marco: 0x8b8e90, nx: 2});
  ventana('frente', 12.4, 14.4, 0.6, 2.9, 2.98, {vidrio: 0x20272c, marco: 0x8b8e90, nx: 2});
  // white wall with arched opening
  caja(14.6, 17.3, 0.6, 3.0, 2.75, 3, 'liso', 0xd8d5cd);
  {
    const cx = 16, r = 0.65, yb = 1.9, p = 2.72;
    pano('frente', cx - r, cx + r, 0.7, yb, p, 'vidrio', 0x252b30);
    const n = 8;
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n;
      cuad([cx, yb, p], [cx + r * Math.cos(t0), yb + r * Math.sin(t0), p],
           [cx + r * Math.cos((t0 + t1) / 2), yb + r * Math.sin((t0 + t1) / 2), p],
           [cx + r * Math.cos(t1), yb + r * Math.sin(t1), p], 'vidrio', 0x252b30);
    }
  }
  // stair handrails
  baranda('der', 1.4, 2.9, 0.6, 12.35, {alto: 0.9, color: 0x3a3634, cada: 0.3});
  baranda('der', 1.4, 2.9, 0.6, 14.5, {alto: 0.9, color: 0x3a3634, cada: 0.3});
  // mezzanine balcony with dark horizontal bands
  caja(10.7, 17.3, 3.0, 3.35, 0.9, 3, 'liso', MARRON);
  cuad([10.7,2.99,0.9],[17.3,2.99,0.9],[17.3,2.99,3],[10.7,2.99,3],'liso',0x4a4340);
  caja(10.7, 17.3, 3.5, 3.72, 0.92, 1.0, 'metal', MARRON);
  caja(10.7, 17.3, 3.87, 4.09, 0.92, 1.0, 'metal', MARRON);
  for (let i = 0; i <= 4; i++) {
    const x = 10.75 + i * 1.6;
    caja(x, x + 0.08, 3.3, 4.09, 0.98, 1.06, 'metal', NEGRO);
  }
  rejilla(10.7, 17.3, 3.4, 5.75, 4, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 2.98, {vidrio: 0x3a4750, marco: 0x2c2624, ny: 2}));
  caja(10.7, 17.3, 5.65, 5.95, 0.35, 3, 'liso', MARRON);
  cuad([10.7,5.64,0.35],[17.3,5.64,0.35],[17.3,5.64,3],[10.7,5.64,3],'liso',0x4a4340);

  // ---------- right block: garage ----------
  caja(17.3, 17.9, 0, 3.02, 0, 3, 'liso', PIEDRA);
  caja(21.8, 22.32, 0, 3.02, 0, 3, 'liso', PIEDRA);
  aviso('izq', 0.5, 2.0, 2.2, 2.55, 17.28, '100-13', {fondo: 0xc9a873, tinta: TINTA});
  caja(17.9, 20.3, 0, 1.25, 2.0, 2.1, 'metal', 0x5b4a3c);
  for (let i = 0; i < 9; i++) caja(17.98 + i * 0.26, 18.03 + i * 0.26, 0.05, 1.2, 1.96, 2.02, 'metal', 0x43362c);
  pano('frente', 17.9, 20.3, 0, 3.0, 2.97, 'liso', 0x2c2b2c);
  caja(20.3, 21.8, 0, 3.0, 1.7, 3, 'concreto', 0x8c8b8a);
  caja(18.1, 19.9, 1.95, 3.0, 0.5, 0.62, 'liso', 0x1c1214);
  aviso('frente', 18.15, 19.85, 2.5, 2.95, 0.48, 'TRADUCCIONES', {fondo: 0x1c1214, tinta: 0xff4038});
  aviso('frente', 18.15, 19.85, 2.0, 2.48, 0.48, 'APOSTILLA', {fondo: 0x1c1214, tinta: 0xff4038});
  aviso('frente', 18.9, 19.5, 0.65, 1.0, 1.94, 'PARQUEADERO', {fondo: 0xe2a528, tinta: 0x222222});

  // ---------- upper floors: dark ribbon glazing ----------
  const F0 = 0.45, F1 = 22.05, N = 12;
  [[5.98, 7.3, 1], [8.4, 10.4, 2], [11.5, 13.5, 2]].forEach(f =>
    rejilla(F0, F1, f[0], f[1], N, 1, (a0, a1, y0, y1) =>
      ventana('frente', a0, a1, y0, y1, 0.49, {vidrio: VID, marco: 0x2a2322, grosor: 0.05, ny: f[2]})));
  [[7.3, 8.4], [10.4, 11.5], [13.5, 14.4]].forEach(s => {
    caja(F0, F1, s[0], s[1], 0.36, 0.52, 'liso', MARRON);
    caja(F0, F1, s[0], s[0] + 0.07, 0.3, 0.38, 'metal', 0x241c1b);
    caja(F0, F1, s[1] - 0.07, s[1], 0.3, 0.38, 'metal', 0x241c1b);
    for (let i = 1; i < N; i++) {
      const x = F0 + (F1 - F0) * i / N;
      caja(x - 0.02, x + 0.02, s[0], s[1], 0.33, 0.38, 'metal', 0x241c1b);
    }
  });
  // end fins and top concrete fascia
  caja(0.12, F0, 5.9, 14.4, 0.2, 0.55, 'concreto', GRIS);
  caja(F1, 22.4, 5.9, 14.4, 0.2, 0.55, 'concreto', GRIS);
  caja(0.12, 22.4, 14.4, 16.4, 0.15, 0.75, 'concreto', 0x858480);
  cuad([0.12,14.39,0.15],[22.4,14.39,0.15],[22.4,14.39,0.55],[0.12,14.39,0.55],'concreto',GRIS2);
  caja(0.12, 22.4, 16.3, 16.42, 0.1, 0.8, 'liso', 0x5f5e5c);

  // ---------- side party walls: slab lines and parapets ----------
  [5.9, 8.4, 11.5, 14.4].forEach(y => {
    cuad([xl(0.6)-0.03,y-0.12,0.6],[xl(ZB)-0.03,y-0.12,ZB],[xl(ZB)-0.03,y+0.12,ZB],[xl(0.6)-0.03,y+0.12,0.6],'liso',GRIS2);
    cuad([xr(0.6)+0.03,y-0.12,0.6],[xr(ZB)+0.03,y-0.12,ZB],[xr(ZB)+0.03,y+0.12,ZB],[xr(0.6)+0.03,y+0.12,0.6],'liso',GRIS2);
  });
  [[xl, 0.2], [xr, -0.2]].forEach(s => {
    const f = s[0], d = s[1];
    cuad([f(0.6),15.6,0.6],[f(ZB),15.6,ZB],[f(ZB),16.4,ZB],[f(0.6),16.4,0.6],'concreto',GRIS);
    cuad([f(0.6)+d,15.6,0.6],[f(ZB)+d,15.6,ZB],[f(ZB)+d,16.4,ZB],[f(0.6)+d,16.4,0.6],'concreto',GRIS);
    cuad([f(0.6),16.4,0.6],[f(ZB),16.4,ZB],[f(ZB)+d,16.4,ZB],[f(0.6)+d,16.4,0.6],'liso',0x6a6966);
  });

  // ---------- back facade ----------
  const B0 = xl(ZB), B1 = xr(ZB);
  caja(B0, B1, 15.6, 16.4, ZB - 0.2, ZB, 'concreto', GRIS);
  [[3.6, 5.2], [6.4, 7.9], [9.0, 10.8], [12.1, 13.9]].forEach(f =>
    rejilla(B0 + 0.6, B1 - 0.6, f[0], f[1], 7, 1, (a0, a1, y0, y1) =>
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x34424c, marco: 0x4a4543, saliente: 0.04, nx: 2}),
      {margenX: 0.25}));
  ventana('fondo', 5, 8, 0.9, 2.5, ZB, {vidrio: 0x34424c, marco: 0x4a4543, saliente: 0.04, nx: 3});
  pano('fondo', 14, 17, 0, 2.6, ZB + 0.02, 'metal', 0x6d7073);

  // ---------- roof ----------
  baranda('frente', 0.3, 22.2, 16.4, 0.5, {alto: 0.45, color: 0x6b6d6e, cada: 1.8});
  caja(9.5, 14.5, 15.6, 18.1, 11, 16, 'concreto', 0x9a9892);
  caja(9.4, 14.6, 18.05, 18.2, 10.9, 16.1, 'liso', 0x6a6966);
  pano('frente', 10, 10.9, 15.6, 17.6, 10.98, 'metal', 0x55585a);
  ventana('frente', 12, 13.8, 16.6, 17.4, 11, {vidrio: 0x34424c, marco: 0x4a4543, nx: 2});
  caja(16.4, 17.6, 15.6, 17.7, 1.6, 2.8, 'liso', 0xb5b4b0);
  caja(5, 6.6, 15.6, 16.6, 18, 19.6, 'metal', 0x9da0a1);
  caja(7.2, 8.8, 15.6, 16.6, 18, 19.6, 'metal', 0x9da0a1);
  caja(16, 19, 15.6, 16.1, 17, 21, 'liso', 0x6a6966);
  techo(16.2, 18.8, 17.2, 20.8, 16.12, 'vidrio', 0x5a6c78);
}
