export const medidas = { ancho: 20.3, fondo: 12.8, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e7e6, SL = 0xd3d5d5, G = 0x737b7e, GD = 0x596063, ROOF = 0x9a9b98;
  const DARK = 0x3d454b, CUR = 0x8b9096, BROWN = 0x5a4032;
  const op = (nx, ny, vidrio) => ({ vidrio: vidrio || DARK, marco: G, nx: nx, ny: ny });

  // ---------- Single-storey left wing ----------
  caja(0.05, 6.0, 0, 3.3, 0.9, 6.05, 'concreto', W);
  caja(0.02, 6.0, 3.3, 3.45, 0.8, 6.08, 'concreto', SL);
  techo(0.15, 5.3, 1.0, 6.0, 3.46, 'concreto', ROOF);
  // Grey metal and glass doors
  caja(0.1, 2.15, 0, 2.4, 0.84, 0.9, 'metal', G);
  for (let i = 0; i < 4; i++) {
    const a = 0.17 + i * 0.49;
    ventana('frente', a, a + 0.43, 0.85, 2.3, 0.84, { vidrio: DARK, marco: GD, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1 });
    pano('frente', a + 0.04, a + 0.39, 0.12, 0.75, 0.835, 'metal', 0x848c8f);
  }
  // Four tall narrow windows
  const tall = [2.55, 3.45, 4.35, 5.23];
  for (let i = 0; i < 4; i++) ventana('frente', tall[i], tall[i] + 0.57, 0.6, 2.4, 0.9, op(1, 1));

  // ---------- Two-storey main body ----------
  // Front layer, leaving the entrance porch recessed
  caja(6.0, 10.6, 0, 5.3, 0.9, 2.2, 'concreto', W);
  caja(10.6, 14.6, 2.8, 5.3, 0.9, 2.2, 'concreto', W);
  caja(14.35, 14.6, 0, 2.8, 0.9, 2.2, 'concreto', W);
  caja(14.6, 19.3, 0, 5.3, 1.3, 2.2, 'concreto', W);
  // Rear mass following the lot
  caja(6.0, 19.3, 0, 5.3, 2.2, 6.05, 'concreto', W);
  caja(6.5, 19.3, 0, 5.3, 6.05, 7.6, 'concreto', W);
  caja(8.35, 19.3, 0, 5.3, 7.6, 12.4, 'concreto', W);
  // Upper floor stepping over the wing
  caja(5.3, 6.0, 3.3, 5.3, 1.7, 6.05, 'concreto', W);

  // Left corner bay
  caja(6.0, 7.5, 0, 5.3, 0.5, 0.9, 'concreto', W);
  caja(5.92, 7.6, 3.5, 3.64, 0.38, 0.9, 'liso', G);
  caja(5.92, 6.0, 3.5, 3.64, 0.9, 1.7, 'liso', G);
  ventana('frente', 6.03, 7.42, 3.66, 5.2, 0.5, op(2, 1, CUR));
  ventana('frente', 6.95, 7.4, 4.75, 5.17, 0.47, { vidrio: CUR, marco: G, grosor: 0.04, saliente: 0.05 });
  ventana('izq', 0.53, 1.62, 3.66, 5.2, 6.0, op(1, 1, CUR));
  // Ground window with white diamond grille
  ventana('frente', 6.15, 7.4, 1.05, 2.65, 0.5, op(2, 1));
  caja(6.05, 7.5, 0.93, 1.05, 0.4, 0.5, 'liso', G);
  rejilla(6.22, 7.33, 1.12, 2.58, 3, 4, (a0, a1, y0, y1) => {
    const z = 0.455, t = 0.025;
    cuad([a0, y0, z], [a0 + t, y0, z], [a1, y1, z], [a1 - t, y1, z], 'metal', 0xd9dad6);
    cuad([a1 - t, y0, z], [a1, y0, z], [a0 + t, y1, z], [a0, y1, z], 'metal', 0xd9dad6);
  }, { margenX: 0, margenY: 0 });

  // Central wide window, side pane and hood
  ventana('frente', 9.85, 10.3, 3.8, 5.05, 0.9, op(1, 1, CUR));
  caja(9.8, 10.5, 5.08, 5.3, 0.55, 0.9, 'concreto', W);
  caja(9.78, 10.35, 3.66, 3.8, 0.78, 0.9, 'liso', G);
  caja(10.35, 13.25, 3.95, 5.3, 0.7, 0.9, 'concreto', W);
  ventana('frente', 10.38, 13.22, 3.98, 5.25, 0.7, op(1, 1, CUR));
  caja(12.62, 12.68, 4.0, 5.22, 0.62, 0.7, 'metal', G);
  caja(10.85, 10.91, 4.0, 5.22, 0.62, 0.7, 'metal', G);
  caja(12.68, 13.18, 4.85, 4.9, 0.62, 0.7, 'metal', G);
  caja(10.28, 13.45, 3.83, 3.95, 0.55, 0.9, 'liso', G);
  // Narrow window
  ventana('frente', 13.6, 14.4, 3.9, 5.2, 0.9, op(1, 1, CUR));
  caja(13.5, 14.5, 3.78, 3.9, 0.78, 0.9, 'liso', G);
  // White band above the entrance
  caja(10.6, 14.6, 2.8, 3.6, 0.6, 0.9, 'concreto', W);

  // Recessed entrance
  pano('frente', 10.6, 14.35, 0, 2.8, 2.18, 'ladrillo', BROWN);
  caja(10.6, 14.35, 0, 0.15, 0.7, 2.2, 'concreto', 0x9b9a94);
  caja(12.0, 13.1, 0.15, 2.4, 2.1, 2.2, 'liso', 0x432d22);
  ventana('frente', 13.2, 14.2, 0.5, 2.4, 2.18, op(2, 1));
  ventana('frente', 10.8, 11.8, 0.9, 2.4, 2.18, op(2, 1));

  // ---------- Right section and corner bay ----------
  ventana('frente', 15.4, 17.2, 0.9, 2.5, 1.3, op(3, 1));
  caja(15.3, 17.3, 0.78, 0.9, 1.18, 1.3, 'liso', G);
  caja(18.1, 19.7, 0, 5.3, 0.7, 2.4, 'concreto', W);
  caja(18.0, 19.82, 3.5, 3.64, 0.58, 2.5, 'liso', G);
  ventana('frente', 18.15, 19.67, 3.66, 5.2, 0.7, op(3, 1, CUR));
  ventana('der', 0.73, 2.25, 3.66, 5.2, 19.7, op(2, 1, CUR));
  ventana('frente', 18.3, 19.5, 0.9, 2.5, 0.7, op(2, 1));
  ventana('der', 0.95, 2.15, 0.9, 2.5, 19.7, op(2, 1));
  caja(18.2, 19.6, 0.78, 0.9, 0.6, 0.7, 'liso', G);

  // ---------- Right side facade ----------
  ventana('der', 3.0, 4.4, 0.9, 2.5, 19.3, op(2, 1));
  caja(19.3, 19.4, 0.78, 0.9, 2.9, 4.5, 'liso', G);
  ventana('der', 5.4, 8.8, 3.75, 5.1, 19.3, op(4, 1, CUR));
  caja(19.3, 19.44, 3.62, 3.75, 5.25, 8.95, 'liso', G);
  // Garage door
  caja(19.3, 19.36, 0, 2.5, 6.2, 11.3, 'liso', 0x6b5143);
  for (let i = 1; i < 12; i++) {
    const z = 6.2 + i * 0.425;
    caja(19.36, 19.39, 0.05, 2.45, z - 0.02, z + 0.02, 'liso', 0x4c382e);
  }
  caja(19.3, 19.42, 2.5, 2.62, 6.05, 11.45, 'liso', G);
  aviso('der', 8.2, 9.3, 2.82, 3.12, 19.33, '10-30', { fondo: W, tinta: 0x2b2b2b });
  ventana('der', 10.2, 11.4, 3.9, 5.0, 19.3, op(2, 1, CUR));

  // ---------- Projecting roof slabs ----------
  caja(5.0, 9.3, 5.3, 5.9, 0.0, 6.08, 'concreto', SL);
  caja(9.3, 14.6, 5.3, 5.9, 0.4, 6.08, 'concreto', SL);
  caja(6.5, 14.6, 5.3, 5.9, 6.08, 7.6, 'concreto', SL);
  caja(8.35, 14.6, 5.3, 5.9, 7.6, 12.45, 'concreto', SL);
  caja(14.6, 19.6, 5.3, 5.75, 0.95, 12.45, 'concreto', SL);
  caja(17.9, 20.0, 5.3, 5.9, 0.35, 2.8, 'concreto', SL);
  // Grey flashing along the edges
  caja(5.0, 9.3, 5.84, 5.93, -0.03, 0.05, 'metal', 0x9ea3a4);
  caja(4.97, 5.05, 5.84, 5.93, 0, 6.05, 'metal', 0x9ea3a4);
  caja(9.3, 14.6, 5.84, 5.93, 0.37, 0.45, 'metal', 0x9ea3a4);
  caja(14.6, 17.9, 5.69, 5.78, 0.92, 1.0, 'metal', 0x9ea3a4);
  caja(17.9, 20.0, 5.84, 5.93, 0.32, 0.4, 'metal', 0x9ea3a4);
  // Drip edges under the slabs
  caja(5.0, 9.3, 5.26, 5.32, 0.0, 0.06, 'liso', G);
  caja(9.3, 14.6, 5.26, 5.32, 0.4, 0.46, 'liso', G);
  // Roof surfaces
  techo(5.15, 14.6, 0.55, 6.0, 5.915, 'concreto', ROOF);
  techo(8.5, 14.6, 6.0, 12.3, 5.915, 'concreto', ROOF);
  techo(14.65, 19.45, 2.85, 12.3, 5.765, 'concreto', ROOF);

  // TV antenna
  caja(12.48, 12.52, 5.9, 6.88, 2.98, 3.02, 'metal', GD);
  caja(11.8, 13.2, 6.68, 6.71, 2.985, 3.015, 'metal', GD);
  for (let i = 0; i < 7; i++) {
    const x = 11.85 + i * 0.21;
    caja(x, x + 0.02, 6.68, 6.71, 2.65, 3.35, 'metal', GD);
  }

  // ---------- Rear pavilion beside the patio ----------
  caja(0.15, 5.7, 0, 3.0, 9.0, 12.4, 'concreto', W);
  caja(5.7, 8.35, 0, 3.0, 10.05, 12.4, 'concreto', W);
  techo(5.7, 8.35, 10.05, 12.4, 3.01, 'concreto', ROOF);
  inclinado(0.15, 5.7, 3.02, 8.98, 3.6, 12.4, 'liso', 0x65615b);
  pano('fondo', 0.15, 5.7, 3.0, 3.6, 12.4, 'concreto', W);
  cuad([0.15, 3.0, 9.0], [0.15, 3.0, 12.4], [0.15, 3.6, 12.4], [0.15, 3.02, 9.0], 'concreto', W);
  cuad([5.7, 3.0, 9.0], [5.7, 3.0, 12.4], [5.7, 3.6, 12.4], [5.7, 3.02, 9.0], 'concreto', W);
  ventana('frente', 0.9, 2.5, 0.9, 2.3, 9.0, op(2, 1));
  ventana('frente', 3.3, 4.9, 0.9, 2.3, 9.0, op(2, 1));

  // ---------- Patio and rear openings ----------
  ventana('fondo', 1.2, 2.8, 0.9, 2.4, 6.05, op(2, 1));
  ventana('fondo', 3.6, 4.6, 0.1, 2.4, 6.05, op(1, 2));
  ventana('izq', 3.4, 4.8, 3.9, 5.0, 5.3, op(2, 1, CUR));
  ventana('izq', 8.3, 9.5, 3.9, 5.0, 8.35, op(2, 1, CUR));
  for (let i = 0; i < 3; i++) {
    const a = 9.6 + i * 3.3;
    ventana('fondo', a, a + 1.8, 3.8, 5.0, 12.4, op(3, 1, CUR));
    ventana('fondo', a, a + 1.8, 1.0, 2.4, 12.4, op(3, 1));
  }
}
