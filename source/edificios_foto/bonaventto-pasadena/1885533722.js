export const medidas = { ancho: 9.0, fondo: 20.5, alto: 9.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xb9a27f, BLANCO = 0xdcdad3, MURO = 0xcfc8b9, GRIS = 0x85878a;
  const NEGRO = 0x1d1f22, MARCO = 0xc9cbca, VID = 0x6a6159, VID2 = 0x77797a, MADERA = 0x74412c;
  const tonos = [0xb9a27f, 0xc7b18d, 0xa8906d, 0xcdbb9b, 0xb0976f, 0xbfa988];
  const F = 2.6, B = 17.5, V = 1.5; // facade, back wall, front of the projecting bands

  // plot slab and main volume
  caja(0, 9, 0, 0.1, 0, 20.5, 'concreto', 0x8f8d88);
  caja(0, 9, 0.1, 8.5, F, B, 'liso', MURO);

  // stone cladding in slightly uneven courses
  function piedra(x0, x1, y0, y1, z, filas, cols){
    const h = (y1 - y0) / filas, w = (x1 - x0) / cols;
    for (let j = 0; j < filas; j++) {
      const d = (j % 2) * w * 0.5;
      for (let i = 0; i <= cols; i++) {
        const a = Math.max(x0, x0 + i * w - d), b = Math.min(x1, x0 + (i + 1) * w - d);
        if (b - a < 0.03) continue;
        const s = 0.02 + ((i * 7 + j * 5) % 4) * 0.015;
        caja(a, b, y0 + j * h, y0 + (j + 1) * h, z - s, z, 'concreto', tonos[(i * 5 + j * 3 + i * j) % 6]);
      }
    }
  }

  // intermediate projecting band
  caja(0, 9, 4.85, 5.75, V, F, 'concreto', PIEDRA);
  piedra(0, 9, 4.87, 5.73, V, 4, 16);
  caja(0, 9, 4.73, 4.85, V - 0.04, F, 'liso', BLANCO);
  caja(0, 9, 5.75, 5.81, V - 0.05, F, 'concreto', 0xa39b8c);

  // top projecting band
  caja(0, 9, 7.85, 8.85, V, F + 0.2, 'concreto', PIEDRA);
  piedra(0, 9, 7.87, 8.83, V, 4, 16);
  caja(0, 9, 7.7, 7.85, V - 0.04, F, 'liso', BLANCO);
  caja(0, 9, 8.85, 9, V - 0.08, F + 0.25, 'concreto', 0x77736c);

  // stone strip and brown beam above the lower windows
  caja(0, 8.35, 4.45, 4.73, F - 0.14, F, 'concreto', 0xb49b74);
  caja(0, 8.35, 4.32, 4.45, F - 0.2, F, 'liso', MADERA);

  // upper storey: ribbon window
  const up = [0.15, 1.45, 3.05, 4.65, 6.25, 7.85];
  for (let i = 0; i < 5; i++) {
    ventana('frente', up[i], up[i + 1], 5.95, 7.62, F, {vidrio: VID2, marco: MARCO, grosor: 0.06, nx: i === 0 ? 1 : 2, ny: 1});
  }
  caja(0.1, 7.9, 5.81, 5.95, F - 0.12, F, 'liso', BLANCO);
  // stone pier at the right end
  caja(7.95, 9, 5.81, 7.7, F - 0.7, F, 'concreto', PIEDRA);
  piedra(7.95, 9, 5.83, 7.68, F - 0.7, 8, 3);

  // main storey: tall glazing with transoms
  const lo = [0.15, 1.75, 3.35, 4.95, 6.55, 8.15];
  for (let i = 0; i < 5; i++) {
    const a = lo[i], b = lo[i + 1];
    ventana('frente', a, b, 3.72, 4.3, F, {vidrio: VID, marco: MARCO, grosor: 0.07});
    ventana('frente', a, b, 2.0, 3.72, F, {vidrio: VID, marco: MARCO, grosor: 0.07, nx: i % 2 === 0 ? 2 : 1, ny: 1});
  }
  caja(0.05, 8.25, 1.86, 2.0, F - 0.16, F, 'liso', BLANCO);
  // white pier with downpipe
  caja(8.35, 9, 0.1, 4.73, F - 0.45, F, 'liso', BLANCO);
  caja(8.28, 9, 2.75, 2.9, F - 0.55, F, 'liso', 0xe6e5e0);
  caja(8.5, 8.6, 0.1, 4.73, F - 0.55, F - 0.45, 'metal', 0xb9bcbe);

  // base: low windows, entrance and grey panels
  pano('frente', 0, 8.35, 0.1, 1.86, F - 0.02, 'concreto', GRIS);
  for (let i = 0; i < 2; i++) {
    ventana('frente', 0.3 + i * 1.5, 1.7 + i * 1.5, 1.0, 1.75, F - 0.02, {vidrio: 0x565452, marco: MARCO, nx: 3, ny: 1});
  }
  for (let i = 0; i < 6; i++) {
    caja(4.9 + i * 0.55, 5.42 + i * 0.55, 0.1, 1.8, F - 0.08, F, 'metal', 0x74777a);
  }
  caja(3.6, 4.6, 0.1, 1.86, F - 0.1, F, 'metal', 0x3b3532);
  // grey sloping parapet in the front yard
  caja(0.1, 3.4, 0.1, 0.45, 1.55, 1.75, 'concreto', GRIS);
  cuad([0.1, 0.45, 1.6], [3.4, 0.45, 1.6], [3.4, 1.35, 1.6], [0.1, 0.45, 1.6], 'concreto', GRIS);
  caja(3.3, 3.5, 0.1, 1.35, 1.55, F, 'concreto', 0x7b7d80);

  // black street fence
  caja(0, 9, 0.1, 0.3, 0.05, 0.25, 'concreto', 0x6d6c69);
  for (let i = 0; i < 60; i++) {
    const x = 0.1 + i * 0.149;
    caja(x - 0.02, x + 0.02, 0.3, 2.5, 0.13, 0.17, 'metal', NEGRO);
  }
  for (const y of [0.42, 1.35, 2.25]) caja(0, 9, y, y + 0.08, 0.11, 0.19, 'metal', NEGRO);
  for (const x of [0, 2.95, 3.1, 5.95, 8.88]) caja(x, x + 0.12, 0.1, 2.55, 0.08, 0.22, 'metal', NEGRO);
  caja(3.0, 3.18, 1.1, 1.3, 0.05, 0.12, 'metal', 0x34373a);
  // yard side walls
  caja(0, 0.1, 0.1, 2.3, 0.25, F, 'concreto', 0xa9a49a);
  caja(8.9, 9, 0.1, 2.3, 0.25, F, 'concreto', 0xa9a49a);

  // party walls: floor-line joints
  for (const y of [4.8, 7.8]) {
    pano('izq', F, B, y, y + 0.1, 0, 'concreto', 0xaaa498);
    pano('der', F, B, y, y + 0.1, 9, 'concreto', 0xaaa498);
  }

  // rear facade
  for (let i = 0; i < 3; i++) {
    const a = 0.7 + i * 2.7;
    ventana('fondo', a, a + 2.1, 5.9, 7.4, B, {vidrio: VID2, marco: MARCO, nx: 3, ny: 1});
    if (i !== 1) ventana('fondo', a, a + 2.1, 2.2, 4.1, B, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }
  ventana('fondo', 3.4, 5.5, 0.12, 2.6, B, {vidrio: 0x565452, marco: MARCO, nx: 2, ny: 1});
  caja(0, 9, 4.75, 4.95, B, B + 0.15, 'concreto', 0xaaa498);
  // rear patio walls
  caja(0, 0.15, 0.1, 2.5, B, 20.5, 'ladrillo', 0x9a6a50);
  caja(8.85, 9, 0.1, 2.5, B, 20.5, 'ladrillo', 0x9a6a50);
  caja(0.15, 8.85, 0.1, 2.5, 20.35, 20.5, 'ladrillo', 0x9a6a50);

  // flat roof, parapets, skylight and stair housing
  techo(0.15, 8.85, F + 0.25, B - 0.15, 8.52, 'concreto', 0x77756f);
  caja(0, 0.15, 8.5, 8.85, F + 0.25, B, 'concreto', 0xb5afa2);
  caja(8.85, 9, 8.5, 8.85, F + 0.25, B, 'concreto', 0xb5afa2);
  caja(0.15, 8.85, 8.5, 8.85, B - 0.15, B, 'concreto', 0xb5afa2);
  caja(3.4, 5.6, 8.5, 8.75, 8.5, 11, 'liso', BLANCO);
  techo(3.5, 5.5, 8.6, 10.9, 8.77, 'vidrio', 0x8fa3ab);
  caja(6.4, 8, 8.5, 8.95, 13, 15, 'concreto', 0xa9a49a);
}
