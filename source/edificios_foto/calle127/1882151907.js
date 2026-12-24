export const medidas = { ancho: 19.8, fondo: 25.8, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e4de, BL2 = 0xd6d3cb, MAR = 0x5f4a3d, MAR2 = 0x4c3a30, NEG = 0x222326;
  const TJ = 0x8a5540, TJA = 0xa9694d, TJB = 0x9b5d45, TJC = 0xb57a5c, VID = 0x46525a, LAD = 0x93573f;
  const L = 0.2, R = 15.4;

  // Clay-tile slope running from (ya, za) to (yb, zb), with za < zb
  function teja(x0, x1, ya, za, yb, zb){
    const g = 0.13;
    cuad([x0, ya, za], [x0, yb, zb], [x1, yb, zb], [x1, ya, za], 'liso', TJ);
    cuad([x0, ya - g, za], [x1, ya - g, za], [x1, yb - g, zb], [x0, yb - g, zb], 'liso', MAR);
    cuad([x0, ya - g, za], [x0, yb - g, zb], [x0, yb, zb], [x0, ya, za], 'liso', TJB);
    cuad([x1, ya - g, za], [x1, ya, za], [x1, yb, zb], [x1, yb - g, zb], 'liso', TJB);
    pano('frente', x0, x1, ya - g, ya, za, 'liso', TJB);
    pano('fondo', x0, x1, yb - g, yb, zb, 'liso', TJB);
    const n = Math.floor((x1 - x0) / 0.3), s = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const a = x0 + i * s + 0.04, b = a + s - 0.08, m = (a + b) / 2, h = 0.075;
      const c = i % 5 === 2 ? TJC : (i % 2 ? TJA : TJB);
      cuad([a, ya, za], [a, yb, zb], [m, yb + h, zb], [m, ya + h, za], 'liso', c);
      cuad([m, ya + h, za], [m, yb + h, zb], [b, yb, zb], [b, ya, za], 'liso', c);
    }
  }
  // Wall section below a slope, on plane x
  function cuna(x, z0, z1, yb, y0, y1){
    cuad([x, yb, z0], [x, yb, z1], [x, y1, z1], [x, y0, z0], 'liso', BL);
  }

  // ---------- Front volume: garage level ----------
  caja(L, R, 0, 3.0, 0.4, 5.6, 'liso', BL);
  caja(L, 0.8, 0, 2.6, 0, 0.4, 'liso', BL);
  caja(4.9, 6.0, 0, 2.6, 0, 0.4, 'liso', BL);
  caja(14.3, R, 0, 2.6, 0, 0.4, 'liso', BL);
  caja(L, R, 2.6, 3.15, 0, 0.7, 'liso', BL);

  function porton(a, b, hojas){
    caja(a, b, 0, 2.6, 0.28, 0.4, 'metal', NEG);
    const w = (b - a) / hojas;
    for (let i = 0; i < hojas; i++){
      const x = a + i * w;
      caja(x, x + 0.07, 0, 2.6, 0.22, 0.28, 'metal', 0x303135);
      caja(x + w - 0.07, x + w, 0, 2.6, 0.22, 0.28, 'metal', 0x303135);
      caja(x + 0.07, x + w - 0.07, 1.42, 1.5, 0.23, 0.28, 'metal', 0x303135);
      ventana('frente', x + w * 0.22, x + w * 0.85, 1.6, 2.4, 0.28,
        {vidrio: 0x59636a, marco: NEG, grosor: 0.05, saliente: 0.05, nx: 7, ny: 3});
      for (let k = 1; k < 8; k++){
        const q = x + w * k / 8;
        caja(q - 0.012, q + 0.012, 0.08, 1.42, 0.255, 0.28, 'metal', 0x34353a);
      }
    }
  }
  porton(6.0, 14.3, 2);
  porton(0.8, 4.9, 1);

  // ---------- Front volume: main floor ----------
  caja(L, R, 3.0, 5.4, 0.7, 5.6, 'liso', BL);

  function mirador(a, b, n){
    caja(a, b, 3.15, 5.25, 0.1, 0.7, 'liso', MAR);
    const w = (b - a) / n;
    for (let i = 0; i < n; i++){
      const x = a + i * w;
      ventana('frente', x + 0.06, x + w - 0.06, 3.98, 5.15, 0.1,
        {vidrio: 0x7d898c, marco: 0x6d584a, grosor: 0.06, saliente: 0.06, nx: 4, ny: 4});
      caja(x + 0.1, x + w / 2 - 0.04, 3.28, 3.85, 0.05, 0.1, 'liso', 0x6d584a);
      caja(x + w / 2 + 0.04, x + w - 0.1, 3.28, 3.85, 0.05, 0.1, 'liso', 0x6d584a);
    }
    caja(a - 0.05, b + 0.05, 3.88, 3.96, 0.02, 0.1, 'liso', MAR2);
    caja(a - 0.05, b + 0.05, 3.15, 3.23, 0.02, 0.1, 'liso', MAR2);
  }
  mirador(6.6, 12.8, 4);
  mirador(1.2, 4.3, 2);

  // Lower roof, up to the clerestory windows
  teja(0, 15.65, 5.35, -0.1, 7.0, 5.6);
  cuna(R, 0.7, 5.6, 5.4, 5.48, 6.92);
  cuna(L, 0.7, 5.6, 5.4, 5.48, 6.92);
  pano('fondo', L, 1.5, 5.4, 6.92, 5.6, 'liso', BL);

  // ---------- Raised central volume ----------
  caja(1.5, R, 0, 8.25, 5.6, 14, 'liso', BL);
  teja(1.2, 15.7, 8.2, 5.0, 9.64, 9.8);
  teja(1.2, 15.7, 9.64, 9.8, 8.2, 14.6);
  for (const x of [1.5, R]){
    cuna(x, 5.6, 9.8, 8.25, 8.3, 9.57);
    cuna(x, 9.8, 14, 8.25, 9.57, 8.3);
  }
  caja(1.2, 15.7, 9.58, 9.75, 9.68, 9.92, 'liso', TJB);
  // Two ribbon-window groups
  for (const [a, b] of [[2.1, 7.6], [9.0, 14.6]]){
    ventana('frente', a, b, 7.18, 8.02, 5.6,
      {vidrio: VID, marco: MAR2, grosor: 0.08, saliente: 0.08, nx: 5, ny: 1});
    caja(a - 0.1, b + 0.1, 7.06, 7.16, 5.48, 5.6, 'liso', BL2);
  }
  ventana('izq', 7.2, 8.8, 6.0, 7.3, 1.5, {vidrio: VID, marco: MAR, nx: 2, ny: 2});
  ventana('izq', 10.8, 12.4, 6.0, 7.3, 1.5, {vidrio: VID, marco: MAR, nx: 2, ny: 2});
  ventana('der', 11.4, 12.8, 6.75, 7.8, R, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  ventana('fondo', 3.0, 6.6, 7.2, 8.0, 14, {vidrio: VID, marco: MAR, nx: 4, ny: 1});
  ventana('fondo', 9.4, 13.0, 7.2, 8.0, 14, {vidrio: VID, marco: MAR, nx: 4, ny: 1});

  // ---------- Entrance wing on the right ----------
  const X2 = 19.4;
  caja(R, X2, 0, 4.5, 6.5, 13.9, 'liso', BL);
  teja(R, 19.7, 4.2, 5.2, 6.2, 10.2);
  teja(R, 19.7, 6.2, 10.2, 4.2, 15.2);
  caja(R, 19.7, 6.13, 6.31, 10.08, 10.32, 'liso', TJB);
  cuna(X2, 6.5, 10.2, 4.5, 4.62, 6.12);
  cuna(X2, 10.2, 13.9, 4.5, 6.12, 4.62);
  // Porch beam and post
  caja(R, X2, 3.95, 4.14, 5.4, 5.6, 'liso', MAR2);
  caja(19.15, X2, 1.44, 3.95, 5.38, 5.62, 'liso', BL);
  // Landing and steps
  caja(R, X2, 0, 1.44, 4.8, 6.5, 'liso', BL2);
  techo(R, X2, 4.8, 6.5, 1.45, 'ladrillo', LAD);
  for (let i = 0; i < 7; i++){
    const z = 1.3 + i * 0.5;
    caja(R, 17.6, i * 0.18, (i + 1) * 0.18, z, 4.8, 'ladrillo', i % 2 ? LAD : 0x9d6048);
  }
  // Sloping white wall beside the steps
  cuad([17.6, 0, 0.8], [17.6, 0, 4.8], [17.6, 1.6, 4.8], [17.6, 0.35, 0.8], 'liso', BL);
  cuad([17.85, 0, 0.8], [17.85, 0, 4.8], [17.85, 1.6, 4.8], [17.85, 0.35, 0.8], 'liso', BL);
  cuad([17.6, 0.35, 0.8], [17.6, 1.6, 4.8], [17.85, 1.6, 4.8], [17.85, 0.35, 0.8], 'liso', BL2);
  pano('frente', 17.6, 17.85, 0, 0.35, 0.8, 'liso', BL);
  pano('fondo', 17.6, 17.85, 1.4, 1.6, 4.8, 'liso', BL);
  // Sloping black railings
  function pasamanos(x, z0, z1, y0, y1, h, pie){
    const n = 20;
    for (let i = 0; i <= n; i++){
      const t = i / n, z = z0 + (z1 - z0) * t, y = y0 + (y1 - y0) * t;
      const r = i % 5 === 0 ? 0.028 : 0.013;
      caja(x - r, x + r, pie ? 0 : y - 0.06, y + h, z - r, z + r, 'metal', NEG);
    }
    for (const k of [0.12, h]){
      cuad([x - 0.03, y0 + k, z0], [x - 0.03, y1 + k, z1], [x + 0.03, y1 + k, z1], [x + 0.03, y0 + k, z0], 'metal', NEG);
      cuad([x, y0 + k - 0.05, z0], [x, y1 + k - 0.05, z1], [x, y1 + k, z1], [x, y0 + k, z0], 'metal', NEG);
    }
  }
  pasamanos(17.72, 0.85, 4.75, 0.366, 1.58, 0.9, false);
  pasamanos(15.5, 0.9, 4.75, 0.05, 1.44, 0.95, true);
  baranda('frente', 17.85, 19.35, 1.44, 4.86, {alto: 1.0, color: NEG, cada: 0.14});
  baranda('der', 4.86, 6.45, 1.44, 19.34, {alto: 1.0, color: NEG, cada: 0.14});
  // Entrance door and barred window
  caja(15.75, 17.25, 1.44, 3.75, 6.4, 6.5, 'liso', MAR2);
  caja(15.85, 17.15, 1.44, 3.65, 6.35, 6.4, 'liso', 0x2c2522);
  for (let i = 0; i < 4; i++){
    const y = 1.62 + i * 0.5;
    caja(15.97, 16.45, y, y + 0.38, 6.31, 6.35, 'liso', 0x3b302a);
    caja(16.55, 17.03, y, y + 0.38, 6.31, 6.35, 'liso', 0x3b302a);
  }
  ventana('frente', 17.65, 18.95, 2.0, 3.7, 6.5, {vidrio: 0x69757a, marco: NEG, nx: 5, ny: 4});
  ventana('der', 8.2, 9.6, 2.2, 3.5, X2, {vidrio: VID, marco: MAR, nx: 2, ny: 2});
  ventana('der', 11.0, 12.4, 2.2, 3.5, X2, {vidrio: VID, marco: MAR, nx: 2, ny: 2});
  ventana('fondo', 16.4, 18.4, 1.2, 2.6, 13.9, {vidrio: VID, marco: MAR, nx: 3, ny: 2});

  // ---------- Rear wing ----------
  caja(1.5, R, 0, 5.35, 14, 24.6, 'liso', BL);
  teja(1.2, 15.7, 7.0, 14, 5.4, 25.2);
  cuna(1.5, 14, 24.6, 5.35, 6.93, 5.42);
  cuna(R, 14, 24.6, 5.35, 6.93, 5.42);
  rejilla(2.2, 14.7, 0.4, 5.1, 4, 2, (a0, a1, y0, y1, i, j) => {
    if (j === 0 && i === 1){
      caja(a0, a1, 0, 2.3, 24.6, 24.68, 'liso', MAR);
      ventana('fondo', a0 + 0.12, a1 - 0.12, 0.15, 2.18, 24.68, {vidrio: VID, marco: MAR2, nx: 3, ny: 2});
    } else {
      ventana('fondo', a0, a1, y0 + 0.45, y1 - 0.1, 24.6, {vidrio: VID, marco: MAR, nx: 3, ny: 2});
    }
  }, {margenX: 0.5, margenY: 0.25});
  for (const z of [16.6, 20.6]){
    for (const y of [1.0, 3.5]){
      ventana('der', z, z + 1.8, y, y + 1.3, R, {vidrio: VID, marco: MAR, nx: 2, ny: 2});
      ventana('izq', z, z + 1.8, y, y + 1.3, 1.5, {vidrio: VID, marco: MAR, nx: 2, ny: 2});
    }
  }

  // Dark plinth on the visible walls
  caja(14.3, R, 0, 0.25, -0.03, 0, 'concreto', 0xa7a39a);
  caja(4.9, 6.0, 0, 0.25, -0.03, 0, 'concreto', 0xa7a39a);
  caja(L, 0.8, 0, 0.25, -0.03, 0, 'concreto', 0xa7a39a);
}
