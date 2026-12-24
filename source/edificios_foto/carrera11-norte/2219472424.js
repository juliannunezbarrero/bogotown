export const medidas = { ancho: 18.1, fondo: 42.2, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 18.1, D = 42.2;
  const BR = 0x9c614a, BR2 = 0x8c5440, BR3 = 0xa86c54, CAP = 0x74483a;
  const GL = 0x39424a, GL2 = 0x6f787a, GLD = 0x23292d, MA = 0x2b2623;
  const HP = 2.75, Y0 = 3.2, YT = 14.3, YP = 14.95, ZF = 18, ZR = 24;
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'concreto', c);

  // ---------- main volumes ----------
  caja(0, W, 0, 2.9, 1.8, ZF, 'ladrillo', BR2);          // recessed ground floor
  caja(0, W, 2.9, YT, 0, ZF, 'ladrillo', BR);            // front block
  caja(4, 14, 0, YT, ZF, ZR, 'ladrillo', BR);            // link between light courts
  caja(0, W, 0, YT, ZR, D, 'ladrillo', BR);              // rear block
  soffit(0, W, 0, 1.8, 2.89, 0x8d857a);

  // ---------- roof and parapets ----------
  techo(0.25, W - 0.25, 0.25, ZF - 0.25, YT + 0.02, 'concreto', 0x8b857c);
  techo(4.2, 13.8, ZF - 0.25, ZR + 0.25, YT + 0.02, 'concreto', 0x8b857c);
  techo(0.25, W - 0.25, ZR + 0.25, D - 0.25, YT + 0.02, 'concreto', 0x8b857c);
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, YT, YP - 0.08, z0, z1, 'ladrillo', BR);
    caja(x0, x1, YP - 0.08, YP, z0, z1, 'concreto', CAP);
  };
  par(0, W, 0, 0.25);
  par(0, 0.25, 0.25, ZF);
  par(W - 0.25, W, 0.25, ZF);
  par(0.25, 4, ZF - 0.25, ZF);
  par(14, W - 0.25, ZF - 0.25, ZF);
  par(4, 4.25, ZF, ZR);
  par(13.75, 14, ZF, ZR);
  par(0, 4, ZR, ZR + 0.25);
  par(14, W, ZR, ZR + 0.25);
  par(0, 0.25, ZR + 0.25, D);
  par(W - 0.25, W, ZR + 0.25, D);
  par(0.25, W - 0.25, D - 0.25, D);

  // ---------- facade pilasters, down to the ground ----------
  const pil = [[0, 0.4], [3.0, 3.75], [6.15, 7.0], [10.75, 11.45], [12.8, 13.5], [17.5, 18.1]];
  for (const [a, b] of pil) {
    caja(a, b, 0, YP, -0.35, 0, 'ladrillo', BR3);
    caja(a, b, 0, 2.9, 0, 0.45, 'ladrillo', BR2);
    caja(a, b, YP, YP + 0.07, -0.35, 0.25, 'concreto', CAP);
  }

  // ---------- upper floor windows ----------
  const bays = [[0.5, 2.9, 3], [3.9, 6.05, 3], [8.1, 10.6, 3], [11.6, 12.7, 2]];
  for (let i = 0; i < 4; i++) {
    const y = Y0 + i * HP;
    bays.forEach(([a, b, n], k) => {
      // slightly projecting brick spandrel with sill
      caja(a - 0.1, b + 0.1, y - 0.25, y + 0.85, -0.16, 0, 'ladrillo', BR);
      caja(a - 0.1, b + 0.1, y + 0.85, y + 0.93, -0.22, 0, 'ladrillo', BR2);
      ventana('frente', a, b, y + 0.95, y + 2.42, 0,
        {vidrio: (i + k) % 3 === 1 ? GL2 : GL, marco: MA, nx: n, ny: 1});
    });
  }

  // continuous dark glazed vertical strip (stairs)
  ventana('frente', 7.05, 7.95, 3.1, 13.9, 0, {vidrio: GLD, marco: MA, nx: 2, ny: 12});

  // ---------- right-hand projecting bay ----------
  caja(15.15, 17.5, 2.9, YP, -0.25, 0, 'ladrillo', BR);
  soffit(15.15, 17.5, -0.25, 0, 2.89, 0x8d857a);
  for (let i = 0; i < 4; i++) {
    const y = Y0 + i * HP;
    caja(15.1, 17.5, y - 0.3, y + 0.88, -0.7, -0.25, 'ladrillo', BR3);
    caja(15.1, 17.5, y + 0.88, y + 0.95, -0.74, -0.25, 'ladrillo', BR2);
    soffit(15.1, 17.5, -0.7, -0.25, y - 0.31, BR2);
    ventana('frente', 15.25, 17.4, y + 0.97, y + 2.42, -0.25,
      {vidrio: i === 0 || i === 3 ? 0x8d9291 : GL2, marco: MA, nx: 3, ny: 1});
    if (i < 3) {
      caja(13.5, 15.1, y - 0.3, y + 0.6, -0.2, 0, 'ladrillo', BR);
      ventana('frente', 13.6, 15.05, y + 0.65, y + 2.42, 0,
        {vidrio: GLD, marco: MA, nx: 2, ny: 1});
    }
  }
  caja(15.1, 17.5, 13.95, YP, -0.7, -0.25, 'ladrillo', BR3);
  caja(15.1, 17.5, YP, YP + 0.07, -0.74, 0.25, 'concreto', CAP);
  soffit(15.1, 17.5, -0.7, -0.25, 13.94, BR2);

  // top-floor box window with glazed corners
  const bx0 = 13.3, bx1 = 15.1, bz = -1.25;
  caja(bx0, bx1, 11.0, 12.35, bz, 0, 'ladrillo', BR3);
  caja(bx0 + 0.08, bx1 - 0.08, 12.35, 13.95, bz + 0.08, 0, 'vidrio', GL);
  caja(bx0, bx1, 13.95, YP + 0.1, bz, 0, 'ladrillo', BR3);
  caja(bx0, bx1, YP + 0.1, YP + 0.18, bz, 0.25, 'concreto', CAP);
  soffit(bx0, bx1, bz, 0, 10.99, BR2);
  soffit(bx0, bx1, bz, 0, 13.94, BR2);
  ventana('frente', bx0 + 0.05, bx1 - 0.05, 12.35, 13.95, bz + 0.08, {vidrio: GL2, marco: MA, nx: 2, ny: 1});
  ventana('izq', bz + 0.1, -0.36, 12.35, 13.95, bx0 + 0.08, {vidrio: GL, marco: MA});
  ventana('der', bz + 0.1, -0.72, 12.35, 13.95, bx1 - 0.08, {vidrio: GL, marco: MA});

  // ---------- ground floor ----------
  caja(0, W, 2.6, 2.95, -0.1, 0.3, 'ladrillo', BR2);     // edge beam
  const gf = [[0.5, 2.9, 3], [3.9, 6.05, 3], [11.6, 12.7, 2], [13.6, 17.4, 4]];
  for (const [a, b, n] of gf) {
    ventana('frente', a, b, 0.85, 2.55, 1.8, {vidrio: GLD, marco: MA, nx: n, ny: 1});
    caja(a - 0.1, b + 0.1, 0, 0.75, 0.05, 0.4, 'ladrillo', BR3);
    caja(a - 0.1, b + 0.1, 0.75, 0.82, 0.0, 0.45, 'concreto', 0x9b8f82);
  }
  // main entrance
  caja(7.0, 10.7, 0, 0.15, 0.2, 1.8, 'concreto', 0x9c968c);
  ventana('frente', 7.2, 8.2, 0.15, 2.5, 1.8, {vidrio: GLD, marco: MA});
  ventana('frente', 8.25, 9.65, 0.15, 2.5, 1.8, {vidrio: GL, marco: 0x4a3a30, nx: 2, grosor: 0.1});
  ventana('frente', 9.7, 10.6, 0.15, 2.5, 1.8, {vidrio: GLD, marco: MA});

  // downpipe at the joint with the right-hand neighbour
  caja(17.93, 18.03, 0, YP, -0.45, -0.35, 'metal', 0x4a352d);

  // ---------- chimneys and rooftop elements ----------
  const chim = (x0, x1, z0, z1, h) => {
    caja(x0, x1, YT, h - 0.32, z0, z1, 'ladrillo', BR3);
    caja(x0 - 0.1, x1 + 0.1, h - 0.32, h - 0.14, z0 - 0.1, z1 + 0.1, 'ladrillo', BR2);
    caja(x0, x1, h - 0.14, h, z0, z1, 'concreto', CAP);
  };
  chim(3.0, 4.0, 0.6, 1.6, 16.2);
  chim(6.1, 7.2, 0.6, 1.7, 16.4);
  chim(12.5, 13.8, 0.6, 1.8, 16.6);
  chim(5, 6.1, 29, 30.1, 16.3);
  chim(12, 13.1, 29, 30.1, 16.3);
  // stair and lift housing
  caja(7, 11, YT, 16.3, 12, 17, 'ladrillo', BR2);
  caja(6.9, 11.1, 16.3, 16.42, 11.9, 17.1, 'concreto', 0x7d766d);
  pano('frente', 8.4, 9.4, YT + 0.02, 16.1, 11.98, 'metal', 0x5b5650);
  // skylights
  for (const z of [6, 9]) {
    caja(3, 5, YT, YT + 0.35, z, z + 1.5, 'concreto', 0x9a948a);
    techo(3.1, 4.9, z + 0.1, z + 1.4, YT + 0.37, 'vidrio', GL2);
  }
  // roof railing near the right end
  baranda('frente', 14.3, W - 0.05, YP + 0.07, 0.2, {alto: 0.9, color: 0x55504b, cada: 0.3});
  baranda('der', 0.25, 5, YP, W - 0.1, {alto: 0.9, color: 0x55504b, cada: 0.35});

  // ---------- side facades: party walls with slab bands ----------
  for (let i = 0; i < 5; i++) {
    const y = i < 4 ? Y0 + i * HP - 0.25 : YT - 0.2;
    for (const [z0, z1] of [[0.05, ZF - 0.05], [ZR + 0.05, D - 0.05]]) {
      pano('izq', z0, z1, y, y + 0.22, -0.0 + 0.0, 'ladrillo', BR2);
      pano('der', z0, z1, y, y + 0.22, W, 'ladrillo', BR2);
    }
  }

  // ---------- light courts ----------
  for (let i = 0; i < 5; i++) {
    const y = i === 0 ? 0.1 : Y0 + (i - 1) * HP;
    const a = y + 0.95, b = y + 2.35;
    for (const [x0, x1] of [[0.9, 3.1], [15, 17.2]]) {
      ventana('fondo', x0, x1, a, b, ZF, {vidrio: GL, marco: MA, nx: 2});
      ventana('frente', x0, x1, a, b, ZR, {vidrio: GL, marco: MA, nx: 2});
    }
    ventana('izq', 19.8, 22.2, a, b, 4, {vidrio: GL2, marco: MA, nx: 2});
    ventana('der', 19.8, 22.2, a, b, 14, {vidrio: GL2, marco: MA, nx: 2});
  }

  // ---------- back facade ----------
  const back = [[0.8, 3.6, 3], [4.6, 6.8, 2], [7.8, 10.3, 3], [11.3, 13.5, 2], [14.5, 17.3, 3]];
  for (let i = 0; i < 4; i++) {
    const y = Y0 + i * HP;
    pano('fondo', 0, W, y - 0.25, y - 0.03, D, 'ladrillo', BR2);
    back.forEach(([a, b, n], k) => {
      ventana('fondo', a, b, y + 0.95, y + 2.42, D,
        {vidrio: (i + k) % 3 === 0 ? GL2 : GL, marco: MA, nx: n, saliente: 0});
    });
  }
  back.forEach(([a, b, n], k) => {
    ventana('fondo', a, b, k === 2 ? 0.1 : 0.9, 2.5, D, {vidrio: GLD, marco: MA, nx: n, saliente: 0});
  });
}
