export const medidas = { ancho: 20, fondo: 27, alto: 7.32 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 20, D = 27, G = 0.7, P = 0.2;
  const blanco = 0xe4e4e2, blanco2 = 0xd9dadb, rojo = 0xd9272e, junta = 0x2b2c2e;
  const vid = 0x4a565a, marco = 0x8d9496, gris = 0x85898c;

  // Main volume
  caja(0, W, 0, 6.7, G, D, 'liso', blanco2);
  techo(0.25, W - 0.25, G, D - 0.25, 6.72, 'concreto', 0x8c8c88);

  // Front fascia and perimeter parapets
  caja(0, W, 5.4, 7.24, 0, G, 'liso', blanco);
  caja(0, 0.25, 6.7, 7.24, G, D, 'liso', blanco2);
  caja(W - 0.25, W, 6.7, 7.24, G, D, 'liso', blanco2);
  caja(0.25, W - 0.25, 6.7, 7.24, D - 0.25, D, 'liso', blanco2);
  // Coping
  caja(0, W, 7.24, 7.32, -0.05, G + 0.05, 'metal', 0xb4b7b9);
  caja(0, 0.3, 7.24, 7.3, G + 0.05, D, 'metal', 0xb4b7b9);
  caja(W - 0.3, W, 7.24, 7.3, G + 0.05, D, 'metal', 0xb4b7b9);
  caja(0.3, W - 0.3, 7.24, 7.3, D - 0.3, D, 'metal', 0xb4b7b9);

  // Fascia joints: one dark expansion joint and faint panel seams
  pano('frente', 18.78, 18.88, 5.4, 7.24, -0.012, 'liso', junta);
  for (const x of [4.1, 7.7, 11.45, 15.1]) {
    pano('frente', x, x + 0.02, 5.4, 7.24, -0.01, 'liso', 0xc3c5c6);
  }

  // Front piers
  const piers = [[0, 1.15], [5.4, 6.75], [11.45, 12.8], [17.9, W]];
  for (const [a, b] of piers) {
    caja(a, b, 0, 5.4, P, G, 'liso', blanco);
    pano('frente', a, b, 0, 0.1, P - 0.01, 'liso', 0xb5b5b1);
  }
  pano('frente', 19.5, 19.53, 0, 5.4, P - 0.012, 'liso', 0x6d6f70);

  // Bay 1: white service portal with louvred metal doors, glass beside it
  caja(1.15, 3.35, 2.65, 3.1, 0.3, G, 'liso', blanco);
  caja(3.0, 3.35, 0, 2.65, 0.3, G, 'liso', blanco);
  pano('frente', 1.15, 3.0, 0, 2.65, G - 0.02, 'metal', 0x6f7477);
  for (const [a, b] of [[1.19, 2.05], [2.1, 2.96]]) {
    caja(a, a + 0.08, 0.04, 2.61, G - 0.1, G, 'metal', gris);
    caja(b - 0.08, b, 0.04, 2.61, G - 0.1, G, 'metal', gris);
    caja(a + 0.08, b - 0.08, 0.04, 0.14, G - 0.1, G, 'metal', gris);
    caja(a + 0.08, b - 0.08, 2.51, 2.61, G - 0.1, G, 'metal', gris);
    for (let i = 0; i < 20; i++) {
      const y = 0.17 + i * 0.117;
      inclinado(a + 0.08, b - 0.08, y, G - 0.09, y + 0.075, G - 0.025, 'metal', 0x9a9ea0);
    }
  }
  caja(2.0, 2.04, 1.0, 1.3, G - 0.14, G - 0.1, 'metal', 0x44484a);
  pano('frente', 2.3, 2.5, 1.7, 2.0, G - 0.11, 'liso', 0xd9a520);
  ventana('frente', 1.15, 3.35, 3.1, 4.65, G, {vidrio: vid, marco, grosor: 0.05, nx: 2, ny: 1});
  ventana('frente', 3.35, 5.4, 0.08, 4.65, G, {vidrio: vid, marco, grosor: 0.05, nx: 2, ny: 1});

  // Bay 2: full-height display window
  ventana('frente', 6.75, 11.45, 0.08, 4.65, G, {vidrio: vid, marco, grosor: 0.05, nx: 3, ny: 1});
  // Bay 3: customer entrance
  ventana('frente', 12.8, 17.9, 0.08, 4.65, G, {vidrio: vid, marco, grosor: 0.05, nx: 4, ny: 1});

  // Clerestory strips above the red band
  for (const [a, b, n] of [[1.15, 5.4, 3], [6.75, 11.45, 3], [12.8, 17.9, 4]]) {
    ventana('frente', a, b, 4.7, 5.4, G, {vidrio: 0x353d40, marco: 0x6f7678, grosor: 0.05, nx: n, ny: 1});
  }

  // Thresholds and pale safety strips on the glass
  for (const [a, b] of [[3.35, 5.4], [6.75, 11.45], [12.8, 17.9]]) {
    caja(a, b, 0, 0.08, G - 0.12, G, 'metal', 0x9da1a2);
    caja(a, b, 1.22, 1.32, G - 0.08, G, 'liso', 0xb9c4c5);
  }

  // Entrance: central double glass door
  const dx0 = 14.075, dx1 = 16.625, dm = 15.35;
  caja(dx0, dx1, 2.72, 2.82, G - 0.1, G, 'metal', gris);
  caja(dx0 - 0.04, dx0 + 0.04, 0.08, 2.72, G - 0.1, G, 'metal', gris);
  caja(dx1 - 0.04, dx1 + 0.04, 0.08, 2.72, G - 0.1, G, 'metal', gris);
  for (const x of [dm - 0.16, dm + 0.12]) {
    caja(x, x + 0.04, 0.85, 1.75, G - 0.15, G, 'metal', 0xc9cdce);
  }
  // Red promotional panel by the entrance
  pano('frente', 16.72, 17.08, 0.1, 1.95, G - 0.09, 'liso', 0xc8262c);

  // Continuous red sign band, projecting from the piers
  caja(0, 19.35, 3.6, 4.92, -0.12, P, 'liso', rojo);
  for (const x of [3.9, 7.0, 11.6, 15.0]) {
    pano('frente', x, x + 0.015, 3.6, 4.92, -0.126, 'liso', 0xbd2027);
  }

  // Claro logo with its three rays
  const S = -0.14, tinta = 0xffffff;
  aviso('frente', 7.7, 9.95, 3.7, 4.45, S, 'Claro', {fondo: rojo, tinta});
  caja(9.72, 9.8, 4.48, 4.78, -0.17, -0.12, 'liso', tinta);
  cuad([9.93, 4.43, -0.16], [9.99, 4.37, -0.16], [10.25, 4.63, -0.16], [10.19, 4.69, -0.16], 'liso', tinta);
  caja(10.02, 10.34, 4.13, 4.21, -0.17, -0.12, 'liso', tinta);
  aviso('frente', 15.65, 17.9, 3.73, 4.13, S, 'claro.com.co', {fondo: rojo, tinta});

  // Street address plates on the central pier
  pano('frente', 11.93, 12.25, 3.17, 3.33, P - 0.015, 'liso', 0x2c5a49);
  pano('frente', 11.88, 12.3, 2.88, 3.13, P - 0.015, 'liso', 0x2f6b55);

  // Blank party walls with subtle structural seams
  for (let i = 1; i < 5; i++) {
    const z = G + i * 5.2;
    pano('izq', z, z + 0.03, 0, 6.7, -0 + 0, 'liso', 0xbfc1c1);
    pano('der', z, z + 0.03, 0, 6.7, W, 'liso', 0xbfc1c1);
  }

  // Inferred rear elevation: high windows and a service door
  rejilla(0.8, 19.2, 3.7, 5.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.08, {vidrio: vid, marco, nx: 3, ny: 1, saliente: 0.06});
    caja(a0, a1, y0 - 0.1, y0, D - 0.1, D, 'concreto', 0xb5b5b0);
    caja(a0, a1, y1, y1 + 0.1, D - 0.1, D, 'concreto', 0xb5b5b0);
    pano('fondo', a0, a1, y0, y1, D, 'vidrio', vid);
    for (let k = 0; k <= 3; k++) {
      const x = a0 + (a1 - a0 - 0.06) * k / 3;
      pano('fondo', x, x + 0.06, y0, y1, D, 'metal', marco);
    }
  }, {margenX: 0.7, margenY: 0.1});
  pano('fondo', 2.0, 3.8, 0, 2.5, D, 'metal', gris);

  // Low rooftop skylights, hidden from the street by the parapet
  for (const z of [8, 14, 20]) {
    caja(5, 7.4, 6.7, 6.95, z, z + 1.6, 'metal', 0xa5a9ab);
    techo(5.1, 7.3, z + 0.1, z + 1.5, 6.97, 'vidrio', 0x70828a);
    caja(12.6, 15, 6.7, 6.95, z, z + 1.6, 'metal', 0xa5a9ab);
    techo(12.7, 14.9, z + 0.1, z + 1.5, 6.97, 'vidrio', 0x70828a);
  }
}
