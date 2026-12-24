export const medidas = { ancho: 23.2, fondo: 28.2, alto: 35.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb8704f, CON = 0x9d9b90, CON2 = 0x8b897f, MAR = 0x23262a, VID = 0x93a5ae, VOS = 0x39434a, OSC = 0x3a3634;
  const H = 2.95, PB = 3.3;
  const base = n => PB + (n - 2) * H;
  const R = base(12);
  const op = { vidrio: VID, marco: MAR };
  const vent = (cara, a0, a1, y0, y1, p, nx, ny, v) =>
    ventana(cara, a0, a1, y0, y1, p, { vidrio: v || VID, marco: MAR, grosor: 0.07, saliente: 0.05, nx: nx || 1, ny: ny || 1 });
  // box with a visible underside
  const losa = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };

  // ---------- MAIN MASSING ----------
  const T = base(11);
  caja(2.1, 22.5, 0, T, 1.6, 26.2, 'ladrillo', LAD);
  caja(1.5, 2.1, 0, R, 1.6, 12.2, 'ladrillo', LAD);
  caja(2.1, 14.2, T, R, 1.6, 26.2, 'ladrillo', LAD);
  caja(14.2, 22.5, T, R, 3.0, 26.2, 'ladrillo', LAD);
  caja(7.8, 22.5, 0, R, 26.2, 27.7, 'ladrillo', LAD);
  caja(22.5, 22.9, 0, R, 5.5, 21.5, 'ladrillo', LAD);
  caja(0.1, 1.5, 0, base(11), 3.5, 12.2, 'ladrillo', LAD);

  // ---------- FRONT BRICK SKIN WITH REAL OPENINGS ----------
  // opening: [a, b, sill, head, glass depth, mullions, glass colour]
  const piel = (y0, y1, xa, xb, hs) => {
    let x = xa;
    for (const h of hs) {
      const [a, b, s, t, d, nx, v] = h;
      if (a > x) caja(x, a, y0, y1, 0, 1.6, 'ladrillo', LAD);
      if (s > y0) caja(a, b, y0, s, 0, 1.6, 'ladrillo', LAD);
      if (t < y1) losa(a, b, t, y1, 0, 1.6, 'ladrillo', LAD);
      if (d < 1.55) caja(a, b, s, t, d, 1.6, 'liso', OSC);
      vent('frente', a + 0.03, b - 0.03, s + 0.03, t - 0.03, Math.min(d, 1.58), nx, 1, v);
      x = b;
    }
    if (x < xb) caja(x, xb, y0, y1, 0, 1.6, 'ladrillo', LAD);
  };

  const balconIzq = { 2: 1, 3: 1, 4: 1, 7: 2, 8: 2, 9: 2, 11: 2 };
  for (let n = 2; n <= 11; n++) {
    const b = base(n), hs = [];
    const s = b + 0.65, t = b + 2.35;
    // left bay
    if (balconIzq[n]) hs.push([2.1, 6.9, b, b + 2.4, 0.6, 4]);
    else hs.push([2.1, 6.9, s, t, 0.25, 4]);
    // middle bay
    if (n === 3 || n === 4) {
      hs.push([7.8, 9.6, s, t, 0.25, 1]);
      hs.push([10.7, 13.7, b + 0.1, b + 2.45, 1.6, 3]);
    } else if (n === 6 || n === 10) {
      hs.push([7.8, 13.7, b + 0.5, b + 2.4, 1.6, 4, VOS]);
    } else if (n !== 8) {
      hs.push([7.8, 13.7, s, t, 0.25, n === 2 ? 5 : 4]);
    }
    // single-window column
    if (n <= 7) hs.push([14.6, 16.6, n === 6 ? b + 0.3 : s, t, 0.25, 1]);
    piel(b, b + H, 1.5, n === 8 ? 7.8 : (n >= 9 ? 14.2 : 17.4), hs);

    // left bay balconies
    if (balconIzq[n] === 1) {
      losa(2.0, 7.0, b - 0.25, b + 0.2, -0.7, 0.6, 'concreto', CON);
      baranda('frente', 2.05, 6.95, b + 0.2, -0.63, { alto: 0.85, color: MAR, cada: 0.3 });
    } else if (balconIzq[n] === 2) {
      losa(2.0, 7.0, b - 0.25, b + 0.05, -0.7, 0.6, 'concreto', CON);
      caja(2.0, 7.0, b + 0.05, b + 0.6, -0.7, -0.55, 'concreto', CON);
      caja(2.0, 2.15, b + 0.05, b + 0.6, -0.55, 0, 'concreto', CON);
      caja(6.85, 7.0, b + 0.05, b + 0.6, -0.55, 0, 'concreto', CON);
      baranda('frente', 2.05, 6.95, b + 0.6, -0.63, { alto: 0.4, color: MAR, cada: 1.2 });
    } else {
      baranda('frente', 2.12, 6.88, s, 0.08, { alto: 0.35, color: MAR, cada: 1.6 });
    }
    // middle bay details
    if (n === 4) {
      losa(10.7, 13.7, b - 0.15, b + 0.95, -0.08, 0.12, 'concreto', CON);
      baranda('frente', 10.72, 13.68, b + 0.95, 0.03, { alto: 0.25, color: MAR, cada: 1 });
    } else if (n === 3) {
      baranda('frente', 10.72, 13.68, b + 0.1, 0.1, { alto: 0.9, color: MAR, cada: 0.3 });
    } else if (n === 6 || n === 10) {
      baranda('frente', 7.82, 13.68, b + 0.5, 0.1, { alto: 0.45, color: MAR, cada: 1 });
    } else if (n !== 8) {
      baranda('frente', 7.82, 13.68, s, 0.08, { alto: 0.35, color: MAR, cada: 2 });
    }
    if (n === 6) caja(14.6, 16.6, b - 0.05, b + 0.3, -0.04, 0.2, 'concreto', CON);
    if (n <= 7) baranda('frente', 14.62, 16.58, n === 6 ? b + 0.3 : s, 0.08, { alto: 0.35, color: MAR, cada: 1 });
  }

  // ---------- FRONT RIGHT CORNER: DEEP BALCONIES ----------
  for (let n = 3; n <= 11; n++) {
    const b = base(n), brick = n >= 7 && n <= 9;
    const m = brick ? 'ladrillo' : 'concreto', c = brick ? LAD : CON;
    const x0 = n === 8 ? 7.8 : (n >= 9 ? 14.2 : 17.4);
    const f = brick ? -0.03 : -0.25;
    const zp = n === 11 ? 3.0 : 1.6;
    // slab, front parapet, side return
    losa(x0, 23.2, b - 0.35, b, f, 1.6, m, c);
    caja(x0, 23.2, b, b + 0.78, f, f + 0.16, m, c);
    caja(23.04, 23.2, b, b + 0.78, f + 0.16, 1.6, m, c);
    losa(22.5, 23.2, b - 0.35, b + 0.25, 1.6, 5.5, m, c);
    baranda('frente', x0 + 0.05, 23.15, b + 0.78, f + 0.08, { alto: 0.25, color: MAR, cada: 1.5 });
    baranda('der', f + 0.1, 1.6, b + 0.78, 23.12, { alto: 0.25, color: MAR, cada: 0.8 });
    baranda('der', 1.6, 5.45, b + 0.25, 23.12, { alto: 0.78, color: MAR, cada: 0.5 });
    // recessed wall
    const yt = b + H - (n === 11 ? 0 : 0.35);
    caja(x0, 22.5, b, yt, zp - 0.1, zp, 'concreto', CON2);
    const w = zp - 0.1;
    if (n <= 7) {
      vent('frente', 17.6, 18.7, b + 0.05, b + 2.4, w, 1);
      vent('frente', 20.2, 22.46, b + 0.05, b + 2.5, w, 2);
    } else {
      if (n === 8) {
        vent('frente', 8.2, 13.4, b + 0.05, b + 2.45, w, 5, 1, VOS);
        caja(14.2, 14.7, b, yt, 0.4, 0.9, 'concreto', CON);
      }
      vent('frente', 14.9, 17.7, b + 0.05, b + 2.45, w, 3);
      vent('frente', 18.9, 22.46, b + 0.05, b + 2.45, w, 3);
    }
    vent('der', zp + 0.05, 5.4, b + 0.28, b + 2.55, 22.5, n === 11 ? 2 : 3);
  }
  // lintel over the long recess on floor 8
  losa(7.8, 14.2, base(9) - 0.35, base(9), 0, 1.6, 'ladrillo', LAD);

  // Corner, first floors
  caja(17.4, 22.8, 0, base(3) - 0.35, 0.3, 1.6, 'concreto', CON2);
  caja(22.5, 22.8, 0, base(3) - 0.35, 1.6, 5.5, 'concreto', CON2);
  losa(17.4, 23.1, 2.85, 3.45, 0, 5.5, 'concreto', CON);
  vent('frente', 17.6, 18.9, 3.5, 5.75, 0.3, 1);
  vent('frente', 20.4, 22.76, 3.5, 5.8, 0.3, 2);
  vent('der', 0.36, 5.3, 3.5, 5.8, 22.8, 4);
  baranda('frente', 17.6, 18.9, 3.45, 0.12, { alto: 0.9, color: MAR, cada: 0.35 });
  baranda('frente', 20.3, 23.0, 3.45, 0.08, { alto: 0.9, color: MAR, cada: 0.35 });
  baranda('der', 0.1, 5.4, 3.45, 23.02, { alto: 0.9, color: MAR, cada: 0.35 });
  vent('frente', 20.2, 22.7, 0.15, 2.75, 0.3, 2);
  vent('der', 0.5, 5.2, 0.15, 2.75, 22.8, 4);
  aviso('frente', 21.7, 22.9, 3.0, 3.35, -0.03, 'Calle 92', { fondo: 0x1d4640, tinta: 0xffffff });

  // ---------- GROUND FLOOR FRONT ----------
  piel(0, PB, 1.5, 17.4, [
    [2.1, 6.9, 0, 2.85, 1.3, 4, VOS],
    [7.8, 13.9, 0.5, 2.75, 1.0, 5, VOS]
  ]);
  caja(4.42, 4.48, 0.9, 1.7, 1.15, 1.3, 'metal', 0xb9bcbe);
  aviso('frente', 1.55, 2.05, 2.5, 2.85, -0.03, '16', { fondo: LAD, tinta: 0x2a2522 });

  // ---------- RIGHT SIDE ----------
  const cols = [7.3, 11.1, 14.9, 18.7];
  for (let n = 2; n <= 11; n++) {
    const b = base(n), s = b + 0.65, t = b + 2.35;
    const tipo = (n === 11 || n === 7 || n === 3) ? 0 : ((n === 9 || n === 5) ? 1 : 2);
    if (tipo === 0) vent('der', 6.4, 20.4, s, t, 22.9, 9);
    else if (tipo === 1) {
      vent('der', cols[0] - 0.85, cols[0] + 0.85, s, t, 22.9, 1);
      vent('der', 10.2, 20.4, s, t, 22.9, 7);
    } else for (const z of cols) vent('der', z - 0.85, z + 0.85, s, t, 22.9, 1);

    // rear corner balconies
    const brick = n >= 8 && n <= 10;
    const m = brick ? 'ladrillo' : 'concreto', c = brick ? LAD : CON;
    losa(22.5, 23.2, b - 0.35, b, 21.5, 27.6, m, c);
    caja(23.06, 23.2, b, b + 0.7, 21.5, 27.6, m, c);
    caja(22.5, 23.06, b, b + 0.7, 27.46, 27.6, m, c);
    caja(22.5, 23.06, b, b + 0.7, 21.5, 21.64, m, c);
    baranda('der', 21.55, 27.55, b + 0.7, 23.13, { alto: 0.3, color: MAR, cada: 1.5 });
    vent('der', 21.9, 27.2, b + 0.05, b + 2.45, 22.5, 4);
  }
  vent('der', 6.6, 8.0, 0.05, 2.5, 22.9, 1, 1, VOS);
  for (let i = 1; i < 4; i++) vent('der', cols[i] - 0.85, cols[i] + 0.85, 1.0, 2.6, 22.9, 1);
  vent('der', 22.2, 27.0, 0.6, 2.6, 22.5, 4);

  // ---------- LEFT SIDE ----------
  for (let n = 2; n <= 11; n++) {
    const b = base(n), s = b + 0.65, t = b + 2.35;
    if (n <= 10) {
      vent('frente', 0.3, 1.35, b + 0.4, t, 3.5, 1);
      vent('izq', 3.8, 5.4, b + 0.4, t, 0.1, 1);
      vent('izq', 9.0, 10.2, s + 0.3, t, 0.1, 1);
    }
    vent('izq', 14.0, 15.4, s, t, 2.1, 1);
    vent('izq', 18.0, 19.4, s, t, 2.1, 1);
    vent('izq', 22.0, 25.0, s, t, 2.1, 3);
  }

  // ---------- BACK ----------
  for (let n = 2; n <= 11; n++) {
    const b = base(n), s = b + 0.65, t = b + 2.35;
    vent('fondo', 2.9, 7.0, s, t, 26.2, 3);
    vent('fondo', 8.8, 10.6, s, t, 27.7, 1);
    vent('fondo', 11.8, 16.4, s, t, 27.7, 4);
    vent('fondo', 17.8, 21.8, s, t, 27.7, 3);
  }
  vent('fondo', 3.4, 6.4, 0.05, 2.5, 26.2, 2, 1, VOS);
  vent('fondo', 11.8, 16.4, 0.6, 2.6, 27.7, 4);

  // ---------- TOP: PARAPETS, PERGOLA, ROOF ----------
  const P = R + 0.75, g = 0.22;
  const pre = (x0, x1, z0, z1) => caja(x0, x1, R, P, z0, z1, 'ladrillo', LAD);
  pre(1.5, 14.2, 0, g);
  pre(1.5, 1.5 + g, g, 12.2);
  pre(1.5 + g, 2.1 + g, 12.2 - g, 12.2);
  pre(2.1, 2.1 + g, 12.2, 26.2);
  pre(2.1 + g, 7.8, 26.2 - g, 26.2);
  pre(7.8, 7.8 + g, 26.2 - g, 27.7);
  pre(7.8 + g, 22.5, 27.7 - g, 27.7);
  pre(22.5 - g, 22.5, 21.5, 27.7 - g);
  pre(22.9 - g, 22.9, 5.5, 21.5);
  pre(14.2, 22.9 - g, 5.5, 5.5 + g);
  pre(14.2 - g, 14.2, g, 5.5);
  techo(2.35, 22.25, 5.75, 26.0, R + 0.03, 'concreto', 0x85837b);
  techo(1.75, 13.95, 0.25, 5.75, R + 0.03, 'concreto', 0x85837b);
  techo(14.2, 22.5, 3.0, 5.5, R + 0.03, 'concreto', 0x85837b);

  // concrete pergola over the corner terrace
  losa(14.2, 23.2, R - 0.1, R + 0.28, -0.2, 0.1, 'concreto', CON);
  losa(22.85, 23.2, R - 0.1, R + 0.28, 0.1, 5.5, 'concreto', CON);
  losa(14.2, 22.85, R - 0.1, R + 0.28, 2.85, 3.15, 'concreto', CON);
  for (let i = 0; i < 15; i++) {
    const x = 14.65 + i * 0.56;
    losa(x, x + 0.14, R - 0.05, R + 0.2, 0.1, 2.85, 'concreto', CON);
  }
  losa(22.5, 22.85, R - 0.1, R + 0.1, 3.15, 5.5, 'concreto', CON);

  // roof terrace over the left bay
  caja(0.1, 0.3, base(11), base(11) + 0.5, 3.5, 12.2, 'ladrillo', LAD);
  caja(0.3, 1.5, base(11), base(11) + 0.5, 3.5, 3.7, 'ladrillo', LAD);
  caja(0.3, 1.5, base(11), base(11) + 0.5, 12.0, 12.2, 'ladrillo', LAD);

  // rooftop core and machine room
  caja(9.0, 16.0, R, 35.2, 10.5, 17.0, 'concreto', CON2);
  caja(8.8, 16.2, 35.2, 35.4, 10.3, 17.2, 'concreto', CON);
  vent('frente', 10.0, 12.0, R + 0.8, R + 1.9, 10.5, 2);
  caja(17.5, 20.0, R, R + 1.4, 18.0, 21.0, 'metal', 0x8d9194);
}
