export const medidas = { ancho: 9.1, fondo: 33.8, alto: 5.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xe8622a, BLA = 0xeceae4, AMA = 0xe0a02c, AZU = 0x24408e;
  const GRI = 0x8d9094, BEI = 0xcbbd9f, OSC = 0x2c3238, VID = 0x35454e;

  // forecourt slab
  caja(0, 9.1, 0, 0.1, 0, 33.8, 'concreto', 0xa3a19a);

  // ---------- canopy ----------
  const X0 = 0.1, X1 = 9.0, Z0 = 0.1, Z1 = 26.0;
  caja(X0 + 0.15, X1 - 0.15, 4.75, 5.4, Z0 + 0.15, Z1 - 0.15, 'liso', BLA);
  // soffit: closes the canopy from below and ties it to the columns
  cuad([X0 + 0.15, 4.75, Z0 + 0.15], [X1 - 0.15, 4.75, Z0 + 0.15],
       [X1 - 0.15, 4.75, Z1 - 0.15], [X0 + 0.15, 4.75, Z1 - 0.15], 'liso', BLA);
  techo(X0 + 0.2, X1 - 0.2, Z0 + 0.2, Z1 - 0.2, 5.42, 'metal', 0xb4b6b5);
  // orange fascia, standing above the roof deck
  caja(X0, X1, 4.95, 5.8, Z0, Z0 + 0.2, 'liso', NAR);
  caja(X0, X1, 4.95, 5.8, Z1 - 0.2, Z1, 'liso', NAR);
  caja(X0, X0 + 0.2, 4.95, 5.8, Z0 + 0.2, Z1 - 0.2, 'liso', NAR);
  caja(X1 - 0.2, X1, 4.95, 5.8, Z0 + 0.2, Z1 - 0.2, 'liso', NAR);
  // pale lower lip
  caja(X0 + 0.06, X1 - 0.06, 4.7, 4.95, Z0 + 0.06, Z0 + 0.2, 'liso', 0xd9d5cc);
  caja(X0 + 0.06, X1 - 0.06, 4.7, 4.95, Z1 - 0.2, Z1 - 0.06, 'liso', 0xd9d5cc);
  caja(X0 + 0.06, X0 + 0.2, 4.7, 4.95, Z0 + 0.2, Z1 - 0.2, 'liso', 0xd9d5cc);
  caja(X1 - 0.2, X1 - 0.06, 4.7, 4.95, Z0 + 0.2, Z1 - 0.2, 'liso', 0xd9d5cc);
  // brand lettering
  aviso('frente', 0.7, 5.1, 5.03, 5.73, Z0 - 0.03, 'PRIMAX', {fondo: NAR, tinta: 0xffffff});

  // roof drains / ribs
  for (let z = 3; z < 25; z += 3.6) {
    caja(X0 + 0.2, X1 - 0.2, 5.4, 5.48, z, z + 0.08, 'metal', 0x9fa2a2);
  }

  // soffit luminaires
  for (let i = 0; i < 6; i++) {
    for (const x of [1.4, 4.3, 7.2]) {
      caja(x, x + 0.5, 4.68, 4.76, 2.2 + i * 4.1, 2.7 + i * 4.1, 'liso', 0xffffff);
    }
  }

  // ---------- columns, islands and pumps ----------
  const filas = [3.2, 9.4, 15.6, 21.8];
  const cols = [2.0, 7.1];
  for (const z of filas) {
    // raised island
    caja(0.8, 8.3, 0.1, 0.27, z - 0.6, z + 0.6, 'concreto', 0xbdbab0);
    caja(0.74, 0.86, 0.1, 0.29, z - 0.6, z + 0.6, 'liso', AMA);
    caja(8.24, 8.36, 0.1, 0.29, z - 0.6, z + 0.6, 'liso', AMA);

    for (const x of cols) {
      // column runs through the soffit up to the canopy deck
      caja(x - 0.18, x + 0.18, 0.2, 5.41, z - 0.18, z + 0.18, 'liso', AMA);
      caja(x - 0.21, x + 0.21, 0.27, 0.95, z - 0.21, z + 0.21, 'liso', AZU);
      caja(x - 0.32, x + 0.32, 4.5, 4.76, z - 0.32, z + 0.32, 'liso', AMA);

      // blue and orange winged signs
      const zs = z - 0.23;
      caja(x - 0.2, x + 0.2, 3.05, 3.75, z - 0.25, z - 0.17, 'liso', AZU);
      cuad([x - 0.95, 3.7, zs], [x, 3.7, zs], [x, 3.1, zs], [x - 0.6, 3.1, zs], 'liso', AZU);
      cuad([x, 3.7, zs], [x + 0.95, 3.7, zs], [x + 0.6, 3.1, zs], [x, 3.1, zs], 'liso', NAR);
      aviso('frente', x - 0.36, x + 0.36, 3.25, 3.55, z - 0.27, 'G-Prix', {fondo: AZU, tinta: 0xffffff});
      // small notice on the column
      pano('frente', x - 0.15, x + 0.15, 1.5, 2.1, z - 0.2, 'liso', BLA);
    }

    // two dispensers per island
    for (const x of [3.65, 5.45]) {
      caja(x - 0.48, x + 0.48, 0.27, 1.25, z - 0.28, z + 0.28, 'liso', BLA);
      caja(x - 0.48, x + 0.48, 1.25, 2.05, z - 0.25, z + 0.25, 'metal', GRI);
      caja(x - 0.52, x + 0.52, 2.05, 2.4, z - 0.3, z + 0.3, 'liso', NAR);
      caja(x - 0.5, x + 0.5, 0.27, 0.6, z - 0.3, z + 0.3, 'liso', AZU);
      ventana('frente', x - 0.34, x + 0.34, 1.4, 1.95, z - 0.25,
        {vidrio: VID, marco: OSC, grosor: 0.05, saliente: 0.03});
      ventana('fondo', x - 0.34, x + 0.34, 1.4, 1.95, z + 0.25,
        {vidrio: VID, marco: OSC, grosor: 0.05, saliente: 0.03});
      // hoses and nozzles at both ends
      for (const s of [-1, 1]) {
        const a = x + s * 0.53;
        caja(a - 0.06, a + 0.06, 0.55, 1.95, z - 0.05, z + 0.05, 'liso', 0x202224);
        caja(a - 0.07, a + 0.07, 1.05, 1.35, z - 0.13, z + 0.13, 'liso', AMA);
      }
    }

    // yellow protective hoops
    for (const x of [1.15, 7.85]) {
      caja(x - 0.05, x + 0.05, 0.2, 1.05, z - 0.5, z - 0.4, 'metal', AMA);
      caja(x - 0.05, x + 0.05, 0.2, 1.05, z + 0.4, z + 0.5, 'metal', AMA);
      caja(x - 0.05, x + 0.05, 0.95, 1.05, z - 0.5, z + 0.5, 'metal', AMA);
    }
  }

  // ---------- shop and office at the back ----------
  const sx0 = 0.4, sx1 = 8.7, sz0 = 26.6, sz1 = 33.5, H = 4.0;
  caja(sx0, sx1, 0, H, sz0, sz1, 'liso', BEI);
  caja(sx0 - 0.05, sx1 + 0.05, 0.1, 0.4, sz0 - 0.05, sz1 + 0.05, 'concreto', 0x77736b);
  // parapet
  caja(sx0 - 0.08, sx1 + 0.08, H, H + 0.4, sz0 - 0.08, sz0 + 0.15, 'liso', BEI);
  caja(sx0 - 0.08, sx1 + 0.08, H, H + 0.4, sz1 - 0.15, sz1 + 0.08, 'liso', BEI);
  caja(sx0 - 0.08, sx0 + 0.15, H, H + 0.4, sz0 + 0.15, sz1 - 0.15, 'liso', BEI);
  caja(sx1 - 0.15, sx1 + 0.08, H, H + 0.4, sz0 + 0.15, sz1 - 0.15, 'liso', BEI);
  techo(sx0 + 0.15, sx1 - 0.15, sz0 + 0.15, sz1 - 0.15, H + 0.03, 'concreto', 0x8f8d87);
  // rooftop unit
  caja(5.6, 6.9, H, H + 0.85, 29.5, 30.6, 'metal', 0xb9bcbc);

  // shopfront
  ventana('frente', 0.8, 3.5, 0.45, 2.85, sz0, {vidrio: VID, marco: OSC, nx: 3});
  ventana('frente', 3.7, 5.4, 0.12, 2.85, sz0 - 0.05, {vidrio: VID, marco: 0xb8bbbd, nx: 2});
  ventana('frente', 5.6, 8.3, 0.45, 2.85, sz0, {vidrio: VID, marco: OSC, nx: 3});
  caja(sx0, sx1, 3.05, 3.8, sz0 - 0.14, sz0, 'liso', 0xb52a25);
  aviso('frente', 2.6, 6.5, 3.12, 3.73, sz0 - 0.17, 'TIENDA', {fondo: 0xb52a25, tinta: 0xffffff});

  // left side
  caja(sx0 - 0.1, sx0, 3.05, 3.8, sz0, sz0 + 4.2, 'liso', 0xb52a25);
  ventana('izq', 27.2, 29.6, 0.9, 2.7, sx0, {vidrio: VID, marco: OSC, nx: 2});
  ventana('izq', 30.6, 32.4, 1.5, 2.7, sx0, {vidrio: VID, marco: OSC, nx: 2});
  // right side
  ventana('der', 27.4, 29.4, 1.2, 2.7, sx1, {vidrio: VID, marco: OSC, nx: 2});
  caja(sx1, sx1 + 0.05, 0.1, 2.3, 30.8, 31.8, 'metal', 0x6f7578);
  // back
  ventana('fondo', 1.4, 2.6, 1.9, 2.7, sz1, {vidrio: VID, marco: OSC, nx: 2});
  ventana('fondo', 6.3, 7.5, 1.9, 2.7, sz1, {vidrio: VID, marco: OSC, nx: 2});
  caja(4.0, 5.0, 0.1, 2.3, sz1, sz1 + 0.06, 'metal', 0x6f7578);
}
