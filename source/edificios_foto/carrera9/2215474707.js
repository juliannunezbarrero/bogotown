export const medidas = { ancho: 15.6, fondo: 10.0, alto: 9.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xa59b7c, CREMA = 0xb9b494, MANCHA = 0x3a372f, ZINC = 0x8b8c88;
  const GRIS = 0xb4b3a6, POSTE = 0x51473d, BLOQUE = 0xa98f6b, AZUL = 0x27438c;

  // ---------- Rear warehouse with gabled, weathered wall ----------
  const X0 = 0.24, X1 = 13.9, XP = 5.6, ZF = 6.8, ZB = 9.93;
  const YB = 8.0, YL = 8.15, YR = 8.1, YP = 9.8;
  const techoY = x => x < XP ? YL + (YP - YL) * (x - X0) / (XP - X0)
                             : YP + (YR - YP) * (x - XP) / (X1 - XP);
  caja(X0, X1, 0, YB, ZF, ZB, 'concreto', MURO);
  for (const z of [ZF, ZB]) {
    cuad([X0, YB, z], [XP, YB, z], [XP, YP, z], [X0, YL, z], 'concreto', MURO);
    cuad([XP, YB, z], [X1, YB, z], [X1, YR, z], [XP, YP, z], 'concreto', MURO);
  }
  cuad([X0, YB, ZF], [X0, YB, ZB], [X0, YL, ZB], [X0, YL, ZF], 'concreto', MURO);
  cuad([X1, YB, ZF], [X1, YB, ZB], [X1, YR, ZB], [X1, YR, ZF], 'concreto', MURO);
  // Roof slopes
  cuad([X0, YL + 0.06, ZF - 0.05], [XP, YP + 0.06, ZF - 0.05], [XP, YP + 0.06, ZB + 0.03], [X0, YL + 0.06, ZB + 0.03], 'metal', 0x77756e);
  cuad([XP, YP + 0.06, ZF - 0.05], [X1, YR + 0.06, ZF - 0.05], [X1, YR + 0.06, ZB + 0.03], [XP, YP + 0.06, ZB + 0.03], 'metal', 0x77756e);
  // Dark roof edges, front and back
  for (const z of [ZF - 0.05, ZB + 0.03]) {
    cuad([X0, YL - 0.1, z], [XP, YP - 0.1, z], [XP, YP + 0.06, z], [X0, YL + 0.06, z], 'concreto', 0x45423a);
    cuad([XP, YP - 0.1, z], [X1, YR - 0.1, z], [X1, YR + 0.06, z], [XP, YP + 0.06, z], 'concreto', 0x45423a);
  }
  // Corrugation ribs
  for (let i = 1; i < 6; i++) {
    const z = ZF + i * (ZB - ZF) / 6;
    cuad([X0, YL + 0.075, z], [XP, YP + 0.075, z], [XP, YP + 0.075, z + 0.08], [X0, YL + 0.075, z + 0.08], 'metal', 0x5f5d57);
    cuad([XP, YP + 0.075, z], [X1, YR + 0.075, z], [X1, YR + 0.075, z + 0.08], [XP, YP + 0.075, z + 0.08], 'metal', 0x5f5d57);
  }

  // Deterministic stains
  let s = 17;
  const r = () => { s = (s * 1103 + 7919) % 65521; return s / 65521; };
  const tonos = [MANCHA, 0x4d493d, 0x69614e, 0x7d745c];
  const zs = ZF - 0.02;
  for (let i = 0; i < 330; i++) {
    const x = 0.6 + r() * 12.7;
    const top = techoY(x) - 0.5;
    const y = 4.9 + r() * (top - 4.9);
    const w = 0.07 + r() * 0.24, h = 0.05 + r() * 0.17;
    cuad([x - w, y - h * r(), zs], [x + w * r(), y - h, zs], [x + w, y + h * r(), zs], [x - w * r(), y + h, zs],
      'concreto', tonos[Math.floor(r() * 4)]);
  }
  // Damp streaks running down from the roof edge
  for (let i = 0; i < 54; i++) {
    const x = 0.32 + i * 0.249, w = 0.1 + r() * 0.12;
    const l = 0.2 + r() * 0.65 + (x > 12.3 || x < 1.6 ? 0.9 : 0);
    const xa = Math.min(x + w, X1 - 0.02);
    cuad([x + 0.04, techoY(x) - l, zs - 0.005], [xa - 0.03, techoY(xa) - l, zs - 0.005],
      [xa, techoY(xa) - 0.05, zs - 0.005], [x, techoY(x) - 0.05, zs - 0.005], 'concreto', tonos[i % 3]);
  }
  // Damp streaks on the right flank
  for (let i = 0; i < 9; i++) {
    const z = ZF + 0.1 + i * 0.33;
    pano('der', z, z + 0.16, 6.3 + r(), YB, X1 + 0.015, 'concreto', tonos[i % 3]);
  }

  // ---------- Low technical building ----------
  const A0 = 3.27, A1 = 15.45, FZ = 3.0, H = 4.2;
  caja(A0, A1, 0, H, FZ, ZF, 'concreto', CREMA);
  caja(X1, A1, 0, H, ZF, ZB, 'concreto', CREMA);
  techo(X1, A1, ZF, ZB, H + 0.02, 'metal', ZINC);
  inclinado(A0, A1, H + 0.08, FZ - 0.15, H + 0.5, ZF, 'metal', ZINC);
  for (const x of [A0, A1]) {
    cuad([x, H, FZ], [x, H, ZF], [x, H + 0.5, ZF], [x, H + 0.08, FZ], 'concreto', CREMA);
  }
  pano('fondo', X1, A1, H, H + 0.5, ZF, 'concreto', CREMA);
  caja(A0, A1, H - 0.08, H + 0.08, FZ - 0.15, FZ, 'concreto', 0x77736a);
  for (let i = 0; i < 24; i++) {
    const x = A0 + 0.2 + i * 0.5;
    inclinado(x, x + 0.08, H + 0.1, FZ - 0.15, H + 0.52, ZF, 'metal', 0x6d6e6b);
  }
  // Conduit under the eave
  caja(A0, A1, 3.93, 3.98, FZ - 0.05, FZ, 'metal', 0x75756f);

  // Yard slab
  caja(A0, A1, 0, 0.1, 0.16, FZ, 'concreto', 0x8d8a82);

  // Red brick area and glazed opening on the left
  pano('frente', 3.5, 5.5, 0.1, 3.5, FZ - 0.015, 'ladrillo', 0x8d5140);
  ventana('frente', 3.6, 5.4, 0.9, 3.3, FZ - 0.02, {vidrio: 0x39444a, marco: 0x8a3d34, nx: 3, ny: 3});

  // White equipment cabinets with glazed doors
  caja(5.8, 7.05, 0.1, 3.45, 2.1, FZ, 'metal', 0xc6c8c2);
  caja(7.12, 8.3, 0.1, 3.35, 2.2, FZ, 'metal', 0xb9bdb9);
  pano('frente', 5.92, 6.4, 0.4, 3.25, 2.085, 'vidrio', 0xd3d4ce);
  pano('frente', 6.46, 6.94, 0.4, 3.25, 2.085, 'vidrio', 0xd3d4ce);
  pano('frente', 7.25, 8.17, 0.4, 3.15, 2.185, 'vidrio', 0xcbcec9);
  caja(8.35, 8.7, 0.1, 2.9, 2.5, FZ, 'metal', 0xd1d2cd);

  // Louvred opening next to the shelter
  ventana('frente', 8.78, 9.32, 2.35, 3.65, FZ, {vidrio: 0x34383a, marco: 0xc0bda9, nx: 1, ny: 8});

  // Grey equipment shelter
  const CZ = 2.0;
  caja(9.45, 14.4, 0.1, 3.75, CZ, FZ, 'liso', GRIS);
  caja(9.4, 14.45, 3.75, 3.83, CZ - 0.06, FZ, 'metal', 0x98978d);
  for (const x of [10.7, 11.85, 13.75]) caja(x, x + 0.04, 0.15, 3.7, CZ - 0.025, CZ, 'metal', 0x8b8a80);
  caja(10.74, 11.85, 2.95, 2.99, CZ - 0.025, CZ, 'metal', 0x8b8a80);
  caja(11.6, 11.7, 1.7, 1.95, CZ - 0.05, CZ, 'metal', 0x4a4a48);
  ventana('frente', 12.1, 13.5, 3.05, 3.6, CZ, {vidrio: 0x34383a, marco: 0xc4c1b0, nx: 1, ny: 5});
  ventana('frente', 12.1, 13.5, 0.5, 2.65, CZ, {vidrio: 0x7d837e, marco: 0xaaa99d, nx: 2, ny: 1});
  // Glazed shelter panels, tinted close to the grey cladding
  const PANEL = {vidrio: 0x9a9d95, marco: 0xaaa99d, grosor: 0.05, saliente: 0.03};
  ventana('frente', 9.65, 10.55, 0.5, 3.5, CZ, PANEL);
  ventana('frente', 10.85, 11.5, 0.5, 2.85, CZ, PANEL);
  ventana('frente', 13.86, 14.32, 0.5, 3.5, CZ, PANEL);

  // Blue gate and brick pier at the right end
  caja(14.5, 15.35, 0.1, 3.45, FZ - 0.08, FZ, 'metal', AZUL);
  ventana('frente', 14.56, 15.29, 0.3, 3.35, FZ - 0.08, {vidrio: 0x2b4175, marco: AZUL, nx: 3, ny: 6});
  caja(14.45, 15.4, 3.45, 3.6, FZ - 0.12, FZ, 'concreto', 0x918b78);

  // Lamps under the eave
  for (const x of [5.6, 11.8, 14.9]) {
    caja(x, x + 0.22, 3.99, 4.12, FZ - 0.3, FZ, 'metal', 0xd2d3cf);
  }

  // ---------- Front boundary: block wall, posts, mesh ----------
  const W0 = 0.18, W1 = 0.36, WH = 1.4;
  caja(A0, A1, 0, WH, W0, W1, 'concreto', BLOQUE);
  caja(A0, A1, WH, WH + 0.05, W0 - 0.02, W1 + 0.02, 'concreto', 0x7d735f);
  for (let j = 0; j < 5; j++) {
    const y = 0.02 + j * 0.28;
    pano('frente', 8.2, A1, y, y + 0.02, W0 - 0.008, 'liso', 0x75664e);
    for (let x = 8.3 + (j % 2) * 0.25; x < A1 - 0.05; x += 0.5) {
      pano('frente', x, x + 0.02, y, y + 0.28, W0 - 0.008, 'liso', 0x75664e);
      if ((Math.round(x * 4) + j * 3) % 5 === 0 && x + 0.48 < A1)
        pano('frente', x + 0.02, x + 0.48, y + 0.02, y + 0.27, W0 - 0.006, 'concreto', 0x8c7352);
    }
  }
  // Slightly leaning timber posts
  const postes = [3.3, 5.1, 7.35, 9.85, 12.4, 15.1];
  postes.forEach((x, i) => {
    const d = i === 0 ? 0 : (i % 2 ? -0.08 : 0.08);
    const z0 = 0.15, z1 = 0.25;
    const b = x + 0.13, h = 3.4;
    cuad([x, 0, z0], [b, 0, z0], [b + d, h, z0], [x + d, h, z0], 'concreto', POSTE);
    cuad([x, 0, z1], [b, 0, z1], [b + d, h, z1], [x + d, h, z1], 'concreto', POSTE);
    cuad([x, 0, z0], [x, 0, z1], [x + d, h, z1], [x + d, h, z0], 'concreto', POSTE);
    cuad([b, 0, z0], [b, 0, z1], [b + d, h, z1], [b + d, h, z0], 'concreto', POSTE);
  });
  // Wire mesh
  for (const y of [1.75, 2.15, 2.55, 2.95, 3.25]) {
    caja(A0, A1, y, y + 0.016, 0.21, 0.226, 'metal', 0x85867f);
    caja(A0, A0 + 0.016, y, y + 0.016, 0.21, FZ, 'metal', 0x85867f);
    caja(A1 - 0.016, A1, y, y + 0.016, 0.21, FZ, 'metal', 0x85867f);
  }
  for (let i = 0; i < 40; i++) {
    const x = A0 + 0.03 + i * 0.31;
    pano('frente', x, x + 0.012, WH, 3.26, 0.208, 'metal', 0x85867f);
  }
  // Side boundary walls
  caja(A0, A0 + 0.15, 0, WH, W1, FZ, 'concreto', BLOQUE);
  caja(A1 - 0.15, A1, 0, WH, W1, FZ, 'concreto', BLOQUE);

  // Green tarpaulin with yellow tape, gently rippled
  const n = 14, T0 = 3.3, T1 = 8.25, dx = (T1 - T0) / n;
  const tz = i => 0.125 + (i % 2) * 0.02;
  const ty = i => 2.38 + 0.12 * Math.cos(i * 0.9);
  for (let i = 0; i < n; i++) {
    const a = T0 + i * dx, b = a + dx, za = tz(i), zb = tz(i + 1);
    const ya = ty(i), yb = ty(i + 1);
    cuad([a, 0.05, za], [b, 0.05, zb], [b, yb, zb], [a, ya, za], 'liso', i % 3 ? 0x7fb5a8 : 0x72a89d);
    for (const f of [0.3, 0.62, 0.91]) {
      cuad([a, ya * f, za - 0.008], [b, yb * f, zb - 0.008], [b, yb * f + 0.13, zb - 0.008], [a, ya * f + 0.13, za - 0.008], 'liso', 0xd2c66c);
      cuad([a + 0.08, ya * f + 0.045, za - 0.012], [b - 0.08, yb * f + 0.045, zb - 0.012],
        [b - 0.08, yb * f + 0.085, zb - 0.012], [a + 0.08, ya * f + 0.085, za - 0.012], 'liso', 0x6b6844);
    }
  }
}
