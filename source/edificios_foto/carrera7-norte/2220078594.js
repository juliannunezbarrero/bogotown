export const medidas = { ancho: 57, fondo: 25.8, alto: 38.6 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb0775a, LAD2 = 0xa66d50, LADC = 0xc08a6c, POD = 0xa87355;
  const CREMA = 0xcdbb9f, GRIS = 0x8f8b84, VID = 0x3c464e, OSC = 0x1f2326, MAR = 0x2f2b29;
  const CX = 28.5, Y0 = 11.5, NP = 8, HP = 3;

  // ---------- PODIUM ----------
  const PZ = 3.0, PR = 3.55;
  caja(1.2, 55.4, 0, Y0, 4.8, 20.6, 'ladrillo', POD);
  caja(2.0, 55.3, 0, Y0, 20.6, 22.5, 'ladrillo', POD);
  // front layer, leaving the two deep entrances open
  caja(1.2, 47, 5.6, Y0, PZ, 4.8, 'ladrillo', POD);
  caja(1.2, 18.7, 0, 5.6, PZ, 4.8, 'ladrillo', POD);
  caja(26.3, 28.7, 0, 5.6, PZ, 4.8, 'ladrillo', POD);
  caja(36.5, 47, 0, 5.6, PZ, 4.8, 'ladrillo', POD);
  caja(47, 55.4, 0, Y0, PR, 4.8, 'ladrillo', POD);
  techo(1.3, 55.3, 3.7, 20.5, Y0 + 0.02, 'concreto', GRIS);
  // podium coping
  caja(1.2, 47, Y0, Y0 + 0.25, PZ, PZ + 0.25, 'concreto', CREMA);
  caja(47, 55.4, Y0, Y0 + 0.25, PR, PR + 0.25, 'concreto', CREMA);
  caja(1.2, 1.45, Y0, Y0 + 0.25, PZ + 0.25, 20.6, 'concreto', CREMA);
  caja(55.15, 55.4, Y0, Y0 + 0.25, PR + 0.25, 20.6, 'concreto', CREMA);
  caja(2.0, 55.3, Y0, Y0 + 0.25, 22.25, 22.5, 'concreto', CREMA);

  // recessed entrances with cream lintels
  for (const [a, b] of [[18.7, 26.3], [28.7, 36.5]]) {
    caja(a - 0.3, b + 0.3, 5.6, 5.82, 2.6, PZ, 'concreto', CREMA);
    caja(a - 0.3, a, 0, 5.6, 2.7, PZ, 'ladrillo', LAD2);
    caja(b, b + 0.3, 0, 5.6, 2.7, PZ, 'ladrillo', LAD2);
    ventana('frente', a + 0.1, b - 0.1, 0.1, 5.4, 4.8, { vidrio: OSC, marco: MAR, nx: 6, ny: 3, grosor: 0.1 });
    for (let x = a + 0.4; x < b - 0.2; x += 0.45)
      caja(x, x + 0.05, 0, 5.6, 4.45, 4.5, 'metal', 0x2a2a2a);
  }

  const vp = (a, b, y0, y1, p, nx) => {
    ventana('frente', a, b, y0, y1, p, { vidrio: OSC, marco: MAR, nx: nx, ny: 1 });
    caja(a - 0.1, b + 0.1, y0 - 0.14, y0, p - 0.05, p, 'ladrillo', LADC);
  };
  // lower openings
  vp(1.7, 4.8, 2.3, 4.2, PZ, 3);
  vp(5.7, 11.5, 2.3, 4.2, PZ, 5);
  vp(12.2, 17.3, 2.3, 4.2, PZ, 5);
  vp(17.7, 18.3, 3.6, 4.2, PZ, 1);
  vp(37.1, 39.1, 3.2, 4.2, PZ, 2);
  vp(39.7, 42.7, 2.3, 4.0, PZ, 3);
  vp(43.2, 46.1, 2.3, 4.0, PZ, 3);
  vp(48.4, 50.6, 2.3, 4.0, PR, 2);
  vp(51.0, 52.2, 2.3, 4.0, PR, 1);
  // upper openings with bars
  for (const [a, b, p] of [[1.7, 5.2, PZ], [6.4, 11.6, PZ], [12.4, 17.4, PZ], [39.6, 43.2, PZ]]) {
    vp(a, b, 7.6, 9.5, p, Math.round((b - a) / 0.6));
  }
  pano('frente', 46.35, 46.85, 5.0, 5.4, PZ - 0.02, 'liso', 0xe4e2dc);

  // podium sides and back
  for (let k = 0; k < 4; k++) {
    const z = 5.4 + k * 3.8;
    for (const y of [2.3, 7.6]) {
      ventana('izq', z, z + 2.4, y, y + 1.8, 1.2, { vidrio: OSC, marco: MAR, nx: 3 });
      ventana('der', z, z + 2.4, y, y + 1.8, 55.4, { vidrio: OSC, marco: MAR, nx: 3 });
    }
  }
  for (let k = 0; k < 10; k++) {
    const x = 3.2 + k * 5.2;
    for (const y of [2.3, 7.6])
      ventana('fondo', x, x + 3.4, y, y + 1.8, 22.5, { vidrio: OSC, marco: MAR, nx: 3 });
  }

  // ---------- TOWER VOLUMES ----------
  const HC = 36.2, HR = 35.9, HE = 35.4;
  const ZC = 5.6, ZR = 5.6, ZD = 6.8, ZE = 7.8, ZB = 20.5, ZBE = 19.5;
  // mirrored x range from offsets relative to the axis
  const sx = (s, a, b) => s > 0 ? [CX + a, CX + b] : [CX - b, CX - a];

  caja(CX - 6, CX + 6, Y0, HC, ZC, ZB, 'ladrillo', LAD);
  techo(CX - 5.8, CX + 5.8, ZC + 0.2, ZB - 0.2, HC + 0.02, 'concreto', GRIS);
  caja(CX - 3, CX + 3, HC, HC + 0.3, ZC, ZC + 0.25, 'ladrillo', LADC);
  caja(CX - 6, CX + 6, HC, HC + 0.3, ZB - 0.25, ZB, 'ladrillo', LADC);

  for (const s of [-1, 1]) {
    const X = o => CX + s * o;
    const [r0, r1] = sx(s, 6, 15);
    const [d0, d1] = sx(s, 15, 21.5);
    const [e0, e1] = sx(s, 21.5, 26.8);
    caja(r0, r1, Y0, HR, ZR, ZB, 'ladrillo', LAD);
    caja(d0, d1, Y0, HE, ZD, ZBE, 'ladrillo', LAD);
    caja(e0, e1, Y0, HE, ZE, ZBE, 'ladrillo', LAD);
    techo(r0 + 0.1, r1 - 0.1, ZR + 0.1, ZB - 0.1, HR + 0.02, 'concreto', GRIS);
    techo(d0 + 0.1, d1 - 0.1, ZD + 0.1, ZBE - 0.1, HE + 0.02, 'concreto', GRIS);
    techo(e0 + 0.1, e1 - 0.1, ZE + 0.1, ZBE - 0.1, HE + 0.02, 'concreto', GRIS);
    // rear and side parapets
    caja(r0, r1, HR, HR + 0.3, ZB - 0.25, ZB, 'ladrillo', LADC);
    caja(Math.min(d0, e0), Math.max(d1, e1), HE, HE + 0.3, ZBE - 0.25, ZBE, 'ladrillo', LADC);
    const [q0, q1] = sx(s, 26.55, 26.8);
    caja(q0, q1, HE, HE + 0.3, ZE, ZBE - 0.25, 'ladrillo', LADC);

    // central pointed fin: blank inner face, glazed outer face
    const TZ = 3.3, HT = HC + 0.3;
    cuad([X(3), Y0, ZC], [X(4.3), Y0, TZ], [X(4.3), HT, TZ], [X(3), HT, ZC], 'ladrillo', LADC);
    cuad([X(4.3), Y0, TZ], [X(6), Y0, ZC], [X(6), HT, ZC], [X(4.3), HT, TZ], 'ladrillo', LAD2);
    cuad([X(3), HT, ZC], [X(4.3), HT, TZ], [X(6), HT, ZC], [X(4.5), HT, ZC], 'ladrillo', LADC);
    cuad([X(3), HC, ZC], [X(6), HC, ZC], [X(6), HT, ZC], [X(3), HT, ZC], 'ladrillo', LAD);
    const obl = (t0, t1, y0, y1, e, mat, col) => {
      const P = (t, y) => [X(4.3 + 1.7 * t + 0.804 * e), y, TZ + 2.3 * t - 0.594 * e];
      cuad(P(t0, y0), P(t1, y0), P(t1, y1), P(t0, y1), mat, col);
    };

    // outer fin
    const FZ = 5.4, HF = HE + 0.6;
    cuad([X(21.5), Y0, ZD], [X(21.5), Y0, FZ], [X(21.5), HF, FZ], [X(21.5), HF, ZD], 'ladrillo', LAD2);
    cuad([X(21.5), Y0, FZ], [X(23.5), Y0, ZE], [X(23.5), HF, ZE], [X(21.5), HF, FZ], 'ladrillo', LADC);
    cuad([X(21.5), HF, FZ], [X(23.5), HF, ZE], [X(22.5), HF, ZE], [X(21.5), HF, ZE], 'ladrillo', LADC);
    cuad([X(21.5), HE, ZE], [X(23.5), HE, ZE], [X(23.5), HF, ZE], [X(21.5), HF, ZE], 'ladrillo', LAD);
    cuad([X(21.5), HE, ZD], [X(21.5), HE, ZE], [X(21.5), HF, ZE], [X(21.5), HF, ZD], 'ladrillo', LAD);

    for (let i = 0; i < NP; i++) {
      const y = Y0 + i * HP;
      // glazed oblique face of the fin
      obl(0.12, 0.93, y + 0.95, y + 2.6, 0.03, 'metal', MAR);
      obl(0.17, 0.88, y + 1.04, y + 2.51, 0.06, 'vidrio', VID);

      // long ribbon windows between projecting brick bands
      caja(r0, r1, y, y + 1.1, ZR - 0.5, ZR, 'ladrillo', LAD);
      caja(r0, r1, y + 1.1, y + 1.2, ZR - 0.56, ZR, 'ladrillo', LADC);
      ventana('frente', r0 + 0.12, r1 - 0.12, y + 1.2, y + 2.85, ZR, { vidrio: VID, marco: MAR, nx: 6 });

      // bay with two windows per floor
      for (const [a, b] of [[15.35, 18.0], [18.5, 21.15]]) {
        const [w0, w1] = sx(s, a, b);
        ventana('frente', w0, w1, y + 1.15, y + 2.5, ZD, { vidrio: VID, marco: MAR, nx: 2 });
      }
      caja(d0, d1, y + 0.98, y + 1.1, ZD - 0.12, ZD, 'ladrillo', LADC);

      // end ribbon
      const [k0, k1] = sx(s, 23.5, 26.8);
      caja(k0, k1, y, y + 1.1, ZE - 0.4, ZE, 'ladrillo', LAD);
      ventana('frente', k0 + 0.1, k1 - 0.1, y + 1.15, y + 2.75, ZE, { vidrio: VID, marco: MAR, nx: 3 });

      // side facade
      const cara = s < 0 ? 'izq' : 'der', p = X(26.8);
      const [b0, b1] = sx(s, 26.8, 27.05);
      for (const [a, b] of [[8.0, 11.2], [15.6, 19.0]]) {
        caja(b0, b1, y + 0.1, y + 1.05, a - 0.1, b + 0.1, 'ladrillo', LADC);
        ventana(cara, a, b, y + 1.1, y + 2.7, p, { vidrio: VID, marco: MAR, nx: 3 });
      }
      ventana(cara, 12.1, 12.8, y + 1.3, y + 2.6, p, { vidrio: VID, marco: MAR });
      ventana(cara, 13.9, 14.6, y + 1.3, y + 2.6, p, { vidrio: VID, marco: MAR });

      // rear facade
      caja(r0, r1, y, y + 1.1, ZB, ZB + 0.35, 'ladrillo', LADC);
      ventana('fondo', r0 + 0.15, r1 - 0.15, y + 1.15, y + 2.75, ZB, { vidrio: VID, marco: MAR, nx: 6 });
      for (const [a, b] of [[15.5, 18.1], [18.7, 21.3], [22.6, 25.8]]) {
        const [w0, w1] = sx(s, a, b);
        ventana('fondo', w0, w1, y + 1.15, y + 2.5, ZBE, { vidrio: VID, marco: MAR, nx: 2 });
      }
    }
    // roof edge caps
    caja(r0, r1, Y0 + NP * HP, HR + 0.3, ZR - 0.5, ZR + 0.1, 'ladrillo', LADC);
    caja(d0, d1, HE - 0.1, HE + 0.3, ZD - 0.12, ZD + 0.15, 'ladrillo', LADC);
    const [k0, k1] = sx(s, 23.5, 26.8);
    caja(k0, k1, HE - 0.3, HE + 0.3, ZE - 0.4, ZE + 0.15, 'ladrillo', LADC);
  }

  // central recessed bay: two low horizontal windows per floor
  for (let i = 0; i < NP; i++) {
    const y = Y0 + i * HP;
    for (const [a, b] of [[-2.75, -0.22], [0.22, 2.75]]) {
      ventana('frente', CX + a, CX + b, y + 1.45, y + 2.45, ZC, { vidrio: VID, marco: MAR, nx: 2 });
      caja(CX + a, CX + b, y + 1.33, y + 1.45, ZC - 0.08, ZC, 'ladrillo', LADC);
      ventana('fondo', CX + a * 1.7, CX + b * 1.7 , y + 1.3, y + 2.5, ZB, { vidrio: VID, marco: MAR, nx: 3 });
    }
  }

  // ---------- ROOF PLANT ----------
  caja(24, 33, HC, 38.4, 11, 17, 'ladrillo', LAD2);
  caja(23.9, 33.1, 38.4, 38.6, 10.9, 17.1, 'concreto', GRIS);
  ventana('fondo', 26, 31, 36.9, 37.8, 17, { vidrio: OSC, marco: MAR, nx: 5 });
  caja(16, 19, HR, HR + 1.2, 12, 15, 'concreto', GRIS);
  caja(38, 41, HR, HR + 1.2, 12, 15, 'concreto', GRIS);
}
