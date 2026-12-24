export const medidas = { ancho: 25.4, fondo: 16.9, alto: 17.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e4e0, JUNTA = 0x9b9c99, BEIGE = 0xbdb3a2, GRIS = 0xa8a69f;
  const MARCO = 0x858886, METAL = 0xa9adaf, OSC = 0x25282b, SOFITO = 0xb9b7b0;
  const V = [0x4d585c, 0x7d7664, 0x59646a, 0x8a806a, 0x465156, 0x6c6a60];

  // ---------- LOWER VOLUMES (street level and walkway level) ----------
  caja(0.2, 20.4, 0, 2.75, 2.6, 16.8, 'concreto', BEIGE);
  caja(0.2, 20.4, 2.75, 5.8, 2.9, 16.8, 'concreto', BEIGE);
  caja(20.4, 25.28, 0, 5.8, 0.5, 16.8, 'concreto', BEIGE);

  // ---------- UPPER CORE, stepped forward to the right ----------
  caja(0.6, 9.7, 5.8, 15.4, 2.3, 16.8, 'liso', BL);
  caja(9.7, 17.9, 5.8, 15.4, 1.6, 16.8, 'liso', BL);
  caja(17.9, 24.9, 5.8, 15.4, 0.6, 16.8, 'liso', BL);
  // right party wall and pier
  caja(24.9, 25.28, 5.8, 16.1, 0.02, 16.8, 'liso', BL);
  // blank rear part of left side
  caja(0.12, 0.62, 5.8, 15.4, 7, 16.8, 'liso', BL);

  // ---------- WHITE SPANDREL BANDS ----------
  const chaflan = (xa, za, xb, zb, zi, y0, y1) => {
    cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'liso', 0xd6d7d4);
    cuad([xa, y1, za], [xb, y1, zb], [xb, y1, zi], [xa, y1, zi], 'liso', BL);
    cuad([xa, y0, za], [xb, y0, zb], [xb, y0, zi], [xa, y0, zi], 'liso', SOFITO);
  };
  const bandas = [[5.8, 7.35], [8.7, 10.25], [11.6, 13.15], [14.5, 15.4]];
  bandas.forEach(([y0, y1], k) => {
    caja(0.12, 8.9, y0, y1, 1.72, 2.4, 'liso', BL);
    caja(9.6, 16.9, y0, y1, 1.02, 1.8, 'liso', BL);
    caja(17.7, 24.9, y0, y1, 0.02, 0.8, 'liso', BL);
    caja(0.12, 0.7, y0, y1, 2.4, 7, 'liso', BL);
    chaflan(8.9, 1.72, 9.6, 1.02, 2.4, y0, y1);
    chaflan(16.9, 1.02, 17.7, 0.02, 1.7, y0, y1);
    const yt = k === 3 ? 16.1 : y1;
    // panel joints
    [[4.5, 1.72], [8.88, 1.72], [13.2, 1.02], [16.88, 1.02], [21.3, 0.02]].forEach(([x, z]) =>
      pano('frente', x - 0.02, x + 0.02, y0, yt, z - 0.012, 'liso', JUNTA));
    pano('izq', 4.4, 4.44, y0, yt, 0.108, 'liso', JUNTA);
    // drip line along the foot of each band
    pano('frente', 0.12, 8.9, y0, y0 + 0.05, 1.706, 'liso', 0xb4b5b1);
    pano('frente', 9.6, 16.9, y0, y0 + 0.05, 1.006, 'liso', 0xb4b5b1);
    pano('frente', 17.7, 24.9, y0, y0 + 0.05, 0.006, 'liso', 0xb4b5b1);
  });

  // ---------- PARAPET AND ROOF ----------
  const P0 = 15.4, P1 = 16.1;
  caja(0.12, 8.9, P0, P1, 1.72, 1.94, 'liso', BL);
  caja(9.6, 16.9, P0, P1, 1.02, 1.24, 'liso', BL);
  caja(17.7, 24.9, P0, P1, 0.02, 0.24, 'liso', BL);
  chaflan(8.9, 1.72, 9.6, 1.02, 1.94, P0, P1);
  cuad([8.9, P0, 1.94], [9.6, P0, 1.24], [9.6, P1, 1.24], [8.9, P1, 1.94], 'liso', BL);
  chaflan(16.9, 1.02, 17.7, 0.02, 1.24, P0, P1);
  cuad([16.9, P0, 1.24], [17.7, P0, 0.24], [17.7, P1, 0.24], [16.9, P1, 1.24], 'liso', BL);
  caja(0.12, 0.34, P0, P1, 1.94, 16.8, 'liso', BL);
  caja(0.34, 24.9, P0, P1, 16.58, 16.8, 'liso', BL);
  techo(0.34, 9.7, 2.4, 16.58, 15.42, 'concreto', 0x85837d);
  techo(9.7, 17.9, 1.8, 16.58, 15.42, 'concreto', 0x85837d);
  techo(17.9, 24.9, 0.8, 16.58, 15.42, 'concreto', 0x85837d);
  // stair / machine room set back, not visible from the street
  caja(10.5, 15.5, 15.4, 17.2, 10, 14.5, 'liso', 0xd2d1cb);
  caja(10.4, 15.6, 17.2, 17.3, 9.9, 14.6, 'concreto', 0x85837d);
  ventana('fondo', 11.2, 12.6, 16.1, 16.9, 14.5, {vidrio: V[0], marco: MARCO});
  pano('izq', 11.5, 12.4, 15.42, 17.1, 10.48, 'metal', 0x73777a);

  // ---------- RIBBON WINDOWS, 3 office floors ----------
  const pisos = [[7.35, 8.7], [10.25, 11.6], [13.15, 14.5]];
  const tira = (cara, a0, a1, y0, y1, p, n, s) => {
    rejilla(a0, a1, y0, y1, n, 1, (b0, b1, c0, c1, i) => {
      ventana(cara, b0, b1, c0, c1, p, {
        vidrio: V[(i * 2 + s * 3 + (i >> 1)) % V.length],
        marco: MARCO, grosor: 0.05, saliente: 0.06, nx: (i + s) % 3 === 0 ? 2 : 1
      });
    }, {margenX: 0, margenY: 0});
  };
  const vidrioObl = (xa, za, xb, zb, y0, y1, c) => {
    cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'vidrio', c);
    caja(xa - 0.04, xa + 0.04, y0, y1, za - 0.06, za + 0.04, 'metal', MARCO);
    caja(xb - 0.04, xb + 0.04, y0, y1, zb - 0.06, zb + 0.04, 'metal', MARCO);
  };
  pisos.forEach(([y0, y1], k) => {
    tira('frente', 0.6, 9.1, y0, y1, 2.3, 6, k);
    vidrioObl(9.1, 2.3, 9.7, 1.6, y0, y1, V[2]);
    tira('frente', 9.7, 17.1, y0, y1, 1.6, 6, k + 1);
    vidrioObl(17.1, 1.6, 17.9, 0.6, y0, y1, V[0]);
    tira('frente', 17.9, 24.9, y0, y1, 0.6, 5, k + 2);
    tira('izq', 2.3, 7, y0, y1, 0.6, 3, k);
    caja(0.55, 0.65, y0, y1, 2.24, 2.34, 'metal', MARCO);
  });

  // ---------- WALKWAY ----------
  caja(0.12, 16.5, 2.75, 3.05, 1.1, 2.95, 'concreto', GRIS);
  caja(16.5, 20.4, 2.75, 3.05, 2.3, 2.95, 'concreto', GRIS);
  baranda('frente', 0.17, 16.45, 3.05, 1.16, {alto: 1.0, color: METAL, cada: 1.36});
  caja(0.17, 16.45, 3.36, 3.4, 1.14, 1.18, 'metal', METAL);
  caja(0.17, 16.45, 3.69, 3.73, 1.14, 1.18, 'metal', METAL);
  baranda('izq', 1.16, 2.85, 3.05, 0.17, {alto: 1.0, color: METAL, cada: 0.85});
  baranda('frente', 16.55, 20.35, 3.05, 2.35, {alto: 1.0, color: METAL, cada: 1.27});

  // ---------- STAIR, descending to the right ----------
  const N = 15, xs = 16.5, paso = 0.235, alt = 3.05 / N;
  for (let i = 0; i < N; i++) {
    const t = 3.05 - i * alt;
    caja(xs + i * paso, xs + (i + 1) * paso, Math.max(0, t - 0.42), t, 1.18, 2.2, 'concreto', 0x99968e);
  }
  const xe = xs + N * paso;
  [1.12, 2.24].forEach(z => {
    caja(xs, xs + 0.12, 2.6, 3.05, z - 0.04, z + 0.04, 'concreto', GRIS);
    cuad([xs, 2.5, z], [xe, 0, z], [xe, 0.3, z], [xs, 3.15, z], 'concreto', 0xb5b1a7);
    [0.4, 0.7, 1.0].forEach(h =>
      cuad([xs, 3.05 + h, z], [xe, 0.2 + h, z], [xe, 0.26 + h, z], [xs, 3.11 + h, z], 'metal', METAL));
    for (let i = 0; i <= 4; i++) {
      const f = i / 4, x = xs + 0.03 + f * (xe - xs - 0.06), y = 3.05 - f * 2.85;
      caja(x - 0.025, x + 0.025, Math.max(0, y - 0.15), y + 1.03, z - 0.025, z + 0.025, 'metal', METAL);
    }
  });

  // ---------- UPPER SHOPS (walkway level) ----------
  const zs = 2.9;
  const letrero = (a0, a1, y0, y1, z0, z1, txt, fondo, tinta) => {
    caja(a0, a1, y0, y1, z0, z1, 'liso', fondo);
    aviso('frente', a0 + 0.03, a1 - 0.03, y0 + 0.03, y1 - 0.03, z0 - 0.015, txt, {fondo, tinta});
  };
  [0.32, 4.45, 8.72, 12.8, 16.45, 20.2].forEach(x =>
    caja(x - 0.15, x + 0.15, 3.05, 5.8, 2.5, 2.95, 'concreto', 0xc8bfae));
  letrero(0.5, 4.28, 5.05, 5.75, 2.6, 2.92, 'CAMBIOS MONEDA', 0x24522f, 0xffffff);
  letrero(4.62, 8.55, 5.05, 5.75, 2.6, 2.92, 'OPTICA Savi', 0x1d2650, 0xf5c52c);
  letrero(8.9, 12.62, 5.05, 5.75, 2.6, 2.92, 'COMPULABS', 0xb9d2e8, 0x1f4f9c);
  caja(12.95, 16.3, 5.05, 5.75, 2.6, 2.92, 'liso', 0x1d2030);
  letrero(16.6, 20.05, 5.32, 5.75, 2.6, 2.92, 'Incolservice', 0x55585a, 0xe8e8e8);
  letrero(16.6, 19.4, 4.85, 5.3, 2.6, 2.92, 'SERVICIO TECNICO', 0x4b3d22, 0xf0d23a);

  ventana('frente', 1.0, 4.2, 3.55, 5.0, zs, {vidrio: 0x3c5a64, marco: 0x6f7475, nx: 3});
  aviso('frente', 2.7, 3.9, 4.45, 4.85, zs - 0.09, 'CAMBIO', {fondo: 0x240808, tinta: 0xff4632});
  aviso('frente', 1.15, 2.0, 4.0, 4.85, zs - 0.09, 'SE VENDE', {fondo: 0xe6e6e2, tinta: 0x333333});
  ventana('frente', 4.9, 6.9, 3.5, 4.75, zs, {vidrio: 0x426275, marco: 0xd2d2cc, nx: 2});
  ventana('frente', 7.4, 8.45, 3.08, 5.0, zs, {vidrio: 0x4d7180, marco: 0xd2d2cc, ny: 2});
  ventana('frente', 8.95, 10.1, 3.08, 4.6, zs, {vidrio: 0x435b69, marco: 0xd8d8d4, nx: 2});
  ventana('frente', 10.2, 12.55, 3.35, 5.0, zs, {vidrio: 0x506570, marco: 0xd8d8d4, nx: 2});
  aviso('frente', 8.95, 10.8, 4.62, 5.0, zs - 0.09, 'PARA SU PC', {fondo: 0x10252c, tinta: 0x62dbea});
  ventana('frente', 13.0, 14.2, 3.08, 5.0, zs, {vidrio: 0x2f3a40, marco: 0x4c4f50, ny: 2});
  ventana('frente', 14.25, 16.25, 3.08, 5.0, zs, {vidrio: 0x394349, marco: 0x4c4f50, nx: 2});
  aviso('frente', 14.8, 15.6, 4.05, 4.6, zs - 0.09, 'ARRIENDA', {fondo: 0xe8e8e4, tinta: 0xc02a26});
  ventana('frente', 16.65, 19.0, 3.3, 4.8, zs, {vidrio: 0x46606d, marco: 0x8a8d8d, nx: 2});
  ventana('frente', 19.1, 20.0, 3.08, 4.8, zs, {vidrio: 0x37454c, marco: 0x8a8d8d});

  // ---------- LOWER SHOPS ----------
  const zb = 2.6;
  [0.32, 3.95, 5.62, 8.5, 11.45, 12.8, 16.6].forEach(x =>
    caja(x - 0.1, x + 0.1, 0, 2.75, 2.3, 2.65, 'concreto', 0xc8bfae));
  // corner shop on brick base
  caja(0.42, 3.85, 0, 0.5, 2.25, 2.62, 'ladrillo', 0x7d5040);
  caja(0.42, 1.8, 2.2, 2.72, 2.4, 2.62, 'liso', 0xb8262b);
  caja(1.8, 3.85, 2.2, 2.72, 2.4, 2.62, 'liso', 0x223a80);
  ventana('frente', 0.45, 3.0, 0.5, 2.18, zb, {vidrio: 0x3b5269, marco: 0x9ba0a2, nx: 3});
  ventana('frente', 3.05, 3.82, 0.5, 2.18, zb, {vidrio: 0x827750, marco: 0x9ba0a2});
  // doorway
  pano('frente', 4.05, 5.52, 0, 2.7, zb - 0.015, 'liso', 0x23273a);
  ventana('frente', 4.2, 5.4, 0.02, 2.3, zb - 0.02, {vidrio: 0x27303b, marco: 0x525a66, nx: 2});
  // drugstore
  letrero(5.72, 8.4, 2.1, 2.72, 2.35, 2.62, 'Drogueria LAGOFARMA', 0x267b86, 0xffffff);
  ventana('frente', 5.72, 8.4, 0.55, 2.08, zb, {vidrio: 0x6f98a4, marco: 0x2c6da0, nx: 4, ny: 3});
  letrero(5.72, 8.4, 0.05, 0.53, 2.45, 2.62, 'DOMICILIOS 467 4707', 0x2374ac, 0xffffff);
  // Western Union
  letrero(8.6, 9.75, 2.15, 2.72, 2.35, 2.62, 'GIROS', 0xc62e2e, 0xffffff);
  letrero(9.75, 11.35, 2.15, 2.72, 2.35, 2.62, 'Western Union', 0xf2d92b, 0x151515);
  ventana('frente', 8.6, 11.35, 0.1, 2.12, zb, {vidrio: 0x25292b, marco: 0x323536, nx: 2});
  aviso('frente', 8.75, 9.85, 0.75, 1.35, zb - 0.09, 'Western Union', {fondo: 0x17191a, tinta: 0xf2d92b});
  aviso('frente', 10.1, 11.25, 0.25, 1.25, zb - 0.09, 'GIROS', {fondo: 0xf2d92b, tinta: 0x151515});
  // narrow door, phone shops
  ventana('frente', 11.6, 12.65, 0.02, 2.6, zb, {vidrio: 0x363d3e, marco: 0x787c7a, nx: 2});
  ventana('frente', 12.95, 14.3, 0.02, 2.15, zb, {vidrio: 0x3b4242, marco: 0x909493, nx: 2});
  letrero(12.95, 14.95, 2.15, 2.72, 2.2, 2.62, 'wefone', 0xe9edf0, 0x2359ad);
  caja(14.35, 14.95, 0, 2.15, 2.4, 2.62, 'liso', 0xdadddd);
  letrero(14.97, 16.48, 2.15, 2.72, 2.35, 2.62, 'HUAWEI', 0x17191b, 0xf0f0f0);
  ventana('frente', 14.97, 16.48, 0.02, 2.12, zb, {vidrio: 0x24292c, marco: 0x5a5f61, nx: 4});
  // shop behind the stair
  ventana('frente', 16.75, 20.3, 0.05, 2.15, zb, {vidrio: 0x2c363c, marco: 0x5a5f61, nx: 4});
  letrero(16.75, 20.3, 2.2, 2.7, 2.35, 2.62, 'CELULARES', 0x182c80, 0x9fd0ff);

  // ---------- RIGHT UNIT: glazed showroom over Sentho ----------
  rejilla(20.55, 25.0, 3.3, 5.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.5, {vidrio: 0x778487, marco: 0xa9aaa5, grosor: 0.05});
  }, {margenX: 0, margenY: 0});
  ventana('izq', 0.6, 2.25, 3.3, 5.7, 20.4, {vidrio: 0x778487, marco: 0xa9aaa5, grosor: 0.05});
  aviso('frente', 21.9, 23.1, 4.5, 5.25, 0.41, 'ARRIENDA', {fondo: 0xf0f0ec, tinta: 0xc82822});
  caja(25.0, 25.28, 0, 5.8, 0.02, 0.52, 'liso', 0xd5d3cc);

  const MAD = 0x6d4a34;
  caja(20.42, 25.0, 2.5, 3.28, 0.06, 0.52, 'liso', MAD);
  caja(20.42, 24.0, 2.55, 3.25, 0.01, 0.08, 'liso', 0x2c8a58);
  aviso('frente', 20.45, 23.97, 2.58, 3.22, -0.005, 'sentho', {fondo: 0x2c8a58, tinta: 0xffffff});
  caja(20.42, 20.72, 0, 2.5, 0.1, 0.52, 'liso', MAD);
  caja(24.6, 25.0, 0, 2.5, 0.1, 0.52, 'liso', MAD);
  caja(22.0, 22.12, 0, 2.5, 0.2, 0.52, 'liso', MAD);
  caja(20.72, 24.6, 0, 0.18, 0.2, 0.52, 'liso', OSC);
  ventana('frente', 20.75, 22.0, 0.18, 2.48, 0.5, {vidrio: 0x47524f, marco: MAD});
  ventana('frente', 22.12, 24.58, 0.18, 2.48, 0.5, {vidrio: 0x3b4644, marco: 0x2f3232, nx: 3});

  // ---------- BACK FACADE (inferred) ----------
  pisos.forEach(([y0, y1], k) => {
    rejilla(1.2, 24.2, y0, y1, 8, 1, (a0, a1, c0, c1, i) => {
      ventana('fondo', a0, a1, c0, c1, 16.8, {vidrio: V[(i + k * 2) % V.length], marco: MARCO, nx: 2});
    }, {margenX: 0.35, margenY: 0});
  });
  rejilla(1.2, 24.2, 3.9, 5.1, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 16.8, {vidrio: V[0], marco: MARCO, nx: 2});
  }, {margenX: 0.8, margenY: 0});
  pano('fondo', 4, 5.1, 0, 2.2, 16.82, 'metal', 0x62676a);
  pano('fondo', 17, 19.6, 0, 2.5, 16.82, 'metal', 0x7b7f80);
}
