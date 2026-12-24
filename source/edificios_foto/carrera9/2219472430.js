// The pedestrian bridge crossing the photos is street infrastructure, so it is not modelled.
// This is the brick apartment block behind it. The bridge and trees hide most of it, so its
// height, storey count, roof and unseen sides are partly inferred.
export const medidas = { ancho: 16.1, fondo: 22.8, alto: 13.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a6249, LAD2 = 0x84503c, CON = 0xc9c3b6, ZOC = 0x8b857b;
  const VID = 0x2e3a42, MAR = 0xe4e1d8, OSC = 0x2b2d2f, TEJ = 0x45434a, REJ = 0x303634;
  const P = 2.75, N = 4, H = P * N;
  const X0 = 0.1, X1 = 16.0, F = 0.2, R = 1.4, B = 22.3;

  // Massing: front body, core beside the side light well, rear body
  caja(X0, X1, 0, H, R, 9.9, 'ladrillo', LAD);
  caja(2.1, X1, 0, H, 9.9, 12.4, 'ladrillo', LAD);
  caja(X0, X1, 0, H, 12.4, B, 'ladrillo', LAD);
  // Front layer to the right of the recessed balconies
  caja(5.3, X1, 0, H, F, R, 'ladrillo', LAD);
  // Pier closing the balcony bay
  caja(X0, 0.45, 0, H, F, R, 'ladrillo', LAD);
  // Projecting brick volume on a concrete base
  caja(5.3, 8.0, P, H, -0.5, F, 'ladrillo', LAD2);
  caja(5.3, 8.0, P - 0.3, P, -0.55, F, 'concreto', CON);

  // Plinth
  caja(5.3, 8.5, 0, 0.45, F - 0.08, F, 'concreto', ZOC);
  caja(10.3, X1, 0, 0.45, F - 0.08, F, 'concreto', ZOC);

  // Balconies with recessed glazing
  for (let k = 0; k < N; k++) {
    const y = k * P;
    if (k > 0) {
      caja(0.45, 5.3, y - 0.22, y + 0.12, 0.05, R, 'concreto', CON);
      caja(0.45, 5.3, y + 0.12, y + 0.4, 0.1, 0.25, 'liso', CON);
      baranda('frente', 0.45, 5.3, y + 0.4, 0.17, { alto: 0.65, color: 0x555a5c, cada: 0.2 });
      ventana('frente', 0.8, 3.5, y + 0.14, y + 2.3, R, { vidrio: VID, marco: MAR, nx: 3, ny: 1 });
      ventana('frente', 3.9, 5.0, y + 0.95, y + 2.3, R, { vidrio: VID, marco: MAR, nx: 2 });
    } else {
      ventana('frente', 0.8, 2.7, 0.8, 2.25, R, { vidrio: VID, marco: OSC, nx: 6, ny: 2 });
      ventana('frente', 3.1, 5.0, 0.8, 2.25, R, { vidrio: VID, marco: OSC, nx: 6, ny: 2 });
    }
  }

  // Projecting volume: one window per floor
  for (let k = 1; k < N; k++) {
    const y = k * P;
    ventana('frente', 5.85, 7.45, y + 0.85, y + 2.25, -0.5, { vidrio: VID, marco: MAR, nx: 2 });
    caja(5.75, 7.55, y + 0.73, y + 0.85, -0.6, -0.5, 'concreto', CON);
  }
  // Barred window beneath it
  ventana('frente', 5.8, 7.5, 0.8, 2.15, F, { vidrio: VID, marco: OSC, nx: 6, ny: 2 });

  // Entrance and stair windows
  ventana('frente', 8.6, 10.2, 0.02, 2.25, F, { vidrio: VID, marco: OSC, nx: 2, ny: 1, grosor: 0.1 });
  caja(8.4, 10.4, 2.4, 2.58, -0.7, F, 'concreto', CON);
  for (let k = 1; k < N; k++) {
    const y = k * P;
    ventana('frente', 8.85, 9.95, y + 0.6, y + 2.2, F, { vidrio: VID, marco: MAR, nx: 1, ny: 2 });
  }

  // Right-hand bays
  const bahias = [[10.8, 12.9], [13.5, 15.6]];
  for (let k = 0; k < N; k++) {
    const y = k * P;
    for (const b of bahias) {
      if (k === 0) {
        ventana('frente', b[0], b[1], 0.8, 2.2, F, { vidrio: VID, marco: OSC, nx: 7, ny: 2 });
      } else {
        ventana('frente', b[0], b[1], y + 0.8, y + 2.25, F, { vidrio: VID, marco: MAR, nx: 3 });
        caja(b[0] - 0.1, b[1] + 0.1, y + 0.67, y + 0.8, F - 0.12, F, 'concreto', CON);
        // Low window guard
        caja(b[0], b[1], y + 1.2, y + 1.25, F - 0.12, F, 'metal', REJ);
      }
      caja(b[0] - 0.1, b[1] + 0.1, y + 2.25, y + 2.4, F - 0.07, F, 'concreto', CON);
    }
  }

  // Slab bands on the main facade
  for (let k = 1; k < N; k++) {
    caja(8.0, X1, k * P - 0.12, k * P + 0.08, F - 0.05, F, 'concreto', CON);
  }

  // Sides, rear and light well
  for (let k = 0; k < N; k++) {
    const y = k * P;
    for (const z of [3.2, 6.8, 14.4, 18.6]) {
      ventana('der', z, z + 1.5, y + 0.95, y + 2.25, X1, { vidrio: VID, marco: MAR, nx: 2 });
    }
    for (const z of [4.6, 15.8, 19.2]) {
      ventana('izq', z, z + 1.2, y + 0.95, y + 2.25, X0, { vidrio: VID, marco: MAR, nx: 2 });
    }
    ventana('izq', 10.5, 11.8, y + 1.0, y + 2.2, 2.1, { vidrio: VID, marco: MAR, nx: 2 });
    rejilla(X0, X1, y, y + P, 5, 1, (a0, a1, y0) => {
      ventana('fondo', a0 + 0.7, a1 - 0.7, y0 + 0.9, y0 + 2.25, B, { vidrio: VID, marco: MAR, nx: 2 });
    }, { margenX: 0, margenY: 0 });
  }

  // Concrete eaves
  const E = H + 0.2;
  caja(0.02, 16.08, H, E, 0, 9.9, 'concreto', CON);
  caja(2.05, 16.08, H, E, 9.9, 12.4, 'concreto', CON);
  caja(0.02, 16.08, H, E, 12.4, 22.38, 'concreto', CON);
  caja(5.25, 8.05, H, E, -0.6, 0, 'concreto', CON);

  // Two dark pitched roofs with brick gables
  const C = 13.1;
  const tejado = (z0, z1) => {
    const m = (z0 + z1) / 2, a = m - 0.15, b = m + 0.15;
    const xa = 0.05, xb = 16.05;
    cuad([xa, E, z0], [xb, E, z0], [xb, C, a], [xa, C, a], 'liso', TEJ);
    cuad([xb, E, z1], [xa, E, z1], [xa, C, b], [xb, C, b], 'liso', TEJ);
    cuad([xa, E, z1], [xa, E, z0], [xa, C, a], [xa, C, b], 'ladrillo', LAD);
    cuad([xb, E, z0], [xb, E, z1], [xb, C, b], [xb, C, a], 'ladrillo', LAD);
    caja(xa, xb, C - 0.08, C + 0.06, a - 0.05, b + 0.05, 'liso', 0x37353b);
    // Raised tile ribs
    for (let i = 1; i < 16; i++) {
      const x = xa + i;
      cuad([x - 0.04, E + 0.03, z0], [x + 0.04, E + 0.03, z0], [x + 0.04, C + 0.03, a], [x - 0.04, C + 0.03, a], 'liso', 0x39373d);
    }
  };
  tejado(0.02, 9.9);
  tejado(12.4, 22.36);

  // Flat roof between the pitches
  techo(2.1, X1, 9.9, 12.4, E + 0.02, 'concreto', 0x86827b);

  // Chimneys
  caja(12.2, 13.0, E, 13.55, 6.2, 6.9, 'ladrillo', LAD2);
  caja(12.1, 13.1, 13.55, 13.7, 6.1, 7.0, 'concreto', CON);
  caja(4.0, 4.8, E, 13.55, 15.4, 16.1, 'ladrillo', LAD2);
  caja(3.9, 4.9, 13.55, 13.7, 15.3, 16.2, 'concreto', CON);
}
