export const medidas = { ancho: 55.5, fondo: 7.2, alto: 19.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9674b, BR2 = 0x94563e, CO = 0xa39d92, NE = 0x26272a, MA = 0xc9c8c2, GR = 0x77736c;
  const VID = [0x55636d, 0x8b979c, 0x46535d, 0xa9b1b2, 0x616f78];
  const F = 2.75, N = 6;
  const Z1 = 7.1;
  const vid = (i, k) => VID[(i * 3 + k * 2 + ((i * k) % 3)) % 5];

  // Solid volume with a real parapet around a sunken flat roof
  function vol(x0, x1, z0, z1, H) {
    const t = 0.22, r = H - 0.5;
    caja(x0, x1, 0, r, z0, z1, 'ladrillo', BR);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, r + 0.02, 'concreto', GR);
    caja(x0, x1, r, H, z0, z0 + t, 'ladrillo', BR);
    caja(x0, x1, r, H, z1 - t, z1, 'ladrillo', BR);
    caja(x0, x0 + t, r, H, z0 + t, z1 - t, 'ladrillo', BR);
    caja(x1 - t, x1, r, H, z0 + t, z1 - t, 'ladrillo', BR);
    caja(x0, x1, H, H + 0.07, z0 - 0.03, z0 + t, 'ladrillo', BR2);
  }

  // ---------- LEFT BLOCK ----------
  const LZ = 1.0, LH = 17.6;
  vol(0.1, 14, LZ, Z1, LH);
  caja(0.07, 0.32, LH, LH + 0.07, LZ, Z1, 'ladrillo', BR2);
  // alternating rhythm: 4 windows on floors 2, 4, 6 and 6 windows on the others
  for (let k = 0; k < N; k++) {
    const ini = k % 2 === 1 ? 2 : 0;
    for (let c = ini; c < 6; c++) {
      const a = 0.9 + c * 2.15;
      ventana('frente', a, a + 1.3, k * F + 0.95, k * F + 2.4, LZ,
        { vidrio: vid(c, k), marco: MA, nx: 2 });
    }
  }
  // left side facade
  for (let k = 0; k < N; k++) {
    const y0 = k * F + 0.95, y1 = k * F + 2.4;
    if (k % 2 === 1) {
      ventana('izq', 1.55, 2.85, y0, y1, 0.1, { vidrio: vid(1, k), marco: MA, nx: 2 });
      ventana('izq', 3.35, 4.65, y0, y1, 0.1, { vidrio: vid(2, k), marco: MA, nx: 2 });
    }
    ventana('izq', 5.5, 6.5, y0, y1, 0.1, { vidrio: vid(4, k), marco: MA });
  }

  // ---------- BALCONY BAYS ----------
  // enclosed glazing on the left, concrete column, open balconies on the right
  function mirador(x, H) {
    const xg = x + 3.0, xe = x + 5.5, zb = 1.5, zg = 0.3;
    vol(x, xe, zb, Z1, H);
    caja(x, xg, 0, H, zg, zb, 'ladrillo', BR);
    for (let k = 0; k < N; k++) {
      const y = k * F;
      ventana('frente', x + 0.2, xg - 0.1, y + 0.4, y + 2.45, zg,
        { vidrio: k % 2 ? 0x3f4a52 : 0x5b6970, marco: 0x55544f, nx: 3, ny: 1 });
      ventana('izq', zg + 0.15, 0.95, y + 0.4, y + 2.45, x,
        { vidrio: 0x4b5860, marco: 0x55544f });
      caja(x - 0.04, xg, y + 2.5, y + 2.75, zg - 0.12, zg, 'concreto', CO);
      // glazed balcony doors in the recess
      ventana('frente', xg + 0.45, xe - 0.2, y + 0.12, y + 2.35, zb,
        { vidrio: 0x46535c, marco: 0x55544f, nx: 2 });
      if (k > 0) {
        caja(xg, xe, y - 0.22, y, 0, zb, 'concreto', CO);
        baranda('frente', xg + 0.4, xe, y, 0.05, { alto: 1.0, color: NE, cada: 0.2 });
        baranda('der', 0.05, zb, y, xe - 0.04, { alto: 1.0, color: NE, cada: 0.3 });
      }
    }
    // brick cap over the balconies and roof terrace railing
    caja(xg, xe, N * F - 0.45, H, 0, zb, 'ladrillo', BR);
    caja(x, xe, H, H + 0.08, 0, 0.3 + zg, 'ladrillo', BR2);
    baranda('frente', x + 0.1, xe - 0.1, H + 0.08, 0.35, { alto: 0.8, color: NE, cada: 0.3 });
    // full height concrete column
    caja(xg - 0.08, xg + 0.4, 0, H - 0.6, -0.12, 0.4, 'concreto', 0xaaa598);
  }
  mirador(14, 16.8);
  mirador(46, 16.9);

  // Rooftop brick volumes with dark chimneys
  function chimeneas(x0, x1, y, alto) {
    caja(x0, x1, 16, y, 3, 6.85, 'ladrillo', BR);
    caja(x0 - 0.06, x1 + 0.06, y, y + 0.08, 2.94, 6.88, 'ladrillo', BR2);
    const cx = x0 + (x1 - x0) * 0.4;
    for (let i = 0; i < 2; i++) {
      const a = cx + i * 1.55, top = alto - i * 0.3;
      caja(a, a + 1.15, y, top - 0.12, 3.3, 4.5, 'metal', NE);
      caja(a - 0.08, a + 1.23, top - 0.12, top, 3.22, 4.58, 'metal', 0x1c1d20);
      for (let s = 0; s < 3; s++) {
        caja(a - 0.05, a + 1.2, y + 0.3 + s * 0.32, y + 0.38 + s * 0.32, 3.24, 3.3, 'metal', 0x3a3b3e);
      }
    }
  }
  chimeneas(13.2, 19.2, 18.1, 19.8);
  chimeneas(45.4, 51.2, 17.9, 19.5);

  // ---------- ROUND BRICK TOWER ----------
  const cx = 22.25, cz = 2.8, R = 2.75, TH = 17.0, S = 13;
  caja(cx - R, cx + R, 0, TH, cz, Z1, 'ladrillo', BR);
  const pt = (i, r) => {
    const a = Math.PI * i / S;
    return [cx - r * Math.cos(a), cz - r * Math.sin(a)];
  };
  for (let i = 0; i < S; i++) {
    const a = pt(i, R), b = pt(i + 1, R);
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], TH, b[1]], [a[0], TH, a[1]], 'ladrillo', BR);
    // coping ring
    const c = pt(i, R + 0.05), d = pt(i + 1, R + 0.05);
    cuad([c[0], TH - 0.18, c[1]], [d[0], TH - 0.18, d[1]], [d[0], TH + 0.03, d[1]], [c[0], TH + 0.03, c[1]], 'ladrillo', BR2);
    // curved railing: two rails and a post
    const e = pt(i, R - 0.1), f = pt(i + 1, R - 0.1);
    for (const y of [TH + 0.4, TH + 0.78]) {
      cuad([e[0], y, e[1]], [f[0], y, f[1]], [f[0], y + 0.06, f[1]], [e[0], y + 0.06, e[1]], 'metal', NE);
    }
    caja(e[0] - 0.03, e[0] + 0.03, TH - 0.05, TH + 0.84, e[1] - 0.03, e[1] + 0.03, 'metal', NE);
  }
  for (let i = 0; i < 6; i++) {
    const a = pt(i, R + 0.05), b = pt(i + 1, R + 0.05), c = pt(S - i - 1, R + 0.05), d = pt(S - i, R + 0.05);
    cuad([a[0], TH + 0.03, a[1]], [b[0], TH + 0.03, b[1]], [c[0], TH + 0.03, c[1]], [d[0], TH + 0.03, d[1]], 'concreto', GR);
  }
  techo(cx - R, cx + R, cz, Z1, TH + 0.03, 'concreto', GR);
  aviso('frente', cx - 0.32, cx + 0.32, 3.3, 4.0, 0.03, '11', { fondo: BR, tinta: 0x2a1d18 });

  // ---------- LONG RECESSED WING ----------
  const WZ = 1.8;
  vol(25, 46, WZ, Z1, 16.8);
  for (let k = 0; k < N; k++) {
    const y = k * F;
    // small balconies tucked against the tower
    ventana('frente', 25.35, 26.5, y + 0.1, y + 2.35, WZ, { vidrio: 0x46535c, marco: 0x55544f });
    if (k > 0) {
      caja(24.2, 26.8, y - 0.2, y, 0.85, WZ, 'concreto', CO);
      baranda('frente', 24.35, 26.76, y, 0.9, { alto: 1.0, color: NE, cada: 0.2 });
      baranda('der', 0.9, WZ, y, 26.76, { alto: 1.0, color: NE, cada: 0.25 });
    }
    for (let c = 0; c < 8; c++) {
      const a = 27.5 + c * 2.28;
      ventana('frente', a, a + 1.4, y + 0.95, y + 2.4, WZ,
        { vidrio: vid(c + 1, k), marco: MA, nx: 2 });
    }
  }

  // ---------- RIGHT END ----------
  const EZ = 0.9;
  vol(51.5, 55.4, EZ, Z1, 17.2);
  for (let k = 0; k < N; k++) {
    const y0 = k * F + 0.95, y1 = k * F + 2.4;
    ventana('frente', 52.1, 53.3, y0, y1, EZ, { vidrio: vid(2, k), marco: MA, nx: 2 });
    ventana('frente', 53.8, 55.0, y0, y1, EZ, { vidrio: vid(3, k), marco: MA, nx: 2 });
    ventana('der', 3.3, 4.5, y0, y1, 55.4, { vidrio: vid(4, k), marco: MA, nx: 2 });
  }

  // ---------- BACK FACADE ----------
  for (let k = 0; k < N; k++) {
    for (let c = 0; c < 15; c++) {
      const a = 1.3 + c * 3.65;
      ventana('fondo', a, a + 1.5, k * F + 0.95, k * F + 2.4, Z1,
        { vidrio: vid(c, k), marco: MA });
    }
  }
}
