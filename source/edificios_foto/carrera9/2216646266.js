export const medidas = { ancho: 5.0, fondo: 27.5, alto: 16.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x929fac, JUNTA = 0x7b8792, LADRILLO = 0xa5694b;
  const VIDRIO = 0x65747d, MARCO = 0xd3d5d3, REMATE = 0xa9b1b8, CUBIERTA = 0x77787a;
  const X0 = 0.1, X1 = 4.9, ZB = 27.4, H = 13.6, TOP = 14.3;
  const S0 = 1.35, S1 = 3.55, R = 0.3;
  const PISOS = 5, PASO = 2.6, SILL = 1.5, HV = 1.45;

  // Main volume and front wall around the recessed window strip
  caja(X0, X1, 0, H, R, ZB, 'liso', AZUL);
  caja(X0, S0, 0, H, 0, R, 'liso', AZUL);
  caja(S1, X1, 0, H, 0, R, 'liso', AZUL);
  caja(S0, S1, 0, SILL, 0, R, 'liso', AZUL);

  // Front strip: windows alternating with brick spandrels
  for (let i = 0; i < PISOS; i++) {
    const y0 = SILL + i * PASO, y1 = y0 + HV;
    ventana('frente', S0 + 0.03, S1 - 0.03, y0 + 0.03, y1, R,
      {vidrio: VIDRIO, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: 2, ny: 1});
    const yTop = i < PISOS - 1 ? y0 + PASO : H;
    caja(S0, S1, y1, yTop, 0.06, R, 'ladrillo', LADRILLO);
    caja(S0, S1, y0 - 0.06, y0 + 0.02, -0.05, R, 'concreto', REMATE);
  }

  // Flower pots on the lowest sill
  caja(1.85, 2.3, 1.52, 1.8, 0.0, 0.2, 'liso', 0xd2cec3);
  caja(2.6, 3.2, 1.52, 1.82, 0.0, 0.2, 'liso', 0x985345);

  // Fine horizontal joints in the painted wall
  for (let i = 1; i <= PISOS; i++) {
    const y = i * PASO;
    caja(X0, S0, y, y + 0.035, -0.012, 0, 'liso', JUNTA);
    caja(S1, X1, y, y + 0.035, -0.012, 0, 'liso', JUNTA);
    pano('izq', 0, ZB, y, y + 0.035, X0 - 0.01, 'liso', JUNTA);
    pano('der', 0, ZB, y, y + 0.035, X1 + 0.01, 'liso', JUNTA);
    pano('fondo', X0, X1, y, y + 0.035, ZB + 0.01, 'liso', JUNTA);
  }

  // Plinth
  pano('frente', X0, X1, 0, 0.35, -0.01, 'concreto', 0x7c8287);
  pano('izq', 0, ZB, 0, 0.35, X0 - 0.012, 'concreto', 0x7c8287);
  pano('der', 0, ZB, 0, 0.35, X1 + 0.012, 'concreto', 0x7c8287);

  // Side windows, sparse on otherwise plain walls
  for (let i = 0; i < PISOS; i++) {
    const y0 = SILL + i * PASO, y1 = y0 + HV;
    for (const z of [8.0, 18.5]) {
      for (const cara of ['izq', 'der']) {
        const p = cara === 'izq' ? X0 : X1;
        const q = cara === 'izq' ? X0 - 0.015 : X1 + 0.015;
        ventana(cara, z, z + 1.8, y0, y1, p,
          {vidrio: VIDRIO, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
        const yTop = i < PISOS - 1 ? y0 + PASO : H;
        pano(cara, z, z + 1.8, y1, yTop, q, 'ladrillo', LADRILLO);
      }
    }
  }

  // Rear facade
  for (let i = 0; i < PISOS; i++) {
    const y0 = SILL + i * PASO, y1 = y0 + HV;
    if (i > 0) {
      ventana('fondo', 0.6, 2.3, y0, y1, ZB,
        {vidrio: VIDRIO, marco: MARCO, saliente: 0.05, nx: 2, ny: 1});
    }
    ventana('fondo', 2.8, 4.4, y0, y1, ZB,
      {vidrio: VIDRIO, marco: MARCO, saliente: 0.05, nx: 2, ny: 1});
  }
  caja(0.9, 1.9, 0, 2.15, ZB, ZB + 0.05, 'metal', 0x454b50);

  // Flat roof, parapets and copings
  techo(X0, X1, 0, ZB, H + 0.015, 'concreto', CUBIERTA);
  caja(X0, X1, H, TOP, 0, 0.18, 'liso', AZUL);
  caja(X0, X1, H, TOP, ZB - 0.18, ZB, 'liso', AZUL);
  caja(X0, X0 + 0.18, H, TOP, 0.18, ZB - 0.18, 'liso', AZUL);
  caja(X1 - 0.18, X1, H, TOP, 0.18, ZB - 0.18, 'liso', AZUL);
  caja(X0 - 0.05, X1 + 0.05, TOP, TOP + 0.08, -0.05, 0.22, 'concreto', REMATE);
  caja(X0 - 0.05, X1 + 0.05, TOP, TOP + 0.08, ZB - 0.22, ZB + 0.05, 'concreto', REMATE);
  caja(X0 - 0.05, X0 + 0.22, TOP, TOP + 0.08, 0.22, ZB - 0.22, 'concreto', REMATE);
  caja(X1 - 0.22, X1 + 0.05, TOP, TOP + 0.08, 0.22, ZB - 0.22, 'concreto', REMATE);

  // Stair head, set back from the street
  caja(1.2, 3.8, H, 15.88, 13, 17, 'liso', AZUL);
  caja(1.1, 3.9, 15.88, 16.0, 12.9, 17.1, 'concreto', REMATE);
  caja(2.0, 2.9, H, 15.65, 12.95, 13, 'metal', 0x555c61);

  // Roof vents
  caja(1.0, 1.5, H, 14.5, 21, 21.5, 'concreto', 0x9a9b98);
  caja(3.4, 3.9, H, 14.5, 7, 7.5, 'concreto', 0x9a9b98);
}
