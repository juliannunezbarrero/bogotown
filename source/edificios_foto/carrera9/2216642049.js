export const medidas = { ancho: 14.4, fondo: 14.5, alto: 35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BE = 0xbdb596, BE2 = 0xcac3a6, BR = 0xa2674c, BR2 = 0x96593f;
  const NEG = 0x24211f, REJ = 0x3a2b26, LOSA = 0x9c9482, CUB = 0x8a877f;
  const N = 12, FH = 2.55, H = N * FH, P = H + 0.55;
  const vid = [0x39444b, 0x8f999c, 0x56636a, 0xa7aeac, 0x465158, 0x7b878b];
  const tono = (a, b) => vid[(a * 5 + b * 3 + ((a * b) % 4)) % vid.length];

  // ---------- Main volumes ----------
  caja(1.6, 12.8, 0, H, 0.75, 5.6, 'concreto', BE);
  caja(5.4, 9.0, 0, H, 0.3, 0.75, 'concreto', BE2);
  caja(4.2, 10.3, 0, H, 5.6, 8.9, 'concreto', BE);
  caja(0, 14.4, 0, H, 8.9, 12.2, 'concreto', BE);
  caja(1.6, 12.8, 0, H, 12.2, 14.1, 'ladrillo', BR);

  // Oblique rear corners
  cuad([0, 0, 12.2], [1.6, 0, 14.1], [1.6, P, 14.1], [0, P, 12.2], 'ladrillo', BR);
  cuad([14.4, 0, 12.2], [12.8, 0, 14.1], [12.8, P, 14.1], [14.4, P, 12.2], 'ladrillo', BR);
  cuad([0, H, 12.2], [1.6, H, 14.1], [1.6, H, 13.15], [1.6, H, 12.2], 'concreto', CUB);
  cuad([14.4, H, 12.2], [12.8, H, 14.1], [12.8, H, 13.15], [12.8, H, 12.2], 'concreto', CUB);

  // ---------- Brick piers on the main facade ----------
  caja(1.6, 2.8, 0, P, 0.4, 0.8, 'ladrillo', BR);
  caja(11.6, 12.8, 0, P, 0.4, 0.8, 'ladrillo', BR);
  caja(4.1, 5.4, 0, H + 1.4, 0, 1.3, 'ladrillo', BR);
  caja(9.0, 10.3, 0, H + 1.4, 0, 1.3, 'ladrillo', BR);
  for (const x of [4.1, 9.0]) {
    caja(x + 0.25, x + 1.05, H + 0.95, H + 1.2, -0.03, 0.1, 'liso', 0x4b3a32);
  }
  // The side walls are beige right up to the brick corner
  pano('izq', 0.42, 0.82, 0, P, 1.59, 'concreto', BE);
  pano('der', 0.42, 0.82, 0, P, 12.81, 'concreto', BE);

  // ---------- Balcony bays ----------
  const bahias = [
    { a: 2.8, b: 4.1, zi: 0.4, zd: 0 },
    { a: 10.3, b: 11.6, zi: 0, zd: 0.4 }
  ];
  bahias.forEach((q, k) => {
    for (let f = 0; f < N; f++) {
      const y = f * FH;
      const balcon = f >= 2 && f % 2 === 0;
      if (balcon) {
        const x0 = q.a - 0.16, x1 = q.b + 0.16, zf = -0.68;
        ventana('frente', q.a + 0.04, q.b - 0.04, y + 0.1, y + 2.0, 0.75,
          { vidrio: tono(f, k), marco: NEG, nx: 2, ny: 1 });
        caja(x0, x1, y - 0.12, y + 0.06, zf, 0.76, 'concreto', LOSA);
        caja(x0 + 0.12, x1 - 0.12, y - 0.24, y - 0.12, zf + 0.12, 0.76, 'concreto', 0x837b6b);
        baranda('frente', x0, x1, y + 0.06, zf + 0.04, { alto: 0.95, color: REJ, cada: 0.15 });
        baranda('izq', zf + 0.04, q.zi, y + 0.06, x0 + 0.04, { alto: 0.95, color: REJ, cada: 0.16 });
        baranda('der', zf + 0.04, q.zd, y + 0.06, x1 - 0.04, { alto: 0.95, color: REJ, cada: 0.16 });
        // second, slightly lower handrail
        caja(x0, x1, y + 0.82, y + 0.87, zf, zf + 0.06, 'metal', REJ);
      } else {
        ventana('frente', q.a + 0.04, q.b - 0.04, y + 0.75, y + 2.28, 0.75,
          { vidrio: tono(f + 2, k + 1), marco: NEG, nx: 2, ny: 1 });
        pano('frente', q.a, q.b, y + 0.02, y + 0.7, 0.735, 'liso', BE2);
      }
    }
    // Beige box crowning the bay
    caja(q.a - 0.1, q.b + 0.1, H - 0.2, P + 0.1, 0.1, 0.9, 'concreto', BE);
  });

  // ---------- Wide central windows ----------
  caja(7.12, 7.28, 0, H, 0.1, 0.32, 'concreto', BE2);
  for (let f = 0; f < N; f++) {
    const y = f * FH;
    for (let i = 0; i < 2; i++) {
      const a = i === 0 ? 5.46 : 7.3, b = i === 0 ? 7.1 : 8.94;
      ventana('frente', a, b, y + 0.18, y + 2.36, 0.3,
        { vidrio: tono(f + i, i + 2), marco: NEG, nx: 2, ny: 1 });
      // horizontal rail of the lower fixed pane
      caja(a, b, y + 0.74, y + 0.8, 0.22, 0.31, 'metal', NEG);
    }
    if (f > 0) {
      caja(5.4, 9.0, y - 0.14, y + 0.12, -0.02, 0.32, 'concreto', BE2);
      caja(5.32, 9.08, y + 0.02, y + 0.09, -0.16, 0.0, 'concreto', LOSA);
      baranda('frente', 5.32, 9.08, y + 0.09, -0.12, { alto: 0.68, color: REJ, cada: 0.17 });
    } else {
      baranda('frente', 5.4, 9.0, 0, 0.12, { alto: 2.2, color: NEG, cada: 0.3 });
    }
  }
  caja(5.4, 9.0, H - 0.14, P, 0.05, 0.4, 'concreto', BE);

  // ---------- Beige sides and light wells ----------
  for (let f = 0; f < N; f++) {
    const y = f * FH, y0 = y + 0.85, y1 = y + 2.2;
    // facing the street, on the shoulders of the rear wing
    ventana('frente', 0.55, 1.8, y0, y1, 8.9, { vidrio: tono(f, 1), marco: NEG, nx: 2, ny: 1 });
    ventana('frente', 12.6, 13.85, y0, y1, 8.9, { vidrio: tono(f, 4), marco: NEG, nx: 2, ny: 1 });
    // inside the wells
    ventana('izq', 7.2, 8.5, y0, y1, 4.2, { vidrio: tono(f, 2), marco: NEG, nx: 2, ny: 1 });
    ventana('der', 7.2, 8.5, y0, y1, 10.3, { vidrio: tono(f, 5), marco: NEG, nx: 2, ny: 1 });
    // rear column on the outer side walls
    ventana('izq', 11.05, 11.95, y0, y1, 0.07, { vidrio: tono(f, 3), marco: NEG, saliente: 0.04 });
    ventana('der', 11.05, 11.95, y0, y1, 14.33, { vidrio: tono(f, 0), marco: NEG, saliente: 0.04 });
    // small vents
    if (f > 0) {
      pano('frente', 1.05, 1.27, y + 0.3, y + 0.5, 8.885, 'liso', 0x3a342c);
      pano('frente', 13.13, 13.35, y + 0.3, y + 0.5, 8.885, 'liso', 0x3a342c);
    }
    // paired slot windows on alternate floors
    if (f % 2 === 1) {
      for (const z of [9.55, 10.15]) {
        pano('izq', z - 0.04, z + 0.34, y + 0.76, y + 2.14, -0.0 + 0.0, 'liso', NEG);
        pano('izq', z, z + 0.3, y + 0.8, y + 2.1, -0.01, 'vidrio', 0x465158);
        pano('der', z - 0.04, z + 0.34, y + 0.76, y + 2.14, 14.4, 'liso', NEG);
        pano('der', z, z + 0.3, y + 0.8, y + 2.1, 14.41, 'vidrio', 0x465158);
      }
    }
  }
  // Downpipes
  caja(0.28, 0.36, 0, H, 8.82, 8.92, 'metal', 0xaaa286);
  caja(14.04, 14.12, 0, H, 8.82, 8.92, 'metal', 0xaaa286);

  // ---------- Rear facade: inferred, same rhythm ----------
  for (const x of [2.8, 10.3]) pano('fondo', x, x + 1.3, 0, H, 14.115, 'concreto', BE);
  pano('fondo', 5.4, 9.0, 0, H, 14.115, 'concreto', BE2);
  for (let f = 0; f < N; f++) {
    const y = f * FH;
    ventana('fondo', 5.46, 7.1, y + 0.18, y + 2.36, 14.12, { vidrio: tono(f, 3), marco: NEG, nx: 2, ny: 1 });
    ventana('fondo', 7.3, 8.94, y + 0.18, y + 2.36, 14.12, { vidrio: tono(f, 1), marco: NEG, nx: 2, ny: 1 });
    ventana('fondo', 2.86, 4.04, y + 0.75, y + 2.28, 14.12, { vidrio: tono(f, 2), marco: NEG, nx: 2, ny: 1 });
    ventana('fondo', 10.36, 11.54, y + 0.75, y + 2.28, 14.12, { vidrio: tono(f, 5), marco: NEG, nx: 2, ny: 1 });
    if (f > 0) {
      caja(5.35, 9.05, y - 0.1, y + 0.08, 14.08, 14.36, 'concreto', LOSA);
      baranda('fondo', 5.4, 9.0, y + 0.08, 14.3, { alto: 0.68, color: REJ, cada: 0.45 });
    }
  }

  // ---------- Roof and parapets ----------
  techo(1.6, 12.8, 0.8, 5.6, H + 0.02, 'concreto', CUB);
  techo(4.2, 10.3, 5.6, 8.9, H + 0.02, 'concreto', CUB);
  techo(0, 14.4, 8.9, 12.2, H + 0.02, 'concreto', CUB);
  techo(1.6, 12.8, 12.2, 14.1, H + 0.02, 'concreto', CUB);
  const t = 0.16;
  const par = (x0, x1, z0, z1, mat, col) => caja(x0, x1, H - 0.02, P, z0, z1, mat, col);
  par(1.6, 1.6 + t, 0.8, 5.6, 'concreto', BE);
  par(12.8 - t, 12.8, 0.8, 5.6, 'concreto', BE);
  par(1.6, 4.2, 5.6 - t, 5.6, 'concreto', BE);
  par(10.3, 12.8, 5.6 - t, 5.6, 'concreto', BE);
  par(4.2, 4.2 + t, 5.6, 8.9, 'concreto', BE);
  par(10.3 - t, 10.3, 5.6, 8.9, 'concreto', BE);
  par(0, 4.2, 8.9, 8.9 + t, 'concreto', BE);
  par(10.3, 14.4, 8.9, 8.9 + t, 'concreto', BE);
  par(0, t, 8.9, 12.2, 'concreto', BE);
  par(14.4 - t, 14.4, 8.9, 12.2, 'concreto', BE);
  par(1.6, 12.8, 14.1 - t, 14.1, 'ladrillo', BR2);

  // Stair and lift housing
  const T = H + 2.3;
  caja(4.8, 9.2, H, T, 5.4, 9.6, 'concreto', BE);
  caja(4.7, 9.3, T, T + 0.14, 5.3, 9.7, 'concreto', 0xa79f85);
  pano('der', 6.8, 7.7, H + 0.1, H + 2.05, 9.215, 'metal', 0x5a554c);
  pano('izq', 6.6, 7.6, H + 1.2, H + 1.8, 4.785, 'vidrio', 0x465158);

  // Metal flues
  const ducto = (x, z, y1) => {
    caja(x - 0.16, x + 0.16, H, y1, z - 0.16, z + 0.16, 'metal', 0xb4b6b5);
    caja(x - 0.22, x + 0.22, y1, y1 + 0.16, z - 0.22, z + 0.22, 'metal', 0x9a9d9d);
  };
  ducto(4.55, 6.4, H + 3.7);
  ducto(3.4, 10.4, H + 3.2);
  ducto(9.5, 9.0, H + 2.9);

  // Antenna on the housing
  caja(7.47, 7.53, T + 0.1, 34.8, 6.17, 6.23, 'metal', 0x6d6d6b);
  caja(6.8, 8.2, 34.6, 34.64, 6.18, 6.22, 'metal', 0x6d6d6b);
  for (let i = 0; i < 5; i++) {
    const x = 6.88 + i * 0.3;
    caja(x, x + 0.03, 34.6, 34.64, 5.9, 6.5, 'metal', 0x6d6d6b);
  }
}
