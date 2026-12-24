export const medidas = { ancho: 17.0, fondo: 39.9, alto: 27.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa39e92, CON2 = 0x8b867b, PIZ = 0x4b4c50, PIZ2 = 0x3d3e42;
  const NEG = 0x1d1f21, VID = 0x6f858c, VOSC = 0x3a474c, BAL = 0xa9bbbb;
  const Y0 = 3.7, H = 3.5, N = 6, YT = Y0 + H * N;
  const XL = 3.5, XR = 12.1, ZB = 36;

  // ---------- Podium ----------
  caja(0.1, 16.9, 2.9, 4.0, 1.4, 39.5, 'ladrillo', PIZ);
  caja(0.1, 0.45, 0, 2.9, 1.4, 39.5, 'ladrillo', PIZ);
  caja(16.5, 16.9, 0, 2.9, 1.4, 39.5, 'ladrillo', PIZ);
  caja(3.6, 12.2, 0, 2.9, 2.5, 39.5, 'liso', 0x2a2b2d);
  caja(0.45, 3.6, 0, 2.9, 10, 39.5, 'liso', 0x242527);
  caja(12.2, 16.5, 0, 2.9, 5.5, 39.5, 'ladrillo', PIZ2);
  techo(0.12, 16.88, 1.42, 39.48, 4.02, 'concreto', 0x77756f);
  // Ground floor glazing, side returns and entrance
  ventana('frente', 3.75, 12.05, 0.08, 2.85, 2.5, {vidrio: VOSC, marco: NEG, nx: 6, ny: 1});
  ventana('der', 2.7, 5.3, 0.08, 2.75, 12.2, {vidrio: VOSC, marco: NEG, nx: 2, ny: 1});
  ventana('frente', 12.6, 14.6, 0.05, 2.5, 5.5, {vidrio: VOSC, marco: NEG, nx: 2, ny: 1});
  // Parking gate at the end of the driveway
  pano('frente', 0.6, 3.45, 0.05, 2.6, 9.97, 'metal', 0x4a4d50);
  for (let i = 0; i < 6; i++) caja(0.6, 3.45, 0.3 + i * 0.4, 0.36 + i * 0.4, 9.9, 10, 'metal', 0x777a7c);
  // Parking sign
  caja(0.8, 3.2, 2.88, 3.2, 1.33, 1.42, 'liso', 0x1f6fb5);
  aviso('frente', 0.82, 3.18, 2.9, 3.18, 1.31, 'CITY PARKING', {fondo: 0x2580cc, tinta: 0xffffff});
  // Terrace balustrades
  baranda('frente', 0.15, 2.75, 4.0, 1.5, {alto: 0.95, color: NEG, vidrio: BAL});
  baranda('frente', 12.6, 16.85, 4.0, 1.5, {alto: 0.95, color: NEG, vidrio: BAL});
  baranda('izq', 1.5, 39.4, 4.0, 0.18, {alto: 0.95, color: NEG, vidrio: BAL});
  baranda('der', 1.5, 39.4, 4.0, 16.82, {alto: 0.95, color: NEG, vidrio: BAL});
  baranda('fondo', 0.2, 16.8, 4.0, 39.4, {alto: 0.95, color: NEG, vidrio: BAL});

  // Round concrete columns under the overhang
  const columna = (cx, cz, r) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, 0, za], [xb, 0, zb], [xb, 2.95, zb], [xa, 2.95, za], 'concreto', 0xb9b5aa);
    }
  };
  columna(4.35, 1.9, 0.3);
  columna(11.45, 1.9, 0.3);

  // ---------- Tower ----------
  caja(XL, XR, Y0, YT, 1.0, ZB, 'concreto', CON2);
  // Side frames of the main facade
  caja(3.2, XL, Y0, YT, 0.03, 1.05, 'concreto', CON);
  caja(XR, 12.4, Y0, YT, 0.03, 1.05, 'concreto', CON);
  // Floor slabs and stepped beams
  for (let k = 0; k <= N; k++) {
    const y = Y0 + k * H;
    caja(3.17, 12.43, y, y + 0.35, 0, 1.08, 'concreto', CON);
    if (k > 0) caja(XL, XR, y - 0.3, y, 0.16, 1.0, 'concreto', CON2);
  }
  // Glazing and balconies
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * H;
    ventana('frente', XL + 0.04, XR - 0.04, y + 0.36, y + 2.98, 1.0, {vidrio: VID, marco: NEG, nx: 5, ny: 1});
    caja(XL, XR, y + 2.96, y + 3.2, 0.85, 1.0, 'metal', NEG);
    const xm = XL + (XR - XL) * 0.4;
    caja(xm - 0.07, xm + 0.07, y + 0.35, y + 2.98, 0.88, 1.0, 'metal', NEG);
    baranda('frente', XL, XR, y + 0.35, 0.1, {alto: 0.95, color: NEG, vidrio: BAL});
  }

  // ---------- Side facades: dark stone walls and recessed bays ----------
  const WL = 2.75, WR = 12.65;
  const murosI = [[1.08, 6, 25.3], [10, 22, 26.4], [26, 28.5, 25.7], [32.5, ZB, 25.7]];
  const murosD = [[1.08, 6.5, 25.3], [10, 12.5, 25.7], [16, 18.5, 25.7], [22, 24.5, 25.7], [28, ZB, 25.7]];
  for (const [a, b, t] of murosI) caja(WL, XL + 0.25, Y0, t, a, b, 'ladrillo', PIZ);
  for (const [a, b, t] of murosD) caja(XR - 0.25, WR, Y0, t, a, b, 'ladrillo', PIZ);

  const vano = (cara, a, b) => {
    const izq = cara === 'izq';
    const p = izq ? XL : XR, s = izq ? -1 : 1;
    const out = p + s * 0.45;
    for (let k = 0; k < N; k++) {
      const y = Y0 + k * H;
      caja(Math.min(p, out), Math.max(p, out), y + (k ? 0 : 0.2), y + 0.75, a, b, 'concreto', CON);
      ventana(cara, a + 0.05, b - 0.05, y + 0.77, y + 3.1, p, {vidrio: VID, marco: NEG, nx: 3, ny: 2});
      // Tilted sunshade panels
      const w = (b - a) / 3;
      for (let i = 0; i < 3; i++) {
        const z0 = a + i * w + 0.06, z1 = a + (i + 1) * w - 0.06;
        cuad([p, y + 2.75, z0], [p, y + 2.75, z1], [p + s * 0.62, y + 2.3, z1], [p + s * 0.62, y + 2.3, z0], 'metal', 0x747a7d);
      }
      baranda(cara, a, b, y + 0.75, p + s * 0.38, {alto: 0.5, color: NEG, cada: 0.5});
    }
    caja(Math.min(p, out), Math.max(p, out), YT, YT + 0.4, a, b, 'concreto', CON);
  };
  vano('izq', 6, 10);
  vano('izq', 22, 26);
  vano('izq', 28.5, 32.5);
  vano('der', 6.5, 10);
  vano('der', 12.5, 16);
  vano('der', 18.5, 22);
  vano('der', 24.5, 28);

  // Staggered pairs of small square windows on the broad left wall
  const pasos = [0, 1.3, 2.6, 1.3];
  for (let r = 0; r < 12; r++) {
    const y = 4.75 + r * 1.75;
    const z = 12.2 + pasos[r % 4];
    for (let q = 0; q < 2; q++) {
      for (let c = 0; c < 2; c++) {
        const a = z + q * 3.4 + c * 0.95;
        ventana('izq', a, a + 0.6, y, y + 0.75, WL, {vidrio: VOSC, marco: 0xb9b8b2, grosor: 0.08});
      }
    }
  }

  // ---------- Back facade ----------
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * H;
    caja(XL, XR, y + 0.32, y + 0.7, ZB, ZB + 0.15, 'concreto', CON);
    rejilla(XL + 0.3, XR - 0.3, y + 0.8, y + 3.05, 3, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZB, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
    }, {margenX: 0.15, margenY: 0});
  }
  ventana('fondo', 5, 11, 0.8, 2.6, 39.5, {vidrio: VOSC, marco: NEG, nx: 4, ny: 1});

  // ---------- Roof ----------
  techo(XL, XR, 1.0, ZB, YT + 0.03, 'concreto', 0x7d7b75);
  caja(3.2, 12.4, YT + 0.35, YT + 0.6, 0.1, 0.35, 'concreto', CON);
  caja(XL, XR, YT, 25.7, ZB - 0.25, ZB, 'ladrillo', PIZ);
  caja(5.2, 9.6, YT, 27.2, 13, 20, 'ladrillo', PIZ2);
  techo(5.25, 9.55, 13.05, 19.95, 27.2, 'concreto', 0x7d7b75);
  ventana('frente', 6.2, 8.4, 25.0, 26.8, 13, {vidrio: VOSC, marco: NEG, nx: 2, ny: 1});
  caja(6, 8, YT, 26.0, 25, 27.5, 'metal', 0x8b8f91);
  caja(8.6, 10.4, YT, 25.8, 25, 27, 'metal', 0x9a9d9e);

  // ---------- TINKKO sign ----------
  // Low plinth joining the sign base to the ground floor volume
  caja(5.5, 10.4, 0, 0.15, 0.85, 2.6, 'concreto', 0xb9b5aa);
  caja(5.5, 10.4, 0, 1.0, 0.35, 0.95, 'liso', 0x151617);
  // Travesaño y dos montantes que sostienen el rótulo calado sobre el pedestal.
  for (const x of [6.05, 9.48]) caja(x, x + 0.055, 0.96, 1.87, 0.52, 0.61, 'metal', 0x35373a);
  caja(5.85, 9.78, 1.77, 1.87, 0.475, 0.61, 'metal', 0x444649);
}
