export const medidas = { ancho: 20.8, fondo: 23.5, alto: 16.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 'ladrillo', S = 'liso', M = 'metal';
  const BANDA = 0x80695a, PANEL = 0x7c4b3b, PIER = 0x725c4e, CANTO = 0x94867a, SOMBRA = 0x4e423a;
  const ROJO = 0xc23a32, GRIS = 0xc3c5ca, AZUL = 0x22344f, BLANCO = 0xf2f0ee, TINTA = 0x67696e;
  const X0 = 1.6, CX = 19.2, CZ = 1.4, XR = 20.6, ZB = 23.4, N = 8;

  // ---------- helpers ----------
  const pt = (r, i, y) => {
    const t = (i / N) * Math.PI / 2;
    return [CX + r * Math.sin(t), y, CZ - r * Math.cos(t)];
  };
  const arco = (r, y0, y1, mat, col) => {
    for (let i = 0; i < N; i++) cuad(pt(r, i, y0), pt(r, i + 1, y0), pt(r, i + 1, y1), pt(r, i, y1), mat, col);
  };
  const anillo = (r0, r1, y, mat, col) => {
    for (let i = 0; i < N; i++) cuad(pt(r0, i, y), pt(r1, i, y), pt(r1, i + 1, y), pt(r0, i + 1, y), mat, col);
  };
  const disco = (r, y, mat, col) => {
    for (let i = 0; i < N; i += 2) cuad([CX, y, CZ], pt(r, i, y), pt(r, i + 1, y), pt(r, i + 2, y), mat, col);
  };
  const horiz = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);
  const P = (cara, a, y, p) => cara === 'frente' ? [a, y, p] : [p, y, a];
  const fuera = (cara, p, d) => cara === 'frente' ? p - d : p + d;
  const linea = (cara, a0, y0, a1, y1, t, p, col) => {
    const dx = a1 - a0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const ux = dx / l * t / 2, uy = dy / l * t / 2;
    cuad(P(cara, a0 - ux - uy, y0 - uy + ux, p), P(cara, a1 + ux - uy, y1 + uy + ux, p),
         P(cara, a1 + ux + uy, y1 + uy - ux, p), P(cara, a0 - ux + uy, y0 - uy - ux, p), S, col);
  };
  // stroke font on a 2 x 4 grid
  const F = {
    A: [[0,0,0,3],[0,3,1,4],[1,4,2,3],[2,3,2,0],[0,1.6,2,1.6]],
    B: [[0,0,0,4],[0,4,1.7,4],[0,2,2,2],[0,0,2,0],[2,0,2,2],[1.7,2,1.7,4]],
    C: [[2,4,0,4],[0,4,0,0],[0,0,2,0]],
    D: [[0,0,0,4],[0,4,1.4,4],[1.4,4,2,3],[2,3,2,1],[2,1,1.4,0],[1.4,0,0,0]],
    E: [[0,0,0,4],[0,4,2,4],[0,2,1.7,2],[0,0,2,0]],
    G: [[2,4,0,4],[0,4,0,0],[0,0,2,0],[2,0,2,2],[2,2,1.1,2]],
    I: [[0,0,0,4]],
    L: [[0,4,0,0],[0,0,2,0]],
    M: [[0,0,0,4],[0,4,1,2],[1,2,2,4],[2,4,2,0]],
    N: [[0,0,0,4],[0,4,2,0],[2,0,2,4]],
    O: [[0,0,0,4],[0,4,2,4],[2,4,2,0],[2,0,0,0]],
    P: [[0,0,0,4],[0,4,2,4],[2,4,2,1.8],[2,1.8,0,1.8]],
    R: [[0,0,0,4],[0,4,2,4],[2,4,2,2],[2,2,0,2],[1,2,2,0]],
    S: [[2,4,0,4],[0,4,0,2],[0,2,2,2],[2,2,2,0],[2,0,0,0]],
    T: [[0,4,2,4],[1,4,1,0]],
    U: [[0,4,0,0],[0,0,2,0],[2,0,2,4]],
    V: [[0,4,1,0],[1,0,2,4]],
    '7': [[0,4,2,4],[2,4,0.7,0]],
    '2': [[0,4,2,4],[2,4,2,2],[2,2,0,2],[0,2,0,0],[0,0,2,0]]
  };
  const avance = c => c === 'I' ? 1 : c === ' ' ? 2 : 3;
  // rot: reads from bottom to top, baseline at a
  const texto = (cara, str, a, y, h, largo, t, p, col, rot) => {
    let tot = -1;
    for (const c of str) tot += avance(c);
    const su = largo / tot, sv = h / 4;
    let u = 0;
    for (const c of str) {
      for (const s of (F[c] || [])) {
        const u0 = (u + s[0]) * su, u1 = (u + s[2]) * su, v0 = s[1] * sv, v1 = s[3] * sv;
        if (rot) linea(cara, a - v0, y + u0, a - v1, y + u1, t, p, col);
        else linea(cara, a + u0, y + v0, a + u1, y + v1, t, p, col);
      }
      u += avance(c);
    }
  };

  // ---------- main volumes ----------
  caja(X0, CX, 0, 3.3, 0.85, 23.25, L, PIER);
  caja(CX, 19.75, 0, 3.3, CZ, 23.25, L, PIER);
  caja(X0, CX, 3.3, 12.1, 0.15, 23.25, L, PANEL);
  caja(CX, 20.45, 3.3, 12.1, CZ, 23.25, L, PANEL);
  arco(0.8, 0, 3.3, L, PIER);
  // narrow recessed bay on the left
  caja(0, X0, 0, 12.2, 0.5, ZB, L, 0x6c594b);
  caja(0, X0, 12.2, 12.32, 0.45, ZB, 'concreto', CANTO);

  // soffit of the overhanging upper floors
  horiz(X0, CX, 0, 0.9, 3.3, 'concreto', SOMBRA);
  horiz(19.7, XR, CZ, ZB, 3.3, 'concreto', SOMBRA);
  disco(1.4, 3.3, 'concreto', SOMBRA);

  // ---------- brick bands and ledges ----------
  const bandas = [[3.3, 4.7], [6.1, 7.4], [8.8, 10.1], [11.5, 12.9]];
  bandas.forEach(([b0, b1], k) => {
    const g = k === 3 ? 0.25 : 0.16;
    caja(X0, CX, b0, b1, 0, g, L, BANDA);
    caja(XR - g, XR, b0, b1, CZ, ZB, L, BANDA);
    caja(X0, XR, b0, b1, ZB - g, ZB, L, BANDA);
    arco(1.4, b0, b1, L, BANDA);
    for (const y of [b0, b1 - 0.09]) {
      caja(X0, CX, y, y + 0.09, -0.05, 0.02, 'concreto', CANTO);
      caja(XR - 0.02, XR + 0.05, y, y + 0.09, CZ, ZB, 'concreto', CANTO);
      arco(1.45, y, y + 0.09, 'concreto', CANTO);
      anillo(1.38, 1.45, y + 0.09, 'concreto', CANTO);
    }
    horiz(X0, CX, -0.05, 0.16, b0, 'concreto', SOMBRA);
    horiz(20.44, 20.65, CZ, ZB, b0, 'concreto', SOMBRA);
    anillo(1.24, 1.45, b0, 'concreto', SOMBRA);
    if (k < 3) anillo(1.24, 1.4, b1, 'concreto', CANTO);
  });

  // ---------- roof ----------
  techo(X0, CX, 0.25, 23.15, 12.12, 'concreto', 0x77736c);
  techo(CX, 20.35, CZ, 23.15, 12.12, 'concreto', 0x77736c);
  disco(1.2, 12.12, 'concreto', 0x77736c);
  arco(1.15, 12.1, 12.9, L, BANDA);
  anillo(1.15, 1.4, 12.9, 'concreto', CANTO);
  caja(X0, X0 + 0.25, 12.1, 12.9, 0, ZB, L, BANDA);
  caja(5, 9, 12.1, 14.3, 16, 20, L, PIER);
  caja(4.9, 9.1, 14.3, 14.45, 15.9, 20.1, 'concreto', 0x85817a);
  pano('frente', 6.4, 7.3, 12.12, 14.1, 15.98, M, 0x4c4f50);

  // ---------- window rows ----------
  const filas = [[4.7, 6.1], [7.4, 8.8], [10.1, 11.5]];
  const vid = { vidrio: 0x46545b, marco: 0x38352f, grosor: 0.06 };
  filas.forEach(([y0, y1], f) => {
    // main facade: glazing behind the banners, brick infill between them
    for (const [a, b, nx] of [[3.0, 6.1, 3], [7.8, 11.3, 3], [12.4, 14.1, 2], [15.4, 19.18, 4]])
      ventana('frente', a, b, y0 + 0.02, y1 - 0.02, 0.15, { ...vid, nx, ny: 1 });
    [[1.62, 2.95], [6.15, 7.75], [11.35, 12.35], [14.15, 15.35]].forEach(([a, b], i) =>
      pano('frente', a, b, y0, y1, 0.13, L, [0x7f4a39, 0x70483b, 0x87503c][(i + f) % 3]));
    // curved corner window
    arco(1.25, y0, y1, 'vidrio', 0x36434a);
    arco(1.28, y0 + 0.4, y0 + 0.45, M, 0x35332f);
    for (const i of [0, 4, 8]) {
      const q = pt(1.27, i, 0);
      caja(q[0] - 0.04, q[0] + 0.04, y0, y1, q[2] - 0.04, q[2] + 0.04, M, 0x35332f);
    }
    // side street
    for (const [a, b] of [[8.2, 10.1], [15.4, 17.0]])
      ventana('der', a, b, y0 + 0.05, y1 - 0.05, 20.45, { vidrio: 0x66767d, marco: 0x9a9c9b, nx: 2, ny: 1 });
    [[3.2, 5.6], [5.7, 8.1], [10.2, 12.9], [19.0, 20.3]].forEach(([a, b], i) =>
      pano('der', a, b, y0, y1, 20.47, L, [0x74473a, 0x84503e, 0x6b4438][(i + f) % 3]));
    // back
    for (const a of [3.4, 8.0, 12.6, 17.0])
      ventana('fondo', a, a + 1.9, y0 + 0.05, y1 - 0.05, 23.25, { vidrio: 0x5b6a70, marco: 0x8b8d8c, nx: 2, ny: 1 });
  });

  // ---------- banners ----------
  const lona = (cara, a0, a1, y0, y1, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, -0.12, 0.01, S, col);
    else caja(XR - 0.01, 20.72, y0, y1, a0, a1, S, col);
  };
  const ZT = -0.14, XT = 20.74;
  const logo = (cara, c, y, w, p) => {
    texto(cara, 'BV', c - w * 0.24, y, w * 0.38, w * 0.52, w * 0.09, p, BLANCO, false);
    linea(cara, c - w * 0.48, y + w * 0.42, c, y + w * 0.72, w * 0.05, p, BLANCO);
    linea(cara, c, y + w * 0.72, c + w * 0.48, y + w * 0.42, w * 0.05, p, BLANCO);
    linea(cara, c - w * 0.27, y + w * 0.58, c - w * 0.27, y + w * 0.74, w * 0.06, p, BLANCO);
    texto(cara, 'BUENVIVIR', c - w * 0.5, y - w * 0.24, w * 0.14, w, w * 0.03, p, BLANCO, false);
  };
  lona('frente', 2.9, 6.2, 4.55, 12.45, ROJO);
  logo('frente', 4.6, 8.35, 1.6, ZT);
  texto('frente', 'CONSTRUCCIONES', 3.8, 7.77, 0.1, 1.6, 0.02, ZT, BLANCO, false);

  lona('frente', 7.7, 11.4, 4.3, 12.5, GRIS);
  texto('frente', 'APARTAESTUDIOS', 9.55, 6.5, 0.48, 4.4, 0.1, ZT, TINTA, true);
  texto('frente', 'CON ACABADOS', 10.4, 6.5, 0.58, 4.4, 0.13, ZT, TINTA, true);

  lona('frente', 12.3, 14.2, 4.3, 12.55, GRIS);
  texto('frente', 'DONDE LA CIUDAD', 13.2, 7.3, 0.32, 3.2, 0.07, ZT, TINTA, true);
  texto('frente', 'CONVERGE', 13.7, 7.95, 0.32, 1.9, 0.07, ZT, TINTA, true);

  lona('frente', 15.3, 18.7, 4.4, 12.6, AZUL);
  texto('frente', 'APPTIVO', 17.25, 6.6, 0.5, 2.8, 0.07, ZT, BLANCO, true);
  texto('frente', '72', 17.25, 9.65, 0.85, 1.15, 0.12, ZT, BLANCO, true);
  texto('frente', 'LIVING TREND', 17.65, 6.6, 0.18, 2.8, 0.03, ZT, 0xb98a6a, true);

  lona('der', 1.7, 3.1, 4.5, 12.4, ROJO);
  logo('der', 2.4, 5.6, 0.95, XT);
  lona('der', 13.1, 14.9, 4.4, 12.4, GRIS);
  texto('der', 'APARTAESTUDIOS', 13.95, 6.5, 0.3, 3.8, 0.07, XT, TINTA, true);
  texto('der', 'CON ACABADOS', 14.45, 6.5, 0.34, 3.8, 0.08, XT, TINTA, true);
  lona('der', 17.2, 18.9, 4.4, 12.4, AZUL);
  texto('der', 'APPTIVO72', 18.2, 6.6, 0.42, 3.8, 0.07, XT, BLANCO, true);
  lona('der', 20.5, 22.2, 4.4, 12.4, ROJO);
  logo('der', 21.35, 8.0, 1.1, XT);

  // ---------- ground floor ----------
  const cortina = (cara, a0, a1, col, osc, graf) => {
    const p = cara === 'frente' ? 0.85 : 19.75;
    pano(cara, a0, a1, 0, 2.95, fuera(cara, p, 0.02), M, col);
    for (let y = 0.25; y < 2.9; y += 0.27) pano(cara, a0, a1, y, y + 0.035, fuera(cara, p, 0.035), M, osc);
    if (graf) {
      const w = a1 - a0 - 0.9;
      texto(cara, graf, a0 + 0.45, 0.5, 1.35, w, 0.42, fuera(cara, p, 0.055), 0x17181b, false);
      texto(cara, graf, a0 + 0.45, 0.5, 1.35, w, 0.2, fuera(cara, p, 0.075), 0xb9bab8, false);
    }
  };
  for (const [a, b] of [[X0, 2.5], [6.4, 8.0], [12.7, 14.3], [18.4, CX]])
    caja(a, b, 0, 3.3, 0.6, 0.86, L, PIER);
  caja(X0, CX, 2.95, 3.3, 0.6, 0.86, L, 0x5d4b40);
  horiz(X0, CX, 0.6, 0.86, 2.95, 'concreto', SOMBRA);
  cortina('frente', 2.5, 6.4, 0x232a38, 0x141820, 'SABES');
  cortina('frente', 8.0, 12.7, 0xa52c28, 0x74201e, 'GAMES');
  cortina('frente', 14.3, 18.4, 0xa52c28, 0x74201e, 'RASEO');
  // painted tags on the piers
  texto('frente', 'VS', 6.75, 0.8, 0.8, 0.9, 0.12, 0.58, 0x55577a, false);
  texto('frente', 'SCE', 12.95, 1.5, 0.75, 1.1, 0.17, 0.58, 0xa9b4b2, false);
  texto('frente', 'RSA', 12.95, 0.4, 0.75, 1.1, 0.1, 0.58, 0xb5b3ac, false);
  for (const x of [7.2, 18.8]) pano('frente', x - 0.15, x + 0.15, 2.2, 2.5, 0.58, S, 0xd8b92c);

  for (const [a, b] of [[CZ, 2.5], [6.5, 7.4], [11.2, 12.1], [15.9, 16.9], [21.6, 23.25]])
    caja(19.74, 20.0, 0, 3.3, a, b, L, PIER);
  caja(19.74, 20.0, 2.95, 3.3, CZ, 23.25, L, 0x5d4b40);
  horiz(19.74, 20.0, CZ, 23.25, 2.95, 'concreto', SOMBRA);
  cortina('der', 2.5, 6.5, 0x9c2b28, 0x6e1f1d, 'SEMA');
  cortina('der', 7.4, 11.2, 0x9c2b28, 0x6e1f1d, 'ROAS');
  cortina('der', 12.1, 15.9, 0x9c2b28, 0x6e1f1d, null);
  cortina('der', 16.9, 21.6, 0x85898b, 0x626668, null);
  pano('der', 19.0, 19.7, 1.3, 2.0, 19.82, S, 0xe9e9e6);

  // left bay: tagged window, meter box, vent, duct
  ventana('frente', 0.35, 1.5, 1.35, 2.6, 0.5, { vidrio: 0x4c5f5c, marco: 0x8c6a5c, nx: 3, ny: 2 });
  caja(0.35, 0.85, 0.55, 1.1, 0.42, 0.51, M, 0xb0aca2);
  pano('frente', 1.05, 1.45, 0.6, 0.85, 0.48, S, 0x15130f);
  caja(1.05, 1.4, 2.85, 3.2, 0.3, 0.51, M, 0x2f2b28);
  const DU = 0x4a3630;
  caja(1.2, 1.55, 4.9, 12.0, 0.2, 0.51, M, DU);
  cuad([0.5, 4.1, 0.2], [0.85, 4.1, 0.2], [1.55, 4.9, 0.2], [1.2, 4.9, 0.2], M, DU);
  cuad([0.5, 4.1, 0.2], [1.2, 4.9, 0.2], [1.2, 4.9, 0.5], [0.5, 4.1, 0.5], M, DU);
  cuad([0.85, 4.1, 0.2], [1.55, 4.9, 0.2], [1.55, 4.9, 0.5], [0.85, 4.1, 0.5], M, DU);
  caja(0.5, 0.85, 3.05, 4.1, 0.2, 0.51, M, DU);
  for (let y = 5.8; y < 12; y += 1.5) caja(1.16, 1.59, y, y + 0.07, 0.17, 0.51, M, 0x3a2b27);

  // back door
  pano('fondo', 9.5, 10.6, 0, 2.2, 23.27, M, 0x55585a);

  // ---------- flags ----------
  const bandera = (x, z, y0, y1) => {
    caja(x - 0.035, x + 0.035, y0, y1, z - 0.035, z + 0.035, M, 0x3d4046);
    const a = y1 - 0.1, b = y1 - 1.7;
    cuad([x, b, z], [x - 0.55, b - 0.12, z + 0.14], [x - 0.55, a - 0.12, z + 0.14], [x, a, z], S, 0xc92f31);
    cuad([x - 0.55, b - 0.12, z + 0.14], [x - 1.05, b - 0.05, z - 0.04], [x - 1.05, a - 0.28, z - 0.04], [x - 0.55, a - 0.12, z + 0.14], S, 0xb5282b);
  };
  bandera(1.25, 0.8, 12.2, 15.6);
  bandera(5.4, 0.5, 12.1, 15.4);
  bandera(9.0, 0.5, 12.1, 15.5);
  bandera(13.6, 0.5, 12.1, 16.3);
  bandera(20.1, 7.0, 12.1, 15.8);

  // ---------- telecom antennas ----------
  const ACERO = 0x8f9498;
  const antena = (x, z, n, paso) => {
    const w = (n - 1) * paso;
    for (let i = 0; i < n; i++) {
      const h = 15.1 + (i % 3) * 0.45;
      caja(x + i * paso - 0.04, x + i * paso + 0.04, 12.1, h, z - 0.04, z + 0.04, M, ACERO);
    }
    for (const y of [12.9, 14.2]) {
      caja(x - 0.1, x + w + 0.1, y, y + 0.07, z - 0.04, z + 0.04, M, ACERO);
      caja(x + w / 2 - 0.04, x + w / 2 + 0.04, y, y + 0.07, z, z + 1.4, M, ACERO);
    }
    caja(x + w / 2 - 0.04, x + w / 2 + 0.04, 12.1, 15.4, z + 1.36, z + 1.44, M, ACERO);
    caja(x - 0.16, x + 0.16, 13.4, 14.9, z - 0.2, z - 0.03, S, 0xd4d5d2);
    caja(x + w - 0.18, x + w + 0.18, 13.9, 15.4, z - 0.22, z - 0.03, S, 0xc6c8c6);
    caja(x + w / 2 - 0.15, x + w / 2 + 0.15, 13.7, 15.0, z + 1.43, z + 1.6, S, 0xd4d5d2);
    caja(x + paso - 0.2, x + paso + 0.2, 12.9, 13.5, z - 0.2, z - 0.03, M, 0x55595c);
  };
  antena(6.2, 2.2, 5, 0.5);
  antena(15.6, 2.4, 4, 0.55);
  antena(18.4, 5.0, 3, 0.6);
  caja(16.0, 17.4, 12.1, 13.5, 5.5, 6.3, M, 0xb5b7b4);
}
