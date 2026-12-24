export const medidas = { ancho: 25, fondo: 19.6, alto: 16.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa8967f, CONC = 0xbdb5a3, CONC2 = 0xa39a88, BROWN = 0x6b5342, PLASTER = 0x927868;
  const FRAME = 0x4f4a43, SLAT = 0x98907f, DARK = 0x3a3632, BLIND = 0xc3cacc, GLASS = 0x66737b;
  const GREEN = 0x4c6632, GREEN2 = 0x38502a, WHITE = 0xd6d2c6;
  const W = 0.25, R = 1.3;          // window plane and recessed plane
  const FL = [4.2, 7.15, 10.1], H = 2.95, ROOF = 13.05;

  // ---------- main volumes ----------
  caja(0.1, 24.9, 0, ROOF, R, 19.4, 'liso', PLASTER);
  caja(0, 25, 0, 0.08, -1.4, R, 'concreto', 0xa58d78);
  // brick end piers wrapping the corners
  caja(0, 1.2, 0, 14.2, 0, 2.4, 'ladrillo', BRICK);
  caja(23.8, 25, 0, 14.2, 0, 2.4, 'ladrillo', BRICK);

  // ---------- helpers ----------
  function slats(a0, a1, y0, y1) {
    caja(a0, a1, y0, y1, W + 0.1, R, 'liso', DARK);
    const n = 5, s = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const x = a0 + s * (i + 0.5);
      caja(x - 0.05, x + 0.05, y0, y1, -0.02, W + 0.12, 'metal', SLAT);
    }
  }
  function win(a0, a1, y0, y1, col, nx) {
    caja(a0, a1, y0, y1, W, R, 'liso', CONC2);
    const b = y0 + 0.2, t = y1 - 0.12, m = b + 0.68;
    ventana('frente', a0 + 0.05, a1 - 0.05, m, t, W, {vidrio: col, marco: FRAME, nx: nx, ny: 1});
    ventana('frente', a0 + 0.05, a1 - 0.05, b, m, W, {vidrio: GLASS, marco: FRAME, nx: nx, ny: 1});
  }
  function leaves(a0, a1, y0, y1, z, n, k) {
    for (let i = 0; i < n; i++) {
      const u = ((i * 37 + k * 13) % 17) / 17;
      const w = 0.2 + ((i * 7 + k) % 4) * 0.05;
      const x = a0 + u * Math.max(0, a1 - a0 - w);
      const y = y0 + (y1 - y0 - 0.4) * i / n;
      caja(x, Math.min(a1, x + w), y, y + 0.3 + (i % 3) * 0.05, z - 0.06 - (i % 3) * 0.04, z + 0.05, 'liso', i % 2 ? GREEN : GREEN2);
    }
  }
  function pier(a0, a1, y0, y1, k, green) {
    caja(a0, a1, y0, y1, 0.1, R, 'liso', BROWN);
    if (green) {
      caja(a0 - 0.35, a1 + 0.35, y0 - 0.2, y0 + 0.16, -0.5, 0.12, 'concreto', WHITE);
      caja(a0 - 0.25, a1 + 0.25, y0 + 0.14, y0 + 0.36, -0.4, 0.1, 'liso', GREEN);
      leaves(a0 - 0.05, a1 + 0.05, y0 + 0.3, y1 - 0.1, 0.1, 9, k);
    }
  }
  function balcony(a0, a1, y0, y1, col) {
    ventana('frente', a0 + 0.05, a1 - 0.05, y0 + 0.05, y1 - 0.12, R, {vidrio: col, marco: FRAME, nx: 3, ny: 1});
    baranda('frente', a0, a1, y0, 0.08, {alto: 0.95, color: 0x77756f, vidrio: 0x9caeb4});
  }

  // ---------- upper floors: every floor has its own rhythm ----------
  // w = blinds window, g = clear window, s = slats, p = pier, v = planted pier, b = recessed balcony
  const floors = [
    [['s',1.2,2.3],['w',2.3,4.7],['p',4.7,5.6],['b',5.6,9.7],['v',9.7,10.3],['w',10.3,12.4],['s',12.4,13.3],
     ['w',13.3,15.3],['v',15.3,15.8],['b',15.8,18.8],['v',18.8,19.2],['b',19.2,21.1],['s',21.1,22],['w',22,23.8]],
    [['w',1.2,4.8],['p',4.8,5.5],['g',5.5,8.6],['s',8.6,9.6],['w',9.6,12.3],['v',12.3,12.8],['w',12.8,15],
     ['s',15,15.9],['b',15.9,18.2],['s',18.2,19.1],['b',19.1,21],['v',21,21.4],['w',21.4,23.8]],
    [['w',1.2,3.6],['s',3.6,4.5],['w',4.5,6.2],['p',6.2,6.5],['w',6.5,10],['v',10,10.5],['w',10.5,12.7],
     ['s',12.7,13.5],['g',13.5,15.4],['v',15.4,15.9],['b',15.9,18.8],['v',18.8,19.2],['w',19.2,21.2],
     ['s',21.2,22.1],['w',22.1,23.8]]
  ];
  floors.forEach((segs, f) => {
    const y0 = FL[f], y1 = FL[f] + H - 0.35;
    segs.forEach((s, i) => {
      const t = s[0], a = s[1], b = s[2];
      if (t === 'w') win(a, b, y0, y1, BLIND, b - a > 1.9 ? 2 : 1);
      else if (t === 'g') win(a, b, y0, y1, GLASS, 2);
      else if (t === 's') slats(a, b, y0, y1);
      else if (t === 'b') balcony(a, b, y0, y1, b - a > 2.5 ? GLASS : 0x9ba6aa);
      else pier(a, b, y0, y1, i + f * 5, t === 'v');
    });
  });
  // double concrete bands at each slab
  [4.2, 7.15, 10.1, ROOF].forEach(y => {
    caja(1.2, 23.8, y - 0.16, y, -0.2, R, 'concreto', CONC);
    caja(1.2, 23.8, y - 0.35, y - 0.16, -0.06, R, 'concreto', CONC2);
  });

  // ---------- ground floor ----------
  const G1 = 3.85;
  function gwin(a, b, garage) {
    caja(a, b, 0, G1, W, R, 'liso', CONC2);
    ventana('frente', a + 0.05, b - 0.05, 2.55, 3.75, W, {vidrio: BLIND, marco: FRAME, nx: 1, ny: 1});
    ventana('frente', a + 0.05, b - 0.05, 1.95, 2.55, W, {vidrio: GLASS, marco: FRAME, nx: 1, ny: 1});
    if (garage) pano('frente', a, b, 0.08, 1.8, W - 0.02, 'metal', DARK);
    else ventana('frente', a + 0.05, b - 0.05, 0.95, 1.6, W, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  }
  gwin(1.2, 3.2, false);
  caja(3.2, 4.4, 0, G1, 0.12, R, 'liso', BROWN);
  gwin(4.4, 6, false);
  slats(6, 7, 0, G1);
  gwin(7, 9, false);
  caja(9, 10.3, 0, G1, 0.12, R, 'liso', BROWN);
  leaves(9.2, 10, 0.3, G1, 0.12, 14, 3);
  gwin(10.3, 12, true);
  caja(12, 12.5, 0, G1, 0.12, R, 'liso', BROWN);
  gwin(12.5, 14, true);
  // ivy-covered piers either side of the entrance
  [[14, 15.1], [17.9, 19.2]].forEach((q, k) => {
    caja(q[0], q[1], 0, G1, 0.1, R, 'liso', BROWN);
    caja(q[0] + 0.12, q[1] - 0.12, 0.08, G1, 0, 0.12, 'liso', GREEN2);
    leaves(q[0], q[1], 0.1, G1, 0.02, 26, k + 2);
  });
  // recessed entrance with tall slatted screen
  pano('frente', 15.1, 17.9, 0.08, G1, R - 0.02, 'liso', DARK);
  ventana('frente', 15.2, 16.8, 0.1, 3.6, R - 0.03, {vidrio: 0x4b555a, marco: FRAME, nx: 2, ny: 2});
  ventana('frente', 16.9, 17.8, 0.1, 2.5, R - 0.03, {vidrio: 0x59646a, marco: 0x6d553f, nx: 1, ny: 1});
  ventana('frente', 16.9, 17.8, 2.6, 3.6, R - 0.03, {vidrio: 0x4b555a, marco: FRAME});
  for (let i = 0; i < 9; i++) {
    const x = 15.15 + i * 0.21;
    caja(x, x + 0.08, 0, G1, 0.02, 0.18, 'metal', SLAT);
  }
  caja(17.45, 17.9, 1.6, 2, 0.02, 0.12, 'liso', 0xd9b93c);
  caja(19.2, 19.6, 0, G1, 0.12, R, 'liso', BROWN);
  gwin(19.6, 21, false);
  slats(21, 21.9, 0, G1);
  gwin(21.9, 23.8, false);

  // ---------- front fence, hedge, garage gate ----------
  function fence(a0, a1) {
    caja(a0, a1, 0, 0.42, -1.42, -0.55, 'concreto', 0x9b8068);
    caja(a0 + 0.05, a1 - 0.05, 0.42, 1.55, -1.1, -0.6, 'liso', GREEN2);
    const n = Math.round((a1 - a0) / 0.36);
    for (let i = 0; i <= n; i++) {
      const x = a0 + 0.04 + (a1 - a0 - 0.08) * i / n;
      caja(x - 0.035, x + 0.035, 0.4, 1.85, -1.32, -1.24, 'metal', 0xc5bfa9);
    }
    caja(a0, a1, 1.42, 1.48, -1.27, -1.22, 'metal', 0xc5bfa9);
    for (let i = 0; i < n; i++) {
      const x = a0 + 0.1 + (a1 - a0 - 0.5) * i / n;
      caja(x, x + 0.3, 1.45, 1.6 + (i * 5 % 4) * 0.05, -1.14, -0.65, 'liso', i % 2 ? GREEN : GREEN2);
    }
  }
  fence(0, 9.2);
  fence(18.6, 25);
  caja(9.2, 9.35, 0, 2, -1.35, -1.15, 'metal', 0x5d5a55);
  caja(13.75, 13.9, 0, 2, -1.35, -1.15, 'metal', 0x5d5a55);
  for (let i = 0; i < 27; i++) {
    const x = 9.42 + i * 0.16;
    caja(x, x + 0.07, 0.08, 1.95, -1.3, -1.22, 'metal', 0x77726a);
  }
  [0.15, 1, 1.85].forEach(y => caja(9.3, 13.8, y, y + 0.08, -1.24, -1.18, 'metal', 0x5d5a55));
  caja(11.35, 11.75, 1.2, 1.55, -1.33, -1.29, 'liso', 0xe4e2da);
  // entrance planter
  caja(14, 15.3, 0, 0.5, -1.4, -0.4, 'concreto', 0xa07f64);
  caja(14.1, 15.2, 0.5, 0.85, -1.3, -0.5, 'liso', GREEN);
  caja(14.35, 14.9, 0.85, 1.1, -1.15, -0.65, 'liso', 0x71823c);

  // ---------- side party walls ----------
  [[0, 0.12], [24.88, 25]].forEach(s => {
    [6.4, 10.6, 14.9, 19.1].forEach(z => caja(s[0], s[1], 0, 14, z, z + 0.3, 'concreto', 0x806b5e));
    [4, 6.95, 9.9, 12.85].forEach(y => caja(s[0] + 0.02, s[1] - 0.02, y, y + 0.2, 2.4, 19.4, 'concreto', 0x836e61));
  });

  // ---------- back facade ----------
  for (let f = 0; f < 4; f++) {
    const y0 = f === 0 ? 0.9 : FL[f - 1] + 0.75;
    const y1 = f === 0 ? 3.3 : FL[f - 1] + 2.45;
    rejilla(1, 24, y0, y1, 7, 1, (a0, a1, b0, b1, i) => {
      ventana('fondo', a0, a1, b0, b1, 19.4, {vidrio: (i + f) % 3 ? BLIND : GLASS, marco: FRAME, nx: 2, ny: 1});
    }, {margenX: 0.45, margenY: 0});
    const yb = f < 3 ? FL[f] : ROOF;
    caja(0.1, 24.9, yb - 0.3, yb, 19.3, 19.55, 'concreto', CONC2);
  }

  // ---------- roof ----------
  techo(0.1, 24.9, R, 19.4, ROOF + 0.02, 'concreto', 0x99928a);
  caja(1.2, 23.8, ROOF, 14.2, 0.05, 0.35, 'ladrillo', BRICK);
  caja(1.2, 23.8, ROOF, ROOF + 0.05, 0.3, R, 'concreto', 0x99928a);
  caja(0, 25, 14.2, 14.28, 0, 0.42, 'concreto', CONC2);
  caja(0.1, 0.35, ROOF, 14, 2.4, 19.4, 'liso', PLASTER);
  caja(24.65, 24.9, ROOF, 14, 2.4, 19.4, 'liso', PLASTER);
  caja(0.1, 24.9, ROOF, 14, 19.15, 19.4, 'liso', PLASTER);
  // brick stair / chimney tower
  caja(19.9, 22.2, ROOF, 16.1, 2.6, 5.4, 'ladrillo', BRICK);
  caja(19.82, 22.28, 16.1, 16.2, 2.52, 5.48, 'concreto', CONC2);
  pano('fondo', 20.5, 21.4, ROOF + 0.05, 15.15, 5.42, 'metal', 0x5b5852);
  // roof garden visible above the parapet
  caja(3, 19.6, ROOF, 13.6, 2.2, 3.2, 'concreto', CONC2);
  for (let i = 0; i < 22; i++) {
    const x = 3.1 + i * 0.74, h = 14.55 + ((i * 7) % 5) * 0.11;
    caja(x, x + 0.7, 13.6, h, 2.3 + (i % 2) * 0.1, 3.05, 'liso', i % 2 ? 0x34482c : GREEN2);
    caja(x + 0.15, x + 0.5, h, h + 0.2, 2.5, 2.9, 'liso', 0x34482c);
  }
  // roof services
  caja(8, 11, ROOF, 14.3, 11, 13.5, 'liso', 0xa7a196);
  rejilla(4, 18, 0, 1, 3, 1, (a0, a1) => {
    caja(a0 + 1, a0 + 2.4, ROOF, ROOF + 0.35, 7, 8.4, 'metal', 0x8c8c88);
    techo(a0 + 1.1, a0 + 2.3, 7.1, 8.3, ROOF + 0.37, 'vidrio', 0x8197a0);
  });
}
