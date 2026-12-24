export const medidas = { ancho: 40.1, fondo: 27.0, alto: 27.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GR = 0x35343a, JG = 0x1b1a1e, PI = 0x9c8d7a, JP = 0x766a5b, VI = 0x6f8b89, MA = 0x17181a;
  const BEI = 0x9a8568, ROOF = 0x6d6b68, OSC = 0x1d1c1f;
  const YB = 4.4, H = 3.35, TOP = 18.7, RY = 18.2, POD = 1.3;

  // --- oblique wall helpers: A -> B runs left to right as seen from outside ---
  function base(A, B){
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.hypot(dx, dz);
    const ux = dx / L, uz = dz / L;
    return { L, p: (t, y, o) => [A[0] + ux * t + uz * o, y, A[1] + uz * t - ux * o] };
  }
  function rect(b, t0, t1, y0, y1, o, mat, col){
    cuad(b.p(t0, y0, o), b.p(t1, y0, o), b.p(t1, y1, o), b.p(t0, y1, o), mat, col);
  }
  function juntas(b, t0, t1, y0, y1, col){
    const n = Math.max(1, Math.round((t1 - t0) / 0.9));
    for (let i = 1; i < n; i++){
      const t = t0 + (t1 - t0) * i / n;
      rect(b, t - 0.015, t + 0.015, y0, y1, 0.02, 'liso', col);
    }
  }
  function hueco(b, c, y0, y1, col){
    const D = -0.2, F = -0.15, g = 0.07;
    const a = c.a, e = c.b;
    const ga = a + (c.wa ? 0.09 : 0), ge = e - (c.wb ? 0.09 : 0);
    // reveals
    cuad(b.p(a, y0, 0), b.p(e, y0, 0), b.p(ge, y0, D), b.p(ga, y0, D), 'liso', col);
    cuad(b.p(a, y1, 0), b.p(e, y1, 0), b.p(ge, y1, D), b.p(ga, y1, D), 'liso', col);
    if (!c.wa) cuad(b.p(a, y0, 0), b.p(a, y1, 0), b.p(a, y1, D), b.p(a, y0, D), 'liso', col);
    if (!c.wb) cuad(b.p(e, y0, 0), b.p(e, y1, 0), b.p(e, y1, D), b.p(e, y0, D), 'liso', col);
    rect(b, ga, ge, y0, y1, D, 'vidrio', VI);
    // frame, transom and side mullions
    rect(b, ga, ge, y0, y0 + g, F, 'metal', MA);
    rect(b, ga, ge, y1 - g, y1, F, 'metal', MA);
    rect(b, ga, ge, y1 - 0.38, y1 - 0.33, F, 'metal', MA);
    rect(b, ga, ga + g, y0, y1, F, 'metal', MA);
    rect(b, ge - g, ge, y0, y1, F, 'metal', MA);
    if (!c.wa) rect(b, ga + 0.4, ga + 0.45, y0, y1, F, 'metal', MA);
    if (!c.wb && e - a > 1.7) rect(b, ge - 0.45, ge - 0.4, y0, y1, F, 'metal', MA);
    if (e - a > 3.5) rect(b, (ga + ge) / 2 - 0.025, (ga + ge) / 2 + 0.025, y0, y1, F, 'metal', MA);
  }
  // wall with real openings; cols: [{a,b,wa,wb,desde}], rows: [[y0,y1]]
  function fachada(A, B, y0, y1, cols, rows, mat, col, jc, cop){
    const b = base(A, B);
    const pilar = (t0, t1) => {
      if (t1 - t0 < 0.01) return;
      rect(b, t0, t1, y0, y1, 0, mat, col);
      juntas(b, t0, t1, y0, y1, jc);
      const ys = rows.length ? rows : [[y0 + 1, y0 + 3.05]];
      for (const r of ys){
        for (const y of [r[0], (r[0] + r[1]) / 2, r[1]])
          rect(b, t0, t1, y - 0.015, y + 0.015, 0.02, 'liso', jc);
      }
    };
    let t = 0;
    for (const c of cols){
      pilar(t, c.a);
      let y = y0;
      for (let i = c.desde || 0; i < rows.length; i++){
        const r = rows[i];
        rect(b, c.a, c.b, y, r[0], 0, mat, col);
        juntas(b, c.a, c.b, y, r[0], jc);
        hueco(b, c, r[0], r[1], col);
        y = r[1];
      }
      rect(b, c.a, c.b, y, y1, 0, mat, col);
      juntas(b, c.a, c.b, y, y1, jc);
      t = c.b;
    }
    pilar(t, b.L);
    if (cop){
      cuad(b.p(0, y1, 0), b.p(b.L, y1, 0), b.p(b.L, y1, -0.3), b.p(0, y1, -0.3), 'liso', col);
      rect(b, 0, b.L, RY, y1, -0.3, 'liso', col);
    }
    return b;
  }
  function columna(cx, cz, r, y0, y1, col){
    const n = 12;
    for (let i = 0; i < n; i++){
      const a = i * 2 * Math.PI / n, c = (i + 1) * 2 * Math.PI / n;
      const x0 = cx + r * Math.cos(a), z0 = cz + r * Math.sin(a);
      const x1 = cx + r * Math.cos(c), z1 = cz + r * Math.sin(c);
      cuad([x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], 'concreto', col);
    }
  }

  const filas = [];
  for (let i = 0; i < 4; i++) filas.push([YB + H * i + 1.0, YB + H * i + 3.05]);

  // ---------- LEFT WING ----------
  fachada([0.1, 2.0], [1.3, 2.0], YB, TOP, [], filas, 'liso', GR, JG, true);
  fachada([1.3, 2.0], [1.3, 1.2], YB, TOP, [], filas, 'liso', GR, JG, false);
  fachada([1.3, 1.2], [14.1, 1.2], YB, TOP,
    [{a: 0.9, b: 5.1}, {a: 9.0, b: 12.8, wb: true}], filas, 'liso', GR, JG, true);
  const obl = fachada([14.1, 1.2], [20.6, 8.8], YB, TOP,
    [{a: 0, b: 1.45, wa: true}, {a: 2.2, b: 3.8}, {a: 4.7, b: 6.2}, {a: 7.3, b: 8.7, desde: 1}],
    filas, 'liso', GR, JG, true);
  // stone edge closing the oblique wall
  rect(obl, 9.62, obl.L, POD, TOP, 0.06, 'concreto', PI);
  cuad(obl.p(9.62, POD, 0.06), obl.p(9.62, TOP, 0.06), obl.p(9.62, TOP, -0.3), obl.p(9.62, POD, -0.3), 'concreto', PI);
  cuad(obl.p(9.62, TOP, 0.06), obl.p(obl.L, TOP, 0.06), obl.p(obl.L, TOP, -0.3), obl.p(9.62, TOP, -0.3), 'concreto', PI);

  // lettering "93B / CRA 14 / 93B-32" on the granite
  const SEG = {'9': 'abcdfg', '3': 'abcdg', 'B': 'abcdefg', 'C': 'adef', 'R': 'abcefg', 'A': 'abcefg',
    '1': 'bc', '4': 'bcfg', '2': 'abdeg', '-': 'g', ' ': ''};
  function letras(txt, t0, y0, w, h, k, paso){
    for (let i = 0; i < txt.length; i++){
      const s = SEG[txt[i]], t = t0 + i * paso, m = y0 + h / 2;
      for (const q of s){
        let r;
        if (q === 'a') r = [t, t + w, y0 + h - k, y0 + h];
        else if (q === 'd') r = [t, t + w, y0, y0 + k];
        else if (q === 'g') r = [t, t + w, m - k / 2, m + k / 2];
        else if (q === 'b') r = [t + w - k, t + w, m, y0 + h];
        else if (q === 'c') r = [t + w - k, t + w, y0, m];
        else if (q === 'e') r = [t, t + k, y0, m];
        else r = [t, t + k, m, y0 + h];
        rect(obl, r[0], r[1], r[2], r[3], 0.04, 'metal', 0xc9c7c2);
      }
    }
  }
  letras('93B', 7.55, 5.95, 0.46, 0.75, 0.09, 0.56);
  letras('CRA 14', 7.55, 5.4, 0.2, 0.32, 0.045, 0.28);
  letras('93B-32', 7.55, 4.92, 0.2, 0.32, 0.045, 0.28);

  // left wing ground floor: recessed stone wall, shutter and ramp
  const zg = 1.9;
  pano('frente', 0.1, 1.3, 0, YB, 2.0, 'concreto', BEI);
  pano('frente', 1.3, 1.7, 0, YB, zg, 'concreto', BEI);
  pano('frente', 1.7, 6.3, 3.9, YB, zg, 'concreto', BEI);
  pano('frente', 6.3, 7.3, 0, YB, zg, 'concreto', BEI);
  pano('frente', 7.3, 10.7, 3.8, YB, zg, 'concreto', BEI);
  pano('frente', 10.7, 13.9, 0, YB, zg, 'concreto', BEI);
  for (const y of [1.1, 2.2, 3.3]) pano('frente', 10.8, 13.9, y, y + 0.025, zg - 0.02, 'liso', 0x75644e);
  // roller shutter
  pano('frente', 1.7, 6.3, 0, 3.9, zg + 0.35, 'metal', 0x18181b);
  for (let i = 1; i < 16; i++) pano('frente', 1.7, 6.3, i * 0.24, i * 0.24 + 0.03, zg + 0.33, 'metal', 0x2d2d31);
  pano('der', zg, zg + 0.35, 0, 3.9, 1.7, 'concreto', BEI);
  pano('izq', zg, zg + 0.35, 0, 3.9, 6.3, 'concreto', BEI);
  cuad([1.7, 3.9, zg], [6.3, 3.9, zg], [6.3, 3.9, zg + 0.35], [1.7, 3.9, zg + 0.35], 'concreto', BEI);
  // open garage bay
  pano('der', zg, 7.5, 0, 3.8, 7.3, 'concreto', 0x7d735f);
  pano('izq', zg, 7.5, 0, 3.8, 10.7, 'concreto', 0x7d735f);
  pano('frente', 7.3, 10.7, 0, 3.8, 7.5, 'concreto', 0x9d9582);
  cuad([7.3, 3.8, zg], [10.7, 3.8, zg], [10.7, 3.8, 7.5], [7.3, 3.8, 7.5], 'concreto', 0xa8a08c);
  inclinado(7.3, 10.7, 0.03, zg, 0.6, 7.5, 'concreto', 0x77736c);
  caja(7.3, 7.42, 0, 3.8, zg - 0.05, zg + 0.1, 'metal', MA);
  caja(10.58, 10.7, 0, 3.8, zg - 0.05, zg + 0.1, 'metal', MA);
  caja(7.3, 10.7, 3.68, 3.8, zg - 0.05, zg + 0.1, 'metal', MA);
  // low wall between the two garage entries
  caja(6.45, 7.15, 0, 1.4, -0.6, zg, 'concreto', 0x85796c);
  // oblique ground wall
  const go = base([13.9, zg], [20.6, 9.73]);
  rect(go, 0, go.L, 0, YB, 0, 'concreto', BEI);
  for (const y of [2.2, 3.3]) rect(go, 0, go.L, y, y + 0.025, 0.02, 'liso', 0x75644e);
  juntas(go, 0, go.L, POD, YB, 0x75644e);
  pano('izq', 8.8, 9.73, 0, YB, 20.6, 'concreto', BEI);
  columna(12.9, 1.75, 0.5, 0, YB, 0x8a775d);

  // ---------- GLASS STAIR PRISM ----------
  for (const s of [[[20.6, 8.8], [22.5, 7.9]], [[22.5, 7.9], [23.6, 9.7]]]){
    const b = base(s[0], s[1]);
    rect(b, 0, b.L, 0, 17.2, 0, 'vidrio', 0x5d7f7b);
    rect(b, 0, b.L, 17.2, TOP, 0, 'liso', GR);
    juntas(b, 0, b.L, 17.2, TOP, JG);
    cuad(b.p(0, TOP, 0), b.p(b.L, TOP, 0), b.p(b.L, TOP, -0.3), b.p(0, TOP, -0.3), 'liso', GR);
    for (let y = POD; y < 17.3; y += 1.675) rect(b, 0, b.L, y, y + 0.05, 0.03, 'metal', 0x2a3232);
    for (const t of [0, b.L / 2 - 0.03, b.L - 0.06]) rect(b, t, t + 0.06, POD, 17.2, 0.03, 'metal', 0x2a3232);
  }

  // ---------- CENTRAL AND RIGHT CURVED WING ----------
  fachada([23.6, 9.7], [26.2, 7.8], YB, TOP, [{a: 0.55, b: 2.75}], filas, 'liso', GR, JG, true);
  fachada([26.2, 7.8], [29.6, 5.3], YB, 7.75, [{a: 0.8, b: 3.2}], [filas[0]], 'liso', GR, JG, false);
  fachada([29.6, 5.3], [33.1, 3.2], YB, 7.75, [{a: 0.4, b: 2.9}], [filas[0]], 'liso', GR, JG, false);
  fachada([33.1, 3.2], [36.7, 1.9], YB, TOP, [{a: 0.35, b: 3.35}], filas, 'liso', GR, JG, true);
  fachada([36.7, 1.9], [39.6, 1.35], YB, TOP, [{a: 0.35, b: 2.65}], filas, 'liso', GR, JG, true);
  fachada([39.6, 1.35], [40.0, 2.6], YB, TOP, [], filas, 'liso', GR, JG, true);
  fachada([40.0, 2.6], [40.0, 5.0], YB, TOP, [], filas, 'liso', GR, JG, true);

  // recessed dark glass ground floor
  const gf = [[23.6, 10.7], [26.2, 8.8], [29.6, 6.3], [33.1, 4.2], [36.7, 2.9], [39.4, 2.4], [40.0, 3.6]];
  pano('izq', 9.7, 10.7, 0, YB, 23.6, 'liso', OSC);
  for (let i = 0; i < gf.length - 1; i++){
    const b = base(gf[i], gf[i + 1]);
    rect(b, 0, b.L, POD, YB, 0, 'vidrio', 0x3c4546);
    rect(b, 0, b.L, 0, POD, 0, 'concreto', 0x5a524b);
    rect(b, 0, b.L, YB - 0.45, YB, 0.04, 'liso', OSC);
    rect(b, 0, b.L, POD, POD + 0.12, 0.04, 'metal', MA);
    const n = Math.max(1, Math.round(b.L / 1.35));
    for (let k = 0; k <= n; k++){
      const t = Math.min(b.L - 0.07, k * b.L / n);
      rect(b, t, t + 0.07, POD, YB, 0.04, 'metal', MA);
    }
    if (i === 2){ // entrance doors with steel pulls
      rect(b, 0.3, 2.7, 3.7, 3.82, 0.07, 'metal', 0x2c2c2e);
      for (const t of [0.3, 1.46, 2.6]) rect(b, t, t + 0.09, POD, 3.8, 0.07, 'metal', 0x2c2c2e);
      for (const t of [1.3, 1.65]) rect(b, t, t + 0.06, 1.8, 3.3, 0.09, 'metal', 0xc4c4c2);
    }
  }
  caja(33.2, 33.7, 0, YB, 3.6, 4.1, 'liso', OSC);
  caja(36.5, 37.0, 0, YB, 2.35, 2.85, 'liso', OSC);

  // soffits of the overhanging granite body
  const linea = [[0.1, 2.0], [1.3, 2.0], [1.3, 1.2], [14.1, 1.2], [20.6, 8.8], [22.5, 7.9], [23.6, 9.7],
    [26.2, 7.8], [29.6, 5.3], [33.1, 3.2], [36.7, 1.9], [39.6, 1.35], [40.0, 2.6]];
  for (let i = 0; i < linea.length - 1; i++){
    const A = linea[i], B = linea[i + 1];
    if (B[0] - A[0] < 0.01) continue;
    cuad([A[0], YB, A[1]], [B[0], YB, B[1]], [B[0], YB, B[1] + 1.6], [A[0], YB, A[1] + 1.6], 'liso', OSC);
  }

  // ---------- PROJECTING STONE BOX ----------
  const BT = 18.8, BB = 7.75;
  const f3 = [filas[1], filas[2], filas[3]];
  fachada([26.3, 1.2], [33.1, 0.0], BB, BT, [{a: 0.75, b: 6.1}], f3, 'concreto', PI, JP, true);
  fachada([26.2, 7.8], [26.3, 1.2], BB, BT, [], f3, 'concreto', PI, JP, true);
  fachada([33.1, 0.0], [33.1, 3.2], BB, BT, [], f3, 'concreto', PI, JP, true);
  for (const s of [[[26.3, 1.2], [33.1, 0.0]], [[26.2, 7.8], [26.3, 1.2]], [[33.1, 0.0], [33.1, 3.2]]]){
    const b = base(s[0], s[1]);
    rect(b, 0, b.L, BB - 0.2, BB, 0, 'metal', OSC);
  }
  cuad([26.3, BB - 0.2, 1.2], [33.1, BB - 0.2, 0.0], [33.1, BB - 0.2, 3.2], [29.6, BB - 0.2, 5.3], 'liso', 0x29282a);
  cuad([26.3, BB - 0.2, 1.2], [29.6, BB - 0.2, 5.3], [27.9, BB - 0.2, 6.55], [26.2, BB - 0.2, 7.8], 'liso', 0x29282a);
  columna(27.1, 2.1, 0.52, POD, BB - 0.2, 0x8d857b);
  columna(27.1, 2.1, 0.535, 4.4, 4.44, 0x5f5952);

  // ---------- SIDES AND BACK ----------
  const ZB = 26.9, LAT = 0x9b9791;
  const izq = base([0.03, ZB], [0.1, 2.0]);
  rect(izq, 0, izq.L, 0, TOP, 0, 'ladrillo', 0x8b7a6c);
  pano('der', 3.6, ZB, 0, YB, 40.0, 'concreto', LAT);
  pano('der', 5.0, ZB, YB, TOP, 40.0, 'ladrillo', LAT);
  for (let i = 0; i < 4; i++) pano('der', 5.0, ZB, YB + i * H, YB + i * H + 0.25, 40.02, 'concreto', 0x85817b);
  pano('fondo', 0.03, 40.0, 0, TOP, ZB, 'concreto', 0x8f8a83);
  for (let i = 0; i < 5; i++){
    const y0 = i === 0 ? 1.2 : filas[i - 1][0], y1 = i === 0 ? 3.3 : filas[i - 1][1];
    for (let k = 0; k < 8; k++){
      const x = 1.6 + k * 4.85;
      ventana('fondo', x, x + 2.9, y0, y1, ZB, {vidrio: VI, marco: MA, nx: 3, ny: 1});
    }
  }

  // ---------- ROOF ----------
  const cub = [[0.1, 2.0], [1.3, 2.0], [1.3, 1.2], [14.1, 1.2], [20.6, 8.8], [22.5, 7.9], [23.6, 9.7],
    [26.2, 7.8], [26.3, 1.2], [33.1, 0.0], [33.1, 3.2], [36.7, 1.9], [39.6, 1.35], [40.0, 2.6]];
  for (let i = 0; i < cub.length - 1; i++){
    const A = cub[i], B = cub[i + 1];
    if (B[0] - A[0] < 0.01) continue;
    cuad([A[0], RY, A[1]], [B[0], RY, B[1]], [B[0], RY, ZB], [A[0], RY, ZB], 'concreto', ROOF);
  }
  caja(0.1, 0.35, RY, TOP, 2.0, ZB, 'concreto', 0x7b7670);
  caja(39.75, 40.0, RY, TOP, 5.0, ZB, 'concreto', LAT);
  caja(0.1, 40.0, RY, TOP, ZB - 0.25, ZB, 'concreto', 0x8f8a83);
  // beige roof volume behind the oblique wall
  const pr = [[15.15, 4.28], [19.7, 9.6], [19.7, 15], [15.15, 15]];
  for (let i = 0; i < 4; i++){
    const A = pr[i], B = pr[(i + 1) % 4];
    cuad([A[0], RY, A[1]], [B[0], RY, B[1]], [B[0], 19.4, B[1]], [A[0], 19.4, A[1]], 'concreto', 0xa39275);
  }
  cuad([pr[0][0], 19.4, pr[0][1]], [pr[1][0], 19.4, pr[1][1]], [pr[2][0], 19.4, pr[2][1]], [pr[3][0], 19.4, pr[3][1]], 'concreto', ROOF);
  // low sloped roof on the left wing
  caja(2.5, 9.5, RY, 19.3, 8, 15, 'concreto', 0x6a665f);
  inclinado(2.4, 9.6, 19.31, 7.9, 19.9, 15, 'metal', 0x4a4a4c);
  pano('fondo', 2.4, 9.6, 19.2, 19.9, 15, 'concreto', 0x6a665f);
  cuad([2.45, 19.25, 7.9], [2.45, 19.25, 15], [2.45, 19.9, 15], [2.45, 19.31, 7.9], 'concreto', 0x6a665f);
  cuad([9.55, 19.25, 7.9], [9.55, 19.25, 15], [9.55, 19.9, 15], [9.55, 19.31, 7.9], 'concreto', 0x6a665f);
  // lift / stair core and plant
  caja(21.5, 27.5, RY, 20.0, 17, 22, 'concreto', 0x7c7770);
  caja(31, 33.2, RY, 19.3, 16, 18, 'metal', 0x9a9c9c);
  caja(34.2, 36.4, RY, 19.3, 16, 18, 'metal', 0x9a9c9c);

  // telecom lattice mast
  const mx = 24.2, mz = 15.5, r = 0.35, MT = 26.6, ACE = 0x73777b;
  caja(mx - 0.7, mx + 0.7, RY, RY + 0.25, mz - 0.7, mz + 0.7, 'concreto', 0x77736d);
  for (const sx of [-1, 1]) for (const sz of [-1, 1])
    caja(mx + sx * r - 0.04, mx + sx * r + 0.04, RY, MT, mz + sz * r - 0.04, mz + sz * r + 0.04, 'metal', ACE);
  for (let i = 0; i < 10; i++){
    const y = RY + 0.3 + i * 0.8, y2 = y + 0.8, s = i % 2 ? 1 : -1;
    for (const sz of [-1, 1]){
      const z = mz + sz * r;
      pano('frente', mx - r, mx + r, y, y + 0.05, z, 'metal', ACE);
      cuad([mx - s * r, y, z], [mx - s * r, y + 0.06, z], [mx + s * r, y2 + 0.06, z], [mx + s * r, y2, z], 'metal', ACE);
      const x = mx + sz * r;
      cuad([x, y, mz - s * r], [x, y + 0.06, mz - s * r], [x, y2 + 0.06, mz + s * r], [x, y2, mz + s * r], 'metal', ACE);
    }
  }
  caja(mx - 0.04, mx + 0.04, MT - 0.8, 27.6, mz - 0.04, mz + 0.04, 'metal', ACE);
  for (const y of [24.4, 25.9]){
    caja(mx - 1.1, mx + 1.1, y, y + 0.07, mz - r - 0.05, mz - r + 0.03, 'metal', ACE);
    caja(mx - 1.1, mx + 1.1, y, y + 0.07, mz + r - 0.03, mz + r + 0.05, 'metal', ACE);
    caja(mx - 0.05, mx + 0.05, y, y + 0.07, mz - r, mz + r, 'metal', ACE);
  }
  for (const dx of [-1.1, -0.55, 0.55, 1.1]) for (const dz of [-1, 1])
    caja(mx + dx - 0.12, mx + dx + 0.12, 24.2, 26.2, mz + dz * r - 0.1, mz + dz * r + 0.1, 'liso', 0xb4b8ba);

  // ---------- RAISED ENTRANCE PLINTH ----------
  const MUR = 0x877b70, VER = 0x4d6a30;
  caja(22.5, 33.1, 0, POD, 1.0, 10.9, 'concreto', 0x6b5f58);
  caja(12.0, 22.5, 0, POD, -1.0, 9.6, 'concreto', MUR);
  caja(33.1, 40.0, 0, POD, -1.0, 4.0, 'concreto', MUR);
  caja(12.25, 22.25, POD, 1.6, -0.75, 1.2, 'liso', VER);
  caja(33.4, 39.8, POD, 1.6, -0.75, 1.2, 'liso', VER);
  for (let i = 0; i < 8; i++)
    caja(22.5, 33.1, i * 0.1625, (i + 1) * 0.1625, -1.4 + 0.3 * i, 1.0, 'concreto', i % 2 ? 0x5e4e47 : 0x67564e);
  // stair handrail
  caja(28.0, 28.06, 0, 1.05, -1.35, -1.29, 'metal', 0xb9bbbb);
  caja(28.0, 28.06, 1.2, 2.3, 1.0, 1.06, 'metal', 0xb9bbbb);
  cuad([28.03, 0.97, -1.35], [28.03, 1.05, -1.35], [28.03, 2.3, 1.06], [28.03, 2.22, 1.06], 'metal', 0xb9bbbb);
  inclinado(28.0, 28.06, 1.05, -1.35, 2.3, 1.06, 'metal', 0xb9bbbb);
}
