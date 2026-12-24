export const medidas = { ancho: 28, fondo: 38.5, alto: 29.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb4754f, BR2 = 0xa66a48, SOF = 0x8a5439, SOLD = 0x9c5f41;
  const VID = 0x71858f, MAR = 0x85827c, OSC = 0x33261f, MAD = 0x542719, MAD2 = 0x6d3724;
  const H = 2.9, B0 = 3.1, N = 8;
  const ROOF = B0 + H * N, TOP = ROOF + 0.85, BOT = B0 - 0.25;
  const XL = 1.2, XR = 26.8, ZB = 38.4;
  const BL = 8.3, BR0 = 20.4;
  const sof = (x0, x1, z0, z1, y) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'ladrillo', SOF);

  // ---------- main volumes ----------
  caja(XL, XR, 0, BOT, 0.9, ZB, 'ladrillo', BR);
  caja(XL, XR, BOT, ROOF, 2.4, ZB, 'ladrillo', BR);
  caja(BL, BR0, BOT, ROOF, 0.25, 2.4, 'ladrillo', BR);
  sof(BL, BR0, 0, 0.9, BOT);

  // ---------- central facade: brick skin with recessed windows ----------
  const cols = [[8.8, 10.9, 0.65, 2.4], [12.4, 13.8, 1.05, 2.25], [14.9, 16.3, 1.05, 2.25], [17.9, 20.0, 0.65, 2.4]];
  let px = BL;
  for (const c of cols) {
    caja(px, c[0], BOT, TOP, 0, 0.25, 'ladrillo', BR);
    px = c[1];
  }
  caja(px, BR0, BOT, TOP, 0, 0.25, 'ladrillo', BR);
  for (let i = 0; i < cols.length; i++) {
    const [a, b, s, t] = cols[i];
    const big = i === 0 || i === 3;
    let prev = BOT;
    for (let k = 0; k < N; k++) {
      const y = B0 + H * k;
      caja(a, b, prev, y + s, 0, 0.25, 'ladrillo', BR);
      if (k > 0) sof(a, b, 0, 0.25, prev);
      ventana('frente', a, b, y + s, y + t, 0.25, { vidrio: VID, marco: MAR, saliente: 0.05, nx: big ? 2 : 1, ny: 1 });
      if (big) {
        const m = (a + b) / 2;
        pano('frente', m - 0.45, m + 0.45, y + 0.36, y + 0.47, -0.012, 'liso', OSC);
      }
      prev = y + t;
    }
    caja(a, b, prev, TOP, 0, 0.25, 'ladrillo', BR);
    sof(a, b, 0, 0.25, prev);
  }

  // ---------- corner balconies and wrap-around brick bands ----------
  const ZS = 9;
  for (let k = 0; k <= N; k++) {
    const y = B0 + H * k, b = y - 0.25, t = y + 0.85;
    // left corner
    caja(0, BL, b, y, 0, 2.4, 'ladrillo', BR);
    caja(0, BL, y, t, 0, 0.2, 'ladrillo', BR);
    caja(0, 0.2, y, t, 0.2, 2.4, 'ladrillo', BR);
    caja(0, XL, b, t, 2.4, ZS, 'ladrillo', BR);
    sof(0, BL, 0, 2.4, b);
    sof(0, XL, 2.4, ZS, b);
    // right corner
    caja(BR0, 28, b, y, 0, 2.4, 'ladrillo', BR);
    caja(BR0, 28, y, t, 0, 0.2, 'ladrillo', BR);
    caja(27.8, 28, y, t, 0.2, 2.4, 'ladrillo', BR);
    caja(XR, 28, b, t, 2.4, ZS, 'ladrillo', BR);
    sof(BR0, 28, 0, 2.4, b);
    sof(XR, 28, 2.4, ZS, b);
    // soldier courses
    for (const [x0, x1] of [[0, BL], [BR0, 28]]) {
      pano('frente', x0, x1, t - 0.13, t, -0.012, 'ladrillo', SOLD);
      pano('frente', x0, x1, b, b + 0.13, -0.012, 'ladrillo', SOLD);
    }
    if (k === N) continue;

    const nb = y + H - 0.25;
    // set-back brick piers at the corners
    caja(XL, 3.4, y, nb, 1.2, 2.4, 'ladrillo', BR);
    caja(25.4, XR, y, nb, 1.2, 2.4, 'ladrillo', BR);
    // terrace glazing
    ventana('frente', 3.5, 8.0, y + 0.05, y + 2.5, 2.4, { vidrio: VID, marco: MAR, nx: 4, ny: 1 });
    ventana('frente', 20.8, 25.3, y + 0.05, y + 2.5, 2.4, { vidrio: VID, marco: MAR, nx: 4, ny: 1 });
    // railings (one terrace is enclosed in glass)
    if (k === 5) {
      ventana('frente', 1.0, BL, t, nb, 0.12, { vidrio: 0x9fb0b8, marco: MAR, saliente: 0.03, nx: 6, ny: 1 });
    } else {
      baranda('frente', 0.9, BL, t, 0.1, { alto: 0.3, color: OSC, cada: 1.2 });
    }
    baranda('frente', BR0, 27.2, t, 0.1, { alto: 0.3, color: OSC, cada: 1.2 });
    // strip windows on both flanks, under the bands
    ventana('izq', 3.6, 8.4, y + 0.85, nb - 0.05, XL, { vidrio: VID, marco: MAR, nx: 3, ny: 1 });
    ventana('der', 3.6, 8.4, y + 0.85, nb - 0.05, XR, { vidrio: VID, marco: MAR, nx: 3, ny: 1 });
  }
  pano('frente', BL, BR0, BOT, BOT + 0.13, -0.012, 'ladrillo', SOLD);
  pano('frente', BL, BR0, TOP - 0.13, TOP, -0.012, 'ladrillo', SOLD);

  // ---------- side facades ----------
  caja(0.7, XL, BOT, TOP, 21.5, 27.5, 'ladrillo', BR);
  sof(0.7, XL, 21.5, 27.5, BOT);
  caja(XR, 27.3, BOT, TOP, 21.5, 27.5, 'ladrillo', BR);
  sof(XR, 27.3, 21.5, 27.5, BOT);
  const lado = [[10.4, 11.6], [13.0, 14.2], [15.8, 17.0], [18.6, 19.8], [32.0, 33.3], [35.2, 36.5]];
  for (let k = 0; k < N; k++) {
    const y = B0 + H * k;
    for (const [a, b] of lado) {
      ventana('izq', a, b, y + 0.8, y + 2.3, XL, { vidrio: VID, marco: MAR });
      ventana('der', a, b, y + 0.8, y + 2.3, XR, { vidrio: VID, marco: MAR });
    }
    ventana('izq', 22.4, 26.6, y + 0.8, y + 2.4, 0.7, { vidrio: VID, marco: MAR, nx: 3, ny: 1 });
    ventana('der', 22.4, 26.6, y + 0.8, y + 2.4, 27.3, { vidrio: VID, marco: MAR, nx: 3, ny: 1 });
  }
  // brick chimney running up the left flank
  caja(0.4, 1.9, 0, 29.2, 28.4, 30.2, 'ladrillo', BR2);
  caja(0.65, 1.65, 29.2, 29.4, 28.65, 29.95, 'concreto', 0x77716a);

  // ---------- back facade ----------
  rejilla(XL + 0.6, XR - 0.6, B0, ROOF, 6, N, (a0, a1, y0, y1, i, j) => {
    const w = (i === 0 || i === 5 || i === 2 || i === 3) ? 2.6 : 1.4;
    const m = (a0 + a1) / 2;
    const y = B0 + H * Math.round((y0 - B0) / H);
    ventana('fondo', m - w / 2, m + w / 2, y + 0.8, y + 2.35, ZB, { vidrio: VID, marco: MAR, nx: w > 2 ? 2 : 1, ny: 1 });
  }, { margenX: 0, margenY: 0 });

  // ---------- ground floor ----------
  const G = 0.9;
  const madera = (a, b, y1) => {
    pano('frente', a, b, 0.1, y1, G - 0.015, 'liso', MAD);
    const n = Math.round((b - a) / 0.2);
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a - 0.07) * i / n;
      caja(x, x + 0.07, 0.1, y1, G - 0.07, G, 'liso', MAD2);
    }
  };
  madera(3.7, 7.9, 2.6);
  madera(20.6, 23.4, 2.6);
  ventana('frente', 23.6, 25.2, 0.1, 2.5, G, { vidrio: 0x4b5557, marco: OSC, nx: 2, ny: 1 });
  // service door and narrow window
  pano('frente', 14.9, 15.9, 0.1, 2.2, G - 0.015, 'liso', 0x70452f);
  caja(14.8, 14.9, 0, 2.3, G - 0.08, G, 'ladrillo', SOLD);
  caja(15.9, 16.0, 0, 2.3, G - 0.08, G, 'ladrillo', SOLD);
  caja(14.8, 16.0, 2.2, 2.32, G - 0.08, G, 'ladrillo', SOLD);
  ventana('frente', 17.2, 18.4, 0.6, 2.6, G, { vidrio: 0x4b5557, marco: OSC, nx: 2, ny: 1 });
  // left flank: dark grille and garage door
  ventana('izq', 2.0, 3.1, 0.9, 2.3, XL, { vidrio: 0x2d2521, marco: OSC, nx: 3, ny: 1 });
  pano('izq', 12.5, 17.5, 0.05, 2.5, XL - 0.015, 'liso', MAD);
  for (let i = 0; i < 18; i++) {
    const z = 12.5 + i * 0.29;
    caja(XL - 0.06, XL, 0.05, 2.5, z, z + 0.07, 'liso', MAD2);
  }
  for (let i = 0; i < 4; i++) {
    ventana('der', 11 + i * 6, 12.6 + i * 6, 1.2, 2.3, XR, { vidrio: VID, marco: MAR });
    ventana('fondo', 4 + i * 5.6, 6 + i * 5.6, 1.1, 2.3, ZB, { vidrio: VID, marco: MAR });
  }

  // ---------- metal lettering: logo and 9410 ----------
  const letra = (x0, x1, y0, y1) => caja(x0, x1, y0, y1, G - 0.07, G, 'metal', 0x4b2f20);
  const e = 0.07;
  const marcoLogo = (a, b, y0, y1) => {
    letra(a, a + e, y0, y1);
    letra(b - e, b, y0, y1);
    letra(a + e, b - e, y1 - e, y1);
    letra(a + e, b - e, y0, y0 + e);
  };
  marcoLogo(9.0, 9.42, 1.55, 2.25);
  marcoLogo(9.36, 9.86, 1.55, 2.7);
  marcoLogo(9.8, 10.24, 1.55, 2.4);
  letra(9.07, 9.36, 1.88, 1.95);
  letra(9.43, 9.8, 2.1, 2.17);
  letra(9.87, 10.17, 1.95, 2.02);
  // segments: top, upper-right, lower-right, bottom, lower-left, upper-left, middle
  const seg = { 9: [1, 1, 1, 1, 0, 1, 1], 4: [0, 1, 1, 0, 0, 1, 1], 1: [0, 1, 1, 0, 0, 0, 0], 0: [1, 1, 1, 1, 1, 1, 0] };
  const digito = (n, x) => {
    const s = seg[n], w = 0.48, y0 = 1.6, y1 = 2.5, m = 2.03, g = 0.1;
    if (s[0]) letra(x, x + w, y1 - g, y1);
    if (s[1]) letra(x + w - g, x + w, m, y1);
    if (s[2]) letra(x + w - g, x + w, y0, m);
    if (s[3]) letra(x, x + w, y0, y0 + g);
    if (s[4]) letra(x, x + g, y0, m);
    if (s[5]) letra(x, x + g, m, y1);
    if (s[6]) letra(x, x + w, m - g / 2, m + g / 2);
  };
  digito(9, 10.5);
  digito(4, 11.12);
  digito(1, 11.5);
  digito(0, 12.14);

  // ---------- roof ----------
  techo(XL + 0.2, XR - 0.2, 0.25, ZB - 0.2, ROOF + 0.02, 'concreto', 0x8f8a82);
  caja(XL, XL + 0.2, ROOF, TOP, ZS, ZB, 'ladrillo', BR);
  caja(XR - 0.2, XR, ROOF, TOP, ZS, ZB, 'ladrillo', BR);
  caja(XL + 0.2, XR - 0.2, ROOF, TOP, ZB - 0.2, ZB, 'ladrillo', BR);
  // stair and lift housing
  caja(10.5, 17.5, ROOF, 29.4, 16, 23, 'ladrillo', BR2);
  caja(10.3, 17.7, 29.4, 29.6, 15.8, 23.2, 'concreto', 0x9a938a);
  ventana('frente', 11.3, 13.3, ROOF + 1.2, ROOF + 2.3, 16, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
  pano('frente', 15.2, 16.2, ROOF + 0.05, ROOF + 2.2, 15.985, 'metal', 0x5c5852);
  // skylights and small ventilation stacks
  for (let i = 0; i < 3; i++) {
    caja(5 + i * 8, 6.6 + i * 8, ROOF, ROOF + 0.5, 28, 30, 'metal', 0x8b8d8d);
    caja(20.5 + i * 1.6, 21.2 + i * 1.6, ROOF, ROOF + 1.3, 12, 12.7, 'ladrillo', BR2);
  }
}
