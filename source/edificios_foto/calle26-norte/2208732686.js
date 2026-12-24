export const medidas = { ancho: 6.9, fondo: 21.3, alto: 8.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x857f74, MURO_B = 0x7a746a, BANDA = 0x969084, REMATE = 0x9c968a;
  const MARCO = 0x4a4844, VID = 0x35404a, PORTON = 0x3d3c3a, CUB = 0x6d6a65;
  const Y1 = 4.1, YD = 6.8, YT = 7.2;

  // Oblique walls: origin, direction along the wall, outward normal
  const mk = (ax, az, bx, bz, sg) => {
    const l = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / l, dz = (bz - az) / l;
    return { ax, az, dx, dz, nx: sg * dz, nz: -sg * dx };
  };
  const F = mk(0, 0, 6.9, 1.2, 1);
  const L = mk(0, 0, 1.7, 20.3, -1);
  const B = mk(1.7, 20.3, 6.9, 21.3, -1);

  const P = (w, i, s, y, o) => [
    w.ax + w.dx * s + w.nx * (o - i), y, w.az + w.dz * s + w.nz * (o - i)
  ];
  const plano = (w, i, s0, s1, y0, y1, o, m, c) =>
    cuad(P(w, i, s0, y0, o), P(w, i, s1, y0, o), P(w, i, s1, y1, o), P(w, i, s0, y1, o), m, c);
  const bloque = (w, i, s0, s1, y0, y1, o0, o1, m, c) => {
    plano(w, i, s0, s1, y0, y1, o1, m, c);
    for (const y of [y0, y1])
      cuad(P(w, i, s0, y, o0), P(w, i, s1, y, o0), P(w, i, s1, y, o1), P(w, i, s0, y, o1), m, c);
    for (const s of [s0, s1])
      cuad(P(w, i, s, y0, o0), P(w, i, s, y0, o1), P(w, i, s, y1, o1), P(w, i, s, y1, o0), m, c);
  };
  const vent = (w, i, s0, s1, y0, y1, nx, ny) => {
    const g = 0.06, a = -0.02, b = 0.055;
    plano(w, i, s0, s1, y0, y1, 0.015, 'vidrio', VID);
    bloque(w, i, s0, s1, y0, y0 + g, a, b, 'metal', MARCO);
    bloque(w, i, s0, s1, y1 - g, y1, a, b, 'metal', MARCO);
    bloque(w, i, s0, s0 + g, y0, y1, a, b, 'metal', MARCO);
    bloque(w, i, s1 - g, s1, y0, y1, a, b, 'metal', MARCO);
    for (let k = 1; k < nx; k++) {
      const s = s0 + (s1 - s0) * k / nx;
      bloque(w, i, s - 0.025, s + 0.025, y0, y1, a, 0.045, 'metal', MARCO);
    }
    for (let k = 1; k < ny; k++) {
      const y = y0 + (y1 - y0) * k / ny;
      bloque(w, i, s0, s1, y - 0.025, y + 0.025, a, 0.045, 'metal', MARCO);
    }
  };

  // Lot outline, inset i on the street sides and r on the right/back
  const ring = (i, r) => {
    const cruce = (u, iu, v, iv) => {
      const cu = u.nx * u.ax + u.nz * u.az - iu, cv = v.nx * v.ax + v.nz * v.az - iv;
      const d = u.nx * v.nz - u.nz * v.nx;
      return [(cu * v.nz - u.nz * cv) / d, (u.nx * cv - cu * v.nx) / d];
    };
    const x = 6.9 - r;
    const zEn = (w, q) => (w.nx * w.ax + w.nz * w.az - q - w.nx * x) / w.nz;
    return [cruce(F, i, L, i), [x, zEn(F, i)], [x, zEn(B, r)], cruce(L, i, B, r)];
  };
  const tapa = (q, y, m, c) => cuad(...q.map(p => [p[0], y, p[1]]), m, c);
  const muros = (q, y0, y1, m, c, desde = 0) => {
    for (let k = desde; k < 4; k++) {
      const a = q[k], b = q[(k + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
    }
  };

  // ---------- Ground floor, with the vehicle gate really recessed ----------
  const IB = 0.3, IA = 0.12;
  const bajo = ring(IB, 0.1), alto = ring(IA, 0.1);
  muros(bajo, 0, Y1, 'concreto', MURO_B, 1);
  tapa(bajo, 0, 'concreto', MURO_B);
  const s0 = 0.389, s1 = (6.8 + F.nx * IB) / F.dx;
  const g0 = 0.75, g1 = 3.75, gh = 3.75;
  plano(F, IB, s0, g0, 0, Y1, 0, 'concreto', MURO_B);
  plano(F, IB, g1, s1, 0, Y1, 0, 'concreto', MURO_B);
  plano(F, IB, g0, g1, gh, Y1, 0, 'concreto', MURO_B);
  for (const s of [g0, g1])
    cuad(P(F, IB, s, 0, 0), P(F, IB, s, 0, -0.25), P(F, IB, s, gh, -0.25), P(F, IB, s, gh, 0), 'concreto', MURO_B);
  cuad(P(F, IB, g0, gh, 0), P(F, IB, g1, gh, 0), P(F, IB, g1, gh, -0.25), P(F, IB, g0, gh, -0.25), 'concreto', MURO_B);
  plano(F, IB, g0, g1, 0, gh, -0.25, 'metal', PORTON);
  for (let k = 0; k <= 12; k++) {
    const s = g0 + 0.04 + (g1 - g0 - 0.08) * k / 12;
    const e = k % 4 === 0 ? 0.04 : 0.018;
    bloque(F, IB, s - e, s + e, 0, gh, -0.26, -0.19, 'metal', 0x504e4a);
  }
  for (const y of [0.05, 1.3, 2.75, gh - 0.1])
    bloque(F, IB, g0, g1, y, y + 0.08, -0.26, -0.18, 'metal', 0x504e4a);

  // High window to the right of the gate
  vent(F, IB, 4.75, 6.55, 2.75, 3.75, 3, 1);
  bloque(F, IB, 4.65, 6.65, 2.65, 2.75, -0.02, 0.1, 'concreto', BANDA);

  // Small high windows along the side street
  for (const [a, b, n] of [[2.8, 5.5, 4], [8.3, 9.7, 2], [12.2, 14.6, 4]]) {
    vent(L, IB, a, b, 3.1, 3.7, n, 1);
    bloque(L, IB, a - 0.08, b + 0.08, 3.02, 3.1, -0.02, 0.09, 'concreto', BANDA);
  }
  // Dark base course
  bloque(L, IB, 0.42, 20.1, 0, 0.35, -0.02, 0.03, 'concreto', 0x68635b);
  bloque(F, IB, g1, 6.85, 0, 0.35, -0.02, 0.03, 'concreto', 0x68635b);

  // ---------- Projecting upper floor ----------
  muros(alto, Y1, YT, 'concreto', MURO);
  tapa(alto, Y1, 'concreto', MURO_B);
  const banda = ring(0.06, 0.05);
  muros(banda, Y1 - 0.02, Y1 + 0.2, 'concreto', BANDA);
  tapa(banda, Y1 - 0.02, 'concreto', BANDA);
  tapa(banda, Y1 + 0.2, 'concreto', BANDA);

  // Corner window with stepped sill, wrapping both streets
  const c0 = 0.156, paso = 0.62;
  for (const w of [F, L]) {
    [4.65, 5.1, 5.55].forEach((y, k) => {
      vent(w, IA, c0 + k * paso, c0 + (k + 1) * paso, y, 6.5, 1, k === 0 ? 3 : 2);
    });
  }

  // Upper front windows
  vent(F, IA, 4.05, 4.75, 5.0, 6.5, 1, 2);
  vent(F, IA, 5.25, 6.6, 5.0, 6.3, 2, 1);
  bloque(F, IA, 5.17, 6.68, 4.92, 5.0, -0.02, 0.08, 'concreto', BANDA);

  // Upper side windows
  for (const [a, b, n] of [[4.3, 6.4, 3], [8.6, 10.3, 3], [10.7, 12.4, 3], [13.5, 15.3, 3], [15.8, 17.6, 3]]) {
    vent(L, IA, a, b, 5.05, 6.2, n, 1);
    bloque(L, IA, a - 0.08, b + 0.08, 4.97, 5.05, -0.02, 0.08, 'concreto', BANDA);
  }
  // Downpipes
  for (const s of [7.5, 18.8])
    bloque(L, IA, s, s + 0.08, Y1 + 0.2, 7.0, -0.02, 0.07, 'metal', 0x6b6760);

  // Back windows
  for (const [a, b] of [[0.7, 2.1], [3.0, 4.4]]) {
    vent(B, 0.1, a, b, 5.05, 6.2, 2, 1);
    vent(B, 0.1, a, b, 1.6, 2.8, 2, 1);
  }

  // ---------- Parapet, coping and roof ----------
  const ext = ring(0.04, 0.03), inte = ring(0.32, 0.28);
  tapa(alto, YD, 'concreto', CUB);
  muros(ext, YT - 0.14, YT, 'concreto', REMATE);
  tapa(ext, YT - 0.14, 'concreto', REMATE);
  muros(inte, YD, YT, 'concreto', MURO_B);
  for (let k = 0; k < 4; k++) {
    const n = (k + 1) % 4;
    cuad([ext[k][0], YT, ext[k][1]], [ext[n][0], YT, ext[n][1]],
         [inte[n][0], YT, inte[n][1]], [inte[k][0], YT, inte[k][1]], 'concreto', REMATE);
  }

  // Raised roof volume, sloping toward the front
  const x0 = 1.8, x1 = 6.55, z0 = 3.2, z1 = 10.6, h0 = 7.7, h1 = 8.25;
  caja(x0, x1, YD, h0, z0, z1, 'concreto', 0x77736a);
  for (const x of [x0, x1])
    cuad([x, h0, z0], [x, h0, z1], [x, h1, z1], [x, h0, z0], 'concreto', 0x77736a);
  pano('fondo', x0, x1, h0, h1, z1, 'concreto', 0x77736a);
  inclinado(x0 - 0.1, x1 + 0.1, h0 + 0.02, z0, h1 + 0.02, z1, 'metal', 0x8a8b88);

  // Small rooftop box and tank near the front
  caja(4.6, 6.3, YD, 7.95, 1.9, 3.2, 'concreto', 0x8c877c);
  caja(4.5, 6.4, 7.95, 8.05, 1.8, 3.25, 'concreto', REMATE);
  caja(3.0, 4.0, YD, 7.75, 13.0, 14.0, 'liso', 0x55585a);
  caja(3.15, 3.85, 7.75, 7.88, 13.15, 13.85, 'liso', 0x484b4d);
}
