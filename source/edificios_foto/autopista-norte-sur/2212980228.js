export const medidas = { ancho: 46.5, fondo: 34.6, alto: 12.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa8644a, BRICK2 = 0x9c5a42, WHITE = 0xdcd7ca, DARK = 0x2b2b2d;
  const GLASS = 0x46525a, FRAME = 0x3a322d, WFRAME = 0xe6e2d8, WOOD = 0x5a3a28;
  const TILES = [0xb56a48, 0xa95f40, 0xbd7450, 0xb0664a];
  const ZR = 10, ZB = 18;

  // Clay tile slope made of small raised ribs
  function tejas(x0, x1, y0, z0, y1, z1){
    const n = Math.max(2, Math.round((x1 - x0) / 0.45));
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const a = x0 + i * w, m = a + w / 2, b = a + w;
      const c = TILES[(i * 7 + (i % 3)) % 4];
      cuad([a, y0, z0], [m, y0 + 0.08, z0], [m, y1 + 0.08, z1], [a, y1, z1], 'liso', c);
      cuad([m, y0 + 0.08, z0], [b, y0, z0], [b, y1, z1], [m, y1 + 0.08, z1], 'liso', c);
    }
  }

  // Same tile slope, but falling along x (for the rear wing)
  function tejasX(z0, z1, xa, ya, xb, yb){
    const n = Math.max(2, Math.round((z1 - z0) / 0.45));
    const w = (z1 - z0) / n;
    for (let i = 0; i < n; i++){
      const a = z0 + i * w, m = a + w / 2, b = a + w;
      const c = TILES[(i * 7 + (i % 3)) % 4];
      cuad([xa, ya, a], [xa, ya + 0.08, m], [xb, yb + 0.08, m], [xb, yb, a], 'liso', c);
      cuad([xa, ya + 0.08, m], [xa, ya, b], [xb, yb, b], [xb, yb + 0.08, m], 'liso', c);
    }
  }

  // x0, x1, eave height, upper front wall z, projection x range
  const U = [
    { x0: 0,    x1: 7.5,  e: 9.2, zf: 4,   p: [0, 3.6] },
    { x0: 7.5,  x1: 15,   e: 9.7, zf: 3,   p: [8.6, 14.8] },
    { x0: 15,   x1: 19.5, e: 9.3, zf: 4.5, p: null },
    { x0: 19.5, x1: 32.5, e: 9.9, zf: 3,   p: [24, 32] },
    { x0: 32.5, x1: 41,   e: 9.5, zf: 4,   p: [34.2, 40.4] },
    { x0: 41,   x1: 46.5, e: 9.2, zf: 3,   p: [42.6, 46.5] }
  ];

  U.forEach((u, k) => {
    const { x0, x1, e, zf, p } = u;
    const r = e + 1.5;
    const col = k % 2 ? BRICK2 : BRICK;

    // Main three-storey brick volume
    caja(x0, x1, 0, e, zf, ZB, 'ladrillo', col);
    // Eaves
    caja(x0, x1, e - 0.18, e, zf - 0.5, zf, 'liso', 0x6e4433);
    caja(x0, x1, e - 0.18, e, ZB, ZB + 0.5, 'liso', 0x6e4433);
    // Gable ends
    for (const x of [x0 + 0.01, x1 - 0.01]){
      cuad([x, e, zf - 0.5], [x, e, ZR], [x, e, ZB + 0.5], [x, r, ZR], 'ladrillo', col);
    }
    // Pitched tile roof and ridge
    tejas(x0, x1, e, zf - 0.5, r, ZR);
    tejas(x0, x1, e, ZB + 0.5, r, ZR);
    caja(x0, x1, r - 0.08, r + 0.14, ZR - 0.15, ZR + 0.15, 'liso', 0x9c5638);

    // Lower projecting white volume with its own tile roof
    if (p){
      const [a, b] = p;
      caja(a, b, 0, 6.8, 0, zf, 'concreto', WHITE);
      caja(a, b, 0, 0.5, -0.04, 0, 'ladrillo', col);
      caja(a, b, 6.62, 6.8, -0.45, 0, 'liso', 0x6e4433);
      for (const x of [a + 0.01, b - 0.01]){
        cuad([x, 6.8, -0.45], [x, 6.8, zf / 2], [x, 6.8, zf], [x, 8.1, zf], 'ladrillo', col);
      }
      tejas(a, b, 6.8, -0.45, 8.1, zf);
      // Second-floor windows, white frames
      const n = Math.max(1, Math.round((b - a) / 3.2));
      const w = (b - a) / n;
      for (let i = 0; i < n; i++){
        const c = a + (i + 0.5) * w;
        ventana('frente', c - 0.95, c + 0.95, 4.4, 6.0, 0, { vidrio: GLASS, marco: WFRAME, nx: 3, ny: 1 });
        caja(c - 1.05, c + 1.05, 4.25, 4.4, -0.1, 0, 'ladrillo', col);
        if (i === 0){
          // Timber garage / entrance door
          caja(c - 1.15, c + 1.15, 0, 2.4, -0.06, 0, 'liso', WOOD);
          for (let j = 1; j < 5; j++){
            caja(c - 1.15, c + 1.15, j * 0.48 - 0.02, j * 0.48 + 0.02, -0.09, -0.06, 'liso', 0x3f281c);
          }
        } else {
          ventana('frente', c - 0.95, c + 0.95, 0.9, 2.5, 0, { vidrio: GLASS, marco: FRAME, nx: 3, ny: 1 });
        }
      }
      // Clerestory windows on the brick wall above the low roof
      for (let i = 0; i < n; i++){
        const c = a + (i + 0.5) * w;
        ventana('frente', c - 0.6, c + 0.6, 8.4, e - 0.3, zf, { vidrio: GLASS, marco: FRAME, nx: 2, ny: 1 });
      }
    }

    // Back facade: three storeys of windows
    const nb = Math.max(2, Math.round((x1 - x0) / 3));
    const wb = (x1 - x0) / nb;
    for (let f = 0; f < 3; f++){
      for (let i = 0; i < nb; i++){
        // The rear wing covers the two middle bays of the central house
        if (k === 3 && (i === 1 || i === 2)) continue;
        const c = x0 + (i + 0.5) * wb;
        const y = 0.9 + f * 3;
        if (f === 0 && i === 0){
          caja(c - 0.5, c + 0.5, 0, 2.3, ZB, ZB + 0.06, 'liso', WOOD);
        } else {
          ventana('fondo', c - 0.7, c + 0.7, y, y + 1.5, ZB, { vidrio: GLASS, marco: FRAME, nx: 2, ny: 1 });
        }
      }
    }
  });

  // Two-storey rear wing reaching the back of the lot
  const WX0 = 22.75, WX1 = 29.25, WXM = 26, WZ = 34.1, WE = 6.2, WR = 7.7;
  caja(WX0, WX1, 0, WE, ZB, WZ, 'ladrillo', BRICK);
  caja(WX0 - 0.4, WX0, WE - 0.18, WE, ZB, WZ + 0.5, 'liso', 0x6e4433);
  caja(WX1, WX1 + 0.4, WE - 0.18, WE, ZB, WZ + 0.5, 'liso', 0x6e4433);
  caja(WX0, WX1, WE - 0.18, WE, WZ, WZ + 0.5, 'liso', 0x6e4433);
  cuad([WX0 - 0.4, WE, WZ], [WXM, WE, WZ], [WX1 + 0.4, WE, WZ], [WXM, WR, WZ], 'ladrillo', BRICK);
  tejasX(ZB, WZ + 0.5, WX0 - 0.4, WE, WXM, WR);
  tejasX(ZB, WZ + 0.5, WX1 + 0.4, WE, WXM, WR);
  caja(WXM - 0.15, WXM + 0.15, WR - 0.08, WR + 0.14, ZB, WZ + 0.5, 'liso', 0x9c5638);
  for (let f = 0; f < 2; f++){
    const y = 0.9 + f * 3;
    for (let i = 0; i < 4; i++){
      const c = 20.4 + i * 3.8;
      ventana('izq', c - 0.7, c + 0.7, y, y + 1.5, WX0, { vidrio: GLASS, marco: FRAME, nx: 2, ny: 1 });
      ventana('der', c - 0.7, c + 0.7, y, y + 1.5, WX1, { vidrio: GLASS, marco: FRAME, nx: 2, ny: 1 });
    }
    for (const c of [24.4, 27.6]){
      if (f === 0 && c < WXM){
        caja(c - 0.5, c + 0.5, 0, 2.3, WZ, WZ + 0.06, 'liso', WOOD);
      } else {
        ventana('fondo', c - 0.7, c + 0.7, y, y + 1.5, WZ, { vidrio: GLASS, marco: FRAME, nx: 2, ny: 1 });
      }
    }
  }

  // Recessed brick bays: tall dark windows, white lower walls, doors
  const bays = [
    { a: 4.5,  b: 6.4,  z: 4,   e: 9.2, l: 3.6,  r: 7.5 },
    { a: 16.3, b: 18.2, z: 4.5, e: 9.3, l: 15,   r: 19.5 },
    { a: 20.7, b: 22.9, z: 3,   e: 9.9, l: 19.5, r: 24 }
  ];
  bays.forEach(v => {
    caja(v.l, v.r, 0, 6, v.z - 0.08, v.z, 'concreto', WHITE);
    caja(v.l, v.r, 6, 6.18, v.z - 0.14, v.z, 'concreto', 0xb9b2a4);
    ventana('frente', v.a, v.b, 6.7, v.e - 0.4, v.z, { vidrio: GLASS, marco: FRAME, nx: 2, ny: 3 });
    ventana('frente', v.a, v.b, 3.8, 5.4, v.z - 0.08, { vidrio: GLASS, marco: WFRAME, nx: 2, ny: 1 });
    caja(v.a, v.a + 1, 0, 2.3, v.z - 0.14, v.z - 0.08, 'liso', WOOD);
    ventana('frente', v.a + 1.15, v.b, 0.9, 2.3, v.z - 0.08, { vidrio: GLASS, marco: FRAME });
  });
  // Narrow windows in the slim recesses
  ventana('frente', 7.75, 8.35, 6.6, 9.2, 3, { vidrio: GLASS, marco: FRAME, ny: 3 });
  ventana('frente', 32.95, 33.75, 6.6, 9.0, 4, { vidrio: GLASS, marco: FRAME, ny: 3 });
  ventana('frente', 41.4, 42.2, 6.4, 8.8, 3, { vidrio: GLASS, marco: FRAME, ny: 3 });
  caja(32.85, 33.85, 0, 2.3, 3.94, 4, 'liso', WOOD);
  caja(41.35, 42.25, 0, 2.3, 2.94, 3, 'liso', WOOD);

  // Dark vertical flues against the brick
  [[12.9, 3, 9.5], [26.5, 3, 9.7], [30.6, 3, 9.7], [35.2, 4, 9.3], [39.4, 4, 9.3]].forEach(([x, z, y]) => {
    caja(x - 0.17, x + 0.17, 7, y, z - 0.32, z, 'metal', DARK);
  });

  // End walls
  for (let f = 0; f < 3; f++){
    for (const z of [7.5, 13.5]){
      const y = 0.9 + f * 3;
      ventana('izq', z - 0.5, z + 0.5, y, y + 1.4, 0, { vidrio: GLASS, marco: FRAME, saliente: 0 });
      ventana('der', z - 0.5, z + 0.5, y, y + 1.4, 46.5, { vidrio: GLASS, marco: FRAME, saliente: 0 });
    }
  }

  // Black water tanks on brick plinths
  [[5.2, 9.2], [13, 9.7], [21.6, 9.9], [30.2, 9.9], [38, 9.5]].forEach(([x, e]) => {
    const t = e + 1.75;
    caja(x - 0.65, x + 0.65, e + 0.6, t, ZR - 0.65, ZR + 0.65, 'ladrillo', BRICK2);
    caja(x - 0.55, x + 0.55, t, t + 0.9, ZR - 0.32, ZR + 0.32, 'liso', DARK);
    caja(x - 0.32, x + 0.32, t, t + 0.9, ZR - 0.55, ZR + 0.55, 'liso', DARK);
    caja(x - 0.45, x + 0.45, t, t + 0.9, ZR - 0.45, ZR + 0.45, 'liso', DARK);
    caja(x - 0.3, x + 0.3, t + 0.9, t + 1.02, ZR - 0.3, ZR + 0.3, 'liso', 0x1d1d1f);
  });
}
