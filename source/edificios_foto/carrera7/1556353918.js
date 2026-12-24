export const medidas = { ancho: 46.2, fondo: 23.8, alto: 23.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // ---------- colours ----------
  const BRONCE = 0x6a5f55, BRONCE_OSC = 0x3b3531, LADRILLO = 0xa66f50, GRANATE = 0x64403d;
  const BLANCO = 0xe9eaea, HORMIGON = 0x8f897f, CUBIERTA = 0x77746f;
  const VID = 0x39424c, VID2 = 0x465059, ANTEP = 0x4c555f, CLARO = 0xcfd2cf, PARDO = 0x2f2c2a;
  const MORADO = 0x4a2db2, VERDE = 0x3f8c2f;

  // ---------- main facade line (slightly oblique, like the lot) ----------
  const F = x => 4.9 - x / 11;
  const seg = (a, b) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const tx = dx / L, tz = dz / L;
    return { L, p: (u, y, d) => [a[0] + tx * u + tz * d, y, a[1] + tz * u - tx * d] };
  };
  const quad = (S, u0, u1, y0, y1, d, m, c) =>
    cuad(S.p(u0, y0, d), S.p(u1, y0, d), S.p(u1, y1, d), S.p(u0, y1, d), m, c);
  const bar = (S, u0, u1, y0, y1, d0, d1, m, c) => {
    quad(S, u0, u1, y0, y1, d1, m, c);
    cuad(S.p(u0, y0, d0), S.p(u0, y0, d1), S.p(u0, y1, d1), S.p(u0, y1, d0), m, c);
    cuad(S.p(u1, y0, d1), S.p(u1, y0, d0), S.p(u1, y1, d0), S.p(u1, y1, d1), m, c);
    cuad(S.p(u0, y1, d1), S.p(u1, y1, d1), S.p(u1, y1, d0), S.p(u0, y1, d0), m, c);
    cuad(S.p(u0, y0, d0), S.p(u1, y0, d0), S.p(u1, y0, d1), S.p(u0, y0, d1), m, c);
  };
  const SF = seg([0, F(0)], [46.2, F(46.2)]);
  const k = SF.L / 46.2;
  const barF = (x0, x1, y0, y1, d0, d1, m, c) => bar(SF, x0 * k, x1 * k, y0, y1, d0, d1, m, c);
  const muros = (P, y0, y1, m, c) => {
    for (let i = 0; i < P.length; i++) {
      const a = P[i], b = P[(i + 1) % P.length];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
    }
  };
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const tapa = (qs, y, m, c) => {
    for (const q of qs) cuad([q[0][0], y, q[0][1]], [q[1][0], y, q[1][1]], [q[2][0], y, q[2][1]], [q[3][0], y, q[3][1]], m, c);
  };

  // ---------- levels and bays ----------
  const Y0 = 4.2, H = 2.92, N = 5, YT = Y0 + N * H; // 18.8
  const HV = 2.05;
  const b = 1.24, XL = 3.3, XP1 = XL + 14 * b, XC0 = XP1 + 1.24, XC1 = XC0 + 3, XR = XC1 + 1.24, XE = XR + 14 * b;

  // ---------- main volume ----------
  const A = [XL, F(XL) + 0.2], B = [XE, F(XE) + 0.2], C = [44.7, 3.4], D = [38.7, 23.2];
  const E = [18.8, 19.1], G2 = [18.0, 22.7], G = [XL, 19.35], M = [18.8, F(18.8) + 0.2];
  muros([A, B, C, D, E, G2, G], 2.9, YT, 'concreto', HORMIGON);
  const plantaQ = [[A, M, E, G2], [A, G2, G, mid(A, G)], [M, B, D, E], [B, C, D, mid(B, D)]];
  tapa(plantaQ, YT, 'concreto', CUBIERTA);
  tapa(plantaQ, 2.9, 'liso', 0x3a3633);
  // recessed ground floor
  muros([[XL, F(XL) + 1.2], [43.1, F(43.1) + 1.2], [44.5, 3.5], D, E, G2, G], 0, 2.95, 'concreto', 0x5a534d);

  // ---------- front fascia, base and coping ----------
  barF(XL, XE - 0.05, 2.9, 4.25, -1.35, 0.1, 'liso', BRONCE_OSC);
  barF(XL, 43.1, 0, 0.14, -1.35, -0.8, 'concreto', 0x6b655f);
  barF(XL, XP1, YT - 0.06, YT + 0.1, -0.5, 0.16, 'metal', BRONCE);
  barF(XR, XE, YT - 0.06, YT + 0.1, -0.5, 0.16, 'metal', BRONCE);

  // ---------- curtain wall of the two wings ----------
  // rows from bottom to top; c = blinds, o = dark, g = medium glass
  const izq = ['oooooooooooooo', 'ooogoooogooooo', 'googoogoogoooo', 'ccgccccccgoogo', 'gogogoggogogog'];
  const der = ['oooooooooooooo', 'oooogoooooogoo', 'cccgcggogoogoo', 'cccccccccccccc', 'gogogogogoggog'];
  const ala = (x0, pat, s) => {
    for (let i = 0; i < 14; i++) {
      const a0 = x0 + i * b + 0.05, a1 = x0 + (i + 1) * b - 0.05, z = F(x0 + (i + 1) * b);
      for (let j = 0; j < N; j++) {
        const y = Y0 + j * H, t = pat[j][i];
        const col = t === 'c' ? CLARO : j === 0 ? PARDO : t === 'g' ? VID2 : VID;
        const op = { vidrio: col, marco: BRONCE_OSC, grosor: 0.045, saliente: 0.04 };
        if ((i * 5 + j * 3 + s) % 4 === 0) {
          ventana('frente', a0, a1, y + 0.05, y + HV - 0.36, z, op);
          ventana('frente', a0, a1, y + HV - 0.36, y + HV, z, { vidrio: j === 0 ? PARDO : VID2, marco: 0x57504a, grosor: 0.045, saliente: 0.07 });
        } else {
          ventana('frente', a0, a1, y + 0.05, y + HV, z, op);
        }
        pano('frente', a0, a1, y + HV, y + H + 0.05, z, 'vidrio', j === 0 ? 0x39332f : ANTEP);
      }
    }
    for (let i = 0; i <= 14; i++) {
      const x = x0 + i * b, z = F(x);
      const bajo = (s === 0 && i > 12) ? 2.75 : 4.15;
      caja(x - 0.065, x + 0.065, bajo, YT + 0.28, z - 0.4, z + 0.28, 'metal', BRONCE);
    }
  };
  ala(XL, izq, 0);
  ala(XR, der, 1);

  // ---------- low annex on the left ----------
  caja(0.15, XL + 0.1, 0, 6.85, 5.05, 18.5, 'concreto', HORMIGON);
  caja(0.1, XL, 6.78, 7.0, 4.5, 5.3, 'metal', BRONCE);
  for (let i = 0; i < 3; i++) {
    const w = 1.05, a0 = 0.15 + i * w, a1 = a0 + w, z = F(a1);
    ventana('frente', a0 + 0.04, a1 - 0.04, 4.25, 6.8, z, { vidrio: 0x342d29, marco: BRONCE_OSC, grosor: 0.05 });
    ventana('frente', a0 + 0.04, a1 - 0.04, 0.1, 4.25, z, { vidrio: 0x3a3430, marco: BRONCE_OSC, grosor: 0.05, ny: 2 });
    caja(a0 - 0.05, a0 + 0.08, 0, 7.05, F(a0) - 0.35, 5.1, 'metal', BRONCE);
  }

  // ---------- white chamfered corner ----------
  const SC = seg([XE, F(XE)], C);
  bar(SC, 0, SC.L, 2.9, YT + 0.2, -0.35, 0.06, 'liso', BLANCO);
  bar(SC, -0.06, 0.1, 2.9, YT + 0.32, -0.3, 0.14, 'metal', BRONCE);
  bar(SC, SC.L - 0.1, SC.L + 0.06, 2.9, YT + 0.32, -0.3, 0.14, 'metal', BRONCE);
  bar(SC, SC.L - 0.75, SC.L - 0.4, 3.2, 3.5, 0, 0.1, 'liso', 0x2b2b2b);

  // ---------- oblique curtain walls: right side and back ----------
  const cortina = (P, Q, n, s) => {
    const S = seg(P, Q), w = S.L / n;
    for (let j = 0; j < N; j++) {
      const y = Y0 + j * H;
      for (let i = 0; i < n; i++) {
        const r = (i * 7 + j * 5 + s) % 9;
        quad(S, i * w, (i + 1) * w, y, y + HV, 0.04, 'vidrio', r === 0 ? CLARO : r < 4 ? VID2 : VID);
        quad(S, i * w, (i + 1) * w, y + HV, y + H, 0.04, 'vidrio', 0x4a443f);
      }
      bar(S, 0, S.L, y - 0.04, y + 0.04, 0, 0.09, 'metal', BRONCE_OSC);
      bar(S, 0, S.L, y + HV - 0.03, y + HV + 0.03, 0, 0.09, 'metal', BRONCE_OSC);
    }
    for (let i = 0; i <= n; i++) {
      const u = Math.min(S.L - 0.06, Math.max(0.06, i * w));
      bar(S, u - 0.06, u + 0.06, 2.95, YT + 0.25, -0.05, 0.34, 'metal', BRONCE);
    }
    bar(S, 0, S.L, 2.85, Y0, -0.05, 0.12, 'liso', BRONCE_OSC);
    bar(S, 0, S.L, YT - 0.05, YT + 0.1, -0.3, 0.12, 'metal', BRONCE);
    return S;
  };
  const SD = cortina(C, D, 16, 2);
  const SB = cortina(D, E, 14, 4);
  const SG = cortina(G2, G, 10, 1);
  // ground floor of the side and back
  for (let i = 0; i < 8; i++) {
    const w = (SD.L - 0.6) / 8, u = 0.3 + i * w;
    quad(SD, u + 0.15, u + w - 0.15, 0.75, 2.8, 0.06, 'vidrio', i % 3 === 1 ? VID2 : PARDO);
    bar(SD, u - 0.12, u + 0.12, 0, 2.9, -0.05, 0.14, 'metal', BRONCE);
  }
  bar(SD, 0.2, SD.L, 0, 0.7, -0.05, 0.16, 'ladrillo', LADRILLO);
  for (let i = 0; i < 6; i++) quad(SB, 1 + i * 3.1, 3.2 + i * 3.1, 1.0, 2.6, 0.04, 'vidrio', PARDO);
  for (let i = 0; i < 4; i++) quad(SG, 1 + i * 3.5, 3.2 + i * 3.5, 1.0, 2.6, 0.04, 'vidrio', PARDO);

  // ---------- central bay between brick piers ----------
  caja(XP1 + 0.2, XR - 0.2, 4.2, 21, F(XC1) + 0.03, 9, 'concreto', 0x6d6660);
  const filas = 9, hf = (20.85 - 4.25) / filas;
  for (let j = 0; j < filas; j++) {
    const c = j > 6 ? 0xa5a79f : j > 4 ? 0x95968c : j > 3 ? 0x77776f : j > 1 ? 0x3b3c3b : 0x2c2b28;
    ventana('frente', XC0, XC1, 4.25 + j * hf, 4.25 + (j + 1) * hf, F(XC1), { vidrio: c, marco: BRONCE_OSC, grosor: 0.04, saliente: 0.05 });
  }
  caja(XC0, XC1, 20.82, 21.05, F(XC1) - 0.12, 4, 'metal', BRONCE_OSC);
  for (const x of [XP1, XC1]) {
    caja(x, x + 1.24, 0, 22, F(x + 0.62) - 0.95, 4.8, 'ladrillo', LADRILLO);
    caja(x - 0.03, x + 1.27, 21.96, 22.08, F(x + 0.62) - 0.98, 4.83, 'concreto', 0x8a6a57);
  }
  // building number on the right-hand pier
  aviso('frente', XC1 + 0.12, XC1 + 1.12, 4.3, 4.75, F(XC1 + 0.62) - 0.97, '74-36', { fondo: LADRILLO, tinta: 0x3a4048 });
  // entrance: recessed glass doors under a dark steel canopy
  ventana('frente', XC0, XC1, 0.1, 2.95, F(XC1) + 0.85, { vidrio: 0x2d2e2e, marco: BRONCE_OSC, nx: 4 });
  caja(XC0 - 0.05, XC1 + 0.05, 3.3, 3.42, -0.2, F(XC1) + 0.1, 'metal', 0x34373a);
  caja(XC0 - 0.05, XC1 + 0.05, 2.95, 3.03, -0.2, -0.1, 'metal', 0x34373a);
  for (let i = 0; i <= 6; i++) {
    const x = XC0 + i * 0.49;
    caja(x, x + 0.06, 2.95, 3.35, -0.2, -0.1, 'metal', 0x34373a);
  }
  for (const x of [XC0 - 0.04, XC1 - 0.06]) caja(x, x + 0.1, 2.95, 3.35, -0.2, 2.8, 'metal', 0x34373a);
  inclinado(XC0 - 0.05, XC1 + 0.05, 3.43, -0.2, 3.7, F(XC1) + 0.02, 'metal', 0xb9bcba);

  // ---------- shopfronts ----------
  const vitrina = (x0, n, w, col, marco) => {
    for (let i = 0; i < n; i++) {
      const a0 = x0 + i * w, a1 = a0 + w;
      ventana('frente', a0, a1, 0.1, 2.95, F(a1) + 0.85, { vidrio: col, marco, grosor: 0.06, nx: 2 });
    }
  };
  vitrina(XL, 7, 2 * b, 0x65736f, 0x70777a);
  vitrina(XR, 3, 2 * b, 0x4b4745, 0x8a8583);
  vitrina(XR + 6 * b, 4, (43.05 - XR - 6 * b) / 4, 0x2b302d, 0x2c2c2a);

  // small sign blocks attached to the oblique fascia
  const letrero = (x0, x1, y0, y1, txt, fondo, tinta, sal) => {
    const z = F(x1) - sal - 0.06;
    caja(x0, x1, y0, y1, z, z + 0.35, 'liso', fondo);
    aviso('frente', x0, x1, y0, y1, z - 0.015, txt, { fondo, tinta });
  };
  // Omnilife
  const XO = XL + 12 * b;
  barF(1.2, XO, 3.02, 4.28, -0.1, 0.5, 'liso', MORADO);
  letrero(8.3, 9.6, 3.5, 4.12, 'OMNI', MORADO, 0xffffff, 0.5);
  letrero(9.6, 10.8, 3.5, 4.12, 'LIFE', MORADO, 0xf2a65a, 0.5);
  letrero(8.4, 10.7, 3.2, 3.45, 'GENTE QUE CUIDA A LA GENTE', MORADO, 0xffffff, 0.5);
  // pink shop
  const XS = XR + 7 * b;
  barF(XR + 0.6, XS - 0.12, 3.0, 4.2, -0.1, 0.46, 'liso', 0xd9aaa4);
  // Subway
  barF(XS, XE - 0.05, 3.0, 4.28, -0.1, 0.5, 'liso', VERDE);
  letrero(XS + 2.5, XS + 4.3, 3.22, 4.06, 'SUB', VERDE, 0xf3b43a, 0.5);
  letrero(XS + 4.3, XS + 6.2, 3.22, 4.06, 'WAY', VERDE, 0xffffff, 0.5);
  // posters in front of the shop windows
  const cartel = (x0, x1, y0, y1, txt, fondo, tinta) => {
    const z = F(x1) + 0.66;
    caja(x0, x1, y0, y1, z, z + 0.5, 'liso', fondo);
    if (txt) aviso('frente', x0 + 0.05, x1 - 0.05, y0 + (y1 - y0) * 0.55, y1 - 0.1, z - 0.015, txt, { fondo, tinta });
  };
  cartel(XS - 1.3, XS - 0.2, 0.1, 2.9, '', 0xe3d3c8, 0x7a3b30);
  cartel(XS + 0.3, XS + 1.15, 0.1, 2.9, 'S', 0x2f7a35, 0x9fd64a);
  cartel(XS + 2.1, XS + 2.8, 1.5, 2.6, '$', 0xd9c22f, 0x2f7a35);
  cartel(XS + 5.3, XS + 6.2, 2.45, 2.8, 'Abierto', 0x1d2320, 0xffffff);
  cartel(XE - 1.65, XE - 0.45, 0.75, 2.85, 'POLLO APANADO', 0x3f8c2f, 0xffffff);
  {
    const x0 = XE - 1.6, x1 = XE - 0.5;
    aviso('frente', x0, x1, 0.85, 1.65, F(XE - 0.45) + 0.64, '$11.900', { fondo: 0xe6cf35, tinta: 0x2f6a2a });
  }

  // ---------- set-back top storey ----------
  const P1 = [3.9, F(3.9) + 1.2], P2 = [40.2, F(40.2) + 1.2], P3 = [42.6, 6.2], P4 = [37.8, 22], P5 = [18.6, 17.9], P6 = [3.9, 17.9];
  muros([P1, P2, P3, P4, P5, P6], YT - 0.05, 20.05, 'concreto', 0x6b625c);
  const banda = (P, Q, n) => {
    const S = seg(P, Q), w = S.L / n;
    for (let i = 0; i < n; i++) {
      quad(S, i * w, (i + 1) * w, YT + 0.1, 20, 0.05, 'vidrio', i % 5 === 3 ? 0x59636c : 0xd3d7d5);
      const u = Math.max(0.05, i * w);
      bar(S, u - 0.05, u + 0.05, YT, 20.02, 0, 0.13, 'metal', BRONCE);
    }
  };
  banda(P1, P2, 29);
  banda(P2, P3, 4);
  banda(P3, P4, 12);
  banda(P4, P5, 14);
  // maroon crown
  const Q1 = [3.5, F(3.5) + 0.8], Q2 = [40.4, F(40.4) + 0.8], Q3 = [43.0, 6.1], Q4 = [38.1, 22.35], Q5 = [18.5, 18.25], Q6 = [3.5, 18.25];
  const QM = [18.5, F(18.5) + 0.8];
  const corona = [[Q1, QM, Q5, Q6], [QM, Q2, Q4, Q5], [Q2, Q3, Q4, mid(Q2, Q4)]];
  muros([Q1, Q2, Q3, Q4, Q5, Q6], 20, 21.6, 'liso', GRANATE);
  tapa(corona, 20, 'liso', 0x4c3230);
  tapa(corona, 21.5, 'concreto', CUBIERTA);

  // ---------- rooftop: plant room, ducts and antennas ----------
  caja(20.5, 26.5, 21.4, 22.8, 10, 15, 'concreto', 0x8c857c);
  caja(30, 32.2, 21.4, 22.4, 11, 13, 'metal', 0x9a9d9c);
  caja(10, 12.2, 21.4, 22.4, 10, 12, 'metal', 0x9a9d9c);
  for (const x of [20.2, 22.9, 23.5]) {
    const z = 5.2;
    caja(x, x + 0.08, 20.9, 23.4, z, z + 0.08, 'metal', 0x8e9294);
    caja(x - 0.08, x + 0.16, 22.1, 23.4, z - 0.12, z + 0.02, 'metal', 0xc4c8c9);
  }
  caja(22.9, 23.58, 22.0, 22.06, 5.2, 5.28, 'metal', 0x8e9294);
}
