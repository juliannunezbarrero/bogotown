export const medidas = { ancho: 22.3, fondo: 20.3, alto: 16.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5633f, BR2 = 0x9c4d34, BRL = 0xa06a4b, SILL = 0x3a3029, MARCO = 0x8a6c42;
  const REJA = 0x65563f, OSC = 0x1f1b18, FASCIA = 0x7c3f2e, TAPA = 0x3b3431;
  // the facade follows the oblique front line of the lot
  const zf = s => 3 - 3 * s / 22.3;
  const P = (s, y, d) => [s, y, zf(s) + d];

  // box parallel to the oblique facade (d = distance behind the lot line)
  function ob(a, b, y0, y1, d0, d1, mat, col, simple) {
    cuad(P(a, y0, d0), P(b, y0, d0), P(b, y1, d0), P(a, y1, d0), mat, col);
    cuad(P(a, y0, d1), P(a, y0, d0), P(a, y1, d0), P(a, y1, d1), mat, col);
    cuad(P(b, y0, d0), P(b, y0, d1), P(b, y1, d1), P(b, y1, d0), mat, col);
    if (!simple) {
      cuad(P(a, y1, d0), P(b, y1, d0), P(b, y1, d1), P(a, y1, d1), mat, col);
      cuad(P(a, y0, d0), P(b, y0, d0), P(b, y0, d1), P(a, y0, d1), mat, col);
      cuad(P(a, y0, d1), P(b, y0, d1), P(b, y1, d1), P(a, y1, d1), mat, col);
    }
  }
  // volume with oblique front and straight back at z1
  function vol(a, b, y0, y1, d, z1, mat, col) {
    const A = zf(a) + d, B = zf(b) + d;
    cuad([a, y0, A], [b, y0, B], [b, y1, B], [a, y1, A], mat, col);
    cuad([a, y0, z1], [a, y0, A], [a, y1, A], [a, y1, z1], mat, col);
    cuad([b, y0, B], [b, y0, z1], [b, y1, z1], [b, y1, B], mat, col);
    cuad([a, y1, A], [b, y1, B], [b, y1, z1], [a, y1, z1], mat, col);
    cuad([a, y0, A], [b, y0, B], [b, y0, z1], [a, y0, z1], mat, col);
    cuad([a, y0, z1], [b, y0, z1], [b, y1, z1], [a, y1, z1], mat, col);
  }

  // ---------- main massing ----------
  const Y0 = 2.4, YR = 11.2, DL = 1.3, DC = 0.6, SX = 10.85;
  caja(0.1, 22.2, 0, YR, 5, 19.9, 'ladrillo', BR);
  vol(0.1, 22.2, 0, Y0, 1.95, 5, 'liso', OSC);
  vol(0.1, SX, Y0, YR, DL + 0.2, 5, 'ladrillo', BR);
  vol(SX, 22.2, Y0, YR, DC + 0.2, 5, 'ladrillo', BR);
  // party piers at both ends
  ob(0.04, 0.35, 0, 12.0, 0.9, 2.1, 'ladrillo', BRL);
  ob(21.6, 22.26, 0, 12.35, 0.1, 2.6, 'ladrillo', BR2);
  ob(21.57, 22.28, 12.35, 12.45, 0.06, 2.64, 'liso', TAPA);

  // ---------- upper facade ----------
  function vent(a, b, y0, y1, d, cortes, vid, postes) {
    const g = d + 0.12, f = d + 0.03;
    cuad(P(a, y0, g), P(b, y0, g), P(b, y1, g), P(a, y1, g), 'vidrio', vid);
    ob(a, b, y0, y0 + 0.07, f, g, 'metal', MARCO);
    ob(a, b, y1 - 0.07, y1, f, g, 'metal', MARCO);
    ob(a, a + 0.07, y0, y1, f, g, 'metal', MARCO, true);
    ob(b - 0.07, b, y0, y1, f, g, 'metal', MARCO, true);
    const w = b - a;
    cortes.forEach(c => ob(a + w * c - 0.035, a + w * c + 0.035, y0, y1, f, g, 'metal', MARCO, true));
    (postes || []).forEach(c => ob(a + w * c - 0.1, a + w * c + 0.1, y0, y1, d, g, 'metal', 0x75593a, true));
    // dark projecting sill
    const l = Math.max(0.36, a - 0.15), r = (a < SX && b > 10) ? SX : Math.min(21.6, b + 0.1);
    ob(l, r, y0 - 0.1, y0, d - 0.13, g, 'concreto', SILL);
  }
  function columna(a, b, d, sills, tops, yTop) {
    let y = Y0;
    for (let i = 0; i < 3; i++) {
      ob(a, b, y, sills[i], d, d + 0.2, 'ladrillo', BR);
      y = tops[i];
    }
    ob(a, b, y, yTop, d, d + 0.2, 'ladrillo', BR);
  }
  const altos = [3.95, 6.65, 9.35], bajos = [3.42, 6.12, 8.85], tops = [5.2, 7.9, 10.6];
  const TL = 11.85, TC = 12.1;
  // solid wall strips
  ob(0.35, 0.45, Y0, TL, DL, DL + 0.2, 'ladrillo', BR);
  ob(5.35, 6.9, Y0, TL, DL, DL + 0.2, 'ladrillo', BR);
  ob(15.0, 16.7, Y0, TC, DC, DC + 0.2, 'ladrillo', BR);
  ob(21.5, 21.6, Y0, TC, DC, DC + 0.2, 'ladrillo', BR);
  // strips with windows
  columna(0.45, 5.35, DL, altos, tops, TL);
  columna(6.9, SX, DL, bajos, tops, TL);
  columna(SX, 15.0, DC, bajos, tops, TC);
  columna(16.7, 21.5, DC, altos, tops, TC);

  const v1 = [0x59605f, 0xa3aaa8, 0xb4bab7];
  const v2 = [0x5b6260, 0x8d9290, 0xb0b5b6];
  const v3 = [0xa2a4a1, 0x9a9588, 0x5e6a70];
  const v4 = [0x8b8c8b, 0xa79c72, 0x8b9596];
  const c3 = [[0.1, 0.4, 0.9], [0.11, 0.49, 0.89], [0.3, 0.6, 0.92]];
  for (let i = 0; i < 3; i++) {
    vent(0.45, 5.35, altos[i], tops[i], DL, [0.07, 0.54, 0.7], v1[i], [0.62]);
    vent(6.9, SX, bajos[i], tops[i], DL, i === 2 ? [0.08, 0.52, 0.92] : [0.08, 0.54], v2[i]);
    vent(SX, 15.0, bajos[i], tops[i], DC, c3[i], v3[i]);
    vent(16.7, 21.5, altos[i], tops[i], DC, [0.3, 0.46, 0.94], v4[i], [0.39]);
    // corner glass on the return of the central bay
    const x = SX - 0.02;
    cuad(P(x, bajos[i], DC + 0.1), P(x, bajos[i], DL - 0.02), P(x, tops[i], DL - 0.02), P(x, tops[i], DC + 0.1), 'vidrio', v3[i]);
    ob(SX - 0.05, SX + 0.04, bajos[i], tops[i], DC + 0.01, DC + 0.12, 'metal', MARCO, true);
    ob(SX - 0.1, SX, bajos[i] - 0.1, bajos[i], DC - 0.1, DL, 'concreto', SILL);
  }

  // return of the taller central parapet, and copings
  ob(SX, SX + 0.2, YR, TC, DC + 0.2, DL + 0.9, 'ladrillo', BR);
  ob(0.35, SX, TL, TL + 0.09, DL - 0.05, DL + 0.26, 'concreto', TAPA);
  ob(SX - 0.05, 21.6, TC, TC + 0.09, DC - 0.05, DC + 0.26, 'concreto', TAPA);
  // side and rear parapets
  caja(0.1, 0.3, YR, 11.85, 4.4, 19.9, 'ladrillo', BR2);
  caja(22.0, 22.2, YR, 11.85, 2, 19.9, 'ladrillo', BR2);
  caja(0.3, 22.0, YR, 11.85, 19.7, 19.9, 'ladrillo', BR2);

  // ---------- ground floor ----------
  const DG = 1.45;
  [[0.35, 0.5], [5.25, 5.6], [10.6, 10.95], [12.3, 12.7], [16.05, 16.4], [21.3, 21.6]].forEach(p =>
    ob(p[0], p[1], 0, Y0, DG, 1.96, 'ladrillo', BR2));

  function reja(a, b, hojas, nota) {
    const d0 = 1.6, d1 = 1.68;
    [0.06, 1.08, 1.3, 2.28].forEach(y => ob(a, b, y, y + 0.07, d0 - 0.02, d1, 'metal', REJA));
    const n = Math.round((b - a) / 0.2);
    for (let i = 1; i < n; i++) {
      const s = a + (b - a) * i / n;
      ob(s - 0.03, s + 0.03, 0.05, Y0, d0, d1, 'metal', REJA, true);
    }
    for (let i = 0; i <= hojas; i++) {
      const s = a + 0.05 + (b - a - 0.1) * i / hojas;
      ob(s - 0.05, s + 0.05, 0, Y0, d0 - 0.04, 1.96, 'metal', 0x54452f);
    }
    if (nota) {
      ob(nota, nota + 0.28, 1.28, 1.6, d0 - 0.05, d0, 'liso', 0xe4dedb);
      ob(nota + 0.06, nota + 0.22, 1.38, 1.5, d0 - 0.06, d0 - 0.04, 'liso', 0xb06a70);
    }
  }
  reja(0.5, 5.25, 2, 3.4);
  reja(5.6, 10.6, 2, 8.8);
  reja(12.7, 16.05, 2, 0);
  reja(16.4, 21.3, 2, 17.6);

  // entrance: sidelight and panelled wooden door
  ob(10.95, 12.3, 0, 0.08, DG, 1.96, 'concreto', 0x8c8478);
  ob(10.95, 12.3, 2.2, Y0, 1.7, 1.96, 'liso', 0x4e3a28);
  ob(11.42, 12.24, 0.08, 2.2, 1.78, 1.96, 'liso', 0x6a4e35);
  cuad(P(11.0, 0.5, 1.84), P(11.36, 0.5, 1.84), P(11.36, 2.2, 1.84), P(11.0, 2.2, 1.84), 'vidrio', 0x4a4a44);
  ob(10.95, 11.42, 0.08, 0.5, 1.8, 1.96, 'liso', 0x5a4330);
  ob(11.36, 11.44, 0.08, 2.2, 1.72, 1.96, 'liso', 0x4e3a28);
  ob(11.14, 11.18, 0.5, 2.2, 1.8, 1.9, 'metal', REJA);
  for (let i = 0; i < 2; i++) {
    const s = 11.52 + i * 0.35;
    ob(s, s + 0.27, 0.25, 0.95, 1.75, 1.79, 'liso', 0x7a5b3e);
    ob(s, s + 0.27, 1.05, 1.4, 1.75, 1.79, 'liso', 0x7a5b3e);
    ob(s, s + 0.27, 1.5, 1.95, 1.75, 1.79, 'vidrio', 0x77756a);
  }
  ob(11.47, 11.51, 1.0, 1.2, 1.7, 1.79, 'metal', 0xb09a5a);

  // building name and emblem
  aviso('frente', 11.85, 12.65, 2.98, 3.17, zf(12.65) + DC - 0.02, 'EDIFICIO', { fondo: BR, tinta: 0xd8c7ac });
  aviso('frente', 12.72, 13.4, 2.76, 2.95, zf(13.4) + DC - 0.02, 'SANTA', { fondo: BR, tinta: 0xd8c7ac });
  ob(11.38, 11.52, 2.88, 3.12, DC - 0.05, DC, 'metal', 0xa58348);

  // ---------- set-back attic and roof ----------
  vol(0.9, 10.9, YR, 13.45, 3.1, 13, 'ladrillo', FASCIA);
  vol(0.7, 10.9, 13.45, 13.6, 2.8, 13.2, 'metal', 0x4a3029);
  vol(10.9, 21.4, YR, 13.75, 2.8, 13, 'ladrillo', FASCIA);
  vol(10.6, 21.55, 13.75, 13.92, 2.5, 13.2, 'metal', 0x4a3029);
  [[1.6, 4.6], [5.4, 9.8]].forEach(w => {
    cuad(P(w[0], 11.8, 3.06), P(w[1], 11.8, 3.06), P(w[1], 13.05, 3.06), P(w[0], 13.05, 3.06), 'vidrio', 0x4d5556);
    for (let i = 0; i <= 3; i++) {
      const s = w[0] + (w[1] - w[0]) * i / 3;
      ob(s - 0.04, s + 0.04, 11.8, 13.05, 3.02, 3.1, 'metal', MARCO, true);
    }
  });
  cuad(P(11.8, 12.0, 2.76), P(17.6, 12.0, 2.76), P(17.6, 13.3, 2.76), P(11.8, 13.3, 2.76), 'vidrio', 0x4d5556);
  for (let i = 0; i <= 4; i++) {
    const s = 11.8 + 5.8 * i / 4;
    ob(s - 0.04, s + 0.04, 12.0, 13.3, 2.72, 2.8, 'metal', MARCO, true);
  }
  // sloping grey sheet at the right end
  const pa = 18.6, pb = 21.5;
  cuad(P(pa, 12.15, 0.85), P(pb, 12.15, 0.85), P(pb, 13.8, 2.8), P(pa, 13.8, 2.8), 'metal', 0x747b7e);
  [pa, pb].forEach(s =>
    cuad(P(s, 11.2, 0.8), P(s, 11.2, 2.8), P(s, 13.8, 2.8), P(s, 12.15, 0.85), 'liso', 0x6a5148));
  for (let i = 0; i <= 5; i++) {
    const s = pa + (pb - pa - 0.05) * i / 5;
    cuad(P(s, 12.18, 0.84), P(s + 0.05, 12.18, 0.84), P(s + 0.05, 13.84, 2.8), P(s, 13.84, 2.8), 'metal', 0x4f5557);
  }
  // clay vents behind the left parapet
  [7.5, 8.85].forEach(s => {
    ob(s, s + 0.26, YR, 12.15, DL + 0.3, DL + 0.56, 'ladrillo', BR2);
    ob(s - 0.05, s + 0.31, 12.15, 12.25, DL + 0.25, DL + 0.61, 'ladrillo', BR);
  });
  // rear stair / tank volume
  caja(8.5, 13.5, YR, 13.9, 13, 16.5, 'ladrillo', BR2);
  caja(8.4, 13.6, 13.9, 14.0, 13, 16.6, 'concreto', 0x77706a);

  // satellite dish on its plinth
  ob(11.0, 11.7, 13.9, 14.1, 2.7, 3.3, 'concreto', 0x5a5b50);
  ob(11.32, 11.38, 14.1, 14.6, 2.95, 3.01, 'metal', 0x4a4a4a);
  cuad(P(11.15, 14.4, 2.92), P(11.5, 14.3, 2.92), P(11.75, 14.8, 3.0), P(11.4, 14.9, 3.0), 'metal', 0x6e7274);
  // TV aerials
  [[3.2, 15.9], [6.9, 16.35]].forEach(a => {
    const s = a[0], t = a[1];
    ob(s - 0.025, s + 0.025, 13.58, t, 3.4, 3.45, 'metal', 0x4b4b4b);
    for (let i = 0; i < 4; i++) {
      const w = 0.6 - i * 0.12, y = t - 0.65 + i * 0.18;
      ob(s - w, s + w, y, y + 0.025, 3.4, 3.44, 'metal', 0x4b4b4b);
    }
  });
  ob(1.2, 1.24, 13.58, 15.7, 3.4, 3.44, 'metal', 0x4b4b4b);

  // ---------- rear facade (inferred) ----------
  for (let f = 0; f < 3; f++) {
    [[1.4, 5.2], [6.8, 9.8], [12.4, 15.4], [17.0, 20.8]].forEach(w => {
      ventana('fondo', w[0], w[1], altos[f], tops[f], 19.9, { vidrio: 0x7c8584, marco: MARCO, nx: 3, ny: 1 });
      caja(w[0] - 0.1, w[1] + 0.1, altos[f] - 0.1, altos[f], 19.88, 20.0, 'concreto', SILL);
    });
  }
  ventana('fondo', 1.4, 5.2, 0.9, 2.2, 19.9, { vidrio: 0x59605f, marco: MARCO, nx: 3 });
  ventana('fondo', 17.0, 20.8, 0.9, 2.2, 19.9, { vidrio: 0x59605f, marco: MARCO, nx: 3 });
  caja(10.6, 11.6, 0, 2.15, 19.85, 19.96, 'metal', 0x54452f);
}
