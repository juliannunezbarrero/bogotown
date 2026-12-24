export const medidas = { ancho: 18.1, fondo: 35.1, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OSC = 0x56575a, OSC2 = 0x434448, GRIS = 0x9a978f, CLARO = 0xb9b6ae, BLANCO = 0xdfe1e0;
  const H = 5.9, HP = 6.4, HB = 3.8;
  const zf = x => 4.1 - (x - 0.2) * 4.1 / 17.9;      // oblique front line
  const zb = x => 35.1 - x * 2.6 / 18.1;             // oblique back line

  // box following an oblique line; d0/d1 are z offsets from it
  const prisma = (f, x0, x1, y0, y1, d0, d1, m, c) => {
    const a0 = f(x0) + d0, a1 = f(x1) + d0, b0 = f(x0) + d1, b1 = f(x1) + d1;
    cuad([x0,y0,a0],[x1,y0,a1],[x1,y1,a1],[x0,y1,a0], m, c);
    cuad([x0,y0,b0],[x1,y0,b1],[x1,y1,b1],[x0,y1,b0], m, c);
    cuad([x0,y1,a0],[x1,y1,a1],[x1,y1,b1],[x0,y1,b0], m, c);
    cuad([x0,y0,a0],[x1,y0,a1],[x1,y0,b1],[x0,y0,b0], m, c);
    cuad([x0,y0,a0],[x0,y0,b0],[x0,y1,b0],[x0,y1,a0], m, c);
    cuad([x1,y0,a1],[x1,y0,b1],[x1,y1,b1],[x1,y1,a1], m, c);
  };

  // ---- main volume ----
  caja(0.2, 17.85, 0, H, 5, 32.4, 'concreto', GRIS);

  // ---- front wedge ----
  caja(0.2, 0.5, 0, H, 4.15, 5.1, 'concreto', GRIS);
  caja(17.6, 17.85, 0, H, 0.15, 5.1, 'concreto', GRIS);
  cuad([0.2,H,4.1],[18.05,H,0.02],[18.05,H,5.05],[0.2,H,5.05], 'concreto', 0x7d7c78);
  cuad([0.2,HB,4.1],[18.05,HB,0.02],[18.05,HB,5.05],[0.2,HB,5.05], 'concreto', OSC2);

  // tall dark fascia with trims and panel joints
  prisma(zf, 0.2, 18.08, HB, HP, 0.06, 0.32, 'concreto', OSC);
  prisma(zf, 0.2, 18.08, HP - 0.16, HP + 0.04, 0.01, 0.36, 'concreto', CLARO);
  prisma(zf, 0.2, 18.08, HB, HB + 0.22, 0.01, 0.2, 'concreto', GRIS);
  for (let i = 1; i < 12; i++) {
    const x = 0.2 + i * 1.49;
    prisma(zf, x - 0.03, x + 0.03, HB + 0.22, HP - 0.16, 0.03, 0.1, 'liso', OSC2);
  }

  // front piers
  const piers = [[0.2,0.7],[4.5,5.0],[8.9,9.4],[13.3,13.8],[17.55,18.05]];
  piers.forEach(q => {
    prisma(zf, q[0], q[1], 0, HB, 0.03, 0.9, 'concreto', GRIS);
    prisma(zf, q[0], q[1], 0, 1.1, 0.01, 0.1, 'liso', 0x6d7075);
  });

  // graffiti patches: s = along the wall, painted slightly in front of plane p
  const tonos = [0x5f8fa8, 0xb86a5c, 0xd2c8b4, 0x6b7f5a, 0x8c6a96, 0xc9a24a, 0x3f4650, 0xa9b4b8];
  const mural = (cara, a0, a1, y0, y1, p, k) => {
    const n = Math.max(3, Math.round((a1 - a0) / 0.75)), w = (a1 - a0) / n, h = y1 - y0;
    const pt = (s, y, e) => cara === 'frente' ? [s, y, p - e] : [p + e, y, s];
    for (let i = 0; i < n; i++) {
      const s0 = a0 + i * w, s1 = s0 + w;
      const b = y0 + h * (0.08 + 0.05 * ((i * 3 + k) % 4));
      const t = y0 + h * (0.68 + 0.07 * ((i * 5 + k) % 4));
      cuad(pt(s0 + 0.03, b, 0.02), pt(s1 - w * 0.12, b + 0.12, 0.02),
           pt(s1 - 0.03, t, 0.02), pt(s0 + w * 0.15, t - 0.2, 0.02), 'liso', tonos[(i * 3 + k) % 8]);
      const m = (b + t) / 2;
      cuad(pt(s0 + w * 0.25, m - 0.45, 0.035), pt(s0 + w * 0.7, m - 0.2, 0.035),
           pt(s0 + w * 0.75, m + 0.45, 0.035), pt(s0 + w * 0.3, m + 0.2, 0.035), 'liso', tonos[(i * 5 + k + 2) % 8]);
    }
  };

  // recessed front bays
  const vanos = [[0.7,4.5],[5.0,8.9],[9.4,13.3],[13.8,17.55]];
  vanos.forEach((v, k) => {
    const a0 = v[0], a1 = v[1], p = zf(a0) + 0.2;
    caja(a0 - 0.1, a1 + 0.1, 0, HB, p, 5.15, 'concreto', k % 2 ? 0x8d8c88 : 0x66676a);
    if (k === 0) {
      // wide dark entrance
      ventana('frente', a0 + 0.15, a1 - 0.15, 0.1, 2.75, p, {vidrio: 0x23282c, marco: 0x3a3b3d, nx: 4, ny: 1});
      ventana('frente', a0 + 0.15, a1 - 0.15, 2.85, 3.6, p, {vidrio: 0x2d363c, marco: 0x3a3b3d, nx: 4});
    } else if (k === 3) {
      ventana('frente', a0 + 0.15, a0 + 2.3, 0.7, 2.75, p, {vidrio: 0x2b343a, marco: 0x4a4b4d, nx: 2});
      caja(a0 + 2.45, a1 - 0.15, 0, 2.75, p - 0.05, p + 0.05, 'metal', 0x70757a);
      ventana('frente', a0 + 0.15, a1 - 0.15, 2.85, 3.6, p, {vidrio: 0x2d363c, marco: 0x4a4b4d, nx: 4});
      mural('frente', a0 + 2.5, a1 - 0.2, 0.1, 2.7, p - 0.05, 4);
    } else {
      // painted roller shutter with clerestory
      caja(a0 + 0.15, a1 - 0.15, 0, 2.75, p - 0.05, p + 0.05, 'metal', 0x9ba0a2);
      mural('frente', a0 + 0.2, a1 - 0.2, 0.05, 2.7, p - 0.05, k * 3);
      ventana('frente', a0 + 0.15, a1 - 0.15, 2.85, 3.6, p, {vidrio: 0x2d363c, marco: 0x4a4b4d, nx: 4});
    }
  });

  // yellow sign band at the right end of the fascia
  prisma(zf, 14.1, 17.5, 4.35, 5.5, 0.0, 0.1, 'liso', 0xd3a52c);
  prisma(zf, 14.5, 17.1, 4.78, 5.05, -0.02, 0.05, 'liso', 0x3a3530);

  // ---- right side ----
  caja(17.8, 18.05, HB, HP, 0.35, 32.4, 'concreto', OSC);
  caja(17.78, 18.08, HP - 0.16, HP + 0.04, 0.35, 32.4, 'concreto', CLARO);
  caja(17.8, 18.08, HB, HB + 0.22, 0.35, 32.4, 'concreto', GRIS);
  const nl = 7, z0 = 0.95, paso = (32.4 - 0.45 - z0) / nl;
  for (let i = 0; i <= nl; i++) {
    const z = z0 + i * paso;
    caja(17.8, 18.05, 0, HB, z, z + 0.45, 'concreto', GRIS);
    if (i === nl) break;
    const a = z + 0.6, b = z + paso - 0.15;
    if (i % 3 === 1) {
      caja(17.8, 17.92, 0, 2.75, a, b, 'metal', 0x8f9497);
      mural('der', a + 0.05, b - 0.05, 0.05, 2.7, 17.92, i + 2);
    } else {
      pano('der', a - 0.15, b + 0.15, 0, 2.8, 17.87, 'liso', i % 2 ? 0xa3a19a : 0x77797b);
      mural('der', a, b, 0.05, 2.75, 17.88, i * 2 + 1);
    }
    ventana('der', a, b, 2.9, 3.6, 17.85, {vidrio: 0x2d363c, marco: 0x4a4b4d, nx: 4});
  }

  // ---- left party wall ----
  caja(0.2, 0.42, H, HP, 4.4, 32.4, 'concreto', GRIS);
  pano('izq', 5, 32.4, 0, H, 0.19, 'ladrillo', 0x94705f);

  // ---- back wedge ----
  cuad([0.2,0,zb(0.2)],[17.85,0,zb(17.85)],[17.85,H,zb(17.85)],[0.2,H,zb(0.2)], 'ladrillo', 0x94705f);
  cuad([0.2,0,32.4],[0.2,0,zb(0.2)],[0.2,H,zb(0.2)],[0.2,H,32.4], 'ladrillo', 0x94705f);
  cuad([17.85,0,32.35],[17.85,0,zb(17.85)],[17.85,H,zb(17.85)],[17.85,H,32.35], 'concreto', GRIS);
  cuad([0.2,H,32.35],[17.85,H,32.35],[17.85,H,zb(17.85)],[0.2,H,zb(0.2)], 'concreto', 0x7d7c78);
  prisma(zb, 0.2, 18.05, H - 0.1, HP, -0.24, -0.01, 'concreto', GRIS);
  caja(0.2, 0.42, H, HP, 32.35, 34.95, 'concreto', GRIS);

  // ---- white vaulted roof behind the parapet ----
  const n = 16, vx0 = 1.6, vx1 = 16.4, va = 7.5, vb = 30.5, base = H + 0.5, fl = 2.15;
  caja(vx0, vx1, H - 0.05, base, va, vb, 'liso', 0xc4c6c5);
  const alt = t => base + fl * (1 - (2 * t - 1) * (2 * t - 1));
  for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + 1) / n;
    const x0 = vx0 + (vx1 - vx0) * t0, x1 = vx0 + (vx1 - vx0) * t1;
    const y0 = alt(t0), y1 = alt(t1);
    cuad([x0,y0,va],[x1,y1,va],[x1,y1,vb],[x0,y0,vb], 'liso', BLANCO);
    [va, vb].forEach(z =>
      cuad([x0,base - 0.02,z],[x1,base - 0.02,z],[x1,y1,z],[x0,y0,z], 'liso', 0xced1d0));
    // roof ribs
    for (let j = 1; j < 6; j++) {
      const z = va + j * (vb - va) / 6;
      cuad([x0,y0 + 0.02,z - 0.05],[x1,y1 + 0.02,z - 0.05],[x1,y1 + 0.02,z + 0.05],[x0,y0 + 0.02,z + 0.05], 'metal', 0xb4b8b9);
    }
  }
}
