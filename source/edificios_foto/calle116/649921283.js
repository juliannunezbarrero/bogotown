export const medidas = { ancho: 38, fondo: 48.9, alto: 26.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The street front is oblique to the lot: depth d is measured from that slanted line
  const Z = (x, d) => x * 0.2027 + 0.15 + d;
  const XL = 0.1, XR = 37.95, ZB = 12, ZT = 30;
  const CON = 0x9b9da0, CON2 = 0xaaacae, LADO = 0xb8b6ac, OSC = 0x30343a, VID = 0x26303a;
  const TIRA = 0xa9afb4, MARCO = 0xd6d9db, NEGRO = 0x17191c, JUNTA = 0x85878a;
  const Y0 = 3.8, YA = 5.0, H = 2.98, YO = 22.9, YR = 24.0, YP = 24.8, YF = 22.4;

  // vertical panel between two plan points, given as (x, d)
  const v = (xa, da, xb, db, y0, y1, m, c) =>
    cuad([xa, y0, Z(xa, da)], [xb, y0, Z(xb, db)], [xb, y1, Z(xb, db)], [xa, y1, Z(xa, da)], m, c);
  const q = (x0, x1, y0, y1, d, m, c) => v(x0, d, x1, d, y0, y1, m, c);
  const h = (x0, x1, d0, d1, y, m, c) =>
    cuad([x0, y, Z(x0, d0)], [x1, y, Z(x1, d0)], [x1, y, Z(x1, d1)], [x0, y, Z(x0, d1)], m, c);
  const box = (x0, x1, y0, y1, d0, d1, m, c) => {
    q(x0, x1, y0, y1, d0, m, c);
    q(x0, x1, y0, y1, d1, m, c);
    v(x0, d0, x0, d1, y0, y1, m, c);
    v(x1, d0, x1, d1, y0, y1, m, c);
    h(x0, x1, d0, d1, y1, m, c);
    h(x0, x1, d0, d1, y0, m, c);
  };
  const win = (x0, x1, y0, y1, d, nx, ny) => {
    const g = 0.07, f = d - 0.07;
    q(x0, x1, y0, y1, d - 0.03, 'vidrio', VID);
    q(x0, x1, y0, y0 + g, f, 'metal', MARCO);
    q(x0, x1, y1 - g, y1, f, 'metal', MARCO);
    q(x0, x0 + g, y0, y1, f, 'metal', MARCO);
    q(x1 - g, x1, y0, y1, f, 'metal', MARCO);
    h(x0, x1, d - 0.1, d, y0, 'metal', MARCO);
    for (let i = 1; i < nx; i++) {
      const x = x0 + (x1 - x0) * i / nx;
      q(x - 0.025, x + 0.025, y0, y1, f, 'metal', MARCO);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      q(x0, x1, y - 0.025, y + 0.025, f, 'metal', MARCO);
    }
  };

  // Stroke lettering, so that signs follow the oblique facade
  const F = {
    G: '2606 0600 0020 2023 2313', l: '1610', o: '0020 2024 2404 0400',
    b: '0600 0020 2024 2404', a: '0424 2420 2000 0002 0222', M: '0006 0613 1326 2620',
    e: '2000 0004 0424 2422 2202', d: '2620 2000 0004 0424', i: '1014',
    c: '2404 0400 0020', C: '2606 0600 0020', n: '0004 0424 2420',
    t: '0600 0020 0424', r: '0004 0424', P: '0006 0626 2623 2303',
    A: '0006 0626 2620 0323', R: '0006 0626 2623 2303 1320',
    Q: '0006 0626 2620 2000 1220', U: '0600 0020 2026', E: '2606 0600 0020 0323',
    D: '0006 0626 2620 2000', O: '0006 0626 2620 2000', V: '0610 1026', I: '1016',
    '/': '0026', B: '0006 0626 2620 2000 0323', L: '0600 0020'
  };
  const texto = (s, x, y, ancho, alto, t, d, c) => {
    const adv = ancho / s.length, w = adv * 0.68;
    for (let k = 0; k < s.length; k++) {
      const g = F[s[k]];
      if (!g) continue;
      for (const e of g.split(' ')) {
        let ax = x + k * adv + Number(e[0]) / 2 * w, ay = y + Number(e[1]) / 6 * alto;
        let bx = x + k * adv + Number(e[2]) / 2 * w, by = y + Number(e[3]) / 6 * alto;
        const L = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay));
        const ux = (bx - ax) / L * t / 2, uy = (by - ay) / L * t / 2;
        ax -= ux; ay -= uy; bx += ux; by += uy;
        const p = (px, py) => [px, py, Z(px, d)];
        cuad(p(ax + uy, ay - ux), p(bx + uy, by - ux), p(bx - uy, by + ux), p(ax - uy, ay + ux), 'metal', c);
      }
    }
  };

  // ---------- Massing ----------
  caja(XL, XR, 0, YR, ZB, ZT, 'liso', LADO);
  caja(0.2, 37.8, 0, 7, ZT, 48.3, 'concreto', LADO);
  // Front wedge: sides and roof
  for (const x of [XL, XR]) {
    cuad([x, 0, Z(x, 0)], [x, 0, ZB], [x, YP, ZB], [x, YP, Z(x, 0)], 'liso', LADO);
    const xi = x === XL ? x + 0.3 : x - 0.3;
    cuad([xi, YR, Z(xi, 0)], [xi, YR, ZB], [xi, YP, ZB], [xi, YP, Z(xi, 0)], 'concreto', CON);
    cuad([x, YP, Z(x, 0)], [xi, YP, Z(xi, 0)], [xi, YP, ZB], [x, YP, ZB], 'concreto', CON2);
  }
  cuad([XL, YR, Z(XL, 0)], [XR, YR, Z(XR, 0)], [XR, YR, ZB], [XL, YR, ZB], 'concreto', 0x7f8080);
  // Parapets
  caja(XL, XL + 0.3, YR, YP, ZB, ZT, 'liso', LADO);
  caja(XR - 0.3, XR, YR, YP, ZB, ZT, 'liso', LADO);
  caja(XL, XR, YR, YP, ZT - 0.3, ZT, 'liso', LADO);
  h(XL, XR, 0, 0.3, YP, 'concreto', CON2);
  q(XL, XR, YR, YP, 0.3, 'concreto', CON);
  // Rooftop plant
  caja(26, 35, YR, 26.2, 17, 24, 'liso', LADO);
  caja(8, 13, YR, 25.6, 18, 23, 'concreto', CON);
  for (let i = 0; i < 3; i++) caja(16 + i * 2.6, 17.8 + i * 2.6, YR, 25.2, 19, 21, 'metal', 0x9aa0a4);

  // ---------- Concrete facade frame ----------
  q(XL, 0.7, 0, YP, 0, 'concreto', CON);
  q(37.3, XR, 0, YP, 0, 'concreto', CON);
  for (const a of [7.3, 28.5]) {
    q(a, a + 2.2, Y0, YP, 0, 'concreto', CON);
    for (let y = 5; y < 24.5; y += 1.49) q(a, a + 2.2, y, y + 0.025, -0.015, 'liso', JUNTA);
    q(a + 1.09, a + 1.115, Y0 + 0.2, YP, -0.015, 'liso', JUNTA);
  }
  q(9.5, 28.5, 24.3, YP, 0, 'concreto', CON);

  // ---------- Six-storey recessed voids at both ends ----------
  const R = 2.0;
  for (const a of [0.7, 30.7]) {
    const b = a + 6.6;
    q(a, b, Y0, YA, 0, 'concreto', CON);
    q(a, b, YO, YP, 0, 'concreto', CON);
    q(a, b, YA, YO, R, 'concreto', CON2);
    v(a, 0, a, R, YA, YO, 'concreto', CON);
    v(b, 0, b, R, YA, YO, 'concreto', CON);
    h(a, b, 0, R, YA, 'concreto', CON);
    h(a, b, 0, R, YO, 'concreto', 0x7c7e81);
    for (let i = 1; i < 6; i++) box(a, b, YA + i * H - 0.24, YA + i * H + 0.2, 0, 0.5, 'concreto', CON2);
    const vs = a < 5 ? [[1.3, 3.1], [3.9, 5.9]] : [[32.4, 34.2], [35.0, 37.0]];
    for (let i = 0; i < 6; i++) {
      const y = YA + i * H;
      for (const w of vs) win(w[0], w[1], i === 0 ? y + 0.1 : y + 0.75, y + 2.4, R, 2, 2);
    }
    // First-floor railing
    for (let k = 0; k < 4; k++) q(a, b, YA + 0.2 + k * 0.2, YA + 0.24 + k * 0.2, 0.12, 'metal', 0xc3c7ca);
    for (let k = 0; k <= 6; k++) {
      const x = a + 0.03 + k * 1.08;
      q(x, x + 0.05, YA, YA + 0.84, 0.11, 'metal', 0xc3c7ca);
    }
  }

  // ---------- Glazed bays with chamfered inner sides ----------
  const RC = 1.9;
  const caras = [
    [9.5, 0, 14.1, 0], [14.1, 0, 15.2, RC],
    [23.9, 0, 28.5, 0], [22.8, RC, 23.9, 0]
  ];
  for (const f of caras) {
    const [xa, da, xb, db] = f;
    const frontal = da === db;
    v(xa, da, xb, db, Y0, YF, 'vidrio', frontal ? 0x39434d : 0x29323b);
    // Slab-edge spandrels and thin silver louvres
    for (let i = 0; i < 6; i++) {
      const y = YA + i * H;
      v(xa, da - 0.02, xb, db - 0.02, y - 0.35, y + 0.15, 'metal', OSC);
    }
    for (let k = 0; k < 25; k++) {
      const y = Y0 + 0.45 + k * 0.745;
      if (y > YF - 0.1) break;
      const g = k % 2 === 0 ? 0.13 : 0.06;
      v(xa, da - 0.07, xb, db - 0.07, y, y + g, 'metal', TIRA);
      if (frontal) h(xa, xb, -0.07, 0, y, 'metal', TIRA);
    }
    const n = frontal ? 4 : 2;
    for (let k = 0; k <= n; k++) {
      const s = Math.min(k / n, 0.99), e = s + 0.01;
      v(xa + (xb - xa) * s, da + (db - da) * s - 0.04, xa + (xb - xa) * e, da + (db - da) * e - 0.04, Y0, YF, 'metal', OSC);
    }
  }

  // ---------- Central recessed wall ----------
  q(15.2, 22.8, Y0, YF, RC, 'concreto', 0xb0b2b4);
  h(14.1, 23.9, 0, RC, 3.95, 'concreto', CON);
  h(14.1, 23.9, 0, RC, YF, 'metal', OSC);
  for (let i = 0; i < 6; i++) {
    const y = YA + i * H;
    win(16.0, 17.8, y + 0.65, y + 2.35, RC, 2, 2);
    win(20.2, 22.0, y + 0.65, y + 2.35, RC, 2, 2);
    q(15.2, 22.8, y - 0.02, y + 0.01, RC - 0.015, 'liso', 0x94969a);
  }

  // ---------- Dark fascia with sign ----------
  q(9.5, 28.5, YF, 24.3, 0, 'metal', OSC);
  for (let k = 1; k < 8; k++) q(9.5 + k * 2.375, 9.53 + k * 2.375, YF, 24.3, -0.012, 'liso', 0x24272b);
  texto('Global Medical Center', 14.7, 22.85, 8.4, 0.9, 0.085, -0.07, 0xe4e7e9);

  // ---------- Ground floor ----------
  const D = 3.0;
  box(XL, XR, 3.7, 3.95, -0.1, 0.05, 'concreto', 0xc4c5c3);
  h(XL, XR, 0, D, 3.7, 'concreto', 0x8c8e90);
  // Concrete piers
  for (const a of [7.3, 28.5]) {
    box(a, a + 2.2, 0, 3.7, 0.3, D, 'concreto', CON2);
    q(a + 1.09, a + 1.115, 0, 3.7, 0.285, 'liso', JUNTA);
    q(a, a + 2.2, 1.85, 1.875, 0.285, 'liso', JUNTA);
  }
  // Returns of the end walls
  v(0.7, 0, 0.7, D, 0, 3.7, 'concreto', CON);
  v(37.3, 0, 37.3, D, 0, 3.7, 'concreto', CON);
  // Left: car park entrance with its green sign
  q(0.7, 7.3, 0, 3.7, D, 'liso', NEGRO);
  box(0.7, 7.3, 3.0, 3.7, 0.7, 0.9, 'liso', 0x1f5a48);
  texto('PARQUEADERO PRIVADO/PUBLICO', 0.95, 3.2, 5.1, 0.28, 0.035, 0.67, 0xe8efeb);
  for (let k = 0; k < 3; k++) q(6.2 + k * 0.34, 6.45 + k * 0.34, 3.22, 3.46, 0.68, 'liso', 0xcfe0d8);
  box(0.7, 1.1, 0, 3.0, 0.7, 1.0, 'concreto', CON2);
  box(6.9, 7.3, 0, 3.0, 0.7, 1.0, 'concreto', CON2);
  // Right: light wall and driveway opening
  box(30.7, 33.4, 0, 3.7, 1.2, D, 'concreto', CON2);
  q(33.4, 37.3, 0, 3.7, D, 'liso', NEGRO);
  box(33.4, 37.3, 3.1, 3.7, 1.2, 1.4, 'concreto', CON);
  // Centre: recessed dark lobby glazing
  q(9.5, 28.5, 0, 3.7, D, 'liso', 0x202327);
  for (let k = 0; k < 10; k++) {
    const x = 9.6 + k * 1.88;
    q(x + 0.06, x + 1.82, 0.15, 2.65, D - 0.04, 'vidrio', 0x1f272e);
    q(x + 0.06, x + 1.82, 2.75, 3.6, D - 0.04, 'vidrio', 0x1f272e);
    q(x - 0.03, x + 0.04, 0, 3.7, D - 0.08, 'metal', 0x4a4f54);
  }
  // Entrance doors
  q(17.7, 20.3, 2.6, 2.72, D - 0.1, 'metal', 0xaab0b4);
  for (const x of [17.7, 18.97, 20.24]) q(x, x + 0.06, 0, 2.6, D - 0.1, 'metal', 0xaab0b4);
  // Dark columns under the overhang
  for (const x of [11.9, 15.0, 22.5, 25.6]) box(x, x + 0.5, 0, 3.7, 0.7, 1.2, 'liso', 0x3a3d41);

  // ---------- Side walls: blank, with panel joints ----------
  for (let i = 0; i < 7; i++) {
    const y = Y0 + i * H + 0.4;
    cuad([37.97, y, Z(37.97, 0)], [37.97, y, ZT], [37.97, y + 0.04, ZT], [37.97, y + 0.04, Z(37.97, 0)], 'liso', 0xa3a198);
    cuad([0.085, y, Z(0.085, 0)], [0.085, y, ZT], [0.085, y + 0.04, ZT], [0.085, y + 0.04, Z(0.085, 0)], 'liso', 0xa3a198);
  }

  // ---------- Back ----------
  for (let i = 1; i < 6; i++) {
    const y = YA + i * H;
    for (let k = 0; k < 8; k++) {
      const x = 2.2 + k * 4.45;
      ventana('fondo', x, x + 2.4, y + 0.7, y + 2.3, ZT, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
    }
  }
  for (let j = 0; j < 2; j++) {
    for (let k = 0; k < 8; k++) {
      const x = 2.2 + k * 4.45;
      ventana('fondo', x, x + 2.4, 1.1 + j * 3.2, 2.7 + j * 3.2, 48.3, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
    }
  }
}
