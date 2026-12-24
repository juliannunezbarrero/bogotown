export const medidas = { ancho: 53.7, fondo: 14.4, alto: 41.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TAN = 0xb89f82, TAN2 = 0xc2ab8e, BROWN = 0x8b654c, GRIS = 0xb4b1a5;
  const MARCO = 0xd3d4cf, OSC = 0x3d4a54, MED = 0x5d6b74, CLARO = 0xbfc6c6;
  const X0 = 0.1, X1 = 53.6, ZB = 14.2, TOP = 39.3, ROOF = 38.6;
  const tono = (n) => { const k = ((n * 7 + (n % 5) * 3) % 11); return k < 5 ? OSC : (k < 8 ? MED : CLARO); };

  // ---------- main volumes ----------
  caja(X0, 41.2, 0, ROOF, 0.3, ZB, 'ladrillo', TAN);
  caja(41.2, 44.8, 0, 39.0, 0.65, ZB, 'concreto', GRIS);
  caja(44.8, X1, 0, ROOF, 0.3, ZB, 'ladrillo', TAN);

  // brown brick field of the centre-right
  caja(20.4, 40.6, 2.4, 37.8, 0.2, 0.34, 'ladrillo', BROWN);

  // tan piers, full height
  const piers = [[X0, 1.3], [9.5, 12.5], [40.6, 41.2], [44.8, 46.0], [51.0, X1]];
  for (const [a, b] of piers) caja(a, b, 0, TOP, 0, 0.6, 'ladrillo', TAN2);

  // tan horizontal bands framing the single-storey strips
  const bandas = [[0, 0.75], [2.35, 3.0], [12.7, 13.4], [14.9, 15.5], [25.2, 25.9], [27.4, 28.0], [37.7, TOP]];
  for (const [y0, y1] of bandas) {
    caja(1.2, 40.8, y0, y1, 0.04, 0.6, 'ladrillo', TAN2);
    caja(45.9, 51.1, y0, y1, 0.04, 0.6, 'ladrillo', TAN2);
  }

  // joints in the grey concrete shaft
  for (let i = 1; i < 15; i++) pano('frente', 41.2, 44.8, i * 2.57, i * 2.57 + 0.05, 0.63, 'liso', 0x9b988d);

  // ---------- main facade: three four-storey blocks ----------
  const bloques = [3.0, 15.5, 28.0];
  const h = 9.7 / 4;
  bloques.forEach((yb, b) => {
    for (let f = 0; f < 4; f++) {
      const y0 = yb + f * h, y1 = y0 + h, n = b * 4 + f;
      // large glazed grids, split so blinds and dark panes alternate
      const grandes = [
        [1.3, 4.6, 2, 0.3], [4.6, 9.5, 3, 0.3],
        [12.5, 15.6, 2, 0.3], [15.6, 20.4, 3, 0.3],
        [25.3, 28.5, 2, 0.2], [28.5, 31.7, 2, 0.2],
        [46.0, 48.5, 2, 0.3], [48.5, 51.0, 2, 0.3]
      ];
      grandes.forEach(([a, c, nx, p], g) => {
        ventana('frente', a, c, y0 + 0.12, y1, p, { vidrio: tono(n * 3 + g * 5 + b), marco: MARCO, nx, ny: 2, grosor: 0.08, saliente: 0.08 });
        pano('frente', a, c, y0, y0 + 0.12, p - 0.03, 'liso', 0xaaa99f);
      });
      // staggered narrow windows in the brown brick
      if (f === 3) {
        ventana('frente', 23.0, 24.6, y0 + 0.7, y1 - 0.2, 0.2, { vidrio: CLARO, marco: MARCO, ny: 2 });
      } else if (f === 2) {
        ventana('frente', 21.0, 22.6, y0 + 0.7, y1 - 0.2, 0.2, { vidrio: CLARO, marco: MARCO, ny: 2 });
      } else if (f === 1) {
        ventana('frente', 23.0, 24.6, y0 + 0.1, y1 - 0.1, 0.2, { vidrio: OSC, marco: MARCO, ny: 2 });
      } else {
        ventana('frente', b === 1 ? 21.0 : 22.8, b === 1 ? 22.6 : 24.4, y0 + 0.3, y1 - 0.2, 0.2, { vidrio: MED, marco: MARCO, ny: 2 });
      }
      // small windows right of the central grid
      if (f % 2 === 1) ventana('frente', 31.9, 34.2, y0 + 0.8, y1 - 0.25, 0.2, { vidrio: CLARO, marco: MARCO, nx: 2 });
      else ventana('frente', 31.9, 33.2, y0 + 0.8, y1 - 0.25, 0.2, { vidrio: OSC, marco: MARCO });
      // horizontal windows at the right end of the brown field
      const ini = (n % 3 === 1) ? 36.4 : 35.3;
      ventana('frente', ini, 37.9, y0 + 0.75, y1 - 0.2, 0.2, { vidrio: n % 2 ? CLARO : MED, marco: MARCO, nx: 2 });
      ventana('frente', 37.9, 40.4, y0 + 0.75, y1 - 0.2, 0.2, { vidrio: OSC, marco: MARCO, nx: 2 });
    }
  });

  // ---------- single-storey strips ----------
  [[13.4, 14.9], [25.9, 27.4]].forEach(([y0, y1], s) => {
    const tiras = [
      [1.5, 5.3, 3, 0.3], [5.5, 9.3, 3, 0.3], [12.7, 16.3, 3, 0.3], [16.5, 20.2, 3, 0.3],
      [21.3, 24.4, 2, 0.2], [25.3, 28.4, 2, 0.2], [28.6, 31.7, 2, 0.2],
      [32.2, 34.0, 1, 0.2], [35.3, 37.8, 2, 0.2], [37.9, 40.4, 2, 0.2],
      [46.1, 48.4, 2, 0.3], [48.6, 50.9, 2, 0.3]
    ];
    tiras.forEach(([a, c, nx, p], i) =>
      ventana('frente', a, c, y0 + 0.08, y1 - 0.08, p, { vidrio: tono(i * 3 + s), marco: MARCO, nx }));
  });

  // ---------- ground floor: low windows, no shopfronts ----------
  const bajos = [
    [1.6, 5.2], [5.6, 9.2], [12.8, 16.2], [16.6, 20.0], [21.2, 24.4],
    [25.3, 28.3], [28.7, 31.7], [32.6, 35.6], [36.4, 40.0], [46.3, 50.7]
  ];
  bajos.forEach(([a, c], i) =>
    ventana('frente', a, c, 0.8, 2.3, 0.3, { vidrio: i % 3 === 1 ? MED : OSC, marco: 0xa9aaa5, nx: 3 }));
  // service door in the grey shaft
  ventana('frente', 42.2, 43.8, 0.05, 2.25, 0.65, { vidrio: OSC, marco: 0x6d706f, nx: 2 });

  // ---------- floor levels for sides and back ----------
  const pisos = [];
  bloques.forEach((yb, b) => {
    for (let f = 0; f < 4; f++) pisos.push(yb + f * h);
    if (b < 2) pisos.push(yb + 10.0);
  });

  // sides: mostly blank tan brick with one column of small windows
  pisos.forEach((y, i) => {
    ventana('izq', 6.2, 7.8, y + 0.75, y + 2.1, X0, { vidrio: tono(i), marco: MARCO, nx: 2, saliente: 0.05 });
    ventana('der', 6.2, 7.8, y + 0.75, y + 2.1, X1, { vidrio: tono(i + 4), marco: MARCO, nx: 2, saliente: 0.05 });
  });
  for (const y of [2.6, 12.9, 15.1, 25.4, 27.6]) {
    pano('izq', 0.6, ZB, y, y + 0.12, X0 - 0.02, 'liso', 0x9c866c);
    pano('der', 0.6, ZB, y, y + 0.12, X1 + 0.02, 'liso', 0x9c866c);
  }

  // back: same rhythm, simplified
  pano('fondo', 20.4, 40.6, 3.0, 37.7, ZB + 0.02, 'ladrillo', BROWN);
  pisos.forEach((y, i) => {
    const cols = [[1.6, 9.2, 4], [12.7, 20.2, 4], [25.3, 31.7, 4], [46.0, 51.0, 3]];
    cols.forEach(([a, c, nx], j) =>
      ventana('fondo', a, c, y + 0.35, y + 2.25, ZB + 0.02, { vidrio: tono(i * 2 + j * 3), marco: MARCO, nx }));
    ventana('fondo', 22.0, 23.6, y + 0.75, y + 2.1, ZB + 0.02, { vidrio: MED, marco: MARCO });
    ventana('fondo', 35.3, 39.8, y + 0.75, y + 2.1, ZB + 0.02, { vidrio: tono(i + 2), marco: MARCO, nx: 3 });
  });
  for (const [a, c] of [[2, 9], [13, 20], [25.5, 31.5], [46.2, 50.8]])
    ventana('fondo', a, c, 0.8, 2.3, ZB, { vidrio: OSC, marco: 0xa9aaa5, nx: 4 });

  // ---------- roof ----------
  techo(0.4, 41.2, 0.6, 13.9, ROOF + 0.02, 'concreto', 0x8f8d86);
  techo(44.8, 53.3, 0.6, 13.9, ROOF + 0.02, 'concreto', 0x8f8d86);
  // parapets
  caja(X0, 0.4, ROOF - 0.1, TOP, 0.5, ZB, 'ladrillo', TAN2);
  caja(53.3, X1, ROOF - 0.1, TOP, 0.5, ZB, 'ladrillo', TAN2);
  caja(0.3, 53.4, ROOF - 0.1, TOP - 0.02, 13.9, ZB - 0.01, 'ladrillo', TAN2);
  // thin coping along the front
  caja(X0, 41.2, TOP, TOP + 0.08, 0, 0.62, 'concreto', 0xc9b79d);
  caja(44.8, X1, TOP, TOP + 0.08, 0, 0.62, 'concreto', 0xc9b79d);
  // lift and stair core, set back out of sight from the street
  caja(39.5, 46.0, ROOF - 0.1, 41.2, 7.0, 12.2, 'concreto', GRIS);
  caja(39.3, 46.2, 41.2, 41.4, 6.8, 12.4, 'concreto', 0xa3a096);
  ventana('frente', 42.2, 43.2, 39.05, 40.95, 7.0, { vidrio: OSC, marco: 0x6d706f });
  // small rooftop plant
  caja(14.0, 17.0, ROOF - 0.1, 39.9, 8.0, 11.0, 'concreto', 0xa3a096);
  caja(26.0, 28.4, ROOF - 0.1, 39.7, 8.5, 10.5, 'metal', 0x9a9d9d);
}
