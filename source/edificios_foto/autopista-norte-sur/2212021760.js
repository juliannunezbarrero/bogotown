// NOTE: no building is identifiable between the red marks. Photos 1 and 3 show an open grass
// lot with distant towers; photos 2 and 4 show trees in front of a low grey panelled wall.
// Only that wall (its height, colour and panel joints) is based on the photos. The openings,
// sides, back and roof are inferred as a modest single-storey volume filling the cadastral lot.
export const medidas = { ancho: 10, fondo: 5, alto: 3.26 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x77716a, PILAR = 0x68635d, JUNTA = 0x4b4844;
  const REMATE = 0x827c74, TEJA = 0x858885, MARCO = 0x3f4244;
  const VIDRIO = 0x53646c, PUERTA = 0x4a4d4c, ZOCALO = 0x56514b;

  const X0 = 0.08, X1 = 9.92, Z0 = 0.1, Z1 = 4.92, H = 2.7;

  // Main volume
  caja(X0, X1, 0, H, Z0, Z1, 'concreto', MURO);

  // Front parapet and coping
  caja(X0, X1, H, 3.2, Z0, 0.26, 'concreto', MURO);
  caja(0, 10, 3.18, 3.26, 0.02, 0.32, 'concreto', REMATE);

  // Single-pitch roof draining to the back, with closed sides
  inclinado(X0, X1, 3.08, 0.26, 2.78, Z1, 'metal', TEJA);
  for (const x of [X0, X1]) {
    cuad([x, H, 0.26], [x, H, Z1], [x, 2.78, Z1], [x, 3.08, 0.26], 'concreto', MURO);
  }
  pano('fondo', X0, X1, H, 2.78, Z1, 'concreto', MURO);
  // Roof sheet seams
  for (let i = 1; i < 12; i++) {
    const x = X0 + (X1 - X0) * i / 12;
    inclinado(x - 0.025, x + 0.025, 3.095, 0.26, 2.795, Z1, 'metal', 0x6e7170);
  }
  // Rear gutter
  caja(X0, X1, 2.66, 2.78, Z1, 5, 'metal', 0x5f6362);

  // Prefabricated wall posts: front and back
  for (let i = 0; i <= 5; i++) {
    const a = Math.min(Math.max(i * 2 - 0.08, 0), 9.84);
    caja(a, a + 0.16, 0, 3.18, 0.02, Z0 + 0.02, 'concreto', PILAR);
    caja(a, a + 0.16, 0, 2.66, Z1 - 0.02, 5, 'concreto', PILAR);
  }
  // Side posts
  for (const z of [1.7, 3.3]) {
    caja(0, X0 + 0.02, 0, H, z - 0.08, z + 0.08, 'concreto', PILAR);
    caja(X1 - 0.02, 10, 0, H, z - 0.08, z + 0.08, 'concreto', PILAR);
  }

  // Horizontal panel joints
  for (const y of [0.5, 1.0, 2.2, 2.7]) {
    for (let b = 0; b < 5; b++) {
      if (b === 2 && y < 2.2) continue;
      pano('frente', b * 2 + 0.08, b * 2 + 1.92, y - 0.015, y + 0.015, Z0 - 0.006, 'liso', JUNTA);
    }
  }
  for (const y of [0.5, 1.0, 1.6, 2.2]) {
    pano('izq', Z0, Z1, y - 0.015, y + 0.015, X0 - 0.006, 'liso', JUNTA);
    pano('der', Z0, Z1, y - 0.015, y + 0.015, X1 + 0.006, 'liso', JUNTA);
  }
  for (const y of [0.5, 1.0, 2.2]) {
    for (let b = 0; b < 5; b++) {
      pano('fondo', b * 2 + 0.08, b * 2 + 1.92, y - 0.015, y + 0.015, Z1 + 0.006, 'liso', JUNTA);
    }
  }

  // Weathered base strip
  for (let b = 0; b < 5; b++) {
    if (b === 2) continue;
    caja(b * 2 + 0.08, b * 2 + 1.92, 0, 0.22, 0.06, Z0 + 0.02, 'concreto', ZOCALO);
  }

  // Front windows with sills
  for (const b of [0, 1, 3, 4]) {
    const a = b * 2 + 0.3, c = b * 2 + 1.7;
    ventana('frente', a, c, 1.1, 2.1, Z0, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
    caja(a - 0.06, c + 0.06, 1.03, 1.1, 0.02, Z0 + 0.02, 'concreto', REMATE);
  }

  // Central entrance: metal door, glazed sidelight and lintel
  caja(4.3, 5.2, 0, 2.1, 0.05, Z0 + 0.02, 'metal', PUERTA);
  for (const y of [0.55, 1.05, 1.55]) {
    pano('frente', 4.38, 5.12, y - 0.015, y + 0.015, 0.044, 'metal', 0x333635);
  }
  caja(5.06, 5.11, 0.95, 1.15, 0.01, 0.06, 'metal', 0xa5a7a5);
  ventana('frente', 5.24, 5.74, 0.1, 2.1, Z0, {vidrio: VIDRIO, marco: MARCO, nx: 1, ny: 2});
  caja(4.2, 5.8, 2.1, 2.2, 0.02, Z0 + 0.02, 'concreto', REMATE);

  // Rear windows, inferred
  for (const b of [1, 3]) {
    ventana('fondo', b * 2 + 0.45, b * 2 + 1.55, 1.2, 2.05, Z1, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  }
}
