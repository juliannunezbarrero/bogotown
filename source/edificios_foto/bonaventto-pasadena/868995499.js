export const medidas = { ancho: 18.1, fondo: 24.2, alto: 12.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 18.1, D = 24.2;
  const BR = 0xad6848, BR2 = 0x985539, CON = 0xc9c2b4, DARK = 0x2b2623;
  const GL = 0x8fa3ad, MAR = 0x3a3431, WOOD = 0x6b5f52, GREEN = 0x4d6b35;
  const Y1 = 2.9, Y2 = 5.4, Y3 = 7.9, YR = 10.3, YP = 11.3;
  const CX0 = 6.3, CX1 = 11.8, C = (CX0 + CX1) / 2, H = (CX1 - CX0) / 2;

  // Mirrored helpers: left wing and right wing
  const box2 = (a, b, y0, y1, z0, z1, m, c) => {
    caja(a, b, y0, y1, z0, z1, m, c);
    caja(W - b, W - a, y0, y1, z0, z1, m, c);
  };
  const win2 = (a, b, y0, y1, p, o) => {
    ventana('frente', a, b, y0, y1, p, o);
    ventana('frente', W - b, W - a, y0, y1, p, o);
  };

  // ---------- GROUND FLOOR (set back under the overhang) ----------
  caja(0, W, 0, 0.12, -1.4, 1.2, 'concreto', 0x8f8a83);
  caja(0, 0.35, 0, Y1, 0.2, 4, 'ladrillo', BR);
  caja(0.35, 2.6, 0, Y1, 3.4, 4, 'liso', DARK);
  caja(0, W, 0, Y1, 4, D, 'ladrillo', BR);
  caja(2.6, W, 0, Y1, 1.2, 4, 'ladrillo', BR);
  caja(2.6, 3.35, 0.12, Y1, 0.25, 1.2, 'ladrillo', BR);
  caja(W - 0.4, W, 0.12, Y1, 0.2, 1.2, 'ladrillo', BR);
  // side door inside the deep left recess
  pano('frente', 0.6, 2.35, 0.12, 2.4, 3.37, 'metal', 0x3b3532);

  // garage door with diagonal slats
  const G0 = 3.55, G1 = 6.25, GY0 = 0.14, GY1 = 2.65, GM = (G0 + G1) / 2;
  caja(G0, G1, GY0, GY1, 1.12, 1.2, 'liso', WOOD);
  for (let leaf = 0; leaf < 2; leaf++) {
    const a = leaf ? GM + 0.04 : G0 + 0.05;
    const b = leaf ? G1 - 0.05 : GM - 0.04;
    const w = b - a, rise = 1.5, t = 0.09;
    for (let k = 0; k < 15; k++) {
      const s = GY0 - rise + 0.1 + k * 0.27;
      // clip the slat to the leaf
      const u0 = Math.max(0, (GY0 + 0.04 - s) / rise);
      const u1 = Math.min(1, (GY1 - 0.04 - t - s) / rise);
      if (u1 - u0 < 0.05) continue;
      const xa = leaf ? a + w * u0 : b - w * u0;
      const xb = leaf ? a + w * u1 : b - w * u1;
      const ya = s + rise * u0, yb = s + rise * u1;
      cuad([xa, ya, 1.105], [xb, yb, 1.105], [xb, yb + t, 1.105], [xa, ya + t, 1.105], 'liso', 0x37302a);
    }
  }
  caja(GM - 0.035, GM + 0.035, GY0, GY1, 1.08, 1.12, 'metal', 0x2e2925);

  // windows and entrance
  ventana('frente', 6.9, 7.9, 0.75, 2.5, 1.2, {vidrio: GL, marco: MAR, nx: 2});
  caja(8.5, 10.5, 0.12, 2.65, 1.1, 1.2, 'liso', 0x4a2c1d);
  pano('frente', 8.65, 9.65, 0.16, 2.5, 1.08, 'liso', 0x6e3f27);
  ventana('frente', 9.75, 10.4, 0.25, 2.5, 1.1, {vidrio: GL, marco: MAR, ny: 3});
  caja(9.5, 9.55, 1.0, 1.4, 1.03, 1.08, 'metal', 0xb8a070);
  ventana('frente', 11.2, 12.9, 0.9, 2.5, 1.2, {vidrio: GL, marco: MAR, nx: 2});
  ventana('frente', 13.8, 15.4, 0.9, 2.5, 1.2, {vidrio: GL, marco: MAR, nx: 2});
  ventana('frente', 16.0, 17.3, 0.9, 2.5, 1.2, {vidrio: GL, marco: MAR, nx: 2});

  // brick planters in front
  const planter = (a, b, h, z0, z1) => {
    caja(a, b, 0.1, h, z0, z1, 'ladrillo', BR2);
    caja(a + 0.14, b - 0.14, h, h + 0.22, z0 + 0.14, z1 - 0.14, 'liso', GREEN);
    for (let x = a + 0.3, i = 0; x < b - 0.6; x += 0.7, i++) {
      caja(x, x + 0.42, h + 0.2, h + 0.36 + (i % 3) * 0.08, z0 + 0.25, z1 - 0.25, 'liso', i % 2 ? 0x5b7a3c : 0x435f30);
    }
  };
  planter(6.5, 8.3, 0.65, -1.35, -0.3);
  planter(10.7, 14.1, 0.65, -1.35, -0.3);
  planter(14.3, 17.9, 0.5, -1.35, -0.3);

  // ---------- FLOORS 2 AND 3 ----------
  box2(0, CX0, Y1, Y3, 0, 6, 'ladrillo', BR);
  caja(CX0, CX1, Y1, Y3, 0.5, 6, 'ladrillo', BR);
  caja(0, W, Y1, Y3, 6, D, 'ladrillo', BR);

  // ---------- FLOOR 4 (recessed balconies in both wings) ----------
  box2(0, 2.7, Y3, YR, 0, 1.3, 'ladrillo', BR);
  box2(5.2, CX0, Y3, YR, 0, 1.3, 'ladrillo', BR);
  caja(CX0, CX1, Y3, YR, 0.5, 1.3, 'ladrillo', BR);
  caja(0, W, Y3, YR, 1.3, D, 'ladrillo', BR);

  // ---------- ROOF AND PARAPET ----------
  caja(0, W, YR, YR + 0.25, 0, D, 'ladrillo', BR);
  techo(0.2, W - 0.2, 0.25, D - 0.2, YR + 0.27, 'concreto', 0x8d8882);
  const P0 = YR + 0.25;
  caja(0, W, P0, YP, 0, 0.25, 'ladrillo', BR);
  caja(0, W, P0, YP, D - 0.2, D, 'ladrillo', BR);
  caja(0, 0.2, P0, YP, 0.25, D - 0.2, 'ladrillo', BR);
  caja(W - 0.2, W, P0, YP, 0.25, D - 0.2, 'ladrillo', BR);
  // projecting brick courses
  box2(0, 5.35, YP - 0.14, YP + 0.06, -0.1, 0.3, 'ladrillo', BR2);
  box2(0, 5.35, YR + 0.18, YR + 0.3, -0.07, 0, 'ladrillo', BR2);
  box2(0, 5.35, Y1, Y1 + 0.14, -0.04, 0, 'ladrillo', BR2);

  // piers rising into chimneys, flanking the curved centre
  box2(5.4, 6.3, Y1, YP, -0.14, 0, 'ladrillo', BR);
  box2(5.4, 6.3, YP, 12.65, -0.14, 0.85, 'ladrillo', BR);
  box2(5.4, 6.3, P0, YP, 0.25, 0.85, 'ladrillo', BR);
  box2(5.32, 6.38, 12.65, 12.78, -0.22, 0.93, 'ladrillo', BR2);
  box2(5.5, 6.2, 12.78, 12.9, -0.04, 0.75, 'concreto', 0x6d5b50);

  // ---------- WING WINDOWS ----------
  const wo = {vidrio: GL, marco: MAR, nx: 2};
  for (const y of [Y1, Y2]) {
    win2(0.8, 2.8, y + 0.8, y + 2.2, 0, wo);
    win2(3.55, 5.1, y + 0.8, y + 2.2, 0, wo);
    box2(0.72, 2.88, y + 0.68, y + 0.78, -0.09, 0, 'ladrillo', BR2);
    box2(3.47, 5.18, y + 0.68, y + 0.78, -0.09, 0, 'ladrillo', BR2);
  }
  win2(0.7, 2.0, Y3 + 0.75, Y3 + 2.1, 0, wo);
  box2(0.62, 2.08, Y3 + 0.63, Y3 + 0.73, -0.09, 0, 'ladrillo', BR2);
  // glass doors at the back of the recesses, with railings
  win2(2.85, 5.05, Y3 + 0.08, Y3 + 2.2, 1.3, {vidrio: GL, marco: MAR, nx: 3});
  box2(2.7, 5.2, Y3 - 0.1, Y3 + 0.04, -0.08, 0.1, 'ladrillo', BR2);
  baranda('frente', 2.7, 5.2, Y3 + 0.04, 0.04, {alto: 0.95, color: 0x2a2725, cada: 0.16});
  baranda('frente', W - 5.2, W - 2.7, Y3 + 0.04, 0.04, {alto: 0.95, color: 0x2a2725, cada: 0.16});

  // ---------- CURVED CENTRE ----------
  const N = 14, DEP = 1.15;
  const zc = (x, d) => -d * (1 - ((x - C) / H) * ((x - C) / H));
  const curved = (y0, y1, d, mat, col) => {
    caja(CX0, CX1, y0, y1, 0, 0.5, mat, col);
    for (let i = 0; i < N; i++) {
      const a = CX0 + (CX1 - CX0) * i / N, b = CX0 + (CX1 - CX0) * (i + 1) / N;
      const za = zc(a, d), zb = zc(b, d);
      cuad([a, y0, za], [b, y0, zb], [b, y1, zb], [a, y1, za], mat, col);
      cuad([a, y1, za], [b, y1, zb], [b, y1, 0], [a, y1, 0], mat, col);
      cuad([a, y0, 0], [b, y0, 0], [b, y0, zb], [a, y0, za], mat, col);
    }
  };
  const curvedRail = (y) => {
    const d = DEP - 0.08, col = 0x2a2725;
    for (let i = 0; i < N; i++) {
      const a = CX0 + (CX1 - CX0) * i / N, b = CX0 + (CX1 - CX0) * (i + 1) / N;
      const za = zc(a, d), zb = zc(b, d);
      for (const [h0, h1] of [[0.9, 0.97], [0.08, 0.12]]) {
        cuad([a, y + h0, za], [b, y + h0, zb], [b, y + h1, zb], [a, y + h1, za], 'metal', col);
      }
      cuad([a, y + 0.97, za - 0.03], [b, y + 0.97, zb - 0.03], [b, y + 0.97, zb + 0.03], [a, y + 0.97, za + 0.03], 'metal', col);
      for (let k = 0; k < 3; k++) {
        const x = a + (b - a) * (k + 0.5) / 3;
        const z = za + (zb - za) * (k + 0.5) / 3;
        caja(x - 0.012, x + 0.012, y, y + 0.93, z - 0.012, z + 0.012, 'metal', col);
      }
    }
  };
  for (const y of [Y1, Y2, Y3]) {
    curved(y - 0.32, y + 0.08, DEP, 'concreto', CON);
    curvedRail(y + 0.08);
    ventana('frente', 6.55, 8.7, y + 0.12, y + 2.12, 0.5, {vidrio: GL, marco: MAR, nx: 3});
    ventana('frente', 9.4, 11.55, y + 0.12, y + 2.12, 0.5, {vidrio: GL, marco: MAR, nx: 3});
  }
  // curved brick crown
  curved(YR + 0.02, YP + 0.12, DEP - 0.05, 'ladrillo', BR);
  curved(YP + 0.12, YP + 0.28, DEP + 0.03, 'ladrillo', BR2);
  curved(YR + 0.2, YR + 0.32, DEP + 0.01, 'ladrillo', BR2);

  // ---------- ROOFTOP ----------
  caja(7.2, 10.9, P0, 12.6, 10.5, 14.5, 'ladrillo', BR);
  caja(7.1, 11.0, 12.6, 12.75, 10.4, 14.6, 'concreto', 0x9a948b);
  pano('frente', 8.6, 9.5, P0 + 0.05, 12.45, 10.48, 'metal', 0x5b5651);
  for (const x of [3.2, 13.1]) {
    caja(x, x + 1.8, P0, P0 + 0.35, 8, 10.4, 'concreto', 0x9a948b);
    techo(x + 0.12, x + 1.68, 8.12, 10.28, P0 + 0.37, 'vidrio', GL);
  }

  // ---------- BACK ----------
  for (const y of [0, Y1, Y2, Y3]) {
    rejilla(0.6, W - 0.6, y + 0.85, y + 2.2, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, D, wo);
    }, {margenX: 0.5, margenY: 0});
  }

  // ---------- SIDES: blank party walls, small service windows on the right ----------
  for (const y of [Y2, Y3]) {
    for (const z of [7.5, 12.5, 17.5]) {
      pano('der', z, z + 1.1, y + 1.1, y + 2.0, W - 0.001 + 0.001, 'vidrio', GL);
    }
  }
}
