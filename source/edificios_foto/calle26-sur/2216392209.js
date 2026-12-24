export const medidas = { ancho: 64.1, fondo: 25.4, alto: 56.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8684a, LAD2 = 0x9c5f44, CON = 0x8d8a7a, CON2 = 0x77756a, MAR = 0xe6e6e0, OSC = 0x33383b;
  const B = 6.1, P = 2.6, Y1 = 3.5, X9 = 54.9, XM = 18.3, XT = 57.3;
  const HA = Y1 + 12 * P, HB = Y1 + 15 * P, HC = Y1 + 19 * P;
  const vidrios = [0x5a656c, 0x8d969a, 0x6d777c, 0xb4b8b6, 0x4d575e, 0xa3a9a9, 0x7b8589];
  const tono = (i, j) => vidrios[(i * 5 + j * 3 + ((i * j) % 4)) % 7];

  // cheap window: frame and glass as flat panels
  const simple = (cara, a0, a1, y0, y1, p, col) => {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    pano(cara, a0, a1, y0, y1, p + s * 0.02, 'metal', MAR);
    const m = (a0 + a1) / 2;
    pano(cara, a0 + 0.07, m - 0.03, y0 + 0.07, y1 - 0.07, p + s * 0.04, 'vidrio', col);
    pano(cara, m + 0.03, a1 - 0.07, y0 + 0.07, y1 - 0.07, p + s * 0.04, 'vidrio', col);
  };
  // cheapest window: one frame panel and one glass panel
  const plana = (cara, a0, a1, y0, y1, p, col) => {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    pano(cara, a0, a1, y0, y1, p + s * 0.02, 'metal', MAR);
    pano(cara, a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, p + s * 0.04, 'vidrio', col);
  };
  // flat roof with parapet and concrete coping at the front
  const azotea = (x0, x1, z0, z1, y) => {
    techo(x0, x1, z0, z1, y + 0.02, 'concreto', 0x85827b);
    caja(x0, x1, y, y + 0.5, z0, z0 + 0.2, 'ladrillo', LAD);
    caja(x0, x1, y + 0.5, y + 0.6, z0, z0 + 0.25, 'concreto', CON2);
    caja(x0, x1, y, y + 0.6, z1 - 0.2, z1, 'ladrillo', LAD);
    caja(x0, x0 + 0.2, y, y + 0.6, z0 + 0.2, z1 - 0.2, 'ladrillo', LAD);
    caja(x1 - 0.2, x1, y, y + 0.6, z0 + 0.2, z1 - 0.2, 'ladrillo', LAD);
  };

  // ---------- MASSING ----------
  caja(0.3, X9 - 0.1, 0, 3.25, 2.4, 22, 'concreto', 0x86877a);
  caja(XM, XT, 0, 3.25, 4.2, 25.2, 'ladrillo', LAD);
  caja(0.1, XM, 3.2, HA, 0, 22, 'ladrillo', LAD);
  caja(XM, X9, 3.2, HB, 0, 4.2, 'ladrillo', LAD);
  caja(XM, XT, 3.2, HC, 4.2, 25.2, 'ladrillo', LAD);
  caja(XM, X9, HB, HC, 3, 4.2, 'ladrillo', LAD);
  azotea(0.1, XM, 0, 22, HA);
  techo(XM, X9, 0, 3, HB + 0.02, 'concreto', 0x85827b);
  caja(XM, X9, HB, HB + 0.5, 0, 0.2, 'ladrillo', LAD);
  caja(XM, X9, HB + 0.5, HB + 0.6, -0.05, 0.25, 'concreto', CON2);
  caja(XM, XM + 0.2, HB, HB + 0.6, 0.25, 3, 'ladrillo', LAD);
  caja(X9 - 0.2, X9, HB, HB + 0.6, 0.25, 3, 'ladrillo', LAD);
  azotea(XM, XT, 4.2, 25.2, HC);
  caja(XM, X9, HC, HC + 0.6, 3, 4.2, 'ladrillo', LAD);
  // lift machine room and tank
  caja(34, 43, HC, 56, 10, 17, 'ladrillo', LAD2);
  caja(33.8, 43.2, 56, 56.2, 9.8, 17.2, 'concreto', CON2);
  caja(25, 29, HC, HC + 1.9, 12, 16, 'concreto', CON);
  simple('frente', 36, 38, HC + 1.1, HC + 2.2, 10, 0x5a656c);

  // ---------- COLUMNS AND BEAM ----------
  for (let c = 0; c <= 9; c++) {
    const x = Math.min(Math.max(c * B, 0.3), X9 - 0.2);
    const h = c < 3 ? HA + 0.65 : HB + 0.65;
    caja(x - 0.27, x + 0.27, 0, h, -0.35, 0.05, 'concreto', CON);
    caja(x - 0.27, x + 0.27, 0, 3.25, 0.05, 1.5, 'concreto', CON);
    pano('frente', x - 0.12, x - 0.07, 0.2, h - 0.1, -0.36, 'concreto', CON2);
    pano('frente', x + 0.07, x + 0.12, 0.2, h - 0.1, -0.36, 'concreto', CON2);
  }
  caja(0.1, X9, 3.2, 3.5, -0.12, 0.1, 'concreto', 0x98958a);

  // ---------- MAIN FACADE WINDOWS ----------
  // [start, end, type]: i = opener left, d = opener right, a = both, r = narrow louvred
  const S = [[0.36, 2.05, 'i'], [4.05, 5.74, 'd']];
  const H = [[0.38, 2.2, 'd'], [2.38, 3.2, 'r'], [3.38, 5.74, 'a']];
  const Hm = [[0.36, 2.72, 'a'], [2.9, 3.72, 'r'], [3.9, 5.72, 'i']];
  const G = [[0.36, 2.75, 'a'], [2.92, 4.75, 'd'], [4.92, 5.74, 'r']];
  const Gm = [[0.36, 1.18, 'r'], [1.35, 3.18, 'i'], [3.35, 5.74, 'a']];
  const E = [[0.36, 2.93, 'a'], [3.17, 5.74, 'a']];
  const vanos = [S, Hm, Gm, S, E, S, G, H, S];
  for (let b = 0; b < 9; b++) {
    const n = b < 3 ? 12 : 15, x0 = b * B, v = vanos[b];
    for (let f = 0; f < n; f++) {
      const y0 = Y1 + f * P + 0.92, y1 = y0 + 1.42;
      if (v.length === 3) pano('frente', x0 + 0.28, x0 + 5.82, y0 - 0.05, y1 + 0.14, -0.01, 'concreto', CON);
      for (let k = 0; k < v.length; k++) {
        const a0 = x0 + v[k][0], a1 = x0 + v[k][1], t = v[k][2];
        const col = tono(b * 3 + k, f);
        if (v.length === 2) pano('frente', a0, a1, y1, y1 + 0.12, -0.015, 'concreto', CON);
        if (t === 'r') {
          pano('frente', a0, a1, y0, y1, -0.03, 'metal', MAR);
          const dark = (b + f) % 3 === 0;
          pano('frente', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.42, -0.045, dark ? 'metal' : 'vidrio', dark ? 0x45463f : col);
          pano('frente', a0 + 0.07, a1 - 0.07, y1 - 0.36, y1 - 0.07, -0.045, 'metal', dark ? 0x45463f : 0x92948d);
          pano('frente', a0 + 0.07, a1 - 0.07, y1 - 0.23, y1 - 0.19, -0.055, 'metal', MAR);
          // kitchen vent below the narrow window
          pano('frente', a0 + 0.3, a0 + 0.52, y0 - 0.5, y0 - 0.28, -0.02, 'concreto', f % 4 === 1 ? 0x3c2a22 : 0xa9a08e);
          continue;
        }
        // full frames near the street, flat frames high up where the relief is not visible
        if (f < 8) ventana('frente', a0, a1, y0, y1, -0.02, { vidrio: col, marco: MAR });
        else plana('frente', a0, a1, y0, y1, -0.01, col);
        const w = 0.5;
        if (t !== 'd') {
          pano('frente', a0 + w, a0 + w + 0.07, y0 + 0.05, y1 - 0.05, -0.07, 'metal', MAR);
          pano('frente', a0 + 0.05, a0 + w, y1 - 0.46, y1 - 0.4, -0.07, 'metal', MAR);
        }
        if (t !== 'i') {
          pano('frente', a1 - w - 0.07, a1 - w, y0 + 0.05, y1 - 0.05, -0.07, 'metal', MAR);
          pano('frente', a1 - w, a1 - 0.05, y1 - 0.46, y1 - 0.4, -0.07, 'metal', MAR);
        }
      }
    }
  }
  // white downpipe in the entrance bay
  caja(4 * B + 3.02, 4 * B + 3.09, 3.5, HB, -0.1, 0, 'metal', 0xd2d0c8);
  // set-back top storeys
  for (let b = 3; b < 9; b++) for (let f = 15; f < 19; f++) {
    const y0 = Y1 + f * P + 0.92;
    for (const q of vanos[b]) simple('frente', b * B + q[0], b * B + q[1], y0, y0 + 1.42, 3, tono(b, f));
  }

  // ---------- GROUND FLOOR (behind the arcade) ----------
  const zs = 2.4;
  const vit = (a, b, y0, y1, nx, ny, col) =>
    ventana('frente', a, b, y0, y1, zs, { vidrio: col || 0x4c5558, marco: MAR, nx: nx || 1, ny: ny || 1 });
  const puerta = (a, b) => vit(a, b, 0.05, 2.5, 2, 3, 0x596266);
  const letrero = (a, b, y0, y1, t, fondo, tinta) => {
    caja(a, b, y0, y1, zs - 0.12, zs, 'liso', fondo);
    aviso('frente', a, b, y0, y1, zs - 0.14, t, { fondo, tinta });
  };
  // A
  vit(0.8, 3.2, 0.8, 2.5, 3, 1); puerta(3.6, 4.6); vit(4.8, 5.8, 0.8, 2.5);
  letrero(1.0, 3.2, 2.55, 3.1, 'ARRIENDOS', 0xb52c2c, 0xffffff);
  // B
  puerta(6.6, 7.6); vit(7.9, 11.7, 0.8, 2.4, 4, 1);
  letrero(7.9, 11.7, 2.5, 3.1, 'APUESTAS', 0xc13030, 0xffffff);
  // C
  vit(12.7, 16.2, 0.8, 2.4, 6, 2, 0x8c9290); puerta(16.6, 17.7);
  letrero(12.7, 16.2, 2.5, 3.1, 'VARIEDADES', 0xe0b52c, 0x7a2020);
  // D
  vit(18.8, 20.8, 0.8, 2.5, 2, 1); puerta(21.1, 22.1); vit(22.3, 24, 0.8, 2.4, 3, 1);
  letrero(22.2, 24.1, 2.5, 3.1, 'Oral', 0x3e4654, 0xffffff);
  // E: main entrance
  vit(24.9, 26.4, 0.9, 2.4, 1, 1, 0x7d93a5);
  letrero(24.9, 26.4, 2.45, 3.1, 'TU SONRISA', 0x24508f, 0xffffff);
  caja(26.6, 26.75, 0, 3.2, zs - 0.15, zs, 'metal', 0x4a4038);
  pano('frente', 26.75, 27.7, 0, 3.2, zs - 0.04, 'liso', 0x6e2320);
  ventana('frente', 27.7, 30.1, 0.05, 2.4, zs, { vidrio: 0x23282a, marco: 0x5a4c3e, nx: 2 });
  ventana('frente', 26.75, 30.1, 2.45, 3.15, zs, { vidrio: 0x23282a, marco: 0x5a4c3e, nx: 3 });
  aviso('frente', 25.4, 29.6, 3.24, 3.47, -0.14, 'EDIFICIO AUTOPISTA EL DORADO', { fondo: 0x98958a, tinta: 0x6b6338 });
  // F
  vit(31, 34.8, 0.8, 2.5, 8, 2, 0x7b8280); puerta(35.1, 36.2);
  letrero(31, 34.8, 2.55, 3.1, 'CIGARRERIA', 0x8b8f8c, 0xa02a2a);
  // G
  vit(37, 37.8, 0.8, 2.5); puerta(37.9, 39.3);
  letrero(36.95, 39.4, 2.55, 3.15, 'DROGUERIA Farmalite', 0x35305f, 0xffffff);
  vit(39.6, 40.6, 0.05, 2.5, 1, 1, 0x2f3638); vit(40.7, 42.3, 0.85, 2.5, 1, 1, 0x3d6fae);
  aviso('frente', 40.8, 42.2, 1.3, 2.3, zs - 0.09, 'VISA', { fondo: 0x2c62ab, tinta: 0xffffff });
  letrero(39.55, 42.35, 2.55, 3.15, 'CENTRO INTERNACIONAL DE VISAS', 0x1d3f86, 0xffffff);
  // H
  vit(43.1, 44.2, 0.85, 2.5, 2, 1, 0x5e7f9c); vit(44.4, 46.6, 0.85, 2.5, 3, 1, 0x343a3c);
  aviso('frente', 45.2, 46.1, 0.92, 1.3, zs - 0.09, 'ZONA', { fondo: 0xc93333, tinta: 0xffffff });
  letrero(43.1, 46.7, 2.55, 3.15, 'FOOD MARKET', 0xa83a72, 0xf2dc5a);
  letrero(46.7, 47.8, 2.7, 3.15, 'POSTOBON', 0x45273a, 0xffffff);
  pano('frente', 46.75, 47.5, 0.05, 2.65, zs - 0.03, 'liso', 0x2c2f33); puerta(47.6, 48.5);
  // I
  puerta(49.4, 50.4); vit(50.6, 52.7, 0.85, 2.4, 7, 3, 0x757d7c); vit(52.75, 54.5, 0.85, 2.4, 6, 3, 0x757d7c);
  letrero(50.5, 53.8, 2.45, 3.15, 'RESTAURANTE Y PASTELERIA', 0xb6aa80, 0x5a3324);
  // air units and services hung next to the pillars
  for (const x of [12.47, 42.97]) {
    caja(x, x + 0.85, 2.1, 3.22, 0.1, 0.9, 'metal', 0x8b8d85);
    pano('frente', x + 0.1, x + 0.75, 2.2, 3.1, 0.08, 'metal', 0x4b4f4c);
  }
  caja(54.2, 54.5, 4.1, 4.25, -0.25, 0, 'metal', OSC);

  // ---------- RIGHT RECESS: STACK OF CORNER BAY WINDOWS ----------
  caja(X9, 57, 3.2, HC + 0.6, 3.1, 4.2, 'ladrillo', LAD);
  for (let f = 0; f < 19; f++) {
    const y0 = Y1 + f * P + 0.92, c = tono(f, 2);
    pano('frente', 55.25, 57, y0 + 1.42, y0 + 1.56, 3.09, 'concreto', CON);
    ventana('frente', 55.25, 57, y0, y0 + 1.42, 3.1, { vidrio: c, marco: MAR, nx: 2 });
    pano('der', 3.1, 4.15, y0, y0 + 1.42, 57.02, 'metal', MAR);
    pano('der', 3.18, 4.08, y0 + 0.07, y0 + 1.35, 57.04, 'vidrio', c);
  }
  ventana('frente', 55.2, 56.5, 1.7, 2.8, 4.2, { vidrio: 0x5a656c, marco: MAR, nx: 5, ny: 3 });
  // connector to the low wing, with side entrance
  caja(XT, 58.6, 0, 13, 4.2, 15, 'ladrillo', LAD2);
  ventana('frente', 56.8, 58.1, 0.1, 2.75, 4.2, { vidrio: 0x7f898b, marco: 0xf0f0ea, nx: 4, ny: 5 });
  inclinado(56.6, 58.6, 2.9, 3.2, 3.2, 4.2, 'metal', 0x8d8a83);
  caja(56.6, 58.6, 2.82, 2.9, 3.2, 4.2, 'metal', 0x77736c);
  for (let f = 0; f < 4; f++) simple('frente', 57.75, 58.5, 4.25 + f * P, 5.65 + f * P, 4.2, 0x6d777c);

  // ---------- LOW WING ----------
  const W0 = 58.6, W1 = 64.1, zw = 0.2;
  caja(W0, W1, 0, 12, zw, 15, 'ladrillo', LAD);
  caja(W0, W1, 0, 0.8, 0, zw, 'concreto', 0x5d4a44);
  caja(W0, W1, 12, 12.18, zw - 0.12, zw + 1.2, 'concreto', 0x4c443d);
  for (let f = 0; f < 4; f++) {
    const y0 = 1.68 + f * P, y1 = y0 + 1.42, a0 = 58.85, a1 = 63.85;
    pano('frente', a0, a1, y1, y1 + 0.12, zw - 0.01, 'concreto', CON);
    ventana('frente', a0, a1, y0, y1, zw, { vidrio: [0x9da5a4, 0x858d8c, 0x59636a, 0x7d888c][f], marco: MAR });
    for (const x of [59.9, 60.5, 62.2, 62.8])
      pano('frente', x, x + 0.08, y0 + 0.05, y1 - 0.05, zw - 0.055, 'metal', MAR);
    for (const x of [59.98, 62.28])
      pano('frente', x, x + 0.52, y1 - 0.45, y1 - 0.39, zw - 0.055, 'metal', MAR);
    pano('frente', 59.3, 59.52, y0 - 0.55, y0 - 0.33, zw - 0.02, 'concreto', 0x51443c);
  }
  // recessed attic and corrugated translucent roof
  caja(W0, W1, 12, 13.5, 1.4, 15, 'ladrillo', LAD);
  ventana('frente', 59.2, 63.6, 12.25, 12.75, 1.4, { vidrio: 0x59636a, marco: MAR, nx: 4 });
  caja(W0, W1, 13.5, 13.65, 1.3, 1.6, 'concreto', 0x4c443d);
  techo(W0, W1, 1.6, 15, 13.52, 'concreto', 0x85827b);
  for (const x of [57.4, 60.5, 63.9]) caja(x, x + 0.1, 13, 14.2, 4.3, 4.4, 'metal', 0xb7b5a8);
  caja(XT, W1, 14.1, 14.2, 4.2, 10, 'metal', 0xc9c3ac);
  for (let i = 0; i < 16; i++)
    pano('frente', XT + 0.1 + i * 0.42, XT + 0.3 + i * 0.42, 14.1, 14.2, 4.18, 'metal', 0x9a927a);
  caja(XT, XT + 0.1, 13, 14.1, 9.8, 10, 'metal', 0xb7b5a8);

  // ---------- SIDES ----------
  for (let f = 0; f < 19; f++) {
    const y0 = Y1 + f * P + 0.92;
    if (f >= 4) simple('der', 14.2, 15.6, y0, y0 + 1.4, XT, tono(f, 4));
    simple('der', 20.5, 21.9, y0, y0 + 1.4, XT, tono(f, 6));
    if (f < 12) {
      simple('izq', 8, 9.5, y0, y0 + 1.4, 0.1, tono(f, 1));
      simple('izq', 15, 16.5, y0, y0 + 1.4, 0.1, tono(f, 5));
    } else {
      simple('izq', 10, 11.5, y0, y0 + 1.4, XM, tono(f, 3));
    }
  }

  // ---------- BACK (not visible from the street: single-pane windows) ----------
  for (let f = 0; f < 19; f++) {
    const y0 = Y1 + f * P + 0.92;
    for (let b = 3; b < 9; b++) {
      plana('fondo', b * B + 0.6, b * B + 2.6, y0, y0 + 1.4, 25.2, tono(b, f));
      plana('fondo', b * B + 3.5, b * B + 5.5, y0, y0 + 1.4, 25.2, tono(b + 2, f));
    }
    if (f < 12) for (let b = 0; b < 3; b++)
      plana('fondo', b * B + 1.2, b * B + 4.9, y0, y0 + 1.4, 22, tono(b, f + 1));
  }
  for (let c = 3; c <= 9; c++)
    caja(c * B - (c === 3 ? 0 : 0.2), c * B + 0.2, 0, HC + 0.6, 25.15, 25.32, 'concreto', CON);
  for (let i = 0; i < 3; i++) plana('fondo', 59 + i * 1.7, 60.2 + i * 1.7, 4.3, 5.7, 15, 0x6d777c);
  for (let i = 0; i < 3; i++) plana('fondo', 59 + i * 1.7, 60.2 + i * 1.7, 6.9, 8.3, 15, 0x7b8589);
}
