export const medidas = { ancho: 10.3, fondo: 28.6, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x5b6063, GRIS2 = 0x53585b, JUNTA = 0x3a3e41, NEGRO = 0x17191b;
  const BEIGE = 0x9c968a, PANEL = 0x7f8b8d, PUNTO = 0x475054, MARCO = 0x3d4245;
  const BLANCO = 0xe6e8e8, AZUL = 0x3f7fae;

  // ---------- Main body, flat roof and perimeter parapets ----------
  caja(0, 10.3, 0, 6.2, 1, 28.6, 'concreto', BEIGE);
  caja(0, 0.2, 6.2, 6.55, 1, 28.6, 'concreto', BEIGE);
  caja(10.1, 10.3, 6.2, 6.55, 1, 28.6, 'concreto', BEIGE);
  caja(0.2, 10.1, 6.2, 6.55, 28.4, 28.6, 'concreto', BEIGE);
  techo(0.2, 10.1, 1, 28.4, 6.22, 'metal', 0x8b8f90);
  for (let i = 1; i < 14; i++) {
    caja(0.2, 10.1, 6.2, 6.27, 1 + i * 1.95, 1.06 + i * 1.95, 'metal', 0x777c7e);
  }
  for (let i = 0; i < 3; i++) {
    const z = 6 + i * 7;
    caja(3.8, 6.4, 6.2, 6.45, z, z + 1.6, 'metal', 0x6c7072);
    techo(3.9, 6.3, z + 0.1, z + 1.5, 6.47, 'vidrio', 0x9fb0b5);
  }

  // ---------- Front: main projecting portal ----------
  caja(0, 7, 4.8, 7, 0, 1.05, 'liso', GRIS);
  caja(0, 0.7, 0, 4.8, 0, 1, 'liso', GRIS);
  caja(3.0, 3.9, 0, 4.8, 0, 1, 'liso', GRIS);
  caja(6.0, 7, 0, 4.8, 0, 1, 'liso', GRIS);
  // recessed bays
  caja(0.7, 3.0, 0, 4.8, 0.5, 1, 'liso', GRIS2);
  caja(3.9, 6.0, 0, 4.8, 0.5, 1, 'liso', GRIS2);

  // ---------- Front: right section, set back ----------
  caja(7, 10.3, 2.75, 6.85, 0.5, 1.05, 'liso', GRIS);
  caja(7, 7.3, 0, 2.75, 0.5, 1, 'liso', GRIS);
  caja(10, 10.3, 0, 2.75, 0.5, 1, 'liso', GRIS);

  // ---------- Cladding panel joints ----------
  const jh = (a, b, y, p) => pano('frente', a, b, y - 0.012, y + 0.012, p - 0.01, 'liso', JUNTA);
  const jv = (x, a, b, p) => pano('frente', x - 0.012, x + 0.012, a, b, p - 0.01, 'liso', JUNTA);
  [4.83, 5.5, 6.45].forEach(y => jh(0, 7, y, 0));
  [0.7, 2.1, 3.45, 4.8, 6.0].forEach(x => { jv(x, 4.83, 5.5, 0); jv(x, 6.45, 7, 0); });
  jv(0.45, 5.5, 6.45, 0);
  jv(6.4, 5.5, 6.45, 0);
  for (let i = 1; i < 7; i++) {
    const y = i * 0.7;
    jh(0, 0.7, y, 0);
    jh(3.0, 3.9, y, 0);
    jh(6.0, 7, y, 0);
  }
  [3.4, 5.35, 6.1].forEach(y => jh(7, 10.3, y, 0.5));
  [8.1, 9.2].forEach(x => { jv(x, 2.75, 3.4, 0.5); jv(x, 5.35, 6.85, 0.5); });
  // side returns of the projecting block and parapet caps
  [4.83, 5.5, 6.45].forEach(y => pano('der', 0, 0.5, y - 0.012, y + 0.012, 7.01, 'liso', JUNTA));
  caja(0, 7, 6.94, 7, 0, 1.05, 'metal', 0x4a4e51);
  caja(7, 10.3, 6.8, 6.85, 0.48, 1.05, 'metal', 0x4a4e51);

  // ---------- Upper windows with perforated screens ----------
  const calada = (a0, a1, y0, y1, p, nx, cols, rows) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: PANEL, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: nx, ny: 2});
    rejilla(a0 + 0.08, a1 - 0.08, y0 + 0.08, y1 - 0.08, cols, rows, (b0, b1, c0, c1) => {
      const x = (b0 + b1) / 2, y = (c0 + c1) / 2;
      pano('frente', x - 0.025, x + 0.025, y - 0.025, y + 0.025, p - 0.04, 'liso', PUNTO);
    }, {margenX: 0, margenY: 0});
  };
  calada(0.75, 2.95, 3.45, 4.75, 0.5, 3, 15, 8);
  calada(3.95, 5.95, 3.45, 4.75, 0.5, 3, 14, 8);
  calada(7.35, 9.55, 3.8, 5.3, 0.5, 3, 15, 9);

  // ---------- Ground floor ----------
  // left bay: dark glazing with security grille
  ventana('frente', 0.85, 2.85, 0.35, 2.75, 0.5, {vidrio: 0x2b3235, marco: NEGRO, nx: 4, ny: 3});
  for (let i = 1; i < 16; i++) {
    const x = 0.85 + i * 0.125;
    pano('frente', x - 0.01, x + 0.01, 0.4, 2.7, 0.43, 'metal', 0x4a4f52);
  }
  // middle bay: entrance
  ventana('frente', 4.25, 5.75, 0.02, 2.5, 0.5, {vidrio: 0x1d2325, marco: NEGRO, grosor: 0.08, nx: 2, ny: 1});
  caja(4.93, 4.96, 0.9, 1.5, 0.4, 0.5, 'metal', 0xa9adae);
  caja(5.04, 5.07, 0.9, 1.5, 0.4, 0.5, 'metal', 0xa9adae);
  aviso('frente', 4.6, 5.4, 2.72, 2.95, 0.48, '108 - 48', {fondo: GRIS2, tinta: 0xe0e2e2});
  caja(4.35, 4.55, 3.0, 3.18, 0.32, 0.5, 'liso', 0xd5d7d7);
  // right: dark garage door in its recess
  pano('frente', 7.3, 10, 0, 2.75, 0.98, 'metal', NEGRO);
  for (let i = 1; i < 6; i++) {
    const x = 7.3 + i * 0.45;
    caja(x - 0.02, x + 0.02, 0, 2.75, 0.94, 1, 'metal', 0x2a2d2f);
  }
  caja(7.3, 10, 2.1, 2.15, 0.93, 1, 'metal', 0x2a2d2f);
  pano('frente', 9.2, 9.42, 2.3, 2.6, 0.92, 'liso', 0xd9b83a);
  pano('frente', 9.55, 9.75, 2.3, 2.6, 0.92, 'liso', 0xd8d8d2);

  // ---------- Awning ----------
  caja(0.4, 4.35, 3.08, 3.14, -1.2, 0, 'metal', 0x3b3f42);
  caja(0.4, 4.35, 2.98, 3.14, -1.25, -1.17, 'liso', 0xd2d4d3);
  inclinado(0.4, 4.35, 3.14, -1.2, 3.36, 0, 'liso', 0x43474a);
  caja(0.4, 4.35, 3.14, 3.36, -0.12, 0, 'metal', 0xb9bcbc);

  // ---------- Church sign ----------
  const disco = (cx, cy, r, z, color) => {
    const n = 24;
    const pt = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
    for (let k = 0; k < n; k += 2) cuad([cx, cy, z], pt(k), pt(k + 1), pt(k + 2), 'liso', color);
  };
  const LX = 1.15, LY = 5.97;
  disco(LX, LY, 0.40, -0.02, AZUL);
  disco(LX, LY, 0.33, -0.03, BLANCO);
  disco(LX, LY, 0.30, -0.04, AZUL);
  const trazo = (a, b, c, d, color) => cuad(
    [a[0], a[1], -0.05], [b[0], b[1], -0.05], [c[0], c[1], -0.05], [d[0], d[1], -0.05], 'liso', color);
  // slanted P
  trazo([1.03, 5.75], [1.08, 5.75], [1.16, 6.17], [1.11, 6.17], BLANCO);
  trazo([1.05, 6.13], [1.27, 6.13], [1.28, 6.18], [1.06, 6.18], BLANCO);
  trazo([1.25, 5.99], [1.30, 6.01], [1.33, 6.13], [1.27, 6.17], BLANCO);
  trazo([1.12, 5.94], [1.24, 5.94], [1.29, 6.0], [1.13, 5.99], BLANCO);
  aviso('frente', 1.65, 4.6, 5.93, 6.36, -0.02, 'Plenitud de vida', {fondo: GRIS, tinta: 0xf0f1f1});
  aviso('frente', 1.95, 4.3, 5.64, 5.91, -0.02, 'Una Iglesia Saludable', {fondo: GRIS, tinta: 0xd4d7d8});
  pano('frente', 4.94, 4.97, 5.6, 6.35, -0.02, 'liso', 0x24272a);

  // AD logo
  trazo([5.20, 5.82], [5.31, 5.82], [5.51, 6.22], [5.40, 6.22], 0x121314);
  trazo([5.40, 6.22], [5.51, 6.22], [5.61, 5.82], [5.50, 5.82], 0x121314);
  trazo([5.34, 5.82], [5.45, 5.82], [5.49, 5.92], [5.39, 5.92], 0xa8322f);
  trazo([5.65, 5.82], [5.73, 5.82], [5.73, 6.22], [5.65, 6.22], 0x121314);
  trazo([5.55, 6.14], [5.82, 6.14], [5.78, 6.22], [5.55, 6.22], 0x121314);
  trazo([5.65, 5.82], [5.80, 5.82], [5.86, 5.90], [5.65, 5.90], 0x121314);
  trazo([5.80, 5.82], [5.93, 5.94], [5.84, 5.97], [5.77, 5.90], 0x121314);
  trazo([5.84, 5.95], [5.93, 5.94], [5.93, 6.10], [5.84, 6.09], 0x121314);
  trazo([5.84, 6.07], [5.93, 6.10], [5.80, 6.22], [5.75, 6.14], 0x121314);
  aviso('frente', 5.15, 5.98, 5.64, 5.77, -0.02, 'ASAMBLEAS DE DIOS', {fondo: GRIS, tinta: 0x151617});

  // ---------- Front enclosure: side walls, fence and gates ----------
  caja(0, 0.2, 0, 2.3, -1.45, 0, 'concreto', 0x74797a);
  caja(10.12, 10.3, 0, 2.3, -1.45, 0.5, 'concreto', 0x55595b);
  baranda('frente', 0.2, 5.2, 0, -1.38, {alto: 2.05, color: NEGRO, cada: 0.15});
  baranda('frente', 5.2, 6.0, 0, -1.38, {alto: 2.05, color: NEGRO, cada: 0.15});
  baranda('frente', 6.0, 10.12, 0, -1.38, {alto: 2.05, color: NEGRO, cada: 0.15});
  [0.2, 2.7, 5.15, 5.95, 8.2, 10.02].forEach(x =>
    caja(x, x + 0.1, 0, 2.2, -1.43, -1.33, 'metal', NEGRO));
  caja(0.2, 10.12, 0.12, 0.18, -1.41, -1.35, 'metal', NEGRO);
  caja(0.2, 10.12, 1.8, 1.85, -1.41, -1.35, 'metal', NEGRO);
  const diagonal = (xa, ya, xb, yb) => cuad(
    [xa, ya, -1.34], [xb, yb, -1.34], [xb, yb + 0.06, -1.34], [xa, ya + 0.06, -1.34], 'metal', NEGRO);
  diagonal(0.3, 1.78, 2.7, 0.14);
  diagonal(2.8, 0.14, 5.15, 1.78);
  diagonal(6.05, 0.14, 8.2, 1.78);
  diagonal(8.3, 1.78, 10.02, 0.14);

  // ---------- Rear facade (inferred) ----------
  [0.9, 4.2, 7.5].forEach(x => {
    ventana('fondo', x, x + 1.9, 3.9, 5.2, 28.6, {vidrio: 0x53636a, marco: MARCO, nx: 2, ny: 1});
  });
  ventana('fondo', 0.9, 2.8, 1.0, 2.3, 28.6, {vidrio: 0x53636a, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 7.5, 9.4, 1.0, 2.3, 28.6, {vidrio: 0x53636a, marco: MARCO, nx: 2, ny: 1});
  pano('fondo', 4.6, 5.7, 0, 2.2, 28.61, 'metal', 0x34383a);
}
