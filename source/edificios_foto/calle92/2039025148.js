export const medidas = { ancho: 23.0, fondo: 26.5, alto: 38.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9a7f68, CONC = 0xb7b4a9, STEEL = 0x59636a, GLASS = 0x8fa6b0, DARKG = 0x4c5a60;
  const SPAN = 0xa9bcbc, WOOD = 0x6d4637, GROOVE = 0x3b2620, VENT = 0x6a463c, WHITE = 0xd3d2ca;
  const B0 = 4.8, H = 3.1, N = 10, TOP = B0 + H * N;
  const F = -0.5; // plane of the projecting glass volumes

  // ---------- ground floor ----------
  caja(0.15, 8.4, 0, B0, 0.6, 23.3, 'ladrillo', BRICK);
  caja(8.4, 12, 0, B0, 2, 23.3, 'ladrillo', BRICK);
  caja(1.4, 12, 0, B0, 23.3, 26.3, 'ladrillo', BRICK);
  caja(12, 15.2, 0, B0, 2, 21.2, 'ladrillo', BRICK);
  caja(15.2, 18.2, 0, B0, 3, 21.2, 'ladrillo', BRICK);
  caja(18.2, 22.85, 0, B0, 10, 21.2, 'ladrillo', BRICK);
  // ceiling of the open entrance passage
  caja(14.5, 22.85, 4.3, B0, 0.15, 10, 'concreto', CONC);
  // columns
  caja(14.6, 15.2, 0, 4.3, 1.0, 1.6, 'concreto', CONC);
  caja(21.9, 22.7, 0, 4.3, 0.3, 1.1, 'concreto', CONC);
  // inner columns run up through the ceiling slab into the tower base
  caja(19.6, 20.1, 0, B0 + 0.1, 4.0, 4.6, 'concreto', CONC);
  caja(21.9, 22.5, 0, 4.3, 4.6, 5.2, 'concreto', CONC);
  caja(19.6, 20.1, 0, B0 + 0.1, 7.8, 8.4, 'concreto', CONC);
  // white side wall of the passage
  pano('der', 3.1, 9.9, 0, 4.3, 18.22, 'liso', WHITE);
  pano('frente', 18.3, 22.8, 0.1, 3.0, 9.97, 'liso', 0x6d5b4b);
  for (let k = 0; k < 14; k++) caja(18.4 + k * 0.32, 18.5 + k * 0.32, 0, 3.1, 9.88, 10, 'metal', 0x8a7159);
  // glazing
  ventana('frente', 0.9, 4.6, 0.15, 4.4, 0.6, {vidrio: DARKG, marco: 0x353b3e, nx: 3, ny: 2, grosor: 0.09});
  ventana('frente', 8.5, 14.5, 0.15, 3.0, 2, {vidrio: 0x35404a, marco: 0x2f3437, nx: 6, ny: 1, grosor: 0.08});
  ventana('frente', 8.5, 14.5, 3.05, 4.3, 2, {vidrio: DARKG, marco: 0x2f3437, nx: 4, ny: 1, grosor: 0.08});
  ventana('izq', 1.0, 3.6, 0.3, 4.2, 0.15, {vidrio: DARKG, marco: 0x353b3e, nx: 2, ny: 2});
  ventana('izq', 9, 11, 1.2, 3.2, 0.15, {vidrio: DARKG, marco: STEEL, nx: 2});
  ventana('izq', 17, 19.4, 1.2, 3.2, 0.15, {vidrio: DARKG, marco: STEEL, nx: 2});
  ventana('fondo', 3, 6, 0.3, 3.2, 26.3, {vidrio: DARKG, marco: STEEL, nx: 3});
  ventana('fondo', 14, 20, 0.3, 3.2, 21.2, {vidrio: DARKG, marco: STEEL, nx: 5});
  // building sign on the entrance wall
  aviso('frente', 15.8, 17.7, 1.5, 2.5, 2.96, 'ioz', {fondo: BRICK, tinta: 0x2a2523});
  // long steel entrance canopy
  caja(6.8, 22.95, 2.95, 3.15, -1.2, 1.02, 'metal', 0x4c4f50);
  caja(6.8, 22.95, 2.88, 3.2, -1.28, -1.2, 'metal', 0x3e4243);

  // ---------- main tower ----------
  caja(0.15, 12, B0, TOP, 2, 23.3, 'ladrillo', BRICK);
  caja(1.4, 12, B0, TOP, 23.3, 26.3, 'ladrillo', BRICK);
  caja(12, 22.85, B0, TOP, 2, 21.2, 'ladrillo', BRICK);
  // light plaster behind the corner balconies
  pano('frente', 0.15, 1.4, B0, TOP, 1.98, 'liso', WHITE);

  const bay = [1.4, 3.67, 5.94, 8.2];
  const rb = [14.65, 17.2, 19.8];

  // ---------- glass skirts under the first floor ----------
  const skirt = (a, b, marks) => {
    caja(a, b, B0 - 1.15, B0, F, F + 0.1, 'vidrio', 0x75868a);
    pano('frente', a, b, B0 - 0.55, B0, F - 0.02, 'vidrio', SPAN);
    caja(a, b, B0 - 1.22, B0 - 1.1, F - 0.08, F + 0.12, 'metal', STEEL);
    caja(a, b, B0 - 0.6, B0 - 0.52, F - 0.08, F, 'metal', STEEL);
    caja(a, a + 0.08, B0 - 1.2, B0, F, 0.6, 'metal', STEEL);
    caja(b - 0.08, b, B0 - 1.2, B0, F, 0.6, 'metal', STEEL);
    for (const m of marks) caja(m - 0.05, m + 0.05, B0 - 1.2, B0, F - 0.1, F, 'metal', STEEL);
  };
  skirt(1.4, 8.2, [1.45, 3.67, 5.94, 8.15]);
  skirt(11.2, 19.8, [11.25, 13.05, 14.65, 17.2, 19.75]);

  // ---------- typical floors ----------
  for (let i = 0; i < N; i++) {
    const b = B0 + i * H, w0 = b + 0.08, w1 = b + 2.48, t = b + H;
    const terrace = i === 4;
    const open = i === 2 || i === 5;
    const lx = terrace ? bay[1] : bay[0];

    // left glass volume
    caja(lx, 8.2, b, t, F, 2, 'liso', 0x8d9594);
    for (let k = terrace ? 1 : 0; k < 3; k++) {
      const a = bay[k] + 0.05, e = bay[k + 1] - 0.05;
      if (k < 2) {
        ventana('frente', a, e - 0.4, w0, w1, F, {vidrio: GLASS, marco: STEEL});
        ventana('frente', e - 0.38, e, w0, w1, F, {vidrio: GLASS, marco: VENT, ny: 2, grosor: 0.06});
      } else {
        ventana('frente', a, e, w0, w1, F, {vidrio: GLASS, marco: STEEL});
        caja(e - 0.65, e - 0.6, w0, w1, F - 0.06, F, 'metal', STEEL);
      }
    }
    pano('frente', lx, 8.2, w1 + 0.04, t, F - 0.02, 'vidrio', SPAN);
    caja(lx, 8.2, w1, w1 + 0.08, F - 0.08, F, 'metal', STEEL);
    caja(lx, 8.2, t - 0.04, t + 0.04, F - 0.08, F, 'metal', STEEL);
    pano('izq', F, 1.95, w0, w1, lx - 0.02, 'vidrio', GLASS);
    pano('der', F, 1.95, w0, w1, 8.22, 'vidrio', GLASS);
    pano('der', F, 1.95, w1 + 0.06, t, 8.22, 'vidrio', SPAN);

    // right volume: louvred timber screens + two glass bays
    const rx = open ? 13.05 : 11.45;
    caja(rx, 19.8, b, t, F, 2, 'liso', 0x8d9594);
    if (open) {
      caja(11.45, 13.05, w1, t, F, 2, 'liso', 0x8d9594);
      ventana('frente', 11.5, 13.0, w0, w1, 2, {vidrio: DARKG, marco: 0x3a4043, nx: 2});
      baranda('frente', 11.45, 13.05, b, F + 0.06, {alto: 1.0, color: STEEL, vidrio: 0xb4c8c8});
    }
    pano('frente', rx, 14.6, w0, w1, F - 0.03, 'liso', WOOD);
    const ns = open ? 11 : 22, sw = (14.6 - rx) / ns;
    for (let s = 1; s < ns; s++) {
      const c = rx + s * sw;
      pano('frente', c - 0.025, c + 0.025, w0, w1, F - 0.045, 'liso', GROOVE);
    }
    for (let k = 0; k < 2; k++) {
      const a = rb[k] + 0.05, e = rb[k + 1] - 0.05;
      ventana('frente', a, e - 0.4, w0, w1, F, {vidrio: GLASS, marco: STEEL});
      ventana('frente', e - 0.38, e, w0, w1, F, {vidrio: GLASS, marco: VENT, ny: 2, grosor: 0.06});
    }
    pano('frente', 11.45, 19.8, w1 + 0.04, t, F - 0.02, 'vidrio', SPAN);
    caja(11.2, 19.8, w1, w1 + 0.08, F - 0.08, F, 'metal', STEEL);
    caja(11.2, 19.8, t - 0.04, t + 0.04, F - 0.08, F, 'metal', STEEL);
    pano('der', F, 1.95, w0, w1, 19.82, 'vidrio', GLASS);
    // brick fin beside the louvres, with its concrete joint
    caja(11.2, 11.45, b + 0.1, t, F - 0.04, 2, 'ladrillo', 0x8d6b55);
    caja(11.14, 11.45, b - 0.06, b + 0.1, F - 0.06, 2, 'concreto', CONC);

    // balcony slabs: left corner, central recess, right corner
    caja(0.1, 1.4, b - 0.55, b + 0.05, -0.1, 2, 'concreto', CONC);
    caja(8.2, 11.2, b - 0.55, b + 0.05, 0, 2, 'concreto', CONC);
    caja(19.8, 22.9, b - 0.55, b + 0.05, 0.1, 2, 'concreto', CONC);
    ventana('frente', 8.4, 11.05, w0, w1, 2, {vidrio: DARKG, marco: 0x3a4043, nx: 3});
    ventana('frente', 19.95, 22.6, w0, w1, 2, {vidrio: DARKG, marco: 0x3a4043, nx: 3});
    baranda('frente', 8.25, 11.15, b + 0.05, 0.08, {alto: 1.0, color: STEEL, vidrio: 0xb4c8c8});
    baranda('frente', 19.85, 22.8, b + 0.05, 0.18, {alto: 1.0, color: STEEL, vidrio: 0xb4c8c8});
    baranda('frente', 0.2, lx, b + 0.05, 0, {alto: 1.0, color: STEEL, vidrio: 0xb4c8c8});
    if (terrace) caja(1.4, bay[1], w1, t, -0.1, 2, 'concreto', CONC);

    // outer screens of the corner balconies
    if (i < 4) {
      baranda('izq', 0, 1.95, b + 0.05, 0.2, {alto: 1.0, color: STEEL, vidrio: 0xb4c8c8});
      caja(22.8, 22.9, b + 0.05, b + 2.55, 0.15, 2, 'ladrillo', 0x7d5645);
      caja(22.76, 22.96, b - 0.3, b + 2.75, 0.02, 0.14, 'metal', STEEL);
    } else {
      baranda('der', 0.2, 1.95, b + 0.05, 22.8, {alto: 1.0, color: STEEL, vidrio: 0xb4c8c8});
      if (terrace) {
        baranda('izq', 0, 1.95, b + 0.05, 0.2, {alto: 1.0, color: STEEL, vidrio: 0xb4c8c8});
      } else {
        caja(0.12, 0.18, b + 0.05, b + 2.55, -0.05, 2, 'metal', 0x73797b);
        for (let s = 0; s < 6; s++)
          pano('izq', 0, 1.95, b + 0.3 + s * 0.38, b + 0.4 + s * 0.38, 0.1, 'liso', 0x3f4547);
      }
    }

    // left side: glazed corner strip, then brick with openings
    ventana('izq', 2.1, 3.7, w0, w1, 0.15, {vidrio: GLASS, marco: STEEL, nx: 2});
    pano('izq', 2.1, 3.7, w1 + 0.02, t, 0.13, 'vidrio', SPAN);
    ventana('izq', 6.2, 6.9, b + 0.2, b + 2.4, 0.15, {vidrio: DARKG, marco: STEEL});
    ventana('izq', 9.4, 11.6, b + 0.3, b + 2.4, 0.15, {vidrio: GLASS, marco: STEEL, nx: 2});
    ventana('izq', 16.6, 18.8, b + 0.3, b + 2.4, 0.15, {vidrio: GLASS, marco: STEEL, nx: 2});
    // rear left corner balcony
    caja(0.15, 1.4, b - 0.45, b + 0.05, 23.3, 26.2, 'concreto', CONC);
    baranda('izq', 23.35, 26.1, b + 0.05, 0.25, {alto: 1.0, color: STEEL, vidrio: 0xb4c8c8});
    pano('izq', 23.6, 25.9, w0, w1, 1.37, 'vidrio', DARKG);

    // right side
    ventana('der', 5.6, 6.4, b + 0.3, b + 2.4, 22.85, {vidrio: DARKG, marco: STEEL});
    ventana('der', 10, 12.2, b + 0.3, b + 2.4, 22.85, {vidrio: GLASS, marco: STEEL, nx: 2});
    ventana('der', 16.4, 18.4, b + 0.3, b + 2.4, 22.85, {vidrio: GLASS, marco: STEEL, nx: 2});

    // back
    ventana('fondo', 2.2, 6.2, b + 0.2, b + 2.4, 26.3, {vidrio: GLASS, marco: STEEL, nx: 3});
    ventana('fondo', 7.8, 10.8, b + 0.2, b + 2.4, 26.3, {vidrio: GLASS, marco: STEEL, nx: 2});
    ventana('fondo', 13.6, 20.6, b + 0.2, b + 2.4, 21.2, {vidrio: GLASS, marco: STEEL, nx: 5});
  }

  // ---------- continuous vertical steel mullions ----------
  const yT4 = B0 + 4 * H, yT5 = B0 + 5 * H;
  caja(1.4, 1.5, B0, yT4, F - 0.1, F, 'metal', STEEL);
  caja(1.4, 1.5, yT5, TOP, F - 0.1, F, 'metal', STEEL);
  for (const m of [3.67, 5.94, 8.15]) caja(m - 0.05, m + 0.05, B0, TOP, F - 0.1, F, 'metal', STEEL);
  for (const m of [14.65, 17.2, 19.75]) caja(m - 0.05, m + 0.05, B0, TOP, F - 0.1, F, 'metal', STEEL);

  // ---------- roof ----------
  caja(0.1, 1.4, TOP - 0.45, TOP + 0.1, -0.1, 2, 'concreto', CONC);
  caja(8.2, 11.2, TOP - 0.45, TOP + 0.1, 0, 2, 'concreto', CONC);
  caja(19.8, 22.9, TOP - 0.45, TOP + 0.1, 0.1, 2, 'concreto', CONC);
  techo(0.15, 12, 2, 23.3, TOP + 0.03, 'concreto', 0x9b9a94);
  techo(1.4, 12, 23.3, 26.3, TOP + 0.03, 'concreto', 0x9b9a94);
  techo(12, 22.85, 2, 21.2, TOP + 0.03, 'concreto', 0x9b9a94);
  const P = TOP + 0.9;
  caja(0.15, 0.4, TOP, P, 2, 23.3, 'ladrillo', BRICK);
  caja(0.15, 1.65, TOP, P, 23.05, 23.3, 'ladrillo', BRICK);
  caja(1.4, 1.65, TOP, P, 23.3, 26.3, 'ladrillo', BRICK);
  caja(1.4, 12, TOP, P, 26.05, 26.3, 'ladrillo', BRICK);
  caja(11.75, 12, TOP, P, 21.2, 26.3, 'ladrillo', BRICK);
  caja(12, 22.85, TOP, P, 20.95, 21.2, 'ladrillo', BRICK);
  caja(22.6, 22.85, TOP, P, 2, 21.2, 'ladrillo', BRICK);
  caja(0.15, 22.85, TOP, P, 2, 2.25, 'ladrillo', BRICK);
  // glazed crown of the two front volumes
  for (const [a, e] of [[1.4, 8.2], [11.2, 19.8]]) {
    caja(a, e, TOP, TOP + 0.6, F, F + 0.1, 'vidrio', SPAN);
    caja(a, a + 0.1, TOP, TOP + 0.6, F, 2, 'vidrio', SPAN);
    caja(e - 0.1, e, TOP, TOP + 0.6, F, 2, 'vidrio', SPAN);
    caja(a, e, TOP + 0.58, TOP + 0.7, F - 0.1, F + 0.14, 'metal', STEEL);
  }
  // lift and stair core, plant
  caja(8, 14.5, TOP, 38.1, 8, 14.5, 'ladrillo', BRICK);
  caja(7.9, 14.6, 38.0, 38.2, 7.9, 14.6, 'concreto', CONC);
  pano('frente', 10.5, 11.5, TOP + 0.05, TOP + 2.05, 7.97, 'metal', 0x5b6164);
  caja(16.5, 19, TOP, TOP + 1.3, 12, 15, 'metal', 0x9a9fa0);
  caja(3.5, 5.5, TOP, TOP + 1.2, 15, 18, 'metal', 0x9a9fa0);
}
