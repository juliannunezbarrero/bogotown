export const medidas = { ancho: 9.6, fondo: 15.1, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.6, D = 15.1, M = 4.85, F = 1.2, B = 12.3;
  const NAR = 0xc8752b, NAR2 = 0xb5641f, VER = 0x1f8a6c, VER2 = 0x187258, ROJO = 0xb32632,
        GRIS = 0x99968b, NEG = 0x24211f, TOLDO = 0x7b6a62, TOLDO2 = 0x4b4340, TEJA = 0x8e8d88,
        MAD = 0xb58a4c, VID = 0x35444a, METAL = 0xb4b7b8, GRANATE = 0x8a2f3c;

  // round pieces (ducts, hoods)
  const cil = (cx, cz, r0, r1, y0, y1, col, n = 12) => {
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)], [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)], [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], 'metal', col);
    }
  };
  // vertical disc facing the street or the back
  const disco = (cx, cy, z, r, col, n = 24) => {
    for (let i = 0; i < n; i += 2) {
      const p = k => [cx + r * Math.cos(k / n * Math.PI * 2), cy + r * Math.sin(k / n * Math.PI * 2), z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', col);
    }
  };

  // ---------- MAIN MASSING ----------
  caja(0, M, 0, 5.7, F, B, 'liso', NAR);
  caja(M, W, 0, 5.7, F, B, 'ladrillo', VER);

  // ---------- TILED ROOF ----------
  const zr = 6, yr = 6.3, ze = 0.9, ye = 5.74;
  inclinado(0, W, ye, ze, yr, zr, 'liso', TEJA);
  inclinado(0, W, yr, zr, 5.78, B, 'liso', TEJA);
  for (const [x, c] of [[0.01, NAR], [W - 0.01, VER]])
    cuad([x, 5.68, F], [x, yr - 0.02, zr], [x, 5.7, B], [x, 5.68, 8], 'liso', c);
  const nR = 48, pr = W / nR;
  for (let i = 0; i < nR; i++) {
    const x0 = i * pr + 0.02, x1 = x0 + 0.13, xm = (x0 + x1) / 2, h = 0.08;
    const c = i % 3 ? 0xa3a29c : 0x85847e;
    cuad([x0, ye, ze], [xm, ye + h, ze], [xm, yr + h, zr], [x0, yr, zr], 'liso', c);
    cuad([xm, ye + h, ze], [x1, ye, ze], [x1, yr, zr], [xm, yr + h, zr], 'liso', c);
    caja(x0, x1, ye - 0.07, ye + 0.05, ze, ze + 0.1, 'liso', 0xb9b8b2);
  }
  caja(0, W, yr - 0.03, yr + 0.1, zr - 0.12, zr + 0.12, 'liso', 0x7d7c77);
  caja(0, W, 5.62, 5.7, ze + 0.04, F, 'liso', 0x3b322c);

  // ---------- UPPER FLOOR, ORANGE ----------
  caja(2.52, 3.12, 3.45, 5.62, F - 0.14, F, 'liso', NAR);
  caja(0, 0.28, 3.45, 5.62, F - 0.08, F, 'liso', NAR2);
  caja(0, M, 3.42, 3.54, F - 0.1, F, 'liso', 0x6a4222);
  ventana('frente', 0.36, 2.46, 3.56, 5.05, F, {vidrio: 0x50616a, marco: 0xc9ccca, grosor: 0.06});
  // turquoise chairs seen against the sill
  for (const x of [0.5, 0.86, 1.8, 2.12])
    pano('frente', x, x + 0.27, 3.63, 3.93, F - 0.07, 'liso', 0x1f6b78);
  caja(0.38, 2.5, 5.14, 5.56, F - 0.14, F, 'liso', 0x24221f);
  aviso('frente', 0.4, 2.48, 5.16, 5.54, F - 0.16, 'SABOR BARRANQUILLA', {fondo: 0x24221f, tinta: 0xe9e4d6});
  ventana('frente', 3.26, 4.6, 3.56, 5.02, F, {vidrio: 0x4b4a3c, marco: 0xc9ccca, grosor: 0.06});
  for (let i = 1; i < 6; i++) {
    const x = 3.32 + i * 1.22 / 6;
    pano('frente', x - 0.018, x + 0.018, 3.62, 4.96, F - 0.065, 'liso', 0xa98544);
  }
  for (let j = 1; j < 6; j++) {
    const y = 3.62 + j * 1.34 / 6;
    pano('frente', 3.32, 4.54, y - 0.018, y + 0.018, F - 0.067, 'liso', 0xa98544);
  }
  // painted drum
  cuad([3.44, 3.82, F - 0.08], [3.62, 3.76, F - 0.08], [3.75, 4.27, F - 0.08], [3.4, 4.27, F - 0.08], 'liso', 0xb8323a);
  pano('frente', 3.37, 3.78, 4.25, 4.36, F - 0.085, 'liso', 0xe3b62c);
  pano('frente', 3.43, 3.7, 3.98, 4.03, F - 0.085, 'liso', 0x3b9a55);

  // ---------- UPPER FLOOR, GREEN ----------
  caja(M, W, 3.42, 3.56, F - 0.1, F, 'liso', VER2);
  caja(M, W, 5.48, 5.62, F - 0.06, F, 'liso', VER2);
  for (let k = 0; k < 3; k++) {
    const x = 5.2 + k * 0.47;
    caja(x, x + 0.36, 4.98, 5.28, F - 0.05, F, 'liso', k ? 0xaebdb4 : 0x2c9a7b);
    for (let j = 0; j < 4; j++)
      pano('frente', x + 0.04, x + 0.32, 5.02 + j * 0.06, 5.045 + j * 0.06, F - 0.06, 'liso', 0x44594f);
  }
  caja(5.05, 6.65, 4.05, 4.82, F - 0.04, F, 'liso', VER2);
  for (let j = 0; j < 9; j++)
    caja(5.07, 6.63, 4.08 + j * 0.081, 4.125 + j * 0.081, F - 0.075, F - 0.03, 'liso', 0x25946f);
  ventana('frente', 6.8, 9.42, 3.66, 5.3, F, {vidrio: 0x4a3330, marco: 0xaeb5b0, grosor: 0.05});
  // painted macaw, bunting and small parrot
  const zp = F - 0.08;
  cuad([6.9, 3.75, zp], [7.2, 3.75, zp], [7.6, 4.5, zp], [7.25, 4.65, zp], 'liso', 0x1f4f9c);
  cuad([6.88, 5.18, zp - 0.005], [7.35, 5.0, zp - 0.005], [7.6, 4.55, zp - 0.005], [7.12, 4.4, zp - 0.005], 'liso', 0x24459a);
  cuad([6.9, 4.85, zp - 0.01], [7.2, 4.78, zp - 0.01], [7.42, 4.5, zp - 0.01], [7.08, 4.5, zp - 0.01], 'liso', 0xd9cf3b);
  cuad([7.35, 4.35, zp - 0.012], [7.65, 4.5, zp - 0.012], [7.88, 4.8, zp - 0.012], [7.6, 4.84, zp - 0.012], 'liso', 0xe2d23e);
  cuad([7.86, 4.82, zp - 0.013], [7.84, 4.7, zp - 0.013], [7.98, 4.62, zp - 0.013], [7.96, 4.75, zp - 0.013], 'liso', 0x2a2a2a);
  const ban = [0xd8462f, 0xe7c337, 0x3f8fc0, 0xe58a2c, 0x54a356];
  for (let i = 0; i < 8; i++) {
    const x = 7.45 + i * 0.16;
    cuad([x, 5.22, zp], [x + 0.13, 5.22, zp], [x + 0.07, 5.03, zp], [x + 0.06, 5.03, zp], 'liso', ban[i % 5]);
  }
  cuad([8.3, 4.75, zp - 0.01], [8.5, 5.05, zp - 0.01], [8.68, 5.08, zp - 0.01], [8.58, 4.7, zp - 0.01], 'liso', 0x3b9fb0);
  cuad([9.06, 4.5, zp], [9.22, 4.58, zp], [9.27, 5.08, zp], [9.08, 5.05, zp], 'liso', 0x55b53b);
  for (const x of [7.75, 8.25, 8.8])
    pano('frente', x, x + 0.32, 3.72, 3.95, zp, 'liso', 0xa33a35);

  // ---------- KITCHEN DUCT BETWEEN BOTH HALVES ----------
  caja(4.7, 4.96, 3.45, 6.3, 0.82, F, 'metal', METAL);
  cil(4.83, 1.01, 0.15, 0.29, 6.28, 6.55, METAL);
  cil(4.83, 1.01, 0.29, 0.29, 6.55, 6.78, 0xc6c9ca);
  cil(4.83, 1.01, 0.22, 0.22, 6.78, 6.98, 0x9fa3a5);
  cil(4.83, 1.01, 0.24, 0.0, 6.98, 7.06, 0xc6c9ca);

  // ---------- GROUND FLOOR: PLINTH AND STEPS ----------
  caja(0, W, 0, 0.36, -0.3, F, 'concreto', 0x55524e);
  caja(1.0, W, 0, 0.18, -0.65, -0.3, 'concreto', 0x6d6a65);
  caja(0, 1.0, 0, 0.4, -0.65, -0.3, 'liso', 0xb79f80);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++)
    pano('frente', 0.02 + i * 0.196, 0.18 + i * 0.196, 0.03 + j * 0.18, 0.18 + j * 0.18, -0.66, 'liso', (i + j) % 2 ? 0x9b5b3c : 0xd0c4a6);

  // ground front bodies, with recessed entrances between them
  const zf = 0.1, yt = 2.95;
  caja(0, 1.4, 0.36, yt, zf, F, 'liso', NEG);
  caja(2.35, M, 0.36, yt, zf, F, 'liso', NEG);
  caja(6.35, W, 0.36, yt, zf, F, 'liso', NEG);
  caja(1.4, 2.35, 2.6, yt, zf, F, 'liso', NEG);
  caja(M, 6.35, 2.6, yt, zf, F, 'liso', NEG);
  pano('frente', 1.4, 2.35, 0.36, 2.6, F - 0.02, 'liso', 0x3a211f);
  ventana('frente', 1.5, 2.25, 0.4, 2.5, F - 0.04, {vidrio: 0x2a2526, marco: NEG, nx: 2});
  pano('frente', M, 6.35, 0.36, 2.6, F - 0.02, 'liso', 0x1b1918);
  ventana('frente', 5.0, 6.25, 0.4, 2.5, F - 0.04, {vidrio: 0x23282a, marco: NEG, nx: 2});

  // Sabor Barranquilla: red base with planting window
  caja(0.05, 1.32, 0.36, 1.1, 0.02, zf, 'liso', 0xb8404a);
  ventana('frente', 0.05, 1.32, 1.12, 2.62, zf, {vidrio: 0x2f3d33, marco: MAD, nx: 2});
  for (let i = 0; i < 9; i++) {
    const x = 0.1 + i * 0.13, h = 0.25 + ((i * 7) % 5) * 0.08;
    cuad([x, 1.08, 0.02], [x + 0.13, 1.08, 0.02], [x + 0.16, 1.1 + h, 0.02], [x - 0.02, 1.05 + h, 0.02], 'liso', i % 2 ? 0x4c6b35 : 0x38552b);
  }
  // blackboard by the entrance
  caja(1.0, 1.5, 0.36, 1.95, -0.12, -0.05, 'liso', 0x6e5232);
  aviso('frente', 1.05, 1.45, 0.42, 1.9, -0.135, 'MENU', {fondo: 0x222423, tinta: 0xd8d5c8});
  // dining glass with pink curtain
  ventana('frente', 2.4, 3.42, 0.42, 2.7, zf, {vidrio: 0x2c3234, marco: NEG, nx: 2});
  for (let i = 0; i < 6; i++)
    pano('frente', 2.48 + i * 0.075, 2.535 + i * 0.075, 1.65, 2.63, zf - 0.07, 'liso', i % 2 ? 0x8f1f4a : 0x6f1839);
  // large menu board
  caja(3.5, 4.66, 0.36, 2.72, 0.0, zf, 'liso', 0xb9955a);
  pano('frente', 3.57, 4.59, 0.44, 2.65, -0.012, 'liso', 0x2b302e);
  aviso('frente', 3.62, 4.54, 2.22, 2.6, -0.022, 'LAGO PARRILLA', {fondo: 0x2b302e, tinta: 0xd8596a});
  const tz = [0xd9d4c3, 0xd2b64c, 0xd9d4c3, 0xcf6370, 0xd9d4c3, 0x7fb0bd];
  for (let j = 0; j < 12; j++)
    pano('frente', 3.68, 4.15 + ((j * 5) % 4) * 0.1, 0.58 + j * 0.13, 0.615 + j * 0.13, -0.022, 'liso', tz[j % 6]);

  // Lago Parrilla: black framed glazing
  for (const [a, b] of [[6.4, 8.05], [8.13, 9.55]]) {
    ventana('frente', a, b, 0.42, 2.3, zf, {vidrio: 0x48544f, marco: NEG, grosor: 0.06});
    ventana('frente', a, b, 2.32, 2.85, zf, {vidrio: 0x2b3032, marco: NEG, grosor: 0.05});
    const n = Math.floor((b - a - 0.2) / 0.09);
    for (let i = 0; i < n; i++) {
      const x = a + 0.1 + i * 0.09, h = 0.4 + ((i * 11) % 7) * 0.055;
      cuad([x, 0.5, zf - 0.07], [x + 0.03, 0.5, zf - 0.07], [x + 0.055, 0.5 + h, zf - 0.07], [x + 0.045, 0.5 + h, zf - 0.07], 'liso', i % 2 ? 0x7b8255 : 0x5c6a42);
    }
  }
  // posts carrying the awnings
  for (const x of [0.0, 2.32, 4.78, 6.3, 8.05, 9.52])
    caja(x, x + 0.08, 0.36, 2.98, 0.02, zf + 0.05, 'metal', NEG);

  // ---------- AWNINGS ----------
  const zt = -0.6, y1 = 3.5, y0 = 2.85;
  inclinado(0, 4.72, y0, zt, y1, F, 'liso', TOLDO2);
  inclinado(4.95, W, y0, zt, y1, F, 'liso', TOLDO);
  caja(4.72, 4.95, 2.8, 2.9, zt, F, 'liso', 0x5d514b);
  inclinado(4.68, 5.0, y0 + 0.07, zt, y1 + 0.05, F, 'liso', 0x8c7c73);
  caja(1.5, 4.72, 2.6, 2.87, zt - 0.03, zt + 0.02, 'liso', 0x292523);
  caja(4.95, W, 2.66, 2.87, zt - 0.03, zt + 0.02, 'liso', 0x3b3330);
  aviso('frente', 7.6, 8.7, 2.68, 2.85, zt - 0.045, 'Lago Parrilla', {fondo: 0x3b3330, tinta: 0xd9d2c6});
  for (let i = 1; i < 6; i++) {
    const x = 4.95 + i * 0.775;
    inclinado(x - 0.012, x + 0.012, y0 + 0.012, zt, y1 + 0.012, F, 'liso', 0x655650);
  }
  // raised flap over the joint of the two brown awnings
  inclinado(7.95, 9.1, 3.0, zt, 3.56, F, 'liso', 0x8a7970);
  caja(7.95, 9.1, 2.84, 3.0, zt - 0.02, zt + 0.02, 'liso', 0x5b4e48);
  for (const [x, c] of [[0.005, TOLDO2], [W - 0.005, TOLDO]])
    cuad([x, y0 - 0.15, zt], [x, y1, F], [x, 2.6, F], [x, 2.6, zt], 'liso', c);
  // timber fascia sign
  caja(0, 1.52, 2.58, 3.14, zt - 0.08, zt + 0.03, 'liso', MAD);
  for (let j = 1; j < 4; j++)
    pano('frente', 0, 1.52, 2.58 + j * 0.14, 2.59 + j * 0.14, zt - 0.085, 'liso', 0x80602f);
  aviso('frente', 0.04, 1.48, 2.64, 3.08, zt - 0.095, 'SABOR BARRANQUILLA', {fondo: MAD, tinta: 0x2b211a});
  // round Lago Parrilla sign on its pole
  caja(9.1, 9.17, 0, 3.3, -0.74, -0.67, 'metal', 0x2b2725);
  caja(9.1, 9.17, 2.7, 2.78, -0.7, zt, 'metal', 0x2b2725);
  disco(9.13, 3.3, -0.76, 0.4, 0x3a2720);
  disco(9.13, 3.3, -0.77, 0.35, 0x64463a);
  disco(9.13, 3.3, -0.66, 0.4, 0x3a2720);
  aviso('frente', 8.86, 9.4, 3.17, 3.43, -0.785, 'Lago Parrilla', {fondo: 0x64463a, tinta: 0xe5dccb});

  // ---------- BACK: RED UPPER WALL ----------
  caja(0, 7.75, 3.5, 6.12, B - 0.15, B + 0.02, 'ladrillo', ROJO);
  caja(0, 7.75, 6.1, 6.18, B - 0.2, B + 0.06, 'liso', 0x8d1f2a);
  ventana('fondo', 0.25, 1.7, 4.98, 5.75, B + 0.02, {vidrio: VID, marco: 0x3a2b28, nx: 2});
  caja(3.6, 3.98, 5.0, 6.5, B, B + 0.36, 'liso', ROJO);
  cil(3.79, B + 0.18, 0.2, 0.45, 6.48, 6.78, METAL);
  cil(3.79, B + 0.18, 0.45, 0.45, 6.78, 7.12, 0xc6c9ca);
  cil(3.79, B + 0.18, 0.45, 0.0, 7.12, 7.24, 0xa7abad);

  // ---------- BACK: GREY WING ----------
  const gx = 7.75;
  caja(gx, W, 0, 3.4, B, 14.45, 'liso', 0x6f6c65);
  caja(gx, W, 3.4, 5.75, B, 14.95, 'concreto', GRIS);
  caja(gx, W, 5.75, 5.9, B - 0.1, 15.08, 'liso', 0x23282a);
  ventana('fondo', 7.92, 9.45, 4.05, 5.2, 14.95, {vidrio: 0x5d6a6c, marco: 0x3a3c3b, nx: 2});
  caja(gx, W, 3.4, 3.5, 14.9, 15.08, 'liso', 0xcfcdc5);
  caja(gx, W, 3.0, 3.4, 14.4, 15.05, 'liso', 0x302c2b);
  caja(gx, gx + 0.2, 0, 3.0, 14.4, 15.05, 'liso', 0x2a2726);
  ventana('fondo', 8.05, 9.45, 1.0, 2.75, 14.45, {vidrio: 0x2b3335, marco: NEG, nx: 6});
  caja(gx + 0.2, W, 0, 0.95, 14.75, 15.05, 'liso', 0x312d2c);
  caja(gx + 0.2, W, 0, 0.85, 14.45, 14.75, 'liso', 0x3a3029);

  // ---------- BACK: SCREENED STAIR WITH SLOPED RED ROOF ----------
  const sx = 0.15, kx = 6.2, hk = 5.85, hb = 4.4, zs = 14.9;
  const hs = x => x >= kx ? hk : hb + (hk - hb) * (x - sx) / (kx - sx);
  const MALLA = 0x7f8279;
  cuad([sx, 0, zs], [kx, 0, zs], [kx, hk, zs], [sx, hb, zs], 'liso', MALLA);
  pano('fondo', kx, gx, 0, hk, zs, 'liso', 0x8e8c82);
  pano('izq', sx, 0, 0, 0.01, sx, 'liso', MALLA);
  cuad([sx, 0, B], [sx, 0, zs], [sx, hb, zs], [sx, hb, B], 'liso', MALLA);
  cuad([gx - 0.005, 3.0, B], [gx - 0.005, 3.0, zs], [gx - 0.005, hk, zs], [gx - 0.005, hk, B], 'liso', MALLA);
  // roof and its deep fascia
  cuad([sx, hb, B], [kx, hk, B], [kx, hk, 15.05], [sx, hb, 15.05], 'liso', GRANATE);
  techo(kx, gx, B, 15.05, hk, 'liso', GRANATE);
  cuad([sx, hb - 0.28, 15.06], [kx, hk - 0.28, 15.06], [kx, hk, 15.05], [sx, hb, 15.05], 'liso', 0x9a3a47);
  cuad([kx, hk - 0.28, 15.06], [gx, hk - 0.28, 15.06], [gx, hk, 15.05], [kx, hk, 15.05], 'liso', 0x9a3a47);
  cuad([sx, hb - 0.28, zs], [kx, hk - 0.28, zs], [kx, hk - 0.28, 15.06], [sx, hb - 0.28, 15.06], 'liso', 0x6d2530);
  // mesh lines
  for (let i = 1; i < 30; i++) {
    const x = sx + i * 0.25;
    pano('fondo', x - 0.008, x + 0.008, 0.2, hs(x) - 0.25, zs + 0.012, 'metal', 0x5f625b);
  }
  // straw cladding stepping down with the stair
  pano('fondo', kx, gx - 0.05, 0.2, 3.75, zs + 0.025, 'liso', 0x8a7458);
  for (let i = 0; i < 8; i++) {
    const b = kx - i * 0.29, h = 3.5 - i * 0.22;
    pano('fondo', b - 0.29, b, 0.2, h, zs + 0.025, 'liso', i % 2 ? 0x8a7458 : 0x836d52);
    caja(b - 0.29, b, h - 0.03, h + 0.03, zs, zs + 0.06, 'liso', 0x5a4937);
  }
  for (let i = 0; i < 18; i++) {
    const x = 6.25 + i * 0.08;
    pano('fondo', x, x + 0.02, 0.2, 3.72, zs + 0.032, 'liso', 0x735e45);
  }
  // white steel frame
  for (const x of [sx, 2.35, 4.3, kx, gx - 0.07])
    caja(x, x + 0.07, 0, hs(x) - 0.1, zs, zs + 0.07, 'metal', 0xc3c3bb);
  caja(sx, 4.3, 3.35, 3.41, zs, zs + 0.06, 'metal', 0xc3c3bb);
  caja(sx, gx, 0, 0.22, zs, 15.08, 'concreto', 0x6b5a4d);
  caja(0.2, 1.3, 0.2, 0.95, zs, 15.08, 'liso', 0xb5352f);
  // round logo
  const cx = 6.55, cy = 4.55;
  caja(cx - 0.5, cx + 0.5, cy - 0.5, cy + 0.5, zs, 15.02, 'liso', 0x8a6a45);
  disco(cx, cy, 15.03, 0.98, 0xb98d5c);
  disco(cx, cy, 15.04, 0.9, 0xd0a878);
  disco(cx, cy + 0.02, 15.05, 0.42, 0x3e7f9b);
  cuad([cx - 0.34, cy + 0.02, 15.06], [cx + 0.34, cy + 0.02, 15.06], [cx + 0.18, cy - 0.28, 15.06], [cx - 0.18, cy - 0.28, 15.06], 'liso', 0xe6c64a);
  disco(cx, cy + 0.2, 15.06, 0.11, 0xf0d765, 12);
  aviso('fondo', cx - 0.5, cx + 0.5, cy + 0.44, cy + 0.72, 15.07, 'SABOR', {fondo: 0xd0a878, tinta: 0x2d5f7d});
  aviso('fondo', cx - 0.68, cx + 0.68, cy - 0.62, cy - 0.36, 15.07, 'BARRANQUILLA', {fondo: 0xd0a878, tinta: 0x2d5f7d});
}
