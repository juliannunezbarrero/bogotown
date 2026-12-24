export const medidas = { ancho: 9.4, fondo: 29.4, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 4.6;
  const VERDE = 0x9aaa98, GRIS = 0x9b9d98, CREMA = 0xc4bda8, ROJO = 0x8c3b31;
  const ZINC = 0x7d7f7d, LADR = 0x8a4a38;

  // ---------- Low front volumes, stepped along the lot outline ----------
  caja(0.4, 2.7, 0, H, 0.9, 5.0, 'concreto', GRIS);
  caja(0.4, 5.7, 0, H, 5.0, 8.8, 'concreto', GRIS);
  caja(0.4, 9.4, 0, H, 8.8, 9.9, 'concreto', GRIS);
  caja(4.2, 9.4, 0, H, 9.9, 17.0, 'concreto', GRIS);
  // oblique front wedge
  cuad([0.4, 0, 0.9], [2.7, 0, 0], [2.7, H, 0], [0.4, H, 0.9], 'concreto', VERDE);
  pano('der', 0, 0.9, 0, H, 2.7, 'concreto', VERDE);
  cuad([0.4, H, 0.9], [1.55, H, 0.45], [2.7, H, 0], [2.7, H, 0.9], 'concreto', ZINC);

  // ---------- Painted street walls ----------
  function muro(ax, az, bx, bz, semilla) {
    const dx = bx - ax, dz = bz - az, L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz, nz = -ux;
    const P = (s, y, o) => [ax + ux * s + nx * o, y, az + uz * s + nz * o];
    const Q = (s0, y0, s1, y1, s2, y2, s3, y3, o, c) =>
      cuad(P(s0, y0, o), P(s1, y1, o), P(s2, y2, o), P(s3, y3, o), 'liso', c);
    const R = (s0, s1, y0, y1, o, c) => Q(s0, y0, s1, y0, s1, y1, s0, y1, o, c);
    // background and magenta base strip
    R(0, L, 0, H, 0.015, VERDE);
    R(0, L, 0, 1.45, 0.025, 0x6f3150);
    R(0, L, 1.4, 1.52, 0.03, 0x4b2a40);
    // soft vertical tone patches
    const n = Math.max(2, Math.round(L / 0.9));
    for (let i = 0; i < n; i++) {
      const s0 = i * L / n, s1 = (i + 1) * L / n;
      const c = [0x8a9f90, 0xa9b5a2, 0x7f9588][(i + semilla) % 3];
      Q(s0, 1.52, s1, 1.52, s1, 3.3 + ((i + semilla) % 3) * 0.4, s0, 2.8 + (i % 2) * 0.6, 0.025, c);
    }
    // leaf clusters
    const m = Math.max(2, Math.round(L / 1.15));
    for (let i = 0; i < m; i++) {
      for (let j = 0; j < 2; j++) {
        const cs = (i + 0.5) * L / m, cy = 2.3 + j * 1.35 + ((i + semilla) % 2) * 0.22;
        const r = Math.min(0.55, L / m * 0.48);
        for (let k = 0; k < 6; k++) {
          const a = k * Math.PI / 3 + 0.3 * (i + j + semilla);
          const ca = Math.cos(a), sa = Math.sin(a), w = r * 0.2;
          Q(cs, cy,
            cs + ca * r * 0.5 - sa * w, cy + sa * r * 0.5 + ca * w,
            cs + ca * r, cy + sa * r,
            cs + ca * r * 0.5 + sa * w, cy + sa * r * 0.5 - ca * w,
            0.035, k % 2 ? 0x53705f : 0xbcc8b2);
        }
      }
    }
    // sweeping ochre ribbon
    const N = 12;
    const f = t => 3.7 - 1.7 * t * t + 0.3 * Math.sin(t * 7 + semilla);
    for (let i = 0; i < N; i++) {
      const t0 = i / N, t1 = (i + 1) / N;
      Q(t0 * L, f(t0) - 0.14, t1 * L, f(t1) - 0.14,
        t1 * L, f(t1) + 0.14, t0 * L, f(t0) + 0.14, 0.045, 0xc79a48);
    }
    // pale graffiti strokes on the base
    const g = Math.max(3, Math.round(L / 0.5));
    for (let i = 0; i < g; i++) {
      const s = (i + 0.2) * L / g, w = L / g * 0.6, up = i % 2;
      Q(s, up ? 0.4 : 1.1, s + w * 0.35, up ? 0.35 : 1.15,
        s + w, up ? 1.1 : 0.4, s + w * 0.65, up ? 1.15 : 0.35,
        0.04, i % 3 ? 0xb9a6b4 : 0x9a4d86);
    }
    // coping
    Q(0, H - 0.14, L, H - 0.14, L, H, 0, H, 0.05, CREMA);
    // barbed wire: supports, strands and zigzag coil
    const q = Math.max(1, Math.round(L / 1.5));
    for (let i = 0; i <= q; i++) {
      const s = Math.min(L - 0.04, Math.max(0.04, i * L / q));
      cuad(P(s - 0.025, H - 0.1, 0.01), P(s + 0.025, H - 0.1, 0.01),
        P(s + 0.025, H + 0.55, 0.01), P(s - 0.025, H + 0.55, 0.01), 'metal', 0x55585a);
    }
    for (let j = 0; j < 2; j++) {
      const y = H + 0.2 + j * 0.28;
      cuad(P(0, y, 0.01), P(L, y, 0.01), P(L, y + 0.015, 0.01), P(0, y + 0.015, 0.01), 'metal', 0x777a7c);
    }
    const z = Math.max(4, Math.round(L / 0.22));
    for (let i = 0; i < z; i++) {
      const s0 = i * L / z, s1 = (i + 1) * L / z;
      const y0 = i % 2 ? H + 0.5 : H + 0.12, y1 = i % 2 ? H + 0.12 : H + 0.5;
      cuad(P(s0, y0, 0.01), P(s1, y1, 0.01), P(s1, y1 + 0.018, 0.01), P(s0, y0 + 0.018, 0.01), 'metal', 0x85888a);
    }
  }
  muro(0.4, 0.9, 2.7, 0, 0);
  muro(2.7, 0, 2.7, 5.0, 1);
  muro(2.7, 5.0, 5.7, 5.0, 2);
  muro(5.7, 5.0, 5.7, 8.8, 3);
  muro(5.7, 8.8, 9.4, 8.8, 4);

  // ---------- Roofs of the low front part ----------
  techo(0.4, 2.7, 0.9, 5.0, H + 0.02, 'metal', ZINC);
  techo(0.4, 5.7, 5.0, 8.8, H + 0.02, 'metal', ZINC);
  techo(0.4, 4.2, 8.8, 9.9, H + 0.02, 'metal', ZINC);
  for (let x = 0.8; x < 5.6; x += 0.6) {
    caja(x, x + 0.05, H, H + 0.06, x < 2.6 ? 1.0 : 5.1, 8.7, 'metal', 0x6b6d6b);
  }

  // Low gable behind the wall, facing the street
  const xi = 4.2, xd = 9.4, xc = 6.8, hc = 5.5, zf = 8.8, zb = 17.0;
  cuad([xi, H, zf], [xc, H, zf], [xd, H, zf], [xc, hc, zf], 'concreto', CREMA);
  cuad([xi, H, zf], [xc, hc, zf], [xc, hc, zb], [xi, H, zb], 'metal', ZINC);
  cuad([xc, hc, zf], [xd, H, zf], [xd, H, zb], [xc, hc, zb], 'metal', ZINC);
  // dark fascia on the gable edge
  cuad([xi, H, zf - 0.03], [xc, hc, zf - 0.03], [xc, hc + 0.12, zf - 0.03], [xi, H + 0.12, zf - 0.03], 'liso', 0x4c4a46);
  cuad([xc, hc, zf - 0.03], [xd, H, zf - 0.03], [xd, H + 0.12, zf - 0.03], [xc, hc + 0.12, zf - 0.03], 'liso', 0x4c4a46);
  caja(xc - 0.1, xc + 0.1, hc - 0.05, hc + 0.08, zf, zb, 'metal', 0x656765);
  // roof ribs
  for (let z = 9.6; z < 16.8; z += 0.8) {
    cuad([xi, H + 0.03, z], [xc, hc + 0.03, z], [xc, hc + 0.03, z + 0.06], [xi, H + 0.03, z + 0.06], 'metal', 0x656765);
    cuad([xc, hc + 0.03, z], [xd, H + 0.03, z], [xd, H + 0.03, z + 0.06], [xc, hc + 0.03, z + 0.06], 'metal', 0x656765);
  }

  // ---------- Taller red volume at the back ----------
  const HR = 7.3;
  caja(4.2, 9.4, 0, HR, 17.0, 24.5, 'ladrillo', LADR);
  caja(0.05, 9.4, 0, HR, 24.5, 28.9, 'ladrillo', LADR);
  // red cladding on the visible upper front, with a dark window band
  pano('frente', 4.2, 9.4, 4.6, HR, 16.98, 'metal', ROJO);
  rejilla(4.4, 9.2, 5.65, 6.75, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 16.97, { vidrio: 0x2f3a40, marco: 0x4a2723, nx: 2, ny: 1 });
  }, { margenX: 0.06, margenY: 0 });
  for (let x = 4.3; x < 9.3; x += 0.5) {
    caja(x, x + 0.05, 6.85, HR, 16.93, 17.0, 'metal', 0x74302a);
  }
  // parapet cap and sloping metal roof
  caja(4.2, 9.4, HR, HR + 0.12, 16.9, 17.1, 'metal', 0x6d2c27);
  inclinado(4.2, 9.4, HR + 0.05, 17.1, 7.8, 24.5, 'metal', ROJO);
  inclinado(0.05, 9.4, 7.8, 24.5, HR + 0.05, 28.9, 'metal', ROJO);
  cuad([4.2, HR, 17.1], [4.2, HR, 24.5], [4.2, 7.8, 24.5], [4.2, HR + 0.05, 17.1], 'ladrillo', LADR);
  cuad([9.4, HR, 17.1], [9.4, HR, 24.5], [9.4, 7.8, 24.5], [9.4, HR + 0.05, 17.1], 'ladrillo', LADR);
  cuad([0.05, HR, 24.5], [0.05, HR, 28.9], [0.05, HR + 0.05, 28.9], [0.05, 7.8, 24.5], 'ladrillo', LADR);
  cuad([9.4, HR, 24.5], [9.4, HR, 28.9], [9.4, HR + 0.05, 28.9], [9.4, 7.8, 24.5], 'ladrillo', LADR);
  pano('frente', 0.05, 4.2, HR, 7.8, 24.5, 'ladrillo', LADR);
  caja(4.2, 9.4, 7.76, 7.88, 24.4, 24.6, 'metal', 0x6d2c27);

  // ---------- Inferred rear elevation ----------
  rejilla(0.5, 9.0, 4.4, 6.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 28.9, { vidrio: 0x3a474d, marco: 0x5a5c5c, nx: 2, ny: 1 });
  }, { margenX: 0.35, margenY: 0 });
  ventana('fondo', 5.8, 8.2, 1.2, 2.5, 28.9, { vidrio: 0x3a474d, marco: 0x5a5c5c, nx: 3, ny: 1 });
  caja(1.4, 2.5, 0, 2.2, 28.88, 28.96, 'metal', 0x4d5356);
}
