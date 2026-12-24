export const medidas = { ancho: 9.9, fondo: 16.9, alto: 6.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x25262a, NEGRO2 = 0x1b1c1f, MARCO = 0x2c2d31, OCRE = 0xb9822f;
  const GRIS = 0x8f8d88, PERFIL = 0x716a5e, VID = 0x59646b, ACERO = 0x17181a;
  const X0 = 0.1, X1 = 9.9, ZB = 0.22;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 5.95, ZB, 14.8, 'concreto', GRIS);
  caja(X0, 6.4, 0, 5.95, 14.8, 16.8, 'concreto', GRIS);

  // ---------- upper front wall, painted brick, around the window opening ----------
  const wx0 = 1.9, wx1 = 8.05, wy0 = 3.38, wy1 = 5.08;
  caja(X0, wx0, 2.95, 6.2, 0, ZB, 'ladrillo', NEGRO);
  caja(wx1, X1, 2.95, 6.2, 0, ZB, 'ladrillo', NEGRO);
  caja(wx0, wx1, 2.95, wy0, 0, ZB, 'ladrillo', NEGRO);
  caja(wx0, wx1, wy1, 6.2, 0, ZB, 'ladrillo', NEGRO);

  // stepped projecting surround
  const aro = (a0, a1, b0, b1, g, z, c) => {
    caja(a0, a0 + g, b0, b1, z, 0, 'liso', c);
    caja(a1 - g, a1, b0, b1, z, 0, 'liso', c);
    caja(a0 + g, a1 - g, b0, b0 + g, z, 0, 'liso', c);
    caja(a0 + g, a1 - g, b1 - g, b1, z, 0, 'liso', c);
  };
  aro(1.5, 8.45, 3.06, 5.42, 0.2, -0.08, NEGRO);
  aro(1.68, 8.27, 3.18, 5.3, 0.23, -0.15, MARCO);

  // ---------- long upper window: 6 panes plus a narrow one, with transom ----------
  const cortes = [1.9, 3.12, 4.08, 5.0, 5.92, 6.83, 7.75, 8.05];
  const yt = 4.82;
  for (let i = 0; i < 7; i++) {
    ventana('frente', cortes[i], cortes[i + 1], wy0, yt, ZB, {vidrio: VID, marco: PERFIL, grosor: 0.04, saliente: 0.06});
    ventana('frente', cortes[i], cortes[i + 1], yt, wy1, ZB, {vidrio: 0x3e474d, marco: PERFIL, grosor: 0.035, saliente: 0.06});
  }
  // diamond grille
  const s = 1.5, dx = (yt - wy0) / s, zg = 0.145;
  for (let c = wx0 - dx + 0.17; c < wx1; c += 0.36) {
    const a = Math.max(c, wx0), b = Math.min(c + dx, wx1 - 0.02);
    if (b - a < 0.05) continue;
    const ya = wy0 + (a - c) * s, yb = wy0 + (b - c) * s;
    cuad([a, ya, zg], [a + 0.018, ya, zg], [b + 0.018, yb, zg], [b, yb, zg], 'liso', 0x918b7e);
    const ja = yt - (a - c) * s, jb = yt - (b - c) * s;
    cuad([a, ja, zg], [a + 0.018, ja, zg], [b + 0.018, jb, zg], [b, jb, zg], 'liso', 0x918b7e);
  }
  // rental banner behind the bars
  aviso('frente', 4.12, 5.66, 4.36, 4.76, 0.135, 'SE ARRIENDA', {fondo: 0xc9544f, tinta: 0xffffff});
  aviso('frente', 4.12, 4.62, 4.1, 4.36, 0.135, 'LOCAL', {fondo: 0x3f7c68, tinta: 0xffffff});
  aviso('frente', 4.62, 5.14, 4.1, 4.36, 0.135, 'CASA', {fondo: 0x35538c, tinta: 0xffffff});
  aviso('frente', 5.14, 5.66, 4.1, 4.36, 0.135, 'INFO', {fondo: 0xc9544f, tinta: 0xffffff});
  aviso('frente', 4.12, 5.66, 3.87, 4.1, 0.135, '310 293 1965', {fondo: 0xe4e4e2, tinta: 0x202226});
  aviso('frente', 4.12, 5.66, 3.64, 3.87, 0.135, '319 415 4873', {fondo: 0xe4e4e2, tinta: 0x202226});

  // ---------- parapet and ochre coping ----------
  caja(X0, X1, 6.2, 6.32, -0.1, 0.3, 'liso', OCRE);
  caja(X0, X0 + 0.18, 5.95, 6.15, ZB, 16.8, 'concreto', 0x77756f);
  caja(X1 - 0.18, X1, 5.95, 6.15, ZB, 14.8, 'concreto', 0x77756f);
  caja(X0 + 0.18, 6.4, 5.95, 6.15, 16.62, 16.8, 'concreto', 0x77756f);
  caja(6.4, X1 - 0.18, 5.95, 6.15, 14.62, 14.8, 'concreto', 0x77756f);
  caja(6.22, 6.4, 5.95, 6.15, 14.8, 16.62, 'concreto', 0x77756f);
  // roof finish, skylight and tank plinth
  techo(X0 + 0.18, X1 - 0.18, 0.3, 14.62, 5.97, 'concreto', 0x7b7b78);
  techo(X0 + 0.18, 6.22, 14.62, 16.62, 5.97, 'concreto', 0x7b7b78);
  caja(3.9, 5.7, 5.95, 6.2, 7.2, 9.2, 'concreto', 0x85837d);
  techo(4.0, 5.6, 7.3, 9.1, 6.22, 'vidrio', 0x74868e);

  // satellite dish and its hanging cable
  caja(7.68, 7.73, 6.3, 6.66, 0.1, 0.15, 'metal', 0x4a4c4f);
  const cx = 7.7, cy = 6.67, cz = 0.09, R = 0.26;
  for (let i = 0; i < 10; i++) {
    const t0 = i * Math.PI / 5, t1 = (i + 1) * Math.PI / 5;
    const p = (r, t, d) => [cx + r * Math.cos(t), cy + r * 0.9 * Math.sin(t), cz - d - r * 0.35 * Math.sin(t)];
    cuad([cx, cy, cz], p(R * 0.6, t0, 0.02), p(R, (t0 + t1) / 2, 0.07), p(R * 0.6, t1, 0.02), 'metal', 0x686b6e);
    cuad(p(R * 0.6, t0, 0.02), p(R, t0, 0.07), p(R, t1, 0.07), p(R * 0.6, t1, 0.02), 'metal', 0x686b6e);
  }
  caja(7.3, 7.33, 6.3, 6.58, 0.05, 0.08, 'metal', 0x3b4a66);
  caja(7.16, 7.33, 6.55, 6.58, 0.05, 0.08, 'metal', 0x3b4a66);
  caja(7.3, 7.32, 5.5, 6.2, -0.02, 0, 'liso', 0x77787a);

  // ---------- ground floor ----------
  caja(X0, 1.75, 0, 2.95, 0, ZB, 'liso', NEGRO2);
  caja(4.05, 4.3, 0, 2.95, 0, ZB, 'liso', NEGRO2);
  caja(5.95, 6.2, 0, 2.95, 0, ZB, 'liso', NEGRO2);
  caja(8.05, 8.25, 0, 2.95, 0, ZB, 'liso', NEGRO2);
  caja(9.7, X1, 0, 2.95, 0, ZB, 'liso', NEGRO2);
  caja(1.75, 9.7, 2.5, 2.95, 0, ZB, 'liso', NEGRO2);
  // roller shutter
  pano('frente', 1.75, 4.05, 0, 2.5, 0.19, 'metal', 0x202124);
  for (let i = 0; i < 20; i++) {
    const y = 0.04 + i * 0.123;
    caja(1.75, 4.05, y, y + 0.085, 0.14, ZB, 'metal', 0x2d2e32);
  }
  // entrance and dark shopfront
  ventana('frente', 4.3, 5.95, 0.05, 2.5, ZB, {vidrio: 0x15181b, marco: ACERO, grosor: 0.07, nx: 2});
  caja(5.02, 5.05, 0.95, 1.35, 0.1, ZB, 'metal', 0x77787a);
  caja(6.2, 8.05, 0, 0.35, 0.08, ZB, 'liso', NEGRO2);
  ventana('frente', 6.2, 8.05, 0.35, 2.5, ZB, {vidrio: 0x15181b, marco: ACERO, grosor: 0.07, nx: 2});
  // vertical black slats at the right
  pano('frente', 8.25, 9.7, 0, 2.5, 0.19, 'liso', 0x101113);
  for (let i = 0; i < 12; i++) {
    const x = 8.27 + i * 0.12;
    caja(x, x + 0.07, 0, 2.5, 0.08, ZB, 'metal', 0x26272a);
  }
  // ochre trim below the canopy
  caja(3.6, X1, 2.5, 2.58, -0.03, 0, 'liso', OCRE);
  caja(9.45, X1, 2.58, 3.02, -0.04, 0, 'liso', OCRE);

  // ---------- front pergola / canopy ----------
  const zf = -1.45;
  caja(X0, X1, 2.62, 2.78, zf, zf + 0.1, 'metal', ACERO);
  caja(X0, X1, 2.78, 2.9, -0.1, 0, 'metal', ACERO);
  for (let i = 0; i < 9; i++) {
    const x = X0 + i * (X1 - X0 - 0.07) / 8;
    caja(x, x + 0.07, 2.68, 2.8, zf + 0.1, 0, 'metal', ACERO);
  }
  for (let i = 0; i < 4; i++) {
    const z = -1.15 + i * 0.28;
    caja(X0, X1, 2.78, 2.83, z, z + 0.06, 'metal', 0x2b2c2f);
  }
  inclinado(X0, X1, 2.79, zf, 2.96, 0, 'liso', 0x1d1e21);
  inclinado(X0, 3.5, 2.83, zf, 3.0, -0.01, 'liso', 0x5d4543);
  caja(X0, 3.5, 2.76, 2.84, zf - 0.03, zf, 'liso', 0x5d4543);
  // crumpled black tarpaulin along the wall
  for (let i = 0; i < 18; i++) {
    const w = (X1 - X0) / 18, a = X0 + i * w;
    const h0 = 3.0 + 0.05 * Math.sin(i * 2.3), h1 = 3.0 + 0.05 * Math.sin((i + 1) * 2.3);
    const q0 = -0.42 + 0.1 * Math.sin(i * 1.7), q1 = -0.42 + 0.1 * Math.sin((i + 1) * 1.7);
    cuad([a, h0 + 0.03, 0], [a + w, h1 + 0.03, 0], [a + w, 2.91, q1], [a, 2.91, q0], 'liso', i % 3 ? 0x1a1b1e : 0x34363a);
  }
  // solid posts
  for (const x of [X0, 2.45, 6.05, 9.8]) {
    caja(x, x + 0.1, 0, 2.62, zf, zf + 0.1, 'metal', ACERO);
    caja(x, x + 0.1, 0, 0.04, zf - 0.03, zf + 0.15, 'metal', ACERO);
  }
  // lattice columns
  for (const x of [1.55, 3.2, 6.8]) {
    const z = -1.2, an = 0.24;
    caja(x, x + 0.035, 0, 2.7, z, z + 0.035, 'metal', 0x55524d);
    caja(x + an - 0.035, x + an, 0, 2.7, z, z + 0.035, 'metal', 0x55524d);
    caja(x, x + an, 2.66, 2.8, z, z + 0.07, 'metal', ACERO);
    caja(x, x + an, 0.1, 0.14, z, z + 0.035, 'metal', 0x55524d);
    caja(x - 0.08, x + an + 0.08, 1.05, 1.09, z, z + 0.05, 'metal', 0x55524d);
    for (let k = 0; k < 13; k++) {
      const y = 1.09 + k * 0.12, e = z + 0.017;
      cuad([x, y, e], [x, y + 0.025, e], [x + an, y + 0.145, e], [x + an, y + 0.12, e], 'metal', 0x6a6761);
      cuad([x + an, y, e], [x + an, y + 0.025, e], [x, y + 0.145, e], [x, y + 0.12, e], 'metal', 0x6a6761);
    }
  }

  // ---------- back: plausible plain plaster facade ----------
  rejilla(0.6, 6.0, 3.0, 5.7, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.45, a1 - 0.45, 3.9, 5.2, 16.8, {vidrio: VID, marco: 0x4b4c4e, nx: 2});
  });
  ventana('fondo', 0.9, 2.7, 1.0, 2.2, 16.8, {vidrio: VID, marco: 0x4b4c4e, nx: 2});
  ventana('fondo', 4.0, 5.0, 0.05, 2.2, 16.8, {vidrio: 0x30373b, marco: 0x4b4c4e});
  ventana('fondo', 7.2, 9.1, 3.9, 5.2, 14.8, {vidrio: VID, marco: 0x4b4c4e, nx: 2});
  ventana('fondo', 7.2, 9.1, 0.9, 2.2, 14.8, {vidrio: VID, marco: 0x4b4c4e, nx: 2});
}
