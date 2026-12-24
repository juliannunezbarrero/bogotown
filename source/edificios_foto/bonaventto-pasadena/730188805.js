export const medidas = { ancho: 9.1, fondo: 23.4, alto: 10.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OCRE = 0xe0a04a, NAR = 0xe09a62, ROJO = 0x9c4038, TEJA = 0xb8574a, TEJA2 = 0xcf7566;
  const GRIS = 0xb3aa98, MAD = 0x5c4a3c, MAD2 = 0x46382e, VID = 0x2a3238, NEGRO = 0x1f1f22;
  const VERDE = 0x7f9a70, CREMA = 0xcdbf9f, LAD = 0xa8674f, VIGA = 0x7a4630;

  const reja = (cara, a0, a1, y0, y1, p, cada = 0.14) => {
    const s = (cara === 'der' || cara === 'fondo') ? 1 : -1;
    baranda(cara, a0, a1, y0, p + s * 0.08, { alto: y1 - y0, color: NEGRO, cada });
  };
  const vent = (cara, a0, a1, y0, y1, p, nx = 2, ny = 1, conReja = true, marco = ROJO) => {
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VID, marco, grosor: 0.1, saliente: 0.07, nx, ny });
    if (conReja) reja(cara, a0 + 0.05, a1 - 0.05, y0 + 0.04, y1 - 0.04, p);
  };

  // ---------- Two-storey body ----------
  caja(0, 3.7, 0, 6.15, 0.4, 6.2, 'liso', OCRE);
  caja(0, 0.65, 0, 6.15, 0.2, 0.4, 'liso', OCRE);
  caja(3.55, 3.7, 0, 6.15, 0.2, 0.4, 'liso', OCRE);
  caja(0.65, 3.55, 2.6, 6.15, 0.2, 0.4, 'liso', OCRE);
  caja(3.7, 8.55, 0, 6.1, 1.9, 12.5, 'liso', OCRE);

  // ---------- Rear three-storey body, bare render ----------
  caja(0.1, 8.78, 0, 9, 12.5, 18.4, 'concreto', GRIS);
  caja(0.1, 3.7, 0, 9, 10.4, 12.5, 'concreto', GRIS);
  caja(0.1, 5.4, 0, 8.4, 18.4, 23.3, 'concreto', GRIS);
  pano('frente', 3.7, 8.78, 6.1, 9, 12.48, 'liso', NAR);
  const pretil = (x0, x1, z0, z1, y, h, c) => {
    caja(x0, x1, y, y + h, z0, z0 + 0.15, 'concreto', c);
    caja(x0, x1, y, y + h, z1 - 0.15, z1, 'concreto', c);
    caja(x0, x0 + 0.15, y, y + h, z0 + 0.15, z1 - 0.15, 'concreto', c);
    caja(x1 - 0.15, x1, y, y + h, z0 + 0.15, z1 - 0.15, 'concreto', c);
  };
  pretil(0.1, 8.78, 12.5, 18.4, 9, 0.25, GRIS);
  pretil(0.1, 5.4, 18.4, 23.3, 8.4, 0.25, GRIS);
  for (let i = 0; i < 7; i++) {
    const w = i % 2 ? 0.2 : 0.32;
    caja(8.78 - w, 8.82, 6.75 + i * 0.32, 6.98 + i * 0.32, 12.44, 12.5 + w, 'concreto', CREMA);
  }

  // ---------- Garage ----------
  caja(0.65, 3.55, 0, 2.6, 0.32, 0.4, 'liso', MAD);
  for (let i = 1; i < 19; i++) {
    const x = 0.65 + i * 2.9 / 19;
    pano('frente', x - 0.012, x + 0.012, 0.02, 2.58, 0.31, 'liso', MAD2);
  }
  caja(2.0, 2.05, 0, 2.6, 0.28, 0.32, 'liso', MAD2);
  caja(1.8, 2.3, 1.22, 1.28, 0.27, 0.32, 'metal', 0x3a3532);
  caja(1.25, 1.45, 1.5, 1.6, 0.27, 0.32, 'metal', 0x3a3532);
  caja(0.55, 3.65, 2.6, 2.7, 0.15, 0.2, 'liso', ROJO);
  caja(2.2, 2.68, 1.9, 2.5, 0.28, 0.32, 'liso', 0xf2f0ec);
  aviso('frente', 2.22, 2.66, 2.36, 2.49, 0.27, 'GARAJE', { fondo: 0xf2f0ec, tinta: 0x222222 });
  aviso('frente', 2.28, 2.6, 2.04, 2.35, 0.27, 'P', { fondo: 0xf2f0ec, tinta: 0xb02020 });
  aviso('frente', 2.22, 2.66, 1.91, 2.03, 0.27, 'NO PARQUEAR', { fondo: 0xf2f0ec, tinta: 0xb02020 });
  // lantern
  caja(1.83, 1.95, 2.85, 3.1, 0.02, 0.14, 'metal', NEGRO);
  caja(1.86, 1.92, 3.08, 3.16, 0.05, 0.2, 'metal', NEGRO);

  // ---------- Bands and pilasters ----------
  caja(0, 3.76, 3.25, 3.55, 0.12, 0.2, 'liso', ROJO);
  caja(3.7, 3.76, 3.25, 3.55, 0.2, 1.9, 'liso', ROJO);
  caja(3.48, 3.75, 3.55, 6.1, 0.15, 0.45, 'liso', ROJO);
  caja(0, 0.12, 3.55, 6.1, 0.16, 0.2, 'liso', ROJO);
  caja(8.55, 8.61, 3.25, 3.5, 1.9, 12.5, 'liso', ROJO);
  caja(8.4, 8.6, 0, 6.05, 1.85, 2.05, 'liso', ROJO);

  // ---------- Large first-floor window with projecting grille ----------
  ventana('frente', 0.5, 3.25, 4.25, 5.7, 0.2, { vidrio: VID, marco: ROJO, grosor: 0.15, saliente: 0.09, nx: 4, ny: 1 });
  caja(0.55, 3.2, 4.28, 4.34, -0.06, 0.2, 'metal', NEGRO);
  caja(0.55, 3.2, 5.56, 5.62, -0.06, 0.2, 'metal', NEGRO);
  baranda('frente', 0.58, 3.17, 4.32, -0.03, { alto: 1.27, color: NEGRO, cada: 0.13 });
  caja(0.58, 3.17, 4.92, 4.95, -0.05, -0.01, 'metal', NEGRO);

  // ---------- Recessed right wing: entrance and balcony ----------
  caja(3.7, 8.9, 3.2, 3.5, 1.1, 1.9, 'liso', ROJO);
  baranda('frente', 3.78, 8.85, 3.5, 1.16, { alto: 0.95, color: NEGRO, cada: 0.13 });
  baranda('der', 1.16, 1.9, 3.5, 8.84, { alto: 0.95, color: NEGRO, cada: 0.13 });
  for (let i = 0; i < 8; i++) {
    const x = 4.1 + i * 0.62;
    caja(x - 0.08, x + 0.08, 3.88, 4.04, 1.13, 1.17, 'metal', NEGRO);
  }
  vent('frente', 4.65, 5.65, 3.5, 5.65, 1.9, 2, 3);
  vent('frente', 5.72, 6.75, 4.2, 5.65, 1.9, 2, 1);
  vent('frente', 7.25, 8.15, 4.2, 5.65, 1.9, 2, 1);
  caja(4.35, 5.55, 0, 2.55, 1.83, 1.9, 'liso', ROJO);
  caja(4.47, 5.43, 0, 2.42, 1.79, 1.85, 'liso', MAD2);
  caja(4.93, 4.97, 0, 2.42, 1.76, 1.8, 'liso', MAD);
  vent('frente', 6.1, 7.9, 0.95, 2.4, 1.9, 3, 1);

  // ---------- Short stubs of the walls flanking the garage ramp ----------
  caja(0, 0.2, 0, 2.3, -1.0, 0.2, 'liso', 0xb84a40);
  caja(0, 0.24, 0, 1.6, -1.42, -1.0, 'liso', 0xb84a40);
  caja(3.7, 3.88, 0, 2.55, -1.1, 1.9, 'liso', NAR);
  caja(3.66, 3.92, 2.55, 2.68, -1.1, 1.9, 'liso', ROJO);
  caja(3.6, 4.0, 0, 2.7, -1.45, -1.05, 'ladrillo', LAD);
  caja(3.56, 4.04, 2.7, 2.78, -1.48, -1.01, 'concreto', CREMA);
  vent('izq', -0.95, 0.1, 1.05, 2.3, 3.7, 2, 1);

  // ---------- Clay tile roofs ----------
  const nervio = (a, b, dx, dz) => {
    const h = 0.07;
    const a1 = [a[0] - dx, a[1], a[2] - dz], a2 = [a[0] + dx, a[1], a[2] + dz], at = [a[0], a[1] + h, a[2]];
    const b1 = [b[0] - dx, b[1], b[2] - dz], b2 = [b[0] + dx, b[1], b[2] + dz], bt = [b[0], b[1] + h, b[2]];
    cuad(a1, at, bt, b1, 'liso', TEJA2);
    cuad(at, a2, b2, bt, 'liso', TEJA);
  };
  // over the garage
  inclinado(0, 4.0, 6.15, -0.45, 6.65, 1.5, 'liso', TEJA);
  caja(0, 4.0, 6.05, 6.14, -0.42, 0.45, 'liso', VIGA);
  caja(3.7, 4.0, 6.05, 6.14, 0.45, 1.5, 'liso', VIGA);
  cuad([4.0, 6.1, -0.45], [4.0, 6.1, 1.5], [4.0, 6.65, 1.5], [4.0, 6.15, -0.45], 'liso', TEJA);
  cuad([0, 6.1, -0.45], [0, 6.1, 1.5], [0, 6.65, 1.5], [0, 6.15, -0.45], 'liso', CREMA);
  for (let i = 0; i < 16; i++) {
    const x = 0.125 + i * 0.25;
    nervio([x, 6.15, -0.45], [x, 6.65, 1.5], 0.09, 0);
    caja(x - 0.085, x + 0.085, 6.08, 6.21, -0.5, -0.42, 'liso', TEJA2);
  }
  for (let i = 0; i < 7; i++) {
    const x = 0.2 + i * 0.56;
    caja(x, x + 0.11, 5.9, 6.05, -0.36, 0.2, 'liso', VIGA);
  }
  // right wing, hipped at the corner
  const E = 5.95, T = 6.6;
  cuad([3.7, E, 1.2], [9.1, E, 1.2], [7.2, T, 3.1], [3.7, T, 3.1], 'liso', TEJA);
  cuad([9.1, E, 1.2], [9.1, E, 12.5], [7.2, T, 12.5], [7.2, T, 3.1], 'liso', TEJA);
  techo(3.7, 7.2, 3.1, 12.5, T, 'concreto', 0xa39a8c);
  caja(3.7, 9.08, 5.86, 5.94, 1.22, 1.9, 'liso', VIGA);
  caja(8.55, 9.08, 5.86, 5.94, 1.9, 12.5, 'liso', VIGA);
  for (let i = 0; i < 20; i++) {
    const x = 4.15 + i * 0.25;
    const d = Math.min(1.9, 9.1 - x);
    if (d > 0.1) nervio([x, E, 1.2], [x, E + d * 0.342, 1.2 + d], 0.09, 0);
    caja(x - 0.085, x + 0.085, 5.88, 6.01, 1.15, 1.23, 'liso', TEJA2);
  }
  for (let i = 0; i < 44; i++) {
    const z = 1.45 + i * 0.25;
    const d = Math.min(1.9, z - 1.2);
    nervio([9.1, E, z], [9.1 - d, E + d * 0.342, z], 0, 0.09);
    caja(9.02, 9.1, 5.88, 6.01, z - 0.085, z + 0.085, 'liso', TEJA2);
  }
  for (let i = 0; i < 9; i++) {
    const x = 4.1 + i * 0.55;
    caja(x, x + 0.11, 5.72, 5.86, 1.32, 1.9, 'liso', VIGA);
  }
  for (let i = 0; i < 16; i++) {
    const z = 2.2 + i * 0.65;
    caja(8.55, 8.98, 5.72, 5.86, z, z + 0.11, 'liso', VIGA);
  }

  // ---------- Chimney ----------
  caja(7.85, 8.45, 6.0, 7.45, 4.9, 5.6, 'concreto', CREMA);
  caja(7.95, 8.35, 7.45, 7.62, 5.0, 5.5, 'liso', 0x3a3430);
  caja(7.8, 8.5, 7.62, 7.72, 4.85, 5.65, 'concreto', 0x8a7763);

  // ---------- Third level: left volume, tower, low parapet volume ----------
  caja(0.12, 1.2, 6.1, 8.5, 1.6, 6.2, 'liso', NAR);
  caja(0, 0.12, 6.1, 8.55, 1.5, 6.2, 'liso', VERDE);
  caja(0, 0.2, 8.5, 9.0, 1.5, 1.75, 'concreto', CREMA);
  caja(0.2, 1.2, 8.5, 8.58, 1.56, 1.76, 'liso', ROJO);
  ventana('frente', 0.28, 1.08, 7.1, 7.75, 1.6, { vidrio: 0x23282b, marco: ROJO, grosor: 0.07, saliente: 0.05 });

  caja(1.2, 3.3, 6.1, 9.8, 1.5, 4.2, 'liso', NAR);
  caja(1.2, 3.3, 6.1, 8.6, 4.2, 6.2, 'liso', NAR);
  inclinado(1.2, 3.3, 9.8, 4.2, 8.65, 6.2, 'liso', NAR);
  cuad([3.3, 8.6, 4.2], [3.3, 8.6, 6.2], [3.3, 8.65, 6.2], [3.3, 9.8, 4.2], 'liso', NAR);
  cuad([1.2, 8.6, 4.2], [1.2, 8.6, 6.2], [1.2, 8.65, 6.2], [1.2, 9.8, 4.2], 'liso', NAR);
  // red trims of the tower
  caja(1.16, 1.32, 6.6, 9.8, 1.45, 1.5, 'liso', ROJO);
  caja(3.18, 3.35, 6.6, 9.8, 1.45, 1.62, 'liso', ROJO);
  caja(1.16, 3.35, 9.68, 9.82, 1.44, 1.52, 'liso', ROJO);
  caja(1.16, 3.35, 6.72, 6.88, 1.44, 1.52, 'liso', ROJO);
  ventana('frente', 1.8, 2.75, 8.05, 8.8, 1.5, { vidrio: 0x23282b, marco: ROJO, grosor: 0.08, saliente: 0.06 });

  caja(3.3, 3.7, 6.1, 7.6, 1.5, 6.2, 'liso', NAR);
  caja(3.7, 5.0, 6.0, 7.6, 3.1, 12.5, 'liso', NAR);
  caja(4.85, 5.05, 7.0, 7.7, 3.05, 3.25, 'concreto', CREMA);
  vent('der', 3.7, 4.6, 6.85, 7.4, 5.0, 2, 1, false);

  // ---------- Pergola frame ----------
  caja(1.2, 1.4, 9.8, 10.4, 1.55, 1.75, 'concreto', CREMA);
  caja(3.1, 3.3, 9.8, 10.4, 1.55, 1.75, 'concreto', CREMA);
  caja(1.2, 1.4, 9.8, 10.2, 3.95, 4.15, 'concreto', CREMA);
  caja(3.1, 3.3, 9.8, 10.2, 3.95, 4.15, 'concreto', CREMA);
  const AC = 0x38424f;
  for (const x of [1.27, 3.17]) {
    caja(x, x + 0.06, 10.35, 10.72, 1.62, 1.68, 'metal', AC);
    caja(x, x + 0.06, 10.15, 10.72, 4.02, 4.08, 'metal', AC);
    caja(x, x + 0.06, 10.7, 10.78, 1.5, 4.2, 'metal', AC);
  }
  caja(2.22, 2.28, 10.7, 10.78, 1.5, 4.2, 'metal', AC);
  for (let i = 0; i < 5; i++) {
    const z = 1.5 + i * 0.66;
    caja(1.1, 3.4, 10.7, 10.77, z, z + 0.06, 'metal', AC);
  }

  // ---------- Right side facade, painted section ----------
  vent('der', 7.5, 8.1, 4.4, 5.2, 8.55, 1, 1);
  vent('der', 8.5, 9.4, 4.05, 5.45, 8.55, 2, 1);
  vent('der', 10.1, 11.0, 4.05, 5.45, 8.55, 2, 1);
  vent('der', 11.4, 12.2, 4.75, 5.3, 8.55, 2, 1, false, CREMA);
  vent('der', 6.6, 7.5, 1.4, 2.6, 8.55, 2, 1);
  vent('der', 8.7, 9.9, 1.4, 2.6, 8.55, 2, 1);
  vent('der', 3.2, 4.6, 1.2, 2.6, 8.55, 2, 1);
  caja(8.55, 8.61, 0, 2.5, 10.8, 11.8, 'liso', CREMA);
  caja(8.6, 8.65, 0, 2.4, 10.9, 11.7, 'liso', MAD2);

  // ---------- Right side facade, bare rear section ----------
  pano('der', 12.55, 18.35, 0, 3.0, 8.79, 'liso', NAR);
  vent('der', 12.85, 13.35, 7.5, 8.1, 8.78, 1, 1, false, CREMA);
  vent('der', 13.65, 14.25, 7.0, 8.2, 8.78, 1, 1, false, CREMA);
  vent('der', 14.55, 15.25, 6.25, 8.3, 8.78, 1, 2, false, CREMA);
  caja(8.78, 9.08, 6.08, 6.2, 13.5, 15.6, 'concreto', GRIS);
  vent('der', 16.3, 17.1, 7.0, 8.1, 8.78, 1, 1, false, CREMA);
  vent('der', 12.85, 13.35, 4.6, 5.2, 8.78, 1, 1, false, CREMA);
  vent('der', 13.9, 15.2, 3.3, 5.5, 8.78, 2, 2, false);
  caja(8.78, 9.08, 3.15, 3.3, 13.6, 15.5, 'concreto', GRIS);
  baranda('der', 13.65, 15.45, 3.3, 9.03, { alto: 0.9, color: NEGRO, cada: 0.13 });
  baranda('frente', 8.8, 9.05, 3.3, 13.65, { alto: 0.9, color: NEGRO, cada: 0.13 });
  baranda('fondo', 8.8, 9.05, 3.3, 15.45, { alto: 0.9, color: NEGRO, cada: 0.13 });
  vent('der', 16.2, 17.2, 4.1, 5.3, 8.78, 2, 1);
  caja(8.78, 8.84, 0, 2.4, 14.0, 15.0, 'liso', MAD2);
  vent('der', 16.0, 17.3, 1.1, 2.4, 8.79, 2, 1);

  // ---------- Back (inferred) ----------
  for (let f = 0; f < 3; f++) {
    const y = 1.0 + f * 2.8;
    rejilla(0.5, 5.0, y, y + 1.25, 2, 1, (a0, a1, y0, y1) => {
      vent('fondo', a0, a1, y0, y1, 23.3, 2, 1, f === 0, CREMA);
    }, { margenX: 0.4, margenY: 0 });
    vent('fondo', 6.3, 7.8, y, y + 1.25, 18.4, 2, 1, f === 0, CREMA);
    vent('der', 20.2, 21.5, y, y + 1.25, 5.4, 2, 1, f === 0, CREMA);
  }
  // light-well windows on the left side
  vent('fondo', 1.2, 2.4, 4.1, 5.3, 6.2, 2, 1, false, CREMA);
  vent('frente', 1.2, 2.4, 4.1, 5.3, 10.4, 2, 1, false, CREMA);
}
