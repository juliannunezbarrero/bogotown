export const medidas = { ancho: 40.4, fondo: 37.0, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedfda, ZOCALO = 0x8f908b, LOSA = 0xc9cbc8, AZUL = 0x4a6684;
  const CUB = 0x8b8c88, VID = 0x35434b, MARCO = 0xe9eae6, OSC = 0x3c4144, MADERA = 0x5b4030;
  const H = 3.3, T = 3.7, H2 = 6.5, T2 = 6.9;

  // Ground floor: walls and plinth, following the stepped lot outline
  const muros = [
    [16.8, 21.0, 0.4, 36.6],
    [2.8, 16.8, 8.9, 36.6],
    [21.0, 39.9, 16.1, 36.6],
    [0.4, 2.8, 31.0, 36.6]
  ];
  for (const [x0, x1, z0, z1] of muros) {
    caja(x0, x1, 0, H, z0, z1, 'liso', BLANCO);
    caja(x0 - 0.04, x1 + 0.04, 0, 0.35, z0 - 0.04, z1 + 0.04, 'concreto', ZOCALO);
  }

  // Flat roof slabs with projecting eaves
  const losas = [
    [16.45, 21.35, 0.05, 36.95],
    [2.4, 16.45, 8.5, 36.95],
    [21.35, 40.25, 15.75, 36.95],
    [0.05, 2.4, 30.6, 36.95]
  ];
  for (const [x0, x1, z0, z1] of losas) {
    caja(x0, x1, H, T, z0, z1, 'liso', LOSA);
    techo(x0 + 0.15, x1 - 0.15, z0 + 0.15, z1 - 0.15, T + 0.02, 'concreto', CUB);
  }

  // Blue fascia line on the visible eaves
  pano('frente', 16.45, 21.35, H + 0.05, H + 0.2, 0.03, 'liso', AZUL);
  pano('frente', 2.4, 16.45, H + 0.05, H + 0.2, 8.48, 'liso', AZUL);
  pano('frente', 21.35, 40.25, H + 0.05, H + 0.2, 15.73, 'liso', AZUL);
  pano('izq', 0.05, 8.5, H + 0.05, H + 0.2, 16.43, 'liso', AZUL);
  pano('der', 0.05, 15.75, H + 0.05, H + 0.2, 21.37, 'liso', AZUL);

  // Set-back upper storey
  const ux0 = 8, ux1 = 32, uz0 = 18.5, uz1 = 33.5;
  caja(ux0, ux1, T, H2, uz0, uz1, 'liso', BLANCO);
  caja(ux0 - 0.4, ux1 + 0.4, H2, T2, uz0 - 0.4, uz1 + 0.4, 'liso', LOSA);
  techo(ux0 - 0.2, ux1 + 0.2, uz0 - 0.2, uz1 + 0.2, T2 + 0.02, 'concreto', CUB);
  pano('frente', ux0 - 0.4, ux1 + 0.4, H2 + 0.08, H2 + 0.23, uz0 - 0.42, 'liso', AZUL);

  // Evenly spaced windows along a wall
  const fila = (cara, a0, a1, y0, y1, p, n, ancho, nx) => {
    const paso = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const c = a0 + paso * (i + 0.5);
      ventana(cara, c - ancho / 2, c + ancho / 2, y0, y1, p, { vidrio: VID, marco: MARCO, nx: nx, ny: 1 });
      if (y0 > 0.6) {
        const s = 0.1, b0 = c - ancho / 2 - 0.1, b1 = c + ancho / 2 + 0.1;
        if (cara === 'frente') caja(b0, b1, y0 - 0.1, y0, p - s, p + 0.02, 'concreto', LOSA);
        if (cara === 'fondo') caja(b0, b1, y0 - 0.1, y0, p - 0.02, p + s, 'concreto', LOSA);
        if (cara === 'izq') caja(p - s, p + 0.02, y0 - 0.1, y0, b0, b1, 'concreto', LOSA);
        if (cara === 'der') caja(p - 0.02, p + s, y0 - 0.1, y0, b0, b1, 'concreto', LOSA);
      }
    }
  };

  // Front faces
  fila('frente', 3.0, 16.6, 0.45, 2.8, 8.9, 4, 2.7, 3);
  fila('frente', 21.4, 39.7, 0.45, 2.8, 16.1, 5, 2.9, 3);
  fila('frente', ux0 + 0.3, ux1 - 0.3, 4.4, 6.1, uz0, 7, 2.4, 2);

  // Front wing: entrance door, sidelight and window
  caja(17.15, 18.45, 0, 2.6, 0.32, 0.42, 'liso', MARCO);
  pano('frente', 17.25, 18.35, 0.05, 2.5, 0.3, 'liso', MADERA);
  caja(18.12, 18.18, 1.0, 1.4, 0.24, 0.31, 'metal', 0xb5b8ba);
  ventana('frente', 18.7, 20.7, 0.45, 2.6, 0.4, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  caja(17.0, 18.6, 0, 0.14, 0.05, 0.4, 'concreto', ZOCALO);

  // Front wing sides
  fila('izq', 0.8, 8.4, 0.9, 2.6, 16.8, 2, 2.2, 2);
  fila('der', 0.8, 15.6, 0.9, 2.6, 21.0, 4, 2.2, 2);

  // Outer sides
  fila('izq', 9.4, 30.4, 0.9, 2.6, 2.8, 5, 2.0, 2);
  fila('izq', 31.3, 36.3, 1.2, 2.5, 0.4, 1, 1.8, 2);
  fila('der', 16.6, 36.2, 0.9, 2.6, 39.9, 5, 2.0, 2);
  fila('izq', uz0 + 0.4, uz1 - 0.4, 4.6, 6.0, ux0, 4, 1.8, 2);
  fila('der', uz0 + 0.4, uz1 - 0.4, 4.6, 6.0, ux1, 4, 1.8, 2);
  fila('frente', 0.5, 2.7, 1.2, 2.5, 31.0, 1, 1.2, 1);

  // Back
  fila('fondo', 1.0, 18.4, 0.9, 2.6, 36.6, 5, 2.0, 2);
  fila('fondo', 21.4, 39.4, 0.9, 2.6, 36.6, 5, 2.0, 2);
  pano('fondo', 19.2, 20.4, 0.05, 2.4, 36.66, 'metal', OSC);
  fila('fondo', ux0 + 0.3, ux1 - 0.3, 4.6, 6.0, uz1, 7, 1.9, 2);

  // Rooftop details
  caja(25, 28, T2, 7.4, 26, 29, 'concreto', LOSA);
  caja(12, 15, T2, 7.15, 24, 26, 'metal', 0xa3a8aa);
  techo(12.15, 14.85, 24.15, 25.85, 7.17, 'vidrio', VID);
  caja(18, 20, T, 4.05, 5, 8, 'metal', 0xa3a8aa);
  techo(18.15, 19.85, 5.15, 7.85, 4.07, 'vidrio', VID);
}
