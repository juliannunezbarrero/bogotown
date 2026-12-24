export const medidas = { ancho: 20.9, fondo: 10.3, alto: 16.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb8734b, NEG = 0x27282c, MAR = 0x1b1c1f, CON = 0xa39b8b, GRIS = 0x8d8b86;
  const PERS = 0x8e9294, PERL = 0x73777a, TILE = 0x93604a, TECHO = 0x77756f;
  const VID = [0x6fa080, 0x7fae8c, 0x5c8a70, 0x86ad93, 0x648f7c];
  const YB = 3.3, YR = 14.75, YT = 15.1, PISO = 2.75, V0 = 4.1, VH = 1.9;
  const CX = 7.5, CZ = 5.6, X0 = 0.15, ZB = 10.2, XR = 20.9;

  // ---------- helpers for walls of any orientation ----------
  const pt = (A, B, u, y, off) => {
    const dx = B[0] - A[0], dz = B[1] - A[1], l = Math.sqrt(dx * dx + dz * dz);
    return [A[0] + dx * u + dz / l * off, y, A[1] + dz * u - dx / l * off];
  };
  const largo = (A, B) => Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1]));
  const q = (A, B, u0, u1, y0, y1, off, mat, col) =>
    cuad(pt(A, B, u0, y0, off), pt(A, B, u1, y0, off), pt(A, B, u1, y1, off), pt(A, B, u0, y1, off), mat, col);
  const canto = (A, B, u, y0, y1, o0, o1, mat, col) =>
    cuad(pt(A, B, u, y0, o0), pt(A, B, u, y0, o1), pt(A, B, u, y1, o1), pt(A, B, u, y1, o0), mat, col);
  const plano = (A, B, y, o0, o1, mat, col) =>
    cuad(pt(A, B, 0, y, o0), pt(A, B, 1, y, o0), pt(A, B, 1, y, o1), pt(A, B, 0, y, o1), mat, col);

  // ---------- street outline: left side, curved corner, front ----------
  const segs = [];
  let z = ZB;
  [[0.5, 0], [1.45, 1], [0.75, 0], [1.45, 1], [0.45, 0]].forEach(s => {
    segs.push({ A: [X0, z], B: [X0, z - s[0]], w: s[1] });
    z -= s[0];
  });
  const RX = CX - X0, RZ = CZ;
  const N = 400, acum = [0];
  const elip = (t, rx, rz) => [CX - rx * Math.cos(t), CZ - rz * Math.sin(t)];
  for (let i = 1; i <= N; i++) {
    const h = Math.PI / 2 / N;
    acum.push(acum[i - 1] + largo(elip((i - 1) * h, RX, RZ), elip(i * h, RX, RZ)));
  }
  const anchos = [1.35, 0.87, 1.35, 0.87, 1.35, 0.87, 1.35, 0.87, 1.35];
  let suma = 0;
  anchos.forEach(a => { suma += a; });
  const c = [], g = [];
  let ac = 0;
  for (let i = 0; i <= 9; i++) {
    const meta = ac / suma * acum[N];
    let k = 0;
    while (k < N && acum[k] < meta - 1e-6) k++;
    const t = i === 9 ? Math.PI / 2 : k * Math.PI / 2 / N;
    c.push(elip(t, RX, RZ));
    g.push(elip(t, RX - 0.45, RZ - 0.45));
    if (i < 9) ac += anchos[i];
  }
  for (let i = 0; i < 9; i++) segs.push({ A: c[i], B: c[i + 1], w: i % 2 === 0 ? 1 : 0 });
  segs.push({ A: [CX, 0], B: [10.5, 0], w: 0 });
  for (let i = 0; i < 5; i++) {
    const x = 10.5 + i * 2.08;
    segs.push({ A: [x, 0], B: [x + 1.42, 0], w: 1 });
    segs.push({ A: [x + 1.42, 0], B: [i === 4 ? XR : x + 2.08, 0], w: 0 });
  }

  // ---------- solid massing ----------
  caja(CX, XR, YB, YR, 0.1, ZB, 'ladrillo', 0xa96a48);
  caja(X0 + 0.1, CX, YB, YR, CZ, ZB, 'ladrillo', 0xa96a48);
  caja(2.9, CX, 0, YR, 2.2, CZ, 'liso', NEG);
  caja(CX, XR, 0, YB, 0.6, ZB, 'ladrillo', TILE);
  caja(0.6, CX, 0, YB, CZ, ZB, 'ladrillo', TILE);

  // roof surface and soffit
  techo(CX, XR, 0.1, ZB, YR + 0.01, 'concreto', TECHO);
  techo(X0 + 0.1, CX, CZ, ZB, YR + 0.01, 'concreto', TECHO);
  const abanico = (y, k, col) => {
    const p = i => [CX + (c[i][0] - CX) * k, y, CZ + (c[i][1] - CZ) * k];
    const o = [CX, y, CZ];
    for (let i = 0; i < 8; i += 2) cuad(o, p(i), p(i + 1), p(i + 2), 'concreto', col);
    const u = p(9);
    cuad(o, p(8), u, [(o[0] + u[0]) / 2, y, (o[2] + u[2]) / 2], 'concreto', col);
  };
  abanico(YR + 0.01, 0.98, TECHO);
  abanico(YB, 1, 0x4a4643);

  // ---------- upper floors: brick piers and dark window bays ----------
  let nv = 0;
  segs.forEach((s, si) => {
    const A = s.A, B = s.B, L = largo(A, B);
    plano(A, B, YB, 0, -0.6, 'liso', 0x4a4643);
    if (!s.w) {
      q(A, B, 0, 1, YB, YT, 0, 'ladrillo', LAD);
      canto(A, B, 0, YB, YT, 0, -0.2, 'ladrillo', LAD);
      canto(A, B, 1, YB, YT, 0, -0.2, 'ladrillo', LAD);
    } else {
      const e = 0.03 / L;
      q(A, B, -e, 1 + e, YB, YT, -0.08, 'liso', NEG);
      for (let f = 0; f < 4; f++) {
        const y0 = V0 + f * PISO, y1 = y0 + VH, m = 0.04 / L, b = 0.06 / L;
        q(A, B, m, 1 - m, y0, y1, -0.055, 'vidrio', VID[(si * 3 + f * 2) % 5]);
        const o = -0.02;
        q(A, B, 0, m + b, y0, y1, o, 'metal', MAR);
        q(A, B, 1 - m - b, 1, y0, y1, o, 'metal', MAR);
        q(A, B, 0, 1, y0 - 0.03, y0 + 0.05, o, 'metal', MAR);
        q(A, B, 0, 1, y1 - 0.05, y1 + 0.03, o, 'metal', MAR);
        q(A, B, 0, 1, y0 + VH * 0.74, y0 + VH * 0.74 + 0.05, o, 'metal', MAR);
        q(A, B, 0, 1, y0 + VH * 0.36, y0 + VH * 0.36 + 0.045, o, 'metal', MAR);
        const v = (si + f) % 2 ? 0.68 : 0.32;
        q(A, B, v - 0.02 / L, v + 0.02 / L, y0, y0 + VH * 0.74, o, 'metal', MAR);
        plano(A, B, y0 - 0.03, -0.08, 0, 'metal', MAR);
        // a few casements standing open
        if (si > 14 && nv % 5 === 1) {
          const h = pt(A, B, 0.96, 0, -0.02), w = pt(A, B, 0.78, 0, 0.42);
          const ya = y0 + VH * 0.36, yb = y0 + VH * 0.74;
          cuad([h[0], ya, h[2]], [w[0], ya, w[2]], [w[0], yb, w[2]], [h[0], yb, h[2]], 'vidrio', 0x7d9a8c);
          cuad([h[0], yb, h[2]], [w[0], yb, w[2]], [w[0], yb + 0.05, w[2]], [h[0], yb + 0.05, h[2]], 'metal', MAR);
          cuad([h[0], ya - 0.05, h[2]], [w[0], ya - 0.05, w[2]], [w[0], ya, w[2]], [h[0], ya, h[2]], 'metal', MAR);
        }
        nv++;
      }
    }
    // parapet: inner face and coping
    q(A, B, 0, 1, YR, YT, -0.25, 'concreto', GRIS);
    plano(A, B, YT, 0, -0.25, 'liso', s.w ? NEG : 0x9a6044);
  });

  // paired small windows in the wide brick panel
  for (let f = 0; f < 4; f++) {
    const y = V0 + f * PISO + 0.5;
    ventana('frente', 8.3, 8.72, y, y + 1.05, 0, { vidrio: 0x55685f, marco: MAR, grosor: 0.05 });
    ventana('frente', 9.4, 9.82, y, y + 1.05, 0, { vidrio: 0x55685f, marco: MAR, grosor: 0.05 });
    if (f !== 1) inclinado(9.43, 9.79, y + 0.08, -0.28, y + 0.95, -0.03, 'vidrio', 0x6b7d75);
  }

  // ---------- ground floor ----------
  const persiana = (A, B, off) => {
    q(A, B, 0, 1, 0, 2.95, off, 'metal', PERS);
    for (let k = 1; k < 15; k++) q(A, B, 0, 1, k * 0.196, k * 0.196 + 0.03, off + 0.008, 'metal', PERL);
    q(A, B, 0, 1, 0, 0.09, off + 0.015, 'metal', 0x5c5f61);
    q(A, B, 0, 1, 2.95, YB, off + 0.03, 'liso', 0x3a3532);
    canto(A, B, 0, 0, YB, 0.06, -0.25, 'metal', 0x55504b);
    canto(A, B, 1, 0, YB, 0.06, -0.25, 'metal', 0x55504b);
  };
  const pilar = (A, B, mat, col) => {
    q(A, B, 0, 1, 0, YB, 0.05, mat, col);
    canto(A, B, 0, 0, YB, 0.05, -0.3, mat, col);
    canto(A, B, 1, 0, YB, 0.05, -0.3, mat, col);
  };
  // curved corner
  persiana(g[0], g[3], 0);
  pilar(g[3], g[4], 'ladrillo', TILE);
  persiana(g[4], g[7], 0);
  pilar(g[7], g[8], 'ladrillo', TILE);
  persiana(g[8], g[9], 0);

  // graffiti on the two large shutters
  const trazo = (A, B, pts, w, col) => {
    const L = largo(A, B);
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      cuad(pt(A, B, (a[0] + nx) / L, a[1] + ny, 0.02), pt(A, B, (b[0] + nx) / L, b[1] + ny, 0.02),
        pt(A, B, (b[0] - nx) / L, b[1] - ny, 0.02), pt(A, B, (a[0] - nx) / L, a[1] - ny, 0.02), 'liso', col);
    }
  };
  const arco = [];
  for (let i = 0; i <= 12; i++) {
    const t = 2.7 + i * 0.36;
    arco.push([1.3 + 0.48 * Math.cos(t), 1.4 + 0.45 * Math.sin(t)]);
  }
  trazo(g[0], g[3], arco, 0.045, 0x26282b);
  trazo(g[0], g[3], [[0.95, 2.0], [1.2, 2.1], [1.15, 1.85], [1.0, 1.75], [1.3, 1.65], [1.45, 1.5]], 0.045, 0x26282b);
  const L2 = largo(g[4], g[7]);
  [[0.35, 0.8], [1.75, 0.75]].forEach(o => {
    const P = (x, y) => pt(g[4], g[7], (o[0] + x) / L2, o[1] + y, 0.016);
    cuad(P(0.2, 0), P(0.8, 0.15), P(0.95, 0.75), P(0.1, 0.6), 'liso', 0x3f6470);
    cuad(P(0, 0.55), P(0.55, 0.45), P(0.75, 1.05), P(0.2, 1.1), 'liso', 0x35535f);
    const x = o[0], y = o[1];
    trazo(g[4], g[7], [[x + 0.2, y], [x + 0.8, y + 0.15], [x + 0.95, y + 0.75], [x + 0.75, y + 1.05],
      [x + 0.2, y + 1.1], [x, y + 0.55], [x + 0.35, y + 0.5], [x + 0.2, y]], 0.04, 0x9fc7a4);
    trazo(g[4], g[7], [[x + 0.3, y + 0.85], [x + 0.6, y + 0.7], [x + 0.45, y + 0.4], [x + 0.7, y + 0.35]], 0.035, 0x9fc7a4);
  });

  // front: concrete and brick columns with narrower shutters
  caja(7.5, 7.92, 0, YB, 0.4, 0.62, 'concreto', CON);
  persiana([7.92, 0.57], [9.95, 0.57], 0);
  caja(9.95, 10.5, 0, YB, 0.4, 0.62, 'concreto', 0xb0a58f);
  for (let i = 0; i < 5; i++) {
    const x = 10.5 + i * 2.08;
    if (i === 2) {
      // pedestrian entrance
      pano('frente', x, x + 1.42, 0, YB, 0.58, 'metal', 0x2d2b2a);
      ventana('frente', x + 0.1, x + 1.32, 2.25, 2.9, 0.58, { vidrio: 0x5a6b66, marco: MAR, nx: 2 });
      ventana('frente', x + 0.1, x + 1.32, 0.05, 2.15, 0.58, { vidrio: 0x3d4a48, marco: 0x4a4038, nx: 2, ny: 2 });
    } else {
      persiana([x, 0.57], [x + 1.42, 0.57], 0);
    }
    caja(x + 1.42, i === 4 ? XR : x + 2.08, 0, YB, 0.4, 0.62, 'ladrillo', TILE);
  }

  // left side: tiled wall with a metal door and a plinth
  pano('izq', 8.3, 9.6, 0, 2.6, 0.58, 'metal', 0x4b4845);
  ventana('izq', 8.35, 9.55, 2.0, 2.55, 0.58, { vidrio: 0x5a6b66, marco: MAR, nx: 3 });
  caja(0.54, 0.62, 0, 0.35, 5.6, 8.25, 'concreto', 0x7d7067);
  caja(0.5, 0.62, 0, YB, 5.6, 5.95, 'ladrillo', 0x9d694f);

  // ---------- rear wall ----------
  rejilla(1.2, 19.8, V0 - 0.4, V0 - 0.4 + 4 * PISO, 6, 4, (a0, a1, y0, y1) => {
    const m = (a0 + a1) / 2;
    ventana('fondo', m - 0.6, m + 0.6, y0 + 0.7, y0 + 1.95, ZB, { vidrio: 0x6d8f7f, marco: MAR, nx: 2 });
  });

  // ---------- roof ----------
  caja(0.4, XR, YR, YT, ZB - 0.18, ZB, 'concreto', GRIS);
  caja(XR - 0.18, XR, YR, YT, 0.25, ZB - 0.18, 'concreto', GRIS);
  caja(0.4, 3.6, YR, 15.85, 8.0, ZB - 0.01, 'concreto', 0x96938c);
  techo(0.4, 3.6, 8.0, ZB - 0.01, 15.86, 'concreto', 0x6d6b66);
  pano('der', 8.5, 9.3, YR, 15.7, 3.61, 'metal', 0x4b4845);
  // light metal frame seen above the right half of the front
  [16.8, 17.7, 18.6].forEach(x => {
    caja(x, x + 0.05, YR, 16.2, 0.5, 0.55, 'metal', 0x3a3c3e);
    caja(x, x + 0.05, YR, 16.2, 1.7, 1.75, 'metal', 0x3a3c3e);
    caja(x, x + 0.05, 16.15, 16.2, 0.55, 1.7, 'metal', 0x3a3c3e);
  });
  [15.45, 15.8, 16.15].forEach(y => {
    caja(16.8, 18.65, y, y + 0.05, 0.5, 0.55, 'metal', 0x3a3c3e);
    caja(16.8, 18.65, y, y + 0.05, 1.7, 1.75, 'metal', 0x3a3c3e);
  });
}
