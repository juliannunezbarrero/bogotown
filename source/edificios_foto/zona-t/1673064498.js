export const medidas = { ancho: 10, fondo: 25.8, alto: 12.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CONC = 0xa3a59f, CONC2 = 0x8d918c, MET = 0xa9b8b4, MET2 = 0x7f8d8b;
  const LED = 0xffeeb0, DARK = 0x2b3030;
  const T = 2.05;       // upper facade plane, set back behind the glass vestibule
  const ROOF = 11.3, TOP = 12.6, BOX = 3.6;

  // ---------- main volumes ----------
  caja(0, 10, 0, ROOF, T, 18.75, 'concreto', CONC);
  caja(6.75, 9.98, 0, 7.1, 18.75, 25.5, 'concreto', CONC2);
  techo(0.2, 9.8, T + 0.1, 18.6, ROOF + 0.02, 'concreto', 0x7d807c);
  techo(6.9, 9.8, 18.8, 25.3, 7.12, 'concreto', 0x7d807c);

  // parapets
  caja(0, 0.18, ROOF, 11.9, 5, 18.75, 'concreto', CONC);
  caja(9.82, 10, ROOF, 11.9, 5, 18.75, 'concreto', CONC);
  caja(0.18, 9.82, ROOF, 11.9, 18.57, 18.75, 'concreto', CONC);
  caja(6.75, 6.91, 7.1, 7.5, 18.75, 25.5, 'concreto', CONC2);
  caja(9.82, 9.98, 7.1, 7.5, 18.75, 25.5, 'concreto', CONC2);
  caja(6.91, 9.82, 7.1, 7.5, 25.34, 25.5, 'concreto', CONC2);

  // rooftop: stair head, skylight, equipment
  caja(6.2, 9.2, ROOF, 12.7, 12.5, 16.5, 'liso', 0xb4b7b2);
  ventana('frente', 6.7, 8.7, 11.6, 12.4, 12.5, {vidrio: 0x6d8083, marco: MET2, nx: 2});
  caja(1.6, 4.6, ROOF, 11.65, 7, 11, 'metal', MET2);
  techo(1.75, 4.45, 7.15, 10.85, 11.67, 'vidrio', 0x8fa9ab);
  caja(1.4, 2.6, ROOF, 12.2, 14, 15.2, 'metal', 0x9a9e9d);

  // ---------- glass curtain wall ----------
  const X0 = 0.12, X1 = 9.76, N = 7, W = (X1 - X0) / N;
  const ys = [BOX, 5.35, 7.1, 8.9, 10.7, TOP];
  const tint = [
    [0x71827f, 0x4d5d5c, 0x465554, 0x414f4f, 0x455352, 0x5c6b69, 0x8b9995],
    [0x74867f, 0x4a5a5a, 0x3f4d4e, 0x3b494b, 0x3f4d4e, 0x586866, 0x8d9b97],
    [0x7a8b88, 0x566766, 0x4c5c5c, 0x475657, 0x4d5d5d, 0x647472, 0x8f9d99],
    [0x8a9c9a, 0x748886, 0x6f8381, 0x71858a, 0x72868a, 0x7d908f, 0x97a5a2],
    [0xa3b7bb, 0x9db2b7, 0x9bb1b7, 0x9db3b9, 0x9fb4b9, 0xa3b7bb, 0xa9bbbd]
  ];
  for (let j = 0; j < 5; j++) {
    for (let i = 0; i < N; i++) {
      pano('frente', X0 + i * W, X0 + (i + 1) * W, ys[j], ys[j + 1], T - 0.02, 'vidrio', tint[j][i]);
    }
  }
  // back of the glass crown and its side returns
  pano('fondo', 0.05, 9.95, ROOF, TOP, T + 0.04, 'vidrio', 0x9db2b7);
  for (const x of [0.05, 9.95]) {
    cuad([x, ROOF, T], [x, ROOF, 5], [x, TOP, 5], [x, TOP, T], 'vidrio', 0x9db2b7);
    caja(x - 0.04, x + 0.04, TOP - 0.06, TOP, T, 5, 'metal', MET);
    caja(x - 0.04, x + 0.04, ROOF, TOP, 4.92, 5, 'metal', MET);
    caja(x - 0.04, x + 0.04, ROOF, TOP, 3.5, 3.56, 'metal', MET);
  }
  // vertical fins
  for (let i = 0; i <= N; i++) {
    const x = X0 + i * W;
    caja(x - 0.03, x + 0.03, BOX, TOP, T - 0.17, T + 0.04, 'metal', MET);
  }
  // transoms
  for (let j = 0; j < ys.length; j++) {
    const y = j === 5 ? TOP - 0.06 : ys[j];
    caja(0.05, 9.8, y - 0.025, y + 0.035, T - 0.09, T + 0.03, 'metal', MET);
  }
  // grey edge frame, right and left
  caja(9.79, 10, 0, TOP, T - 0.2, T + 0.1, 'metal', 0x8b9190);
  caja(0, 0.1, 0, TOP, T - 0.14, T + 0.1, 'metal', 0x9aa3a1);

  // ---------- BROKEN CHAINS: extruded letters ----------
  const LC = 0xdcdbe6, H = 0.66, LW = 0.44, S = 0.15, LY = 7.42, ZF = T - 0.34;
  const bar = (x, a, b, c, d) => caja(x + a, x + b, LY + c, LY + d, ZF, T - 0.01, 'liso', LC);
  const diag = (x, a, ya, b, yb) => {
    const z = ZF - 0.005;
    cuad([x + a, LY + ya, z], [x + a + S, LY + ya, z], [x + b + S, LY + yb, z], [x + b, LY + yb, z], 'liso', LC);
  };
  const M0 = H / 2 - 0.06, M1 = H / 2 + 0.06, R = LW - S, U = H - 0.13;
  const L = {
    B: x => { bar(x, 0, S, 0, H); bar(x, S, R, 0, 0.13); bar(x, S, R, M0, M1); bar(x, S, R, U, H); bar(x, R, LW, 0.04, M0 + 0.03); bar(x, R, LW, M1 - 0.03, H - 0.04); },
    R: x => { bar(x, 0, S, 0, H); bar(x, S, R, M0, M1); bar(x, S, R, U, H); bar(x, R, LW, M0 + 0.03, H - 0.04); bar(x, R, LW, 0, M0 - 0.02); },
    O: x => { bar(x, 0, S, 0.04, H - 0.04); bar(x, R, LW, 0.04, H - 0.04); bar(x, 0.05, LW - 0.05, 0, 0.13); bar(x, 0.05, LW - 0.05, U, H); },
    K: x => { bar(x, 0, S, 0, H); bar(x, S, S + 0.08, M0, M1); diag(x, 0.1, H / 2, R + 0.02, H); diag(x, 0.1, H / 2, R + 0.02, 0); },
    E: x => { bar(x, 0, S, 0, H); bar(x, S, LW - 0.04, 0, 0.13); bar(x, S, LW - 0.08, M0, M1); bar(x, S, LW - 0.04, U, H); },
    N: x => { bar(x, 0, S, 0, H); bar(x, R, LW, 0, H); diag(x, 0, H, R, 0); },
    C: x => { bar(x, 0, S, 0.04, H - 0.04); bar(x, 0.05, LW - 0.05, 0, 0.13); bar(x, 0.05, LW - 0.05, U, H); bar(x, R, LW, 0.04, 0.24); bar(x, R, LW, H - 0.24, H - 0.04); },
    H: x => { bar(x, 0, S, 0, H); bar(x, R, LW, 0, H); bar(x, S, R, M0, M1); },
    A: x => { bar(x, 0, S, 0, H - 0.05); bar(x, R, LW, 0, H - 0.05); bar(x, 0.05, LW - 0.05, U, H); bar(x, S, R, 0.16, 0.27); },
    I: x => { bar(x, 0, S, 0, H); },
    S: x => { bar(x, 0, LW - 0.04, 0, 0.13); bar(x, 0.04, LW - 0.04, M0, M1); bar(x, 0.04, LW, U, H); bar(x, 0, S, M0 + 0.03, H - 0.04); bar(x, R, LW, 0.04, M1 - 0.03); }
  };
  let lx = 2.0;
  for (const ch of 'BROKEN CHAINS') {
    if (ch === ' ') { lx += 0.26; continue; }
    L[ch](lx);
    lx += (ch === 'I' ? S : LW) + 0.065;
  }
  // support rail behind the letters
  caja(1.95, lx, LY + 0.02, LY + 0.07, T - 0.12, T, 'metal', MET2);

  // ---------- glass vestibule on the ground floor ----------
  const F = 0.2;
  // plinth and threshold
  caja(0.05, 6.2, 0, 0.14, F - 0.04, T, 'concreto', 0x9b9d98);
  caja(6.2, 9.95, 0, 0.05, F - 0.04, T, 'liso', DARK);
  // left display volume
  caja(0.08, 6.1, 0.14, BOX - 0.1, F + 0.05, T, 'vidrio', 0x5f7472);
  const bays = [0.1, 1.1, 2.45, 3.8, 5.15, 6.1];
  for (let i = 0; i < 5; i++) {
    pano('frente', bays[i], bays[i + 1], 0.14, BOX - 0.1, F + 0.03, 'vidrio', i === 0 || i === 4 ? 0x82989a : 0x647977);
  }
  for (const x of bays) caja(x - 0.025, x + 0.025, 0.1, BOX, F - 0.05, F + 0.06, 'metal', MET);
  for (const y of [0.42, 3.12]) caja(0.08, 6.12, y, y + 0.045, F - 0.02, F + 0.06, 'metal', MET);

  // framed showcase with its light strip
  const a = 1.25, b = 5.0, y0 = 0.55, y1 = 3.0;
  pano('frente', a, b, y0, y1, F + 0.01, 'vidrio', 0x4b5653);
  caja(a, b, y1 - 0.12, y1, F - 0.03, F + 0.06, 'liso', 0x6d6a60);
  caja(a, b, y0, y0 + 0.12, F - 0.03, F + 0.06, 'liso', 0x8a877c);
  caja(a, a + 0.12, y0, y1, F - 0.03, F + 0.06, 'liso', 0x6d6a60);
  caja(b - 0.3, b, y0, y1, F - 0.03, F + 0.06, 'liso', 0x77746a);
  caja(b - 0.35, b - 0.3, y0 + 0.12, y1 - 0.12, F - 0.04, F + 0.06, 'liso', LED);

  // glazed roof of the vestibule
  caja(0.05, 9.95, BOX - 0.12, BOX - 0.02, F - 0.06, T, 'vidrio', 0x93aaa7);
  caja(0.03, 9.97, BOX - 0.14, BOX + 0.02, F - 0.09, F + 0.01, 'metal', MET);
  for (let i = 0; i <= N; i++) {
    const x = X0 + i * W;
    caja(x - 0.025, x + 0.025, BOX - 0.04, BOX + 0.02, F, T, 'metal', MET);
  }
  caja(0.05, 9.95, BOX - 0.04, BOX + 0.02, 1.1, 1.16, 'metal', MET);

  // illuminated post where the entrance begins
  caja(6.1, 6.2, 0, BOX, F - 0.06, F + 0.12, 'metal', MET);
  caja(6.2, 6.26, 0.05, BOX - 0.12, F - 0.03, F + 0.09, 'liso', LED);

  // oblique, recessed entrance glazing
  const ex0 = 6.25, ez0 = 0.3, ex1 = 9.85, ez1 = 1.6, M = 6;
  for (let i = 0; i < M; i++) {
    const t0 = i / M, t1 = (i + 1) / M;
    const xa = ex0 + (ex1 - ex0) * t0, xb = ex0 + (ex1 - ex0) * t1;
    const za = ez0 + (ez1 - ez0) * t0, zb = ez0 + (ez1 - ez0) * t1;
    const door = i === 2 || i === 3;
    cuad([xa, 0.04, za], [xb, 0.04, zb], [xb, BOX - 0.1, zb], [xa, BOX - 0.1, za], 'vidrio', door ? 0x52686a : (i % 2 ? 0x7b9391 : 0x6c8482));
    caja(xa - 0.03, xa + 0.03, 0.03, BOX - 0.1, za - 0.09, za + 0.04, 'metal', MET);
    const rungs = door ? [0.08, 2.5] : [0.08, 0.85, 1.65, 2.5, 3.1];
    for (const y of rungs) {
      cuad([xa, y, za - 0.03], [xb, y, zb - 0.03], [xb, y + 0.06, zb - 0.03], [xa, y + 0.06, za - 0.03], 'metal', MET);
    }
    if (door) {
      const hx = i === 2 ? xb - 0.12 : xa + 0.12;
      const hz = ez0 + (ez1 - ez0) * (hx - ex0) / (ex1 - ex0);
      caja(hx - 0.02, hx + 0.02, 0.85, 1.75, hz - 0.08, hz + 0.02, 'metal', 0xd0d5d3);
    }
  }
  // light line under the entrance canopy
  caja(6.3, 9.85, BOX - 0.17, BOX - 0.12, F + 0.02, F + 0.08, 'liso', LED);

  // right and left glazed ends of the vestibule
  for (const x of [0.06, 9.92]) {
    cuad([x, 0.05, F], [x, 0.05, T], [x, BOX - 0.1, T], [x, BOX - 0.1, F], 'vidrio', 0x86a09d);
    for (const z of [F, 0.8, 1.4]) caja(x - 0.03, x + 0.03, 0, BOX - 0.1, z - 0.03, z + 0.03, 'metal', MET);
    for (const y of [0.85, 1.65, 2.5]) caja(x - 0.025, x + 0.025, y, y + 0.05, F, T, 'metal', MET);
  }

  // ---------- party walls: slab and panel joints ----------
  for (const y of [3.6, 7.1, 10.7]) {
    pano('izq', T + 0.1, 18.7, y - 0.04, y + 0.04, -0.0 + 0.0, 'liso', 0x858883);
    pano('der', T + 0.1, 18.7, y - 0.04, y + 0.04, 10, 'liso', 0x858883);
  }

  // ---------- back ----------
  const glassB = {vidrio: 0x5f7376, marco: MET2, nx: 2};
  for (const y of [4.5, 8.1]) {
    rejilla(0.5, 6.3, y, y + 1.8, 3, 1, (p, q, r, s) => {
      ventana('fondo', p, q, r, s, 18.75, glassB);
    }, {margenX: 0.2, margenY: 0});
  }
  ventana('fondo', 7.2, 9.5, 8.3, 9.9, 18.75, glassB);
  ventana('fondo', 0.8, 3.4, 0.1, 2.6, 18.75, {vidrio: 0x5f7376, marco: MET2, nx: 3});
  ventana('fondo', 4.2, 5.8, 1.0, 2.6, 18.75, glassB);
  ventana('fondo', 7.3, 9.4, 4.4, 6.1, 25.5, glassB);
  ventana('fondo', 7.3, 8.3, 0.1, 2.4, 25.5, {vidrio: 0x59696b, marco: MET2});
  ventana('izq', 20.2, 22.0, 4.5, 6.0, 6.75, glassB);
  ventana('izq', 22.8, 24.6, 4.5, 6.0, 6.75, glassB);
  ventana('izq', 20.2, 22.0, 1.0, 2.6, 6.75, glassB);
}
