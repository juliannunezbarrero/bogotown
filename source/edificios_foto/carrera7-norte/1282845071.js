export const medidas = { ancho: 33.4, fondo: 67.8, alto: 18.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa96b4b, TERRA = 0xb57a59, LINEA = 0x94614a, NEGRO = 0x2b2d32, COL = 0x303238;
  const VID = 0x5d666e, VID2 = 0x434b52, MARCO = 0x1d1e21, CREMA = 0xc9c4b8, ROOF = 0x7d7a74, LETRA = 0xdcdcda;
  const G = 3.9, R = 16.8, T = 17.3;          // soffit, roof slab, parapet top
  const SILL = 5.3, PITCH = 2.9, VH = 1.45;   // window rows

  // ---------- helpers for oblique walls ----------
  const frame = (ax, az, bx, bz) => {
    const L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L;
    return { L, P: (s, y, d) => [ax + ux * s + uz * d, y, az + uz * s - ux * d] };
  };
  const q = (F, s0, s1, y0, y1, d, m, c) =>
    cuad(F.P(s0, y0, d), F.P(s1, y0, d), F.P(s1, y1, d), F.P(s0, y1, d), m, c);
  const obox = (F, s0, s1, y0, y1, d0, d1, m, c) => {
    const P = F.P;
    q(F, s0, s1, y0, y1, d1, m, c);
    q(F, s0, s1, y0, y1, d0, m, c);
    cuad(P(s0, y1, d0), P(s1, y1, d0), P(s1, y1, d1), P(s0, y1, d1), m, c);
    cuad(P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1), m, c);
    cuad(P(s0, y0, d0), P(s0, y0, d1), P(s0, y1, d1), P(s0, y1, d0), m, c);
    cuad(P(s1, y0, d0), P(s1, y0, d1), P(s1, y1, d1), P(s1, y1, d0), m, c);
  };
  // strip of glass with panes at the given cuts
  const tira = (F, cuts, y0, y1, marco) => {
    const a = cuts[0], b = cuts[cuts.length - 1];
    q(F, a, b, y0, y1, 0.02, 'liso', marco);
    for (let i = 0; i < cuts.length - 1; i++) {
      const w = cuts[i + 1] - cuts[i];
      q(F, cuts[i] + 0.04, cuts[i + 1] - 0.04, y0 + 0.07, y1 - 0.06, 0.05, 'vidrio', w < 0.8 ? VID2 : VID);
    }
    for (let i = 0; i < cuts.length; i++) {
      const c = Math.min(b - 0.04, Math.max(a + 0.04, cuts[i]));
      q(F, c - 0.04, c + 0.04, y0, y1, 0.09, 'metal', marco);
    }
    q(F, a, b, y0, y0 + 0.08, 0.1, 'metal', marco);
    q(F, a, b, y1 - 0.07, y1, 0.1, 'metal', marco);
  };
  const O8 = [.25,0, 0,.25, 0,.75, .25,1, .75,1, 1,.75, 1,.25, .75,0, .25,0];
  const FONT = {
    A: [[0,0, .5,1, 1,0], [.2,.35, .8,.35]],
    B: [[0,0, 0,1, .8,1, .95,.76, .75,.52, 1,.27, .85,0, 0,0], [0,.52, .75,.52]],
    C: [[1,.78, .75,1, .25,1, 0,.75, 0,.25, .25,0, .75,0, 1,.22]],
    D: [[0,0, 0,1, .65,1, 1,.7, 1,.3, .65,0, 0,0]],
    E: [[1,1, 0,1, 0,0, 1,0], [0,.5, .8,.5]],
    F: [[1,1, 0,1, 0,0], [0,.5, .8,.5]],
    I: [[.5,0, .5,1]],
    L: [[0,1, 0,0, 1,0]],
    M: [[0,0, 0,1, .5,.35, 1,1, 1,0]],
    N: [[0,0, 0,1, 1,0, 1,1]],
    O: [O8], '0': [O8],
    R: [[0,0, 0,1, .8,1, 1,.75, .8,.5, 0,.5], [.5,.5, 1,0]],
    S: [[1,.82, .75,1, .2,1, 0,.78, .2,.55, .8,.45, 1,.22, .8,0, .2,0, 0,.18]],
    T: [[0,1, 1,1], [.5,1, .5,0]],
    U: [[0,1, 0,.25, .25,0, .75,0, 1,.25, 1,1]],
    V: [[0,1, .5,0, 1,1]],
    Z: [[0,1, 1,1, 0,0, 1,0]],
    '1': [[.2,.75, .55,1, .55,0]],
    '4': [[.75,0, .75,1, 0,.3, 1,.3]],
    '5': [[1,1, .1,1, 0,.55, .7,.6, 1,.3, .7,0, 0,.05]],
    '9': [[1,.55, .3,.45, 0,.72, .3,1, .8,1, 1,.75, 1,.3, .6,0, .1,0]],
    '-': [[.1,.5, .9,.5]],
    '.': [[.4,0, .4,.12]],
    '*': [[.32,.72, .2,1, 0,.8, .06,.35, .25,.2, .45,.7, .55,.2, .72,.6, .78,.15, 1,1]]
  };
  const texto = (F, str, s, y, w, h, paso, th, d, col) => {
    let x = s;
    for (let k = 0; k < str.length; k++) {
      const g = FONT[str[k]];
      if (g) for (const l of g) for (let i = 0; i + 3 < l.length; i += 2) {
        const ax = x + l[i] * w, ay = y + l[i + 1] * h, bx = x + l[i + 2] * w, by = y + l[i + 3] * h;
        const n = Math.hypot(bx - ax, by - ay), dx = (bx - ax) / n * th / 2, dy = (by - ay) / n * th / 2;
        const x0 = ax - dx * 0.6, y0 = ay - dy * 0.6, x1 = bx + dx * 0.6, y1 = by + dy * 0.6;
        cuad(F.P(x0 - dy, y0 + dx, d), F.P(x0 + dy, y0 - dx, d), F.P(x1 + dy, y1 - dx, d), F.P(x1 - dy, y1 + dx, d), 'liso', col);
      }
      x += paso;
    }
  };

  const F = frame(0, 6.5, 28.5, 0.954);         // main facade
  const C = frame(28.5, 0.954, 33.2, 5.4);      // chamfered corner
  const D = frame(33.2, 5.4, 32.5, 66.95);      // side street
  const G1 = frame(0, 9.15, 27, 3.9);           // recessed shopfronts
  const G2 = frame(27, 3.9, 30.2, 7);

  // ---------- massing ----------
  caja(0.04, 32.45, G, R, 6.5, 23.6, 'liso', TERRA);
  caja(0.04, 30.2, 0, G, 9.2, 23.6, 'liso', TERRA);
  caja(3.85, 32.45, 0, R, 23.6, 30.25, 'liso', TERRA);
  caja(0.04, 7.85, 0, R, 30.25, 50.5, 'liso', TERRA);
  caja(7.85, 13.25, 0, R, 30.25, 35.25, 'liso', TERRA);
  caja(13.25, 32.45, 0, R, 30.25, 51.75, 'liso', TERRA);
  caja(8, 32.45, 0, R, 51.75, 66.95, 'liso', TERRA);
  caja(30.2, 32.95, 0, G, 23.5, 23.8, 'ladrillo', BRICK);

  // brick skins
  q(F, 0, F.L, G, T, 0, 'ladrillo', BRICK);
  q(C, 0, C.L, G, T, 0, 'ladrillo', BRICK);
  q(D, 0, D.L, G, T, 0, 'ladrillo', BRICK);
  q(D, 18.2, D.L, 0, G, 0, 'ladrillo', BRICK);
  cuad([32.45, 0, 66.95], [32.5, 0, 66.95], [32.5, T, 66.95], [32.45, T, 66.95], 'ladrillo', BRICK);

  // roof and soffits
  cuad([0, R, 6.5], [28.5, R, 0.954], [33.2, R, 5.4], [33.18, R, 6.5], 'concreto', ROOF);
  cuad([32.45, R, 6.5], [33.18, R, 6.5], [32.5, R, 66.95], [32.45, R, 66.95], 'concreto', ROOF);
  techo(0.3, 32.45, 6.5, 23.35, R + 0.02, 'concreto', ROOF);
  techo(4.1, 32.45, 23.35, 30.25, R + 0.02, 'concreto', ROOF);
  techo(0.3, 7.85, 30.5, 50.25, R + 0.02, 'concreto', ROOF);
  techo(7.85, 13.25, 30.25, 35.25, R + 0.02, 'concreto', ROOF);
  techo(13.25, 32.45, 30.25, 51.75, R + 0.02, 'concreto', ROOF);
  techo(8.25, 32.45, 51.75, 66.7, R + 0.02, 'concreto', ROOF);
  cuad([0, G, 6.5], [28.5, G, 0.954], [33.2, G, 5.4], [33.18, G, 6.5], 'liso', CREMA);
  cuad([0.04, G, 6.5], [33.18, G, 6.5], [33.15, G, 9.2], [0.04, G, 9.2], 'liso', CREMA);
  cuad([30.2, G, 9.2], [33.15, G, 9.2], [32.98, G, 23.8], [30.2, G, 23.8], 'liso', CREMA);

  // parapets
  for (const f of [F, C, D]) {
    obox(f, 0, f.L, R, T, -0.25, 0, 'ladrillo', BRICK);
    obox(f, 0, f.L, T, T + 0.07, -0.28, 0.05, 'metal', 0x4a4038);
  }
  const pret = (x0, x1, z0, z1, h) => {
    caja(x0, x1, R, h, z0, z1, 'liso', TERRA);
    caja(x0, x1, h, h + 0.05, z0, z1, 'metal', 0x4a4038);
  };
  pret(0.04, 0.3, 6.55, 18, T);
  pret(0.04, 0.3, 18, 23.6, 17.02);
  pret(0.3, 3.85, 23.35, 23.6, 17.02);
  pret(3.85, 4.1, 23.35, 30.25, 17.02);
  pret(0.04, 3.85, 30.25, 30.5, T);
  pret(0.04, 0.3, 30.5, 41, T);
  pret(0.04, 0.3, 41, 50.5, 17.02);
  pret(0.3, 7.85, 50.25, 50.5, 17.02);
  pret(7.6, 7.85, 35.25, 50.25, 17.02);
  pret(7.85, 13.25, 35, 35.25, 17.02);
  pret(13.25, 13.5, 35.25, 51.75, 17.02);
  pret(8, 8.25, 51.75, 66.95, 17.02);
  pret(8.25, 32.45, 66.7, 66.95, 17.02);
  // lift overrun, set back out of sight from the street
  caja(17, 21.5, R, 18.7, 25, 30, 'liso', TERRA);
  caja(16.9, 21.6, 18.7, 18.8, 24.9, 30.1, 'concreto', ROOF);

  // ---------- main facade: ribbon windows and black bands ----------
  const W0 = 1.6, W1 = F.L - 1.7, nar = 0.43;
  const big = (W1 - W0 - 18 * nar) / 7;
  const cuts = [W0];
  for (let i = 0; i < 7; i++) {
    cuts.push(cuts[cuts.length - 1] + big);
    if (i < 6) for (let j = 0; j < 3; j++) cuts.push(cuts[cuts.length - 1] + nar);
  }
  const cutsC = [0.12, 1.55, 3.0, 4.45];
  const cutsD = [3.2];
  for (let i = 0; i < 4; i++) {
    cutsD.push(cutsD[cutsD.length - 1] + 2.5);
    if (i < 3) for (let j = 0; j < 3; j++) cutsD.push(cutsD[cutsD.length - 1] + nar);
  }
  const D1 = cutsD[cutsD.length - 1];
  for (let r = 0; r < 4; r++) {
    const y0 = SILL + r * PITCH, y1 = y0 + VH;
    tira(F, cuts, y0, y1, MARCO);
    tira(C, cutsC, y0, y1, MARCO);
    tira(D, cutsD, y0, y1, MARCO);
    for (let i = 0; i < 9; i++) {
      const s = 20.5 + i * 4.4;
      tira(D, [s, s + 1.2, s + 2.4], y0, y1, MARCO);
    }
    if (r < 3) {
      const b0 = y1, b1 = y0 + PITCH;
      // dark glazed returns behind the band ends
      q(F, W0, W1, b0, b1, 0.03, 'liso', MARCO);
      obox(F, W0 + 0.15, W1 - 0.4, b0, b1, 0, 0.5, 'liso', NEGRO);
      obox(F, W0 + 0.12, W1 - 0.37, b1 - 0.07, b1, 0, 0.54, 'metal', 0x202226);
      q(C, 0.12, 4.45, b0, b1, 0.03, 'liso', MARCO);
      obox(C, 0.12, 5.0, b0, b1, 0, 0.5, 'liso', NEGRO);
      for (let k = 0; k < 3; k++)
        obox(C, 1 + k * 1.5, 1.1 + k * 1.5, b1 - 0.4, b1 - 0.3, 0.5, 0.58, 'metal', 0x18191b);
      obox(D, 3.2, D1, b0, b1, 0, 0.1, 'liso', NEGRO);
    }
  }

  // signs on the brick
  texto(F, '*', 5.7, 15.95, 1.35, 1.0, 1, 0.17, 0.06, LETRA);
  texto(F, 'CENTRO MEDICO DE LA SABANA', 7.9, 16.02, 0.4, 0.72, 0.56, 0.13, 0.06, LETRA);
  texto(C, '*', 0.45, 15.95, 1.0, 0.75, 1, 0.13, 0.06, LETRA);
  texto(C, 'CENTRO MEDICO', 1.75, 16.5, 0.2, 0.4, 0.28, 0.075, 0.06, LETRA);
  texto(C, 'DE LA SABANA', 1.75, 15.88, 0.2, 0.4, 0.28, 0.075, 0.06, LETRA);
  texto(F, '119-14', 14.3, 4.45, 0.15, 0.34, 0.22, 0.055, 0.05, 0x1c1c1e);

  // ---------- arcade columns ----------
  for (let i = 0; i < 8; i++) {
    const s = 0.05 + i * (F.L - 1.2) / 7;
    obox(F, s, s + (i === 7 ? 1.1 : 0.95), 0, G, -0.8, -0.04, 'liso', COL);
  }
  obox(C, C.L - 1.0, C.L - 0.1, 0, G, -0.75, -0.04, 'liso', COL);
  for (const z of [9.6, 14, 18.4]) caja(32.2, 32.95, 0, G, z, z + 0.8, 'liso', COL);

  // ---------- shopfronts ----------
  q(G1, 0, G1.L, 0, G, 0, 'liso', CREMA);
  q(G2, 0, G2.L, 0, G, 0, 'liso', CREMA);
  pano('der', 7, 9.2, 0, G, 30.2, 'liso', CREMA);
  const local = (f, a, b, n, zoc) => {
    obox(f, a, b, 0, 0.14, 0, 0.14, 'liso', 0xd8d5cc);
    obox(f, a, b, 0.14, zoc, 0, 0.1, 'liso', 0x232428);
    const c = [];
    for (let i = 0; i <= n; i++) c.push(a + (b - a) * i / n);
    tira(f, c, zoc, 2.8, MARCO);
  };
  const letrero = (f, a, b, t, x, w, h, paso) => {
    obox(f, a, b, 3.0, 3.72, 0, 0.14, 'liso', 0x17181a);
    if (t) texto(f, t, x, 3.36 - h / 2, w, h, paso, h * 0.17, 0.17, 0xeeeeea);
  };
  local(G1, 0.5, 4.3, 3, 0.45);
  letrero(G1, 0.5, 4.3, 'FUTURO', 1.3, 0.24, 0.38, 0.36);
  local(G1, 4.6, 5.6, 1, 0.16);
  local(G1, 5.6, 8.5, 3, 0.5);
  letrero(G1, 4.9, 8.2, 'L.105', 5.7, 0.27, 0.42, 0.38);
  local(G1, 8.9, 12.2, 3, 0.45);
  letrero(G1, 9.1, 12.0, '', 0, 0, 0, 0);
  // main entrance with glass doors
  obox(G1, 12.5, 16.3, 2.85, G - 0.05, 0, 0.3, 'liso', 0x242529);
  obox(G1, 12.5, 12.75, 0, 2.85, 0, 0.3, 'liso', 0x242529);
  obox(G1, 16.05, 16.3, 0, 2.85, 0, 0.3, 'liso', 0x242529);
  tira(G1, [12.75, 13.55, 14.4, 15.25, 16.05], 0.02, 2.85, MARCO);
  texto(G1, 'CENTRO MEDICO', 12.95, 3.42, 0.14, 0.22, 0.225, 0.04, 0.33, 0xeeeeea);
  texto(G1, 'DE LA SABANA', 13.05, 3.05, 0.14, 0.22, 0.225, 0.04, 0.33, 0xeeeeea);
  local(G1, 16.6, 19.3, 2, 0.45);
  letrero(G1, 16.7, 19.2, '', 0, 0, 0, 0);
  local(G1, 19.7, 22.9, 3, 0.55);
  local(G1, 22.9, 24.1, 1, 0.16);
  local(G1, 24.1, 27.2, 4, 0.55);
  letrero(G1, 19.9, 27.0, 'CRUZ VERDE', 20.6, 0.3, 0.46, 0.44);
  // posters and pharmacy cross
  q(G1, 20.1, 21.0, 1.3, 2.5, 0.12, 'liso', 0x2f78a8);
  q(G1, 21.4, 22.4, 1.3, 2.5, 0.12, 'liso', 0x2f78a8);
  texto(G1, '30', 21.6, 1.6, 0.22, 0.4, 0.33, 0.07, 0.14, 0xffffff);
  q(G1, 3.2, 3.8, 1.3, 2.2, 0.12, 'liso', 0x3b4f86);
  q(G1, 25.7, 26.3, 3.3, 3.45, 0.17, 'liso', 0xeeeeea);
  q(G1, 25.93, 26.07, 3.08, 3.67, 0.18, 'liso', 0xeeeeea);
  // corner pharmacy front
  local(G2, 0.2, 1.5, 1, 0.16);
  local(G2, 1.5, 4.25, 2, 0.5);
  letrero(G2, 0.2, 4.25, 'CRUZ VERDE', 0.75, 0.2, 0.34, 0.3);
  q(G2, 2.0, 2.7, 1.1, 2.1, 0.12, 'liso', 0xb8325a);
  // side arcade
  for (let i = 0; i < 4; i++) {
    const z = 7.5 + i * 4;
    ventana('der', z, z + 3.3, 0.45, 2.8, 30.2, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    caja(30.2, 30.32, 3.0, 3.7, z, z + 3.3, 'liso', 0x17181a);
  }
  // side street ground floor further back
  for (let i = 0; i < 8; i++) {
    const s = 21 + i * 4.9;
    tira(D, [s, s + 1.5, s + 3], 0.9, 2.8, MARCO);
  }

  // ---------- left party wall: joints and vents ----------
  for (const y of [6.7, 7.0, 9.6, 9.9, 12.5, 12.8, 15.5]) {
    pano('izq', 6.6, 23.6, y, y + 0.035, 0.02, 'liso', LINEA);
    if (y !== 6.7 && y !== 9.6 && y !== 12.5) pano('izq', 30.3, 50.4, y, y + 0.035, 0.02, 'liso', LINEA);
  }
  for (const z of [12.6, 12.95, 18.4, 18.75]) pano('izq', z, z + 0.03, G, R, 0.02, 'liso', LINEA);
  for (const y of [9.0, 9.5, 10.1]) pano('izq', 13.3, 13.55, y, y + 0.28, 0.02, 'liso', 0x80553f);
  for (const z of [44, 45.2]) pano('izq', z, z + 0.3, 8.4, 8.65, 0.02, 'liso', 0x5a4034);

  // ---------- rear-left wing: windows facing the street over the car park ----------
  for (let r = 0; r < 4; r++) {
    const y0 = SILL + r * PITCH, y1 = y0 + VH;
    ventana('frente', 0.2, 3.5, y0, y1, 30.25, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    caja(0.2, 3.6, y0 - VH, y0, 30.05, 30.25, 'liso', NEGRO);
    ventana('izq', 24.2, 25, y0 + 0.1, y1 - 0.1, 3.85, { vidrio: VID2, marco: MARCO });
    ventana('izq', 28.4, 29.4, y0 + 0.1, y1 - 0.1, 3.85, { vidrio: VID2, marco: MARCO });
  }
  ventana('frente', 0.2, 3.5, 1.2, 2.8, 30.25, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });

  // ---------- back and light court ----------
  for (let r = -1; r < 4; r++) {
    const y0 = r < 0 ? 1.2 : SILL + r * PITCH, y1 = y0 + VH;
    for (let i = 0; i < 6; i++) {
      const x = 9.4 + i * 3.8;
      ventana('fondo', x, x + 2.6, y0, y1, 66.95, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    }
    for (let i = 0; i < 3; i++) {
      const z = 37 + i * 4.4;
      ventana('izq', z, z + 2.6, y0, y1, 13.25, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
      ventana('der', z, z + 2.6, y0, y1, 7.85, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
    }
    ventana('fondo', 1.5, 6.3, y0, y1, 50.5, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
    ventana('fondo', 9, 12, y0, y1, 35.25, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  }
}
