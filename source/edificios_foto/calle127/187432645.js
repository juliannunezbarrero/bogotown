export const medidas = { ancho: 22.2, fondo: 49.1, alto: 22 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xc89b6c, L2 = 0xbd8a5a, ROJO = 0x9c5a3c, NEG = 0x25262a, TUBO = 0x8a4a32, GRIS = 0x8b8780;
  const VID = [0x56626b, 0x8f9a9e, 0x4a555e, 0xa9b1b1, 0x66727a];
  const N = 6, H = 2.7, B = 2.6;
  const sill = i => 3.7 + H * i;
  const head = i => sill(i) + 1.6;
  const vid = k => VID[((k * 7 + (k >> 2) * 3) % 5 + 5) % 5];
  const plano = (x0, x1, z0, z1, y, m, c) => cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, c);
  // roof parapet ring
  const pretil = (x0, x1, z0, z1, y0, y1) => {
    const g = 0.2;
    caja(x0, x1, y0, y1, z0, z0 + g, 'ladrillo', L);
    caja(x0, x1, y0, y1, z1 - g, z1, 'ladrillo', L);
    caja(x0, x0 + g, y0, y1, z0 + g, z1 - g, 'ladrillo', L);
    caja(x1 - g, x1, y0, y1, z0 + g, z1 - g, 'ladrillo', L);
  };
  // window with two upper sashes and a fixed lower pane
  const vent2 = (cara, a0, a1, y0, y1, p, k) => {
    const ym = y0 + (y1 - y0) * 0.33;
    ventana(cara, a0, a1, y0, ym, p, { vidrio: vid(k + 1), marco: NEG, grosor: 0.06 });
    ventana(cara, a0, a1, ym, y1, p, { vidrio: vid(k), marco: NEG, grosor: 0.06, nx: 2, ny: 1 });
  };

  // ---------- GROUND FLOOR (recessed) ----------
  caja(0.9, 22.0, 0, B, 1.3, 48.7, 'ladrillo', ROJO);
  plano(1.7, 22.1, 0, 1.4, B, 'liso', 0xa98058);
  plano(0.1, 1.0, 1.7, 6.3, B, 'liso', 0xa98058);
  plano(0.7, 1.0, 6.3, 21.6, B, 'liso', 0xa98058);
  plano(0.7, 1.0, 34, 48.9, B, 'liso', 0xa98058);
  cuad([0.1, B, 1.7], [0.9, B, 0.85], [1.7, B, 0], [1.7, B, 1.7], 'liso', 0xa98058);
  ventana('frente', 1.9, 7.1, 0.35, 2.45, 1.3, { vidrio: 0x5c666d, marco: NEG, grosor: 0.1, nx: 7, ny: 2 });
  ventana('frente', 7.8, 10.0, 1.5, 2.35, 1.3, { vidrio: 0x3c444a, marco: NEG, nx: 3, ny: 1 });
  ventana('frente', 12.4, 15.6, 0.05, 2.45, 1.3, { vidrio: 0x3c444a, marco: NEG, grosor: 0.1, nx: 4, ny: 1 });
  ventana('frente', 18.2, 21.2, 0.4, 2.4, 1.3, { vidrio: 0x3c444a, marco: NEG, nx: 4, ny: 1 });

  // ---------- MAIN VOLUMES ----------
  // A: front block, with chamfered left corner
  const TA = 20.4, DA = 19.7;
  caja(1.7, 7.0, B, DA, 0, 1.7, 'ladrillo', L);
  caja(0.1, 7.0, B, DA, 1.7, 6.3, 'ladrillo', L);
  cuad([0.1, B, 1.7], [1.7, B, 0], [1.7, TA, 0], [0.1, TA, 1.7], 'ladrillo', L);
  cuad([0.1, DA, 1.7], [0.9, DA, 0.85], [1.7, DA, 0], [1.7, DA, 1.7], 'liso', GRIS);
  caja(1.7, 7.0, DA, TA, 0, 0.2, 'ladrillo', L);
  caja(0.1, 0.3, DA, TA, 1.7, 6.3, 'ladrillo', L);
  caja(6.8, 7.0, DA, TA, 0.2, 6.3, 'ladrillo', L);
  caja(0.3, 6.8, DA, TA, 6.1, 6.3, 'ladrillo', L);
  techo(0.3, 6.8, 1.7, 6.1, DA + 0.02, 'concreto', GRIS);
  techo(1.7, 6.8, 0.2, 1.7, DA + 0.02, 'concreto', GRIS);
  caja(7.0, 22.1, B, 19.1, 0, 6.3, 'ladrillo', L);
  pretil(7.0, 22.1, 0, 6.3, 19.1, 19.8);
  techo(7.2, 21.9, 0.2, 6.1, 19.12, 'concreto', GRIS);
  // B: second section, outer skin carved by niches
  caja(1.3, 22.1, B, 19.3, 6.3, 21.6, 'ladrillo', L);
  caja(0.7, 1.3, B, 19.3, 6.3, 10.3, 'ladrillo', L);
  caja(0.7, 1.3, B, 19.3, 11.0, 21.6, 'ladrillo', L);
  for (let i = 0; i <= N; i++) {
    const y0 = i === 0 ? B : sill(i - 1) + 1.5;
    const y1 = i === N ? 19.3 : sill(i) + 0.25;
    caja(0.7, 1.3, y0, y1, 10.3, 11.0, 'ladrillo', L);
    if (i > 0) plano(0.7, 1.3, 10.3, 11.0, y0, 'liso', L2);
    if (i < N) pano('izq', 10.3, 11.0, sill(i) + 0.25, sill(i) + 1.5, 1.28, 'ladrillo', 0x94683f);
  }
  pretil(0.7, 22.1, 6.3, 21.6, 19.3, 20.0);
  techo(0.9, 21.9, 6.5, 21.4, 19.32, 'concreto', GRIS);
  // C: set back section
  caja(0.95, 22.1, B, 19.0, 21.6, 34, 'ladrillo', L);
  pretil(0.95, 22.1, 21.6, 34, 19.0, 19.7);
  techo(1.15, 21.9, 21.8, 33.8, 19.02, 'concreto', GRIS);
  // D: rear section
  caja(0.7, 22.1, B, 18.8, 34, 48.9, 'ladrillo', L);
  pretil(0.7, 22.1, 34, 48.9, 18.8, 19.5);
  techo(0.9, 21.9, 34.2, 48.7, 18.82, 'concreto', GRIS);

  // ---------- CHAMFERED CORNER WINDOWS ----------
  const ch = (t, y, o) => [0.1 + 1.6 * t - 0.728 * o, y, 1.7 - 1.7 * t - 0.685 * o];
  const chq = (t0, t1, y0, y1, o, m, c) =>
    cuad(ch(t0, y0, o), ch(t1, y0, o), ch(t1, y1, o), ch(t0, y1, o), m, c);
  for (let i = 0; i < N; i++) {
    const y0 = sill(i) - 0.15, y1 = head(i) + 0.05, ym = y0 + 0.62;
    chq(0.1, 0.9, y0 - 0.22, y0, 0.02, 'ladrillo', L2);
    chq(0.1, 0.9, y0, y1, 0.03, 'metal', NEG);
    chq(0.135, 0.865, y0 + 0.07, ym - 0.03, 0.06, 'vidrio', vid(i + 3));
    chq(0.135, 0.485, ym + 0.03, y1 - 0.07, 0.06, 'vidrio', vid(i));
    chq(0.515, 0.865, ym + 0.03, y1 - 0.07, 0.06, 'vidrio', vid(i + 1));
  }

  // ---------- MAIN FACADE ----------
  for (let i = 0; i < N; i++) {
    vent2('frente', 4.1, 5.7, sill(i), head(i), 0, i * 3 + 1);
    pano('frente', 4.0, 5.8, sill(i) - 0.22, sill(i), -0.02, 'ladrillo', L2);
    pano('frente', 4.0, 5.8, head(i), head(i) + 0.22, -0.02, 'ladrillo', L2);
  }
  // projecting bays; bal = storey with an open balcony (-1 for none)
  const bahia = (x0, x1, zf, top, nx, bal, k) => {
    if (bal < 0) {
      caja(x0, x1, B, top, zf, 0, 'ladrillo', L);
    } else {
      const s = sill(bal), h = head(bal);
      caja(x0, x1, B, s, zf, 0, 'ladrillo', L);
      caja(x0, x1, h, top, zf, 0, 'ladrillo', L);
      caja(x1 - 0.2, x1, s, h, zf, 0, 'ladrillo', L);
      plano(x0, x1, zf, 0, h, 'liso', 0xb8a98f);
      ventana('frente', x0 + 0.2, x1 - 0.5, s, h - 0.1, 0, { vidrio: 0x4a555e, marco: NEG, nx: 3, ny: 1 });
      baranda('frente', x0 + 0.05, x1 - 0.2, s, zf + 0.08, { alto: 0.25, color: NEG, cada: 0.8 });
    }
    plano(x0, x1, zf, 0, B, 'liso', 0xa98058);
    for (let i = 0; i < N; i++) {
      const s = sill(i), h = head(i);
      pano('frente', x0, x1, s - 0.22, s, zf - 0.02, 'ladrillo', L2);
      pano('frente', x0, x1, h, h + 0.22, zf - 0.02, 'ladrillo', L2);
      if (i !== bal) {
        ventana('frente', x0 + 0.03, x1 - 0.03, s, h, zf, { vidrio: vid(i + k), marco: NEG, grosor: 0.09, nx: nx, ny: 1 });
        ventana('izq', zf + 0.02, -0.04, s, h, x0, { vidrio: 0x4a555e, marco: NEG });
        ventana('der', zf + 0.02, -0.04, s, h, x1, { vidrio: 0x4a555e, marco: NEG });
      }
      // small spotlights under each window
      const w = x1 - x0;
      for (let j = 0; j < 2; j++) {
        const c = x0 + w * (0.25 + 0.5 * j);
        caja(c - 0.09, c + 0.09, s - 0.62, s - 0.5, zf - 0.25, zf, 'metal', 0x4a4038);
      }
    }
  };
  bahia(7.3, 10.0, -0.65, 19.5, 3, -1, 2);
  bahia(11.9, 16.7, -0.8, 19.5, 4, 1, 0);
  bahia(18.2, 21.0, -0.7, 19.3, 3, 3, 4);

  // tall brick shafts and downpipe
  caja(10.4, 11.7, B, 21.2, -0.35, 1.4, 'ladrillo', L);
  plano(10.4, 11.7, -0.35, 0, B, 'liso', 0xa98058);
  caja(10.32, 11.78, 21.2, 21.32, -0.43, 1.48, 'concreto', 0x7a6552);
  caja(16.9, 17.9, B, 20.8, -0.35, 1.2, 'ladrillo', L);
  plano(16.9, 17.9, -0.35, 0, B, 'liso', 0xa98058);
  caja(16.83, 17.97, 20.8, 20.92, -0.43, 1.28, 'concreto', 0x7a6552);
  caja(10.17, 10.31, B, 19.8, -0.12, 0, 'metal', TUBO);

  // signs and plaques
  aviso('frente', 14.0, 16.2, 2.95, 3.35, -0.84, 'BALCONES DE SEGOVIA', { fondo: L, tinta: 0x2c2018 });
  aviso('frente', 1.85, 2.75, 3.6, 3.95, -0.03, 'AV CALLE 127', { fondo: 0x2f6a5c, tinta: 0xf0f0e8 });
  caja(2.4, 3.3, 5.1, 5.6, -0.04, 0, 'concreto', 0xd2b08a);
  caja(1.9, 2.2, 2.95, 3.12, -0.3, 0, 'metal', 0xd8d4c8);

  // ---------- LEFT FACADE ----------
  const colsIzq = [
    [6.6, 8.2, 0.7], [17.4, 18.3, 0.7], [19.1, 20.6, 0.7],
    [22.9, 24.3, 0.95], [25.7, 26.9, 0.95], [28.2, 29.3, 0.95], [30.3, 31.3, 0.95],
    [40.8, 42.1, 0.7], [44.0, 45.2, 0.7]
  ];
  for (let i = 0; i < N; i++) {
    const s = sill(i), h = head(i);
    ventana('izq', 4.2, 4.9, s + 0.6, s + 1.3, 0.1, { vidrio: 0x4a555e, marco: NEG });
    for (let c = 0; c < colsIzq.length; c++) {
      const q = colsIzq[c];
      vent2('izq', q[0], q[1], s, h, q[2], i * 5 + c * 3);
      pano('izq', q[0] - 0.05, q[1] + 0.05, s - 0.2, s, q[2] - 0.02, 'ladrillo', L2);
    }
    ventana('izq', 11.2, 11.95, s + 0.25, s + 1.5, 0.7, { vidrio: 0x3f494f, marco: NEG });
  }
  const bahiaIzq = (z0, z1, top, k) => {
    caja(0.1, 0.7, B, top, z0, z1, 'ladrillo', L);
    plano(0.1, 0.7, z0, z1, B, 'liso', 0xa98058);
    for (let i = 0; i < N; i++) {
      const s = sill(i), h = head(i);
      ventana('izq', z0 + 0.03, z1 - 0.03, s, h, 0.1, { vidrio: vid(i + k), marco: NEG, grosor: 0.09, nx: 3, ny: 1 });
      ventana('frente', 0.12, 0.66, s, h, z0, { vidrio: 0x4a555e, marco: NEG });
      ventana('fondo', 0.12, 0.66, s, h, z1, { vidrio: 0x4a555e, marco: NEG });
      pano('izq', z0, z1, s - 0.22, s, 0.08, 'ladrillo', L2);
    }
  };
  bahiaIzq(12.5, 15.4, 19.6, 1);
  bahiaIzq(35.2, 38.0, 19.2, 3);
  // shafts / chimneys on the left side
  caja(0.72, 2.4, 19.3, 21.2, 14.9, 17.1, 'ladrillo', L);
  caja(0.64, 2.48, 21.2, 21.32, 14.82, 17.18, 'concreto', 0x7a6552);
  caja(0.6, 2.2, B, 20.8, 32.0, 34.0, 'ladrillo', L);
  plano(0.6, 0.95, 32.0, 34.0, B, 'liso', 0xa98058);
  caja(0.52, 2.28, 20.8, 20.92, 31.92, 34.08, 'concreto', 0x7a6552);
  // downpipes at the steps of the facade
  caja(0.56, 0.7, B, 20.0, 6.32, 6.46, 'metal', TUBO);
  caja(0.81, 0.95, B, 19.7, 21.62, 21.76, 'metal', TUBO);
  caja(0.56, 0.7, B, 20.0, 12.15, 12.27, 'metal', 0x3a3430);
  // ground-floor openings on the left side
  for (let j = 0; j < 9; j++) {
    const z = 3 + j * 5;
    ventana('izq', z, z + 1.5, 1.3, 2.2, 0.9, { vidrio: 0x3c444a, marco: NEG, nx: 2, ny: 1 });
  }

  // ---------- BACK FACADE (inferred) ----------
  const colsF = [[2.2, 3.8], [5.6, 7.0], [9.0, 11.6], [13.4, 14.8], [16.4, 17.8], [19.4, 21.0]];
  for (let i = 0; i < N; i++) {
    for (let c = 0; c < colsF.length; c++) {
      ventana('fondo', colsF[c][0], colsF[c][1], sill(i), head(i), 48.9,
        { vidrio: vid(i * 3 + c), marco: NEG, nx: c === 2 ? 3 : 2, ny: 1 });
    }
  }
  ventana('fondo', 9.4, 11.2, 0.05, 2.3, 48.7, { vidrio: 0x3c444a, marco: NEG, nx: 2, ny: 1 });

  // ---------- RIGHT FACADE (inferred, mostly party wall in front) ----------
  const colsD = [12, 17, 24, 29, 37, 43];
  for (let i = 0; i < N; i++) {
    for (let c = 0; c < colsD.length; c++) {
      ventana('der', colsD[c], colsD[c] + 1.5, sill(i), head(i), 22.1,
        { vidrio: vid(i * 2 + c), marco: NEG, nx: 2, ny: 1 });
    }
  }

  // ---------- ROOFTOP ----------
  caja(2.6, 6.4, 19.3, 21.85, 2.8, 9.2, 'ladrillo', L2);
  caja(2.5, 6.5, 21.85, 22, 2.7, 9.3, 'concreto', 0x857868);
  caja(12, 16, 19.0, 21.4, 24, 29, 'ladrillo', L2);
  caja(11.9, 16.1, 21.4, 21.52, 23.9, 29.1, 'concreto', 0x857868);
  ventana('frente', 13.4, 14.4, 19.1, 21.1, 24, { vidrio: 0x3c444a, marco: NEG });
}
