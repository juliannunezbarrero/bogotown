export const medidas = { ancho: 9.7, fondo: 12.8, alto: 13.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xb8a48e, PIEDRA2 = 0xa8957f, ZOCALO = 0x85756e, BLANCO = 0xe6e6e0, MARCO = 0xd6d8d6;
  const VID = 0x5f7f9f, VIDOSC = 0x2c3640, OLIVA = 0x8a8048, OLIVA2 = 0x716a38, AZUL = 0x2478cf, LOSA = 0x8f8477;
  const U = [0.98802, 0.15438], N = [0.15438, -0.98802];
  const R = 1.1, CX = 1.1, CZ = 1.286;
  const Y1 = 2.8, YM = 5.65, YT = 8.4;

  // ---------- local frames for each facade ----------
  const cara = (ux, uz, nx, nz) => {
    const P = (s, d, y) => [ux * s + nx * d, y, uz * s + nz * d];
    const pan = (s0, s1, y0, y1, d, m, c) => cuad(P(s0, d, y0), P(s1, d, y0), P(s1, d, y1), P(s0, d, y1), m, c);
    const box = (s0, s1, y0, y1, d0, d1, m, c) => {
      pan(s0, s1, y0, y1, d1, m, c);
      cuad(P(s0, d0, y0), P(s0, d1, y0), P(s0, d1, y1), P(s0, d0, y1), m, c);
      cuad(P(s1, d0, y0), P(s1, d1, y0), P(s1, d1, y1), P(s1, d0, y1), m, c);
      cuad(P(s0, d0, y1), P(s1, d0, y1), P(s1, d1, y1), P(s0, d1, y1), m, c);
      cuad(P(s0, d0, y0), P(s1, d0, y0), P(s1, d1, y0), P(s0, d1, y0), m, c);
    };
    // cuts: mullion positions including both ends; yt: transom height (0 = none)
    const vent = (cuts, y0, y1, yt, d, vid, mar) => {
      const a = cuts[0], b = cuts[cuts.length - 1], g = 0.06;
      pan(a, b, y0, y1, d + 0.02, 'vidrio', vid);
      box(a, b, y0, y0 + g, d, d + 0.07, 'metal', mar);
      box(a, b, y1 - g, y1, d, d + 0.07, 'metal', mar);
      if (yt) box(a, b, yt - 0.03, yt + 0.03, d, d + 0.06, 'metal', mar);
      cuts.forEach((s, i) => {
        const s0 = i === 0 ? s : (i === cuts.length - 1 ? s - g : s - g / 2);
        box(s0, s0 + g, y0, y1, d, d + 0.065, 'metal', mar);
      });
    };
    return { P, pan, box, vent };
  };
  const F = cara(U[0], U[1], N[0], N[1]);
  const L = cara(0, 1, -1, 0);

  // ---------- outline with rounded corner, inset e ----------
  const NA = 8;
  const ring = (e) => {
    const pts = [[e, 12.25]];
    for (let i = 0; i <= NA; i++) {
      const a = (180 + 98.88 * i / NA) * Math.PI / 180;
      pts.push([CX + (R - e) * Math.cos(a), CZ + (R - e) * Math.sin(a)]);
    }
    pts.push([U[0] * 9.7 - N[0] * e, U[1] * 9.7 - N[1] * e]);
    return pts;
  };
  const banda = (e, y0, y1, m, c) => {
    const r = ring(e);
    for (let i = 0; i < r.length - 1; i++) {
      const a = r[i], b = r[i + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
    }
  };
  const anillo = (e0, e1, y, m, c) => {
    const r = ring(e0), q = ring(e1);
    for (let i = 0; i < r.length - 1; i++)
      cuad([r[i][0], y, r[i][1]], [r[i + 1][0], y, r[i + 1][1]], [q[i + 1][0], y, q[i + 1][1]], [q[i][0], y, q[i][1]], m, c);
  };
  const piso = (e, y, m, c) => {
    const r = ring(e);
    for (let i = 1; i < r.length - 1; i++) {
      const a = r[i], b = r[i + 1];
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [b[0], y, 4], [a[0], y, 4], m, c);
    }
    const re = (x0, x1, z0, z1) => cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, c);
    re(e, 9.6, 4, 10.5);
    re(e, 4.2, 10.5, 12.25);
    re(6.2, 9.65, 10.5, 12.6);
  };

  // ---------- ground floor, recessed ----------
  const GI = 0.65, sG = 0.759;
  F.pan(sG, 9.7, 0, Y1, -GI, 'ladrillo', ZOCALO);
  L.pan(0.76, 12.25, 0, Y1, -GI, 'ladrillo', ZOCALO);
  caja(1.0, 9.4, 0, Y1, 3.0, 10.4, 'concreto', 0x807870);

  // ---------- upper floors ----------
  banda(0.25, Y1, YM, 'ladrillo', PIEDRA);
  banda(0.12, YM, YT, 'ladrillo', PIEDRA);
  anillo(0.12, 0.25, YM, 'concreto', LOSA);
  piso(0.25, Y1, 'liso', 0xa39b90);
  banda(0, YT - 0.14, YT + 0.06, 'concreto', LOSA);
  anillo(0, 0.12, YT - 0.14, 'concreto', LOSA);
  piso(0, YT + 0.06, 'concreto', 0x9a8f84);

  // ---------- party wall and back ----------
  const yb = YT + 0.06;
  cuad([9.55, 0, 1.75], [9.65, 0, 12.7], [9.65, yb, 12.7], [9.55, yb, 1.75], 'ladrillo', 0xa07a62);
  const atras = [[9.65, 12.7], [6.2, 12.55], [6.2, 10.5], [4.2, 10.45], [4.2, 12.3]];
  for (let i = 0; i < atras.length - 1; i++) {
    const a = atras[i], b = atras[i + 1];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], yb + 0.9, b[1]], [a[0], yb + 0.9, a[1]], 'ladrillo', 0xa58871);
  }
  cuad([4.2, 0, 12.3], [0.65, 0, 12.25], [0.65, yb, 12.25], [4.2, yb, 12.3], 'ladrillo', 0xa58871);
  cuad([0.65, Y1, 12.25], [0.12, Y1, 12.25], [0.12, yb, 12.25], [0.65, yb, 12.25], 'ladrillo', 0xa58871);
  [3.95, 6.75].forEach(y => {
    ventana('fondo', 1.2, 3.0, y, y + 1.3, 12.29, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('fondo', 4.6, 5.8, y, y + 1.2, 10.5, { vidrio: VID, marco: MARCO, nx: 2 });
  });

  // ---------- windows, main facade ----------
  const d2 = -0.25, d3 = -0.12;
  F.vent([1.0, 1.45, 2.6, 3.1], 6.7, 8.1, 7.15, d3, VID, MARCO);
  F.vent([3.65, 4.05, 4.45], 7.62, 8.08, 0, d3, VID, MARCO);
  F.vent([4.8, 5.38, 6.35, 6.9], 6.7, 8.1, 7.15, d3, VID, MARCO);
  F.vent([7.3, 7.85, 8.8, 9.35], 6.7, 8.1, 7.15, d3, VID, MARCO);
  F.vent([1.0, 1.5, 2.5, 3.1], 4.0, 5.5, 4.5, d2, VID, MARCO);
  F.vent([3.4, 3.9, 4.4], 4.87, 5.48, 0, d2, VIDOSC, MARCO);
  F.vent([4.8, 5.4, 6.4, 7.0], 4.0, 5.5, 4.5, d2, VID, MARCO);
  F.box(7.0, 7.12, 4.0, 5.5, d2, d2 + 0.08, 'metal', MARCO);
  F.vent([7.12, 7.7, 8.75, 9.35], 4.0, 5.5, 4.5, d2, VID, MARCO);
  // sills
  [[1.0, 3.1], [4.8, 6.9], [7.3, 9.35]].forEach(v => F.box(v[0] - 0.05, v[1] + 0.05, 6.63, 6.7, d3, d3 + 0.09, 'concreto', PIEDRA2));
  [[1.0, 3.1], [4.8, 9.35]].forEach(v => F.box(v[0] - 0.05, v[1] + 0.05, 3.93, 4.0, d2, d2 + 0.09, 'concreto', PIEDRA2));

  // ---------- windows, left facade ----------
  L.vent([1.4, 2.0, 3.2, 3.8], 6.7, 8.1, 7.15, d3, VID, MARCO);
  L.vent([4.8, 5.4, 6.5], 6.7, 8.1, 7.15, d3, VID, MARCO);
  L.vent([7.5, 8.05], 7.5, 8.08, 0, d3, VIDOSC, MARCO);
  L.vent([8.8, 9.4, 10.8, 11.45], 6.7, 8.1, 7.15, d3, VID, MARCO);
  L.vent([1.6, 2.4, 3.3, 4.2, 5.0], 4.0, 5.5, 4.5, d2, VID, MARCO);
  L.vent([5.7, 6.3, 6.9], 4.0, 5.5, 4.5, d2, VID, MARCO);
  L.vent([7.5, 8.1], 4.87, 5.48, 0, d2, VIDOSC, MARCO);
  L.vent([8.8, 9.4, 10.8, 11.45], 4.0, 5.5, 4.5, d2, VID, MARCO);
  // ground floor of the side
  const rejaL = (a, b) => {
    L.vent([a, (a + b) / 2, b], 1.25, 2.5, 0, -GI, VIDOSC, 0xb0a78c);
    for (let s = a + 0.15; s < b - 0.05; s += 0.15) L.box(s, s + 0.02, 1.25, 2.5, -GI, -GI + 0.1, 'metal', 0xb8b09a);
  };
  rejaL(1.7, 4.7);
  rejaL(8.4, 11.2);
  L.box(5.9, 6.9, 0, 2.3, -GI, -GI + 0.06, 'metal', OLIVA);

  // ---------- main street ground floor ----------
  const dg = -GI;
  const porton = (a, b, n) => {
    F.box(a, b, 0.05, 2.55, dg, dg + 0.05, 'metal', OLIVA);
    F.box(a - 0.07, a, 0, 2.62, dg, dg + 0.1, 'metal', 0xa39a62);
    F.box(b, b + 0.07, 0, 2.62, dg, dg + 0.1, 'metal', 0xa39a62);
    F.box(a, b, 2.55, 2.62, dg, dg + 0.1, 'metal', 0xa39a62);
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const s0 = a + i * w, c = s0 + w / 2, h = w / 2 - 0.1;
      if (i) F.box(s0 - 0.03, s0 + 0.03, 0.05, 2.55, dg, dg + 0.085, 'metal', OLIVA2);
      F.pan(c - h, c + h, 1.35, 2.4, dg + 0.06, 'vidrio', 0x34352f);
      F.box(c - h, c + h, 1.29, 1.35, dg, dg + 0.08, 'metal', 0xa39a62);
      // fan-shaped ironwork
      for (let k = -3; k <= 3; k++) {
        const t = c + k * h / 3.2, q = c + k * 0.02;
        cuad(F.P(q - 0.008, dg + 0.07, 2.38), F.P(q + 0.008, dg + 0.07, 2.38), F.P(t + 0.008, dg + 0.07, 1.36), F.P(t - 0.008, dg + 0.07, 1.36), 'metal', 0xb5ae84);
      }
      for (let k = 1; k < 5; k++) {
        const s = s0 + w * k / 5;
        F.pan(s - 0.012, s + 0.012, 0.15, 1.22, dg + 0.058, 'metal', OLIVA2);
      }
    }
  };
  porton(1.15, 3.7, 3);
  porton(7.55, 9.45, 2);
  // glazed shopfront behind a grille
  const ga = 4.35, gb = 7.1;
  F.pan(ga, gb, 0.2, 2.6, dg + 0.015, 'vidrio', 0x252a2c);
  F.box(ga - 0.08, gb + 0.08, 0, 0.2, dg, dg + 0.12, 'concreto', 0xa9a196);
  F.box(ga - 0.08, ga, 0.2, 2.68, dg, dg + 0.12, 'metal', 0xaaa27c);
  F.box(gb, gb + 0.08, 0.2, 2.68, dg, dg + 0.12, 'metal', 0xaaa27c);
  F.box(ga, gb, 2.6, 2.68, dg, dg + 0.12, 'metal', 0xaaa27c);
  for (let i = 1; i < 21; i++) {
    const s = ga + (gb - ga) * i / 21;
    F.box(s - 0.01, s + 0.01, 0.2, 2.6, dg + 0.05, dg + 0.075, 'metal', 0xc4bda4);
  }
  [0.45, 1.4, 2.3].forEach(y => F.box(ga, gb, y, y + 0.035, dg + 0.04, dg + 0.08, 'metal', 0xc4bda4));
  F.pan(6.2, 6.45, 1.65, 1.92, dg + 0.085, 'liso', 0xeeeeee);
  F.pan(6.2, 6.45, 1.8, 1.92, dg + 0.09, 'liso', 0x2858a8);
  F.box(4.4, 4.7, 2.69, 2.79, dg, dg + 0.03, 'liso', 0x30332f);
  // slanted bracket by the end of the sign
  cuad(F.P(3.75, dg, 2.45), F.P(4.2, dg, 2.45), F.P(4.2, d2, Y1), F.P(3.75, d2, Y1), 'liso', 0xc9c6bd);

  // ---------- sign ----------
  const ds = -0.02;
  F.box(0.65, 5.25, 2.76, 3.78, d2, ds, 'liso', 0xe9e9e7);
  const G = {
    D: [[0,0,0,1],[0,1,.65,1],[.65,1,1,.7],[1,.7,1,.3],[1,.3,.65,0],[.65,0,0,0]],
    I: [[.5,0,.5,1]],
    S: [[1,1,0,1],[0,1,0,.5],[0,.5,1,.5],[1,.5,1,0],[1,0,0,0]],
    E: [[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],
    N: [[0,0,0,1],[0,1,1,0],[1,0,1,1]],
    'Ñ': [[0,0,0,1],[0,1,1,0],[1,0,1,1],[.2,1.25,.8,1.25]],
    O: [[0,0,0,1],[0,1,1,1],[1,1,1,0],[1,0,0,0]],
    Y: [[0,1,.5,.5],[1,1,.5,.5],[.5,.5,.5,0]],
    C: [[1,1,0,1],[0,1,0,0],[0,0,1,0]],
    A: [[0,0,.5,1],[.5,1,1,0],[.2,.4,.8,.4]],
    '3': [[0,1,1,1],[1,1,1,0],[1,0,0,0],[.2,.5,1,.5]],
    '0': [[0,0,0,1],[0,1,1,1],[1,1,1,0],[1,0,0,0]],
    '5': [[1,1,0,1],[0,1,0,.5],[0,.5,1,.5],[1,.5,1,0],[1,0,0,0]],
    '7': [[0,1,1,1],[1,1,.4,0]],
    '4': [[0,1,0,.45],[0,.45,1,.45],[.8,1,.8,0]]
  };
  const texto = (t, s0, y0, w, h, paso, g, col) => {
    for (let i = 0; i < t.length; i++) {
      const gl = G[t[i]];
      if (!gl) continue;
      const o = s0 + i * paso;
      gl.forEach(k => {
        const x0 = o + k[0] * w, a0 = y0 + k[1] * h, x1 = o + k[2] * w, a1 = y0 + k[3] * h;
        const l = Math.hypot(x1 - x0, a1 - a0), tx = (x1 - x0) / l * g / 2, ty = (a1 - a0) / l * g / 2;
        const d = ds + 0.012;
        cuad(F.P(x0 - tx - ty, d, a0 - ty + tx), F.P(x1 + tx - ty, d, a1 + ty + tx), F.P(x1 + tx + ty, d, a1 + ty - tx), F.P(x0 - tx + ty, d, a0 - ty - tx), 'liso', col);
      });
    }
  };
  texto('DISEÑOS Y COCINAS', 1.25, 3.36, 0.15, 0.22, 0.225, 0.045, 0xc3c4c5);
  texto('305 707 4530', 2.65, 3.1, 0.042, 0.11, 0.066, 0.016, 0x26282c);
  F.pan(1.2, 2.5, 3.13, 3.17, ds + 0.01, 'liso', 0xd3d4d5);
  F.pan(3.55, 4.8, 3.13, 3.17, ds + 0.01, 'liso', 0xd3d4d5);
  F.pan(1.5, 4.6, 2.9, 2.94, ds + 0.01, 'liso', 0xc6c7c9);

  // ---------- terrace railing ----------
  const yR = YT + 0.06, yRt = 9.4;
  const er = 0.16, rr = ring(er);
  for (let i = 0; i < rr.length - 1; i++) {
    const a = rr[i], b = rr[i + 1];
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), px = -dz / l * 0.025, pz = dx / l * 0.025;
    [[yRt - 0.05, yRt], [yR + 0.08, yR + 0.12]].forEach(h => {
      [-1, 1].forEach(k => cuad([a[0] + k * px, h[0], a[1] + k * pz], [b[0] + k * px, h[0], b[1] + k * pz], [b[0] + k * px, h[1], b[1] + k * pz], [a[0] + k * px, h[1], a[1] + k * pz], 'metal', BLANCO));
      cuad([a[0] - px, h[1], a[1] - pz], [b[0] - px, h[1], b[1] - pz], [b[0] + px, h[1], b[1] + pz], [a[0] + px, h[1], a[1] + pz], 'metal', BLANCO);
    });
    const n = Math.max(1, Math.round(l / 0.165));
    for (let j = 0; j < n; j++) {
      const x = a[0] + dx * j / n, z = a[1] + dz * j / n, w = 0.018;
      cuad([x - w, yR, z], [x + w, yR, z], [x + w, yRt - 0.02, z], [x - w, yRt - 0.02, z], 'metal', BLANCO);
      cuad([x, yR, z - w], [x, yR, z + w], [x, yRt - 0.02, z + w], [x, yRt - 0.02, z - w], 'metal', BLANCO);
    }
  }
  // stone piers and white posts carrying the canopy
  const YC = 10.5;
  [1.7, 4.3, 7.05, 9.52].forEach(s => {
    F.box(s - 0.13, s + 0.13, yR, 9.5, -0.3, -0.04, 'ladrillo', PIEDRA);
    F.pan(s - 0.13, s + 0.13, yR, 9.5, -0.3, 'ladrillo', PIEDRA);
    F.box(s - 0.035, s + 0.035, 9.5, YC, -0.21, -0.14, 'metal', BLANCO);
  });
  [1.6, 4.2, 6.8, 9.4, 12.0].forEach(z => {
    caja(0.04, 0.3, yR, 9.5, z - 0.13, z + 0.13, 'ladrillo', PIEDRA);
    caja(0.14, 0.21, 9.5, YC, z - 0.035, z + 0.035, 'metal', BLANCO);
  });
  caja(2.88, 2.95, yR, 10.86, 11.95, 12.02, 'metal', BLANCO);

  // ---------- rooms set back on the terrace ----------
  const YB = 10.9;
  caja(3.0, 9.5, yR, YB, 3.6, 10.4, 'ladrillo', 0xb9a892);
  ventana('frente', 3.5, 5.6, 9.0, 10.4, 3.6, { vidrio: VIDOSC, marco: BLANCO, nx: 3 });
  ventana('frente', 6.3, 7.2, 8.5, 10.4, 3.6, { vidrio: VIDOSC, marco: BLANCO });
  ventana('izq', 4.4, 6.6, 9.0, 10.4, 3.0, { vidrio: VIDOSC, marco: BLANCO, nx: 3 });
  ventana('izq', 7.6, 9.8, 8.5, 10.4, 3.0, { vidrio: VIDOSC, marco: BLANCO, nx: 3 });

  // ---------- blue canopy with rounded corner ----------
  const ro = ring(0.02);
  const fr0 = ro[NA + 1], fr1 = ro[NA + 2];
  const YI = 10.88;
  const viga = (a, b) => { // white rib just under the sheet
    const dx = b[0] - a[0], dz = b[2] - a[2], l = Math.hypot(dx, dz), px = -dz / l * 0.03, pz = dx / l * 0.03;
    cuad([a[0] - px, a[1] - 0.05, a[2] - pz], [b[0] - px, b[1] - 0.05, b[2] - pz], [b[0] + px, b[1] - 0.05, b[2] + pz], [a[0] + px, a[1] - 0.05, a[2] + pz], 'metal', BLANCO);
    cuad([a[0], a[1] - 0.09, a[2]], [b[0], b[1] - 0.09, b[2]], [b[0], b[1], b[2]], [a[0], a[1], a[2]], 'metal', BLANCO);
  };
  const nl = 8;
  for (let i = 0; i < nl; i++) {
    const z0 = 1.286 + (12.25 - 1.286) * i / nl, z1 = 1.286 + (12.25 - 1.286) * (i + 1) / nl;
    const q0 = 3.6 + (12.25 - 3.6) * i / nl, q1 = 3.6 + (12.25 - 3.6) * (i + 1) / nl;
    cuad([0.02, YC, z0], [0.02, YC, z1], [3.0, YI, q1], [3.0, YI, q0], 'liso', i % 2 ? AZUL : 0x2d83d8);
    viga([0.02, YC, z1], [3.0, YI, q1]);
  }
  for (let i = 1; i <= NA; i += 2) {
    const a = ro[i], b = ro[i + 1], c = ro[i + 2];
    cuad([a[0], YC, a[1]], [b[0], YC, b[1]], [c[0], YC, c[1]], [3.0, YI, 3.6], 'liso', AZUL);
    viga([a[0], YC, a[1]], [3.0, YI, 3.6]);
  }
  const nf = 7;
  for (let i = 0; i < nf; i++) {
    const m = t => [fr0[0] + (fr1[0] - fr0[0]) * t, YC, fr0[1] + (fr1[1] - fr0[1]) * t];
    const q = t => [3.0 + 6.5 * t, YI, 3.6];
    const t0 = i / nf, t1 = (i + 1) / nf;
    cuad(m(t0), m(t1), q(t1), q(t0), 'liso', i % 2 ? AZUL : 0x2d83d8);
    viga(m(t0), q(t0));
  }
  // intermediate purlins
  viga([1.5, 10.69, 2.45], [1.5, 10.69, 12.2]);
  viga([1.9, 10.69, 2.1], [9.5, 10.69, 2.57]);
  banda(0.02, YC - 0.13, YC + 0.07, 'metal', 0xe0e0da);
  banda(0.07, YC - 0.13, YC + 0.07, 'metal', 0xcfcfc8);
  anillo(0.02, 0.07, YC + 0.07, 'metal', 0xe0e0da);
  anillo(0.02, 0.07, YC - 0.13, 'metal', 0xe0e0da);

  // ---------- hanging plants and planters ----------
  const mata = (x, z, k) => {
    caja(x - 0.012, x + 0.012, 9.95, 10.62, z - 0.012, z + 0.012, 'metal', 0xb8b8b0);
    caja(x - 0.11, x + 0.11, 9.78, 9.97, z - 0.11, z + 0.11, 'liso', 0xe8e6de);
    caja(x - 0.19, x + 0.19, 9.95, 10.1, z - 0.17, z + 0.17, 'liso', k % 2 ? 0x4d6b3a : 0x3d5a32);
    caja(x - 0.1, x + 0.1, 10.08, 10.2, z - 0.12, z + 0.12, 'liso', k % 3 ? 0x5d7a42 : 0x9a4a4a);
  };
  [1.5, 2.5, 3.4, 5.2, 6.1, 8.0, 8.9].forEach((s, i) => { const p = F.P(s, -0.6, 0); mata(p[0], p[2], i); });
  [2.6, 3.6, 5.2, 6.1, 7.7, 8.7, 10.6].forEach((z, i) => mata(0.62, z, i));
  for (let i = 0; i < 9; i++) {
    const p = F.P(1.6 + i * 0.85, -0.55, 0);
    caja(p[0] - 0.25, p[0] + 0.25, yR, yR + 0.25, p[2] - 0.12, p[2] + 0.12, 'liso', 0x7a5140);
    caja(p[0] - 0.28, p[0] + 0.28, yR + 0.25, yR + 0.55 + 0.12 * (i % 3), p[2] - 0.14, p[2] + 0.14, 'liso', i % 3 === 1 ? 0x6a4a4e : 0x46603a);
  }

  // ---------- stair tower ----------
  const tx0 = 3.2, tx1 = 5.6, tz0 = 6.4, tz1 = 9.0, YH = 12.65;
  caja(tx0, tx1, YB, YH, tz0, tz1, 'ladrillo', 0xc2b29e);
  ventana('frente', 4.1, 5.1, 11.5, 12.3, tz0, { vidrio: 0x7f909a, marco: BLANCO, nx: 4, ny: 3, grosor: 0.05 });
  ventana('der', 7.2, 8.0, 11.5, 12.3, tx1, { vidrio: 0x7f909a, marco: BLANCO, nx: 2 });
  const ex0 = tx0 - 0.2, ex1 = tx1 + 0.2, ez0 = tz0 - 0.2, ez1 = tz1 + 0.2, YE = YH + 0.1;
  caja(ex0, ex1, YH, YE, ez0, ez1, 'concreto', 0xb5aca0);
  cuad([ex0, YH, ez0], [ex1, YH, ez0], [ex1, YH, ez1], [ex0, YH, ez1], 'concreto', 0xa59c90);
  const c0 = 4.2, c1 = 4.6, k0 = 7.4, k1 = 8.0, YP = 13.15, TEJ = 0x8d7a6c;
  cuad([ex0, YE, ez0], [ex1, YE, ez0], [c1, YP, k0], [c0, YP, k0], 'concreto', TEJ);
  cuad([ex0, YE, ez1], [ex1, YE, ez1], [c1, YP, k1], [c0, YP, k1], 'concreto', TEJ);
  cuad([ex0, YE, ez0], [ex0, YE, ez1], [c0, YP, k1], [c0, YP, k0], 'concreto', TEJ);
  cuad([ex1, YE, ez0], [ex1, YE, ez1], [c1, YP, k1], [c1, YP, k0], 'concreto', TEJ);
  techo(c0, c1, k0, k1, YP, 'concreto', TEJ);

  // ---------- white party parapet and brick barbecue chimney ----------
  caja(9.36, 9.56, yR, 11.95, 3.5, 8.6, 'liso', 0xe2dfd8);
  caja(8.5, 9.36, YB, 11.5, 4.1, 4.9, 'ladrillo', 0xa8795a);
  cuad([8.5, 11.5, 4.1], [9.36, 11.5, 4.1], [9.05, 11.88, 4.1], [8.81, 11.88, 4.1], 'ladrillo', 0xa8795a);
  cuad([8.5, 11.5, 4.9], [9.36, 11.5, 4.9], [9.05, 11.88, 4.9], [8.81, 11.88, 4.9], 'ladrillo', 0xa8795a);
  cuad([8.5, 11.5, 4.1], [8.5, 11.5, 4.9], [8.81, 11.88, 4.9], [8.81, 11.88, 4.1], 'ladrillo', 0x96694d);
  cuad([9.36, 11.5, 4.1], [9.36, 11.5, 4.9], [9.05, 11.88, 4.9], [9.05, 11.88, 4.1], 'ladrillo', 0x96694d);
  techo(8.81, 9.05, 4.1, 4.9, 11.88, 'ladrillo', 0x96694d);
  pano('frente', 8.72, 9.14, 11.0, 11.45, 4.08, 'liso', 0x3a2d26);
  pano('izq', 4.28, 4.72, 11.0, 11.45, 8.48, 'liso', 0x3a2d26);
}
