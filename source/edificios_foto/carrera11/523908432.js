export const medidas = { ancho: 16.8, fondo: 15.7, alto: 16.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x74777d, GRISCL = 0x858990, JUNTA = 0x5c5f65;
  const OSC = 0x34363b, OSC2 = 0x292b2f, ROJO = 0xc8262b;
  const VID = 0x78868f, VOSC = 0x2c343a, MARCO = 0x24262a;

  // ---------- Main volumes ----------
  caja(4.7, 14.9, 0, 3.4, 1.1, 12.7, 'liso', OSC);          // recessed ground floor
  caja(14.9, 15.5, 0, 3.4, 4.0, 12.7, 'liso', OSC);
  caja(0.35, 3.6, 0, 10, 1.6, 12.7, 'liso', GRIS);          // recessed left wing
  caja(3.6, 4.7, 0, 12, 0.3, 12.7, 'liso', GRISCL);         // tall grey pillar
  caja(4.7, 6.1, 0, 12, 0.7, 12.7, 'liso', GRIS);           // poster strip
  caja(6.1, 15.5, 3.2, 12, 0.45, 12.7, 'liso', OSC);        // large framed box
  caja(15.5, 16.7, 0, 11, 4.0, 12.7, 'liso', OSC);          // dark volume on the right
  caja(0.35, 9.4, 0, 10.5, 12.7, 15.6, 'liso', GRIS);       // rear volume
  caja(3.6, 7.4, 12, 16.5, 0.9, 7.5, 'liso', GRISCL);       // tower
  caja(7.4, 14.6, 12, 14, 2.0, 11.5, 'liso', GRIS);         // set-back top storey

  // ---------- Dark frame of the main facade ----------
  caja(6.1, 6.9, 0, 12, 0.2, 1.1, 'liso', OSC);
  caja(14.9, 15.5, 3.2, 12, 0.2, 0.45, 'liso', OSC);
  caja(6.9, 14.9, 10.9, 12, 0.2, 0.45, 'liso', OSC);
  caja(6.9, 14.9, 3.2, 3.6, 0.2, 0.45, 'liso', OSC);
  cuad([6.9,3.2,0.2],[15.5,3.2,0.2],[15.5,3.2,1.1],[6.9,3.2,1.1],'liso',0x3c3e42);
  cuad([14.9,3.2,1.1],[15.5,3.2,1.1],[15.5,3.2,4],[14.9,3.2,4],'liso',0x3c3e42);
  for (let i = 1; i < 9; i++) {
    const x = 6.1 + i * 9.4 / 9;
    pano('frente', x - 0.012, x + 0.012, 10.95, 11.95, 0.19, 'liso', OSC2);
  }

  // ---------- Large glazed front ----------
  ventana('frente', 6.9, 14.9, 3.6, 6.25, 0.45, {vidrio: VOSC, marco: MARCO, nx: 7, ny: 2, grosor: 0.06});
  ventana('frente', 6.9, 14.9, 6.85, 10.9, 0.45, {vidrio: VID, marco: MARCO, nx: 7, ny: 1, grosor: 0.06});
  caja(6.9, 14.9, 6.2, 6.9, 0.36, 0.45, 'liso', OSC2);
  aviso('frente', 8, 13.2, 6.32, 6.78, 0.34, 'MUEBLES Y DECORACIÓN', {fondo: OSC2, tinta: 0xf2f4f6});

  // ---------- Raised KARE letters ----------
  const stem = [[0,0],[0.28,0],[0.28,1],[0,1]];
  const letras = [
    [stem, [[0.25,0.3],[0.48,0.38],[1,1],[0.68,1]], [[0.4,0.55],[0.68,0],[1,0],[0.62,0.68]]],
    [[[0,0],[0.28,0],[0.62,1],[0.36,1]], [[0.72,0],[1,0],[0.64,1],[0.38,1]], [[0.22,0.18],[0.78,0.18],[0.7,0.38],[0.3,0.38]]],
    [stem, [[0.28,0.8],[0.8,0.8],[0.92,1],[0.28,1]], [[0.72,0.48],[1,0.55],[1,0.9],[0.72,1]],
      [[0.28,0.36],[0.88,0.36],[1,0.56],[0.28,0.56]], [[0.42,0.4],[0.7,0],[1,0],[0.74,0.4]]],
    [stem, [[0.28,0],[1,0],[1,0.22],[0.28,0.22]], [[0.28,0.39],[0.9,0.39],[0.9,0.61],[0.28,0.61]], [[0.28,0.78],[1,0.78],[1,1],[0.28,1]]]
  ];
  const kare = (map) => {
    letras.forEach((trazos, n) => {
      trazos.forEach((q) => {
        const f = q.map((c) => map(n, c[0], c[1], 1));
        const b = q.map((c) => map(n, c[0], c[1], 0));
        cuad(f[0], f[1], f[2], f[3], 'liso', ROJO);
        for (let k = 0; k < 4; k++) {
          const m = (k + 1) % 4;
          cuad(b[k], b[m], f[m], f[k], 'liso', 0x8e1a1f);
        }
      });
    });
  };
  kare((n, u, v, d) => [8 + n * 1.32 + u * 1.2, 7.25 + v * 1.1, 0.45 - d * 0.2]);

  // ---------- Grey right-hand wall with vertical KARE ----------
  pano('der', 0.2, 4.0, 3.2, 12, 15.52, 'liso', GRIS);
  pano('der', 4.0, 12.7, 11, 12, 15.52, 'liso', GRIS);
  for (let i = 1; i < 6; i++) {
    const z = 0.2 + i * 3.8 / 6;
    pano('der', z - 0.012, z + 0.012, 3.2, 12, 15.53, 'liso', JUNTA);
  }
  [5.4, 7.6, 9.8].forEach((y) => pano('der', 0.2, 4.0, y - 0.012, y + 0.012, 15.53, 'liso', JUNTA));
  kare((n, u, v, d) => [15.52 + d * 0.14, 4.3 + n * 1.7 + u * 1.4, 2.8 - v * 1.35]);

  // ---------- Ground floor: main shopfront ----------
  caja(6.9, 14.95, 0, 0.18, 1.0, 1.1, 'concreto', 0x6d6d6b);
  pano('frente', 7.0, 10.2, 0.25, 3.0, 1.07, 'liso', 0xdf9fa9);
  // pink graphics
  [[7.4,0.5,0.55,0.8,0xb9283c],[8.15,1.5,0.6,0.35,0xc62740],[8.95,0.45,0.5,1.0,0xf0d3d6],[9.55,0.4,0.4,1.35,0xa62d55],[7.5,2.0,0.45,0.25,0xcb3049]].forEach((g) =>
    pano('frente', g[0], g[0] + g[2], g[1], g[1] + g[3], 1.055, 'liso', g[4]));
  caja(10.2, 10.3, 0, 3.2, 0.98, 1.1, 'metal', MARCO);
  ventana('frente', 10.3, 11.3, 0.18, 3.1, 1.1, {vidrio: VOSC, marco: MARCO});
  ventana('frente', 11.3, 12.6, 0.05, 2.45, 1.1, {vidrio: 0x3a4349, marco: 0x55585c, nx: 2});
  ventana('frente', 11.3, 12.6, 2.45, 3.1, 1.1, {vidrio: VOSC, marco: MARCO});
  caja(11.86, 11.9, 0.95, 1.6, 0.98, 1.1, 'metal', 0xb9bcc0);
  caja(12.0, 12.04, 0.95, 1.6, 0.98, 1.1, 'metal', 0xb9bcc0);
  pano('frente', 12.7, 14.0, 0.25, 3.0, 1.07, 'liso', 0xbd2530);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) {
    const x = 12.83 + i * 0.3 + (j % 2) * 0.1, y = 0.95 + j * 0.33;
    pano('frente', x, x + 0.08, y, y + 0.08, 1.055, 'liso', 0xf3dfdf);
  }
  pano('frente', 12.95, 13.75, 0.3, 0.75, 1.05, 'liso', 0xe9e4e2);
  ventana('frente', 14.05, 14.9, 0.18, 3.1, 1.1, {vidrio: VOSC, marco: MARCO});
  ventana('der', 1.15, 3.95, 0.18, 3.1, 14.9, {vidrio: VOSC, marco: MARCO, nx: 3});

  // ---------- Poster strip and pillar ----------
  pano('frente', 4.8, 6.02, 0.3, 3.2, 0.67, 'liso', 0xd5d9dc);
  pano('frente', 4.95, 5.75, 0.55, 1.15, 0.655, 'liso', 0x4b5562);
  pano('frente', 5.15, 5.45, 1.15, 2.0, 0.655, 'liso', 0x8b969f);
  pano('frente', 4.8, 6.02, 3.7, 6.7, 0.67, 'liso', 0xc9c3b8);
  pano('frente', 4.95, 5.85, 4.8, 5.7, 0.655, 'liso', 0xb7653c);
  pano('frente', 5.0, 5.65, 4.0, 4.55, 0.655, 'liso', 0x55504c);
  pano('frente', 5.2, 5.9, 5.9, 6.4, 0.655, 'liso', 0x8c9da3);
  ventana('frente', 4.8, 6.02, 7.1, 11.4, 0.7, {vidrio: VID, marco: MARCO, ny: 2});
  [3.4, 6.4, 9.4].forEach((y) => pano('frente', 3.6, 4.7, y - 0.012, y + 0.012, 0.29, 'liso', JUNTA));

  // ---------- Recessed left wing ----------
  ventana('frente', 0.55, 3.5, 0.3, 3.0, 1.6, {vidrio: 0x39424a, marco: MARCO, nx: 2});
  ventana('frente', 0.55, 3.5, 3.6, 6.1, 1.6, {vidrio: VOSC, marco: MARCO, nx: 3});
  ventana('frente', 0.55, 3.5, 6.8, 9.3, 1.6, {vidrio: VID, marco: MARCO, nx: 3});
  caja(0.35, 3.6, 3.1, 3.5, 1.45, 1.6, 'liso', GRISCL);
  caja(0.35, 3.6, 6.2, 6.7, 1.45, 1.6, 'liso', GRISCL);
  caja(0.35, 3.6, 9.4, 10.1, 1.45, 1.6, 'liso', GRISCL);
  baranda('frente', 0.4, 3.6, 10.1, 1.53, {alto: 0.9, color: 0x55585c, cada: 0.4});

  // ---------- Dark right volume: windows by storey ----------
  caja(16.7, 16.76, 10.75, 11, 4.0, 12.7, 'metal', OSC2);
  ventana('der', 4.9, 11.9, 7.5, 10.2, 16.7, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('der', 4.9, 11.9, 4.6, 7.2, 16.7, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('der', 4.9, 11.9, 1.7, 4.2, 16.7, {vidrio: VOSC, marco: MARCO, nx: 5, ny: 2});
  pano('der', 4.0, 12.7, 0, 0.3, 16.71, 'concreto', 0x5d5d5c);
  pano('frente', 16.08, 16.1, 0.2, 10.9, 3.99, 'liso', OSC2);

  // ---------- Tower panels and coping ----------
  [13.5, 15].forEach((y) => {
    pano('frente', 3.6, 7.4, y - 0.012, y + 0.012, 0.89, 'liso', JUNTA);
    pano('der', 0.9, 7.5, y - 0.012, y + 0.012, 7.41, 'liso', JUNTA);
    pano('izq', 0.9, 7.5, y - 0.012, y + 0.012, 3.59, 'liso', JUNTA);
  });
  [4.87, 6.13].forEach((x) => pano('frente', x - 0.012, x + 0.012, 12, 16.4, 0.89, 'liso', JUNTA));
  for (let i = 1; i < 5; i++) {
    const z = 0.9 + i * 1.32;
    pano('der', z - 0.012, z + 0.012, 12, 16.4, 7.41, 'liso', JUNTA);
    pano('izq', z - 0.012, z + 0.012, 12, 16.4, 3.59, 'liso', JUNTA);
  }
  caja(3.56, 7.44, 16.42, 16.55, 0.86, 7.54, 'metal', 0x64676c);
  caja(6.6, 6.65, 16.55, 16.8, 6.8, 6.85, 'metal', 0x8b8e92);

  // ---------- Set-back top storey, terrace and roof ----------
  ventana('frente', 7.8, 9.1, 12.5, 13.5, 2.0, {vidrio: VOSC, marco: MARCO});
  ventana('frente', 9.5, 11.7, 12.2, 13.5, 2.0, {vidrio: VOSC, marco: MARCO, nx: 2});
  caja(7.4, 14.75, 14, 14.14, 1.85, 11.6, 'metal', 0x606369);
  [12.5, 13.5].forEach((x) => pano('frente', x - 0.012, x + 0.012, 12, 14, 1.99, 'liso', JUNTA));
  ventana('der', 5.0, 10.8, 12.3, 13.4, 14.6, {vidrio: VOSC, marco: MARCO, nx: 4});
  techo(6.15, 15.45, 0.5, 1.85, 12.01, 'concreto', 0x77787a);
  techo(15.55, 16.65, 4.1, 12.6, 11.01, 'concreto', 0x77787a);
  techo(3.75, 7.25, 1.05, 7.35, 16.56, 'concreto', 0x77787a);
  techo(0.5, 9.25, 12.85, 15.45, 10.51, 'concreto', 0x77787a);
  baranda('frente', 7.45, 15.45, 12, 0.35, {alto: 0.8, color: 0x8a8d91, cada: 1.0});
  baranda('der', 0.35, 4.0, 12, 15.42, {alto: 0.8, color: 0x8a8d91, cada: 1.0});
  baranda('der', 4.1, 12.6, 11, 16.6, {alto: 0.9, color: 0x8a8d91, cada: 0.6});
  // light sloping canopy above the side terrace
  cuad([14.6,13.95,4.6],[16.6,12.9,4.6],[16.6,12.9,11.4],[14.6,13.95,11.4],'metal',0x9a9fa4);
  [4.7, 8.0, 11.3].forEach((z) => caja(16.5, 16.58, 11, 12.95, z - 0.04, z + 0.04, 'metal', 0x606369));
  caja(16.5, 16.6, 12.82, 12.92, 4.6, 11.4, 'metal', 0x606369);
  // rooftop equipment
  caja(9, 10.8, 14.14, 14.9, 7, 8.6, 'metal', 0x94979a);
  caja(11.8, 12.8, 14.14, 14.7, 7.5, 8.6, 'metal', 0x85888c);
  // floodlights over the facade
  [7.6, 10.3, 13].forEach((x) => {
    caja(x, x + 0.06, 11.94, 12.06, -0.25, 0.25, 'metal', OSC2);
    caja(x - 0.12, x + 0.18, 11.9, 12.04, -0.4, -0.22, 'metal', OSC2);
  });

  // ---------- Left party wall and rear (inferred) ----------
  for (let i = 1; i < 7; i++) {
    const z = 1.6 + i * 2;
    pano('izq', z - 0.012, z + 0.012, 0, 9.95, 0.34, 'liso', JUNTA);
  }
  [3.3, 6.6].forEach((y) => pano('izq', 1.6, 15.6, y - 0.015, y + 0.015, 0.33, 'liso', JUNTA));
  rejilla(0.9, 8.9, 3.6, 10, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 15.6, {vidrio: VOSC, marco: MARCO, nx: 2});
  }, {margenX: 0.45, margenY: 0.7});
  caja(1.2, 2.3, 0, 2.2, 15.6, 15.65, 'metal', 0x4a4d52);
  ventana('fondo', 10.3, 12.7, 4.3, 6.2, 12.7, {vidrio: VOSC, marco: MARCO, nx: 2});
  ventana('fondo', 13.3, 15.7, 4.3, 6.2, 12.7, {vidrio: VOSC, marco: MARCO, nx: 2});
  ventana('fondo', 10.3, 12.7, 7.7, 9.6, 12.7, {vidrio: VOSC, marco: MARCO, nx: 2});
  ventana('fondo', 13.3, 15.7, 7.7, 9.6, 12.7, {vidrio: VOSC, marco: MARCO, nx: 2});
}
