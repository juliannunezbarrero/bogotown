export const medidas = { ancho: 9.2, fondo: 19.1, alto: 6.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e3, BLANCO2 = 0xdddcd6, AZUL = 0x3d5063, FASCIA = 0x647b92;
  const NEGRO = 0x1b1c1f, VID = 0x3a4650, MARCO = 0xe6e6e2, GRIS = 0x74746f;
  const XI = 0.1, XD = 9.2, XM = 4.5, ZP = 10;

  // ---------- REAR TWO-STOREY BLOCK ----------
  caja(XI, XD, 0, 5.92, ZP, 17.5, 'liso', BLANCO);
  caja(2.7, XD, 0, 5.92, 17.5, 19.0, 'liso', BLANCO);

  // ---------- FRONT RIGHT SINGLE-STOREY VOLUME ----------
  caja(XM, XD, 0, 2.68, 0.25, ZP, 'liso', BLANCO);

  // front wall with two recessed, round-cornered openings
  const vy0 = 0.86, vy1 = 2.36;
  const huecos = [[5.3, 6.4], [7.5, 8.55]];
  caja(4.1, XD, 0, vy0, 0, 0.25, 'concreto', BLANCO);
  caja(4.1, XD, vy1, 2.68, 0, 0.25, 'concreto', BLANCO);
  caja(4.1, 5.3, vy0, vy1, 0, 0.25, 'concreto', BLANCO);
  caja(6.4, 7.5, vy0, vy1, 0, 0.25, 'concreto', BLANCO);
  caja(8.55, XD, vy0, vy1, 0, 0.25, 'concreto', BLANCO);
  const r = 0.15;
  for (const [a, b] of huecos) {
    ventana('frente', a, b, vy0, vy1, 0.24, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: 3, ny: 2});
    for (const [cx, sx] of [[a, 1], [b, -1]]) {
      for (const [cy, sy] of [[vy0, 1], [vy1, -1]]) {
        cuad([cx, cy, 0.005], [cx + sx * r, cy, 0.005], [cx + sx * r * 0.3, cy + sy * r * 0.3, 0.005], [cx, cy + sy * r, 0.005], 'liso', BLANCO);
      }
    }
    const n = 8;
    for (let i = 0; i <= n; i++) {
      const x = a + 0.04 + (b - a - 0.08) * i / n;
      caja(x - 0.01, x + 0.01, vy0, vy1, 0.06, 0.08, 'metal', NEGRO);
    }
    for (const y of [vy0 + 0.1, vy0 + 0.98, vy1 - 0.12]) {
      caja(a, b, y, y + 0.025, 0.055, 0.085, 'metal', NEGRO);
    }
  }
  // thin blue band under the right-hand tiles
  caja(XM, XD, 2.52, 2.68, -0.02, 0.02, 'liso', AZUL);

  // ---------- CARPORT (really hollow) ----------
  caja(XI, XM, 0, 0.06, 0, ZP, 'concreto', 0x8b8173);
  caja(XI, 0.25, 0.06, 2.78, 0.25, ZP, 'liso', BLANCO);
  caja(XI, 0.45, 0, 2.5, 0, 0.25, 'concreto', BLANCO);
  caja(0.05, XM + 0.03, 2.5, 2.88, -0.03, 0.3, 'liso', AZUL);
  caja(XI, XM, 2.72, 2.78, 0.3, ZP, 'liso', BLANCO2);
  caja(0.25, 0.28, 0.06, 0.16, 0.3, ZP, 'liso', 0x35302c);
  caja(XM - 0.03, XM, 0.06, 0.16, 0.3, ZP, 'liso', 0x35302c);

  // left wall windows, outside and carport side
  for (const [za, zb, ya, yb] of [[1.6, 2.9, 0.95, 2.3], [6.3, 7.1, 1.1, 2.3]]) {
    ventana('izq', za, zb, ya, yb, XI, {vidrio: VID, marco: NEGRO, grosor: 0.05, saliente: 0.04, nx: 4, ny: 2});
    ventana('der', za, zb, ya, yb, 0.25, {vidrio: VID, marco: NEGRO, grosor: 0.05, saliente: 0.04, nx: 4, ny: 2});
  }

  // panelled wooden garage door at the back
  caja(0.32, 3.35, 0.06, 2.5, ZP - 0.06, ZP, 'liso', 0x6e3c1e);
  for (const [a, b] of [[0.38, 1.8], [1.87, 3.29]]) {
    rejilla(a, b, 0.12, 2.44, 4, 6, (x0, x1, y0, y1) => {
      caja(x0, x1, y0, y1, ZP - 0.1, ZP - 0.05, 'liso', 0x9a5a2e);
      pano('frente', x0 + 0.07, x1 - 0.07, y0 + 0.07, y1 - 0.07, ZP - 0.105, 'liso', 0x7d4522);
    }, {margenX: 0.03, margenY: 0.03});
  }
  // house entrance
  caja(3.52, 4.42, 0.06, 0.18, ZP - 0.3, ZP, 'concreto', 0x6a625a);
  caja(3.55, 4.4, 0.18, 2.45, ZP - 0.04, ZP, 'liso', 0x3d2a1f);
  ventana('frente', 3.62, 4.33, 0.3, 2.38, ZP - 0.04, {vidrio: 0x2b2f33, marco: 0x4a2f1f, grosor: 0.06, saliente: 0.03, nx: 2, ny: 1});

  // ---------- WROUGHT IRON GATE ----------
  const g0 = 0.45, g1 = 4.1, gm = 2.78, gz = 0.12;
  for (const x of [g0 + 0.03, gm, g1 - 0.03]) {
    caja(x - 0.03, x + 0.03, 0.06, 2.42, gz - 0.03, gz + 0.03, 'metal', NEGRO);
  }
  for (const y of [0.12, 0.6, 0.72, 1.32, 1.72, 2.38]) {
    caja(g0, g1, y, y + 0.03, gz - 0.018, gz + 0.018, 'metal', NEGRO);
  }
  const nb = 27;
  for (let i = 1; i < nb; i++) {
    const x = g0 + (g1 - g0) * i / nb;
    caja(x - 0.009, x + 0.009, 0.1, 2.4, gz - 0.009, gz + 0.009, 'metal', NEGRO);
  }
  const diag = (xa, ya, xb, yb) => {
    const w = 0.012;
    cuad([xa, ya - w, gz - 0.02], [xb, yb - w, gz - 0.02], [xb, yb + w, gz - 0.02], [xa, ya + w, gz - 0.02], 'metal', NEGRO);
  };
  for (const [a, b, n] of [[g0 + 0.06, gm - 0.03, 5], [gm + 0.03, g1 - 0.06, 3]]) {
    for (let i = 0; i < n; i++) {
      const xa = a + (b - a) * i / n, xb = a + (b - a) * (i + 1) / n, xc = (xa + xb) / 2;
      diag(xa, 1.53, xc, 1.73); diag(xc, 1.73, xb, 1.53);
      diag(xa, 1.53, xc, 1.33); diag(xc, 1.33, xb, 1.53);
      diag(xa, 0.61, xc, 0.74); diag(xc, 0.74, xb, 0.61);
      diag(xa, 0.74, xc, 0.61); diag(xc, 0.61, xb, 0.74);
    }
  }
  caja(gm - 0.2, gm + 0.06, 1.14, 1.27, gz - 0.05, gz + 0.04, 'metal', 0x111214);

  // ---------- HOUSE NUMBER PLAQUES ----------
  caja(4.2, 4.48, 2.31, 2.44, -0.015, 0, 'liso', 0x2f5870);
  aviso('frente', 4.2, 4.48, 2.31, 2.44, -0.02, '104-11', {fondo: 0x3b6880, tinta: 0xf2f2ee});
  caja(4.54, 4.86, 2.16, 2.44, -0.015, 0, 'liso', 0x8f7a5c);
  aviso('frente', 4.54, 4.86, 2.16, 2.44, -0.02, 'Nº 104-11', {fondo: 0xb09a78, tinta: 0x3a2e22});

  // ---------- CORRUGATED LEAN-TO ROOFS ----------
  const corrugado = (x0, x1, y0, z0, y1, z1, paso, amp, c1, c2) => {
    const n = Math.round((x1 - x0) / paso);
    const d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d, m = a + d / 2, b = a + d;
      cuad([a, y0, z0], [m, y0 + amp, z0], [m, y1 + amp, z1], [a, y1, z1], 'liso', c1);
      cuad([m, y0 + amp, z0], [b, y0, z0], [b, y1, z1], [m, y1 + amp, z1], 'liso', c2);
    }
  };
  corrugado(XI, XM, 2.98, 0.4, 4.2, ZP, 0.2, 0.05, 0x7c7c77, 0x63635f);
  corrugado(XM, XD, 2.82, 0.4, 3.3, 4.0, 0.3, 0.03, 0x5b5e60, 0x505355);
  corrugado(XM, XD, 3.3, 4.0, 4.14, ZP, 0.2, 0.06, 0x8b867a, 0x6c685f);
  // walls closing the space beneath the roofs
  cuad([XI, 2.7, 0.3], [XI, 2.7, ZP], [XI, 4.2, ZP], [XI, 2.97, 0.3], 'liso', BLANCO);
  cuad([XM, 2.66, 0.3], [XM, 2.66, ZP], [XM, 4.2, ZP], [XM, 2.97, 0.3], 'liso', BLANCO2);
  cuad([XD, 2.66, 0.2], [XD, 2.66, 4.0], [XD, 3.3, 4.0], [XD, 2.8, 0.2], 'liso', BLANCO);
  cuad([XD, 2.66, 4.0], [XD, 2.66, ZP], [XD, 4.14, ZP], [XD, 3.3, 4.0], 'liso', BLANCO);
  // blue flashing where the two roofs meet the upper floor
  caja(XM - 0.1, XM + 0.12, 3.75, 4.32, 8.6, ZP, 'liso', FASCIA);

  // ---------- CLAY TILE EAVES ----------
  const tejas = (x0, x1, y0, z0, y1, z1, n) => {
    const d = (x1 - x0) / n, tonos = [0xb8694a, 0xa95c40, 0xc27a58, 0x9c5a44];
    inclinado(x0, x1, y0, z0, y1, z1, 'liso', 0x7a4532);
    cuad([x0, y0 - 0.02, z0], [x1, y0 - 0.02, z0], [x1, y0 - 0.02, 0.1], [x0, y0 - 0.02, 0.1], 'liso', 0x6b3f30);
    const seg = 5, R = d * 0.48, H = 0.1;
    for (let i = 0; i < n; i++) {
      const cx = x0 + (i + 0.5) * d;
      for (let f = 0; f < 2; f++) {
        const t0 = f * 0.5, t1 = t0 + 0.5;
        const za = z0 + (z1 - z0) * t0, zb = z0 + (z1 - z0) * t1;
        const ya = y0 + (y1 - y0) * t0 + f * 0.012, yb = y0 + (y1 - y0) * t1 + f * 0.012;
        const col = tonos[(i * 7 + f * 3 + (i % 3)) % 4];
        for (let k = 0; k < seg; k++) {
          const u = Math.PI * k / seg, v = Math.PI * (k + 1) / seg;
          const ax = cx - Math.cos(u) * R, bx = cx - Math.cos(v) * R;
          const ay = Math.sin(u) * H, by = Math.sin(v) * H;
          cuad([ax, ya + ay, za], [bx, ya + by, za], [bx, yb + by, zb], [ax, yb + ay, zb], 'liso', col);
          if (f === 0) {
            const q = 0.78;
            cuad([ax, ya + ay, za], [bx, ya + by, za],
              [cx - Math.cos(v) * R * q, ya + by * q - 0.004, za], [cx - Math.cos(u) * R * q, ya + ay * q - 0.004, za], 'liso', 0xcb8763);
          }
        }
        if (f === 0) pano('frente', cx - R * 0.6, cx + R * 0.6, ya, ya + H * 0.55, za + 0.04, 'liso', 0x4a2c22);
      }
    }
  };
  tejas(0.02, 4.58, 2.88, -0.32, 3.05, 0.5, 18);
  tejas(4.58, 9.2, 2.69, -0.3, 2.88, 0.5, 22);

  // ---------- UPPER FLOOR FACADE ----------
  caja(0.05, 5.2, 5.78, 6.08, 9.7, ZP + 0.12, 'liso', FASCIA);
  caja(0.05, 5.2, 6.08, 6.12, 9.66, ZP + 0.16, 'liso', 0x8b9aa8);
  caja(5.2, XD, 5.72, 6.0, 9.82, ZP + 0.12, 'liso', FASCIA);
  caja(5.2, XD, 6.0, 6.04, 9.78, ZP + 0.16, 'liso', 0x8b9aa8);

  const superior = [
    [1.1, 2.65, 4.42, 5.52, 4], [3.6, 4.75, 5.0, 5.55, 3],
    [5.35, 6.25, 4.85, 5.38, 2], [7.75, 8.7, 4.85, 5.36, 1]
  ];
  superior.forEach(([a, b, y0, y1, nx], i) => {
    ventana('frente', a, b, y0, y1, ZP, {vidrio: i === 0 ? 0x7f8a90 : VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: nx, ny: 1});
    caja(a - 0.06, b + 0.06, y0 - 0.06, y0, ZP - 0.1, ZP, 'liso', i === 1 ? FASCIA : BLANCO2);
    if (i < 3) {
      const n = Math.round((b - a) / 0.15);
      for (let k = 1; k < n; k++) {
        const x = a + (b - a) * k / n;
        caja(x - 0.007, x + 0.007, y0, y1, ZP - 0.075, ZP - 0.06, 'metal', i === 0 ? 0xd5d5d0 : 0x3a3c3e);
      }
      for (const t of [0.33, 0.67]) {
        const y = y0 + (y1 - y0) * t;
        caja(a, b, y - 0.007, y + 0.007, ZP - 0.08, ZP - 0.05, 'metal', i === 0 ? 0xd5d5d0 : 0x3a3c3e);
      }
    }
  });
  // downpipes
  caja(5.13, 5.22, 4.15, 5.8, ZP - 0.09, ZP, 'liso', 0xf0f0ec);
  caja(9.0, 9.08, 4.12, 5.74, ZP - 0.08, ZP, 'liso', 0xf0f0ec);

  // ---------- MAIN ROOF ----------
  corrugado(XI, XD, 5.98, ZP + 0.12, 5.93, 17.5, 0.35, 0.04, 0x85857f, GRIS);
  corrugado(2.7, XD, 5.93, 17.5, 5.92, 19.0, 0.35, 0.04, 0x85857f, GRIS);
  caja(XI, 0.22, 5.88, 6.06, ZP + 0.12, 17.5, 'liso', BLANCO2);
  caja(9.08, XD, 5.88, 6.03, ZP + 0.12, 19.0, 'liso', BLANCO2);
  caja(XI, 2.7, 5.84, 6.03, 17.4, 17.54, 'liso', BLANCO2);
  caja(2.7, XD, 5.84, 6.03, 18.9, 19.04, 'liso', BLANCO2);

  // water tank
  caja(1.15, 2.15, 5.9, 6.15, 12.4, 13.4, 'concreto', 0x9a978e);
  caja(1.2, 2.1, 6.15, 6.72, 12.55, 13.25, 'concreto', 0x8f8d86);
  caja(1.3, 2.0, 6.15, 6.72, 12.45, 13.35, 'concreto', 0x8f8d86);
  caja(1.25, 2.05, 6.72, 6.8, 12.5, 13.3, 'concreto', 0xa5a29a);

  // white chimney rising from the lean-to roof
  caja(8.5, 9.15, 3.5, 4.95, 7.6, 8.3, 'concreto', 0xe2e1dc);
  caja(8.46, 9.19, 4.95, 5.05, 7.56, 8.34, 'concreto', 0xbcbab4);
  pano('frente', 8.66, 8.99, 4.6, 4.84, 7.59, 'liso', 0x55534f);

  // ---------- REAR (inferred) ----------
  const op = {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1};
  ventana('fondo', 3.4, 5.0, 4.0, 5.2, 19.0, op);
  ventana('fondo', 6.6, 8.2, 4.0, 5.2, 19.0, op);
  ventana('fondo', 3.4, 5.4, 0.1, 2.3, 19.0, op);
  ventana('fondo', 6.6, 8.2, 1.0, 2.2, 19.0, op);
  ventana('fondo', 0.8, 1.9, 4.2, 5.2, 17.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(0.85, 1.75, 0, 2.15, 17.5, 17.55, 'metal', 0x6a6d6e);
}
