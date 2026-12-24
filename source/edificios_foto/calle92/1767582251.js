export const medidas = { ancho: 19, fondo: 25.3, alto: 22.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8674a, LAD2 = 0x96573d, GRIS = 0x4b4e55, GRIS2 = 0x3c3f45, JUNTA = 0x2f3136;
  const MARCO = 0x1f2225, PIEDRA = 0xa8946c, PIEDRA2 = 0xbba982, ESCAL = 0xb9a88e;
  const CLARO = 0xb4bcbb, MEDIO = 0x7d878a, OSC = 0x343d42;
  const X0 = 3.8, X1 = 17.4, B0 = 6.95, B1 = 13.9;
  const Z0 = 1.0, ZB = 0.45, ZF = 23;
  const YL = 4.4, YA = 18.3, YT = 21.5, YR = 20.9;

  // ---------- main volumes ----------
  // ground floor, with a recessed garage entrance on the right
  caja(X0, 13.3, 0, YL, Z0, ZF, 'liso', GRIS);
  caja(13.3, X1, 2.3, YL, Z0, ZF, 'liso', GRIS);
  caja(13.3, X1, 0, 2.3, 2.2, ZF, 'liso', 0x1c1e21);
  caja(X1 - 0.25, X1, 0, 2.3, Z0, 2.2, 'liso', GRIS);
  for (let i = 0; i < 9; i++) {
    caja(13.3, X1 - 0.25, 0.08 + i * 0.24, 0.2 + i * 0.24, 1.85, 1.95, 'metal', 0x33363a);
  }
  // brick body and projecting central bay
  caja(X0, X1, YL, YA, Z0, ZF, 'ladrillo', LAD);
  caja(B0, B1, YL, YA, ZB, Z0, 'ladrillo', LAD);
  // grey top storey
  caja(X0, X1, YA, YR, Z0, ZF, 'liso', GRIS);
  caja(B0, B1, YA, YR, ZB, Z0, 'liso', GRIS);
  // parapets
  const e = 0.2;
  caja(X0, B0, YR, YT, Z0, Z0 + e, 'liso', GRIS);
  caja(B1, X1, YR, YT, Z0, Z0 + e, 'liso', GRIS);
  caja(B0, B1, YR, YT, ZB, ZB + e, 'liso', GRIS);
  caja(B0, B0 + e, YR, YT, ZB + e, Z0 + e, 'liso', GRIS);
  caja(B1 - e, B1, YR, YT, ZB + e, Z0 + e, 'liso', GRIS);
  caja(X0, X0 + e, YR, YT, Z0 + e, ZF - e, 'liso', GRIS);
  caja(X1 - e, X1, YR, YT, Z0 + e, ZF - e, 'liso', GRIS);
  caja(X0, X1, YR, YT, ZF - e, ZF, 'liso', GRIS);
  // roof
  techo(X0 + e, X1 - e, Z0 + e, ZF - e, YR + 0.03, 'concreto', 0x8a8883);
  caja(8.4, 12.4, YR, 22.7, 10, 15, 'liso', GRIS2);
  caja(8.3, 12.5, 22.6, 22.8, 9.9, 15.1, 'concreto', 0x77787a);
  pano('frente', 9.8, 10.7, YR + 0.05, 22.5, 9.98, 'metal', 0x6c7074);
  caja(6, 7.2, YR, 21.5, 17, 18.2, 'metal', 0x8d9194);

  // ---------- bands that follow the bay ----------
  function banda(y0, y1, s, mat, col) {
    caja(X0 - s, B0 - s, y0, y1, Z0 - s, Z0 + 0.05, mat, col);
    caja(B1 + s, X1 + s, y0, y1, Z0 - s, Z0 + 0.05, mat, col);
    caja(B0 - s, B1 + s, y0, y1, ZB - s, Z0 + 0.05, mat, col);
    caja(X0 - s, X0 + 0.05, y0, y1, Z0 + 0.05, ZF, mat, col);
    caja(X1 - 0.05, X1 + s, y0, y1, Z0 + 0.05, ZF, mat, col);
    caja(X0 - s, X1 + s, y0, y1, ZF - 0.05, ZF + s, mat, col);
  }
  banda(YL, YL + 0.22, 0.05, 'ladrillo', LAD2);
  banda(7.7, 7.92, 0.1, 'liso', GRIS2);
  banda(18.1, 18.32, 0.12, 'liso', GRIS2);
  banda(18.32, 18.5, 0.24, 'liso', GRIS);
  banda(YT - 0.12, YT, 0.05, 'liso', GRIS2);

  // ---------- grooved grey corner strips ----------
  const q = 0.04;
  caja(X0 - q, X0 + 0.32, YL, 18.1, Z0 - q, Z0 + 0.7, 'liso', GRIS);
  caja(X1 - 0.38, X1 + q, YL, 18.1, Z0 - q, Z0 + 0.8, 'liso', GRIS);
  caja(X0 - q, X0 + 0.4, YL, 18.1, ZF - 0.6, ZF + q, 'liso', GRIS);
  caja(X1 - 0.4, X1 + q, YL, 18.1, ZF - 0.6, ZF + q, 'liso', GRIS);
  for (let y = YL + 0.45; y < 18; y += 0.46) {
    pano('frente', X0 - q, X0 + 0.32, y, y + 0.03, Z0 - q - 0.01, 'liso', JUNTA);
    pano('frente', X1 - 0.38, X1 + q, y, y + 0.03, Z0 - q - 0.01, 'liso', JUNTA);
    pano('der', Z0 - q, Z0 + 0.8, y, y + 0.03, X1 + q + 0.01, 'liso', JUNTA);
    pano('izq', Z0 - q, Z0 + 0.7, y, y + 0.03, X0 - q - 0.01, 'liso', JUNTA);
  }
  // panel joints on the ground floor and top storey
  for (const y of [2.5, 4.28]) {
    pano('frente', X0, X1, y, y + 0.03, Z0 - 0.01, 'liso', JUNTA);
  }
  for (const y of [18.85, 20.4, 20.95]) {
    pano('frente', X0, B0, y, y + 0.03, Z0 - 0.01, 'liso', JUNTA);
    pano('frente', B1, X1, y, y + 0.03, Z0 - 0.01, 'liso', JUNTA);
    pano('frente', B0, B1, y, y + 0.03, ZB - 0.01, 'liso', JUNTA);
    pano('der', Z0, ZF, y, y + 0.03, X1 + 0.01, 'liso', JUNTA);
    pano('izq', Z0, ZF, y, y + 0.03, X0 - 0.01, 'liso', JUNTA);
  }

  // ---------- main facade windows ----------
  // lado: -1 = small-paned casement on the left, 1 = on the right, 0 = plain
  function vent(a0, a1, y0, y1, p, col, lado) {
    const w = 0.52, o = { vidrio: col, marco: MARCO, grosor: 0.07, saliente: 0.06 };
    const c = { vidrio: col, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2, ny: 3 };
    if (lado < 0) {
      ventana('frente', a0, a0 + w, y0, y1, p, c);
      ventana('frente', a0 + w, a1, y0, y1, p, o);
    } else if (lado > 0) {
      ventana('frente', a0, a1 - w, y0, y1, p, o);
      ventana('frente', a1 - w, a1, y0, y1, p, c);
    } else {
      ventana('frente', a0, a1, y0, y1, p, { vidrio: col, marco: MARCO, nx: 2 });
    }
  }
  const cols = [[4.35, 6.55, Z0], [7.3, 10.0, ZB], [10.75, 13.5, ZB], [14.4, 16.8, Z0]];
  const cy = [6.4, 9.05, 11.7, 14.35, 17.0, 19.65];
  const tono = [
    [CLARO, CLARO, MEDIO, MEDIO],
    [MEDIO, CLARO, OSC, OSC],
    [CLARO, CLARO, OSC, OSC],
    [CLARO, MEDIO, OSC, OSC],
    [OSC, OSC, MEDIO, CLARO],
    [CLARO, MEDIO, CLARO, OSC]
  ];
  const lados = [
    [1, -1, 1, -1],
    [-1, -1, 1, 1],
    [1, -1, 1, -1],
    [1, 1, -1, -1],
    [1, -1, 1, -1],
    [1, -1, 1, -1]
  ];
  for (let f = 0; f < 6; f++) {
    for (let c = 0; c < 4; c++) {
      const [a0, a1, p] = cols[c];
      const y0 = cy[f] - 0.63, y1 = cy[f] + 0.63;
      vent(a0, a1, y0, y1, p, tono[f][c], lados[f][c]);
      if (f < 5) {
        caja(a0 - 0.06, a1 + 0.06, y0 - 0.12, y0, p - 0.1, p + 0.02, 'liso', GRIS2);
        if (c === 1 || c === 2) {
          caja(a0 - 0.1, a1 + 0.1, y1, y1 + 0.15, p - 0.1, p + 0.02, 'liso', GRIS2);
        }
      }
    }
  }
  // ground floor windows with security bars
  const pb = [[4.35, 6.75, CLARO], [7.4, 9.9, CLARO], [10.7, 13.4, MEDIO], [14.0, 16.7, MEDIO]];
  for (const [a0, a1, col] of pb) {
    ventana('frente', a0, a1, 2.85, 4.2, Z0, { vidrio: col, marco: MARCO, nx: 3 });
    for (let x = a0 + 0.2; x < a1 - 0.1; x += 0.24) {
      pano('frente', x, x + 0.025, 2.87, 4.18, Z0 - 0.07, 'metal', 0x2a2d30);
    }
  }

  // building name on the brick
  aviso('frente', 10.0, 11.9, 5.12, 5.44, ZB - 0.02, 'EDIFICIO', { fondo: LAD, tinta: 0x1d1d1f });
  aviso('frente', 9.2, 12.7, 4.74, 5.08, ZB - 0.02, 'CERVANTES IV', { fondo: LAD, tinta: 0x1d1d1f });

  // ---------- entrance wing with brick arch (left) ----------
  const EW = 2.2, YE = 5.3, cx = 2.1, R = 1.25, ys = 2.95, base = 1.6;
  caja(0, X0, 0, YE, 3.1, 25.3, 'liso', GRIS);
  caja(0, cx - R, 0, YE, EW, 3.1, 'liso', GRIS);
  caja(cx + R, X0, 0, YE, EW, 3.1, 'liso', GRIS);
  caja(cx - R, cx + R, 0, base, EW, 3.1, 'concreto', ESCAL);
  const N = 14;
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * (1 - i / N), t1 = Math.PI * (1 - (i + 1) / N);
    const ax = cx + R * Math.cos(t0), ay = ys + R * Math.sin(t0);
    const bx = cx + R * Math.cos(t1), by = ys + R * Math.sin(t1);
    const S = R + 0.24;
    const px = cx + S * Math.cos(t0), py = ys + S * Math.sin(t0);
    const rx = cx + S * Math.cos(t1), ry = ys + S * Math.sin(t1);
    cuad([ax, ay, EW], [bx, by, EW], [bx, YE, EW], [ax, YE, EW], 'liso', GRIS);
    cuad([ax, ay, EW - 0.06], [bx, by, EW - 0.06], [bx, by, 3.1], [ax, ay, 3.1], 'ladrillo', LAD2);
    cuad([ax, ay, EW - 0.06], [bx, by, EW - 0.06], [rx, ry, EW - 0.06], [px, py, EW - 0.06], 'ladrillo', LAD);
    cuad([px, py, EW - 0.06], [rx, ry, EW - 0.06], [rx, ry, EW], [px, py, EW], 'ladrillo', LAD2);
  }
  caja(cx - R - 0.24, cx - R, base, ys, EW - 0.06, EW + 0.02, 'ladrillo', LAD);
  caja(cx + R, cx + R + 0.24, base, ys, EW - 0.06, EW + 0.02, 'ladrillo', LAD);
  // dark glazed door and its grille
  pano('frente', cx - R, cx + R, base, ys + R, 3.08, 'vidrio', 0x1d2226);
  for (let i = 1; i < 10; i++) {
    const x = cx - R + i * 0.25;
    const h = ys + Math.sqrt(R * R - (x - cx) * (x - cx));
    pano('frente', x - 0.02, x + 0.02, base, h, 3.04, 'metal', 0x15171a);
  }
  pano('frente', cx - R, cx + R, ys - 0.04, ys + 0.04, 3.03, 'metal', 0x15171a);
  caja(0, X0, YE, YE + 0.15, EW - 0.08, 25.3, 'liso', GRIS2);
  aviso('frente', 1.5, 2.7, 4.62, 5.0, EW - 0.03, '11.32', { fondo: GRIS, tinta: 0xc9cbcc });

  // pergolas over both side wings
  function pergola(x0, x1, z0, z1, yb, yt) {
    const n = 4;
    for (let i = 0; i <= n; i++) {
      const z = z0 + (z1 - z0 - 0.12) * i / n;
      caja(x0, x0 + 0.1, yb, yt, z, z + 0.12, 'metal', GRIS2);
      caja(x1 - 0.1, x1, yb, yt, z, z + 0.12, 'metal', GRIS2);
      caja(x0, x1, yt, yt + 0.12, z, z + 0.12, 'metal', GRIS2);
    }
    caja(x0, x0 + 0.1, yt, yt + 0.14, z0, z1, 'metal', GRIS2);
    caja(x1 - 0.1, x1, yt, yt + 0.14, z0, z1, 'metal', GRIS2);
    for (let k = 1; k < 4; k++) {
      const y = yb + (yt - yb) * k / 4;
      caja(x0, x1, y, y + 0.07, z0, z0 + 0.06, 'metal', GRIS2);
    }
    techo(x0, x1, z0, z1, yt + 0.15, 'vidrio', 0x59646a);
  }
  pergola(0.1, X0, 2.4, 9, YE + 0.15, 6.7);

  // ---------- right side wing ----------
  caja(X1, 19, 0, 5.3, 1.3, 25.3, 'liso', GRIS);
  caja(X1, 19, 5.3, 5.45, 1.2, 25.3, 'liso', GRIS2);
  ventana('frente', 17.75, 18.7, 2.7, 4.2, 1.3, { vidrio: OSC, marco: MARCO, nx: 3, ny: 2 });
  for (const y of [1.2, 2.4, 4.5]) pano('frente', X1, 19, y, y + 0.03, 1.29, 'liso', JUNTA);
  pergola(X1, 18.95, 1.4, 9, 5.45, 6.8);

  // low volume at the back
  caja(X0, X1, 0, YL, ZF, 25.3, 'liso', GRIS);
  techo(X0, X1, ZF + 0.1, 25.3, YL + 0.03, 'concreto', 0x85837e);
  rejilla(X0 + 0.5, X1 - 0.5, 1.4, 3.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 25.3, { vidrio: OSC, marco: MARCO, nx: 2 });
  }, { margenX: 0.5, margenY: 0.1 });

  // ---------- side and rear windows ----------
  const lat = [[4.6, 6.2], [8.6, 9.8], [12.6, 14.8], [17.6, 19.8]];
  for (let f = 0; f < 6; f++) {
    const y0 = cy[f] - 0.63, y1 = cy[f] + 0.63;
    for (let c = 0; c < 4; c++) {
      const [z0, z1] = lat[c];
      const col = (f + c) % 3 === 0 ? CLARO : ((f + c) % 3 === 1 ? OSC : MEDIO);
      // the first storey rises behind the pergolas on both sides
      ventana('der', z0, z1, y0, y1, X1, { vidrio: col, marco: MARCO, nx: 2 });
      ventana('izq', z0, z1, y0, y1, X0, { vidrio: col, marco: MARCO, nx: 2 });
      if (f < 5) {
        caja(X1 - 0.02, X1 + 0.09, y0 - 0.11, y0, z0 - 0.05, z1 + 0.05, 'liso', GRIS2);
        caja(X0 - 0.09, X0 + 0.02, y0 - 0.11, y0, z0 - 0.05, z1 + 0.05, 'liso', GRIS2);
      }
      const b0 = 4.6 + c * 3.2;
      ventana('fondo', b0, b0 + 2.3, y0, y1, ZF, { vidrio: col, marco: MARCO, nx: 3 });
      if (f < 5) caja(b0 - 0.05, b0 + 2.35, y0 - 0.11, y0, ZF - 0.02, ZF + 0.09, 'liso', GRIS2);
    }
  }

  // ---------- entrance steps, stone planter and low walls ----------
  const ns = 8;
  for (let i = 0; i < ns; i++) {
    const z = -1.4 + i * 0.38;
    caja(1.0, 3.8, i * 0.2, (i + 1) * 0.2, z, i < 6 ? Z0 : EW, 'concreto', i % 2 ? ESCAL : 0xc4b49b);
  }
  // landing in front of the arch
  caja(0.85, X0, 0, base, 1.26, EW, 'concreto', ESCAL);
  // stone retaining wall and terrace
  caja(3.8, 13.0, 0, 1.75, -1.4, Z0, 'concreto', PIEDRA);
  caja(3.75, 13.05, 1.75, 1.87, -1.46, -1.1, 'concreto', PIEDRA2);
  caja(12.7, 13.05, 1.75, 1.87, -1.1, Z0, 'concreto', PIEDRA2);
  techo(3.8, 12.7, -1.1, Z0, 1.77, 'concreto', 0x6d6250);
  // irregular stone joints
  for (let r = 0; r < 4; r++) {
    const y = 0.42 * (r + 1);
    if (r < 3) pano('frente', 3.8, 13.0, y, y + 0.025, -1.41, 'concreto', 0x81704f);
    for (let k = 0; k < 13; k++) {
      const x = 4.05 + k * 0.7 + ((r * 5 + k * 3) % 4) * 0.08;
      if (x < 12.9) pano('frente', x, x + 0.025, r * 0.42, Math.min(1.75, y), -1.41, 'concreto', 0x81704f);
    }
  }
  pano('frente', 8.6, 8.95, 0.35, 1.0, -1.43, 'metal', 0xb5b0a0);
  // left brick wall and stepped stone planters
  caja(0, 0.28, 0, 2.1, -1.4, EW, 'ladrillo', LAD);
  caja(0, 0.32, 2.1, 2.18, -1.44, EW, 'ladrillo', LAD2);
  caja(0.28, 1.0, 0, 0.7, -1.4, -0.3, 'concreto', PIEDRA);
  caja(0.28, 1.0, 0, 1.25, -0.3, 0.9, 'concreto', PIEDRA);
  caja(0.28, 1.0, 0, 1.75, 0.9, EW, 'concreto', PIEDRA);
}
