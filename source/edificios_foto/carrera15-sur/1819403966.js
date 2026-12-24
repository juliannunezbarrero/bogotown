export const medidas = { ancho: 20.0, fondo: 11.9, alto: 14.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 20, D = 11.9;
  const LAD = 0x8a4f3f, LAD2 = 0x74412f, NAR = 0xc8452a, BLA = 0xe4e2dc, GRI = 0xb9b7b0;
  const ROJO = 0xb3202a, VID = 0x2c3842, OSC = 0x2a2a2c, BEI = 0xb9a88c;
  const H0 = 3.4, HP = 2.9, N = 3, TOP = H0 + HP * N; // 12.1
  const ZB = 2.0;  // upper brick wall, set back behind the cafe
  const ZG = 1.3;  // glazing plane of the orange bay
  const ZP = 0.8;  // front of the orange parapets
  const XB = 10;   // where the orange bay starts

  // ---------- main volumes ----------
  caja(0, W, 0, H0, 0.5, D, 'liso', 0xd8d3c8);
  caja(0, W, H0 - 0.3, H0, 0, 0.5, 'concreto', GRI);
  caja(0, W, H0, TOP, ZB, D, 'ladrillo', LAD);
  caja(XB, W, H0, TOP, ZG, ZB, 'ladrillo', LAD2);
  techo(0, W, ZB, D, TOP + 0.01, 'concreto', 0x8d8a84);

  // roof parapets
  caja(0, XB, TOP, TOP + 0.55, ZB, ZB + 0.2, 'ladrillo', LAD);
  caja(XB, W, TOP, TOP + 0.4, ZG, ZG + 0.2, 'liso', 0x55504c);
  caja(0, W, TOP, TOP + 0.55, D - 0.2, D, 'ladrillo', LAD);
  caja(0, 0.2, TOP, TOP + 0.55, ZB + 0.2, D - 0.2, 'ladrillo', LAD);
  caja(W - 0.2, W, TOP, TOP + 0.55, ZG + 0.2, D - 0.2, 'ladrillo', LAD);
  caja(0, XB, TOP + 0.55, TOP + 0.65, ZB - 0.08, ZB + 0.25, 'concreto', 0x9a9188);

  // set-back rooftop volume
  caja(1.2, 8.2, TOP, 14.7, 5.6, 11, 'liso', BEI);
  caja(1.0, 8.4, 14.7, 14.9, 5.4, 11.2, 'concreto', 0x9b9284);
  ventana('frente', 2, 4.2, 12.95, 14.2, 5.6, {vidrio: VID, marco: 0x6b6259, nx: 2});
  ventana('frente', 5.2, 7.4, 12.95, 14.2, 5.6, {vidrio: VID, marco: 0x6b6259, nx: 2});
  ventana('der', 7, 9, 12.95, 14.2, 8.2, {vidrio: VID, marco: 0x6b6259, nx: 2});

  // ---------- upper floors ----------
  for (let i = 0; i < N; i++) {
    const y = H0 + HP * i;

    // brick half: one wide and one narrow window per floor
    const wins = [[1.3, 4.9, 3], [6.6, 8.4, 2]];
    for (const [a, b, n] of wins) {
      ventana('frente', a, b, y + 0.95, y + 2.4, ZB, {vidrio: VID, marco: 0x4a3a34, nx: n});
      caja(a - 0.12, b + 0.12, y + 0.81, y + 0.95, ZB - 0.12, ZB, 'concreto', 0x9c8478);
      caja(a - 0.12, b + 0.12, y + 2.4, y + 2.58, ZB - 0.05, ZB, 'concreto', 0x7b4a3c);
    }
    if (i > 0) caja(0, XB, y - 0.1, y + 0.08, ZB - 0.05, ZB, 'ladrillo', LAD2);

    // orange bay: projecting parapet, recessed glazing, pale sloping hood
    caja(XB, W, y, y + 0.9, ZP, ZG, 'liso', NAR);
    caja(XB, W, y + 0.9, y + 0.98, ZP - 0.05, ZG, 'liso', 0xa83822);
    ventana('frente', XB + 0.35, 13.2, y + 0.98, y + 2.3, ZG, {vidrio: VID, marco: 0x3a3634, nx: 2});
    ventana('frente', 13.65, 16.4, y + 0.98, y + 2.3, ZG, {vidrio: VID, marco: 0x3a3634, nx: 2});
    ventana('frente', 16.85, W - 0.35, y + 0.98, y + 2.3, ZG, {vidrio: VID, marco: 0x3a3634, nx: 2});
    for (const x of [XB, 13.25, 16.45, W - 0.3]) {
      caja(x, x + 0.3, y + 0.98, y + 2.35, ZG - 0.2, ZG, 'liso', i === 1 ? BLA : NAR);
    }
    caja(XB, W, y + 2.3, y + 2.42, ZP, ZG, 'liso', GRI);
    inclinado(XB, W, y + 2.42, ZP, y + 2.88, ZG, 'liso', i === 2 ? 0x5a5653 : 0xcfcac0);

    // back facade
    rejilla(0.8, W - 0.8, y + 0.9, y + 2.4, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0 + 0.8, a1 - 0.8, y0, y1, D, {vidrio: VID, marco: 0x4a3a34, nx: 2});
    });
    // exposed slab edges on the party walls
    pano('izq', ZB, D, y - 0.1, y + 0.1, 0, 'concreto', 0x9a8d82);
    pano('der', ZB, D, y - 0.1, y + 0.1, W, 'concreto', 0x9a8d82);
  }
  // light well window on the exposed upper right side
  ventana('der', 6, 7.4, H0 + HP * 2 + 1, H0 + HP * 2 + 2.3, W - 0.06, {vidrio: VID, marco: 0x4a3a34, nx: 2});

  // ---------- cafe: ribbed white fascia along the whole front ----------
  caja(0, W, 2.8, 4.1, -0.25, 0, 'metal', 0xdedcd6);
  caja(0, W, 4.1, 4.2, -0.3, 0.05, 'metal', 0xa9a7a2);
  caja(0, W, 2.7, 2.8, -0.3, 0.5, 'metal', 0x8f8d89);
  for (let k = 0; k < 5; k++) {
    caja(11.1, W, 2.95 + k * 0.23, 3.03 + k * 0.23, -0.3, -0.25, 'metal', 0xb4b2ad);
  }
  caja(0.2, 10.9, 2.82, 4.15, -0.34, -0.25, 'liso', 0xf0ece4);
  aviso('frente', 0.4, 10.7, 3.62, 4.1, -0.36, 'CAFE ESPRESSO', {fondo: 0xf0ece4, tinta: ROJO});
  aviso('frente', 0.4, 10.7, 3.22, 3.6, -0.36, 'CAFE RESTAURANTE BAR', {fondo: 0xf0ece4, tinta: ROJO});
  aviso('frente', 0.4, 10.7, 2.86, 3.2, -0.36, 'DESAYUNOS - ALMUERZOS', {fondo: 0xf0ece4, tinta: ROJO});

  // left: red plinth, white-barred windows
  caja(0, 7.9, 0, 0.8, 0.1, 0.5, 'liso', ROJO);
  rejilla(0.3, 7.8, 0.8, 2.65, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0 + 0.08, a1 - 0.08, y0, y1, 0.5, {vidrio: 0x4a3a3c, marco: BLA, nx: 2, ny: 2});
    for (let k = 1; k < 7; k++) {
      const x = a0 + (a1 - a0) * k / 7;
      caja(x - 0.025, x + 0.025, y0, 2.7, 0.2, 0.25, 'metal', BLA);
    }
    caja(a0, a1, 1.65, 1.72, 0.18, 0.26, 'metal', BLA);
  });
  // cafe door
  ventana('frente', 8.3, 10.1, 0.05, 2.6, 0.5, {vidrio: OSC, marco: ROJO, grosor: 0.12, nx: 2});

  // right: dark glazed shopfront between red columns
  caja(10.6, W, 0, 0.55, 0.25, 0.5, 'liso', ROJO);
  rejilla(10.75, 16.6, 0.55, 2.65, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0 + 0.12, a1 - 0.12, y0, y1, 0.5, {vidrio: 0x26292d, marco: ROJO, nx: 2});
  });
  // residential entrance
  caja(17, 18.5, 0, 2.6, 0.2, 0.5, 'metal', 0x3a3a3c);
  ventana('frente', 17.15, 18.35, 1.1, 2.45, 0.2, {vidrio: VID, marco: 0x55555a, nx: 2});
  ventana('frente', 18.75, 19.65, 0.7, 2.6, 0.5, {vidrio: 0x26292d, marco: ROJO});
  for (const x of [0, 7.9, 10.3, 12.6, 14.55, 16.6, 18.5, W - 0.3]) {
    caja(x, x + 0.3, 0, 2.7, 0, 0.5, 'liso', ROJO);
  }

  // back ground floor
  ventana('fondo', 3, 5.5, 1, 2.5, D, {vidrio: VID, marco: 0x55504c, nx: 2});
  ventana('fondo', 13, 15.5, 1, 2.5, D, {vidrio: VID, marco: 0x55504c, nx: 2});
  caja(9, 10.1, 0, 2.2, D - 0.05, D, 'metal', 0x4a4a4c);

  // ---------- satellite dishes ----------
  const antena = (x, y, z, r) => {
    caja(x - 0.04, x + 0.04, y, y + r + 0.35, z, z + 0.08, 'metal', 0x77777a);
    const cy = y + r + 0.3, zz = z - 0.02, p = [];
    for (let k = 0; k < 8; k++) {
      const t = Math.PI * (k + 0.5) / 4;
      p.push([x + r * Math.cos(t), cy + r * Math.sin(t), zz]);
    }
    cuad(p[0], p[1], p[2], p[3], 'liso', 0xd9d9d6);
    cuad(p[0], p[3], p[4], p[7], 'liso', 0xd9d9d6);
    cuad(p[4], p[5], p[6], p[7], 'liso', 0xd9d9d6);
  };
  antena(15.2, 4.2, -0.15, 0.45);
  antena(9.2, TOP + 0.65, ZB + 0.05, 0.4);
}
