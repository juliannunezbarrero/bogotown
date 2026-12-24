export const medidas = { ancho: 65.7, fondo: 30.4, alto: 19.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb4735a, BR2 = 0xa3644e, CR = 0xd9d09f, GR = 0x9d9f9b, GR2 = 0x7f817e;
  const PO = 0xa7a49a, YE = 0xcbb97c, VI = 0x73879a, MA = 0xb9bcbc, RO = 0x77746e;
  const Y0 = 4.6, H = 2.55, N = 5, SI = 0.95, HE = 2.35, YR = 17.6;
  const fy = j => Y0 + j * H;
  const op = { vidrio: VI, marco: MA, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1 };
  const op1 = { vidrio: VI, marco: MA, grosor: 0.05, saliente: 0.05, nx: 1, ny: 1 };

  // ---------- Main bar ----------
  caja(11.9, 63.5, 0, YR, 2.5, 19, 'concreto', GR);
  techo(12.5, 63.4, 2.6, 18.8, YR + 0.02, 'concreto', RO);
  caja(63.5, 64.9, 0, 18.2, 2.5, 10, 'ladrillo', BR);
  caja(63.5, 64.3, 0, 18.2, 10, 19, 'ladrillo', BR);
  caja(21.7, 63.5, YR, 18.0, 18.75, 19, 'concreto', GR);
  // raised base behind the street retaining wall
  caja(11.9, 65.3, 0, Y0, 0.12, 2.5, 'concreto', PO);
  pano('frente', 11.9, 65.3, 2.2, 2.28, 0.1, 'liso', GR2);
  pano('frente', 11.9, 65.3, Y0 - 0.2, Y0 - 0.02, 0.1, 'liso', GR2);

  // ---------- Main facade bays, left to right ----------
  // e: esquina, g: grey recess, l/r: window column with its open flank left/right,
  // b: brick, B: large paired windows, d: paired windows in brick
  const bays = [
    ['e', 1.4], ['g', 1.2], ['l', 1.5], ['b', 3.4], ['r', 1.6], ['g', 1.5], ['B', 5.2],
    ['g', 2.2], ['l', 1.8], ['j', 3.1], ['d', 3.3], ['f', 1.7], ['T', 5.2],
    ['g', 1.5], ['l', 1.6], ['b', 3.4], ['r', 1.6], ['g', 1.5], ['B', 5.2],
    ['b', 1.8], ['D', 3.1], ['b', 1.9]
  ];
  let total = 0;
  for (const b of bays) total += b[1];
  const k = 53.4 / total;
  const ZF = 0.15, ZB = 0.9, ZG = 1.35;

  const bandas = (cara, a, b, p, top) => {
    for (const j of [1, 3]) pano(cara, a, b, fy(j - 1) + HE, fy(j) + SI, p, 'liso', CR);
    pano(cara, a, b, fy(4) + HE, top, p, 'liso', CR);
  };

  let x = 11.9;
  bays.forEach((bay, i) => {
    const t = bay[0], a = x, b = i === bays.length - 1 ? 65.3 : x + bay[1] * k;
    x = b;
    if (t === 'b' || t === 'j') {
      caja(a, b, Y0, 18.4, ZF, 2.5, 'ladrillo', BR);
      if (t === 'j') pano('frente', (a + b) / 2 - 0.03, (a + b) / 2 + 0.03, Y0, 18.4, ZF - 0.02, 'liso', 0x6d5148);
    } else if (t === 'f') {
      // brick fin ending one storey lower, beside the top terrace
      caja(a, b, Y0, fy(4) + 1.0, ZF, 2.5, 'ladrillo', BR);
      caja(a - 0.0, b, fy(4) + 1.0, 18.3, 1.5, 2.5, 'ladrillo', BR2);
      ventana('frente', a + 0.5, a + 1.15, fy(4) + 1.4, fy(4) + 2.2, 1.5, op1);
    } else if (t === 'g') {
      caja(a, b, Y0, 17.95, ZG, 2.5, 'concreto', GR);
      const izq = bays[i - 1][0] === 'r' || bays[i - 1][0] === 'e';
      for (let j = 0; j < N; j++) {
        pano('frente', a, b, fy(j) - 0.02, fy(j) + 0.03, ZG - 0.015, 'liso', GR2);
        const w = Math.min(0.95, b - a - 0.2);
        const s = izq ? a + 0.1 : b - 0.1 - w;
        ventana('frente', s, s + w, fy(j) + HE - 0.6, fy(j) + HE - 0.12, ZG, { ...op1, nx: 2 });
      }
    } else if (t === 'l' || t === 'r' || t === 'e') {
      const top = 18.4, der = t !== 'l';
      caja(a, b, Y0, top, ZF, 2.5, 'ladrillo', BR);
      if (t !== 'e') bandas('frente', a, b, ZF - 0.02, top);
      const c = der ? 'der' : 'izq', p = der ? b : a, q = der ? b + 0.02 : a - 0.02;
      bandas(c, ZF, ZG, q, t === 'e' ? fy(4) + HE + 0.2 : top);
      for (let j = 0; j < N; j++) {
        ventana('frente', a + 0.04, b - 0.04, fy(j) + SI, fy(j) + HE, ZF, op);
        ventana(c, ZF + 0.05, ZG - 0.12, fy(j) + SI, fy(j) + HE, p, op1);
      }
    } else if (t === 'd' || t === 'D') {
      caja(a, b, Y0, 18.4, ZF, 2.5, 'ladrillo', BR);
      const m = (a + b) / 2;
      for (const j of [1, 3]) pano('frente', a, b, fy(j - 1) + HE, fy(j) + SI, ZF - 0.02, 'liso', CR);
      for (let j = 0; j < 4; j++) {
        ventana('frente', a + 0.06, m - 0.05, fy(j) + SI, fy(j) + HE, ZF, op);
        ventana('frente', m + 0.05, b - 0.06, fy(j) + SI, fy(j) + HE, ZF, op);
      }
      // narrower opening on the top storey, cream strip above
      const s = t === 'd' ? a + 0.06 : m + 0.05;
      ventana('frente', s, s + 1.35, fy(4) + SI, fy(4) + HE, ZF, op);
      pano('frente', s, s + 1.35, fy(4) + HE + 0.03, 18.4, ZF - 0.02, 'liso', CR);
    } else {
      const m = (a + b) / 2, ter = t === 'T';
      if (ter) {
        caja(a, m, Y0, fy(4), ZB, 2.5, 'liso', CR);
        caja(m, b, Y0, 18.0, ZB, 2.5, 'liso', CR);
        pano('frente', a, m, fy(4), YR, 2.48, 'liso', CR);
        ventana('frente', a + 1.1, a + 2.2, fy(4) + 0.05, fy(4) + 2.2, 2.48, op);
        caja(a, m, fy(4), fy(4) + 0.3, ZB, ZB + 0.15, 'liso', CR);
        baranda('frente', a + 0.05, m - 0.05, fy(4) + 0.3, ZB + 0.08, { alto: 0.7, color: 0x4a4a4a, cada: 0.2 });
      } else {
        caja(a, b, Y0, 18.0, ZB, 2.5, 'liso', CR);
      }
      pano('frente', ter ? m : a, b, fy(4) + HE + 0.08, 18.0, ZB - 0.02, 'concreto', GR);
      pano('frente', m - 0.06, m + 0.06, Y0, fy(4), ZB - 0.02, 'liso', 0xc4bc90);
      for (let j = 0; j < N; j++) {
        for (let h = 0; h < 2; h++) {
          if (ter && j === 4 && h === 0) continue;
          const u = h ? m + 0.09 : a + 0.09, v = h ? b - 0.09 : m - 0.09;
          ventana('frente', u, v, fy(j) + 0.8, fy(j) + 1.18, ZB, op);
          ventana('frente', u, v, fy(j) + 1.18, fy(j) + 2.4, ZB, op);
        }
      }
    }
  });

  // ---------- Right end ----------
  for (let j = 0; j < N; j++) {
    ventana('der', 5.2, 6.7, fy(j) + SI, fy(j) + HE, 64.9, op);
    if (j % 2) pano('der', 5.2, 6.7, fy(j - 1) + HE, fy(j) + SI, 64.92, 'liso', CR);
  }

  // ---------- Back of the main bar ----------
  const paso = (63.5 - 22) / 12;
  for (let i = 0; i < 12; i++) {
    const a = 22 + i * paso, b = a + paso, r = i % 4;
    if (r === 0) pano('fondo', a, b, Y0, 18.0, 19.02, 'ladrillo', BR);
    else if (r === 2) pano('fondo', a, b, Y0, 18.0, 19.02, 'liso', CR);
    for (let j = 0; j < N; j++) {
      if (r === 3) ventana('fondo', a + 1.2, b - 1.2, fy(j) + 1.7, fy(j) + 2.25, 19.0, op1);
      else ventana('fondo', a + 0.7, b - 0.7, fy(j) + SI, fy(j) + HE, 19.02, { ...op, saliente: 0.04 });
    }
  }

  // ---------- Oblique left wing ----------
  const WT = 18.6;
  const A = [11.8, 0.2], B = [6.65, 6.4], C = [0.35, 25.5], D = [16.1, 30.1], E = [16.5, 21.3], G = [21.7, 19.0];
  const largo = (p, q) => Math.sqrt((q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2);
  const seg = (p, q, s0, s1, y0, y1, o, mat, col) => {
    const L = largo(p, q), ux = (q[0] - p[0]) / L, uz = (q[1] - p[1]) / L;
    const f = (s, y) => [p[0] + ux * s - uz * o, y, p[1] + uz * s + ux * o];
    cuad(f(s0, y0), f(s1, y0), f(s1, y1), f(s0, y1), mat, col);
  };
  const vent = (p, q, s0, s1, y0, y1, n) => {
    seg(p, q, s0, s1, y0, y1, 0.03, 'metal', MA);
    const w = (s1 - s0 - 0.06) / n;
    for (let i = 0; i < n; i++)
      seg(p, q, s0 + 0.06 + i * w, s0 + (i + 1) * w, y0 + 0.06, y1 - 0.06, 0.06, 'vidrio', VI);
  };
  const fachada = (p, q, lista) => {
    const L = largo(p, q);
    let sum = 0;
    for (const e of lista) sum += e[1];
    seg(p, q, 0, L, 0, Y0, 0, 'ladrillo', YE);
    seg(p, q, 0, L, Y0 - 0.15, Y0, 0.03, 'liso', GR2);
    let s = 0;
    for (const e of lista) {
      const t = e[0], a = s, b = s + e[1] * L / sum, m = (a + b) / 2;
      s = b;
      const mat = t === 'g' ? 'concreto' : t === 'B' ? 'liso' : 'ladrillo';
      seg(p, q, a, b, Y0, WT, 0, mat, t === 'g' ? GR : t === 'B' ? CR : BR);
      if (t === 'B') seg(p, q, a, b, fy(4) + 2.45, WT, 0.02, 'concreto', GR);
      if (t === 'c' || t === 'd') {
        for (const j of [1, 3]) seg(p, q, a, b, fy(j - 1) + HE, fy(j) + SI, 0.02, 'liso', CR);
        seg(p, q, a, b, fy(4) + HE, WT, 0.02, 'liso', CR);
      }
      for (let j = 0; j < N; j++) {
        const y = fy(j);
        if (t === 'g') {
          seg(p, q, a, b, y - 0.02, y + 0.03, 0.02, 'liso', GR2);
          vent(p, q, m - 0.42, m + 0.42, y + 1.75, y + 2.23, 2);
        } else if (t === 'c') vent(p, q, a + 0.05, b - 0.05, y + SI, y + HE, 2);
        else if (t === 'd') {
          vent(p, q, a + 0.06, m - 0.05, y + SI, y + HE, 2);
          vent(p, q, m + 0.05, b - 0.06, y + SI, y + HE, 2);
        } else if (t === 'B') {
          for (const w of [[a + 0.1, m - 0.08], [m + 0.08, b - 0.1]]) {
            vent(p, q, w[0], w[1], y + 0.8, y + 1.18, 2);
            vent(p, q, w[0], w[1], y + 1.18, y + 2.4, 2);
          }
        }
      }
    }
  };
  fachada(A, B, [['c', 1.6], ['g', 1.4], ['B', 5.1]]);
  fachada(B, C, [['g', 1.3], ['c', 1.5], ['b', 3.0], ['c', 1.5], ['g', 1.3], ['B', 5.0], ['b', 1.6], ['d', 3.2], ['b', 1.8]]);
  fachada(C, D, [['b', 2.0], ['d', 3.2], ['b', 1.8], ['g', 1.4], ['B', 4.8], ['b', 3.2]]);
  fachada(D, E, [['b', 2.6], ['c', 1.7], ['b', 4.5]]);
  // inner corner joining wing and bar
  seg(E, G, 0, largo(E, G), 0, Y0, 0, 'ladrillo', YE);
  seg(E, G, 0, largo(E, G), Y0, YR, 0, 'concreto', GR);
  for (let j = 0; j < N; j++) vent(E, G, 2.0, 3.6, fy(j) + SI, fy(j) + HE, 2);
  // wing roof
  const r = (p, y) => [p[0], y, p[1]];
  const DE = [(D[0] + E[0]) / 2, (D[1] + E[1]) / 2], EG = [(E[0] + G[0]) / 2, (E[1] + G[1]) / 2];
  const AE = [A[0] + (E[0] - A[0]) * (18.8 / 21.1), 19.0];
  cuad(r(A, WT), r(B, WT), r(C, WT), r(E, WT), 'concreto', RO);
  cuad(r(C, WT), r(D, WT), r(DE, WT), r(E, WT), 'concreto', RO);
  cuad(r(AE, YR), r(E, YR), r(EG, YR), r(G, YR), 'concreto', RO);
  cuad(r(E, YR - 0.1), r(A, YR - 0.1), r(A, WT), r(E, WT), 'concreto', GR);

  // ---------- Stair heads on the roof ----------
  for (const c of [23, 39, 55]) {
    caja(c, c + 3.4, YR, 19.3, 10.5, 14.5, 'concreto', GR);
    caja(c - 0.1, c + 3.5, 19.3, 19.4, 10.4, 14.6, 'concreto', GR2);
    pano('fondo', c + 1.2, c + 2.1, YR + 0.03, 19.1, 14.52, 'metal', 0x62666a);
  }
}
