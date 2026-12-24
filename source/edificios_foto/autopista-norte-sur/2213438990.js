export const medidas = { ancho: 7.0, fondo: 15.4, alto: 11.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe2e2de, BLANCO2 = 0xd3d3ce, GRIS = 0x8c9196, OSCURO = 0x35322f;
  const MARCO = 0x5b5d5e, VID = 0x4a545a, CORTINA = 0x8f9490, LOSA = 0x85837d;

  // ---------- Main volumes ----------
  caja(0, 7, 0, 3.3, 1.2, 14.3, 'liso', BLANCO2);
  caja(0, 7, 3.3, 8.4, 0, 14.3, 'liso', BLANCO);
  caja(2.9, 7, 0, 8.4, 14.3, 15.4, 'liso', BLANCO2);
  techo(0, 7, 0.2, 14.3, 8.41, 'concreto', LOSA);
  techo(2.9, 7, 14.3, 15.2, 8.41, 'concreto', LOSA);

  // Parapets and dark coping
  caja(0, 7, 8.4, 8.8, 0, 0.18, 'liso', BLANCO);
  caja(0, 0.15, 8.4, 8.8, 0.18, 14.3, 'liso', BLANCO2);
  caja(6.85, 7, 8.4, 8.8, 0.18, 15.4, 'liso', BLANCO2);
  caja(0.15, 2.9, 8.4, 8.8, 14.15, 14.3, 'liso', BLANCO2);
  caja(2.9, 6.85, 8.4, 8.8, 15.25, 15.4, 'liso', BLANCO2);
  caja(2.9, 3.05, 8.4, 8.8, 14.3, 15.25, 'liso', BLANCO2);
  caja(0, 7, 8.8, 8.89, -0.1, 0.24, 'metal', OSCURO);

  // ---------- Set-back grey rooftop storey ----------
  caja(2.4, 7, 8.4, 11.45, 7, 14, 'concreto', GRIS);
  caja(2.2, 7, 11.45, 11.62, 6.7, 14.2, 'concreto', 0xa3a6a7);
  ventana('frente', 2.9, 4.4, 9.5, 10.9, 7, {vidrio: VID, marco: 0xc4c6c6, nx: 2});
  ventana('frente', 4.9, 6.6, 9.5, 10.9, 7, {vidrio: VID, marco: 0xc4c6c6, nx: 3});
  ventana('izq', 9, 10.4, 9.6, 10.8, 2.4, {vidrio: VID, marco: 0xc4c6c6, nx: 2});
  ventana('fondo', 3.6, 5.8, 9.6, 10.8, 14, {vidrio: VID, marco: 0xc4c6c6, nx: 3});
  pano('izq', 11.4, 12.3, 8.42, 10.5, 2.38, 'metal', 0x6b6f72);

  // Small rooftop items
  caja(5.6, 5.95, 8.4, 9.35, 1.2, 1.55, 'concreto', 0x8d877e);
  caja(5.52, 6.03, 9.35, 9.43, 1.12, 1.63, 'concreto', 0x6f6a63);
  caja(0.5, 0.54, 8.4, 10.2, 2, 2.04, 'metal', 0x777777);
  caja(0.2, 0.84, 9.85, 9.88, 2, 2.03, 'metal', 0x777777);
  caja(0.3, 0.74, 10.08, 10.11, 2, 2.03, 'metal', 0x777777);

  // ---------- Upper floors: narrow + wide + wide ----------
  const vanos = [[0.35, 0.82, 1], [1.25, 3.42, 4], [4.4, 6.45, 4]];
  const niveles = [[3.8, 5.12, CORTINA], [6.32, 7.68, VID]];
  for (const [y0, y1, vid] of niveles) {
    for (const [a0, a1, nx] of vanos) {
      ventana('frente', a0, a1, y0, y1, 0, {vidrio: vid, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: nx});
      caja(a0 - 0.06, a1 + 0.06, y0 - 0.08, y0, -0.1, 0, 'concreto', 0xc3c3bd);
    }
  }
  // Pale curtains behind the second-floor panes
  for (const [a0, a1] of [[1.4, 1.68], [2.42, 2.78], [4.55, 4.82], [5.52, 5.85]]) {
    pano('frente', a0, a1, 3.9, 5.02, -0.03, 'liso', 0xc9c6bc);
  }
  // Slab lines
  caja(0, 7, 5.78, 5.84, -0.03, 0, 'liso', 0xc6c6c1);
  caja(0, 7, 3.3, 3.42, -0.07, 0, 'liso', 0xcfcfca);
  // Downpipe
  caja(3.86, 3.94, 3.42, 8.8, -0.08, 0, 'liso', 0xcacac5);

  // ---------- Ground floor ----------
  // Piers and lintel
  caja(0, 0.3, 0, 3.3, 0, 1.2, 'liso', BLANCO);
  caja(1.6, 2.0, 0, 3.3, 0, 1.2, 'liso', BLANCO);
  caja(3.7, 3.98, 0, 3.3, 0, 1.2, 'liso', BLANCO);
  caja(6.78, 7, 0, 3.3, 0, 1.2, 'liso', BLANCO);
  caja(0.3, 1.6, 2.5, 3.3, 0, 1.2, 'liso', BLANCO);
  caja(2.0, 3.7, 2.45, 3.3, 0, 1.2, 'liso', BLANCO);
  caja(3.98, 6.78, 2.45, 3.3, 0, 1.2, 'liso', BLANCO);

  // Left entrance with white security grille
  caja(0.3, 1.6, 0, 2.5, 0.2, 1.2, 'liso', 0x55585a);
  ventana('frente', 0.35, 1.55, 0.95, 2.45, 0.2, {vidrio: 0x30373b, marco: 0xe6e6e2, nx: 2});
  pano('frente', 0.35, 1.55, 0.05, 0.92, 0.18, 'metal', 0xd2d3cf);
  for (let i = 0; i <= 8; i++) {
    const x = 0.32 + i * 0.155;
    caja(x, x + 0.025, 0, 2.5, 0.06, 0.09, 'metal', 0xececE8);
  }
  for (let j = 0; j <= 5; j++) {
    const y = 0.1 + j * 0.46;
    caja(0.3, 1.6, y, y + 0.03, 0.05, 0.09, 'metal', 0xececE8);
  }

  // Cafeteria: recessed dark shopfront
  pano('frente', 2.0, 3.7, 0, 2.45, 1.18, 'liso', 0x26211e);
  ventana('frente', 2.05, 2.8, 0.75, 2.3, 1.17, {vidrio: 0x3a3a38, marco: 0x4a3a32, nx: 1});
  ventana('frente', 2.88, 3.65, 0.05, 2.3, 1.17, {vidrio: 0x2b2d2d, marco: 0x4a3a32, nx: 2});
  caja(2.05, 2.8, 0, 1.0, 0.5, 1.0, 'liso', 0x8a5a3c);
  caja(2.02, 2.83, 1.0, 1.05, 0.46, 1.04, 'metal', 0xb5b5b0);
  caja(2.0, 3.7, 2.25, 2.45, 0.05, 0.3, 'metal', 0x8b8d8d);

  // Dotamundi: wide recessed shopfront
  pano('frente', 3.98, 6.78, 0, 2.45, 1.18, 'liso', 0x25292c);
  ventana('frente', 4.05, 5.0, 0.6, 2.2, 1.17, {vidrio: 0x45525a, marco: 0xb8bcbd, nx: 2});
  ventana('frente', 5.08, 5.9, 0.05, 2.2, 1.17, {vidrio: 0x2f383d, marco: 0xb8bcbd, nx: 1});
  ventana('frente', 5.98, 6.73, 0.6, 2.2, 1.17, {vidrio: 0x45525a, marco: 0xb8bcbd, nx: 1});
  caja(3.98, 6.78, 2.25, 2.45, 0.05, 0.3, 'metal', 0x9a9d9e);
  caja(5.35, 5.41, 0, 2.45, 0.1, 0.16, 'metal', 0x9a9d9e);
  // Display counters
  caja(4.05, 4.95, 0, 0.9, 0.45, 0.95, 'liso', 0xc9cdce);
  pano('frente', 4.1, 4.9, 0.35, 0.85, 0.44, 'vidrio', 0x6b7d86);
  caja(6.05, 6.7, 0, 0.9, 0.45, 0.95, 'liso', 0xc9cdce);
  pano('frente', 6.1, 6.65, 0.35, 0.85, 0.44, 'vidrio', 0x6b7d86);

  // ---------- Signs ----------
  caja(1.9, 3.8, 2.48, 3.22, -0.14, 0, 'metal', 0x5e2a20);
  aviso('frente', 1.94, 3.76, 2.72, 3.19, -0.16, 'Cafetería', {fondo: 0x8c3b2b, tinta: 0xf4e6cf});
  aviso('frente', 1.94, 3.76, 2.51, 2.72, -0.16, 'DESAYUNOS - ALMUERZOS', {fondo: 0xd9c5a4, tinta: 0x7a2a1e});

  caja(3.92, 7, 2.42, 3.4, -0.22, 0, 'metal', 0x6f8794);
  aviso('frente', 3.97, 6.95, 2.9, 3.36, -0.24, 'DOTAMUNDI', {fondo: 0xb7cbd6, tinta: 0x24405f});
  aviso('frente', 3.97, 6.95, 2.64, 2.9, -0.24, 'LIBRERÍA Y PAPELERÍA', {fondo: 0xb7cbd6, tinta: 0xc9552c});
  pano('frente', 3.97, 6.95, 2.46, 2.64, -0.24, 'liso', 0x4d7893);

  // ---------- Rear facade (inferred) ----------
  for (const y of [3.9, 6.4]) {
    ventana('fondo', 0.6, 2.2, y, y + 1.25, 14.3, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 3.4, 4.7, y, y + 1.25, 15.4, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 5.2, 6.5, y, y + 1.25, 15.4, {vidrio: VID, marco: MARCO, nx: 2});
  }
  pano('fondo', 0.8, 1.75, 0, 2.15, 14.32, 'metal', 0x6d7072);
  ventana('fondo', 3.8, 6.1, 1.1, 2.3, 15.4, {vidrio: VID, marco: MARCO, nx: 3});
}
