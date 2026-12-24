export const medidas = { ancho: 30.1, fondo: 13.0, alto: 12.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa39f92, CON2 = 0x8c897e, BLANCO = 0xd0d2d2, PANEL = 0xbfc1c3,
        PUERTA = 0x9a9587, COL = 0xc8c8c5, SOFITO = 0x77736b, OSC = 0x34302d,
        MARCO = 0x3a2a22, VID = 0x39424a, VERDE = 0x9aa35c, MURO = 0x9ca1b0,
        PISO = 0x7d7268, REJA = 0x26262a;
  const X0 = 0.7, X1 = 27.1, ZW = 1.3, ZB = 12.5, YT = 11.75;
  const F = [3.8, 6.5, 9.2];

  // ---------- Main volumes ----------
  caja(1.0, 26.8, 0, 3.4, 1.0, ZB, 'liso', PUERTA);
  caja(X0, X1, 3.35, 3.8, 0, ZB, 'concreto', CON);
  caja(X0, X1, 3.8, YT, ZW, ZB, 'concreto', PANEL);
  caja(X0, 1.0, 3.8, YT, 0, ZW, 'concreto', CON);
  caja(26.8, X1, 3.8, YT, 0, ZW, 'concreto', CON);

  // ---------- Raised base, retaining wall and steps ----------
  const base = (a, b) => {
    caja(a, b, 0, 0.9, -1.4, 1.0, 'concreto', MURO);
    techo(a, b, -1.22, 1.0, 0.91, 'ladrillo', PISO);
  };
  base(0.3, 1.3);
  base(3.4, 8.0);
  base(12.2, 27.3);
  const escalera = (a, b) => {
    for (let i = 0; i < 5; i++) {
      const z = -1.4 + i * 0.28;
      caja(a, b, i * 0.18, (i + 1) * 0.18, z, 1.0, 'ladrillo', i % 2 ? 0x65554e : 0x70615a);
      pano('frente', a, b, (i + 1) * 0.18 - 0.05, (i + 1) * 0.18, z - 0.01, 'liso', 0x40383a);
    }
  };
  escalera(1.3, 3.4);
  escalera(8.0, 12.2);
  // stepped cheek beside the main stair
  for (let i = 0; i < 4; i++) {
    caja(12.2 - 0.3 * (i + 1), 12.2 - 0.3 * i, 0, 0.9 - 0.18 * i, -1.4, -0.9, 'concreto', MURO);
  }
  // slim posts and wires
  const cerca = (a, b, n) => {
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.03, x + 0.03, 0.88, 2.0, -1.33, -1.27, 'metal', 0xb4b8c0);
    }
    for (const y of [1.3, 1.65, 1.95]) {
      caja(a, b, y, y + 0.012, -1.306, -1.294, 'metal', 0x888b90);
    }
  };
  cerca(3.6, 7.8, 2);
  cerca(12.5, 27.0, 6);

  // ---------- Ground floor: 9 closed bays between white columns ----------
  const PASO = 2.9;
  for (let i = 0; i <= 9; i++) {
    const c = 0.9 + PASO * i;
    const a = Math.max(X0 + 0.02, c - 0.17), b = Math.min(X1 - 0.02, c + 0.17);
    caja(a, b, 0.88, 3.36, 0.6, 1.02, 'liso', COL);
    if (i < 9) {
      const p = c + 0.17, q = c + PASO - 0.17;
      pano('frente', p, q, 3.14, 3.35, 0.985, 'liso', 0x1d1b1a);
      pano('frente', p, q, 0.91, 0.98, 0.985, 'liso', 0x4b4741);
      pano('frente', p, p + 0.05, 0.98, 3.14, 0.985, 'liso', 0x4b4741);
      pano('frente', q - 0.05, q, 0.98, 3.14, 0.985, 'liso', 0x4b4741);
      const m = (p + q) / 2;
      if (i !== 2 && i !== 5) pano('frente', m - 0.012, m + 0.012, 0.98, 3.14, 0.98, 'liso', 0x6b675e);
      if (i === 1) caja(m - 0.2, m + 0.2, 2.0, 2.13, 0.94, 1.0, 'metal', 0x222222);
      if (i === 7) caja(m + 0.05, m + 0.2, 1.95, 2.13, 0.94, 1.0, 'metal', 0x222222);
    }
  }
  // small notices on the closed fronts
  const cartel = (a, b, y0, y1) => {
    pano('frente', a, b, y0, y1, 0.96, 'liso', 0xd2cec2);
    for (let k = 0; k < 3; k++) {
      const y = y1 - 0.13 - k * 0.13;
      pano('frente', a + 0.1 + k * 0.05, b - 0.1 - k * 0.05, y, y + 0.035, 0.95, 'liso', 0x55524c);
    }
  };
  cartel(14.35, 15.15, 2.55, 3.1);
  cartel(1.15, 1.9, 2.55, 3.1);

  // ---------- Continuous first-floor parapet ----------
  caja(X0, X1, 3.72, 4.84, -0.12, 0.06, 'concreto', BLANCO);
  caja(X0 - 0.03, X1 + 0.03, 4.84, 4.93, -0.17, 0.1, 'concreto', 0x5e5b54);
  pano('frente', X0, X1, 3.72, 3.78, -0.13, 'liso', 0x77746c);
  aviso('frente', 0.95, 1.55, 4.42, 4.7, -0.135, 'CL 90', {fondo: 0x1f6b42, tinta: 0xffffff});
  pano('frente', 1.56, 1.76, 4.42, 4.7, -0.135, 'liso', 0xb03040);

  // ---------- Front wall behind the balconies ----------
  for (const y of [F[1], F[2]]) caja(1.0, 26.8, y - 0.38, y, ZW - 0.06, ZW + 0.05, 'concreto', CON2);
  const colsX = [[2.9, 3.2], [6.25, 6.5], [9.6, 9.85], [12.5, 12.8], [18.35, 18.65], [22.05, 22.35]];
  for (const [a, b] of colsX) caja(a, b, 3.8, YT, ZW - 0.12, ZW + 0.05, 'concreto', CON);

  const op = (nx) => ({vidrio: VID, marco: MARCO, grosor: 0.09, saliente: 0.05, nx: nx, ny: 1});
  for (let f = 0; f < 3; f++) {
    const y = F[f], t = y + 2.28;
    // balcony glazing
    ventana('frente', 3.22, 6.23, y + 0.05, t, ZW, op(2));
    ventana('frente', 6.52, 9.58, y + 0.05, t, ZW, op(2));
    ventana('frente', 12.82, 15.55, y + 0.05, t, ZW, op(2));
    ventana('frente', 15.6, 18.33, y + 0.05, t, ZW, op(2));
    ventana('frente', 18.67, 22.03, y + 0.05, t, ZW, op(2));
    if (f === 0) {
      // drawn curtains and blinds seen on this floor
      pano('frente', 13.0, 14.0, y + 0.2, t - 0.15, ZW - 0.035, 'liso', 0x7a6650);
      pano('frente', 16.0, 16.85, y + 0.2, t - 0.15, ZW - 0.035, 'liso', 0x7a6650);
      pano('frente', 7.0, 7.9, y + 0.2, t - 0.15, ZW - 0.035, 'liso', 0x9b9c98);
    }
    // end windows with green spandrel
    for (const [a, b] of [[1.62, 2.88], [22.4, 24.4]]) {
      caja(a, b, y, y + 0.72, ZW - 0.04, ZW + 0.04, 'concreto', VERDE);
      caja(a, b, y + 0.72, y + 0.8, ZW - 0.12, ZW + 0.04, 'concreto', CON2);
      ventana('frente', a + 0.02, b - 0.02, y + 0.8, t, ZW, op(2));
    }
    // white end panels, separated by a dark joint
    pano('frente', 1.0, 1.57, y + 0.02, y + 2.3, ZW - 0.02, 'liso', PANEL);
    pano('frente', 24.5, 26.8, y + 0.02, y + 2.3, ZW - 0.02, 'liso', PANEL);
    pano('frente', 24.44, 24.5, y, y + 2.3, ZW - 0.025, 'liso', 0x55524c);
  }

  // projecting boxed window helper
  const cajon = (cara, a0, a1, y0, y1, p) => {
    const g = 0.12, s = 0.28;
    const d = (u0, u1, v0, v1) => {
      if (cara === 'frente') caja(u0, u1, v0, v1, p - s, p + 0.04, 'concreto', CON2);
      else if (cara === 'der') caja(p - 0.04, p + s, v0, v1, u0, u1, 'concreto', CON2);
      else caja(p - s, p + 0.04, v0, v1, u0, u1, 'concreto', CON2);
    };
    d(a0, a1, y0, y0 + g);
    d(a0, a1, y1 - g, y1);
    d(a0, a0 + g, y0 + g, y1 - g);
    d(a1 - g, a1, y0 + g, y1 - g);
    ventana(cara, a0 + g, a1 - g, y0 + g, y1 - g, p, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.04});
  };
  // middle strip between both balcony groups
  ventana('frente', 9.95, 12.42, F[0] + 0.55, F[0] + 2.2, ZW,
    {vidrio: 0x566068, marco: 0x5a2e22, grosor: 0.12, saliente: 0.07, nx: 2});
  cajon('frente', 10.85, 12.35, F[1] + 0.75, F[1] + 2.1, ZW);
  cajon('frente', 10.85, 12.35, F[2] + 0.75, F[2] + 2.1, ZW);

  // ---------- Projecting balconies ----------
  const balcon = (a, b, y, rIzq, rDer) => {
    const zf = -0.55;
    caja(a, b, y - 0.38, y, zf, ZW + 0.02, 'concreto', CON);
    pano('frente', a, b, y - 0.03, y + 0.02, zf - 0.07, 'liso', 0x6f6c65);
    caja(a, b, y - 0.02, y + 0.92, zf - 0.06, zf + 0.1, 'concreto', BLANCO);
    caja(a - 0.03, b + 0.03, y + 0.92, y + 1.0, zf - 0.1, zf + 0.14, 'concreto', 0x5e5b54);
    const lado = (reja, izq) => {
      const x = izq ? a : b;
      if (reja) {
        baranda(izq ? 'izq' : 'der', zf + 0.1, ZW, y, izq ? x + 0.05 : x - 0.05,
          {alto: 0.95, color: REJA, cada: 0.14});
      } else {
        caja(izq ? x : x - 0.14, izq ? x + 0.14 : x, y - 0.02, y + 0.92, zf + 0.1, ZW, 'concreto', BLANCO);
        caja(izq ? x - 0.03 : x - 0.17, izq ? x + 0.17 : x + 0.03, y + 0.92, y + 1.0, zf + 0.14, ZW, 'concreto', 0x5e5b54);
      }
    };
    lado(rIzq, true);
    lado(rDer, false);
    // round downlights, simplified
    const n = b - a > 8 ? 3 : 2;
    for (let i = 0; i < n; i++) {
      const x = a + (b - a) * (i + 0.5) / n;
      caja(x - 0.09, x + 0.09, y - 0.43, y - 0.37, 0.25, 0.43, 'metal', 0x2b2927);
    }
  };
  for (const f of [1, 2]) {
    balcon(3.1, 9.85, F[f], true, true);
    balcon(12.6, 22.1, F[f], false, true);
  }
  // potted plants on the top balcony
  caja(13.2, 13.6, F[2] + 0.99, F[2] + 1.25, -0.6, -0.4, 'liso', 0x693943);
  caja(13.85, 14.05, F[2] + 0.99, F[2] + 1.16, -0.6, -0.42, 'liso', 0xc9c6c0);

  // ---------- Side facades ----------
  for (const cara of ['izq', 'der']) {
    const der = cara === 'der';
    const p = der ? X1 : X0, s = der ? 1 : -1;
    for (let f = 0; f < 3; f++) {
      const y1 = f < 2 ? F[f + 1] - 0.38 : YT;
      pano(cara, 2.3, ZB, F[f] + 0.02, y1, p + s * 0.015, 'concreto', BLANCO);
      if (f > 0) {
        caja(der ? p - 0.02 : p - 0.04, der ? p + 0.04 : p + 0.02,
          F[f] - 0.38, F[f], 0, ZB, 'concreto', CON);
      }
    }
    pano(cara, 2.27, 2.31, 3.8, YT, p + s * 0.045, 'liso', 0x85817a);
    for (let f = 0; f < 3; f++) {
      cajon(cara, 7.7, 8.7, F[f] + 1.0, F[f] + 2.05, p);
      if (!der) cajon(cara, 10.5, 11.5, F[f] + 1.0, F[f] + 2.05, p);
    }
  }
  // left ground floor rhythm
  for (let i = 0; i < 5; i++) {
    const z = 1.0 + i * 2.78;
    caja(0.74, 1.02, 0, 3.36, z, z + 0.3, 'liso', COL);
    if (i < 4) {
      pano('izq', z + 0.3, z + 2.78, 3.14, 3.35, 0.985, 'liso', 0x1d1b1a);
      pano('izq', z + 1.5, z + 1.53, 0.2, 3.14, 0.985, 'liso', 0x6b675e);
    }
  }
  pano('izq', 1.0, ZB, 0, 0.2, 0.98, 'concreto', CON2);

  // ---------- Low annex on the right ----------
  caja(26.8, 30.0, 0, 4.25, 1.45, 12.95, 'concreto', 0xb1b1ae);
  caja(27.1, 30.02, 4.25, 4.35, 1.42, 12.97, 'concreto', CON2);
  pano('frente', 27.35, 29.75, 0.9, 3.15, 1.435, 'liso', PUERTA);
  pano('frente', 27.12, 30.0, 3.15, 3.3, 1.43, 'liso', 0x2c2a28);
  pano('frente', 28.54, 28.57, 0.9, 3.15, 1.428, 'liso', 0x6b675e);
  pano('frente', 27.12, 27.35, 0, 3.15, 1.43, 'liso', COL);
  pano('frente', 29.75, 30.0, 0, 3.15, 1.43, 'liso', COL);
  techo(27.1, 30.0, 1.45, 12.95, 4.36, 'concreto', 0x77756f);

  // ---------- Back facade (inferred) ----------
  for (const y of F) caja(X0, X1, y - 0.38, y, ZB - 0.02, ZB + 0.05, 'concreto', CON);
  for (let f = 0; f < 3; f++) {
    rejilla(1.2, 26.6, F[f] + 0.9, F[f] + 2.2, 8, 1, (a0, a1, y0, y1, i) => {
      const w = i % 3 === 1 ? 0.95 : 0.45;
      ventana('fondo', a0 + w, a1 - w, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
    }, {margenX: 0, margenY: 0});
  }
  for (const x of [5.0, 13.4, 21.8]) {
    pano('fondo', x, x + 1.0, 0.05, 2.3, ZB + 0.015, 'metal', 0x55524c);
    ventana('fondo', x + 1.6, x + 3.4, 1.4, 2.6, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- Deep-eaved roof ----------
  const R0 = 0.12, R1 = 27.58, Z0 = -1.2, Z1 = 12.95;
  caja(R0 + 0.04, R1 - 0.04, YT, YT + 0.08, Z0 + 0.04, Z1 - 0.02, 'concreto', SOFITO);
  caja(R0 + 0.02, R1 - 0.02, YT + 0.06, 12.2, Z0 + 0.02, Z1 - 0.01, 'concreto', 0xb5b1a3);
  caja(R0, R1, 12.2, 12.38, Z0, Z1, 'concreto', OSC);
  const ym = 12.92, zm = (Z0 + Z1) / 2, xa = 6.5, xb = 21.2, ye = 12.38, TEJA = 0x4a4643;
  inclinado(xa, xb, ye, Z0, ym, zm, 'concreto', TEJA);
  cuad([R0, ye, Z0], [xa, ye, Z0], [xa, ym, zm], [xa, ym, zm], 'concreto', TEJA);
  cuad([xb, ye, Z0], [R1, ye, Z0], [xb, ym, zm], [xb, ym, zm], 'concreto', TEJA);
  cuad([R1, ye, Z1], [R0, ye, Z1], [xa, ym, zm], [xb, ym, zm], 'concreto', TEJA);
  cuad([R0, ye, Z1], [R0, ye, Z0], [xa, ym, zm], [xa, ym, zm], 'concreto', TEJA);
  cuad([R1, ye, Z0], [R1, ye, Z1], [xb, ym, zm], [xb, ym, zm], 'concreto', TEJA);
  // soffit downlights above the top balconies
  for (const x of [4.8, 8.1, 14.2, 17.3, 20.5]) {
    caja(x - 0.09, x + 0.09, YT - 0.05, YT + 0.02, 0.1, 0.28, 'metal', 0x2b2927);
  }
}
