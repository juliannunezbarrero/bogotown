export const medidas = { ancho: 13.6, fondo: 34.2, alto: 13.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.6, R = 0.35, ZB = 22;
  const crema = 0xcfc3a6, crema2 = 0xbfb296, junta = 0x988d76, lateral = 0xb9b09c;
  const azul = 0x1c2f86, azulOsc = 0x15246b, alu = 0xc9cdcd, oscuro = 0x34383a;
  const vid = 0x3f5f6e, vidOsc = 0x2a3a42;
  const rojo = 0xc8302b, amarillo = 0xf0b32c, blanco = 0xf2f2ee;

  // ---------- MASSING ----------
  caja(0, W, 0, 3.45, 1.0, ZB, 'concreto', lateral);
  caja(0, W, 3.45, 12.3, R, ZB, 'concreto', lateral);
  caja(0, W, 0, 3.5, ZB, 34.2, 'concreto', 0xa9a18f);
  // slab over the recessed ground floor
  caja(0, W, 3.22, 3.45, 0, 1.0, 'concreto', crema2);

  // ---------- UPPER FACADE: thick skin with real openings ----------
  // each window: [x0, x1, sill, head, nx]
  const pisos = [
    { y0: 3.45, y1: 6.75, v: [[0.4, 3.4, 4.75, 6.4, 2], [5.0, 6.4, 4.68, 6.4, 1], [6.9, 11.8, 4.3, 6.4, 3]] },
    { y0: 6.75, y1: 9.7, v: [[0.4, 3.4, 7.5, 9.3, 2], [5.0, 6.4, 8.35, 9.3, 1], [6.8, 11.8, 7.5, 9.3, 2]] },
    { y0: 9.7, y1: 12.3, v: [[0.4, 3.4, 10.35, 11.95, 2], [5.0, 6.4, 11.05, 11.95, 1], [6.8, 11.8, 10.3, 11.95, 2]] }
  ];
  pisos.forEach((f, k) => {
    let x = 0;
    for (const [a, b, s, h, nx] of f.v) {
      caja(x, a, f.y0, f.y1, 0, R, 'liso', crema);
      caja(a, b, f.y0, s, 0, R, 'liso', crema);
      caja(a, b, h, f.y1, 0, R, 'liso', crema);
      const grande = b - a > 2;
      ventana('frente', a, b, s, h, R, {
        vidrio: grande ? vid : vidOsc, marco: grande ? alu : oscuro, grosor: 0.06, nx: nx, ny: 1
      });
      // projecting sill
      caja(a - 0.05, b + 0.05, s - 0.08, s, -0.07, 0, 'concreto', crema2);
      // low aluminium rail in front of the wide windows
      if (grande) baranda('frente', a, b, s, 0.16, { alto: 0.36, color: 0xdfe2e0, cada: 1.25 });
      x = b;
    }
    caja(x, W, f.y0, f.y1, 0, R, 'liso', crema);

    // cladding joints
    const sill = f.v[2][2];
    for (let i = 1; i < 12; i++) {
      const jx = i * W / 12;
      pano('frente', jx - 0.012, jx + 0.012, f.y0 + 0.1, sill - 0.1, -0.012, 'liso', junta);
    }
    const jm = (sill + f.v[2][3]) / 2;
    [[3.45, 4.95], [11.85, W]].forEach(([a, b]) => {
      pano('frente', a, b, jm - 0.012, jm + 0.012, -0.012, 'liso', junta);
      pano('frente', a, b, sill - 0.012, sill + 0.012, -0.012, 'liso', junta);
      const m = (a + b) / 2;
      pano('frente', m - 0.012, m + 0.012, sill, f.y1 - 0.05, -0.012, 'liso', junta);
    });
    // floor line
    if (k > 0) caja(0, W, f.y0 - 0.05, f.y0 + 0.05, -0.09, 0, 'concreto', 0xa99d84);
  });

  // blue painted reveals of the deep top-floor opening
  pano('der', 0.02, R - 0.02, 10.32, 11.93, 6.812, 'liso', 0x4b7f92);
  pano('izq', 0.02, R - 0.02, 10.32, 11.93, 11.788, 'liso', 0x4b7f92);

  // "for rent" posters on the glass
  aviso('frente', 7.35, 10.0, 7.95, 8.38, 0.25, '3153824275', { fondo: 0xdfe8ea, tinta: 0x1d3f5c });
  aviso('frente', 9.42, 10.15, 8.5, 9.08, 0.25, 'SE ARRIENDA', { fondo: 0xb9d3e2, tinta: 0x24506e });
  aviso('frente', 0.5, 2.7, 7.93, 8.25, 0.25, '3153824275', { fondo: 0xdfe8ea, tinta: 0x1d3f5c });
  aviso('frente', 0.5, 1.5, 8.35, 9.0, 0.25, 'SE ARRIENDA', { fondo: 0xb9d3e2, tinta: 0x24506e });

  // downpipe and cables on the right edge
  caja(13.38, 13.48, 0, 12.3, -0.1, 0, 'metal', 0x6d6455);
  caja(13.22, 13.27, 3.45, 9.6, -0.05, 0, 'metal', 0x4a4238);

  // ---------- DOMINO'S (left ground floor) ----------
  const D = 6.85;
  caja(0, D, 3.15, 4.65, -0.4, 0, 'liso', azul);
  caja(0, D, 4.6, 4.68, -0.44, 0, 'liso', azulOsc);
  aviso('frente', 2.3, 5.55, 3.5, 4.35, -0.42, "Domino's", { fondo: azul, tinta: 0xffffff });
  // tilted domino tile
  const cx = 1.75, cy = 3.93;
  const rombo = (ox, oy, r, z, c) => cuad(
    [cx + ox - r, cy + oy, z], [cx + ox, cy + oy - r, z],
    [cx + ox + r, cy + oy, z], [cx + ox, cy + oy + r, z], 'liso', c);
  rombo(0, 0, 0.5, -0.415, blanco);
  cuad([cx - 0.44, cy, -0.425], [cx - 0.23, cy - 0.21, -0.425], [cx + 0.21, cy + 0.23, -0.425], [cx, cy + 0.44, -0.425], 'liso', 0xe0283a);
  cuad([cx - 0.2, cy - 0.24, -0.425], [cx, cy - 0.44, -0.425], [cx + 0.44, cy, -0.425], [cx + 0.24, cy + 0.2, -0.425], 'liso', 0x1377b8);
  rombo(-0.11, 0.11, 0.075, -0.435, blanco);
  rombo(0.0, -0.23, 0.07, -0.435, blanco);
  rombo(0.23, 0.0, 0.07, -0.435, blanco);

  // blue piers and wall around the recessed entrance
  caja(0, 0.6, 0, 3.22, 0, 1.0, 'liso', azul);
  caja(3.7, D, 0, 3.22, 0, 1.0, 'liso', azul);
  caja(0.6, 3.7, 2.75, 3.22, 0, 1.0, 'liso', azulOsc);
  ventana('frente', 0.6, 1.5, 0.1, 2.75, 1.0, { vidrio: vidOsc, marco: 0x22252a, ny: 2 });
  ventana('frente', 1.5, 2.9, 0.05, 2.75, 1.0, { vidrio: 0x1e282d, marco: 0x22252a, nx: 2 });
  ventana('frente', 2.9, 3.7, 0.1, 2.75, 1.0, { vidrio: vidOsc, marco: 0x22252a });
  aviso('frente', 0.75, 1.38, 1.75, 2.35, 0.9, 'PIZZA', { fondo: rojo, tinta: 0xffffff });
  aviso('frente', 3.0, 3.6, 1.2, 2.2, 0.9, 'MENU', { fondo: 0xe8e3dc, tinta: 0xb02a2a });
  // metal door and panel joints in the blue wall
  [4.35, 5.25, 5.3, 6.2].forEach(x => pano('frente', x - 0.015, x + 0.015, 0.05, 2.7, -0.012, 'liso', 0x101b52));
  pano('frente', 4.35, 6.2, 2.68, 2.72, -0.012, 'liso', 0x101b52);
  caja(5.12, 5.17, 1.0, 1.25, -0.05, 0, 'metal', alu);
  aviso('frente', 5.4, 6.05, 2.78, 3.02, -0.02, '63-16', { fondo: azul, tinta: 0xffffff });

  // ---------- LA REBAJA PLUS (right ground floor) ----------
  const L0 = D, L1 = 12.95;
  caja(L1, W, 0, 3.22, 0, 1.0, 'concreto', crema2);
  caja(L0, L1, 2.5, 3.22, -0.35, 1.0, 'liso', amarillo);
  // diagonal red stripes
  for (let i = 0; i < 12; i++) {
    const a = L0 + 0.05 + i * 0.5;
    cuad([a, 2.52, -0.362], [a + 0.24, 2.52, -0.362], [a + 0.5, 3.2, -0.362], [a + 0.26, 3.2, -0.362], 'liso', rojo);
  }
  aviso('frente', 7.75, 10.0, 2.65, 3.07, -0.38, 'la rebaja plus', { fondo: rojo, tinta: 0xffe9a0 });
  aviso('frente', 10.75, 12.6, 2.65, 3.07, -0.38, 'la rebaja plus', { fondo: rojo, tinta: 0xffe9a0 });
  caja(10.22, 10.28, 2.5, 3.22, -0.39, -0.35, 'metal', alu);

  // shopfront: display window, open entrance, glazed right part
  caja(L0, 8.7, 0, 0.35, 0.3, 1.0, 'liso', 0xa9a79f);
  caja(L0, 8.7, 0.35, 2.5, 0.4, 1.0, 'liso', 0x55595a);
  ventana('frente', L0, 8.7, 0.35, 2.5, 0.4, { vidrio: vid, marco: alu, nx: 2, ny: 2 });
  aviso('frente', 6.98, 8.55, 2.0, 2.35, 0.3, 'DROGUERIA', { fondo: 0x24383a, tinta: 0xffffff });
  pano('frente', 7.0, 7.65, 0.6, 1.35, 0.3, 'liso', 0xe6e4da);
  pano('frente', 7.9, 8.5, 0.6, 1.35, 0.3, 'liso', 0xd94a3a);
  ventana('frente', 8.7, 10.2, 0.03, 2.5, 1.0, { vidrio: 0x26323a, marco: alu, nx: 2 });
  caja(10.2, L1, 0, 2.5, 0.4, 1.0, 'liso', 0x55595a);
  ventana('frente', 10.2, L1, 0.05, 2.5, 0.4, { vidrio: vid, marco: alu, nx: 3 });
  pano('frente', 11.2, 12.0, 1.35, 1.75, 0.3, 'liso', blanco);
  // yellow / red warning strip
  for (let i = 0; i < 10; i++) {
    const a = 10.27 + i * 0.26;
    pano('frente', a, a + 0.26, 1.05, 1.2, 0.3, 'liso', i % 2 ? rojo : amarillo);
  }

  // ---------- CORNICE, PARAPETS, ROOF ----------
  caja(0, W, 12.3, 12.5, -0.35, 0.6, 'concreto', 0x9c9484);
  techo(0.2, W - 0.2, 0.6, ZB - 0.2, 12.33, 'concreto', 0x8a867d);
  caja(0, 0.2, 12.3, 12.6, 0.6, ZB, 'concreto', lateral);
  caja(W - 0.2, W, 12.3, 12.6, 0.6, ZB, 'concreto', lateral);
  caja(0.2, W - 0.2, 12.3, 12.6, ZB - 0.2, ZB, 'concreto', lateral);
  // brick chimney
  caja(3.35, 4.15, 12.3, 13.12, 1.6, 2.3, 'ladrillo', 0xa3563c);
  caja(3.27, 4.23, 13.12, 13.25, 1.52, 2.38, 'concreto', 0x8b8378);
  // stair head and skylight
  caja(5.2, 8.4, 12.3, 13.2, 12, 16, 'concreto', 0xb5ad9b);
  caja(5.1, 8.5, 13.2, 13.3, 11.9, 16.1, 'concreto', 0x8f897d);
  ventana('frente', 6.0, 7.6, 12.6, 13.05, 12, { vidrio: vidOsc, marco: alu, nx: 2 });
  caja(9.6, 11.4, 12.3, 12.65, 8, 10.5, 'metal', 0x9da2a3);
  techo(9.7, 11.3, 8.1, 10.4, 12.67, 'vidrio', 0x6d8791);

  // ---------- PARTY WALLS ----------
  [6.75, 9.7].forEach(y => {
    pano('izq', 0.4, ZB, y - 0.06, y + 0.06, -0.0, 'concreto', 0x9d9583);
    pano('der', 0.4, ZB, y - 0.06, y + 0.06, W, 'concreto', 0x9d9583);
  });

  // ---------- BACK ----------
  [[4.5, 6.2], [7.5, 9.2], [10.3, 11.9]].forEach(([a, b]) => {
    ventana('fondo', 0.8, 4.4, a, b, ZB, { vidrio: vid, marco: alu, nx: 3 });
    ventana('fondo', 5.9, 7.5, a + 0.7, b, ZB, { vidrio: vidOsc, marco: alu, nx: 2 });
    ventana('fondo', 9.0, 12.6, a, b, ZB, { vidrio: vid, marco: alu, nx: 3 });
    caja(0, W, b + 0.35, b + 0.45, ZB, ZB + 0.08, 'concreto', 0x9d9583);
  });
  // low rear volume
  techo(0.2, W - 0.2, ZB + 0.1, 34.0, 3.53, 'concreto', 0x858177);
  caja(0, 0.2, 3.5, 3.9, ZB, 34.2, 'concreto', 0xa9a18f);
  caja(W - 0.2, W, 3.5, 3.9, ZB, 34.2, 'concreto', 0xa9a18f);
  caja(0.2, W - 0.2, 3.5, 3.9, 34.0, 34.2, 'concreto', 0xa9a18f);
  caja(4.8, 8.8, 3.5, 3.85, 26, 30, 'metal', 0x9da2a3);
  techo(4.9, 8.7, 26.1, 29.9, 3.87, 'vidrio', 0x6d8791);
  ventana('fondo', 1.2, 4.2, 1.1, 2.6, 34.13, { vidrio: vidOsc, marco: alu, nx: 3 });
  ventana('fondo', 9.4, 12.4, 1.1, 2.6, 34.13, { vidrio: vidOsc, marco: alu, nx: 3 });
}
