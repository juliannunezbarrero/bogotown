export const medidas = { ancho: 57, fondo: 3.5, alto: 13.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8c8b80, GRIS2 = 0x7b7a70, AZUL = 0x1f3558, AZUL2 = 0x16263f;
  const LAD = 0xb27f61, MARCO = 0xc3c7c6, REMATE = 0x9a988c, CUB = 0x6f6e69;
  const N = 5, PISO = 2.35, Y0 = 0.95, HV = 1.55;
  const HT = 12.5, HG = 12.15, HR = 12.0, ZF = 3.42, ZG = 0.4, ZR = 2.05, TW = 2.3;
  const vidrios = [0xb4bcc0, 0x59646a, 0x98a3a8, 0xc6cac9, 0x454f55, 0xa9b1b3, 0x7b878d];
  const bahias = [[2.1, 11], [13.1, 22.1], [24.1, 33], [35.1, 44.1], [46.1, 55]];

  // Vertical strip: brick spandrel + window on every storey
  function columna(a0, a1, p, nx, b, c) {
    for (let i = 0; i < N; i++) {
      const y0 = Y0 + i * PISO, y1 = y0 + HV;
      const yb = i === 0 ? 0.2 : y0 - PISO + HV;
      pano('frente', a0, a1, yb, y0, p - 0.02, 'ladrillo', LAD);
      let v = vidrios[(b * 3 + c * 5 + i * 4 + b * i) % vidrios.length];
      if (b === 2 && c === 1 && i === 1) v = 0x8fae4c;
      if (b === 3 && c === 3 && i === 2) v = 0x6fae62;
      if (b === 3 && c === 3 && i === 1) v = 0x3f7fc0;
      if (b === 1 && c === 3 && i === 3) v = 0x8c5a62;
      ventana('frente', a0, a1, y0, y1, p, { vidrio: v, marco: MARCO, grosor: 0.06, saliente: 0.06, nx: nx, ny: 1 });
      // low transom that separates the fixed lower panes
      caja(a0 + 0.05, a1 - 0.05, y0 + 0.46, y0 + 0.51, p - 0.05, p + 0.01, 'metal', MARCO);
    }
  }

  function torre(x0, x1, w0, w1, b, c) {
    caja(x0, x1, 0, HT, 0.06, ZF, 'concreto', GRIS);
    caja(x0, x1, 0, HT, 0, 0.06, 'liso', AZUL);
    caja(x0, x1, HT, HT + 0.06, 0, ZF, 'concreto', AZUL2);
    columna(w0, w1, 0, 2, b, c);
    for (let i = 0; i < N; i++) {
      const y = Y0 + i * PISO + HV;
      pano('frente', x0, w0, y - 0.02, y + 0.02, -0.015, 'liso', AZUL2);
      pano('frente', w1, x1, y - 0.02, y + 0.02, -0.015, 'liso', AZUL2);
      pano('izq', 0.08, 2.0, y - 0.02, y + 0.02, x0 - 0.015, 'liso', GRIS2);
      pano('der', 0.08, 2.0, y - 0.02, y + 0.02, x1 + 0.015, 'liso', GRIS2);
    }
  }

  bahias.forEach(([x0, x1], b) => {
    const g0 = x0 + TW, g1 = x1 - TW, xm = (x0 + x1) / 2;
    torre(x0, g0, x0 + 0.76, x0 + 1.54, b, 0);
    torre(g1, x1, x1 - 1.54, x1 - 0.76, b, 3);

    // Grey central body, slightly behind and below the blue towers
    caja(g0, g1, 0, 11.95, ZG, ZF, 'concreto', GRIS);
    caja(g0, g1, 11.95, HG, ZG, ZG + 0.18, 'concreto', REMATE);
    caja(g0, g1, 11.95, HG, ZF - 0.18, ZF, 'concreto', REMATE);
    techo(g0, g1, ZG + 0.18, ZF - 0.18, 11.97, 'concreto', CUB);
    const a = [x0 + 2.78, x0 + 4.02], d = [x1 - 4.02, x1 - 2.78];
    columna(a[0], a[1], ZG, 3, b, 1);
    columna(d[0], d[1], ZG, 3, b, 2);
    pano('frente', xm - 0.02, xm + 0.02, 0, HG, ZG - 0.015, 'liso', GRIS2);
    for (let i = 0; i < N; i++) {
      const y = Y0 + i * PISO + HV;
      pano('frente', g0, a[0], y - 0.02, y + 0.02, ZG - 0.015, 'liso', GRIS2);
      pano('frente', a[1], d[0], y - 0.02, y + 0.02, ZG - 0.015, 'liso', GRIS2);
      pano('frente', d[1], g1, y - 0.02, y + 0.02, ZG - 0.015, 'liso', GRIS2);
    }

    // Back: same storeys, simpler rhythm
    [[x0 + 0.7, x0 + 1.6], [xm - 1.7, xm - 0.45], [xm + 0.45, xm + 1.7], [x1 - 1.6, x1 - 0.7]].forEach(([q0, q1], c) => {
      for (let i = 0; i < N; i++) {
        const y0 = Y0 + i * PISO;
        ventana('fondo', q0, q1, y0, y0 + HV, ZF, { vidrio: vidrios[(b + c * 2 + i * 3) % 7], marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 2 });
        pano('fondo', q0, q1, i === 0 ? 0.2 : y0 - PISO + HV, y0, ZF + 0.02, 'ladrillo', LAD);
      }
    });
  });

  // Deep recesses between the bays
  for (let b = 0; b < 4; b++) {
    const r0 = bahias[b][1], r1 = bahias[b + 1][0], m = (r0 + r1) / 2;
    caja(r0, r1, 0, HR, ZR, ZF, 'concreto', GRIS);
    caja(r0, r1, HR, HR + 0.12, ZR, ZR + 0.2, 'concreto', REMATE);
    techo(r0, r1, ZR + 0.2, ZF, HR + 0.02, 'concreto', CUB);
    for (let i = 0; i < N; i++) {
      const y0 = Y0 - 0.2 + i * PISO, y1 = y0 + 1.8;
      pano('frente', r0 + 0.08, r1 - 0.08, i === 0 ? 0.1 : y0 - PISO + 1.8, y0, ZR - 0.02, 'ladrillo', LAD);
      if (b === 0 && i === 0) {
        caja(m - 0.85, m - 0.03, 0, 2.2, ZR - 0.05, ZR, 'metal', 0x4a392c);
        ventana('frente', m + 0.05, r1 - 0.1, y0, y1, ZR, { vidrio: 0x59646a, marco: MARCO, nx: 2 });
      } else {
        let v = vidrios[(b * 2 + i * 3 + 1) % 7];
        if (b === 1 && i === 1) v = 0x7e9a58;
        if (b === 3 && i === 2) v = 0x8e2f4c;
        ventana('frente', r0 + 0.1, m - 0.03, y0, y1, ZR, { vidrio: v, marco: MARCO, grosor: 0.06, nx: 2, ny: 2 });
        ventana('frente', m + 0.03, r1 - 0.1, y0, y1, ZR, { vidrio: vidrios[(b + i * 2 + 4) % 7], marco: MARCO, grosor: 0.06, nx: 2, ny: 2 });
      }
      caja(r0, r1, y1 - 0.04, y1 + 0.06, ZR - 0.1, ZR, 'concreto', GRIS2);
    }
    for (let i = 0; i < N; i++) {
      const y0 = Y0 + i * PISO;
      ventana('fondo', m - 0.5, m + 0.5, y0, y0 + 1.2, ZF, { vidrio: 0x7b878d, marco: MARCO, saliente: 0.05, nx: 2 });
    }
  }

  // Left end: oblique blank wall following the lot line
  const LX = 0.15;
  cuad([LX, 0, ZF], [2.1, 0, 0.02], [2.1, HR, 0.02], [LX, HR, ZF], 'concreto', GRIS);
  pano('fondo', LX, 2.1, 0, HR, ZF, 'concreto', GRIS);
  cuad([2.1, HR, ZF], [LX, HR, ZF], [(LX + 2.1) / 2, HR, (ZF + 0.02) / 2], [2.1, HR, 0.02], 'concreto', CUB);
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * PISO + HV;
    if (y < HR) cuad([LX - 0.01, y - 0.02, ZF - 0.01], [2.08, y - 0.02, 0.02], [2.08, y + 0.02, 0.02], [LX - 0.01, y + 0.02, ZF - 0.01], 'liso', GRIS2);
  }

  // Right end: oblique recessed wall with its window column and blue edge
  const RX0 = 55, RZ0 = 2.1, RX1 = 56.9, RZ1 = ZF;
  const L = Math.sqrt((RX1 - RX0) * (RX1 - RX0) + (RZ1 - RZ0) * (RZ1 - RZ0));
  const ux = (RX1 - RX0) / L, uz = (RZ1 - RZ0) / L;
  const obl = (s0, s1, y0, y1, o, mat, col) => {
    const P = (s, y) => [RX0 + ux * s + uz * o, y, RZ0 + uz * s - ux * o];
    cuad(P(s0, y0), P(s1, y0), P(s1, y1), P(s0, y1), mat, col);
  };
  obl(0, L, 0, HR, 0, 'concreto', GRIS);
  obl(L - 0.55, L, 0, HR, 0.015, 'liso', AZUL);
  pano('fondo', RX0, RX1, 0, HR, ZF, 'concreto', GRIS);
  cuad([RX0, HR, ZF], [RX0, HR, RZ0], [(RX0 + RX1) / 2, HR, (RZ0 + RZ1) / 2], [RX1, HR, ZF], 'concreto', CUB);
  for (let i = 0; i < N; i++) {
    const y0 = Y0 - 0.1 + i * PISO, y1 = y0 + 1.7;
    const s0 = 0.2, s1 = L - 0.65, sm = (s0 + s1) / 2;
    obl(s0, s1, i === 0 ? 0.1 : y0 - PISO + 1.7, y0, 0.02, 'ladrillo', LAD);
    obl(s0, s1, y0, y1, 0.03, 'metal', MARCO);
    const v = vidrios[(i * 3 + 2) % 7];
    obl(s0 + 0.06, sm - 0.03, y0 + 0.55, y1 - 0.06, 0.05, 'vidrio', v);
    obl(sm + 0.03, s1 - 0.06, y0 + 0.55, y1 - 0.06, 0.05, 'vidrio', v);
    obl(s0 + 0.06, sm - 0.03, y0 + 0.06, y0 + 0.49, 0.05, 'vidrio', v);
    obl(sm + 0.03, s1 - 0.06, y0 + 0.06, y0 + 0.49, 0.05, 'vidrio', v);
  }

  // Sale banner in a fourth-floor window of the fourth bay
  const sy = Y0 + 3 * PISO;
  aviso('frente', 44.1 - 3.98, 44.1 - 2.82, sy + 0.75, sy + 1.48, ZG - 0.09, 'SE VENDE', { fondo: 0xd8b0b2, tinta: 0xb02a35 });

  // Roof aerials and satellite dish
  const antena = (x, z, y) => {
    caja(x - 0.025, x + 0.025, y, 13.4, z - 0.025, z + 0.025, 'metal', 0x6a6c6c);
    caja(x - 0.5, x + 0.5, 13.2, 13.24, z - 0.02, z + 0.02, 'metal', 0x6a6c6c);
    for (let k = 0; k < 4; k++) {
      const q = x - 0.42 + k * 0.28;
      caja(q - 0.012, q + 0.012, 13.1, 13.36, z - 0.015, z + 0.015, 'metal', 0x6a6c6c);
    }
  };
  antena(10.2, 1.6, HT);
  antena(29.0, 1.6, 11.9);
  antena(39.4, 1.6, 11.9);
  antena(48.9, 1.6, 11.9);
  caja(47.67, 47.73, HT, 12.95, 1.0, 1.06, 'metal', 0x55585a);
  cuad([47.4, 12.75, 0.98], [47.95, 12.75, 0.98], [48.0, 13.15, 1.12], [47.45, 13.15, 1.12], 'metal', 0x55585a);
}
