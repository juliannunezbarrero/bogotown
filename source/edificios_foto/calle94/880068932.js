export const medidas = { ancho: 18.2, fondo: 33.4, alto: 22.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NARANJA = 0xc4714f, CREMA = 0xcdbb98, LADRILLO = 0x9c8468, PIZARRA = 0x34363d;
  const BLANCO = 0xe6e6e0, VIDRIO = 0x7f959b, OSCURO = 0x2c3a38, NEGRO = 0x222326, MADERA = 0x4a2a20;
  const X0 = 4.6, X1 = 14.0, F0 = 3.7, H = 2.95, EAVE = F0 + 5 * H;
  const ZT = 11, ZB = 20, ZF = 30;

  // ---------- Main volumes ----------
  caja(X0, X1, 3.4, EAVE, 0, ZT, 'liso', NARANJA);
  caja(X0 + 0.9, X1 - 0.9, 3.4, EAVE + 0.2, ZT, ZB, 'liso', NARANJA);
  caja(X0, X1, 3.4, EAVE, ZB, ZF, 'liso', NARANJA);
  caja(X0, X1, 0, 3.4, 1.2, 8, 'liso', 0xdedbd0);
  caja(0, X0, 0, 5.3, 1.5, 8, 'ladrillo', LADRILLO);
  caja(X1, 18.1, 0, 5.3, 1.5, 8, 'ladrillo', LADRILLO);
  caja(0, 18.1, 0, 4, 8, 33.4, 'ladrillo', LADRILLO);
  caja(0, X0, 5.3, 5.38, 1.5, 8, 'concreto', 0x8a7a66);
  caja(X1, 18.1, 5.3, 5.38, 1.5, 8, 'concreto', 0x8a7a66);

  // ---------- Cornices and mansard roofs ----------
  const mansarda = (z0, z1) => {
    const f = z0 === 0 ? 0.4 : 0.3;
    caja(X0 - 0.15, X1 + 0.15, EAVE, EAVE + 0.2, z0 - 0.2, z1 + 0.15, 'liso', CREMA);
    caja(X0 - 0.3, X1 + 0.3, EAVE + 0.2, EAVE + 0.45, z0 - f, z1 + 0.3, 'liso', 0xd6c8aa);
    const yb = EAVE + 0.45, yt = 21.2, s = 0.75;
    const a = X0 + 0.05, b = X1 - 0.05, c = z0 + 0.05, d = z1 - 0.05;
    cuad([a, yb, c], [b, yb, c], [b - s, yt, c + s], [a + s, yt, c + s], 'liso', PIZARRA);
    cuad([b, yb, d], [a, yb, d], [a + s, yt, d - s], [b - s, yt, d - s], 'liso', PIZARRA);
    cuad([a, yb, d], [a, yb, c], [a + s, yt, c + s], [a + s, yt, d - s], 'liso', PIZARRA);
    cuad([b, yb, c], [b, yb, d], [b - s, yt, d - s], [b - s, yt, c + s], 'liso', PIZARRA);
    techo(a + s, b - s, c + s, d - s, yt, 'concreto', 0x77756f);
  };
  mansarda(0, ZT);
  mansarda(ZB, ZF);
  // rooftop machine room
  caja(9.5, 13, 20.8, 22.5, 6.6, 10, 'liso', NARANJA);
  caja(9.4, 13.1, 22.5, 22.6, 6.5, 10.1, 'concreto', 0x9a8f80);

  // ---------- Segmental-arch windows of the main facade ----------
  const arco = (a0, a1, y0, ys, rise, divs) => {
    const w = 0.24, zf = -0.12, zg = -0.03, N = 8;
    const y = t => ys + rise * (1 - (2 * t - 1) * (2 * t - 1));
    caja(a0 - w, a0, y0, ys, zf, 0, 'liso', CREMA);
    caja(a1, a1 + w, y0, ys, zf, 0, 'liso', CREMA);
    caja(a0 - w - 0.14, a1 + w + 0.14, y0 - 0.17, y0, -0.2, 0, 'liso', CREMA);
    cuad([a0 - w, ys, zf], [a0, ys, zf], [a0, ys + w, zf], [a0 - w, ys + w - 0.06, zf], 'liso', CREMA);
    cuad([a1, ys, zf], [a1 + w, ys, zf], [a1 + w, ys + w - 0.06, zf], [a1, ys + w, zf], 'liso', CREMA);
    cuad([a0 - w, ys, zf], [a0 - w, ys, 0], [a0 - w, ys + w - 0.06, 0], [a0 - w, ys + w - 0.06, zf], 'liso', CREMA);
    cuad([a1 + w, ys, zf], [a1 + w, ys, 0], [a1 + w, ys + w - 0.06, 0], [a1 + w, ys + w - 0.06, zf], 'liso', CREMA);
    cuad([a0 - w, ys + w - 0.06, zf], [a0, ys + w, zf], [a0, ys + w, 0], [a0 - w, ys + w - 0.06, 0], 'liso', CREMA);
    cuad([a1, ys + w, zf], [a1 + w, ys + w - 0.06, zf], [a1 + w, ys + w - 0.06, 0], [a1, ys + w, 0], 'liso', CREMA);
    for (let i = 0; i < N; i++) {
      const t0 = i / N, t1 = (i + 1) / N;
      const p = a0 + (a1 - a0) * t0, q = a0 + (a1 - a0) * t1, u = y(t0), v = y(t1);
      cuad([p, y0, zg], [q, y0, zg], [q, v, zg], [p, u, zg], 'vidrio', VIDRIO);
      cuad([p, u, zf], [q, v, zf], [q, v + w, zf], [p, u + w, zf], 'liso', CREMA);
      cuad([p, u, zf], [q, v, zf], [q, v, 0], [p, u, 0], 'liso', 0xb5a482);
      cuad([p, u + w, zf], [q, v + w, zf], [q, v + w, 0], [p, u + w, 0], 'liso', CREMA);
      cuad([p, u - 0.07, -0.07], [q, v - 0.07, -0.07], [q, v, -0.07], [p, u, -0.07], 'liso', BLANCO);
    }
    const g = 0.06;
    caja(a0, a0 + g, y0, ys, -0.08, 0, 'liso', BLANCO);
    caja(a1 - g, a1, y0, ys, -0.08, 0, 'liso', BLANCO);
    caja(a0, a1, y0, y0 + g, -0.08, 0, 'liso', BLANCO);
    const tr = y0 + 0.55;
    caja(a0, a1, tr, tr + g, -0.08, 0, 'liso', BLANCO);
    for (const t of divs) {
      const m = a0 + (a1 - a0) * t;
      caja(m - g / 2, m + g / 2, y0, y(t) - 0.02, -0.085, 0, 'liso', BLANCO);
    }
  };
  for (let i = 0; i < 5; i++) {
    const y = F0 + i * H;
    arco(X0 + 1.1, X0 + 4.4, y + 0.85, y + 2.25, 0.24, [0.17, 0.83]);
    arco(X0 + 6.45, X0 + 8.0, y + 0.85, y + 2.25, 0.2, [0.5]);
  }

  // mansard dormers
  const buhardilla = (a0, a1) => {
    caja(a0 - 0.2, a1 + 0.2, EAVE + 0.4, 20.75, 0.05, 0.95, 'liso', CREMA);
    caja(a0 - 0.3, a1 + 0.3, 20.75, 20.87, -0.05, 0.95, 'liso', PIZARRA);
    ventana('frente', a0, a1, EAVE + 0.65, 20.6, 0.05, {vidrio: VIDRIO, marco: BLANCO, nx: a1 - a0 > 2 ? 3 : 2, ny: 2});
  };
  buhardilla(X0 + 1.2, X0 + 4.3);
  buhardilla(X0 + 6.5, X0 + 7.95);

  // ---------- Corner quoins ----------
  caja(X0 - 0.04, X0 + 0.28, 3.8, EAVE, -0.05, 0.28, 'liso', CREMA);
  caja(X1 - 0.28, X1 + 0.04, 3.8, EAVE, -0.05, 0.28, 'liso', CREMA);
  for (let k = 0; k < 20; k++) {
    const y = 3.95 + k * 0.735;
    caja(X0 - 0.06, X0 + 0.55, y, y + 0.37, -0.07, 0.55, 'liso', 0xd3c29f);
    caja(X1 - 0.55, X1 + 0.06, y, y + 0.37, -0.07, 0.55, 'liso', 0xd3c29f);
  }

  // ---------- Band at the base of the upper floors ----------
  caja(X0 - 0.08, X1 + 0.08, 3.38, 3.65, -0.1, 1.45, 'liso', 0xd6c8aa);
  caja(X0 - 0.1, X1 + 0.1, 3.65, 3.8, -0.16, 1.4, 'metal', 0xa9a49a);

  // ---------- Entrance canopy ----------
  const c0 = 7.9, c1 = 13.5;
  caja(c0, c1, 3.22, 3.42, -1.5, -1.4, 'metal', 0xd4d7d6);
  caja(c0, c0 + 0.1, 3.22, 3.42, -1.4, 0, 'metal', 0xd4d7d6);
  caja(c1 - 0.1, c1, 3.22, 3.42, -1.4, 0, 'metal', 0xd4d7d6);
  caja(c0, c1, 3.22, 3.42, -0.12, 0.05, 'metal', 0xd4d7d6);
  inclinado(c0, c1, 3.43, -1.5, 3.6, -0.05, 'vidrio', 0xb9c6c6);
  for (let i = 1; i < 10; i++) {
    const x = c0 + (c1 - c0) * i / 10;
    caja(x - 0.03, x + 0.03, 3.25, 3.43, -1.42, 0, 'metal', 0xe2e4e2);
  }
  for (let i = 1; i < 5; i++) {
    const z = -1.4 + i * 0.27;
    caja(c0, c1, 3.33, 3.37, z - 0.03, z + 0.03, 'metal', 0xe2e4e2);
  }

  // ---------- Recessed glazed ground floor ----------
  caja(X0, X1, 0, 0.3, -0.1, 1.2, 'concreto', 0xc9c2b2);
  caja(7.4, X1, 0, 0.15, -0.6, -0.1, 'concreto', 0xbdb6a6);
  caja(9.1, 11.7, 0.3, 0.32, 0.2, 0.85, 'liso', NEGRO);
  pano('frente', X0 + 0.2, X1 - 0.2, 0.35, 2.6, 1.17, 'vidrio', OSCURO);
  caja(X0 + 0.1, X1 - 0.1, 2.6, 2.68, 1.1, 1.2, 'metal', 0xb5b8b6);
  caja(X0 + 0.1, X1 - 0.1, 0.3, 0.37, 1.1, 1.2, 'metal', 0x8a8d8b);
  for (const x of [X0 + 0.13, 6.2, 7.9, 9.2, 10.4, 11.6, 12.8, X1 - 0.17])
    caja(x, x + 0.04, 0.3, 2.62, 1.12, 1.2, 'metal', 0x79807e);
  // sliding entrance door
  caja(9.2, 11.64, 2.38, 2.46, 1.08, 1.2, 'metal', 0xb5b8b6);
  caja(10.32, 10.36, 1.1, 1.7, 1.06, 1.2, 'metal', 0xd0d2d0);
  caja(10.48, 10.52, 1.1, 1.7, 1.06, 1.2, 'metal', 0xd0d2d0);
  // frosted safety strip
  pano('frente', 6.3, 9.15, 1.5, 1.6, 1.14, 'liso', 0x66736f);
  pano('frente', 11.7, 12.75, 1.5, 1.6, 1.14, 'liso', 0x66736f);
  aviso('frente', 5.35, 7.1, 0.45, 1.4, 1.1, 'nh', {fondo: OSCURO, tinta: 0x9db0ab});
  aviso('frente', 8.1, 9.0, 1.75, 2.2, 1.12, 'nh HOTELS', {fondo: OSCURO, tinta: 0xb9c2bf});
  aviso('frente', 12.95, 13.65, 1.7, 2.45, 1.12, 'nh', {fondo: 0xe06a30, tinta: 0x2a2220});
  aviso('frente', 11.4, 13.7, 2.8, 3.1, 1.17, 'CALLE 94 Nº 11-45', {fondo: 0xdedbd0, tinta: 0x77705f});
  // black planter beside the entrance steps
  caja(4.5, 7.3, 0, 0.75, -1.1, 0.2, 'liso', NEGRO);
  caja(4.6, 7.2, 0.75, 0.95, -1.0, 0.1, 'liso', 0x3f5a30);
  for (let i = 0; i < 6; i++)
    caja(4.65 + i * 0.42, 4.97 + i * 0.42, 0.9, 1.08 + (i % 3) * 0.1, -0.85 + (i % 2) * 0.25, -0.35 + (i % 2) * 0.25, 'liso', i % 3 === 1 ? 0x75506a : 0x4d6b38);

  // ---------- Left brick wing: garage gate ----------
  caja(0.55, 4.25, 0, 2.4, 1.42, 1.5, 'liso', MADERA);
  for (let i = 0; i < 6; i++)
    caja(0.65, 4.15, 0.1 + i * 0.18, 0.23 + i * 0.18, 1.38, 1.44, 'liso', 0x5a3325);
  ventana('frente', 0.75, 2.35, 1.25, 2.2, 1.42, {vidrio: 0x89979a, marco: 0x6b4030, nx: 2});
  ventana('frente', 2.45, 4.05, 1.25, 2.2, 1.42, {vidrio: 0x89979a, marco: 0x6b4030, nx: 2});
  caja(2.37, 2.43, 0.05, 2.35, 1.36, 1.44, 'liso', 0x2e1a14);

  // ---------- Right brick wing: hotel sign and service door ----------
  aviso('frente', 14.45, 17.95, 3.75, 4.35, 1.46, 'nH ROYAL PAVILLON', {fondo: 0x8f7a61, tinta: 0xf0f0ee});
  caja(14.35, 14.95, 1.55, 2.2, 1.44, 1.5, 'metal', 0xd9dad6);
  aviso('frente', 14.37, 14.93, 1.57, 2.18, 1.42, 'nH', {fondo: 0xe2e3df, tinta: 0x55585a});
  caja(16.2, 17.1, 0, 2.3, 1.44, 1.5, 'metal', 0x2b2725);
  caja(16.1, 17.2, 2.3, 2.4, 1.4, 1.5, 'liso', 0x55483b);

  // ---------- Side facades, inner core and back ----------
  const op = {vidrio: VIDRIO, marco: CREMA, grosor: 0.1, nx: 1, ny: 1};
  const op2 = {vidrio: VIDRIO, marco: CREMA, grosor: 0.12, nx: 2, ny: 2};
  for (let i = 0; i < 5; i++) {
    const y = F0 + i * H;
    if (i > 0) {
      ventana('izq', 9.2, 9.9, y + 1.1, y + 2.1, X0, op);
      ventana('der', 9.2, 9.9, y + 1.1, y + 2.1, X1, op);
    }
    for (const z of [12.6, 16.6]) {
      ventana('izq', z, z + 1.5, y + 0.9, y + 2.35, X0 + 0.9, op2);
      ventana('der', z, z + 1.5, y + 0.9, y + 2.35, X1 - 0.9, op2);
    }
    for (const z of [21.6, 26.6]) {
      ventana('izq', z, z + 1.6, y + 0.9, y + 2.35, X0, op2);
      ventana('der', z, z + 1.6, y + 0.9, y + 2.35, X1, op2);
    }
    for (const x of [5.6, 8.5, 11.4]) {
      ventana('fondo', x, x + 1.6, y + 0.9, y + 2.35, ZF, op2);
      caja(x - 0.12, x + 1.72, y + 0.75, y + 0.9, ZF, ZF + 0.12, 'liso', CREMA);
    }
  }
  rejilla(1, 17.1, 1.2, 2.8, 5, 1, (a0, a1, y0, y1, i) => {
    if (i === 2) caja(a0 + 0.6, a1 - 0.6, 0, 2.5, 33.3, 33.4, 'metal', 0x3a3632);
    else ventana('fondo', a0, a1, y0, y1, 33.3 + 0.1 - 0.0, {vidrio: VIDRIO, marco: 0x5a5148, nx: 3, saliente: 0.01});
  }, {margenX: 0.5, margenY: 0.05});
}
