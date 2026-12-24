export const medidas = { ancho: 13.6, fondo: 33.5, alto: 15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e3da, CREMA = 0xd3c8ab, SALMON = 0xcf9478, SALMON2 = 0xb98266;
  const MARCO = 0x7b4c3c, VID = 0x59636a, CORT = 0x9fa09a, OSC = 0x30302f, ROJO = 0xa9503c;
  const GRIS = 0x8b8a84, FONDO = 32.3;
  const pisos = [[1.5, 3.3], [4.2, 6.0], [6.85, 8.6], [9.4, 11.0]];
  const vidrios = [0x6d7072, CORT, VID, VID];

  // ---------- Main volumes ----------
  caja(3.1, 10.4, 0, 11.4, 2.0, FONDO, 'liso', CREMA);
  caja(10.4, 13.6, 0, 11.4, 2.0, FONDO, 'liso', SALMON);
  caja(3.1, 6.9, 0, 11.4, 1.0, 2.0, 'liso', BLANCO);
  caja(6.9, 9.5, 0, 11.4, 1.5, 2.0, 'liso', BLANCO);
  // Tall blind salmon wall, cantilevered over the garage entrance
  caja(10.4, 13.6, 2.05, 13.8, 0.35, 9, 'liso', SALMON);
  techo(10.4, 13.6, 0.35, 9, 13.81, 'concreto', GRIS);

  // ---------- Main facade: projecting left bay ----------
  // ground floor, four panes
  ventana('frente', 3.2, 6.8, 1.5, 3.3, 1.0, {vidrio: vidrios[0], marco: MARCO, nx: 4});
  // second floor, three tall panes and one with a raised sill
  ventana('frente', 3.2, 5.8, 4.2, 6.0, 1.0, {vidrio: vidrios[1], marco: MARCO, nx: 3});
  ventana('frente', 5.8, 6.8, 4.8, 6.0, 1.0, {vidrio: vidrios[1], marco: MARCO});
  // third floor
  ventana('frente', 3.2, 5.8, 6.85, 8.6, 1.0, {vidrio: vidrios[2], marco: MARCO, nx: 3});
  ventana('frente', 5.8, 6.8, 7.5, 8.6, 1.0, {vidrio: vidrios[2], marco: MARCO});
  // fourth floor
  ventana('frente', 3.2, 5.8, 9.4, 11.0, 1.0, {vidrio: vidrios[3], marco: MARCO, nx: 3});
  ventana('frente', 5.8, 6.8, 9.4, 11.0, 1.0, {vidrio: vidrios[3], marco: MARCO});
  // stepped projecting spandrels
  caja(3.0, 6.95, 3.42, 4.18, 0.6, 1.02, 'liso', BLANCO);
  caja(5.82, 6.95, 4.18, 4.78, 0.6, 1.02, 'liso', BLANCO);
  caja(3.0, 6.95, 6.08, 6.83, 0.6, 1.02, 'liso', BLANCO);
  caja(5.82, 6.95, 6.83, 7.48, 0.6, 1.02, 'liso', BLANCO);
  caja(3.0, 6.95, 8.68, 9.38, 0.6, 1.02, 'liso', BLANCO);

  // ---------- Central bay and narrow recessed strip ----------
  for (let i = 0; i < 4; i++) {
    const [b, t] = pisos[i];
    ventana('frente', 7.0, 8.8, b, t, 1.5, {vidrio: vidrios[i], marco: MARCO, nx: 3});
    ventana('frente', 9.6, 10.3, b, t, 2.0, {vidrio: vidrios[i], marco: MARCO});
    ventana('der', 1.1, 1.45, b, t, 6.9, {vidrio: vidrios[i], marco: MARCO, grosor: 0.05});
    if (i > 0) caja(6.95, 9.5, b - 0.78, b - 0.04, 1.35, 1.52, 'liso', BLANCO);
  }

  // ---------- Low entrance block, two storeys ----------
  caja(0.12, 3.1, 3.3, 6.4, 2.6, 20, 'liso', BLANCO);
  caja(0.12, 3.1, 0, 3.3, 3.8, 20, 'liso', BLANCO);
  caja(0.12, 1.6, 0, 3.3, 2.6, 3.8, 'liso', BLANCO);
  caja(0.12, 3.1, 0, 3.4, 20, FONDO, 'liso', CREMA);
  techo(0.12, 3.1, 2.6, 20, 6.41, 'concreto', GRIS);
  techo(0.12, 3.1, 20, FONDO, 3.41, 'concreto', GRIS);
  caja(0.12, 3.1, 6.4, 6.58, 2.52, 2.75, 'liso', BLANCO);
  caja(0.12, 0.27, 6.4, 6.58, 2.75, 20, 'liso', BLANCO);
  ventana('frente', 0.9, 3.0, 4.2, 5.95, 2.6, {vidrio: CORT, marco: MARCO, nx: 4});
  ventana('frente', 0.25, 1.5, 1.6, 3.2, 2.6, {vidrio: 0x3d4343, marco: MARCO, nx: 2});
  aviso('frente', 1.15, 2.75, 3.5, 3.95, 2.57, 'Edificio SAYONARA', {fondo: BLANCO, tinta: 0x2b2927});

  // recessed door: dark frame with horizontal glazed panels
  caja(1.6, 3.1, 0, 0.95, 2.6, 3.8, 'liso', ROJO);
  pano('frente', 1.62, 3.08, 0.95, 3.28, 3.78, 'metal', OSC);
  rejilla(1.68, 3.02, 1.05, 3.2, 2, 6, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 3.75, 'vidrio', 0xa9b0ae);
  }, {margenX: 0.06, margenY: 0.07});
  caja(2.3, 2.36, 0.95, 3.25, 3.68, 3.78, 'metal', OSC);

  // brick-red steps with pale nosings
  for (let i = 0; i < 6; i++) {
    const h = 0.158 * (i + 1), z = 0.8 + i * 0.3;
    caja(0.9, 2.95, 0, h, z, 2.62, 'liso', ROJO);
    pano('frente', 0.9, 2.95, h - 0.035, h, z - 0.01, 'liso', 0xc98a74);
  }
  // handrail in the middle of the steps
  caja(1.88, 1.92, 0.1, 1.05, 0.95, 0.99, 'metal', 0xc4c6c6);
  caja(1.88, 1.92, 0.8, 1.8, 2.4, 2.44, 'metal', 0xc4c6c6);
  cuad([1.9, 1.0, 0.95], [1.9, 1.05, 0.95], [1.9, 1.8, 2.44], [1.9, 1.75, 2.44], 'metal', 0xc4c6c6);
  // planters flanking the entrance
  caja(0.15, 0.9, 0, 0.95, 1.35, 2.62, 'liso', SALMON);
  techo(0.24, 0.8, 1.45, 2.58, 0.96, 'liso', 0x65603a);
  caja(2.95, 3.12, 0, 1.0, 0.4, 2.62, 'liso', SALMON2);

  // raised front garden plinth
  caja(3.1, 9.9, 0, 0.75, -0.9, 2.02, 'liso', SALMON2);
  techo(3.25, 9.75, -0.75, 1.0, 0.76, 'liso', 0x66883c);
  techo(6.9, 9.75, 1.0, 1.5, 0.76, 'liso', 0x66883c);

  // ---------- Garage under the salmon wall ----------
  caja(10.25, 12.6, 0, 2.05, 1.9, 2.02, 'metal', 0x3d302a);
  rejilla(10.3, 12.55, 0.08, 2.0, 2, 6, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 1.88, 'liso', 0x695346);
  }, {margenX: 0.05, margenY: 0.05});
  caja(12.6, 13.6, 0, 2.06, 0.35, 2.02, 'liso', SALMON);
  caja(13.38, 13.6, 0, 1.3, -1.2, 0.37, 'liso', SALMON);

  // ---------- Cornice and projecting parapet box ----------
  caja(2.95, 6.95, 11.3, 12.0, 0.2, 2.2, 'liso', CREMA);
  caja(6.9, 12.0, 11.25, 12.7, -0.9, 2.2, 'liso', CREMA);
  techo(2.95, 6.9, 0.2, 2.2, 12.01, 'concreto', GRIS);
  techo(6.9, 12.0, -0.9, 0.35, 12.71, 'concreto', GRIS);
  baranda('frente', 3.05, 6.85, 12.0, 0.4, {alto: 0.95, color: 0x8d9290, vidrio: 0x9fb0b2});
  baranda('izq', 0.4, 4.9, 12.0, 3.15, {alto: 0.95, color: 0x8d9290, vidrio: 0x9fb0b2});
  baranda('frente', 7.0, 10.4, 12.7, -0.6, {alto: 0.75, color: 0x8d9290, vidrio: 0x9fb0b2});

  // ---------- Roof ----------
  techo(3.1, 13.6, 2.0, FONDO, 11.41, 'concreto', GRIS);
  caja(3.1, 3.3, 11.4, 12.0, 2.2, FONDO, 'liso', CREMA);
  caja(13.4, 13.6, 11.4, 12.0, 9, FONDO, 'liso', SALMON);
  caja(3.3, 13.4, 11.4, 12.0, FONDO - 0.2, FONDO, 'liso', CREMA);
  // set-back rooftop rooms
  caja(4.6, 10.4, 11.4, 13.9, 5, 16, 'liso', CREMA);
  caja(4.45, 10.4, 13.9, 14.08, 4.8, 16.15, 'liso', BLANCO);
  techo(4.45, 10.4, 4.8, 16.15, 14.09, 'concreto', GRIS);
  ventana('frente', 4.9, 10.1, 11.75, 13.6, 5, {vidrio: VID, marco: 0x8d9290, nx: 6});
  for (let i = 0; i < 3; i++) {
    ventana('izq', 6 + i * 3.2, 8 + i * 3.2, 12.2, 13.5, 4.6, {vidrio: VID, marco: MARCO, nx: 2});
  }
  // tall stair / lift tower seen above the left side
  caja(3.1, 5.8, 11.4, 14.85, 19, 22.5, 'liso', CREMA);
  caja(3.1, 5.8, 14.85, 15, 19, 22.5, 'liso', BLANCO);
  caja(9.2, 10.4, 11.4, 12.8, 22, 23.6, 'concreto', 0xaaa79c);

  // ---------- Left side, above the low block ----------
  for (let f = 1; f < 4; f++) {
    const [b, t] = pisos[f];
    for (let k = 0; k < 8; k++) {
      const z = 3.8 + k * 3.55;
      if (f === 1 && z < 20.2) continue;
      const w = k % 2 === 0 ? 1.7 : 1.0;
      ventana('izq', z, z + w, b + 0.35, t - 0.1, 3.1,
        {vidrio: VID, marco: MARCO, nx: k % 2 === 0 ? 2 : 1});
    }
  }

  // ---------- Back ----------
  for (let f = 0; f < 4; f++) {
    const [b, t] = pisos[f];
    rejilla(3.6, 13.1, b, t, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, FONDO, {vidrio: VID, marco: MARCO, nx: 2});
    }, {margenX: 0.25, margenY: 0});
    if (f > 0) caja(3.1, 13.6, b - 0.7, b - 0.45, FONDO - 0.05, FONDO + 0.06, 'liso', BLANCO);
  }
  ventana('fondo', 0.8, 2.4, 1.5, 2.8, FONDO, {vidrio: VID, marco: MARCO, nx: 2});
}
