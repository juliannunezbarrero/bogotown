export const medidas = { ancho: 23.5, fondo: 33.3, alto: 35.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb9966c, BR2 = 0xa98658, CO = 0x9b9a93, CO2 = 0x85857f;
  const DK = 0x3b3c42, MR = 0x26272b, GL = 0x8a9ba8, GD = 0x3c4650, NG = 0x17181b;
  const N = 10, H = 2.85, Y1 = 4.0, SB = 3.2, TOP = 32.7;
  const fl = i => Y1 + H * i;
  const sof = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'concreto', c);
  const sg = { frente: -1, fondo: 1, izq: -1, der: 1 };

  // Window made of sliding glass + dark panel + narrow glass
  const vent = (cara, a0, a1, y0, y1, p, inv) => {
    const w = a1 - a0;
    const at = f => inv ? a1 - w * f : a0 + w * f;
    const seg = (f, g) => [Math.min(at(f), at(g)), Math.max(at(f), at(g))];
    const A = seg(0, 0.55), B = seg(0.55, 0.82), C = seg(0.82, 1);
    ventana(cara, A[0], A[1], y0, y1, p, { vidrio: GL, marco: MR, nx: 2 });
    pano(cara, B[0], B[1], y0, y1, p + sg[cara] * 0.04, 'liso', DK);
    ventana(cara, C[0], C[1], y0, y1, p, { vidrio: GL, marco: MR });
  };

  // ---------- GROUND FLOOR (recessed behind piers) ----------
  caja(1.3, 21.4, 0, SB, 3.2, 33.1, 'ladrillo', BR2);
  caja(21.4, 23.1, 0, SB, 13.2, 33.1, 'ladrillo', BR2);
  sof(1.3, 22.9, 0, 4.4, SB, CO);
  sof(21.4, 23.2, 4.4, 13.2, SB, CO);

  const cols = [[1.3, 2.7], [6.9, 8.0], [11.8, 12.9], [16.7, 17.8]];
  for (const c of cols) {
    caja(c[0], c[1], 0, SB, 0.25, 1.5, 'ladrillo', BR);
    caja(c[0] - 0.02 + 0.02, c[1] + 0.02, 2.5, 2.62, 0.22, 1.52, 'liso', 0x4d5560);
  }
  // big corner pier with its two dark courses
  caja(20.5, 22.85, 0, SB, 0.15, 4.4, 'ladrillo', BR);
  caja(20.47, 22.88, 2.5, 2.62, 0.12, 4.43, 'liso', 0x4d5560);
  caja(20.47, 22.88, 0.65, 0.77, 0.12, 4.43, 'liso', 0x4d5560);
  // dark lobby glazing
  ventana('frente', 3.0, 6.7, 0.35, 2.9, 3.2, { vidrio: GD, marco: MR, nx: 3 });
  ventana('frente', 8.2, 11.6, 0.1, 2.9, 3.2, { vidrio: GD, marco: MR, nx: 3 });
  ventana('frente', 13.1, 16.5, 0.1, 2.9, 3.2, { vidrio: GD, marco: MR, nx: 3 });
  ventana('frente', 17.9, 20.3, 0.35, 2.9, 3.2, { vidrio: GD, marco: MR, nx: 2 });
  // front planter and address sign
  caja(2.0, 20.4, 0, 0.3, -1.0, 2.6, 'ladrillo', BR2);
  techo(2.15, 20.25, -0.85, 2.45, 0.32, 'liso', 0x45592f);
  caja(11.7, 14.2, 0, 1.0, -1.25, -0.95, 'ladrillo', BR);
  aviso('frente', 11.85, 14.05, 0.4, 0.92, -1.28, '19C-84', { fondo: 0xb08a5e, tinta: 0x1c1c1c });

  // side entrance wall with the building name
  caja(21.4, 21.44, 2.5, 2.62, 4.4, 13.2, 'liso', 0x4d5560);
  aviso('der', 6.4, 10.2, 1.45, 2.3, 21.46, 'AVANT 92', { fondo: 0xb08d62, tinta: 0x1c1c1c });
  // black vehicle gate
  caja(21.4, 23.3, 0, 2.7, 13.05, 13.2, 'metal', NG);
  for (let k = 0; k < 5; k++)
    pano('frente', 21.55, 23.15, 0.45 + k * 0.45, 0.49 + k * 0.45, 13.03, 'metal', 0x8b8d90);
  rejilla(14.5, 32.0, 0.9, 2.5, 5, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 23.1, { vidrio: GD, marco: MR, nx: 3 });
  }, { margenX: 0.6, margenY: 0.05 });

  // ---------- TOWER MASSING ----------
  caja(1.3, 21.7, SB, TOP, 1.7, 33.1, 'ladrillo', BR);
  caja(1.3, 7.3, SB, TOP, 0, 1.7, 'ladrillo', BR);
  caja(17.2, 22.9, SB, TOP, 0, 1.7, 'ladrillo', BR);
  caja(21.7, 22.9, SB, TOP, 1.7, 4.4, 'ladrillo', BR);
  // right side: the balcony strip widens from the fifth residential floor up
  const ym = fl(4) - 0.35;
  caja(21.7, 23.2, SB, TOP, 4.4, 10.9, 'ladrillo', BR);
  caja(21.7, 23.2, SB, ym, 10.9, 13.7, 'ladrillo', BR);
  caja(21.7, 23.2, SB, ym, 23.9, 26.9, 'ladrillo', BR);
  caja(21.7, 23.2, SB, TOP, 26.9, 33.1, 'ladrillo', BR);
  caja(21.7, 23.2, SB, fl(1) - 0.35, 13.7, 23.9, 'ladrillo', BR);
  caja(21.7, 23.2, 32.05, TOP, 10.9, 26.9, 'concreto', CO);
  sof(21.7, 23.2, 10.9, 26.9, 32.05, CO2);
  // rear end pier, rising over the parapet
  caja(23.1, 23.42, 0, 34.0, 31.9, 33.1, 'ladrillo', BR);
  // left bay
  caja(0.15, 1.3, 0, TOP, 8.6, 30.7, 'ladrillo', BR);

  // ---------- MAIN FACADE ----------
  caja(7.3, 17.2, SB, 4.7, 0, 1.7, 'ladrillo', BR);
  caja(7.3, 17.2, 32.05, TOP, 0, 1.7, 'concreto', CO);
  sof(7.3, 17.2, 0, 1.7, 32.05, CO2);
  caja(12.12, 12.38, 4.7, 32.05, 0.12, 1.7, 'ladrillo', BR);
  for (let i = 0; i < N; i++) {
    const f = fl(i), inv = i >= 4;
    vent('frente', 2.9, 6.3, f + 0.85, f + 2.5, 0, inv);
    vent('frente', 18.2, 21.7, f + 0.85, f + 2.5, 0, inv);
    if (i > 0) {
      caja(7.3, 17.2, f - 0.35, f + 0.1, -0.12, 1.7, 'concreto', CO);
      sof(7.3, 17.2, -0.12, 1.7, f - 0.35, CO2);
    }
    const b = i === 0 ? 4.7 : f + 0.1;
    const t = f + 2.38;
    ventana('frente', 7.45, 12.0, b, t, 1.7, { vidrio: GL, marco: MR, nx: 4 });
    ventana('frente', 12.5, 17.05, b, t, 1.7, { vidrio: GL, marco: MR, nx: 4 });
    const alto = i === 0 ? 0.45 : 0.95;
    baranda('frente', 7.35, 12.12, b, 0.02, { alto: alto, color: MR, cada: 0.16 });
    if (i === 3)
      baranda('frente', 12.38, 17.15, b, 0.02, { alto: 1.05, color: 0xb5babc, vidrio: 0xc4d0d2 });
    else
      baranda('frente', 12.38, 17.15, b, 0.02, { alto: alto, color: MR, cada: 0.16 });
  }

  // ---------- RIGHT SIDE ----------
  for (let i = 0; i < N; i++) {
    const f = fl(i), y0 = f + 0.8, y1 = f + 2.5;
    // dark panel + wide window
    const pa = i === 0 ? 9.0 : 5.8;
    pano('der', pa, pa + 1.0, y0, y1, 23.24, 'liso', DK);
    ventana('der', i === 0 ? 5.8 : 6.8, i === 0 ? 9.0 : 9.8, y0, y1, 23.2, { vidrio: GL, marco: MR, nx: 2 });
    pano('der', 28.0, 28.8, y0, y1, 23.24, 'liso', DK);
    ventana('der', 28.8, 31.2, y0, y1, 23.2, { vidrio: GL, marco: MR, nx: 2 });
    if (i < 4) {
      ventana('der', 11.3, 12.5, y0, y1, 23.2, { vidrio: GD, marco: MR });
      ventana('der', 25.2, 26.4, y0, y1, 23.2, { vidrio: GD, marco: MR });
    }
    if (i === 0) {
      ventana('der', 14.0, 18.3, 4.6, 6.35, 23.2, { vidrio: GL, marco: MR, nx: 4 });
      ventana('der', 19.3, 23.6, 4.6, 6.35, 23.2, { vidrio: GL, marco: MR, nx: 4 });
      pano('der', 18.4, 19.2, 4.6, 6.4, 23.22, 'concreto', CO);
      continue;
    }
    const z0 = i < 4 ? 13.7 : 10.9, z1 = i < 4 ? 23.9 : 26.9, zm = 18.8;
    // slab with projecting concrete parapet
    caja(21.7, 23.42, f - 0.35, f + 0.12, z0, z1, 'concreto', CO);
    sof(21.7, 23.42, z0, z1, f - 0.35, CO2);
    caja(23.24, 23.42, f + 0.12, f + 0.55, z0 + 0.1, z1 - 0.1, 'concreto', CO);
    // enclosed glazed half
    caja(21.7, 22.85, f + 0.12, f + H - 0.35, z0, zm, 'concreto', CO2);
    ventana('der', z0 + 0.1, zm - 0.1, f + 0.5, f + 2.42, 22.85, { vidrio: GL, marco: MR, nx: i < 4 ? 4 : 6 });
    // open recessed half
    caja(21.7, 23.1, f + 0.12, f + H - 0.35, zm, zm + 0.3, 'concreto', CO);
    ventana('der', zm + 0.45, z1 - 0.15, f + 0.12, f + 2.4, 21.7, { vidrio: GD, marco: MR, nx: i < 4 ? 4 : 6 });
    baranda('der', z0 + 0.15, z1 - 0.15, f + 0.55, 23.33, { alto: 0.4, color: MR, cada: 0.4 });
  }

  // ---------- LEFT SIDE AND BACK (inferred) ----------
  for (let i = 0; i < N; i++) {
    const f = fl(i), y0 = f + 0.85, y1 = f + 2.5;
    vent('izq', 3.0, 6.2, y0, y1, 1.3, i >= 4);
    ventana('izq', 10.0, 13.4, y0, y1, 0.15, { vidrio: GL, marco: MR, nx: 3 });
    ventana('izq', 15.2, 16.4, y0, y1, 0.15, { vidrio: GD, marco: MR });
    ventana('izq', 18.6, 22.0, y0, y1, 0.15, { vidrio: GL, marco: MR, nx: 3 });
    ventana('izq', 25.4, 28.8, y0, y1, 0.15, { vidrio: GL, marco: MR, nx: 3 });
    vent('fondo', 2.9, 6.3, y0, y1, 33.1, false);
    ventana('fondo', 8.2, 11.4, y0, y1, 33.1, { vidrio: GL, marco: MR, nx: 3 });
    ventana('fondo', 13.1, 16.3, y0, y1, 33.1, { vidrio: GL, marco: MR, nx: 3 });
    vent('fondo', 18.2, 21.6, y0, y1, 33.1, true);
  }

  // ---------- ROOF ----------
  techo(1.4, 22.8, 0.2, 32.9, TOP + 0.03, 'concreto', 0x7d7b76);
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, TOP, 33.3, z0, z1, 'ladrillo', BR);
    caja(x0, x1, 33.3, 33.55, z0, z1, 'metal', 0x6f7274);
  };
  par(1.3, 22.9, 0, 0.25);
  par(1.3, 23.2, 32.85, 33.1);
  par(1.3, 1.55, 0.25, 32.85);
  par(22.65, 22.9, 0.25, 4.4);
  par(22.65, 23.2, 4.4, 4.65);
  par(22.95, 23.2, 4.65, 32.85);
  // thin projecting grey cornice
  caja(1.3, 22.98, 33.3, 33.5, -0.1, 0, 'metal', 0x6f7274);
  // lift and stair core, tank room
  caja(8.2, 14.8, TOP, 35.4, 13.5, 20.5, 'ladrillo', BR2);
  caja(8.1, 14.9, 35.4, 35.6, 13.4, 20.6, 'concreto', CO2);
  pano('frente', 9.0, 9.95, TOP + 0.05, 34.8, 13.47, 'metal', DK);
  ventana('frente', 11.2, 13.8, 34.0, 34.8, 13.5, { vidrio: GD, marco: MR, nx: 3 });
  caja(9.5, 13.5, TOP, 34.3, 24.0, 27.5, 'concreto', CO);
}
