export const medidas = { ancho: 15.6, fondo: 13.6, alto: 6.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xe6e3da, REMATE = 0xc9c8c2, PANEL = 0xdcdeda, VERDE = 0x1f493c;
  const BLANCO = 0xf4f4f0, OSCURO = 0x2b2e30, VIDRIO = 0x2c3a40, ZOCALO = 0x5d4438;
  const L = 2.1, R = 15.6, B = 13.5, S = 9.7, LB = 4.1;
  const H = 5.6, HP = 6.0, HC = 6.1, HV = 3.8;

  // ---------- Main volumes ----------
  caja(L, R, 0, H, 0.6, S, 'liso', MURO);
  caja(LB, R, 0, H, S, B, 'liso', MURO);
  caja(L, R, HV, H, 0, 0.6, 'liso', MURO);
  const pilares = [[L, 4.3], [7.3, 8.3], [11.1, 12.0], [14.8, R]];
  for (const [a, b] of pilares) {
    caja(a, b, 0, HV, 0, 0.6, 'liso', MURO);
    caja(a, b, 0, 0.5, -0.04, 0, 'liso', ZOCALO);
  }

  // ---------- Roof, parapet and coping ----------
  techo(L + 0.2, R - 0.2, 0.2, S - 0.2, H + 0.02, 'concreto', 0x8d8c87);
  techo(LB + 0.2, R - 0.2, S - 0.2, B - 0.2, H + 0.02, 'concreto', 0x8d8c87);
  const pretil = [
    [L, R, 0, 0.2],
    [R - 0.2, R, 0.2, B - 0.2],
    [LB, R, B - 0.2, B],
    [LB, LB + 0.2, S, B - 0.2],
    [L, LB + 0.2, S - 0.2, S],
    [L, L + 0.2, 0.2, S - 0.2]
  ];
  for (const [x0, x1, z0, z1] of pretil) {
    caja(x0, x1, H, HP, z0, z1, 'liso', MURO);
    caja(x0, x1, HP, HC, z0, z1, 'concreto', REMATE);
  }
  caja(L, R, HP, HC, -0.05, 0, 'concreto', REMATE);
  caja(10.8, 11.8, H, 5.95, 8.4, 9.4, 'metal', 0x9a9d9e);

  // ---------- Three large recessed glazed bays ----------
  const vanos = [[4.3, 7.3], [8.3, 11.1], [12.0, 14.8]];
  for (const [a, b] of vanos) {
    ventana('frente', a, b, 2.55, HV, 0.6, {vidrio: 0x3b4a50, marco: OSCURO, nx: 4, ny: 2, grosor: 0.07});
    ventana('frente', a, b, 0.1, 2.5, 0.6, {vidrio: VIDRIO, marco: OSCURO, nx: 3, ny: 2, grosor: 0.08});
    caja(a, b, 0, 0.1, 0.45, 0.6, 'concreto', 0x77736c);
  }

  // ---------- Main facade sign band ----------
  const zp = -0.12, za = -0.135, zb = -0.15;
  caja(2.35, 14.4, 3.92, 5.5, zp, 0, 'liso', PANEL);
  pano('frente', 4.75, 14.3, 4.5, 5.42, za, 'liso', VERDE);
  aviso('frente', 7.4, 11.7, 4.53, 5.39, zb, 'QUICK OIL', {fondo: VERDE, tinta: BLANCO});
  aviso('frente', 6.2, 12.9, 3.97, 4.45, za, 'CAMBIO DE ACEITE EN 10 MINUTOS', {fondo: PANEL, tinta: VERDE});

  // Brand logos next to the corner
  pano('frente', 2.42, 4.6, 3.98, 5.44, za, 'liso', BLANCO);
  aviso('frente', 2.5, 3.4, 4.85, 5.25, zb, 'wolf', {fondo: BLANCO, tinta: 0x2d5f8f});
  aviso('frente', 2.5, 3.4, 4.12, 4.45, zb, 'ACDelco', {fondo: BLANCO, tinta: 0x1d56a5});
  aviso('frente', 3.5, 4.2, 4.05, 4.58, zb, 'elf', {fondo: 0x20242c, tinta: BLANCO});
  aviso('frente', 4.23, 4.56, 4.05, 4.58, zb, 'Mobil', {fondo: 0x20242c, tinta: BLANCO});
  const concha = (cx, cy, r, z, color) => {
    const pts = [[-0.45, -0.85], [-1, -0.05], [-0.8, 0.55], [-0.3, 0.93], [0.3, 0.93], [0.8, 0.55], [1, -0.05], [0.45, -0.85]];
    const P = i => [cx + pts[i][0] * r, cy + pts[i][1] * r, z];
    cuad(P(0), P(1), P(6), P(7), 'liso', color);
    cuad(P(1), P(2), P(5), P(6), 'liso', color);
    cuad(P(2), P(3), P(4), P(5), 'liso', color);
  };
  concha(3.95, 5.0, 0.36, -0.145, 0xd22a1e);
  concha(3.95, 5.0, 0.29, -0.155, 0xf5c51c);
  for (const d of [-0.12, 0, 0.12]) {
    cuad([3.94 + d * 0.4, 4.78, -0.162], [3.96 + d * 0.4, 4.78, -0.162],
         [3.965 + d * 1.3, 5.2, -0.162], [3.935 + d * 1.3, 5.2, -0.162], 'liso', 0xd22a1e);
  }

  // Mobil 1 sign, right end
  caja(14.6, 15.4, 3.92, 5.5, -0.14, 0, 'liso', BLANCO);
  aviso('frente', 14.65, 15.35, 5.03, 5.43, -0.155, 'Mobil', {fondo: BLANCO, tinta: 0x1c449b});
  aviso('frente', 14.72, 15.28, 4.05, 4.98, -0.155, '1', {fondo: 0x1b2438, tinta: BLANCO});

  // ---------- Left facade ----------
  caja(1.98, L, 3.95, 5.5, 0.45, 4.45, 'liso', PANEL);
  pano('izq', 0.53, 4.37, 4.5, 5.42, 1.965, 'liso', VERDE);
  aviso('izq', 0.75, 4.15, 4.54, 5.38, 1.95, 'QUICK OIL', {fondo: VERDE, tinta: BLANCO});
  aviso('izq', 0.6, 4.3, 4.0, 4.44, 1.965, 'CAMBIO DE ACEITE EN 10 MINUTOS', {fondo: PANEL, tinta: VERDE});

  caja(1.98, L, 4.1, 5.45, 4.95, 5.7, 'liso', BLANCO);
  aviso('izq', 5.0, 5.65, 5.05, 5.4, 1.965, 'Mobil', {fondo: BLANCO, tinta: 0x1c449b});
  aviso('izq', 5.08, 5.57, 4.18, 5.0, 1.965, '1', {fondo: 0x1b2438, tinta: BLANCO});

  // Tall glass-block windows
  ventana('izq', 6.25, 7.25, 2.2, 5.0, L, {vidrio: 0x9fada5, marco: 0xd5d6cf, nx: 5, ny: 12, grosor: 0.05, saliente: 0.04});
  ventana('izq', 8.2, 9.1, 2.2, 5.0, L, {vidrio: 0x9fada5, marco: 0xd5d6cf, nx: 5, ny: 12, grosor: 0.05, saliente: 0.04});

  // Stone plinth, and small signs on the set-back rear section
  caja(2.04, L, 0, 0.7, 5.95, S, 'concreto', ZOCALO);
  caja(4.06, LB, 0, 0.7, S + 0.05, B, 'concreto', ZOCALO);
  aviso('izq', 10.3, 11.3, 4.35, 5.2, LB - 0.02, 'SHELL', {fondo: 0xf5c51c, tinta: 0xc8281e});
  aviso('izq', 11.5, 12.7, 4.35, 5.2, LB - 0.02, 'elf', {fondo: 0x20242c, tinta: BLANCO});

  // ---------- Curved glass-block bay with metal dome ----------
  const cx = L, cz = 4.0, N = 14, HG = 2.75, r = 1.85;
  const pt = (rad, t, y) => [cx - rad * Math.cos(t), y, cz + rad * Math.sin(t)];
  const ang = i => -Math.PI / 2 + Math.PI * i / N;
  const banda = (rad, t0, t1, y0, y1, mat, color) =>
    cuad(pt(rad, t0, y0), pt(rad, t1, y0), pt(rad, t1, y1), pt(rad, t0, y1), mat, color);
  const filas = 10, y0g = 0.2;
  for (let i = 0; i < N; i++) {
    const t0 = ang(i), t1 = ang(i + 1);
    banda(r, t0, t1, y0g, HG, 'vidrio', 0xa3b0a8);
    banda(r + 0.02, t0, t1, 0, y0g, 'concreto', 0x8a857b);
    for (let j = 1; j < filas; j++) {
      const y = y0g + (HG - y0g) * j / filas;
      banda(r + 0.012, t0, t1, y - 0.018, y + 0.018, 'liso', 0xd6d8d0);
    }
    banda(r + 0.03, t0, t1, HG - 0.07, HG + 0.05, 'metal', 0x6c7073);
  }
  for (let i = 0; i <= N * 2; i++) {
    const t = -Math.PI / 2 + Math.PI * i / (N * 2);
    const a = Math.max(-Math.PI / 2, t - 0.01), b = Math.min(Math.PI / 2, t + 0.01);
    banda(r + 0.014, a, b, y0g, HG, 'liso', 0xd6d8d0);
  }
  const K = 6, alza = 1.08;
  for (let k = 0; k < K; k++) {
    const f0 = Math.PI / 2 * k / K, f1 = Math.PI / 2 * (k + 1) / K;
    const ra = 1.87 * Math.cos(f0), rb = 1.87 * Math.max(0.005, Math.cos(f1));
    const ya = HG + alza * Math.sin(f0), yb = HG + alza * Math.sin(f1);
    for (let i = 0; i < N; i++) {
      const t0 = ang(i), t1 = ang(i + 1);
      cuad(pt(ra, t0, ya), pt(ra, t1, ya), pt(rb, t1, yb), pt(rb, t0, yb), 'metal', 0x55595d);
    }
    for (let i = 0; i <= N; i += 2) {
      const t = ang(i);
      const a = Math.max(-Math.PI / 2, t - 0.016), b = Math.min(Math.PI / 2, t + 0.016);
      cuad(pt(ra + 0.015, a, ya + 0.012), pt(ra + 0.015, b, ya + 0.012),
           pt(rb + 0.015, b, yb + 0.012), pt(rb + 0.015, a, yb + 0.012), 'metal', 0xb9bcbd);
    }
  }

  // ---------- Rear facade (inferred) ----------
  for (let i = 0; i < 3; i++) {
    const a = 5.2 + i * 3.3;
    ventana('fondo', a, a + 1.8, 3.0, 4.0, B, {vidrio: 0x46555b, marco: 0x55585a, nx: 3, ny: 1});
  }
  caja(13.9, 14.9, 0, 2.2, B, B + 0.05, 'metal', 0x6a6e70);
}
