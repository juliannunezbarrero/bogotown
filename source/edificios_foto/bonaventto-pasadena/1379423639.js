export const medidas = { ancho: 12.0, fondo: 12.6, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4dfd8, ZOCALO = 0xb9b2a8, TEJA = 0x96604a, TEJA2 = 0xb07a5e, TEJA3 = 0x7d4e3e;
  const MADERA = 0x4e2a24, MADERA2 = 0x3a201c, HIERRO = 0x1d1c1c, VID = 0x2b3336, LADR = 0x8a5844;
  const tono = i => [TEJA, TEJA2, TEJA, TEJA3, TEJA2][i % 5];

  // ---------- main two-storey volume ----------
  caja(0, 11.9, 0, 5.0, 5.4, 12.6, 'liso', BLANCO);
  // ---------- right front wing, oblique facade ----------
  const zf = x => 1.2 - (x - 6.4) * 1.2 / 5.5;
  caja(6.5, 11.9, 0, 5.0, 1.2, 5.4, 'liso', BLANCO);
  cuad([6.5, 0, zf(6.5)], [11.9, 0, 0], [11.9, 5.0, 0], [6.5, 5.0, zf(6.5)], 'liso', BLANCO);
  cuad([11.9, 0, 0], [11.9, 0, 1.2], [11.9, 5.0, 1.2], [11.9, 5.0, 0], 'liso', BLANCO);
  cuad([6.5, 5.0, zf(6.5)], [11.9, 5.0, 0], [11.9, 5.0, 1.2], [6.5, 5.0, 1.2], 'liso', BLANCO);
  // ---------- single-storey entrance volume ----------
  caja(4.0, 6.5, 0, 2.65, 0.1, 5.4, 'liso', BLANCO);
  cuad([4.0, 2.65, 0.1], [4.0, 2.65, 5.4], [4.0, 3.6, 5.4], [4.0, 3.12, 2.75], 'liso', BLANCO);

  // ---------- roof helpers: clay tile ribs ----------
  // rib running down the slope along z
  const costillaZ = (x, y0, z0, y1, z1, c) => {
    const w = 0.09, h = 0.08;
    cuad([x - w, y0, z0], [x, y0 + h, z0], [x, y1 + h, z1], [x - w, y1, z1], 'liso', c);
    cuad([x, y0 + h, z0], [x + w, y0, z0], [x + w, y1, z1], [x, y1 + h, z1], 'liso', c);
  };
  // rib running down the slope along x
  const costillaX = (z, x0, y0, x1, y1, c) => {
    const w = 0.09, h = 0.08;
    cuad([x0, y0, z - w], [x0, y0 + h, z], [x1, y1 + h, z], [x1, y1, z - w], 'liso', c);
    cuad([x0, y0 + h, z], [x0, y0, z + w], [x1, y1, z + w], [x1, y1 + h, z], 'liso', c);
  };

  // ---------- main gable roof, ridge parallel to the street ----------
  cuad([0, 4.9, 5.1], [12, 4.9, 5.1], [12, 6.6, 9], [0, 6.6, 9], 'liso', TEJA3);
  cuad([0, 6.6, 9], [12, 6.6, 9], [12, 5.0, 12.6], [0, 5.0, 12.6], 'liso', TEJA3);
  for (const x of [0.01, 11.9]) {
    cuad([x, 5.0, 5.4], [x, 5.0, 12.6], [x, 6.58, 9], [x, 5.8, 7.2], 'liso', BLANCO);
  }
  for (let i = 0; i < 44; i++) {
    const x = 0.12 + i * 0.27;
    if (x > 11.9) break;
    // skip the portion covered by the front wing roof
    let z0 = 5.1;
    if (x > 6.3) z0 = x < 9.2 ? 5.1 + 3.2 * (x - 6.3) / 2.9 : 5.1 + 3.2 * (12 - x) / 2.8;
    costillaZ(x, 4.9 + (z0 - 5.1) * 1.7 / 3.9, z0, 6.6, 9, tono(i));
    costillaZ(x, 6.6, 9, 5.0, 12.6, tono(i + 2));
  }
  caja(0, 12, 6.55, 6.7, 8.88, 9.12, 'liso', TEJA2);
  caja(0, 6.4, 4.8, 4.92, 5.12, 5.42, 'liso', MADERA);

  // ---------- wing gable roof, ridge perpendicular to the street ----------
  const zr = x => zf(x) - 0.25;
  cuad([6.3, 4.9, zr(6.3)], [6.3, 4.9, 5.1], [9.2, 6.3, 8.3], [9.2, 6.3, zr(9.2)], 'liso', TEJA3);
  cuad([12, 4.9, zr(12)], [12, 4.9, 5.1], [9.2, 6.3, 8.3], [9.2, 6.3, zr(9.2)], 'liso', TEJA3);
  cuad([6.5, 5.0, zf(6.5)], [11.9, 5.0, 0], [9.2, 6.28, zf(9.2)], [7.85, 5.64, zf(7.85)], 'liso', BLANCO);
  for (let i = 0; i < 30; i++) {
    const z = 0.42 + i * 0.27;
    if (z > 8.1) break;
    const t = z > 5.1 ? (z - 5.1) / 3.2 : 0;
    const y = 4.9 + 1.4 * t;
    if (z > 1.08) costillaX(z, 6.3 + 2.9 * t, y, 9.2, 6.3, tono(i + 1));
    costillaX(z, 12 - 2.8 * t, y, 9.2, 6.3, tono(i + 3));
  }
  caja(9.09, 9.31, 6.25, 6.4, zr(9.2), 8.4, 'liso', TEJA2);
  // timber verge boards on the front gable
  cuad([6.3, 4.72, zr(6.3)], [9.2, 6.12, zr(9.2)], [9.2, 6.32, zr(9.2)], [6.3, 4.92, zr(6.3)], 'liso', MADERA);
  cuad([12, 4.72, zr(12)], [9.2, 6.12, zr(9.2)], [9.2, 6.32, zr(9.2)], [12, 4.92, zr(12)], 'liso', MADERA);

  // ---------- entrance lean-to roof ----------
  cuad([3.85, 2.62, -0.2], [6.5, 2.62, -0.2], [6.5, 3.63, 5.4], [3.85, 3.63, 5.4], 'liso', TEJA3);
  for (let i = 0; i < 10; i++) {
    costillaZ(3.96 + i * 0.27, 2.62, -0.2, 3.63, 5.4, tono(i));
  }
  caja(3.9, 6.5, 2.48, 2.63, -0.12, 0.12, 'liso', MADERA);
  for (let i = 0; i < 6; i++) {
    const x = 4.0 + i * 0.46;
    caja(x, x + 0.1, 2.38, 2.5, -0.15, 0.12, 'liso', MADERA2);
  }

  // ---------- entrance: vertical-plank timber door ----------
  caja(4.35, 5.6, 0, 2.2, 0.04, 0.12, 'liso', MADERA2);
  for (let i = 0; i < 7; i++) {
    const x = 4.42 + i * 0.16;
    caja(x, x + 0.13, 0.06, 2.12, 0.0, 0.06, 'liso', MADERA);
  }
  caja(5.38, 5.43, 1.0, 1.2, -0.05, 0.02, 'metal', 0xb09a60);
  caja(4.25, 5.7, 0, 0.06, -0.12, 0.12, 'concreto', ZOCALO);
  ventana('frente', 5.8, 6.3, 1.0, 2.1, 0.1, { vidrio: VID, marco: MADERA, nx: 1, ny: 3 });
  // wall lantern
  caja(4.12, 4.22, 1.85, 2.1, -0.04, 0.1, 'metal', HIERRO);

  // ---------- set-back left facade ----------
  // arched opening with iron bars
  const arco = (a0, a1, y0, y1, r, p) => {
    const n = 10, c = (a0 + a1) / 2, m = (a1 - a0) / 2;
    const alt = x => y1 - r + r * Math.sqrt(Math.max(0, 1 - Math.pow((x - c) / m, 2)));
    for (let i = 0; i < n; i++) {
      const x0 = a0 + (a1 - a0) * i / n, x1 = a0 + (a1 - a0) * (i + 1) / n;
      const h0 = alt(x0), h1 = alt(x1);
      cuad([x0, y0, p - 0.03], [x1, y0, p - 0.03], [x1, h1, p - 0.03], [x0, h0, p - 0.03], 'vidrio', VID);
      cuad([x0, h0 - 0.04, p - 0.05], [x1, h1 - 0.04, p - 0.05], [x1, h1 + 0.07, p - 0.05], [x0, h0 + 0.07, p - 0.05], 'liso', MADERA2);
      if (i > 0) caja(x0 - 0.012, x0 + 0.012, y0, h0, p - 0.07, p, 'metal', HIERRO);
    }
    caja(a0 - 0.05, a0 + 0.03, y0, y1 - r, p - 0.06, p, 'liso', MADERA2);
    caja(a1 - 0.03, a1 + 0.05, y0, y1 - r, p - 0.06, p, 'liso', MADERA2);
    caja(a0 - 0.12, a1 + 0.12, y0 - 0.1, y0, p - 0.1, p, 'liso', TEJA);
  };
  arco(1.0, 2.9, 0.75, 2.25, 0.5, 5.4);
  ventana('frente', 0.6, 1.8, 3.35, 4.45, 5.4, { vidrio: VID, marco: MADERA, nx: 2, ny: 2 });
  ventana('frente', 2.4, 3.6, 3.35, 4.45, 5.4, { vidrio: VID, marco: MADERA, nx: 2, ny: 2 });
  ventana('frente', 4.7, 5.8, 3.85, 4.55, 5.4, { vidrio: VID, marco: MADERA, nx: 2, ny: 1 });
  caja(0.5, 1.9, 3.26, 3.35, 5.3, 5.4, 'liso', TEJA);
  caja(2.3, 3.7, 3.26, 3.35, 5.3, 5.4, 'liso', TEJA);

  // ---------- oblique wing facade ----------
  const obl = (a0, a1, y0, y1, d, mat, col) =>
    cuad([a0, y0, zf(a0) - d], [a1, y0, zf(a1) - d], [a1, y1, zf(a1) - d], [a0, y1, zf(a0) - d], mat, col);
  const ventObl = (a0, a1, y0, y1, nx, ny, rejas) => {
    obl(a0 - 0.08, a1 + 0.08, y0 - 0.08, y1 + 0.08, 0.02, 'liso', MADERA2);
    obl(a0, a1, y0, y1, 0.04, 'vidrio', VID);
    for (let i = 1; i < nx; i++) {
      const x = a0 + (a1 - a0) * i / nx;
      obl(x - 0.025, x + 0.025, y0, y1, 0.055, 'liso', MADERA);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      obl(a0, a1, y - 0.025, y + 0.025, 0.055, 'liso', MADERA);
    }
    for (let i = 0; i <= rejas; i++) {
      const x = a0 + (a1 - a0) * i / Math.max(1, rejas);
      if (rejas) obl(x - 0.013, x + 0.013, y0 - 0.04, y1 + 0.04, 0.09, 'metal', HIERRO);
    }
    // projecting clay sill
    const s0 = a0 - 0.12, s1 = a1 + 0.12, ys = y0 - 0.08;
    cuad([s0, ys, zf(s0)], [s1, ys, zf(s1)], [s1, ys, zf(s1) - 0.12], [s0, ys, zf(s0) - 0.12], 'liso', TEJA);
    obl(s0, s1, ys - 0.08, ys, 0.12, 'liso', TEJA);
  };
  ventObl(7.0, 8.9, 0.8, 2.15, 2, 1, 11);
  ventObl(9.6, 11.4, 0.8, 2.15, 2, 1, 11);
  ventObl(7.2, 8.7, 3.3, 4.5, 3, 2, 0);
  ventObl(9.7, 11.2, 3.3, 4.5, 3, 2, 0);
  obl(6.5, 11.9, 0, 0.3, 0.02, 'liso', ZOCALO);

  // clay-tile skirt between floors
  const s0 = 6.55, s1 = 11.95;
  cuad([s0, 2.55, zf(s0) - 0.4], [s1, 2.55, zf(s1) - 0.4], [s1, 2.85, zf(s1)], [s0, 2.85, zf(s0)], 'liso', TEJA3);
  for (let i = 0; i < 20; i++) {
    const x = 6.68 + i * 0.27;
    if (x > 11.85) break;
    costillaZ(x, 2.55, zf(x) - 0.4, 2.85, zf(x), tono(i));
  }
  cuad([0, 2.6, 5.0], [4.0, 2.6, 5.0], [4.0, 2.9, 5.4], [0, 2.9, 5.4], 'liso', TEJA3);
  for (let i = 0; i < 15; i++) {
    const x = 0.12 + i * 0.27;
    if (x > 3.92) break;
    costillaZ(x, 2.6, 5.0, 2.9, 5.4, tono(i + 1));
  }

  // ---------- plinths ----------
  pano('frente', 0, 4.0, 0, 0.3, 5.38, 'liso', ZOCALO);
  pano('frente', 5.7, 6.5, 0, 0.3, 0.08, 'liso', ZOCALO);
  pano('izq', 0.1, 5.4, 0, 0.3, 3.98, 'liso', ZOCALO);

  // ---------- side facades: left has small windows, right is a party wall ----------
  ventana('izq', 1.8, 3.2, 0.95, 2.1, 4.0, { vidrio: VID, marco: MADERA, nx: 2, ny: 1 });
  ventana('izq', 2.6, 3.8, 3.75, 4.55, 6.5, { vidrio: VID, marco: MADERA, nx: 2, ny: 1 });

  // ---------- back facade ----------
  rejilla(0.6, 11.4, 3.2, 4.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 12.54, { vidrio: VID, marco: MADERA, nx: 2, ny: 1 });
  }, { margenX: 0.6, margenY: 0.05 });
  ventana('fondo', 1.2, 3.0, 0.9, 2.2, 12.54, { vidrio: VID, marco: MADERA, nx: 2, ny: 1 });
  ventana('fondo', 4.6, 7.2, 0.08, 2.25, 12.54, { vidrio: VID, marco: MADERA, nx: 3, ny: 1 });
  ventana('fondo', 8.8, 10.6, 0.9, 2.2, 12.54, { vidrio: VID, marco: MADERA, nx: 2, ny: 1 });

  // ---------- brick chimney ----------
  caja(1.7, 2.5, 5.0, 7.12, 9.6, 10.3, 'ladrillo', LADR);
  caja(1.62, 2.58, 7.12, 7.22, 9.52, 10.38, 'concreto', ZOCALO);
  caja(1.85, 2.35, 7.22, 7.3, 9.75, 10.15, 'liso', TEJA);
}
