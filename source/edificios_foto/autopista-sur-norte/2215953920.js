export const medidas = { ancho: 28.5, fondo: 120.2, alto: 22.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e7e9, JOINT = 0xb9bcc0, DARK = 0x2a3336, STEEL = 0x8f999e;
  const FROST = 0xb9cec8, FROST2 = 0x8fa9a6, BLUE = 0x10188c, WOOD = 0xa98253, NAVY = 0x14263f;
  const XV = 14.6, XU = 18.5, XE = 28.5, H = 8.2, ZF = 32, ZB = 119.2;

  // ---------- helpers ----------
  const disco = (cx, cy, r, z, mat, col) => {
    const n = 28, p = [];
    for (let i = 0; i <= n; i++) {
      const a = i / n * Math.PI * 2;
      p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, z]);
    }
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], p[i], p[i + 1], p[i + 2], mat, col);
  };
  const trazo = (cx, cy, r, z, a, b, w) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    const q = (x, y) => [cx + x * r, cy + y * r, z];
    cuad(q(a[0] + nx, a[1] + ny), q(b[0] + nx, b[1] + ny), q(b[0] - nx, b[1] - ny), q(a[0] - nx, a[1] - ny), 'liso', 0xf4f6f8);
  };
  const logoVW = (cx, cy, r, z) => {
    caja(cx - r * 0.68, cx + r * 0.68, cy - r * 0.68, cy + r * 0.68, z - 0.08, z, 'metal', 0x9aa1a8);
    disco(cx, cy, r, z - 0.09, 'liso', 0xf0f2f4);
    disco(cx, cy, r * 0.91, z - 0.105, 'liso', NAVY);
    const t = z - 0.12, w = 0.17;
    trazo(cx, cy, r, t, [-0.36, 0.83], [0, 0.08], w);
    trazo(cx, cy, r, t, [0.36, 0.83], [0, 0.08], w);
    trazo(cx, cy, r, t, [-0.74, 0.5], [-0.35, -0.76], w);
    trazo(cx, cy, r, t, [-0.35, -0.76], [0, -0.06], w);
    trazo(cx, cy, r, t, [0, -0.06], [0.35, -0.76], w);
    trazo(cx, cy, r, t, [0.35, -0.76], [0.74, 0.5], w);
  };
  const cilindro = (cx, cz, r0, r1, y0, y1, col) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      cuad([cx + Math.cos(a) * r0, y0, cz + Math.sin(a) * r0], [cx + Math.cos(b) * r0, y0, cz + Math.sin(b) * r0],
           [cx + Math.cos(b) * r1, y1, cz + Math.sin(b) * r1], [cx + Math.cos(a) * r1, y1, cz + Math.sin(a) * r1], 'metal', col);
    }
  };

  // ---------- main volumes ----------
  caja(0, XV, 0, 7.6, 0.6, ZF, 'liso', 0xdcdee0);
  caja(XV, XU, 0, 7.6, 1.5, ZF, 'liso', 0xc4c8ca);
  caja(XU, XE, 0, 7.6, 0.9, ZF, 'liso', 0xd4d8d8);

  // ---------- VOLKSWAGEN: white portal frame ----------
  const GL = 1.76, GR = 12.85, GT = 5.95;
  caja(0, GL, 0, H, 0, 0.6, 'liso', W);
  caja(GR, XV, 0, H, 0, 0.6, 'liso', W);
  caja(GL, GR, GT, H, 0, 0.6, 'liso', W);
  // panel joints
  for (const y of [1.2, 2.4, 3.6, 4.8, 5.95]) {
    pano('frente', 0, GL, y, y + 0.025, -0.012, 'liso', JOINT);
    pano('frente', GR, XV, y, y + 0.025, -0.012, 'liso', JOINT);
  }
  pano('frente', 0, XV, 7.05, 7.075, -0.012, 'liso', JOINT);
  for (const x of [1.76, 4.4, 7.4, 10.3, 12.85]) pano('frente', x, x + 0.025, GT, H, -0.012, 'liso', JOINT);
  caja(0, XV, H, H + 0.05, 0, 0.6, 'metal', 0xc9ccd0);

  // recessed curtain wall
  pano('frente', GL, GR, 0.12, GT, 0.57, 'vidrio', DARK);
  pano('frente', GL, GR, 4.65, GT, 0.555, 'vidrio', 0x55646a);
  caja(GL, GR, 0, 0.14, 0.4, 0.6, 'concreto', 0x8d8a86);
  caja(GL, GR, 4.62, 4.67, 0.5, 0.6, 'metal', 0x6d777b);
  for (const x of [3.3, 5.2, 7.2, 9.07, 10.95]) caja(x - 0.025, x + 0.025, 0.12, GT, 0.47, 0.6, 'metal', 0x9ba5a5);
  // frosted vinyl with the T-Cross advert
  pano('frente', 11.02, GR, 0.15, 1.95, 0.54, 'liso', 0x7d8486);
  aviso('frente', 11.08, 12.8, 0.72, 1.12, 0.525, 'NUEVO T-CROSS', {fondo: 0x7d8486, tinta: 0x1c2022});
  aviso('frente', 11.08, 12.5, 1.2, 1.42, 0.525, 'DESCUBRE QUE LO QUE AMASTE', {fondo: 0x7d8486, tinta: 0x24282a});
  // blue poster behind the glass
  aviso('frente', 7.8, 9.0, 2.35, 3.1, 0.525, 'Volkswagen', {fondo: 0x1c3f78, tinta: 0x9fc0e8});

  // projecting entrance portal
  const PL = 2.8, PR = 7.7, OL = 4.45, OR = 6.95, PT = 4.75, OT = 3.05, PZ = -0.6;
  caja(PL, OL, 0, PT, PZ, 0.6, 'liso', 0xecedef);
  caja(OR, PR, 0, PT, PZ, 0.6, 'liso', 0xecedef);
  caja(OL, OR, OT, PT, PZ, 0.6, 'liso', 0xecedef);
  pano('frente', OL, OL + 0.025, OT, PT, PZ - 0.012, 'liso', JOINT);
  pano('frente', PL, OL, OT, OT + 0.025, PZ - 0.012, 'liso', JOINT);
  pano('frente', OR, PR, OT, OT + 0.025, PZ - 0.012, 'liso', JOINT);
  ventana('frente', OL, OR, 0.05, OT, 0.5, {vidrio: 0x161c1f, marco: 0x3a4043, nx: 4, ny: 1, grosor: 0.05});
  logoVW(3.55, 3.95, 0.46, PZ);

  // Autonal sign box and big logo
  caja(1.72, 5.3, 6.5, 7.42, -0.16, 0, 'liso', 0xd9dbde);
  aviso('frente', 1.76, 5.26, 6.54, 7.38, -0.175, 'Autonal', {fondo: 0xe2e4e6, tinta: 0x14181b});
  logoVW(12.85, 7.15, 0.6, 0);

  // ---------- USADOS: louvred bay ----------
  const DR = 16.55;
  caja(XV, XU, 3.0, H, 0.3, 1.5, 'liso', 0x7e8588);
  caja(DR, XU, 0, 3.0, 0.3, 1.5, 'liso', 0x7e8588);
  for (let i = 0; i < 31; i++) {
    const y = 3.12 + i * 0.16;
    caja(XV + 0.05, XU - 0.1, y, y + 0.085, 0.18, 0.3, 'metal', 0xc6cacc);
  }
  for (let i = 0; i < 17; i++) {
    const y = 0.25 + i * 0.16;
    caja(DR, XU - 0.1, y, y + 0.085, 0.18, 0.3, 'metal', 0xc6cacc);
  }
  // pale curved field behind the lettering
  const arco = t => 7.05 - 1.0 * Math.sin(Math.PI * Math.min(1, t * 0.86));
  for (let i = 0; i < 12; i++) {
    const t0 = i / 12, t1 = (i + 1) / 12, x0 = XV + 0.05, w = XU - 0.15 - x0;
    cuad([x0 + w * t0, arco(t0), 0.165], [x0 + w * t1, arco(t1), 0.165], [x0 + w * t1, 8.1, 0.165], [x0 + w * t0, 8.1, 0.165], 'liso', 0xd5d9da);
  }
  // white steel frame
  caja(XV, XV + 0.09, 0, H, 0.08, 0.3, 'metal', 0xe4e6e7);
  caja(DR - 0.04, DR + 0.04, 0, H, 0.12, 0.3, 'metal', 0xdfe2e3);
  caja(XU - 0.34, XU - 0.27, 0, H, 0.06, 0.3, 'metal', 0xe8eaeb);
  caja(XU - 0.09, XU, 0, H, 0.06, 0.3, 'metal', 0xe8eaeb);
  for (let i = 0; i < 20; i++) {
    const y = 0.1 + i * 0.4;
    cuad([XU - 0.3, y, 0.08], [XU - 0.05, y + 0.36, 0.08], [XU - 0.05, y + 0.4, 0.08], [XU - 0.3, y + 0.04, 0.08], 'metal', 0xe8eaeb);
  }
  caja(XV, XU, H - 0.08, H + 0.04, 0.08, 0.4, 'metal', 0xe4e6e7);
  caja(XV, XU, 2.95, 3.08, 0.1, 0.3, 'metal', 0xe4e6e7);
  aviso('frente', 14.75, 18.1, 7.2, 7.95, 0.11, 'usados', {fondo: 0xd5d9da, tinta: 0x858c92});
  aviso('frente', 16.8, 18.1, 6.75, 7.12, 0.11, 'autonal', {fondo: 0xd5d9da, tinta: 0x2b62b4});
  caja(16.95, 17.75, 2.15, 2.6, 0.13, 0.2, 'liso', 0x2c6fae);
  // recessed door
  ventana('frente', XV + 0.12, DR - 0.06, 0.03, 2.95, 1.48, {vidrio: 0x1b2022, marco: 0xb9bdbf, nx: 2, ny: 1});
  // roof floodlights over the bay
  for (const x of [15.2, 17.0]) caja(x, x + 0.3, H, H + 0.2, 0.1, 0.4, 'metal', 0x60676b);

  // ---------- VOLVO: frosted glass box ----------
  const VE = 28.2, BL = 23.7, BR = 27.35, YB = 2.55, YM = 5.4;
  const E1 = 19.2, E2 = 22.9, S1 = 24.55, S2 = 27.3;
  caja(XU, VE, YB, H, 0.15, 0.9, 'liso', 0x9fb3b0);
  caja(XU, E1, 0, YB, 0.15, 0.9, 'liso', 0x9fb3b0);
  caja(E2, S1, 0, YB, 0.15, 0.9, 'liso', 0x9fb3b0);
  caja(S2, VE, 0, YB, 0.15, 0.9, 'liso', 0x9fb3b0);
  caja(VE, XE, 0, H + 0.1, 0.05, 0.9, 'liso', 0xe3e4e5);
  const franja = (a, b, n, c0, c1) => {
    rejilla(a, b, YB, YM, n, 1, (x0, x1, y0, y1) => pano('frente', x0, x1, y0, y1, 0.13, 'vidrio', c1), {margenX: 0.02, margenY: 0.02});
    rejilla(a, b, YM, H, n, 1, (x0, x1, y0, y1) => pano('frente', x0, x1, y0, y1, 0.13, 'vidrio', c0), {margenX: 0.02, margenY: 0.02});
    for (let i = 0; i <= n; i++) {
      const x = Math.min(VE - 0.03, a + (b - a) * i / n);
      caja(x, x + 0.03, YB, H, 0.07, 0.15, 'metal', c0 === BLUE ? 0x0c1160 : 0xd3dedb);
    }
  };
  franja(XU, BL, 6, FROST, FROST2);
  franja(BR, VE, 1, FROST, FROST2);
  // the blue panel stands slightly forward
  caja(BL, BR, YB - 0.03, H + 0.02, 0.04, 0.15, 'liso', BLUE);
  rejilla(BL, BR, YB, H, 4, 2, (x0, x1, y0, y1) => pano('frente', x0, x1, y0, y1, 0.02, 'vidrio', 0x1520a4), {margenX: 0.012, margenY: 0.012});
  aviso('frente', 24.0, 27.05, 6.75, 7.55, 0.0, 'VOLVO', {fondo: BLUE, tinta: 0xe9ecef});
  caja(XU, BL, YM - 0.02, YM + 0.02, 0.09, 0.15, 'metal', 0xc4d1ce);
  caja(BR, VE, YM - 0.02, YM + 0.02, 0.09, 0.15, 'metal', 0xc4d1ce);
  caja(XU, VE, YB - 0.05, YB + 0.03, 0.05, 0.15, 'metal', 0xcfdad7);
  caja(XU, VE, H, H + 0.06, 0.05, 0.9, 'metal', 0xb8c4c2);
  // ground-floor frosted panes
  pano('frente', XU + 0.02, E1, 0.12, YB - 0.06, 0.13, 'vidrio', 0x9aa99a);
  pano('frente', E2, 23.7, 0.12, YB - 0.06, 0.13, 'vidrio', FROST2);
  pano('frente', 23.74, S1, 0.12, YB - 0.06, 0.13, 'vidrio', FROST2);
  pano('frente', S2, VE, 0.12, YB - 0.06, 0.13, 'vidrio', FROST2);
  caja(23.7, 23.74, 0, YB, 0.08, 0.15, 'metal', 0xd3dedb);
  // timber entrance frame
  caja(E1, E1 + 0.3, 0, YB, -0.06, 0.9, 'liso', WOOD);
  caja(E2 - 0.3, E2, 0, YB, -0.06, 0.9, 'liso', WOOD);
  caja(E1, E2, YB - 0.16, YB + 0.02, -0.06, 0.9, 'liso', WOOD);
  ventana('frente', E1 + 0.3, E2 - 0.3, 0.03, YB - 0.16, 0.85, {vidrio: 0x1d2322, marco: 0x2b2e2e, nx: 4, ny: 1, grosor: 0.05});
  aviso('frente', 19.62, 20.65, 1.3, 1.65, 0.77, 'Autonal', {fondo: 0x1d2322, tinta: 0xf0f0ea});
  // showroom window
  caja(S1, S1 + 0.12, 0, YB, 0.0, 0.9, 'liso', WOOD);
  caja(S2 - 0.08, S2, 0, YB, 0.0, 0.9, 'liso', WOOD);
  ventana('frente', S1 + 0.12, S2 - 0.08, 0.1, YB - 0.05, 0.75, {vidrio: 0x1a1f20, marco: 0x2b2e2e, nx: 2, ny: 1, grosor: 0.05});
  caja(S1, S2, 0, 0.12, 0.3, 0.9, 'concreto', 0x85827e);

  // ---------- front block roof ----------
  techo(0.2, XE - 0.2, 1.5, ZF - 0.2, 7.62, 'concreto', 0x9b9c9a);
  caja(0, 0.2, 7.6, H, 0.6, ZF, 'liso', W);
  caja(XE - 0.2, XE, 7.6, H, 0.9, ZF, 'liso', 0xdfe1e2);
  caja(0, XE, 7.6, H, ZF - 0.2, ZF, 'liso', 0xd6d8da);
  caja(XV - 0.1, XV + 0.1, 7.6, H, 0.6, ZF - 0.2, 'liso', 0xd6d8da);
  caja(XU - 0.1, XU + 0.1, 7.6, H, 0.9, ZF - 0.2, 'liso', 0xd6d8da);
  for (const z of [9, 16, 23]) {
    caja(3, 6, 7.6, 7.95, z, z + 1.6, 'metal', 0xc5c9cb);
    techo(3.1, 5.9, z + 0.1, z + 1.5, 7.97, 'vidrio', 0x9fb6bd);
    caja(8.5, 11.5, 7.6, 7.95, z, z + 1.6, 'metal', 0xc5c9cb);
    techo(8.6, 11.4, z + 0.1, z + 1.5, 7.97, 'vidrio', 0x9fb6bd);
  }
  for (const z of [12, 15.5, 24]) {
    caja(22, 24, 7.6, 8.7, z, z + 1.8, 'metal', 0xb4babc);
    caja(22.3, 23.7, 8.7, 8.8, z + 0.3, z + 1.5, 'metal', 0x60686b);
  }

  // side party walls: panel joints
  for (const y of [2.4, 4.8]) {
    pano('izq', 0.6, ZF, y, y + 0.03, 0.004, 'liso', JOINT);
    pano('der', 0.9, ZF, y, y + 0.03, XE - 0.004, 'liso', JOINT);
  }

  // ---------- rear workshop with pitched bays ----------
  const HW = 6, NB = 8, dz = (ZB - ZF) / NB, PK = 7.4;
  caja(0, XE, 0, HW, ZF, ZB, 'concreto', 0xc3c2bd);
  for (let i = 0; i < NB; i++) {
    const a = ZF + i * dz, m = a + dz / 2, b = a + dz;
    inclinado(0, XE, HW, a, PK, m, 'metal', 0xa7adaf);
    inclinado(0, XE, PK, m, HW, b, 'metal', 0x9da4a6);
    for (const x of [0, XE]) cuad([x, HW, a], [x, HW, b], [x, PK, m], [x, (HW + PK) / 2, (a + m) / 2], 'concreto', 0xc3c2bd);
    // translucent roof strips
    for (const x of [4, 13, 22]) {
      const k = (PK - HW) / (dz / 2);
      inclinado(x, x + 1.4, HW + k * 1 + 0.03, a + 1, HW + k * 4.4 + 0.03, a + 4.4, 'vidrio', 0xb7c6c8);
    }
    // concrete pilasters flush in the lot
    if (i > 0) {
      pano('izq', a - 0.15, a + 0.15, 0, HW, -0.0, 'concreto', 0xaeada8);
      pano('der', a - 0.15, a + 0.15, 0, HW, XE, 'concreto', 0xaeada8);
    }
  }

  // back facade
  rejilla(1, XE - 1, 3.9, 5.3, 6, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x3b494e, marco: 0x8d9497, nx: 3, ny: 1}), {margenX: 0.4, margenY: 0});
  caja(4, 9, 0, 3.5, ZB, ZB + 0.08, 'metal', 0x9aa1a4);
  caja(18, 23, 0, 3.5, ZB, ZB + 0.08, 'metal', 0x9aa1a4);
  for (let i = 1; i < 9; i++) {
    pano('fondo', 4, 9, i * 0.38, i * 0.38 + 0.04, ZB + 0.095, 'metal', 0x6f777a);
    pano('fondo', 18, 23, i * 0.38, i * 0.38 + 0.04, ZB + 0.095, 'metal', 0x6f777a);
  }
  ventana('fondo', 12.8, 13.8, 0.05, 2.2, ZB, {vidrio: 0x3b494e, marco: 0x6f777a});

  // ---------- rooftop billboard on its steel mast ----------
  const MX = 17.2, MZ = 5.6, B0 = 17.4, B1 = 22.6, Z0 = 5.0, Z1 = 16.2;
  cilindro(MX, MZ, 0.5, 0.42, 7.55, 17.0, STEEL);
  cilindro(MX, MZ, 0.62, 0.62, 12.3, 12.5, 0x7d878c);
  techo(MX - 0.42, MX + 0.42, MZ - 0.42, MZ + 0.42, 12.5, 'metal', 0x7d878c);
  cilindro(MX, MZ, 0.62, 0.62, 16.3, 16.6, 0x7d878c);
  caja(MX - 0.25, MX + 0.25, 16.7, 17.2, Z0 - 0.4, Z1, 'metal', STEEL);
  for (let i = 0; i < 7; i++) {
    const z = Z0 + 0.1 + i * 1.82;
    caja(MX - 2.6, MX + 2.6, 17.2, 17.32, z - 0.06, z + 0.06, 'metal', 0x7f898d);
    for (const s of [-1, 1]) caja(MX + s * 0.82 - 0.05, MX + s * 0.82 + 0.05, 17.3, B1 - 0.1, z - 0.05, z + 0.05, 'metal', 0x6e787c);
    for (const y of [18.6, 20.2, 21.8]) caja(MX - 0.85, MX + 0.85, y, y + 0.07, z - 0.035, z + 0.035, 'metal', 0x6e787c);
  }
  for (const x of [-2.6, -1.8, 1.72, 2.52]) caja(MX + x, MX + x + 0.08, 17.3, 17.38, Z0, Z1, 'metal', 0x7f898d);
  caja(MX - 1.0, MX - 0.86, 17.3, B1, Z0, Z1, 'liso', 0xe9ebee);
  caja(MX + 0.86, MX + 1.0, 17.3, B1, Z0, Z1, 'liso', 0xe9ebee);
  const cartel = (cara, p, s, pole) => {
    // pole: true when the "60" sits at the street end of the panel
    const n0 = pole ? 5.2 : 12.2, c = pole ? 10.0 : 10.9, t0 = pole ? 12.4 : 5.2;
    aviso(cara, n0, n0 + 3.8, 19.0, 21.0, p + s * 0.02, '60', {fondo: 0xe9ebee, tinta: 0x3f74b8});
    aviso(cara, n0 + 0.4, n0 + 3.4, 21.1, 21.9, p + s * 0.02, 'autonal', {fondo: 0xe9ebee, tinta: 0x55636f});
    aviso(cara, t0, t0 + 3.6, 20.3, 21.1, p + s * 0.02, 'Cada viaje,', {fondo: 0xe9ebee, tinta: 0x5c7391});
    aviso(cara, t0, t0 + 3.6, 19.4, 20.2, p + s * 0.02, 'cada historia.', {fondo: 0xe9ebee, tinta: 0x5c7391});
    pano(cara, t0 + 0.2, t0 + 3.3, 18.5, 19.0, p + s * 0.02, 'liso', 0x4a55b0);
    // circular picture
    const aro = (r, d, col) => {
      const q = [];
      for (let i = 0; i <= 20; i++) {
        const a = i / 20 * Math.PI * 2;
        q.push([p + s * d, 20 + Math.sin(a) * r, c + Math.cos(a) * r]);
      }
      for (let i = 0; i < 20; i += 2) cuad([p + s * d, 20, c], q[i], q[i + 1], q[i + 2], 'liso', col);
    };
    aro(1.75, 0.03, 0x6fa3d8);
    aro(1.35, 0.045, 0x8a8f96);
  };
  cartel('izq', MX - 1.0, -1, true);
  cartel('der', MX + 1.0, 1, false);
  // floodlight arms
  for (const z of [6.5, 10.5, 14.5]) for (const s of [-1, 1]) {
    const x0 = MX + s * 2.5, x1 = MX + s * 3.7;
    caja(Math.min(x0, x1), Math.max(x0, x1), 17.3, 17.36, z - 0.03, z + 0.03, 'metal', 0x6e787c);
    caja(x1 - 0.12, x1 + 0.12, 17.3, 17.58, z - 0.15, z + 0.15, 'metal', 0x3c4245);
  }
  // mast ladder
  for (const x of [-0.22, 0.18]) caja(MX + x, MX + x + 0.04, 7.6, 17.2, MZ + 0.62, MZ + 0.66, 'metal', 0x9aa3a7);
  for (let i = 0; i < 24; i++) caja(MX - 0.2, MX + 0.2, 7.9 + i * 0.38, 7.93 + i * 0.38, MZ + 0.62, MZ + 0.65, 'metal', 0x9aa3a7);
  for (const y of [8.5, 11, 14, 16.2]) caja(MX - 0.04, MX + 0.04, y, y + 0.05, MZ + 0.3, MZ + 0.64, 'metal', 0x9aa3a7);
}
