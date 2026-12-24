export const medidas = { ancho: 11.3, fondo: 14.2, alto: 6.12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.3, D = 14.2;
  const BLANCO = 0xe4e5e6, SOMBRA = 0xcfd1d2, GRIS = 0xa9abac, NEGRO = 0x222426;
  const ROJO = 0xc3272b, VERDE = 0x4f8f2f, AZUL = 0x2b3f8f, HOJA = 0x6fa544;

  // ---------- massing ----------
  caja(0, W, 0, 5.3, 1.0, D, 'liso', BLANCO);
  caja(0, 4.7, 0, 3.1, 0, 1.0, 'liso', BLANCO);
  caja(7.1, W, 0, 3.1, 0, 1.0, 'liso', BLANCO);
  caja(4.7, 7.1, 2.7, 3.1, 0, 1.0, 'liso', SOMBRA);
  caja(0, W, 3.1, 5.3, 0, 1.0, 'liso', BLANCO);

  // parapets and copings
  caja(0, W, 5.3, 6.0, 0, 0.2, 'liso', BLANCO);
  caja(0, W, 5.3, 5.95, D - 0.2, D, 'liso', SOMBRA);
  caja(0, 0.2, 5.3, 5.95, 0.2, D - 0.2, 'liso', SOMBRA);
  caja(W - 0.2, W, 5.3, 5.95, 0.2, D - 0.2, 'liso', SOMBRA);
  caja(0, W, 6.0, 6.12, -0.1, 0.28, 'concreto', 0xd2d3d2);
  caja(0, W, 5.95, 6.02, D - 0.25, D, 'concreto', GRIS);
  caja(0, 0.25, 5.95, 6.02, 0.28, D - 0.25, 'concreto', GRIS);
  caja(W - 0.25, W, 5.95, 6.02, 0.28, D - 0.25, 'concreto', GRIS);

  // low pitched sheet roof behind the parapet
  const zm = D / 2;
  inclinado(0.2, W - 0.2, 5.34, 0.2, 5.8, zm, 'metal', 0x9a9d9e);
  inclinado(0.2, W - 0.2, 5.8, zm, 5.34, D - 0.2, 'metal', 0x9a9d9e);
  caja(0.2, W - 0.2, 5.74, 5.84, zm - 0.12, zm + 0.12, 'metal', 0x858889);
  for (let i = 0; i < 3; i++) {
    const x = 1.9 + i * 3.0;
    inclinado(x, x + 1.0, 5.42, 1.2, 5.80, zm - 0.4, 'liso', 0xc9d3d2);
    inclinado(x, x + 1.0, 5.80, zm + 0.4, 5.42, D - 1.2, 'liso', 0xc9d3d2);
  }

  // ---------- decal helpers (printed fruit) ----------
  const fruta = (cx, cy, rx, ry, p, color) => {
    const v = [];
    for (let k = 0; k < 8; k++) {
      const a = Math.PI / 8 + k * Math.PI / 4;
      v.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a), p]);
    }
    cuad(v[0], v[1], v[2], v[3], 'liso', color);
    cuad(v[0], v[3], v[4], v[7], 'liso', color);
    cuad(v[4], v[5], v[6], v[7], 'liso', color);
  };
  const hoja = (x, y, dx, dy, p, color) => {
    cuad([x, y, p], [x + dx * 0.5 - dy * 0.25, y + dy * 0.5 + dx * 0.25, p],
         [x + dx, y + dy, p], [x + dx * 0.5 + dy * 0.25, y + dy * 0.5 - dx * 0.25, p], 'liso', color);
  };

  // ---------- upper windows with fruit prints ----------
  const ventanal = (x0) => {
    const x1 = x0 + 2.85, y0 = 3.25, y1 = 5.25;
    ventana('frente', x0, x1, y0, y1, 0, { vidrio: 0x3a3035, marco: 0xb9bcbd, grosor: 0.06, saliente: 0.08 });
    pano('frente', x0 + 0.06, x1 - 0.06, y0 + 0.06, 4.84, -0.05, 'liso', 0xc3d6d6);
    caja(x0, x1, 4.84, 4.9, -0.08, 0, 'metal', 0x8b8e90);
    caja(x0 + 1.75, x0 + 1.81, 4.9, y1, -0.08, 0, 'metal', 0x8b8e90);
    const p = -0.06, q = -0.07;
    // stem and leaves
    cuad([x0 + 0.5, 4.5, p], [x0 + 2.4, 4.3, p], [x0 + 2.4, 4.34, p], [x0 + 0.5, 4.55, p], 'liso', 0x5d6b35);
    hoja(x0 + 0.45, 4.35, 0.5, 0.35, p, HOJA);
    hoja(x0 + 1.15, 4.0, 0.45, -0.3, p, VERDE);
    hoja(x0 + 1.9, 4.35, 0.35, 0.38, p, HOJA);
    hoja(x0 + 2.1, 4.32, 0.5, 0.15, p, VERDE);
    hoja(x0 + 2.05, 4.28, 0.5, -0.2, p, HOJA);
    hoja(x0 + 0.2, 4.0, 0.3, -0.35, p, VERDE);
    // grapes
    for (let i = 0; i < 6; i++)
      fruta(x0 + 0.17 + (i % 3) * 0.13, 4.7 - Math.floor(i / 3) * 0.14, 0.08, 0.08, q, 0x6e2348);
    // strawberries
    fruta(x0 + 0.95, 4.52, 0.24, 0.25, q, ROJO);
    fruta(x0 + 0.42, 4.08, 0.23, 0.26, q, 0xd23a35);
    fruta(x0 + 0.78, 3.82, 0.2, 0.25, q, ROJO);
    fruta(x0 + 0.24, 3.68, 0.16, 0.2, q, 0xb51f28);
    fruta(x0 + 1.32, 4.55, 0.13, 0.2, q, 0xa81e2c);
    // blueberries
    for (let i = 0; i < 7; i++)
      fruta(x0 + 1.48 + (i % 4) * 0.16, 4.24 - Math.floor(i / 4) * 0.17 + (i % 2) * 0.04, 0.09, 0.09, q, AZUL);
    // sill
    caja(x0 - 0.05, x1 + 0.05, 3.18, 3.25, -0.1, 0, 'liso', SOMBRA);
  };
  ventanal(0.65);
  ventanal(7.8);

  // ---------- canopy between storeys ----------
  caja(0, W, 3.06, 3.17, -0.9, 0, 'concreto', 0xc4c6c6);
  caja(0, W, 3.02, 3.19, -0.95, -0.9, 'metal', 0xd9dbdb);
  for (const x of [0.4, 3.7, 7.35, 10.85]) {
    caja(x, x + 0.05, 2.35, 3.06, -0.05, 0, 'metal', NEGRO);
    caja(x, x + 0.05, 3.0, 3.06, -0.8, 0, 'metal', NEGRO);
    cuad([x + 0.025, 2.38, -0.03], [x + 0.025, 2.46, -0.03],
         [x + 0.025, 3.04, -0.76], [x + 0.025, 3.04, -0.68], 'metal', NEGRO);
  }

  // ---------- ground floor: JENAGRO display window ----------
  ventana('frente', 0.75, 3.5, 0.4, 2.95, 0, { vidrio: 0x4a5552, marco: 0xa4a7a8, grosor: 0.07, saliente: 0.08 });
  pano('frente', 0.82, 3.43, 0.47, 2.78, -0.05, 'liso', 0xe3e8de);
  aviso('frente', 0.95, 3.38, 2.3, 2.76, -0.065, 'JENAGRO', { fondo: 0xe3e8de, tinta: 0x2f7d2c });
  aviso('frente', 1.2, 3.3, 2.06, 2.28, -0.065, '¡Frescura a tu alcance!', { fondo: 0xe3e8de, tinta: 0x2a2a2a });
  aviso('frente', 2.35, 3.38, 1.62, 1.98, -0.065, 'DOMICILIOS ¡GRATIS!', { fondo: 0xe3e8de, tinta: ROJO });
  aviso('frente', 2.35, 3.38, 1.36, 1.56, -0.065, 'PBX 9168525', { fondo: 0xe3e8de, tinta: 0x333333 });
  aviso('frente', 2.35, 3.38, 1.12, 1.32, -0.065, '322 797 2182', { fondo: 0xe3e8de, tinta: 0x333333 });
  // printed vegetables
  hoja(0.9, 1.5, 0.55, 0.45, -0.06, HOJA);
  hoja(1.5, 1.45, 0.6, 0.4, -0.06, VERDE);
  hoja(1.6, 1.15, 0.7, 0.1, -0.06, HOJA);
  fruta(1.45, 0.82, 0.55, 0.26, -0.06, VERDE);
  fruta(2.2, 0.75, 0.4, 0.2, -0.06, HOJA);
  fruta(1.45, 1.42, 0.32, 0.3, -0.07, ROJO);
  fruta(1.08, 1.12, 0.22, 0.24, -0.07, 0xd9482b);
  fruta(1.85, 1.1, 0.24, 0.2, -0.07, 0xc9302a);
  fruta(1.2, 0.78, 0.25, 0.18, -0.075, 0xe3b52e);
  fruta(1.7, 0.74, 0.22, 0.16, -0.075, 0xd98a2b);

  // slim pier beside the display
  caja(3.52, 3.68, 0, 3.06, -0.06, 0, 'liso', 0xd9dbdc);

  // ---------- tiled wall with tomato print ----------
  pano('frente', 3.76, 4.62, 0.1, 2.95, -0.015, 'liso', 0xd6d5d6);
  for (let i = 1; i < 7; i++)
    pano('frente', 3.76, 4.62, 0.1 + i * 0.41, 0.115 + i * 0.41, -0.02, 'liso', 0xb4b5b8);
  for (let i = 1; i < 3; i++)
    pano('frente', 3.76 + i * 0.287, 3.772 + i * 0.287, 0.1, 2.95, -0.02, 'liso', 0xb4b5b8);
  fruta(4.0, 2.6, 0.17, 0.17, -0.03, 0xb8283a);
  fruta(4.3, 2.54, 0.18, 0.17, -0.035, 0xc6334a);
  fruta(4.15, 2.36, 0.13, 0.12, -0.04, 0xa82034);
  hoja(4.0, 2.74, 0.35, 0.08, -0.045, VERDE);
  aviso('frente', 3.9, 4.15, 1.5, 1.85, -0.03, 'ABIERTO', { fondo: 0xf0f0ec, tinta: 0x444444 });
  pano('frente', 4.25, 4.5, 1.35, 1.7, -0.03, 'liso', 0xf0f0ec);

  // ---------- recessed entrance ----------
  pano('frente', 4.7, 7.1, 0, 2.7, 0.98, 'liso', 0x2b2830);
  pano('der', 0.02, 0.98, 0, 2.7, 4.715, 'liso', 0x8d8f92);
  pano('izq', 0.02, 0.98, 0, 2.7, 7.085, 'liso', 0x8d8f92);
  caja(4.7, 4.78, 0, 2.7, -0.04, 0.06, 'metal', 0x55585b);
  caja(7.02, 7.1, 0, 2.7, -0.04, 0.06, 'metal', 0x55585b);
  caja(4.7, 7.1, 2.62, 2.74, -0.04, 0.06, 'metal', 0x55585b);
  caja(4.78, 7.02, 2.4, 2.62, 0.1, 0.36, 'metal', 0x6e7174); // rolled shutter
  caja(4.78, 5.5, 0, 0.8, 0.5, 0.98, 'liso', 0x2f6b35);      // produce counters
  caja(6.35, 7.02, 0, 0.95, 0.5, 0.98, 'liso', 0x2f6b35);
  for (let i = 0; i < 4; i++) {
    caja(4.8 + i * 0.17, 4.94 + i * 0.17, 0.8, 0.92, 0.55, 0.95, 'liso', [ROJO, 0xe0a030, HOJA, 0xd9682b][i]);
  }

  // ---------- pier with small notices ----------
  aviso('frente', 7.2, 7.62, 2.45, 2.65, -0.02, 'JENAGRO', { fondo: 0x2b2d2f, tinta: 0xffffff });
  pano('frente', 7.22, 7.45, 2.05, 2.32, -0.02, 'liso', 0xf5f5f2);
  pano('frente', 7.22, 7.45, 1.7, 1.97, -0.02, 'liso', 0xc84a42);
  pano('frente', 7.22, 7.45, 1.35, 1.62, -0.02, 'liso', 0xf5f5f2);

  // ---------- right display window ----------
  ventana('frente', 7.8, 10.65, 0.4, 2.95, 0, { vidrio: 0x46565c, marco: 0xa4a7a8, grosor: 0.07, saliente: 0.08, nx: 2, ny: 1 });
  pano('frente', 7.87, 10.58, 0.47, 1.45, -0.09, 'liso', 0xdfe5d8);
  hoja(7.95, 1.0, 0.6, 0.3, -0.1, HOJA);
  hoja(9.6, 1.0, 0.7, 0.3, -0.1, VERDE);
  fruta(8.35, 0.88, 0.32, 0.3, -0.11, ROJO);
  fruta(8.9, 0.8, 0.3, 0.24, -0.11, 0xe08a2c);
  fruta(9.4, 0.88, 0.3, 0.3, -0.11, 0x7fa83a);
  fruta(9.95, 0.8, 0.32, 0.24, -0.11, 0xe3b52e);

  // plinth
  caja(0, 4.7, 0, 0.12, -0.04, 0, 'concreto', 0x8c8d8c);
  caja(7.1, W, 0, 0.12, -0.04, 0, 'concreto', 0x8c8d8c);

  // ---------- facade fittings ----------
  // downpipes at the left edge
  caja(0.12, 0.22, 3.17, 5.75, -0.1, 0, 'liso', 0xd4d6d7);
  caja(0.12, 0.22, 0.12, 3.06, -0.1, 0, 'liso', 0xd4d6d7);
  caja(0.32, 0.37, 3.17, 5.55, -0.05, 0, 'liso', 0xc4c6c8);
  // floodlights
  for (const x of [0.55, 3.45, 6.7, 10.4]) {
    caja(x + 0.12, x + 0.18, 5.52, 5.58, -0.3, 0, 'metal', NEGRO);
    caja(x, x + 0.3, 5.44, 5.56, -0.42, -0.24, 'metal', 0x3a3d40);
    pano('frente', x + 0.03, x + 0.27, 5.46, 5.54, -0.425, 'liso', 0xe9ecec);
  }
  // cable stapled along the wall
  caja(4.25, W, 5.18, 5.2, -0.025, 0, 'liso', 0x3b3d3f);
  caja(4.18, 4.3, 5.13, 5.25, -0.07, 0, 'metal', 0x55585b);

  // ---------- back ----------
  rejilla(0.8, W - 0.8, 3.7, 4.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.1, { vidrio: 0x55656d, marco: 0x9a9d9f, nx: 2, saliente: 0.05 });
  }, { margenX: 0.45, margenY: 0 });
  pano('fondo', 1.2, 2.2, 0, 2.15, D, 'metal', 0x6c7073);
  pano('fondo', 0, W, 3.05, 3.15, D, 'concreto', GRIS);

  // blank party walls: slab line
  pano('izq', 0, D, 3.05, 3.15, 0, 'concreto', GRIS);
  pano('der', 0, D, 3.05, 3.15, W, 'concreto', GRIS);
}
