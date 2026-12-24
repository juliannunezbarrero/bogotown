export const medidas = { ancho: 22.1, fondo: 10.8, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 1.1, X1 = 22.0, XP = 11.0;      // left wall, right wall, ridge
  const HL = 3.7, HR = 4.1, HP = 6.0;        // left eave, right eave, ridge
  const ZF = 0.12, ZB = 10.7;
  const NEGRO = 0x29282b, NEGRO2 = 0x1d1d20, BLANCO = 0xdedee0, GRIS = 0x9b9da1;
  const ROJO = 0x8e2b2a, CHAPA = 0x8d9698, CHAPA2 = 0xa9b0b1;
  const yT = x => x < XP ? HL + (HP - HL) * (x - X0) / (XP - X0)
                         : HP + (HR - HP) * (x - XP) / (X1 - XP);

  // ---- Main volume and asymmetric gable ----
  caja(X0, X1, 0, HL, ZF, ZB, 'liso', NEGRO);
  for (const z of [ZF, ZB]) {
    const c = z === ZF ? NEGRO : 0x77736c;
    cuad([X0, HL, z], [XP, HL, z], [XP, HP, z], [X0, HL + 0.001, z], 'liso', c);
    cuad([XP, HL, z], [X1, HL, z], [X1, HR, z], [XP, HP, z], 'liso', c);
  }
  pano('der', ZF, ZB, HL, HR, X1, 'liso', 0x6f6b65);
  pano('der', ZF, ZB, 0, HL, X1 + 0.01, 'liso', 0x6f6b65);
  pano('fondo', X0, X1, 0, HL, ZB + 0.01, 'liso', 0x77736c);

  // ---- Sheet metal roof with thickness, seams and flashing ----
  const RL = 0.85, RR = 22.1, G = 0.2, Z0 = 0, Z1 = 10.8;
  const agua = (xa, xb) => {
    const ya = yT(xa), yb = yT(xb);
    cuad([xa, ya + G, Z0], [xb, yb + G, Z0], [xb, yb + G, Z1], [xa, ya + G, Z1], 'metal', CHAPA);
    cuad([xa, ya, Z0], [xb, yb, Z0], [xb, yb, Z1], [xa, ya, Z1], 'metal', 0x565b5d);
    for (const z of [Z0, Z1])
      cuad([xa, ya, z], [xb, yb, z], [xb, yb + G, z], [xa, ya + G, z], 'metal', CHAPA2);
  };
  agua(RL, XP);
  agua(XP, RR);
  pano('izq', Z0, Z1, yT(RL), yT(RL) + G, RL, 'metal', CHAPA2);
  pano('der', Z0, Z1, yT(RR), yT(RR) + G, RR, 'metal', CHAPA2);
  for (let i = 1; i < 18; i++) {
    const z = i * 0.6;
    for (const [a, b] of [[RL, XP], [XP, RR]])
      cuad([a, yT(a) + G + 0.015, z], [b, yT(b) + G + 0.015, z],
           [b, yT(b) + G + 0.015, z + 0.07], [a, yT(a) + G + 0.015, z + 0.07], 'metal', 0x737c7e);
  }
  // ridge cap and the brighter patched flashing beside it
  cuad([XP - 0.35, yT(XP - 0.35) + G + 0.04, 0], [XP, HP + G + 0.05, 0],
       [XP, HP + G + 0.05, 10.8], [XP - 0.35, yT(XP - 0.35) + G + 0.04, 10.8], 'metal', 0xc3c7c6);
  cuad([XP, HP + G + 0.05, 0], [XP + 0.35, yT(XP + 0.35) + G + 0.04, 0],
       [XP + 0.35, yT(XP + 0.35) + G + 0.04, 10.8], [XP, HP + G + 0.05, 10.8], 'metal', 0xb2b7b7);
  for (let i = 0; i < 3; i++) {
    const a = 9.9 + i * 0.36, b = a + 0.3;
    cuad([a, yT(a) + 0.03, -0.015], [b, yT(b) + 0.03, -0.015],
         [b, yT(b) + G, -0.015], [a, yT(a) + G, -0.015], 'metal', 0xdadcd8);
  }

  // ---- Paint helpers for the mural wall ----
  const linea = (x0, y0, x1, y1, w, z, c) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const ux = dx / l * w / 2, uy = dy / l * w / 2, nx = -uy, ny = ux;
    cuad([x0 - ux + nx, y0 - uy + ny, z], [x0 - ux - nx, y0 - uy - ny, z],
         [x1 + ux - nx, y1 + uy - ny, z], [x1 + ux + nx, y1 + uy + ny, z], 'liso', c);
  };
  const elipse = (cx, cy, rx, ry, z, c) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const t0 = -Math.PI / 2 + Math.PI * i / n, t1 = -Math.PI / 2 + Math.PI * (i + 1) / n;
      const a = rx * Math.cos(t0) + 0.002, b = rx * Math.cos(t1) + 0.002;
      const ya = cy + ry * Math.sin(t0), yb = cy + ry * Math.sin(t1);
      cuad([cx - a, ya, z], [cx + a, ya, z], [cx + b, yb, z], [cx - b, yb, z], 'liso', c);
    }
  };
  const L1 = ZF - 0.012, L2 = ZF - 0.024, L3 = ZF - 0.036, L4 = ZF - 0.048, L5 = ZF - 0.06;

  // Letters as strokes in a unit cell
  const LET = {
    T: [[0, .85, 1, 1], [.55, .9, .4, 0], [0, .85, -.08, .6]],
    O: [[.2, .95, .8, 1], [.8, 1, .95, .3], [.95, .3, .6, 0], [.6, 0, .1, .15], [.1, .15, .2, .95]],
    L: [[.25, 1, .15, .1], [.15, .1, .9, 0], [.9, 0, 1, .3]],
    S: [[.9, 1, .15, .9], [.15, .9, .2, .55], [.2, .55, .85, .45], [.85, .45, .8, .05], [.8, .05, .1, 0]],
    E: [[.15, 1, .15, 0], [.15, 1, .85, .95], [.15, .5, .75, .5], [.15, 0, .85, .05]],
    M: [[.05, 0, .15, 1], [.15, 1, .5, .4], [.5, .4, .85, 1], [.85, 1, .95, 0]],
    K: [[.15, 1, .15, 0], [.85, 1, .2, .45], [.2, .45, .9, 0]],
    A: [[.05, 0, .45, 1], [.45, 1, .95, 0], [.25, .35, .75, .35]],
    R: [[.15, 0, .15, 1], [.15, 1, .85, .8], [.85, .8, .2, .5], [.2, .5, .9, 0]],
    N: [[.1, 0, .1, 1], [.1, 1, .85, 0], [.85, 0, .9, 1]]
  };
  const pieza = (txt, x0, x1, y0, y1, w, relleno, borde, brillo) => {
    const n = txt.length, cw = (x1 - x0) / n;
    const capa = (extra, z, color) => {
      for (let i = 0; i < n; i++) {
        const dy = (i % 2 ? 0.1 : -0.04);
        for (const s of LET[txt[i]])
          linea(x0 + cw * (i + .1 + s[0] * .8), y0 + dy + (y1 - y0) * s[1],
                x0 + cw * (i + .1 + s[2] * .8), y0 + dy + (y1 - y0) * s[3], w + extra, z,
                Array.isArray(color) ? color[i % color.length] : color);
      }
    };
    capa(0.26, L1, borde);
    capa(0.14, L2, 0x121214);
    capa(0, L3, relleno);
    if (brillo !== undefined) capa(-w * 0.7, L4, brillo);
  };

  // Faded lower band, ledge line and red primer below the flashing
  pano('frente', X0 + 0.02, 8.4, 0, 3.05, ZF - 0.004, 'liso', NEGRO2);
  caja(5.8, 12.4, 3.08, 3.15, ZF - 0.05, ZF + 0.02, 'liso', 0x17171a);
  for (let i = 0; i < 9; i++) {
    const a = 9.0 + i * 0.75, b = a + 0.66, h = 0.1 + 0.05 * (i % 3);
    cuad([a, yT(a) - h, L1], [b, yT(b) - h * .7, L1], [b, yT(b), L1], [a, yT(a), L1], 'liso', ROJO);
  }
  pano('frente', X0 + 0.02, X0 + 0.16, 2.9, 3.6, L1, 'liso', ROJO);

  // Large silver wildstyle piece on the left
  pieza('TOLOT', 1.9, 8.1, 0.45, 2.5, 0.36, [0xb9bbbf, 0xa7a9ad], BLANCO, 0xd2d3d6);
  for (let i = 0; i < 13; i++) {
    const x = 1.7 + i * 0.5;
    linea(x, 2.68 + 0.14 * (i % 3), x + 0.42, 2.82 + 0.1 * ((i + 1) % 3), 0.05, L1, GRIS);
    linea(x, 0.22 + 0.06 * (i % 2), x + 0.38, 0.14 + 0.08 * (i % 3), 0.05, L1, GRIS);
  }
  linea(1.4, 0.8, 1.9, 1.9, 0.07, L1, GRIS);
  linea(1.35, 1.9, 1.75, 2.6, 0.05, L1, GRIS);
  linea(1.6, 1.8, 1.35, 2.5, 0.05, L1, GRIS);

  // Thin tag above it
  const tag = [[4.6, 3.3], [4.9, 3.75], [5.0, 3.3], [5.3, 3.7], [5.35, 3.32], [5.7, 3.72], [5.75, 3.35], [6.2, 3.65]];
  for (let i = 0; i < tag.length - 1; i++)
    linea(tag[i][0], tag[i][1], tag[i + 1][0], tag[i + 1][1], 0.035, L1, GRIS);
  aviso('frente', 7.0, 7.4, 3.75, 4.05, L1, '25', {fondo: NEGRO, tinta: BLANCO});
  aviso('frente', 6.9, 8.0, 2.68, 2.9, L1, 'NON-CROMOS', {fondo: NEGRO2, tinta: BLANCO});

  // Upper row of silver throw-ups
  pieza('SEMK', 7.6, 10.9, 3.5, 4.75, 0.34, 0xa9abae, BLANCO, 0xc9cbcd);
  pieza('AOES', 11.4, 14.7, 3.5, 4.75, 0.34, 0x97999c, BLANCO, 0xb9bbbd);
  pieza('NOK', 15.5, 18.5, 3.5, 4.4, 0.3, 0xc6c6cb, BLANCO, 0xe0e0e4);

  // Green character
  pano('frente', 8.5, 12.2, 0.12, 2.9, L1, 'liso', 0x69703f);
  for (const [cx, cy, rx, ry] of [[9.35, 0.95, .78, .72], [10.0, 1.8, .62, .95], [11.2, 1.3, .92, 1.1]]) {
    elipse(cx, cy, rx + 0.07, ry + 0.07, L2, 0x15160f);
    elipse(cx, cy, rx, ry, L3, 0x959a68);
  }
  for (const x of [10.95, 11.45]) {
    linea(x, 1.45, x, 2.0, 0.17, L4, 0x15160f);
    linea(x, 1.55, x, 1.8, 0.06, L5, 0xd6d8bd);
  }
  linea(10.65, 1.05, 11.2, 0.72, 0.07, L4, 0x15160f);
  linea(11.2, 0.72, 11.8, 1.05, 0.07, L4, 0x15160f);
  for (let i = 0; i < 3; i++) {
    pano('frente', 10.98 + i * .17, 11.12 + i * .17, 0.5, 0.72, L4, 'liso', 0x15160f);
    pano('frente', 11.0 + i * .17, 11.1 + i * .17, 0.53, 0.69, L5, 'liso', 0xe2e2d2);
  }
  linea(9.0, 0.8, 9.6, 0.62, 0.05, L4, 0x15160f);
  linea(9.85, 2.35, 10.2, 2.2, 0.05, L4, 0x15160f);

  // Purple / white wildstyle, notes, and pink piece on the right
  pieza('SARKE', 12.5, 16.5, 0.45, 1.9, 0.32, [0xb9a3c4, 0xd8d2dc, 0x9c8069], 0xe6e0ea, 0xcdbbd5);
  for (let i = 0; i < 7; i++)
    linea(12.4 + i * .6, 0.2, 12.65 + i * .6, 0.42, 0.07, L1, i % 2 ? 0x8d6a9e : 0xd8d2dc);
  aviso('frente', 16.72, 17.42, 1.65, 1.95, L1, 'CLAN', {fondo: NEGRO, tinta: BLANCO});
  aviso('frente', 16.72, 17.42, 1.25, 1.55, L1, 'TNT KRS', {fondo: NEGRO, tinta: BLANCO});
  aviso('frente', 16.72, 17.42, 0.85, 1.15, L1, 'ROCKS', {fondo: NEGRO, tinta: BLANCO});
  pieza('ROSA', 17.7, 21.4, 0.45, 1.75, 0.34, [0xb56b9a, 0x9a5687], 0xd9a9c9, 0xcf8fb6);

  // No windows are visible on the photographed wall. These dark panes are an
  // assumption, added to meet the facade glass requirement and kept to the
  // right-hand stretch that the tarp and the bush mostly hide.
  const vidrioOscuro = {vidrio: 0x202428, marco: NEGRO2, grosor: 0.05, saliente: 0.04, nx: 2};
  rejilla(12.5, 18.6, 2.3, 3.15, 5, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, ZF, vidrioOscuro), {margenX: 0.04, margenY: 0.01});
  rejilla(18.7, 21.9, 2.16, 3.95, 3, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, ZF, vidrioOscuro), {margenX: 0.04, margenY: 0.01});

  // ---- Left side: shopfronts under a dark red awning (partly inferred) ----
  pano('izq', ZF, ZB, 0, HL, X0 - 0.01, 'liso', 0x3a3535);
  pano('izq', ZF, ZB, 0, 0.35, X0 - 0.02, 'liso', 0x232224);
  for (let i = 0; i < 3; i++) {
    const z = 0.6 + i * 3.4;
    ventana('izq', z, z + 1.9, 0.6, 2.4, X0 - 0.01, {vidrio: 0x34434a, marco: 0x29292b, nx: 2, ny: 1});
    pano('izq', z + 2.1, z + 3.0, 0, 2.4, X0 - 0.03, 'metal', 0x4b2527);
    ventana('izq', z + 2.25, z + 2.85, 1.3, 2.2, X0 - 0.03, {vidrio: 0x34434a, marco: 0x29292b, grosor: 0.05});
  }
  const TA = 0x5b2529;
  cuad([X0, 3.4, 0.2], [0, 2.8, 0.2], [0, 2.8, 10.5], [X0, 3.4, 10.5], 'liso', TA);
  cuad([0, 2.8, 0.2], [0, 2.8, 10.5], [0, 2.5, 10.5], [0, 2.5, 0.2], 'liso', 0x43191d);
  for (const z of [0.2, 10.5])
    cuad([X0, 3.4, z], [0, 2.8, z], [0, 2.5, z], [X0, 2.75, z], 'liso', 0x4c1e22);
  for (let i = 0; i < 5; i++) {
    const z = 0.3 + i * 2.5;
    caja(0.02, X0 + 0.02, 2.72, 2.77, z, z + 0.05, 'metal', 0x333336);
  }

  // ---- Concrete chimney at the rear left ----
  caja(1.75, 2.45, 3.5, 7.45, 7.9, 8.6, 'concreto', 0x8f8d87);
  caja(1.83, 2.37, 7.4, 7.6, 7.98, 8.52, 'liso', 0x202122);
  caja(1.65, 2.55, 7.58, 7.7, 7.8, 8.7, 'metal', 0x343638);
  caja(1.68, 2.52, yT(2.1) + 0.1, yT(2.1) + 0.38, 7.83, 8.67, 'metal', CHAPA2);
}
