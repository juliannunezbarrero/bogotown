export const medidas = { ancho: 28.6, fondo: 29.1, alto: 22.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb47e62, BR2 = 0xa87257, OSC = 0x74473a, COP = 0xc49a80;
  const SOF = 0x6e4639, MAR = 0x38291f, VID = 0x7d929f, GRIS = 0x8b8179, VERDE = 0x4d6532;
  const H = 2.8, Y0 = 5.9, HV = 1.65, BASE = 5.7, SOFY = 18.9, TOP = 20.5, ROOF = 20.12;

  // Plan points [x, z]
  const A = [20.5, 0], L = [5, 2], P1 = [9, 5.6], P2 = [18, 5.6], R = [22.5, 2];
  const B = [27.2, 6.7], C = [26.4, 15], D = [24.5, 15], E = [24.5, 26.5], F = [5, 26.5];

  const largo = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
  // Point at distance t along p->q, displaced o metres outward
  const en = (p, q, t, o) => {
    const l = largo(p, q), dx = (q[0] - p[0]) / l, dz = (q[1] - p[1]) / l;
    return [p[0] + dx * t + dz * o, p[1] + dz * t - dx * o];
  };
  const muro = (p, q, y0, y1, mat, col) =>
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
  const plano = (a, b, c, d, y, mat, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], mat, col);
  const tira = (p, q, t0, t1, y0, y1, o, mat, col) =>
    muro(en(p, q, t0, o), en(p, q, t1, o), y0, y1, mat, col);
  // Window on an oblique wall
  const ventOb = (p, q, t0, t1, y0, y1, divs) => {
    const g = 0.08, o = 0.07;
    tira(p, q, t0, t1, y0, y1, 0.03, 'vidrio', VID);
    tira(p, q, t0, t1, y0, y0 + g, o, 'metal', MAR);
    tira(p, q, t0, t1, y1 - g, y1, o, 'metal', MAR);
    tira(p, q, t0, t0 + g, y0, y1, o, 'metal', MAR);
    tira(p, q, t1 - g, t1, y0, y1, o, 'metal', MAR);
    for (const d of divs) tira(p, q, d - g / 2, d + g / 2, y0, y1, o, 'metal', MAR);
  };
  // Projecting brick band on an oblique wall
  const banda = (p, q, t0, t1, y0, y1, o) => {
    const a = en(p, q, t0, 0), b = en(p, q, t1, 0), c = en(p, q, t1, o), d = en(p, q, t0, o);
    muro(d, c, y0, y1, 'ladrillo', BR);
    muro(a, d, y0, y1, 'ladrillo', BR2);
    muro(c, b, y0, y1, 'ladrillo', BR2);
    plano(a, b, c, d, y1, 'ladrillo', COP);
    plano(a, b, c, d, y0, 'ladrillo', OSC);
  };

  // ---------- PODIUM AND STREET WALL ----------
  caja(0, 20.5, 0, BASE, 0, 28, 'ladrillo', BR);
  caja(20.5, 26.3, 0, BASE, 7.5, 26.5, 'ladrillo', BR);
  caja(0, 20.5, BASE, 5.85, 0, 0.3, 'ladrillo', BR);
  caja(0, 20.5, 5.85, 6.0, -0.05, 0.36, 'ladrillo', COP);
  techo(0, 20.5, 0.36, 28, BASE + 0.02, 'concreto', GRIS);

  // Oblique wall flying over the garage entrance
  const lab = largo(A, B), lar = largo(A, R);
  muro(A, B, 3.2, 6.0, 'ladrillo', BR);
  tira(A, B, 0, lar, 5.85, 6.0, 0.04, 'ladrillo', COP);
  tira(A, B, 0, 6.9, 3.2, 3.36, 0.03, 'ladrillo', COP);
  tira(A, B, 6.9, lab, 0, 3.2, 0, 'ladrillo', BR);
  plano(A, B, [26.3, 7.5], [20.5, 7.5], 3.2, 'concreto', 0x8c6a58);
  plano(A, B, [26.3, 7.5], [20.5, 7.5], BASE + 0.02, 'concreto', GRIS);

  // Garage door and entrance wall
  pano('frente', 21.4, 25.2, 0, 2.75, 7.45, 'metal', 0x2b2725);
  for (let i = 1; i < 6; i++) {
    pano('frente', 21.4 + i * 0.63, 21.45 + i * 0.63, 0, 2.75, 7.42, 'metal', 0x463d38);
  }
  aviso('der', 1.4, 2.9, 1.95, 2.4, 20.54, '87-04', {fondo: BR, tinta: 0x2a1d18});
  pano('der', 3.7, 3.95, 1.2, 1.6, 20.54, 'metal', 0x2b2725);
  aviso('frente', 18.4, 19.4, 3.45, 3.83, -0.03, 'Carrera 7', {fondo: 0x24433f, tinta: 0xffffff});

  // Toothed brick at the wall corner
  for (let y = 0.15; y < 5.7; y += 0.3) {
    pano('frente', 20.34, 20.5, y, y + 0.14, -0.02, 'ladrillo', OSC);
    if (y > 3.4) tira(A, B, 0, 0.16, y, y + 0.14, 0.02, 'ladrillo', OSC);
  }

  // Stepped planters beside the entrance
  const jardinera = (x0, x1, z0, z1, h) => {
    caja(x0, x1, 0, h, z0, z1, 'ladrillo', BR);
    caja(x0 - 0.04, x1 + 0.04, h, h + 0.12, z0 - 0.04, z1, 'ladrillo', COP);
    caja(x0 + 0.2, x1 - 0.2, h + 0.12, h + 0.4, z0 + 0.2, z1 - 0.1, 'liso', VERDE);
  };
  jardinera(25.3, 28.4, 3.2, 5.2, 1.4);
  jardinera(26.0, 28.4, 5.2, 7.0, 2.5);
  jardinera(27.1, 28.4, 7.0, 10.5, 3.5);

  // ---------- TOWER MASSING ----------
  caja(5.05, 24.45, BASE, 20.1, 6.8, 26.45, 'ladrillo', BR);
  caja(24.4, 26.3, BASE, 20.1, 7.5, 14.95, 'ladrillo', BR);
  muro(L, P1, BASE, SOFY, 'ladrillo', BR);
  muro(P1, P2, BASE, SOFY, 'ladrillo', BR2);
  muro(P2, R, BASE, SOFY, 'ladrillo', BR);
  muro(R, B, BASE, TOP, 'ladrillo', BR);
  muro(B, C, 0, TOP, 'ladrillo', BR);
  muro(C, D, 0, TOP, 'ladrillo', BR2);
  muro(D, E, BASE, TOP, 'ladrillo', BR);
  muro(E, F, BASE, TOP, 'ladrillo', BR);
  muro(F, L, BASE, TOP, 'ladrillo', BR);

  // Straight eave closing the concave facade, with its deep soffit
  muro(L, R, SOFY, TOP, 'ladrillo', BR);
  plano(L, P1, P2, R, SOFY, 'ladrillo', SOF);

  // Roof
  plano(L, R, B, [5, 6.7], ROOF, 'concreto', GRIS);
  techo(5, 24.5, 6.7, 26.5, ROOF, 'concreto', GRIS);
  plano([24.5, 6.7], B, C, D, ROOF, 'concreto', GRIS);
  const borde = [L, R, B, C, D, E, F, L];
  for (let i = 0; i < borde.length - 1; i++) {
    const p = borde[i], q = borde[i + 1], l = largo(p, q);
    tira(p, q, 0, l, TOP - 0.12, TOP, 0.03, 'metal', 0x5d4238);
    plano(en(p, q, 0, 0.03), en(p, q, l, 0.03), en(p, q, l, -0.22), en(p, q, 0, -0.22),
      TOP, 'metal', 0x5d4238);
    tira(p, q, 0.2, l - 0.2, ROOF, TOP, -0.22, 'ladrillo', BR2);
  }
  caja(13, 19.5, 20.1, 21.95, 10.5, 17, 'ladrillo', BR);
  caja(12.92, 19.58, 21.95, 22.1, 10.42, 17.08, 'concreto', GRIS);
  ventana('fondo', 15, 17, 20.6, 21.6, 17, {vidrio: VID, marco: MAR});

  // ---------- MAIN FACADE: TWO TRAPEZOIDAL BAYS ----------
  const bahias = [[9.2, 13.35], [13.65, 17.8]];
  for (const [x0, x1] of bahias) {
    const o = [[x0, 5.6], [x0 + 0.75, 4.75], [x1 - 0.75, 4.75], [x1, 5.6]];
    const v = [[x0 + 0.1, 5.6], [x0 + 0.8, 4.89], [x1 - 0.8, 4.89], [x1 - 0.1, 5.6]];
    const antepecho = (y0, y1) => {
      for (let k = 0; k < 3; k++) muro(o[k], o[k + 1], y0, y1, 'ladrillo', k === 1 ? BR : BR2);
      plano(o[0], o[1], o[2], o[3], y1, 'ladrillo', COP);
      plano(o[0], o[1], o[2], o[3], y0, 'ladrillo', OSC);
      // Toothed corners
      for (let y = y0 + 0.08; y + 0.12 < y1; y += 0.24) {
        pano('frente', x0 + 0.75, x0 + 0.88, y, y + 0.12, 4.73, 'ladrillo', OSC);
        pano('frente', x1 - 0.88, x1 - 0.75, y, y + 0.12, 4.73, 'ladrillo', OSC);
      }
    };
    antepecho(BASE, Y0);
    for (let i = 0; i < 5; i++) {
      const y = Y0 + i * H;
      for (let k = 0; k < 3; k++) {
        ventOb(v[k], v[k + 1], 0, largo(v[k], v[k + 1]), y, y + HV, []);
      }
      antepecho(y + HV, i < 4 ? y + H : SOFY);
    }
  }

  // ---------- OBLIQUE END COLUMNS AND RIGHT WALL ----------
  const l1 = largo(L, P1), l4 = largo(P2, R), lrb = largo(R, B), lbc = largo(B, C);
  banda(L, P1, 0, l1 - 0.55, BASE, Y0, 0.3);
  banda(P2, R, 0.75, l4, BASE, Y0, 0.3);
  for (let i = 0; i < 5; i++) {
    const y = Y0 + i * H, y1 = y + HV, y2 = i < 4 ? y + H : SOFY;
    ventOb(L, P1, 0.08, 4.7, y, y1, [3.5]);
    banda(L, P1, 0, l1 - 0.55, y1, y2, 0.3);
    ventOb(P2, R, 1.0, l4 - 0.05, y, y1, [2.1]);
    banda(P2, R, 0.75, l4, y1, y2, 0.3);
    // Wide window beside the corner, with the blank brick beyond it
    ventOb(R, B, 0.08, 3.5, y, y1, [2.6]);
    tira(R, B, 0.02, 3.6, y - 0.1, y, 0.08, 'ladrillo', COP);
    // Ribbon windows on the receding side
    ventOb(B, C, 1.3, 6.9, y + 0.2, y1, [2.4, 3.5, 4.6, 5.7]);
    tira(B, C, 1.2, 7.0, y + 0.08, y + 0.2, 0.06, 'ladrillo', COP);
  }
  // For sale notice on the right-hand bay
  aviso('frente', 15.9, 16.6, 6.9, 7.3, 4.79, 'SE VENDE', {fondo: 0xf2eeee, tinta: 0xc4262c});

  // Toothed brick edge between the right wall and the receding side
  for (let y = 6.1; y < 20.2; y += 0.3) {
    tira(R, B, lrb - 0.16, lrb, y, y + 0.14, 0.02, 'ladrillo', OSC);
    tira(B, C, 0, 0.16, y, y + 0.14, 0.02, 'ladrillo', OSC);
  }

  // ---------- REAR RIGHT VOLUME ----------
  caja(24.4, 27.6, 0, 19.2, 18, 26.5, 'ladrillo', BR);
  caja(24.5, 27.66, 19.2, 19.32, 17.94, 26.5, 'metal', 0x5d4238);
  for (let i = 0; i < 5; i++) {
    const y = Y0 + i * H;
    ventana('frente', 25.7, 27.58, y, y + HV, 18, {vidrio: VID, marco: MAR, nx: 2});
    ventana('der', 18.02, 19.7, y, y + HV, 27.6, {vidrio: VID, marco: MAR});
    ventana('der', 21.8, 24.8, y, y + HV, 27.6, {vidrio: VID, marco: MAR, nx: 3});
    ventana('der', 15.7, 17.3, y, y + HV, 24.5, {vidrio: VID, marco: MAR, nx: 2});
  }

  // ---------- INFERRED LEFT SIDE AND BACK ----------
  for (let i = 0; i < 5; i++) {
    const y = Y0 + i * H;
    ventana('izq', 11.5, 13, y + 0.4, y + HV, 5, {vidrio: VID, marco: MAR, nx: 2});
    ventana('izq', 18.5, 20, y + 0.4, y + HV, 5, {vidrio: VID, marco: MAR, nx: 2});
  }
  rejilla(6, 23.6, Y0, Y0 + 5 * H, 4, 5, (a0, a1, y0) => {
    ventana('fondo', a0 + 0.6, a1 - 0.6, y0, y0 + HV, 26.5, {vidrio: VID, marco: MAR, nx: 3});
    caja(a0 + 0.5, a1 - 0.5, y0 - 0.14, y0, 26.45, 26.62, 'ladrillo', COP);
  }, {margenX: 0, margenY: 0});
}
