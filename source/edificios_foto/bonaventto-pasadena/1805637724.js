export const medidas = { ancho: 27.1, fondo: 48.5, alto: 34.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a7560, LAD2 = 0x8a6753, BEI = 0xb5a893, CON = 0xc4bdb0, OSC = 0x2b2c2e;
  const VID = 0x9fb2bd, VOS = 0x46525a, SOF = 0xd0cabd, GRIS = 0x8d8a85;
  const V = { vidrio: VID, marco: OSC, grosor: 0.07, saliente: 0.06 };
  const VO = { vidrio: VOS, marco: OSC, grosor: 0.07, saliente: 0.05 };
  const F0 = 7.0, H = 2.6, N = 9, YT = F0 + H * N; // 30.4
  const XD = 25.6, XR = 24.4;                      // tower side plane / balcony recess plane

  // ---------- PODIUM: recessed ground floor ----------
  caja(0, 25.2, 0, 2.9, 20.6, 46.6, 'ladrillo', LAD2);
  caja(10.5, 25.2, 0, 2.9, 15, 20.6, 'ladrillo', LAD2);
  caja(8.6, 25.2, 0, 2.9, 1.2, 15, 'ladrillo', LAD2);
  // projecting brick band
  caja(0, 27, 2.95, 4.7, 20.6, 48.4, 'ladrillo', LAD);
  caja(10.5, 27, 2.95, 4.7, 15, 20.6, 'ladrillo', LAD);
  caja(8.6, 27, 2.95, 4.7, 0, 15, 'ladrillo', LAD);
  // pale soffits
  caja(0.1, 26.9, 2.85, 2.95, 20.7, 48.3, 'liso', SOF);
  caja(10.6, 26.9, 2.85, 2.95, 15, 20.7, 'liso', SOF);
  caja(8.7, 26.9, 2.85, 2.95, 0.1, 15, 'liso', SOF);
  // planter parapets
  caja(26.75, 27, 4.7, 5.1, 0, 48.4, 'ladrillo', LAD);
  caja(0, 26.75, 4.7, 5.1, 48.15, 48.4, 'ladrillo', LAD);
  caja(8.6, 26.75, 4.7, 5.1, 0, 0.25, 'ladrillo', LAD);
  caja(8.6, 8.85, 4.7, 5.1, 0.25, 15, 'ladrillo', LAD);
  caja(0, 0.25, 4.7, 5.1, 20.6, 48.15, 'ladrillo', LAD);
  caja(0.25, 10.5, 4.7, 5.1, 20.6, 20.85, 'ladrillo', LAD);

  // ground floor, park side: brick piers and dark glazing
  for (let i = 0; i < 8; i++) {
    const z = 0.6 + i * 6.05;
    caja(25.2, 26.4, 0, 2.9, z, z + 1.1, 'ladrillo', LAD);
    if (i < 7) {
      ventana('der', z + 1.4, z + 5.7, 0.25, 2.65, 25.2, { vidrio: VOS, marco: OSC, nx: 3 });
    }
  }
  // corner pier
  caja(24.4, 26.4, 0, 2.9, 46.0, 47.9, 'ladrillo', LAD);
  // street end with entrance, sign wall and garage
  ventana('fondo', 20.4, 24.2, 0.05, 2.6, 46.6, { vidrio: VOS, marco: OSC, nx: 3 });
  caja(15.1, 20.1, 0, 2.9, 46.6, 47.9, 'ladrillo', LAD);
  pano('fondo', 15.5, 16.7, 0.05, 2.15, 47.93, 'metal', 0x26272a);
  aviso('fondo', 17.1, 19.7, 1.1, 1.5, 47.94, 'SOTAVENTO', { fondo: LAD, tinta: 0xd8d5cf });
  for (let i = 0; i < 7; i++) {
    const d = (i % 2) * 0.12;
    pano('fondo', 17.9 + d, 18.85 + d, 1.6 + i * 0.15, 1.7 + i * 0.15, 47.94, 'metal', 0xd2d0cb);
  }
  pano('fondo', 10.6, 14.7, 0.05, 2.7, 46.63, 'metal', 0x303236);
  for (let i = 0; i < 9; i++) pano('fondo', 10.8 + i * 0.44, 10.86 + i * 0.44, 0.05, 2.7, 46.66, 'metal', 0x5a5c60);
  caja(7.6, 10.2, 0, 2.9, 46.6, 47.9, 'ladrillo', LAD);
  ventana('fondo', 3.2, 7.2, 0.8, 2.6, 46.6, { vidrio: VOS, marco: OSC, nx: 3 });
  caja(0, 2.4, 0, 2.9, 46.6, 47.9, 'ladrillo', LAD);
  // main front ground floor
  caja(8.8, 10.2, 0, 2.9, 0.4, 1.2, 'ladrillo', LAD);
  caja(16.2, 17.4, 0, 2.9, 0.4, 1.2, 'ladrillo', LAD);
  ventana('frente', 10.5, 15.9, 0.25, 2.65, 1.2, { vidrio: VOS, marco: OSC, nx: 4 });
  ventana('frente', 17.7, 24.9, 0.05, 2.65, 1.2, { vidrio: VOS, marco: OSC, nx: 5 });

  // ---------- PLANTING on the podium edge ----------
  const VER = [0x5f7038, 0x74803f, 0x4c6032, 0x8f8a4c];
  caja(26.2, 26.75, 4.7, 5.3, 0.3, 48.1, 'liso', 0x53652f);
  caja(6, 26.2, 4.7, 5.3, 47.65, 48.15, 'liso', 0x6d7038);
  caja(9, 26.2, 4.7, 5.3, 0.25, 0.7, 'liso', 0x53652f);
  for (let i = 0; i < 125; i++) {
    const z = 0.7 + i * 0.375, d = ((i * 7) % 11) / 11 - 0.5, h = 5.65 + ((i * 5) % 7) * 0.08;
    const t = 26.2 + ((i * 3) % 5) * 0.18;
    cuad([26.5, 4.8, z], [26.5, 4.8, z + 0.2], [t, h, z + d + 0.06], [t, h, z + d], 'liso', VER[i % 4]);
  }
  for (let i = 0; i < 52; i++) {
    const x = 6.6 + i * 0.375, d = ((i * 7) % 11) / 11 - 0.5, h = 5.65 + ((i * 5) % 7) * 0.08;
    const t = 47.6 + ((i * 3) % 5) * 0.17;
    cuad([x, 4.8, 47.9], [x + 0.2, 4.8, 47.9], [x + d + 0.06, h, t], [x + d, h, t], 'liso', VER[i % 4]);
  }
  for (let i = 0; i < 40; i++) {
    const x = 9.6 + i * 0.41, d = ((i * 7) % 11) / 11 - 0.5, h = 5.65 + ((i * 5) % 7) * 0.08;
    const t = 0.1 + ((i * 3) % 5) * 0.17;
    cuad([x, 4.8, 0.5], [x + 0.2, 4.8, 0.5], [x + d + 0.06, h, t], [x + d, h, t], 'liso', VER[i % 4]);
  }

  // ---------- TOWERS ----------
  // central core joining both towers behind the deep notch
  caja(10.6, 22, 4.7, YT, 22.6, 25.7, 'ladrillo', LAD2);
  techo(10.6, 22, 22.6, 25.7, YT + 0.02, 'concreto', GRIS);

  function torre(xi, z0, z1, esquina) {
    // esquina: +1 = outer corner at z1 (back tower), -1 = outer corner at z0
    const L = z1 - z0;
    const zz = (a, b) => esquina > 0 ? [z1 - b, z1 - a] : [z0 + a, z0 + b];
    const cara = esquina > 0 ? 'fondo' : 'frente';
    const pE = esquina > 0 ? z1 : z0;
    const ext = d => pE + esquina * d;

    // recessed terrace storey
    const n = zz(1.2, L);
    caja(xi + 0.4, XD, 4.7, 6.5, n[0], n[1], 'ladrillo', LAD2);
    // main body and the outer layer that leaves the balcony bays open
    caja(xi, XR, 6.5, YT, z0, z1, 'ladrillo', LAD);
    for (const s of [[0, 8.8], [12.3, 17.7], [20.7, L]]) {
      const q = zz(s[0], s[1]);
      caja(XR, XD, 6.5, YT, q[0], q[1], 'ladrillo', LAD);
    }
    // pale soffit of the overhang
    const so = zz(0.05, 1.25);
    caja(xi + 0.05, XD - 0.05, 6.42, 6.5, so[0], so[1], 'liso', SOF);

    // terrace storey openings
    for (const s of [[3.2, 6.4], [8.9, 12.1], [13.5, 17], [17.8, 20.6]]) {
      const q = zz(s[0], s[1]);
      ventana('der', q[0], q[1], 4.95, 6.3, XD, VO);
    }
    const p2 = ext(-1.2);
    ventana(cara, XD - 4.0, XD - 2.8, 4.8, 6.35, p2, VO);
    ventana(cara, XD - 13.5, XD - 9.2, 4.8, 6.35, p2, { vidrio: VOS, marco: OSC, nx: 3 });

    // concrete fin beside the balconies
    const fin = zz(12.3, 13.2);
    caja(XD - 0.1, 26.15, 4.7, YT + 0.9, fin[0], fin[1], 'concreto', CON);

    // full-height strips on the end facade
    pano(cara, XD - 3.3, XD - 2.4, 6.5, YT, ext(0.02), 'liso', BEI);
    const W = XD - xi;
    if (W > 16) pano(cara, XD - 15.9, XD - 15.1, 6.5, YT, ext(0.02), 'liso', 0x8c7562);

    for (let k = 0; k < N; k++) {
      const f = F0 + k * H, a = f + 0.8, b = f + 2.3;
      // side facade: two window pairs with pale panels
      for (const g of [[2.0, 3.8, 5.4, 7.0], [13.45, 14.9, 16.0, 17.35]]) {
        const w1 = zz(g[0], g[1]), m = zz(g[1], g[2]), w2 = zz(g[2], g[3]);
        ventana('der', w1[0], w1[1], a, b, XD, V);
        ventana('der', w2[0], w2[1], a, b, XD, V);
        pano('der', m[0], m[1], a, b, XD + 0.025, 'liso', BEI);
        const c1 = w1[0] + (w1[1] - w1[0]) * 0.65, c2 = w2[0] + (w2[1] - w2[0]) * 0.65;
        pano('der', c1, c1 + 0.06, a, b, XD + 0.065, 'metal', OSC);
        pano('der', c2, c2 + 0.06, a, b, XD + 0.065, 'metal', OSC);
      }
      // balconies
      for (const g of [[8.8, 12.3], [17.7, 20.7]]) {
        const q = zz(g[0], g[1]);
        const c = (q[0] + q[1]) / 2;
        ventana('der', q[0] + 0.12, q[1] - 0.12, f + 0.05, f + 2.25, XR, VO);
        pano('der', c - 0.04, c + 0.04, f + 0.05, f + 2.25, XR + 0.065, 'metal', OSC);
        caja(XR, 26.3, f - 0.22, f, q[0], q[1], 'concreto', CON);
        caja(26.15, 26.3, f, f + 0.4, q[0], q[1], 'concreto', CON);
        caja(XD, 26.15, f, f + 0.4, q[0], q[0] + 0.12, 'concreto', CON);
        caja(XD, 26.15, f, f + 0.4, q[1] - 0.12, q[1], 'concreto', CON);
        baranda('der', q[0] + 0.05, q[1] - 0.05, f + 0.4, 26.22, { alto: 0.65, color: OSC, cada: 1.1 });
        for (let r = 0; r < 3; r++) {
          pano('der', q[0] + 0.05, q[1] - 0.05, f + 0.52 + r * 0.15, f + 0.56 + r * 0.15, 26.25, 'metal', OSC);
        }
      }
      // end facade
      const vent = (u0, u1) => {
        ventana(cara, XD - u1, XD - u0, a, b, pE, V);
        const c = XD - u0 - (u1 - u0) * 0.3;
        pano(cara, c - 0.03, c + 0.03, a, b, ext(0.065), 'metal', OSC);
      };
      const chica = (u0, u1) => {
        pano(cara, XD - u1, XD - u0, a + 0.55, b, ext(0.03), 'metal', OSC);
        pano(cara, XD - u1 + 0.1, XD - u0 - 0.06, a + 0.61, b - 0.12, ext(0.05), 'vidrio', VOS);
      };
      ventana(cara, XD - 3.25, XD - 2.45, a, b, pE, V);
      vent(4.6, 6.3);
      chica(7.3, 8.0);
      vent(9.0, 10.9);
      pano(cara, XD - 12.2, XD - 10.9, a, b, ext(0.025), 'liso', BEI);
      vent(12.2, 14.1);
      if (W > 16) {
        chica(15.2, 15.8);
        vent(17.0, 18.9);
      }
      // rear side facade (not visible in the photos): same rhythm, simplified
      for (const g of [[3, 4.8], [14, 15.8]]) {
        const q = zz(g[0], g[1]);
        ventana('izq', q[0], q[1], a, b, xi, V);
      }
      for (const g of [[7.2, 8.8], [10.4, 11.1], [18, 19.4]]) {
        const q = zz(g[0], g[1]);
        pano('izq', q[0], q[1], a, b, xi - 0.02, 'metal', OSC);
        pano('izq', q[0] + 0.08, q[1] - 0.08, a + 0.08, b - 0.08, xi - 0.04, 'vidrio', VID);
      }
    }

    // ---------- ROOF ----------
    techo(xi, XR, z0, z1, YT + 0.02, 'concreto', GRIS);
    caja(xi, xi + 0.22, YT, YT + 0.6, z0, z1, 'ladrillo', LAD);
    caja(xi + 0.22, XR, YT, YT + 0.6, z0, z0 + 0.22, 'ladrillo', LAD);
    caja(xi + 0.22, XR, YT, YT + 0.6, z1 - 0.22, z1, 'ladrillo', LAD);
    // slabs closing the balcony bays
    for (const g of [[8.8, 12.3], [17.7, 20.7]]) {
      const q = zz(g[0], g[1]);
      caja(XR - 0.1, 25.9, YT - 0.2, YT + 0.35, q[0], q[1], 'concreto', CON);
    }
    // raised penthouse blocks, with a lower part between them
    const A = zz(0, 8.8), B = zz(13.2, L), M = zz(8.8, 13.2);
    caja(18.4, XD, YT, 33.5, A[0], A[1], 'ladrillo', LAD);
    caja(18.4, XD, YT, 33.5, B[0], B[1], 'ladrillo', LAD);
    caja(18.4, XR, YT, 32.7, M[0], M[1], 'ladrillo', LAD2);
    caja(18.35, XD + 0.06, 33.5, 33.65, A[0] - 0.05, A[1] + 0.05, 'concreto', 0x8e7667);
    caja(18.35, XD + 0.06, 33.5, 33.65, B[0] - 0.05, B[1] + 0.05, 'concreto', 0x8e7667);
    techo(18.4, XR, M[0], M[1], 32.72, 'concreto', GRIS);
    ventana('der', M[0] + 0.4, M[1] - 0.4, YT + 0.4, 32.4, XR, { vidrio: VOS, marco: OSC, nx: 3 });
    for (const g of [[2.0, 3.8], [4.5, 5.3], [6.0, 6.8], [7.4, 8.2]]) {
      const q = zz(g[0], g[1]);
      ventana('der', q[0], q[1], YT + 0.8, YT + 2.1, XD, V);
    }
    const gb = zz(13.7, L - 0.6);
    ventana('der', gb[0], gb[1], YT + 0.8, YT + 2.0, XD, { vidrio: VID, marco: OSC, nx: 5 });
    ventana(cara, XD - 3.25, XD - 2.45, YT + 0.7, YT + 2.0, pE, V);
    ventana(cara, XD - 6.3, XD - 4.6, YT + 0.7, YT + 2.0, pE, V);
    // stair and lift housing
    const T = zz(8, 13);
    caja(13.6, 18.4, YT, 33.9, T[0], T[1], 'ladrillo', LAD2);
    techo(13.6, 18.4, T[0], T[1], 33.92, 'concreto', GRIS);
  }

  torre(4.0, 25.7, 46.9, 1);
  torre(10.6, 1.2, 22.6, -1);
}
