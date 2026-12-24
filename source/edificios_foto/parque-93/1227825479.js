export const medidas = { ancho: 20.1, fondo: 33.5, alto: 24 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const WOOD = 0x8f5434, WOOD2 = 0x6e3f29, BRICK = 0x65676a, DARK = 0x3b3e44, SLAT = 0x24262b;
  const FRAME = 0x17181a, GLASS = 0x9ba6a8, GREENS = [0x4f7a34, 0x3b6129, 0x6a9440, 0x2f5024];
  const win = { vidrio: GLASS, marco: FRAME, grosor: 0.08, saliente: 0.07 };
  const W = (n) => ({ ...win, nx: n, ny: 1 });

  // Closed outline with rounded corners; corners are [x, z, radius]
  function contorno(cs, seg) {
    const out = [], n = cs.length;
    for (let i = 0; i < n; i++) {
      const p = cs[i], a = cs[(i + n - 1) % n], b = cs[(i + 1) % n];
      const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
      const r = Math.min(p[2], la * 0.48, lb * 0.48);
      const s = [p[0] + (a[0] - p[0]) / la * r, p[1] + (a[1] - p[1]) / la * r];
      const e = [p[0] + (b[0] - p[0]) / lb * r, p[1] + (b[1] - p[1]) / lb * r];
      const m = r > 1 ? seg + 2 : seg;
      for (let k = 0; k <= m; k++) {
        const t = k / m, u = 1 - t;
        // blend of quadratic curve, pulled slightly to the corner to look circular
        const w = 1.41, d = u * u * w + 2 * u * t + t * t * w;
        out.push([(u * u * w * s[0] + 2 * u * t * p[0] + t * t * w * e[0]) / d,
                  (u * u * w * s[1] + 2 * u * t * p[1] + t * t * w * e[1]) / d]);
      }
    }
    return out;
  }

  // Solid slab / planter band with a slatted fascia
  function banda(pts, cx, cz, y0, y1, color, topColor, botColor) {
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'liso', color);
    }
    for (let i = 0; i < n; i += 2) {
      const a = pts[i], b = pts[(i + 1) % n];
      const c = i + 1 < n ? pts[(i + 2) % n] : [(b[0] + cx) / 2, (b[1] + cz) / 2];
      cuad([cx, y1, cz], [a[0], y1, a[1]], [b[0], y1, b[1]], [c[0], y1, c[1]], 'liso', topColor);
      cuad([cx, y0, cz], [a[0], y0, a[1]], [b[0], y0, b[1]], [c[0], y0, c[1]], 'liso', botColor);
    }
  }

  // Walk along an outline calling fn(x, z, nx, nz, tx, tz, index)
  function recorrer(pts, pasoFrente, pasoLado, zFrente, zMax, fn) {
    let next = 0.1, idx = 0;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (L < 1e-6) continue;
      const tx = (b[0] - a[0]) / L, tz = (b[1] - a[1]) / L;
      let s = next;
      while (s < L) {
        const x = a[0] + tx * s, z = a[1] + tz * s;
        if (z < zMax) fn(x, z, tz, -tx, tx, tz, idx);
        idx++;
        s += z < zFrente ? pasoFrente : pasoLado;
      }
      next = s - L;
    }
  }

  function lamas(pts, y0, y1, pf, pl, zf, zMax) {
    recorrer(pts, pf, pl, zf, zMax, (x, z, nx, nz, tx, tz) => {
      const X = x + nx * 0.012, Z = z + nz * 0.012, h = 0.018;
      cuad([X - tx * h, y0, Z - tz * h], [X + tx * h, y0, Z + tz * h],
           [X + tx * h, y1, Z + tz * h], [X - tx * h, y1, Z - tz * h], 'liso', SLAT);
    });
  }

  function plantas(pts, y, pf, pl, zf, zMax, seed) {
    recorrer(pts, pf, pl, zf, zMax, (x, z, nx, nz, tx, tz, i) => {
      for (let q = 0; q < 2; q++) {
        const r = Math.abs(Math.sin(i * 12.99 + seed * 7.3 + q * 4.1));
        const r2 = Math.sin(i * 5.17 + seed * 3.1 + q * 2.3);
        const bx = x - nx * 0.18, bz = z - nz * 0.18;
        const o = q ? 0.35 + r * 0.3 : 0.05 + r * 0.2;
        const up = q ? 0.08 + r * 0.22 : 0.3 + r * 0.35;
        const sx = tx * r2 * 0.3, sz = tz * r2 * 0.3;
        const w = 0.17 + r * 0.12;
        const ex = bx + nx * o + sx, ez = bz + nz * o + sz;
        const mx = (bx + ex) / 2, mz = (bz + ez) / 2, my = y - 0.02 + up / 2;
        cuad([bx, y - 0.02, bz], [mx - tx * w, my, mz - tz * w], [ex, y - 0.02 + up, ez],
             [mx + tx * w, my, mz + tz * w], 'liso', GREENS[(i + q + seed) % 4]);
      }
    });
  }

  // ---------- Heights ----------
  const PASO = 3.1, BH = 0.9;
  const bot = (k) => 3.5 + PASO * k;
  const top = (k) => bot(k) + BH;

  // ---------- Ground floor ----------
  caja(4.5, 16.7, 0, 3.52, 3.2, 23.9, 'ladrillo', BRICK);
  caja(4.5, 12.2, 0, 3.52, 1.1, 3.2, 'ladrillo', BRICK);
  ventana('frente', 5.2, 7.4, 0.5, 3.0, 1.1, W(2));
  ventana('frente', 7.9, 10.4, 0.5, 3.0, 1.1, W(2));
  // vertical BIOPHI lettering on the brick pier beside the entrance
  const letras = 'BIOPHI';
  for (let i = 0; i < 6; i++) {
    aviso('frente', 11.2, 11.7, 2.75 - i * 0.44, 3.17 - i * 0.44, 1.07, letras[i], { fondo: BRICK, tinta: 0x141414 });
  }
  // recessed timber entrance
  pano('frente', 12.2, 16.2, 0, 3.5, 3.17, 'liso', WOOD2);
  for (let i = 1; i < 14; i++) pano('frente', 12.2 + i * 0.285, 12.22 + i * 0.285, 0, 3.5, 3.155, 'liso', 0x4a2a1c);
  ventana('frente', 12.4, 14.0, 0.05, 2.7, 3.14, { ...W(2), vidrio: 0x3c4548 });
  ventana('frente', 15.0, 16.05, 0.05, 2.7, 3.14, { ...W(1), vidrio: 0x3c4548 });
  pano('der', 1.1, 3.2, 0, 3.5, 12.215, 'liso', WOOD2);
  caja(12.2, 16.2, 0, 0.08, 1.1, 3.2, 'concreto', 0x8b8a86);
  caja(16.2, 17.7, 0, 3.55, 0.9, 3.3, 'ladrillo', BRICK);

  // low wing on the right, with terrace
  caja(16.7, 19.95, 0, 3.6, 1.6, 24, 'ladrillo', BRICK);
  caja(16.4, 19.95, 0, 3.6, 24, 33.2, 'ladrillo', BRICK);
  techo(17.7, 19.9, 1.65, 33.1, 3.61, 'concreto', 0x85827b);
  ventana('frente', 18.0, 19.6, 0.1, 2.6, 1.6, { ...W(2), vidrio: 0x3c4548 });
  baranda('frente', 17.7, 19.9, 3.6, 1.68, { alto: 1.0, color: FRAME, vidrio: 0x7d888b });
  baranda('der', 1.68, 24, 3.6, 19.87, { alto: 1.0, color: FRAME, vidrio: 0x7d888b });
  ventana('fondo', 17, 19.4, 0.8, 2.8, 33.2, W(2));

  // garage wing on the left, with terrace
  caja(0.05, 4.5, 0, 3.9, 4, 24.2, 'ladrillo', BRICK);
  techo(0.35, 4.5, 4.05, 24.1, 3.91, 'concreto', 0x85827b);
  caja(0.05, 0.35, 0, 5.3, 1, 13, 'ladrillo', 0x55575a);
  pano('frente', 0.45, 4.4, 0, 2.85, 3.97, 'liso', WOOD);
  for (let i = 0; i < 20; i++) {
    const x = 0.5 + i * 0.2;
    pano('frente', x, x + 0.02, 0, 2.85, 3.955, 'liso', 0x4d2b1b);
    if (i % 3 === 1) pano('frente', x + 0.02, x + 0.2, 0, 2.85, 3.96, 'liso', 0x7b4429);
  }
  pano('frente', 0.45, 4.4, 1.98, 2.01, 3.945, 'liso', 0x4d2b1b);
  baranda('frente', 0.35, 4.5, 3.9, 4.08, { alto: 1.0, color: FRAME, vidrio: 0x7d888b });
  ventana('fondo', 1, 3.6, 0.9, 2.8, 24.2, W(2));

  // ---------- Tower ----------
  caja(4.5, 16.7, 3.5, 19.05, 0.95, 23.5, 'ladrillo', BRICK);

  const planta = contorno([
    [3.6, 0.05, 1.3], [17.6, 0.05, 1.3],
    [17.6, 7.1, 0.5], [17.0, 7.9, 0.4], [17.0, 13.2, 0.4], [17.6, 14.0, 0.5],
    [17.6, 24.3, 1.2], [3.6, 24.3, 1.2],
    [3.6, 15.0, 0.5], [4.15, 14.2, 0.4], [4.15, 8.8, 0.4], [3.6, 8.0, 0.5]
  ], 4);

  for (let k = 0; k <= 5; k++) {
    banda(planta, 10.6, 12, bot(k), top(k), k === 5 ? 0x4b4f56 : DARK,
          k === 5 ? 0x77756f : 0x34352f, k === 0 ? 0xc9c6be : WOOD2);
    // side spacing slightly wider than the front to stay inside the call budget
    lamas(planta, bot(k), top(k), 0.35, 1.0, 1.4, 23.2);
    plantas(planta, top(k), 0.38, 0.95, 1.4, 23.2, k);
  }

  for (let k = 0; k < 5; k++) {
    const y0 = top(k), y1 = bot(k + 1), a = y0 - 0.03, b = y1 + 0.03;

    // main facade: deep timber fins and recessed windows
    const fins = [[4.2, 4.62], [7.2, 7.6], [10.6, 11.05], [13.5, 13.95], [16.3, 16.78]];
    for (const f of fins) caja(f[0], f[1], a, b, 0.32, 1.0, 'liso', WOOD);
    ventana('frente', 4.68, 7.17, y0, y1, 0.95, W(2));
    ventana('frente', 7.64, 10.57, y0, y1, 0.95, W(2));
    pano('frente', 11.05, 11.55, y0, y1, 0.93, 'ladrillo', 0x45474a);
    ventana('frente', 11.55, 13.46, y0, y1, 0.95, W(1));
    ventana('frente', 13.99, 16.27, y0, y1, 0.95, W(2));

    // right side
    const finD = [[1.15, 1.75, 0.6], [4.65, 5.1, 0.6], [7.05, 7.5, 0.35], [10.4, 10.85, 0.24],
                  [12.8, 13.2, 0.24], [18.7, 19.1, 0.6], [22.6, 23.2, 0.6]];
    for (const f of finD) caja(16.65, 16.7 + f[2], a, b, f[0], f[1], 'liso', WOOD);
    ventana('der', 1.8, 4.6, y0, y1, 16.7, W(2));
    ventana('der', 5.15, 7.0, y0, y1, 16.7, W(2));
    ventana('der', 7.55, 10.35, y0, y1, 16.7, W(2));
    ventana('der', 10.9, 12.75, y0, y1, 16.7, W(2));
    caja(16.65, 16.95, a, b, 13.2, 15.7, 'ladrillo', 0x7a7c7e);
    ventana('der', 15.8, 18.65, y0, y1, 16.7, W(2));
    ventana('der', 19.15, 22.55, y0, y1, 16.7, W(3));

    // left side
    const finI = [[1.15, 1.75, 0.6], [4.6, 5.05, 0.6], [7.6, 8.05, 0.5], [14.9, 15.35, 0.5],
                  [18.8, 19.2, 0.6], [22.6, 23.2, 0.6]];
    for (const f of finI) caja(4.5 - f[2], 4.55, a, b, f[0], f[1], 'liso', WOOD);
    ventana('izq', 1.8, 4.55, y0, y1, 4.5, W(2));
    ventana('izq', 5.1, 7.55, y0, y1, 4.5, W(2));
    ventana('izq', 9.4, 11.2, y0, y1, 4.5, W(2));
    ventana('izq', 15.4, 18.75, y0, y1, 4.5, W(2));
    ventana('izq', 19.25, 22.55, y0, y1, 4.5, W(2));

    // back
    rejilla(4.7, 16.5, y0, y1, 4, 1, (c0, c1, d0, d1) => {
      ventana('fondo', c0 + 0.25, c1 - 0.25, d0, d1, 23.5, W(2));
    });
    for (let i = 0; i <= 4; i++) {
      const x = 4.7 + i * 2.95;
      caja(x - 0.2, x + 0.2, a, b, 23.45, 24.0, 'liso', WOOD);
    }
  }

  // ---------- Set-back penthouse: two volumes ----------
  const p0 = top(5), p1 = 21.95, p2 = 22.6;
  caja(7.9, 16.3, p0 - 0.05, p1 + 0.02, 3.0, 9.3, 'ladrillo', BRICK);
  caja(8.5, 15.6, p0 - 0.05, p1 + 0.3, 9.3, 10.9, 'ladrillo', BRICK);
  caja(6.4, 16.2, p0 - 0.05, p1 + 0.02, 10.9, 22, 'ladrillo', 0x74777a);

  const atico1 = contorno([[7.4, 2.4, 0.9], [16.9, 2.4, 0.9], [16.9, 9.8, 0.8], [7.4, 9.8, 0.8]], 4);
  const atico2 = contorno([[5.9, 10.5, 0.8], [16.8, 10.5, 0.8], [16.8, 22.5, 0.8], [5.9, 22.5, 0.8]], 4);
  banda(atico1, 12.1, 6.1, p1, p2, 0x4b4f56, 0x8a8984, WOOD2);
  banda(atico2, 11.3, 16.5, p1, p2, 0x4b4f56, 0x8a8984, WOOD2);
  lamas(atico1, p1, p2, 0.4, 0.8, 3.3, 9.7);
  lamas(atico2, p1, p2, 0.8, 0.8, 11, 22.3);

  ventana('frente', 8.1, 12.0, p0, p1, 3.0, W(3));
  ventana('frente', 12.2, 16.1, p0, p1, 3.0, W(3));
  ventana('der', 3.2, 9.1, p0, p1, 16.3, W(4));
  ventana('izq', 3.4, 8.9, p0, p1, 7.9, W(4));
  ventana('der', 12.4, 15.6, p0, p1, 16.2, W(3));
  ventana('der', 17.6, 21.0, p0, p1, 16.2, W(3));
  ventana('izq', 12.4, 15.6, p0, p1, 6.4, W(3));
  ventana('izq', 17.6, 21.0, p0, p1, 6.4, W(3));
  ventana('fondo', 7.2, 11.0, p0, p1, 22, W(3));
  ventana('fondo', 11.8, 15.6, p0, p1, 22, W(3));

  // roof equipment
  caja(14.9, 15.6, p2 - 0.05, 23.85, 14.2, 14.9, 'ladrillo', 0x74777a);
  caja(14.8, 15.7, 23.85, 24, 14.1, 15.0, 'concreto', 0x55585c);
  caja(8.6, 11.2, p2 - 0.05, 23.7, 15.5, 18.6, 'concreto', 0x77797a);
  caja(12.2, 13.4, p2 - 0.05, 22.85, 17, 18.2, 'metal', 0x9a9c9d);
}
