export const medidas = { ancho: 47.5, fondo: 19.9, alto: 17.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x6f7169, GRISC = 0x85877e, AMAR = 0xdcc38c, BASE = 0xdec896, LAD = 0xba6c4c;
  const MARCO = 0xd6d8d7, VID = 0x8ea2b4, METAL = 0x9a9d9c, ROOF = 0x8b8a84;
  const B = 3.1, T = 17.35, TF = 17.75, P = 2.5, N = 5;
  const F = 0.4, R = 1.8, BK = 19.6;
  const sill = i => B + 1.35 + P * i;
  const piso = i => B + 0.6 + P * i;
  const YA = B + 1.33, YB = sill(N - 1) + 1.33;

  const vol = (x0, x1, z0, z1, top, col) => {
    caja(x0, x1, B, top, z0, z1, 'concreto', col);
    techo(x0, x1, z0, z1, top + 0.02, 'concreto', ROOF);
  };
  const soffit = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);
  const vent = (cara, a0, a1, y0, y1, p, nx) =>
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: nx, ny: 1 });

  // ---------- base wall ----------
  caja(0.9, 41.2, 0, B, 0.7, 16.5, 'liso', BASE);
  caja(0.9, 8.9, 0, B, 16.5, 19.4, 'liso', BASE);
  caja(11.5, 41.2, 0, B, 16.5, 19.5, 'liso', BASE);
  caja(41.2, 46.2, 0, B, 0.7, 7.4, 'liso', BASE);
  caja(41.2, 46.2, 0, B, 12.8, 19.5, 'liso', BASE);

  // ---------- block 1 (corner) ----------
  vol(1.9, 5.3, 1.6, 3.6, T, GRIS);
  vol(0.9, 5.3, 3.6, 16.3, T, GRIS);
  vol(1.9, 5.3, 16.3, 18.3, T, GRIS);
  vol(5.3, 8.9, F, 19.55, T, GRIS);
  vol(8.9, 11.4, F, 16.6, T, GRIS);
  // ---------- block 2 ----------
  vol(13.3, 17.75, F, BK, T, GRIS);
  vol(17.75, 24.4, R, BK, T, GRIS);
  vol(24.4, 29.35, F, BK, T, GRIS);
  // ---------- block 3 ----------
  vol(31.3, 35.55, F, BK, T, GRIS);
  vol(35.55, 41.2, R, BK, T, GRIS);
  vol(41.2, 41.75, R, 7.4, T, GRIS);
  vol(41.75, 46.3, F, 7.4, T, GRIS);
  vol(46.3, 46.8, 4.6, 7.4, T, GRIS);
  vol(41.2, 46.3, 12.7, BK, T, GRIS);
  vol(46.3, 46.8, 12.7, 15.6, T, GRIS);
  soffit(46.2, 46.8, 4.6, 7.4, B, 'concreto', GRIS);
  soffit(46.2, 46.8, 12.7, 15.6, B, 'concreto', GRIS);
  // ---------- recessed links ----------
  vol(11.4, 13.3, 5.5, 15.5, 16.3, AMAR);
  vol(29.35, 31.3, 5.5, 15.5, 16.3, AMAR);

  // soffits of the overhanging blocks
  [[5.3, 11.4], [13.3, 17.75], [24.4, 29.35], [31.3, 35.55], [41.75, 46.3]].forEach(s =>
    soffit(s[0], s[1], F, 0.75, B, 'concreto', GRIS));

  // ---------- gaps: curb, fence, windows ----------
  [[11.4, 13.3], [29.35, 31.3]].forEach(g => {
    caja(g[0], g[1], B - 0.15, B + 0.15, 0.6, 0.95, 'concreto', GRIS);
    baranda('frente', g[0], g[1], B + 0.15, 0.78, { alto: 1.6, color: 0xc9cbc8, cada: 0.16 });
    for (let i = 0; i < N; i++) {
      vent('frente', g[0] + 0.25, g[1] - 0.25, sill(i) - 0.35, sill(i) + 1.25, 5.5, 2);
      vent('fondo', g[0] + 0.35, g[1] - 0.35, sill(i), sill(i) + 1.2, 15.5, 2);
    }
  });

  // ---------- yellow panels with paired windows ----------
  // [panel x0, x1, windows x0, x1]
  const frentes = [
    [6.2, 9.85, 6.75, 9.8],
    [14.75, 17.75, 14.8, 17.5],
    [24.4, 27.95, 25.0, 27.9],
    [32.6, 35.55, 32.65, 35.35],
    [41.75, 44.9, 42.15, 44.85]
  ];
  frentes.forEach(f => {
    pano('frente', f[0], f[1], YA, YB, F - 0.02, 'liso', AMAR);
    const w = (f[3] - f[2] - 0.14) / 2;
    for (let i = 0; i < N; i++) {
      vent('frente', f[2], f[2] + w, sill(i), sill(i) + 1.3, F - 0.02, 2);
      vent('frente', f[3] - w, f[3], sill(i), sill(i) + 1.3, F - 0.02, 2);
    }
  });

  // ---------- railings with horizontal bars ----------
  const railX = (x0, x1, y, z) => {
    for (let k = 0; k < 4; k++) {
      const h = y + 0.24 + k * 0.23;
      caja(x0, x1, h, h + 0.035, z, z + 0.04, 'metal', METAL);
    }
    const n = Math.max(2, Math.round((x1 - x0) / 1.3));
    for (let k = 0; k <= n; k++) {
      const x = x0 + (x1 - x0 - 0.05) * k / n;
      caja(x, x + 0.05, y - 0.12, y + 0.98, z - 0.01, z + 0.05, 'metal', METAL);
    }
  };
  const railZ = (z0, z1, y, x) => {
    for (let k = 0; k < 4; k++) {
      const h = y + 0.24 + k * 0.23;
      caja(x, x + 0.04, h, h + 0.035, z0, z1, 'metal', METAL);
    }
    for (let k = 0; k <= 2; k++) {
      const z = z0 + (z1 - z0 - 0.05) * k / 2;
      caja(x - 0.01, x + 0.05, y - 0.12, y + 0.98, z, z + 0.05, 'metal', METAL);
    }
  };

  // ---------- brick-framed balcony bays ----------
  const bahia = (x0, x1) => {
    const a = x0 + 0.6, b = x1 - 0.6, m = (a + b) / 2;
    caja(x0, a, B, TF, 0.1, R, 'ladrillo', LAD);
    caja(b, x1, B, TF, 0.1, R, 'ladrillo', LAD);
    caja(a, b, TF - 0.45, TF, 0.1, R, 'ladrillo', LAD);
    soffit(a, b, 0.1, R, TF - 0.45, 'ladrillo', LAD);
    caja(x0, x1, T, TF, R, R + 0.25, 'ladrillo', LAD);
    caja(a, b, B, B + 0.6, 0.1, R, 'ladrillo', LAD);
    soffit(x0, x1, 0.1, 0.75, B, 'ladrillo', LAD);
    caja(m - 0.1, m + 0.1, B + 0.6, TF - 0.45, 0.45, R, 'concreto', GRISC);
    for (let i = 0; i < N; i++) {
      const y = piso(i);
      if (i > 0) {
        caja(a, b, y - 0.45, y, 0.0, R, 'concreto', GRISC);
        soffit(a, b, 0.0, R, y - 0.45, 'concreto', GRISC);
      }
      vent('frente', m - 2.3, m - 0.12, y + 0.03, y + 2.0, R, 3);
      vent('frente', m + 0.12, m + 2.3, y + 0.03, y + 2.0, R, 3);
      railX(a, b, y, i > 0 ? 0.03 : 0.12);
    }
  };
  bahia(17.75, 24.4);
  bahia(35.55, 41.75);
  aviso('frente', 19.3, 20.4, piso(3) + 0.95, piso(3) + 1.6, R - 0.07, 'SE VENDE', { fondo: 0xe6d94a, tinta: 0xc8321e });

  // ---------- corner balconies, front-left and back-left ----------
  const esquina = (z0, z1, atras) => {
    // z0..z1: extent of the open balcony; the glazing is set back from the corner
    const zg = atras ? 18.3 : 1.6;
    const cara = atras ? 'fondo' : 'frente';
    // front/back brick pier
    if (atras) caja(5.25, 6.2, B, TF, zg, 19.65, 'ladrillo', LAD);
    else caja(5.25, 6.2, B, TF, 0.1, zg, 'ladrillo', LAD);
    // side brick pier
    if (atras) caja(0.6, 1.95, B, TF, 15.5, 16.35, 'ladrillo', LAD);
    else caja(0.6, 1.95, B, TF, 3.55, 4.4, 'ladrillo', LAD);
    // crown
    const c0 = atras ? 15.5 : 0.1, c1 = atras ? 19.65 : 4.4;
    caja(0.55, 6.2, TF - 0.45, TF, c0, c1, 'ladrillo', LAD);
    soffit(0.55, 5.3, c0, c1, TF - 0.45, 'concreto', GRISC);
    techo(0.85, 5.9, c0 + 0.3, c1 - 0.3, TF + 0.02, 'concreto', ROOF);
    // brick bottom band
    caja(0.55, 5.3, B, B + 0.6, z0, z1, 'ladrillo', LAD);
    soffit(0.55, 6.2, z0, z1, B - 0.01, 'ladrillo', LAD);
    for (let i = 0; i < N; i++) {
      const y = piso(i);
      if (i > 0) {
        caja(0.5, 5.25, y - 0.45, y, z0, z1, 'concreto', GRISC);
        soffit(0.5, 5.25, z0, z1, y - 0.45, 'concreto', GRISC);
      }
      vent(cara, 2.0, 5.1, y + 0.03, y + 2.05, zg, 4);
      if (atras) vent('izq', 16.45, 18.2, y + 0.03, y + 2.05, 1.9, 2);
      else vent('izq', 1.7, 3.45, y + 0.03, y + 2.05, 1.9, 2);
      railX(0.6, 5.25, y, atras ? z1 - 0.08 : z0 + 0.03);
      railZ(z0 + 0.05, z1 - 0.05, y, 0.6);
    }
  };
  esquina(0.05, 3.6, false);
  esquina(16.3, 19.6, true);

  // ---------- left side facade ----------
  caja(0.78, 0.92, B, T, 9.2, 12.6, 'liso', AMAR);
  soffit(0.6, 0.95, 3.6, 16.3, B, 'concreto', GRIS);
  for (let i = 0; i < N; i++) {
    const y = sill(i);
    vent('izq', 4.75, 6.1, y, y + 1.3, 0.9, 2);
    vent('izq', 7.6, 8.4, y, y + 1.2, 0.9, 1);
    vent('izq', 9.8, 10.85, y, y + 1.3, 0.78, 2);
    vent('izq', 10.95, 12.0, y, y + 1.3, 0.78, 2);
    vent('izq', 13.6, 15.0, y, y + 1.3, 0.9, 2);
  }

  // ---------- right side: courtyard notch and narrow windows ----------
  pano('der', 8.2, 11.9, B, T, 41.22, 'ladrillo', LAD);
  pano('frente', 43.6, 46.0, B, T, 12.68, 'ladrillo', LAD);
  for (let i = 0; i < N; i++) {
    const y = sill(i);
    vent('der', 8.6, 9.9, y, y + 1.3, 41.22, 2);
    vent('der', 10.2, 11.5, y, y + 1.3, 41.22, 2);
    vent('frente', 44.1, 45.6, y - 0.2, y + 1.3, 12.68, 2);
    vent('der', 13.9, 14.4, y, y + 1.2, 46.8, 1);
    vent('der', 16.4, 16.9, y, y + 1.2, 46.3, 1);
    vent('der', 17.5, 18.0, y, y + 1.2, 46.3, 1);
  }

  // ---------- back facade ----------
  const traseras = [
    [14.75, 17.75], [19.3, 22.9], [24.4, 27.95],
    [32.6, 35.55], [37.0, 40.4], [41.75, 44.9]
  ];
  traseras.forEach(f => {
    pano('fondo', f[0], f[1], YA, YB, BK + 0.02, 'liso', AMAR);
    const m = (f[0] + f[1]) / 2;
    for (let i = 0; i < N; i++) {
      vent('fondo', m - 1.4, m - 0.07, sill(i), sill(i) + 1.3, BK + 0.02, 2);
      vent('fondo', m + 0.07, m + 1.4, sill(i), sill(i) + 1.3, BK + 0.02, 2);
    }
  });
  pano('fondo', 6.2, 8.6, YA, YB, 19.57, 'liso', AMAR);
  for (let i = 0; i < N; i++) {
    vent('fondo', 6.7, 8.2, sill(i), sill(i) + 1.3, 19.57, 2);
  }
}
