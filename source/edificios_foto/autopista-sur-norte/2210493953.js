export const medidas = { ancho: 4.0, fondo: 13.1, alto: 3.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e2, BLANCO2 = 0xd2d5d4, NEGRO = 0x2b2d30, NEGRO2 = 0x1e2022;
  const VID = 0x46545a, VIDOSC = 0x2a3338, PISO = 0xa9a69e, GRIS = 0x77797a;
  const X0 = 0.2, X1 = 3.8, Z0 = 0.7, Z1 = 12.9, B = 0.12, T = 2.6, H = 3.5;

  // Base slab, main body and soffit
  caja(0, 4, 0, B, 0, 13.1, 'concreto', PISO);
  caja(X0, X1, B, T, Z0, Z1, 'liso', BLANCO);
  caja(0.04, 3.96, T, T + 0.1, 0.04, 13.06, 'liso', BLANCO2);

  // Deep charcoal fascia, standing above the roof as a parapet
  caja(0, 4, T + 0.04, H, 0, 0.12, 'metal', NEGRO);
  caja(0, 4, T + 0.04, H, 12.98, 13.1, 'metal', NEGRO);
  caja(0, 0.12, T + 0.04, H, 0.12, 12.98, 'metal', NEGRO);
  caja(3.88, 4, T + 0.04, H, 0.12, 12.98, 'metal', NEGRO);

  // Recessed flat roof
  caja(0.12, 3.88, T + 0.1, 3.15, 0.12, 12.98, 'concreto', 0x6d6f70);
  caja(1.4, 2.3, 3.15, 3.42, 8.6, 9.5, 'metal', 0xa5a8a8);

  // Fine panel joints on the fascia
  for (let i = 1; i < 4; i++) {
    pano('frente', i - 0.008, i + 0.008, T + 0.06, H - 0.02, -0.004, 'liso', NEGRO2);
    pano('fondo', i - 0.008, i + 0.008, T + 0.06, H - 0.02, 13.104 - 0.004, 'liso', NEGRO2);
  }

  // Main facade: white wall at left, tall glazing and door at right
  ventana('frente', 0.4, 1.35, 1.0, 2.4, Z0, {vidrio: VIDOSC, marco: BLANCO2, nx: 1, ny: 1});
  ventana('frente', 1.6, 2.65, B + 0.04, 2.5, Z0, {vidrio: VID, marco: BLANCO, nx: 1, ny: 2});
  ventana('frente', 2.68, 3.72, B + 0.04, 2.5, Z0, {vidrio: VID, marco: BLANCO, nx: 1, ny: 1});
  caja(2.8, 2.84, 1.0, 1.5, Z0 - 0.1, Z0, 'metal', GRIS);

  // White porch posts, with the leaning one near the right corner
  caja(1.75, 1.87, B, T, 0.16, 0.28, 'metal', BLANCO);
  caja(3.72, 3.84, B, T, 0.16, 0.28, 'metal', BLANCO);
  const a = 3.02, b = 3.34, w = 0.11;
  cuad([b, B, 0.16], [b + w, B, 0.16], [a + w, T, 0.16], [a, T, 0.16], 'metal', BLANCO);
  cuad([b, B, 0.27], [b + w, B, 0.27], [a + w, T, 0.27], [a, T, 0.27], 'metal', BLANCO);
  cuad([b, B, 0.16], [b, B, 0.27], [a, T, 0.27], [a, T, 0.16], 'metal', BLANCO2);
  cuad([b + w, B, 0.16], [b + w, B, 0.27], [a + w, T, 0.27], [a + w, T, 0.16], 'metal', BLANCO2);

  // Right side: long glazed showroom front
  ventana('der', 1.35, 2.55, B + 0.04, 2.5, X1, {vidrio: VIDOSC, marco: 0x3a3d40, nx: 1, ny: 1});
  ventana('der', 2.6, 3.8, B + 0.04, 2.5, X1, {vidrio: VIDOSC, marco: 0x3a3d40, nx: 1, ny: 1});
  ventana('der', 4.1, 5.0, B + 0.04, 2.5, X1, {vidrio: VID, marco: BLANCO2, nx: 1, ny: 1});
  ventana('der', 5.6, 6.6, B + 0.04, 2.45, X1, {vidrio: VIDOSC, marco: GRIS, nx: 1, ny: 1});
  ventana('der', 7.1, 8.9, B + 0.04, 2.5, X1, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  ventana('der', 8.95, 11.7, B + 0.04, 2.5, X1, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  caja(X1, X1 + 0.09, 1.0, 1.45, 8.05, 8.09, 'metal', GRIS);
  // Slim piers carrying the eave
  for (const z of [0.85, 5.25, 6.8, 11.85]) {
    caja(X1, X1 + 0.1, B, T, z, z + 0.12, 'liso', BLANCO2);
  }

  // Left side: mostly blank white wall with panel joints and high windows
  for (let i = 1; i < 6; i++) {
    const z = Z0 + i * (Z1 - Z0) / 6;
    caja(X0 - 0.015, X0, B, T, z - 0.015, z + 0.015, 'liso', 0xb9bcbb);
  }
  ventana('izq', 5.1, 6.4, 1.65, 2.35, X0, {vidrio: VIDOSC, marco: BLANCO2, nx: 2, ny: 1});
  ventana('izq', 9.2, 10.5, 1.65, 2.35, X0, {vidrio: VIDOSC, marco: BLANCO2, nx: 2, ny: 1});

  // Back: service door and small window
  caja(0.6, 1.5, B, 2.25, Z1, Z1 + 0.05, 'metal', GRIS);
  ventana('fondo', 2.2, 3.3, 1.3, 2.3, Z1, {vidrio: VIDOSC, marco: BLANCO2, nx: 2, ny: 1});
}
