export const medidas = { ancho: 15.4, fondo: 26.4, alto: 8.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 15.2, D = 26.35, B = 3.7;
  const white = 0xe6e4e2, white2 = 0xdcdad8, red = 0xcf2028, cream = 0xffffff;
  const dark = 0x4a4a4c, glass = 0x46525a;

  // ---------- MASSING ----------
  // upper white band, projecting over the ground floor
  caja(0, W, B, 7.5, 0, D, 'liso', white);
  // parapet
  caja(0, W, 7.5, 7.93, 0, 0.25, 'liso', white);
  caja(0, W, 7.5, 7.93, D - 0.25, D, 'liso', white);
  caja(0, 0.25, 7.5, 7.93, 0.25, D - 0.25, 'liso', white);
  caja(W - 0.25, W, 7.5, 7.93, 0.25, D - 0.25, 'liso', white);
  // metal coping
  caja(0, W + 0.04, 7.93, 8.0, -0.05, 0.29, 'metal', 0x77736f);
  caja(0, W + 0.04, 7.93, 8.0, D - 0.29, D + 0.04, 'metal', 0x77736f);
  caja(0, 0.29, 7.93, 8.0, 0.29, D - 0.29, 'metal', 0x77736f);
  caja(W - 0.29, W + 0.04, 7.93, 8.0, 0.29, D - 0.29, 'metal', 0x77736f);
  // ground floor bodies, with the entrance recess at the right corner
  caja(0, 9.1, 0, B, 0.3, D - 0.05, 'liso', white2);
  caja(9.1, 15.0, 0, B, 3.0, D - 0.05, 'liso', white2);
  caja(14.35, W, 0, B, 0.15, 1.15, 'liso', white);
  // recess ceiling and floor
  caja(9.1, W - 0.05, B - 0.08, B, 0.15, 3.0, 'liso', 0x85766c);
  caja(9.1, W, 0, 0.05, 0.3, 3.0, 'concreto', 0xa39a92);
  caja(11.2, 13.6, 0.05, 0.07, 1.6, 2.9, 'liso', 0x8e2a2c);
  // dark base line
  caja(0, 9.1, 0, 0.22, 0.24, 0.3, 'concreto', 0x9a9794);

  // ---------- MURAL SHOP WINDOW ----------
  const zw = 0.3;
  ventana('frente', 1.3, 9.0, 0.35, 3.62, zw, {vidrio: glass, marco: 0xd0cfcd, grosor: 0.07, saliente: 0.1});
  const zm = 0.25;
  aviso('frente', 1.38, 4.65, 3.18, 3.55, zm, 'Life is for fun.', {fondo: 0xc9c9c7, tinta: 0x2a2a2c});
  pano('frente', 1.38, 4.65, 0.45, 3.18, zm, 'liso', 0xd9503c);
  const stripes = [
    [4.65, 5.42, 0xe3a79c], [5.42, 6.15, 0x25708f], [6.15, 6.9, 0xd9a3ab],
    [6.9, 7.62, 0x4f9c7c], [7.62, 8.3, 0xdcc566], [8.3, 8.92, 0x5fa9a4]
  ];
  for (const s of stripes) pano('frente', s[0], s[1], 0.45, 3.55, zm, 'liso', s[2]);

  // flat ellipse in the mural plane
  const disc = (cx, cy, rx, ry, z, col, a = 0, b = Math.PI * 2, n = 6) => {
    for (let i = 0; i < n; i++) {
      const t0 = a + (b - a) * i / n, t2 = a + (b - a) * (i + 1) / n, t1 = (t0 + t2) / 2;
      const q = t => [cx + rx * Math.cos(t), cy + ry * Math.sin(t), z];
      cuad([cx, cy, z], q(t0), q(t1), q(t2), 'liso', col);
    }
  };
  const person = (cx, cy, r, shirt, hair, cap) => {
    const base = 0.45;
    cuad([cx - r * 2.1, base, 0.24], [cx + r * 2.1, base, 0.24],
         [cx + r * 1.2, cy - r * 1.25, 0.24], [cx - r * 1.2, cy - r * 1.25, 0.24], 'liso', shirt);
    pano('frente', cx - r * 0.4, cx + r * 0.4, cy - r * 1.6, cy - r * 0.7, 0.232, 'liso', 0xc98f73);
    disc(cx, cy + r * 0.2, r * 1.05, r * 1.2, 0.226, hair);
    disc(cx, cy - r * 0.08, r * 0.8, r * 1.05, 0.219, 0xdba88a);
    disc(cx, cy - r * 0.42, r * 0.38, r * 0.24, 0.212, 0xffffff, Math.PI, Math.PI * 2, 3);
    pano('frente', cx - r * 0.45, cx - r * 0.2, cy + r * 0.12, cy + r * 0.22, 0.212, 'liso', 0x33231f);
    pano('frente', cx + r * 0.2, cx + r * 0.45, cy + r * 0.12, cy + r * 0.22, 0.212, 'liso', 0x33231f);
    if (cap) {
      disc(cx, cy + r * 0.4, r * 1.05, r * 0.95, 0.208, 0xd6d5d2, 0, Math.PI, 4);
      pano('frente', cx - r * 1.3, cx + r * 0.9, cy + r * 0.32, cy + r * 0.5, 0.204, 'liso', 0xbdbcb9);
    }
  };
  person(2.65, 2.5, 0.34, 0x6da3c6, 0x2b211e, false);
  person(4.0, 2.4, 0.32, 0xb9d3dc, 0x3a2822, true);
  person(2.2, 1.72, 0.32, 0xe9dfd2, 0x1f1a19, false);

  // "Love Miniso" lettering across the stripes
  aviso('frente', 6.17, 6.88, 1.35, 1.85, 0.235, 'Love', {fondo: 0xd9a3ab, tinta: 0x2a2430});
  aviso('frente', 6.92, 7.6, 1.35, 1.85, 0.235, 'Mi', {fondo: 0x4f9c7c, tinta: 0xc4262e});
  aviso('frente', 7.64, 8.28, 1.35, 1.85, 0.235, 'ni', {fondo: 0xdcc566, tinta: 0xc4262e});
  aviso('frente', 8.32, 8.9, 1.35, 1.85, 0.235, 'so', {fondo: 0x5fa9a4, tinta: 0xc4262e});
  // little cartoon mark above the lettering
  disc(6.52, 2.42, 0.2, 0.2, 0.238, 0x4b2d63);
  disc(6.38, 2.65, 0.07, 0.15, 0.238, 0x4b2d63);
  disc(6.66, 2.65, 0.07, 0.15, 0.238, 0x4b2d63);

  // small notice on the left white wall
  pano('frente', 0.55, 0.9, 1.35, 1.75, 0.285, 'liso', 0xd9b3a2);
  pano('frente', 0.59, 0.86, 1.39, 1.71, 0.28, 'liso', 0xf0ebe6);

  // ---------- RECESSED ENTRANCE ----------
  const fr = 0xd5d5d3;
  ventana('frente', 9.2, 11.1, 0.1, 3.5, 3.0, {vidrio: glass, marco: fr, nx: 2, ny: 1});
  ventana('frente', 11.1, 13.7, 0.06, 2.65, 3.0, {vidrio: 0x39444b, marco: fr, nx: 2, ny: 1, grosor: 0.09});
  ventana('frente', 11.1, 13.7, 2.65, 3.5, 3.0, {vidrio: glass, marco: fr, nx: 2, ny: 1});
  ventana('frente', 13.7, 14.95, 0.1, 3.5, 3.0, {vidrio: glass, marco: fr});
  for (const x of [12.22, 12.52]) caja(x, x + 0.04, 0.9, 1.7, 2.88, 3.0, 'metal', 0xb9bcbe);
  // security gates beside the door
  for (const x of [11.25, 13.45]) caja(x, x + 0.08, 0.05, 1.6, 2.3, 2.8, 'liso', 0xe8e8e8);

  // ---------- MINISO BAG SIGN ----------
  const sign = (cara, u0) => {
    const f = cara === 'frente', t = 0.16;
    const bx = (a, b, y0, y1, c, d) => f
      ? caja(u0 + a, u0 + b, y0, y1, -d, 0, 'liso', c)
      : caja(W, W + d, y0, y1, u0 + a, u0 + b, 'liso', c);
    const pt = (u, y, d) => f ? [u0 + u, y, -d] : [W + d, y, u0 + u];
    const q = (a, b, c, d, col) => cuad(a, b, c, d, 'liso', col);
    bx(0, 2.1, 4.98, 6.85, red, t);
    // handle
    bx(0.6, 0.82, 6.85, 7.08, red, t);
    bx(1.28, 1.5, 6.85, 7.08, red, t);
    bx(0.6, 1.5, 7.06, 7.2, red, t);
    bx(0.82, 1.28, 6.85, 7.06, 0x7d1a1e, 0.05);
    const p = f ? -(t + 0.012) : W + t + 0.012;
    aviso(cara, u0 + 0.2, u0 + 1.9, 5.98, 6.66, p, 'MINI', {fondo: red, tinta: cream});
    aviso(cara, u0 + 0.25, u0 + 1.2, 5.2, 5.88, p, 'SO', {fondo: red, tinta: cream});
    // smile
    const cu = 1.54, cy = 5.56, d = t + 0.02, n = 8;
    for (let i = 0; i < n; i++) {
      const a = Math.PI * (1 + i / n), b = Math.PI * (1 + (i + 1) / n);
      q(pt(cu + 0.29 * Math.cos(a), cy + 0.29 * Math.sin(a), d),
        pt(cu + 0.29 * Math.cos(b), cy + 0.29 * Math.sin(b), d),
        pt(cu + 0.19 * Math.cos(b), cy + 0.19 * Math.sin(b), d),
        pt(cu + 0.19 * Math.cos(a), cy + 0.19 * Math.sin(a), d), cream);
    }
    // eyes
    q(pt(1.27, 5.68, d), pt(1.4, 5.68, d), pt(1.4, 5.82, d), pt(1.27, 5.82, d), cream);
    q(pt(1.6, 5.7, d), pt(1.84, 5.7, d), pt(1.84, 5.79, d), pt(1.6, 5.79, d), cream);
  };
  sign('frente', 7.2);
  sign('der', 5.2);

  // ---------- RIGHT SIDE: display windows between white piers ----------
  const plush = [0xd9a0a8, 0xc9b48a, 0x8fb0bf, 0xe0d8cc, 0xb8606a, 0x9a86ab, 0xd8bf62];
  const bays = [[4.0, 9.0], [10.2, 15.2], [16.4, 21.4]];
  bays.forEach((b, k) => {
    ventana('der', b[0], b[1], 0.35, 3.5, 15.0, {vidrio: glass, marco: 0xc9c9c7, nx: 3, ny: 1});
    rejilla(b[0] + 0.12, b[1] - 0.12, 0.5, 3.3, 15, 7, (a0, a1, y0, y1, i, j) => {
      pano('der', a0, a1, y0, y1, 15.035, 'liso', plush[(i * 3 + j * 5 + k + ((i * j) % 4)) % 7]);
    }, {margenX: 0.05, margenY: 0.07});
  });
  for (const z of [[3.0, 3.9], [9.1, 10.1], [15.3, 16.3], [21.5, 22.4]])
    caja(15.0, W, 0, B, z[0], z[1], 'liso', white);
  caja(15.0, 15.08, 0, 0.25, 3.9, D - 0.05, 'concreto', 0x9a9794);
  // poster on the blank rear stretch
  pano('der', 23.3, 24.5, 1.0, 2.8, 15.02, 'liso', 0x8d2b35);
  pano('der', 23.45, 24.35, 1.6, 2.5, 15.035, 'liso', 0xe4d6c4);

  // ---------- BACK ----------
  caja(2.0, 3.3, 0, 2.3, D - 0.05, D, 'metal', 0x6d7073);
  caja(6.0, 9.2, 0, 2.9, D - 0.05, D, 'metal', 0x8b8e90);
  for (let i = 1; i < 9; i++)
    pano('fondo', 6.0, 9.2, i * 0.32, i * 0.32 + 0.03, D + 0.01, 'metal', 0x5f6264);
  for (const x of [2.0, 6.6, 11.2])
    ventana('fondo', x, x + 1.9, 5.2, 6.3, D, {vidrio: glass, marco: dark, nx: 2, ny: 1, saliente: 0.04});

  // ---------- ROOF ----------
  techo(0.25, W - 0.25, 0.25, D - 0.25, 7.515, 'concreto', 0x96948f);
  for (let i = 1; i < 6; i++)
    caja(0.25, W - 0.25, 7.5, 7.55, i * 4.3, i * 4.3 + 0.08, 'metal', 0x85847f);
  for (const z of [10.2, 18.8]) {
    caja(3.0, 5.6, 7.5, 7.72, z, z + 1.6, 'metal', 0xaaaead);
    techo(3.1, 5.5, z + 0.1, z + 1.5, 7.73, 'vidrio', 0x8fa3ab);
  }
  for (const x of [9.2, 11.4]) {
    caja(x, x + 1.5, 7.5, 7.96, 19.0, 20.2, 'metal', 0xb9bab7);
    techo(x + 0.3, x + 1.2, 19.15, 20.05, 7.97, 'metal', 0x4c4e50);
  }
}
