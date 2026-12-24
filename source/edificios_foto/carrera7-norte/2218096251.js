export const medidas = { ancho: 9.2, fondo: 45.8, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PANEL = 0xa3a9b0, PANEL2 = 0xb0b6bc, JUNTA = 0x7b8188, NEGRO = 0x24262a;
  const ORO = 0xdba32f, BLANCO = 0xf0f0ec, OSCURO = 0x2b2d31, MURO = 0x8f8d88;
  const X0 = 0.4, X1 = 9.2, ZB = 6.5, ZF = 42.4;

  // Oblique street line of the lot; o = offset towards the inside
  const zf = x => 2.7 * (X1 - x) / 8.8;
  const P = (x, y, o) => [x, y, zf(x) + o];
  const plano = (xa, xb, y0, y1, o, mat, col) =>
    cuad(P(xa, y0, o), P(xb, y0, o), P(xb, y1, o), P(xa, y1, o), mat, col);
  const bloque = (xa, xb, y0, y1, o0, o1, mat, col) => {
    plano(xa, xb, y0, y1, o0, mat, col);
    plano(xa, xb, y0, y1, o1, mat, col);
    cuad(P(xa, y1, o0), P(xb, y1, o0), P(xb, y1, o1), P(xa, y1, o1), mat, col);
    cuad(P(xa, y0, o0), P(xb, y0, o0), P(xb, y0, o1), P(xa, y0, o1), mat, col);
    cuad(P(xa, y0, o0), P(xa, y0, o1), P(xa, y1, o1), P(xa, y1, o0), mat, col);
    cuad(P(xb, y0, o0), P(xb, y0, o1), P(xb, y1, o1), P(xb, y1, o0), mat, col);
  };

  // ---------- Main warehouse and rear volume ----------
  caja(X0, X1, 0, 5.3, ZB, ZF, 'concreto', MURO);
  caja(1.3, X1, 0, 3.2, ZF, 45.4, 'concreto', 0x99958d);
  techo(1.3, X1, ZF, 45.4, 3.22, 'metal', 0x8b9094);

  // Side walls of the front bay
  cuad([X0, 0, 2.82], [X0, 0, ZB], [X0, 5.3, ZB], [X0, 5.3, 2.82], 'concreto', MURO);
  cuad([X1, 0, 0.12], [X1, 0, ZB], [X1, 5.3, ZB], [X1, 5.3, 0.12], 'concreto', MURO);
  cuad([0.6, 0, 2.9], [0.6, 0, ZB], [0.6, 3.3, ZB], [0.6, 3.3, 2.9], 'liso', OSCURO);
  cuad([8.98, 0, 0.3], [8.98, 0, ZB], [8.98, 3.3, ZB], [8.98, 3.3, 0.3], 'liso', OSCURO);

  // ---------- Gabled roof, hidden behind the parapet ----------
  const XM = 4.8, YE = 5.3, YR = 6.1;
  cuad([X0, YE, zf(X0) + 0.35], [XM, YR, zf(XM) + 0.35], [XM, YR, ZF], [X0, YE, ZF], 'metal', 0x8d9296);
  cuad([XM, YR, zf(XM) + 0.35], [X1, YE, zf(X1) + 0.35], [X1, YE, ZF], [XM, YR, ZF], 'metal', 0x8d9296);
  cuad([X0, YE, ZF], [X1, YE, ZF], [XM, YR, ZF], [XM, YR, ZF], 'concreto', MURO);
  caja(XM - 0.15, XM + 0.15, YR - 0.08, YR + 0.05, 3, ZF, 'metal', 0x777c80);
  const yT = x => x < XM ? YE + (YR - YE) * (x - X0) / (XM - X0) : YR - (YR - YE) * (x - XM) / (X1 - XM);
  for (let i = 0; i < 6; i++) {
    const z = 7 + i * 6;
    [[1.2, 4.2], [5.4, 8.4]].forEach(([a, b]) =>
      cuad([a, yT(a) + 0.03, z], [b, yT(b) + 0.03, z], [b, yT(b) + 0.03, z + 1], [a, yT(a) + 0.03, z + 1], 'liso', 0xc9d2d2));
  }

  // ---------- Panelled metal facade ----------
  const XS = 6.0;
  bloque(X0, XS, 5.3, 6.7, 0.12, 0.42, 'liso', PANEL);
  bloque(XS, X1, 5.3, 6.45, 0.12, 0.42, 'liso', PANEL);
  bloque(X0, X1, 3.3, 5.3, 0.12, 0.42, 'liso', PANEL2);
  bloque(X0, XS, 6.64, 6.7, 0.08, 0.44, 'metal', 0x8c9299);
  bloque(XS, X1, 6.39, 6.45, 0.08, 0.44, 'metal', 0x8c9299);
  // Pilasters down to the ground
  bloque(X0, 0.6, 0, 3.3, 0.12, 0.42, 'liso', PANEL);
  bloque(8.95, X1, 0, 3.3, 0.12, 0.42, 'liso', PANEL);
  // Panel joints
  for (let i = 1; i < 8; i++) {
    const x = X0 + i * 1.1;
    plano(x - 0.012, x + 0.012, 3.32, 4.35, 0.105, 'liso', JUNTA);
  }
  [1.9, 3.95, 6.0, 7.5, 8.9].forEach(x =>
    plano(x - 0.012, x + 0.012, 5.35, x < 6 ? 6.64 : 6.39, 0.105, 'liso', JUNTA));
  plano(X0, X1, 3.3, 3.36, 0.1, 'metal', 0x6f757b);
  // Downpipe
  caja(9.02, 9.1, 0, 6.3, 0.06, 0.2, 'metal', 0x858b91);

  // ---------- Sign band ----------
  bloque(X0, 9.12, 4.35, 5.35, 0.0, 0.14, 'liso', NEGRO);

  const F = {
    A: '0014 1420 0121', B: '0004 0424 0222 0020 2420', C: '2404 0400 0020',
    D: '0004 0414 1423 2321 2110 1000', E: '0004 0424 0222 0020', G: '2404 0400 0020 2022 2212',
    I: '1014', J: '2421 2110 1001', L: '0400 0020', M: '0004 0412 1224 2420',
    N: '0004 0420 2024', O: '0004 0424 2420 2000', P: '0004 0424 2422 2202',
    Q: '0004 0424 2420 2000 1120', R: '0004 0424 2422 2202 1220', T: '0424 1410',
    U: '0400 0020 2024', V: '0410 1024', W: '0400 0012 1220 2024', X: '0024 0420',
    Y: '0412 2412 1210', '#': '0121 0323 0014 1024', '.': '1011'
  };
  const trazo = (xa, ya, xb, yb, t, o, col) => {
    const dx = xb - xa, dy = yb - ya, L = Math.sqrt(dx * dx + dy * dy);
    if (L < 0.0001) return;
    const ux = dx / L * t / 2, uy = dy / L * t / 2;
    const ax = xa - ux, ay = ya - uy, bx = xb + ux, by = yb + uy;
    cuad(P(ax + uy, ay - ux, o), P(bx + uy, by - ux, o), P(bx - uy, by + ux, o), P(ax - uy, ay + ux, o), 'liso', col);
  };
  const texto = (s, xa, xb, y0, h, t, col) => {
    const av = (xb - xa) / s.length, w = av * 0.64;
    for (let i = 0; i < s.length; i++) {
      const g = F[s[i]];
      if (!g) continue;
      g.split(' ').forEach(q => {
        const px = k => xa + i * av + (+q[k]) / 2 * w + (+q[k + 1]) / 4 * h * 0.2;
        const py = k => y0 + (+q[k + 1]) / 4 * h;
        trazo(px(0), py(0), px(2), py(2), t, -0.02, col);
      });
    }
  };
  texto('CENTRO DE EXPERIENCIA', 2.0, 4.95, 4.92, 0.22, 0.036, ORO);
  texto('TU CARRO', 5.4, 6.55, 4.92, 0.22, 0.036, ORO);
  texto('#MEJORQUENUEVO', 6.8, 8.8, 4.92, 0.22, 0.036, ORO);
  texto('WWW.BOGOTADETAILINGCENTER.COM', 4.55, 7.3, 4.53, 0.15, 0.024, ORO);
  plano(1.9, 4.45, 4.56, 4.64, -0.015, 'liso', ORO);
  plano(7.4, 9.05, 4.56, 4.64, -0.015, 'liso', ORO);

  // Round logo
  const cx = 1.03, cy = 4.85, N = 24;
  for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
    const q = (r, t) => P(cx + r * Math.cos(t), cy + r * Math.sin(t), -0.02);
    cuad(q(0.43, a), q(0.47, a), q(0.47, b), q(0.43, b), 'liso', BLANCO);
  }
  texto('BOGOTA', 0.79, 1.27, 5.04, 0.09, 0.018, BLANCO);
  texto('DETAILING', 0.66, 1.56, 4.77, 0.18, 0.036, BLANCO);
  texto('CENTER', 0.79, 1.27, 4.57, 0.09, 0.018, BLANCO);
  trazo(0.75, 4.71, 1.6, 4.75, 0.022, -0.02, BLANCO);

  // ---------- Recessed ground floor ----------
  cuad(P(0.6, 0.03, 0.12), P(8.95, 0.03, 0.12), [8.95, 0.03, ZB], [0.6, 0.03, ZB], 'concreto', 0xa6a6a2);
  cuad(P(X0, 3.3, 0.4), P(X1, 3.3, 0.4), [X1, 3.3, ZB], [X0, 3.3, ZB], 'liso', 0x232428);
  pano('frente', 0.6, 8.98, 0, 3.3, ZB - 0.02, 'liso', OSCURO);

  // Showroom glazing
  ventana('frente', 0.75, 2.55, 0.15, 2.95, ZB - 0.03, { vidrio: 0x2a3338, marco: 0x1b1c1f, nx: 2, ny: 2 });
  ventana('frente', 2.8, 4.5, 0.15, 2.95, ZB - 0.03, { vidrio: 0x2a3338, marco: 0x1b1c1f, nx: 2, ny: 2 });
  ventana('frente', 4.8, 6.2, 2.1, 3.0, ZB - 0.03, { vidrio: 0x38444a, marco: ORO, nx: 2 });
  aviso('frente', 1.0, 2.3, 1.95, 2.55, ZB - 0.13, 'Bogotá Detailing', { fondo: 0x1d1e21, tinta: 0xe8e8e4 });
  pano('frente', 3.05, 3.55, 1.9, 2.6, ZB - 0.13, 'liso', 0xa33a30);
  // Yellow frame and red panel
  caja(2.58, 2.76, 0, 3.3, ZB - 0.2, ZB, 'liso', 0x8c3a24);
  caja(4.55, 4.75, 0, 3.3, ZB - 0.25, ZB, 'liso', 0xc8962e);
  caja(6.22, 6.38, 0, 3.3, ZB - 0.25, ZB, 'liso', 0xc8962e);
  caja(4.75, 6.22, 1.95, 2.08, ZB - 0.2, ZB, 'liso', 0xc8962e);
  caja(4.75, 6.22, 0, 1.95, ZB - 0.1, ZB, 'liso', 0x7f2b28);

  // Dark folding metal door on the right
  const OD = 1.2;
  plano(6.4, 8.98, 0, 3.3, OD, 'metal', 0x454950);
  cuad(P(6.4, 0, OD), [6.4, 0, ZB], [6.4, 3.3, ZB], P(6.4, 3.3, OD), 'liso', 0x383b40);
  for (let i = 0; i <= 5; i++) {
    const x = 6.43 + i * 0.5;
    bloque(x - 0.025, x + 0.025, 0, 3.3, OD - 0.05, OD, 'metal', 0x2f3237);
  }
  [0.12, 1.15, 2.25, 3.18].forEach(y =>
    bloque(6.4, 8.96, y - 0.03, y + 0.03, OD - 0.04, OD, 'metal', 0x33363b));

  // ---------- Rear facade (inferred) ----------
  for (let i = 0; i < 3; i++) {
    const a = 1.9 + i * 2.5;
    ventana('fondo', a, a + 1.6, 3.8, 4.8, ZF, { vidrio: 0x55646b, marco: 0x6b7075, nx: 3 });
  }
  ventana('fondo', 2.2, 3.8, 1.2, 2.4, 45.4, { vidrio: 0x55646b, marco: 0x6b7075, nx: 2 });
  ventana('fondo', 6.6, 8.2, 1.2, 2.4, 45.4, { vidrio: 0x55646b, marco: 0x6b7075, nx: 2 });
  caja(4.7, 5.7, 0, 2.2, 45.35, 45.46, 'metal', 0x4c5157);
}
