export const medidas = { ancho: 9.2, fondo: 21.4, alto: 11.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb65a36, BLA = 0xe6e4df, PAR = 0xd2cfc7, GRIS = 0x8f8b84;
  const REJA = 0xeeeeea, CORT = 0x8a7c70, OSC = 0x4a4541;
  const F = 1.6, XB = 3.72, H = 9.3, HT = 10.1, ZB = 21.3;

  // ---------- Massing ----------
  caja(0, XB, 3.2, H, 0, 1.9, 'ladrillo', LAD);            // projecting left bay over the carport
  caja(3.72, 8.8, 0, H, F, 1.9, 'ladrillo', LAD);          // right facade, set back
  caja(0, 8.8, 3.2, H, 1.9, ZB, 'concreto', GRIS);         // upper body
  caja(3.72, 8.8, 0, 3.2, 1.9, ZB, 'concreto', GRIS);      // ground body, right
  caja(0, 3.72, 0, 3.2, 4.5, ZB, 'concreto', GRIS);        // ground body behind the carport
  caja(8.8, 9.0, 0, H, 11.6, ZB, 'concreto', GRIS);        // lot widens towards the back
  caja(0, 0.15, 0, 3.2, 0, 4.5, 'concreto', BLA);          // carport party wall

  // ---------- Carport interior ----------
  pano('frente', 0.15, 3.72, 0, 3.2, 4.48, 'ladrillo', LAD);
  pano('izq', 1.9, 4.48, 0, 3.2, 3.7, 'ladrillo', LAD);
  ventana('frente', 2.3, 3.4, 1.0, 2.5, 4.47, {vidrio: OSC, marco: BLA, nx: 4, ny: 2});
  ventana('frente', 0.7, 1.7, 0, 2.4, 4.47, {vidrio: OSC, marco: BLA, nx: 2, ny: 3});

  // ---------- Roof and white weathered parapet ----------
  techo(0.15, 8.65, 1.75, 21.1, H + 0.02, 'concreto', 0x86827b);
  caja(-0, XB + 0.05, H, HT, -0.05, 0.15, 'concreto', PAR);
  caja(XB - 0.13, XB + 0.05, H, HT, 0.15, F + 0.15, 'concreto', PAR);
  caja(XB + 0.05, 8.8, H, HT, F - 0.05, F + 0.15, 'concreto', PAR);
  caja(0, 0.15, H, HT, 0.15, ZB, 'concreto', PAR);
  caja(8.65, 8.8, H, HT, F + 0.15, ZB, 'concreto', GRIS);
  caja(0.15, 8.65, H, HT, ZB - 0.15, ZB, 'concreto', GRIS);
  // coping
  caja(0, XB + 0.08, HT, HT + 0.06, -0.08, 0.18, 'concreto', 0xb9b5ac);
  caja(XB + 0.08, 8.8, HT, HT + 0.06, F - 0.08, F + 0.18, 'concreto', 0xb9b5ac);
  // stair head, hidden from the street
  caja(0.15, 3.2, H, 11.6, 14, 17.5, 'concreto', 0xa39a88);
  caja(0.15, 3.3, 11.6, 11.7, 13.9, 17.6, 'concreto', GRIS);
  ventana('der', 15.8, 16.7, H + 0.05, 11.3, 3.2, {vidrio: OSC, marco: BLA});

  // ---------- Left bay: large windows wrapping the corner ----------
  const G = 0.15;
  ventana('frente', 0.45, XB, 7.0, 9.05, 0, {vidrio: CORT, marco: BLA, grosor: G, saliente: 0.08});
  ventana('der', 0, 0.95, 7.0, 9.05, XB, {vidrio: CORT, marco: BLA, grosor: G, saliente: 0.08});
  ventana('frente', 0.45, XB, 4.2, 6.05, 0, {vidrio: 0x6f675c, marco: BLA, grosor: G, saliente: 0.08});
  ventana('der', 0, 0.95, 4.2, 6.05, XB, {vidrio: 0x6f675c, marco: BLA, grosor: G, saliente: 0.08});
  // slim aluminium mullions
  for (const [y0, y1] of [[7.15, 8.9], [4.35, 5.9]]) {
    for (const x of [1.3, 2.9]) {
      caja(x - 0.02, x + 0.02, y0, y1, -0.04, 0, 'metal', 0x5b5650);
    }
  }

  // diamond security lattice in front of a pane (front faces)
  function rombos(x0, x1, y0, y1, z, nx, ny, color) {
    const t = 0.013;
    rejilla(x0, x1, y0, y1, nx, ny, (a, b, c, d) => {
      cuad([a, c - t, z], [b, d - t, z], [b, d + t, z], [a, c + t, z], 'liso', color);
      cuad([a, d - t, z], [b, c - t, z], [b, c + t, z], [a, d + t, z], 'liso', color);
    }, {margenX: 0, margenY: 0});
  }
  rombos(0.6, XB - 0.15, 4.35, 5.9, -0.045, 14, 7, 0xb3a996);

  // ---------- Right facade: small and large windows ----------
  ventana('frente', 4.05, 5.35, 7.85, 8.5, F, {vidrio: OSC, marco: BLA, grosor: 0.12, saliente: 0.08, nx: 2});
  ventana('frente', 4.05, 5.35, 5.27, 5.92, F, {vidrio: OSC, marco: BLA, grosor: 0.12, saliente: 0.08, nx: 2});
  for (let i = 1; i < 4; i++) {
    const y = 5.39 + i * 0.1;
    caja(4.17, 5.23, y, y + 0.02, F - 0.05, F, 'metal', 0xb3a996);
  }
  ventana('frente', 5.65, 8.6, 6.9, 8.95, F, {vidrio: 0x6b4b48, marco: BLA, grosor: G, saliente: 0.08});
  pano('frente', 5.8, 6.15, 7.05, 8.8, F - 0.025, 'vidrio', 0x2f3133);
  for (const x of [6.15, 7.7]) {
    caja(x - 0.02, x + 0.02, 7.05, 8.8, F - 0.05, F, 'metal', 0x4d4844);
  }
  ventana('frente', 5.65, 8.6, 4.15, 6.0, F, {vidrio: 0x453c37, marco: BLA, grosor: G, saliente: 0.08});
  for (const x of [6.4, 7.85]) {
    caja(x - 0.02, x + 0.02, 4.3, 5.85, F - 0.04, F, 'metal', 0x5b5650);
  }
  rombos(5.8, 8.45, 4.3, 5.85, F - 0.045, 13, 7, 0xa3937e);

  // ---------- White canopy band with the shop name ----------
  caja(0, XB + 0.05, 2.78, 3.2, -0.12, 0.15, 'liso', BLA);
  caja(XB - 0.1, XB + 0.05, 2.78, 3.2, 0.15, F, 'liso', BLA);
  caja(XB + 0.05, 8.8, 2.78, 3.2, 1.1, F, 'liso', BLA);
  aviso('frente', 0.05, 3.2, 2.82, 3.16, -0.14, 'LA CASA DE LA PORCELANA', {fondo: 0xe4e6ea, tinta: 0x27357f});
  aviso('frente', 5.6, 8.7, 2.82, 3.16, 1.08, 'LA CASA DE LA PORCELANA', {fondo: 0xe4e6ea, tinta: 0x27357f});

  // ---------- White ribbed garage gate, left ----------
  caja(0.15, 3.25, 0, 2.78, 0.02, 0.08, 'metal', 0xe3e3df);
  for (let i = 0; i <= 20; i++) {
    const x = 0.17 + i * 0.151;
    caja(x, x + 0.035, 0.05, 2.7, -0.01, 0.02, 'metal', 0xc9c9c5);
  }
  caja(0.15, 3.25, 1.3, 1.36, -0.02, 0.02, 'metal', 0xd4d4d0);
  caja(3.25, 3.37, 0, 2.78, 0, 0.12, 'metal', BLA);
  // yellow banner
  caja(0.35, 3.15, 1.65, 2.6, -0.05, 0.02, 'liso', 0xf0cf2c);
  aviso('frente', 0.35, 3.15, 2.12, 2.6, -0.07, 'LA CASA DE LA PORCELANA', {fondo: 0xf2d22e, tinta: 0x8c2a1c});
  aviso('frente', 0.35, 3.15, 1.65, 2.12, -0.07, 'PORCELANAS Y REGALOS', {fondo: 0xf2d22e, tinta: 0x3a3a4a});

  // ---------- Right ground floor: entrance and grilled doors ----------
  ventana('frente', 4.55, 5.5, 0, 2.7, F, {vidrio: 0x55524e, marco: REJA, grosor: 0.09, ny: 3});
  for (let i = 1; i < 6; i++) {
    const x = 4.55 + i * 0.158;
    caja(x - 0.012, x + 0.012, 0.05, 2.65, F - 0.06, F, 'metal', REJA);
  }
  rejilla(6.1, 8.7, 0, 2.7, 4, 1, (a, b, c, d) => {
    ventana('frente', a, b, 0, d, F, {vidrio: 0x4f4a46, marco: REJA, grosor: 0.07});
    for (let k = 1; k < 5; k++) {
      const x = a + (b - a) * k / 5;
      caja(x - 0.012, x + 0.012, 0.05, d - 0.05, F - 0.06, F, 'metal', REJA);
    }
    for (const y of [0.75, 1.45, 2.1]) {
      caja(a, b, y - 0.025, y + 0.025, F - 0.07, F, 'metal', REJA);
    }
    caja(a + 0.05, b - 0.05, 0.05, 0.45, F - 0.05, F, 'metal', 0xdcdcd8);
  }, {margenX: 0, margenY: 0});
  caja(3.75, 8.8, 0, 0.06, F - 0.12, F, 'concreto', 0x9a958c);

  // ---------- Yellow sign perpendicular to the facade ----------
  caja(5.46, 5.54, 3.3, 3.95, 0.45, F, 'metal', 0xe9c826);
  aviso('der', 0.47, 1.55, 3.32, 3.93, 5.56, 'LA CASA DE LA PORCELANA', {fondo: 0xf2d22e, tinta: 0x7a2418});
  aviso('izq', 0.47, 1.55, 3.32, 3.93, 5.44, 'LA CASA DE LA PORCELANA', {fondo: 0xf2d22e, tinta: 0x7a2418});

  // ---------- Back facade (inferred) ----------
  for (const y of [4.3, 7.1]) {
    ventana('fondo', 0.8, 3.4, y, y + 1.6, ZB, {vidrio: 0x59605f, marco: BLA, nx: 3});
    ventana('fondo', 4.2, 5.0, y + 0.8, y + 1.5, ZB, {vidrio: 0x59605f, marco: BLA});
    ventana('fondo', 5.7, 8.2, y, y + 1.6, ZB, {vidrio: 0x59605f, marco: BLA, nx: 3});
  }
  ventana('fondo', 1.0, 3.2, 1.0, 2.5, ZB, {vidrio: 0x59605f, marco: BLA, nx: 2});
  ventana('fondo', 5.0, 6.0, 0, 2.3, ZB, {vidrio: 0x59605f, marco: BLA, ny: 2});
}
