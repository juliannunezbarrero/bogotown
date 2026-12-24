export const medidas = { ancho: 5.6, fondo: 8.0, alto: 3.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 5.6, ZB = 7.9;
  const MURO = 0xc3c4c0, LATERAL = 0xb0afa8, BORDE = 0x99988f, ZOCALO = 0x85857f;
  const MARCO = 0x59646c, VIDRIO = 0x33434d, PUERTA = 0x4b5c70;

  // Main single-storey volume
  caja(0, W, 0, 3.1, 0, ZB, 'concreto', MURO);

  // Parapets around the roof
  caja(0, W, 3.1, 3.5, 0, 0.18, 'concreto', MURO);
  caja(0, W, 3.1, 3.4, ZB - 0.16, ZB, 'concreto', LATERAL);
  caja(0, 0.16, 3.1, 3.5, 0.18, ZB - 0.16, 'concreto', LATERAL);
  caja(W - 0.16, W, 3.1, 3.5, 0.18, ZB - 0.16, 'concreto', LATERAL);

  // Coping and thin slab edge over the openings
  caja(0, W, 3.5, 3.6, -0.08, 0.24, 'concreto', BORDE);
  caja(0, W, 2.92, 3.04, -0.16, 0, 'concreto', BORDE);

  // Low-pitched sheet roof behind the parapet
  techo(0.16, W - 0.16, 0.18, ZB - 0.16, 3.11, 'concreto', 0x77766f);
  inclinado(0.16, W - 0.16, 3.4, 0.18, 3.14, ZB - 0.16, 'metal', 0x8b8c88);
  for (let i = 1; i < 8; i++) {
    const x = 0.16 + i * (W - 0.32) / 8;
    inclinado(x - 0.025, x + 0.025, 3.42, 0.18, 3.16, ZB - 0.16, 'metal', 0x74766f);
  }

  // Facade plinth, interrupted by the door
  caja(0, 3.3, 0, 0.3, -0.05, 0, 'concreto', ZOCALO);
  caja(4.3, W, 0, 0.3, -0.05, 0, 'concreto', ZOCALO);

  // End pilasters
  caja(0, 0.2, 0.3, 2.92, -0.06, 0, 'concreto', 0xd0d0ca);
  caja(W - 0.2, W, 0.3, 2.92, -0.06, 0, 'concreto', 0xd0d0ca);

  // High horizontal windows
  ventana('frente', 0.4, 3.0, 1.9, 2.78, 0, {vidrio: VIDRIO, marco: MARCO, nx: 4, ny: 1});
  caja(0.34, 3.06, 1.8, 1.9, -0.1, 0, 'concreto', BORDE);
  ventana('frente', 4.5, 5.25, 1.9, 2.78, 0, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  caja(4.44, 5.31, 1.8, 1.9, -0.1, 0, 'concreto', BORDE);

  // Metal entrance door with fanlight
  caja(3.3, 3.38, 0, 2.78, -0.07, 0, 'metal', MARCO);
  caja(4.22, 4.3, 0, 2.78, -0.07, 0, 'metal', MARCO);
  caja(3.38, 4.22, 2.7, 2.78, -0.07, 0, 'metal', MARCO);
  caja(3.38, 4.22, 0, 2.15, -0.03, 0, 'metal', PUERTA);
  caja(3.38, 4.22, 2.15, 2.22, -0.06, 0, 'metal', MARCO);
  pano('frente', 3.38, 4.22, 2.22, 2.7, -0.02, 'vidrio', VIDRIO);
  rejilla(3.44, 4.16, 0.12, 2.08, 2, 3, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, -0.045, -0.03, 'metal', 0x586b80);
  }, {margenX: 0.04, margenY: 0.05});
  caja(4.08, 4.13, 1.0, 1.18, -0.09, -0.03, 'metal', 0xb0b2b0);

  // Faded graffiti on the wall below the windows
  const trazo = (x0, y0, x1, y1, g, color, z) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z],
         [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', color);
  };
  pano('frente', 0.3, 3.1, 0.4, 1.7, -0.008, 'liso', 0xadb3b5);
  const azul = 0x617789, oscuro = 0x4d5258, claro = 0xdadbd6;
  const letras = [
    [[0.1, 0.1, 0.1, 0.9], [0.1, 0.9, 0.5, 0.75], [0.5, 0.75, 0.1, 0.5], [0.1, 0.5, 0.55, 0.1]],
    [[0.1, 0.1, 0.3, 0.9], [0.3, 0.9, 0.55, 0.1], [0.18, 0.42, 0.46, 0.42]],
    [[0.5, 0.85, 0.12, 0.7], [0.12, 0.7, 0.5, 0.4], [0.5, 0.4, 0.1, 0.12]],
    [[0.1, 0.9, 0.12, 0.15], [0.12, 0.15, 0.5, 0.15], [0.5, 0.15, 0.52, 0.9]]
  ];
  letras.forEach((letra, i) => {
    const ox = 0.38 + i * 0.66;
    letra.forEach(([a, b, c, d]) => {
      trazo(ox + a, 0.52 + b, ox + c, 0.52 + d, 0.17, i % 2 ? oscuro : azul, -0.014);
      trazo(ox + a, 0.52 + b, ox + c, 0.52 + d, 0.06, claro, -0.02);
    });
  });
  trazo(4.5, 0.65, 4.8, 1.45, 0.07, azul, -0.012);
  trazo(4.8, 1.45, 4.95, 0.75, 0.07, azul, -0.012);
  trazo(4.95, 0.75, 5.25, 1.4, 0.07, azul, -0.012);

  // Weathering below the slab edge
  for (let i = 0; i < 6; i++) {
    const x = 0.32 + i * 0.95;
    pano('frente', x, x + 0.1, 2.8, 2.92, -0.006, 'liso', 0xa3a49f);
  }

  // Blank party walls with subtle weathered bases
  pano('izq', 0, ZB, 0, 0.45, 0, 'concreto', ZOCALO);
  pano('der', 0, ZB, 0, 0.45, W, 'concreto', ZOCALO);

  // Rear facade
  ventana('fondo', 0.7, 2.3, 1.1, 2.3, ZB, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  caja(3.5, 4.4, 0, 2.15, ZB, ZB + 0.05, 'metal', PUERTA);
  caja(0.64, 2.36, 1.0, 1.1, ZB, ZB + 0.08, 'concreto', BORDE);
}
