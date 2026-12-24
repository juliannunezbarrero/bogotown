export const medidas = { ancho: 44.1, fondo: 32.8, alto: 37.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRAN = 0x4c4c51, GRAN2 = 0x4a4742, JUNTA = 0x2c2c2f, NEGRO = 0x1b1b1e;
  const MAD = 0xbd8546, MADJ = 0x7d5426, MURO = 0xb97a2b, MUROJ = 0x7f5019;
  const VID = 0x4f6468, VID2 = 0x61777a, ALETA = 0xa3b7b3, BLANCO = 0xc3cccb;
  const X0 = 4.5, X1 = 39.5, ZT = 26, YB = 5.8, YR = 35.0, YP = 35.7;
  const ZG = 2.6, PL = 0.6;

  // ---------- main volumes ----------
  caja(X0, X1, YB, YR, 0.35, ZT, 'concreto', 0x55555a);
  caja(8.5, X1, 0, YB, ZG, ZT, 'liso', 0x2a2b2e);
  caja(X0, 8.5, 0, YB, 5, ZT, 'liso', 0x232326);
  caja(0.1, X0, 0, 5.0, 5, 32.8, 'concreto', 0x6a6865);
  caja(X0, X1, 0, 5.0, ZT, 32.8, 'concreto', 0x77746f);
  caja(X1, 44.0, 0, 4.9, ZG, 32.8, 'concreto', 0x7a7772);
  techo(0.1, X0, 5, 32.8, 5.02, 'concreto', 0x7d7a75);
  techo(X0, X1, ZT, 32.8, 5.02, 'concreto', 0x7d7a75);
  techo(X1, 44.0, ZG, 32.8, 4.92, 'concreto', 0x7d7a75);

  // ---------- front facade: granite frame ----------
  const mi = 1.4, md = 1.6, u = (X1 - X0 - mi - md) / 49;
  const fx0 = X0 + mi, fx1 = X1 - md;
  caja(X0, fx0, YB, YP, 0, 0.35, 'concreto', GRAN);
  caja(fx1, X1, YB, YP, 0, 0.35, 'concreto', GRAN);
  const base = 7.2, paso = 7.1, alt = 6.2;
  caja(fx0, fx1, YB, base, 0, 0.35, 'concreto', GRAN2);
  for (let i = 0; i < 4; i++) {
    const a = base + i * paso + alt;
    const b = i === 3 ? YP : base + (i + 1) * paso;
    caja(fx0, fx1, a, b, 0, 0.35, 'concreto', GRAN);
  }
  // granite joints
  for (let k = 1; k < 34; k++) {
    const x = X0 + k * (X1 - X0) / 34;
    pano('frente', x - 0.012, x + 0.012, YB, base, -0.01, 'liso', JUNTA);
    if (x > fx0 + 0.05 && x < fx1 - 0.05) {
      for (let i = 0; i < 4; i++) {
        const a = base + i * paso + alt;
        const b = i === 3 ? YP : base + (i + 1) * paso;
        pano('frente', x - 0.012, x + 0.012, a, b, -0.01, 'liso', JUNTA);
      }
    }
  }
  for (let y = base; y < YP - 0.3; y += 1.42) {
    pano('frente', X0, fx0, y - 0.012, y + 0.012, -0.01, 'liso', JUNTA);
    pano('frente', fx1, X1, y - 0.012, y + 0.012, -0.01, 'liso', JUNTA);
  }

  // ---------- window rhythm: positive = glass panes, negative = timber panels ----------
  const filaA = [3,-1,1,-1,3,-1,1,-2,3,-1,1,-1,3,-1,1,-2,3,-1,1,-1,3,-1,1,-1,3,-2,3,-2,1];
  const filaB = [1,-2,3,-2,3,-1,1,-1,3,-2,1,-1,3,-1,1,-1,3,-2,1,-1,3,-1,1,-1,3,-1,1,-1,3];
  for (let i = 0; i < 4; i++) {
    const y0 = base + i * paso, y1 = y0 + alt;
    const m0 = y0 + 2.95, m1 = y0 + 3.35;
    const fila = i % 2 === 0 ? filaA : filaB;
    let x = fx0;
    for (let k = 0; k < fila.length; k++) {
      const n = Math.abs(fila[k]), xa = x, xb = x + n * u;
      if (fila[k] > 0) {
        pano('frente', xa, xb, y0, m0, 0.32, 'vidrio', VID2);
        pano('frente', xa, xb, m1, y1, 0.32, 'vidrio', VID);
        pano('frente', xa, xb, m0, m1, 0.27, 'liso', BLANCO);
        for (let j = 0; j <= n; j++) {
          let c = xa + j * u;
          if (j === 0) c += 0.05;
          if (j === n) c -= 0.05;
          caja(c - 0.045, c + 0.045, y0, m0 + 0.08, -0.16, 0.35, 'metal', ALETA);
          caja(c - 0.045, c + 0.045, m1 - 0.08, y1, -0.16, 0.35, 'metal', ALETA);
        }
      } else {
        caja(xa, xb, y0, y1, 0.12, 0.35, 'liso', MAD);
        pano('frente', xa, xb, y0 + 2.6, y0 + 2.63, 0.11, 'liso', MADJ);
        pano('frente', xa, xb, y0 + 3.95, y0 + 3.98, 0.11, 'liso', MADJ);
        if (n === 2) pano('frente', xa + u - 0.015, xa + u + 0.015, y0, y1, 0.11, 'liso', MADJ);
      }
      x = xb;
    }
  }

  // ---------- right side: dark polished skin, ribbon windows, louvred awnings ----------
  pano('der', 1.0, ZT, YB, YP, X1 + 0.02, 'vidrio', 0x27292d);
  for (let z = 2.5; z < ZT; z += 1.5)
    pano('der', z - 0.012, z + 0.012, YB, YP, X1 + 0.03, 'liso', 0x111214);
  for (let y = base; y < YP; y += 1.775)
    pano('der', 1.0, ZT, y - 0.012, y + 0.012, X1 + 0.03, 'liso', 0x111214);
  const grupos = [[4.8, 11.3], [12.9, 18.0], [19.6, 24.7]];
  for (let j = 0; j < 8; j++) {
    const y = base + j * 3.55;
    for (let g = 0; g < 3; g++) {
      const a = grupos[g][0], b = grupos[g][1];
      ventana('der', a, b, y + 0.9, y + 2.4, X1 + 0.04, {vidrio: 0x5b6f70, marco: 0x8c9890, nx: g === 0 ? 5 : 4, ny: 1});
      caja(X1, X1 + 0.75, y + 2.45, y + 2.55, a - 0.1, b + 0.1, 'metal', 0x8d9a86);
      cuad([X1 + 0.75, y + 2.5, a - 0.1], [X1 + 0.75, y + 2.5, b + 0.1],
           [X1 + 0.9, y + 2.2, b + 0.1], [X1 + 0.9, y + 2.2, a - 0.1], 'metal', 0x9aa692);
      if (g < 2) pano('der', b + 0.15, grupos[g + 1][0] - 0.15, y + 0.9, y + 2.4, X1 + 0.05, 'liso', 0xa8713a);
    }
  }

  // ---------- left side: granite, few windows ----------
  for (let y = base; y < YP; y += 1.775)
    pano('izq', 0, ZT, y - 0.012, y + 0.012, X0 - 0.01, 'liso', JUNTA);
  for (let z = 2; z < ZT; z += 3)
    pano('izq', z - 0.012, z + 0.012, YB, YR, X0 - 0.01, 'liso', JUNTA);
  for (let j = 0; j < 8; j++) {
    const y = base + j * 3.55;
    ventana('izq', 9, 12, y + 0.9, y + 2.4, X0 - 0.02, {vidrio: VID, marco: 0x8c9890, nx: 2});
    ventana('izq', 17, 20, y + 0.9, y + 2.4, X0 - 0.02, {vidrio: VID, marco: 0x8c9890, nx: 2});
  }

  // ---------- back ----------
  rejilla(X0 + 1, X1 - 1, base, base + 8 * 3.55, 6, 8, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.4, y1 - 0.5, ZT + 0.02, {vidrio: VID, marco: 0x8c9890, nx: 4});
  }, {margenX: 0.5, margenY: 0.3});

  // ---------- roof ----------
  techo(X0 + 0.3, X1 - 0.3, 0.35, ZT - 0.3, YR + 0.02, 'concreto', 0x85837e);
  caja(X0, X0 + 0.3, YR, YP, 0.35, ZT, 'concreto', GRAN);
  caja(X1 - 0.3, X1, YR, YP, 0.35, ZT, 'concreto', GRAN);
  caja(X0 + 0.3, X1 - 0.3, YR, YP, ZT - 0.3, ZT, 'concreto', GRAN);
  caja(16, 25, YR, 37.4, 12, 19, 'concreto', 0x6b6a68);
  caja(28, 31, YR, 36.4, 13, 17, 'metal', 0x9b9d9e);
  caja(10, 13, YR, 36.4, 13, 17, 'metal', 0x9b9d9e);

  // ---------- plinth and steps ----------
  const PIE = 0x5b5e62;
  caja(8.5, X1, 0, PL, 0, ZG, 'concreto', PIE);
  caja(X1, 44.0, 0, PL, 1.12, ZG, 'concreto', PIE);
  caja(8.5, 14.5, 0, PL, -1.5, 0, 'concreto', PIE);
  caja(29, X1, 0, PL, -1.5, 0, 'concreto', PIE);
  for (let s = 0; s < 3; s++)
    caja(14.5, 29, 0, 0.15 * (s + 1), -1.5 + s * 0.5, 0, 'concreto', 0x64676b);

  // ---------- garage entrance on the left ----------
  caja(0.1, 8.5, 3.4, 5.1, 2.4, 5, 'liso', NEGRO);
  caja(0.1, 0.45, 0, 3.4, 2.4, 5, 'liso', NEGRO);
  caja(4.6, 5.9, 0, 3.4, 2.4, 5, 'liso', NEGRO);
  caja(8.2, 8.5, 0, 3.4, 2.4, 5, 'liso', NEGRO);
  pano('frente', 0.45, 4.6, 0, 3.4, 4.97, 'liso', 0x4a4b4d);
  pano('frente', 5.9, 8.2, 0, 3.4, 4.97, 'liso', 0x2c2d30);
  for (let y = 0.3; y < 3.3; y += 0.3) {
    pano('frente', 4.6, 5.9, y, y + 0.05, 2.38, 'metal', 0x35353a);
    pano('frente', 0.45, 4.6, y, y + 0.03, 4.95, 'metal', 0x38393b);
  }
  aviso('frente', 0.2, 8.4, 4.15, 5.0, 2.37, 'SALIDA   PRIVADO   VISITANTES', {fondo: 0x17171a, tinta: 0xcaa14a});
  aviso('frente', 6.0, 8.1, 3.48, 3.95, 2.37, 'ENTRADA', {fondo: 0x202024, tinta: 0xd8d8d8});
  baranda('frente', 0.15, X0, 5.1, 2.5, {alto: 0.95, color: 0x222225, cada: 0.5});

  // ---------- black slatted wall 19A-30 ----------
  caja(8.5, 15, PL, 4.3, ZG - 0.15, ZG, 'liso', NEGRO);
  for (let y = 0.75; y < 4.25; y += 0.14)
    pano('frente', 8.55, 14.95, y, y + 0.045, ZG - 0.17, 'metal', 0x3a3a3f);
  pano('frente', 9.75, 9.85, PL, 4.3, ZG - 0.18, 'liso', 0x0f0f11);
  aviso('frente', 11.7, 13.1, 3.2, 3.65, ZG - 0.19, '19A-30', {fondo: NEGRO, tinta: 0xd9ad4c});
  ventana('frente', 10.6, 12.8, 2.0, 2.5, ZG - 0.17, {vidrio: 0x59666a, marco: 0x8b8d90});
  pano('frente', 13.7, 14.2, 1.3, 1.6, ZG - 0.19, 'metal', 0xb29a62);

  // ---------- lobby glazing ----------
  const VL = 0x2f4545;
  ventana('frente', 15, 16.6, PL, 4.3, ZG - 0.02, {vidrio: 0x26383a, marco: 0x55595b, nx: 2, saliente: 0.05});
  ventana('frente', 16.6, 19.5, PL, 4.3, ZG - 0.02, {vidrio: VL, marco: 0x55595b, nx: 2, grosor: 0.04, saliente: 0.03});
  caja(15.72, 15.76, 1.3, 2.7, ZG - 0.12, ZG, 'metal', 0xc5c8ca);
  caja(15.84, 15.88, 1.3, 2.7, ZG - 0.12, ZG, 'metal', 0xc5c8ca);
  caja(19.5, 35, PL, 1.4, ZG - 0.12, ZG, 'liso', MURO);
  for (let x = 20.4; x < 35; x += 0.9)
    pano('frente', x - 0.012, x + 0.012, PL, 1.4, ZG - 0.13, 'liso', MUROJ);
  for (let k = 0; k < 5; k++)
    ventana('frente', 19.5 + k * 3.1, 19.5 + (k + 1) * 3.1, 1.4, 4.3, ZG - 0.02, {vidrio: VL, marco: 0x4a5052, nx: 2, grosor: 0.035, saliente: 0.03});

  // glazed strip above the canopy, recessed under the tower
  caja(4.9, 39.2, 4.9, YB, 1.3, ZG, 'vidrio', 0x46565a);
  for (let x = 7.3; x < 39; x += 2.4)
    pano('frente', x - 0.02, x + 0.02, 4.9, YB, 1.29, 'metal', 0x2b2e31);

  // ---------- canopy ----------
  caja(8.2, 35.6, 4.62, 4.9, -0.9, ZG, 'metal', 0x37373c);
  cuad([8.2, 4.62, -0.9], [35.6, 4.62, -0.9], [35.6, 4.3, ZG], [8.2, 4.3, ZG], 'metal', 0x28282c);
  cuad([35.6, 4.62, -0.9], [35.6, 4.62, ZG], [35.6, 4.3, ZG], [35.6, 4.3, ZG], 'metal', 0x2d2d31);
  cuad([8.2, 4.62, -0.9], [8.2, 4.62, ZG], [8.2, 4.3, ZG], [8.2, 4.3, ZG], 'metal', 0x2d2d31);

  // ---------- timber wall with the G4S logo ----------
  const ZM = ZG - 0.12;
  caja(35, 44.0, PL, 4.9, ZM, ZG, 'liso', MURO);
  pano('der', ZG, 9, 0, 4.9, 44.02, 'liso', MURO);
  for (let k = 1; k < 11; k++) {
    const x = 35 + k * 9 / 11;
    pano('frente', x - 0.014, x + 0.014, PL, 4.9, ZM - 0.01, 'liso', MUROJ);
  }
  for (const y of [1.3, 4.05])
    pano('frente', 35, 44.0, y - 0.012, y + 0.012, ZM - 0.01, 'liso', MUROJ);
  baranda('frente', X1, 43.95, 4.9, ZG + 0.1, {alto: 1.0, color: 0x1d1d20, cada: 1.1});
  baranda('der', ZG + 0.1, 32.6, 4.9, 43.9, {alto: 1.0, color: 0x1d1d20, cada: 1.5});

  const PLATA = 0xd3d6da, ZL = ZM - 0.05;
  const P = (px, py) => [35 + (px - 205) / 55.8, 4.9 - (py - 555) / 50, ZL];
  const q = (a, b, c, d, e, f, g, h) => cuad(P(a, b), P(c, d), P(e, f), P(g, h), 'metal', PLATA);
  const arco = (cx, cy, r, ri, g0, g1, n) => {
    for (let k = 0; k < n; k++) {
      const a = (g0 + (g1 - g0) * k / n) * Math.PI / 180;
      const b = (g0 + (g1 - g0) * (k + 1) / n) * Math.PI / 180;
      q(cx + r * Math.cos(a), cy - r * Math.sin(a), cx + r * Math.cos(b), cy - r * Math.sin(b),
        cx + ri * Math.cos(b), cy - ri * Math.sin(b), cx + ri * Math.cos(a), cy - ri * Math.sin(a));
    }
  };
  // G
  arco(374, 654, 38, 21, 75, 360, 16);
  q(376, 645, 412, 645, 412, 655, 376, 655);
  // slanted wedge
  q(381, 602, 432, 602, 434, 614, 404, 648);
  // 4
  q(428, 638, 441, 638, 425, 674, 411, 674);
  q(411, 672, 454, 672, 454, 684, 411, 684);
  q(430, 638, 441, 638, 441, 703, 430, 703);
  q(424, 690, 476, 690, 470, 703, 424, 703);
  // S
  arco(478, 635, 22, 10, 25, 270, 11);
  arco(478, 667, 22, 10, 90, -155, 11);
  aviso('frente', 37.4, 40.3, 1.36, 1.74, ZM - 0.03, 'An ALLIED UNIVERSAL Company', {fondo: MURO, tinta: 0xf0eee0});

  // ---------- rear podium openings ----------
  for (let k = 0; k < 6; k++)
    ventana('fondo', 6 + k * 5.6, 9.6 + k * 5.6, 1.4, 3.6, 32.75, {vidrio: VID, marco: 0x6b6f70, nx: 3, saliente: 0.03});
}
