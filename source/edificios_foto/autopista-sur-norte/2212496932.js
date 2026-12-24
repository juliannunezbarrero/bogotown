export const medidas = { ancho: 26.7, fondo: 51.3, alto: 11.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9ebea, METAL = 0x92979b, METALC = 0xb4b9bc, NEGRO = 0x1d2023;
  const VID = 0x2a3331, MARCO = 0xc3c8c7, BANDA = 0xd3deda, JUNTA = 0xbfc3c3;
  const X0 = 0.3, X1 = 26.66, ZM = 32, ZN = 42, ZF = 51.3;
  const YB = 7, YD = 10.3, YT = 10.7;

  // ---------- Main volumes ----------
  caja(0.7, X1, 0, YB, 0.5, 10, 'liso', 0xd5d8d7);
  caja(X0, X1, 0, YB, 10, ZM, 'liso', BLANCO);
  caja(X0, X1, YB, YD, 0, ZM, 'metal', METAL);
  techo(X0 + 0.2, X1 - 0.2, 0.2, ZM, YD + 0.02, 'concreto', 0x9a9c9b);
  // parapet
  caja(X0, X1, YD, YT, 0, 0.2, 'metal', METAL);
  caja(X0, X0 + 0.2, YD, YT, 0.2, ZM, 'metal', METAL);
  caja(X1 - 0.2, X1, YD, YT, 0.2, ZM, 'metal', METAL);

  // horizontal corrugated cladding
  for (let i = 0; i < 16; i++) {
    const y = YB + 0.02 + i * 0.2;
    caja(X0 - 0.04, 26.7, y, y + 0.1, -0.04, ZM, 'metal', METALC);
  }
  for (let i = 0; i < 2; i++) {
    const y = YD + 0.02 + i * 0.2;
    const h = i === 1 ? 0.18 : 0.1;
    caja(X0 - 0.04, 26.7, y, y + h, -0.04, 0.1, 'metal', METALC);
    caja(X0 - 0.04, X0 + 0.1, y, y + h, 0.1, ZM, 'metal', METALC);
    caja(X1 - 0.1, 26.7, y, y + h, 0.1, ZM, 'metal', METALC);
  }
  // right side: blank corrugated wall below
  for (let i = 0; i < 23; i++) {
    const y = 0.1 + i * 0.3;
    caja(X1 - 0.06, 26.7, y, y + 0.15, 1.2, ZM, 'metal', METALC);
  }

  // ---------- White columns ----------
  caja(X0, 1.6, 0, YB, 0, 1.3, 'liso', BLANCO);
  caja(8.9, 9.7, 0, YB, 0, 0.5, 'liso', BLANCO);
  caja(17.0, 17.8, 0, YB, 0, 0.5, 'liso', BLANCO);
  caja(25.4, 26.7, 0, YB, 0, 1.2, 'liso', BLANCO);
  [[X0, 1.6], [8.9, 9.7], [17.0, 17.8], [25.4, 26.7]].forEach(c => {
    [1.8, 3.6, 5.4].forEach(y => pano('frente', c[0], c[1], y, y + 0.025, -0.01, 'liso', JUNTA));
  });
  [1.8, 3.6, 5.4].forEach(y => pano('izq', 0, 1.3, y, y + 0.025, X0 - 0.01, 'liso', JUNTA));

  // ---------- Front bays ----------
  const vanos = [[1.6, 8.9], [9.7, 17.0], [17.8, 25.4]];
  vanos.forEach((v, k) => {
    const a = v[0], b = v[1], w = b - a;
    caja(a, b, 0, 0.12, 0.2, 0.5, 'liso', 0xc9cccb);
    ventana('frente', a, b, 0.12, 3.6, 0.5, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 3, ny: 1});
    caja(a, b, 3.6, 4.4, 0.25, 0.5, 'liso', BANDA);
    pano('frente', a, b, 3.98, 4.0, 0.24, 'liso', 0xb4c0bc);
    for (let i = 1; i < 4; i++) pano('frente', a + w * i / 4 - 0.012, a + w * i / 4 + 0.012, 3.6, 4.4, 0.24, 'liso', 0xb4c0bc);
    // printed grey mural
    caja(a, b, 4.4, YB, 0.4, 0.5, 'liso', 0xa4a8a9);
    const zf = 0.385;
    pano('frente', a, b, 4.4, k === 2 ? 5.0 : 5.55, zf, 'liso', k === 2 ? 0x858a8b : 0x6d7274);
    // skyline
    const base = k === 2 ? 5.0 : 5.55;
    const n = k === 2 ? 9 : 22;
    for (let i = 0; i < n; i++) {
      const x = a + 0.1 + i * 0.32;
      const h = 0.22 + ((i * 7 + k * 3) % 5) * 0.09;
      pano('frente', x, x + 0.26, base, base + h, zf, 'liso', i % 2 ? 0x8b9092 : 0x959a9b);
    }
    if (k < 2) {
      // bridge with towers and cables
      const zb = 0.375;
      pano('frente', a, b, 5.62, 5.7, zb, 'liso', 0x5a5f61);
      const t = [a + w * 0.32, a + w * 0.74];
      t.forEach(x => {
        pano('frente', x - 0.17, x - 0.09, 5.3, 6.75, zb, 'liso', 0x54595b);
        pano('frente', x + 0.09, x + 0.17, 5.3, 6.75, zb, 'liso', 0x54595b);
        [5.95, 6.3, 6.68].forEach(y => pano('frente', x - 0.17, x + 0.17, y, y + 0.06, zb, 'liso', 0x54595b));
      });
      const cable = (xa, ya, xb, yb) => cuad([xa, ya, zb], [xb, yb, zb], [xb, yb + 0.04, zb], [xa, ya + 0.04, zb], 'liso', 0x666b6d);
      const m = (t[0] + t[1]) / 2;
      cable(a, 5.8, t[0], 6.7);
      cable(t[0], 6.7, m, 5.85);
      cable(m, 5.85, t[1], 6.7);
      cable(t[1], 6.7, b, 5.9);
      // water highlights
      for (let i = 0; i < 4; i++) pano('frente', a + 0.3 + i * 0.7, a + 3.2 + i * 0.95, 4.6 + i * 0.2, 4.63 + i * 0.2, zb, 'liso', 0x868b8d);
    }
  });

  // regular discs facing the street
  const disco = (cx, cy, r, z, color) => {
    const n = 16;
    for (let i = 0; i < n; i += 2) {
      const p = j => [cx + r * Math.cos(2 * Math.PI * j / n), cy + r * Math.sin(2 * Math.PI * j / n), z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', color);
    }
  };

  // concept car printed on the third bay
  {
    const z = 0.37, g = 0x4b5052;
    const q = (a, b, c, d, col, zz) => cuad([a[0], a[1], zz], [b[0], b[1], zz], [c[0], c[1], zz], [d[0], d[1], zz], 'liso', col);
    q([19.0, 4.85], [24.9, 4.8], [24.9, 5.5], [19.2, 5.4], 0x707577, z);
    q([19.2, 5.4], [21.0, 5.9], [24.3, 5.95], [24.9, 5.5], 0x7d8284, z);
    q([20.9, 5.15], [23.5, 5.15], [23.3, 5.85], [21.4, 5.8], 0x34383a, z - 0.01);
    q([20.6, 5.75], [20.85, 5.75], [22.2, 6.9], [21.8, 6.9], g, z - 0.01);
    q([21.8, 6.75], [24.3, 6.45], [24.4, 6.6], [22.0, 6.95], g, z - 0.015);
    q([23.6, 5.9], [23.8, 5.9], [24.4, 6.6], [24.1, 6.6], g, z - 0.02);
    q([22.2, 6.8], [22.4, 6.8], [23.2, 5.9], [23.0, 5.9], g, z - 0.02);
    [20.0, 24.0].forEach(x => {
      disco(x, 5.05, 0.6, z - 0.03, 0x3a3e40);
      disco(x, 5.05, 0.4, z - 0.04, 0x85898b);
      disco(x, 5.05, 0.14, z - 0.05, 0x3a3e40);
    });
  }

  // ---------- Main sign ----------
  caja(7.1, 17.1, 7.0, 8.25, -0.35, 0, 'liso', 0xdcdcd8);
  caja(7.05, 17.15, 6.9, 7.0, -0.38, 0, 'liso', 0x25282a);
  caja(7.05, 17.15, 6.78, 6.9, -0.42, 0, 'liso', 0xe4e5e3);
  aviso('frente', 8.2, 9.35, 7.3, 7.95, -0.36, 'BMW Motorrad', {fondo: 0xdcdcd8, tinta: 0x44484a});
  aviso('frente', 9.55, 10.7, 7.25, 8.0, -0.36, 'BMW Premium Selection', {fondo: 0xdcdcd8, tinta: 0x44484a});
  aviso('frente', 11.0, 17.0, 7.1, 8.15, -0.36, 'Autogermana', {fondo: 0xdcdcd8, tinta: 0x74787a});
  pano('frente', 9.43, 9.47, 7.0, 8.25, -0.36, 'liso', 0x55595b);
  pano('frente', 10.83, 10.87, 7.0, 8.25, -0.36, 'liso', 0x55595b);
  // BMW roundel
  {
    const cx = 7.68, cy = 7.63;
    disco(cx, cy, 0.44, -0.36, 0xf2f2f2);
    disco(cx, cy, 0.41, -0.37, 0x15181c);
    disco(cx, cy, 0.27, -0.38, 0xf4f5f6);
    const sector = a0 => {
      const p = k => [cx + 0.25 * Math.cos(a0 + k * Math.PI / 4), cy + 0.25 * Math.sin(a0 + k * Math.PI / 4), -0.39];
      cuad([cx, cy, -0.39], p(0), p(1), p(2), 'liso', 0x1f77c4);
    };
    sector(Math.PI / 2);
    sector(Math.PI * 1.5);
  }
  // MINI sign
  caja(18.65, 19.95, 7.05, 8.25, -0.35, 0, 'liso', 0xdcdcd8);
  caja(18.6, 20.0, 6.9, 7.05, -0.4, 0, 'liso', 0x3a3d3f);
  for (let i = 0; i < 3; i++) {
    const y = 7.55 + i * 0.12, l = 0.36 + i * 0.09;
    pano('frente', 19.3 - l, 19.3 + l, y, y + 0.05, -0.36, 'liso', 0x25282a);
  }
  disco(19.3, 7.66, 0.29, -0.37, 0x25282a);
  disco(19.3, 7.66, 0.23, -0.38, 0xdcdcd8);
  aviso('frente', 19.09, 19.51, 7.57, 7.75, -0.39, 'MINI', {fondo: 0xdcdcd8, tinta: 0x1b1d1f});

  // ---------- Left side: showroom glass return ----------
  caja(0.45, 0.7, 0, 0.12, 1.3, 10, 'liso', 0xc9cccb);
  ventana('izq', 1.3, 10, 0.12, 3.6, 0.7, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 4, ny: 1});
  caja(0.45, 0.7, 3.6, 4.4, 1.3, 10, 'liso', BANDA);
  ventana('izq', 1.3, 10, 4.4, YB, 0.7, {vidrio: 0x4b5554, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 4, ny: 1});

  // white panelled wall
  [2.9, 4.95].forEach(y => pano('izq', 10, ZM, y, y + 0.025, X0 - 0.01, 'liso', JUNTA));
  for (let i = 1; i < 6; i++) pano('izq', 10 + i * 3.667, 10.025 + i * 3.667, 2.9, YB, X0 - 0.01, 'liso', JUNTA);
  // side door
  pano('izq', 17.2, 20.0, 0, 2.7, X0 - 0.02, 'liso', 0x34383a);
  ventana('izq', 17.3, 19.0, 0.05, 2.6, X0 - 0.02, {vidrio: 0x222a2b, marco: 0x4a4e50, nx: 2});
  caja(0.12, X0, 0, 2.5, 19.2, 20.0, 'liso', 0xdfe1e0);

  // ---------- Black MINI volume ----------
  caja(0.2, X1, 0, YD, ZM, ZN, 'liso', NEGRO);
  techo(0.4, X1 - 0.2, ZM, ZN, YD + 0.02, 'concreto', 0x8b8d8c);
  caja(0.2, 0.4, YD, YT, ZM, ZN, 'liso', NEGRO);
  caja(X1 - 0.2, X1, YD, YT, ZM, ZN, 'liso', 0x7f8487);
  caja(0.4, X1 - 0.2, YD, YT, ZN - 0.2, ZN, 'liso', NEGRO);
  pano('der', ZM, ZN, 0, YT, X1 + 0.01, 'metal', METAL);
  for (let i = 0; i < 24; i++) {
    const y = 3.85 + i * 0.285;
    caja(0.06, 0.2, y, y + 0.14, ZM + 0.1, ZN - 0.1, 'metal', 0x303438);
  }
  caja(0.04, 0.2, 0, YT, ZM, ZM + 0.15, 'liso', NEGRO);
  caja(0.04, 0.2, 0, YT, ZN - 0.15, ZN, 'liso', NEGRO);
  caja(0.04, 0.2, 3.55, 3.85, ZM, ZN, 'liso', NEGRO);
  ventana('izq', 34.6, 41.7, 0.1, 3.5, 0.2, {vidrio: 0x263033, marco: 0x111315, nx: 4, ny: 1});
  caja(0.03, 0.2, 8.6, 10.2, 38.0, 41.6, 'liso', NEGRO);
  aviso('izq', 38.1, 41.5, 8.7, 10.1, 0.02, 'MINI', {fondo: NEGRO, tinta: 0xf4f4f4});
  caja(0.03, 0.2, 3.7, 4.75, 32.3, 34.1, 'liso', 0xe2e2de);
  aviso('izq', 32.4, 34.0, 3.8, 4.65, 0.02, 'MINI', {fondo: 0xe2e2de, tinta: 0x222426});
  caja(0.06, 0.2, 0, 3.0, 32.8, 34.0, 'liso', 0xe2e4e3);
  aviso('izq', 32.9, 33.9, 2.0, 2.7, 0.05, 'BMW', {fondo: 0xe2e4e3, tinta: 0x1f67a8});

  // ---------- Low white workshop at the back ----------
  caja(X0, X1, 0, 6.5, ZN, ZF - 0.1, 'liso', BLANCO);
  caja(X0, 1.0, 6.5, 9.6, ZN, ZN + 1.1, 'liso', BLANCO);
  techo(X0 + 0.2, X1 - 0.2, ZN, ZF - 0.3, 6.52, 'concreto', 0x9a9c9b);
  caja(X0, X0 + 0.2, 6.5, 6.9, ZN + 1.1, ZF - 0.1, 'liso', BLANCO);
  caja(X1 - 0.2, X1, 6.5, 6.9, ZN, ZF - 0.1, 'liso', BLANCO);
  caja(X0, X1, 6.5, 6.9, ZF - 0.3, ZF - 0.1, 'liso', BLANCO);
  for (let i = 0; i < 3; i++) {
    const z = 42.8 + i * 2.8;
    pano('izq', z, z + 2.1, 0, 3.4, X0 - 0.02, 'liso', 0x6b7072);
    for (let j = 1; j < 6; j++) pano('izq', z, z + 2.1, j * 0.56, j * 0.56 + 0.04, X0 - 0.03, 'liso', 0x4d5153);
    ventana('izq', z + 0.55, z + 1.55, 1.3, 2.1, X0 - 0.03, {vidrio: VID, marco: 0x4d5153});
  }
  // rear facade
  for (let i = 0; i < 5; i++) {
    const x = 1.6 + i * 5;
    if (i === 1 || i === 3) {
      pano('fondo', x, x + 3.6, 0, 3.6, ZF - 0.08, 'metal', 0x7b8082);
      for (let j = 1; j < 7; j++) pano('fondo', x, x + 3.6, j * 0.5, j * 0.5 + 0.04, ZF - 0.07, 'liso', 0x565a5c);
    }
    ventana('fondo', x, x + 3.6, 4.4, 5.6, ZF - 0.1, {vidrio: VID, marco: 0x8d9294, nx: 3});
  }

  // ---------- Floodlights along the roof edge ----------
  for (let i = 0; i < 7; i++) {
    const x = 1.3 + i * 4.0;
    caja(x - 0.03, x + 0.03, 10.6, 10.98, 0.04, 0.1, 'metal', 0x8a8e90);
    caja(x - 0.03, x + 0.03, 10.94, 11.0, -0.75, 0.1, 'metal', 0x8a8e90);
    caja(x - 0.45, x + 0.45, 10.94, 11.06, -0.92, -0.72, 'metal', 0x777b7e);
  }
  for (let i = 0; i < 7; i++) {
    const z = 3 + i * 4.4;
    caja(0.38, 0.44, 10.6, 10.98, z - 0.03, z + 0.03, 'metal', 0x8a8e90);
    caja(0.15, 0.44, 10.94, 11.0, z - 0.03, z + 0.03, 'metal', 0x8a8e90);
    caja(0.02, 0.2, 10.94, 11.06, z - 0.45, z + 0.45, 'metal', 0x777b7e);
  }

  // ---------- Roof: skylight strips and low equipment ----------
  for (let i = 0; i < 4; i++) {
    const z = 5 + i * 6.5;
    caja(4, 11.5, YD, YD + 0.15, z, z + 1.3, 'liso', 0xc4cbcc);
    caja(15, 22.5, YD, YD + 0.15, z, z + 1.3, 'liso', 0xc4cbcc);
  }
  caja(8, 10.2, YD, YD + 0.6, 35, 37, 'metal', 0xa9adae);
  caja(12, 14.2, YD, YD + 0.6, 35, 37, 'metal', 0xa9adae);
  caja(17, 19, 6.5, 7.6, 45, 46.6, 'metal', 0xa9adae);
}
