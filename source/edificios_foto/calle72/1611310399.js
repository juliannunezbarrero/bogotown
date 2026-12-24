export const medidas = { ancho: 19.9, fondo: 36.9, alto: 9.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xe3ddcd, MARRON = 0x583f33, MADERA = 0x49352b, VID = 0x4b4038;
  const TEJA = 0x9a6a50, TEJA2 = 0x7d5442, LAD = 0x96594a, PIEDRA = 0xa58b68, HIERRO = 0x2b2523;
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

  // clay tile slope: eave edge a-b, upper edge d-c, with raised rows of tiles
  function tejado(a, b, c, d, n) {
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n, tm = (i + 0.5) / n;
      const e0 = lerp(a, b, t0), e1 = lerp(a, b, t1), em = lerp(a, b, tm);
      const r0 = lerp(d, c, t0), r1 = lerp(d, c, t1), rm = lerp(d, c, tm);
      em[1] += 0.08; rm[1] += 0.05;
      cuad(e0, em, rm, r0, 'liso', i % 3 === 0 ? 0xa87860 : TEJA);
      cuad(em, e1, r1, rm, 'liso', i % 4 === 1 ? 0x6e4a3c : TEJA2);
    }
  }
  function tri(a, b, c, mat, col) { cuad(a, lerp(a, b, 0.5), b, c, mat, col); }

  // oblique walls, p and q are [x, z]
  function paredObl(p, q, y0, y1, col, off) {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L * off, nz = -dx / L * off;
    cuad([p[0] + nx, y0, p[1] + nz], [q[0] + nx, y0, q[1] + nz],
         [q[0] + nx, y1, q[1] + nz], [p[0] + nx, y1, p[1] + nz], 'liso', col);
  }
  function ventObl(p, q, t0, t1, y0, y1, nx, ny) {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, ox = uz, oz = -ux;
    const quad = (s0, s1, h0, h1, off, mat, col) => {
      const P = (s, h) => [p[0] + ux * s + ox * off, h, p[1] + uz * s + oz * off];
      cuad(P(s0, h0), P(s1, h0), P(s1, h1), P(s0, h1), mat, col);
    };
    const s0 = L * t0, s1 = L * t1, g = 0.11;
    quad(s0, s1, y0, y1, 0.03, 'liso', MARRON);
    quad(s0 + g, s1 - g, y0 + g, y1 - g, 0.05, 'vidrio', VID);
    for (let i = 1; i < nx; i++) {
      const s = s0 + g + (s1 - s0 - 2 * g) * i / nx;
      quad(s - 0.03, s + 0.03, y0 + g, y1 - g, 0.07, 'liso', MADERA);
    }
    for (let j = 1; j < ny; j++) {
      const h = y0 + g + (y1 - y0 - 2 * g) * j / ny;
      quad(s0 + g, s1 - g, h - 0.02, h + 0.02, 0.07, 'liso', MADERA);
    }
  }
  // front-facing window or door with a round head
  function arco(cx, r, y0, ys, p, mat, col) {
    const capa = (R, yb, off, m, c) => {
      const n = 12;
      for (let i = 0; i < n; i++) {
        const a0 = Math.PI * (1 - i / n), a1 = Math.PI * (1 - (i + 1) / n);
        const x0 = cx + R * Math.cos(a0), x1 = cx + R * Math.cos(a1);
        cuad([x0, yb, p - off], [x1, yb, p - off],
             [x1, ys + R * Math.sin(a1), p - off], [x0, ys + R * Math.sin(a0), p - off], m, c);
      }
    };
    capa(r + 0.13, y0 - 0.1, 0.03, 'liso', MARRON);
    capa(r, y0, 0.05, mat, col);
    for (let k = -1; k <= 1; k++) {
      const x = cx + k * r * 0.5, h = ys + Math.sqrt(r * r - (x - cx) * (x - cx)) - 0.02;
      caja(x - 0.025, x + 0.025, y0, h, p - 0.08, p, 'liso', MADERA);
    }
    caja(cx - r, cx + r, ys - 0.03, ys + 0.03, p - 0.08, p, 'liso', MADERA);
    caja(cx - r, cx + r, (y0 + ys) / 2 - 0.025, (y0 + ys) / 2 + 0.025, p - 0.08, p, 'liso', MADERA);
  }
  function vent(cara, a0, a1, y0, y1, p, nx, ny) {
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VID, marco: MARRON, grosor: 0.11, saliente: 0.08, nx, ny });
  }

  // ---------- Plot: garden and driveway ----------
  caja(0.35, 4.6, 0, 0.07, 2.1, 18, 'concreto', 0x8d857a);
  caja(4.6, 19.7, 0, 0.09, 2.1, 9, 'liso', 0x5d7438);
  caja(11.5, 13.1, 0, 0.13, 2.4, 6, 'concreto', 0xa39a8c);

  // ---------- Main house ----------
  const F = 7;
  caja(4.6, 13.6, 0, 6.3, F, 18, 'liso', CREMA);
  caja(13.6, 16.2, 0, 6.3, 7.7, 18, 'liso', CREMA);
  const R1 = [13.6, F], R2 = [16.2, 7.7];
  paredObl(R1, R2, 0, 6.3, CREMA, 0);
  paredObl(R1, R2, 3.45, 3.72, MARRON, 0.04);
  paredObl(R1, R2, 6.0, 6.3, MADERA, 0.04);

  // Chamfered two-storey bay at the left corner
  const B1 = [4.6, F], B2 = [5.6, 6.1], B3 = [7.4, 6.1], B4 = [8.3, F];
  const bay = [[B1, B2], [B2, B3], [B3, B4]];
  bay.forEach(([p, q], i) => {
    paredObl(p, q, 0, 6.3, CREMA, 0);
    paredObl(p, q, 3.45, 3.72, MARRON, 0.05);
    paredObl(p, q, 3.72, 3.8, 0xc9c0ae, 0.03);
    paredObl(p, q, 5.95, 6.3, MADERA, 0.04);
    ventObl(p, q, i === 1 ? 0.08 : 0.13, i === 1 ? 0.92 : 0.87, 4.15, 5.55, 2, 4);
    if (i !== 1) ventObl(p, q, 0.13, 0.87, 1.1, 2.55, 2, 4);
  });
  arco(6.5, 0.68, 1.0, 2.15, 6.1, 'vidrio', VID);

  // Storey band and dark timber under the eaves
  caja(8.3, 13.6, 3.45, 3.72, F - 0.07, F, 'liso', MARRON);
  caja(4.53, 4.6, 3.45, 3.72, F, 18, 'liso', MARRON);
  caja(8.3, 13.6, 6.0, 6.25, F - 0.05, F, 'liso', MADERA);
  caja(4.55, 4.6, 6.0, 6.25, F, 18, 'liso', MADERA);
  // Downpipes
  caja(4.5, 4.6, 0, 6.25, 7.05, 7.15, 'metal', MARRON);
  caja(13.5, 13.58, 3.7, 6.25, F - 0.08, F, 'metal', 0xb9b09f);

  // Upper floor windows with sills
  vent('frente', 8.9, 11.3, 4.15, 5.45, F, 4, 4);
  vent('frente', 11.9, 13.2, 4.15, 5.45, F, 2, 4);
  caja(8.8, 11.4, 4.05, 4.15, F - 0.13, F, 'liso', MARRON);
  caja(11.8, 13.3, 4.05, 4.15, F - 0.13, F, 'liso', MARRON);
  ventObl(R1, R2, 0.17, 0.73, 4.15, 5.45, 2, 4);

  // Ground floor windows
  vent('frente', 8.75, 10.65, 1.05, 2.5, F, 4, 4);
  caja(8.65, 10.75, 0.95, 1.05, F - 0.13, F, 'liso', MARRON);
  arco(14.95, 0.6, 1.0, 2.0, 7.25, 'vidrio', VID);
  caja(14.2, 15.7, 0.8, 0.92, 7.2, 7.75, 'liso', MARRON);

  // Left side
  [[8.3, 9.3, 2], [11, 12.4, 3], [14.4, 15.8, 3]].forEach(([a, b, n]) => {
    vent('izq', a, b, 4.15, 5.45, 4.6, n, 4);
    vent('izq', a, b, 1.1, 2.5, 4.6, n, 4);
  });
  // Right side above the low wing
  vent('der', 10.4, 11.6, 5.0, 5.8, 16.2, 2, 2);
  vent('der', 14, 15.2, 5.0, 5.8, 16.2, 2, 2);

  // ---------- Entrance porch ----------
  caja(10.8, 13.8, 0, 0.28, 5.3, F, 'concreto', 0xb0a797);
  caja(11.2, 13.4, 0, 0.15, 4.95, 5.3, 'concreto', 0xa39a8c);
  [11.0, 13.6].forEach(x => {
    caja(x - 0.13, x + 0.13, 0.28, 2.5, 5.45, 5.71, 'liso', CREMA);
    caja(x - 0.19, x + 0.19, 0.28, 0.48, 5.39, 5.77, 'liso', 0xcfc6b4);
    caja(x - 0.19, x + 0.19, 2.35, 2.5, 5.39, 5.77, 'liso', 0xcfc6b4);
    caja(x - 0.12, x + 0.12, 2.5, 2.75, 5.71, F, 'liso', CREMA);
  });
  caja(10.8, 13.8, 2.5, 2.75, 5.42, 5.72, 'liso', CREMA);
  tri([10.75, 2.75, 5.45], [13.85, 2.75, 5.45], [12.3, 3.5, 5.45], 'liso', CREMA);
  tejado([10.4, 2.68, 5.1], [10.4, 2.68, F], [12.3, 3.62, F], [12.3, 3.62, 5.1], 9);
  tejado([14.2, 2.68, 5.1], [14.2, 2.68, F], [12.3, 3.62, F], [12.3, 3.62, 5.1], 9);
  cuad([10.4, 2.54, 5.1], [12.3, 3.48, 5.1], [12.3, 3.64, 5.1], [10.4, 2.7, 5.1], 'liso', MADERA);
  cuad([14.2, 2.54, 5.1], [12.3, 3.48, 5.1], [12.3, 3.64, 5.1], [14.2, 2.7, 5.1], 'liso', MADERA);
  arco(12.3, 0.62, 0.3, 1.85, F, 'liso', 0x35241c);
  // Wall lanterns
  [10.85, 13.42].forEach(x => {
    caja(x - 0.08, x + 0.08, 1.85, 2.15, F - 0.2, F, 'metal', HIERRO);
  });

  // ---------- Main tiled roof ----------
  const ye = 6.38, yr = 7.9, X0 = 4.0, X1 = 16.8, Z0 = 6.4, Z1 = 18.6;
  caja(X0, X1, 6.2, ye, Z0, Z1, 'liso', MADERA);
  const e1 = [X0, ye, Z0], e2 = [X1, ye, Z0], e3 = [X1, ye, Z1], e4 = [X0, ye, Z1];
  const r1 = [8, yr, 10.8], r2 = [13.5, yr, 10.8], r3 = [13.5, yr, 14.2], r4 = [8, yr, 14.2];
  tejado(e1, e2, r2, r1, 44);
  tejado(e2, e3, r3, r2, 36);
  tejado(e3, e4, r4, r3, 30);
  tejado(e4, e1, r1, r4, 36);
  techo(8, 13.5, 10.8, 14.2, yr, 'liso', TEJA);

  // Bay roof
  const E = [[4.35, 6.4], [5.35, 5.5], [7.65, 5.5], [8.65, 6.4]];
  const pe = (i, y) => [E[i][0], y, E[i][1]];
  cuad(pe(0, 6.2), pe(1, 6.2), pe(2, 6.2), pe(3, 6.2), 'liso', MADERA);
  for (let i = 0; i < 3; i++) {
    cuad(pe(i, 6.2), pe(i + 1, 6.2), pe(i + 1, 6.4), pe(i, 6.4), 'liso', MADERA);
    tejado(pe(i, 6.4), pe(i + 1, 6.4), [6.53 + i * 0.03, 7.38, 9], [6.47 + i * 0.03, 7.38, 9], i === 1 ? 11 : 7);
  }

  // ---------- Roof lookout tower ----------
  caja(9.5, 12.7, 6.4, 8.5, 11, 14, 'liso', CREMA);
  for (let i = 0; i < 4; i++) {
    const a = 9.72 + i * 0.73;
    vent('frente', a, a + 0.55, 7.98, 8.38, 11, 1, 1);
    vent('fondo', a, a + 0.55, 7.98, 8.38, 14, 1, 1);
  }
  for (let i = 0; i < 3; i++) {
    const a = 11.3 + i * 0.85;
    vent('izq', a, a + 0.6, 7.98, 8.38, 9.5, 1, 1);
    vent('der', a, a + 0.6, 7.98, 8.38, 12.7, 1, 1);
  }
  caja(8.8, 13.4, 8.45, 8.6, 10.3, 14.7, 'liso', MADERA);
  const t1 = [8.8, 8.6, 10.3], t2 = [13.4, 8.6, 10.3], t3 = [13.4, 8.6, 14.7], t4 = [8.8, 8.6, 14.7];
  const c1 = [10.95, 9.75, 12.45], c2 = [11.25, 9.75, 12.45], c3 = [11.25, 9.75, 12.55], c4 = [10.95, 9.75, 12.55];
  tejado(t1, t2, c2, c1, 17);
  tejado(t2, t3, c3, c2, 16);
  tejado(t3, t4, c4, c3, 17);
  tejado(t4, t1, c1, c4, 16);
  caja(10.92, 11.28, 9.65, 9.85, 12.42, 12.58, 'liso', TEJA2);

  // ---------- Lower right wing ----------
  caja(16.2, 19.6, 0, 4.7, 8.5, 18, 'liso', CREMA);
  caja(16.2, 19.6, 3.45, 3.72, 8.43, 8.5, 'liso', MARRON);
  caja(16.2, 19.7, 4.58, 4.7, 8.15, 9, 'liso', MADERA);
  tejado([16.2, 4.7, 8.15], [19.7, 4.7, 8.15], [19.7, 5.05, 9], [16.2, 5.05, 9], 13);
  pano('fondo', 16.2, 19.7, 4.7, 5.05, 9, 'liso', CREMA);
  arco(17.6, 0.55, 1.0, 1.95, 8.5, 'vidrio', VID);
  vent('frente', 16.55, 17.1, 2.75, 3.25, 8.5, 1, 2);
  vent('frente', 18.6, 19.2, 1.1, 2.4, 8.5, 1, 4);

  // ---------- Rear brick annexe ----------
  caja(0.45, 19.6, 0, 5.2, 18, 30, 'ladrillo', LAD);
  caja(0.42, 4.6, 5.2, 5.38, 17.94, 18.3, 'concreto', 0x7c706a);
  caja(0.42, 0.7, 5.2, 5.38, 18.3, 30, 'concreto', 0x7c706a);
  caja(19.35, 19.62, 5.2, 5.38, 18, 30, 'concreto', 0x7c706a);
  caja(0.42, 19.62, 5.2, 5.38, 29.75, 30.03, 'concreto', 0x7c706a);
  techo(0.7, 19.35, 18.3, 29.75, 5.22, 'concreto', 0x8c857c);
  ventana('frente', 1.6, 3.1, 3.5, 4.7, 18, { vidrio: 0x59636a, marco: 0x3a3431, nx: 2, ny: 1 });
  ventana('frente', 1.2, 2.8, 1.0, 2.2, 18, { vidrio: 0x353a3e, marco: 0x3a3431, nx: 2, ny: 1 });
  caja(3.35, 4.25, 0, 2.15, 17.95, 18, 'liso', MADERA);
  rejilla(1, 19, 3.4, 4.7, 6, 1, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0, y1, 30, { vidrio: 0x59636a, marco: 0x3a3431, nx: 2, ny: 1 });
  }, { margenX: 0.7, margenY: 0 });
  caja(0.45, 19.6, 0, 2.9, 30, 36.6, 'liso', 0xcfc7b7);
  techo(0.45, 19.6, 30, 36.6, 2.92, 'concreto', 0x8c857c);
  rejilla(1, 19, 1.0, 2.2, 5, 1, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0, y1, 36.6, { vidrio: 0x59636a, marco: 0x3a3431, nx: 2, ny: 1 });
  }, { margenX: 0.9, margenY: 0 });

  // ---------- Street boundary: pillars, stone wall, wrought iron ----------
  const ZF = 2.15;
  const pil = [0.4, 4.9, 7.3, 9.7, 12.1, 14.5, 19.05];
  pil.forEach(x => {
    caja(x, x + 0.5, 0, 2.3, ZF, ZF + 0.5, 'concreto', 0xd2cabb);
    caja(x - 0.05, x + 0.55, 2.3, 2.38, ZF - 0.05, ZF + 0.55, 'liso', TEJA2);
    tejado([x - 0.08, 2.38, ZF - 0.08], [x + 0.58, 2.38, ZF - 0.08],
           [x + 0.58, 2.62, ZF + 0.25], [x - 0.08, 2.62, ZF + 0.25], 3);
    tejado([x - 0.08, 2.38, ZF + 0.58], [x + 0.58, 2.38, ZF + 0.58],
           [x + 0.58, 2.62, ZF + 0.25], [x - 0.08, 2.62, ZF + 0.25], 3);
  });
  for (let i = 1; i < 5; i++) {
    const a = pil[i] + 0.5, b = pil[i + 1];
    caja(a, b, 0, 0.6, ZF + 0.08, ZF + 0.42, 'concreto', PIEDRA);
    caja(a, b, 0.6, 0.85, ZF + 0.05, ZF + 0.45, 'concreto', 0xcac2b3);
    baranda('frente', a, b, 0.85, ZF + 0.25, { alto: 1.2, color: HIERRO, cada: 0.2 });
  }
  // Gates with iron scrollwork
  function porton(a, b) {
    baranda('frente', a, b, 0.07, ZF + 0.25, { alto: 1.95, color: HIERRO, cada: 0.3 });
    const m = (a + b) / 2, z = ZF + 0.24;
    caja(m - 0.05, m + 0.05, 0, 2.2, z - 0.03, z + 0.05, 'metal', HIERRO);
    caja(a, b, 1.0, 1.05, z - 0.02, z + 0.03, 'metal', HIERRO);
    const n = 6, w = (b - a) / n, r = 0.27;
    for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) {
      const cx = a + w * (i + 0.5), cy = 0.55 + j * 0.95;
      for (let k = 0; k < 10; k++) {
        const u = k * Math.PI / 5, v = (k + 1) * Math.PI / 5;
        const P = (R, t) => [cx + R * Math.cos(t), cy + R * Math.sin(t), z];
        cuad(P(r, u), P(r, v), P(r + 0.035, v), P(r + 0.035, u), 'metal', HIERRO);
      }
    }
  }
  porton(0.9, 4.9);
  porton(15.0, 19.05);
  // Brick side wall on the right boundary, garden wall on the left
  caja(19.4, 19.65, 0, 2.3, ZF + 0.5, 8.6, 'ladrillo', 0xa8694c);
  caja(0.42, 0.65, 0, 2.3, ZF + 0.5, 18, 'ladrillo', 0xa06a50);
}
