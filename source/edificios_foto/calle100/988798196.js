export const medidas = { ancho: 12.7, fondo: 40.8, alto: 13.1 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb5714e, LAD2 = 0x9c5a3e, GRIS = 0x989b9d, CORN = 0xaeb3b6, CREMA = 0xd6ccb2;
  const AZUL = 0x3b4c59, VID = 0x66747c, BLANCO = 0xe2e2dc, OSC = 0x33383b;
  const H = 2.6, N = 4, YR = H * N;

  // Massing, following the stepped outline: [x0, x1, z0, z1]
  const seg = [
    [1.7, 11.65, 0.3, 5.7],
    [0.25, 11.5, 5.7, 14.5],
    [1.8, 11.3, 14.5, 26.3],
    [0.25, 11.1, 26.3, 34.2],
    [1.25, 10.95, 34.2, 40.55]
  ];
  for (const [x0, x1, z0, z1] of seg) {
    caja(x0, x1, 0, YR, z0, z1, 'ladrillo', LAD);
    // plinth, floor bands and cornice
    caja(x0 - 0.04, x1 + 0.03, 0, 0.3, z0 - 0.04, z1 + 0.04, 'concreto', 0x85868a);
    for (let f = 1; f < N; f++) {
      caja(x0 - 0.05, x1 + 0.04, f * H - 0.12, f * H + 0.12, z0 - 0.05, z1 + 0.05, 'concreto', GRIS);
    }
    caja(x0 - 0.12, x1 + 0.05, YR - 0.1, YR + 0.12, z0 - 0.12, z1 + 0.12, 'liso', 0x596168);
    caja(x0 - 0.22, x1 + 0.08, YR + 0.12, YR + 0.42, z0 - 0.2, z1 + 0.18, 'concreto', CORN);
    techo(x0, x1, z0, z1, YR + 0.43, 'concreto', 0x85837d);
  }

  // Window column on a long side, with cream spandrels
  function colIzq(z0, z1, p, nx) {
    for (let f = 0; f < N; f++) {
      const y = f * H;
      caja(p - 0.04, p + 0.05, y + 0.32, y + 0.98, z0, z1, 'liso', CREMA);
      ventana('izq', z0, z1, y + 0.98, y + 2.42, p, { vidrio: VID, marco: BLANCO, nx: nx, ny: 1 });
    }
  }
  function colDer(z0, z1, p, nx) {
    for (let f = 0; f < N; f++) {
      const y = f * H;
      caja(p - 0.05, p + 0.03, y + 0.32, y + 0.98, z0, z1, 'liso', CREMA);
      ventana('der', z0, z1, y + 0.98, y + 2.42, p, { vidrio: VID, marco: BLANCO, nx: nx, ny: 1 });
    }
  }
  function pilIzq(z0, z1, p) {
    caja(p - 0.06, p + 0.05, 0, YR - 0.1, z0, z1, 'concreto', GRIS);
  }

  // Left long facade
  colIzq(2.4, 3.8, 1.7, 2);
  pilIzq(0.26, 0.5, 1.7);
  pilIzq(4.5, 4.7, 1.7);
  // front projecting bay
  colIzq(5.95, 6.95, 0.25, 1);
  colIzq(8.25, 11.05, 0.25, 4);
  colIzq(11.4, 14.2, 0.25, 4);
  pilIzq(5.66, 5.86, 0.25);
  pilIzq(11.1, 11.35, 0.25);
  pilIzq(14.27, 14.54, 0.25);
  // recessed middle stretch
  colIzq(15.5, 16.7, 1.8, 2);
  colIzq(18.2, 19.7, 1.8, 2);
  colIzq(22.2, 23.6, 1.8, 2);
  colIzq(24.7, 25.8, 1.8, 2);
  pilIzq(20.85, 21.05, 1.8);
  // rear projecting bay
  colIzq(26.6, 27.6, 0.25, 1);
  colIzq(28.2, 31.0, 0.25, 4);
  colIzq(31.3, 33.9, 0.25, 4);
  pilIzq(26.26, 26.46, 0.25);
  pilIzq(31.04, 31.26, 0.25);
  pilIzq(33.97, 34.24, 0.25);
  // rear stretch
  colIzq(35.0, 36.1, 1.25, 2);
  colIzq(38.4, 39.8, 1.25, 2);
  pilIzq(40.35, 40.58, 1.25);

  // Right long facade (inferred, same rhythm)
  colDer(2.4, 3.8, 11.65, 2);
  colDer(7.0, 9.4, 11.5, 3);
  colDer(10.8, 13.2, 11.5, 3);
  colDer(15.6, 16.8, 11.3, 2);
  colDer(18.4, 19.8, 11.3, 2);
  colDer(22.2, 23.6, 11.3, 2);
  colDer(27.4, 29.8, 11.1, 3);
  colDer(31.0, 33.4, 11.1, 3);
  colDer(36.6, 38.0, 10.95, 2);

  // Main (street) facade: blank brick at left, windows and balconies at right
  const F = 0.3;
  caja(1.64, 1.95, 0, YR - 0.1, F - 0.06, F + 0.05, 'concreto', GRIS);
  for (let f = 1; f < N; f++) {
    const y = f * H;
    const base = f > 1 ? 0.14 : 0.85;
    ventana('frente', 6.0, 7.25, y + base, y + 2.35, F, { vidrio: VID, marco: BLANCO, nx: 2, ny: 1, grosor: 0.09 });
    ventana('frente', 9.7, 10.95, y + base, y + 2.35, F, { vidrio: VID, marco: BLANCO, nx: 2, ny: 1, grosor: 0.09 });
    if (f > 1) {
      // balcony: slab, solid blue-grey parapets, light coping
      caja(5.8, 11.6, y - 0.14, y + 0.1, -0.7, F, 'concreto', GRIS);
      caja(5.8, 11.6, y + 0.02, y + 0.92, -0.76, -0.64, 'liso', AZUL);
      caja(5.8, 5.9, y + 0.02, y + 0.92, -0.66, F, 'liso', AZUL);
      caja(11.5, 11.6, y + 0.02, y + 0.92, -0.66, F, 'liso', AZUL);
      caja(5.78, 11.62, y + 0.92, y + 0.98, -0.79, -0.61, 'metal', GRIS);
    }
  }

  // Entrance canopy and ground floor
  caja(3.4, 11.6, 2.42, 2.86, -0.95, F, 'liso', AZUL);
  caja(3.35, 11.63, 2.86, 2.93, -1.0, F, 'concreto', GRIS);
  caja(11.3, 11.6, 0, 2.42, -0.85, F, 'ladrillo', LAD);
  caja(3.5, 3.8, 0, 2.42, -0.85, F, 'ladrillo', LAD);
  ventana('frente', 4.4, 5.8, 0.95, 2.25, F, { vidrio: VID, marco: BLANCO, nx: 2, ny: 1 });
  caja(7.1, 9.3, 0, 0.12, -0.6, F, 'concreto', GRIS);
  ventana('frente', 7.3, 9.1, 0.12, 2.3, F, { vidrio: 0x4d5a60, marco: BLANCO, nx: 3, ny: 1, grosor: 0.09 });
  ventana('frente', 9.7, 10.95, 0.95, 2.25, F, { vidrio: VID, marco: BLANCO, nx: 2, ny: 1 });

  // Rear facade (inferred)
  const B = 40.55;
  for (let f = 0; f < N; f++) {
    const y = f * H;
    for (const [a, b] of [[2.6, 4.0], [5.5, 6.7], [8.2, 9.6]]) {
      caja(a, b, y + 0.32, y + 0.98, B - 0.05, B + 0.03, 'liso', CREMA);
      ventana('fondo', a, b, y + 0.98, y + 2.42, B, { vidrio: VID, marco: BLANCO, nx: 2, ny: 1 });
    }
  }

  // Roof: two brick tank enclosures, flared towards the top
  const T = YR + 0.4;
  for (const [z0, z1] of [[8.2, 11.4], [27.0, 30.2]]) {
    const x0 = 4.0, x1 = 7.4, e = 0.22;
    caja(x0, x1, T, T + 0.5, z0, z1, 'concreto', 0xb3aa9b);
    const y0 = T + 0.5, y1 = T + 0.8;
    cuad([x0, y0, z0], [x1, y0, z0], [x1 + e, y1, z0 - e], [x0 - e, y1, z0 - e], 'ladrillo', LAD2);
    cuad([x0, y0, z1], [x1, y0, z1], [x1 + e, y1, z1 + e], [x0 - e, y1, z1 + e], 'ladrillo', LAD2);
    cuad([x0, y0, z0], [x0, y0, z1], [x0 - e, y1, z1 + e], [x0 - e, y1, z0 - e], 'ladrillo', LAD2);
    cuad([x1, y0, z0], [x1, y0, z1], [x1 + e, y1, z1 + e], [x1 + e, y1, z0 - e], 'ladrillo', LAD2);
    caja(x0, x1, y0, y1, z0, z1, 'ladrillo', LAD2);
    caja(x0 - e, x1 + e, y1, T + 1.75, z0 - e, z1 + e, 'ladrillo', LAD2);
    // dark water tanks showing above the enclosure
    caja(4.5, 5.6, T + 1.75, T + 2.1, z0 + 0.5, z0 + 1.6, 'liso', OSC);
    caja(4.7, 5.4, T + 2.1, T + 2.2, z0 + 0.7, z0 + 1.4, 'liso', OSC);
    caja(6.1, 7.0, T + 1.75, T + 1.98, z0 + 1.6, z0 + 2.5, 'liso', OSC);
  }

  // Small capped vents near the long left edge
  for (const [x, z] of [[1.0, 13.7], [1.0, 33.2], [2.6, 20.5], [8.8, 17.5], [8.8, 36.5]]) {
    caja(x, x + 0.7, T, T + 0.45, z, z + 0.7, 'ladrillo', LAD2);
    caja(x - 0.1, x + 0.8, T + 0.45, T + 0.55, z - 0.1, z + 0.8, 'concreto', GRIS);
    caja(x + 0.12, x + 0.58, T + 0.55, T + 0.72, z + 0.12, z + 0.58, 'liso', OSC);
    caja(x - 0.05, x + 0.75, T + 0.72, T + 0.8, z - 0.05, z + 0.75, 'concreto', GRIS);
  }
}
