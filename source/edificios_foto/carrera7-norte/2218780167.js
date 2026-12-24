export const medidas = { ancho: 13.8, fondo: 17.9, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e7e8, W2 = 0xd6d8da, CREMA = 0xe2dccd, GRIS = 0x85888a, GRISO = 0x65686a,
        GRISC = 0xa3a7aa, ROJO = 0x8f3036, ROJOO = 0x6c2329, TANQ = 0x77766c, BL = 0xf0f0ee,
        NEGRO = 0x2a2c2e, VID = 0x39444c, CORT = 0x929da8;

  // corrugated sloped sheet, visible from both sides
  function lamina(x0, x1, y0, z0, y1, z1, col, rib, paso){
    cuad([x0,y0,z0],[x1,y0,z0],[x1,y1,z1],[x0,y1,z1],'liso',col);
    const n = Math.floor((x1 - x0) / paso);
    const d = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const a = x0 + d * (i + 0.3), b = a + d * 0.4;
      cuad([a,y0+0.025,z0],[b,y0+0.025,z0],[b,y1+0.025,z1],[a,y1+0.025,z1],'liso',rib);
    }
  }
  // triangular gable wall
  function hastial(x, y, z0, z1, yr, zr, col){
    cuad([x,yr,zr],[x,y,z1],[x,y,zr],[x,y,z0],'liso',col);
  }
  // diamond security grille on a front window
  function rombos(a0, a1, y0, y1, p, n, m, col){
    const sx = (a1 - a0) / n, sy = (y1 - y0) / m, t = 0.014;
    function linea(u0, v0, u1, v1){
      const xa = a0 + u0 * sx, xb = a0 + u1 * sx, ya = y0 + v0 * sy, yb = y0 + v1 * sy;
      cuad([xa-t,ya,p],[xa+t,ya,p],[xb+t,yb,p],[xb-t,yb,p],'liso',col);
    }
    for (let k = -m + 1; k < n; k++){
      const u0 = Math.max(0, k), u1 = Math.min(n, k + m);
      linea(u0, u0 - k, u1, u1 - k);
      linea(u0, m - (u0 - k), u1, m - (u1 - k));
    }
  }

  // ---------- MASSING ----------
  // left projecting unit
  caja(0.02, 3.9, 0, 5.15, 0.22, 14.5, 'liso', W);
  // set-back left bay
  caja(3.9, 7.0, 0, 5.0, 3.2, 14.5, 'liso', W);
  // recessed balcony bay
  caja(7.0, 9.55, 0, 2.55, 3.2, 17.6, 'liso', W2);
  caja(9.55, 10.6, 0, 2.55, 4.1, 17.6, 'liso', W2);
  caja(7.0, 10.6, 2.55, 5.0, 5.0, 17.6, 'liso', CREMA);
  caja(7.0, 10.6, 4.88, 5.0, 3.2, 5.0, 'liso', W2);
  // right bay
  caja(10.6, 13.55, 0, 5.0, 3.2, 17.6, 'liso', W);

  // ---------- ROOFS ----------
  hastial(0.02, 5.15, 0.22, 14.5, 6.45, 7.5, W);
  hastial(3.9, 5.15, 0.22, 14.5, 6.45, 7.5, W);
  lamina(0.02, 3.98, 5.15, 0.04, 6.48, 7.5, GRIS, GRISO, 0.3);
  lamina(0.02, 3.98, 6.48, 7.5, 5.15, 14.58, GRIS, GRISO, 0.3);
  hastial(7.0, 5.0, 3.2, 17.6, 6.25, 8.5, W2);
  hastial(13.55, 5.0, 3.2, 17.6, 6.25, 8.5, W);
  lamina(3.98, 10.6, 5.0, 2.95, 6.28, 8.5, GRIS, GRISO, 0.3);
  lamina(10.6, 13.6, 5.03, 2.95, 6.31, 8.5, GRISC, GRIS, 0.3);
  lamina(3.98, 7.0, 6.28, 8.5, 5.0, 14.58, GRIS, GRISO, 0.3);
  lamina(7.0, 13.6, 6.28, 8.5, 5.0, 17.7, GRIS, GRISO, 0.3);
  // ridge caps
  caja(0.02, 3.98, 6.4, 6.53, 7.38, 7.62, 'liso', GRISO);
  caja(3.98, 13.58, 6.2, 6.35, 8.38, 8.62, 'liso', GRISO);
  // fascias
  caja(0.02, 3.95, 5.0, 5.15, 0.1, 0.22, 'liso', W2);
  caja(3.9, 7.0, 4.86, 5.0, 3.05, 3.2, 'liso', W2);
  caja(7.0, 13.55, 4.86, 5.0, 3.05, 3.2, 'liso', W2);

  // ---------- WATER TANKS on white party wall ----------
  caja(3.55, 4.25, 4.9, 6.9, 4.8, 9.4, 'liso', W);
  for (let i = 0; i < 4; i++){
    const z = 4.6 + i * 1.23, h = i === 0 ? 7.6 : 7.5;
    caja(3.2, 4.6, 6.88, h, z, z + 1.08, 'concreto', TANQ);
    caja(3.14, 4.66, h - 0.1, h, z - 0.04, z + 1.12, 'concreto', 0x68675f);
    caja(4.25, 4.33, 5.2, 6.9, z + 0.4, z + 0.52, 'liso', 0xb5b6b4);
  }
  // TV antennas
  const ant = [[3.7, 5.2, 9.2], [4.1, 6.5, 9.05], [4.0, 9.0, 8.7]];
  for (const [ax, az, at] of ant){
    caja(ax - 0.02, ax + 0.02, 7.4, at, az - 0.02, az + 0.02, 'metal', 0x55585a);
    caja(ax - 0.6, ax + 0.6, at - 0.12, at - 0.09, az - 0.015, az + 0.015, 'metal', 0x55585a);
    for (let k = 0; k < 5; k++){
      const x = ax - 0.5 + k * 0.25;
      caja(x - 0.01, x + 0.01, at - 0.12, at - 0.09, az - 0.25, az + 0.25, 'metal', 0x55585a);
    }
  }

  // ---------- LEFT UNIT FRONT ----------
  ventana('frente', 0.45, 3.5, 2.95, 4.8, 0.22, {vidrio: CORT, marco: BL, nx: 4, ny: 1});
  rombos(0.5, 1.05, 2.98, 4.75, 0.14, 3, 8, BL);
  rombos(2.95, 3.45, 2.98, 4.75, 0.14, 3, 8, BL);
  baranda('frente', 0.45, 3.5, 2.95, 0.12, {alto: 0.65, color: BL, cada: 0.13});
  caja(0.35, 3.6, 2.85, 2.95, 0.06, 0.22, 'liso', W2);
  lamina(0.05, 3.88, 2.42, 0.02, 2.62, 0.24, ROJO, ROJOO, 0.25);
  ventana('frente', 0.5, 2.1, 0.9, 2.1, 0.22, {vidrio: VID, marco: BL, nx: 3});
  caja(2.6, 3.5, 0, 2.15, 0.17, 0.22, 'liso', 0x6b4a35);
  ventana('frente', 2.75, 3.35, 1.45, 2.0, 0.17, {vidrio: VID, marco: 0x5a3d2b, grosor: 0.05, saliente: 0.03});

  // ---------- SET-BACK LEFT BAY ----------
  const lv = [[4.0, 4.6, 1], [4.68, 5.48, 1], [5.56, 6.65, 2]];
  for (const [a, b, n] of lv)
    ventana('frente', a, b, 3.3, 4.6, 3.2, {vidrio: 0x7d868b, marco: BL, nx: n, ny: 7, grosor: 0.06});
  caja(3.95, 6.72, 3.2, 3.3, 3.08, 3.2, 'liso', W2);
  ventana('frente', 4.3, 5.6, 0.9, 2.1, 3.2, {vidrio: VID, marco: BL, nx: 4, ny: 2});

  // ---------- RECESSED BALCONY ----------
  caja(7.0, 7.05, 2.55, 4.6, 3.95, 4.75, 'liso', 0x8a6a4e);
  ventana('frente', 8.25, 9.0, 3.8, 4.72, 5.0, {vidrio: VID, marco: 0x7a5a42, ny: 2});
  ventana('frente', 9.05, 10.4, 3.7, 4.72, 5.0, {vidrio: 0x7b6d5c, marco: 0x7a5a42, nx: 2});
  caja(7.0, 7.12, 4.0, 4.22, 3.5, 3.62, 'metal', NEGRO);
  baranda('frente', 7.05, 9.5, 2.55, 3.26, {alto: 0.9, color: BL, cada: 0.12});
  caja(7.0, 9.55, 2.42, 2.56, 3.12, 3.2, 'liso', W);
  // grey sheet awning over the recess
  lamina(7.0, 10.6, 4.62, 2.5, 4.93, 3.2, 0x8c949b, 0x737b82, 0.3);
  caja(7.05, 7.09, 4.6, 4.9, 2.55, 3.2, 'metal', GRISO);
  caja(10.5, 10.54, 4.6, 4.9, 2.55, 3.2, 'metal', GRISO);

  // ---------- EXTERIOR STAIR ----------
  const N = 14, sz = 3.3 / N, sy = 2.55 / N;
  for (let i = 0; i < N; i++){
    const z = 0.8 + i * sz;
    caja(9.65, 10.58, 0, (i + 1) * sy, z, i === N - 1 ? 4.12 : z + sz, 'liso', i % 2 ? 0xc3a485 : 0xb89878);
  }
  for (const x of [9.53, 9.65])
    cuad([x,0,0.8],[x,0.95,0.8],[x,3.45,4.1],[x,0,4.1],'liso',W);
  cuad([9.53,0,0.8],[9.65,0,0.8],[9.65,0.95,0.8],[9.53,0.95,0.8],'liso',W);
  cuad([9.53,2.5,4.1],[9.65,2.5,4.1],[9.65,3.45,4.1],[9.53,3.45,4.1],'liso',W);
  cuad([9.47,0.97,0.78],[9.71,0.97,0.78],[9.71,3.47,4.1],[9.47,3.47,4.1],'liso',ROJO);
  cuad([9.47,0.88,0.78],[9.47,0.97,0.78],[9.47,3.47,4.1],[9.47,3.38,4.1],'liso',ROJO);

  // ---------- LEFT GARAGE ENCLOSURE ----------
  lamina(5.9, 9.47, 2.22, 0.76, 2.55, 3.2, ROJO, ROJOO, 0.25);
  caja(6.0, 9.45, 2.1, 2.2, 0.8, 0.88, 'metal', BL);
  for (const x of [6.0, 7.2, 7.9, 9.37])
    caja(x, x + 0.08, 0, 2.2, 0.8, 0.88, 'metal', BL);
  baranda('frente', 6.05, 7.25, 0, 0.84, {alto: 2.12, color: BL, cada: 0.1});
  baranda('frente', 7.95, 9.4, 0, 0.84, {alto: 2.12, color: BL, cada: 0.1});
  baranda('der', 0.85, 3.2, 0, 6.04, {alto: 2.15, color: BL, cada: 0.14});
  caja(6.05, 7.25, 0.95, 1.02, 0.81, 0.87, 'metal', BL);
  caja(7.95, 9.4, 0.95, 1.02, 0.81, 0.87, 'metal', BL);
  // folded-open leaf
  baranda('der', 0.85, 1.5, 0, 7.92, {alto: 2.1, color: BL, cada: 0.1});
  // house front inside
  caja(7.1, 8.0, 0, 2.1, 3.14, 3.2, 'liso', 0x4b3a30);
  ventana('frente', 8.2, 9.3, 0.9, 2.05, 3.2, {vidrio: VID, marco: BL, nx: 2});

  // ---------- RIGHT BAY ----------
  ventana('frente', 11.0, 13.1, 3.35, 4.65, 3.2, {vidrio: VID, marco: BL, nx: 3});
  pano('frente', 11.07, 11.5, 3.42, 4.58, 3.165, 'liso', 0xc9c8c1);
  pano('frente', 12.68, 13.03, 3.42, 4.58, 3.165, 'liso', 0xc9c8c1);
  rombos(11.05, 13.05, 3.4, 4.6, 3.13, 9, 4, BL);
  caja(10.92, 13.18, 3.26, 3.35, 3.08, 3.2, 'liso', W2);
  caja(13.4, 13.48, 0, 4.95, 3.1, 3.2, 'liso', 0xc6c9cb);
  // red tile strip
  lamina(10.6, 13.55, 2.56, 2.65, 2.82, 3.2, ROJO, ROJOO, 0.22);
  cuad([10.6,2.48,2.65],[13.55,2.48,2.65],[13.55,2.56,2.65],[10.6,2.56,2.65],'liso',ROJOO);

  // carport with corrugated sheet and white bars
  lamina(10.6, 13.55, 2.2, 0.72, 2.48, 3.2, 0xb4b7b6, 0x8f9393, 0.22);
  caja(10.65, 13.52, 2.08, 2.18, 0.8, 0.88, 'metal', BL);
  for (const x of [10.65, 12.05, 13.44])
    caja(x, x + 0.08, 0, 2.18, 0.8, 0.88, 'metal', BL);
  baranda('frente', 10.7, 13.48, 0, 0.84, {alto: 2.1, color: BL, cada: 0.15});
  baranda('der', 0.85, 3.2, 0, 13.48, {alto: 2.15, color: BL, cada: 0.1});
  baranda('izq', 0.85, 3.2, 0, 10.66, {alto: 2.15, color: BL, cada: 0.16});
  for (const y of [0.7, 1.4])
    caja(10.7, 13.48, y, y + 0.05, 0.81, 0.87, 'metal', BL);
  caja(10.95, 11.8, 0, 2.1, 3.14, 3.2, 'liso', 0x5b4636);
  ventana('frente', 12.1, 13.25, 0.9, 2.05, 3.2, {vidrio: VID, marco: BL, nx: 2});

  // ---------- BACK (inferred) ----------
  for (const [a, b, p] of [[0.8, 2.6, 14.5], [4.5, 6.2, 14.5], [7.7, 9.5, 17.6], [11.2, 13.0, 17.6]]){
    ventana('fondo', a, b, 3.4, 4.6, p, {vidrio: VID, marco: BL, nx: 3});
    ventana('fondo', a, b, 0.95, 2.1, p, {vidrio: VID, marco: BL, nx: 3});
  }
  caja(3.0, 3.8, 0, 2.1, 14.5, 14.55, 'liso', 0x6b5a4a);
  caja(9.9, 10.7, 0, 2.1, 17.6, 17.65, 'liso', 0x6b5a4a);
}
