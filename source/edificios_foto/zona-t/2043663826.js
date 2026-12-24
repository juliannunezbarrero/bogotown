export const medidas = { ancho: 10, fondo: 14.3, alto: 6.38 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10, D = 14.3, ZB = 11;
  const blanco = 0xe6e5e6, blanco2 = 0xd8d7d9, reja = 0xa9abac, marco = 0xd5d8d9;
  const vid = 0x59616a, negro = 0x25282a, teja = 0x9b6354, gris = 0x8d8e8c;

  // ---------- Main volumes ----------
  caja(0, W, 0, 3.0, 1.0, ZB, 'liso', blanco);
  caja(0, W, 3.0, 5.9, 0, ZB, 'liso', blanco);
  caja(0, W, 0, 3.1, ZB, D, 'liso', blanco2);

  // Parapets and coping
  caja(0, W, 5.9, 6.3, 0, 0.2, 'liso', blanco);
  caja(0, 0.18, 5.9, 6.3, 0.2, ZB, 'liso', blanco);
  caja(W - 0.18, W, 5.9, 6.3, 0.2, ZB, 'liso', blanco);
  caja(0.18, W - 0.18, 5.9, 6.3, ZB - 0.18, ZB, 'liso', blanco2);
  caja(0, W, 6.3, 6.38, -0.07, 0.24, 'concreto', 0xb9b8b6);
  caja(0, 0.22, 6.3, 6.35, 0.24, ZB, 'concreto', 0xb0afad);
  caja(W - 0.22, W, 6.3, 6.35, 0.24, ZB, 'concreto', 0xb0afad);

  // Low-pitched roof behind the parapet, with sheet ribs
  inclinado(0.18, W - 0.18, 6.18, 0.2, 5.94, ZB - 0.18, 'concreto', gris);
  for (let i = 1; i < 12; i++) {
    const x = 0.18 + i * 0.8;
    inclinado(x - 0.04, x + 0.04, 6.2, 0.2, 5.96, ZB - 0.18, 'concreto', 0x777876);
  }
  // Rear single-storey roof
  techo(0, W, ZB, D, 3.115, 'concreto', gris);
  caja(0, W, 3.1, 3.3, D - 0.15, D, 'liso', blanco2);
  caja(0, 0.15, 3.1, 3.3, ZB, D - 0.15, 'liso', blanco2);
  caja(W - 0.15, W, 3.1, 3.3, ZB, D - 0.15, 'liso', blanco2);

  // ---------- Upper floor: three groups of 3 x 3 panes ----------
  const grupos = [[0.6, 3.32], [3.46, 6.18], [6.32, 8.88]];
  for (const g of grupos) {
    ventana('frente', g[0], g[1], 4.18, 5.62, 0, {
      vidrio: vid, marco: marco, grosor: 0.06, saliente: 0.05, nx: 3, ny: 3
    });
  }
  // Mullion piers between groups, sill and lintel
  caja(3.32, 3.46, 4.18, 5.62, -0.07, 0, 'liso', blanco);
  caja(6.18, 6.32, 4.18, 5.62, -0.07, 0, 'liso', blanco);
  caja(0.52, 8.96, 4.1, 4.18, -0.1, 0, 'liso', 0xc5c4c5);
  caja(0.52, 8.96, 5.62, 5.67, -0.07, 0, 'liso', 0xcfcfd0);
  // Paper stuck to a middle pane
  pano('frente', 4.95, 5.45, 4.33, 4.62, -0.06, 'liso', 0xb9bcbc);

  // Weathered paint patches
  pano('frente', 9.0, 9.75, 5.5, 5.68, -0.008, 'concreto', 0xcfcccb);
  pano('frente', 9.05, 9.7, 4.02, 4.14, -0.008, 'concreto', 0xcdc9c7);
  pano('frente', 6.8, 7.5, 5.78, 5.88, -0.008, 'concreto', 0xd2cfce);

  // Graffiti and small vent box
  aviso('frente', 8.4, 9.24, 3.3, 3.8, -0.015, 'RORM13', {fondo: blanco, tinta: 0xc47a50});
  caja(9.3, 9.6, 3.22, 3.52, -0.04, 0, 'metal', 0xb5ae98);
  pano('frente', 9.34, 9.56, 3.26, 3.48, -0.045, 'liso', 0x38352a);

  // Slab edge shadow line
  caja(0, W, 3.0, 3.05, -0.02, 0, 'liso', 0xc3c2c3);

  // ---------- Recessed ground floor ----------
  const pilares = [[0, 0.6], [2.4, 3.3], [4.8, 5.45], [9.6, 10]];
  for (const q of pilares) caja(q[0], q[1], 0, 3.0, 0.25, 1.0, 'liso', blanco);

  // Shopfronts: low wall, glazing and horizontal-bar security grille
  function local(a, b, base, n) {
    caja(a, b, 0, 3.0, 0.62, 1.0, 'liso', blanco2);
    caja(a, b, 0, base, 0.42, 0.62, 'liso', blanco);
    ventana('frente', a, b, base, 2.98, 0.62, {
      vidrio: 0x737b80, marco: reja, grosor: 0.06, saliente: 0.05, nx: n, ny: 1
    });
    const filas = 17, h = (2.92 - base - 0.08) / (filas - 1);
    for (let i = 0; i < filas; i++) {
      const y = base + 0.06 + i * h;
      caja(a, b, y, y + 0.045, 0.36, 0.4, 'metal', reja);
    }
    for (let i = 0; i <= n; i++) {
      const x = a + 0.025 + (b - a - 0.05) * i / n;
      caja(x - 0.025, x + 0.025, base, 3.0, 0.4, 0.44, 'metal', reja);
    }
  }
  local(0.6, 2.4, 0.4, 3);
  local(5.45, 9.6, 0.55, 4);
  // Posters behind the large shop window
  pano('frente', 6.95, 7.45, 1.55, 2.2, 0.555, 'liso', 0x25282b);
  pano('frente', 7.5, 7.8, 1.55, 2.2, 0.555, 'liso', 0xc6c2b9);
  pano('frente', 7.85, 8.2, 1.65, 2.2, 0.555, 'liso', 0x34383a);

  // Entrance: recessed double metal door with grille
  ventana('frente', 3.3, 4.8, 0.3, 2.98, 1.0, {
    vidrio: 0x70777c, marco: reja, grosor: 0.07, saliente: 0.06, nx: 2, ny: 1
  });
  pano('frente', 3.37, 4.02, 0.35, 1.2, 0.93, 'metal', 0x9fa2a4);
  pano('frente', 4.08, 4.73, 0.35, 1.2, 0.93, 'metal', 0x9fa2a4);
  for (let i = 0; i < 15; i++) {
    const y = 0.42 + i * 0.175;
    caja(3.3, 4.8, y, y + 0.035, 0.84, 0.87, 'metal', reja);
  }
  for (const x of [3.33, 3.68, 4.05, 4.42, 4.77]) {
    caja(x - 0.025, x + 0.025, 0.3, 3.0, 0.87, 0.91, 'metal', reja);
  }
  caja(4.12, 4.16, 1.25, 1.55, 0.78, 0.87, 'metal', 0x55585a);
  aviso('frente', 3.85, 4.65, 2.5, 2.66, 0.83, 'KR 78-88', {fondo: 0xb4b7b8, tinta: 0x222222});
  aviso('frente', 4.92, 5.34, 2.58, 2.74, 0.235, '78-88', {fondo: blanco, tinta: 0x333333});

  // Black entrance step
  caja(2.4, 5.35, 0, 0.27, -0.12, 0.25, 'liso', negro);
  caja(3.3, 4.8, 0, 0.3, 0.25, 1.0, 'liso', negro);

  // ---------- Tiled forecourt and front fence ----------
  caja(0, W, 0, 0.08, -1.45, 0.25, 'ladrillo', teja);
  caja(5.45, 9.6, 0, 0.16, 0.12, 0.42, 'ladrillo', 0x8d594c);
  const zf = -1.38;
  for (const x of [1.3, 5.2, 9.93]) {
    caja(x - 0.04, x + 0.04, 0.08, 1.38, zf - 0.04, zf + 0.04, 'metal', reja);
  }
  for (let i = 0; i < 9; i++) {
    const y = 0.22 + i * 0.135;
    caja(1.3, 9.93, y, y + 0.045, zf - 0.02, zf + 0.02, 'metal', reja);
  }

  // ---------- Right side: exposed upper wall, stains ----------
  pano('der', 0.3, 1.5, 5.55, 5.75, W - 0.0, 'concreto', 0xcfcccb);
  // ---------- Rear facade ----------
  for (const g of [[1.0, 3.2], [4.0, 6.0], [6.8, 9.0]]) {
    ventana('fondo', g[0], g[1], 4.2, 5.5, ZB, {
      vidrio: vid, marco: marco, nx: 3, ny: 2
    });
  }
  ventana('fondo', 1.2, 3.4, 1.1, 2.4, D, {vidrio: vid, marco: marco, nx: 3, ny: 2});
  ventana('fondo', 6.4, 8.6, 1.1, 2.4, D, {vidrio: vid, marco: marco, nx: 3, ny: 2});
  pano('fondo', 4.4, 5.4, 0, 2.2, D, 'metal', 0x8c9093);
}
