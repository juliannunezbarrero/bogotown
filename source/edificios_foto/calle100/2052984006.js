export const medidas = { ancho: 42.1, fondo: 24, alto: 38.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8b8f8c, GRIS2 = 0x7d817f, JUNTA = 0x6f7371, LAD = 0xa4593f, LADO = 0x8a4a35;
  const VID = 0x33434d, VAZUL = 0x4f7391, MARCO = 0x2b2e31, NEGRO = 0x26272b, ROOF = 0x77786f, METAL = 0x9a9d9e;
  const vent = (c, a, y, w, h, p, o = {}) =>
    ventana(c, a - w / 2, a + w / 2, y - h / 2, y + h / 2, p, { vidrio: VID, marco: MARCO, ...o });
  const pretil = (x0, x1, z0, z1, y, h, col) => {
    const t = 0.25;
    caja(x0, x1, y, y + h, z0, z0 + t, 'concreto', col);
    caja(x0, x1, y, y + h, z1 - t, z1, 'concreto', col);
    caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, 'concreto', col);
    caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, 'concreto', col);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, y + 0.03, 'concreto', ROOF);
  };

  // ---------- TOWER (behind, left) ----------
  const TX0 = 5.5, TX1 = 22, TZ = 10, TB = 23.8, BX = 10.9;
  caja(TX0, TX1, 0, 24.2, TZ + 0.4, TB, 'concreto', GRIS);
  caja(TX0, BX, 0, 24.2, TZ, TZ + 0.4, 'concreto', GRIS);
  caja(BX, TX1, 23.1, 24.2, TZ, TZ + 0.4, 'concreto', GRIS);
  pretil(TX0, TX1, TZ, TB, 24.2, 0.4, GRIS);
  // taller central block of the roof
  caja(8.8, 18, 24.2, 25.8, TZ + 0.02, 20, 'concreto', GRIS);
  pretil(8.8, 18, TZ + 0.02, 20, 25.8, 0.3, GRIS);
  // vertical ducts at the crown
  for (const x of [11.2, 16.4]) {
    caja(x - 0.17, x + 0.17, 23.1, 25.4, TZ - 0.28, TZ + 0.03, 'concreto', 0x999c98);
    caja(x - 0.25, x + 0.25, 25.4, 25.6, TZ - 0.32, TZ + 0.03, 'concreto', GRIS2);
  }
  // brick grid with deep-set windows
  const cols = [12.6, 15.15, 17.7, 20.25], filas = [21.5, 18.7, 15.9, 13.1];
  const ww = 1.45, wh = 1.4;
  let xa = BX;
  for (const c of cols) {
    caja(xa, c - ww / 2, 11, 23.1, TZ - 0.06, TZ + 0.4, 'ladrillo', LAD);
    xa = c + ww / 2;
  }
  caja(xa, TX1, 11, 23.1, TZ - 0.06, TZ + 0.4, 'ladrillo', LAD);
  for (const c of cols) {
    let yt = 23.1;
    for (const f of filas) {
      caja(c - ww / 2, c + ww / 2, f + wh / 2, yt, TZ - 0.06, TZ + 0.4, 'ladrillo', LAD);
      ventana('frente', c - ww / 2, c + ww / 2, f - wh / 2, f + wh / 2, TZ + 0.4, { vidrio: VID, marco: MARCO, nx: 2 });
      yt = f - wh / 2;
    }
    caja(c - ww / 2, c + ww / 2, 11, yt, TZ - 0.06, TZ + 0.4, 'ladrillo', LAD);
  }
  // small windows in the grey strip
  for (const f of filas) vent('frente', 9.6, f, 0.85, 0.8, TZ, { vidrio: VAZUL });
  // tower joints
  for (const y of [14.5, 17.3, 20.1, 22.9]) {
    pano('frente', TX0, BX, y, y + 0.04, TZ - 0.02, 'liso', JUNTA);
    pano('izq', TZ, TB, y, y + 0.04, TX0 - 0.02, 'liso', JUNTA);
  }
  // tower left, right and back
  for (const f of filas) {
    if (f > 14) for (const z of [13, 17, 21]) vent('izq', z, f, 0.9, 0.9, TX0);
  }
  for (const z of [13.5, 17, 20.5]) vent('der', z, 22.8, 1.3, 1, TX1);
  pano('fondo', 7.5, 20.5, 5, 23.1, TB + 0.03, 'ladrillo', LAD);
  for (const f of [21.5, 18.7, 15.9, 13.1, 10.3, 7.5])
    for (const x of [9, 11.5, 14, 16.5, 19]) vent('fondo', x, f, 1.45, 1.4, TB + 0.03, { nx: 2 });
  for (const x of [9, 11.5, 16.5, 19]) vent('fondo', x, 2.3, 1.45, 1.6, TB, { nx: 2 });
  ventana('fondo', 13.2, 14.8, 0.1, 2.5, TB, { vidrio: VID, marco: MARCO, nx: 2 });

  // ---------- LATTICE MAST ----------
  const mx = 12.7, mz = 14, my = 25.8, mh = 11.2, ns = 12;
  const rad = y => 0.55 - 0.35 * (y - my) / mh;
  for (let i = 0; i < ns; i++) {
    const y0 = my + mh * i / ns, y1 = my + mh * (i + 1) / ns, r0 = rad(y0), r1 = rad(y1), t = 0.07;
    const col = Math.floor(i / 2) % 2 ? 0xd8d6d0 : 0xb5614f;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const X0 = mx + sx * r0, X1 = mx + sx * r1, Z0 = mz + sz * r0, Z1 = mz + sz * r1;
      cuad([X0 - t, y0, Z0], [X0 + t, y0, Z0], [X1 + t, y1, Z1], [X1 - t, y1, Z1], 'metal', col);
      cuad([X0, y0, Z0 - t], [X0, y0, Z0 + t], [X1, y1, Z1 + t], [X1, y1, Z1 - t], 'metal', col);
    }
    const s = i % 2 ? 1 : -1;
    for (const sz of [-1, 1]) {
      cuad([mx - s * r0, y0, mz + sz * r0], [mx - s * r0, y0 + 0.09, mz + sz * r0],
           [mx + s * r1, y1, mz + sz * r1], [mx + s * r1, y1 - 0.09, mz + sz * r1], 'metal', col);
      cuad([mx + sz * r0, y0, mz - s * r0], [mx + sz * r0, y0 + 0.09, mz - s * r0],
           [mx + sz * r1, y1, mz + s * r1], [mx + sz * r1, y1 - 0.09, mz + s * r1], 'metal', col);
    }
    caja(mx - r1, mx + r1, y1 - 0.04, y1 + 0.02, mz - r1, mz + r1, 'metal', col);
  }
  caja(mx - 0.04, mx + 0.04, my + mh - 0.1, 38.1, mz - 0.04, mz + 0.04, 'metal', METAL);
  caja(mx - 0.1, mx + 1.35, 35.4, 35.5, mz - 0.05, mz + 0.05, 'metal', METAL);
  caja(mx + 1.25, mx + 1.35, 35.4, 38.3, mz - 0.05, mz + 0.05, 'metal', METAL);
  caja(mx - 1.15, mx + 0.1, 30.4, 30.5, mz - 0.05, mz + 0.05, 'metal', METAL);
  caja(mx - 1.15, mx - 1.05, 30.4, 32.8, mz - 0.05, mz + 0.05, 'metal', METAL);
  caja(mx - 0.7, mx - 0.1, 35.7, 36.3, mz - 0.35, mz + 0.15, 'metal', 0xc9cac8);

  // ---------- STEPPED VOLUME RIGHT OF THE TOWER ----------
  caja(TX1, 25, 13, 20.5, 11, 23, 'concreto', GRIS2);
  techo(TX1, 25, 11, 23, 20.53, 'concreto', ROOF);
  caja(25, 28.6, 13, 21.2, 10.5, 23.2, 'concreto', GRIS);
  pretil(25, 28.6, 10.5, 23.2, 21.2, 0.3, GRIS);
  vent('frente', 23.5, 18.8, 1.2, 0.9, 11);
  for (const z of [13.5, 17, 20.5]) for (const y of [15.9, 18.7]) vent('der', z, y, 1.3, 1.2, 28.6);
  for (const y of [15.9, 18.7]) vent('fondo', 26.8, y, 1.4, 1.2, 23.2);

  // ---------- ENTRANCE BLOCK ----------
  const EX0 = 7.4, EX1 = 15.7, GX0 = 8.8, GX1 = 14.2;
  caja(EX0, EX1, 0, 17, 0.8, 10, 'concreto', GRIS);
  caja(EX0, GX0, 0, 17, 0, 0.8, 'concreto', GRIS);
  caja(GX1, EX1, 0, 17, 0, 0.8, 'concreto', GRIS);
  caja(GX0, GX1, 13.7, 17, 0, 0.8, 'concreto', GRIS);
  pretil(EX0, EX1, 0, 10, 17, 0.25, GRIS);
  ventana('frente', GX0, GX1, 3.3, 13.7, 0.8, { vidrio: 0x36525c, marco: MARCO, nx: 5, ny: 7 });
  ventana('frente', GX0, 10.3, 0.1, 3.1, 0.8, { vidrio: VID, marco: MARCO });
  ventana('frente', 10.3, 12.7, 0.1, 3.1, 0.8, { vidrio: VID, marco: METAL, nx: 2 });
  ventana('frente', 12.7, GX1, 0.1, 3.1, 0.8, { vidrio: VID, marco: MARCO });
  caja(GX0, GX1, 3.1, 3.3, -0.9, 0.8, 'concreto', GRIS2);
  for (const y of [14.5, 15.8]) pano('frente', EX0, EX1, y, y + 0.04, -0.02, 'liso', JUNTA);
  for (const y of [3.2, 5.8, 8.4, 11, 13.6]) {
    pano('frente', EX0, GX0, y, y + 0.04, -0.02, 'liso', JUNTA);
    pano('frente', GX1, EX1, y, y + 0.04, -0.02, 'liso', JUNTA);
  }

  // ---------- RIGHT WING ----------
  const WX1 = 35.6, WZ = 1.5, WB = 23.6, WY = 13.2;
  caja(EX1, WX1, 0, WY, WZ, WB, 'concreto', GRIS);
  techo(EX1, WX1, WZ, WB, WY + 0.03, 'concreto', ROOF);
  caja(17, 33, 0, 8.9, WZ - 0.25, WZ, 'ladrillo', LAD);
  const PB = WZ - 0.25;
  for (const x of [20.9, 24.2, 27.4, 30.7]) {
    vent('frente', x, 10.2, 1.65, 1.5, WZ, { nx: 2 });
    caja(x - 0.95, x + 0.95, 9.35, 9.45, WZ - 0.12, WZ, 'concreto', GRIS2);
  }
  vent('frente', 16.35, 10.5, 0.7, 0.6, WZ, { vidrio: VAZUL });
  vent('frente', 17.8, 10.5, 0.7, 0.6, WZ, { vidrio: VAZUL });
  for (const y of [11.6, 12.6]) pano('frente', EX1, WX1, y, y + 0.04, WZ - 0.02, 'liso', JUNTA);
  // ribbon window in brick, with grey infill panels
  pano('frente', 20.5, 32.1, 5.6, 7.2, PB - 0.02, 'liso', 0x737a7b);
  ventana('frente', 20.6, 22.1, 5.65, 7.15, PB - 0.02, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 22.9, 26.1, 5.65, 7.15, PB - 0.02, { vidrio: 0x3d5a62, marco: MARCO, nx: 4 });
  ventana('frente', 26.4, 29.7, 5.65, 7.15, PB - 0.02, { vidrio: VID, marco: MARCO, nx: 4 });
  ventana('frente', 30.4, 32.1, 5.65, 7.15, PB - 0.02, { vidrio: VID, marco: MARCO, nx: 2 });
  caja(20.4, 32.2, 5.45, 5.6, PB - 0.1, PB, 'concreto', GRIS2);
  // ground floor
  for (const x of [18.8, 21.4, 24.2, 27.4, 30.7]) vent('frente', x, 2.2, 1.7, 1.5, PB, { nx: 2 });
  pano('frente', 17, 33, 4, 4.12, PB - 0.02, 'ladrillo', LADO);

  // covered roof terrace: dark glazed band under a thin roof
  caja(EX1, 32.6, WY, 14.85, WZ + 0.35, 9.5, 'liso', NEGRO);
  pano('frente', EX1, 32.6, 13.35, 14.75, WZ + 0.32, 'vidrio', 0x24282d);
  for (let i = 0; i <= 13; i++) {
    const x = EX1 + 0.05 + i * 1.29;
    caja(x, x + 0.07, WY, 14.85, WZ + 0.24, WZ + 0.35, 'metal', 0x777a7c);
  }
  caja(EX1, 32.6, 14.1, 14.16, WZ + 0.26, WZ + 0.35, 'metal', 0x55585b);
  for (const x of [34, 35.35]) for (const z of [WZ + 0.3, 5.5, 9.2])
    caja(x, x + 0.1, WY, 14.85, z, z + 0.1, 'metal', 0x55585b);
  baranda('frente', 32.6, WX1, WY, WZ + 0.2, { alto: 1, color: 0x55585b, cada: 0.3 });
  baranda('der', WZ + 0.2, 10, WY, WX1 - 0.15, { alto: 1, color: 0x55585b, cada: 0.5 });
  caja(EX1, 36, 14.85, 15.05, WZ - 0.25, 9.8, 'metal', 0x3a3c40);

  // right side
  pano('der', 3, 23, 0, 8.9, WX1 + 0.03, 'ladrillo', LAD);
  for (const z of [4.5, 7.5, 10.5, 13.2]) {
    vent('der', z, 10.2, 1.6, 1.5, WX1, { nx: 2 });
    vent('der', z, 6.4, 1.6, 1.5, WX1 + 0.03, { nx: 2 });
    vent('der', z, 2.2, 1.6, 1.5, WX1 + 0.03, { nx: 2 });
  }
  for (const z of [17, 20.5]) vent('der', z, 11, 1.6, 1.4, WX1, { nx: 2 });
  // back of right wing
  pano('fondo', 22.5, 35, 0, 8.9, WB + 0.03, 'ladrillo', LAD);
  for (const x of [24.2, 27.2, 30.2, 33.2]) {
    vent('fondo', x, 10.8, 1.6, 1.5, WB, { nx: 2 });
    vent('fondo', x, 6.4, 1.6, 1.5, WB + 0.03, { nx: 2 });
    vent('fondo', x, 2.2, 1.6, 1.5, WB + 0.03, { nx: 2 });
  }

  // ---------- SET-BACK RIGHT ANNEX ----------
  caja(WX1, 41.8, 0, 8.9, 15.3, 23.5, 'ladrillo', LAD);
  caja(WX1, 41.85, 8.9, 9.3, 15.25, 23.55, 'concreto', GRIS);
  techo(WX1, 41.8, 15.3, 23.5, 9.33, 'concreto', ROOF);
  for (const y of [2.2, 6.4]) {
    for (const x of [37.4, 40]) {
      vent('frente', x, y, 1.6, 1.5, 15.3, { nx: 2 });
      vent('fondo', x, y, 1.6, 1.5, 23.5, { nx: 2 });
    }
    for (const z of [17.4, 21.2]) vent('der', z, y, 1.6, 1.5, 41.8, { nx: 2 });
  }

  // ---------- LEFT WING ----------
  const LX = 0.35, LZ = 3;
  caja(LX, EX0, 0, WY, LZ, WB, 'concreto', GRIS);
  techo(LX, EX0, LZ, WB, WY + 0.03, 'concreto', ROOF);
  caja(LX - 0.12, LX, 0, 8.9, 6, 22.5, 'ladrillo', LAD);
  const LB = LX - 0.12;
  for (const z of [5, 8, 11, 14, 17, 20]) vent('izq', z, 10.8, 1, 1.7, LX);
  ventana('izq', 8, 13, 5.9, 7, LB, { vidrio: VID, marco: MARCO, nx: 5 });
  ventana('izq', 15, 20, 5.9, 7, LB, { vidrio: VID, marco: MARCO, nx: 5 });
  for (const z of [8, 11, 14, 17, 20]) vent('izq', z, 2.2, 1.5, 1.5, LB, { nx: 2 });
  pano('izq', LZ, WB, 12.3, 12.34, LX - 0.02, 'liso', JUNTA);
  // front of left wing
  pano('frente', 1.2, EX0, 0, 8.9, LZ - 0.03, 'ladrillo', LAD);
  for (const x of [2.6, 5.4]) {
    vent('frente', x, 10.6, 1.5, 1.5, LZ, { nx: 2 });
    vent('frente', x, 6.4, 1.5, 1.5, LZ - 0.03, { nx: 2 });
    vent('frente', x, 2.2, 1.5, 1.5, LZ - 0.03, { nx: 2 });
  }
  for (const x of [2.2, 4]) vent('fondo', x, 10.5, 1, 1.5, WB);
  for (const x of [2.2, 4]) vent('fondo', x, 6.4, 1, 1.5, WB);

  // sloping steel canopy over the left terrace
  const cy = x => 15 + 1.2 * x / EX0;
  const CZ0 = 2.6, CZ1 = 10;
  cuad([0.05, cy(0), CZ0], [EX0, cy(EX0), CZ0], [EX0, cy(EX0), CZ1], [0.05, cy(0), CZ1], 'metal', 0x4a4644);
  for (const z of [CZ0, 5, 7.5, CZ1]) {
    cuad([0.05, cy(0) - 0.4, z], [EX0, cy(EX0) - 0.4, z], [EX0, cy(EX0) - 0.28, z], [0.05, cy(0) - 0.28, z], 'metal', NEGRO);
    cuad([0.05, cy(0) - 0.1, z], [EX0, cy(EX0) - 0.1, z], [EX0, cy(EX0) + 0.03, z], [0.05, cy(0) + 0.03, z], 'metal', NEGRO);
    for (let i = 0; i < 9; i++) {
      const x = 0.1 + i * 0.89;
      caja(x, x + 0.06, cy(x) - 0.4, cy(x) + 0.01, z - 0.03, z + 0.03, 'metal', NEGRO);
    }
  }
  for (let i = 0; i < 9; i++) {
    const x = 0.1 + i * 0.89;
    caja(x, x + 0.08, cy(x) - 0.12, cy(x) - 0.01, CZ0, CZ1, 'metal', 0x6b6764);
  }
  for (const x of [0.5, 4]) for (const z of [3.2, 7.5])
    caja(x, x + 0.12, WY, cy(x) - 0.02, z - 0.06, z + 0.06, 'metal', NEGRO);
  baranda('frente', LX, EX0, WY, LZ + 0.12, { alto: 1, color: 0x55585b, cada: 0.4 });
  baranda('izq', LZ + 0.12, 10, WY, LX + 0.12, { alto: 1, color: 0x55585b, cada: 0.4 });
}
