export const medidas = { ancho: 5, fondo: 9, alto: 3.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x94704f, LAD2 = 0x7d5b40, BLANCO = 0xcfcdc6, GRIS = 0x8b9094, GRIS2 = 0x767b80;
  const CEM = 0x9b968c, NEGRO = 0x17191a, VERDE = 0xa9bd58, CLARO = 0xcbd98a;
  const X0 = 0.4, X1 = 4.6, ZS = 0.16; // shutter opening and its recessed plane

  // ---- Massing: single-storey garage / shop unit ----
  caja(0, 5, 0, 3.2, 0.2, 9, 'ladrillo', LAD);
  // front wall: piers and deep brick lintel
  caja(0, X0, 0, 3.62, 0, 0.2, 'ladrillo', LAD);
  caja(X1, 5, 0, 3.62, 0, 0.2, 'ladrillo', LAD);
  caja(X0, X1, 2.84, 3.62, 0, 0.2, 'ladrillo', LAD);
  // parapets
  caja(0, 5, 3.2, 3.62, 0.2, 0.32, 'ladrillo', LAD);
  caja(0, 0.15, 3.2, 3.55, 0.32, 9, 'ladrillo', LAD2);
  caja(4.85, 5, 3.2, 3.55, 0.32, 9, 'ladrillo', LAD2);
  caja(0.15, 4.85, 3.2, 3.4, 8.85, 9, 'ladrillo', LAD2);
  // copings
  caja(0, 5, 3.62, 3.7, -0.04, 0.36, 'concreto', CEM);
  caja(0, 0.18, 3.55, 3.6, 0.36, 9, 'concreto', CEM);
  caja(4.82, 5, 3.55, 3.6, 0.36, 9, 'concreto', CEM);

  // ---- Roof: low-pitched corrugated sheet behind the parapets ----
  inclinado(0.15, 4.85, 3.46, 0.32, 3.22, 8.85, 'metal', 0x8d8f8c);
  for (let i = 0; i < 15; i++) {
    const x = 0.3 + i * 0.31;
    inclinado(x, x + 0.07, 3.48, 0.32, 3.24, 8.85, 'metal', 0x73766f);
  }

  // ---- Brick courses and lintel ----
  for (let i = 1; i < 5; i++) {
    const y = 2.84 + i * 0.156;
    pano('frente', 0, 5, y, y + 0.012, -0.004, 'liso', LAD2);
  }
  caja(X0, X1, 2.8, 2.86, -0.02, 0.2, 'metal', 0x4c4742);
  caja(0, X0, 0, 0.18, -0.03, 0, 'concreto', 0x857f75);
  caja(X1, 5, 0, 0.18, -0.03, 0, 'concreto', 0x857f75);

  // ---- Narrow dark strip above the shutter, glazed ----
  ventana('frente', X0, X1, 2.48, 2.8, ZS, {vidrio: 0x2c3438, marco: 0x5d6265, grosor: 0.04, saliente: 0.05, nx: 6, ny: 1});

  // ---- Roller shutters ----
  pano('frente', X0, X1, 0, 2.48, ZS, 'metal', GRIS2);
  for (let i = 0; i < 24; i++) {
    const y = 0.09 + i * 0.099;
    caja(X0, X1, y, y + 0.072, ZS - 0.03, 0.2, 'metal', GRIS);
  }
  caja(X0, X1, 0, 0.09, ZS - 0.05, 0.2, 'metal', 0x54585b);
  caja(X0, X0 + 0.07, 0, 2.48, 0.05, 0.2, 'metal', 0x62676a);
  caja(X1 - 0.07, X1, 0, 2.48, 0.05, 0.2, 'metal', 0x62676a);
  caja(2.47, 2.53, 0, 2.48, ZS - 0.035, 0.2, 'metal', 0x62676a);

  // ---- Graffiti ----
  const trazo = (x0, y0, x1, y1, w, z, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const ux = dx / l, uy = dy / l, h = w / 2, e = w * 0.3;
    const ax = x0 - ux * e, ay = y0 - uy * e, bx = x1 + ux * e, by = y1 + uy * e;
    cuad([ax - uy * h, ay + ux * h, z], [bx - uy * h, by + ux * h, z],
         [bx + uy * h, by - ux * h, z], [ax + uy * h, ay - ux * h, z], 'liso', col);
  };
  const letras = [
    // K
    [0.86, 0.55, 0.92, 1.75], [0.98, 1.1, 1.42, 1.68], [1.02, 1.15, 1.5, 0.55],
    // O
    [1.72, 0.85, 1.72, 1.4], [1.72, 1.4, 1.95, 1.62], [1.95, 1.62, 2.2, 1.4],
    [2.2, 1.4, 2.2, 0.85], [2.2, 0.85, 1.95, 0.6], [1.95, 0.6, 1.72, 0.85],
    // A
    [2.48, 0.6, 2.7, 1.65], [2.7, 1.65, 2.98, 0.6], [2.56, 0.92, 2.9, 0.92],
    // D
    [3.28, 0.6, 3.28, 1.7], [3.28, 1.7, 3.62, 1.6], [3.62, 1.6, 3.82, 1.2],
    [3.82, 1.2, 3.66, 0.72], [3.66, 0.72, 3.28, 0.6]
  ];
  for (const s of letras) trazo(s[0], s[1], s[2], s[3], 0.42, 0.122, NEGRO);
  for (const s of letras) trazo(s[0], s[1], s[2], s[3], 0.27, 0.114, VERDE);
  for (const s of letras) trazo(s[0] - 0.04, s[1] + 0.04, s[2] - 0.04, s[3] + 0.04, 0.05, 0.106, CLARO);
  // small red tag, lower right of the shutter
  trazo(4.08, 0.6, 4.2, 0.82, 0.04, 0.12, 0xa8483e);
  trazo(4.2, 0.82, 4.3, 0.6, 0.04, 0.12, 0xa8483e);
  trazo(4.3, 0.6, 4.42, 0.82, 0.04, 0.12, 0xa8483e);

  // faded white and red scrawl on the brick lintel
  const tag = [
    [1.0, 3.45, 1.08, 2.98], [1.08, 2.98, 1.38, 3.02], [1.45, 3.05, 1.6, 3.4],
    [1.6, 3.4, 1.75, 3.05], [1.75, 3.05, 1.95, 3.42], [1.95, 3.42, 2.08, 3.04],
    [2.08, 3.04, 2.32, 3.38], [2.32, 3.38, 2.45, 3.02], [0.85, 3.12, 1.3, 3.36]
  ];
  for (const s of tag) trazo(s[0], s[1], s[2], s[3], 0.1, -0.008, 0xc4aaa0);
  for (const s of tag) trazo(s[0] + 0.02, s[1], s[2] + 0.02, s[3], 0.035, -0.014, 0xa65a4e);

  // ---- Sign with phone numbers ----
  caja(2.68, 3.72, 2.93, 3.53, -0.03, 0, 'liso', 0xe4e4e2);
  aviso('frente', 2.7, 3.7, 3.33, 3.51, -0.036, '316 616 2002', {fondo: 0xf0f0ee, tinta: 0x26324f});
  aviso('frente', 2.7, 3.7, 3.14, 3.32, -0.036, '310 616 2002', {fondo: 0xf0f0ee, tinta: 0x26324f});
  aviso('frente', 2.7, 3.7, 2.95, 3.13, -0.036, '314 341 5163', {fondo: 0xf0f0ee, tinta: 0xa33a34});

  // ---- Left side: whitewashed party wall ----
  pano('izq', 0.25, 9, 0, 3.2, -0.004, 'liso', BLANCO);
  pano('izq', 0.25, 9, 0, 0.35, -0.008, 'liso', 0xa5a196);
  // ---- Right side: blank brick party wall with a concrete band ----
  pano('der', 0.25, 9, 3.02, 3.2, 5.004, 'concreto', CEM);

  // ---- Back: plain plaster, service door and high window ----
  pano('fondo', 0, 5, 0, 3.2, 9.004, 'liso', 0xb9b3a6);
  caja(0.7, 1.6, 0, 2.1, 8.98, 9.03, 'metal', 0x5b6163);
  ventana('fondo', 2.5, 4.2, 1.5, 2.4, 9.004, {vidrio: 0x3a464b, marco: 0x6a6e70, nx: 3, ny: 1});
}
