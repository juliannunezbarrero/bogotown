export const medidas = { ancho: 21.7, fondo: 43.6, alto: 18.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e6da, MORADO = 0x6b4a52, JUNTA = 0x432e34, SOFITO = 0x4a3238;
  const LADR = 0xa8977c, MARCO = 0x5a5146, REJA = 0x4b443b, VID = 0x2f3a44;
  const CUB = 0x8d8b86, REMATE = 0x9a9890;
  const T = 13.4, R = 12.9;

  // box attached to a wall plane, projecting d metres outwards
  const pegado = (cara, a0, a1, y0, y1, p, d, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.02, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.02, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p + 0.02, y0, y1, a0, a1, mat, col);
    else caja(p - 0.02, p + d, y0, y1, a0, a1, mat, col);
  };
  // bronze window: ventilation louvre on top, low transom, sill
  const vent = (cara, a0, a1, y0, y1, p, nx) => {
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: nx, ny: 1});
    pegado(cara, a0 + 0.05, a1 - 0.05, y1 - 0.34, y1 - 0.06, p, 0.05, 'metal', REJA);
    for (let k = 0; k < 2; k++) {
      const y = y1 - 0.27 + k * 0.1;
      pegado(cara, a0 + 0.05, a1 - 0.05, y, y + 0.03, p, 0.07, 'metal', 0x7a7062);
    }
    pegado(cara, a0 + 0.05, a1 - 0.05, y0 + 0.34, y0 + 0.4, p, 0.065, 'metal', MARCO);
    pegado(cara, a0 - 0.05, a1 + 0.05, y0 - 0.08, y0, p, 0.1, 'metal', MARCO);
  };
  const baja = (cara, a0, a1, p) =>
    ventana(cara, a0, a1, 2.2, 2.75, p, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});

  // ===== FRONT BLOCK (purple frame around a recessed white wall) =====
  caja(1.35, 12.6, 0, 3.2, 1.0, 20.4, 'ladrillo', LADR);
  caja(1.35, 12.6, 3.2, 8.0, 1.0, 20.4, 'liso', BLANCO);
  caja(1.35, 12.6, 8.0, R, 3.2, 20.4, 'liso', BLANCO);
  caja(6.3, 12.6, 8.0, R, 1.0, 3.2, 'liso', BLANCO);
  caja(1.35, 1.65, 8.0, 11.0, 1.0, 3.2, 'liso', BLANCO);
  caja(1.35, 6.3, 11.0, R, 1.0, 3.2, 'liso', SOFITO);

  // purple frame
  caja(0.85, 12.6, 11.0, T, 0.4, 1.0, 'liso', MORADO);
  caja(0.85, 1.35, 11.0, T, 1.0, 7.0, 'liso', MORADO);
  caja(0.85, 12.6, 3.2, 5.2, 0.4, 1.0, 'liso', MORADO);
  caja(0.85, 1.35, 3.2, 5.2, 1.0, 7.0, 'liso', MORADO);
  caja(10.9, 12.6, 5.2, 11.0, 0.4, 1.0, 'liso', MORADO);
  pano('der', 0.4, 4.1, 3.2, T, 12.63, 'liso', MORADO);

  // panel joints
  for (let i = 1; i < 12; i++) {
    const x = 0.85 + i * 0.98;
    pano('frente', x - 0.015, x + 0.015, 11.0, T, 0.385, 'liso', JUNTA);
  }
  for (let i = 1; i < 11; i++) {
    const x = 0.85 + i * 1.07;
    pano('frente', x - 0.015, x + 0.015, 3.2, 5.2, 0.385, 'liso', JUNTA);
  }
  [5.2, 7.25, 8.2, 9.25, 11.0].forEach(y => {
    pano('frente', 10.9, 12.6, y - 0.015, y + 0.015, 0.385, 'liso', JUNTA);
    pano('der', 0.4, 4.1, y - 0.015, y + 0.015, 12.645, 'liso', JUNTA);
  });
  for (let i = 1; i < 6; i++) {
    const z = 0.4 + i * 1.1;
    pano('izq', z - 0.015, z + 0.015, 11.0, T, 0.835, 'liso', JUNTA);
    pano('izq', z - 0.015, z + 0.015, 3.2, 5.2, 0.835, 'liso', JUNTA);
  }
  caja(0.85, 12.6, T, T + 0.06, 0.4, 0.7, 'metal', REMATE);
  caja(0.85, 1.15, T, T + 0.06, 0.7, 7.0, 'metal', REMATE);

  // recessed balcony on the top floor
  pano('izq', 1.0, 3.2, 8.0, 11.0, 6.285, 'liso', 0x75666a);
  techo(1.65, 6.28, 1.0, 3.2, 8.02, 'concreto', 0x9b968c);
  ventana('frente', 1.75, 6.2, 8.05, 10.7, 3.2, {vidrio: VID, marco: MARCO, nx: 5, ny: 1});
  baranda('frente', 1.65, 6.3, 8.0, 1.06, {alto: 1.35, color: 0xa9b0b2, vidrio: 0x9fb4bb});

  // main facade windows
  vent('frente', 7.0, 10.15, 9.0, 10.75, 1.0, 3);
  vent('frente', 1.6, 6.15, 5.5, 7.25, 1.0, 5);
  vent('frente', 7.05, 10.2, 5.5, 7.25, 1.0, 3);
  [2.0, 3.7, 5.4, 7.4, 9.1, 10.8].forEach(x => baja('frente', x, x + 1.25, 1.0));

  // ===== WHITE WING, first step =====
  caja(12.6, 17.7, 0, 4.1, 4.1, 20.4, 'ladrillo', LADR);
  caja(12.6, 17.7, 4.1, R, 4.1, 20.4, 'liso', BLANCO);
  vent('frente', 13.4, 14.75, 9.0, 10.75, 4.1, 2);
  vent('frente', 15.95, 17.3, 9.0, 10.75, 4.1, 2);
  vent('frente', 13.4, 17.3, 5.5, 7.25, 4.1, 4);
  baja('frente', 13.4, 14.7, 4.1);
  baja('frente', 15.8, 17.1, 4.1);

  // ===== WHITE WING, second step and long right side =====
  caja(17.6, 21.55, 0, 4.1, 7.05, 38.55, 'ladrillo', LADR);
  caja(17.6, 21.55, 4.1, R, 7.05, 38.55, 'liso', BLANCO);
  vent('frente', 18.2, 21.0, 9.0, 10.75, 7.05, 3);
  vent('frente', 18.2, 21.0, 5.5, 7.25, 7.05, 3);
  baja('frente', 18.9, 20.3, 7.05);
  for (let i = 0; i < 7; i++) {
    const z = 7.05 + i * 4.5 + 0.8;
    if (i === 1) {
      vent('der', z, z + 1.2, 9.0, 10.75, 21.55, 2);
      vent('der', z + 1.75, z + 2.95, 9.0, 10.75, 21.55, 2);
    } else {
      vent('der', z, z + 2.9, 9.0, 10.75, 21.55, 3);
    }
    vent('der', z, z + 2.9, 5.5, 7.25, 21.55, 3);
    baja('der', z + 0.7, z + 2.1, 21.55);
  }
  [16.05, 25.05, 34.05].forEach(z =>
    pano('der', z - 0.02, z + 0.02, 4.1, T, 21.565, 'liso', 0xbdb9ad));
  vent('fondo', 18.4, 20.8, 9.0, 10.75, 38.55, 3);
  vent('fondo', 18.4, 20.8, 5.5, 7.25, 38.55, 3);

  // ===== REAR BLOCK (brick with purple crown) =====
  caja(0.85, 17.6, 0, 10.9, 20.4, 42.85, 'ladrillo', LADR);
  caja(0.85, 17.6, 10.9, R, 20.4, 42.85, 'liso', MORADO);
  for (let i = 0; i < 4; i++) {
    const x = 0.85 + i * 4.18 + 0.65;
    vent('fondo', x, x + 2.9, 8.5, 10.25, 42.85, 3);
    vent('fondo', x, x + 2.9, 5.2, 6.95, 42.85, 3);
    if (i !== 1) vent('fondo', x, x + 2.9, 1.4, 3.1, 42.85, 3);
  }
  ventana('fondo', 5.9, 8.3, 0.05, 2.7, 42.85, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(5.6, 8.6, 2.8, 2.95, 42.8, 43.2, 'metal', MARCO);
  for (let i = 1; i < 15; i++) {
    const x = 0.85 + i * 1.117;
    pano('fondo', x - 0.015, x + 0.015, 10.9, T, 42.865, 'liso', JUNTA);
  }
  for (let i = 1; i < 4; i++) {
    const z = 38.55 + i * 1.07;
    pano('der', z - 0.015, z + 0.015, 10.9, T, 17.615, 'liso', JUNTA);
  }
  for (let i = 1; i < 20; i++) {
    const z = 20.4 + i * 1.12;
    pano('izq', z - 0.015, z + 0.015, 10.9, T, 0.835, 'liso', JUNTA);
  }

  // ===== LEFT SIDE =====
  vent('izq', 2.0, 5.9, 5.55, 7.25, 1.35, 4);
  for (let i = 0; i < 3; i++) {
    const z = 7.8 + i * 4.2;
    vent('izq', z, z + 2.9, 9.0, 10.75, 1.35, 3);
    vent('izq', z, z + 2.9, 5.5, 7.25, 1.35, 3);
    if (i !== 1) baja('izq', z + 0.7, z + 2.1, 1.35);
  }
  ventana('izq', 12.2, 14.6, 0.05, 2.6, 1.35, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  for (let i = 0; i < 5; i++) {
    const z = 21.2 + i * 4.4;
    vent('izq', z, z + 2.9, 8.5, 10.25, 0.85, 3);
    vent('izq', z, z + 2.9, 5.2, 6.95, 0.85, 3);
    baja('izq', z + 0.7, z + 2.1, 0.85);
  }

  // ===== ROOF AND PARAPETS =====
  techo(1.35, 12.6, 1.0, 20.4, R + 0.02, 'concreto', CUB);
  techo(12.6, 17.7, 4.1, 20.4, R + 0.02, 'concreto', CUB);
  techo(17.7, 21.55, 7.05, 20.4, R + 0.02, 'concreto', CUB);
  techo(17.6, 21.55, 20.4, 38.55, R + 0.02, 'concreto', CUB);
  techo(0.85, 17.6, 20.4, 42.85, R + 0.02, 'concreto', CUB);
  const peto = (x0, x1, z0, z1, col) => {
    caja(x0, x1, R, T, z0, z1, 'liso', col);
    caja(x0, x1, T, T + 0.06, z0, z1, 'metal', REMATE);
  };
  peto(1.35, 1.6, 7.0, 20.4, BLANCO);
  peto(12.35, 12.6, 1.0, 4.1, MORADO);
  peto(12.6, 17.7, 4.1, 4.35, BLANCO);
  peto(17.45, 17.7, 4.35, 7.05, BLANCO);
  peto(17.7, 21.55, 7.05, 7.3, BLANCO);
  peto(21.3, 21.55, 7.3, 38.55, BLANCO);
  peto(17.6, 21.3, 38.3, 38.55, BLANCO);
  peto(17.35, 17.6, 38.55, 42.85, MORADO);
  peto(0.85, 17.35, 42.6, 42.85, MORADO);
  peto(0.85, 1.1, 20.4, 42.6, MORADO);
  peto(1.1, 1.6, 20.4, 20.65, MORADO);

  // plant room, skylight and equipment, set well back
  caja(7.0, 11.2, R, 15.1, 23.0, 28.0, 'liso', BLANCO);
  caja(6.9, 11.3, 15.1, 15.25, 22.9, 28.1, 'concreto', REMATE);
  pano('frente', 8.0, 9.0, R + 0.05, 15.0, 22.985, 'metal', MARCO);
  caja(5.0, 9.0, R, 13.3, 11.0, 16.0, 'concreto', REMATE);
  inclinado(5.0, 9.0, 13.3, 11.0, 13.85, 13.5, 'vidrio', 0x6f8790);
  inclinado(5.0, 9.0, 13.85, 13.5, 13.3, 16.0, 'vidrio', 0x6f8790);
  [5.0, 9.0].forEach(x =>
    cuad([x, 13.3, 11.0], [x, 13.3, 16.0], [x, 13.85, 13.5], [x, 13.85, 13.5], 'metal', MARCO));
  for (let i = 0; i < 3; i++)
    caja(13.6, 14.8, R, 13.75, 24 + i * 2.2, 25.2 + i * 2.2, 'metal', 0xb4b6b4);

  // antenna mast
  caja(19.94, 20.06, R, 17.6, 30.94, 31.06, 'metal', 0xb9bcbc);
  caja(19.98, 20.02, 17.6, 18.45, 30.98, 31.02, 'metal', 0xb9bcbc);
  caja(19.4, 20.6, 16.9, 16.95, 30.97, 31.03, 'metal', 0xb9bcbc);
  caja(19.97, 20.03, 16.4, 16.45, 30.4, 31.6, 'metal', 0xb9bcbc);
  caja(19.8, 20.2, R, 13.1, 30.8, 31.2, 'concreto', REMATE);
  // small lightning rods at the corners
  caja(1.0, 1.03, T, 14.1, 0.55, 0.58, 'metal', 0xb9bcbc);
  caja(21.4, 21.43, T, 14.1, 7.15, 7.18, 'metal', 0xb9bcbc);
}
