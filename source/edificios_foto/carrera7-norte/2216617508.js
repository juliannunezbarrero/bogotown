export const medidas = { ancho: 19, fondo: 6.2, alto: 10.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e5df, SOMBRA = 0xcfd2d3, PIEDRA = 0x5d5a52, GRIS = 0x74777a;
  const TEJA = 0x8d6a50, TEJA2 = 0x775540, OCRE = 0xa58a68, ZOCALO = 0x9aa6b0;
  const VID = 0x39444e, MARCO = 0xd9dbda, OSC = 0x4a4541;
  const X0 = 0.1, X1 = 18.9, XM = 12.2, F = 0.9, B = 6.1;

  // Stone base / terrace on the slope
  caja(X0, X1, 0, 2.45, 0.05, B, 'concreto', PIEDRA);
  caja(X0, 8.0, 2.45, 2.57, 0.02, 0.3, 'concreto', 0x85817a);
  caja(10.8, X1, 2.45, 2.57, 0.02, 0.3, 'concreto', 0x85817a);

  // Main volumes: taller left body, lower right body
  caja(X0, XM, 2.45, 8.75, F, B, 'liso', BLANCO);
  caja(XM, X1, 2.45, 7.1, F, B, 'liso', BLANCO);
  caja(X0, X1, 2.45, 2.95, F - 0.04, F + 0.05, 'liso', ZOCALO);

  // Central entrance stair
  for (let i = 0; i < 16; i++) {
    const z = -1.5 + i * 0.12;
    caja(8.25, 10.55, 0, (i + 1) * 0.2, z, i === 15 ? F : z + 0.12, 'concreto', i % 2 ? 0x77756f : 0x6c6a65);
  }
  for (const x of [8.0, 10.55]) {
    for (let k = 0; k < 6; k++) {
      const z = -1.5 + k * 0.4;
      caja(x, x + 0.25, 0, 0.65 + k * 0.6, z, z + 0.4, 'concreto', 0x8b8982);
    }
  }

  // Entrance door with glazed side panel and canopy
  caja(8.05, 10.05, 3.2, 5.9, F - 0.06, F + 0.02, 'liso', 0xb9c0c3);
  pano('frente', 8.2, 9.1, 3.22, 5.6, F - 0.07, 'liso', 0x6d7b83);
  ventana('frente', 9.15, 9.95, 3.3, 5.75, F - 0.06, {vidrio: VID, marco: MARCO, ny: 3});
  ventana('frente', 8.3, 9.0, 4.4, 5.5, F - 0.07, {vidrio: VID, marco: MARCO, nx: 2});
  caja(7.9, 10.2, 5.95, 6.07, F - 0.55, F, 'concreto', SOMBRA);

  // Main-floor windows
  const vent = (a0, a1, y0, y1, nx, ny) => {
    ventana('frente', a0, a1, y0, y1, F, {vidrio: VID, marco: MARCO, nx, ny});
    caja(a0 - 0.1, a1 + 0.1, y0 - 0.12, y0, F - 0.1, F, 'concreto', SOMBRA);
  };
  vent(0.6, 1.8, 4.3, 5.8, 2, 2);
  vent(2.9, 4.4, 4.3, 5.8, 3, 2);
  vent(5.4, 6.5, 4.3, 5.8, 2, 2);
  vent(12.9, 14.95, 4.35, 5.8, 3, 2);

  // Upper-floor windows, left body
  vent(0.6, 1.8, 7.15, 8.35, 2, 1);
  vent(2.9, 4.4, 7.15, 8.35, 3, 1);
  vent(5.3, 6.2, 7.15, 8.35, 2, 1);
  vent(7.95, 9.55, 7.15, 8.35, 3, 2);

  // Facade trims and downpipe
  caja(X0, XM, 6.55, 6.65, F - 0.04, F, 'liso', SOMBRA);
  caja(12.08, 12.2, 2.5, 8.7, F - 0.1, F, 'metal', 0xb9a77c);

  // Low grey roof over left body
  caja(X0, XM, 8.7, 8.84, 0.5, F + 0.05, 'liso', 0x8d9091);
  inclinado(X0, XM, 8.84, 0.5, 9.4, 3.4, 'liso', GRIS);
  cuad([X0, 8.75, B], [XM, 8.75, B], [XM, 9.4, 3.4], [X0, 9.4, 3.4], 'liso', GRIS);
  for (const x of [X0, XM]) {
    cuad([x, 8.75, F], [x, 8.75, B], [x, 9.38, 3.45], [x, 9.38, 3.35], 'liso', BLANCO);
  }

  // Grey attic volume
  caja(5.2, 9.5, 8.7, 10.75, 2.2, 5.0, 'liso', 0x6f7376);
  caja(5.05, 9.65, 10.75, 10.9, 2.0, 5.2, 'concreto', 0x8c8e8d);
  ventana('frente', 5.6, 7.1, 9.5, 10.45, 2.2, {vidrio: VID, marco: 0x9a9fa1, nx: 3});
  ventana('frente', 7.6, 9.1, 9.5, 10.45, 2.2, {vidrio: VID, marco: 0x9a9fa1, nx: 3});
  ventana('fondo', 6.4, 8.3, 9.5, 10.4, 5.0, {vidrio: VID, marco: 0x9a9fa1, nx: 3});

  // Right body: flat terrace, parapet and set-back room
  techo(XM, X1, F, B, 7.11, 'concreto', 0x9c9a93);
  caja(XM, X1, 7.1, 7.4, F, F + 0.15, 'liso', BLANCO);
  caja(X1 - 0.15, X1, 7.1, 7.4, F, B, 'liso', BLANCO);
  caja(XM, X1, 7.1, 7.4, B - 0.15, B, 'liso', BLANCO);
  caja(XM, X1, 7.0, 7.1, F - 0.08, F, 'liso', ZOCALO);
  caja(XM, 17.2, 7.1, 8.4, 2.4, 5.2, 'liso', OCRE);
  ventana('frente', 12.7, 14.2, 7.5, 8.25, 2.4, {vidrio: VID, marco: OSC, nx: 3});
  pano('frente', 14.6, 15.4, 7.12, 8.3, 2.38, 'liso', OSC);
  ventana('frente', 15.8, 16.9, 7.5, 8.25, 2.4, {vidrio: VID, marco: OSC, nx: 2});

  // Clay-tile roof on posts
  for (const x of [12.25, 13.85, 15.45, 17.0]) {
    caja(x, x + 0.14, 7.35, 8.02, F + 0.02, F + 0.14, 'liso', 0x6b4f3a);
  }
  caja(XM, 17.3, 7.96, 8.08, F, F + 0.16, 'liso', 0x6b4f3a);
  cuad([XM, 8.03, 0.65], [17.45, 8.03, 0.65], [17.45, 9.0, 3.8], [XM, 9.0, 3.8], 'liso', TEJA);
  cuad([XM, 8.3, 5.65], [17.45, 8.3, 5.65], [17.45, 9.0, 3.8], [XM, 9.0, 3.8], 'liso', TEJA);
  for (let i = 0; i < 17; i++) {
    const x = XM + 0.08 + i * 0.31;
    cuad([x, 8.06, 0.65], [x + 0.13, 8.06, 0.65], [x + 0.13, 9.03, 3.8], [x, 9.03, 3.8], 'liso', TEJA2);
    cuad([x, 8.33, 5.65], [x + 0.13, 8.33, 5.65], [x + 0.13, 9.03, 3.8], [x, 9.03, 3.8], 'liso', TEJA2);
  }
  caja(XM, 17.45, 8.96, 9.08, 3.7, 3.9, 'liso', TEJA2);
  cuad([17.2, 8.4, 2.4], [17.2, 8.4, 5.2], [17.2, 8.97, 3.85], [17.2, 8.97, 3.75], 'liso', OCRE);

  // Side elevations: mostly blank, small openings
  ventana('izq', 2.4, 3.7, 4.4, 5.7, X0, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('izq', 2.4, 3.7, 7.15, 8.3, X0, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 3.2, 4.2, 4.6, 5.7, X1, {vidrio: VID, marco: MARCO, nx: 2});

  // Rear elevation
  for (const x of [1.2, 4.3, 7.4, 10.0]) {
    ventana('fondo', x, x + 1.4, 4.3, 5.7, B, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', x, x + 1.4, 7.1, 8.3, B, {vidrio: VID, marco: MARCO, nx: 2});
  }
  ventana('fondo', 13.2, 14.8, 4.3, 5.7, B, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 16.2, 17.6, 4.3, 5.7, B, {vidrio: VID, marco: MARCO, nx: 2});
}
