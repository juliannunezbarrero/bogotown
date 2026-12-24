export const medidas = { ancho: 13.2, fondo: 6.0, alto: 3.12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe2e2da, VERDE = 0x43a080, VERDE2 = 0x2f7d63, REJA = 0xe9e6da;
  const VIDRIO = 0x77786a, SOFITO = 0xc9cbc2, REMATE = 0xc5d3cc, CUBIERTA = 0xa3a69f;
  const H = 2.45, F = 3.03, T = 3.12;

  // ---- Main volumes (single storey) ----
  caja(0.6, 12.2, 0, H, 2.9, 5.85, 'liso', BLANCO);
  caja(4.0, 8.7, 0, H, 0.6, 2.95, 'liso', BLANCO);

  // Right end: wall that widens towards the ground
  cuad([12.2, 0, 2.9], [12.95, 0, 2.9], [12.4, H, 2.9], [12.2, H, 2.9], 'liso', BLANCO);
  cuad([12.2, 0, 5.85], [12.95, 0, 5.85], [12.4, H, 5.85], [12.2, H, 5.85], 'liso', BLANCO);
  cuad([12.95, 0, 2.9], [12.95, 0, 5.85], [12.4, H, 5.85], [12.4, H, 2.9], 'liso', 0xd8d9d2);

  // ---- Flat roof with deep green fascia, following the lot outline ----
  const borde = [[3.0, 2.6], [3.5, 0.2], [9.2, 0.0], [9.3, 2.6], [13.1, 2.6], [13.2, 6.0], [0.0, 6.0], [0.4, 2.6]];
  for (let i = 0; i < borde.length; i++) {
    const a = borde[i], b = borde[(i + 1) % borde.length];
    cuad([a[0], H, a[1]], [b[0], H, b[1]], [b[0], F, b[1]], [a[0], F, a[1]], 'liso', VERDE);
    cuad([a[0], F, a[1]], [b[0], F, b[1]], [b[0], T, b[1]], [a[0], T, a[1]], 'metal', REMATE);
  }
  const losa = (y, mat, col) => {
    cuad([3.0, y, 2.6], [3.5, y, 0.2], [9.2, y, 0.0], [9.3, y, 2.6], mat, col);
    cuad([0.4, y, 2.6], [13.1, y, 2.6], [13.2, y, 6.0], [0.0, y, 6.0], mat, col);
  };
  losa(H, 'liso', SOFITO);
  losa(F, 'concreto', CUBIERTA);

  // Worn pale patch on the fascia, by the front corner
  cuad([9.215, 2.52, 0.3], [9.235, 2.52, 0.8], [9.235, 2.98, 0.8], [9.215, 2.98, 0.3], 'liso', 0xc9c8b8);

  // ---- Window grilles ----
  const rejaX = (a0, a1, y0, y1, p, n) => {
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.014, x + 0.014, y0, y1, p - 0.1, p - 0.07, 'metal', REJA);
    }
    for (let j = 0; j < 4; j++) {
      const y = y0 + (y1 - y0) * (j + 0.5) / 4;
      caja(a0, a1, y - 0.016, y + 0.016, p - 0.08, p, 'metal', REJA);
    }
  };
  const rejaZ = (z0, z1, y0, y1, p, n) => {
    for (let i = 0; i <= n; i++) {
      const z = z0 + (z1 - z0) * i / n;
      caja(p + 0.07, p + 0.1, y0, y1, z - 0.014, z + 0.014, 'metal', REJA);
    }
    for (let j = 0; j < 4; j++) {
      const y = y0 + (y1 - y0) * (j + 0.5) / 4;
      caja(p, p + 0.08, y - 0.016, y + 0.016, z0, z1, 'metal', REJA);
    }
  };

  // Wide front window, corner pier and side return window
  ventana('frente', 4.2, 8.35, 1.0, 2.38, 0.6, {vidrio: VIDRIO, marco: REJA, nx: 5, ny: 1});
  rejaX(4.27, 8.28, 1.02, 2.36, 0.6, 32);
  ventana('der', 0.95, 2.35, 1.0, 2.38, 8.7, {vidrio: VIDRIO, marco: REJA, nx: 2, ny: 1});
  rejaZ(1.02, 2.28, 1.02, 2.36, 8.7, 11);

  // Green projecting ledge wrapping the corner
  caja(4.0, 9.0, 0.74, 0.99, 0.28, 0.62, 'liso', VERDE2);
  caja(8.68, 9.0, 0.74, 0.99, 0.62, 2.6, 'liso', VERDE2);

  // Grey base course
  caja(3.98, 8.72, 0, 0.12, 0.57, 2.9, 'concreto', 0x9a9b94);
  caja(0.58, 12.2, 0, 0.12, 2.87, 5.87, 'concreto', 0x9a9b94);

  // ---- Left wing: recessed porch with barred opening ----
  ventana('frente', 0.95, 2.45, 0.5, 2.3, 2.9, {vidrio: 0x5f665f, marco: REJA, nx: 2, ny: 2});
  rejaX(1.02, 2.38, 0.52, 2.28, 2.9, 12);
  // Porch door
  caja(2.8, 3.7, 0, 2.15, 2.84, 2.92, 'metal', 0xd3d5cd);
  pano('frente', 2.88, 3.62, 0.12, 2.07, 2.835, 'metal', 0xb9bfb8);
  caja(3.5, 3.56, 1.0, 1.12, 2.79, 2.85, 'metal', 0x555a58);

  // Left side of the kiosk
  ventana('izq', 1.0, 2.3, 1.0, 2.3, 4.0, {vidrio: VIDRIO, marco: REJA, nx: 2, ny: 1});

  // ---- Inferred rear and left side ----
  ventana('izq', 3.6, 5.0, 1.2, 2.2, 0.6, {vidrio: VIDRIO, marco: REJA, nx: 2, ny: 1});
  ventana('fondo', 1.8, 3.2, 1.2, 2.2, 5.85, {vidrio: VIDRIO, marco: REJA, nx: 2, ny: 1});
  ventana('fondo', 4.6, 6.0, 1.2, 2.2, 5.85, {vidrio: VIDRIO, marco: REJA, nx: 2, ny: 1});
  ventana('fondo', 9.6, 10.6, 1.5, 2.2, 5.85, {vidrio: VIDRIO, marco: REJA, nx: 2, ny: 1});
  caja(7.4, 8.35, 0, 2.15, 5.83, 5.91, 'metal', 0xb9bfb8);
}
