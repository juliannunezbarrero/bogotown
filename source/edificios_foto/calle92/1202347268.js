export const medidas = { ancho: 32.9, fondo: 23.4, alto: 40.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8987d, BR2 = 0x95856b, BR3 = 0xb3a488, SLAB = 0xb5a990;
  const DARK = 0x1c1e20, GLASS = 0x33414a, GDARK = 0x1b2329, RAIL = 0xa9bcc0, WOOD = 0xa06f43;
  const F0 = 4.3, H = 3.3, N = 10;
  const F = [];
  for (let k = 0; k <= N; k++) F.push(F0 + H * k);
  const TOP = F[N];
  const ZF = 0.5, ZW = 1.9;    // front edge of the fins / recessed glass plane
  const XR = 31.7, ZB = 22.4;  // right and back core planes
  const HEAD = 0.9;            // drop of the sloped brick soffits

  // ---------- massing ----------
  caja(0.5, 11.9, 0, F0, ZW, ZB, 'ladrillo', BR2);
  caja(11.9, 20.3, 0, F0, 3.6, ZB, 'ladrillo', BR2);
  caja(20.3, XR, 0, F0, ZW, ZB, 'ladrillo', BR2);
  caja(0.5, XR, F0 - HEAD, TOP, ZW, ZB, 'ladrillo', BR2);
  // ceiling of the entrance recess
  cuad([11.9, F0 - HEAD, ZW], [20.3, F0 - HEAD, ZW], [20.3, F0 - HEAD, 3.6], [11.9, F0 - HEAD, 3.6], 'ladrillo', BR2);

  // ---------- main facade: corner piers and splayed fins ----------
  caja(0, 0.9, 0, TOP, ZF, ZW, 'ladrillo', BR);
  cuad([0.9, 0, ZF], [1.4, 0, ZW], [1.4, TOP, ZW], [0.9, TOP, ZF], 'ladrillo', BR3);
  caja(XR, 32.9, 0, TOP, ZF, ZW, 'ladrillo', BR);
  cuad([XR, 0, ZF], [31.3, 0, ZW], [31.3, TOP, ZW], [XR, TOP, ZF], 'ladrillo', BR3);

  const ejes = [7.7, 11.9, 16.1, 20.3, 24.5];
  const hf = 0.18, hb = 0.32;
  ejes.forEach((x, i) => {
    const y0 = i === 2 ? F0 - 0.16 : 0; // the entrance spans two bays
    pano('frente', x - hf, x + hf, y0, TOP, ZF, 'ladrillo', BR3);
    cuad([x - hf, y0, ZF], [x - hb, y0, ZW], [x - hb, TOP, ZW], [x - hf, TOP, ZF], 'ladrillo', BR);
    cuad([x + hf, y0, ZF], [x + hb, y0, ZW], [x + hb, TOP, ZW], [x + hf, TOP, ZF], 'ladrillo', BR);
  });

  // balcony slabs with the inclined brick soffit
  for (let k = 0; k <= N; k++) {
    const y = F[k];
    caja(0.5, 32.4, y - 0.16, y, ZF + 0.08, ZW, 'ladrillo', SLAB);
    cuad([0.5, y - 0.16, ZF + 0.08], [32.4, y - 0.16, ZF + 0.08], [32.4, y - HEAD, ZW], [0.5, y - HEAD, ZW], 'ladrillo', BR2);
  }

  // glass bays [glass a0, a1, railing a0, a1, panes]
  const vanos = [
    [1.42, 7.36, 0.98, 7.5, 3],
    [8.04, 11.56, 7.9, 11.7, 2],
    [12.24, 15.76, 12.1, 15.9, 2],
    [16.44, 19.96, 16.3, 20.1, 2],
    [20.64, 24.16, 20.5, 24.3, 2],
    [24.84, 31.28, 24.7, 31.62, 3]
  ];
  for (let k = 0; k < N; k++) {
    for (const v of vanos) {
      ventana('frente', v[0], v[1], F[k] + 0.04, F[k + 1] - HEAD, ZW, {vidrio: GLASS, marco: DARK, nx: v[4], ny: 1});
      baranda('frente', v[2], v[3], F[k], ZF + 0.2, {alto: 1.0, color: 0x4a4f50, vidrio: RAIL});
    }
  }

  // ---------- ground floor ----------
  for (const i of [0, 1, 4, 5]) {
    const v = vanos[i];
    ventana('frente', v[0], v[1], 0.1, 2.6, ZW, {vidrio: GDARK, marco: DARK, nx: v[4], ny: 1});
    ventana('frente', v[0], v[1], 2.6, F0 - HEAD, ZW, {vidrio: GDARK, marco: DARK, nx: v[4], ny: 1});
  }
  // recessed entrance: sign wall, glazing and timber door
  caja(11.9, 13.4, 0, F0 - HEAD, ZW, 3.6, 'liso', 0x2b2a28);
  aviso('frente', 12.3, 13.35, 2.2, 2.75, ZW - 0.03, 'COPHE', {fondo: 0x2b2a28, tinta: 0xe6e0d2});
  ventana('frente', 13.4, 15.5, 0.05, F0 - HEAD, 3.6, {vidrio: GDARK, marco: DARK, nx: 2, ny: 1});
  ventana('frente', 17.0, 20.28, 0.05, F0 - HEAD, 3.6, {vidrio: GDARK, marco: DARK, nx: 3, ny: 1});
  ventana('frente', 15.5, 17.0, 2.75, F0 - HEAD, 3.6, {vidrio: GDARK, marco: DARK});
  caja(15.5, 17.0, 0, 2.75, 3.48, 3.6, 'liso', WOOD);
  caja(16.72, 16.78, 0.7, 2.1, 3.42, 3.48, 'metal', 0x26282a);

  // ---------- right side: same grid, with balconies ----------
  const zd = [6.0, 10.1, 14.2, 18.3];
  caja(XR, 32.9, 0, TOP, 22.3, 23.4, 'ladrillo', BR);
  for (const z of zd) {
    pano('der', z - hf, z + hf, 0, TOP, 32.9, 'ladrillo', BR3);
    cuad([32.9, 0, z - hf], [XR, 0, z - hb], [XR, TOP, z - hb], [32.9, TOP, z - hf], 'ladrillo', BR);
    cuad([32.9, 0, z + hf], [XR, 0, z + hb], [XR, TOP, z + hb], [32.9, TOP, z + hf], 'ladrillo', BR);
  }
  for (let k = 0; k <= N; k++) {
    const y = F[k];
    caja(XR, 32.82, y - 0.16, y, ZW, 22.3, 'ladrillo', SLAB);
    cuad([32.82, y - 0.16, ZW], [32.82, y - 0.16, 22.3], [XR, y - HEAD, 22.3], [XR, y - HEAD, ZW], 'ladrillo', BR2);
  }
  const bordes = [ZW, ...zd, 22.3];
  for (let b = 0; b < 5; b++) {
    const a0 = bordes[b] + (b === 0 ? 0.04 : hb + 0.02);
    const a1 = bordes[b + 1] - (b === 4 ? 0.04 : hb + 0.02);
    ventana('der', a0, a1, 0.1, F0 - HEAD, XR, {vidrio: GDARK, marco: DARK, nx: 2, ny: 1});
    for (let k = 0; k < N; k++) {
      ventana('der', a0, a1, F[k] + 0.04, F[k + 1] - HEAD, XR, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
      const r0 = bordes[b] + (b === 0 ? 0 : hf);
      const r1 = bordes[b + 1] - (b === 4 ? 0 : hf);
      pano('der', r0, r1, F[k], F[k] + 0.97, 32.7, 'vidrio', RAIL);
      caja(32.67, 32.73, F[k] + 0.95, F[k] + 1.0, r0, r1, 'metal', 0x4a4f50);
    }
  }

  // ---------- left side: solid brick with recessed openings ----------
  const huecos = [[4.4, 7.2], [8.9, 11.7], [13.4, 16.2], [17.9, 20.7]];
  caja(0, 0.5, 0, F0, ZW, ZB, 'ladrillo', BR);
  let zp = ZW;
  for (const h of huecos) {
    caja(0, 0.5, F0, TOP, zp, h[0], 'ladrillo', BR);
    zp = h[1];
    for (let k = 0; k < N; k++) {
      const y0 = F[k] + 0.55, y1 = F[k + 1] - 0.75;
      ventana('izq', h[0] + 0.02, h[1] - 0.02, y0, y1, 0.5, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
      caja(0, 0.5, k === 0 ? F0 : F[k] - 0.75, y0, h[0], h[1], 'ladrillo', BR);
    }
    caja(0, 0.5, TOP - 0.75, TOP, h[0], h[1], 'ladrillo', BR);
  }
  caja(0, 0.5, F0, TOP, zp, ZB, 'ladrillo', BR);

  // ---------- back ----------
  caja(0.8, 1.5, 0, TOP, ZB, 23.3, 'ladrillo', BR);
  for (const x of ejes) caja(x - 0.25, x + 0.25, 0, TOP, ZB, 23.3, 'ladrillo', BR);
  for (let k = 0; k <= N; k++) {
    caja(1.5, XR, F[k] - 0.75, F[k] + (k < N ? 0.3 : 0), ZB, 23.1, 'ladrillo', BR2);
  }
  const lim = [1.25, ...ejes, 31.95];
  for (let b = 0; b < 6; b++) {
    const a0 = lim[b] + 0.27, a1 = lim[b + 1] - 0.27;
    for (let k = 0; k < N; k++) {
      ventana('fondo', a0, a1, F[k] + 0.3, F[k + 1] - 0.75, ZB, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
    }
    if (b === 2) {
      caja(a0 + 0.8, a1 - 0.8, 0, 2.5, ZB, ZB + 0.08, 'metal', 0x3a3d3f);
    } else {
      ventana('fondo', a0, a1, 0.9, F0 - 0.75, ZB, {vidrio: GDARK, marco: DARK, nx: 2, ny: 1});
    }
  }

  // ---------- roof ----------
  techo(0.5, XR, ZW, ZB, TOP + 0.03, 'concreto', 0x8f8d87);
  const PY = TOP + 1.05;
  caja(0, 32.9, TOP, PY, ZF, ZF + 0.3, 'ladrillo', BR);
  caja(0, 0.3, TOP, PY, ZF + 0.3, ZB, 'ladrillo', BR);
  caja(32.6, 32.9, TOP, PY, ZF + 0.3, 23.1, 'ladrillo', BR);
  caja(0.8, 32.9, TOP, PY, 23.0, 23.3, 'ladrillo', BR);
  caja(0, 1.1, TOP, PY, ZB - 0.3, ZB, 'ladrillo', BR);
  caja(0.8, 1.1, TOP, PY, ZB, 23.0, 'ladrillo', BR);
  // close the roof edge behind the back parapet
  techo(0.8, 32.9, ZB, 23.3, TOP + 0.03, 'concreto', 0x8f8d87);

  // set-back stair and lift core, plus plant
  caja(11, 21.5, TOP, TOP + 2.9, 9, 16.5, 'ladrillo', BR2);
  caja(10.8, 21.7, TOP + 2.9, TOP + 3.1, 8.8, 16.7, 'concreto', 0xa39c8c);
  ventana('frente', 12, 15, TOP + 0.9, TOP + 2.3, 9, {vidrio: GLASS, marco: DARK, nx: 3, ny: 1});
  caja(18.2, 19.2, TOP, TOP + 2.2, 8.93, 9, 'metal', 0x44484a);
  caja(24.5, 26.7, TOP, TOP + 1.3, 11, 13, 'metal', 0x9a9e9f);
  caja(27.4, 29.4, TOP, TOP + 1.3, 11, 13, 'metal', 0x9a9e9f);
  caja(5, 7.5, TOP, TOP + 1.1, 13, 15.2, 'metal', 0x9a9e9f);
}
