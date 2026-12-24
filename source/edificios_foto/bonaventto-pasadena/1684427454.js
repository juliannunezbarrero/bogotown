export const medidas = { ancho: 8.9, fondo: 23.2, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9eaec, W2 = 0xdddfe2, GR = 0x8f8d89, ROOF = 0x77736c;
  const TEJA = 0xb0674c, TEJA2 = 0x95523c, HIERRO = 0xdfe2e3, VID = 0x46525c, MARCO = 0xd5d8da;
  const H = 7.5; // plane of the two-storey house front

  // ---------- Front garage volume (blank white wall) ----------
  caja(0.1, 4.6, 0, 2.95, 0.2, H, 'liso', W);
  caja(0.1, 4.6, 2.95, 3.2, 0.2, 0.4, 'liso', W);
  caja(0.1, 4.6, 2.25, 3.2, 0.1, 0.2, 'liso', W);
  caja(0.1, 4.6, 0, 0.12, 0.17, 0.2, 'concreto', 0xb9b8b4);
  // Corrugated roof rising toward the house
  for (const x of [0.1, 4.6]) {
    cuad([x, 2.95, 0.4], [x, 2.95, H], [x, 3.85, H], [x, 3.02, 0.4], 'liso', W2);
  }
  const n = 24, dx = 4.5 / n;
  for (let i = 0; i < n; i++) {
    const a = 0.1 + i * dx, m = a + dx / 2, b = a + dx;
    cuad([a, 3.02, 0.4], [m, 3.09, 0.4], [m, 3.92, H], [a, 3.85, H], 'concreto', ROOF);
    cuad([m, 3.09, 0.4], [b, 3.02, 0.4], [b, 3.85, H], [m, 3.92, H], 'concreto', 0x625f59);
  }

  // ---------- Garden wall with rounded opening ----------
  const zf = 3.85, zb = 4.05, ox0 = 5.75, ox1 = 7.75, oy0 = 0.5, oy1 = 2.68;
  caja(4.6, ox0, 0, 2.95, zf, zb, 'liso', W);
  caja(ox1, 8.9, 0, 2.95, zf, zb, 'liso', W);
  caja(ox0, ox1, 0, oy0, zf, zb, 'liso', W);
  caja(ox0, ox1, oy1, 2.95, zf, zb, 'liso', W);
  caja(4.6, 8.9, 0, 0.3, zf - 0.03, zf, 'concreto', 0xa39c92);
  const R = 0.38;
  for (const [cx, cy, sx, sy] of [[ox0, oy0, 1, 1], [ox1, oy0, -1, 1], [ox0, oy1, 1, -1], [ox1, oy1, -1, -1]]) {
    const pt = (k, z) => {
      const t = k * Math.PI / 8;
      return [cx + sx * R * (1 - Math.cos(t)), cy + sy * R * (1 - Math.sin(t)), z];
    };
    for (const z of [zf, zb]) {
      cuad([cx, cy, z], pt(0, z), pt(1, z), pt(2, z), 'liso', W);
      cuad([cx, cy, z], pt(2, z), pt(3, z), pt(4, z), 'liso', W);
    }
    for (let k = 0; k < 4; k++) {
      cuad(pt(k, zf), pt(k + 1, zf), pt(k + 1, zb), pt(k, zb), 'liso', W2);
    }
  }
  // White wrought-iron grille
  const gz = 3.94;
  for (let i = 1; i < 14; i++) {
    const x = ox0 + i * (ox1 - ox0) / 14;
    caja(x - 0.011, x + 0.011, oy0, oy1, gz, gz + 0.022, 'metal', HIERRO);
  }
  for (const y of [0.92, 1.2, 1.95, 2.23]) {
    caja(ox0, ox1, y - 0.012, y + 0.012, gz - 0.005, gz + 0.027, 'metal', HIERRO);
  }
  for (const y of [0.92, 1.95]) {
    for (let i = 0; i < 7; i++) {
      const c = ox0 + (i + 0.5) * (ox1 - ox0) / 7, m = y + 0.14, r = 0.13, w = 0.022;
      const o = [[c - r, m], [c, m + r], [c + r, m], [c, m - r]];
      const q = [[c - r + w, m], [c, m + r - w], [c + r - w, m], [c, m - r + w]];
      for (let k = 0; k < 4; k++) {
        const j = (k + 1) % 4;
        cuad([o[k][0], o[k][1], gz], [o[j][0], o[j][1], gz], [q[j][0], q[j][1], gz], [q[k][0], q[k][1], gz], 'metal', HIERRO);
      }
    }
  }
  // Green plaque
  caja(5.12, 5.42, 1.72, 2.12, zf - 0.04, zf, 'metal', 0x2f5c49);
  pano('frente', 5.17, 5.37, 1.8, 2.04, zf - 0.045, 'liso', 0x6f9583);

  // Clay tile coping
  caja(4.6, 8.9, 2.95, 3.0, 3.74, 4.14, 'liso', TEJA2);
  const nt = 22, tw = 4.3 / nt;
  for (let i = 0; i < nt; i++) {
    const a = 4.6 + i * tw, col = i % 3 === 1 ? 0xbb7558 : TEJA;
    const p = [[0, 0], [0.25, 0.07], [0.75, 0.07], [1, 0]];
    for (let k = 0; k < 3; k++) {
      const xa = a + p[k][0] * tw, xb = a + p[k + 1][0] * tw, ya = p[k][1], yb = p[k + 1][1];
      cuad([xa, 2.99 + ya, 3.7], [xb, 2.99 + yb, 3.7], [xb, 3.15 + yb, 4.14], [xa, 3.15 + ya, 4.14], 'liso', k === 1 ? col : TEJA2);
    }
    cuad([a, 2.97, 3.71], [a + tw, 2.97, 3.71], [a + 0.75 * tw, 3.06, 3.71], [a + 0.25 * tw, 3.06, 3.71], 'liso', 0x7c4433);
  }
  pano('fondo', 4.6, 8.9, 2.98, 3.17, 4.14, 'liso', TEJA2);

  // Concertina wire: posts, straight wires and coils
  for (const x of [4.75, 6.1, 7.45, 8.8]) caja(x - 0.015, x + 0.015, 2.98, 3.75, 3.98, 4.01, 'metal', 0x77797a);
  for (const y of [3.36, 3.62]) caja(4.75, 8.8, y - 0.006, y + 0.006, 3.99, 4.002, 'metal', 0x8b8e90);
  for (let i = 0; i < 15; i++) {
    const c = 4.98 + i * 0.26, r = 0.25, r2 = 0.236, S = 10;
    for (let k = 0; k < S; k++) {
      const t = k * 2 * Math.PI / S, u = (k + 1) * 2 * Math.PI / S;
      const f = (rr, g) => [c + rr * Math.cos(g), 3.44 + rr * Math.sin(g), 3.995 + 0.1 * Math.cos(g)];
      cuad(f(r, t), f(r, u), f(r2, u), f(r2, t), 'metal', 0x9a9da0);
    }
  }

  // Mast with small lamp beside the garage corner
  caja(4.62, 4.68, 0, 5.4, 4.05, 4.11, 'metal', 0x8d9194);
  caja(4.6, 4.88, 5.34, 5.4, 4.04, 4.12, 'metal', 0x6f7376);
  caja(4.6, 4.7, 5.2, 5.34, 4.0, 4.12, 'metal', 0x5f6366);

  // ---------- Front garden ----------
  caja(4.6, 8.9, 0, 0.06, zb, H, 'liso', 0x5f7f3f);
  caja(4.9, 5.7, 0.06, 0.09, zb, H, 'concreto', 0xb5b0a6);
  caja(8.75, 8.9, 0, 2.95, zb, H, 'liso', W2);

  // ---------- Two-storey house ----------
  caja(0.1, 8.9, 0, 5.5, H, 12.85, 'liso', W);
  // Eave slab
  caja(0.1, 8.9, 5.5, 5.68, H - 0.4, 12.85, 'concreto', 0xb4b4b2);
  caja(0.1, 8.9, 5.62, 5.72, H - 0.43, H - 0.38, 'metal', 0x858789);
  // Projecting party fins on the upper storey
  caja(0.1, 0.28, 3.8, 5.5, H - 0.4, H, 'liso', W2);
  caja(8.76, 8.9, 2.9, 5.5, H - 0.25, H, 'liso', W2);
  // Low gable roof
  const zr = 10.1, yr = 6.12;
  inclinado(0.1, 8.9, 5.68, H - 0.4, yr, zr, 'concreto', ROOF);
  inclinado(0.1, 8.9, yr, zr, 5.68, 12.85, 'concreto', ROOF);
  for (const x of [0.1, 8.9]) {
    cuad([x, 5.68, H - 0.4], [x, 5.68, zr], [x, 5.68, 12.85], [x, yr, zr], 'liso', W2);
  }
  // Roof block and TV antenna
  caja(0.35, 1.35, 5.68, 6.2, 8.3, 9.1, 'concreto', GR);
  caja(0.68, 0.71, 6.15, 6.7, 8.6, 8.63, 'metal', 0x8b8e90);
  caja(0.36, 1.06, 6.56, 6.58, 8.605, 8.625, 'metal', 0x8b8e90);
  for (let i = 0; i < 6; i++) {
    const x = 0.4 + i * 0.12;
    caja(x, x + 0.012, 6.47, 6.67, 8.605, 8.62, 'metal', 0x8b8e90);
  }

  // Upper windows: small one on the left, large one on the right
  ventana('frente', 1.0, 2.8, 4.4, 5.05, H, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(0.95, 2.85, 4.32, 4.4, H - 0.09, H, 'liso', W2);
  ventana('frente', 4.95, 7.25, 3.95, 5.1, H, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  caja(4.9, 7.3, 3.87, 3.95, H - 0.09, H, 'liso', W2);

  // Ground floor facing the garden
  caja(4.6, 8.75, 2.72, 2.88, H - 0.3, H, 'liso', W2);
  caja(4.85, 5.75, 0.06, 2.2, H - 0.05, H, 'liso', 0x6d4a33);
  caja(5.6, 5.64, 1.05, 1.17, H - 0.1, H - 0.05, 'metal', 0xc0b58d);
  ventana('frente', 6.1, 8.4, 0.75, 2.3, H, {vidrio: VID, marco: 0xf0f1f1, nx: 4, ny: 2});
  for (let i = 0; i <= 12; i++) {
    const x = 6.1 + i * 2.28 / 12;
    caja(x, x + 0.02, 0.7, 2.35, H - 0.12, H - 0.1, 'metal', HIERRO);
  }
  for (const y of [0.7, 1.5, 2.33]) caja(6.1, 8.4, y, y + 0.02, H - 0.12, H, 'metal', HIERRO);

  // ---------- Narrow rear wing (inferred) ----------
  caja(6.5, 8.9, 0, 2.9, 12.85, 23.1, 'liso', W2);
  caja(6.5, 8.9, 2.9, 3.05, 12.85, 23.15, 'concreto', 0xa9a8a4);
  techo(6.55, 8.85, 12.9, 23.1, 3.06, 'concreto', ROOF);
  for (let i = 0; i < 3; i++) {
    const z = 14.2 + i * 3;
    ventana('izq', z, z + 1.5, 1.0, 2.2, 6.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
  ventana('fondo', 7.1, 8.3, 1.1, 2.2, 23.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // Back facade of the house
  ventana('fondo', 0.9, 2.5, 3.95, 5.05, 12.85, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 3.9, 5.7, 3.95, 5.05, 12.85, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 7.0, 8.4, 4.0, 5.05, 12.85, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 0.9, 3.1, 0.1, 2.25, 12.85, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 4.0, 5.6, 1.0, 2.25, 12.85, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
}
