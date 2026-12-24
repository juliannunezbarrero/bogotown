export const medidas = { ancho: 56.8, fondo: 20.5, alto: 12.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa0603f, BR2 = 0x935637, VERDE = 0x2c4636, TEJA = 0x4a5a42, GRIS = 0x8b8d8a;
  const CON = 0xb3ae95, BLOQ = 0x857b66, MARCO = 0x1f2322, OSC = 0x2b3438, CLARO = 0xb4bcbe, MEDIO = 0x68757c;
  const L = 'ladrillo';
  const tri = (a, b, c, m, col) => cuad(a, b, c, [(a[0]+c[0])/2, (a[1]+c[1])/2, (a[2]+c[2])/2], m, col);
  const muro = (xa, za, xb, zb, y0, ya, yb, col) =>
    cuad([xa, y0, za], [xb, y0, zb], [xb, yb, zb], [xa, ya, za], L, col);
  const S = 1.2 / 4.1;
  const ry = z => 9.8 + (z - 0.5) * S; // front roof slope, ridge at z=4.6, y=11

  // ---------- FRONT BAR ----------
  const ZP = 0.7, ZR = 1.9;
  caja(0.1, 49, 0, 9.8, ZR, 7.7, L, BR);

  // window with the off-centre mullion and low transom seen in the photos
  const vent = (a0, a1, y0, y1, p, vid, transom) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: vid, marco: MARCO, grosor: 0.08});
    const xm = a0 + (a1 - a0) * 0.8;
    caja(xm - 0.03, xm + 0.03, y0, y1, p - 0.06, p, 'metal', MARCO);
    if (transom) {
      const ym = y0 + (y1 - y0) * 0.27;
      caja(a0, a1, ym - 0.03, ym + 0.03, p - 0.06, p, 'metal', MARCO);
    }
  };
  const tonos = [CLARO, MEDIO, CLARO, OSC, MEDIO, CLARO, OSC];
  let n = 0;
  const tono = () => tonos[(n++) % tonos.length];

  // type, width, from left to right
  const tramos = [['P',3.6],['R',3.2],['P',6.5],['R',6.1],['P',3.6],['R',3.2],['P',6.5],['R',6.1],['P',6.5],['R',3.7]];
  let x = 0;
  tramos.forEach((t, k) => {
    const x0 = x, x1 = x + t[1], w = t[1];
    x = x1;
    const doble = w > 5;
    if (t[0] === 'P') {
      caja(x0, x1, 0, 9.8, ZP, ZR + 0.05, L, BR);
      // sloped roof over the projecting bay, with its cheeks
      inclinado(x0 - 0.0, x1, ry(0.5), 0.5, ry(ZR), ZR, 'liso', TEJA);
      for (const xx of [x0, x1])
        cuad([xx, 9.7, ZP], [xx, 9.7, ZR], [xx, ry(ZR), ZR], [xx, ry(ZP), ZP], L, BR);
      caja(x0, x1, 9.6, 9.82, 0.45, ZP, 'metal', VERDE);
      if (k > 0) caja(x0 - 0.1, x0, 9.62, 9.86, 0.45, ZR, 'metal', VERDE);
      caja(x1, x1 + 0.1, 9.62, 9.86, 0.45, ZR, 'metal', VERDE);
      // green downpipes on the corners
      if (k > 0) caja(x0 + 0.02, x0 + 0.13, 0, 9.6, ZP - 0.1, ZP, 'metal', VERDE);
      caja(x1 - 0.13, x1 - 0.02, 0, 9.6, ZP - 0.1, ZP, 'metal', VERDE);
      const cols = doble ? [[0.8, 2.75], [3.8, 5.7]] : [[0.85, 2.75]];
      for (const c of cols) {
        const a = x0 + c[0], b = x0 + c[1];
        vent(a, b, 7.3, 9.2, ZP, tono(), true);
        vent(a, b, 4.87, 6.3, ZP, tono(), false);
        caja(a - 0.05, b + 0.05, 7.2, 7.3, ZP - 0.05, ZP, L, BR2);
        caja(a - 0.05, b + 0.05, 4.77, 4.87, ZP - 0.05, ZP, L, BR2);
        ventana('frente', a - 0.1, b + 0.15, 0.5, 3.1, ZP, {vidrio: OSC, marco: MARCO, nx: 6, ny: 3});
      }
    } else {
      // recessed bay: wall raised up to the roof slope
      caja(x0, x1, 9.75, 10.17, ZR, ZR + 0.2, L, BR);
      caja(x0, x1, 9.98, 10.2, ZR - 0.22, ZR, 'metal', VERDE);
      const cols = doble ? [[0.55, 2.45], [3.55, 5.45]] : [[0.5, 2.6]];
      for (const c of cols) {
        const a = x0 + c[0], b = x0 + c[1];
        caja(a, b, 9.2, 9.42, ZR - 0.03, ZR, 'concreto', BLOQ);
        vent(a, b, 7.45, 9.2, ZR, tono(), false);
        caja(a, b, 6.85, 7.45, ZR - 0.03, ZR, L, BLOQ);
        caja(a, b, 6.3, 6.85, ZR - 0.04, ZR, 'concreto', CON);
        vent(a, b, 4.8, 6.3, ZR, tono(), false);
        caja(a, b, 4.4, 4.8, ZR - 0.03, ZR, 'concreto', BLOQ);
      }
      // canopy: grey fascia and green sloping top
      const c0 = x0 - 0.15, c1 = x1 + (k === 9 ? 0.2 : 0.15);
      caja(c0, c1, 3.3, 3.75, 0.42, ZP + 0.05, 'concreto', GRIS);
      caja(x0, x1, 3.3, 3.72, ZP, ZR, 'concreto', GRIS);
      inclinado(x0, x1, 3.76, 0.5, 4.42, ZR, 'liso', TEJA);
      caja(x0, x1, 4.4, 4.5, ZR - 0.08, ZR, 'metal', VERDE);
      if (k === 9) tri([x1, 3.72, 0.5], [x1, 3.72, ZR], [x1, 4.42, ZR], 'liso', VERDE);
      // glazed ground floor with security grilles
      if (doble) {
        ventana('frente', x0 + 0.35, x0 + 2.75, 0.1, 3.1, ZR, {vidrio: MEDIO, marco: MARCO, nx: 7, ny: 3});
        ventana('frente', x0 + 3.35, x0 + 5.75, 0.1, 3.1, ZR, {vidrio: OSC, marco: MARCO, nx: 7, ny: 3});
      } else {
        ventana('frente', x0 + 0.3, x0 + 1.6, 0.1, 3.1, ZR, {vidrio: MEDIO, marco: MARCO, nx: 4, ny: 3});
        ventana('frente', x0 + 1.65, x1 - 0.35, 0.1, 3.1, ZR, {vidrio: OSC, marco: MARCO, nx: 4, ny: 3});
        caja(x0 + 0.12, x0 + 0.24, 0, 3.3, ZR - 0.1, ZR, 'metal', VERDE);
        caja(x1 - 0.24, x1 - 0.12, 0, 3.3, ZR - 0.1, ZR, 'metal', VERDE);
      }
    }
  });

  // main roof
  inclinado(0, 49, ry(ZR - 0.2), ZR - 0.2, 11, 4.6, 'liso', TEJA);
  inclinado(0, 49.5, 11, 4.6, 9.8, 7.75, 'liso', TEJA);
  caja(0.1, 49, 10.95, 11.05, 4.52, 4.68, 'metal', VERDE);
  // left gable
  cuad([0.1, 9.75, ZR], [0.1, 9.75, 4.6], [0.1, 11, 4.6], [0.1, ry(ZR), ZR], L, BR);
  tri([0.1, 9.75, 4.6], [0.1, 9.75, 7.7], [0.1, 11, 4.6], L, BR);

  // oblique right end wall, rising to a peak
  muro(49, 1.9, 49.3, 1.9, 0, 10.3, 10.3, BR);
  muro(49.3, 1.9, 49.97, 4.6, 0, 10.32, 11.15, BR);
  muro(49.97, 4.6, 50.34, 6.1, 0, 11.15, 10.5, BR);
  muro(50.34, 6.1, 49, 6.1, 0, 10.5, 10.5, BR);
  cuad([49, 10.21, 1.9], [49.3, 10.21, 1.9], [49.97, 11, 4.6], [49, 11, 4.6], 'liso', TEJA);
  cuad([49, 11, 4.6], [49.97, 11, 4.6], [50.34, 10.43, 6.1], [49, 10.43, 6.1], 'liso', TEJA);
  caja(49, 49.3, 10.1, 10.32, 1.68, 1.92, 'metal', VERDE);

  // recessed slot with stacked windows
  caja(48.9, 49.5, 0, 9.9, 6.05, 7.75, L, BR);
  for (const y of [1.0, 4.8, 7.6]) {
    ventana('der', 6.3, 7.1, y, y + 1.4, 49.5, {vidrio: OSC, marco: MARCO});
    caja(49.5, 49.54, y - 0.7, y, 6.3, 7.1, 'concreto', CON);
  }

  // ---------- RIGHT CONNECTOR ----------
  caja(36.1, 49.5, 0, 9.7, 7.65, 12.45, L, BR);
  techo(36.1, 49.5, 7.7, 12.4, 9.73, 'liso', TEJA);
  muro(36.1, 7.7, 32.3, 12.4, 0, 9.7, 9.7, BR);
  tri([36.1, 9.7, 7.7], [32.3, 9.7, 12.4], [36.1, 9.7, 12.4], 'liso', TEJA);
  // cantilevered angled volume
  const yv = xx => 10.5 - 0.25 * (xx - 49.5);
  muro(49.5, 7.3, 51.1, 9.3, 2.9, yv(49.5), yv(51.1), BR);
  muro(51.1, 9.3, 51.87, 12.4, 2.9, yv(51.1), yv(51.87), BR);
  muro(49.5, 7.3, 49.5, 12.4, 2.9, 10.5, 10.5, BR);
  muro(49.5, 12.4, 51.87, 12.4, 2.9, 10.5, yv(51.87), BR);
  cuad([49.5, 10.5, 7.3], [51.1, yv(51.1), 9.3], [51.87, yv(51.87), 12.4], [49.5, 10.5, 12.4], 'liso', TEJA);
  cuad([49.5, 2.9, 7.3], [51.1, 2.9, 9.3], [51.87, 2.9, 12.4], [49.5, 2.9, 12.4], 'concreto', 0x6d6a62);
  cuad([51.12, yv(51.1) - 0.2, 9.3], [51.89, yv(51.87) - 0.2, 12.4], [51.89, yv(51.87) + 0.03, 12.4], [51.12, yv(51.1) + 0.03, 9.3], 'metal', VERDE);
  cuad([49.5, 10.5, 7.3], [49.5, 10.5, 12.4], [45, 9.72, 12.4], [45, 9.72, 7.3], 'liso', TEJA);
  tri([45, 9.7, 7.3], [49.5, 9.7, 7.3], [49.5, 10.5, 7.3], L, BR);
  tri([45, 9.7, 12.4], [49.5, 9.7, 12.4], [49.5, 10.5, 12.4], L, BR);
  ventana('der', 9.0, 11.4, 1.7, 2.6, 49.5, {vidrio: OSC, marco: MARCO, nx: 3});

  // ---------- LEFT CONNECTOR ----------
  caja(0.35, 19.6, 0, 9.7, 7.65, 12.55, L, BR);
  techo(0.35, 19.6, 7.7, 12.5, 9.73, 'liso', TEJA);
  muro(19.6, 7.7, 24.9, 12.5, 0, 9.7, 9.7, BR);
  tri([19.6, 9.7, 7.7], [24.9, 9.7, 12.5], [19.6, 9.7, 12.5], 'liso', TEJA);

  // ---------- REAR WINGS ----------
  const ala = (x0, x1, z0, z1) => {
    const zm = (z0 + z1) / 2;
    caja(x0, x1, 0, 9.6, z0, z1, L, BR);
    inclinado(x0, x1, 9.62, z0, 11.2, zm, 'liso', TEJA);
    inclinado(x0, x1, 11.2, zm, 9.62, z1, 'liso', TEJA);
    for (const xx of [x0, x1]) tri([xx, 9.6, z0], [xx, 9.6, z1], [xx, 11.2, zm], L, BR);
    caja(x0, x1, 9.42, 9.64, z1, z1 + 0.1, 'metal', VERDE);
    caja(x0, x1, 11.15, 11.25, zm - 0.08, zm + 0.08, 'metal', VERDE);
  };
  ala(0.8, 25.1, 12.5, 20.35);
  ala(32.35, 56.35, 12.4, 20.25);

  // block facing the street at the far right
  const F = 12.4;
  caja(51.9, 56.35, 9.42, 9.64, F - 0.12, F, 'metal', VERDE);
  ventana('frente', 52.9, 53.45, 8.1, 8.65, F, {vidrio: OSC, marco: MARCO});
  ventana('frente', 52.9, 53.45, 5.5, 6.05, F, {vidrio: OSC, marco: MARCO});
  ventana('frente', 54.8, 55.4, 6.6, 8.8, F, {vidrio: MEDIO, marco: MARCO});
  caja(54.6, 55.6, 5.0, 6.6, F - 0.03, F, 'concreto', BLOQ);
  ventana('frente', 54.85, 55.4, 4.4, 4.95, F, {vidrio: OSC, marco: MARCO});
  caja(51.9, 56.3, 3.0, 3.35, 11.3, F, 'concreto', GRIS);
  inclinado(51.9, 56.3, 3.37, 11.35, 3.95, F, 'liso', TEJA);
  tri([56.3, 3.35, 11.35], [56.3, 3.35, F], [56.3, 3.95, F], 'liso', VERDE);
  tri([51.9, 3.35, 11.35], [51.9, 3.35, F], [51.9, 3.95, F], 'liso', VERDE);
  caja(53.1, 54.1, 0, 2.4, F - 0.06, F, 'liso', 0x5b2420);
  pano('frente', 53.2, 54.0, 0.1, 2.3, F - 0.07, 'liso', 0x6e2c26);
  ventana('frente', 54.7, 55.4, 1.9, 2.5, F, {vidrio: CLARO, marco: MARCO});
  // skylight on the slope
  const sy = z => 9.62 + (z - 12.4) * 1.58 / 3.925 + 0.05;
  cuad([53.3, sy(13.5), 13.5], [54.2, sy(13.5), 13.5], [54.2, sy(14.4), 14.4], [53.3, sy(14.4), 14.4], 'vidrio', 0xd5dde0);

  // right side of the rear wing: tall narrow windows with concrete panels
  for (const z of [14.0, 17.8]) {
    caja(56.35, 56.38, 4.3, 9.0, z - 0.05, z + 0.95, 'concreto', CON);
    ventana('der', z, z + 0.9, 7.2, 9.0, 56.38, {vidrio: MEDIO, marco: MARCO});
    ventana('der', z, z + 0.9, 4.4, 6.0, 56.38, {vidrio: OSC, marco: MARCO});
    ventana('der', z, z + 0.9, 0.9, 2.7, 56.35, {vidrio: CLARO, marco: MARCO});
  }
  // left side, mostly blank with small windows
  for (const y of [1.2, 4.9, 7.5]) {
    ventana('izq', 9.5, 10.6, y, y + 1.2, 0.35, {vidrio: OSC, marco: MARCO});
    ventana('izq', 14.5, 15.7, y, y + 1.2, 0.8, {vidrio: MEDIO, marco: MARCO});
  }

  // rear facades
  const trasera = (x0, x1, p, cols) => {
    rejilla(x0, x1, 0, 9.6, cols, 3, (a0, a1, y0, y1, i, j) => {
      const c = (a0 + a1) / 2;
      const y = [0.7, 4.7, 7.3][j], h = [2.2, 1.5, 1.7][j];
      ventana('fondo', c - 0.95, c + 0.95, y, y + h, p, {vidrio: [OSC, CLARO, MEDIO][(i + j) % 3], marco: MARCO, nx: 2});
    });
    for (let i = 1; i < cols; i += 2) {
      const xx = x0 + (x1 - x0) * i / cols;
      caja(xx - 0.06, xx + 0.06, 0, 9.45, p, p + 0.1, 'metal', VERDE);
    }
  };
  trasera(0.8, 25.1, 20.35, 7);
  trasera(32.35, 56.35, 20.25, 7);
  trasera(20.2, 35.6, 7.7, 4);
  caja(19.6, 36.1, 9.58, 9.8, 7.7, 7.85, 'metal', VERDE);
  // courtyard sides of the wings
  for (const z of [14.2, 17.4]) for (const y of [1.0, 4.7, 7.3]) {
    ventana('der', z, z + 1.5, y, y + 1.5, 25.1, {vidrio: MEDIO, marco: MARCO, nx: 2});
    ventana('izq', z, z + 1.5, y, y + 1.5, 32.35, {vidrio: OSC, marco: MARCO, nx: 2});
  }

  // ---------- CHIMNEYS ----------
  const chimenea = (cx, cz, y0, y1) => {
    caja(cx - 0.6, cx + 0.6, y0, y1 - 0.3, cz - 0.45, cz + 0.45, L, BR2);
    caja(cx - 0.5, cx + 0.5, y1 - 0.3, y1, cz - 0.36, cz + 0.36, L, BR2);
    for (const d of [-0.25, 0.25])
      pano('frente', cx + d - 0.13, cx + d + 0.13, y1 - 0.27, y1 - 0.07, cz - 0.37, 'liso', 0x241d1a);
  };
  for (const cx of [5, 10.6, 21.5, 28.8, 42.5]) chimenea(cx, 4.4, 10, 12.4);
  chimenea(55.7, 15.6, 9.6, 12.7);
  chimenea(44, 16.3, 10, 12.6);
  chimenea(8, 16.4, 10, 12.6);
  chimenea(19, 16.4, 10, 12.6);
}
