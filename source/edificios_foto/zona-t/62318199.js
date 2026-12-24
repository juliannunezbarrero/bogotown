export const medidas = { ancho: 25.0, fondo: 19.9, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd6c8a2, CREMA2 = 0xe0d4b2, ALERO = 0xaaa087, BAJO = 0xc2b697;
  const CUB = 0x8d8a82, CUB2 = 0x7b7973, REMATE = 0x5b554b, CAL = 0xe9e3d2;
  const PIEDRA = 0xd5bd8b;
  const tonos = [0xd9c596, 0xd2b67e, 0xdccca4, 0xcfae72, 0xd8c8a0, 0xd5bc88, 0xe0d2ae, 0xc9a468, 0xd6c190];
  const HB = 5.0;

  // Point on a wall plane, d metres outwards
  function pt(cara, a, y, p, d){
    if (cara === 'frente') return [a, y, p - d];
    if (cara === 'fondo') return [a, y, p + d];
    if (cara === 'izq') return [p - d, y, a];
    return [p + d, y, a];
  }

  // Sandstone cladding: vertical planks with staggered joints
  function piedra(cara, a0, a1, p, ancho, semilla){
    const n = Math.max(1, Math.round((a1 - a0) / ancho));
    const w = (a1 - a0) / n;
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    for (let i = 0; i < n; i++){
      const k = i + semilla;
      const j1 = 0.7 + ((k * 7) % 10) * 0.12;
      const j2 = j1 + 1.2 + ((k * 3) % 7) * 0.1;
      const ys = [0, j1, j2, HB - 0.12];
      for (let j = 0; j < 3; j++){
        const c = tonos[(k * 5 + j * 4 + ((k * k) % 7)) % tonos.length];
        pano(cara, a0 + i * w, a0 + (i + 1) * w, ys[j], ys[j + 1], p + s * 0.012, 'liso', c);
      }
    }
  }

  // Window behind a white geometric lattice, in three panels
  function celosia(cara, a0, a1, y0, y1, p, cols, filas){
    ventana(cara, a0, a1, y0, y1, p, {vidrio: 0x46566a, marco: CAL, grosor: 0.08, saliente: 0.08, nx: 3, ny: 1});
    const x0 = a0 + 0.07, x1 = a1 - 0.07, b0 = y0 + 0.07, b1 = y1 - 0.07;
    const w = (x1 - x0) / cols, h = (b1 - b0) / filas, t = 0.04, d = 0.06;
    for (let i = 0; i < cols; i++){
      for (let j = 0; j < filas; j++){
        const l = x0 + i * w, r = l + w, b = b0 + j * h, u = b + h;
        const sube = (i + j) % 2 === 0;
        const yl = sube ? b : u, yr = sube ? u : b;
        const lo = (y) => Math.max(b0, y - t), hi = (y) => Math.min(b1, y + t);
        cuad(pt(cara, l, lo(yl), p, d), pt(cara, r, lo(yr), p, d),
             pt(cara, r, hi(yr), p, d), pt(cara, l, hi(yl), p, d), 'liso', CAL);
      }
    }
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    for (let j = 1; j < filas; j++){
      const y = b0 + j * h;
      pano(cara, x0, x1, y - 0.022, y + 0.022, p + s * 0.065, 'liso', CAL);
    }
  }

  // ---------- Stone-clad lower volumes ----------
  caja(6.1, 23.4, 0, HB, 0.05, 18.8, 'liso', PIEDRA);
  caja(0.08, 6.1, 0, HB, 1.65, 18.7, 'liso', PIEDRA);
  caja(23.4, 24.75, 0, HB, 2.05, 18.8, 'liso', PIEDRA);
  caja(4.6, 21.5, 0, HB, 18.6, 19.8, 'liso', PIEDRA);

  piedra('frente', 6.1, 23.4, 0.05, 0.52, 1);
  piedra('frente', 0.08, 6.1, 1.65, 0.52, 40);
  piedra('frente', 23.4, 24.75, 2.05, 0.5, 60);
  piedra('izq', 1.65, 18.7, 0.08, 0.65, 11);
  piedra('der', 2.05, 18.8, 24.75, 0.65, 23);

  // Dark coping along the top of the stone
  caja(6.1, 23.4, HB - 0.02, HB + 0.07, 0.02, 0.35, 'concreto', REMATE);
  caja(0.05, 6.1, HB - 0.02, HB + 0.07, 1.62, 1.95, 'concreto', REMATE);
  caja(23.4, 24.78, HB - 0.02, HB + 0.07, 2.02, 2.35, 'concreto', REMATE);
  caja(0.05, 0.35, HB - 0.02, HB + 0.07, 1.95, 18.7, 'concreto', REMATE);
  caja(24.48, 24.78, HB - 0.02, HB + 0.07, 2.35, 18.8, 'concreto', REMATE);

  // Damp line at the foot of the wall
  pano('frente', 6.1, 23.4, 0, 0.14, 0.03, 'liso', 0x8f8163);
  pano('frente', 0.08, 6.1, 0, 0.14, 1.63, 'liso', 0x8f8163);
  pano('frente', 23.4, 24.75, 0, 0.14, 2.03, 'liso', 0x8f8163);

  // Floodlights on the coping
  caja(14.9, 15.2, HB + 0.05, HB + 0.22, 0.05, 0.25, 'metal', 0x55534e);
  caja(1.2, 1.5, HB + 0.05, HB + 0.22, 1.66, 1.86, 'metal', 0x55534e);

  // ---------- Upper cream volumes ----------
  const ZC = 0.9, ZI = 2.3, ZD = 2.7;
  caja(6.6, 22.8, HB, 7.5, ZC, 18.1, 'liso', CREMA);
  caja(0.6, 6.6, HB, 7.0, ZI, 18.1, 'liso', CREMA);
  caja(22.8, 24.25, HB, 6.95, ZD, 18.2, 'liso', CREMA);
  caja(5.2, 20.9, HB, 6.7, 18.0, 19.3, 'liso', CREMA);

  // ---------- Main facade, central body ----------
  const vanos = [[7.85, 10.85], [13.2, 16.2], [18.5, 21.45]];
  for (const v of vanos) celosia('frente', v[0], v[1], 5.2, 6.95, ZC, 12, 6);
  for (const x of [6.6, 11.88, 17.2, 22.5]){
    caja(x, x + 0.3, HB, 7.5, ZC - 0.14, ZC + 0.02, 'liso', CREMA2);
  }
  // Lintel band and panel joints
  caja(6.6, 22.8, 7.05, 7.17, ZC - 0.07, ZC + 0.02, 'liso', CREMA2);
  for (const x of [7.75, 10.95, 13.1, 16.3, 18.4, 21.55]){
    pano('frente', x - 0.02, x + 0.02, HB, 7.05, ZC - 0.012, 'liso', 0xa39674);
  }

  // Left wing front
  celosia('frente', 1.3, 4.6, 5.2, 6.6, ZI, 12, 5);
  caja(0.6, 0.85, HB, 7.0, ZI - 0.1, ZI + 0.02, 'liso', CREMA2);
  caja(5.1, 5.35, HB, 7.0, ZI - 0.1, ZI + 0.02, 'liso', CREMA2);
  // Right wing front: plain framed panel
  caja(24.05, 24.25, HB, 6.95, ZD - 0.1, ZD + 0.02, 'liso', CREMA2);
  caja(22.8, 24.25, 6.55, 6.67, ZD - 0.06, ZD + 0.02, 'liso', CREMA2);

  // ---------- Sides ----------
  for (let i = 0; i < 3; i++){
    const z = 3.3 + i * 5.1;
    celosia('izq', z, z + 3.0, 5.2, 6.6, 0.6, 10, 5);
    celosia('der', z + 0.3, z + 3.3, 5.2, 6.55, 24.25, 10, 5);
  }
  for (let i = 0; i < 4; i++){
    const z = Math.min(2.5 + i * 5.1, 17.8);
    caja(0.5, 0.62, HB, 7.0, z, z + 0.28, 'liso', CREMA2);
    caja(24.23, 24.35, HB, 6.95, z + 0.3, Math.min(z + 0.58, 18.2), 'liso', CREMA2);
  }

  // ---------- Back ----------
  for (let i = 0; i < 4; i++){
    const x = 6.2 + i * 3.7;
    ventana('fondo', x, x + 2.4, 5.2, 6.4, 19.3, {vidrio: 0x46566a, marco: CAL, nx: 3, ny: 1});
    ventana('fondo', x, x + 2.4, 1.2, 2.8, 19.8, {vidrio: 0x46566a, marco: CAL, nx: 3, ny: 1});
  }
  caja(20.0, 21.0, 0, 2.3, 19.78, 19.84, 'metal', 0x5a5144);
  ventana('fondo', 1.6, 3.8, 5.2, 6.5, 18.1, {vidrio: 0x46566a, marco: CAL, nx: 3, ny: 1});

  // ---------- Wide projecting eaves ----------
  // Central, higher roof
  caja(6.25, 23.2, 7.42, 7.54, 0.25, 18.65, 'liso', BAJO);
  caja(6.05, 23.4, 7.52, 7.74, 0.03, 18.85, 'concreto', ALERO);
  caja(6.03, 23.42, 7.7, 7.78, 0.01, 18.87, 'metal', CUB2);
  // Left lower roof
  caja(0.25, 6.6, 6.92, 7.03, 1.85, 18.5, 'liso', BAJO);
  caja(0.06, 6.6, 7.0, 7.18, 1.65, 18.7, 'concreto', ALERO);
  caja(0.04, 6.6, 7.15, 7.23, 1.63, 18.72, 'metal', CUB2);
  // Right lower roof
  caja(22.8, 24.65, 6.87, 6.98, 2.25, 18.65, 'liso', BAJO);
  caja(22.8, 24.78, 6.95, 7.12, 2.05, 18.82, 'concreto', ALERO);
  caja(22.8, 24.8, 7.09, 7.17, 2.03, 18.84, 'metal', CUB2);
  // Rear projection roof
  caja(4.65, 21.45, 6.65, 6.85, 18.0, 19.82, 'concreto', ALERO);

  // Low hipped roof over the central body
  const x0 = 6.1, x1 = 23.35, z0 = 0.1, z1 = 18.8, y0 = 7.77;
  const a0 = 12.0, a1 = 17.5, b0 = 7.6, b1 = 11.4, y1 = 8.45;
  cuad([x0, y0, z0], [x1, y0, z0], [a1, y1, b0], [a0, y1, b0], 'metal', CUB);
  cuad([x1, y0, z1], [x0, y0, z1], [a0, y1, b1], [a1, y1, b1], 'metal', CUB);
  cuad([x0, y0, z1], [x0, y0, z0], [a0, y1, b0], [a0, y1, b1], 'metal', CUB2);
  cuad([x1, y0, z0], [x1, y0, z1], [a1, y1, b1], [a1, y1, b0], 'metal', CUB2);
  techo(a0, a1, b0, b1, y1, 'metal', CUB);

  // Sheet joints on the lower roofs
  for (let i = 1; i < 8; i++){
    const z = 1.65 + i * 2.1;
    caja(0.1, 6.6, 7.21, 7.26, z, z + 0.07, 'metal', CUB);
    caja(22.8, 24.75, 7.15, 7.2, z + 0.4, z + 0.47, 'metal', CUB);
  }
}
