export const medidas = { ancho: 27.7, fondo: 18.6, alto: 28.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x24272b, PANEL = 0x34383d, JUNTA = 0x15171a, ALU = 0xb4bbc2, TRAV = 0x4a525a;
  const GRIS = 0x8b9094, CORN = 0x777b7e, FONDO = 0x8a8c8c;
  const VID = [0x8496a6, 0x788b9c, 0x90a1b0, 0x6f8394, 0x8799a8];
  const X0 = 1.3, X1 = 27.65, YB = 5.0, H = 3.55, N = 6, YT = YB + N * H;
  const ZF = 0.35, ZG = 1.7, XL = 0.65;

  // ---------- volumes ----------
  caja(1.8, X1, 0, YB, ZG, 14.5, 'liso', NEGRO);
  caja(1.8, 10.4, 0, YB, 14.5, 18.4, 'liso', PANEL);
  caja(X0, X1, YB, YT, ZF, 14.5, 'liso', 0x5a646d);
  caja(XL, 10.4, YB, YT, 2.0, 18.4, 'liso', 0x5a646d);

  // box attached to a street-facing plane ('frente' or 'izq')
  const barra = (cara, a0, a1, y0, y1, pOut, pIn, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, pOut, pIn, mat, col);
    else caja(pOut, pIn, y0, y1, a0, a1, mat, col);
  };

  // ---------- curtain wall patterns: narrow (1) and wide (2) modules ----------
  const P1 = [1,1,1,1,2,1,1,2,1,1,1,1,2,1,1,2,1,1,2,1,1,1,1,2,1,1,2,1,1,2];
  const P2 = [1,1,2,1,1,2,1,1,1,1,2,1,1,2,1,1,2,1,1,2,2,1,1,2,1,1,2,1,1];
  const P3 = [1,2,1,1,2,1,1,2,1,1,2,1,1,1,1,2,1,1,2,1,1,2,1,1,2,1,1,2,1];
  const rev = p => p.slice().reverse();
  const pats = [P1, P2, P3, rev(P2), rev(P3), rev(P1)];

  const cortina = (cara, ini, u, desde, total, pat, y0, y1, yTop, p, piso) => {
    const h = yTop - (yTop - H);
    const t1 = yTop - H + h * 0.36, t2 = yTop - H + h * 0.8;
    let c = 0;
    for (let k = 0; k < pat.length && c < total; k++) {
      const w = Math.min(pat[k], total - c);
      if (c >= desde) {
        const a = ini + c * u, b = ini + (c + w) * u;
        const s = (k * 7 + piso * 3) % 5;
        if (t1 > y0 + 0.05) pano(cara, a, b, y0, t1, p - 0.04, 'vidrio', VID[(s + 1) % 5]);
        pano(cara, a, b, Math.max(t1, y0), t2, p - 0.04, 'vidrio', VID[s]);
        pano(cara, a, b, t2, y1, p - 0.04, 'vidrio', VID[(s + 3) % 5]);
        barra(cara, a, a + 0.055, y0, y1, p - 0.14, p, 'metal', ALU);
      }
      c += w;
    }
    const A = ini + desde * u, B = ini + total * u;
    if (t1 > y0 + 0.05) pano(cara, A, B, t1 - 0.02, t1 + 0.02, p - 0.06, 'metal', TRAV);
    pano(cara, A, B, t2 - 0.02, t2 + 0.02, p - 0.06, 'metal', TRAV);
    barra(cara, A, B, y0, y0 + 0.09, p - 0.15, p, 'metal', ALU);
    barra(cara, B - 0.055, B, y0, y1, p - 0.14, p, 'metal', ALU);
  };

  // ---------- main facade ----------
  const U = (X1 - X0) / 38, XS = X0 + 26 * U, YS = YB + 1.3;
  for (let f = 0; f < N; f++) {
    const y0 = YB + f * H, y1 = y0 + H;
    if (f === 0) {
      cortina('frente', X0, U, 0, 26, pats[0], y0, y1, y1, ZF, 0);
      cortina('frente', X0, U, 26, 38, pats[0], YS, y1, y1, ZF, 0);
    } else cortina('frente', X0, U, 0, 38, pats[f], y0, y1, y1, ZF, f);
  }
  // raised step: dark panels below the right-hand glazing
  caja(XS, X1, YB, YS, 0.27, ZF, 'liso', PANEL);
  for (let i = 1; i < 9; i++) {
    const x = XS + (X1 - XS) * i / 9;
    pano('frente', x - 0.015, x + 0.015, YB, YS, 0.255, 'liso', JUNTA);
  }
  pano('frente', XS, X1, YB + 0.64, YB + 0.67, 0.25, 'liso', JUNTA);

  // open awning windows
  const abierta = (x, y, w, h) => {
    cuad([x, y + h, 0.2], [x + w, y + h, 0.2], [x + w, y + 0.06, -0.06], [x, y + 0.06, -0.06], 'vidrio', 0x5e7080);
    cuad([x, y + h, 0.2], [x, y + 0.06, -0.06], [x, y + 0.06, 0.3], [x, y + h, 0.3], 'liso', JUNTA);
    cuad([x + w, y + h, 0.2], [x + w, y + 0.06, -0.06], [x + w, y + 0.06, 0.3], [x + w, y + h, 0.3], 'liso', JUNTA);
    pano('frente', x, x + w, y - 0.05, y + 0.12, 0.24, 'liso', JUNTA);
  };
  abierta(X0 + 9 * U, YB + H + 0.95, U, 1.75);
  abierta(X0 + 11 * U, YB + H + 0.95, U, 1.75);
  abierta(X0 + 34 * U, YS + 0.12, U, 1.5);
  abierta(X0 + 28 * U, YB + 2 * H + 1.28, U, 1.5);
  abierta(X0 + 5 * U, YB + 5 * H + 1.28, U, 1.5);

  // left return of the projecting front box
  for (let f = 0; f < N; f++) {
    const y0 = YB + f * H;
    pano('izq', ZF - 0.05, 1.4, y0, y0 + H, X0 - 0.02, 'vidrio', 0x4a5763);
    caja(X0 - 0.07, X0, y0, y0 + 0.09, 0.22, 1.4, 'metal', ALU);
    pano('izq', ZF - 0.05, 1.4, y0 + H * 0.36, y0 + H * 0.36 + 0.04, X0 - 0.04, 'metal', TRAV);
    pano('izq', ZF - 0.05, 1.4, y0 + H * 0.8, y0 + H * 0.8 + 0.04, X0 - 0.04, 'metal', TRAV);
  }

  // ---------- corner fin (rises above the roof) and rear fin ----------
  caja(0.3, X0 + 0.05, YB - 0.1, 27.9, 1.4, 2.5, 'liso', PANEL);
  for (let y = YB + 0.6; y < 27.6; y += 0.71) {
    pano('frente', 0.3, X0, y, y + 0.025, 1.385, 'liso', JUNTA);
    pano('izq', 1.4, 2.5, y, y + 0.025, 0.285, 'liso', JUNTA);
  }
  const YR = YT - 1.6;
  caja(0.5, 1.6, YB - 0.1, YR, 16.7, 18.4, 'liso', PANEL);
  for (let y = YB + 0.6; y < YR - 0.2; y += 0.71)
    pano('izq', 16.7, 18.4, y, y + 0.025, 0.488, 'liso', JUNTA);
  pano('izq', 16.7, 18.4, YR, YT, XL - 0.03, 'vidrio', VID[1]);

  // ---------- left facade ----------
  const UL = 14.2 / 20;
  for (let f = 0; f < N; f++) {
    const y0 = YB + f * H;
    cortina('izq', 2.5, UL, 0, 20, pats[(f + 2) % 6], y0, y0 + H, y0 + H, XL, f + 1);
  }

  // ---------- 3D JASBAN letters ----------
  // strokes [x0, x1, y0, y1] in a 1 x 1 cell
  const T = 0.24;
  const LET = {
    J: [[0.66, 0.9, 0, 1], [0.1, 0.66, 0, T], [0.1, 0.34, T, 0.42]],
    A: [[0.06, 0.3, 0, 1], [0.66, 0.9, 0, 1], [0.3, 0.66, 0.78, 1], [0.3, 0.66, 0.3, 0.5]],
    S: [[0.08, 0.9, 0.8, 1], [0.08, 0.32, 0.6, 0.8], [0.08, 0.9, 0.4, 0.6], [0.66, 0.9, 0.2, 0.4], [0.08, 0.9, 0, 0.2]],
    B: [[0.06, 0.3, 0, 1], [0.3, 0.84, 0.8, 1], [0.3, 0.84, 0.4, 0.6], [0.3, 0.84, 0, 0.2], [0.66, 0.9, 0.12, 0.45], [0.64, 0.86, 0.55, 0.9]],
    N: [[0.06, 0.3, 0, 1], [0.66, 0.9, 0, 1], [0.3, 0.66, 0.78, 1]]
  };
  const letrero = (cara, ini, w, y, h, pOut, pIn) => {
    const s = 'JASBAN';
    for (let i = 0; i < s.length; i++) {
      for (const r of LET[s[i]]) {
        const a = (i + r[0]) * w, b = (i + r[1]) * w;
        if (cara === 'frente') caja(ini + a, ini + b, y + r[2] * h, y + r[3] * h, pOut, pIn, 'liso', 0xd5d9dc);
        else caja(pOut, pIn, y + r[2] * h, y + r[3] * h, ini - b, ini - a, 'liso', 0xd5d9dc);
      }
    }
  };
  letrero('frente', 20.2, 1.05, YT - 1.75, 1.4, -0.05, 0.32);
  letrero('izq', 14.6, 1.5, YT - 1.95, 1.6, 0.42, 0.64);

  // ---------- ground floor, main street ----------
  // dark fascia and soffit under the overhang
  caja(1.8, X1, 4.45, YB, 0.95, ZG, 'liso', PANEL);
  for (let x = 3.2; x < 27.4; x += 1.4) pano('frente', x, x + 0.025, 4.45, YB, 0.935, 'liso', JUNTA);
  caja(X0, X1, YB - 0.08, YB, 0.3, 1.0, 'liso', 0x55595d);
  caja(XL, 1.9, YB - 0.08, YB, 2.5, 16.7, 'liso', 0x55595d);

  // black corner column
  caja(1.8, 3.0, 0, 4.45, 1.55, ZG, 'liso', NEGRO);
  for (let y = 0.75; y < 4.4; y += 0.75) pano('frente', 1.8, 3.0, y, y + 0.02, 1.535, 'liso', 0x3c4146);
  // glazed lobby
  const gv = { vidrio: 0x54646c, marco: 0x33383c, grosor: 0.05, saliente: 0.05 };
  ventana('frente', 3.0, 5.8, 0.1, 4.45, ZG, { ...gv, nx: 2, ny: 2 });
  ventana('frente', 5.8, 6.7, 0.1, 4.45, ZG, { ...gv, nx: 1, ny: 2 });
  ventana('frente', 6.7, 7.6, 0.1, 4.45, ZG, { ...gv, nx: 1, ny: 2 });
  ventana('frente', 7.6, 8.4, 0.1, 4.45, ZG, { ...gv, nx: 1, ny: 2 });
  aviso('frente', 3.9, 5.5, 1.6, 2.7, 1.61, '310 324 39 39', { fondo: 0xc4452f, tinta: 0xf4eee6 });
  // black panelled pier
  caja(8.4, 9.4, 0, 4.45, 1.55, ZG, 'liso', NEGRO);
  for (let y = 0.75; y < 4.4; y += 0.75) pano('frente', 8.4, 9.4, y, y + 0.02, 1.535, 'liso', 0x3c4146);

  // TOSTAO' cafe: grey metal panels over the open shopfront
  caja(9.4, 17.7, 2.6, 4.45, 1.5, ZG, 'metal', GRIS);
  for (let i = 1; i < 8; i++) {
    const x = 9.4 + 8.3 * i / 8;
    pano('frente', x - 0.012, x + 0.012, 2.6, 4.45, 1.485, 'liso', 0x5c6165);
  }
  pano('frente', 9.4, 17.7, 3.62, 3.645, 1.485, 'liso', 0x5c6165);
  caja(11.9, 16.7, 2.45, 3.6, 1.42, 1.52, 'metal', 0xa9b2b0);
  aviso('frente', 12.2, 15.4, 2.85, 3.55, 1.405, "TOSTAO'", { fondo: 0xaab4b1, tinta: 0x55544d });
  aviso('frente', 12.9, 14.7, 2.5, 2.83, 1.405, 'Café & Pan', { fondo: 0xaab4b1, tinta: 0x55544d });
  pano('frente', 15.5, 16.65, 2.5, 3.55, 1.405, 'vidrio', 0x8b9a9c);
  for (let i = 0; i < 5; i++) {
    const a = 9.4 + 1.66 * i;
    ventana('frente', a, a + 1.66, 0.05, 2.6, ZG, { vidrio: 0x3a4247, marco: 0x202326, grosor: 0.06, saliente: 0.05, nx: i === 2 ? 2 : 1, ny: 1 });
  }

  // black pier and right-hand shop
  caja(17.7, 18.6, 0, 4.45, 1.55, ZG, 'liso', NEGRO);
  for (let y = 0.75; y < 4.4; y += 0.75) pano('frente', 17.7, 18.6, y, y + 0.02, 1.535, 'liso', 0x3c4146);
  const WR = (27.5 - 18.6) / 6;
  for (let i = 0; i < 6; i++) {
    const a = 18.6 + WR * i;
    ventana('frente', a, a + WR, 0.1, 4.45, ZG, { vidrio: 0x46535b, marco: 0x1e2124, grosor: 0.05, saliente: 0.05, nx: 1, ny: 2 });
  }
  aviso('frente', 20.2, 22.6, 2.75, 3.35, 1.6, 'Nicoluce', { fondo: 0x1c1f22, tinta: 0xf0f0ec });

  // ---------- ground floor, left side ----------
  for (let i = 0; i < 8; i++) {
    const a = 3.0 + 1.7 * i;
    ventana('izq', a, a + 1.7, 0.1, 4.8, 1.8, { vidrio: 0x5a6b70, marco: 0x33383c, grosor: 0.05, saliente: 0.05, nx: 1, ny: 2 });
  }
  caja(1.65, 1.8, 0, YB, 1.7, 3.0, 'liso', NEGRO);
  caja(1.65, 1.8, 0, YB, 16.6, 18.4, 'liso', NEGRO);

  // ---------- back ----------
  pano('fondo', 10.4, X1, 0, YT, 14.52, 'concreto', FONDO);
  pano('fondo', 1.8, 10.4, 0, YB, 18.42, 'concreto', FONDO);
  pano('fondo', XL, 10.4, YB, YT, 18.42, 'concreto', FONDO);
  const vb = { vidrio: 0x74858f, marco: 0x4a5056, nx: 2 };
  rejilla(10.9, 27.2, YB, YT, 5, N, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.35, a1 - 0.35, y0 + 1.0, y1 - 0.65, 14.53, vb);
  });
  rejilla(1.7, 10.1, YB, YT, 3, N, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.35, a1 - 0.35, y0 + 1.0, y1 - 0.65, 18.43, vb);
  });
  caja(3.0, 4.2, 0, 2.3, 18.4, 18.48, 'metal', 0x4a4f53);

  // ---------- right party wall and rear return ----------
  pano('der', ZF, 14.5, YB, YT, X1 + 0.015, 'concreto', 0x7d8082);
  pano('der', 14.5, 18.4, 0, YT, 10.42, 'concreto', FONDO);
  for (let f = 1; f < N; f++)
    pano('der', ZF, 14.5, YB + f * H, YB + f * H + 0.05, X1 + 0.03, 'liso', 0x55595c);

  // ---------- roof ----------
  techo(X0, X1, 1.5, 14.5, YT + 0.03, 'concreto', 0x85868a);
  techo(1.8, 10.4, 14.5, 18.4, YT + 0.03, 'concreto', 0x85868a);
  // deep dark cornice over the main facade
  caja(X0, X1, YT, 27.1, -0.25, 1.5, 'liso', PANEL);
  caja(X0, X1, 27.02, 27.14, -0.32, 1.5, 'metal', 0x6d7276);
  for (let x = 2.8; x < 27.4; x += 1.5) pano('frente', x, x + 0.025, YT, 27.02, -0.265, 'liso', JUNTA);
  // lighter cornice on the left side
  caja(0.5, 1.8, YT, 27.0, 2.5, 18.4, 'concreto', CORN);
  // remaining parapets
  caja(X1 - 0.2, X1, YT, 27.0, 1.5, 14.5, 'concreto', CORN);
  caja(10.4, X1, YT, 27.0, 14.3, 14.5, 'concreto', CORN);
  caja(10.2, 10.4, YT, 27.0, 14.3, 18.4, 'concreto', CORN);
  caja(1.8, 10.4, YT, 27.0, 18.2, 18.4, 'concreto', CORN);
  // glass balustrade seen above the left cornice
  baranda('izq', 2.6, 18.2, 27.0, 0.9, { alto: 0.85, color: 0x9aa2a8, vidrio: 0xa9bac4 });
  // stair and lift core, mechanical units
  caja(13.0, 18.5, YT, 28.5, 8.2, 12.8, 'concreto', 0x8f9192);
  techo(13.0, 18.5, 8.2, 12.8, 28.52, 'concreto', 0x7a7c7e);
  caja(14.0, 15.0, YT, 28.3, 8.14, 8.2, 'metal', 0x53585c);
  caja(20.5, 22.3, YT, 27.6, 8.6, 10.2, 'metal', 0xa5a9ab);
  caja(23.2, 25.0, YT, 27.6, 8.6, 10.2, 'metal', 0xa5a9ab);
  caja(5.0, 6.6, YT, 27.5, 10.5, 12.0, 'metal', 0xa5a9ab);
}
