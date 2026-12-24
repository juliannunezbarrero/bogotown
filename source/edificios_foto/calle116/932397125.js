export const medidas = { ancho: 20, fondo: 34.3, alto: 15.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe9e8e3, BL2 = 0xdcdbd6, GR = 0x55575d, PL = 0x3f4147, MA = 0x2a2c30, REJ = 0xd4d4d0;
  const CLARO = 0x9aa1a5, OSC = 0x35424f, MEDIO = 0x66727b;
  const XR = 19.72, XM = 17.8, ZF = 6.9, ZB = 27.25, ZE = 34.0;
  const T = 14.0, P = 14.55, PISO = 2.6, S0 = 1.75, HV = 1.45;
  const sill = i => S0 + PISO * i;

  // ---------- Volumes ----------
  // front strip, with entrance recess and two vertical grooves
  caja(0, 5.0, 0, T, 0, 3, 'concreto', BL);
  caja(5.0, 5.8, 0, T, 0.12, 3, 'concreto', BL2);
  caja(5.8, 6.4, 0, T, 0, 3, 'concreto', BL);
  caja(6.4, 9.8, 3.2, T, 0, 3, 'concreto', BL);
  caja(9.8, 12.85, 0, T, 0, 3, 'concreto', BL);
  caja(12.85, 13.7, 0, T, 0.12, 3, 'concreto', BL2);
  caja(13.7, XR, 0, T, 0, 3, 'concreto', BL);
  // rest of front block, middle body and rear wing
  caja(0, XR, 0, T, 3, ZF, 'concreto', BL);
  caja(0, XM, 0, T, ZF, ZB, 'concreto', BL);
  caja(0, XR, 0, T, ZB, ZE, 'concreto', BL);

  // ---------- Roof and parapets ----------
  techo(0.2, XR - 0.2, 0.3, ZF - 0.2, T + 0.02, 'concreto', 0x8b8a86);
  techo(0.2, XM - 0.2, ZF - 0.2, ZB + 0.2, T + 0.02, 'concreto', 0x8b8a86);
  techo(0.2, XR - 0.2, ZB + 0.2, ZE - 0.2, T + 0.02, 'concreto', 0x8b8a86);
  const muro = (x0, x1, z0, z1, y) => {
    caja(x0, x1, T, y, z0, z1, 'concreto', BL);
    caja(x0, x1, y, y + 0.08, z0, z1, 'liso', PL);
  };
  muro(0, 5.0, 0, 0.22, P);
  muro(5.0, 5.8, 0.12, 0.34, P - 0.28);
  muro(5.8, 12.85, 0, 0.22, P);
  muro(12.85, 13.7, 0.12, 0.34, P - 0.28);
  muro(13.7, XR, 0, 0.22, P);
  muro(0, 0.2, 0.22, ZE - 0.2, P);
  muro(XR - 0.2, XR, 0.22, 1.7, P);
  muro(XR - 0.2, XR, 1.7, 5.1, 15.08);
  muro(XR - 0.2, XR, 5.1, ZF, P);
  muro(XM, XR - 0.2, ZF - 0.2, ZF, P);
  muro(XM - 0.2, XM, ZF - 0.2, ZB + 0.2, P);
  muro(XM, XR, ZB, ZB + 0.2, P);
  muro(XR - 0.2, XR, ZB + 0.2, 29, P);
  muro(XR - 0.2, XR, 29, 32.4, 15.08);
  muro(XR - 0.2, XR, 32.4, ZE - 0.2, P);
  muro(0, XR, ZE - 0.2, ZE, P);
  // stair and lift housing, set well back
  caja(7, 11, T, 15.15, 14, 19, 'concreto', BL2);

  // ---------- Helpers ----------
  const vent = (a0, a1, y0, y1, frac, vidrio) => {
    ventana('frente', a0, a1, y0, y1, 0, { vidrio, marco: MA, grosor: 0.06, saliente: 0.05 });
    if (frac > 0) {
      const m = a0 + (a1 - a0) * frac;
      caja(m - 0.03, m + 0.03, y0, y1, -0.05, 0, 'metal', MA);
    }
  };
  const rejas = (a0, a1, y0, y1) => {
    const n = Math.round((a1 - a0) / 0.17);
    for (let k = 1; k < n; k++) {
      const x = a0 + (a1 - a0) * k / n;
      caja(x - 0.012, x + 0.012, y0 + 0.03, y1 - 0.03, -0.09, -0.02, 'metal', REJ);
    }
    caja(a0, a1, y0 + 0.4, y0 + 0.43, -0.09, -0.02, 'metal', REJ);
  };
  const banda = (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, -0.25, 0, 'concreto', GR);
    cuad([a0, y0, -0.25], [a1, y0, -0.25], [a1, y0, 0], [a0, y0, 0], 'concreto', PL);
  };
  const alfeizar = (a0, a1, y) =>
    caja(a0 - 0.1, a1 + 0.1, y - 0.08, y, -0.1, 0, 'liso', PL);

  // ---------- Main facade ----------
  const v1 = [MEDIO, CLARO, CLARO, OSC, CLARO];
  const v2 = [MEDIO, CLARO, CLARO, MEDIO, CLARO];
  const v3 = [CLARO, CLARO, CLARO, CLARO, CLARO];
  const v4 = [CLARO, MEDIO, CLARO, OSC, OSC];
  const v5 = [0x6e6257, MEDIO, CLARO, OSC, MEDIO];
  for (let i = 0; i < 5; i++) {
    const s = sill(i), t = s + HV, b = i === 0 ? 0.42 : s - (PISO - HV);
    // column 1: plain window with thin sill
    vent(1.15, 2.52, s, t, 0.5, v1[i]);
    alfeizar(1.15, 2.52, s);
    // column 2: window over grey panel
    vent(3.22, 4.45, s, t, 0.6, v2[i]);
    banda(3.02, 4.6, b, s);
    // columns 3 and 4: joined by a long grey band
    if (i > 0) {
      vent(6.45, 8.9, s, t, 0.14, v3[i]);
      if (i === 1) caja(7.98, 8.04, s, t, -0.05, 0, 'metal', MA);
      banda(6.2, 12.55, b, s);
    } else {
      banda(9.85, 12.55, b, s);
    }
    vent(9.98, 12.42, s, t, i === 0 ? 0.12 : 0.2, v4[i]);
    // column 5
    vent(14.18, 15.9, s, t, 0.32, v5[i]);
    banda(14.0, 16.05, b, s);
    // column 6: slits
    vent(18.1, 18.66, s + 0.1, t, 0, OSC);
    alfeizar(18.1, 18.66, s + 0.1);
  }
  // window bars on the lower floors
  rejas(1.15, 2.52, sill(0), sill(0) + HV);
  rejas(3.22, 4.45, sill(0), sill(0) + HV);
  rejas(9.98, 12.42, sill(0), sill(0) + HV);
  rejas(14.18, 15.9, sill(0), sill(0) + HV);
  rejas(9.98, 12.42, sill(1), sill(1) + HV);
  rejas(14.18, 15.9, sill(1), sill(1) + HV);

  // fine vertical joints beside the grooves
  for (const x of [4.98, 5.8, 12.83, 13.7])
    caja(x, x + 0.02, 0.42, T, -0.008, 0.12, 'liso', 0xb9b8b3);

  // plinth and planters
  caja(0, 6.4, 0, 0.42, -0.1, 0.12, 'concreto', PL);
  caja(9.8, XR, 0, 0.42, -0.1, 0.12, 'concreto', PL);
  caja(0, 2.75, 0, 1.1, -0.3, 0, 'concreto', GR);
  caja(1.1, 5.9, 0, 0.5, -0.85, -0.1, 'concreto', PL);
  techo(1.2, 5.8, -0.77, -0.32, 0.51, 'concreto', 0x4b4a35);
  caja(13.3, XR, 0, 0.5, -0.85, -0.1, 'concreto', PL);
  techo(13.4, XR - 0.1, -0.77, -0.27, 0.51, 'concreto', 0x4b4a35);

  // ---------- Recessed entrance ----------
  for (let k = 0; k < 6; k++)
    caja(6.4, 9.8, 0, 0.15 * (k + 1), k * 0.3 - 0.1, 3, 'concreto', k % 2 ? 0x918c84 : 0x878279);
  cuad([6.4, 3.19, 0], [9.8, 3.19, 0], [9.8, 3.19, 3], [6.4, 3.19, 3], 'liso', 0xd8d3c4);
  pano('frente', 6.4, 9.8, 0.9, 3.19, 2.99, 'concreto', 0xdedacd);
  ventana('frente', 6.6, 8.5, 0.9, 2.55, 2.98, { vidrio: 0x4a4038, marco: MA, nx: 2, ny: 1 });
  aviso('frente', 7.5, 9.6, 2.66, 3.08, 2.96, 'santa paula', { fondo: 0xdedacd, tinta: 0x2e2b28 });
  // brown handrail on the right-hand wall
  caja(9.72, 9.8, 1.72, 1.8, 1.4, 2.6, 'liso', 0x6b3a2a);
  cuad([9.74, 1.0, 0.1], [9.74, 1.1, 0.1], [9.74, 1.8, 1.4], [9.74, 1.7, 1.4], 'liso', 0x6b3a2a);
  cuad([9.74, 1.1, 0.1], [9.8, 1.1, 0.1], [9.8, 1.8, 1.4], [9.74, 1.8, 1.4], 'liso', 0x6b3a2a);
  // potted plant
  caja(8.8, 9.15, 0.9, 1.2, 2.4, 2.75, 'liso', 0x8a4a32);
  caja(8.84, 9.11, 1.2, 1.75, 2.44, 2.71, 'liso', 0x3f5a2e);

  // ---------- Right side ----------
  const colDer = (z0, z1, p, k) => {
    for (let i = 0; i < 5; i++) {
      const s = sill(i), b = i === 0 ? 0.42 : s - (PISO - HV);
      ventana('der', z0 + 0.1, z1 - 0.1, s, s + HV, p,
        { vidrio: (i + k) % 3 === 0 ? CLARO : MEDIO, marco: MA, nx: 2, ny: 1 });
      caja(p, p + 0.15, b, s, z0, z1, 'concreto', GR);
      cuad([p, b, z0], [p + 0.15, b, z0], [p + 0.15, b, z1], [p, b, z1], 'concreto', PL);
    }
  };
  colDer(1.8, 3.5, XR, 0);
  colDer(5.0, 6.6, XR, 1);
  for (let k = 0; k < 5; k++) colDer(8.6 + k * 3.8, 10.5 + k * 3.8, XM, k);
  colDer(28.3, 30.0, XR, 2);
  colDer(31.5, 33.1, XR, 0);
  caja(XR, XR + 0.08, 0, 0.42, 0, ZF, 'concreto', PL);
  caja(XM, XM + 0.08, 0, 0.42, ZF, ZB, 'concreto', PL);
  caja(XR, XR + 0.08, 0, 0.42, ZB, ZE, 'concreto', PL);

  // ---------- Back ----------
  const cols = [[1.4, 3.2], [5.2, 7.8], [9.6, 12.2], [14.6, 16.6]];
  for (let c = 0; c < cols.length; c++) {
    const a0 = cols[c][0], a1 = cols[c][1];
    for (let i = 0; i < 5; i++) {
      const s = sill(i), b = i === 0 ? 0.42 : s - (PISO - HV);
      ventana('fondo', a0 + 0.1, a1 - 0.1, s, s + HV, ZE,
        { vidrio: (i + c) % 2 ? MEDIO : CLARO, marco: MA, nx: 2, ny: 1 });
      caja(a0, a1, b, s, ZE, ZE + 0.1, 'concreto', GR);
    }
  }
  // the left side stays a blank party wall against the neighbour
}
