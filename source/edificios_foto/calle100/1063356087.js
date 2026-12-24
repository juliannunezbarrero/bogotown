export const medidas = { ancho: 7.1, fondo: 17.3, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd6d5cf, PILAR = 0xdfe0da, GRIS = 0x8f8f8c, MAD = 0x2b1f1d, MAD2 = 0x382827, NEGRO = 0x1c1718;
  const VID = 0x39424a, CREMA = 0xb9aa98;

  // Clay barrel tiles laid in columns and courses over a sloped base
  function tejas(x0, x1, z0, y0, z1, y1, cols, rows, base, tonos){
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', base);
    const w = (x1 - x0) / cols, h = 0.075;
    for (let j = 0; j < rows; j++){
      const za = z0 + (z1 - z0) * j / rows, zb = z0 + (z1 - z0) * (j + 1) / rows;
      const ya = y0 + (y1 - y0) * j / rows + 0.035, yb = y0 + (y1 - y0) * (j + 1) / rows;
      for (let i = 0; i < cols; i++){
        const a = x0 + i * w, b = a + w * 0.27, c = a + w * 0.73, d = a + w;
        const col = tonos[(i * 7 + j * 11 + i * j * 3) % tonos.length];
        cuad([a, ya, za], [b, ya + h, za], [b, yb + h, zb], [a, yb, zb], 'liso', col);
        cuad([b, ya + h, za], [c, ya + h, za], [c, yb + h, zb], [b, yb + h, zb], 'liso', col);
        cuad([c, ya + h, za], [d, ya, za], [d, yb, zb], [c, yb + h, zb], 'liso', col);
        if (j === 0) cuad([a, ya - 0.035, za], [b, ya + h, za], [c, ya + h, za], [d, ya - 0.035, za], 'liso', 0x6b4c40);
      }
    }
  }

  // ---------- FRONT GARAGE VOLUME (one storey) ----------
  caja(0.05, 7.1, 0, 2.6, 0.4, 6.4, 'concreto', BLANCO);
  caja(0, 0.38, 0, 2.35, 0, 0.4, 'concreto', PILAR);
  caja(4.5, 4.85, 0, 2.35, 0, 0.4, 'concreto', PILAR);
  caja(6.62, 7.1, 0, 2.35, 0, 0.4, 'concreto', PILAR);
  caja(4.85, 5.45, 0, 2.35, 0.15, 0.4, 'concreto', GRIS);
  caja(0, 7.1, 2.35, 2.66, -0.03, 0.4, 'liso', MAD);
  caja(0, 7.1, 2.58, 2.66, -0.36, 0, 'liso', 0x4a4540);
  caja(2.3, 2.55, 0, 2.35, 0.08, 0.4, 'liso', NEGRO);

  // Garage gates: two rows of narrow glazed slots each
  function porton(a0, a1){
    caja(a0, a1, 0.04, 2.35, 0.2, 0.4, 'liso', MAD);
    const filas = [[0.3, 1.08], [1.32, 2.17]];
    for (const [y0, y1] of filas){
      const p0 = a0 + 0.12, p1 = a1 - 0.12, n = 12, w = (p1 - p0) / n;
      pano('frente', p0, p1, y0, y1, 0.19, 'vidrio', 0x85898a);
      for (let i = 0; i <= n; i++){
        const x = p0 + i * w;
        caja(x - 0.02, x + 0.02, y0, y1, 0.14, 0.2, 'liso', NEGRO);
      }
      const m = (y0 + y1) / 2;
      caja(p0, p1, m - 0.02, m + 0.02, 0.15, 0.2, 'liso', NEGRO);
      caja(p0 - 0.03, p1 + 0.03, y0 - 0.05, y0, 0.13, 0.2, 'liso', MAD2);
      caja(p0 - 0.03, p1 + 0.03, y1, y1 + 0.05, 0.13, 0.2, 'liso', MAD2);
    }
  }
  porton(0.38, 2.3);
  porton(2.55, 4.5);

  // Pedestrian door in dark planks
  caja(5.45, 6.62, 0, 2.35, 0.3, 0.4, 'liso', NEGRO);
  for (let i = 0; i < 7; i++){
    const x = 5.53 + i * 0.145;
    caja(x, x + 0.13, 0.05, 2.25, 0.26, 0.3, 'liso', i % 2 ? MAD : 0x31211f);
  }
  caja(5.6, 5.64, 1.0, 1.15, 0.22, 0.26, 'metal', 0x9a8a60);
  aviso('frente', 5.08, 5.42, 2.17, 2.32, 0.13, '48-50', {fondo: 0x24211f, tinta: 0xd8d6cc});
  ventana('frente', 5.12, 5.38, 1.3, 2.08, 0.15, {vidrio: 0x2b2e30, marco: NEGRO, grosor: 0.04, nx: 2, ny: 3});

  // Garage tile roof, ridge parallel to the street
  const T1 = [0xb87b5f, 0xa96c52, 0xc48a6c, 0x9c6a55, 0xb4735a, 0xc08066, 0x8d6352];
  tejas(0, 7.1, -0.4, 2.66, 2.0, 3.36, 30, 7, 0x6d4a3d, T1);
  cuad([0, 3.38, 2.0], [7.1, 3.38, 2.0], [7.1, 2.62, 4.4], [0, 2.62, 4.4], 'liso', 0xa56f58);
  for (let i = 0; i < 18; i++){
    const x = i * 7.1 / 18;
    caja(x, x + 0.37, 3.3, 3.47 + (i % 2) * 0.02, 1.9, 2.1, 'liso', T1[(i * 3) % 7]);
  }
  for (const x of [0.05, 7.08])
    cuad([x, 2.55, 0], [x, 2.76, 0], [x, 3.34, 2.0], [x, 2.6, 4.4], 'concreto', BLANCO);
  techo(0.05, 7.1, 4.4, 6.4, 2.61, 'concreto', 0x8b8883);

  // ---------- MAIN HOUSE (two storeys) ----------
  const rY = z => 4.95 + (z - 5.9) * 0.287;
  caja(0.1, 7.1, 0, 5.15, 7.7, 17.15, 'concreto', BLANCO);
  caja(0.1, 7.1, 5.1, 5.42, 7.7, 7.9, 'concreto', BLANCO);
  caja(3.7, 7.1, 0, 5.04, 6.4, 7.7, 'concreto', BLANCO);
  const cum = rY(12);
  cuad([7.09, 5.0, 6.4], [7.09, 5.07, 6.4], [7.09, cum - 0.03, 12], [7.09, 5.12, 17.15], 'concreto', BLANCO);
  cuad([0.11, 5.1, 7.7], [0.11, 5.42, 7.7], [0.11, cum - 0.03, 12], [0.11, 5.12, 17.15], 'concreto', BLANCO);
  cuad([3.7, 5.0, 6.4], [3.7, 5.07, 6.4], [3.7, 5.44, 7.7], [3.7, 5.0, 7.7], 'concreto', BLANCO);

  // Upper roof
  const T2 = [0x9c7a6b, 0x8a6b5f, 0xa98676, 0x7d655c, 0x957062, 0xb08d7d, 0x86706a];
  tejas(3.55, 7.1, 5.9, rY(5.9), 7.2, rY(7.2), 15, 3, 0x5a453e, T2);
  tejas(0, 7.1, 7.2, rY(7.2), 12, cum, 30, 11, 0x5a453e, T2);
  cuad([0, cum, 12], [7.1, cum, 12], [7.1, 5.17, 17.25], [0, 5.17, 17.25], 'liso', 0x94705f);
  for (let i = 1; i < 24; i++){
    const x = i * 7.1 / 24;
    cuad([x - 0.05, cum + 0.05, 12], [x + 0.05, cum + 0.05, 12], [x + 0.05, 5.22, 17.25], [x - 0.05, 5.22, 17.25], 'liso', T2[i % 7]);
  }
  caja(0, 7.1, cum - 0.06, cum + 0.12, 11.9, 12.1, 'liso', 0x8d6d60);
  // Eaves: dark fascias, gutters and soffits
  caja(3.55, 7.1, rY(5.9) - 0.13, rY(5.9), 5.87, 5.97, 'liso', NEGRO);
  caja(0, 3.6, rY(7.2) - 0.13, rY(7.2), 7.17, 7.27, 'liso', NEGRO);
  cuad([3.55, 4.84, 5.95], [7.1, 4.84, 5.95], [7.1, 4.92, 6.42], [3.55, 4.92, 6.42], 'liso', 0x3a2c28);
  cuad([0, 5.2, 7.25], [3.7, 5.2, 7.25], [3.7, 5.26, 7.72], [0, 5.26, 7.72], 'liso', 0x3a2c28);
  caja(0, 7.1, 5.06, 5.18, 17.1, 17.27, 'metal', 0x6d6a66);

  // Raised rear parapet at the ridge, tiled on top
  caja(3.0, 7.1, cum - 0.3, 7.0, 11.95, 12.3, 'concreto', 0xc9c7c0);
  for (let i = 0; i < 14; i++){
    const x = 3.0 + i * 4.1 / 14;
    caja(x + 0.02, x + 0.27, 7.0, 7.08, 11.87, 12.38, 'liso', T2[(i * 3) % 7]);
  }
  caja(3.0, 7.1, 6.97, 7.03, 11.9, 12.35, 'liso', 0x5d4a43);

  // Upper left window, set back over the patio
  caja(1.55, 3.25, 3.42, 3.5, 7.6, 7.7, 'liso', MAD);
  ventana('frente', 1.6, 2.65, 3.5, 4.65, 7.7, {vidrio: VID, marco: MAD, grosor: 0.08, nx: 2, ny: 1});
  ventana('frente', 2.65, 3.2, 3.5, 4.65, 7.7, {vidrio: VID, marco: MAD, grosor: 0.08, nx: 2, ny: 4});

  // Upper right timber bay
  caja(3.7, 7.1, 2.6, 3.36, 6.3, 6.4, 'liso', MAD);
  for (let i = 0; i < 17; i++){
    const x = 3.74 + i * 0.196;
    caja(x, x + 0.17, 2.66, 3.3, 6.27, 6.3, 'liso', i % 2 ? MAD2 : 0x30211f);
  }
  caja(3.7, 7.1, 3.36, 3.45, 6.2, 6.4, 'liso', NEGRO);
  caja(3.7, 7.1, 4.6, 4.7, 6.28, 6.4, 'liso', NEGRO);
  caja(3.7, 7.1, 4.7, 4.9, 6.35, 6.4, 'liso', CREMA);
  caja(3.7, 3.84, 3.45, 4.9, 6.26, 6.4, 'liso', NEGRO);
  caja(6.75, 7.1, 2.6, 4.95, 6.22, 6.4, 'liso', NEGRO);
  ventana('frente', 3.84, 4.75, 3.45, 4.6, 6.4, {vidrio: 0x9a9a92, marco: MAD, grosor: 0.06});
  ventana('frente', 4.75, 5.85, 3.45, 4.6, 6.4, {vidrio: 0x272d32, marco: MAD, grosor: 0.06});
  ventana('frente', 5.85, 6.25, 3.45, 4.6, 6.4, {vidrio: 0x9a9a92, marco: MAD, grosor: 0.05});
  ventana('frente', 6.25, 6.75, 3.45, 4.6, 6.4, {vidrio: 0x5a4440, marco: 0x4a2a27, grosor: 0.06, nx: 3, ny: 4});
  // White security bars
  for (let i = 0; i < 6; i++){
    const x = 3.95 + i * 0.14;
    caja(x, x + 0.018, 3.5, 4.55, 6.34, 6.4, 'metal', 0xd8d8d2);
  }
  for (let i = 0; i < 3; i++){
    const x = 5.95 + i * 0.1;
    caja(x, x + 0.018, 3.5, 4.55, 6.34, 6.4, 'metal', 0xd8d8d2);
  }
  for (let k = 0; k < 3; k++)
    caja(3.91, 4.69, 3.78 + k * 0.27, 3.798 + k * 0.27, 6.34, 6.4, 'metal', 0xd8d8d2);
  // Bay return facing the patio
  ventana('izq', 6.5, 7.5, 3.45, 4.6, 3.7, {vidrio: VID, marco: MAD, grosor: 0.07, nx: 3, ny: 4});

  // Ground floor around the small patio
  ventana('frente', 0.5, 2.1, 0.5, 2.25, 7.7, {vidrio: VID, marco: MAD, nx: 3, ny: 2});
  ventana('frente', 2.4, 3.3, 0.05, 2.25, 7.7, {vidrio: VID, marco: MAD, nx: 2, ny: 3});

  // ---------- CHIMNEY ----------
  caja(3.95, 4.6, 5.6, 7.05, 9.0, 9.6, 'concreto', 0xc4c0b8);
  pano('der', 9.15, 9.45, 6.72, 6.98, 4.61, 'liso', 0x1a1716);
  pano('izq', 9.15, 9.45, 6.72, 6.98, 3.94, 'liso', 0x1a1716);
  caja(3.89, 4.66, 7.05, 7.1, 8.93, 9.67, 'liso', 0x6b5147);
  for (let i = 0; i < 4; i++){
    const x = 3.9 + i * 0.193;
    caja(x, x + 0.15, 7.1, 7.17, 8.92, 9.68, 'liso', T2[(i * 2) % 7]);
  }

  // ---------- ANTENNA AND DISH ----------
  caja(3.18, 3.22, 6.3, 7.85, 11.4, 11.44, 'metal', 0x55585a);
  caja(2.4, 3.8, 7.68, 7.7, 11.41, 11.43, 'metal', 0x707375);
  for (let i = 0; i < 6; i++){
    const x = 2.45 + i * 0.24;
    caja(x, x + 0.015, 7.67, 7.69, 11.2, 11.64, 'metal', 0x707375);
  }
  caja(3.2, 3.52, 7.08, 7.12, 11.38, 11.42, 'metal', 0x55585a);
  cuad([3.28, 7.1, 11.38], [3.4, 6.88, 11.36], [3.64, 6.88, 11.36], [3.76, 7.1, 11.38], 'metal', 0x8b8f92);
  cuad([3.28, 7.1, 11.38], [3.4, 7.32, 11.44], [3.64, 7.32, 11.44], [3.76, 7.1, 11.38], 'metal', 0x9a9ea0);

  // ---------- REAR FACADE (inferred) ----------
  ventana('fondo', 0.8, 2.8, 3.4, 4.6, 17.15, {vidrio: VID, marco: MAD, nx: 3, ny: 1});
  ventana('fondo', 4.2, 6.2, 3.4, 4.6, 17.15, {vidrio: VID, marco: MAD, nx: 3, ny: 1});
  ventana('fondo', 0.8, 3.2, 0.05, 2.2, 17.15, {vidrio: VID, marco: MAD, nx: 3, ny: 1});
  ventana('fondo', 4.4, 6.0, 1.0, 2.2, 17.15, {vidrio: VID, marco: MAD, nx: 2, ny: 1});
}
