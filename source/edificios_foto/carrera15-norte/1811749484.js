export const medidas = { ancho: 15.1, fondo: 27.9, alto: 22.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb9af92, BEIGE2 = 0xa79d82, SOMBRA = 0x8b836d, ROJO = 0x8c4538, ROJO2 = 0x74372d;
  const OSC = 0x2a2624, MARCO = 0x2e2c2b, GRIS = 0x77756f;
  const AZUL = 0x44557a, NEGRO = 0x2b323c, CLARO = 0xa9b3ba, MEDIO = 0x66727e, BLANCO = 0xc2c8ca, VINO = 0x4a2c30;
  const SOF = 5.3, Y0 = 6.1, V0 = 7.5, PASO = 2.85, HV = 1.35, N = 5, TECHO = 20.6, ALTO = 21.4, ALTOB = 21.1;
  const R = 13.88, B = 15.05;

  // horizontal soffit seen from below
  const bajo = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- Upper massing (with the light well on the left) ----------
  caja(0.1, R, SOF, TECHO, 0.8, 12.0, 'concreto', BEIGE2);
  caja(2.75, R, SOF, TECHO, 12.0, 14.5, 'concreto', BEIGE2);
  caja(0.1, R, SOF, TECHO, 14.5, 24.8, 'concreto', BEIGE2);
  caja(0.1, 13.5, SOF, TECHO, 24.8, 27.8, 'concreto', BEIGE2);
  bajo(0.1, R, 0.8, 12.0, SOF - 0.01, 0x4a4540);
  bajo(2.75, R, 12.0, 24.8, SOF - 0.01, 0x4a4540);

  // ---------- Main facade: bands, slanted base, recessed windows ----------
  const F0 = 0.35, F1 = 13.55;
  inclinado(F0, F1, SOF, 0.8, Y0, 0, 'concreto', BEIGE2);
  cuad([F0, SOF, 0.8], [F1, SOF, 0.8], [F1, Y0, 0], [F0, Y0, 0], 'concreto', BEIGE2);
  caja(F0, F1, Y0, V0, 0, 0.8, 'concreto', BEIGE);
  const colores = [
    [AZUL, MEDIO, CLARO, AZUL],
    [NEGRO, NEGRO, CLARO, BLANCO],
    [MEDIO, MEDIO, CLARO, CLARO],
    [NEGRO, NEGRO, VINO, VINO],
    [NEGRO, NEGRO, NEGRO, NEGRO]
  ];
  for (let i = 0; i < N; i++) {
    const y0 = V0 + i * PASO, y1 = y0 + HV;
    const yb = i === N - 1 ? ALTO : y0 + PASO;
    caja(F0, F1, y1, yb, 0, 0.8, 'concreto', BEIGE);
    bajo(F0, F1, 0, 0.8, y1 - 0.01, SOMBRA);
    // beige ends and red reveals
    caja(F0, 0.62, y0, y1, 0, 0.8, 'concreto', BEIGE);
    caja(13.28, F1, y0, y1, 0, 0.8, 'concreto', BEIGE);
    caja(0.62, 0.85, y0, y1, 0.08, 0.8, 'liso', ROJO);
    caja(13.2, 13.28, y0, y1, 0.08, 0.8, 'liso', ROJO);
    // red piers
    caja(4.0, 4.55, y0, y1, 0.42, 0.8, 'liso', ROJO);
    caja(9.7, 10.2, y0, y1, 0.42, 0.8, 'liso', ROJO);
    const c = colores[i];
    const op = (v, nx) => ({ vidrio: v, marco: MARCO, grosor: 0.05, saliente: 0.06, nx: nx, ny: 1 });
    ventana('frente', 0.85, 4.0, y0, y1, 0.8, op(c[0], 4));
    ventana('frente', 4.55, 6.76, y0, y1, 0.8, op(c[1], 3));
    ventana('frente', 6.76, 9.7, y0, y1, 0.8, op(c[2], 4));
    if (i === 1 || i === 2) {
      ventana('frente', 10.2, 11.7, y0, y1, 0.8, op(c[3], 2));
      ventana('frente', 11.7, 13.2, y0, y1, 0.8, op(i === 1 ? 0x6b5355 : CLARO, 2));
    } else {
      ventana('frente', 10.2, 13.2, y0, y1, 0.8, op(c[3], 4));
    }
  }
  // thin metal coping
  caja(F0, F1, ALTO - 0.06, ALTO, -0.03, 0.8, 'metal', 0x8f8a7c);

  // full-height red fins, bending with the slanted base
  const aleta = (x0, x1, z1) => {
    caja(x0, x1, Y0, ALTOB, 0.2, z1, 'liso', ROJO);
    cuad([x0, SOF, 0.7], [x1, SOF, 0.7], [x1, Y0, 0.2], [x0, Y0, 0.2], 'liso', ROJO);
    cuad([x1, SOF, 0.7], [x1, Y0, 0.2], [x1, Y0, z1], [x1, SOF, z1], 'liso', ROJO);
    cuad([x0, SOF, 0.7], [x0, Y0, 0.2], [x0, Y0, z1], [x0, SOF, z1], 'liso', ROJO);
  };
  aleta(0.06, F0, 0.8);
  aleta(F1, 13.92, 1.25);

  // ---------- Projecting bay on the right side ----------
  const Z0 = 1.2, Z1 = 19.45;
  caja(R, 14.9, Y0, TECHO, Z0 + 0.15, Z1 - 0.1, 'concreto', BEIGE2);
  caja(R, B, Y0, V0, Z0, Z1, 'concreto', BEIGE);
  cuad([R, SOF, Z0], [B, Y0, Z0], [B, Y0, Z1], [R, SOF, Z1], 'concreto', BEIGE2);
  cuad([R, SOF, Z0], [B, Y0, Z0], [14.5, Y0, Z0], [R, Y0, Z0], 'concreto', BEIGE);
  cuad([R, SOF, Z1], [B, Y0, Z1], [14.5, Y0, Z1], [R, Y0, Z1], 'concreto', BEIGE);
  const tonos = [MEDIO, CLARO, NEGRO, MEDIO, CLARO];
  for (let i = 0; i < N; i++) {
    const y0 = V0 + i * PASO, y1 = y0 + HV;
    const yb = i === N - 1 ? ALTOB : y0 + PASO;
    caja(R, B, y1, yb, Z0, Z1, 'concreto', BEIGE);
    bajo(R, B, Z0, Z1, y1 - 0.01, SOMBRA);
    ventana('frente', 13.92, 14.9, y0, y1, Z0 + 0.15,
      { vidrio: i === 3 ? VINO : i === 1 ? 0x6d6470 : MEDIO, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 1, ny: 1 });
    const za = Z0 + 0.15, zb = Z1 - 0.1, paso = (zb - za) / 5;
    for (let k = 0; k < 5; k++) {
      ventana('der', za + k * paso, za + (k + 1) * paso, y0, y1, 14.9,
        { vidrio: tonos[(i + k * 2) % 5], marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 4, ny: 1 });
    }
    // rear part of the right side, light well and back
    ventana('der', 20.6, 23.6, y0, y1, R, { vidrio: NEGRO, marco: MARCO, nx: 4, ny: 1 });
    ventana('izq', 12.5, 14.0, y0, y1, 2.75, { vidrio: MEDIO, marco: MARCO, nx: 2, ny: 1 });
    ventana('fondo', 0.9, 4.2, y0, y1, 27.8, { vidrio: NEGRO, marco: MARCO, nx: 4, ny: 1 });
    ventana('fondo', 4.9, 8.9, y0, y1, 27.8, { vidrio: MEDIO, marco: MARCO, nx: 5, ny: 1 });
    ventana('fondo', 9.6, 12.8, y0, y1, 27.8, { vidrio: NEGRO, marco: MARCO, nx: 4, ny: 1 });
  }

  // ---------- Ground floor and mezzanine, set back behind the columns ----------
  caja(0.1, 12.6, 0, SOF, 4.0, 12.0, 'liso', 0x5a4540);
  caja(2.75, 12.6, 0, SOF, 12.0, 14.5, 'concreto', BEIGE2);
  caja(0.1, 12.6, 0, SOF, 14.5, 24.8, 'concreto', BEIGE2);
  caja(0.1, 13.5, 0, SOF, 24.8, 27.8, 'concreto', BEIGE2);
  caja(0.1, 0.3, 0, SOF, 1.4, 4.0, 'liso', ROJO2);

  // red columns
  const FC = 0.6;
  caja(0.1, 0.7, 0, SOF + 0.1, FC, 1.6, 'liso', ROJO);
  caja(3.98, 4.57, 0, SOF + 0.1, FC, 1.6, 'liso', ROJO);
  caja(9.68, 10.22, 0, SOF + 0.1, FC, 1.6, 'liso', ROJO);
  caja(13.3, 13.9, 0, SOF + 0.1, FC, 1.6, 'liso', ROJO);
  for (const z of [7.2, 13.0, 18.7]) caja(13.3, 13.9, 0, SOF, z, z + 0.7, 'liso', ROJO);
  caja(1.0, 1.5, 0, SOF, 3.3, 4.0, 'liso', ROJO2);
  caja(3.5, 4.0, 0, SOF, 3.3, 4.0, 'liso', ROJO2);

  // mezzanine slab with its red edge, wrapping the corner
  caja(4.0, 13.4, 2.65, 3.05, 2.2, 4.0, 'liso', ROJO);
  caja(12.6, 13.4, 2.65, 3.05, 4.0, 19.4, 'liso', ROJO);
  bajo(4.0, 13.4, 2.2, 4.0, 2.64, 0x4a3b36);
  bajo(12.6, 13.4, 4.0, 19.4, 2.64, 0x4a3b36);
  baranda('frente', 4.0, 13.35, 3.05, 2.26, { alto: 0.9, color: OSC, cada: 0.3 });
  baranda('der', 2.26, 19.3, 3.05, 13.34, { alto: 0.9, color: OSC, cada: 0.4 });

  // mezzanine shop windows
  const vm = { vidrio: 0x30343a, marco: OSC, grosor: 0.07, saliente: 0.06, nx: 3, ny: 1 };
  ventana('frente', 4.3, 7.0, 3.1, 4.8, 4.0, vm);
  ventana('frente', 7.2, 9.8, 3.1, 4.8, 4.0, vm);
  ventana('frente', 10.0, 12.5, 3.1, 4.8, 4.0, vm);
  pano('frente', 4.0, 12.6, 4.85, 5.28, 3.97, 'liso', OSC);
  for (let k = 0; k < 5; k++)
    ventana('der', 4.3 + k * 3, 7.0 + k * 3, 3.1, 4.9, 12.6, vm);

  // left bay: entrance with shutter and blue door
  caja(0.3, 4.0, 2.6, 3.05, 3.2, 4.0, 'liso', ROJO);
  bajo(0.3, 4.0, 3.2, 4.0, 2.59, ROJO2);
  pano('frente', 1.5, 3.5, 0, 2.6, 3.96, 'metal', 0x3a3a3c);
  for (let k = 1; k < 8; k++) pano('frente', 1.5, 3.5, k * 0.32, k * 0.32 + 0.03, 3.94, 'metal', 0x565656);
  pano('frente', 0.3, 1.0, 0, 2.3, 3.96, 'liso', 0x2c5488);
  ventana('frente', 1.5, 3.5, 3.1, 4.9, 4.0, { vidrio: NEGRO, marco: OSC, nx: 3, ny: 1 });

  // passage to the building lobby
  pano('frente', 4.57, 5.3, 0, 2.6, 3.96, 'liso', 0xd2cec4);
  pano('frente', 5.3, 6.2, 0, 2.6, 3.96, 'liso', OSC);
  caja(5.72, 6.2, 0, 2.65, 2.45, 2.6, 'liso', 0xe4e2dc);
  for (let k = 0; k < 8; k++) pano('frente', 5.82, 6.1, 0.35 + k * 0.27, 0.51 + k * 0.27, 2.43, 'liso', 0x33302e);

  // ground floor shops
  caja(6.2, 13.2, 0, 2.65, 2.45, 4.0, 'liso', 0x3a3634);
  caja(12.6, 13.2, 0, 2.65, 4.0, 12.0, 'liso', 0x6b3a32);
  const vt = (n) => ({ vidrio: 0x5b6b74, marco: 0xb8babb, grosor: 0.06, saliente: 0.05, nx: n, ny: 1 });
  ventana('frente', 6.3, 7.5, 0.1, 2.1, 2.45, vt(2));
  ventana('frente', 7.5, 8.35, 0.05, 2.1, 2.45, vt(1));
  aviso('frente', 6.25, 8.4, 2.12, 2.68, 2.17, 'DELUM', { fondo: 0x25272a, tinta: 0xf2f2f2 });
  caja(6.25, 8.4, 2.12, 2.68, 2.18, 2.5, 'liso', 0x25272a);
  ventana('frente', 8.5, 9.4, 0.1, 2.1, 2.45, { vidrio: 0x3d4a55, marco: OSC, nx: 1, ny: 3 });
  ventana('frente', 9.4, 10.3, 0.05, 2.1, 2.45, { vidrio: 0x3d4a55, marco: OSC, nx: 1, ny: 1 });
  caja(8.45, 10.35, 2.12, 2.68, 2.18, 2.5, 'liso', 0x17171a);
  aviso('frente', 8.45, 10.35, 2.12, 2.68, 2.17, 'Point Center', { fondo: 0x17171a, tinta: 0xf0ece8 });

  // corner betting shop, sign turning the corner
  pano('frente', 10.4, 13.2, 0, 0.9, 2.43, 'liso', 0x8f3028);
  ventana('frente', 11.3, 13.1, 0.9, 2.0, 2.45, vt(3));
  ventana('frente', 10.45, 11.25, 0.03, 2.0, 2.45, { vidrio: 0x23262b, marco: 0x8f3028, nx: 1, ny: 1 });
  caja(10.4, 13.45, 2.05, 2.8, 2.1, 6.2, 'liso', 0xc2282c);
  aviso('frente', 10.42, 12.1, 2.05, 2.8, 2.08, 'PARA TODO', { fondo: 0xcf2a2c, tinta: 0xffe14a });
  aviso('frente', 12.1, 13.43, 2.05, 2.8, 2.08, 'BetPlay', { fondo: 0x26409a, tinta: 0xffffff });
  aviso('der', 2.12, 4.1, 2.05, 2.8, 13.47, 'BetPlay', { fondo: 0x26409a, tinta: 0xffffff });
  aviso('der', 4.1, 6.18, 2.05, 2.8, 13.47, 'PARA TODO', { fondo: 0xcf2a2c, tinta: 0xffe14a });
  ventana('der', 2.6, 4.3, 0.8, 2.0, 13.2, vt(2));
  ventana('der', 4.4, 6.1, 0.8, 2.0, 13.2, vt(2));
  ventana('der', 8.2, 11.8, 0.1, 2.3, 13.2, vt(4));
  ventana('der', 13.9, 18.3, 0.1, 2.4, 12.6, vt(5));
  ventana('der', 20.4, 23.8, 0.6, 2.4, 12.6, vt(4));

  // back ground floor
  pano('fondo', 1.2, 4.2, 0, 2.6, 27.83, 'metal', 0x5b5d60);
  pano('fondo', 5.4, 6.4, 0, 2.2, 27.83, 'metal', 0x46423e);
  ventana('fondo', 7.6, 12.6, 1.0, 2.4, 27.8, { vidrio: NEGRO, marco: MARCO, nx: 5, ny: 1 });
  ventana('fondo', 1.2, 12.6, 3.6, 4.8, 27.8, { vidrio: NEGRO, marco: MARCO, nx: 10, ny: 1 });

  // ---------- Roof ----------
  techo(0.3, 13.68, 0.8, 11.8, TECHO + 0.02, 'concreto', GRIS);
  techo(2.95, 13.68, 11.8, 14.7, TECHO + 0.02, 'concreto', GRIS);
  techo(0.3, 13.3, 14.7, 27.6, TECHO + 0.02, 'concreto', GRIS);
  const pret = (x0, x1, z0, z1) => caja(x0, x1, TECHO - 0.05, ALTOB, z0, z1, 'concreto', BEIGE);
  pret(0.1, 0.3, 0.8, 12.0);
  pret(0.3, 2.95, 11.8, 12.0);
  pret(2.75, 2.95, 12.0, 14.5);
  pret(0.1, 2.95, 14.5, 14.7);
  pret(0.1, 0.3, 14.7, 27.8);
  pret(0.3, 13.5, 27.6, 27.8);
  pret(13.3, 13.5, 24.8, 27.6);
  pret(13.3, R, 24.6, 24.8);
  pret(13.68, R, 1.25, 24.6);
  // stair and lift housing
  caja(4.0, 8.0, TECHO, 22.2, 14.0, 18.0, 'concreto', BEIGE2);
  pano('frente', 5.4, 6.3, TECHO + 0.03, 22.0, 13.97, 'metal', 0x5a5550);
}
