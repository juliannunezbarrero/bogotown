export const medidas = { ancho: 14.2, fondo: 29.0, alto: 28.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c8d82, BR2 = 0xb09a87, CO = 0x9b9c96, AZ = 0x2458b0, AZ2 = 0x3d74c4;
  const OSC = 0x1b2230, MAR = 0x1d2229, HUECO = 0x3a322d, VALLA = 0x59616c;
  const N = 8, B0 = 3.4, Y0 = 4.1, H = 2.75, VIGA = 0.55;
  const YT = Y0 + N * H; // 26.1
  const ZB = 28.9;

  // ---------- Main volumes ----------
  caja(0, 13.5, B0, YT, 1.2, ZB, 'ladrillo', BR);
  caja(0, 13.5, 0, B0, 4.5, ZB, 'ladrillo', 0x80695c);
  caja(2.8, 5.85, Y0, YT, 0.25, 1.2, 'ladrillo', BR);
  caja(11.2, 13.4, Y0, YT, 0.25, 1.2, 'ladrillo', BR);
  // brick band above the ground floor, and its soffit
  caja(0, 14.2, B0, Y0, -0.05, 1.2, 'ladrillo', BR);
  cuad([0, B0 - 0.01, -0.05], [14.2, B0 - 0.01, -0.05], [14.2, B0 - 0.01, 4.5], [0, B0 - 0.01, 4.5], 'concreto', 0x5b5a57);
  // right side wall, split by the vertical slit
  caja(13.4, 14.2, Y0, 27.1, 0, 10.3, 'ladrillo', BR2);
  caja(13.4, 14.2, B0, Y0, 1.2, 10.3, 'ladrillo', BR2);
  caja(13.4, 14.2, 0, B0, 1.5, 10.3, 'ladrillo', BR2);
  caja(13.4, 14.2, 0, 27.1, 10.9, 12, 'ladrillo', BR2);
  caja(13.4, 14.2, 0, Y0, 10.3, 10.9, 'ladrillo', BR2);

  // ---------- Main facade, floor by floor ----------
  for (let k = 0; k < N; k++) {
    const y0 = Y0 + k * H, y1 = y0 + H - VIGA, ym = y0 + (y1 - y0) * 0.48;
    // concrete beam
    caja(2.8, 13.4, y1, y0 + H, -0.05, 1.2, 'concreto', CO);
    cuad([2.8, y1 - 0.005, -0.05], [13.4, y1 - 0.005, -0.05], [13.4, y1 - 0.005, 1.2], [2.8, y1 - 0.005, 1.2], 'concreto', 0x6f6f6b);
    // splayed brick walls
    cuad([5.85, y0, 0.25], [6.95, y0, 1.2], [6.95, y1, 1.2], [5.85, y1, 0.25], 'ladrillo', 0xa89a8e);
    cuad([10.15, y0, 1.2], [11.2, y0, 0.25], [11.2, y1, 0.25], [10.15, y1, 1.2], 'ladrillo', 0xa89a8e);
    // wide window
    ventana('frente', 2.8, 4.32, y0, y1, 0.25, {vidrio: AZ, marco: MAR});
    ventana('frente', 4.32, 5.85, y0, ym, 0.25, {vidrio: AZ, marco: MAR});
    ventana('frente', 4.32, 5.85, ym, y1, 0.25, {vidrio: AZ, marco: MAR});
    // recessed window: open dark leaf plus two blue ones
    ventana('frente', 6.95, 7.95, y0, y1, 1.2, {vidrio: OSC, marco: MAR});
    ventana('frente', 7.95, 9.05, y0, y1, 1.2, {vidrio: AZ, marco: MAR});
    ventana('frente', 9.05, 10.15, y0, y1, 1.2, {vidrio: k === 1 ? 0x59616a : AZ, marco: MAR});
    // right window
    ventana('frente', 11.2, 12.25, y0, ym, 0.25, {vidrio: AZ, marco: MAR});
    ventana('frente', 11.2, 12.25, ym, y1, 0.25, {vidrio: OSC, marco: MAR});
    ventana('frente', 12.25, 13.4, y0, y1, 0.25, {vidrio: AZ, marco: MAR});
    // awning leaves, slightly open
    const ab = 0.17 - 0.06 * (k % 3);
    cuad([11.25, ym + 0.05, ab - 0.12], [12.2, ym + 0.05, ab - 0.12], [12.2, y1 - 0.04, 0.2], [11.25, y1 - 0.04, 0.2], 'vidrio', k === 0 ? 0xa9bccb : AZ2);
    if (k > 0 && k % 2 === 0) {
      cuad([4.38, ym + 0.05, 0], [5.8, ym + 0.05, 0], [5.8, y1 - 0.04, 0.2], [4.38, y1 - 0.04, 0.2], 'vidrio', AZ2);
    }
  }

  // ---------- Perforated brick tower ----------
  const tiras = [[0, 0.4, 2], [0.65, 2.15, 7], [2.4, 2.8, 2]];
  for (const t of tiras) caja(t[0], t[1], Y0, YT, 0, 1.2, 'ladrillo', BR);
  for (const g of [[0.4, 0.65], [2.15, 2.4]]) {
    pano('frente', g[0], g[1], Y0, YT, 0.7, 'vidrio', 0x18253c);
    for (let k = 1; k <= N; k++) caja(g[0], g[1], Y0 + k * H - 0.22, Y0 + k * H, 0.06, 1.2, 'concreto', CO);
  }
  const filas = 96, paso = (YT - Y0) / filas;
  for (let j = 0; j < filas; j++) {
    const y = Y0 + j * paso + 0.06;
    for (const t of tiras) {
      const w = (t[1] - t[0]) / t[2];
      const d = (j % 2 ? 0.015 : -0.015);
      for (let i = 0; i < t[2]; i++) {
        const c = t[0] + (i + 0.5) * w + d;
        pano('frente', c - 0.065, c + 0.065, y, y + 0.11, -0.012, 'liso', HUECO);
      }
    }
  }

  // ---------- Open ground floor ----------
  pano('frente', 0, 4.6, 0, B0, 4.48, 'ladrillo', 0x7d6558);
  pano('frente', 4.6, 13.4, 0, B0, 4.48, 'liso', 0x25231f);
  for (const x of [0.1, 6.1, 12.7]) caja(x, x + 0.5, 0, B0, 0.16, 0.75, 'concreto', 0x85857f);
  // perforated brick piers
  for (const x of [7.1, 11.9]) {
    caja(x, x + 0.45, 0, B0, 0.9, 1.4, 'ladrillo', BR);
    for (let j = 0; j < 6; j++) pano('frente', x + 0.1, x + 0.35, 2.2 + j * 0.2, 2.3 + j * 0.2, 0.888, 'liso', HUECO);
  }
  // yellow pipes hung from the slab
  const AM = 0xb99a3c;
  caja(0.6, 6.1, 3.08, 3.18, 0.5, 0.6, 'metal', AM);
  caja(0.6, 3.6, 2.88, 2.98, 0.6, 0.7, 'metal', AM);
  caja(6.6, 12.7, 3.05, 3.13, 0.55, 0.63, 'metal', AM);
  for (const x of [1.2, 3.4]) caja(x, x + 0.1, 2.88, B0, 0.55, 0.65, 'metal', AM);
  caja(6.75, 6.85, 2.75, B0, 0.52, 0.62, 'metal', AM);
  // sheet-metal site enclosure
  caja(0, 14.2, 0, 2.3, 0.08, 0.16, 'metal', VALLA);
  for (const x of [0, 3.9, 7.9, 9.7, 14.08]) caja(x, x + 0.12, 0, 2.42, 0.02, 0.16, 'metal', 0x6d7680);
  for (const x of [2, 5.9, 11.8]) pano('frente', x, x + 0.03, 0.05, 2.28, 0.07, 'liso', 0x3d444d);
  pano('frente', 1.5, 2.9, 0.95, 1.9, 0.065, 'liso', 0x34495a);
  caja(14.12, 14.2, 0, 2.3, 0.16, 1.5, 'metal', VALLA);

  // ---------- Right side: slit and deep brick grid ----------
  for (let k = 0; k < N; k++) {
    const y0 = Y0 + k * H;
    ventana('der', 10.3, 10.9, y0, y0 + H - 0.4, 13.5, {vidrio: OSC, marco: MAR});
    caja(13.4, 14.1, y0 + H - 0.4, y0 + H, 10.3, 10.9, 'ladrillo', BR2);
  }
  const NC = 6, ZG0 = 12, ZG1 = ZB, F = 0.4, pz = (ZG1 - F - ZG0) / NC;
  for (let i = 1; i <= NC; i++) {
    const z = ZG0 + i * pz;
    caja(13.5, 14.2, 0, YT + 0.4, z, z + F, 'ladrillo', BR2);
  }
  caja(13.5, 14.2, 0, Y0, ZG0, ZG1, 'ladrillo', BR2);
  for (let k = 0; k < N; k++) {
    const y0 = Y0 + k * H, y1 = y0 + H - 0.5;
    const yt = k === N - 1 ? YT + 0.4 : y0 + H;
    caja(13.5, 14.18, y1, yt, ZG0, ZG1, 'ladrillo', BR2);
    cuad([13.5, y1 - 0.005, ZG0], [14.18, y1 - 0.005, ZG0], [14.18, y1 - 0.005, ZG1], [13.5, y1 - 0.005, ZG1], 'ladrillo', 0x8a7767);
    for (let i = 0; i < NC; i++) {
      const a = ZG0 + i * pz + (i === 0 ? 0 : F), b = ZG0 + (i + 1) * pz;
      ventana('der', a, b, y0, y1, 13.5, {vidrio: (i + k) % 4 === 0 ? 0x4a525a : 0x2b3a50, marco: MAR, nx: 2});
    }
  }

  // ---------- Left side: party wall with slab lines ----------
  for (let k = 0; k <= N; k++) {
    const y = Y0 + k * H;
    pano('izq', 1.2, ZB, y - 0.35, y, 0, 'concreto', CO);
  }

  // ---------- Back ----------
  for (let k = 0; k < N; k++) {
    const y0 = Y0 + k * H;
    pano('fondo', 0, 13.5, y0 + H - 0.4, y0 + H, ZB + 0.015, 'concreto', CO);
    rejilla(0.6, 13.2, y0 + 0.5, y0 + H - 0.45, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0 + 0.4, a1 - 0.4, b0, b1, ZB, {vidrio: 0x2b4a80, marco: MAR, nx: 2});
    }, {margenX: 0, margenY: 0});
  }
  ventana('fondo', 1, 4, 0.9, 2.6, ZB, {vidrio: OSC, marco: MAR, nx: 3});
  pano('fondo', 9, 10.2, 0, 2.3, ZB + 0.02, 'metal', 0x4b5057);

  // ---------- Top and roof ----------
  caja(0, 13.4, YT, YT + 0.45, -0.05, 0.25, 'concreto', CO);
  caja(0, 0.25, YT, YT + 0.45, 0.25, ZB, 'ladrillo', BR);
  caja(0.25, 13.5, YT, YT + 0.45, ZB - 0.25, ZB, 'ladrillo', BR);
  techo(0.25, 13.4, 0.25, ZB - 0.25, YT + 0.02, 'concreto', 0x86867f);
  // stair and lift core, machine room, vents
  caja(1.2, 5.2, YT, 28.5, 10, 16, 'ladrillo', BR);
  caja(1.1, 5.3, 28.5, 28.7, 9.9, 16.1, 'concreto', CO);
  pano('der', 12.2, 13.1, YT + 0.02, 28.1, 5.215, 'metal', 0x4b5057);
  caja(7.5, 10, YT, 27.7, 18, 21, 'concreto', 0x8e8e88);
  for (const z of [6, 15, 24]) caja(9.5, 10.1, YT, 26.9, z, z + 0.6, 'metal', 0x8b8f92);
}
