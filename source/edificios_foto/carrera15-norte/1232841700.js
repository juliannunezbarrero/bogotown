export const medidas = { ancho: 34, fondo: 31.2, alto: 23.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xb87455, B2 = 0xa9674a, B3 = 0x9c5c42, SOF = 0x8a563f;
  const MARCO = 0x38332f, OSC = 0x363f46, GRIS = 0x5b656b, CLARO = 0x9a9c96;
  const W = 34, ZB = 31.0;      // width, back wall plane
  const ZG = 0.8;               // glass plane
  const ZS = 0.3;               // spandrel plane
  const ZP = 0.1;               // pier plane
  const SOFITO = 5.2, ROOF = 20.7, TOP = 21.1;
  const ejes = [7.7, 13.5, 20.85, 26.6];
  const hp = 0.33;
  const vanos = [
    [0.75, ejes[0] - hp], [ejes[0] + hp, ejes[1] - hp], [ejes[1] + hp, ejes[2] - hp],
    [ejes[2] + hp, ejes[3] - hp], [ejes[3] + hp, 33.3]
  ];
  const sill = k => 7.1 + 2.85 * k;
  const VH = 1.45;
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'ladrillo', c);

  // ---------- MASSING ----------
  caja(0, 26.6, 0, SOFITO, 2.3, ZB, 'ladrillo', B);
  caja(26.6, W, 0, SOFITO, 9, ZB, 'ladrillo', B);
  caja(33.4, W, 0, SOFITO, 1.5, 9, 'ladrillo', B);
  caja(0, W, SOFITO, 17.4, ZG, ZB, 'ladrillo', B);
  caja(ejes[0], ejes[3], 17.4, ROOF, ZG, ZB, 'ladrillo', B);
  caja(0, ejes[0], 17.4, ROOF, 2.5, ZB, 'ladrillo', B);
  caja(ejes[3], W, 17.4, ROOF, 2.5, ZB, 'ladrillo', B);

  // arcade ceiling
  soffit(0, W, 0, 2.3, SOFITO - 0.01, SOF);
  soffit(26.6, W, 2.3, 9, SOFITO - 0.01, 0x5f4538);

  // ---------- BASE BAND ----------
  caja(0, W, SOFITO, 6.4, 0, ZG, 'ladrillo', B);
  caja(0, W, 6.4, 7.1, ZS, ZG, 'ladrillo', B);
  inclinado(0, W, 6.4, 0, 7.1, ZS, 'ladrillo', B);
  for (const x of [0, W]) {
    cuad([x, 6.4, 0], [x, 6.4, ZS], [x, 7.1, ZS], [x, 7.05, 0.28], 'ladrillo', B);
  }

  // ---------- SPANDRELS ----------
  for (let k = 0; k < 4; k++) {
    const y0 = sill(k) + VH, y1 = sill(k + 1);
    caja(0.4, 33.6, y0, y1, ZS, ZG, 'ladrillo', B);
    soffit(0.4, 33.6, ZS, ZG, y0, SOF);
  }

  // ---------- PIERS ----------
  for (const e of ejes) caja(e - hp, e + hp, 6.4, TOP - 0.02, ZP, ZG, 'ladrillo', B);
  caja(0, 0.75, 6.4, 20.9, ZP, ZG, 'ladrillo', B);
  caja(33.3, W, 6.4, 20.9, ZP, ZG, 'ladrillo', B);

  // ---------- WINDOWS, FLOORS 2 TO 5 ----------
  const tonos = [
    [[CLARO, OSC], [CLARO, CLARO], [CLARO, CLARO], [CLARO, GRIS], [GRIS, OSC]],
    [[GRIS, OSC], [GRIS, OSC], [CLARO, CLARO], [OSC, OSC], [OSC, GRIS]],
    [[OSC, OSC], [CLARO, GRIS], [OSC, OSC], [OSC, OSC], [OSC, CLARO]],
    [[GRIS, GRIS], [OSC, OSC], [OSC, OSC], [CLARO, CLARO], [GRIS, CLARO]]
  ];
  for (let k = 0; k < 4; k++) {
    for (let b = 0; b < 5; b++) {
      const [a0, a1] = vanos[b];
      const m = (a0 + a1) / 2;
      const n = (b === 1 || b === 3) ? 2 : 3;
      const o = { marco: MARCO, grosor: 0.06, saliente: 0.06, nx: n, ny: 1 };
      ventana('frente', a0, m, sill(k), sill(k) + VH, ZG, { ...o, vidrio: tonos[k][b][0] });
      ventana('frente', m, a1, sill(k), sill(k) + VH, ZG, { ...o, vidrio: tonos[k][b][1] });
    }
  }
  // rental notices seen behind the glass
  aviso('frente', 2.1, 3.5, 7.35, 8.4, 0.72, 'SE ARRIENDA', { fondo: 0xe6e4dc, tinta: 0x333333 });
  aviso('frente', 24.0, 24.9, 10.3, 10.95, 0.72, 'ARRIENDO', { fondo: 0xe6e4dc, tinta: 0x333333 });

  // ---------- TOP FLOOR: BAYS 2 AND 4 ----------
  const s5 = 18.5, t5 = 19.85;
  for (const b of [1, 3]) {
    const [a0, a1] = vanos[b];
    ventana('frente', a0, a1, s5, t5, ZG, { vidrio: b === 1 ? GRIS : OSC, marco: MARCO, grosor: 0.06, nx: 4, ny: 1 });
    caja(a0, a1, t5, TOP, ZP, ZG, 'ladrillo', B);
    soffit(a0, a1, ZP, ZG, t5, SOF);
  }
  aviso('frente', 9.2, 10.3, 19.0, 19.6, 0.72, 'ARRIENDO', { fondo: 0xe6e4dc, tinta: 0x333333 });

  // ---------- TOP FLOOR: ARCHED WINDOW (BAY 3) ----------
  {
    const [a0, a1] = vanos[2];
    const cx = (a0 + a1) / 2, h = (a1 - a0) / 2, rise = 1.2, peak = 20.68;
    const R = (h * h + rise * rise) / (2 * rise), cy = peak - R, RO = R + 0.8;
    const A = Math.asin(h / R), N = 18;
    const P = (r, i) => {
      const t = -A + 2 * A * i / N;
      return [cx + r * Math.sin(t), cy + r * Math.cos(t)];
    };
    for (let i = 0; i < N; i++) {
      const p = P(R, i), q = P(R, i + 1), u = P(RO, i), v = P(RO, i + 1);
      // glass
      cuad([p[0], s5, 0.76], [q[0], s5, 0.76], [q[0], q[1], 0.76], [p[0], p[1], 0.76], 'vidrio', i < 9 ? GRIS : OSC);
      // brick fill up to the parapet
      cuad([p[0], p[1], ZP], [q[0], q[1], ZP], [q[0], TOP, ZP], [p[0], TOP, ZP], 'ladrillo', B);
      // projecting arch ring: front, underside, top, back
      cuad([p[0], p[1], 0], [q[0], q[1], 0], [v[0], v[1], 0], [u[0], u[1], 0], 'ladrillo', B2);
      cuad([p[0], p[1], 0], [q[0], q[1], 0], [q[0], q[1], ZG], [p[0], p[1], ZG], 'ladrillo', SOF);
      cuad([u[0], u[1], 0], [v[0], v[1], 0], [v[0], v[1], ZG], [u[0], u[1], ZG], 'ladrillo', B2);
      if (u[1] > ROOF && v[1] > ROOF) {
        cuad([u[0], ROOF, ZG], [v[0], ROOF, ZG], [v[0], v[1], ZG], [u[0], u[1], ZG], 'ladrillo', B);
      }
    }
    for (const i of [0, N]) {
      const p = P(R, i), u = P(RO, i);
      cuad([p[0], p[1], 0], [u[0], u[1], 0], [u[0], u[1], ZP], [p[0], p[1], ZP], 'ladrillo', B2);
    }
    caja(a0, a1, 20.75, TOP, ZP + 0.03, ZG, 'ladrillo', B);
    // mullions
    const nm = 6;
    for (let i = 0; i <= nm; i++) {
      const x = Math.min(a1 - 0.03, Math.max(a0 + 0.03, a0 + (a1 - a0) * i / nm));
      const y = cy + Math.sqrt(R * R - (x - cx) * (x - cx));
      caja(x - 0.03, x + 0.03, s5, y, 0.7, ZG, 'metal', MARCO);
    }
    caja(a0, a1, s5, s5 + 0.06, 0.7, ZG, 'metal', MARCO);
    caja(a0, a1, 19.42, 19.48, 0.7, ZG, 'metal', MARCO);
  }

  // ---------- TOP FLOOR: PLANTED TERRACES (BAYS 1 AND 5) ----------
  const VERDES = [0x3f5a2c, 0x4d6a34, 0x35502a, 0x587238];
  for (const b of [0, 4]) {
    const [a0, a1] = vanos[b];
    const x0 = b === 0 ? 0 : ejes[3], x1 = b === 0 ? ejes[0] : W;
    // planter behind the spandrel
    caja(a0, a1, 17.4, 18.45, ZG, 1.3, 'ladrillo', B2);
    // set-back wall with glazing
    ventana('frente', a0 + 0.3, a1 - 0.3, 17.5, 19.8, 2.5, { vidrio: OSC, marco: MARCO, nx: 5, ny: 1 });
    // beam and terrace roof
    caja(a0, a1, t5, 20.9, 0.45, 0.9, 'ladrillo', B);
    soffit(a0, a1, 0.45, 0.9, t5, SOF);
    caja(x0, x1, 20.45, ROOF, ZG, 2.5, 'concreto', 0x8b8780);
    soffit(x0, x1, 0.9, 2.5, 20.45, 0x7a5a4a);
    // side wall
    if (b === 0) caja(0, 0.4, 17.4, 20.9, ZG, 2.5, 'ladrillo', B);
    else caja(33.6, W, 17.4, 20.9, ZG, 2.5, 'ladrillo', B);
  }
  // left hedge: continuous, slightly spilling over the edge
  for (let i = 0; i < 16; i++) {
    const w = (vanos[0][1] - vanos[0][0]) / 16, x = vanos[0][0] + i * w;
    const hh = 0.5 + 0.13 * ((i * 7) % 5);
    caja(x, x + w, 18.4, 18.5 + hh, 0.36 + 0.05 * (i % 3), 1.2, 'liso', VERDES[(i * 3) % 4]);
    if (i % 3 !== 1) caja(x, x + w * 0.8, 18.2 - 0.06 * (i % 4), 18.62, 0.2, 0.42, 'liso', VERDES[(i + 1) % 4]);
  }
  // right: separate round shrubs
  for (let i = 0; i < 5; i++) {
    const c = 27.7 + i * 1.22, r = 0.42 - 0.04 * (i % 3);
    caja(c - r, c + r, 18.4, 19.15, 0.5, 1.2, 'liso', VERDES[i % 4]);
    caja(c - r * 0.65, c + r * 0.65, 19.15, 19.42, 0.6, 1.08, 'liso', VERDES[(i + 1) % 4]);
    caja(c - r * 1.2, c + r * 1.2, 18.6, 18.95, 0.58, 1.1, 'liso', VERDES[(i + 2) % 4]);
  }

  // ---------- GROUND FLOOR PIERS ----------
  const pil = [[0, 0.9], [7.25, 8.1], [13.05, 13.9], [20.4, 21.25], [26.15, 27.0], [33.0, 34]];
  for (const [a, b] of pil) caja(a, b, 0, SOFITO, 0, 2.3, 'ladrillo', B);

  const ZL = 2.3;
  const local = { marco: 0x2c2927, grosor: 0.07, saliente: 0.06 };

  // Bay 1: cafe
  caja(2.75, 3.2, 0, SOFITO, 1.95, ZL, 'ladrillo', B2);
  ventana('frente', 0.95, 2.7, 0.35, 2.85, ZL, { ...local, vidrio: OSC, nx: 2, ny: 1 });
  pano('frente', 0.95, 2.7, 2.9, 3.35, ZL - 0.05, 'liso', 0x4a3329);
  ventana('frente', 0.95, 2.7, 3.45, 5.1, ZL, { ...local, vidrio: OSC, nx: 2, ny: 1 });
  ventana('frente', 3.25, 4.9, 0.05, 2.85, ZL, { ...local, vidrio: 0x2b2f31, nx: 2, ny: 1 });
  ventana('frente', 4.9, 7.2, 0.3, 2.85, ZL, { ...local, vidrio: GRIS, nx: 3, ny: 1 });
  caja(3.2, 7.25, 2.9, 3.6, 2.05, ZL, 'liso', 0x8e8d89);
  aviso('frente', 3.25, 7.2, 2.93, 3.57, 2.03, "TOSTAO'", { fondo: 0x8e8d89, tinta: 0x2a211d });
  ventana('frente', 3.25, 7.2, 3.7, 5.1, ZL, { ...local, vidrio: OSC, nx: 4, ny: 1 });
  pano('frente', 5.1, 5.75, 0.9, 2.3, 2.2, 'liso', 0xd9d2bd);
  pano('frente', 6.35, 6.95, 0.9, 2.3, 2.2, 'liso', 0xc98a4a);

  // Bay 2: pharmacy
  caja(10.35, 10.8, 0, SOFITO, 2.0, ZL, 'ladrillo', B2);
  ventana('frente', 8.15, 10.3, 0.3, 2.7, ZL, { ...local, vidrio: GRIS, nx: 3, ny: 2 });
  ventana('frente', 10.85, 13.0, 0.05, 2.7, ZL, { ...local, vidrio: OSC, nx: 2, ny: 1 });
  caja(8.1, 13.05, 2.8, 3.45, 1.9, ZL, 'liso', 0x50306e);
  aviso('frente', 8.15, 13.0, 2.83, 3.42, 1.88, 'droguería', { fondo: 0x50306e, tinta: 0xf0ecf4 });
  ventana('frente', 8.15, 10.3, 3.55, 5.1, ZL, { ...local, vidrio: OSC, nx: 2, ny: 1 });
  ventana('frente', 10.85, 13.0, 3.55, 5.1, ZL, { ...local, vidrio: OSC, nx: 2, ny: 1 });

  // Bay 3: arched main entrance
  {
    const cx = 17.15, r = 1.95, ro = 2.3, ys = 2.1, z = 2.0, N = 16;
    caja(13.9, cx - r, 0, SOFITO, z, ZL, 'ladrillo', B2);
    caja(cx + r, 20.4, 0, SOFITO, z, ZL, 'ladrillo', B2);
    const P = (q, i) => {
      const t = Math.PI * (1 - i / N);
      return [cx + q * Math.cos(t), ys + q * Math.sin(t)];
    };
    for (let i = 0; i < N; i++) {
      const p = P(r, i), q = P(r, i + 1), u = P(ro, i), v = P(ro, i + 1);
      cuad([p[0], 0, 2.27], [q[0], 0, 2.27], [q[0], q[1], 2.27], [p[0], p[1], 2.27], 'vidrio', 0x6a7a7e);
      cuad([p[0], p[1], z], [q[0], q[1], z], [q[0], SOFITO, z], [p[0], SOFITO, z], 'ladrillo', B2);
      cuad([p[0], p[1], z - 0.04], [q[0], q[1], z - 0.04], [q[0], q[1], ZL], [p[0], p[1], ZL], 'ladrillo', SOF);
      cuad([p[0], p[1], z - 0.04], [q[0], q[1], z - 0.04], [v[0], v[1], z - 0.04], [u[0], u[1], z - 0.04], 'ladrillo', B3);
    }
    for (const d of [-1.3, -0.65, 0, 0.65, 1.3]) {
      caja(cx + d - 0.03, cx + d + 0.03, 0, ys + Math.sqrt(r * r - d * d), 2.2, ZL, 'metal', 0x8d9294);
    }
    caja(cx - r, cx + r, 2.1, 2.18, 2.2, ZL, 'metal', 0x8d9294);
    caja(cx - 1.7, cx + 1.7, 3.0, 3.06, 2.2, ZL, 'metal', 0x8d9294);
    aviso('frente', 14.4, 19.9, 4.5, 5.05, 1.94, 'Edificio Vanguardia 101', { fondo: B2, tinta: 0x33221b });
  }

  // Bay 4: green-signed shop
  caja(22.75, 23.1, 0, SOFITO, 2.0, ZL, 'ladrillo', B2);
  caja(24.85, 25.2, 0, SOFITO, 2.0, ZL, 'ladrillo', B2);
  for (const [a, b, n] of [[21.3, 22.7, 2], [23.15, 24.8, 2], [25.25, 26.1, 1]]) {
    ventana('frente', a, b, 0.25, 2.6, ZL, { ...local, vidrio: GRIS, nx: n, ny: 1 });
    ventana('frente', a, b, 3.4, 5.1, ZL, { ...local, vidrio: OSC, nx: n, ny: 1 });
  }
  caja(21.25, 26.15, 2.68, 3.3, 1.9, ZL, 'liso', 0x2f7d43);
  pano('frente', 23.0, 23.3, 2.84, 3.14, 1.88, 'liso', 0xf0f4ee);
  pano('frente', 23.42, 25.2, 2.92, 3.06, 1.88, 'liso', 0xdfeadd);

  // Bay 5: vehicle entrance, deep recess
  pano('izq', 2.3, 9, 0, SOFITO, 33.38, 'ladrillo', B3);
  caja(27.2, 33.2, 0, 3.4, 8.9, 9, 'metal', 0x3a3a3b);
  for (let i = 1; i < 8; i++) {
    caja(27.2, 33.2, i * 0.42, i * 0.42 + 0.04, 8.86, 8.9, 'metal', 0x5a5a5a);
  }
  pano('frente', 27.0, 33.4, 3.4, SOFITO, 8.98, 'liso', 0x4b3a33);

  // ---------- BACK FACADE ----------
  for (let k = 0; k < 5; k++) {
    for (let b = 0; b < 5; b++) {
      const [a0, a1] = vanos[b];
      ventana('fondo', a0 + 0.4, a1 - 0.4, sill(k), sill(k) + 1.4, ZB,
        { vidrio: (k + b) % 3 === 0 ? GRIS : OSC, marco: MARCO, nx: 4, ny: 1 });
    }
  }
  for (const b of [0, 1, 3, 4]) {
    const [a0, a1] = vanos[b];
    ventana('fondo', a0 + 0.6, a1 - 0.6, 1.4, 3.4, ZB, { vidrio: OSC, marco: MARCO, nx: 3, ny: 1 });
  }
  caja(16.2, 18.1, 0, 2.5, ZB, ZB + 0.06, 'metal', 0x4a4a4a);

  // ---------- ROOF ----------
  techo(0.3, W - 0.3, 2.5, ZB - 0.3, ROOF + 0.02, 'concreto', 0x85817a);
  caja(0, 0.3, ROOF, 20.9, 2.5, ZB, 'ladrillo', B);
  caja(W - 0.3, W, ROOF, 20.9, 2.5, ZB, 'ladrillo', B);
  caja(0.3, W - 0.3, ROOF, 20.9, ZB - 0.3, ZB, 'ladrillo', B);
  // stair and lift housing, set back out of street view
  caja(14.2, 20.2, ROOF, 23.0, 14, 19.5, 'ladrillo', B2);
  caja(14.05, 20.35, 23.0, 23.2, 13.85, 19.65, 'concreto', 0x8d8981);
  caja(15, 15.95, ROOF, 22.8, 13.94, 14, 'metal', 0x55585a);
  ventana('frente', 17, 19.4, 21.7, 22.5, 14, { vidrio: OSC, marco: MARCO, nx: 3, ny: 1 });
  // skylights and equipment
  for (const x of [6, 25]) {
    caja(x, x + 3, ROOF, 21.05, 15, 19, 'concreto', 0x99958d);
    techo(x + 0.15, x + 2.85, 15.15, 18.85, 21.07, 'vidrio', 0x6f8087);
  }
  caja(9.5, 11, ROOF, 21.7, 23, 24.4, 'metal', 0x9a9d9e);
  caja(23, 24.4, ROOF, 21.6, 23.5, 24.8, 'metal', 0x9a9d9e);
}
