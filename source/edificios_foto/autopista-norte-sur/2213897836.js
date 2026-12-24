export const medidas = { ancho: 92.1, fondo: 71.1, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdfe0dd, CLARO = 0xc9cbc9, PIEDRA = 0x8f908d, JUNTA = 0x747572;
  const NARANJA = 0xe0592a, AMARILLO = 0xd9962b, AZUL = 0x27386f, GRIS = 0x66727d;
  const OSCURO = 0x34383b, CORTINA = 0x7d8285, VIDRIO = 0x2c3a42, ROJO = 0xc93426;

  // ---------- Low service building at the back of the forecourt ----------
  const F = 46, B = 60, L = 3, R = 89, H = 4.0, HP = 4.5;
  caja(L, R, 0, H, F, B, 'liso', BLANCO);
  // parapet and coping
  caja(L, R, H, HP, F, F + 0.25, 'liso', BLANCO);
  caja(L, R, H, HP, B - 0.25, B, 'liso', BLANCO);
  caja(L, L + 0.25, H, HP, F + 0.25, B - 0.25, 'liso', BLANCO);
  caja(R - 0.25, R, H, HP, F + 0.25, B - 0.25, 'liso', BLANCO);
  techo(L + 0.25, R - 0.25, F + 0.25, B - 0.25, H + 0.02, 'concreto', 0x9a9b98);
  caja(L, 62, 3.35, HP + 0.05, F - 0.35, F, 'liso', CLARO);
  caja(L, 62, HP + 0.05, HP + 0.13, F - 0.42, F + 0.1, 'liso', 0xaeb1b0);
  caja(72, R, HP, HP + 0.1, F - 0.1, F + 0.3, 'liso', 0xaeb1b0);

  // ---------- Station slabs: carry the pump islands and join them to the service building ----------
  caja(47, 61, 0, 0.05, 5.5, F, 'concreto', 0x8b8d8c);
  caja(9, 22, 0, 0.05, 6.5, F, 'concreto', 0x8b8d8c);

  // split-face block piers with courses
  function pilar(a, b){
    caja(a, b, 0, 3.35, F - 0.25, F, 'concreto', PIEDRA);
    for (let y = 0.4; y < 3.3; y += 0.4) {
      pano('frente', a, b, y, y + 0.035, F - 0.265, 'liso', JUNTA);
    }
  }
  [[3, 4.2], [11, 12.6], [20, 22.4], [26.5, 29.2], [35.5, 37.2], [43, 44.6], [50.5, 52], [57.5, 59]]
    .forEach(p => pilar(p[0], p[1]));

  function cortina(a, b){
    pano('frente', a, b, 0.05, 3.0, F - 0.03, 'metal', CORTINA);
    for (let y = 0.25; y < 3.0; y += 0.25) {
      pano('frente', a, b, y, y + 0.04, F - 0.045, 'metal', 0x5d6265);
    }
    caja(a, b, 3.0, 3.35, F - 0.15, F, 'metal', 0x63686b);
  }

  // bay 1: dark glazed front
  ventana('frente', 4.3, 10.9, 0.5, 3.2, F, { vidrio: VIDRIO, marco: 0x4b4f52, nx: 5, ny: 2 });
  // bay 2: glazed office
  ventana('frente', 12.7, 19.9, 0.5, 3.2, F, { vidrio: VIDRIO, marco: 0x4b4f52, nx: 5, ny: 2 });
  // bay 3: shop with blue sign
  ventana('frente', 22.5, 24.3, 0.05, 2.7, F, { vidrio: 0x34454e, marco: 0xe6e6e2, nx: 2 });
  ventana('frente', 24.4, 26.4, 0.05, 2.7, F, { vidrio: VIDRIO, marco: 0xe6e6e2 });
  pano('frente', 24.7, 25.4, 1.0, 2.1, F - 0.08, 'liso', 0xd8c65a);
  caja(22.4, 26.5, 2.75, 3.75, F - 0.5, F, 'liso', AZUL);
  aviso('frente', 22.5, 26.4, 2.85, 3.65, F - 0.52, 'PosWeb', { fondo: AZUL, tinta: 0xffffff });
  // bay 4: dark shutter
  pano('frente', 29.3, 35.4, 0.05, 3.3, F - 0.03, 'metal', OSCURO);
  for (let x = 29.8; x < 35.3; x += 0.5) {
    pano('frente', x, x + 0.05, 0.05, 3.3, F - 0.045, 'metal', 0x50565a);
  }
  aviso('frente', 35.95, 36.55, 1.0, 2.8, F - 0.3, 'GNV', { fondo: ROJO, tinta: 0xffffff });
  // bay 5: shutter with orange sign
  cortina(37.3, 42.9);
  caja(38.4, 41.6, 3.6, 4.2, F - 0.45, F - 0.35, 'liso', NARANJA);
  aviso('frente', 38.45, 41.55, 3.65, 4.15, F - 0.47, 'LUBRICANTES', { fondo: NARANJA, tinta: 0xffffff });
  // bay 6: shutter
  cortina(44.7, 50.4);
  // bay 7: convenience shop
  ventana('frente', 52.1, 55.2, 0.4, 3.1, F, { vidrio: VIDRIO, marco: 0xe6e6e2, nx: 3 });
  ventana('frente', 55.3, 57.4, 0.05, 3.1, F, { vidrio: 0x34454e, marco: 0xe6e6e2, nx: 2 });
  caja(58.2, 61.8, 3.4, 4.3, F - 0.5, F - 0.35, 'liso', AZUL);
  aviso('frente', 58.3, 61.7, 3.5, 4.2, F - 0.52, 'Oko', { fondo: AZUL, tinta: 0xffffff });
  ventana('frente', 59.3, 61.6, 0.05, 2.6, F, { vidrio: VIDRIO, marco: 0xe6e6e2, nx: 2 });

  // curved block wall
  const N = 8, cx0 = 62, cx1 = 72, HC = 4.1;
  const curva = i => [cx0 + (cx1 - cx0) * i / N, F - 0.3 - 2.0 * Math.sin(Math.PI * i / N)];
  for (let i = 0; i < N; i++) {
    const a = curva(i), b = curva(i + 1);
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], HC, b[1]], [a[0], HC, a[1]], 'concreto', PIEDRA);
    cuad([a[0], HC, a[1]], [b[0], HC, b[1]], [b[0], HC, F], [a[0], HC, F], 'concreto', CLARO);
    for (let y = 0.4; y < HC; y += 0.4) {
      cuad([a[0], y, a[1] - 0.02], [b[0], y, b[1] - 0.02],
           [b[0], y + 0.035, b[1] - 0.02], [a[0], y + 0.035, a[1] - 0.02], 'liso', JUNTA);
    }
  }
  caja(cx0, cx0 + 0.15, 0, HC, F - 0.3, F, 'concreto', PIEDRA);
  caja(cx1 - 0.15, cx1, 0, HC, F - 0.3, F, 'concreto', PIEDRA);

  // white right-hand block with the natural gas price sign
  caja(74, 83.4, 2.65, 4.2, F - 0.18, F, 'liso', AZUL);
  aviso('frente', 74.1, 83.3, 3.75, 4.15, F - 0.2, 'Gas natural vehicular', { fondo: AZUL, tinta: 0xffffff });
  aviso('frente', 74.1, 79.3, 2.7, 3.72, F - 0.2, '2519', { fondo: 0xf0d02c, tinta: 0x17191c });
  aviso('frente', 79.4, 83.3, 2.7, 3.72, F - 0.2, 'GNV', { fondo: AZUL, tinta: 0xffffff });
  ventana('frente', 79.2, 83.6, 0.3, 2.4, F, { vidrio: VIDRIO, marco: 0x8c9092, nx: 3 });
  pano('frente', 85.2, 86.3, 0.05, 2.25, F - 0.03, 'metal', 0x858a8c);
  pano('frente', 72.1, 88.9, 0, 0.3, F - 0.02, 'liso', 0x9a9c9a);

  // side and back walls
  for (let i = 0; i < 3; i++) {
    const z = F + 2 + i * 4;
    ventana('izq', z, z + 2, 2.1, 3.1, L, { vidrio: VIDRIO, marco: 0x8c9092, nx: 2 });
    ventana('der', z, z + 2, 2.1, 3.1, R, { vidrio: VIDRIO, marco: 0x8c9092, nx: 2 });
  }
  for (let x = 44; x < 86; x += 5) {
    ventana('fondo', x, x + 2.2, 2.2, 3.1, B, { vidrio: VIDRIO, marco: 0x8c9092, nx: 2 });
  }
  pano('fondo', 41.7, 42.8, 0.05, 2.2, B + 0.03, 'metal', 0x70767a);

  // rear store
  caja(12, 40, 0, 3.7, B, 69.5, 'liso', CLARO);
  caja(11.9, 40.1, 3.7, 3.85, B, 69.6, 'concreto', 0x9a9b98);
  for (let x = 14; x < 38; x += 5) {
    ventana('fondo', x, x + 2.2, 2.0, 3.0, 69.5, { vidrio: VIDRIO, marco: 0x8c9092, nx: 2 });
  }

  // pitched sheet roofs, gable towards the forecourt
  function dosAguas(x0, x1, z0, z1, alto, color){
    const m = (x0 + x1) / 2, y = H, t = H + alto;
    caja(x0, x1, y, y + 0.5, z0, z1, 'liso', BLANCO);
    const b = y + 0.5;
    cuad([x0, b, z0], [m, t, z0], [m, t, z1], [x0, b, z1], 'metal', color);
    cuad([x1, b, z0], [m, t, z0], [m, t, z1], [x1, b, z1], 'metal', color);
    [z0, z1].forEach(z => {
      cuad([x0, b, z], [x1, b, z], [m + 0.05, t, z], [m - 0.05, t, z], 'liso', BLANCO);
    });
    for (let z = z0 + 1; z < z1; z += 1) {
      cuad([x0, b + 0.02, z], [m, t + 0.02, z], [m, t + 0.02, z + 0.08], [x0, b + 0.02, z + 0.08], 'metal', 0x92979a);
      cuad([x1, b + 0.02, z], [m, t + 0.02, z], [m, t + 0.02, z + 0.08], [x1, b + 0.02, z + 0.08], 'metal', 0x92979a);
    }
  }
  dosAguas(5, 17, 48, 58.5, 1.9, 0xc6cacb);
  dosAguas(18.5, 31, 48, 58.5, 2.0, 0xc6cacb);

  // corrugated ridge roof on the right half
  function cubierta(x0, x1, z0, z1, alto){
    const m = (z0 + z1) / 2, b = H + 0.4, t = H + alto;
    caja(x0, x1, H, b, z0, z1, 'liso', CLARO);
    inclinado(x0, x1, b, z0, t, m, 'metal', 0xb4b8b8);
    inclinado(x0, x1, t, m, b, z1, 'metal', 0xb4b8b8);
    [x0, x1].forEach(x => {
      cuad([x, b, z0], [x, b, z1], [x, t, m + 0.05], [x, t, m - 0.05], 'liso', CLARO);
    });
    for (let x = x0 + 0.8; x < x1; x += 0.8) {
      cuad([x, b + 0.02, z0], [x + 0.1, b + 0.02, z0], [x + 0.1, t + 0.02, m], [x, t + 0.02, m], 'metal', 0x858b8d);
    }
  }
  cubierta(36, 50, 48.5, 58, 1.8);
  cubierta(60, 78, 48.5, 58, 2.1);
  caja(53, 56, H, 5.6, 50, 53, 'liso', 0xd2d3cf);
  caja(81, 83, H, 5.3, 51, 53, 'metal', 0xb4b8b8);

  // ---------- Fuel pump and island ----------
  function isla(x, z0, z1, color){
    caja(x - 0.75, x + 0.75, 0, 0.18, z0, z1, 'concreto', 0xb6b7b2);
    [z0 + 0.25, z1 - 0.25].forEach(z => {
      [x - 0.5, x + 0.5].forEach(q => caja(q - 0.07, q + 0.07, 0.18, 1.1, z - 0.07, z + 0.07, 'metal', 0xe3ad22));
    });
    [z0 + 1.35, z1 - 1.35].forEach(z => {
      caja(x - 0.42, x + 0.42, 0.18, 1.9, z - 0.5, z + 0.5, 'metal', 0xd7d9d8);
      caja(x - 0.46, x + 0.46, 1.9, 2.3, z - 0.55, z + 0.55, 'liso', color);
      pano('izq', z - 0.33, z + 0.33, 1.2, 1.7, x - 0.44, 'vidrio', 0x20282d);
      pano('der', z - 0.33, z + 0.33, 1.2, 1.7, x + 0.44, 'vidrio', 0x20282d);
      pano('izq', z - 0.4, z + 0.4, 0.3, 0.75, x - 0.44, 'liso', color);
      pano('der', z - 0.4, z + 0.4, 0.3, 0.75, x + 0.44, 'liso', color);
      for (let k = -1; k <= 1; k++) {
        caja(x - 0.52, x - 0.42, 0.8, 1.12, z + k * 0.26 - 0.05, z + k * 0.26 + 0.05, 'liso', 0x24272a);
        caja(x + 0.42, x + 0.52, 0.8, 1.12, z + k * 0.26 - 0.05, z + k * 0.26 + 0.05, 'liso', 0x24272a);
      }
    });
  }

  // underside of a canopy: closes the box and ties the columns to it
  function cieloRaso(x0, x1, z0, z1, y, color){
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'metal', color);
  }

  // ---------- PRIMAX canopy ----------
  const px0 = 46, px1 = 64, pz0 = 5, pz1 = 31, pb = 5.2, pt = 6.6;
  caja(px0, px1, pb, pt - 0.2, pz0, pz1, 'metal', 0xd9dbda);
  cieloRaso(px0, px1, pz0, pz1, pb, 0xd9dbda);
  caja(px0, px1, pt - 0.2, pt, pz0, pz0 + 0.2, 'liso', BLANCO);
  caja(px0, px1, pt - 0.2, pt, pz1 - 0.2, pz1, 'liso', NARANJA);
  caja(px0, px0 + 0.2, pt - 0.2, pt, pz0 + 0.2, pz1 - 0.2, 'liso', NARANJA);
  caja(px1 - 0.2, px1, pt - 0.2, pt, pz0 + 0.2, pz1 - 0.2, 'liso', NARANJA);
  // front fascia: white corner, orange sweep
  const zf = pz0 - 0.03, ya = pb + 0.22, yb = pt;
  pano('frente', px0, px1, pb, pt, pz0 - 0.015, 'liso', 0xe4e5e3);
  const S = 6;
  const barrido = t => px0 + 3.2 + 3.0 * t * t;
  for (let i = 0; i < S; i++) {
    const t0 = i / S, t1 = (i + 1) / S;
    const y0 = ya + (yb - ya) * t0, y1 = ya + (yb - ya) * t1;
    cuad([barrido(t0), y0, zf], [px1, y0, zf], [px1, y1, zf], [barrido(t1), y1, zf], 'liso', NARANJA);
  }
  // red bird emblem, its tip rising over the fascia
  cuad([px0 + 1.1, 5.65, zf - 0.02], [px0 + 1.6, 5.5, zf - 0.02], [px0 + 3.1, 6.8, zf - 0.02], [px0 + 1.7, 6.4, zf - 0.02], 'liso', ROJO);
  cuad([px0 + 2.0, 5.95, zf - 0.03], [px0 + 2.3, 5.4, zf - 0.03], [px0 + 2.6, 5.35, zf - 0.03], [px0 + 2.45, 6.1, zf - 0.03], 'liso', NARANJA);
  aviso('frente', px0 + 6.4, px0 + 14.2, 5.5, 6.52, zf - 0.03, 'PRIMAX', { fondo: NARANJA, tinta: 0xffffff });
  // sides and back
  pano('izq', pz0, pz1, ya, yb, px0 - 0.02, 'liso', NARANJA);
  pano('der', pz0, pz1, ya, yb, px1 + 0.02, 'liso', NARANJA);
  pano('fondo', px0, px1, ya, yb, pz1 + 0.02, 'liso', NARANJA);
  // white tip at the front end of the side fascias
  pano('der', pz0, pz0 + 1.6, pb, yb, px1 + 0.035, 'liso', 0xe4e5e3);
  pano('izq', pz0, pz0 + 1.6, pb, yb, px0 - 0.035, 'liso', 0xe4e5e3);
  // soffit light fittings
  for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) {
    const x = 48.4 + i * 6.2, z = 7.5 + j * 5;
    caja(x, x + 0.8, pb - 0.06, pb, z, z + 0.8, 'liso', 0xf7f7ef);
    cieloRaso(x, x + 0.8, z, z + 0.8, pb - 0.06, 0xf7f7ef);
  }
  const pcx = [51, 59], pcz = [9.5, 18, 26.5];
  pcx.forEach(x => pcz.forEach(z => {
    isla(x, z - 3, z + 3, NARANJA);
    // column runs through the soffit into the canopy
    caja(x - 0.38, x + 0.38, 0.18, pb + 0.1, z - 0.38, z + 0.38, 'liso', AMARILLO);
  }));
  // hanging banners between the columns
  pcz.forEach((z, i) => {
    if (i === 0) return;
    caja(51.38, 58.62, 3.55, 4.75, z - 0.08, z + 0.08, 'liso', AZUL);
    aviso('frente', 51.5, 58.5, 3.65, 4.65, z - 0.1, 'Puntos Primax', { fondo: AZUL, tinta: 0xffffff });
    aviso('fondo', 51.5, 58.5, 3.65, 4.65, z + 0.1, 'Puntos Primax', { fondo: AZUL, tinta: 0xffffff });
  });
  // lane and payment signs on the front columns
  caja(58.4, 59.7, 2.7, 4.1, 8.98, 9.12, 'liso', ROJO);
  aviso('frente', 58.45, 59.65, 2.75, 4.05, 8.96, 'Paga aquí', { fondo: 0xb9452f, tinta: 0xffffff });
  caja(50.4, 51.6, 3.1, 3.9, 8.98, 9.12, 'liso', NARANJA);
  aviso('frente', 50.45, 51.55, 3.15, 3.85, 8.96, '1', { fondo: NARANJA, tinta: 0xffffff });
  pcx.forEach(x => {
    caja(x + 0.38, x + 2.4, 3.0, 3.8, 26.4, 26.55, 'liso', NARANJA);
    aviso('frente', x + 0.42, x + 2.36, 3.05, 3.75, 26.38, 'Primax', { fondo: NARANJA, tinta: 0xffffff });
  });

  // ---------- vanti natural gas canopy ----------
  const vx0 = 6, vx1 = 24, vz0 = 6, vz1 = 32, vb = 5.1, vt = 6.5;
  caja(vx0, vx1, vb, vt, vz0, vz1, 'metal', 0xc4c9cb);
  cieloRaso(vx0, vx1, vz0, vz1, vb, 0xc4c9cb);
  pano('frente', vx0, vx1, vb + 0.2, vt, vz0 - 0.02, 'liso', GRIS);
  pano('der', vz0, vz1, vb + 0.2, vt, vx1 + 0.02, 'liso', GRIS);
  pano('izq', vz0, vz1, vb + 0.2, vt, vx0 - 0.02, 'liso', GRIS);
  pano('fondo', vx0, vx1, vb + 0.2, vt, vz1 + 0.02, 'liso', GRIS);
  // yellow ends
  cuad([vx1 + 0.04, vb + 0.2, 27.5], [vx1 + 0.04, vb + 0.2, vz1], [vx1 + 0.04, vt, vz1], [vx1 + 0.04, vt, 28.8], 'liso', 0xe0a23a);
  cuad([vx0, vb + 0.2, vz0 - 0.04], [vx0 + 3.4, vb + 0.2, vz0 - 0.04], [vx0 + 2.4, vt, vz0 - 0.04], [vx0, vt, vz0 - 0.04], 'liso', 0xe0a23a);
  aviso('frente', 12, 18, 5.4, 6.4, vz0 - 0.05, 'vanti', { fondo: GRIS, tinta: 0xffffff });
  aviso('der', 12, 18, 5.4, 6.4, vx1 + 0.05, 'vanti', { fondo: GRIS, tinta: 0xffffff });
  // yellow tick after the name
  cuad([vx1 + 0.06, 5.9, 18.2], [vx1 + 0.06, 5.45, 18.6], [vx1 + 0.06, 5.75, 18.7], [vx1 + 0.06, 6.05, 18.4], 'liso', 0xf0bd2e);
  cuad([vx1 + 0.06, 5.45, 18.6], [vx1 + 0.06, 6.35, 19.2], [vx1 + 0.06, 6.35, 19.45], [vx1 + 0.06, 5.45, 18.85], 'liso', 0xf0bd2e);
  [11, 19].forEach(x => [11, 19, 27].forEach(z => {
    isla(x, z - 3, z + 3, 0x3f6a9a);
    // column runs through the soffit into the canopy
    caja(x - 0.32, x + 0.32, 0.18, vb + 0.1, z - 0.32, z + 0.32, 'liso', AMARILLO);
  }));
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) {
    const x = 8 + i * 6.6, z = 8.5 + j * 6;
    caja(x, x + 0.8, vb - 0.06, vb, z, z + 0.8, 'liso', 0xf7f7ef);
    cieloRaso(x, x + 0.8, z, z + 0.8, vb - 0.06, 0xf7f7ef);
  }
  // rooftop plant deck: railing, compressors, solar panel, lamp
  const rj = { alto: 1.0, color: 0x9aa0a3, cada: 1.2 };
  baranda('frente', vx0 + 0.3, vx1 - 0.3, vt, vz0 + 0.3, rj);
  baranda('fondo', vx0 + 0.3, vx1 - 0.3, vt, vz1 - 0.3, rj);
  baranda('izq', vz0 + 0.3, vz1 - 0.3, vt, vx0 + 0.3, rj);
  baranda('der', vz0 + 0.3, vz1 - 0.3, vt, vx1 - 0.3, rj);
  caja(9, 13, vt, 8.9, 12, 17, 'metal', 0xd6d8d6);
  caja(14, 18.5, vt, 8.6, 14, 19, 'metal', 0xc3c7c7);
  caja(15, 19, vt, 8.2, 21, 25, 'metal', 0xd6d8d6);
  for (let i = 0; i < 3; i++) {
    pano('frente', 9.4 + i * 1.15, 10.3 + i * 1.15, 7.2, 8.4, 11.98, 'metal', 0x6d7376);
    pano('der', 14.5 + i * 1.4, 15.5 + i * 1.4, 7.1, 8.1, 18.52, 'metal', 0x6d7376);
    pano('der', 21.4 + i * 1.15, 22.3 + i * 1.15, 7.0, 7.9, 19.02, 'metal', 0x6d7376);
  }
  caja(21.4, 21.55, vt, 8.1, 26.4, 26.55, 'metal', 0x6d7376);
  caja(20.5, 22.5, 8.1, 8.2, 25.6, 27.3, 'metal', 0x252e3a);
  caja(21.2, 21.32, vt, 9.4, 20, 20.12, 'metal', 0xa9aeb0);
  caja(19.7, 21.2, 9.28, 9.4, 20, 20.12, 'metal', 0xa9aeb0);
  caja(19.2, 19.9, 9.15, 9.3, 19.9, 20.22, 'metal', 0xd9dbda);
}
