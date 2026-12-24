export const medidas = { ancho: 8.9, fondo: 23.6, alto: 11.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8b8d96, GRIS2 = 0x6f727b, CLARO = 0xb9bbbd, OSC = 0x4b4e54;
  const NEGRO = 0x1d1f22, OLIVA = 0x98a045, PALIDO = 0xb4bb8c, METAL = 0xaeb6bc;
  const REJA = 0xb4b7bd, AMAR = 0xe0ae1c, TEAL = 0x26383f;
  const F = 4.5;   // glazed facade, set back behind the fenced forecourt
  const M = 13;    // end of the front volume
  const X0 = 0.3, X1 = 8.9;

  // ---------- FRONT VOLUME ----------
  // ground floor: rear block, side walls, open garage bay
  caja(X0, X1, 0, 3.1, 7.6, M, 'concreto', 0x85878b);
  caja(X0, 0.6, 0, 3.1, F + 0.7, 7.6, 'concreto', GRIS);
  caja(8.6, X1, 0, 3.1, F + 0.7, 7.6, 'concreto', GRIS);
  // upper showroom
  caja(X0, X1, 3.1, 7.7, F + 0.3, M, 'liso', GRIS);

  // full-height pillars and frame of the facade
  caja(X0, 1.15, 0, 7.7, F, F + 0.7, 'liso', GRIS);
  caja(8.15, X1, 0, 7.7, F, F + 0.7, 'liso', GRIS);
  caja(1.15, 8.15, 7.3, 7.7, F, F + 0.3, 'liso', GRIS2);
  caja(1.15, 8.15, 2.95, 3.65, F + 0.05, F + 0.3, 'liso', CLARO);
  // panel joints
  for (const y of [1.3, 2.6, 3.9, 5.2, 6.5]) {
    pano('frente', X0, 1.15, y, y + 0.035, F - 0.01, 'liso', 0xb5b7bd);
    pano('frente', 8.15, X1, y, y + 0.035, F - 0.01, 'liso', 0xb5b7bd);
    pano('izq', F, F + 0.7, y, y + 0.035, X0 - 0.01, 'liso', 0xb5b7bd);
  }
  for (let i = 1; i < 8; i++) {
    const x = 1.15 + i * 7 / 8;
    pano('frente', x - 0.015, x + 0.015, 2.95, 3.65, F + 0.04, 'liso', 0x85888c);
  }

  // large glazing: four tall panes, olive interior wall behind, paler lower strip
  const gp = F + 0.24;
  rejilla(1.15, 8.15, 3.65, 7.3, 4, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0 + 0.55, y1, gp, {vidrio: i === 0 ? PALIDO : OLIVA, marco: 0x777c7e, grosor: 0.035, saliente: 0.04});
    ventana('frente', a0, a1, y0, y0 + 0.55, gp, {vidrio: 0xa9b3a4, marco: 0x777c7e, grosor: 0.035, saliente: 0.04});
  });

  // glass returning around the left corner
  ventana('izq', F + 0.8, F + 3.1, 3.7, 7.25, X0, {vidrio: PALIDO, marco: GRIS2, grosor: 0.07, saliente: 0.06, nx: 2});
  pano('izq', F + 3.3, M, 3.1, 7.7, X0 - 0.01, 'liso', 0xc9c9c4);
  pano('izq', F + 0.7, M, 0, 3.1, X0 - 0.01, 'concreto', 0xc4c4bf);

  // ground floor behind the pillars
  caja(1.15, 4.1, 0, 3.1, F + 0.7, 7.6, 'liso', 0x9b9da1);
  ventana('frente', 1.5, 3.7, 1.0, 2.5, F + 0.7, {vidrio: 0x56636b, marco: 0x5d6166, nx: 3});
  pano('frente', 4.1, 8.6, 0, 3.1, 7.58, 'liso', NEGRO);
  pano('frente', 4.4, 6.0, 0, 2.3, 7.55, 'metal', 0x3b3f44);
  ventana('frente', 6.4, 8.3, 0.9, 2.3, 7.58, {vidrio: 0x3a444b, marco: 0x565a5f, nx: 2});
  // garage lintel and small signs
  caja(4.1, 8.15, 2.65, 2.95, F + 0.1, F + 0.35, 'liso', 0x5c6066);
  pano('frente', 4.5, 5.1, 2.67, 2.93, F + 0.08, 'liso', 0x2465b8);
  pano('frente', 8.25, 8.75, 2.7, 2.95, F - 0.02, 'liso', 0x24282a);
  pano('frente', 8.3, 8.7, 2.8, 2.85, F - 0.03, 'liso', 0xd8d3a0);

  // thin overhanging metal roof
  caja(0, X1, 7.7, 7.86, F - 0.85, M, 'metal', METAL);
  for (let i = 0; i < 18; i++) {
    const x = 0.15 + i * 0.5;
    caja(x, x + 0.06, 7.86, 7.91, F - 0.85, M, 'metal', 0x9aa3aa);
  }
  pano('frente', 0, X1, 7.7, 7.75, F - 0.86, 'metal', 0x747b82);

  // ---------- REAR VOLUME ----------
  caja(X0, X1, 0, 8.9, M, 23.6, 'concreto', OSC);
  // single-pitch roof rising to the right
  cuad([X0, 8.9, M], [X1, 9.9, M], [X1, 9.9, 23.6], [X0, 8.9, 23.6], 'metal', 0x6d7278);
  cuad([X0, 8.9, M], [X1, 8.9, M], [X1, 9.9, M], [X0, 8.9, M], 'concreto', OSC);
  cuad([X0, 8.9, 23.6], [X1, 8.9, 23.6], [X1, 9.9, 23.6], [X0, 8.9, 23.6], 'concreto', OSC);
  cuad([X1, 8.9, M], [X1, 8.9, 23.6], [X1, 9.9, 23.6], [X1, 9.9, M], 'concreto', OSC);
  // dark rooftop canopy with its stair box
  caja(0.5, 1.7, 8.9, 10.3, 13.3, 15.2, 'liso', 0x3d4045);
  for (const x of [0.6, 4.3]) for (const z of [13.3, 16.2])
    caja(x, x + 0.12, 8.88, 10.85, z, z + 0.12, 'metal', 0x26282b);
  caja(0.35, 4.7, 10.85, 11.05, 13.05, 16.6, 'metal', 0x26282b);
  // inferred back facade
  rejilla(X0, X1, 0.6, 8.6, 3, 3, (a0, a1, y0, y1, i, j) => {
    if (i === 1 && y0 < 1.5) return;
    ventana('fondo', a0, a1, y0, y1, 23.52, {vidrio: 0x5b6b74, marco: 0x777b80, saliente: 0.05, nx: 2});
  }, {margenX: 0.65, margenY: 0.6});
  pano('fondo', 4.0, 5.2, 0, 2.2, 23.59, 'metal', 0x34383c);

  // ---------- FORECOURT ----------
  // left boundary wall
  caja(0, 0.3, 0, 2.7, 0, F + 0.75, 'concreto', 0x54555a);
  // tall light-grey street fence
  caja(0.3, 5.3, 0.3, 0.38, 0.1, 0.16, 'metal', REJA);
  caja(0.3, 5.3, 2.35, 2.43, 0.1, 0.16, 'metal', REJA);
  for (let i = 0; i < 23; i++) {
    const x = 0.36 + i * 0.21;
    caja(x, x + 0.09, 0.05, 2.75, 0.04, 0.1, 'metal', REJA);
  }
  for (const x of [0.3, 2.75, 5.2])
    caja(x, x + 0.13, 0, 2.85, 0.1, 0.23, 'metal', 0x9b9fa6);
  // right boundary: dark tiled pier with yellow band
  caja(8.5, X1, 0, 2.7, 0.3, F, 'ladrillo', TEAL);
  caja(8.5, X1, 2.7, 3.2, 0.3, F, 'liso', AMAR);
  for (const y of [0.7, 1.4, 2.1])
    pano('frente', 8.5, X1, y, y + 0.08, 0.29, 'liso', 0x8e9696);
  cuad([8.58, 2.25, 0.28], [8.82, 2.25, 0.28], [8.82, 2.5, 0.28], [8.58, 2.5, 0.28], 'liso', 0xd9d6a8);
}
