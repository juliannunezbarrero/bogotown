export const medidas = { ancho: 41.1, fondo: 85.9, alto: 13.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 11.2, F = [3.0, 5.75, 8.5];
  const AZUL = 0x466490, AZULC = 0x647694, GRIS = 0x8d93a4, GRISO = 0x777f92, BLANCO = 0xe6e6e8;
  const TEJA = 0x7f8186, VID = 0x87929c, MARCO = 0xd3d5d6, BORDE = 0x9298a6;

  // Wall from a to b, left to right as seen from outside
  const seg = (ax, az, bx, bz) => {
    const L = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / L, dz = (bz - az) / L;
    return { ax, az, L, dx, dz, nx: dz, nz: -dx };
  };
  const pt = (s, u, y, o) => [s.ax + s.dx * u + s.nx * o, y, s.az + s.dz * u + s.nz * o];
  const Q = (s, u0, u1, y0, y1, o, m, c) =>
    cuad(pt(s, u0, y0, o), pt(s, u1, y0, o), pt(s, u1, y1, o), pt(s, u0, y1, o), m, c);
  const B = (s, u0, u1, y0, y1, o, m, c) => {
    Q(s, u0, u1, y0, y1, o, m, c);
    cuad(pt(s, u0, y0, 0), pt(s, u0, y0, o), pt(s, u0, y1, o), pt(s, u0, y1, 0), m, c);
    cuad(pt(s, u1, y0, o), pt(s, u1, y0, 0), pt(s, u1, y1, 0), pt(s, u1, y1, o), m, c);
    cuad(pt(s, u0, y1, o), pt(s, u1, y1, o), pt(s, u1, y1, 0), pt(s, u0, y1, 0), m, c);
    cuad(pt(s, u0, y0, 0), pt(s, u1, y0, 0), pt(s, u1, y0, o), pt(s, u0, y0, o), m, c);
  };
  const W = (s, u0, u1, y0, y1, o, n) => {
    if (s.dx > 0.9999) {
      ventana('frente', s.ax + u0, s.ax + u1, y0, y1, s.az - o, { vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.04, nx: n, ny: 1 });
      return;
    }
    if (s.dz > 0.9999) {
      ventana('der', s.az + u0, s.az + u1, y0, y1, s.ax + o, { vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.04, nx: n, ny: 1 });
      return;
    }
    Q(s, u0, u1, y0, y1, o + 0.025, 'liso', MARCO);
    const w = (u1 - u0 - 0.06) / n;
    for (let i = 0; i < n; i++)
      Q(s, u0 + 0.06 + i * w, u0 + (i + 1) * w, y0 + 0.06, y1 - 0.06, o + 0.05, 'vidrio', VID);
  };
  const muro = (s, c) => {
    Q(s, 0, s.L, 0, H, 0, 'liso', c);
    B(s, 0, s.L, H - 0.22, H + 0.12, 0.05, 'liso', BORDE);
  };
  const blanca = (s, u0, u1) => {
    for (const f of F) {
      B(s, u0, u1, f - 0.15, f + 0.95, 0.62, 'liso', BLANCO);
      B(s, u0 + 0.05, u1 - 0.05, f + 0.95, f + 2.35, 0.5, 'vidrio', VID);
      W(s, u0 + 0.05, u1 - 0.05, f + 0.95, f + 2.35, 0.5, 5);
      B(s, u0 + 0.02, u1 - 0.02, f + 2.35, f + 2.6, 0.55, 'liso', AZULC);
    }
  };
  const gris = (s, u0, u1) => {
    for (const f of F) {
      B(s, u0, u1, f - 0.15, f + 1.2, 0.5, 'liso', GRIS);
      B(s, u0 + 0.06, u1 - 0.06, f + 1.2, f + 2.1, 0.36, 'liso', GRISO);
      W(s, u0 + 0.12, u1 - 0.12, f + 1.24, f + 2.06, 0.36, 3);
      B(s, u0, u1, f + 2.1, f + 2.6, 0.5, 'liso', GRISO);
    }
  };
  const plana = (s, u0, u1, n, c, o) => {
    for (const f of F) {
      B(s, u0 - 0.1, u1 + 0.1, f + 0.05, f + 0.95, o, 'liso', c);
      W(s, u0, u1, f + 0.97, f + 2.3, 0, n);
    }
  };
  const local = (s, u0, u1, n, c) => {
    W(s, u0, u1, 0.2, 2.25, 0, n);
    if (c !== undefined) B(s, u0 - 0.1, u1 + 0.1, 2.3, 2.75, 0.4, 'liso', c);
  };
  // Raised wall end with a sloping top
  const aleta = (s, u0, u1, h0, h1, c) => {
    const o = 0.06, t = -0.3, y = H - 0.3;
    const f = (u, k, d) => pt(s, u, k, d);
    cuad(f(u0, y, o), f(u1, y, o), f(u1, H + h1, o), f(u0, H + h0, o), 'liso', c);
    cuad(f(u1, y, t), f(u0, y, t), f(u0, H + h0, t), f(u1, H + h1, t), 'liso', c);
    cuad(f(u0, H + h0, o), f(u1, H + h1, o), f(u1, H + h1, t), f(u0, H + h0, t), 'liso', c);
    cuad(f(u0, y, t), f(u0, y, o), f(u0, H + h0, o), f(u0, H + h0, t), 'liso', c);
    cuad(f(u1, y, o), f(u1, y, t), f(u1, H + h1, t), f(u1, H + h1, o), 'liso', c);
  };
  const plano = (a, b, c, d) =>
    cuad([a[0], H, a[1]], [b[0], H, b[1]], [c[0], H, c[1]], [d[0], H, d[1]], 'concreto', TEJA);
  // Eaves a-b and d-c, ridge halfway between them
  const aguas = (a, b, c, d, h) => {
    plano(a, b, c, d);
    const v = (p) => [p[0], H, p[1]];
    const r0 = [(a[0] + d[0]) / 2, H + h, (a[1] + d[1]) / 2];
    const r1 = [(b[0] + c[0]) / 2, H + h, (b[1] + c[1]) / 2];
    const m0 = [r0[0], H, r0[2]], m1 = [r1[0], H, r1[2]];
    cuad(v(a), v(b), r1, r0, 'concreto', TEJA);
    cuad(v(c), v(d), r0, r1, 'concreto', 0x76787e);
    cuad(r0, v(a), m0, v(d), 'liso', GRISO);
    cuad(r1, v(b), m1, v(c), 'liso', GRISO);
  };

  // Inner solid cores
  caja(8.2, 13.1, 0, H - 0.1, 8.8, 17.0, 'liso', AZULC);
  caja(13.1, 33.3, 0, H - 0.1, 8.7, 17.0, 'liso', AZULC);
  caja(29.2, 40.1, 0, H - 0.1, 12.0, 36.0, 'liso', AZULC);
  caja(24.0, 33.7, 0, H - 0.1, 32.0, 56.5, 'liso', AZULC);
  caja(30.2, 39.4, 0, H - 0.1, 52.7, 77.1, 'liso', AZULC);

  // Left oblique block
  const s1 = seg(0.7, 1.99, 10.88, 6.02);
  muro(s1, AZUL);
  plana(s1, 0.25, 1.5, 1, GRIS, 0.2);
  gris(s1, 1.9, 5.0);
  blanca(s1, 5.3, 10.3);
  local(s1, 0.4, 2.2, 2);
  local(s1, 2.8, 5.6, 3, 0x24539b);
  local(s1, 6.2, 9.8, 4, 0x24539b);

  const s2 = seg(10.88, 6.02, 13.2, 8.6);
  muro(s2, GRISO);
  Q(s2, 0, 1.05, 0, H, 0.02, 'liso', AZUL);
  plana(s2, 1.5, 2.9, 2, AZUL, 0.12);
  local(s2, 1.5, 2.9, 2);
  aleta(s2, 0, 1.6, 1.2, 0.45, AZUL);

  // Recessed centre
  const s3 = seg(13.2, 8.6, 22.8, 8.6);
  muro(s3, AZUL);
  plana(s3, 0.9, 2.8, 2, GRIS, 0.2);
  for (const f of F) {
    B(s3, 3.7, 9.1, f - 0.1, f + 0.95, 0.5, 'liso', GRIS);
    W(s3, 3.9, 6.2, f + 0.97, f + 2.4, 0, 3);
    W(s3, 6.6, 8.9, f + 0.97, f + 2.4, 0, 3);
  }
  local(s3, 0.8, 2.6, 2);
  local(s3, 3.5, 5.8, 3, 0xb9bec6);
  local(s3, 6.5, 9.0, 3);
  muro(seg(22.8, 8.6, 22.8, 6.7), AZUL);

  // Projecting centre-right part with white bays
  const s4 = seg(22.8, 6.7, 33.4, 6.7);
  muro(s4, AZUL);
  gris(s4, 0.2, 4.1);
  blanca(s4, 4.5, 9.9);
  local(s4, 0.5, 3.9, 4, 0x7a2f35);
  local(s4, 4.9, 9.6, 5, 0x4b1a2a);

  // Notched corner
  const s5 = seg(33.4, 6.7, 34.6, 9.2);
  muro(s5, GRISO);
  Q(s5, 0, 1.45, 0, H, 0.02, 'liso', AZUL);
  for (const y of [0.4, 3.6, 6.35, 9.1]) {
    W(s5, 0.8, 1.2, y, y + 1.7, 0.02, 1);
    W(s5, 1.75, 2.55, y, y + 1.7, 0, 1);
  }
  aleta(s5, 0, 1.5, 1.35, 0.6, AZUL);

  const s6 = seg(34.6, 9.2, 40.2, 11.6);
  muro(s6, GRIS);
  Q(s6, 3.5, s6.L, 0, H, 0.02, 'liso', AZUL);
  plana(s6, 1.2, 3.1, 2, AZUL, 0.18);
  W(s6, 1.2, 3.1, 0.8, 2.3, 0, 4);
  aleta(s6, 3.5, s6.L, 0.7, 1.35, AZUL);

  // Side street facades
  const lateral = (s) => {
    muro(s, AZUL);
    const k = s.L;
    blanca(s, 0.3, 4.6);
    gris(s, 4.95, 7.7);
    plana(s, 8.4, 9.9, 2, GRIS, 0.2);
    plana(s, 10.8, 13.5, 3, GRIS, 0.45);
    plana(s, 14.4, 15.9, 2, GRIS, 0.2);
    gris(s, k - 7.7, k - 4.95);
    blanca(s, k - 4.6, k - 0.3);
    local(s, 0.7, 4.3, 4, 0x4b1a2a);
    local(s, 5.2, 7.5, 2);
    local(s, 8.4, 9.9, 2);
    local(s, 11.2, 13.1, 2);
    local(s, 14.4, 15.9, 2);
    local(s, k - 7.4, k - 5.1, 2);
    local(s, k - 4.2, k - 0.7, 4, 0x3f5474);
  };
  lateral(seg(40.2, 11.6, 40.2, 36.2));

  const s7 = seg(40.2, 36.2, 33.8, 50.5);
  muro(s7, GRISO);
  Q(s7, 0, 2.2, 0, H, 0.02, 'liso', AZUL);
  aleta(s7, 0, 2.2, 1.2, 0.5, AZUL);
  for (const u of [3.2, 6.4, 9.6, 12.8]) {
    plana(s7, u, u + 1.9, 2, AZUL, 0.15);
    local(s7, u, u + 1.9, 2);
  }
  muro(seg(33.8, 50.5, 33.8, 52.6), GRISO);
  const s8 = seg(33.8, 52.6, 39.5, 52.6);
  muro(s8, GRIS);
  plana(s8, 1.2, 3.1, 2, AZUL, 0.18);
  local(s8, 1.2, 3.1, 2);
  Q(s8, 3.7, s8.L, 0, H, 0.02, 'liso', AZUL);
  aleta(s8, 3.7, s8.L, 0.6, 1.2, AZUL);
  lateral(seg(39.5, 52.6, 39.5, 77.2));

  // Rear and courtyard walls (inferred)
  const trasera = (s, c) => {
    muro(s, c);
    const n = Math.floor(s.L / 3.8);
    for (let i = 0; i < n; i++) {
      const m = (i + 0.5) * s.L / n;
      for (const y of [0.95, 3.95, 6.7, 9.45]) W(s, m - 0.9, m + 0.9, y, y + 1.3, 0, 2);
    }
  };
  trasera(seg(8.0, 17.1, 0.7, 1.99), AZUL);
  trasera(seg(29.0, 17.1, 8.0, 17.1), AZULC);
  trasera(seg(23.8, 31.4, 29.0, 17.1), AZULC);
  trasera(seg(23.8, 56.6, 23.8, 31.4), AZULC);
  trasera(seg(30.1, 56.6, 23.8, 56.6), GRISO);
  trasera(seg(26.2, 77.2, 30.1, 56.6), AZULC);
  trasera(seg(24.8, 84.9, 26.2, 77.2), AZULC);
  trasera(seg(39.3, 77.9, 24.8, 84.9), AZUL);
  muro(seg(39.5, 77.2, 39.3, 77.9), AZUL);

  // Roofs
  aguas([0.7, 1.99], [10.88, 6.02], [13.2, 17.1], [8.0, 17.1], 0.8);
  plano([10.88, 6.02], [13.2, 8.6], [13.2, 13.0], [13.2, 17.1]);
  aguas([13.2, 8.6], [22.8, 8.6], [22.8, 17.1], [13.2, 17.1], 0.9);
  aguas([22.8, 6.7], [33.4, 6.7], [33.4, 17.1], [22.8, 17.1], 1.0);
  plano([33.4, 6.7], [34.6, 9.2], [34.6, 17.1], [33.4, 17.1]);
  plano([34.6, 9.2], [40.2, 11.6], [40.2, 17.1], [34.6, 17.1]);
  aguas([40.2, 17.1], [40.2, 31.4], [23.8, 31.4], [29.0, 17.1], 1.0);
  aguas([40.2, 31.4], [40.2, 36.2], [23.8, 36.2], [23.8, 31.4], 1.0);
  aguas([40.2, 36.2], [33.8, 50.5], [23.8, 50.5], [23.8, 36.2], 1.0);
  plano([23.8, 50.5], [33.8, 50.5], [33.8, 52.6], [23.8, 52.6]);
  plano([23.8, 52.6], [39.5, 52.6], [39.5, 56.6], [23.8, 56.6]);
  aguas([39.5, 56.6], [39.5, 77.2], [26.2, 77.2], [30.1, 56.6], 1.0);
  plano([26.2, 77.2], [39.5, 77.2], [39.3, 77.9], [24.8, 84.9]);

  // Stair and tank rooms above the roof
  const torre = (x0, x1, z0, z1) => {
    caja(x0, x1, H - 0.2, 13.4, z0, z1, 'liso', GRISO);
    caja(x0 - 0.1, x1 + 0.1, 13.4, 13.55, z0 - 0.1, z1 + 0.1, 'liso', BORDE);
    ventana('frente', x0 + 0.6, x0 + 1.8, 12.45, 13.1, z0, { vidrio: VID, marco: MARCO, nx: 2 });
  };
  torre(8.6, 12.7, 9.0, 13.2);
  torre(34.2, 38.0, 25.5, 29.5);
  torre(33.8, 37.4, 64.0, 68.0);
}
