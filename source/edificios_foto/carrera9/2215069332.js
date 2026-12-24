export const medidas = { ancho: 27.6, fondo: 35.0, alto: 24.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const N = 8, H = 2.6, R = N * H + 0.2, T = 21.75;
  const CREMA = 0xbdb298, BEIGE = 0x9f9070, LAD = 0xb06a4c, GRIS = 0x868a8d;
  const OSC = 0x6f7375, VID = 0x5f7482, BLANCO = 0xd9dad6, ROOF = 0x77756f, REM = 0xa39a86;

  // ---------- main volumes ----------
  caja(8.95, 26.5, 0, R, 1.85, 16, 'concreto', CREMA);
  caja(13.6, 19.9, 0, R, 0.65, 1.85, 'concreto', CREMA);
  caja(17.1, 26.5, 0, R, 16, 34.65, 'concreto', CREMA);
  caja(10, 17.1, 0, R, 24.8, 34.65, 'concreto', CREMA);
  caja(1.65, 10, 0, R, 18.35, 34.65, 'concreto', CREMA);
  caja(0.05, 1.65, 0, R, 20.65, 31.5, 'concreto', CREMA);

  // oblique blank wall at the front right corner
  cuad([19.9, 0, 0.65], [26.5, 0, 1.83], [26.5, T, 1.83], [19.9, T, 0.65], 'concreto', BEIGE);
  cuad([19.9, R, 0.65], [26.5, R, 1.83], [26.5, R, 1.86], [19.9, R, 1.86], 'liso', ROOF);

  // ---------- roof surfaces ----------
  techo(8.95, 26.5, 1.85, 16, R + 0.02, 'concreto', ROOF);
  techo(13.6, 19.9, 0.65, 1.85, R + 0.02, 'concreto', ROOF);
  techo(17.1, 26.5, 16, 34.65, R + 0.02, 'concreto', ROOF);
  techo(10, 17.1, 24.8, 34.65, R + 0.02, 'concreto', ROOF);
  techo(1.65, 10, 18.35, 34.65, R + 0.02, 'concreto', ROOF);
  techo(0.05, 1.65, 20.65, 31.5, R + 0.02, 'concreto', ROOF);

  // ---------- parapets with coping ----------
  const g = 0.2;
  const parX = (x0, x1, z) => {
    caja(x0, x1, R, T - 0.1, z, z + g, 'concreto', CREMA);
    caja(x0, x1, T - 0.1, T, z, z + g, 'concreto', REM);
  };
  const parZ = (x, z0, z1) => {
    caja(x, x + g, R, T - 0.1, z0, z1, 'concreto', CREMA);
    caja(x, x + g, T - 0.1, T, z0, z1, 'concreto', REM);
  };
  parX(8.95, 13.6, 1.85);
  parX(13.6, 19.9, 0.65);
  parZ(13.6, 0.85, 2.05);
  parZ(26.3, 1.85, 34.65);
  parX(1.65, 26.3, 34.45);
  parZ(8.95, 2.05, 16);
  parX(9.15, 17.1, 15.8);
  parZ(17.1, 15.8, 25);
  parX(10, 17.1, 24.8);
  parZ(9.8, 18.35, 25);
  parX(1.65, 9.8, 18.35);
  parZ(1.65, 18.55, 20.65);
  parX(0.05, 1.85, 20.65);
  parZ(0.05, 20.85, 31.5);
  parX(0.05, 1.85, 31.3);
  parZ(1.65, 31.5, 34.45);

  // ---------- rooftop stair / lift rooms and tank ----------
  caja(19, 23.6, R, 23.9, 14.5, 19.5, 'concreto', BEIGE);
  caja(18.85, 23.75, 23.9, 24.1, 14.35, 19.65, 'concreto', REM);
  pano('izq', 16.2, 17.1, R + 0.05, R + 2.1, 18.98, 'metal', OSC);
  ventana('der', 16, 18, 22.3, 23.3, 23.6, { vidrio: VID, marco: BLANCO, nx: 2 });
  caja(4, 7.5, R, 23.3, 26, 30, 'concreto', BEIGE);
  caja(3.9, 7.6, 23.3, 23.45, 25.9, 30.1, 'concreto', REM);

  // ---------- front: grey window strips and brick pier ----------
  pano('frente', 10.5, 13.6, 0, T, 1.83, 'liso', GRIS);
  pano('frente', 14.9, 18.5, 0, T, 0.63, 'liso', GRIS);
  caja(13.5, 14.9, 0, T, 0.63, 0.85, 'ladrillo', LAD);
  pano('izq', 0.65, 1.85, 0, T, 13.48, 'ladrillo', LAD);

  // ---------- right side: brick / grey / brick / bay / cream ----------
  pano('der', 1.85, 4.8, 0, T, 26.53, 'ladrillo', LAD);
  caja(26.5, 26.64, 0, T, 1.9, 4.8, 'ladrillo', LAD);
  pano('der', 4.8, 9.6, 0, T, 26.52, 'liso', GRIS);
  caja(26.5, 26.64, 0, T, 9.6, 12.9, 'ladrillo', LAD);
  caja(26.5, 26.71, 0, T + 0.1, 12.9, 18.4, 'concreto', CREMA);
  const tiras = [[19.2, 21.7], [24.4, 26.8], [30.6, 32.9]];
  for (const [a, b] of tiras) pano('der', a, b, 0, T - 0.5, 26.52, 'liso', GRIS);

  // ---------- back, left and rear wing strips ----------
  const atras = [[3, 6], [7.6, 10.2], [12, 15], [17, 19.6], [21.6, 24.8]];
  for (const [a, b] of atras) pano('fondo', a, b, 0, T - 0.5, 34.67, 'liso', GRIS);
  pano('fondo', 10.4, 11.8, 0, T, 34.68, 'ladrillo', LAD);
  pano('fondo', 15.2, 16.8, 0, T, 34.68, 'ladrillo', LAD);
  pano('frente', 2.3, 5, 0, T - 0.5, 18.33, 'liso', GRIS);
  pano('frente', 5, 6.2, 0, T, 18.32, 'ladrillo', LAD);
  pano('frente', 6.2, 9.2, 0, T - 0.5, 18.33, 'liso', GRIS);
  pano('izq', 21.6, 24.6, 0, T - 0.5, 0.03, 'liso', GRIS);
  pano('izq', 24.6, 27, 0, T, 0.02, 'ladrillo', LAD);
  pano('izq', 27, 30, 0, T - 0.5, 0.03, 'liso', GRIS);

  // ---------- storeys ----------
  for (let j = 0; j < N; j++) {
    const b = j * H, y0 = b + 0.95, y1 = b + 2.4;
    const w = { vidrio: VID, marco: BLANCO, nx: 3, grosor: 0.06 };
    const w2 = { vidrio: VID, marco: BLANCO, nx: 2, grosor: 0.06 };
    const wo = { vidrio: 0x4b5c68, marco: OSC, nx: 3, grosor: 0.08 };

    // front
    ventana('frente', 10.7, 13.4, y0, y1, 1.83, w);
    ventana('frente', 15.05, 16.95, y0, y1, 0.63, w2);
    ventana('frente', 17.1, 18.35, y0, y1, 0.63, w2);
    // light floor bands between the panels
    pano('frente', 10.5, 13.5, b + 2.5, b + 2.6, 1.81, 'liso', REM);
    pano('frente', 14.9, 18.5, b + 2.5, b + 2.6, 0.61, 'liso', REM);

    // right side
    ventana('der', 5.0, 7.7, y0, y1, 26.52, w);
    ventana('der', 7.9, 9.4, y0, y1, 26.52, w2);
    pano('der', 4.8, 9.6, b + 2.5, b + 2.6, 26.54, 'liso', REM);
    ventana('der', 13.2, 16.4, b + 0.75, y1, 26.71, wo);
    ventana('der', 16.6, 18.1, b + 0.75, y1, 26.71, { vidrio: VID, marco: BLANCO, grosor: 0.06 });
    pano('der', 13.2, 18.1, b + 0.3, b + 0.7, 26.725, 'liso', GRIS);
    for (const [a, c] of tiras) {
      ventana('der', a + 0.15, c - 0.15, y0, y1, 26.52, w2);
    }
    pano('der', 18.4, 34.65, b + 2.53, b + 2.58, 26.53, 'liso', REM);

    // back
    for (const [a, c] of atras) {
      ventana('fondo', a + 0.15, c - 0.15, y0, y1, 34.67, w2);
    }
    // left wing
    ventana('frente', 2.5, 4.8, y0, y1, 18.33, w2);
    ventana('frente', 6.4, 9.0, y0, y1, 18.33, w2);
    if (j > 0) ventana('izq', 21.8, 24.4, y0, y1, 0.03 + 0.02, w2);
    ventana('izq', 27.2, 29.8, y0, y1, 0.05, w2);
    // left side of the front block, mostly blank
    if (j > 0) ventana('izq', 8.2, 9.8, y0 + 0.2, y1, 8.95, w2);
    // courtyard
    ventana('izq', 19.5, 21.8, y0, y1, 17.1, w2);
    ventana('frente', 12.2, 14.8, y0, y1, 24.8, w2);
  }

  // ---------- entrance on the left side of the front block ----------
  ventana('izq', 7.9, 10.1, 0.05, 2.35, 8.95, { vidrio: 0x3f4d56, marco: OSC, nx: 2, grosor: 0.09 });

  // ---------- plinth ----------
  pano('frente', 8.95, 10.5, 0, 0.45, 1.82, 'concreto', OSC);
  pano('frente', 18.5, 19.9, 0, 0.45, 0.62, 'concreto', OSC);
  pano('der', 18.4, 34.65, 0, 0.45, 26.54, 'concreto', OSC);
}
