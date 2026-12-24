export const medidas = { ancho: 31.2, fondo: 30.4, alto: 4.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.2, X1 = 31.0, ZF = 0.35, ZB = 30.3;
  const H = 4.62, ROOF = 4.0, WTOP = 3.5, WBOT = 0.12;
  const stone = 0xb8a08c, cream = 0xd2cdc2, dark = 0x24272a, glass = 0x7f8a8c;
  const tones = [0xb8a08c, 0xc2ab97, 0xad9582, 0xbda692, 0xb39b89, 0xc7b29f, 0xa9917e];

  // Main single-storey volume
  caja(X0, X1, 0, ROOF, ZF, ZB, 'liso', cream);
  techo(X0 + 0.2, X1 - 0.2, ZF, ZB - 0.2, ROOF + 0.01, 'concreto', 0x8f908d);

  // Front stone band, plinth and parapets
  caja(X0, X1, WTOP, H, 0, ZF, 'liso', stone);
  caja(X0, X1, 0, WBOT, 0, ZF, 'concreto', 0x8b8984);
  caja(X0, X0 + 0.2, ROOF, H, ZF, ZB, 'liso', cream);
  caja(X1 - 0.2, X1, ROOF, H, ZF, ZB, 'liso', cream);
  caja(X0 + 0.2, X1 - 0.2, ROOF, H, ZB - 0.2, ZB, 'liso', cream);

  // Thin metal copings
  caja(X0 - 0.05, X1 + 0.05, H, 4.7, -0.05, ZF, 'metal', 0x9b8d80);
  caja(X0 - 0.05, X0 + 0.24, H, 4.7, ZF, ZB, 'metal', 0xb5b1a8);
  caja(X1 - 0.24, X1 + 0.05, H, 4.7, ZF, ZB, 'metal', 0xb5b1a8);
  caja(X0 + 0.24, X1 - 0.24, H, 4.7, ZB - 0.24, ZB + 0.05, 'metal', 0xb5b1a8);

  // Staggered stone tiles, with fine joints
  function tiles(cara, a0, a1, y0, y1, p, rows, len, seed){
    const h = (y1 - y0) / rows;
    for (let r = 0; r < rows; r++) {
      let a = a0 - ((r + seed) % 3) * len / 3;
      let k = 0;
      while (a < a1 - 0.001) {
        const s = Math.max(a, a0), e = Math.min(a + len, a1);
        if (e - s > 0.04) {
          pano(cara, s + 0.008, e - 0.008, y0 + r * h + 0.008, y0 + (r + 1) * h - 0.008,
            p, 'liso', tones[(k * 3 + r * 5 + seed + ((k * r) % 4)) % tones.length]);
        }
        a += len;
        k++;
      }
    }
  }
  tiles('frente', X0, X1, WTOP, H, -0.012, 5, 1.1, 0);

  // Five wide glazed bays between narrow stone piers
  const n = 5, pier = 0.6;
  const bay = (X1 - X0 - pier * (n + 1)) / n;
  for (let i = 0; i <= n; i++) {
    const a = X0 + i * (bay + pier);
    caja(a, a + pier, WBOT, WTOP, 0, ZF, 'liso', stone);
    tiles('frente', a, a + pier, WBOT, WTOP, -0.012, 15, 0.6, i);
  }
  for (let i = 0; i < n; i++) {
    const a = X0 + pier + i * (bay + pier), b = a + bay;
    const w = bay / 4;
    for (let j = 0; j < 4; j++) {
      ventana('frente', a + j * w, a + (j + 1) * w, WBOT, WTOP, ZF - 0.02,
        {vidrio: glass, marco: dark, grosor: 0.09, saliente: 0.08});
    }
    // Pale interior blinds are suggested by a slim head rail
    caja(a, b, WTOP - 0.1, WTOP, 0.16, ZF, 'metal', dark);
    // Heavier central post
    caja(a + 2 * w - 0.08, a + 2 * w + 0.08, WBOT, WTOP - 0.1, 0.18, ZF, 'metal', dark);
    // Entrance: double glass door in the central bay
    if (i === 2) {
      caja(a + w, a + 3 * w, 2.5, 2.62, 0.17, ZF, 'metal', dark);
      caja(a + 2 * w - 0.17, a + 2 * w - 0.12, 0.9, 1.6, 0.14, ZF, 'metal', 0xb9bcbd);
      caja(a + 2 * w + 0.12, a + 2 * w + 0.17, 0.9, 1.6, 0.14, ZF, 'metal', 0xb9bcbd);
      caja(a + w, a + 3 * w, 0, 0.1, -0.6, 0, 'concreto', 0xa3a19b);
    }
  }

  // Stone cladding returns around both front corners
  tiles('izq', 0, 2.2, WTOP, H, X0 - 0.012, 5, 1.1, 1);
  tiles('der', 0, 2.2, WTOP, H, X1 + 0.012, 5, 1.1, 2);
  tiles('izq', ZF, 2.2, 0, WTOP, X0 - 0.012, 15, 1.1, 2);
  tiles('der', ZF, 2.2, 0, WTOP, X1 + 0.012, 15, 1.1, 1);

  // Side walls: painted, with pilasters, base and high windows
  for (let i = 0; i < 5; i++) {
    const z = 3.2 + i * 5.4;
    ventana('der', z + 0.8, z + 4.2, 2.1, 3.3, X1,
      {vidrio: glass, marco: dark, nx: 3});
    ventana('izq', z + 0.8, z + 4.2, 2.1, 3.3, X0,
      {vidrio: glass, marco: dark, nx: 3});
    caja(X1, X1 + 0.08, 0, H, z - 0.2, z + 0.2, 'liso', 0xe0ddd5);
    caja(X0 - 0.08, X0, 0, H, z - 0.2, z + 0.2, 'liso', 0xe0ddd5);
  }
  pano('der', 2.2, ZB, 0, 0.35, X1 + 0.015, 'concreto', 0x8b8984);
  pano('izq', 2.2, ZB, 0, 0.35, X0 - 0.015, 'concreto', 0x8b8984);

  // Back: service doors and high windows
  pano('fondo', X0, X1, 0, 0.35, ZB + 0.012, 'concreto', 0x8b8984);
  for (let i = 0; i < 5; i++) {
    const a = X0 + pier + i * (bay + pier);
    if (i === 1) {
      caja(a + 0.8, a + 4.4, 0, 3.1, ZB, ZB + 0.06, 'metal', 0x8d9294);
      for (let k = 1; k < 10; k++) {
        pano('fondo', a + 0.85, a + 4.35, k * 0.31, k * 0.31 + 0.025,
          ZB + 0.07, 'metal', 0x60676a);
      }
    } else if (i === 3) {
      caja(a + 2.1, a + 3.1, 0, 2.2, ZB, ZB + 0.06, 'metal', 0x4b5154);
    } else {
      ventana('fondo', a + 0.7, a + bay - 0.7, 2.1, 3.3, ZB,
        {vidrio: glass, marco: dark, nx: 4});
    }
  }

  // Flat roof: membrane seams, low skylights and equipment under parapet level
  for (let i = 1; i < 10; i++) {
    const z = ZF + i * 2.95;
    caja(X0 + 0.2, X1 - 0.2, ROOF, ROOF + 0.035, z - 0.04, z + 0.04, 'concreto', 0x7f817f);
  }
  for (let i = 0; i < 3; i++) {
    const x = 5 + i * 9;
    caja(x, x + 2.6, ROOF, ROOF + 0.25, 10, 12.4, 'metal', 0xb8bbba);
    techo(x + 0.12, x + 2.48, 10.12, 12.28, ROOF + 0.262, 'vidrio', 0x9eafb3);
  }
  for (let i = 0; i < 2; i++) {
    const x = 20 + i * 2.4;
    caja(x, x + 1.5, ROOF, ROOF + 0.58, 22, 23.1, 'metal', 0xc3c5c2);
    techo(x + 0.2, x + 1.3, 22.15, 22.95, ROOF + 0.592, 'metal', 0x565b5d);
  }
}
