export const medidas = { ancho: 38.1, fondo: 25.7, alto: 41.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 38.1, E = 0.1;
  const MURO = 0xa78f76, MURO2 = 0xa08870, OSC = 0x2b2a2b, MARCO = 0x29292b;
  const LINK = 0x3b3634, GRIS = 0x85817a, BALC = 0xa9b5b8;
  const VID = [0xb4b8b4, 0x59636a, 0x99a1a2, 0x3f484e, 0xc0c1ba, 0x6f797d];
  const vid = (i, j) => VID[(i * 7 + j * 5 + ((i * j) % 4)) % 6];

  const N = 14, H = 2.6, Y1 = 2.7;
  const ALA = 39.6, ALTO = 40.6;
  const Z0 = 0, ZA = 1.1, ZC = 2.0;
  const ZF = 25.7, ZFA = 24.6, ZFC = 23.7;
  // widths measured from the outer edge of each tower
  const F0 = 5.1, F1 = 14.9, T1 = 17.9;
  const BG = [6.25, 10.7], BP = [11.8, 14.1];
  const PIL = [[F0, BG[0]], [BG[1], BP[0]], [BP[1], F1]];
  const VENT = [[0.65, 2.4, 1], [3.05, 4.8, 0], [15.55, 17.25, 0]];

  function borde(x0, x1, z0, z1, y0, y1) {
    const g = 0.25;
    caja(x0, x1, y0, y1, z0, z0 + g, 'ladrillo', MURO);
    caja(x0, x1, y0, y1, z1 - g, z1, 'ladrillo', MURO);
    caja(x0, x0 + g, y0, y1, z0 + g, z1 - g, 'ladrillo', MURO);
    caja(x1 - g, x1, y0, y1, z0 + g, z1 - g, 'ladrillo', MURO);
  }
  function simple(cara, a0, a1, y0, y1, p, s, color) {
    pano(cara, a0, a1, y0, y1, p + s * 0.03, 'metal', MARCO);
    pano(cara, a0 + 0.08, a1 - 0.08, y0 + 0.08, y1 - 0.08, p + s * 0.06, 'vidrio', color);
  }

  for (let t = 0; t < 2; t++) {
    const R = (a, b) => t === 0 ? [a, b] : [W - b, W - a];
    const bx = (a, b, y0, y1, z0, z1, m, c) => {
      const r = R(a, b);
      caja(r[0], r[1], y0, y1, z0, z1, m, c);
    };

    // main body; the right tower has the entrance recess at ground level
    if (t === 0) {
      bx(E, T1, 0, 39.1, ZC, ZFC, 'ladrillo', MURO);
    } else {
      bx(E, T1, 2.5, 39.1, ZC, ZFC, 'ladrillo', MURO);
      bx(2.7, T1, 0, 2.5, ZC, ZFC, 'ladrillo', MURO2);
      bx(E, 2.7, 0, 2.5, ZC, 3.2, 'ladrillo', MURO);
      bx(E, 2.7, 0, 2.5, 9.2, ZFC, 'ladrillo', MURO);
    }

    // front and back wings, projecting balcony frames
    for (let s = 0; s < 2; s++) {
      const za = s ? ZFC : ZA, zb = s ? ZFA : ZC;
      const fa = s ? ZFC : Z0, fb = s ? ZF : ZC;
      bx(E, F0, 0, 39.1, za, zb, 'ladrillo', MURO);
      bx(F1, T1, 0, 39.1, za, zb, 'ladrillo', MURO);
      bx(F0, F1, 0, 1.9, za, zb, 'ladrillo', MURO2);
      bx(F0, F1, 1.9, 3.2, fa, fb, 'ladrillo', MURO);
      bx(F0, F1, 38.95, 40.1, fa, fb, 'ladrillo', MURO);
      for (const q of PIL) bx(q[0], q[1], 3.2, 38.95, fa, fb, 'ladrillo', MURO);
    }

    // roofs and parapets
    const r1 = R(E, F0), r2 = R(F0, F1), r3 = R(F1, T1);
    bx(F0, F1, 39.1, 40.1, ZC, ZFC, 'ladrillo', MURO);
    borde(r1[0], r1[1], ZA, ZFA, 39.1, ALA);
    borde(r3[0], r3[1], ZA, ZFA, 39.1, ALA);
    borde(r2[0], r2[1], Z0, ZF, 40.1, ALTO);
    techo(r1[0] + 0.25, r1[1] - 0.25, ZA + 0.25, ZFA - 0.25, 39.13, 'concreto', GRIS);
    techo(r3[0] + 0.25, r3[1] - 0.25, ZA + 0.25, ZFA - 0.25, 39.13, 'concreto', GRIS);
    techo(r2[0] + 0.25, r2[1] - 0.25, Z0 + 0.25, ZF - 0.25, 40.13, 'concreto', GRIS);

    // dark back wall of the balcony recesses
    for (const b of [BG, BP]) {
      const r = R(b[0], b[1]);
      pano('frente', r[0], r[1], 3.2, 38.95, ZC - 0.03, 'liso', OSC);
      pano('fondo', r[0], r[1], 3.2, 38.95, ZFC + 0.03, 'liso', OSC);
    }

    for (let i = 0; i < N; i++) {
      const y = Y1 + i * H;
      const v0 = y + 0.65, v1 = y + 2.17;

      // facade windows with their narrow side light
      for (let j = 0; j < 3; j++) {
        const v = VENT[j], r = R(v[0], v[1]);
        ventana('frente', r[0], r[1], v0, v1, ZA, {vidrio: vid(i + t * 3, j + 1), marco: MARCO, grosor: 0.06, saliente: 0.05});
        const m = v[2] ? v[1] - 0.42 : v[0] + 0.36;
        const q = R(m, m + 0.07);
        pano('frente', q[0], q[1], v0, v1, ZA - 0.055, 'metal', MARCO);
        simple('fondo', r[0], r[1], v0, v1, ZFA, 1, vid(i + 2 + t, j + 2));
      }

      // balconies
      for (let k = 0; k < 2; k++) {
        const b = k ? BP : BG, r = R(b[0], b[1]);
        const w = r[1] - r[0], n = k ? 2 : 4;
        const g0 = i === 0 ? 3.22 : y + 0.06;
        pano('frente', r[0] + 0.06, r[1] - 0.06, g0, y + 2.12, ZC - 0.07, 'vidrio', (i + k + t) % 3 === 0 ? 0x8b9393 : 0x4b555a);
        pano('fondo', r[0] + 0.06, r[1] - 0.06, g0, y + 2.12, ZFC + 0.07, 'vidrio', 0x4b555a);
        for (let c = 1; c < n; c++) {
          const x = r[0] + w * c / n;
          pano('frente', x - 0.04, x + 0.04, g0, y + 2.12, ZC - 0.1, 'metal', MARCO);
        }
        pano('frente', r[0], r[1], y + 1.72, y + 1.79, ZC - 0.11, 'metal', MARCO);
        if (i > 0) {
          caja(r[0], r[1], y - 0.36, y, 0.08, ZC, 'liso', OSC);
          caja(r[0], r[1], y - 0.36, y, ZFC, ZF - 0.08, 'liso', OSC);
          baranda('frente', r[0], r[1], y, 0.14, {alto: 1.0, color: 0x3a3b3c, vidrio: BALC});
          pano('fondo', r[0], r[1], y, y + 1.0, ZF - 0.12, 'vidrio', BALC);
        } else {
          baranda('frente', r[0], r[1], 3.2, 0.14, {alto: 0.5, color: 0x2c2c2d, vidrio: 0x5c6468});
          pano('fondo', r[0], r[1], 3.2, 3.7, ZF - 0.12, 'vidrio', BALC);
        }
      }
    }
  }

  // recessed dark link between the towers
  caja(T1, W - T1, 0, 38.6, 3.3, 22.4, 'liso', LINK);
  techo(T1, W - T1, 3.3, 22.4, 38.63, 'concreto', GRIS);
  for (let i = 0; i < N; i++) {
    const y = Y1 + i * H;
    ventana('frente', 18.4, 19.75, y + 0.15, y + 1.45, 3.3, {vidrio: i % 3 === 1 ? 0x7d8587 : 0xb3b6b0, marco: MARCO, grosor: 0.06, saliente: 0.05});
    simple('fondo', 18.4, 19.75, y + 0.15, y + 1.45, 22.4, 1, 0x8d9596);
  }
  pano('frente', 18.35, 19.75, 0, 2.2, 3.26, 'metal', 0xc9c8c2);
  pano('fondo', 18.35, 19.75, 0, 2.2, 22.44, 'metal', 0x4a4846);

  // side walls: wide, wide, narrow, large, medium, small
  const LAT = [[4.9, 6.5], [8.1, 9.75], [11.5, 12.2], [12.85, 15.0], [17.5, 19.0], [20.1, 21.4]];
  for (let i = 0; i < N; i++) {
    const y = Y1 + i * H;
    for (let j = 0; j < LAT.length; j++) {
      const l = LAT[j];
      ventana('der', l[0], l[1], y + 0.65, y + 2.17, W - E, {vidrio: vid(i + 1, j + 3), marco: MARCO, grosor: 0.06, saliente: 0.05});
      if (j !== 2) {
        pano('der', l[0] + 0.36, l[0] + 0.42, y + 0.65, y + 2.17, W - E + 0.055, 'metal', MARCO);
      }
      simple('izq', l[0], l[1], y + 0.65, y + 2.17, E, -1, vid(i + 4, j + 1));
    }
  }

  // entrance recess on the right side, with the porter's booth
  caja(35.4, 37.5, 0, 2.5, 3.2, 5.2, 'liso', 0xd2cec2);
  ventana('der', 3.5, 4.9, 0.95, 2.05, 37.5, {vidrio: 0x7d8a8e, marco: 0xe4e2da, nx: 2});
  ventana('der', 5.6, 8.7, 0.05, 2.3, 35.4, {vidrio: 0x4d565a, marco: MARCO, nx: 3});
  techo(35.4, 38.0, 3.2, 9.2, 0.04, 'concreto', 0x8b867d);

  // antenna / hook on the right tower roof
  caja(27.35, 27.45, 40.6, 41.65, 0.08, 0.18, 'metal', 0x252525);
  caja(27.35, 28.05, 41.55, 41.65, 0.08, 0.18, 'metal', 0x252525);
  caja(27.95, 28.05, 41.3, 41.55, 0.08, 0.18, 'metal', 0x252525);
}
