export const medidas = { ancho: 33.0, fondo: 93.6, alto: 9.86 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd0d5db, TORRE = 0xd8dce1, JUNTA = 0x9aa1aa, REMATE = 0x8d8a84;
  const VID = 0x2c343b, MARCO = 0x4a5056, AZUL = 0x1f3f7d, LETRA = 0x3f5f94, PLATA = 0xe2e6ea;
  const TRAS = 0xb9bec3, CUB = 0x8c8f90;

  // Oblique frame: u along the main facade, v inward from the lot line
  const dx = 0.7696, dz = 0.6386;
  const P = (u, v, y) => [4.8 + dx * u - dz * v, y, dz * u + dx * v];
  const obox = (u0, u1, y0, y1, v0, v1, m, c) => {
    const q = (a, b, d, e) => cuad(a, b, d, e, m, c);
    q(P(u0,v0,y0), P(u1,v0,y0), P(u1,v0,y1), P(u0,v0,y1));
    q(P(u1,v1,y0), P(u0,v1,y0), P(u0,v1,y1), P(u1,v1,y1));
    q(P(u0,v1,y0), P(u0,v0,y0), P(u0,v0,y1), P(u0,v1,y1));
    q(P(u1,v0,y0), P(u1,v1,y0), P(u1,v1,y1), P(u1,v0,y1));
    q(P(u0,v0,y1), P(u1,v0,y1), P(u1,v1,y1), P(u0,v1,y1));
    q(P(u0,v1,y0), P(u1,v1,y0), P(u1,v0,y0), P(u0,v0,y0));
  };
  const muro = (a, b, y0, y1, m, c) =>
    cuad([a[0],y0,a[1]], [b[0],y0,b[1]], [b[0],y1,b[1]], [a[0],y1,a[1]], m, c);
  const losa = (a, b, c, d, y, m, col) =>
    cuad([a[0],y,a[1]], [b[0],y,b[1]], [c[0],y,c[1]], [d[0],y,d[1]], m, col);
  const medio = (a, b) => [(a[0]+b[0])/2, (a[1]+b[1])/2];

  // ---------- Showroom volume ----------
  const H = 8.0, VF = 1.1, U0 = 0.1, U1 = 37.4, YG = 5.4;
  const pA = P(U0, VF, 0), pF = P(U1, VF, 0);
  const A = [pA[0], pA[2]], F = [pF[0], pF[2]];
  const B = [2.8, 2.2], L = [2.95, 26], R = [32.9, 51];
  muro(A, B, 0, H, 'liso', BLANCO);
  muro(B, L, 0, H, 'liso', BLANCO);
  muro(L, R, 0, H, 'liso', TRAS);
  muro(R, F, 0, H, 'liso', BLANCO);
  losa(A, F, R, L, 7.4, 'concreto', CUB);
  losa(medio(A, L), A, B, L, 7.4, 'concreto', CUB);

  // Solid ends, fascia and recessed glazing
  const GL0 = 4.1, T0 = 18.5, T1 = 24.2, GR1 = 35.3, VG = 1.9;
  obox(U0, GL0, 0, YG, VF, 2.0, 'liso', BLANCO);
  obox(GR1, U1, 0, YG, VF, 1.95, 'liso', BLANCO);
  obox(U0, U1, YG, H, VF, 1.4, 'liso', BLANCO);
  obox(U0, U1, H, H + 0.06, VF - 0.05, 1.45, 'metal', REMATE);
  cuad(P(GL0,1.4,YG), P(GR1,1.4,YG), P(GR1,2.0,YG), P(GL0,2.0,YG), 'liso', BLANCO);

  const vitrina = (a, b, n) => {
    obox(a, b, 0, 0.14, VG - 0.1, VG + 0.1, 'concreto', 0x7c8085);
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      cuad(P(a+i*w,VG,0.14), P(a+(i+1)*w,VG,0.14), P(a+(i+1)*w,VG,YG), P(a+i*w,VG,YG), 'vidrio', VID);
    }
    for (let i = 0; i <= n; i++) {
      const c = Math.min(b - 0.03, Math.max(a + 0.03, a + i * w));
      obox(c - 0.03, c + 0.03, 0.14, YG, VG - 0.07, VG + 0.02, 'metal', MARCO);
    }
    obox(a, b, 3.2, 3.27, VG - 0.06, VG + 0.02, 'metal', MARCO);
    obox(a, b, YG - 0.08, YG, VG - 0.07, VG + 0.02, 'metal', MARCO);
  };
  vitrina(GL0, T0, 10);
  vitrina(T1, GR1, 8);
  [6.85, 12.6, 30.4].forEach(c => obox(c - 0.26, c + 0.26, 0, YG, 1.25, 1.75, 'liso', 0xc3c9d0));

  // Planes for flat details: main facade and the forward-leaning tower
  const plano = (u, y, o) => P(u, VF - o, y);
  const vT = y => 0.75 - 0.065 * y;
  const inclin = (u, y, o) => P(u, vT(y) - o, y);
  const rect = (pl, a, b, y0, y1, o, m, c) =>
    cuad(pl(a,y0,o), pl(b,y0,o), pl(b,y1,o), pl(a,y1,o), m, c);

  // Cladding joints
  rect(plano, U0, T0, 6.69, 6.72, 0.02, 'liso', JUNTA);
  rect(plano, T1, U1, 6.69, 6.72, 0.02, 'liso', JUNTA);
  for (let i = 1; i < 15; i++) {
    const u = 0.1 + i * 2.49;
    if (u > T0 - 0.1 && u < T1 + 0.1) continue;
    rect(plano, u - 0.015, u + 0.015, YG, H, 0.02, 'liso', JUNTA);
  }
  [1.7, 3.5, 5.38].forEach(y => {
    rect(plano, U0, GL0, y, y + 0.03, 0.02, 'liso', JUNTA);
    rect(plano, GR1, U1, y, y + 0.03, 0.02, 'liso', JUNTA);
  });

  // ---------- Leaning central tower ----------
  const HT = 9.8, D0 = 19.8, D1 = 22.9, HD = 2.9, VB = 3.2;
  rect(inclin, T0, D0, 0, HT, 0, 'liso', TORRE);
  rect(inclin, D1, T1, 0, HT, 0, 'liso', TORRE);
  rect(inclin, D0, D1, HD, HT, 0, 'liso', TORRE);
  [T0, T1].forEach(u =>
    cuad(P(u,vT(0),0), P(u,VB,0), P(u,VB,HT), P(u,vT(HT),HT), 'liso', BLANCO));
  cuad(P(T0,VB,0), P(T1,VB,0), P(T1,VB,HT), P(T0,VB,HT), 'liso', BLANCO);
  obox(T0 - 0.03, T1 + 0.03, HT, HT + 0.06, 0.07, VB + 0.03, 'metal', REMATE);
  // Recessed entrance at its base
  const VD = 1.15;
  [D0, D1].forEach(u =>
    cuad(P(u,vT(0),0), P(u,VD,0), P(u,VD,HD), P(u,vT(HD),HD), 'liso', JUNTA));
  cuad(P(D0,vT(HD),HD), P(D1,vT(HD),HD), P(D1,VD,HD), P(D0,VD,HD), 'liso', JUNTA);
  cuad(P(D0,VD,0), P(D1,VD,0), P(D1,VD,HD), P(D0,VD,HD), 'vidrio', VID);
  for (let i = 0; i <= 4; i++) {
    const c = D0 + 0.04 + i * (D1 - D0 - 0.08) / 4;
    obox(c - 0.035, c + 0.035, 0, HD, VD - 0.07, VD + 0.02, 'metal', MARCO);
  }
  obox(D0, D1, 2.3, 2.37, VD - 0.06, VD + 0.02, 'metal', MARCO);
  // Tower grooves
  [20.9, 21.25, 21.6].forEach(u => {
    rect(inclin, u - 0.02, u + 0.02, HD, 8.15, 0.02, 'liso', 0x858d97);
    rect(inclin, u - 0.02, u + 0.02, 9.25, HT, 0.02, 'liso', 0x858d97);
  });
  [19.8, 22.9].forEach(u => rect(inclin, u - 0.015, u + 0.015, HD, HT, 0.02, 'liso', JUNTA));
  [3.6, 5.6, 7.7].forEach(y => rect(inclin, T0, T1, y, y + 0.03, 0.02, 'liso', JUNTA));

  // ---------- Logos and lettering ----------
  const trazo = (pl, pts, g, o, c) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const ex = b[0] - a[0], ey = b[1] - a[1], l = Math.sqrt(ex * ex + ey * ey);
      const nx = -ey / l * g / 2, ny = ex / l * g / 2;
      const tx = ex / l * g * 0.18, ty = ey / l * g * 0.18;
      cuad(pl(a[0]-tx+nx, a[1]-ty+ny, o), pl(a[0]-tx-nx, a[1]-ty-ny, o),
           pl(b[0]+tx-nx, b[1]+ty-ny, o), pl(b[0]+tx+nx, b[1]+ty+ny, o), 'liso', c);
    }
  };
  const arco = (cx, cy, rx, ry, g0, g1, n) => {
    const r = [];
    for (let i = 0; i <= n; i++) {
      const t = (g0 + (g1 - g0) * i / n) * Math.PI / 180;
      r.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    return r;
  };
  const ovalo = (pl, cu, cy, rx, ry, o, m, c) => {
    const n = 24;
    for (let i = 0; i < n; i += 2) {
      const p = k => {
        const t = k * 2 * Math.PI / n;
        return pl(cu + rx * Math.cos(t), cy + ry * Math.sin(t), o);
      };
      cuad(pl(cu, cy, o), p(i), p(i + 1), p(i + 2), m, c);
    }
  };
  const ford = (pl, cu, cy, rx, ry) => {
    ovalo(pl, cu, cy, rx, ry, 0.03, 'metal', 0x59616c);
    ovalo(pl, cu, cy, rx * 0.95, ry * 0.92, 0.05, 'liso', PLATA);
    ovalo(pl, cu, cy, rx * 0.89, ry * 0.83, 0.07, 'liso', AZUL);
    const letras = [
      [[-0.62,0.22],[-0.5,0.42],[-0.25,0.45],[-0.02,0.38]],
      [[-0.32,0.42],[-0.4,-0.1],[-0.5,-0.38],[-0.64,-0.3]],
      [[-0.52,0.02],[-0.2,0.06]],
      arco(-0.1, -0.16, 0.12, 0.22, 0, 360, 8),
      [[0.1,0.08],[0.07,-0.38]],
      [[0.09,-0.08],[0.2,0.08],[0.28,0.03]],
      arco(0.4, -0.16, 0.12, 0.22, 0, 360, 8),
      [[0.62,0.46],[0.53,-0.32],[0.64,-0.34]]
    ];
    letras.forEach(s => trazo(pl, s.map(q => [cu + q[0] * rx, cy + q[1] * ry]), rx * 0.065, 0.09, PLATA));
  };
  ford(plano, 2.1, 6.72, 1.3, 0.57);
  ford(inclin, 21.25, 8.7, 1.02, 0.45);

  const glifo = {
    L: [[[0.08,1],[0.08,0.07],[0.85,0.07]]],
    O: [arco(0.5, 0.5, 0.46, 0.45, 0, 360, 16)],
    C: [arco(0.54, 0.5, 0.48, 0.45, 48, 312, 12)],
    S: [[[0.84,0.86],[0.6,0.95],[0.32,0.92],[0.17,0.76],[0.26,0.6],[0.7,0.42],[0.84,0.26],[0.7,0.09],[0.42,0.04],[0.12,0.14]]],
    H: [[[0.1,0],[0.1,1]], [[0.9,0],[0.9,1]], [[0.1,0.52],[0.9,0.52]]],
    E: [[[0.85,0.94],[0.12,0.94],[0.12,0.06],[0.85,0.06]], [[0.12,0.52],[0.76,0.52]]]
  };
  const palabra = (txt, u, paso, ancho, y, alto) => {
    for (let i = 0; i < txt.length; i++) {
      glifo[txt[i]].forEach(s =>
        trazo(plano, s.map(q => [u + i * paso + q[0] * ancho, y + q[1] * alto]), 0.16, 0.06, LETRA));
    }
  };
  palabra('LOS', 26.2, 0.87, 0.74, 6.2, 1.02);
  palabra('COCHES', 29.45, 0.9, 0.76, 6.2, 1.02);

  // ---------- Rear workshop volume (inferred) ----------
  const HR = 6.5, YR = 6.15;
  const Q = [32.9, 93.2], S = [0.4, 65.75], T = [5.9, 61.0], U = [1.8, 58.0], V = [1.15, 29.85], W = [2.98, 30.4];
  const borde = [L, W, V, U, T, S, Q, R];
  for (let i = 0; i < borde.length - 1; i++) {
    muro(borde[i], borde[i + 1], 0, HR, 'liso', TRAS);
  }
  losa(R, Q, S, T, YR, 'metal', CUB);
  losa(R, T, U, W, YR, 'metal', CUB);
  losa(medio(W, U), U, V, W, YR, 'metal', CUB);
  losa(medio(R, W), W, L, R, YR, 'metal', CUB);

  // Openings on oblique side / rear walls; distances in metres along the segment
  const hueco = (a, b, s0, s1, y0, y1, nx, puerta) => {
    const ex = b[0] - a[0], ez = b[1] - a[1], l = Math.sqrt(ex * ex + ez * ez);
    const ux = ex / l, uz = ez / l;
    const pl = (s, y, o) => [a[0] + ux * s - uz * o, y, a[1] + uz * s + ux * o];
    rect(pl, s0 - 0.08, s1 + 0.08, y0 - (puerta ? 0 : 0.08), y1 + 0.08, 0.02, 'metal', MARCO);
    rect(pl, s0, s1, y0, y1, 0.04, puerta ? 'metal' : 'vidrio', puerta ? 0x9299a0 : VID);
    if (puerta) {
      for (let y = y0 + 0.5; y < y1 - 0.1; y += 0.5) rect(pl, s0, s1, y, y + 0.04, 0.06, 'metal', 0x70777e);
    } else {
      for (let i = 1; i < nx; i++) {
        const c = s0 + (s1 - s0) * i / nx;
        rect(pl, c - 0.03, c + 0.03, y0, y1, 0.06, 'metal', MARCO);
      }
    }
  };
  for (let i = 0; i < 4; i++) hueco(B, L, 3 + i * 5.2, 6.2 + i * 5.2, 3.4, 5.0, 3, false);
  for (let i = 0; i < 5; i++) {
    if (i % 2 === 0) hueco(V, U, 1.5 + i * 5.4, 5.3 + i * 5.4, 0, 4.0, 1, true);
    else hueco(V, U, 1.5 + i * 5.4, 5.3 + i * 5.4, 3.4, 4.9, 3, false);
  }
  for (let i = 0; i < 7; i++) {
    const s = 1.6 + i * 5.8;
    hueco(S, Q, s, s + 4, 4.5, 5.7, 4, false);
    if (i % 2 === 1) hueco(S, Q, s, s + 4, 0, 3.9, 1, true);
  }

  // ---------- Roof equipment and skylights ----------
  [9, 14, 19, 24].forEach(x => {
    caja(x, x + 1.4, YR, YR + 0.25, 46, 72, 'metal', 0xa9b0b4);
    techo(x + 0.12, x + 1.28, 46.15, 71.85, YR + 0.28, 'vidrio', 0x8fa3ad);
  });
  caja(13, 15.4, 7.4, 8.5, 22, 23.8, 'metal', 0xa4a9ac);
  caja(17, 19.4, 7.4, 8.5, 25, 26.8, 'metal', 0xa4a9ac);
  caja(22, 23.6, 7.4, 8.3, 31, 32.6, 'metal', 0x989ea2);
}
