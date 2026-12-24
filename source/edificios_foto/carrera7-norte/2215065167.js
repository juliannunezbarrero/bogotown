export const medidas = { ancho: 26.4, fondo: 33.7, alto: 19.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x80675a, CON = 0xb5ac9d, CON2 = 0xa39a8c, OSC = 0x27282b, VID = 0x46525c, LOSA = 0x8f8b84;
  const H = 2.7, NT = 7, NB = 5;
  const RT = NT * H, RB = NB * H, PT = 19.75, PB = 14.3;

  // ---------- helper: slab band projecting from a wall ----------
  const banda = (cara, a0, a1, y0, y1, p, s, col) => {
    const c = col === undefined ? CON : col;
    if (cara === 'frente') caja(a0, a1, y0, y1, p - s, p + 0.05, 'concreto', c);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.05, p + s, 'concreto', c);
    else if (cara === 'izq') caja(p - s, p + 0.05, y0, y1, a0, a1, 'concreto', c);
    else caja(p - 0.05, p + s, y0, y1, a0, a1, 'concreto', c);
  };
  const bandas = (cara, a0, a1, p, s, desde, hasta) => {
    for (let f = desde; f <= hasta; f++) banda(cara, a0, a1, f * H - 0.35, f * H + 0.1, p, s);
  };

  // ---------- TALL BLOCK, 7 storeys ----------
  const X0 = 0.15, ZF = 9.4, XW = 4.55, XB = 18.2;
  caja(X0, 16.6, 0, RT, ZF, 17.15, 'ladrillo', LAD);
  caja(16.6, XB, 0, RT, 11.2, 17.15, 'ladrillo', LAD);
  caja(XW, XB, 0, RT, 17.15, 27.8, 'ladrillo', LAD);
  caja(XW, 12.05, 0, RT, 27.8, 33.4, 'ladrillo', LAD);
  // bevelled concrete corner beside the low wing
  cuad([16.6, 0, ZF], [XB, 0, 11.2], [XB, RT, 11.2], [16.6, RT, ZF], 'concreto', CON);
  cuad([16.6, RT, ZF], [XB, RT, 11.2], [XB, PT, 11.2], [16.6, PT, ZF], 'ladrillo', LAD);
  cuad([16.6, RT, ZF], [17.4, RT, 10.3], [XB, RT, 11.2], [16.6, RT, 11.2], 'concreto', LOSA);
  // roof finish
  techo(X0, 16.6, ZF, 17.15, RT + 0.02, 'concreto', LOSA);
  techo(XW, XB, 17.15, 27.8, RT + 0.02, 'concreto', LOSA);
  techo(XW, 12.05, 27.8, 33.4, RT + 0.02, 'concreto', LOSA);
  // parapets with coping
  const parapeto = (x0, x1, z0, z1, y0, y1) => {
    caja(x0, x1, y0, y1 - 0.1, z0, z1, 'ladrillo', LAD);
    caja(x0 - 0.03, x1 + 0.03, y1 - 0.1, y1, z0 - 0.03, z1 + 0.03, 'concreto', 0x8d8174);
  };
  parapeto(X0, 16.6, ZF, ZF + 0.2, RT, PT);
  parapeto(X0, X0 + 0.2, ZF + 0.2, 17.15, RT, PT);
  parapeto(X0 + 0.2, XW + 0.2, 16.95, 17.15, RT, PT);
  parapeto(XW, XW + 0.2, 17.15, 33.4, RT, PT);
  parapeto(XW + 0.2, 12.05, 33.2, 33.4, RT, PT);
  parapeto(11.85, 12.05, 27.8, 33.2, RT, PT);
  parapeto(12.05, XB, 27.6, 27.8, RT, PT);
  parapeto(XB - 0.2, XB, 11.2, 27.6, RT, PT);

  // main facade: 6 bays of tall windows
  bandas('frente', X0, 16.6, ZF, 0.12, 1, NT);
  banda('frente', X0, 16.6, 0, 0.12, ZF, 0.12, CON2);
  for (let f = 0; f < NT; f++) {
    const y = f * H + 0.12;
    for (let i = 0; i < 6; i++) {
      const c = X0 + 1.35 + i * 2.65, a = c - 0.74, b = c + 0.74;
      if (f === 0 && i === 5) {
        ventana('frente', a - 0.2, b + 0.2, y, 2.25, ZF, { vidrio: 0x39434b, marco: OSC, nx: 2 });
        caja(a - 0.4, b + 0.4, 2.35, 2.5, ZF - 0.8, ZF, 'concreto', CON);
        continue;
      }
      ventana('frente', a, b, y, y + 2.02, ZF, { vidrio: VID, marco: OSC, nx: 2 });
      if (i === 1 && f > 0) {
        caja(a - 0.2, b + 0.2, y - 0.2, y, ZF - 0.65, ZF, 'concreto', CON);
        baranda('frente', a - 0.17, b + 0.17, y, ZF - 0.6, { alto: 0.95, color: OSC, cada: 0.35 });
        baranda('izq', ZF - 0.6, ZF, y, a - 0.17, { alto: 0.95, color: OSC, cada: 0.35 });
        baranda('der', ZF - 0.6, ZF, y, b + 0.17, { alto: 0.95, color: OSC, cada: 0.35 });
      } else {
        baranda('frente', a - 0.05, b + 0.05, y - 0.03, ZF - 0.09, { alto: 0.95, color: OSC, cada: 0.4 });
      }
    }
  }

  // left gable: brick at the back, concrete strip towards the street, tiny windows
  pano('izq', ZF, 12.4, 0, RT, X0 - 0.03, 'concreto', CON);
  pano('izq', 12.4, 17.15, 0, 1.5, X0 - 0.03, 'concreto', CON2);
  bandas('izq', ZF, 17.15, X0, 0.06, 1, NT);
  for (let f = 1; f < NT; f++) {
    ventana('izq', 12.95, 13.6, f * H + 1.3, f * H + 1.85, X0, { vidrio: VID, marco: OSC, grosor: 0.05 });
    ventana('izq', 14.6, 15.25, f * H + 1.3, f * H + 1.85, X0, { vidrio: VID, marco: OSC, grosor: 0.05 });
  }

  // rear-left wing, long windowed side
  bandas('izq', 17.15, 33.4, XW, 0.12, 1, NT);
  for (let f = 0; f < NT; f++) {
    const y = f * H + 0.12;
    for (let i = 0; i < 5; i++) {
      const c = 19.0 + i * 3.15;
      ventana('izq', c - 0.85, c + 0.85, y, y + 2.02, XW, { vidrio: 0x5a6870, marco: OSC });
      if (f > 0) baranda('izq', c - 0.9, c + 0.9, y - 0.03, XW - 0.09, { alto: 0.95, color: OSC, cada: 0.6 });
    }
    for (let k = 1; k < 5; k++) {
      const z = 19.0 + (k - 0.5) * 3.15;
      if (k % 2 === 0) pano('izq', z - 0.3, z + 0.3, f * H + 0.1, (f + 1) * H - 0.35, XW - 0.03, 'concreto', CON);
    }
  }

  // back faces of the tall block
  bandas('fondo', XW, 12.05, 33.4, 0.06, 1, NT);
  bandas('fondo', 12.05, XB, 27.8, 0.06, 1, NT);
  bandas('der', 27.8, 33.4, 12.05, 0.06, 1, NT);
  bandas('der', 11.2, 27.8, XB, 0.06, 6, NT);
  for (let f = 0; f < NT; f++) {
    const y = f * H + 0.9;
    ventana('fondo', 5.6, 7.2, y, y + 1.25, 33.4, { vidrio: VID, marco: OSC });
    ventana('fondo', 9.4, 11.0, y, y + 1.25, 33.4, { vidrio: VID, marco: OSC });
    pano('fondo', 13.2, 14.6, y, y + 1.25, 27.83, 'vidrio', VID);
    pano('fondo', 15.6, 17.0, y, y + 1.25, 27.83, 'vidrio', VID);
    pano('der', 29.6, 31.2, y, y + 1.25, 12.08, 'vidrio', VID);
  }

  // ---------- LOW WING, 5 storeys ----------
  const XL = 18.2, XR = 26.25, ZL = 2.1, ZR = 33.3;
  caja(XL, XR, 0, RB, ZL, ZR, 'ladrillo', LAD);
  techo(XL, XR, ZL, ZR, RB + 0.02, 'concreto', LOSA);
  cuad([XL, RB, ZL], [23.3, RB, 0.05], [XR, RB, 0.72], [XR, RB, ZL], 'concreto', LOSA);

  // oblique facets of the street end
  const faceta = (ax, az, bx, bz) => {
    const dx = bx - ax, dz = bz - az, L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz, nz = -ux;
    const P = (s, y, d) => [ax + ux * s + nx * d, y, az + uz * s + nz * d];
    const q = (s0, s1, y0, y1, d, m, c) => cuad(P(s0, y0, d), P(s1, y0, d), P(s1, y1, d), P(s0, y1, d), m, c);
    const h = (s0, s1, y, d0, d1, m, c) => cuad(P(s0, y, d1), P(s1, y, d1), P(s1, y, d0), P(s0, y, d0), m, c);
    const l = (s, y0, y1, d0, d1, m, c) => cuad(P(s, y0, d0), P(s, y0, d1), P(s, y1, d1), P(s, y1, d0), m, c);
    return { L, q, h, l };
  };
  const A = faceta(XL, ZL, 23.3, 0.05), B = faceta(23.3, 0.05, XR, 0.72);
  [A, B].forEach((F) => {
    F.q(0, F.L, 0, PB, 0, 'ladrillo', LAD);
    F.q(0, F.L, RB, PB, -0.2, 'ladrillo', LAD);
    F.h(0, F.L, PB, -0.2, 0.05, 'concreto', CON);
    F.q(0, F.L, PB - 0.12, PB, 0.05, 'concreto', CON);
    for (let f = 1; f <= NB; f++) {
      const y0 = f * H - 0.35, y1 = f * H + 0.1;
      F.q(0, F.L, y0, y1, 0.07, 'concreto', CON);
      F.h(0, F.L, y1, 0, 0.07, 'concreto', CON);
      F.h(0, F.L, y0, 0, 0.07, 'concreto', CON2);
    }
  });
  // concrete strips on the oblique front
  A.q(4.45, A.L, 0, RB, 0.04, 'concreto', CON);
  A.q(0, 0.4, 0, RB, 0.04, 'concreto', CON);
  // ground floor opening closed with green mesh
  A.q(0.4, 4.45, 0, H - 0.35, 0.03, 'concreto', CON2);
  A.q(0.8, 4.2, 0.1, 2.2, 0.05, 'liso', 0x2f7f78);
  A.q(2.45, 2.55, 0.1, 2.2, 0.07, 'metal', 0x8b8f8e);
  // balcony doors and railings
  for (let f = 1; f < NB; f++) {
    const y = f * H + 0.1;
    A.q(0.45, 1.65, y, y + 2.15, 0.03, 'liso', OSC);
    A.q(0.53, 1.01, y + 0.08, y + 2.07, 0.05, 'vidrio', 0x3a444c);
    A.q(1.09, 1.57, y + 0.08, y + 2.07, 0.05, 'vidrio', 0x3a444c);
    A.h(0.2, 2.2, y, 0, 0.6, 'concreto', CON);
    A.h(0.2, 2.2, y - 0.2, 0, 0.6, 'concreto', CON2);
    A.q(0.2, 2.2, y - 0.2, y, 0.6, 'concreto', CON);
    A.l(0.2, y - 0.2, y, 0, 0.6, 'concreto', CON);
    A.l(2.2, y - 0.2, y, 0, 0.6, 'concreto', CON);
    A.q(0.2, 2.2, y + 0.9, y + 0.96, 0.57, 'metal', OSC);
    A.l(0.2, y + 0.9, y + 0.96, 0, 0.57, 'metal', OSC);
    A.l(2.2, y + 0.9, y + 0.96, 0, 0.57, 'metal', OSC);
    for (let k = 0; k <= 12; k++) {
      const s = 0.2 + k * (1.97 / 12);
      A.q(s, s + 0.03, y, y + 0.93, 0.57, 'metal', OSC);
    }
    for (let k = 1; k < 4; k++) {
      A.l(0.2, y, y + 0.93, k * 0.14, k * 0.14 + 0.03, 'metal', OSC);
      A.l(2.2, y, y + 0.93, k * 0.14, k * 0.14 + 0.03, 'metal', OSC);
    }
  }

  // inner (left) side of the wing, facing the front yard
  bandas('izq', ZL, 11.2, XL, 0.07, 1, NB);
  caja(XL - 0.1, XL + 0.05, 0, RB, 6.6, 8.0, 'concreto', CON);
  pano('izq', ZL, 2.9, 0, RB, XL - 0.03, 'concreto', CON);
  pano('izq', 2.9, 6.6, 0, H - 0.35, XL - 0.02, 'concreto', CON2);
  for (let f = 0; f < NB; f++) {
    ventana('izq', 8.3, 10.8, f * H + 0.95, f * H + 2.1, XL, { vidrio: 0x38424a, marco: OSC, nx: 3 });
  }
  ventana('izq', 3.9, 5.5, H + 0.85, H + 2.15, XL, { vidrio: 0x6b7880, marco: 0xd8d6d0, nx: 2 });
  // vertical sales banner, letters stacked in two columns
  const by0 = 6.3, by1 = 13.85, bp = XL - 0.13;
  caja(bp, XL + 0.02, by0, by1, 3.8, 5.8, 'liso', 0xc99b80);
  // block letters: r = straight strokes [u0, u1, v0, v1], d = diagonals [u0, v0, u1, v1]
  const TINTA = 0xf6f1ea;
  const IZ = [0, 0.22, 0, 1], DE = [0.78, 1, 0, 1];
  const AB = [0, 1, 0, 0.16], ME = [0, 1, 0.42, 0.58], AR = [0, 1, 0.84, 1];
  const GL = {
    U: { r: [IZ, DE, AB], d: [] },
    L: { r: [IZ, AB], d: [] },
    T: { r: [AR, [0.39, 0.61, 0, 0.84]], d: [] },
    I: { r: [[0.39, 0.61, 0, 1]], d: [] },
    M: { r: [IZ, DE], d: [[0.39, 0.35, 0, 1], [0.39, 0.35, 0.78, 1]] },
    A: { r: [IZ, DE, AR, ME], d: [] },
    S: { r: [AR, ME, AB, [0, 0.22, 0.58, 0.84], [0.78, 1, 0.16, 0.42]], d: [] },
    N: { r: [IZ, DE], d: [[0.78, 0, 0, 1]] },
    D: { r: [IZ, [0.22, 0.85, 0, 0.16], [0.22, 0.85, 0.84, 1], [0.78, 1, 0.1, 0.9]], d: [] },
    E: { r: [IZ, AR, ME, AB], d: [] }
  };
  const col = (txt, z0, z1) => {
    const n = txt.length, dh = (by1 - by0 - 0.2) / n, px = bp - 0.02;
    const zl = z1 - 0.1, w = z1 - z0 - 0.2, hl = dh - 0.24;
    for (let i = 0; i < n; i++) {
      const yb = by1 - 0.1 - (i + 1) * dh + 0.12;
      const g = GL[txt[i]];
      // seen from the left, text runs from larger z to smaller z
      const Z = (u) => zl - u * w, Y = (v) => yb + v * hl;
      g.r.forEach((s) => pano('izq', Z(s[1]), Z(s[0]), Y(s[2]), Y(s[3]), px, 'liso', TINTA));
      g.d.forEach((s) => cuad(
        [px, Y(s[1]), Z(s[0])], [px, Y(s[1]), Z(s[0] + 0.22)],
        [px, Y(s[3]), Z(s[2] + 0.22)], [px, Y(s[3]), Z(s[2])], 'liso', TINTA));
    }
  };
  col('ULTIMAS', 4.85, 5.7);
  col('UNIDADES', 3.9, 4.75);

  // right side and back of the wing
  bandas('der', ZL, ZR, XR, 0.06, 1, NB);
  bandas('fondo', XL, XR, ZR, 0.06, 1, NB);
  bandas('izq', 27.8, ZR, XL, 0.06, 1, NB);
  pano('der', 15.5, 18.0, 0, RB, XR + 0.03, 'concreto', CON);
  for (let f = 0; f < NB; f++) {
    const y = f * H + 0.9;
    [6.5, 11.5, 21.5, 27.5].forEach((z) => {
      ventana('der', z - 0.8, z + 0.8, y, y + 1.25, XR, { vidrio: VID, marco: OSC });
    });
    ventana('fondo', 19.4, 21.0, y, y + 1.25, ZR, { vidrio: VID, marco: OSC });
    ventana('fondo', 23.4, 25.0, y, y + 1.25, ZR, { vidrio: VID, marco: OSC });
  }

  // wing parapets
  parapeto(XL, XL + 0.2, ZL, 11.2, RB, PB);
  parapeto(XL, XL + 0.2, 27.8, ZR, RB, PB);
  parapeto(XR - 0.2, XR, 0.75, ZR, RB, PB);
  parapeto(XL + 0.2, XR - 0.2, ZR - 0.2, ZR, RB, PB);

  // small rooftop volumes and metal frame next to the tall block
  caja(20.6, 23.0, RB, RB + 1.7, 13.0, 16.0, 'ladrillo', LAD);
  caja(20.5, 23.1, RB + 1.7, RB + 1.85, 12.9, 16.1, 'concreto', CON);
  caja(19.0, 19.7, RB, RB + 1.2, 8.6, 9.3, 'ladrillo', 0x5f4c43);
  baranda('frente', XL + 0.2, 20.6, RB, 12.2, { alto: 1.3, color: OSC, cada: 0.6 });
}
