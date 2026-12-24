export const medidas = { ancho: 20.5, fondo: 19.0, alto: 22.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb0623f, LAD2 = 0x8f4e34, CON = 0xb5a795, CREMA = 0xc9bda4;
  const NEG = 0x1d1c1c, MARCO = 0x2a2523, VID = 0x64757a, VIDC = 0x8d9f9f, GRIS = 0x77736c;

  // Brick volume with recessed flat roof, parapet and coping
  function cuerpo(x0, x1, y0, y1, z0, z1){
    const h = 0.55, t = 0.22;
    caja(x0, x1, y0, y1 - h, z0, z1, 'ladrillo', LAD);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, y1 - h + 0.02, 'concreto', GRIS);
    const muros = [[x0, x1, z0, z0 + t], [x0, x1, z1 - t, z1], [x0, x0 + t, z0 + t, z1 - t], [x1 - t, x1, z0 + t, z1 - t]];
    for (const m of muros){
      caja(m[0], m[1], y1 - h, y1 - 0.07, m[2], m[3], 'ladrillo', LAD);
      caja(m[0], m[1], y1 - 0.07, y1, m[2], m[3], 'ladrillo', LAD2);
    }
  }
  // Front window: dark frame, irregular mullions, cream reveal
  function vf(a0, a1, y0, y1, p, cortes, borde){
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.06});
    for (const c of cortes){
      const m = a0 + (a1 - a0) * c;
      caja(m - 0.03, m + 0.03, y0, y1, p - 0.07, p, 'metal', MARCO);
    }
    if (borde){
      const b = 0.06, q = p - 0.05;
      caja(a0 - b, a1 + b, y0 - b, y0, q, p, 'concreto', CREMA);
      caja(a0 - b, a1 + b, y1, y1 + b, q, p, 'concreto', CREMA);
      caja(a0 - b, a0, y0, y1, q, p, 'concreto', CREMA);
      caja(a1, a1 + b, y0, y1, q, p, 'concreto', CREMA);
    }
  }

  // ---------- Massing ----------
  cuerpo(0.6, 7.7, 0, 13.5, 0.7, 9.8);
  cuerpo(7.7, 12.1, 0, 13.5, 1.2, 9.8);
  caja(12.1, 20.4, 0, 4.95, 1.2, 13.0, 'ladrillo', LAD);
  cuerpo(12.1, 20.4, 4.95, 16.0, 0.4, 13.0);
  caja(12.1, 20.4, 4.87, 4.95, 0.4, 1.2, 'liso', 0x6b3a28);
  cuerpo(0.1, 12.1, 0, 19.8, 9.8, 18.85);

  // ---------- Main facade, left wings ----------
  for (let i = 0; i < 4; i++){
    const c = 4.3 + 2.7 * i;
    vf(2.0, 4.4, c - 0.75, c + 0.75, 0.7, [0.11, 0.5], true);
    vf(8.8, 11.6, c - 0.75, c + 0.75, 1.2, [0.11, 0.5], true);
  }
  vf(2.05, 4.55, 1.3, 2.4, 0.7, [0.12], true);
  vf(5.3, 7.3, 1.35, 2.5, 0.7, [0.14, 0.82], false);

  // Glazed bay
  caja(5.25, 7.65, 2.7, 13.6, 0.06, 1.2, 'vidrio', VIDC);
  for (let i = 0; i < 5; i++){
    const y = 2.68 + 2.7 * i;
    caja(5.12, 7.78, y, y + 0.42, -0.06, 1.2, 'concreto', CON);
    if (i < 4){
      const a = y + 0.42, b = y + 2.7, m = a + 0.78;
      for (const x of [5.22, 6.42, 7.6]) caja(x, x + 0.07, a, b, 0.0, 0.07, 'metal', NEG);
      for (const h of [a, m, b - 0.06]){
        caja(5.22, 7.67, h, h + 0.06, 0.0, 0.07, 'metal', NEG);
        caja(5.2, 5.26, h, h + 0.06, 0.07, 0.7, 'metal', NEG);
        caja(7.64, 7.7, h, h + 0.06, 0.07, 1.2, 'metal', NEG);
      }
      caja(5.2, 5.26, a, b, 0.62, 0.7, 'metal', NEG);
      caja(7.64, 7.7, a, b, 1.12, 1.2, 'metal', NEG);
    }
  }
  caja(5.05, 7.85, 13.9, 14.0, -0.12, 1.2, 'concreto', 0x8f8678);

  // Black service door and louvred garage
  caja(7.8, 9.25, 0, 2.5, 1.12, 1.2, 'metal', NEG);
  caja(8.5, 8.53, 0.05, 2.45, 1.1, 1.12, 'metal', 0x3a3838);
  caja(8.6, 8.66, 1.0, 1.25, 1.06, 1.12, 'metal', 0x8a8a88);
  caja(7.45, 7.65, 1.75, 2.1, 0.62, 0.7, 'metal', NEG);
  caja(9.6, 11.5, 0, 2.55, 1.14, 1.2, 'metal', NEG);
  for (let k = 0; k < 14; k++){
    const y = 0.15 + k * 0.17;
    caja(9.68, 10.51, y, y + 0.07, 1.09, 1.14, 'metal', 0x383634);
    caja(10.59, 11.42, y, y + 0.07, 1.09, 1.14, 'metal', 0x383634);
  }
  // Downpipe
  caja(7.86, 7.94, 2.6, 13.4, 1.12, 1.2, 'metal', 0x8b5a45);

  // ---------- Projecting hotel volume ----------
  for (let i = 0; i < 4; i++){
    const c = 6.6 + 2.7 * i;
    vf(13.65, 15.8, c - 0.65, c + 0.65, 0.4, [0.28], false);
    vf(16.7, 18.85, c - 0.65, c + 0.65, 0.4, [0.73], false);
    caja(13.6, 15.85, c - 0.73, c - 0.65, 0.34, 0.4, 'ladrillo', LAD2);
    caja(16.65, 18.9, c - 0.73, c - 0.65, 0.34, 0.4, 'ladrillo', LAD2);
  }
  caja(12.1, 20.4, 4.95, 5.13, 0.37, 0.4, 'ladrillo', LAD2);
  vf(16.8, 18.9, 3.1, 4.55, 1.2, [0.16, 0.24], false);
  vf(16.0, 19.4, 0.7, 1.55, 1.2, [0.33, 0.66], true);

  // Entrance
  caja(12.75, 14.75, 0, 2.8, 1.1, 1.2, 'liso', 0x5b3825);
  ventana('frente', 12.9, 13.75, 0.08, 2.65, 1.1, {vidrio: 0x3c4040, marco: 0x4a2d1e, nx: 2, ny: 3});
  ventana('frente', 13.8, 14.6, 0.08, 2.65, 1.1, {vidrio: 0x3c4040, marco: 0x4a2d1e, nx: 2, ny: 3});

  // Wrought-iron canopy
  caja(11.7, 15.6, 3.2, 3.3, -1.1, 1.2, 'metal', NEG);
  caja(11.7, 15.6, 2.8, 2.85, -1.1, -1.05, 'metal', NEG);
  caja(11.7, 11.75, 2.8, 2.85, -1.05, 1.2, 'metal', NEG);
  caja(15.55, 15.6, 2.8, 2.85, -1.05, 1.2, 'metal', NEG);
  for (let k = 0; k <= 26; k++){
    const x = 11.7 + k * 0.148;
    caja(x, x + 0.045, k % 2 ? 2.85 : 2.7, 3.2, -1.1, -1.06, 'metal', NEG);
  }
  for (let k = 1; k < 14; k++){
    const z = -1.1 + k * 0.16;
    caja(11.7, 11.74, k % 2 ? 2.85 : 2.7, 3.2, z, z + 0.045, 'metal', NEG);
    caja(15.56, 15.6, k % 2 ? 2.85 : 2.7, 3.2, z, z + 0.045, 'metal', NEG);
  }
  for (const x of [11.9, 15.3]){
    caja(x, x + 0.09, 0, 3.2, -1.02, -0.93, 'metal', NEG);
    caja(x - 0.08, x + 0.17, 0, 0.25, -1.09, -0.86, 'metal', NEG);
  }

  // Oval hotel plaque
  const n = 14, cx = 17.85, cy = 2.3, rx = 1.0, ry = 0.47;
  for (let k = 0; k < n; k++){
    const u = -1 + (2 * k + 1) / n, h = ry * Math.sqrt(1 - u * u);
    caja(cx + rx * (u - 1 / n), cx + rx * (u + 1 / n), cy - h, cy + h, 1.12, 1.2, 'concreto', 0xb9b5aa);
  }
  aviso('frente', 17.13, 18.57, 2.3, 2.56, 1.1, 'HOTEL SAINT SIMON', {fondo: 0xb9b5aa, tinta: 0x35332f});
  aviso('frente', 17.25, 18.45, 2.02, 2.22, 1.1, 'CRA. 14 No 81-34', {fondo: 0xb9b5aa, tinta: 0x35332f});

  // ---------- Left side, low wing ----------
  for (let i = 0; i < 4; i++){
    const c = 4.3 + 2.7 * i;
    ventana('izq', 3.9, 4.5, c - 0.7, c + 0.7, 0.6, {vidrio: VID, marco: MARCO});
  }
  ventana('izq', 2.1, 3.5, 1.2, 2.5, 0.6, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('izq', 7.3, 8.4, 1.2, 2.3, 0.6, {vidrio: VID, marco: MARCO, nx: 2});

  // Side glazed bay
  caja(0.28, 0.6, 2.7, 13.6, 6.35, 9.6, 'vidrio', VIDC);
  for (let i = 0; i < 5; i++){
    const y = 2.68 + 2.7 * i;
    caja(0.18, 0.6, y, y + 0.42, 6.25, 9.7, 'concreto', CON);
    if (i < 4){
      const a = y + 0.42, b = y + 2.7;
      for (const z of [6.33, 7.4, 8.47, 9.55]) caja(0.22, 0.29, a, b, z, z + 0.07, 'metal', NEG);
      for (const h of [a, a + 0.78, b - 0.06]) caja(0.22, 0.29, h, h + 0.06, 6.33, 9.62, 'metal', NEG);
    }
  }

  // ---------- Tall rear wing, left face ----------
  for (let i = 0; i < 5; i++){
    const c = 7.7 + 2.7 * i;
    for (const w of [[10.7, 12.4], [13.8, 14.8], [16.2, 17.8]]){
      ventana('izq', w[0], w[1], c - 0.75, c + 0.75, 0.1, {vidrio: VID, marco: MARCO, nx: 2});
    }
  }
  // Double-height shopfront
  caja(0.04, 0.1, 0, 5.9, 10.1, 10.5, 'liso', 0xd9dcda);
  caja(0.04, 0.1, 0, 5.9, 18.3, 18.7, 'liso', 0xd9dcda);
  caja(0.04, 0.1, 4.75, 5.9, 10.5, 18.3, 'liso', 0xd9dcda);
  caja(0.04, 0.1, 2.75, 3.15, 10.5, 18.3, 'liso', 0xc4d0d0);
  ventana('izq', 10.5, 18.3, 3.15, 4.75, 0.1, {vidrio: 0x48585c, marco: 0x55595a, nx: 5});
  ventana('izq', 10.5, 13.3, 0.1, 2.75, 0.1, {vidrio: 0x6f8c94, marco: 0x55595a, nx: 2});
  ventana('izq', 13.3, 15.3, 0.1, 2.75, 0.1, {vidrio: 0x526a72, marco: 0x55595a, nx: 2});
  ventana('izq', 15.3, 18.3, 0.1, 2.75, 0.1, {vidrio: 0x6f8c94, marco: 0x55595a, nx: 2});
  aviso('izq', 11.6, 17.2, 4.95, 5.75, 0.02, 'KICKSLAB', {fondo: 0xd9dcda, tinta: 0x20262b});

  // ---------- Back and hidden sides ----------
  rejilla(0.8, 11.6, 6.3, 19.1, 4, 5, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 18.85, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.55, margenY: 0.6});
  ventana('fondo', 2.0, 4.0, 1.2, 2.5, 18.85, {vidrio: VID, marco: MARCO, nx: 2});
  caja(8.0, 9.2, 0, 2.3, 18.85, 18.92, 'metal', NEG);
  for (let i = 0; i < 4; i++){
    const c = 6.6 + 2.7 * i;
    ventana('fondo', 13.7, 15.7, c - 0.65, c + 0.65, 13.0, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 16.8, 18.8, c - 0.65, c + 0.65, 13.0, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('der', 15.2, 16.6, c + 0.4, c + 1.7, 12.1, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- Roof structures ----------
  // Brick box behind the bay
  caja(4.5, 7.6, 12.95, 14.5, 1.7, 5.2, 'ladrillo', LAD);
  caja(4.45, 7.65, 14.5, 14.6, 1.65, 5.25, 'ladrillo', LAD2);
  // Olive sloped roof beside the hotel volume
  const OL = 0x6d6340;
  caja(8.3, 12.1, 12.95, 15.0, 5.0, 9.8, 'liso', OL);
  inclinado(8.3, 12.1, 13.0, 2.4, 15.0, 5.0, 'liso', OL);
  cuad([8.3, 12.95, 2.4], [8.3, 12.95, 5.0], [8.3, 15.0, 5.0], [8.3, 13.0, 2.4], 'liso', 0x5c5336);
  // Set-back penthouse on the hotel volume
  caja(14.6, 20.4, 15.45, 18.1, 4.2, 12.6, 'ladrillo', LAD);
  caja(14.55, 20.4, 18.1, 18.2, 4.15, 12.65, 'ladrillo', LAD2);
  ventana('frente', 15.6, 17.4, 16.2, 17.5, 4.2, {vidrio: VID, marco: MARCO, nx: 2});
  caja(12.6, 14.6, 15.45, 17.0, 6.5, 12.0, 'liso', OL);
  // Glazed attic on the tall wing
  caja(0.7, 3.4, 19.25, 21.6, 10.4, 16.0, 'vidrio', VIDC);
  caja(0.6, 3.5, 21.6, 21.9, 10.3, 16.1, 'metal', 0x4c4f50);
  for (let k = 0; k < 6; k++){
    const z = 10.36 + k * 1.114;
    caja(0.64, 0.72, 19.25, 21.6, z, z + 0.08, 'metal', 0x4c4f50);
  }
  for (const x of [0.64, 1.98, 3.32]) caja(x, x + 0.08, 19.25, 21.6, 10.34, 10.42, 'metal', 0x4c4f50);
  caja(4.2, 9.2, 19.25, 21.2, 9.9, 15.0, 'ladrillo', LAD);
  caja(4.15, 9.25, 21.2, 21.3, 9.85, 15.05, 'ladrillo', LAD2);
  // Exhaust duct
  caja(3.0, 3.6, 12.95, 20.6, 9.2, 9.8, 'metal', 0xa3a7a8);
  for (let k = 0; k < 5; k++) caja(2.96, 3.64, 14.2 + k * 1.4, 14.28 + k * 1.4, 9.16, 9.8, 'metal', 0x7f8384);
  // TV aerials
  for (const m of [[6.7, 16.0], [7.3, 16.5]]){
    caja(m[0], m[0] + 0.05, 14.6, m[1], 2.2, 2.25, 'metal', 0x55504c);
    caja(m[0] - 0.5, m[0] + 0.5, m[1] - 0.08, m[1] - 0.04, 2.2, 2.25, 'metal', 0x55504c);
    for (let k = 0; k < 4; k++){
      const x = m[0] - 0.42 + k * 0.26;
      caja(x, x + 0.03, m[1] - 0.08, m[1] - 0.04, 1.95, 2.5, 'metal', 0x55504c);
    }
  }
}
