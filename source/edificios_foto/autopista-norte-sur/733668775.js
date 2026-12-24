export const medidas = { ancho: 10.6, fondo: 23.5, alto: 11 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.6, D = 23.5, H = 11, F = 0.15, ZT = 15, YR = 9.8, YB = 7.4;
  const NEGRO = 0x25282b, MARCO = 0x34383b, GRIS = 0x8d8f8d, MURO = 0xb9b8b2, METAL = 0xa4a9ac;
  const VID = 0x59666b, VID2 = 0x6d7a7e, VOSC = 0x30383c, CIELO = 0x7fa9d6;
  const VERDE = 0x3f9464, ROSA = 0xd9788c, BEIGE = 0xd3c6a0;

  // Main volumes
  caja(0, W, 0, YR, F, ZT, 'concreto', GRIS);
  caja(0, W, 0, YB, ZT, D, 'concreto', MURO);
  techo(0.02, W - 0.02, F + 0.02, ZT - 0.02, YR + 0.015, 'concreto', 0x77787a);
  techo(0.02, W - 0.02, ZT + 0.02, D - 0.02, YB + 0.015, 'concreto', 0x85857f);

  // Curtain wall: irregular bays, as seen in the photos
  const xs = [0, 1.95, 3.2, 5.3, 6.95, 9.2, 10.6];
  const ys = [3.8, 5.0, 6.2, 7.4, 8.6, 9.8];
  const g = 0.07;
  pano('frente', 0, W, 0, YR, F - 0.01, 'liso', NEGRO);

  for (let i = 0; i < 6; i++) {
    const a = xs[i] + g, b = xs[i + 1] - g;
    const filas = i === 5 ? [4.3, 5.5, 7.4, 8.6, 9.8] : ys;
    for (let j = 0; j < filas.length - 1; j++) {
      const y0 = filas[j] + 0.03, y1 = filas[j + 1] - 0.03;
      if (i === 0 && j === 3) {
        caja(a, b, y0, y1, 0.07, F, 'liso', VERDE);
      } else if (i === 5 && j === 0) {
        caja(a, b, y0, y1, 0.07, F, 'liso', ROSA);
      } else {
        let c = (i * 2 + j * 3) % 4 === 0 ? VID2 : VID;
        if (i === 2 && j === 4) c = CIELO;
        ventana('frente', a, b, y0, y1, F - 0.03, {vidrio: c, marco: MARCO, grosor: 0.05, saliente: 0.05});
      }
    }
    // Glass running above the roof slab, with the open frame over it
    const yt = i < 2 ? 10.88 : 10.35;
    caja(a - 0.02, b + 0.02, YR, yt, 0.07, 0.12, 'vidrio', i < 2 ? VID : VID2);
    caja(a - 0.02, b + 0.02, yt - 0.05, yt, 0.03, F, 'metal', MARCO);
  }

  // Vertical steel posts
  for (let i = 0; i < xs.length; i++) {
    const x0 = Math.max(0, xs[i] - g), x1 = Math.min(W, xs[i] + g);
    caja(x0, x1, 0, H - 0.12, -0.08, F + 0.02, 'metal', NEGRO);
  }
  // Slab edges and top rail
  caja(0, W, 3.5, 3.8, -0.06, F, 'metal', NEGRO);
  caja(0, W, 7.34, 7.46, -0.04, F, 'metal', NEGRO);
  caja(0, W, 9.74, 9.86, -0.04, F, 'metal', NEGRO);
  caja(0, W, H - 0.12, H, -0.12, F + 0.05, 'metal', METAL);

  // Open frame returning along both sides of the roof
  for (const x of [0, W - 0.1]) {
    caja(x, x + 0.1, H - 0.12, H, F, 6.1, 'metal', METAL);
    caja(x, x + 0.1, 10.3, 10.36, F, 6.1, 'metal', MARCO);
    for (const z of [2, 4, 6]) caja(x, x + 0.1, YR, H - 0.12, z, z + 0.1, 'metal', NEGRO);
  }
  caja(0, W, H - 0.12, H, 6, 6.1, 'metal', METAL);

  // Low parapets
  caja(0, 0.15, YR, YR + 0.35, 6.1, ZT, 'concreto', GRIS);
  caja(W - 0.15, W, YR, YR + 0.35, 6.1, ZT, 'concreto', GRIS);
  caja(0.15, W - 0.15, YR, YR + 0.35, ZT - 0.15, ZT, 'concreto', GRIS);
  caja(0, 0.15, YB, YB + 0.35, ZT, D, 'concreto', MURO);
  caja(W - 0.15, W, YB, YB + 0.35, ZT, D, 'concreto', MURO);
  caja(0.15, W - 0.15, YB, YB + 0.35, D - 0.15, D, 'concreto', MURO);

  // Rooftop stair head and equipment
  caja(1, 3.6, YR, YR + 1.1, 10.5, 13.5, 'concreto', MURO);
  caja(6.5, 7.7, YR, YR + 0.8, 9, 10, 'metal', METAL);
  caja(4, 5.2, YB, YB + 0.8, 18, 19, 'metal', METAL);

  // Ground floor: showroom glazing and entrance
  ventana('frente', xs[0] + g, xs[1] - g, 0.35, 3.45, F - 0.03, {vidrio: VOSC, marco: MARCO, ny: 2});
  ventana('frente', xs[1] + g, xs[2] - g, 0.35, 3.45, F - 0.03, {vidrio: VOSC, marco: MARCO, ny: 2});
  ventana('frente', xs[2] + g, xs[3] - g, 0.05, 2.5, F - 0.03, {vidrio: VOSC, marco: METAL, nx: 2});
  ventana('frente', xs[2] + g, xs[3] - g, 2.55, 3.45, F - 0.03, {vidrio: VOSC, marco: MARCO});
  caja(4.13, 4.17, 0.9, 1.5, -0.04, F, 'metal', METAL);
  caja(4.33, 4.37, 0.9, 1.5, -0.04, F, 'metal', METAL);
  ventana('frente', xs[3] + g, xs[4] - g, 0.35, 3.45, F - 0.03, {vidrio: VOSC, marco: MARCO, ny: 2});
  ventana('frente', xs[4] + g, xs[5] - g, 0.95, 3.45, F - 0.03, {vidrio: VOSC, marco: MARCO, nx: 2});
  ventana('frente', xs[5] + g, xs[6] - g, 0.95, 3.45, F - 0.03, {vidrio: VOSC, marco: MARCO});
  // Brick bench wall on the right
  caja(xs[4], W, 0, 0.8, -0.5, F, 'ladrillo', 0x9a5640);
  caja(xs[4], W, 0.8, 0.9, -0.55, F, 'concreto', 0xc4c0b6);

  // Beige fascia and thin green canopy on the right
  caja(7.6, W, 3.8, 4.3, -0.3, F, 'liso', BEIGE);
  inclinado(7.2, W, 3.5, -1.3, 3.78, -0.06, 'liso', 0x4d8a68);
  caja(7.2, W, 3.42, 3.52, -1.34, -1.26, 'metal', 0x2f6b4c);
  for (const x of [7.2, 8.85, W - 0.06]) caja(x, x + 0.06, 3.42, 3.5, -1.3, 0, 'metal', 0x2f6b4c);

  // Projecting black sign box above the entrance
  caja(2.8, 6.3, 3.0, 4.5, -1.42, F, 'liso', 0x1d1f21);
  caja(6.12, 6.3, 0, 3.0, -1.42, -1.24, 'metal', NEGRO);
  caja(2.8, 2.98, 0, 3.0, -1.42, -1.24, 'metal', NEGRO);
  aviso('frente', 3.45, 6.15, 3.85, 4.35, -1.44, 'TREVO PISOS', {fondo: 0x1d1f21, tinta: 0xf2f2f2});
  aviso('frente', 3.45, 6.15, 3.6, 3.83, -1.44, 'Madera - Deck - Alfombras - Persianas', {fondo: 0x1d1f21, tinta: 0xd8d8d8});
  aviso('frente', 2.95, 6.15, 3.1, 3.38, -1.44, 'WWW.DISTRIBUIDORATREVO.COM', {fondo: 0x1d1f21, tinta: 0xf2f2f2});

  // Four-colour square logo
  const logo = (x, y, s, p) => {
    pano('frente', x, x + s, y + s, y + 2 * s, p, 'liso', 0xf0f0ee);
    pano('frente', x + s, x + 2 * s, y + s, y + 2 * s, p, 'liso', 0x4c9a5c);
    pano('frente', x, x + s, y, y + s, p, 'liso', 0x3f86b8);
    pano('frente', x + s, x + 2 * s, y, y + s, p, 'liso', 0xc9d3d6);
  };
  logo(2.97, 3.9, 0.2, -1.45);

  // Large TREVO PISOS sign
  caja(2.3, 8.4, 6.1, 7.3, -0.28, F, 'liso', 0x2b2e31);
  aviso('frente', 3.2, 8.3, 6.18, 7.22, -0.3, 'TREVO PISOS', {fondo: 0x2b2e31, tinta: 0xf4f4f4});
  logo(2.42, 6.35, 0.35, -0.31);

  // URBEN sign
  caja(3.35, 6.1, 5.3, 6.0, -0.2, F, 'liso', 0x34383b);
  aviso('frente', 3.4, 6.05, 5.34, 5.96, -0.22, '2 URBEN', {fondo: 0x34383b, tinta: 0xf4f4f4});

  // Small notice in the second bay
  caja(2.1, 3.05, 5.08, 5.4, 0.0, F, 'liso', 0x3a3e41);
  aviso('frente', 2.12, 3.03, 5.1, 5.38, -0.02, 'ABIERTO', {fondo: 0x3a3e41, tinta: 0xe8e8e8});

  // Side walls: party walls with slab lines and a few high windows
  for (const y of [3.55, 7.25]) {
    pano('izq', F, D, y, y + 0.2, -0.0, 'concreto', 0x74777a);
    pano('der', F, D, y, y + 0.2, W, 'concreto', 0x74777a);
  }
  for (const z of [3, 6.5, 10]) {
    ventana('izq', z, z + 1.6, 8.0, 9.2, 0.07, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('der', z, z + 1.6, 8.0, 9.2, W - 0.07, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // Back of the tall volume, above the lower rear roof
  rejilla(0.8, W - 0.8, 8.2, 9.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZT, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.25, margenY: 0});

  // Back facade
  rejilla(0.6, W - 0.6, 4.6, 6.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.3, margenY: 0});
  ventana('fondo', 1.0, 3.4, 1.0, 2.8, D - 0.07, {vidrio: VOSC, marco: MARCO, nx: 2});
  ventana('fondo', 7.2, 9.6, 1.0, 2.8, D - 0.07, {vidrio: VOSC, marco: MARCO, nx: 2});
  pano('fondo', 4.7, 5.9, 0, 2.3, D, 'metal', 0x4a4e50);
}
