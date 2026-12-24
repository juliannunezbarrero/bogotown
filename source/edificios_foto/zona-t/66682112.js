export const medidas = { ancho: 17.7, fondo: 14.8, alto: 23.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb87553, LAD2 = 0xa7623f, LADOSC = 0x5a3326, PIEDRA = 0x8f897a, JUNTA = 0x68635a;
  const MARCO = 0x51463a, VID = 0x66747d, OSC = 0x2b2723, REMATE = 0x4b4540;
  const F = 1.2, L = 0.3, R = 17.5, B = 14.4, XB = 12.5, ZB = 8.6;
  const S = 4.1, T = 21.0, P = 21.6;
  const N = 6, H = 2.75, Y0 = 5.6, HV = 1.5;
  const tonos = [0x66747d, 0x8b979d, 0x56636c, 0x9aa3a6, 0x74828a];

  const fuera = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;
  // window with irregular vertical mullions
  const win = (cara, a0, a1, y0, y1, p, cortes, tono) => {
    ventana(cara, a0, a1, y0, y1, p, {vidrio: tono, marco: MARCO, grosor: 0.07, saliente: 0.06});
    for (const c of cortes) {
      const m = a0 + (a1 - a0) * c;
      pano(cara, m - 0.035, m + 0.035, y0 + 0.03, y1 - 0.03, fuera(cara, p, 0.065), 'metal', MARCO);
    }
  };

  // ---------- upper brick volumes ----------
  caja(2.9, R, S, T, F, 3.55, 'ladrillo', LAD);
  caja(L, R, S, T, 3.55, 7.95, 'ladrillo', LAD);
  caja(1.0, R, S, T, 7.95, ZB, 'ladrillo', LAD);
  caja(1.0, XB, S, T, ZB, 10.1, 'ladrillo', LAD);
  caja(L, XB, S, T, 10.1, B, 'ladrillo', LAD);
  caja(L, 1.0, 20.7, T, 7.95, 10.1, 'ladrillo', LAD);

  // soffits of the overhang
  const sof = (x0, x1, z0, z1) => cuad([x0, S, z0], [x1, S, z0], [x1, S, z1], [x0, S, z1], 'liso', 0xb9b1a3);
  sof(0.2, R, 1.1, 3.55);
  sof(L, 2.0, 3.55, B);

  // ---------- stone corner bay with wraparound windows ----------
  caja(0.42, 2.9, S, T, 1.38, 3.55, 'concreto', 0x5f594f);
  for (let k = 0; k <= N; k++) {
    const y0 = k === 0 ? S : Y0 + (k - 1) * H + HV;
    const y1 = k === N ? P + 0.08 : Y0 + k * H;
    const col = k < 2 ? 0xa39c8b : (k > 4 ? 0x77736a : PIEDRA);
    caja(0.2, 2.9, y0, y1, 1.1, 3.55, 'concreto', col);
    if (k > 0) {
      cuad([0.2, y0, 1.1], [2.9, y0, 1.1], [2.9, y0, 1.4], [0.2, y0, 1.4], 'concreto', JUNTA);
      cuad([0.2, y0, 1.1], [0.45, y0, 1.1], [0.45, y0, 3.55], [0.2, y0, 3.55], 'concreto', JUNTA);
    }
    let fila = 0;
    for (let y = y0 + 0.3; y < y1 - 0.1; y += 0.3) {
      pano('frente', 0.2, 2.9, y, y + 0.025, 1.09, 'liso', JUNTA);
      pano('izq', 1.1, 3.55, y, y + 0.025, 0.19, 'liso', JUNTA);
      for (let q = 0; q < 4; q++) {
        const d = 0.3 + q * 0.62 + (fila % 2) * 0.28;
        if (d < 2.4) {
          pano('frente', 0.2 + d, 0.225 + d, y - 0.3, y, 1.09, 'liso', JUNTA);
          pano('izq', 1.1 + d, 1.125 + d, y - 0.3, y, 0.19, 'liso', JUNTA);
        }
      }
      fila++;
    }
  }
  for (let j = 0; j < N; j++) {
    const y = Y0 + j * H;
    win('frente', 0.42, 2.88, y, y + HV, 1.38, [0.72], tonos[(j + 1) % 5]);
    win('izq', 1.38, 3.53, y, y + HV, 0.42, [0.7], tonos[(j + 3) % 5]);
  }

  // ---------- main facade windows ----------
  for (let j = 0; j < N; j++) {
    const y = Y0 + j * H;
    // dark bronze strip joining the four large windows
    pano('frente', 3.4, 14.8, y - 0.03, y + HV + 0.03, F - 0.012, 'metal', 0x66594a);
    for (let i = 0; i < 4; i++) {
      const a = 3.4 + i * 2.85;
      win('frente', a + 0.06, a + 2.79, y, y + HV, F - 0.015,
        i === 0 ? [0.22, 0.8] : (i === 3 ? [0.17, 0.83] : [0.15, 0.83]),
        j < 2 && i < 3 ? 0x46525a : tonos[(i * 2 + j * 3) % 5]);
    }
    win('frente', 15.4, 16.95, y, y + HV, F, [0.38], tonos[(j + 2) % 5]);
    caja(3.35, 14.85, y - 0.09, y - 0.03, F - 0.07, F, 'ladrillo', LAD2);
    caja(15.35, 17.0, y - 0.09, y - 0.03, F - 0.07, F, 'ladrillo', LAD2);
  }
  aviso('frente', 15.98, 16.85, 5.72, 6.98, F - 0.09, 'SE VENDE O SE ARRIENDA', {fondo: 0xf2f0ea, tinta: 0x9a2f2a});
  aviso('frente', 3.1, 3.55, 4.5, 4.78, F - 0.03, 'CL 79', {fondo: 0x1f6a45, tinta: 0xffffff});

  // soldier course along the lower edge
  pano('frente', 2.9, R, S, S + 0.27, F - 0.012, 'ladrillo', LAD2);
  for (let x = 3.05; x < R - 0.05; x += 0.2) pano('frente', x, x + 0.02, S, S + 0.27, F - 0.02, 'liso', 0x855038);
  pano('izq', 3.55, 7.95, S, S + 0.27, L - 0.012, 'ladrillo', LAD2);
  pano('izq', 10.1, B, S, S + 0.27, L - 0.012, 'ladrillo', LAD2);

  // ---------- left facade (Carrera 12, entrance side) ----------
  for (let j = 0; j < N; j++) {
    const y = Y0 + j * H;
    const vs = [[12.65, 14.05, 0.35], [10.75, 12.2, 0.35], [5.95, 7.4, 0.68]];
    vs.forEach((v, i) => {
      win('izq', v[0], v[1], y, y + HV, L, [v[2]], tonos[(i + j * 2) % 5]);
      caja(L - 0.06, L, y - 0.09, y - 0.03, v[0] - 0.05, v[1] + 0.05, 'ladrillo', LAD2);
    });
  }
  // tall recessed glazed slot with splayed brick reveals
  const za = 7.95, zb = 8.35, zc = 9.7, zd = 10.1;
  cuad([L, S, za], [0.94, S, zb], [0.94, 20.7, zb], [L, 20.7, za], 'ladrillo', LAD2);
  cuad([L, S, zd], [0.94, S, zc], [0.94, 20.7, zc], [L, 20.7, zd], 'ladrillo', LAD2);
  cuad([L, 20.7, za], [L, 20.7, zd], [1.0, 19.9, zc], [1.0, 19.9, zb], 'ladrillo', 0x8a5138);
  pano('izq', zb, zc, S, 20.0, 0.96, 'vidrio', 0x3f4c57);
  for (let j = 0; j <= N; j++) {
    const y = 4.95 + j * H;
    if (y < 19.8) {
      caja(0.88, 0.97, y, y + 0.07, zb, zc, 'metal', 0x25282b);
      caja(0.88, 0.97, y + 0.24, y + 0.3, zb, zc, 'metal', 0x25282b);
    }
  }
  caja(0.88, 0.97, S, 20.0, zb, zb + 0.06, 'metal', 0x25282b);
  caja(0.88, 0.97, S, 20.0, zc - 0.06, zc, 'metal', 0x25282b);
  // toothed brick edges
  for (let y = S + 0.1; y < 20.6; y += 0.24) {
    pano('izq', za - 0.17, za - 0.04, y, y + 0.12, L - 0.015, 'liso', LADOSC);
    pano('izq', zd + 0.04, zd + 0.17, y, y + 0.12, L - 0.015, 'liso', LADOSC);
  }
  // half-round ornament above the slot
  const cz = (za + zd) / 2, rr = 0.5;
  for (let i = 0; i < 6; i += 2) {
    const a = Math.PI * i / 6, b = Math.PI * (i + 1) / 6, c = Math.PI * (i + 2) / 6;
    const pt = t => [L - 0.03, 20.95 + rr * Math.sin(t), cz + rr * Math.cos(t)];
    cuad([L - 0.03, 20.95, cz], pt(a), pt(b), pt(c), 'concreto', 0x8f8a72);
  }
  // building name
  aviso('izq', 4.6, 6.1, 5.15, 5.4, L - 0.03, 'EDIFICIO', {fondo: LAD, tinta: 0x2e2a28});
  aviso('izq', 3.75, 7.1, 4.8, 5.08, L - 0.03, 'CENTRO PROFESIONAL', {fondo: LAD, tinta: 0x2e2a28});
  aviso('izq', 4.35, 6.5, 4.47, 4.72, L - 0.03, 'CRA. 12 Nº 79-08', {fondo: LAD, tinta: 0x2e2a28});

  // ---------- recessed stone ground floor ----------
  const G = 2.6, GX = 1.8;
  caja(GX, 14.2, 0, S, G, ZB, 'concreto', PIEDRA);
  caja(14.2, R, 0, S, 3.4, ZB, 'concreto', 0x7d776b);
  caja(17.1, R, 0, S, G, 3.4, 'concreto', PIEDRA);
  caja(GX, XB, 0, S, ZB, B, 'concreto', PIEDRA);
  for (let k = 0; k < 9; k++) {
    const y = 1.5 + k * 0.3;
    if (y > 3.95) break;
    pano('frente', GX, 6.5, y, y + 0.025, G - 0.01, 'liso', JUNTA);
    pano('frente', 11.3, 14.2, y, y + 0.025, G - 0.01, 'liso', JUNTA);
    pano('izq', G, 10.4, y, y + 0.025, GX - 0.01, 'liso', JUNTA);
    for (let q = 0; q < 7; q++) {
      const x = GX + 0.3 + q * 0.62 + (k % 2) * 0.3;
      if (x < 6.4) pano('frente', x, x + 0.025, y, Math.min(y + 0.3, S), G - 0.01, 'liso', JUNTA);
      const x2 = 11.5 + q * 0.62 + (k % 2) * 0.3;
      if (x2 < 14.1) pano('frente', x2, x2 + 0.025, y, Math.min(y + 0.3, S), G - 0.01, 'liso', JUNTA);
    }
  }
  // service door and small high windows
  caja(6.55, 7.95, 1.4, 3.95, G - 0.06, G, 'metal', 0x3a2c22);
  for (let i = 0; i < 6; i++) pano('frente', 6.65 + i * 0.21, 6.8 + i * 0.21, 1.5, 3.85, G - 0.07, 'liso', 0x4d3828);
  ventana('frente', 4.8, 5.5, 3.5, 3.9, G, {vidrio: 0x2f3336, marco: OSC});
  ventana('frente', 11.45, 12.3, 3.45, 3.9, G, {vidrio: 0x2f3336, marco: OSC});
  ventana('frente', 14.4, 15.3, 3.45, 3.9, 3.4, {vidrio: 0x2f3336, marco: OSC});
  ventana('frente', 15.9, 16.8, 3.45, 3.9, 3.4, {vidrio: 0x2f3336, marco: OSC});
  ventana('izq', 4.5, 5.4, 3.45, 3.9, GX, {vidrio: 0x2f3336, marco: OSC});
  ventana('izq', 6.4, 7.3, 3.45, 3.9, GX, {vidrio: 0x2f3336, marco: OSC});

  // garage doors with diagonal timber slats
  const porton = (x0, x1, y0, y1, z, baja) => {
    caja(x0, x1, y0, y1, z - 0.08, z, 'metal', 0x1f1815);
    const w = x1 - x0 - 0.16, h = y1 - y0 - 0.16, m = 0.85, t = 0.2;
    for (let c = -m * w; c < h; c += 0.31) {
      const a = Math.max(0, -c / m), b = Math.min(w, (h - c - t) / m);
      if (b - a < 0.08) continue;
      const X = u => baja ? x1 - 0.08 - u : x0 + 0.08 + u;
      const Y = u => y0 + 0.08 + c + m * u;
      cuad([X(a), Y(a), z - 0.1], [X(b), Y(b), z - 0.1], [X(b), Y(b) + t, z - 0.1], [X(a), Y(a) + t, z - 0.1], 'liso', 0x8a5232);
    }
  };
  porton(8.4, 11.2, 1.1, 3.98, G, true);
  porton(14.35, 17.05, 0, 2.7, 3.4, false);
  caja(14.2, 17.1, 2.7, 3.0, 3.2, 3.4, 'metal', OSC);

  // ramp to the upper garage
  inclinado(6.3, 10.3, 0.02, 0.05, 1.1, G, 'concreto', 0xa5a198);
  inclinado(10.3, 11.3, 0.507, F, 1.1, G, 'concreto', 0xa5a198);
  pano('frente', 10.3, 11.3, 0, 0.51, F, 'concreto', 0x99958c);
  cuad([10.3, 0, 0.05], [10.3, 0, F], [10.3, 0.507, F], [10.3, 0.02, 0.05], 'concreto', 0x99958c);

  // ---------- brick planters ----------
  const VERDE = [0x6f8136, 0x8a9640, 0x5a6d2f, 0x7b8b3b];
  const jardinera = (x0, x1, z0, z1, h) => {
    caja(x0, x1, 0, h, z0, z1, 'ladrillo', 0xa85d3f);
    pano('frente', x0, x1, h - 0.16, h, z0 - 0.01, 'ladrillo', 0x8f4a33);
  };
  const seto = (x0, x1, z0, z1, y, enX) => {
    const largo = enX ? x1 - x0 : z1 - z0, n = Math.max(1, Math.round(largo / 0.6)), d = largo / n;
    for (let i = 0; i < n; i++) {
      const h = 0.42 + ((i * 7) % 5) * 0.045, e = ((i * 3) % 4) * 0.03;
      if (enX) caja(x0 + i * d, x0 + (i + 1) * d, y, y + h, z0 + e, z1, 'liso', VERDE[i % 4]);
      else caja(x0 + e, x1, y, y + h, z0 + i * d, z0 + (i + 1) * d, 'liso', VERDE[(i + 1) % 4]);
    }
  };
  jardinera(0.2, 6.3, 0.05, G, 1.6);
  cuad([6.3, 0, 0.05], [8.2, 0, G], [8.2, 1.6, G], [6.3, 1.6, 0.05], 'ladrillo', 0xa85d3f);
  cuad([6.3, 1.6, 0.05], [8.2, 1.6, G], [6.3, 1.6, G], [6.3, 1.6, 1.3], 'liso', 0x5a6d2f);
  seto(0.35, 6.3, 0.2, 1.5, 1.6, true);
  jardinera(11.3, 14.1, 1.22, G, 1.55);
  seto(11.4, 14.0, 1.32, 2.4, 1.55, true);
  jardinera(17.12, R, 1.22, G, 1.1);
  seto(17.15, R - 0.03, 1.3, 2.5, 1.1, false);
  // planters on the entrance side
  caja(0.2, GX, 0, 1.6, G, 9.6, 'ladrillo', 0xa85d3f);
  pano('izq', 0.05, 9.6, 1.44, 1.6, 0.19, 'ladrillo', 0x8f4a33);
  seto(0.35, 1.3, 1.5, 9.4, 1.6, false);
  caja(0.2, GX, 0, 1.6, 12.6, B, 'ladrillo', 0xa85d3f);
  seto(0.35, 1.3, 12.75, B - 0.05, 1.6, false);

  // globe lamps fixed to the planters
  const farol = (x, z, y) => {
    caja(x - 0.035, x + 0.035, y, 3.6, z - 0.035, z + 0.035, 'metal', 0x70767a);
    caja(x - 0.13, x + 0.13, 3.6, 3.86, z - 0.13, z + 0.13, 'liso', 0xf1eee4);
    caja(x - 0.09, x + 0.09, 3.55, 3.91, z - 0.09, z + 0.09, 'liso', 0xf1eee4);
  };
  farol(6.0, 0.65, 1.6);
  farol(12.8, 1.5, 1.55);

  // ---------- entrance steps and glass door ----------
  for (let i = 0; i < 8; i++) {
    const x = 0.2 + i * 0.16;
    caja(x, GX, i * 0.19, (i + 1) * 0.19, 9.6, 12.6, 'concreto', i % 2 ? 0xb3aa9b : 0xa79e8f);
    pano('izq', 9.6, 12.6, (i + 1) * 0.19 - 0.045, (i + 1) * 0.19, x - 0.006, 'liso', 0x7d7468);
  }
  ventana('izq', 10.5, 12.1, 1.52, 3.95, GX, {vidrio: 0x7f8f92, marco: 0xb9bcbc, nx: 2, ny: 1});
  pano('izq', 11.2, 11.24, 2.3, 2.9, GX - 0.09, 'metal', 0xd0d2d2);
  for (let i = 0; i < 3; i++) {
    const x = 0.3 + i * 0.55, yb = Math.min(8, Math.floor((x - 0.2) / 0.16) + 1) * 0.19;
    caja(x - 0.02, x + 0.02, yb - 0.05, 1.08 + (x - 0.2) * 1.15, 12.2, 12.24, 'metal', 0x9a9d9f);
  }
  cuad([0.28, 1.12, 12.22], [1.42, 2.43, 12.22], [1.42, 2.49, 12.22], [0.28, 1.18, 12.22], 'metal', 0x9a9d9f);
  win('izq', 12.8, 14.2, 2.35, 3.75, GX, [0.5], 0x4c575c);

  // ---------- back and right side ----------
  for (let j = 0; j < N; j++) {
    const y = Y0 + j * H;
    win('fondo', 2.2, 4.0, y, y + HV, B, [0.4], tonos[j % 5]);
    win('fondo', 5.6, 7.4, y, y + HV, B, [0.4], tonos[(j + 2) % 5]);
    win('fondo', 9.2, 11.0, y, y + HV, B, [0.4], tonos[(j + 4) % 5]);
    win('fondo', 14.0, 16.0, y, y + HV, ZB, [0.4], tonos[(j + 1) % 5]);
    win('der', 10.3, 12.3, y, y + HV, XB, [0.4], tonos[(j + 3) % 5]);
  }
  caja(13.2, 14.2, 0, 2.2, ZB, ZB + 0.06, 'metal', 0x4a4038);

  // ---------- roof, parapets and penthouse ----------
  techo(0.45, R - 0.2, F + 0.2, ZB - 0.2, T + 0.03, 'concreto', 0x8d8a84);
  techo(0.45, XB - 0.2, ZB - 0.2, B - 0.2, T + 0.03, 'concreto', 0x8d8a84);
  const pretil = (x0, x1, z0, z1) => {
    caja(x0, x1, T, P, z0, z1, 'ladrillo', LAD);
    caja(x0 - 0.04, Math.min(x1 + 0.04, 17.54), P, P + 0.07, z0 - 0.04, z1 + 0.04, 'liso', REMATE);
  };
  pretil(2.9, R, F, F + 0.2);
  pretil(L, L + 0.2, 3.55, B);
  pretil(R - 0.2, R, F + 0.2, ZB);
  pretil(XB, R - 0.2, ZB - 0.2, ZB);
  pretil(XB - 0.2, XB, ZB, B);
  pretil(L + 0.2, XB - 0.2, B - 0.2, B);

  caja(1.0, 4.6, T, 23.3, 7.9, 10.6, 'ladrillo', LAD);
  caja(0.92, 4.68, 23.3, 23.42, 7.82, 10.68, 'liso', REMATE);
  ventana('izq', 8.5, 9.6, 22.2, 22.9, 1.0, {vidrio: VID, marco: MARCO, nx: 2});
  caja(4.6, 4.66, T, 23.05, 8.8, 9.7, 'metal', 0x5a5550);
  caja(8.0, 10.2, T, 22.3, 9.6, 11.8, 'concreto', 0x9a968d);
  caja(13.5, 14.5, T, 21.75, 5.2, 6.2, 'metal', 0xa9adae);
}
