export const medidas = { ancho: 27.6, fondo: 28, alto: 22.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 27.6, D = 28, R = 0.5;
  const BR = 0xa9694d, BR2 = 0x95583f, DARK = 0x2b2421, NAVY = 0x1f2f5e, BLUE = 0x1c3c9c;
  const WHITE = 0xf2f4f8, CON = 0x98958c, GL = 0x93a3ab, GL2 = 0x7b8c96, RAIL = 0x8c97a5;
  const TOP = 20.3, GT = 3.9;
  const S = k => 5.5 + 3 * k, T = k => 7.1 + 3 * k;

  // depth d is measured inwards from each lot face
  const P = (c, d) => c === 'frente' ? d : c === 'fondo' ? D - d : c === 'izq' ? d : W - d;
  const pt = (c, a, y, d) => (c === 'frente' || c === 'fondo') ? [a, y, P(c, d)] : [P(c, d), y, a];
  const bx = (c, a0, a1, y0, y1, d0, d1, m, col) => {
    if (a1 - a0 < 0.01 || y1 - y0 < 0.01) return;
    const p = P(c, d0), q = P(c, d1), lo = Math.min(p, q), hi = Math.max(p, q);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, lo, hi, m, col);
    else caja(lo, hi, y0, y1, a0, a1, m, col);
  };
  const soffit = (c, a0, a1, y, d0, d1) =>
    cuad(pt(c, a0, y, d0), pt(c, a1, y, d0), pt(c, a1, y, d1), pt(c, a0, y, d1), 'liso', 0x5e4032);
  // one storey of brick wall with recessed openings
  const row = (c, a0, a1, yb, ys, yt, d0, holes) => {
    bx(c, a0, a1, yb, ys, d0, R, 'ladrillo', BR);
    let a = a0;
    for (const h of holes) {
      bx(c, a, h[0], ys, yt, d0, R, 'ladrillo', BR);
      soffit(c, h[0], h[1], yt - 0.005, d0, R);
      a = h[1];
    }
    bx(c, a, a1, ys, yt, d0, R, 'ladrillo', BR);
  };
  const win = (c, a0, a1, y0, y1, o) =>
    ventana(c, a0, a1, y0, y1, P(c, R), Object.assign({ vidrio: GL, marco: DARK }, o || {}));
  const ribbon = (c, a0, a1, k, fr) => {
    for (let i = 0; i < fr.length - 1; i++) {
      const narrow = fr[i + 1] - fr[i] < 0.12;
      win(c, a0 + (a1 - a0) * fr[i], a0 + (a1 - a0) * fr[i + 1], S(k), T(k),
        { vidrio: (narrow || (i + k) % 4 === 1) ? GL2 : GL });
    }
  };
  const smile = (c, u, v, r, d, col) => {
    const n = 6, A0 = Math.PI * 1.08, A1 = Math.PI * 1.92;
    const q = (t, s) => {
      const an = A0 + (A1 - A0) * t, th = 0.08 + 0.2 * Math.sin(Math.PI * t);
      const rr = r * (1 - s * th);
      return pt(c, u + Math.cos(an) * rr, v + Math.sin(an) * rr, d);
    };
    for (let i = 0; i < n; i++)
      cuad(q(i / n, 0), q((i + 1) / n, 0), q((i + 1) / n, 1), q(i / n, 1), 'liso', col);
  };
  const head = (c, u, v, r, d, col) => {
    const q = i => pt(c, u + r * Math.cos(i * Math.PI / 3), v + r * Math.sin(i * Math.PI / 3), d);
    cuad(q(0), q(1), q(2), q(3), 'liso', col);
    cuad(q(3), q(4), q(5), q(0), 'liso', col);
  };
  const logo = (c, u, v, h, d) => {
    const r = h * 0.3;
    for (let i = 0; i < 3; i++) {
      const y = v + h * (0.36 + 0.31 * i);
      smile(c, u, y, r, d, WHITE);
      head(c, u, y + r * 0.02, r * 0.36, d, WHITE);
    }
  };

  // ---------- core ----------
  caja(R, W - R, 0, 19.5, R, D - R, 'ladrillo', BR2);
  techo(R, W - R, R, D - R, 19.52, 'concreto', 0x85827b);

  // ---------- main facade ----------
  const xs = [0, 5.9, 8, 19.6, 21.7, W];
  const f = 'frente';
  const central = [
    [0, .30, .37, .69, .73, 1],
    [0, .30, .38, .55, .67, .72, 1],
    [0, .31, .37, .67, .72, 1],
    [0, .36, .39, .67, .72, .82, 1]
  ];
  for (let k = 0; k < 5; k++) {
    const yb = k ? T(k - 1) : GT;
    row(f, xs[0], xs[1], yb, S(k), T(k), 0, [[0, xs[1]]]);
    row(f, xs[4], xs[5], yb, S(k), T(k), 0, [[xs[4], W]]);
    win(f, R, 3.15, S(k), T(k)); win(f, 3.25, 5.9, S(k), T(k));
    win(f, 21.7, 24.35, S(k), T(k)); win(f, 24.45, W - R, S(k), T(k));
    // piers with tiny square openings
    const y0 = T(k) - 0.6;
    row(f, xs[1], xs[2], yb, y0, T(k), 0, [[6.75, 7.3]]);
    row(f, xs[3], xs[4], yb, y0, T(k), 0, [[20.35, 20.9]]);
    pano(f, 6.75, 7.3, y0, T(k), R - 0.02, 'vidrio', 0x34383a);
    pano(f, 20.35, 20.9, y0, T(k), R - 0.02, 'vidrio', 0x34383a);
    if (k < 4) {
      row(f, 8, 19.6, k ? yb : 5.4, S(k), T(k), 0.2, [[8, 19.6]]);
      ribbon(f, 8, 19.6, k, central[k]);
    } else {
      bx(f, 8, 19.6, yb, 16.45, 0.2, R, 'ladrillo', BR);
      const hs = [];
      for (let i = 0; i < 4; i++) { const c = 9.45 + i * 2.9; hs.push([c - 0.8, c + 0.8]); }
      row(f, 8, 19.6, 16.45, S(k), T(k), 0, hs);
      soffit(f, 8, 19.6, 16.445, 0, 0.2);
      for (const h of hs) win(f, h[0], h[1], S(k), T(k), { nx: 2 });
    }
  }
  // parapet
  bx(f, 0, W, T(4), TOP, 0, R, 'ladrillo', BR);
  bx(f, 0, W, TOP, TOP + 0.08, 0, R, 'concreto', 0x7d5a4a);

  // ground floor: piers and plinths
  bx(f, 5.9, 8, 0, GT, 0, R, 'ladrillo', BR);
  bx(f, 19.6, 21.7, 0, GT, 0, R, 'ladrillo', BR);
  bx(f, 0, 5.9, 0, 1, 0, R, 'ladrillo', BR);
  bx(f, 8, 19.6, 0, 1, 0, R, 'concreto', CON);
  bx(f, 21.7, W, 0, 0.6, 0, R, 'concreto', CON);
  soffit(f, 0, 5.9, GT - 0.005, 0, R);
  soffit(f, 21.7, W, GT - 0.005, 0, R);
  // louvre on right pier
  bx(f, 20.85, 21.5, 1.5, 3.7, -0.02, 0.1, 'metal', 0x2a2321);
  for (let i = 0; i < 10; i++)
    bx(f, 20.9, 21.45, 1.58 + i * 0.21, 1.66 + i * 0.21, -0.05, 0, 'metal', 0x4a3a33);

  // left corner shopfront
  const V = R - 0.05;
  win(f, R, 3.15, 1, 3.5, { vidrio: BLUE }); win(f, 3.15, 5.9, 1, 3.5, { vidrio: 0x2a5cc0 });
  win(f, R, 5.9, 3.5, GT, { nx: 4, vidrio: 0x59656b });
  aviso(f, 0.7, 2.0, 2.95, 3.3, V, 'Famisanar', { fondo: BLUE, tinta: WHITE });
  aviso(f, 0.7, 2.0, 2.0, 2.75, V, 'Consulta virtual', { fondo: BLUE, tinta: WHITE });
  head(f, 2.5, 2.25, 0.36, V, 0xe0b45e); head(f, 2.5, 2.2, 0.25, V - 0.01, 0xf0c4a4);
  aviso(f, 3.3, 4.6, 2.95, 3.3, V, 'Famisanar', { fondo: 0x2a5cc0, tinta: WHITE });
  aviso(f, 3.3, 4.8, 2.2, 2.75, V, '¡Recibe atención por videollamada!', { fondo: 0x2a5cc0, tinta: WHITE });
  pano(f, 4.85, 5.8, 1.1, 3.4, V, 'liso', 0xe59bb8);
  head(f, 5.3, 2.85, 0.33, V - 0.01, 0x59382c); head(f, 5.3, 1.75, 0.38, V - 0.01, 0x59382c);
  head(f, 5.3, 2.8, 0.2, V - 0.02, 0xe3b08f); head(f, 5.3, 1.7, 0.24, V - 0.02, 0xe3b08f);
  pano(f, 3.75, 4.5, 1.2, 1.95, V, 'liso', WHITE);
  rejilla(3.8, 4.45, 1.25, 1.9, 5, 5, (a0, a1, y0, y1, i, j) => {
    if ((i * 3 + j * 2 + i * j) % 3 !== 1) pano(f, a0, a1, y0, y1, V - 0.01, 'liso', 0x20242c);
  }, { margenX: 0.01, margenY: 0.01 });

  // central shopfront
  const g = t => 8 + 11.6 * t;
  win(f, g(0), g(.10), 1, 3.5, { vidrio: BLUE });
  win(f, g(.10), g(.27), 1, 3.5, { vidrio: BLUE });
  win(f, g(.27), g(.43), 1, 3.5, { vidrio: 0x2458b4 });
  win(f, g(.43), g(.60), 1, 3.5, { vidrio: 0x23282c, nx: 2 });
  win(f, g(.60), g(.70), 1, 3.5, { vidrio: BLUE });
  win(f, g(.70), g(.85), 1, 3.5, { vidrio: BLUE });
  win(f, g(.85), g(1), 1, 3.5, { vidrio: BLUE });
  win(f, 8, 19.6, 3.5, GT, { nx: 7, vidrio: 0x59656b });
  logo(f, g(.185), 1.1, 2.3, V);
  logo(f, g(.65), 1.25, 1.9, V);
  aviso(f, g(.285), g(.415), 3.0, 3.3, V, 'Horarios de Atención', { fondo: 0x4c86d0, tinta: WHITE });
  aviso(f, g(.285), g(.415), 2.55, 2.9, V, 'Lunes a viernes: 7:00 a.m. a 4:00 p.m.', { fondo: 0x3560b8, tinta: WHITE });
  aviso(f, g(.285), g(.415), 2.15, 2.5, V, 'Sábados: 8:00 a.m. a 11:00 a.m.', { fondo: 0x3560b8, tinta: WHITE });
  pano(f, g(.31), g(.40), 1.15, 1.95, V, 'liso', 0x59b4da);
  const AF = R - 0.08;
  aviso(f, g(.76), g(.95), 2.65, 3.2, AF, 'Afíliate a', { fondo: 0x1b2848, tinta: WHITE });
  aviso(f, g(.75), g(.96), 2.2, 2.65, AF, 'EPS Famisanar', { fondo: 0x1b2848, tinta: WHITE });
  aviso(f, g(.79), g(.93), 1.8, 2.2, AF, 'hoy mismo', { fondo: 0x1b2848, tinta: WHITE });

  // main sign
  bx(f, 8, 19.6, GT, 5.4, -0.1, R, 'liso', NAVY);
  soffit(f, 8, 19.6, GT - 0.005, -0.1, R);
  logo(f, 11.75, 4.12, 1.1, -0.13);
  aviso(f, 12.2, 16.4, 4.38, 5.28, -0.13, 'Famisanar', { fondo: NAVY, tinta: WHITE });
  cuad([12.0, 4.12, -0.14], [16.5, 4.12, -0.14], [16.55, 4.34, -0.14], [12.2, 4.34, -0.14], 'liso', WHITE);
  aviso(f, 15.7, 16.45, 4.13, 4.33, -0.16, 'EPS', { fondo: WHITE, tinta: NAVY });

  // right corner entrance
  win(f, 21.7, 23.7, 0.6, 3.5, { vidrio: BLUE });
  win(f, 23.7, 25.4, 0.6, 3.3, { vidrio: 0x1d2f70, nx: 2, ny: 2, grosor: 0.1 });
  win(f, 25.4, W - R, 0.6, 3.5, { vidrio: BLUE });
  bx(f, 23.7, 25.4, 3.3, 3.6, 0.4, R, 'metal', DARK);
  win(f, 21.7, W - R, 3.5, GT, { nx: 3, vidrio: 0x3c4448 });
  aviso(f, 24.1, 25.0, 3.34, 3.54, 0.38, 'Calle 78', { fondo: 0x20242c, tinta: WHITE });
  aviso(f, 21.9, 23.0, 2.4, 2.95, V, 'EPS Famisanar, siempre contigo', { fondo: BLUE, tinta: WHITE });
  smile(f, 22.7, 2.1, 0.85, V, WHITE);
  smile(f, 26.25, 2.3, 0.75, V, WHITE);

  // ---------- side facades ----------
  const sideFr = [0, .13, .19, .40, .46, .66, .72, 1];
  for (const c of ['izq', 'der']) {
    const zb0 = 6.3, zb1 = 20.5, z1 = D - R;
    for (let k = 0; k < 5; k++) {
      const yb = k ? T(k - 1) : GT;
      row(c, R, 4.2, yb, S(k), T(k), 0, [[R, 4.2]]);
      win(c, R, 4.2, S(k), T(k));
      bx(c, 4.2, zb0, yb, T(k), 0, R, 'ladrillo', BR);
      if (k < 4) {
        row(c, zb0, zb1, yb, S(k), T(k), 0.2, [[zb0, zb1]]);
        ribbon(c, zb0, zb1, k, sideFr);
      } else {
        bx(c, zb0, zb1, yb, 16.45, 0.2, R, 'ladrillo', BR);
        const hs = [];
        for (let i = 0; i < 5; i++) { const q = 7.72 + i * 2.84; hs.push([q - 0.75, q + 0.75]); }
        row(c, zb0, zb1, 16.45, S(k), T(k), 0, hs);
        soffit(c, zb0, zb1, 16.445, 0, 0.2);
        for (const h of hs) win(c, h[0], h[1], S(k), T(k), { nx: 2 });
      }
      row(c, zb1, z1, yb, S(k), T(k), 0, [[23.6, 25.0]]);
      win(c, 23.6, 25.0, S(k), T(k));
    }
    bx(c, R, z1, T(4), TOP, 0, R, 'ladrillo', BR);
    bx(c, R, z1, TOP, TOP + 0.08, 0, R, 'concreto', 0x7d5a4a);
    // ground floor
    const pl = c === 'izq' ? 1 : 0.6;
    bx(c, R, 4.2, 0, pl, 0, R, 'ladrillo', BR);
    win(c, R, 4.2, pl, 3.5, { vidrio: c === 'izq' ? NAVY : 0x252a48 });
    win(c, R, 4.2, 3.5, GT, { nx: 2, vidrio: 0x59656b });
    soffit(c, R, 4.2, GT - 0.005, 0, R);
    bx(c, 4.2, zb0, 0, GT, 0, R, 'ladrillo', BR);
    bx(c, zb0, zb1, 0, 1, 0.2, R, 'ladrillo', BR);
    for (let i = 0; i < 6; i++) {
      const a = zb0 + i * (zb1 - zb0) / 6, b = a + (zb1 - zb0) / 6;
      win(c, a, b, 1, 3.5, { vidrio: i === 4 ? 0x2b3136 : (i % 2 ? 0x2a5cc0 : BLUE), nx: i === 4 ? 2 : 1 });
      if (i !== 4) {
        aviso(c, a + 0.3, b - 0.3, 2.8, 3.25, P(c, V), 'Famisanar', { fondo: i % 2 ? 0x2a5cc0 : BLUE, tinta: WHITE });
        if (i % 2) smile(c, (a + b) / 2, 2.4, 0.7, V, WHITE);
        else { head(c, (a + b) / 2, 1.95, 0.5, V, 0x59382c); head(c, (a + b) / 2, 1.9, 0.33, V - 0.01, 0xe3b08f); }
      }
    }
    win(c, zb0, zb1, 3.5, GT, { nx: 6, vidrio: 0x59656b });
    soffit(c, zb0, zb1, GT - 0.005, 0.2, R);
    // rear ground opening
    row(c, zb1, z1, 0, 0.1, 3.2, 0, [[22.6, 26.4]]);
    bx(c, zb1, z1, 3.2, GT, 0, R, 'ladrillo', BR);
    pano(c, 22.6, 26.4, 0.1, 3.2, P(c, R - 0.02), 'metal', 0x2e2b2a);
    for (let i = 1; i < 6; i++)
      bx(c, 22.6 + i * 0.633 - 0.03, 22.6 + i * 0.633 + 0.03, 0.1, 3.2, R - 0.07, R, 'metal', 0x4b4644);
  }
  logo('izq', 2.35, 1.1, 2.3, V);
  aviso('der', 1.0, 3.8, 2.2, 3.1, P('der', V), 'Conoce nuestros Planes de Atención Complementarios', { fondo: 0x252a48, tinta: WHITE });
  // dark corner posts of the glazed corners
  caja(0.4, 0.6, 1, GT, 0.4, 0.6, 'metal', DARK);
  caja(W - 0.6, W - 0.4, 0.6, GT, 0.4, 0.6, 'metal', DARK);
  for (let k = 0; k < 5; k++) {
    caja(0.42, 0.55, S(k), T(k), 0.42, 0.55, 'metal', DARK);
    caja(W - 0.55, W - 0.42, S(k), T(k), 0.42, 0.55, 'metal', DARK);
  }

  // ---------- back ----------
  caja(0, W, 0, TOP, D - R, D, 'ladrillo', BR);
  caja(0, W, TOP, TOP + 0.08, D - R, D, 'concreto', 0x7d5a4a);
  for (let k = 0; k < 5; k++)
    for (let i = 0; i < 6; i++) {
      const c = 2.9 + i * 4.36;
      ventana('fondo', c - 0.9, c + 0.9, S(k), T(k), D, { vidrio: GL2, marco: DARK, nx: 2 });
    }
  pano('fondo', 12.6, 15, 0, 2.5, D + 0 - 0.0 === D ? D : D, 'metal', 0x3a3634);
  for (const x of [4, 8.5, 17.5, 22])
    ventana('fondo', x, x + 1.8, 2, 3.2, D, { vidrio: GL2, marco: DARK, nx: 2 });

  // ---------- roof volume ----------
  caja(8.8, 18.8, 19.5, 22.4, 12, 21, 'ladrillo', BR);
  caja(8.65, 18.95, 22.4, 22.6, 11.85, 21.15, 'concreto', 0x8a7468);
  ventana('frente', 10, 17.6, 20.7, 21.8, 12, { vidrio: GL2, marco: DARK, nx: 5 });
  ventana('der', 13.5, 19.5, 20.7, 21.8, 18.8, { vidrio: GL2, marco: DARK, nx: 4 });
  ventana('izq', 13.5, 19.5, 20.7, 21.8, 8.8, { vidrio: GL2, marco: DARK, nx: 4 });

  // ---------- access ramp with brick wall and railing ----------
  const Z = -1.4, prof = [[0.3, 0.15], [8, 1], [19.6, 1], [22, 0.6], [25.5, 0.6]];
  for (let i = 0; i < prof.length - 1; i++) {
    const [x0, h0] = prof[i], [x1, h1] = prof[i + 1];
    cuad([x0, 0, Z], [x1, 0, Z], [x1, h1, Z], [x0, h0, Z], 'ladrillo', BR);
    cuad([x0, h0, Z], [x1, h1, Z], [x1, h1, 0], [x0, h0, 0], 'concreto', CON);
    cuad([x0, h0 - 0.13, Z - 0.02], [x1, h1 - 0.13, Z - 0.02], [x1, h1 + 0.02, Z - 0.02], [x0, h0 + 0.02, Z - 0.02], 'concreto', CON);
    const n = Math.max(1, Math.round((x1 - x0) / 1.6));
    for (let j = 0; j <= n; j++) {
      if (j === n && i < prof.length - 2) continue;
      const t = j / n, x = Math.min(x0 + (x1 - x0) * t, 25.45), h = h0 + (h1 - h0) * t;
      caja(x, x + 0.05, h - 0.05, h + 0.95, Z + 0.05, Z + 0.1, 'metal', RAIL);
    }
    for (const r of [0.3, 0.5, 0.7, 0.92]) {
      const zz = Z + 0.075;
      cuad([x0, h0 + r, zz], [x1, h1 + r, zz], [x1, h1 + r + 0.05, zz], [x0, h0 + r + 0.05, zz], 'metal', RAIL);
    }
  }
  cuad([0.3, 0, Z], [0.3, 0, 0], [0.3, 0.15, 0], [0.3, 0.15, Z], 'concreto', CON);
  cuad([25.5, 0, Z], [25.5, 0, 0], [25.5, 0.6, 0], [25.5, 0.6, Z], 'ladrillo', BR);
  caja(25.5, 27.4, 0, 0.2, -1.35, 0, 'concreto', CON);
  caja(25.5, 27.4, 0.2, 0.4, -0.95, 0, 'concreto', CON);
  caja(25.5, 27.4, 0.4, 0.6, -0.55, 0, 'concreto', CON);
}
