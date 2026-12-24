export const medidas = { ancho: 30.1, fondo: 27.3, alto: 30.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8c6e55, BR2 = 0x7b5c48, CON = 0x9a958b, CAP = 0x77736c;
  const NEG = 0x24262a, PAN = 0x34373c, VID = 0x4a5a68, LOGO = 0xd6d6d4;
  const N = 7, H = 3.3, S = 3.5, W0 = 6.0, WH = 1.9, TOP = 28.5;
  const XL = 0.4, XR = 30.0, XN = 7.2, ZB = 27.1, ZW = 1.5, ZV = 0.7;
  const BL = 0.15, BD = 28.9;

  // ---------- main volumes ----------
  caja(XL, XR, S, TOP - 0.3, ZW, 7, 'ladrillo', BR2);
  caja(XN, XR, S, TOP - 0.3, 7, ZB, 'ladrillo', BR2);
  // ground floor
  caja(XN, XR, 0, S, 7, ZB, 'ladrillo', BR2);
  caja(11.8, XR, 0, S, ZW, 7, 'ladrillo', BR2);
  caja(2.6, 11.8, 0, S, 6, 7, 'ladrillo', BR2);
  caja(XL, 0.7, 0, S, 4.2, 7, 'ladrillo', BR2);
  // concrete soffit over the drive-through entrance
  caja(BL, 11.8, S - 0.12, S, 0.02, 6.98, 'concreto', CON);
  caja(11.8, BD, S - 0.12, S, 0.02, ZW, 'concreto', CON);
  caja(BL - 0.05, BD + 0.05, S - 0.1, S + 0.06, -0.06, 0.12, 'concreto', 0xb5b1a8);
  caja(BD - 0.1, BD + 0.05, S - 0.1, S + 0.06, 0.1, ZW, 'concreto', 0xb5b1a8);
  // columns
  caja(0.5, 1.65, 0, S - 0.1, 0.8, 2.0, 'concreto', 0xa39d92);
  caja(8.1, 8.95, 0, S - 0.1, 0.8, 2.0, 'concreto', 0xa39d92);

  // ---------- projecting brick bands ----------
  const banda = (y0, y1) => {
    caja(BL, BD, y0, y1, 0, ZW + 0.02, 'ladrillo', BR);
    caja(BL - 0.04, BD + 0.04, y1, y1 + 0.06, -0.04, ZW, 'concreto', CAP);
  };
  banda(S, W0 - 0.06);
  for (let i = 0; i < N; i++) {
    const a = W0 + WH + i * H;
    const b = i === N - 1 ? TOP - 0.06 : W0 + (i + 1) * H - 0.06;
    banda(a, b);
    caja(BL + 0.02, BD - 0.02, a - 0.04, a, 0.02, ZW, 'concreto', 0x6d6963);
  }

  // ---------- ribbon windows, 11 panes per floor ----------
  const VX0 = 0.9, VX1 = 28.2, PW = 1.65, GW = (VX1 - VX0 - 11 * PW) / 10;
  for (let i = 0; i < N; i++) {
    const y0 = W0 + i * H, y1 = y0 + WH - 0.04;
    caja(VX0, VX1, y0, y1, ZV, ZW, 'metal', NEG);
    ventana('izq', ZV + 0.05, ZW - 0.03, y0 + 0.04, y1 - 0.04, VX0, {vidrio: VID, marco: NEG, grosor: 0.06, saliente: 0.04});
    ventana('der', ZV + 0.05, ZW - 0.03, y0 + 0.04, y1 - 0.04, VX1, {vidrio: VID, marco: NEG, grosor: 0.06, saliente: 0.04});
    for (let k = 0; k < 11; k++) {
      const x = VX0 + k * (PW + GW);
      ventana('frente', x, x + PW, y0 + 0.02, y1 - 0.02, ZV, {vidrio: VID, marco: NEG, grosor: 0.06, saliente: 0.05});
      if (k < 10) {
        const p = x + PW;
        // fixed dark panel, mullion and narrow vent leaf
        caja(p + 0.04, p + 0.48, y0 + 0.04, y1 - 0.04, ZV - 0.03, ZV + 0.02, 'metal', PAN);
        caja(p + 0.5, p + 0.56, y0, y1, ZV - 0.1, ZV + 0.02, 'metal', 0x4a4d52);
        const abierta = (i === 1 && k < 7) || (i === 2 && k > 1 && k < 6) || (i === 0 && k === 3) || (i > 2 && (i * 3 + k * 5) % 7 === 0);
        if (abierta) {
          cuad([p + GW - 0.02, y0 + 0.05, ZV], [p + GW - 0.2, y0 + 0.05, ZV - 0.4], [p + GW - 0.2, y1 - 0.05, ZV - 0.4], [p + GW - 0.02, y1 - 0.05, ZV], 'metal', 0x50545a);
        } else {
          caja(p + 0.58, p + GW - 0.02, y0 + 0.04, y1 - 0.04, ZV - 0.05, ZV + 0.02, 'metal', 0x3d4045);
        }
      }
    }
  }

  // ---------- British Council logo ----------
  const ZL = -0.1;
  const disco = (cx, cy, r) => {
    const n = 16, q = [];
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) * 2 * Math.PI / n;
      q.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]);
    }
    const P = (i, z) => [q[i % n][0], q[i % n][1], z];
    for (let i = 0; i < n; i++) cuad(P(i, ZL), P(i + 1, ZL), P(i + 1, 0), P(i, 0), 'liso', 0xb4b4b2);
    for (let i = 0; i < n / 2 - 1; i++) cuad(P(i, ZL), P(i + 1, ZL), P(n - 2 - i, ZL), P(n - 1 - i, ZL), 'liso', LOGO);
  };
  for (const cx of [1.0, 1.52]) for (const cy of [4.44, 4.96]) disco(cx, cy, 0.245);

  const trazo = (xa, ya, xb, yb) => {
    const dx = xb - xa, dy = yb - ya, L = Math.sqrt(dx * dx + dy * dy), w = 0.038;
    const ux = dx / L * w, uy = dy / L * w;
    const A = [xa - ux * 0.8 - uy, ya - uy * 0.8 + ux], B = [xb + ux * 0.8 - uy, yb + uy * 0.8 + ux];
    const C = [xb + ux * 0.8 + uy, yb + uy * 0.8 - ux], D = [xa - ux * 0.8 + uy, ya - uy * 0.8 - ux];
    const f = (p, z) => [p[0], p[1], z];
    cuad(f(A, ZL), f(B, ZL), f(C, ZL), f(D, ZL), 'liso', LOGO);
    cuad(f(A, ZL), f(B, ZL), f(B, 0), f(A, 0), 'liso', 0xa9a9a7);
    cuad(f(D, ZL), f(C, ZL), f(C, 0), f(D, 0), 'liso', 0xa9a9a7);
  };
  const G = {
    B: [0.3, [[0, 0, 0, 1], [0, 1, 0.75, 1], [0.75, 1, 0.9, 0.78], [0.9, 0.78, 0.75, 0.54], [0, 0.54, 0.75, 0.54], [0.75, 0.54, 1, 0.28], [1, 0.28, 0.75, 0], [0.75, 0, 0, 0]]],
    R: [0.3, [[0, 0, 0, 1], [0, 1, 0.75, 1], [0.75, 1, 0.95, 0.75], [0.95, 0.75, 0.75, 0.48], [0.75, 0.48, 0, 0.48], [0.5, 0.48, 1, 0]]],
    I: [0.04, [[0.5, 0, 0.5, 1]]],
    T: [0.32, [[0, 1, 1, 1], [0.5, 0, 0.5, 1]]],
    S: [0.27, [[1, 0.95, 0.3, 1], [0.3, 1, 0, 0.77], [0, 0.77, 0.25, 0.55], [0.25, 0.55, 0.75, 0.45], [0.75, 0.45, 1, 0.24], [1, 0.24, 0.7, 0], [0.7, 0, 0, 0.05]]],
    H: [0.31, [[0, 0, 0, 1], [1, 0, 1, 1], [0, 0.52, 1, 0.52]]],
    C: [0.3, [[1, 0.95, 0.4, 1], [0.4, 1, 0, 0.68], [0, 0.68, 0, 0.32], [0, 0.32, 0.4, 0], [0.4, 0, 1, 0.05]]],
    O: [0.36, [[0.3, 1, 0.7, 1], [0.7, 1, 1, 0.68], [1, 0.68, 1, 0.32], [1, 0.32, 0.7, 0], [0.7, 0, 0.3, 0], [0.3, 0, 0, 0.32], [0, 0.32, 0, 0.68], [0, 0.68, 0.3, 1]]],
    U: [0.31, [[0, 1, 0, 0.28], [0, 0.28, 0.3, 0], [0.3, 0, 0.7, 0], [0.7, 0, 1, 0.28], [1, 0.28, 1, 1]]],
    N: [0.33, [[0, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1]]],
    L: [0.24, [[0, 1, 0, 0], [0, 0, 1, 0]]]
  };
  const palabra = (txt, x, y, h) => {
    for (const c of txt) {
      const g = G[c];
      for (const s of g[1]) trazo(x + s[0] * g[0], y + s[1] * h, x + s[2] * g[0], y + s[3] * h);
      x += g[0] + 0.125;
    }
  };
  palabra('BRITISH', 1.93, 4.79, 0.38);
  palabra('COUNCIL', 1.93, 4.24, 0.38);

  // ---------- ground floor ----------
  // recessed lobby: control window and dark glass entrance
  ventana('frente', 3.0, 4.1, 1.25, 2.45, 6, {vidrio: 0x20262c, marco: 0x1c1d20});
  caja(4.6, 10.9, 0, 3.1, 5.88, 6.02, 'metal', 0x1f2124);
  rejilla(4.65, 10.85, 0.05, 2.45, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 5.88, {vidrio: 0x303a42, marco: 0x1c1d20, grosor: 0.06});
  }, {margenX: 0.02, margenY: 0});
  ventana('frente', 4.65, 10.85, 2.5, 3.05, 5.88, {vidrio: 0x303a42, marco: 0x1c1d20, nx: 5});
  // timber door on the side wall of the lobby
  caja(11.74, 11.82, 0, 2.6, 2.5, 3.6, 'liso', 0xa8733c);
  caja(11.71, 11.75, 1.0, 1.25, 2.6, 2.66, 'metal', 0xb8b8b8);
  // street number and plaques
  aviso('frente', 12.0, 12.9, 2.75, 3.05, ZW - 0.02, '93-35', {fondo: BR2, tinta: 0x1b1b1b});
  caja(12.3, 12.6, 2.2, 2.45, ZW - 0.03, ZW + 0.01, 'metal', 0x3d4a40);
  caja(12.3, 12.8, 0.7, 0.95, ZW - 0.06, ZW + 0.01, 'metal', 0xa08a3c);
  // dark shopfront behind the garden
  caja(13.05, 20.1, 0.5, 3.3, ZW - 0.06, ZW + 0.02, 'metal', 0x1f2124);
  rejilla(13.1, 20.05, 0.55, 3.25, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZW - 0.06, {vidrio: 0x2f3a42, marco: 0x1c1d20});
  }, {margenX: 0.02, margenY: 0});
  // vehicle entrance sign over the passage
  caja(0.7, 2.6, 2.75, 3.2, 5.0, 5.1, 'liso', 0xe2e2de);
  caja(0.72, 0.8, 3.2, S - 0.1, 5.0, 5.1, 'metal', 0x55585c);
  caja(2.45, 2.55, 3.2, S - 0.1, 5.0, 5.1, 'metal', 0x55585c);
  aviso('frente', 0.75, 2.55, 2.8, 3.15, 4.98, 'ENTRADA', {fondo: 0xe2e2de, tinta: 0x222222});
  // soffit camera
  caja(4.2, 4.4, S - 0.25, S - 0.11, 0.4, 0.6, 'liso', 0xd0d0cc);

  // ---------- right side: blank brick wall with metal flashing ----------
  caja(XR - 0.05, XR + 0.08, 0, TOP - 0.3, 2.4, 2.65, 'metal', 0x8b9094);
  for (let i = 0; i < N; i++) {
    const y0 = W0 + i * H;
    caja(XR - 0.05, XR + 0.09, y0 + 0.4, y0 + 0.9, 2.3, 2.75, 'metal', 0x6f7478);
    for (const z of [16, 21]) ventana('der', z, z + 1.6, y0 + 0.3, y0 + 1.7, XR, {vidrio: VID, marco: NEG, nx: 2});
  }

  // ---------- rear-left courtyard side and back ----------
  for (let i = 0; i < N; i++) {
    const y0 = W0 + i * H, y1 = y0 + WH;
    rejilla(9, 25.5, y0, y1, 6, 1, (a0, a1, b0, b1) => {
      ventana('izq', a0, a1, b0, b1, XN, {vidrio: VID, marco: NEG, nx: 2});
    }, {margenX: 0.25, margenY: 0});
    rejilla(8.5, 28.7, y0, y1, 8, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZB, {vidrio: VID, marco: NEG, nx: 2});
    }, {margenX: 0.25, margenY: 0});
    ventana('fondo', 3.0, 4.6, y0 + 0.4, y1 - 0.1, 7, {vidrio: VID, marco: NEG, nx: 2});
    caja(8.4, 28.8, y0 - 0.1, y0, ZB - 0.05, ZB + 0.08, 'concreto', CAP);
    caja(XN - 0.08, XN + 0.05, y0 - 0.1, y0, 8.9, 25.6, 'concreto', CAP);
  }
  // back ground floor
  caja(9.5, 14.5, 0, 2.8, ZB - 0.05, ZB + 0.05, 'metal', 0x6a6d70);
  caja(26, 27.1, 0, 2.2, ZB - 0.05, ZB + 0.05, 'metal', 0x4b4e52);
  rejilla(16, 25, 1.1, 2.7, 4, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, ZB, {vidrio: VID, marco: NEG});
  }, {margenX: 0.25, margenY: 0});

  // ---------- roof ----------
  const R = TOP - 0.3, PT = TOP + 0.2;
  techo(XL + 0.05, XR - 0.05, ZW + 0.05, 7, R + 0.02, 'concreto', 0x85827b);
  techo(XN + 0.05, XR - 0.05, 7, ZB - 0.05, R + 0.02, 'concreto', 0x85827b);
  const pret = (x0, x1, z0, z1) => {
    caja(x0, x1, R, PT, z0, z1, 'ladrillo', BR2);
    caja(x0, x1, PT, PT + 0.07, z0, z1, 'concreto', CAP);
  };
  pret(XR - 0.22, XR, ZW, ZB);
  pret(XN, XR - 0.22, ZB - 0.22, ZB);
  pret(XN, XN + 0.22, 7, ZB - 0.22);
  // stair core rising slightly above the left end
  caja(XL, 6.2, R, 29.2, 2.6, 7, 'ladrillo', BR2);
  caja(XL, 6.2, 29.2, 29.28, 2.6, 7, 'concreto', CAP);
  pret(6.2, XN, 6.78, 7);
  // lift machine room and equipment
  caja(13, 19, R, 30.5, 13, 18, 'ladrillo', BR2);
  caja(12.9, 19.1, 30.5, 30.6, 12.9, 18.1, 'concreto', CAP);
  caja(15.5, 16.5, R, 30.2, 12.95, 13.05, 'metal', 0x5a5d60);
  caja(22, 24.2, R, 29.5, 15, 16.6, 'metal', 0x9a9da0);
  caja(22, 24.2, R, 29.5, 18, 19.6, 'metal', 0x9a9da0);
  caja(10, 11.6, R, 29.3, 21, 22.6, 'metal', 0x9a9da0);
}
