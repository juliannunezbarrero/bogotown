export const medidas = { ancho: 54.1, fondo: 81.6, alto: 74 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEI = 0xb3a28e, CAQ = 0x8b8172, CAF = 0x745f50, TIE = 0x9c7f6c, OSC = 0x4b433d, REM = 0x5d5049;
  const VINO = 0x86504f, HOYO = 0x3a2123, VID = 0x7f9bb4, VID2 = 0x4f6473, MAR = 0xd8d5cd, NEG = 0x26282b, PISO = 0x8a857c;
  const YP = 17, H = 2.65, N = 20, YT = YP + N * H;           // plataforma, piso de vivienda, cubierta
  const fuera = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;

  // ---------- piezas ----------
  const vano = (cara, a0, a1, y0, y1, p, partes) => {
    if (partes > 1) pano(cara, a0 - 0.08, a1 + 0.08, y0 - 0.08, y1 + 0.08, fuera(cara, p, 0.04), 'liso', MAR);
    pano(cara, a0, a1, y0, y1, fuera(cara, p, 0.08), 'vidrio', VID);
    for (let i = 1; i < partes; i++) {
      const a = a0 + (a1 - a0) * i / partes;
      pano(cara, a - 0.04, a + 0.04, y0, y1, fuera(cara, p, 0.12), 'liso', MAR);
    }
  };
  // columnas de ventanas: [inicio, ancho] desde `o`; las anchas llevan parteluz
  const columnas = (cara, p, o, cols) => {
    for (let f = 0; f < N; f++) {
      const y = YP + f * H;
      cols.forEach(c => vano(cara, o + c[0], o + c[0] + c[1], y + 0.85, y + 2.25, p, c[1] > 1.7 ? 2 : 1));
    }
  };
  // cuerpo de la torre en franjas de color: [pisos, color]
  const cuerpo = (x0, x1, z0, z1, franjas, tope) => {
    let f = 0;
    franjas.forEach((b, i) => {
      const y0 = YP + f * H, y1 = y0 + b[0] * H;
      caja(x0, x1, y0, y1, z0, z1, 'concreto', b[1]);
      if (i) caja(x0 - 0.1, x1 + 0.1, y0 - 0.14, y0 + 0.14, z0 - 0.1, z1 + 0.1, 'liso', CAF);
      f += b[0];
    });
    caja(x0, x1, YT, YT + (tope || 1.2), z0, z1, 'concreto', franjas[franjas.length - 1][1]);
  };
  // celosía: agujeros en rombo de varios tamaños y unos pocos redondos grandes
  const celosia = (cara, a0, a1, y0, y1, p, paso) => {
    const nx = Math.floor((a1 - a0) / paso), ny = Math.floor((y1 - y0) / paso), q = fuera(cara, p, 0.05);
    const pt = (a, y) => (cara === 'frente') ? [a, y, q] : [q, y, a];
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const k = (i * 7 + j * 11 + i * j * 3) % 13;
      if (k === 5) continue;
      const a = a0 + (i + 0.5 + (j % 2 ? 0.2 : -0.2)) * paso, y = y0 + (j + 0.5) * paso;
      if (k === 0 && i % 3 === 1) {
        const r = paso * 0.52, s = r * 0.5, t = r * 0.87;
        cuad(pt(a - r, y), pt(a - s, y - t), pt(a + s, y - t), pt(a + r, y), 'liso', HOYO);
        cuad(pt(a - r, y), pt(a - s, y + t), pt(a + s, y + t), pt(a + r, y), 'liso', HOYO);
      } else {
        const r = paso * (0.2 + 0.035 * (k % 4));
        cuad(pt(a - r, y), pt(a, y - r), pt(a + r, y), pt(a, y + r), 'liso', HOYO);
      }
    }
  };

  // ---------- plataforma ----------
  caja(0.6, 53.2, 0, YP - 0.6, 2.4, 81.2, 'concreto', BEI);
  caja(0.4, 53.4, YP - 0.6, YP, 2.2, 81.4, 'concreto', TIE);
  caja(43.5, 53.7, 0, 15.6, 1.9, 27, 'liso', VINO);                       // esquina vinotinto
  celosia('frente', 43.8, 53.5, 3.6, 15.4, 1.9, 1.05);
  celosia('der', 2.3, 26.7, 3.6, 15.4, 53.7, 1.35);
  caja(34, 43.5, 0, 3.2, 1.9, 2.6, 'liso', VINO);
  [[9.2, 9.6], [15.0, 15.4]].forEach(s => pano('frente', 34.1, 43.4, s[0], s[1], 2.35, 'liso', NEG));
  // primer piso: vitrinas y accesos
  [[35, 38], [39.4, 42.4], [44.6, 47.4], [48.8, 52.2]].forEach(v =>
    ventana('frente', v[0], v[1], 0.15, 2.7, 1.9, {vidrio: VID2, marco: NEG, nx: 3, ny: 1}));
  for (let i = 0; i < 5; i++) ventana('der', 3.2 + i * 4.8, 6.6 + i * 4.8, 0.15, 2.7, 53.7, {vidrio: VID2, marco: NEG, nx: 2, ny: 1});
  // resto de la plataforma: rendijas de parqueadero y zócalo oscuro
  for (let f = 0; f < 4; f++) {
    const y = 4.6 + f * 3.1;
    for (let i = 0; i < 6; i++) pano('der', 28.5 + i * 8.8, 35.5 + i * 8.8, y, y + 0.9, 53.25, 'liso', OSC);
    for (let i = 0; i < 6; i++) pano('fondo', 2.5 + i * 8.5, 8.5 + i * 8.5, y, y + 0.9, 81.25, 'liso', OSC);
    for (let i = 0; i < 6; i++) pano('izq', 25 + i * 9.2, 32 + i * 9.2, y, y + 0.9, 0.55, 'liso', OSC);
  }
  for (let i = 0; i < 6; i++) {
    pano('fondo', 2.5 + i * 8.5, 8.5 + i * 8.5, 0.2, 3.2, 81.26, i % 2 ? 'liso' : 'vidrio', i % 2 ? 0x6f7274 : VID2);
    pano('der', 28.5 + i * 8.8, 35.5 + i * 8.8, 0.2, 3.2, 53.26, i % 2 ? 'vidrio' : 'liso', i % 2 ? VID2 : 0x6f7274);
  }
  // terraza sobre la plataforma (patio entre las torres y las oficinas)
  caja(0.6, 0.9, YP, YP + 1.1, 22, 62, 'concreto', TIE);
  techo(0.9, 34, 22, 62, YP + 0.05, 'concreto', PISO);
  // pérgola oscura de la esquina
  caja(47.5, 53.9, 18.0, 18.2, 2.0, 2.2, 'metal', NEG);
  caja(53.7, 53.9, 18.0, 18.2, 2.0, 11, 'metal', NEG);
  for (let i = 0; i < 9; i++) caja(51.9, 53.9, 18.02, 18.14, 2.6 + i, 2.75 + i, 'metal', NEG);
  [[53.1, 2.5], [53.1, 10.6], [48, 2.5]].forEach(c => caja(c[0], c[0] + 0.2, YP, 18.05, c[1], c[1] + 0.2, 'metal', NEG));

  // ---------- torre norte: núcleo oscuro y cuerpos escalonados ----------
  caja(36.4, 50, YP, YT + 0.6, 5, 64, 'concreto', CAQ);
  // cuerpo de ventanas del frente, rendija y pantalla ciega de la esquina
  cuerpo(35.2, 41.9, 3.0, 12, [[5, BEI], [5, TIE], [10, BEI]]);
  cuerpo(43.6, 52, 2.8, 9.4, [[10, CAQ], [6, 0x958a7d], [4, CAF]]);
  caja(47.6, 52.06, YP + 10 * H, YT, 2.72, 6, 'concreto', TIE);
  columnas('frente', 3.0, 35.2, [[0.9, 1.2], [2.6, 2.6]]);
  for (let f = 0; f < N; f++) pano('frente', 42.05, 43.45, YP + f * H + 0.7, YP + f * H + 2.3, 4.95, 'vidrio', VID2);
  columnas('der', 52.06, 2.8, [[0.8, 2.6], [4.5, 1.3]]);
  // costado norte
  cuerpo(44, 52.9, 11.6, 23, [[4, CAQ], [5, BEI], [5, CAQ], [2, BEI], [4, CAF]]);
  columnas('der', 52.9, 11.6, [[0.9, 1.2], [3.1, 2.4], [6.4, 2.2], [9.3, 1.2]]);
  cuerpo(44, 51.2, 23, 28.4, [[20, BEI]], 0.8);
  columnas('der', 51.2, 23, [[1, 1.2], [3.2, 1.2]]);
  cuerpo(44, 52.9, 29.8, 41, [[3, CAQ], [5, BEI], [5, CAQ], [3, BEI], [4, CAF]]);
  columnas('der', 52.9, 29.8, [[0.9, 1.2], [3.1, 2.2], [6.2, 2.2], [9.2, 1.2]]);
  cuerpo(44, 52.6, 42.2, 53.4, [[2, CAF], [5, BEI], [6, CAF], [4, CAQ], [3, REM]]);
  columnas('der', 52.6, 42.2, [[0.9, 1.2], [3.1, 2.2], [6.2, 2.2], [9.2, 1.2]]);
  cuerpo(44, 51.2, 53.4, 62.6, [[20, BEI]], 0.8);
  columnas('der', 51.2, 53.4, [[1.4, 1.2], [4, 1.2], [6.6, 1.2]]);
  // cara sur de la torre norte, hacia el patio
  [[13.2, 23.5], [25, 35.5], [37, 47.5], [49, 59.5]].forEach((t, i) => {
    cuerpo(35.2, 38, t[0], t[1], i % 2 ? [[8, BEI], [8, CAQ], [4, CAF]] : [[5, CAQ], [11, BEI], [4, REM]]);
    columnas('izq', 35.2, t[0], [[1, 1.4], [4.4, 1.4], [7.8, 1.4]]);
  });

  // ---------- torre occidental: tres cuerpos al fondo ----------
  caja(1.6, 52.4, YP, YT + 0.6, 64, 78.4, 'concreto', BEI);
  cuerpo(48, 53.3, 66, 77.2, [[20, BEI]]);
  columnas('der', 53.3, 66, [[1.4, 1.2], [8.4, 1.2]]);
  const F = [[1.9, 16.3], [19.8, 34.2], [37.7, 52.2]];
  const C = [
    [[4, CAF], [4, BEI], [5, CAQ], [3, BEI], [4, REM]],
    [[5, CAQ], [4, BEI], [5, CAQ], [2, BEI], [4, REM]],
    [[4, BEI], [1, CAF], [4, TIE], [4, BEI], [3, CAQ], [4, CAF]]];
  F.forEach((t, i) => {
    cuerpo(t[0], t[1], 72, 81.1, C[i]);
    columnas('fondo', 81.1, t[0], [[0.8, 1.1], [2.7, 1.1], [4.7, 2.1], [7.4, 2.1], [10.3, 1.1], [12.2, 1.1]]);
  });
  [18.05, 35.95].forEach(x => {
    for (let f = 0; f < N; f++) pano('fondo', x - 0.6, x + 0.6, YP + f * H + 0.8, YP + f * H + 2.2, 78.45, 'vidrio', VID2);
  });
  // testero sur
  cuerpo(0.7, 6, 64, 70, [[5, TIE], [11, BEI], [4, REM]]);
  cuerpo(1.0, 6, 71, 77.6, [[16, TIE], [4, REM]]);
  columnas('izq', 0.7, 64, [[0.8, 1.2], [3.2, 1.8]]);
  for (let f = 0; f < N; f++) pano('izq', 70.15, 70.85, YP + f * H + 0.6, YP + f * H + 2.3, 1.55, 'vidrio', VID2);
  // cara al patio
  for (let k = 0; k < 3; k++) cuerpo(2.4 + k * 11, 11.8 + k * 11, 63.2, 66, k % 2 ? [[7, CAQ], [9, BEI], [4, CAF]] : [[10, BEI], [6, CAQ], [4, REM]]);
  columnas('frente', 63.2, 2.4, [[1.2, 1.6], [6.2, 1.6], [12.2, 1.6], [17.2, 1.6], [23.2, 1.6], [28.2, 1.6]]);

  // cubiertas y cuartos de máquinas
  caja(40, 47, YT, 74, 30, 38, 'concreto', REM);
  caja(39, 45, YT, 73.2, 8, 13, 'concreto', CAQ);
  caja(23, 31, YT, 74, 67, 74, 'concreto', REM);

  // ---------- oficinas ----------
  const X = 34, ZO = 22, YR = 40.4;
  caja(0.9, 33.2, 0, YR, 1.6, ZO + 0.12, 'concreto', CAF);
  caja(0.2, X - 0.1, 0, 3.2, 0.1, ZO, 'liso', VINO);
  celosia('frente', 0.6, 33.8, 1.0, 3.1, 0.1, 1.0);
  [[5, 9], [14, 20], [25, 29]].forEach(v => ventana('frente', v[0], v[1], 0.15, 2.6, 0.03, {vidrio: VID2, marco: NEG, nx: 4, ny: 1, saliente: 0.03}));
  // gran marco inferior
  caja(0, 1.7, 3.2, 23, 0, ZO, 'concreto', BEI);
  caja(31.4, X, 3.2, 23, 0, ZO, 'concreto', BEI);
  caja(1.7, 31.4, 3.2, 5, 0, 3, 'concreto', BEI);
  caja(1.7, 31.4, 21.4, 23, 0, 3, 'concreto', BEI);
  pano('frente', 1.7, 31.4, 5, 13, 1.0, 'vidrio', VID);
  caja(1.7, 31.4, 13, 14.1, 0.7, 2, 'concreto', TIE);
  for (let i = 1; i < 16; i++) pano('frente', 1.7 + 1.856 * i - 0.05, 1.7 + 1.856 * i + 0.05, 5, 13, 0.93, 'liso', MAR);
  for (let j = 1; j < 6; j++) pano('frente', 1.7, 31.4, 5 + 1.333 * j - 0.05, 5 + 1.333 * j + 0.05, 0.9, 'liso', MAR);
  pano('frente', 1.7, 31.4, 14.1, 17, 1.55, 'liso', NEG);
  caja(1.7, 31.4, 17, 18, 1.0, 2, 'concreto', TIE);
  pano('frente', 1.7, 31.4, 18, 21.4, 1.5, 'vidrio', VID2);
  for (let i = 1; i < 7; i++) {
    const x = 1.7 + 4.243 * i;
    caja(x - 0.35, x + 0.35, 14.1, 17, 1.0, 1.6, 'concreto', TIE);
    pano('frente', x - 0.05, x + 0.05, 18, 21.4, 1.44, 'liso', MAR);
  }
  // pisos con ventanas corridas: dos de lado a lado y tres más en la mitad sur
  const corrido = (x1, y) => {
    pano('frente', 0.9, x1, y, y + 2.1, 1.5, 'vidrio', VID);
    pano('izq', 1.6, ZO, y, y + 2.1, 0.85, 'vidrio', VID);
    caja(0.1, x1, y + 2.1, y + 3.7, 0.2, ZO, 'concreto', TIE);
    for (let x = 2.2; x < x1 - 0.5; x += 1.9) pano('frente', x - 0.05, x + 0.05, y, y + 2.1, 1.44, 'liso', MAR);
    for (let z = 3.4; z < ZO; z += 2.3) pano('izq', z - 0.05, z + 0.05, y, y + 2.1, 0.8, 'liso', MAR);
  };
  corrido(33.4, 23); corrido(33.4, 26.7);
  corrido(16.6, 30.4); corrido(16.6, 34.1);
  pano('frente', 0.9, 16.6, 37.8, 39.8, 1.5, 'vidrio', VID);
  pano('izq', 1.6, ZO, 37.8, 39.8, 0.85, 'vidrio', VID);
  caja(0.5, 33.2, 39.8, YR + 0.06, 1.0, ZO, 'concreto', TIE);
  // marco alto con celosía vinotinto
  caja(16.6, 19.4, 30.4, 44, 0, 3, 'concreto', BEI);
  caja(31.6, X, 30.4, 44, 0, 9, 'concreto', BEI);
  caja(19.4, 31.6, 30.4, 32, 0, 3, 'concreto', BEI);
  caja(19.4, 31.6, 43, 44, 0, 1.2, 'concreto', BEI);
  caja(19.4, 31.6, 32, YR, 0.7, 2, 'liso', VINO);
  celosia('frente', 19.6, 31.4, 32.2, YR, 0.7, 0.95);
  // pérgola de la azotea
  caja(0.1, 16.6, 43, 44, 0.2, 1.4, 'concreto', TIE);
  caja(0.1, 1.3, 43, 44, 1.4, 12, 'concreto', TIE);
  caja(0.1, 32, 43, 44, 9, 10.2, 'concreto', TIE);
  [[0.3, 0.4], [0.3, 9.2], [8.5, 9.2], [31, 9.1]].forEach(c => caja(c[0], c[0] + 0.8, YR - 0.4, 43, c[1] + 0.7, c[1] + 1.4 , 'concreto', TIE));
  for (let x = 2.4; x < 31; x += 1.45) if (x < 16 || x > 19.6) caja(x, x + 0.3, 43.3, 43.7, 1.2, 9, 'liso', 0xe6e3dc);
  // costados y espalda de las oficinas
  for (let f = 0; f < 6; f++) {
    const y = 20 + f * 3.5;
    pano('fondo', 2, 32, y, y + 1.6, ZO + 0.17, 'vidrio', VID2);
  }
  caja(22, 29, YR, 42.8, 14, 20, 'concreto', CAF);
}
