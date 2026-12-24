export const medidas = { ancho: 98.2, fondo: 35.6, alto: 38.8 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8593f, BR2 = 0x93492f, WH = 0xd9d8d0, CR = 0xcfcbbd, DK = 0x4b3b37;
  const GL = 0x566572, GL2 = 0xb4bcbf, GLD = 0x3c464e, FR = 0xc9cbc8, RAIL = 0x3a3c3e, JOINT = 0xb3b3ac;
  const N = 13, BASE = 1.6, H = 2.6, R = BASE + N * H, PT = R + 1.2;
  const fy = j => BASE + j * H;

  // box given relative to a facade plane: d0..d1 measured outwards
  function box(c, a0, a1, y0, y1, p, d0, d1, m, col){
    if (c === 'frente') caja(a0, a1, y0, y1, p - d1, p - d0, m, col);
    else if (c === 'fondo') caja(a0, a1, y0, y1, p + d0, p + d1, m, col);
    else if (c === 'der') caja(p + d0, p + d1, y0, y1, a0, a1, m, col);
    else caja(p - d1, p - d0, y0, y1, a0, a1, m, col);
  }
  const out = (c, p, d) => (c === 'frente' || c === 'izq') ? p - d : p + d;
  const tint = (i, j) => ((i * 7 + j * 5 + ((i * j) % 3)) % 4 === 0) ? GL2 : GL;

  // economical window
  function vc(c, a0, a1, y0, y1, p, col, mull){
    pano(c, a0, a1, y0, y1, out(c, p, 0.02), 'metal', FR);
    pano(c, a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, out(c, p, 0.04), 'vidrio', col);
    if (mull) {
      const m = (a0 + a1) / 2;
      pano(c, m - 0.03, m + 0.03, y0, y1, out(c, p, 0.06), 'metal', FR);
    }
  }

  // balcony in a recessed bay (0.9 m deep), slab projecting past the wall
  function balcon(c, a0, a1, y, p, rich){
    const D = 1.25;
    box(c, a0, a1, y - 0.3, y + 0.25, p, -0.9, D, 'concreto', WH);
    pano(c, a0, a1, y + 0.25, y + 2.3, out(c, p, -0.88), 'metal', 0x6d6f6e);
    pano(c, a0 + 0.12, a1 - 0.12, y + 0.25, y + 2.15, out(c, p, -0.86), 'vidrio', GLD);
    const nm = rich ? 3 : 1;
    for (let k = 1; k <= nm; k++) {
      const m = a0 + (a1 - a0) * k / (nm + 1);
      pano(c, m - 0.04, m + 0.04, y + 0.25, y + 2.15, out(c, p, -0.84), 'metal', FR);
    }
    if (rich) {
      box(c, a0, a1, y + 1.05, y + 1.11, p, D - 0.09, D - 0.03, 'metal', RAIL);
      box(c, a0, a1, y + 0.62, y + 0.66, p, D - 0.08, D - 0.04, 'metal', RAIL);
      for (let k = 0; k < 5; k++) {
        const q = a0 + (a1 - a0 - 0.06) * k / 4;
        pano(c, q, q + 0.06, y + 0.25, y + 1.05, out(c, p, D - 0.03), 'metal', RAIL);
      }
      box(c, a0, a0 + 0.05, y + 1.05, y + 1.11, p, 0, D - 0.09, 'metal', RAIL);
      box(c, a1 - 0.05, a1, y + 1.05, y + 1.11, p, 0, D - 0.09, 'metal', RAIL);
    } else {
      // rail sits on two end posts
      box(c, a0, a1, y + 1.03, y + 1.1, p, D - 0.09, D - 0.03, 'metal', RAIL);
      pano(c, a0, a1, y + 0.25, y + 1.03, out(c, p, D - 0.05), 'vidrio', 0x7d8a90);
    }
  }

  function parapeto(x0, x1, z0, z1, y0, y1){
    const t = 0.35;
    const w = (a, b, c, d) => {
      caja(a, b, y0, y1 - 0.15, c, d, 'ladrillo', BR2);
      caja(a, b, y1 - 0.15, y1, c, d, 'liso', DK);
    };
    w(x0, x1, z0, z0 + t);
    w(x0, x1, z1 - t, z1);
    w(x0, x0 + t, z0 + t, z1 - t);
    w(x1 - t, x1, z0 + t, z1 - t);
  }

  // blank white panel with a joint line at every storey
  function blanco(a0, a1, y0, y1, p){
    pano('frente', a0, a1, y0, y1, p - 0.03, 'liso', WH);
    for (let j = 1; j < N; j++)
      pano('frente', a0, a1, fy(j) - 0.04, fy(j) + 0.03, p - 0.045, 'liso', JOINT);
  }

  // ---------- END TOWERS ----------
  function torre(o, rich){
    const xw = o + 16.8, xc = xw - 0.9, zf = 2.2, zb = 30.9;
    caja(o, xc, 0, R, zf, zb, 'ladrillo', BR);
    // brick skin with the recessed balcony bays
    const piers = rich ? [[zf, 8.9], [15.3, 19.2], [25.6, zb]] : [[zf, 8.9], [15.3, zb]];
    const bays = rich ? [[8.9, 15.3], [19.2, 25.6]] : [[8.9, 15.3]];
    piers.forEach(q => caja(xc, xw, 0, R, q[0], q[1], 'ladrillo', BR));
    bays.forEach(q => {
      caja(xc, xw, R - 0.3, R, q[0], q[1], 'ladrillo', BR);
      caja(xc, xw, 0, 1.3, q[0], q[1], 'concreto', CR);
    });
    piers.forEach(q => pano('der', q[0], rich ? q[1] : Math.min(q[1], 21.9), 0, 1.15, xw + 0.03, 'concreto', CR));

    // front: big projecting blank panel with brick edge, stepped panels at both sides
    caja(o + 2.3, o + 11.7, 0, R, 0.04, zf, 'liso', WH);
    caja(o + 11.7, o + 12.2, 0, R, 0, zf, 'ladrillo', BR);
    blanco(o + 2.3, o + 11.7, 0, R - 0.5, 0.04);
    blanco(o + 0.5, o + 2.3, 0.6, R - 0.5, zf);
    blanco(o + 12.2, o + 15.9, 0.6, R - 0.5, zf);
    pano('frente', o + 2.3, o + 11.7, R - 0.5, R, 0.01, 'ladrillo', BR2);

    // window column in the side of the step
    for (let j = 0; j < N; j++) {
      const y = fy(j);
      if (rich) ventana('der', 0.55, 1.75, y + 0.75, y + 2.25, o + 12.2, {vidrio: GLD, marco: FR});
      else vc('der', 0.55, 1.75, y + 0.75, y + 2.25, o + 12.2, GLD, false);
    }

    // balcony facade
    const wins = [[3.1, 4.9, 1], [6.3, 8.1, 1], [15.8, 17.1, 0], [17.8, 18.6, 0], [26.3, 27.9, 1], [28.8, 30.4, 1]];
    for (let j = 0; j < N; j++) {
      const y = fy(j);
      wins.forEach((w, i) => {
        if (!rich && w[1] > 21.5) return;
        const y0 = y + (w[2] ? 0.8 : 1.15), y1 = y + 2.25;
        if (rich) {
          const op = {vidrio: tint(i, j), marco: FR};
          if (i !== 3) op.nx = 2;
          ventana('der', w[0], w[1], y0, y1, xw, op);
        } else vc('der', w[0], w[1], y0, y1, xw, tint(i, j), i !== 3);
      });
      bays.forEach(b => balcon('der', b[0], b[1], y, xw, rich));
    }

    // lower rear stair volume with white vertical strips
    const RL = R - H;
    caja(o, xw - 0.9, 0, RL, zb, 35.2, 'ladrillo', BR);
    parapeto(o, xw - 0.9, zb, 35.2, RL, RL + 0.9);
    if (rich) {
      pano('der', 31.3, 32.8, 0.3, RL - 0.1, xw - 0.87, 'liso', WH);
      pano('der', 33.3, 34.9, 0.3, RL - 0.1, xw - 0.87, 'liso', WH);
    }
    pano('fondo', o + 1, o + 6, 0.6, RL - 0.3, 35.23, 'liso', WH);
    pano('fondo', o + 10, o + 15, 0.6, RL - 0.3, 35.23, 'liso', WH);
    for (let j = 0; j < N - 1; j++)
      vc('fondo', o + 7.2, o + 8.8, fy(j) + 0.8, fy(j) + 2.25, 35.2, tint(2, j), false);

    // left flank
    const zs = rich ? [4, 8.5, 13, 17.5] : [4, 8.5, 13, 17.5, 23, 27.5];
    for (let j = 0; j < N; j++)
      zs.forEach((z, i) => vc('izq', z, z + 1.8, fy(j) + 0.8, fy(j) + 2.25, o, tint(i + 1, j), false));

    // roof
    parapeto(o, xw, zf, zb, R, PT);
    caja(o + 2.3, o + 12.2, R, PT - 0.15, 0, zf, 'ladrillo', BR2);
    caja(o + 2.3, o + 12.2, PT - 0.15, PT, 0, zf, 'liso', DK);
    techo(o + 0.35, xw - 0.35, zf + 0.35, zb - 0.35, R + 0.03, 'concreto', 0x8b8882);
    // raised central parapet over the balconies
    caja(xw - 0.4, xw + 0.12, R + 0.1, PT + 0.55, 8.6, 25.8, 'ladrillo', BR2);
    caja(xw - 0.45, xw + 0.17, PT + 0.55, PT + 0.7, 8.6, 25.8, 'liso', DK);
    // chimney and lift housing
    caja(xw - 1.8, xw - 0.4, R, 38.5, 15.4, 16.6, 'ladrillo', BR);
    caja(o + 5, o + 11, R, 38.3, 13, 19, 'ladrillo', BR);
    caja(o + 4.85, o + 11.15, 38.3, 38.45, 12.85, 19.15, 'concreto', 0x8b8882);
    // metal lattice screens at the front left corner
    baranda('frente', o + 2.4, o + 7.2, PT, 0.15, {alto: 1.7, color: 0x5b626b, cada: 1.2});
    baranda('izq', 0.15, 2.2, PT, o + 2.4, {alto: 1.7, color: 0x5b626b, cada: 1});
    baranda('frente', o + 0.1, o + 2.3, PT, zf + 0.15, {alto: 1.4, color: 0x5b626b, cada: 1.1});
    baranda('izq', zf + 0.15, 7, PT, o + 0.15, {alto: 1.4, color: 0x5b626b, cada: 1.2});
  }
  torre(80, true);
  torre(1, false);

  // ---------- RECESSED WING BETWEEN THE TOWERS ----------
  const X0 = 17.8, X1 = 80, ZW = 22, ZC = 22.9, ZB = 35.2, U = (X1 - X0) / 2;
  caja(X0, X1, 0, R, ZC, ZB, 'ladrillo', BR);
  const bB = [], bS = [], ws = [];
  for (let u = 0; u < 2; u++) {
    const b = X0 + u * U;
    bB.push([b + 2.6, b + 8.4], [b + U - 8.4, b + U - 2.6]);
    bS.push([b + U / 2 - 0.95, b + U / 2 + 0.95]);
    ws.push([b + 0.9, b + 2.0, 0], [b + 9.2, b + 10.9, 1], [b + 12.2, b + 13.9, 1],
      [b + U - 13.9, b + U - 12.2, 1], [b + U - 10.9, b + U - 9.2, 1], [b + U - 2.0, b + U - 0.9, 0]);
  }
  const all = bB.concat(bS).sort((a, b) => a[0] - b[0]);
  let prev = X0;
  all.forEach(q => {
    caja(prev, q[0], 0, R, ZW, ZC, 'ladrillo', BR);
    pano('frente', prev, q[0], 0, 1.15, ZW - 0.03, 'concreto', CR);
    caja(q[0], q[1], R - 0.3, R, ZW, ZC, 'ladrillo', BR);
    prev = q[1];
  });
  caja(prev, X1, 0, R, ZW, ZC, 'ladrillo', BR);
  pano('frente', prev, X1, 0, 1.15, ZW - 0.03, 'concreto', CR);
  bB.forEach(q => caja(q[0], q[1], 0, 1.3, ZW, ZC, 'concreto', CR));
  // cream stair strips
  bS.forEach(q => pano('frente', q[0], q[1], 0, R - 0.3, ZC - 0.03, 'liso', CR));

  for (let j = 0; j < N; j++) {
    const y = fy(j);
    ws.forEach((w, i) => vc('frente', w[0], w[1], y + (w[2] ? 0.8 : 1.15), y + 2.25, ZW, tint(i, j), w[2] === 1));
    bB.forEach(b => balcon('frente', b[0], b[1], y, ZW, false));
    if (j > 0) bS.forEach(s => vc('frente', s[0] + 0.35, s[1] - 0.35, y + 0.9, y + 2.1, ZC - 0.04, GLD, false));
  }

  // lobby entrances at the foot of the stair strips
  bS.forEach(s => {
    ventana('frente', s[0] + 0.1, s[1] - 0.1, 0.05, 2.5, ZC - 0.04, {vidrio: GLD, marco: RAIL, nx: 2});
    caja(s[0] - 0.8, s[1] + 0.8, 2.75, 3.0, ZW - 1.6, ZC, 'concreto', WH);
  });

  // back facade
  const nb = 17, sb = (X1 - X0) / nb;
  for (let j = 0; j < N; j++)
    for (let i = 0; i < nb; i++) {
      const a = X0 + (i + 0.5) * sb, h = i % 4 === 2 ? 0.5 : 0.9;
      vc('fondo', a - h, a + h, fy(j) + (h < 0.6 ? 1.15 : 0.8), fy(j) + 2.25, ZB, tint(i, j), false);
    }
  pano('fondo', X0, X1, 0, 1.15, ZB + 0.03, 'concreto', CR);

  // wing roof
  parapeto(X0, X1, ZW, ZB, R, PT - 0.2);
  techo(X0 + 0.35, X1 - 0.35, ZW + 0.35, ZB - 0.35, R + 0.03, 'concreto', 0x8b8882);
  bS.forEach(s => {
    caja(s[0] - 1.6, s[1] + 1.6, R, 38, 25, 30.5, 'ladrillo', BR);
    caja(s[0] - 1.75, s[1] + 1.75, 38, 38.15, 24.85, 30.65, 'concreto', 0x8b8882);
  });
  // raised brick step where the wing meets the right tower
  caja(X1 - 2.6, X1, R, PT + 0.7, ZW + 0.02, ZW + 3, 'ladrillo', BR2);
  caja(X1 - 2.65, X1, PT + 0.7, PT + 0.85, ZW - 0.03, ZW + 3.05, 'liso', DK);
}
