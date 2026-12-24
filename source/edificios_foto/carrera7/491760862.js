export const medidas = { ancho: 45.6, fondo: 27.5, alto: 39.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694c, BR2 = 0x98593f, BR3 = 0x8a5140, CREMA = 0xbdb4a0;
  const GL = 0x8fa9b8, GL2 = 0x4d5a62, MA = 0x4a3c34, COP = 0x7d5243, NEG = 0x2b2b2b;
  const N = 12, F = 2.8, H = N * F, HP = H + 0.9;
  const LB = 'ladrillo';

  // ---------- helpers ----------
  // vertical prism over a plan polygon (fan roof from the last point)
  function prisma(pts, y0, y1, mat, col, tapaAbajo){
    const n = pts.length;
    for (let i = 0; i < n; i++){
      const a = pts[i], b = pts[(i + 1) % n];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    const o = pts[n - 1];
    for (let i = 0; i < n - 2; i++){
      const a = pts[i], b = pts[i + 1], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      cuad([o[0], y1, o[1]], [a[0], y1, a[1]], [m[0], y1, m[1]], [b[0], y1, b[1]], mat, col);
      if (tapaAbajo) cuad([o[0], y0, o[1]], [a[0], y0, a[1]], [m[0], y0, m[1]], [b[0], y0, b[1]], mat, col);
    }
  }
  // point on an oblique wall p-q: s metres along, o metres outward
  function pt(p, q, s, o, y){
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    return [p[0] + dx / L * s + dz / L * o, y, p[1] + dz / L * s - dx / L * o];
  }
  function largo(p, q){
    return Math.sqrt((q[0] - p[0]) * (q[0] - p[0]) + (q[1] - p[1]) * (q[1] - p[1]));
  }
  function obox(p, q, s0, s1, o0, o1, y0, y1, mat, col){
    const P = (s, o, y) => pt(p, q, s, o, y);
    cuad(P(s0, o1, y0), P(s1, o1, y0), P(s1, o1, y1), P(s0, o1, y1), mat, col);
    cuad(P(s0, o0, y0), P(s1, o0, y0), P(s1, o0, y1), P(s0, o0, y1), mat, col);
    cuad(P(s0, o0, y1), P(s1, o0, y1), P(s1, o1, y1), P(s0, o1, y1), mat, col);
    cuad(P(s0, o0, y0), P(s1, o0, y0), P(s1, o1, y0), P(s0, o1, y0), mat, col);
    cuad(P(s0, o0, y0), P(s0, o1, y0), P(s0, o1, y1), P(s0, o0, y1), mat, col);
    cuad(P(s1, o0, y0), P(s1, o1, y0), P(s1, o1, y1), P(s1, o0, y1), mat, col);
  }
  function oven(p, q, s0, s1, y0, y1){
    obox(p, q, s0, s1, -0.02, 0.05, y0, y1, 'metal', MA);
    cuad(pt(p, q, s0 + 0.08, 0.07, y0 + 0.08), pt(p, q, s1 - 0.08, 0.07, y0 + 0.08),
         pt(p, q, s1 - 0.08, 0.07, y1 - 0.08), pt(p, q, s0 + 0.08, 0.07, y1 - 0.08), 'vidrio', GL);
  }
  // cheap window for the less visible faces
  function simple(cara, a0, a1, y0, y1, p){
    const s = (cara === 'fondo' || cara === 'der') ? 1 : -1;
    pano(cara, a0, a1, y0, y1, p + s * 0.02, 'metal', MA);
    pano(cara, a0 + 0.08, a1 - 0.08, y0 + 0.08, y1 - 0.08, p + s * 0.045, 'vidrio', GL);
  }
  // curved cream balcony between x0 and x1
  function balcon(x0, x1, z, fondoZ, bow, y, conBaranda){
    const n = 6, P = [];
    for (let i = 0; i <= n; i++){
      const t = i / n;
      P.push([x0 + (x1 - x0) * t, z - bow * Math.pow(Math.sin(Math.PI * t), 0.6)]);
    }
    const yb = y - 0.35, yt = y + 0.72;
    for (let i = 0; i < n; i++){
      const a = P[i], b = P[i + 1];
      cuad([a[0], yb, a[1]], [b[0], yb, b[1]], [b[0], yt, b[1]], [a[0], yt, a[1]], 'concreto', CREMA);
      cuad([a[0], yb, a[1]], [b[0], yb, b[1]], [b[0], yb, fondoZ], [a[0], yb, fondoZ], 'concreto', 0xa39b8a);
      const yf = conBaranda ? y : yt;
      cuad([a[0], yf, a[1]], [b[0], yf, b[1]], [b[0], yf, fondoZ], [a[0], yf, fondoZ], 'concreto', CREMA);
      if (conBaranda)
        cuad([a[0], yt + 0.26, a[1]], [b[0], yt + 0.26, b[1]], [b[0], yt + 0.33, b[1]], [a[0], yt + 0.33, a[1]], 'metal', NEG);
    }
    if (conBaranda) for (let i = 1; i < n; i += 2)
      caja(P[i][0] - 0.025, P[i][0] + 0.025, yt - 0.05, yt + 0.33, P[i][1], P[i][1] + 0.05, 'metal', NEG);
  }

  // ---------- plan ----------
  const XL = 0.6, XR = 45, ZR = 9.5;
  const A = [15.2, 0.3], B = [19, 4.2], C = [21.4, 5.4], D = [26.2, 9.3];

  // ---------- main volumes ----------
  caja(XL, 11, 0, H, 0, 18, LB, BR);
  caja(11, 13.5, 0, H, 1.6, 18, LB, BR);
  caja(13.5, 15.2, 0, H, 0.3, 11, LB, BR);
  prisma([A, B, C, D, [26.2, 11], [15.2, 11]], 0, H, LB, BR);
  caja(13.5, 28.4, 0, H, 10.9, 22, LB, BR);
  caja(28.4, XR, 0, H, ZR, 27, LB, BR);

  // ---------- roof surfaces ----------
  techo(XL, 13.5, 1.7, 18, H + 0.03, 'concreto', 0x8d8880);
  techo(13.5, 28.4, 11, 22, H + 0.03, 'concreto', 0x8d8880);
  techo(28.4, XR, ZR, 27, H + 0.03, 'concreto', 0x8d8880);

  // ---------- parapets ----------
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, H, HP, z0, z1, LB, BR);
    caja(x0, x1, HP, HP + 0.1, z0, z1, 'concreto', COP);
  };
  par(XL, 11, 0, 0.3);
  par(XL, XL + 0.3, 0.3, 18);
  par(XL + 0.3, 13.5, 17.7, 18);
  par(11, 13.5, 1.6, 1.9);
  par(13.5, 13.8, 18, 22);
  par(13.8, 28.4, 21.7, 22);
  par(26.2, 28.4, 10.9, 11.2);
  par(28.4, XR, ZR, ZR + 0.3);
  par(XR - 0.3, XR, ZR + 0.3, 27);
  par(28.4, XR - 0.3, 26.7, 27);
  par(28.4, 28.7, 22, 26.7);
  const tramos = [[A, B], [B, C], [C, D]];
  for (const t of tramos){
    const L = largo(t[0], t[1]);
    obox(t[0], t[1], 0, L, -0.3, 0, H, HP, LB, BR);
    obox(t[0], t[1], 0, L, -0.32, 0.04, HP, HP + 0.1, 'concreto', COP);
  }

  // ---------- the two tall brick fins ----------
  const aleta = (pts, y1) => {
    prisma(pts, 0, y1 - 0.75, LB, BR);
    let cx = 0, cz = 0;
    for (const p of pts){ cx += p[0] / pts.length; cz += p[1] / pts.length; }
    const g = pts.map(p => [cx + (p[0] - cx) * 1.14, cz + (p[1] - cz) * 1.14]);
    prisma(g, y1 - 0.75, y1, LB, BR3, true);
  };
  aleta([[13.5, 1.5], [15.3, -0.05], [16.0, 0.65], [14.2, 2.3]], 39.4);
  aleta([[28.4, 10.4], [29.2, 8.8], [30.05, 9.3], [29.3, 11]], 38.7);

  // ---------- storeys ----------
  for (let i = 0; i < N; i++){
    const y = i * F, v0 = y + 0.85, v1 = y + 2.35, pb = i === 0;

    // brick string courses at each slab
    if (!pb){
      caja(XL, 11, y - 0.12, y + 0.12, -0.07, 0, LB, BR2);
      caja(30.05, XR, y - 0.12, y + 0.12, ZR - 0.07, ZR, LB, BR2);
      caja(XL - 0.07, XL, y - 0.12, y + 0.12, 0, 18, LB, BR2);
      caja(XR, XR + 0.07, y - 0.12, y + 0.12, ZR, 27, LB, BR2);
      for (const t of tramos){
        const s0 = t[0] === A ? 1.1 : 0;
        obox(t[0], t[1], s0, largo(t[0], t[1]), 0, 0.09, y - 0.12, y + 0.12, LB, BR2);
      }
    }

    // left wing, front: wide window + small four-pane window
    ventana('frente', 2.3, 4.9, v0, v1, 0, {vidrio: GL, marco: MA});
    ventana('frente', 6.5, 7.75, v0 + 0.2, v1, 0, {vidrio: GL2, marco: MA, nx: 2, ny: 2});

    // oblique front
    oven(A, B, 1.35, 4.95, pb ? 0.5 : v0 - 0.1, v1 + 0.05);
    oven(B, C, 0.9, 1.75, v0 + 0.3, v1 - 0.1);
    oven(C, D, 0.35, 2.95, v0 - 0.1, v1 + 0.05);
    oven(C, D, 3.25, 5.85, v0 - 0.1, v1 + 0.05);

    // right wing, front: wide, small, wide, wide
    ventana('frente', 30.5, 33.4, v0, v1, ZR, {vidrio: GL, marco: MA});
    if (!pb) ventana('frente', 35.0, 35.95, v0 + 0.3, v1 - 0.1, ZR, {vidrio: GL2, marco: MA});
    ventana('frente', 37.6, 40.6, v0, v1, ZR, {vidrio: GL, marco: MA});
    ventana('frente', 41.4, 44.3, v0, v1, ZR, {vidrio: GL, marco: MA});

    // recessed balcony doors
    ventana('frente', 11.25, 13.3, y + 0.1, y + 2.3, 1.6, {vidrio: GL2, marco: NEG});
    ventana('frente', 26.45, 28.2, y + 0.1, y + 2.3, 10.9, {vidrio: GL2, marco: NEG});

    // curved balconies
    if (!pb){
      balcon(11, 13.5, 0, 1.6, 0.85, y, true);
      balcon(26.2, 28.4, 9.35, 10.9, 1.1, y, true);
    }

    // left side: projecting glazed bay and windows
    caja(0.08, XL, pb ? 0 : y - 0.35, y + 0.85, 1.2, 4.8, LB, BR);
    caja(0.14, XL, y + 0.85, y + 2.45, 1.3, 4.7, 'vidrio', GL);
    ventana('izq', 6.8, 9.4, v0, v1, XL, {vidrio: GL, marco: MA});
    simple('izq', 11, 12, v0 + 0.3, v1, XL);
    ventana('izq', 13.6, 16.4, v0, v1, XL, {vidrio: GL, marco: MA});

    // right side
    simple('der', 11, 13.8, v0, v1, XR);
    simple('der', 15.8, 16.8, v0 + 0.3, v1, XR);
    simple('der', 18.6, 21.4, v0, v1, XR);
    simple('der', 23, 25.6, v0, v1, XR);

    // back
    simple('fondo', 2, 4.8, v0, v1, 18);
    simple('fondo', 6.3, 7.3, v0 + 0.3, v1, 18);
    simple('fondo', 8.8, 11.6, v0, v1, 18);
    simple('fondo', 15.5, 18.3, v0, v1, 22);
    simple('fondo', 20, 21, v0 + 0.3, v1, 22);
    simple('fondo', 23, 25.8, v0, v1, 22);
    simple('fondo', 30.5, 33.3, v0, v1, 27);
    simple('fondo', 35.2, 36.2, v0 + 0.3, v1, 27);
    simple('fondo', 38, 40.6, v0, v1, 27);
    simple('fondo', 41.6, 44.2, v0, v1, 27);
    simple('izq', 23.4, 25.4, v0, v1, 28.4);
  }

  // cream caps closing the balcony columns
  balcon(11, 13.5, 0, 1.6, 0.85, H, false);
  balcon(26.2, 28.4, 9.35, 10.9, 1.1, H, false);
  // bay caps on the left side
  caja(0.08, XL, H - 0.35, H + 0.25, 1.2, 4.8, LB, BR2);

  // ---------- entrance, right wing ground floor ----------
  ventana('frente', 34.3, 36.7, 0.05, 2.3, ZR, {vidrio: GL2, marco: NEG, nx: 2});
  caja(33.9, 37.1, 2.36, 2.62, ZR - 1.3, ZR, 'concreto', CREMA);
  caja(33.95, 34.2, 0, 2.36, ZR - 1.2, ZR - 0.95, 'concreto', CREMA);
  caja(36.8, 37.05, 0, 2.36, ZR - 1.2, ZR - 0.95, 'concreto', CREMA);

  // ---------- rooftop volumes ----------
  const atico = (x0, x1, z0, z1, h) => {
    caja(x0, x1, H, H + h, z0, z1, LB, BR3);
    caja(x0 - 0.12, x1 + 0.12, H + h, H + h + 0.15, z0 - 0.12, z1 + 0.12, 'concreto', COP);
  };
  atico(4, 11, 7, 15, 2.3);
  atico(16.5, 25.5, 13, 20, 2.5);
  atico(32, 42, 14, 23, 2.4);
  atico(35, 39, 16, 21, 3.3);
  ventana('frente', 5, 10, H + 0.6, H + 2, 7, {vidrio: GL, marco: MA, nx: 3});
  ventana('frente', 18, 24, H + 0.6, H + 2.1, 13, {vidrio: GL, marco: MA, nx: 3});
  ventana('frente', 33, 41, H + 0.6, H + 2, 14, {vidrio: GL, marco: MA, nx: 4});
  // stepped crest on the right wing
  caja(31.2, 33.6, H, HP + 0.55, ZR + 0.3, ZR + 1.5, LB, BR3);
  caja(34.6, 36.2, H, HP + 0.4, ZR + 0.3, ZR + 1.5, LB, BR3);
  caja(42.6, 44.7, H, HP + 0.95, ZR + 0.3, ZR + 1.8, LB, BR3);
  // planted roof terraces
  caja(1.6, 9.8, H, HP + 0.65, 0.5, 1.5, 'liso', 0x46563a);
  caja(1.1, 2, H, HP + 0.5, 2, 9, 'liso', 0x4d5d3e);
  obox(B, C, 0.2, 2.5, -1.3, -0.45, H, HP + 0.45, 'liso', 0x4d5d3e);
  obox(C, D, 0.3, 5.2, -1.3, -0.45, H, HP + 0.5, 'liso', 0x46563a);
}
