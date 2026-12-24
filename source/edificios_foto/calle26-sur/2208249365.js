export const medidas = { ancho: 102.8, fondo: 104.2, alto: 13.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb27a5e, BR2 = 0xa06a50, SILL = 0xc08a6e, DARK = 0x33363a, GL = 0x46525a;
  const FR = 0x3b3d40, CON = 0xb9b5ab, ROOF = 0x85837d, LIGHT = 0xc9c7bf, WHITE = 0xd9d8d2;

  // horizontal strip of windows split in bays by narrow piers
  function tira(cara, a0, a1, y0, y1, p, n, nx) {
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      ventana(cara, a0 + i * w + 0.12, a0 + (i + 1) * w - 0.12, y0, y1, p,
        { vidrio: GL, marco: FR, nx: nx, ny: 1 });
    }
  }
  // parapet around a flat roof
  function pretil(x0, x1, z0, z1, y, h) {
    const t = 0.25;
    caja(x0, x1, y, y + h, z0, z0 + t, 'ladrillo', BR);
    caja(x0, x1, y, y + h, z1 - t, z1, 'ladrillo', BR);
    caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, 'ladrillo', BR);
    caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, 'ladrillo', BR);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, y + 0.03, 'concreto', ROOF);
  }

  const F = 0.8; // front plane of the projecting wings

  // ---------- Projecting front wings (3M wing and right wing) ----------
  const alas = [[52.4, 72, 27], [80, 102.6, 25.1]];
  alas.forEach(function (a, k) {
    const x0 = a[0], x1 = a[1], zb = a[2];
    caja(x0, x1, 3.2, 11.5, F, zb, 'ladrillo', BR);
    pretil(x0, x1, F, zb, 11.5, 0.5);
    // recessed ground floor
    caja(x0 + 0.3, x1 - 0.3, 0, 3.2, F + 3, zb, 'ladrillo', BR2);
    tira('frente', x0 + 0.8, x1 - 0.8, 0.5, 2.9, F + 3, 6, 2);
    for (let i = 0; i < 5; i++) {
      const cx = x0 + 0.5 + i * (x1 - x0 - 1) / 4;
      caja(cx - 0.25, cx + 0.25, 0, 3.2, F + 0.3, F + 0.8, 'concreto', WHITE);
    }
    // two continuous window strips
    tira('frente', x0 + 1, x1 - 0.6, 5.2, 6.7, F, 3, 2);
    tira('frente', x0 + 1, x1 - 0.6, 8.8, 10.2, F, 3, 2);
    [5.08, 8.68].forEach(function (y) {
      caja(x0, x1, y - 0.12, y, F - 0.08, F, 'ladrillo', SILL);
    });
    caja(x0, x1, 3.2, 3.4, F - 0.08, F, 'concreto', CON);
    // raised roof volume with dark fascia
    const u0 = x0 + 2.1, u1 = x1 - 1;
    caja(u0, u1, 11.5, 13.3, F + 1.7, zb - 3, 'liso', LIGHT);
    caja(u0, u1, 13.3, 13.75, F + 1.45, zb - 2.8, 'metal', DARK);
    caja(u0 - 0.1, u0 + 0.5, 11.5, 13.75, F + 1.4, F + 2, 'ladrillo', BR);
    // sloping brick shoulder on the left end
    cuad([x0, 12, F], [x0, 12, zb - 3], [u0, 13.6, zb - 3], [u0, 13.6, F + 1.7], 'ladrillo', BR);
    cuad([x0, 12, F], [u0, 12, F], [u0, 13.6, F + 1.7], [u0, 13.6, F + 1.7], 'ladrillo', BR);
    // roof equipment
    caja(x0 + 9, x0 + 9.04 + 3, 13.7, 13.8, 10, 14, 'metal', 0x9a9c9c);
  });

  // 3M sign over the first window
  caja(52.85, 56.85, 10.2, 11.85, F - 0.25, F, 'metal', 0xc9ccce);
  aviso('frente', 52.95, 56.75, 10.28, 11.77, F - 0.27, '3M', { fondo: 0xd4d7d8, tinta: 0xd0202a });

  // left flank of the 3M wing (visible towards the entrance court)
  [[5.2, 6.7], [8.8, 10.2]].forEach(function (y) {
    ventana('izq', 1.7, 6.3, y[0], y[1], 52.4, { vidrio: GL, marco: FR, nx: 3 });
    tira('der', 2, 24, y[0], y[1], 102.6, 4, 2);
    ventana('der', 1.6, 5.6, y[0], y[1], 72, { vidrio: GL, marco: FR, nx: 2 });
    ventana('izq', 1.6, 5.6, y[0], y[1], 80, { vidrio: GL, marco: FR, nx: 2 });
    tira('fondo', 86, 102, y[0], y[1], 25.1, 3, 2);
  });
  tira('der', 5, 24, 0.9, 2.7, 102.3, 4, 2);

  // ---------- Recessed link between the wings ----------
  caja(72, 80, 0, 11.2, 6.5, 27, 'ladrillo', BR);
  pretil(72, 80, 6.5, 27, 11.2, 0.5);
  tira('frente', 72.4, 79.6, 5.2, 6.7, 6.5, 2, 2);
  tira('frente', 72.4, 79.6, 8.8, 10.2, 6.5, 2, 2);
  ventana('frente', 72.8, 79.2, 0.1, 2.9, 6.5, { vidrio: GL, marco: FR, nx: 4 });

  // ---------- Left wing with third-floor terrace ----------
  const D = 10.6;
  caja(24, 48.3, 0, 3.4, D, 27, 'ladrillo', BR);
  caja(48.3, 52.7, 0, 3.4, D + 3, 27, 'ladrillo', BR2);
  caja(24, 52.4, 3.4, 8.3, D, 27, 'ladrillo', BR);
  techo(24, 52.4, D, 14.4, 8.33, 'concreto', 0xa29a8e);
  caja(24, 52.4, 8.3, 9.0, D, D + 0.25, 'ladrillo', BR);
  caja(24, 24.25, 8.3, 9.0, D + 0.25, 14.4, 'ladrillo', BR);
  baranda('frente', 24.1, 52.3, 9.0, D + 0.12, { alto: 0.4, color: 0x8a5a48, cada: 1.6 });
  caja(24, 52.4, 8.3, 12.2, 14.4, 27, 'ladrillo', BR);
  pretil(24, 52.4, 14.4, 27, 12.2, 0.4);
  // terrace windows
  [[26, 31], [33, 38], [40, 44.4], [46.4, 51]].forEach(function (w) {
    ventana('frente', w[0], w[1], 8.8, 11, 14.4, { vidrio: GL, marco: FR, nx: 3 });
  });
  // second-floor continuous strip
  tira('frente', 24.6, 52.1, 5.2, 6.8, D, 5, 3);
  caja(24, 52.4, 4.96, 5.08, D - 0.08, D, 'ladrillo', SILL);
  // high ground-floor windows above a brick base
  tira('frente', 24.6, 47.8, 2.1, 3.1, D, 4, 3);
  // entrance
  ventana('frente', 48.8, 52, 0.05, 2.9, D + 3, { vidrio: 0x3a444a, marco: FR, nx: 4 });
  caja(48.3, 52.4, 3.1, 3.4, D - 0.9, D + 3, 'concreto', CON);
  caja(48.5, 48.8, 0, 3.1, D - 0.6, D - 0.3, 'concreto', WHITE);
  // left flank
  ventana('izq', 12, 16, 5.2, 6.8, 24, { vidrio: GL, marco: FR, nx: 2 });
  ventana('izq', 17, 25, 9.2, 10.8, 24, { vidrio: GL, marco: FR, nx: 4 });

  // ---------- Low gabled brick volume at the far left ----------
  const g0 = 17.7, g1 = 24, gm = 20.85, gz = 17.6, gb = 45;
  caja(g0, g1, 0, 6.2, gz, gb, 'ladrillo', BR);
  [gz, gb].forEach(function (z) {
    cuad([g0, 6.2, z], [g1, 6.2, z], [gm, 7.9, z], [gm, 7.9, z], 'ladrillo', BR);
  });
  cuad([g0, 6.2, gz], [g0, 6.2, gb], [gm, 7.9, gb], [gm, 7.9, gz], 'liso', 0x8e5a48);
  cuad([g1, 6.2, gz], [g1, 6.2, gb], [gm, 7.9, gb], [gm, 7.9, gz], 'liso', 0x8e5a48);
  ventana('frente', 19.2, 22.5, 3.9, 5.3, gz, { vidrio: GL, marco: FR, nx: 2 });
  ventana('frente', 19.2, 22.5, 0.9, 2.5, gz, { vidrio: GL, marco: FR, nx: 2 });
  tira('izq', 19, 44, 3.9, 5.3, g0, 5, 2);
  tira('izq', 19, 44, 0.9, 2.5, g0, 5, 2);

  // ---------- Rear volumes (inferred) ----------
  caja(24, 84.5, 0, 9, 27, 45, 'ladrillo', BR);
  pretil(24, 84.5, 27, 45, 9, 0.5);
  caja(17.7, 91, 0, 8.4, 45, 72, 'ladrillo', BR);
  pretil(17.7, 91, 45, 72, 8.4, 0.5);
  caja(17.7, 80.5, 0, 8.4, 72, 92.5, 'ladrillo', BR);
  pretil(17.7, 80.5, 72, 92.5, 8.4, 0.5);
  caja(10.4, 17.7, 0, 7, 59.5, 75, 'ladrillo', BR);
  pretil(10.4, 17.7, 59.5, 75, 7, 0.4);
  caja(3, 17.7, 0, 7, 75, 94, 'ladrillo', BR);
  pretil(3, 17.7, 75, 94, 7, 0.4);

  [[0.9, 2.6], [5.1, 6.6]].forEach(function (y) {
    tira('der', 30, 44, y[0], y[1], 84.5, 3, 2);
    tira('der', 46.5, 70.5, y[0], y[1], 91, 5, 2);
    tira('der', 73.5, 91, y[0], y[1], 80.5, 4, 2);
    tira('fondo', 81.5, 90, y[0], y[1], 72, 2, 2);
    tira('izq', 46.5, 58, y[0], y[1], 17.7, 3, 2);
    tira('izq', 61, 74, y[0], y[1], 10.4, 3, 2);
    tira('izq', 76.5, 92.5, y[0], y[1], 3, 4, 2);
    tira('fondo', 4.5, 16.5, y[0], y[1], 94, 3, 2);
  });
  tira('fondo', 20, 78.5, 5.1, 6.6, 92.5, 10, 2);
  // loading doors at the back
  for (let i = 0; i < 5; i++) {
    const x = 24 + i * 11;
    caja(x, x + 4.5, 0, 3.8, 92.5, 92.6, 'metal', 0x9b9d9c);
  }

  // skylights and roof plant
  rejilla(24, 86, 48, 70, 6, 2, function (a0, a1, b0, b1) {
    caja(a0, a1, 8.4, 9.2, b0, b1, 'metal', 0xa3a5a3);
    techo(a0 + 0.3, a1 - 0.3, b0 + 0.3, b1 - 0.3, 9.23, 'vidrio', 0x8fa3ad);
  }, { margenX: 2, margenY: 2 });
  caja(34, 40, 9, 11.2, 32, 38, 'ladrillo', BR2);
  caja(62, 67, 9, 10.6, 32, 37, 'metal', 0xa8aaa8);
  caja(30, 34, 8.4, 10, 79, 83, 'metal', 0xa8aaa8);
  caja(56, 61, 8.4, 10, 79, 84, 'metal', 0xa8aaa8);
}
