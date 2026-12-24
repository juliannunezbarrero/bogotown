export const medidas = { ancho: 18, fondo: 10.1, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8715a, BR2 = 0x8c5a47, BRD = 0x774a3a, CO = 0x77736a, VE = 0x2c4638;
  const VI = 0x4d5d61, VC = 0x8b9a9a, OS = 0x3b3a38, ZB = 10.0;
  const XL = 3.4, XR = 14.5, RL = 6.4, RR = 11.3, ZR = 1.8, H = 14.3;

  // ---------- ground floor: recessed walls behind brick piers ----------
  caja(0, 6.1, 0, 3.2, 1.1, ZB, 'ladrillo', BR2);
  caja(6.1, 11.8, 0, 3.2, 1.6, ZB, 'ladrillo', BR2);
  caja(11.8, 18, 0, 3.2, 1.9, ZB, 'ladrillo', BRD);
  const piers = [[0, 0.75, 1.1], [2.95, 3.6, 1.1], [5.65, 6.55, 1.6], [11.5, 12.4, 1.9], [14.5, 15.4, 1.9], [17.3, 18, 1.9]];
  for (const [a, b, z] of piers) {
    caja(a, b, 0, 3.2, 0, z, 'ladrillo', BR);
    // stepped brick capitals
    caja(Math.max(0, a - 0.28), Math.min(18, b + 0.28), 2.65, 3.2, 0.01, 0.75, 'ladrillo', BR);
  }
  // soffit of the arcade
  cuad([0, 3.19, 0.01], [18, 3.19, 0.01], [18, 3.19, 1.95], [0, 3.19, 1.95], 'liso', 0x6b4a3d);

  // wooden garage doors with diagonal boards
  const puerta = (x0, x1, y1, p) => {
    pano('frente', x0, x1, 0.03, y1, p - 0.02, 'liso', 0x8b5b35);
    const m = (x0 + x1) / 2, w = m - x0, h = y1 - 0.03;
    for (let k = 0; k < 2; k++) {
      for (let c = -w + 0.12; c < h - 0.08; c += 0.19) {
        const u0 = Math.max(0, -c), u1 = Math.min(w, h - 0.04 - c);
        if (u1 - u0 < 0.05) continue;
        const X = u => (k === 0 ? m - u : m + u);
        const z = p - 0.035;
        const ya = 0.03 + c + u0, yb = 0.03 + c + u1;
        cuad([X(u0), ya, z], [X(u1), yb, z], [X(u1), yb + 0.035, z], [X(u0), ya + 0.035, z], 'liso', 0x573419);
      }
    }
    caja(m - 0.025, m + 0.025, 0.03, y1, p - 0.05, p, 'liso', 0x4a2d18);
    caja(x0, x1, y1, y1 + 0.1, p - 0.07, p, 'liso', 0x5a3a22);
  };
  puerta(0.75, 2.95, 2.5, 1.1);
  puerta(3.6, 5.65, 2.5, 1.1);

  // glazed entrance and sign
  ventana('frente', 6.6, 7.6, 0.05, 2.4, 1.6, { vidrio: 0x27302f, marco: 0x24231f, nx: 1, ny: 1 });
  ventana('frente', 7.6, 10.5, 0.05, 2.4, 1.6, { vidrio: 0x344041, marco: 0x24231f, nx: 2, ny: 1 });
  caja(7.65, 10.45, 1.12, 1.24, 1.52, 1.6, 'metal', 0xa9adab);
  caja(6.55, 10.8, 2.42, 2.78, 1.3, 1.6, 'liso', 0xa87632);
  aviso('frente', 6.6, 10.75, 2.44, 2.76, 1.28, '040-61  LOS ROBLES', { fondo: 0xb07c36, tinta: 0x2a1c10 });
  aviso('frente', 3.13, 3.4, 2.0, 2.25, -0.02, '61', { fondo: 0xd8d5c8, tinta: 0x222222 });

  // ---------- main masses ----------
  caja(0, 18, 3.2, 6.6, 0, ZB, 'ladrillo', BR);
  caja(0, XL, 6.6, H, 0, ZB, 'ladrillo', BR);
  caja(XR, 18, 6.6, H, 0, ZB, 'ladrillo', BR);
  caja(XL, RL, 6.6, 11.7, 0, ZR, 'ladrillo', BR);
  caja(RR, XR, 6.6, 11.7, 0, ZR, 'ladrillo', BR);
  caja(XL, XR, 6.6, H, ZR, 2.1, 'concreto', CO);
  caja(XL, XR, 6.6, H, 2.1, ZB, 'ladrillo', BR);

  // continuous soldier course over the arcade
  caja(0, 18, 3.2, 3.42, -0.03, 0.02, 'ladrillo', BR2);
  // copings
  caja(3.4, RL, 11.62, 11.72, -0.03, 0.1, 'ladrillo', BR2);
  caja(RR, XR, 11.62, 11.72, -0.03, 0.1, 'ladrillo', BR2);
  caja(RL, RR, 6.5, 6.62, -0.03, 0.12, 'ladrillo', BR2);

  // ---------- brick-wall windows ----------
  const vent = (c, y, w, vid) => {
    const a = c - w / 2, b = c + w / 2;
    ventana('frente', a, b, y, y + 1.5, 0, { vidrio: vid, marco: VE, grosor: 0.06, nx: 4, ny: 3 });
    caja(a - 0.08, b + 0.08, y + 1.5, y + 1.72, -0.025, 0.02, 'ladrillo', BR2);
    caja(a - 0.08, b + 0.08, y - 0.12, y, -0.07, 0.02, 'ladrillo', BR2);
  };
  const cols = [1.7, 4.55, 7.55, 10.5, 13.4, 16.3];
  for (let i = 0; i < 6; i++) vent(cols[i], 4.1, i === 0 ? 1.65 : 1.85, i % 2 ? VC : VI);
  for (let f = 1; f < 4; f++) {
    vent(1.6, 4.1 + f * 2.6, 1.5, f === 2 ? VC : VI);
    vent(16.4, 4.1 + f * 2.6, 1.6, f === 2 ? VC : VI);
  }

  // ---------- central recess: terrace and stepped glazing ----------
  techo(RL, RR, 0, ZR, 6.62, 'concreto', 0x8a7f74);
  baranda('frente', RL, RR, 6.62, 0.08, { alto: 0.9, color: VE, vidrio: 0x9fb4b0 });
  ventana('frente', 6.5, 8.35, 6.68, 8.5, ZR, { vidrio: VI, marco: VE, nx: 3, ny: 2 });
  ventana('frente', 8.65, 10.2, 6.68, 8.5, ZR, { vidrio: VI, marco: VE, nx: 3, ny: 2 });
  ventana('frente', 6.5, 8.35, 9.2, 10.95, ZR, { vidrio: VC, marco: VE, nx: 3, ny: 3 });
  ventana('frente', 8.65, 10.2, 9.2, 10.95, ZR, { vidrio: VI, marco: VE, nx: 3, ny: 3 });
  // concrete slab edges and column
  caja(RL, 10.2, 8.55, 9.1, 1.6, ZR, 'concreto', CO);
  caja(RL, 10.2, 11.05, 11.5, 1.5, ZR, 'concreto', CO);
  caja(8.36, 8.64, 6.62, 11.5, 1.55, ZR, 'concreto', 0x6b675f);

  // oblique bay on the right of the recess
  const A = [10.2, 1.8], B = [11.3, 0.7];
  const obl = (t0, t1, y0, y1, d, mat, col) => {
    const P = (t, y) => [A[0] + (B[0] - A[0]) * t - d, y, A[1] + (B[1] - A[1]) * t - d];
    cuad(P(t0, y0), P(t1, y0), P(t1, y1), P(t0, y1), mat, col);
  };
  obl(0, 1, 6.62, 11.7, 0, 'concreto', CO);
  for (const [y0, y1] of [[6.75, 8.5], [9.2, 10.95]]) {
    obl(0.06, 0.94, y0, y1, 0.02, 'vidrio', VI);
    for (let k = 0; k <= 3; k++) {
      const t = 0.06 + k * 0.28;
      obl(t, t + 0.04, y0, y1, 0.04, 'metal', VE);
    }
    for (let k = 0; k <= 2; k++) {
      const y = y0 + k * (y1 - y0 - 0.06) / 2;
      obl(0.06, 0.94, y, y + 0.06, 0.04, 'metal', VE);
    }
  }
  cuad([10.2, 11.7, 1.8], [11.3, 11.7, 1.8], [11.3, 11.7, 0.7], [11.2, 11.7, 0.8], 'concreto', CO);
  aviso('frente', 9.0, 10.05, 10.0, 10.65, 1.7, 'VENTA', { fondo: 0xf0eeee, tinta: 0xb02035 });

  // ---------- top-floor glass rooms with sloping glass roofs ----------
  const inv = (x0, x1, z0, y0, y1, y2, nx, ny, vid) => {
    caja(x0, x1, y0, y1, z0, ZR, 'vidrio', vid);
    ventana('frente', x0, x1, y0, y1, z0, { vidrio: vid, marco: VE, grosor: 0.06, nx: nx, ny: ny });
    inclinado(x0, x1, y1, z0, y2, ZR, 'vidrio', 0x6d7e7a);
    for (const x of [x0, x1])
      cuad([x, y1, z0], [x, y1, ZR], [x, y2, ZR], [x, y1 + 0.02, z0], 'vidrio', vid);
    for (let i = 0; i <= nx; i++) {
      const x = x0 + (x1 - x0 - 0.05) * i / nx;
      inclinado(x, x + 0.05, y1 + 0.02, z0, y2 + 0.02, ZR, 'metal', VE);
    }
    caja(x0, x1, y1 - 0.03, y1 + 0.05, z0 - 0.05, z0 + 0.05, 'metal', VE);
  };
  inv(XL, RL, 0.12, 11.7, 13.15, 13.75, 6, 2, 0xa3adab);
  ventana('der', 0.15, 1.75, 11.72, 13.1, RL, { vidrio: VC, marco: VE, nx: 3, ny: 2 });
  inv(RL + 0.1, 8.4, 1.0, 11.5, 13.0, 13.5, 4, 3, VI);
  caja(RL + 0.1, 8.4, 11.3, 11.5, 1.0, ZR, 'concreto', CO);
  ventana('frente', 8.6, 11.2, 11.65, 13.4, ZR, { vidrio: VI, marco: VE, nx: 5, ny: 2 });
  inv(RR, XR, 0.12, 11.7, 13.3, 13.95, 7, 1, 0x65746f);
  ventana('izq', 0.15, 1.75, 11.72, 13.25, RR, { vidrio: 0x65746f, marco: VE, nx: 3, ny: 1 });
  // concrete roof fascia
  caja(XL, XR, 13.95, 14.4, 1.65, 2.0, 'concreto', 0x6f6b63);

  // ---------- roofs ----------
  techo(XL, XR, 2.0, ZB, H + 0.02, 'concreto', 0x77736d);
  for (const [a, b] of [[0, 2.45], [15.45, 18]]) {
    techo(a, b, 0, ZB, H + 0.02, 'concreto', 0x6b6763);
    caja(a, b, H, H + 0.12, 0, 0.2, 'metal', OS);
  }
  caja(0, 0.2, H, H + 0.12, 0.2, ZB, 'metal', OS);
  caja(17.8, 18, H, H + 0.12, 0.2, ZB, 'metal', OS);
  caja(0.2, 17.8, H, H + 0.2, ZB - 0.2, ZB, 'ladrillo', BR2);
  // low dark roofs leaning against the chimney walls
  cuad([0.2, H + 0.05, 0.5], [2.45, H + 0.55, 0.5], [2.45, H + 0.55, 5], [0.2, H + 0.05, 5], 'metal', OS);
  cuad([17.8, H + 0.05, 0.5], [15.45, H + 0.55, 0.5], [15.45, H + 0.55, 5], [17.8, H + 0.05, 5], 'metal', OS);
  cuad([0.2, H, 0.5], [2.45, H, 0.5], [2.45, H + 0.55, 0.5], [0.2, H + 0.05, 0.5], 'ladrillo', BR2);
  cuad([17.8, H, 0.5], [15.45, H, 0.5], [15.45, H + 0.55, 0.5], [17.8, H + 0.05, 0.5], 'ladrillo', BR2);
  // stair / tank volume and vent
  caja(7.4, 10.6, H, 15.5, 6.2, 9.2, 'ladrillo', BR2);
  techo(7.4, 10.6, 6.2, 9.2, 15.52, 'concreto', 0x77736d);
  caja(8.55, 8.75, H, 15.25, 2.6, 2.8, 'metal', 0x3f6f60);
  caja(8.48, 8.82, 15.25, 15.4, 2.53, 2.87, 'metal', 0x3f6f60);

  // ---------- two deep chimney walls with round flues ----------
  const FT = 17.2;
  const chimenea = (x0, x1, cara) => {
    caja(x0, x1, H, FT, 0, 5.6, 'ladrillo', BR);
    const cx = (x0 + x1) / 2, r = 0.42, yt = FT + 0.32;
    for (let k = 0; k < 4; k++) {
      const cz = 0.95 + k * 1.25, p = [];
      for (let i = 0; i < 8; i++) {
        const t = Math.PI / 8 + i * Math.PI / 4;
        p.push([cx + r * Math.cos(t), cz + r * Math.sin(t)]);
      }
      for (let i = 0; i < 8; i++) {
        const a = p[i], b = p[(i + 1) % 8];
        cuad([a[0], FT, a[1]], [b[0], FT, b[1]], [b[0], yt, b[1]], [a[0], yt, a[1]], 'ladrillo', BRD);
      }
      const T = i => [p[i][0], yt, p[i][1]];
      cuad(T(0), T(1), T(2), T(3), 'liso', OS);
      cuad(T(0), T(3), T(4), T(7), 'liso', OS);
      cuad(T(4), T(5), T(6), T(7), 'liso', OS);
    }
    // arched opening on the inner side
    const x = cara === 'der' ? x1 + 0.02 : x0 - 0.02;
    pano(cara, 2.5, 3.3, H + 0.02, 15.1, x, 'liso', 0x2f211c);
    cuad([x, 15.1, 2.5], [x, 15.1, 3.3], [x, 15.38, 3.18], [x, 15.38, 2.62], 'liso', 0x2f211c);
    cuad([x, 15.38, 2.62], [x, 15.38, 3.18], [x, 15.5, 3.0], [x, 15.5, 2.8], 'liso', 0x2f211c);
  };
  chimenea(2.45, 3.4, 'der');
  chimenea(14.5, 15.45, 'izq');

  // ---------- rear facade (inferred, same rhythm) ----------
  for (let f = 0; f < 4; f++) {
    const y = 4.1 + f * 2.6;
    for (let i = 0; i < 6; i++) {
      const c = cols[i];
      ventana('fondo', c - 0.85, c + 0.85, y, y + 1.5, ZB, { vidrio: (i + f) % 3 ? VI : VC, marco: VE, nx: 3, ny: 2 });
      caja(c - 0.95, c + 0.95, y - 0.12, y, ZB - 0.02, ZB + 0.06, 'ladrillo', BR2);
    }
  }
  for (const c of [4.55, 13.4])
    ventana('fondo', c - 0.8, c + 0.8, 0.9, 2.4, ZB, { vidrio: VI, marco: VE, nx: 3, ny: 2 });
  pano('fondo', 8.5, 9.5, 0.02, 2.2, ZB + 0.02, 'metal', VE);
}
