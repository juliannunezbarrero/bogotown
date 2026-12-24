export const medidas = { ancho: 9.9, fondo: 24.9, alto: 6.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe8eaea, W2 = 0xd9dbda, K = 0x17181a, K2 = 0x26282b, G = 0x9a9c9b, F = 0xf1f3f3;
  const ZL = 0.12, ZR = 0;

  // flat shape helpers on the main facade
  const disco = (cx, cy, rx, ry, z, col) => {
    const n = 12, P = [];
    for (let i = 0; i < n; i++) {
      const t = i / n * Math.PI * 2;
      P.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t), z]);
    }
    for (let i = 1; i < n - 2; i += 2) cuad(P[0], P[i], P[i + 1], P[i + 2], 'liso', col);
  };
  const poli = (a, b, c, d, z, col) =>
    cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);

  // ---------- MASSING ----------
  caja(0.04, 9.82, 0, 5.45, 0.5, 14.5, 'liso', W);
  caja(0.04, 4.1, 2.68, 5.7, ZL, 0.5, 'liso', W);
  caja(4.1, 9.82, 2.68, 5.7, ZR, 0.5, 'liso', W);
  caja(0.04, 0.22, 0, 2.68, ZL, 0.5, 'liso', W);
  caja(4.05, 4.85, 0, 2.68, ZR, 0.5, 'liso', W);
  caja(9.62, 9.82, 0, 2.68, ZR, 0.5, 'liso', W);
  // rear wing beside the patio and back volume
  caja(6.2, 9.79, 0, 2.95, 14.5, 19.9, 'liso', W2);
  caja(0.04, 9.76, 0, 5.2, 19.9, 24.72, 'liso', W2);

  // ---------- ROOF ----------
  caja(0.04, 0.2, 5.45, 5.7, 0.5, 14.5, 'liso', W);
  caja(9.66, 9.82, 5.45, 5.7, 0.5, 14.5, 'liso', W);
  caja(0.2, 9.66, 5.45, 5.7, 14.34, 14.5, 'liso', W);
  caja(4.02, 4.18, 5.45, 5.7, 0.5, 14.34, 'liso', W);
  techo(0.2, 4.02, 0.5, 14.34, 5.47, 'concreto', 0x8f908d);
  techo(4.18, 9.66, 0.5, 14.34, 5.47, 'concreto', 0x969793);
  // front copings
  caja(0.02, 4.1, 5.7, 5.8, ZL - 0.1, 0.55, 'liso', 0xf2f3f2);
  caja(4.1, 9.84, 5.7, 5.8, ZR - 0.08, 0.55, 'liso', 0xf2f3f2);
  caja(0.04, 4.1, 5.6, 5.7, ZL - 0.04, ZL, 'liso', W2);
  caja(4.1, 9.82, 5.6, 5.7, ZR - 0.03, ZR, 'liso', W2);
  // skylights
  caja(1.4, 2.8, 5.45, 5.65, 7, 9, 'metal', G);
  techo(1.48, 2.72, 7.08, 8.92, 5.67, 'vidrio', 0x7f959c);
  caja(6.2, 7.8, 5.45, 5.65, 7, 9, 'metal', G);
  techo(6.28, 7.72, 7.08, 8.92, 5.67, 'vidrio', 0x7f959c);
  // antenna mast
  caja(4.08, 4.13, 5.68, 6.4, 1.2, 1.25, 'metal', 0x333436);
  caja(3.4, 4.3, 6.02, 6.045, 1.21, 1.235, 'metal', 0x55585a);
  for (let i = 0; i < 6; i++)
    caja(3.45 + i * 0.13, 3.47 + i * 0.13, 6.025, 6.04, 1.06, 1.38, 'metal', 0x55585a);
  // rear roofs
  techo(6.2, 9.79, 14.5, 19.9, 2.97, 'concreto', 0x8f908d);
  techo(0.04, 9.76, 19.9, 24.72, 5.22, 'concreto', 0x8f908d);
  caja(0.04, 9.76, 5.2, 5.4, 24.58, 24.72, 'liso', W2);
  caja(0.04, 9.76, 5.2, 5.4, 19.9, 20.04, 'liso', W2);
  caja(0.04, 0.18, 5.2, 5.4, 20.04, 24.58, 'liso', W2);
  caja(9.62, 9.76, 5.2, 5.4, 20.04, 24.58, 'liso', W2);

  // ---------- UPPER FLOOR, LEFT WINDOW ----------
  ventana('frente', 0.6, 0.93, 3.82, 5.25, ZL, {vidrio: 0xa9b8b9, marco: F, grosor: 0.05});
  ventana('frente', 0.93, 2.93, 3.82, 5.25, ZL, {vidrio: 0xb9c8c8, marco: F, grosor: 0.05});
  ventana('frente', 2.93, 3.3, 3.82, 5.25, ZL, {vidrio: 0xa9b8b9, marco: F, grosor: 0.05});
  caja(0.55, 3.35, 3.76, 3.82, ZL - 0.09, ZL, 'liso', F);

  // ---------- UPPER FLOOR, RIGHT WINDOW ----------
  ventana('frente', 5.05, 5.52, 3.95, 5.3, ZR, {vidrio: 0x4d565b, marco: F, grosor: 0.05, ny: 2});
  ventana('frente', 5.52, 8.33, 3.95, 5.3, ZR, {vidrio: 0x9aa7b6, marco: F, grosor: 0.04});
  ventana('frente', 8.33, 8.9, 3.95, 5.3, ZR, {vidrio: 0x4d565b, marco: F, grosor: 0.05, ny: 2});
  caja(5.0, 8.95, 3.9, 3.95, ZR - 0.08, ZR, 'liso', F);
  // printed picture: dentist and patient
  const zp = -0.045;
  pano('frente', 5.56, 6.92, 3.99, 5.26, zp, 'liso', 0x9ba8ba);
  pano('frente', 6.92, 8.29, 3.99, 5.26, zp, 'liso', 0xadb5c1);
  poli([5.72, 3.99], [6.62, 3.99], [6.5, 4.62], [5.9, 4.68], zp - 0.004, 0x2f62b4);
  poli([6.35, 4.3], [6.5, 4.6], [6.88, 4.3], [6.8, 4.12], zp - 0.006, 0x3a70c4);
  disco(6.2, 4.86, 0.2, 0.24, zp - 0.006, 0xc99a80);
  disco(6.17, 5.02, 0.24, 0.17, zp - 0.008, 0x6f8fae);
  disco(6.28, 4.78, 0.13, 0.1, zp - 0.01, 0x9cc4dc);
  disco(6.84, 4.24, 0.08, 0.08, zp - 0.01, 0x4a86d2);
  poli([6.98, 3.99], [7.95, 3.99], [7.75, 4.28], [7.12, 4.32], zp - 0.004, 0x2c2f35);
  disco(7.4, 4.52, 0.2, 0.27, zp - 0.006, 0x6b4636);
  disco(7.4, 4.72, 0.19, 0.1, zp - 0.008, 0x1d1a1a);
  pano('frente', 7.3, 7.5, 4.36, 4.41, zp - 0.01, 'liso', 0xf0eeea);
  caja(6.9, 6.95, 3.97, 5.28, -0.07, 0, 'metal', F);

  // ---------- LEFT SIGN: D'li paleteria ----------
  caja(1.15, 4.05, 2.6, 3.74, -0.02, ZL, 'liso', K);
  const zs = -0.03;
  aviso('frente', 1.32, 1.92, 3.12, 3.58, zs, "D'li", {fondo: K, tinta: 0xd9e58a});
  aviso('frente', 1.94, 3.5, 3.08, 3.58, zs, 'paleteria', {fondo: K, tinta: 0xf08fae});
  aviso('frente', 1.5, 3.3, 2.84, 3.05, zs, 'Gelato Italiano Artesanal', {fondo: K, tinta: 0xf2f2f2});
  poli([3.6, 3.08], [3.82, 3.02], [3.94, 3.44], [3.72, 3.5], zs, 0xe0587f);
  poli([3.67, 2.86], [3.72, 2.85], [3.77, 3.03], [3.71, 3.05], zs, 0xe6c08f);
  poli([3.7, 3.05], [3.72, 3.045], [3.84, 3.465], [3.82, 3.47], zs - 0.004, 0x7c2745);
  poli([3.63, 3.2], [3.85, 3.14], [3.857, 3.16], [3.637, 3.22], zs - 0.004, 0x7c2745);
  poli([3.67, 3.34], [3.89, 3.28], [3.897, 3.3], [3.677, 3.36], zs - 0.004, 0x7c2745);

  // ---------- RIGHT SIGN: dental clinic banner ----------
  caja(4.72, 9.32, 2.68, 3.88, -0.06, ZR, 'liso', 0xe6e6e8);
  const zb = -0.07, B = 0xe6e6e8, OR = 0xb8923a;
  // tooth outline
  const T = [[5.0, 3.42], [5.05, 3.56], [5.17, 3.6], [5.27, 3.55], [5.38, 3.6], [5.5, 3.55],
    [5.53, 3.4], [5.46, 3.24], [5.4, 3.05], [5.33, 3.08], [5.27, 3.22], [5.2, 3.08], [5.13, 3.05], [5.08, 3.24]];
  for (let i = 0; i < T.length; i++) {
    const a = T[i], b = T[(i + 1) % T.length];
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * 0.022, ny = dx / l * 0.022;
    poli([a[0] - nx, a[1] - ny], [b[0] - nx, b[1] - ny], [b[0] + nx, b[1] + ny], [a[0] + nx, a[1] + ny], zb - 0.006, OR);
  }
  aviso('frente', 5.56, 5.98, 3.18, 3.46, zb, 'Dra.', {fondo: B, tinta: 0x2c2c30});
  aviso('frente', 6.0, 9.02, 3.12, 3.62, zb, 'Catalina Castelblanco', {fondo: B, tinta: OR});
  aviso('frente', 6.05, 8.7, 2.84, 3.04, zb, 'ODONTOLOGÍA ESPECIALIZADA', {fondo: B, tinta: 0x3a3a40});

  // ---------- LEFT SHOPFRONT ----------
  caja(0.22, 4.05, 0, 0.08, 0.14, 0.5, 'concreto', 0x8b8a85);
  // solid black side door with slats
  caja(0.22, 1.18, 0.08, 2.68, 0.24, 0.5, 'metal', K);
  for (let i = 0; i < 17; i++)
    caja(0.28, 1.12, 0.16 + i * 0.146, 0.25 + i * 0.146, 0.215, 0.24, 'metal', K2);
  // recessed glazing
  pano('frente', 1.18, 4.05, 0.08, 2.68, 0.48, 'vidrio', 0x2b3033);
  for (const x of [1.18, 1.98, 2.64, 3.3, 3.99])
    caja(x, x + 0.06, 0.08, 2.68, 0.2, 0.5, 'metal', K);
  caja(1.18, 4.05, 2.56, 2.68, 0.2, 0.5, 'metal', K);
  caja(1.18, 4.05, 0.08, 0.2, 0.2, 0.5, 'metal', K);
  caja(1.98, 3.36, 2.08, 2.14, 0.2, 0.26, 'metal', K);
  caja(2.56, 2.78, 1.0, 1.2, 0.18, 0.26, 'metal', 0x3a3c3e);
  // diamond security lattice
  const a0 = 1.2, a1 = 4.03, y0 = 0.18, y1 = 2.58, H = y1 - y0, e = 0.028;
  for (let c = a0 - H + 0.12; c < a1; c += 0.25) {
    const s = Math.max(a0, c), t = Math.min(a1, c + H);
    if (t - s < 0.06) continue;
    const ya = y0 + s - c, yb = y0 + t - c;
    cuad([s, ya, 0.225], [t, yb, 0.225], [t, yb + e, 0.225], [s, ya + e, 0.225], 'metal', 0x0f1011);
    const yc = y1 - (s - c), yd = y1 - (t - c);
    cuad([s, yc, 0.235], [t, yd, 0.235], [t, yd + e, 0.235], [s, yc + e, 0.235], 'metal', 0x0f1011);
  }

  // ---------- RIGHT SHOPFRONT ----------
  caja(4.85, 9.62, 0, 0.1, 0.02, 0.5, 'concreto', 0xa3a29c);
  inclinado(5.2, 6.7, 0.01, -0.55, 0.1, 0.03, 'concreto', 0x8f8d86);
  pano('frente', 4.85, 7.25, 0.1, 2.68, 0.48, 'vidrio', 0x34302e);
  caja(4.85, 9.62, 2.56, 2.68, 0.05, 0.5, 'metal', K);
  for (const x of [4.85, 5.62, 6.4, 7.19])
    caja(x, x + 0.06, 0.1, 2.56, 0.08, 0.14, 'metal', K);
  for (const y of [0.16, 0.95, 1.75])
    caja(4.91, 7.19, y, y + 0.04, 0.09, 0.13, 'metal', K);
  for (let i = 1; i < 20; i++)
    caja(4.88 + i * 0.1165, 4.898 + i * 0.1165, 0.1, 2.56, 0.1, 0.118, 'metal', K);
  // white sign over the inner reception wall, seen through the bars
  cuad([4.95, 2.2, 0.47], [5.12, 2.34, 0.47], [5.12, 2.37, 0.47], [4.95, 2.23, 0.47], 'liso', 0xe8c9a0);
  cuad([5.12, 2.34, 0.47], [5.3, 2.2, 0.47], [5.3, 2.23, 0.47], [5.12, 2.37, 0.47], 'liso', 0xe8c9a0);
  // printed service panel
  caja(7.25, 9.62, 0.1, 2.56, 0.09, 0.5, 'metal', K);
  const PB = 0xd3dade;
  caja(7.3, 9.36, 0.22, 2.52, 0.06, 0.09, 'liso', PB);
  const serv = ['CIRUGÍA ORAL', 'ESTÉTICA DENTAL', 'IMPLANTOLOGÍA', 'ODONTOPEDIATRÍA',
    'ORTODONCIA', 'PERIODONCIA', 'ENDODONCIA', 'PATOLOGÍA'];
  for (let i = 0; i < serv.length; i++) {
    const y = 2.28 - i * 0.15;
    pano('frente', 7.38, 7.45, y + 0.03, y + 0.1, 0.05, 'liso', 0x4a7fb5);
    aviso('frente', 7.5, 7.56 + serv[i].length * 0.068, y, y + 0.13, 0.05, serv[i], {fondo: PB, tinta: 0x5a4a80});
  }
  // purple to blue wave at the bottom of the panel
  const N = 16, x0 = 7.3, dx = 2.06 / N;
  const ola = (u, k) => 0.56 + k + 0.17 * Math.sin(u * 5.6 + 0.4) * (0.6 + 0.4 * u) + 0.1 * u;
  const mez = (u) => {
    const r = Math.round(0xa8 + (0x2c - 0xa8) * u), g = Math.round(0x3f + (0x86 - 0x3f) * u), b = Math.round(0xa0 + (0xc8 - 0xa0) * u);
    return r * 65536 + g * 256 + b;
  };
  for (let i = 0; i < N; i++) {
    const u = i / N, v = (i + 1) / N, xa = x0 + i * dx, xb = xa + dx;
    poli([xa, 0.22], [xb, 0.22], [xb, ola(v, 0.07)], [xa, ola(u, 0.07)], 0.052, 0xa9b4dc);
    poli([xa, 0.22], [xb, 0.22], [xb, ola(v, 0)], [xa, ola(u, 0)], 0.046, mez(u));
  }
  disco(7.52, 0.44, 0.1, 0.08, 0.04, 0xf3eef6);
  pano('frente', 7.45, 7.5, 0.3, 0.43, 0.04, 'liso', 0xf3eef6);
  pano('frente', 7.54, 7.59, 0.3, 0.43, 0.04, 'liso', 0xf3eef6);

  // ---------- SMALL FACADE DETAILS ----------
  // meter cabinet on the central pier
  caja(4.32, 4.72, 1.12, 2.12, -0.07, ZR, 'metal', 0xa7a9a5);
  caja(4.36, 4.68, 1.5, 2.06, -0.085, -0.07, 'metal', 0x8b8e8b);
  pano('frente', 4.42, 4.62, 1.72, 1.94, -0.09, 'vidrio', 0x3a4144);
  caja(4.4, 4.52, 1.22, 1.4, -0.085, -0.07, 'liso', 0x54575a);
  // floodlight
  caja(3.72, 3.78, 4.82, 4.9, -0.18, ZL, 'metal', 0x6b6d6e);
  cuad([3.52, 4.94, -0.28], [3.94, 4.84, -0.28], [3.94, 4.94, -0.08], [3.52, 5.04, -0.08], 'metal', 0x5b5d5e);
  caja(3.54, 3.92, 4.84, 4.94, -0.26, -0.1, 'metal', 0x747678);
  // vent, street numbers, small wall box
  caja(0.62, 0.84, 3.34, 3.56, ZL - 0.02, ZL, 'liso', 0xb5b8ba);
  pano('frente', 0.72, 0.74, 3.35, 3.55, ZL - 0.025, 'liso', 0x85898c);
  pano('frente', 0.63, 0.83, 3.44, 3.46, ZL - 0.025, 'liso', 0x85898c);
  aviso('frente', 0.05, 0.21, 2.46, 2.56, ZL - 0.01, '21-94', {fondo: 0x24403a, tinta: 0xf0f0f0});
  aviso('frente', 4.46, 4.7, 2.84, 2.94, ZR - 0.01, '21-90', {fondo: 0x2b2d30, tinta: 0xf0f0f0});
  caja(4.52, 4.62, 5.0, 5.1, -0.05, 0, 'liso', 0xa9acad);
  // base stain bands
  caja(4.05, 4.85, 0, 0.12, -0.012, 0, 'concreto', 0xb9b8b2);

  // ---------- REAR (inferred) ----------
  const vi = {vidrio: 0x66777d, marco: F, nx: 2};
  ventana('fondo', 0.9, 2.5, 1.0, 2.2, 14.5, vi);
  ventana('fondo', 3.5, 5.1, 1.0, 2.2, 14.5, vi);
  ventana('fondo', 0.9, 2.5, 3.8, 5.0, 14.5, vi);
  ventana('fondo', 3.5, 5.1, 3.8, 5.0, 14.5, vi);
  ventana('fondo', 7.0, 8.8, 3.8, 5.0, 14.5, vi);
  ventana('izq', 15.2, 16.8, 0.9, 2.2, 6.2, vi);
  ventana('izq', 17.6, 18.5, 0.02, 2.2, 6.2, {vidrio: 0x5a686d, marco: F});
  ventana('frente', 0.9, 2.5, 1.0, 2.2, 19.9, vi);
  ventana('frente', 3.5, 5.1, 1.0, 2.2, 19.9, vi);
  rejilla(0.6, 9.2, 3.5, 5.0, 3, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 19.9, vi);
    ventana('fondo', a, b, c, d, 24.72, vi);
  }, {margenX: 0.6, margenY: 0.1});
  rejilla(0.6, 9.2, 0.8, 2.3, 3, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 24.72, vi);
  }, {margenX: 0.6, margenY: 0.1});
}
