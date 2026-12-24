export const medidas = { ancho: 41.1, fondo: 112.7, alto: 15.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe3e4e4, GR = 0x9b9a94, MA = 0x3f312c, VI = 0x4b5660, VO = 0x5d666c;
  const TE = 0x8f8e8a, OS = 0x2b2b2d, MU = 0xc3c3bf;
  const BASE = 2.0, CAJ = 12.8, EI = 13.0, CU = 14.35, ED = 13.4;
  const tope = [4.5, 7.1, 9.7, 12.3];

  // Outline of the lot, as x for each z
  const L = [[0,8.5],[21.4,0],[38.5,7.7],[55.2,10.5],[83.3,21.3],[111.2,27.7]];
  const R = [[0.4,21.5],[11.6,19.2],[22.3,13.0],[39.1,18.3],[67.3,29.3],[89.5,33.9],[89.7,36.1],[112,40.8]];
  const en = (t, z) => {
    if (z <= t[0][0]) return t[0][1];
    for (let i = 1; i < t.length; i++) {
      if (z <= t[i][0]) {
        const a = t[i-1], b = t[i];
        return a[1] + (b[1] - a[1]) * (z - a[0]) / (b[0] - a[0]);
      }
    }
    return t[t.length-1][1];
  };
  const lim = (t, a, b, f) => {
    const v = [en(t, a), en(t, b)];
    for (const q of t) if (q[0] > a && q[0] < b) v.push(q[1]);
    return f(...v);
  };

  const signo = { frente: -1, izq: -1, fondo: 1, der: 1 };

  // Window with inexpensive flat mullions
  const win = (c, a0, a1, y0, y1, p, n, trav, vid) => {
    ventana(c, a0, a1, y0, y1, p, { vidrio: vid || VI, marco: MA, grosor: 0.08, saliente: 0.07 });
    const q = p + signo[c] * 0.05;
    for (let i = 1; i < n; i++) {
      const m = a0 + (a1 - a0) * i / n;
      pano(c, m - 0.035, m + 0.035, y0 + 0.04, y1 - 0.04, q, 'liso', MA);
    }
    if (trav) pano(c, a0 + 0.04, a1 - 0.04, y1 - 0.5, y1 - 0.43, q, 'liso', MA);
  };

  // Concrete ledge
  const repisa = (c, a0, a1, y, p, cerca) => {
    const s = signo[c], q = p + s * 0.12;
    if (!cerca) { pano(c, a0, a1, y - 0.12, y, p + s * 0.03, 'liso', GR); return; }
    const m0 = Math.min(p, q), m1 = Math.max(p, q);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y - 0.12, y, m0, m1, 'concreto', GR);
    else caja(m0, m1, y - 0.12, y, a0, a1, 'concreto', GR);
  };

  const Z = [0.4,5.5,10.8,16.1,21.4,27.1,32.8,38.5,44.1,49.6,55.2,60.8,66.4,72.1,77.7,83.3,88.9,94.5,100,105.6,111.2];
  const T = 'ABABBABABABABABABABA';
  const mods = [];
  for (let k = 0; k < 20; k++) {
    mods.push({
      za: Z[k], zb: Z[k+1], t: T[k],
      x0: lim(L, Z[k], Z[k+1], Math.max) + 0.15,
      x1: lim(R, Z[k], Z[k+1], Math.min) - 0.15
    });
  }

  mods.forEach((m, k) => {
    const { za, zb, x0, x1, t } = m;
    const cerca = k < 8;
    const xm = x0 + (x1 - x0) * 0.6;

    // Raised body, solid base and open parking under the left side
    caja(x0, x1, BASE, CAJ, za, zb, 'liso', BL);
    cuad([x0,BASE,za],[x1,BASE,za],[x1,BASE,zb],[x0,BASE,zb], 'liso', MU);
    caja(x0 + 4, x1, 0, BASE, za, zb, 'liso', BL);
    pano('izq', za + 0.3, zb - 0.1, 0.05, BASE - 0.1, x0 + 3.96, 'liso', OS);
    if (k > 0) caja(x0 + 0.5, x0 + 4, 0, BASE, za, za + 0.25, 'liso', MU);

    // Asymmetric gable and pitched roof
    for (const z of [za, zb]) {
      cuad([x0,CAJ,z],[xm,CAJ,z],[xm,CU,z],[x0,EI,z], 'liso', BL);
      cuad([xm,CAJ,z],[x1,CAJ,z],[x1,ED,z],[xm,CU,z], 'liso', BL);
    }
    cuad([x0,CAJ,za],[x0,CAJ,zb],[x0,EI,zb],[x0,EI,za], 'liso', BL);
    cuad([x1,CAJ,za],[x1,CAJ,zb],[x1,ED,zb],[x1,ED,za], 'liso', BL);
    cuad([x0,EI,za],[xm,CU,za],[xm,CU,zb],[x0,EI,zb], 'concreto', TE);
    cuad([xm,CU,za],[x1,ED,za],[x1,ED,zb],[xm,CU,zb], 'concreto', TE);
    const zc = za - 0.03;
    cuad([x0,EI-0.12,zc],[xm,CU-0.12,zc],[xm,CU,zc],[x0,EI,zc], 'liso', GR);
    cuad([xm,CU-0.12,zc],[x1,ED-0.12,zc],[x1,ED,zc],[xm,CU,zc], 'liso', GR);
    pano('izq', za, zb, EI - 0.12, EI, x0 - 0.03, 'liso', GR);
    pano('der', za, zb, ED - 0.12, ED, x1 + 0.03, 'liso', GR);

    // Left side
    const zm = (za + zb) / 2 + 0.2;
    if (t === 'A') {
      for (let f = 0; f < 3; f++) {
        const y1 = tope[f], y0 = y1 - 0.55;
        win('izq', za + 0.1, zb - 0.1, y0, y1, x0, cerca ? 10 : 6, false);
        win('izq', zm - 0.55, zm + 0.55, y0 - 0.6, y0, x0, 2, false);
        repisa('izq', za, zm - 0.6, y0, x0, cerca);
        repisa('izq', zm + 0.6, zb, y0, x0, cerca);
        repisa('izq', zm - 0.65, zm + 0.65, y0 - 0.6, x0, cerca);
      }
      win('izq', zm - 0.5, zm + 0.5, 10.75, 11.95, x0, 2, false);
      repisa('izq', zm - 0.6, zm + 0.6, 10.75, x0, cerca);
    } else {
      for (let f = 0; f < 4; f++) {
        win('izq', za + 0.12, zb - 0.12, tope[f] - 1.2, tope[f], x0, cerca ? 7 : 5, false);
        repisa('izq', za, zb, tope[f] - 1.2, x0, cerca);
      }
    }
    if (cerca) caja(x0 - 0.05, x0 + 0.08, BASE, EI, za - 0.05, za + 0.08, 'liso', GR);

    // Garden side
    for (let f = 0; f < 4; f++) {
      if (t === 'A') {
        win('der', za + 0.08, zb - 0.2, tope[f] - 2.0, tope[f], x1, cerca ? 7 : 5, true, VO);
        repisa('der', za, zb, tope[f] - 2.0, x1, cerca);
      } else {
        win('der', za + 1.0, zb - 1.0, tope[f] - 1.2, tope[f], x1, 4, false);
        repisa('der', za + 0.9, zb - 0.9, tope[f] - 1.2, x1, cerca);
      }
    }

    // Corner windows on the returns that step to the right
    if (k >= 4 && t === 'A') {
      const paso = x1 - mods[k-1].x1;
      if (paso > 0.7) {
        const a = x1 - Math.min(1.3, paso - 0.2);
        for (let f = 0; f < 4; f++) {
          const y1 = tope[f], y0 = y1 - 2.0;
          if (cerca) win('frente', a, x1, y0, y1, za, 2, true, VO);
          else {
            pano('frente', a, x1, y0, y1, za - 0.03, 'liso', MA);
            pano('frente', a + 0.08, x1 - 0.08, y0 + 0.08, y1 - 0.08, za - 0.05, 'vidrio', VO);
          }
          repisa('frente', a, x1, y0, za, cerca);
        }
      }
    }
  });

  // Return with strip windows on the third module
  {
    const m = mods[2], b = mods[1].x0;
    for (let f = 0; f < 4; f++) {
      win('frente', m.x0 + 0.1, b - 0.05, tope[f] - 0.55, tope[f], m.za, 4, false);
      repisa('frente', m.x0, b, tope[f] - 0.55, m.za, true);
    }
  }

  // Street gable
  const g = mods[0], zf = g.za, gx = g.x0, gd = g.x1;
  for (let f = 0; f < 4; f++) {
    const y1 = tope[f];
    win('frente', gx + 0.1, gx + 2.4, y1 - 0.55, y1, zf, 4, false);
    repisa('frente', gx, gx + 2.5, y1 - 0.55, zf, true);
    caja(gx, gx + 2.5, y1, y1 + 0.07, zf - 0.09, zf, 'concreto', GR);
    win('frente', gd - 1.6, gd, y1 - 2.0, y1, zf, 2, true, VO);
    repisa('frente', gd - 1.65, gd + 0.1, y1 - 2.0, zf, true);
    caja(gd - 1.65, gd + 0.1, y1, y1 + 0.1, zf - 0.1, zf, 'concreto', GR);
  }
  caja(gx + 2.47, gx + 2.54, BASE, 13.3, zf - 0.04, zf, 'liso', GR);
  caja(gd - 1.72, gd - 1.67, BASE, 13.5, zf - 0.03, zf, 'liso', GR);

  // Projecting central bay with a balcony on top
  const b0 = gx + 4.1, b1 = gx + 7.4, bz = -0.5;
  caja(b0, b1, 2.4, 10.95, bz, zf, 'liso', BL);
  cuad([b0,2.4,bz],[b1,2.4,bz],[b1,2.4,zf],[b0,2.4,zf], 'liso', MU);
  for (let f = 0; f < 3; f++) {
    const y1 = tope[f], y0 = y1 - 1.25;
    win('frente', b0 + 0.05, b1 - 0.05, y0, y1, bz, 6, false);
    win('izq', bz + 0.05, zf - 0.05, y0, y1, b0, 1, false);
    win('der', bz + 0.05, zf - 0.05, y0, y1, b1, 1, false);
    caja(b0 - 0.1, b1 + 0.1, y0 - 0.12, y0, bz - 0.12, zf, 'concreto', GR);
    caja(b0 - 0.08, b1 + 0.08, y1, y1 + 0.1, bz - 0.1, zf, 'concreto', GR);
  }
  caja(b0 - 0.06, b1 + 0.06, 10.95, 11.05, bz - 0.06, zf, 'concreto', GR);
  win('frente', b0 + 1.3, b0 + 2.3, 11.05, 12.0, zf, 2, false);

  // Rear gable, inferred with the same composition
  const u = mods[19], zr = u.zb;
  for (let f = 0; f < 4; f++) {
    const y1 = tope[f];
    win('fondo', u.x0 + 0.1, u.x0 + 2.4, y1 - 0.55, y1, zr, 4, false);
    repisa('fondo', u.x0, u.x0 + 2.5, y1 - 0.55, zr, true);
    win('fondo', u.x0 + 4.3, u.x0 + 7.2, y1 - 1.2, y1, zr, 5, false);
    repisa('fondo', u.x0 + 4.2, u.x0 + 7.3, y1 - 1.2, zr, true);
    win('fondo', u.x1 - 1.6, u.x1, y1 - 2.0, y1, zr, 2, true, VO);
    repisa('fondo', u.x1 - 1.65, u.x1, y1 - 2.0, zr, true);
  }

  // Television aerial on the ridge
  const ax = gx + (gd - gx) * 0.6, az = zf + 1.2;
  caja(ax - 0.03, ax + 0.03, 14.2, 15.8, az - 0.03, az + 0.03, 'metal', 0x55585a);
  caja(ax - 0.9, ax + 0.9, 15.4, 15.45, az - 0.025, az + 0.025, 'metal', 0x55585a);
  for (let i = 0; i < 6; i++) {
    const x = ax - 0.85 + i * 0.34;
    caja(x - 0.012, x + 0.012, 15.41, 15.44, az - 0.5, az + 0.5, 'metal', 0x55585a);
  }
}
