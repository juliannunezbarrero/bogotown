export const medidas = { ancho: 16.5, fondo: 23.4, alto: 20.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcd8, MURO = 0xc9c8c3, NEGRO = 0x24252a, NEGRO2 = 0x303138;
  const AZUL = 0x27305a, ROJO = 0xc23a3c, VID = 0x6f7f86, MARCO = 0xb4b6b4;
  const COL = 0xb3aea2, ACERO = 0x7d8582, POSTE = 0xd2d3d0;

  // vertical cylinder made of flat facets
  const cilindro = (cx, cz, r, y0, y1, n, mat, color) => {
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], mat, color);
    }
  };

  // ---------- main volume ----------
  caja(0, 16.5, 0, 6.6, 0.6, 23.4, 'concreto', MURO);
  caja(0, 0.25, 6.6, 7.1, 1.2, 23.4, 'concreto', MURO);
  caja(16.25, 16.5, 6.6, 7.1, 1.2, 23.4, 'concreto', MURO);
  caja(0.25, 16.25, 6.6, 7.0, 23.15, 23.4, 'concreto', MURO);
  // low-pitch metal roof, ribs and skylights
  inclinado(0.25, 16.25, 7.0, 1.2, 6.65, 23.15, 'metal', 0x8f9493);
  for (let i = 1; i < 16; i++) {
    const x = 0.25 + i;
    inclinado(x - 0.04, x + 0.04, 7.04, 1.2, 6.69, 23.15, 'metal', 0x777c7b);
  }
  for (const x of [5.3, 9.3, 13.3]) {
    inclinado(x, x + 0.9, 6.97, 5.0, 6.75, 19.0, 'liso', 0xc6d0d0);
  }

  // ---------- side fins with scooped tops ----------
  const aleta = (x0, x1, h) => {
    caja(x0, x1, 0, h - 0.7, -0.5, 1.5, 'concreto', BLANCO);
    const n = 12;
    for (let i = 0; i < n; i++) {
      const z0 = -0.5 + 2.0 * i / n, z1 = -0.5 + 2.0 * (i + 1) / n;
      const t = (i + 0.5) / n;
      let y = h - (t > 0.5 ? 0.15 : 0);
      if (t > 0.25 && t < 0.8) y -= 0.5 * Math.sin((t - 0.25) / 0.55 * Math.PI);
      caja(x0, x1, h - 0.7, y, z0, z1, 'concreto', BLANCO);
    }
  };
  aleta(0, 0.45, 8.1);
  aleta(16.05, 16.5, 8.7);

  // ---------- glazed front ----------
  const zg = 0.6;
  caja(0.45, 16.05, 0, 0.12, 0.45, 0.6, 'concreto', 0x8d8a84);
  const v = (a0, a1, y0, y1, o) => ventana('frente', a0, a1, y0, y1, zg,
    Object.assign({ vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.07 }, o || {}));
  // left bay
  v(0.45, 4.45, 0.12, 2.6);
  v(4.45, 4.95, 0.12, 2.6);
  v(0.45, 4.45, 2.6, 4.5);
  v(4.45, 4.95, 2.6, 4.5);
  // central bay: entrance below, three panes above
  const bajos = [5.2, 6.65, 8.3, 10.0, 11.15];
  for (let i = 0; i < 4; i++) v(bajos[i], bajos[i + 1], 0.12, 2.6);
  const altos = [5.2, 6.35, 9.65, 11.15];
  for (let i = 0; i < 3; i++) v(altos[i], altos[i + 1], 2.6, 4.5);
  caja(8.16, 8.22, 0.85, 1.55, 0.46, 0.6, 'metal', 0xd8d8d4);
  caja(8.38, 8.44, 0.85, 1.55, 0.46, 0.6, 'metal', 0xd8d8d4);
  // right bay
  v(11.45, 16.05, 0.12, 2.6);
  v(11.45, 16.05, 2.6, 4.5);
  // transom beam
  caja(0.45, 16.05, 2.54, 2.66, 0.47, 0.6, 'metal', MARCO);
  // louvre band under the canopy
  pano('frente', 0.45, 16.05, 4.5, 5.0, 0.57, 'metal', 0x74766f);
  for (let i = 0; i < 6; i++) {
    const y = 4.52 + i * 0.08;
    caja(0.45, 16.05, y, y + 0.03, 0.5, 0.58, 'metal', 0xa9aaa3);
  }
  for (const x of [1.45, 2.45, 3.45, 4.45, 6.35, 8.0, 9.65, 12.6, 13.75, 14.9]) {
    caja(x - 0.025, x + 0.025, 4.5, 5.0, 0.48, 0.58, 'metal', MARCO);
  }
  // round concrete columns
  cilindro(5.1, 0.3, 0.21, 0, 5.05, 14, 'concreto', COL);
  cilindro(11.3, 0.3, 0.21, 0, 5.05, 14, 'concreto', COL);
  // dark downpipe at the left end
  caja(0.5, 0.6, 0, 5.05, 0.3, 0.4, 'metal', 0x4a302b);

  // ---------- curved black canopy ----------
  const fx0 = 0.45, fx1 = 16.05, zb = 0.6;
  cuad([fx0, 5.0, zb], [fx1, 5.0, zb], [fx1, 5.0, 0.3], [fx0, 5.0, 0.3], 'liso', NEGRO);
  const N = 16;
  const perfil = i => {
    const t = i / N * Math.PI / 2;
    return [6.3 - 1.3 * Math.cos(t), 0.3 - 1.45 * Math.sin(t)];
  };
  for (let i = 0; i < N; i++) {
    const [ya, za] = perfil(i), [yb, zc] = perfil(i + 1);
    const c = i % 2 ? NEGRO : NEGRO2;
    cuad([fx0, ya, za], [fx1, ya, za], [fx1, yb, zc], [fx0, yb, zc], 'liso', c);
    for (const x of [fx0, fx1]) {
      cuad([x, ya, za], [x, yb, zc], [x, yb, zb], [x, ya, zb], 'liso', c);
    }
  }
  caja(fx0, fx1, 6.3, 7.35, -1.13, 1.2, 'liso', NEGRO);
  for (let i = 0; i < 7; i++) {
    const y = 6.3 + i * 0.15;
    caja(fx0, fx1, y, y + 0.1, -1.17, -1.12, 'liso', NEGRO2);
  }
  caja(fx0, fx1, 7.35, 7.41, -1.17, 1.2, 'metal', 0x3a3b40);

  // ---------- main sign ----------
  const sx0 = 1.5, sx1 = 14.2, zs = -1.36;
  caja(sx0, sx1, 6.17, 7.45, -1.33, -1.1, 'metal', 0xa7a9ad);
  pano('frente', sx0 + 0.03, sx1 - 0.03, 6.2, 7.42, -1.345, 'liso', AZUL);
  // red ribbon: high at the left, low along the centre, high at the right
  const cinta = [
    [1.53, 7.0, 7.22], [2.75, 7.0, 7.22], [2.98, 6.92, 7.18], [3.15, 6.75, 7.05],
    [3.4, 6.42, 6.76], [3.58, 6.29, 6.57], [3.8, 6.25, 6.48],
    [11.75, 6.25, 6.48], [11.98, 6.29, 6.57], [12.15, 6.42, 6.76],
    [12.38, 6.75, 7.05], [12.55, 6.92, 7.18], [12.78, 7.0, 7.22], [14.17, 7.0, 7.22]
  ];
  for (let i = 0; i < cinta.length - 1; i++) {
    const a = cinta[i], b = cinta[i + 1];
    cuad([a[0], a[1], zs], [b[0], b[1], zs], [b[0], b[2], zs], [a[0], a[2], zs], 'liso', ROJO);
  }
  aviso('frente', 1.62, 2.85, 6.32, 6.88, -1.365, 'CRA', { fondo: AZUL, tinta: 0xf2f2f2 });
  aviso('frente', 5.9, 9.9, 6.76, 7.18, -1.365, 'CARLOS ROPERO', { fondo: AZUL, tinta: 0xf2f2f2 });
  aviso('frente', 7.0, 8.8, 6.54, 6.74, -1.365, 'AUTOMÓVILES', { fondo: AZUL, tinta: 0xd9dbe2 });
  aviso('frente', 12.7, 14.08, 6.38, 6.78, -1.365, 'USADOS', { fondo: AZUL, tinta: 0xf2f2f2 });
  // thin red car silhouettes over the logos
  const arco = (cx, w, y, h) => {
    for (let i = 0; i < 8; i++) {
      const a = i / 8, b = (i + 1) / 8;
      const xa = cx - w / 2 + w * a, xb = cx - w / 2 + w * b;
      const ya = y + h * Math.sin(Math.PI * a), yb = y + h * Math.sin(Math.PI * b);
      cuad([xa, ya, -1.37], [xb, yb, -1.37], [xb, yb + 0.03, -1.37], [xa, ya + 0.03, -1.37], 'liso', ROJO);
    }
  };
  arco(7.9, 1.7, 7.17, 0.16);
  arco(2.2, 0.9, 6.85, 0.09);

  // ---------- low boundary wall with railing at the right ----------
  caja(16.33, 16.5, 0, 0.7, -1.5, -0.5, 'concreto', BLANCO);
  baranda('der', -1.48, -0.5, 0.7, 16.42, { alto: 1.3, color: 0xd8d6d0, cada: 0.14 });

  // ---------- back ----------
  rejilla(0.8, 15.7, 4.2, 5.6, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 23.4, { vidrio: VID, marco: 0x8b8e8d, nx: 3 });
  }, { margenX: 0.3, margenY: 0.1 });
  pano('fondo', 6.2, 10.0, 0, 3.2, 23.42, 'metal', 0x858988);
  for (let i = 1; i < 10; i++) {
    pano('fondo', 6.2, 10.0, i * 0.32, i * 0.32 + 0.04, 23.43 - 0.005, 'metal', 0x666a69);
  }
  pano('fondo', 12.4, 13.4, 0, 2.2, 23.42, 'metal', 0x5b5f60);

  // ---------- billboard mast rising through the roof ----------
  const px = 2.7, pz = 3.3;
  cilindro(px, pz, 0.36, 6.5, 16.2, 16, 'metal', POSTE);
  cilindro(px, pz, 0.45, 10.9, 11.15, 16, 'metal', POSTE);
  techo(px - 0.31, px + 0.31, pz - 0.31, pz + 0.31, 11.15, 'metal', POSTE);
  // ladder
  caja(2.42, 2.46, 6.6, 16.2, 2.76, 2.8, 'metal', ACERO);
  caja(2.88, 2.92, 6.6, 16.2, 2.76, 2.8, 'metal', ACERO);
  for (let y = 7; y < 16.1; y += 0.45) {
    caja(2.42, 2.92, y, y + 0.03, 2.76, 2.8, 'metal', ACERO);
  }
  for (const y of [7.5, 10.5, 13.5, 15.9]) {
    caja(2.46, 2.5, y, y + 0.05, 2.78, 3.1, 'metal', ACERO);
    caja(2.84, 2.88, y, y + 0.05, 2.78, 3.1, 'metal', ACERO);
  }
  // steel platform
  const bz0 = 2.0, bz1 = 12.6;
  for (const x of [1.7, 2.62, 3.5]) {
    caja(x, x + 0.14, 16.1, 16.3, bz0, bz1, 'metal', ACERO);
  }
  for (const x of [1.7, 2.62]) {
    caja(x, x + 0.1, 16.8, 16.92, bz0, bz1, 'metal', ACERO);
  }
  const tramos = 9;
  for (let i = 0; i <= tramos; i++) {
    const z = bz0 + (bz1 - bz0 - 0.1) * i / tramos;
    caja(1.7, 3.64, 16.12, 16.24, z, z + 0.1, 'metal', ACERO);
    caja(1.7, 1.8, 16.2, 16.9, z, z + 0.1, 'metal', ACERO);
    caja(2.62, 2.72, 16.2, 16.9, z, z + 0.1, 'metal', ACERO);
    caja(1.7, 2.72, 16.8, 16.92, z, z + 0.1, 'metal', ACERO);
    if (i < tramos) {
      const z2 = z + (bz1 - bz0 - 0.1) / tramos;
      cuad([2.7, 16.25, z], [2.7, 16.33, z], [2.7, 16.9, z2], [2.7, 16.82, z2], 'metal', ACERO);
    }
  }
  // panel, facing the right-hand side
  caja(1.95, 2.45, 16.9, 20.9, bz0, bz1, 'metal', 0x686d70);
  pano('der', bz0 + 0.08, bz1 - 0.08, 16.98, 20.82, 2.47, 'liso', 0xd9d6d4);
  pano('izq', bz0 + 0.08, bz1 - 0.08, 16.98, 20.82, 1.93, 'liso', 0xc9cac8);
  const lineas = ['SI PARA TI', 'ES MÁS QUE', 'UN MOTOR', 'ENTONCES DALE', 'MÁS QUE ACEITE'];
  for (let i = 0; i < lineas.length; i++) {
    const y = 19.75 - i * 0.42;
    aviso('der', 2.5, 5.2, y, y + 0.36, 2.485, lineas[i],
      { fondo: 0xd9d6d4, tinta: i === 2 || i === 4 ? 0xb8433f : 0x6d6a70 });
  }
  // simplified group of figures
  const figura = (z, w, y1, c, piel) => {
    cuad([2.485, 17.0, z - w], [2.485, 17.0, z + w], [2.485, y1 - 0.75, z + w * 0.6], [2.485, y1 - 0.75, z - w * 0.6], 'liso', c);
    pano('der', z - 0.27, z + 0.27, y1 - 0.75, y1, 2.485, 'liso', 0x3b3030);
    pano('der', z - 0.17, z + 0.17, y1 - 0.7, y1 - 0.2, 2.495, 'liso', piel);
  };
  figura(6.3, 0.75, 19.5, 0x6b5553, 0xb08c7a);
  figura(8.3, 0.75, 19.4, 0x544a4e, 0xb08c7a);
  figura(7.3, 0.85, 20.4, 0x7e4a47, 0xa07a68);
  aviso('der', 9.1, 12.2, 18.75, 19.6, 2.49, 'MOTUL', { fondo: 0xc8403c, tinta: 0xffffff });
  aviso('der', 9.5, 12.3, 17.85, 18.6, 2.49, 'ES MÁS', { fondo: 0xd9d6d4, tinta: 0xc23a3c });
  // floodlight arms
  for (const z of [3.1, 6.1, 9.1, 12.1]) {
    caja(3.5, 5.0, 16.2, 16.26, z, z + 0.06, 'metal', 0x55595a);
    caja(4.9, 5.25, 16.15, 16.4, z - 0.15, z + 0.21, 'metal', 0x3d4042);
  }
}
