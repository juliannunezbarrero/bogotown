export const medidas = { ancho: 6.1, fondo: 15.5, alto: 5.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MARRON = 0x5e4030, MARRON2 = 0x483024, BLANCO = 0xe4e4df, GRIS = 0xa3a19b;
  const OSCURO = 0x2a2523, VID = 0x39444a, LADR = 0x8d4f3a, NARANJA = 0xa8532c;

  // vertical wall between two plan points
  const muro = (p, q, y0, y1, m, c) =>
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], m, c);
  // panel on a wall p->q, from s0 to s1 metres, shifted outwards by off
  const panel = (p, q, s0, s1, y0, y1, off, m, c) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], l = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / l, uz = dz / l;
    muro([p[0] + ux * s0 - uz * off, p[1] + uz * s0 + ux * off],
         [p[0] + ux * s1 - uz * off, p[1] + uz * s1 + ux * off], y0, y1, m, c);
  };
  const vent = (p, q, s0, s1, y0, y1, n, marco) => {
    panel(p, q, s0, s1, y0, y1, 0.02, 'metal', marco);
    const g = 0.06, w = (s1 - s0 - g) / n;
    for (let i = 0; i < n; i++)
      panel(p, q, s0 + g + i * w, s0 + (i + 1) * w, y0 + g, y1 - g, 0.04, 'vidrio', VID);
  };

  // plan of the lot
  const A = [1.9, 3.6], C = [3.6, 5.6], D = [0, 7.3], E = [4, 14.2], F = [3.7, 15.2], G = [6.1, 15.5], B = [6.1, 0], H = [6.1, 5.6];

  // oblique facade system: t along the front, d inwards
  const L = Math.sqrt(4.2 * 4.2 + 3.6 * 3.6), ux = 4.2 / L, uz = -3.6 / L, nx = 3.6 / L, nz = 4.2 / L;
  const pt = (t, d) => {
    const tt = Math.min(t, (4.2 - nx * d) / ux);
    return [1.9 + ux * tt + nx * d, 3.6 + uz * tt + nz * d];
  };
  const prisma = (t0, t1, d0, d1, y0, y1, m, c) => {
    const a = pt(t0, d0), b = pt(t1, d0), e = pt(t1, d1), f = pt(t0, d1);
    muro(a, b, y0, y1, m, c); muro(b, e, y0, y1, m, c);
    muro(e, f, y0, y1, m, c); muro(f, a, y0, y1, m, c);
    for (const y of [y0, y1])
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [e[0], y, e[1]], [f[0], y, f[1]], m, c);
  };

  // solid cores
  caja(3.75, 6.05, 0, 3.3, 3.2, 5.7, 'liso', OSCURO);
  caja(4.1, 6.05, 0, 3.9, 5.65, 14.1, 'liso', BLANCO);

  // ---------- front volume: brown restaurant ----------
  const REC = 0.7, A2 = pt(0, REC), B2 = pt(9, REC);
  prisma(0, L, 0, REC, 0, 0.1, 'concreto', 0x8f8b84);
  muro(A2, B2, 0, 2.6, 'liso', MARRON2);
  muro(A2, C, 0, 2.6, 'ladrillo', LADR);
  muro(A, C, 2.55, 3.7, 'liso', MARRON);
  muro(B2, H, 0, 2.6, 'liso', MARRON2);
  muro(B, H, 2.55, 3.7, 'liso', MARRON);
  prisma(0, L, 0, REC, 2.55, 3.7, 'liso', MARRON);
  cuad([1.9, 3.45, 3.6], [3.6, 3.45, 5.6], [6.1, 3.45, 5.6], [6.1, 3.45, 0], 'concreto', GRIS);

  // fascia: plank joints and metal edges
  for (let i = 1; i < 16; i++) {
    const t = i * L / 16;
    panel(B, A, t - 0.015, t + 0.015, 2.62, 3.62, 0.015, 'liso', MARRON2);
  }
  panel(B, A, 0, L, 3.62, 3.7, 0.03, 'metal', 0x35271f);
  panel(B, A, 0, L, 2.55, 2.63, 0.03, 'metal', 0x35271f);
  panel(A, C, 0, 2.6, 3.62, 3.7, 0.02, 'metal', 0x35271f);
  panel(A, C, 0, 2.6, 2.55, 2.63, 0.02, 'metal', 0x35271f);

  // recessed shopfront (s runs from the right end to the left end)
  vent(B2, A2, 0.12, 1.55, 0.75, 2.45, 2, OSCURO);
  panel(B2, A2, 0.12, 1.55, 0.1, 0.75, 0.03, 'liso', NARANJA);
  vent(B2, A2, 1.7, 2.75, 0.1, 2.45, 2, 0x6b4a35);
  panel(B2, A2, 2.18, 2.21, 0.9, 1.4, 0.07, 'metal', 0xb8b8b4);
  panel(B2, A2, 2.24, 2.27, 0.9, 1.4, 0.07, 'metal', 0xb8b8b4);
  vent(B2, A2, 2.9, 4.8, 0.75, 2.45, 3, OSCURO);
  panel(B2, A2, 2.9, 4.8, 0.1, 0.75, 0.03, 'liso', NARANJA);
  for (let i = 0; i < 5; i++)
    panel(B2, A2, 3.0 + i * 0.36, 3.2 + i * 0.36, 0.28, 0.58, 0.045, 'liso', i % 2 ? 0xc98a3c : 0x6e2b20);

  // porch posts and terrace railing, open at the entrance
  for (const t of [0.05, 2.45, 3.7, 5.15]) prisma(t, t + 0.13, 0.05, 0.18, 0.1, 2.56, 'liso', MARRON2);
  for (const r of [[0.15, 2.48], [3.8, 5.18]]) {
    prisma(r[0], r[1], 0.09, 0.14, 0.95, 1.01, 'metal', OSCURO);
    prisma(r[0], r[1], 0.09, 0.14, 0.2, 0.25, 'metal', OSCURO);
    const n = Math.round((r[1] - r[0]) / 0.18);
    for (let i = 1; i < n; i++) {
      const t = r[0] + i * (r[1] - r[0]) / n;
      prisma(t - 0.012, t + 0.012, 0.1, 0.13, 0.1, 0.96, 'metal', OSCURO);
    }
  }

  // sign rising over the fascia
  caja(3.95, 6.05, 3.4, 4.4, 2.0, 2.12, 'liso', MARRON);
  aviso('frente', 4.0, 6.0, 3.95, 4.36, 1.98, 'LAS TINAJAS', {fondo: MARRON, tinta: 0xd8232a});
  aviso('frente', 4.0, 6.0, 3.7, 3.94, 1.98, 'HORNO & PARRILLA', {fondo: MARRON, tinta: 0xf0ece4});

  // ---------- rear volume: white walls with parapet ----------
  const T = 4.3;
  const borde = [H, C, D, E, F, G, H];
  for (let i = 0; i < borde.length - 1; i++) {
    const p = borde[i], q = borde[i + 1];
    muro(p, q, 0, T, 'liso', BLANCO);
    if (i < 5) {
      const l = Math.sqrt((q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2);
      panel(p, q, 0, l, T - 0.1, T, 0.02, 'liso', 0xb9bab7);
      if (i > 0) panel(p, q, 0, l, 0, 0.35, 0.02, 'concreto', 0x8a857d);
    }
  }
  const RY = 4.0;
  const losa = (a, b, c, d) =>
    cuad([a[0], RY, a[1]], [b[0], RY, b[1]], [c[0], RY, c[1]], [d[0], RY, d[1]], 'concreto', GRIS);
  losa(C, D, [6.1, 7.3], H);
  losa(D, E, [6.1, 14.2], [6.1, 7.3]);
  losa(E, F, G, [6.1, 14.2]);

  // windows on the left flank, front-left return and back
  vent(C, D, 1.2, 2.7, 1.1, 2.3, 2, 0x4a3a30);
  for (let i = 0; i < 3; i++) vent(D, E, 1.2 + i * 2.2, 2.5 + i * 2.2, 1.2, 2.3, 2, 0x4a3a30);
  panel(F, G, 0.3, 1.2, 0, 2.15, 0.03, 'metal', 0x6d6f70);
  vent(F, G, 1.45, 2.2, 1.3, 2.1, 1, 0x4a3a30);

  // small white gabled turrets above the parapet
  for (const x of [4.0, 5.72]) {
    const a = x - 0.3, b = x + 0.3, z0 = 5.54, z1 = 6.1, y = 4.68;
    caja(a, b, 3.9, y, z0, z1, 'liso', 0xeeeeea);
    for (const z of [z0, z1])
      cuad([a, y, z], [x, y, z], [b, y, z], [x, 4.93, z], 'liso', 0xeeeeea);
    cuad([a - 0.06, y - 0.03, z0 - 0.05], [x, 4.97, z0 - 0.05], [x, 4.97, z1 + 0.05], [a - 0.06, y - 0.03, z1 + 0.05], 'liso', 0xc9cac7);
    cuad([b + 0.06, y - 0.03, z0 - 0.05], [x, 4.97, z0 - 0.05], [x, 4.97, z1 + 0.05], [b + 0.06, y - 0.03, z1 + 0.05], 'liso', 0xc9cac7);
    pano('frente', x - 0.13, x + 0.13, 4.38, 4.64, z0 - 0.015, 'liso', 0x4b5560);
  }

  // rooftop kitchen equipment
  caja(4.3, 5.2, 3.95, 4.5, 8.6, 9.6, 'metal', 0xa9adae);
  caja(4.6, 4.9, 4.45, 4.8, 8.95, 9.25, 'metal', 0x8d9192);
  caja(4.7, 5.5, 3.95, 4.35, 11.6, 12.4, 'metal', 0xb5b7b5);
}
