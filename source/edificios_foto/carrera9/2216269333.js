export const medidas = { ancho: 14, fondo: 25, alto: 10.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb5805f, BRICK2 = 0xa87355, YEL = 0xd9ae45, WHITE = 0xe2e0da;
  const DARK = 0x4a4542, GLASS = 0x6f7f88, ROOF = 0x9a6a50, CONC = 0xa39c90;
  const X0 = 0.7, X1 = 13.3, XM = 7, EAVE = 8.1, LOW = 8.2, PEAK = 9.9;
  const Z0 = 0, Z1 = 24.6;

  // Main brick volume
  caja(X0, X1, 0, EAVE, Z0, Z1, 'ladrillo', BRICK);

  // Front and back gables
  for (const z of [Z0, Z1]) {
    cuad([X0, EAVE, z], [XM, EAVE, z], [XM, PEAK, z], [X0, LOW, z], 'ladrillo', BRICK);
    cuad([XM, EAVE, z], [X1, EAVE, z], [X1, LOW, z], [XM, PEAK, z], 'ladrillo', BRICK);
  }
  // Pitched roof, ridge perpendicular to the street
  cuad([X0, LOW, Z0], [XM, PEAK, Z0], [XM, PEAK, Z1], [X0, LOW, Z1], 'liso', ROOF);
  cuad([XM, PEAK, Z0], [X1, LOW, Z0], [X1, LOW, Z1], [XM, PEAK, Z1], 'liso', ROOF);

  // Thin dark metal coping following each gable
  for (const [za, zb, zf] of [[-0.06, 0.24, -0.06], [Z1 - 0.24, Z1 + 0.06, Z1 + 0.06]]) {
    for (const [xa, xb] of [[X0 - 0.05, XM], [X1 + 0.05, XM]]) {
      cuad([xa, LOW - 0.03, zf], [XM, PEAK - 0.03, zf], [XM, PEAK + 0.07, zf], [xa, LOW + 0.07, zf], 'metal', DARK);
      cuad([xa, LOW + 0.07, za], [xb, PEAK + 0.07, za], [xb, PEAK + 0.07, zb], [xa, LOW + 0.07, zb], 'metal', DARK);
    }
  }

  // Street gable: one narrow, tall window with white bars
  caja(4.95, 5.85, 5.5, 5.6, -0.1, 0, 'concreto', CONC);
  ventana('frente', 5.0, 5.8, 5.6, 7.4, 0, {vidrio: GLASS, marco: DARK, grosor: 0.06, saliente: 0.05});
  for (let i = 1; i <= 5; i++) {
    const x = 5.0 + i * 0.8 / 6;
    caja(x - 0.012, x + 0.012, 5.6, 7.4, -0.07, 0, 'metal', WHITE);
  }
  for (const y of [6.05, 6.5, 6.95]) {
    caja(5.0, 5.8, y - 0.012, y + 0.012, -0.07, 0, 'metal', WHITE);
  }

  // Ground floor garden glazing: inferred, this level is hidden by the hedge in
  // every photo. The visible upper gable stays blank brick as photographed.
  for (const [a, b] of [[1.6, 5.6], [8.4, 12.4]]) {
    ventana('frente', a, b, 0.15, 2.4, 0, {vidrio: GLASS, marco: WHITE, nx: 4});
    caja(a - 0.1, b + 0.1, 2.4, 2.55, -0.1, 0, 'concreto', CONC);
  }

  // Side facades: yellow render, brick balcony bodies with terraces
  const bodies = [[4.5, 11.5], [14.5, 21.5]];
  for (const side of ['izq', 'der']) {
    const L = side === 'izq';
    const wall = L ? X0 - 0.04 : X1 + 0.04;
    const out = L ? 0.08 : 13.92;
    const bx = (a, b) => L ? [X0 - b, X0 - a] : [X1 + a, X1 + b];

    let r = bx(0, 0.04);
    caja(r[0], r[1], 0, EAVE, 0.12, Z1 - 0.12, 'liso', YEL);
    // Eave gutter
    r = bx(0, 0.18);
    caja(r[0], r[1], 8.02, 8.18, 0.1, Z1 - 0.1, 'metal', WHITE);

    for (const [a, b] of bodies) {
      r = bx(0, 0.62);
      caja(r[0], r[1], 0, 5.7, a, b, 'ladrillo', BRICK2);
      techo(r[0], r[1], a, b, 5.71, 'concreto', CONC);
      // Yellow return below the brick parapet, with slit windows
      pano('frente', r[0], r[1], 0, 4.8, a - 0.015, 'liso', YEL);
      ventana('frente', r[0] + 0.1, r[1] - 0.1, 0.9, 2.2, a - 0.015, {vidrio: GLASS, marco: WHITE, grosor: 0.05});
      ventana('frente', r[0] + 0.1, r[1] - 0.1, 3.4, 4.6, a - 0.015, {vidrio: GLASS, marco: WHITE, grosor: 0.05});
      // Terrace railing
      baranda(side, a, b, 5.7, out + (L ? 0.05 : -0.05), {alto: 0.6, color: DARK, cada: 0.5});
      baranda('frente', r[0], r[1], 5.7, a + 0.05, {alto: 0.6, color: DARK, cada: 0.3});
      baranda('fondo', r[0], r[1], 5.7, b - 0.05, {alto: 0.6, color: DARK, cada: 0.3});

      // Windows on three storeys
      rejilla(a + 0.3, b - 0.3, 0, 1, 2, 1, (c0, c1) => {
        ventana(side, c0 + 0.45, c1 - 0.45, 5.8, 7.65, wall, {vidrio: GLASS, marco: WHITE, nx: 2});
        ventana(side, c0 + 0.45, c1 - 0.45, 3.1, 4.7, out, {vidrio: GLASS, marco: WHITE, nx: 2});
        ventana(side, c0 + 0.45, c1 - 0.45, 0.2, 2.3, out, {vidrio: GLASS, marco: WHITE, nx: 2});
      });

      // White downpipe beside the body
      r = bx(0.04, 0.16);
      caja(r[0], r[1], 0, 8.05, b + 0.15, b + 0.27, 'metal', WHITE);
    }

    // Small square gridded windows and entrance between bodies
    for (const zc of [2.4, 23.0]) {
      ventana(side, zc - 0.45, zc + 0.45, 3.4, 4.3, wall, {vidrio: GLASS, marco: DARK, nx: 3, ny: 3});
    }
    ventana(side, 12.4, 13.6, 5.9, 7.2, wall, {vidrio: GLASS, marco: WHITE, nx: 2});
    ventana(side, 12.4, 13.6, 3.2, 4.5, wall, {vidrio: GLASS, marco: WHITE, nx: 2});
    pano(side, 12.5, 13.5, 0, 2.2, wall + (L ? -0.015 : 0.015), 'liso', 0x5b4030);
    r = bx(0, 0.6);
    caja(r[0], r[1], 2.35, 2.5, 12.2, 13.8, 'concreto', CONC);
  }

  // Back gable: mostly blank brick, inferred narrow windows
  ventana('fondo', 8.2, 9.0, 5.6, 7.4, Z1, {vidrio: GLASS, marco: DARK, ny: 3});
  ventana('fondo', 4.8, 5.6, 5.6, 7.4, Z1, {vidrio: GLASS, marco: DARK, ny: 3});

  // Brick rooftop boxes with concrete caps, set back on the ridge
  for (const z of [9, 18]) {
    caja(5.9, 8.1, 9.3, 10.5, z, z + 2, 'ladrillo', BRICK2);
    caja(5.8, 8.2, 10.5, 10.65, z - 0.1, z + 2.1, 'concreto', CONC);
  }
}
