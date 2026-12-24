export const medidas = { ancho: 26.3, fondo: 17.4, alto: 42.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0x3a3d42, OSCURO = 0x2a2c30, GRIS = 0x85888b, JUNTA = 0x5b5f64;
  const MARCO = 0xb9bfc4, VIDRIO = 0x4d6480, VIDRIO2 = 0x3c4d61;
  const ROWS = 11, Y0 = 4.9, PASO = 3.3, HV = 1.85, TOP = 40.42;

  // ---------- main volumes ----------
  caja(0.6, 25.6, 6.5, 40.35, 1.1, 16.05, 'liso', PIEDRA);
  caja(0.6, 9.63, 3.9, 6.5, 1.1, 16.05, 'liso', PIEDRA);
  caja(1.5, 9.63, 0, 3.9, 1.1, 16.05, 'liso', OSCURO);
  caja(9.63, 16.67, 0, 6.5, 2.4, 16.05, 'liso', OSCURO);
  caja(16.67, 25.6, 0, 6.5, 1.1, 16.05, 'liso', PIEDRA);

  // corner piers, taller than the roof (front left one hangs over the shop)
  caja(0.05, 1.5, 3.7, 42, 0.1, 2.3, 'liso', PIEDRA);
  caja(24.8, 26.2, 0, 42, 0.1, 2.3, 'liso', PIEDRA);
  caja(0.05, 1.45, 0, 42, 15.4, 17.05, 'liso', PIEDRA);
  caja(24.85, 26.15, 0, 42, 15.4, 17.05, 'liso', PIEDRA);
  pano('frente', 0.05, 1.5, 3.7, 42, 0.07, 'liso', GRIS);
  pano('frente', 24.8, 26.2, 0, 42, 0.07, 'liso', GRIS);
  for (let r = 0; r <= ROWS; r++) {
    const y = 4.3 + r * PASO;
    pano('izq', 0.1, 2.3, y, y + 0.1, 0.02, 'liso', GRIS);
    pano('der', 0.1, 2.3, y, y + 0.1, 26.23, 'liso', GRIS);
    pano('izq', 15.4, 17.05, y, y + 0.1, 0.02, 'liso', GRIS);
    pano('frente', 0.05, 1.5, y, y + 0.05, 0.04, 'liso', JUNTA);
    pano('frente', 24.8, 26.2, y, y + 0.05, 0.04, 'liso', JUNTA);
  }

  // ---------- gently curved curtain walls ----------
  // pts: [x, z] plan points; out: outward direction; inner: plane of the core behind
  function muro(pts, out, inner, base, conVentana, detalle) {
    const enX = out[0] === 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1], yb = base(i);
      const P = (f, d, y) => [
        a[0] + (b[0] - a[0]) * f + out[0] * d, y,
        a[1] + (b[1] - a[1]) * f + out[1] * d];
      const q = (f0, f1, y0, y1, d, m, c) =>
        cuad(P(f0, d, y0), P(f1, d, y0), P(f1, d, y1), P(f0, d, y1), m, c);
      if (enX) {
        if (out[1] < 0) caja(a[0], b[0], yb, 40.4, Math.max(a[1], b[1]), inner, 'liso', PIEDRA);
        else caja(a[0], b[0], yb, 40.4, inner, Math.min(a[1], b[1]), 'liso', PIEDRA);
        cuad([a[0], TOP, a[1]], [b[0], TOP, b[1]], [b[0], TOP, inner], [a[0], TOP, inner], 'liso', GRIS);
      } else {
        if (out[0] < 0) caja(Math.max(a[0], b[0]), inner, yb, 40.4, a[1], b[1], 'liso', PIEDRA);
        else caja(inner, Math.min(a[0], b[0]), yb, 40.4, a[1], b[1], 'liso', PIEDRA);
        cuad([a[0], TOP, a[1]], [b[0], TOP, b[1]], [inner, TOP, b[1]], [inner, TOP, a[1]], 'liso', GRIS);
      }
      q(0, 1, yb, TOP, 0.005, 'liso', PIEDRA);
      for (let r = 0; r < ROWS; r++) {
        const y = Y0 + r * PASO;
        if (detalle && y + HV + 0.75 > yb) q(0, 1, y + HV + 0.7, y + HV + 0.74, 0.02, 'liso', JUNTA);
        if (!conVentana(i, r)) continue;
        q(0, 1, y, y + HV, 0.03, 'metal', MARCO);
        const v = (i * 3 + r * 5) % 7 < 2 ? VIDRIO2 : VIDRIO;
        if (detalle) {
          q(0.035, 0.965, y + 0.07, y + 0.3, 0.05, 'vidrio', VIDRIO2);
          q(0.035, 0.965, y + 0.37, y + HV - 0.07, 0.05, 'vidrio', v);
        } else {
          q(0.035, 0.965, y + 0.07, y + HV - 0.07, 0.05, 'vidrio', v);
        }
      }
    }
  }

  // main facade: 18 panes between two blank stone strips
  const zf = x => { const u = (x - 13.15) / 11.65; return 0.1 + u * u; };
  const pf = [[1.5, zf(1.5)]];
  for (let k = 0; k <= 18; k++) { const x = 2.6 + k * (21.1 / 18); pf.push([x, zf(x)]); }
  pf.push([24.8, zf(24.8)]);
  const enPortal = i => i >= 7 && i <= 12;
  muro(pf, [0, -1], 1.2, i => enPortal(i) ? 6.5 : 3.9,
    (i, r) => i > 0 && i < 19 && !(r === 0 && enPortal(i)), true);

  // sides: 8 panes, wide stone strip next to the front pier
  const bulto = z => { const u = (z - 8.85) / 6.55; return 0.4 * u * u; };
  const zs = [2.3];
  for (let k = 0; k <= 8; k++) zs.push(4.2 + k * 1.375);
  zs.push(15.4);
  muro(zs.map(z => [0.15 + bulto(z), z]), [-1, 0], 0.7, () => 3.9, i => i > 0 && i < 9, true);
  muro(zs.map(z => [26.12 - bulto(z), z]), [1, 0], 25.5, () => 0, i => i > 0 && i < 9, true);

  // back: two slightly splayed wings with a central slot
  const b1 = [], b2 = [];
  for (let k = 0; k <= 9; k++) {
    const x = 1.6 + k * (11.05 / 9);
    b1.push([x, 16.1 + 0.095 * (x - 1.6)]);
    const x2 = 14.55 + k * (10.2 / 9);
    b2.push([x2, 17.27 - 0.1154 * (x2 - 14.4)]);
  }
  muro(b1, [0, 1], 15.95, () => 0, i => i > 0 && i < 8, false);
  muro(b2, [0, 1], 15.95, () => 0, i => i > 0 && i < 8, false);
  const e1 = b1[9], e2 = b2[0];
  cuad([e1[0], 0, 16.05], [e1[0], 0, e1[1]], [e1[0], TOP, e1[1]], [e1[0], TOP, 16.05], 'liso', PIEDRA);
  cuad([e2[0], 0, 16.05], [e2[0], 0, e2[1]], [e2[0], TOP, e2[1]], [e2[0], TOP, 16.05], 'liso', PIEDRA);
  for (let r = 0; r < ROWS; r++) {
    const y = Y0 + r * PASO;
    ventana('fondo', 13.0, 14.2, y, y + HV, 16.05, { vidrio: VIDRIO2, marco: MARCO });
  }

  // ---------- double-height entrance ----------
  caja(9.2, 9.63, 0, 6.5, 0.12, 1.2, 'liso', OSCURO);
  caja(16.67, 17.1, 0, 6.5, 0.12, 1.2, 'liso', OSCURO);
  pano('der', 1.1, 2.4, 0, 6.5, 9.64, 'liso', OSCURO);
  ventana('frente', 11.4, 16.65, 0.15, 6.45, 2.4, { vidrio: 0x7d9396, marco: 0xc9cdcd, nx: 4, ny: 3 });
  ventana('frente', 12.75, 14.0, 0.15, 2.5, 2.33, { vidrio: 0x3d4a50, marco: 0xd2d6d6, nx: 2, ny: 1 });
  cuad([9.65, 0.15, 0.7], [11.4, 0.15, 2.36], [11.4, 6.5, 2.36], [9.65, 6.5, 0.7], 'vidrio', 0xb4c5c0);
  for (let k = 0; k <= 2; k++) {
    const x = 9.65 + k * 0.85, z = 0.66 + k * 0.806;
    caja(x, x + 0.05, 0.1, 6.5, z, z + 0.05, 'metal', 0xc9cdcd);
  }
  // round white column
  for (let k = 0; k < 10; k++) {
    const a = k * Math.PI / 5, b = (k + 1) * Math.PI / 5;
    const xa = 14.9 + 0.3 * Math.cos(a), za = 1.5 + 0.3 * Math.sin(a);
    const xb = 14.9 + 0.3 * Math.cos(b), zb = 1.5 + 0.3 * Math.sin(b);
    cuad([xa, 0, za], [xb, 0, zb], [xb, 6.5, zb], [xa, 6.5, za], 'liso', 0xe4e6e2);
  }
  // entrance platform
  caja(1.6, 24.8, 0, 0.12, 0.3, 1.15, 'concreto', 0x77777a);
  caja(9.63, 16.67, 0, 0.13, 0.5, 2.45, 'concreto', 0x8a8a8a);

  // ---------- ground floor shops ----------
  ventana('frente', 1.75, 3.2, 0.2, 2.85, 1.1, { vidrio: 0x2c343a, marco: 0x55595d });
  ventana('frente', 3.25, 4.75, 0.15, 2.85, 1.1, { vidrio: 0x20262b, marco: 0x8b9094, nx: 2, ny: 1 });
  ventana('frente', 4.8, 6.6, 0.2, 2.85, 1.1, { vidrio: 0x2c343a, marco: 0x55595d, nx: 2, ny: 1 });
  cuad([1.85, 0.4, 1.02], [3.1, 0.4, 1.02], [2.5, 2.7, 1.02], [1.85, 2.7, 1.02], 'liso', 0xe0b92c);
  pano('frente', 4.95, 6.4, 1.0, 1.75, 1.02, 'liso', 0xd9b233);
  aviso('frente', 4.95, 6.4, 1.8, 2.35, 1.02, 'colo', { fondo: 0xe0b92c, tinta: 0x2b2b2b });
  aviso('frente', 1.7, 4.8, 3.0, 3.6, 1.03, 'CYCLA + BIKAN', { fondo: 0x20242c, tinta: 0xf0f0f0 });
  pano('frente', 4.8, 5.35, 3.0, 3.6, 1.03, 'liso', 0xe07a3c);
  pano('frente', 5.35, 5.9, 3.0, 3.6, 1.03, 'liso', 0xc9564a);
  aviso('frente', 5.9, 7.2, 3.0, 3.6, 1.03, 'colo', { fondo: 0x20242c, tinta: 0xffffff });
  ventana('frente', 7.1, 8.7, 0.4, 2.8, 1.1, { vidrio: 0x4b5a66, marco: 0x6a6e72 });
  cuad([7.3, 0.6, 1.02], [8.5, 0.6, 1.02], [8.5, 1.5, 1.02], [7.3, 2.1, 1.02], 'liso', 0xb9634a);

  // right-hand premises
  ventana('frente', 17.4, 18.7, 0.4, 2.8, 1.1, { vidrio: 0x59636a, marco: 0x8d9296 });
  ventana('frente', 19.4, 24.2, 0.3, 2.8, 1.1, { vidrio: 0x35424d, marco: 0xa4a9ad, nx: 5, ny: 1 });

  // left side at street level, set back beneath the tower
  rejilla(3.0, 14.6, 0.3, 3.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 1.5, { vidrio: 0x2f3a42, marco: 0x7b8084, nx: 2, ny: 1 });
  }, { margenX: 0.15, margenY: 0 });
  aviso('izq', 1.4, 4.4, 3.1, 3.6, 1.44, 'CYCLA', { fondo: 0x20242c, tinta: 0xf0f0f0 });

  // light ledges under the first office floor
  caja(2.6, 9.2, 4.72, 4.86, 0.75, 1.2, 'metal', MARCO);
  caja(17.1, 23.7, 4.72, 4.86, 0.75, 1.2, 'metal', MARCO);

  // ---------- gold emblem and lettering, top of the left side ----------
  aviso('izq', 8.6, 12.2, 36.65, 37.7, 0.07, 'emelu', { fondo: PIEDRA, tinta: 0xd9bd7a });
  cuad([0.07, 38.0, 10.4], [0.07, 38.5, 9.8], [0.07, 39.1, 10.4], [0.07, 38.5, 11.0], 'metal', 0xd9bd7a);

  // ---------- roof ----------
  techo(0.6, 25.6, 1.1, 16.05, 40.38, 'concreto', 0x77777a);
  caja(9, 17.5, 40.3, 42.5, 7, 13, 'liso', 0x55585c);
  ventana('frente', 12, 13, 40.45, 42.3, 7, { vidrio: 0x3a3d42, marco: GRIS });
  caja(19.5, 22, 40.3, 41.5, 8, 10.5, 'metal', 0x9a9d9f);

  // side pergolas of pale slats between the piers
  for (const x0 of [0.2, 24.95]) {
    caja(x0, x0 + 0.12, 41.45, 41.7, 2.25, 15.45, 'metal', 0x9da1a4);
    caja(x0 + 1.0, x0 + 1.12, 41.45, 41.7, 2.25, 15.45, 'metal', 0x9da1a4);
    for (let k = 0; k < 20; k++) {
      const z = 2.6 + k * 0.65;
      caja(x0, x0 + 1.12, 41.65, 41.82, z, z + 0.14, 'metal', 0xc3c6c8);
    }
  }
  // rust-coloured slats along the front edge
  caja(1.45, 24.85, 41.1, 41.25, 1.15, 1.25, 'metal', 0x6a5048);
  caja(1.45, 24.85, 41.1, 41.25, 2.1, 2.2, 'metal', 0x6a5048);
  for (let k = 0; k < 32; k++) {
    const x = 1.8 + k * 0.72;
    caja(x, x + 0.1, 41.2, 41.32, 0.9, 2.25, 'metal', 0x80594c);
  }
  for (let k = 0; k < 6; k++) {
    const x = 4 + k * 3.6;
    caja(x, x + 0.1, 40.3, 41.15, 1.15, 1.25, 'metal', 0x6a5048);
  }
}
