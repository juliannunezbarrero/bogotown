export const medidas = { ancho: 27.2, fondo: 7.5, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TEJA = 0xa5694f, TEJAS = [0xa86c52, 0x9a5f48, 0xb0775c, 0x935a46];
  const AZUL = [0x3458b0, 0x2c4c9e, 0x3f64bd];
  const BRICK = 0x5e4340, BLANCO = 0xd9d8d3, NEGRO = 0x1d1e20, OSC = 0x24211f;
  const NARANJA = 0xe0653a, GRIS = 0xcacccd;
  const xDer = z => 27.2 - 4.7 * Math.max(0, z) / 7.5;

  // Rippled sloped surface (tiles / corrugated sheet)
  function ondas(x0, x1, y0, z0, y1, z1, filas, paso, h, mat, colorFn, omitir) {
    const n = Math.round((x1 - x0) / paso), w = (x1 - x0) / n;
    for (let j = 0; j < filas; j++) {
      const t0 = j / filas, t1 = (j + 1) / filas;
      const za = z0 + (z1 - z0) * t0, zb = z0 + (z1 - z0) * t1;
      const ya = y0 + (y1 - y0) * t0 + (filas > 1 ? 0.03 : 0), yb = y0 + (y1 - y0) * t1;
      for (let i = 0; i < n; i++) {
        const a = x0 + i * w, b = a + w, m = a + w / 2;
        if (omitir && omitir(a, b, za, zb)) continue;
        const c = colorFn(i, j, m, (t0 + t1) / 2);
        cuad([a, ya, za], [m, ya + h, za], [m, yb + h, zb], [a, yb, zb], mat, c);
        cuad([m, ya + h, za], [b, ya, za], [b, yb, zb], [m, yb + h, zb], mat, c);
      }
    }
  }

  // ---------- MAIN SHELL ----------
  // left side, back and right side follow the oblique lot outline
  cuad([1.6, 0, 0], [0, 0, 2.5], [0, 3.4, 2.5], [1.6, 3.4, 0], 'liso', BLANCO);
  cuad([1.6, 3.4, 0], [0, 3.4, 2.5], [0, 6.75, 2.5], [1.6, 6.75, 0], 'ladrillo', BRICK);
  cuad([0, 0, 2.5], [7.5, 0, 4.166], [7.5, 6.75, 4.166], [0, 6.75, 2.5], 'ladrillo', 0x6d5049);
  cuad([7.5, 0, 4.166], [22.5, 0, 7.5], [22.5, 4, 7.5], [7.5, 4, 4.166], 'concreto', 0xaaa59b);
  cuad([27.2, 0, 0], [22.5, 0, 7.5], [22.5, 3.94, 7.5], [27.2, 3.94, 0], 'liso', 0x9b2a3c);
  cuad([27.2, 3.94, 0], [25.32, 3.94, 3], [25.32, 6.4, 3], [27.2, 3.94, 0], 'liso', 0x9b2a3c);
  cuad([25.32, 3.94, 3], [22.5, 3.94, 7.5], [22.5, 4, 7.5], [25.32, 6.4, 3], 'liso', 0x9b2a3c);
  // recessed ground floor plane, soffit and upper front wall
  pano('frente', 1.28, 26.88, 0, 2.5, 0.5, 'liso', OSC);
  cuad([1.6, 2.46, 0], [27.2, 2.46, 0], [26.88, 2.46, 0.5], [1.28, 2.46, 0.5], 'liso', 0xb9b5ac);
  pano('frente', 1.6, 7.5, 2.46, 3.45, 0, 'liso', BLANCO);
  pano('frente', 1.6, 7.5, 3.45, 6.0, 0, 'ladrillo', BRICK);
  pano('frente', 7.5, 27.2, 2.46, 3.94, 0, 'liso', 0xc4c0b8);
  pano('der', 0, 4.166, 3.4, 6.75, 7.5, 'ladrillo', BRICK);

  // ---------- TILED ROOF ----------
  cuad([7.5, 3.5, -0.5], [27.2, 3.5, -0.5], [27.2, 3.91, 0], [7.5, 3.91, 0], 'liso', TEJA);
  cuad([7.5, 3.91, 0], [27.2, 3.91, 0], [25.32, 6.37, 3], [7.5, 6.37, 3], 'liso', TEJA);
  cuad([7.5, 6.4, 3], [25.32, 6.4, 3], [22.5, 4, 7.5], [7.5, 4, 4.166], 'liso', 0x97604b);
  ondas(7.5, 27.2, 3.53, -0.5, 6.4, 3, 9, 0.23, 0.06, 'liso', (i, j, x, t) => {
    if (x < 11.5 && x > 10.8 - 2.4 * t) return AZUL[(i * 5 + j * 3) % 3];
    return TEJAS[(i * 7 + j * 5) % 4];
  }, (a, b, za, zb) => b > xDer(zb) || (a > 11.5 && b < 21.8 && zb < 1.5));
  caja(7.5, 8.4, 6.36, 6.5, 2.92, 3.08, 'liso', 0x8f5946);
  caja(8.4, 11.5, 6.36, 6.5, 2.92, 3.08, 'liso', 0x2c4c9e);
  caja(11.5, 25.2, 6.36, 6.5, 2.92, 3.08, 'liso', 0x8f5946);

  // ---------- HOSTAL (left, two storeys + terrace) ----------
  cuad([1.6, 6.05, 0], [7.5, 6.05, 0], [7.5, 6.05, 4.166], [0, 6.05, 2.5], 'concreto', 0x8f8a82);
  caja(1.6, 7.5, 5.9, 6.7, 0, 0.18, 'ladrillo', 0x7a5a50);
  const LAD = [0x8a5547, 0x7f8288, 0x9a6350, 0x6a6e78, 0x9c948d, 0x74493f, 0x858fa0];
  rejilla(1.6, 7.5, 6.0, 6.62, 24, 7, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0 + 0.008, a1 - 0.008, y0 + 0.006, y1 - 0.006, -0.012, 'liso', LAD[(i * 5 + j * 11 + (i * j) % 3) % 7]);
  }, { margenX: 0, margenY: 0 });
  caja(1.6, 7.5, 5.87, 5.99, -0.09, 0.02, 'ladrillo', 0x65483f);
  caja(1.6, 7.5, 6.63, 6.75, -0.09, 0.2, 'ladrillo', 0x70503f);
  // upper windows with white security bars
  const vent = (a, b, nx) => {
    ventana('frente', a, b, 4.12, 5.5, 0, { vidrio: 0x3b4245, marco: 0xd5d5d2, nx: nx, ny: 1 });
    const n = Math.round((b - a) / 0.14);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.012, x + 0.012, 4.12, 5.5, -0.12, -0.02, 'metal', 0xe2e2df);
      const y = 4.4 + (i % 3) * 0.33;
      pano('frente', x, x + (b - a) / n, y, y + 0.025, -0.1, 'metal', 0xe2e2df);
    }
    caja(a, b, 4.12, 4.16, -0.13, 0, 'metal', 0xe2e2df);
    caja(a, b, 5.46, 5.5, -0.13, 0, 'metal', 0xe2e2df);
  };
  vent(1.68, 3.0, 2);
  vent(4.7, 7.25, 4);
  caja(4.65, 5.3, 5.52, 5.57, -0.22, 0, 'concreto', 0x9b9790);
  caja(6.85, 7.35, 5.52, 5.57, -0.22, 0, 'concreto', 0x9b9790);
  // mossy ledge and tiled skirt
  caja(1.6, 7.5, 4.0, 4.09, -0.17, 0, 'concreto', 0x4b4a3c);
  for (let i = 0; i < 11; i++) caja(1.65 + i * 0.28, 1.88 + i * 0.28, 4.05, 4.12 + (i % 3) * 0.02, -0.19, -0.02, 'liso', i % 2 ? 0x43542a : 0x526331);
  cuad([1.6, 3.42, -0.6], [7.5, 3.42, -0.6], [7.5, 3.99, 0], [1.6, 3.99, 0], 'liso', TEJA);
  ondas(1.6, 7.5, 3.45, -0.6, 4.0, 0, 2, 0.22, 0.06, 'liso', (i, j) => TEJAS[(i * 7 + j * 5) % 4]);
  // downpipe
  caja(7.36, 7.46, 3.95, 6.68, -0.12, 0, 'liso', 0xb89c98);
  // wooden sign
  caja(2.2, 3.75, 6.14, 6.84, -0.16, -0.06, 'liso', 0x9a6b42);
  for (let i = 1; i < 4; i++) pano('frente', 2.2, 3.75, 6.14 + i * 0.175, 6.155 + i * 0.175, -0.165, 'liso', 0x5e3f27);
  aviso('frente', 2.25, 3.25, 6.5, 6.8, -0.17, 'HOSTAL', { fondo: 0x9a6b42, tinta: 0xbfe0d4 });
  aviso('frente', 2.98, 3.7, 6.18, 6.38, -0.17, 'CASALE', { fondo: 0x9a6b42, tinta: 0xbfe0d4 });
  // terrace canopy
  ondas(1.6, 7.5, 7.95, -0.4, 7.35, 2.7, 1, 0.2, 0.06, 'liso', i => i % 5 === 2 ? 0xd4d6d2 : 0xc3c5c1);
  [1.7, 2.35, 3.8, 5.3, 7.05].forEach(x => {
    caja(x - 0.03, x + 0.03, 6.05, 7.88, 0.06, 0.12, 'metal', 0x2d3133);
    caja(x - 0.03, x + 0.03, 6.05, 7.42, 2.5, 2.56, 'metal', 0x2d3133);
    cuad([x, 7.92, -0.35], [x, 7.84, -0.35], [x, 7.28, 2.65], [x, 7.36, 2.65], 'metal', 0x2d3133);
  });
  caja(1.6, 7.45, 7.74, 7.81, 0.05, 0.12, 'metal', 0x2d3133);
  // green wall and glass screen on the terrace
  const verde = (a, b, n) => {
    caja(a, b, 6.05, 7.42, 1.0, 1.1, 'liso', 0x3f5a2a);
    rejilla(a, b, 6.75, 7.4, n, 5, (a0, a1, y0, y1, i, j) => {
      if ((i * 3 + j * 5) % 4) pano('frente', a0, a1, y0, y1, 0.985, 'liso', [0x55743a, 0x6d8a4b, 0x34491f, 0x8a9c6a][(i * 7 + j * 3) % 4]);
    }, { margenX: 0.02, margenY: 0.01 });
  };
  verde(1.75, 3.7, 10);
  verde(5.5, 6.9, 7);
  ventana('frente', 3.85, 5.25, 6.05, 7.5, 0.1, { vidrio: 0x9fb0ac, marco: 0x4a5250, grosor: 0.04 });

  // ---------- CAFETERIA GROUND FLOOR ----------
  caja(1.6, 5.8, 2.9, 3.44, -0.55, 0, 'liso', 0xdedcd6);
  caja(1.65, 4.7, 2.85, 3.82, -0.76, -0.54, 'liso', 0xc6c545);
  pano('frente', 1.65, 2.05, 2.87, 3.8, -0.768, 'liso', 0xd6cf6a);
  aviso('frente', 1.67, 2.03, 3.02, 3.14, -0.775, 'la nuestra', { fondo: 0x27592f, tinta: 0xffffff });
  // blue eagle
  const ag = (a, b, c, d) => cuad([...a, -0.775], [...b, -0.775], [...c, -0.775], [...d, -0.775], 'liso', 0x27528c);
  ag([2.42, 3.72], [2.6, 3.68], [2.62, 3.4], [2.45, 3.4]);
  ag([2.42, 3.72], [2.42, 3.62], [2.33, 3.58], [2.36, 3.68]);
  ag([2.45, 3.42], [2.62, 3.42], [2.8, 2.9], [2.42, 2.9]);
  ag([2.6, 3.58], [2.85, 3.56], [3.12, 3.2], [2.62, 3.22]);
  ag([2.65, 3.24], [3.1, 3.22], [3.2, 2.98], [2.72, 3.0]);
  ag([2.1, 3.02], [2.45, 3.12], [2.5, 2.9], [2.12, 2.9]);
  aviso('frente', 3.25, 4.66, 3.6, 3.78, -0.775, 'RESTAURANTE - CAFETERÍA', { fondo: 0xc6c545, tinta: 0x24497c });
  aviso('frente', 3.25, 4.66, 3.13, 3.58, -0.775, 'USAQUEN', { fondo: 0xc6c545, tinta: 0x24497c });
  aviso('frente', 3.25, 4.66, 2.88, 3.11, -0.775, 'DOM: 215 4968', { fondo: 0xc6c545, tinta: 0x24497c });
  caja(1.6, 1.72, 0, 2.46, 0, 0.4, 'liso', NEGRO);
  caja(1.72, 3.0, 2.34, 2.46, 0.05, 0.5, 'liso', NEGRO);
  rejilla(1.75, 2.15, 0.3, 2.0, 2, 6, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.485, 'liso', [0x7c3b2c, 0x8a7a3c, 0x3e5b44, 0x6e6a66][(i * 3 + j) % 4]);
  }, { margenX: 0.02, margenY: 0.05 });
  caja(3.0, 4.65, 0, 2.46, 0.15, 0.5, 'liso', NEGRO);
  [[3.05, 3.8], [3.87, 4.6]].forEach(v => {
    ventana('frente', v[0], v[1], 0.6, 2.38, 0.15, { vidrio: 0x39424a, marco: NEGRO });
    for (let i = 1; i < 6; i++) {
      const x = v[0] + (v[1] - v[0]) * i / 6;
      caja(x - 0.01, x + 0.01, 0.6, 2.38, 0.07, 0.15, 'metal', 0x17181a);
    }
    caja(v[0], v[1], 1.45, 1.49, 0.07, 0.15, 'metal', 0x17181a);
  });
  caja(4.65, 5.25, 0, 2.46, 0, 0.5, 'ladrillo', 0xdddcd8);
  caja(4.76, 5.18, 2.4, 2.86, -0.32, 0, 'metal', 0xc9c9c3);
  for (let i = 0; i < 5; i++) pano('frente', 4.8, 5.14, 2.45 + i * 0.08, 2.49 + i * 0.08, -0.325, 'liso', 0x4b4d4d);
  aviso('frente', 4.78, 5.06, 2.22, 2.34, -0.012, '120 A 32', { fondo: 0x1f4034, tinta: 0xffffff });

  // white-over-blue security grille
  const reja = (a, b, corte) => {
    ventana('frente', a, b, corte, 2.4, 0.46, { vidrio: 0x3a3f42, marco: 0xd9d9d4 });
    pano('frente', a, b, 0, corte, 0.44, 'liso', 0x1d2740);
    const n = Math.round((b - a) / 0.13);
    for (let i = 0; i <= n; i++) {
      const x = a + 0.012 + (b - a - 0.024) * i / n;
      caja(x - 0.012, x + 0.012, corte, 2.46, 0.1, 0.13, 'metal', 0xe0e0dc);
      caja(x - 0.012, x + 0.012, 0, corte, 0.1, 0.13, 'metal', 0x2a4380);
    }
    for (let j = 0; j < 5; j++) caja(a, b, corte + j * 0.32, corte + 0.03 + j * 0.32, 0.09, 0.13, 'metal', 0xe0e0dc);
    caja(a, b, 0.05, 0.1, 0.09, 0.13, 'metal', 0x2a4380);
  };
  reja(5.25, 5.85, 1.0);

  // ---------- DROGAS LA ECONOMIA ----------
  caja(5.85, 11.5, 2.5, 3.57, -0.64, 0, 'liso', 0xe4e4e6);
  aviso('frente', 5.92, 11.44, 2.83, 3.5, -0.655, 'DROGAS LA ECONOMIA', { fondo: 0xe4e4e6, tinta: 0x4a2d8c });
  aviso('frente', 5.85, 11.5, 2.5, 2.79, -0.655, 'SUPER BARATAS  ◎  DROGUERIA  ◎  SUPER BARATAS', { fondo: 0x1d5636, tinta: 0xf1e27a });
  caja(5.85, 5.97, 0, 2.5, 0, 0.5, 'liso', 0xcfcdc6);
  rejilla(6.1, 8.0, 0.5, 2.3, 9, 6, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.485, 'liso', [0x8fa3ad, 0x5d7687, 0xb7b3a4, 0x8a4a48, 0x4b6a5a][(i * 3 + j * 7) % 5]);
  }, { margenX: 0.02, margenY: 0.06 });
  caja(8.14, 8.28, 0, 1.0, -0.05, 0.1, 'liso', 0x24406e);
  caja(8.14, 8.28, 1.0, 2.5, -0.05, 0.1, 'liso', 0xd2d0c8);
  ventana('frente', 8.4, 9.15, 0.3, 2.2, 0.48, { vidrio: 0x2f4656, marco: 0x1f3f86, ny: 4 });
  caja(9.2, 9.55, 0, 2.3, 0.05, 0.5, 'liso', 0x233f8c);
  pano('frente', 9.24, 9.51, 0.2, 2.15, 0.04, 'liso', 0xc94a7c);
  reja(9.65, 11.1, 1.05);
  caja(11.1, 11.5, 0, 2.5, 0, 0.5, 'liso', 0xcfcdc6);

  // ---------- M&D PINTURAS ----------
  caja(11.5, 16.5, 2.75, 5.35, -0.9, 1.6, 'liso', GRIS);
  pano('izq', -0.9, 1.6, 2.75, 5.35, 11.49, 'liso', 0x26282b);
  caja(11.5, 16.5, 5.33, 5.39, -0.93, 0.1, 'metal', 0x55585a);
  caja(11.5, 16.5, 2.44, 2.76, 0, 0.5, 'liso', 0xd6d5d0);
  pano('frente', 11.52, 11.86, 3.2, 4.4, -0.91, 'liso', 0x8fbcd8);
  aviso('frente', 11.52, 11.86, 2.8, 3.18, -0.912, 'PINTUCO', { fondo: 0x1d3672, tinta: 0xffffff });
  // butterfly: dark outline, coloured wings
  const ala = (pts, c, k) => {
    const cx = (pts[0][0] + pts[1][0] + pts[2][0] + pts[3][0]) / 4, cy = (pts[0][1] + pts[1][1] + pts[2][1] + pts[3][1]) / 4;
    const e = (f, z) => pts.map(p => [cx + (p[0] - cx) * f, cy + (p[1] - cy) * f, z]);
    const o = e(1.0, -0.91 - k), q = e(0.8, -0.922 - k);
    cuad(o[0], o[1], o[2], o[3], 'liso', 0x33383d);
    cuad(q[0], q[1], q[2], q[3], 'liso', c);
  };
  ala([[13.55, 3.92], [13.38, 4.42], [12.98, 4.5], [12.85, 4.08]], 0xa9cfdf, 0);
  ala([[13.55, 3.92], [13.72, 4.42], [14.12, 4.5], [14.25, 4.08]], 0xf0b64a, 0);
  ala([[13.55, 3.98], [12.9, 4.0], [13.0, 3.55], [13.4, 3.42]], 0x9dc06a, 0.002);
  ala([[13.55, 3.98], [14.2, 4.0], [14.1, 3.55], [13.7, 3.42]], 0xe98f45, 0.002);
  cuad([13.51, 3.5, -0.94], [13.59, 3.5, -0.94], [13.59, 4.3, -0.94], [13.51, 4.3, -0.94], 'liso', 0x33383d);
  aviso('frente', 14.4, 16.2, 3.86, 4.5, -0.91, 'M&D', { fondo: GRIS, tinta: 0x33383d });
  aviso('frente', 14.4, 16.3, 3.42, 3.82, -0.91, 'PINTURAS', { fondo: GRIS, tinta: 0x4a4f54 });
  aviso('frente', 14.95, 15.8, 3.08, 3.28, -0.91, 'USAQUÉN', { fondo: GRIS, tinta: 0x4a4f54 });
  pano('frente', 14.4, 14.9, 3.17, 3.19, -0.91, 'liso', 0x4a4f54);
  pano('frente', 15.85, 16.3, 3.17, 3.19, -0.91, 'liso', 0x4a4f54);
  pano('frente', 11.98, 12.2, 2.86, 3.12, -0.912, 'liso', 0x3fb25a);
  aviso('frente', 12.24, 13.6, 2.85, 3.13, -0.91, '313 212 4979', { fondo: GRIS, tinta: 0x2c3034 });
  // vertical PINTURAS sign
  caja(11.42, 11.86, 4.1, 6.45, -1.12, -0.88, 'liso', 0xa9a7a2);
  'PINTURAS'.split('').forEach((l, i) => {
    aviso('frente', 11.49, 11.79, 6.12 - i * 0.28, 6.39 - i * 0.28, -1.13, l, { fondo: 0xa9a7a2, tinta: 0x4c4d50 });
  });
  // soffit lights
  [12.5, 14, 15.5].forEach(x => caja(x - 0.12, x + 0.12, 2.71, 2.76, -0.55, -0.35, 'liso', 0xfff6dc));
  // shopfront
  caja(11.55, 12.05, 0, 2.44, 0.2, 0.5, 'liso', 0x2c3240);
  cuad([11.6, 1.2, 0.19], [12.0, 1.2, 0.19], [12.0, 1.7, 0.19], [11.6, 2.35, 0.19], 'liso', 0xe2a03a);
  cuad([11.6, 0.3, 0.19], [12.0, 0.3, 0.19], [12.0, 1.1, 0.19], [11.6, 1.1, 0.19], 'liso', 0x3f86b8);
  rejilla(12.15, 15.35, 1.0, 2.35, 14, 4, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.485, 'liso', [0xc9c6bb, 0xb5533c, 0xd2a63c, 0x5c7f9c, 0x8b8f8e, 0xe0ddd2][(i * 5 + j * 7) % 6]);
  }, { margenX: 0.025, margenY: 0.05 });
  caja(12.2, 13.6, 0, 0.95, 0.25, 0.5, 'liso', 0xc8962f);
  for (let i = 0; i < 3; i++) pano('frente', 12.27 + i * 0.45, 12.63 + i * 0.45, 0.12, 0.85, 0.24, 'liso', 0x4a3a22);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++)
    caja(14.1 + i * 0.32, 14.36 + i * 0.32, j * 0.32, 0.29 + j * 0.32 + 0.03, 0.22, 0.5, 'liso', [0xe5e3dc, 0xd9b23c, 0xc4c7c8, 0xb8452f][(i + j * 3) % 4]);
  caja(15.45, 16.5, 0, 2.75, 0, 0.5, 'liso', 0xd3d2cc);
  caja(15.95, 16.42, 0.15, 2.35, -0.07, 0, 'liso', 0x8fbf2f);
  'MEZCLA'.split('').forEach((l, i) => {
    aviso('frente', 16.02, 16.35, 1.9 - i * 0.31, 2.19 - i * 0.31, -0.08, l, { fondo: 0x8fbf2f, tinta: 0xffffff });
  });

  // ---------- LA BRASA DEL NORTE ----------
  caja(16.5, 21.8, 2.9, 5.45, -0.8, 1.6, 'liso', NARANJA);
  caja(16.5, 21.8, 5.43, 5.49, -0.84, 0.1, 'metal', 0x6c6460);
  caja(16.5, 21.8, 2.44, 2.92, 0, 0.5, 'liso', 0xd05a32);
  caja(17.0, 21.75, 2.88, 3.82, -1.0, -0.79, 'liso', 0xb3262c);
  aviso('frente', 17.12, 18.1, 3.08, 3.62, -1.01, 'Coca-Cola', { fondo: 0xc9222b, tinta: 0xffffff });
  aviso('frente', 18.3, 21.6, 3.42, 3.78, -1.01, 'La Brasa', { fondo: 0xb3262c, tinta: 0xf5ead8 });
  aviso('frente', 18.3, 21.6, 3.12, 3.42, -1.01, 'del Norte', { fondo: 0xb3262c, tinta: 0xf5ead8 });
  aviso('frente', 18.0, 21.6, 2.92, 3.08, -1.01, 'DOMICILIOS', { fondo: 0xb3262c, tinta: 0xffffff });
  caja(16.55, 17.45, 0, 2.3, 0.1, 0.5, 'liso', 0x2a1d1a);
  aviso('frente', 16.6, 17.4, 1.85, 2.2, 0.09, 'La Brasa', { fondo: 0x2a1d1a, tinta: 0xffffff });
  aviso('frente', 16.6, 17.4, 1.35, 1.8, 0.09, 'ASADO', { fondo: 0x2a1d1a, tinta: 0xffffff });
  pano('frente', 16.62, 17.38, 0.45, 1.3, 0.09, 'liso', 0xc9572e);
  pano('frente', 16.75, 17.25, 0.6, 1.1, 0.08, 'liso', 0xe0a04c);
  ventana('frente', 17.55, 19.1, 0.5, 2.4, 0.48, { vidrio: 0x4a3a34, marco: 0xc9562f, nx: 2 });
  pano('frente', 17.5, 19.15, 0, 0.5, 0.47, 'liso', 0xb84d2b);
  caja(19.15, 19.45, 0, 2.5, 0, 0.5, 'liso', NARANJA);
  for (let i = 0; i < 3; i++) {
    const a = 19.5 + i * 0.6;
    caja(a, a + 0.56, 0, 2.44, 0.35, 0.5, 'liso', 0xc9542d);
    pano('frente', a + 0.08, a + 0.48, 0.15, 1.05, 0.34, 'liso', 0xb04725);
    pano('frente', a + 0.08, a + 0.48, 1.2, 2.25, 0.34, 'liso', 0xb04725);
  }
  caja(21.35, 21.8, 0, 2.9, 0, 0.5, 'liso', NARANJA);
  [18, 20].forEach(x => caja(x - 0.12, x + 0.12, 2.86, 2.91, -0.5, -0.3, 'liso', 0xfff0cc));

  // ---------- CACAO ----------
  caja(21.8, 27.2, 2.44, 2.9, -0.02, 0, 'liso', 0x9c2440);
  caja(22.1, 27.1, 2.83, 4.4, -0.7, 0, 'liso', 0x24203f);
  aviso('frente', 22.5, 26.7, 3.5, 4.3, -0.71, 'CACAO', { fondo: 0x24203f, tinta: 0xe8559a });
  aviso('frente', 22.5, 26.7, 2.95, 3.42, -0.71, 'Pastelería Temática', { fondo: 0x24203f, tinta: 0xf2eef5 });
  caja(21.8, 22.2, 0, 2.46, 0, 0.5, 'liso', 0x9c2440);
  ventana('frente', 22.25, 24.0, 0.45, 2.4, 0.46, { vidrio: 0x3a2c30, marco: 0x7c1d33, nx: 3 });
  pano('frente', 22.2, 24.05, 0, 0.45, 0.45, 'liso', 0x7c1d33);
  caja(24.05, 24.25, 0, 2.46, 0.05, 0.5, 'liso', 0x9c2440);
  ventana('frente', 24.3, 25.7, 0.05, 2.4, 0.46, { vidrio: 0x2c2527, marco: 0x7c1d33, nx: 2 });
  caja(25.75, 26.85, 0, 2.46, 0, 0.5, 'liso', 0x9c2440);
  pano('frente', 26.85, 27.2, 0, 2.46, 0, 'liso', 0x9c2440);
}
