export const medidas = { ancho: 27.0, fondo: 31.1, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PANEL = 0x55575b, PANEL2 = 0x4a4c50, JUNTA = 0x36383b, OSC = 0x2b2d30;
  const VID = 0x1d2433, VID2 = 0x262f42, BLANCO = 0xd9dcde, CONC = 0x85868a;
  const ZB = 30.9;          // back wall
  const X0 = 6.16, X1 = 21.04; // central glazed volume
  const ZG = 1.3;           // recessed ground floor front

  // ---------- MASSING ----------
  // central volume, projecting over the recessed ground floor
  caja(X0, X1, 4.6, 16.3, 0.06, ZB, 'liso', PANEL2);
  caja(X0, X1, 0, 4.6, ZG, ZB, 'liso', OSC);
  // left wing, with the parking entrance as a real recess
  caja(0.1, X0, 5.0, 15.7, 2, ZB, 'liso', PANEL);
  caja(0.1, X0, 3.85, 5.0, 2.05, ZB, 'liso', PANEL2);
  caja(0.1, X0, 0, 3.85, 8, ZB, 'liso', 0x3a3b3d);
  caja(0.1, 0.45, 0, 3.85, 2, 8, 'liso', PANEL2);
  caja(5.8, X0, 0, 3.85, 2, 8, 'liso', PANEL2);
  // right wing
  caja(X1, 26.95, 0, 15.7, 2, ZB, 'liso', PANEL);

  // ---------- PARAPETS AND ROOF ----------
  caja(X0 - 0.03, X1 + 0.03, 16.1, 17.35, -0.1, 0.25, 'liso', PANEL2);
  caja(X0 - 0.03, X0 + 0.22, 16.1, 17.35, 0.25, ZB, 'concreto', CONC);
  caja(X1 - 0.22, X1 + 0.03, 16.1, 17.35, 0.25, ZB, 'concreto', CONC);
  caja(X0 + 0.22, X1 - 0.22, 16.1, 17.35, ZB - 0.25, ZB, 'liso', PANEL2);
  caja(X0 - 0.05, X1 + 0.05, 17.33, 17.4, -0.13, 0.29, 'metal', 0x77797c);
  techo(X0 + 0.22, X1 - 0.22, 0.25, ZB - 0.25, 16.33, 'concreto', 0x7d7c78);
  const wings = [[0.1, X0 - 0.03], [X1 + 0.03, 26.95]];
  for (const [a, b] of wings) {
    caja(a, b, 15.7, 16.1, 2, 2.2, 'liso', PANEL);
    caja(a, b, 15.7, 16.1, ZB - 0.2, ZB, 'liso', PANEL);
    techo(a, b, 2.2, ZB - 0.2, 15.73, 'concreto', 0x7d7c78);
  }
  caja(0.1, 0.3, 15.7, 16.1, 2.2, ZB - 0.2, 'liso', PANEL);
  caja(26.75, 26.95, 15.7, 16.1, 2.2, ZB - 0.2, 'liso', PANEL);
  // low roof equipment, hidden behind the parapet
  caja(11.5, 15.5, 16.3, 17.2, 17, 21, 'concreto', 0x8b8a86);
  caja(8.2, 9.8, 16.3, 17.1, 12, 13.4, 'metal', 0xa9abad);
  caja(17.2, 18.8, 16.3, 17.1, 12, 13.4, 'metal', 0xa9abad);

  // ---------- CENTRAL CURTAIN WALL ----------
  const G0 = 4.95, G1 = 16.1, BAND = 0.42, NC = 12;
  const SEG = (G1 - G0 - 5 * BAND) / 6;
  const W = (X1 - X0) / NC;
  // base slab edge under the glass
  caja(X0 - 0.03, X1 + 0.03, 4.6, G0, -0.08, 2, 'liso', PANEL2);
  caja(X0 - 0.04, X1 + 0.04, G0 - 0.07, G0, -0.11, 0.06, 'metal', 0x8c8f93);
  // glass segments, front and both returns
  for (let s = 0; s < 6; s++) {
    const y0 = G0 + s * (SEG + BAND), y1 = y0 + SEG;
    for (let c = 0; c < NC; c++) {
      let col = (c * 5 + s * 3) % 7 === 0 ? VID2 : VID;
      if (s === 0 && (c === 0 || c === 4)) col = 0x8d8778; // blinds behind the glass
      if (s === 3 && c === 3) col = 0x3d2230;
      pano('frente', X0 + c * W, X0 + (c + 1) * W, y0, y1, 0.02, 'vidrio', col);
    }
    pano('izq', 0.02, 2, y0, y1, X0 - 0.04, 'vidrio', 0x141925);
    pano('der', 0.02, 2, y0, y1, X1 + 0.04, 'vidrio', 0x141925);
  }
  // dark vertical mullions
  for (let c = 0; c <= NC; c++) {
    const x = Math.min(X1 - 0.02, Math.max(X0 + 0.02, X0 + c * W));
    caja(x - 0.02, x + 0.02, G0, G1, -0.02, 0.06, 'metal', 0x343a45);
  }
  // white double-line bands with small horizontal lights
  for (let b = 0; b < 5; b++) {
    const y0 = G0 + SEG + b * (SEG + BAND), y1 = y0 + BAND;
    pano('frente', X0, X1, y0, y1, 0.02, 'vidrio', VID2);
    pano('izq', 0.02, 2, y0, y1, X0 - 0.04, 'vidrio', VID2);
    pano('der', 0.02, 2, y0, y1, X1 + 0.04, 'vidrio', VID2);
    for (const y of [y0, y1 - 0.07]) {
      caja(X0 - 0.05, X1 + 0.05, y, y + 0.07, -0.05, 0.06, 'metal', BLANCO);
      caja(X0 - 0.06, X0, y, y + 0.07, 0.06, 2, 'metal', BLANCO);
      caja(X1, X1 + 0.06, y, y + 0.07, 0.06, 2, 'metal', BLANCO);
    }
    for (let c = 0; c <= NC; c++) {
      const x = Math.min(X1 - 0.03, Math.max(X0 + 0.03, X0 + c * W));
      caja(x - 0.03, x + 0.03, y0 + 0.07, y1 - 0.07, -0.04, 0.06, 'metal', BLANCO);
    }
    caja(X0 - 0.06, X0, y0 + 0.07, y1 - 0.07, 0.95, 1.01, 'metal', BLANCO);
    caja(X1, X1 + 0.06, y0 + 0.07, y1 - 0.07, 0.95, 1.01, 'metal', BLANCO);
  }
  // white rear edge of the glass returns
  caja(X0 - 0.06, X0, G0, G1, 1.92, 2, 'metal', BLANCO);
  caja(X1, X1 + 0.06, G0, G1, 1.92, 2, 'metal', BLANCO);
  // tilted-open lights
  const abiertas = [[3, 0], [5, 0], [8, 0], [10, 0], [6, 3]];
  for (const [c, b] of abiertas) {
    const y0 = G0 + SEG + b * (SEG + BAND), y1 = y0 + BAND;
    const a = X0 + c * W + 0.05, z = X0 + (c + 1) * W - 0.05;
    inclinado(a, z, y0 + 0.1, -0.33, y1 - 0.03, -0.04, 'vidrio', 0x59657a);
    caja(a, z, y0 + 0.07, y0 + 0.12, -0.36, -0.31, 'metal', BLANCO);
    caja(a, a + 0.05, y0 + 0.07, y0 + 0.12, -0.33, 0.02, 'metal', BLANCO);
    caja(z - 0.05, z, y0 + 0.07, y0 + 0.12, -0.33, 0.02, 'metal', BLANCO);
  }

  // ---------- PANELLED WINGS ----------
  function paneles(x0, x1, w0, w1, wy0, wy1, yb) {
    const paso = 0.62;
    let i = 0;
    for (let y = yb; y < 15.95; y += paso, i++) {
      const corta = y > wy0 - 0.05 && y < wy1 + 0.05;
      if (corta) {
        pano('frente', x0, w0, y, y + 0.025, 1.98, 'liso', JUNTA);
        pano('frente', w1, x1, y, y + 0.025, 1.98, 'liso', JUNTA);
      } else pano('frente', x0, x1, y, y + 0.025, 1.98, 'liso', JUNTA);
      const top = Math.min(y + paso, 16.08);
      for (let x = x0 + (i % 2 ? 0.75 : 1.5); x < x1 - 0.1; x += 1.5) {
        if (x > w0 - 0.1 && x < w1 + 0.1 && top > wy0 && y < wy1) continue;
        pano('frente', x, x + 0.02, y, top, 1.98, 'liso', JUNTA);
      }
    }
  }
  function tira(a0, a1, ys) {
    for (let i = 0; i < ys.length - 1; i++) {
      ventana('frente', a0, a1, ys[i], ys[i + 1], 1.97,
        {vidrio: i % 2 ? VID2 : VID, marco: BLANCO, grosor: 0.06, saliente: 0.06});
    }
    caja(a0 - 0.05, a1 + 0.05, ys[0] - 0.08, ys[0], 1.88, 2, 'metal', 0x8c8f93);
  }
  paneles(0.1, X0 - 0.06, 2.05, 3.25, 6.3, 15.1, 5.35);
  tira(2.05, 3.25, [6.4, 7.35, 9.75, 11.2, 13.0, 14.45, 15.1]);
  // open bottom light of the left strip
  inclinado(2.1, 3.2, 6.95, 1.6, 7.33, 1.92, 'vidrio', 0x59657a);
  caja(2.1, 3.2, 6.92, 6.97, 1.57, 1.63, 'metal', BLANCO);
  caja(2.1, 2.15, 6.92, 6.97, 1.6, 2, 'metal', BLANCO);
  caja(3.15, 3.2, 6.92, 6.97, 1.6, 2, 'metal', BLANCO);

  paneles(X1 + 0.06, 26.95, 23.9, 25.1, 6.1, 15.0, 5.75);
  tira(23.9, 25.1, [6.1, 7.2, 8.9, 10.9, 12.7, 14.3, 15.0]);

  // ---------- PARKING ENTRANCE ----------
  pano('frente', 0.45, 5.8, 0, 3.85, 7.96, 'liso', 0x242527);
  pano('der', 2.1, 7.9, 0, 3.85, 0.48, 'liso', 0x3c3d3f);
  pano('izq', 2.1, 7.9, 0, 3.85, 5.77, 'liso', 0x8d8e8c);
  caja(3.6, 3.9, 0, 3.85, 6.5, 8, 'concreto', 0x77777a);
  // shutter guides and rolled-up shutter
  caja(0.45, 0.6, 0, 3.85, 2.0, 2.15, 'metal', 0xb5b8ba);
  caja(5.5, 5.8, 0, 3.85, 2.0, 2.15, 'metal', 0xb5b8ba);
  for (let y = 0.2; y < 3.7; y += 0.22)
    pano('frente', 5.5, 5.8, y, y + 0.05, 1.98, 'metal', 0x6d7073);
  caja(0.6, 5.5, 3.6, 3.85, 2.1, 2.45, 'metal', 0x8c8f93);
  // signs
  caja(0.4, 5.95, 4.12, 5.08, 1.8, 2.06, 'liso', 0x2f93cf);
  aviso('frente', 1.75, 4.95, 4.2, 5.0, 1.78, 'CITY PARKING', {fondo: 0x2f93cf, tinta: 0xffffff});
  caja(0.62, 1.42, 4.2, 5.0, 1.76, 1.8, 'liso', 0xe8f2f8);
  aviso('frente', 0.68, 1.36, 4.26, 4.94, 1.74, 'P', {fondo: 0x2583bf, tinta: 0xffffff});
  for (let i = 0; i < 3; i++) {
    const x = 4.97 + i * 0.27;
    cuad([x, 4.14, 1.77], [x + 0.13, 4.14, 1.77], [x + 0.4, 5.06, 1.77], [x + 0.27, 5.06, 1.77], 'liso', 0xe8f2f8);
  }
  caja(0.6, 3.3, 3.8, 4.12, 1.86, 2.06, 'liso', 0x2475ab);
  aviso('frente', 0.65, 3.25, 3.82, 4.1, 1.84, 'ENTRADA', {fondo: 0x2475ab, tinta: 0xffffff});

  // ---------- CENTRAL GROUND FLOOR (recessed) ----------
  caja(X0, X1, 3.6, 4.6, 1.12, ZG, 'liso', 0x3b3d3e);
  // driving school shopfront
  ventana('frente', 6.4, 9.6, 0.25, 2.75, ZG - 0.02, {vidrio: 0x46554f, marco: 0xb9bcbe, nx: 3, ny: 1});
  caja(6.3, 9.7, 2.8, 3.6, 1.05, ZG, 'liso', 0xe6e3dc);
  aviso('frente', 7.5, 9.65, 2.86, 3.54, 1.03, 'CEAPRENDE', {fondo: 0xe6e3dc, tinta: 0x3b5f8c});
  pano('frente', 6.35, 7.35, 2.86, 3.54, 1.03, 'liso', 0xd98a3a);
  aviso('frente', 6.42, 7.28, 2.94, 3.46, 1.01, 'CEA', {fondo: 0xf4f1ea, tinta: 0x333333});
  cuad([7.7, 0.75, 1.17], [8.55, 1.6, 1.17], [7.7, 2.45, 1.17], [6.85, 1.6, 1.17], 'liso', 0xe6df2a);
  aviso('frente', 7.25, 8.15, 1.35, 1.85, 1.14, 'AQUI CURSOS', {fondo: 0xe6df2a, tinta: 0x151515});
  // physiotherapy panel
  caja(9.8, 12.3, 0, 2.75, 1.12, ZG, 'liso', 0x2a6fb5);
  aviso('frente', 9.9, 12.2, 1.85, 2.65, 1.1, 'fisios', {fondo: 0xe9eef2, tinta: 0x2a6fb5});
  aviso('frente', 9.9, 12.2, 1.1, 1.75, 1.1, 'Examenes', {fondo: 0x2a6fb5, tinta: 0xffffff});
  pano('frente', 9.9, 12.2, 0.2, 1.0, 1.1, 'liso', 0x4d9ad6);
  caja(10.9, 12.3, 2.85, 3.45, 1.08, ZG, 'liso', 0xc3272d);
  aviso('frente', 10.95, 12.25, 2.9, 3.4, 1.06, 'TODO', {fondo: 0xc3272d, tinta: 0xffffff});
  // main entrance
  ventana('frente', 12.6, 13.85, 0.05, 2.6, ZG - 0.02, {vidrio: 0x222b30, marco: 0x9a9da0});
  ventana('frente', 13.85, 15.1, 0.05, 2.6, ZG - 0.02, {vidrio: 0x222b30, marco: 0x9a9da0});
  ventana('frente', 12.6, 15.1, 2.65, 3.55, ZG - 0.02, {vidrio: 0x2a3338, marco: 0x9a9da0, nx: 2});
  caja(13.68, 13.72, 0.8, 1.7, 1.13, ZG, 'metal', 0xd0d2d4);
  caja(13.98, 14.02, 0.8, 1.7, 1.13, ZG, 'metal', 0xd0d2d4);
  caja(15.2, 15.6, 0, 3.6, 1.1, ZG, 'liso', 0x222426);
  // building name
  aviso('frente', 10.6, 15.6, 3.92, 4.56, 1.09, 'Edificio GMT', {fondo: 0x3b3d3e, tinta: 0xb9b8ae});
  aviso('frente', 13.0, 15.0, 3.6, 3.9, 1.09, '106-25', {fondo: 0x3b3d3e, tinta: 0xe4e4e0});
  // round emblem next to the name
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 4, b = a + Math.PI / 4, r = 0.3, cx = 16.05, cy = 4.12;
    cuad([cx, cy, 1.08], [cx + r * Math.cos(a), cy + r * Math.sin(a), 1.08],
      [cx + r * Math.cos((a + b) / 2), cy + r * Math.sin((a + b) / 2), 1.08],
      [cx + r * Math.cos(b), cy + r * Math.sin(b), 1.08], 'liso', 0x9b9c94);
    cuad([cx, cy, 1.08], [cx - r * Math.cos(a), cy - r * Math.sin(a), 1.08],
      [cx - r * Math.cos((a + b) / 2), cy - r * Math.sin((a + b) / 2), 1.08],
      [cx - r * Math.cos(b), cy - r * Math.sin(b), 1.08], 'liso', 0x9b9c94);
  }
  // restaurant glazing below the volume
  rejilla(15.7, 20.95, 0.7, 3.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZG - 0.02, {vidrio: 0x2b3432, marco: 0x6f7376, nx: 1, ny: 2});
  }, {margenX: 0.05, margenY: 0.02});

  // ---------- RESTAURANT, RIGHT WING ----------
  rejilla(21.3, 25.4, 0.7, 3.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.98, {vidrio: 0x2b3432, marco: 0x6f7376, nx: 1, ny: 2});
  }, {margenX: 0.05, margenY: 0.02});
  ventana('frente', 25.55, 26.7, 0.05, 2.7, 1.98, {vidrio: 0x20282a, marco: 0x3a3c3e, nx: 2});
  caja(X1 + 0.06, 26.95, 3.55, 4.65, 1.9, 2, 'liso', 0x3b3d3e);
  // awnings
  inclinado(17, X1, 3.05, -1.2, 3.7, 1.14, 'liso', 0xb9b5aa);
  caja(17, X1, 2.95, 3.08, -1.24, -1.16, 'metal', 0x3a3c3e);
  for (const x of [17, 19, X1 - 0.08]) {
    caja(x, x + 0.08, 0, 3.0, -1.24, -1.16, 'metal', 0x2b2d30);
    cuad([x, 2.96, -1.2], [x, 3.06, -1.2], [x, 3.7, 1.14], [x, 3.6, 1.14], 'metal', 0x2b2d30);
  }
  inclinado(X1 + 0.06, 26.95, 3.25, 0.75, 3.7, 1.92, 'liso', 0xb9b5aa);
  caja(X1 + 0.06, 26.95, 3.15, 3.28, 0.71, 0.79, 'metal', 0x3a3c3e);
  for (const x of [23, 25, 26.87])
    caja(x, x + 0.08, 0, 3.2, 0.71, 0.79, 'metal', 0x2b2d30);
  // sign and burger logo
  caja(22.75, 26.3, 4.7, 5.4, 1.9, 2, 'liso', PANEL2);
  aviso('frente', 22.8, 26.25, 4.74, 5.36, 1.88, 'EL CORRAL', {fondo: PANEL2, tinta: 0xe8432a});
  caja(21.75, 22.6, 4.68, 4.88, 1.85, 2, 'liso', 0xe2a03a);
  caja(21.68, 22.67, 4.88, 5.12, 1.83, 2, 'liso', 0xc7301f);
  caja(21.75, 22.6, 5.12, 5.32, 1.85, 2, 'liso', 0xe2a03a);
  caja(21.9, 22.45, 5.32, 5.44, 1.87, 2, 'liso', 0xe2a03a);

  // ---------- SIDE PARTY WALLS ----------
  for (let y = 1.24; y < 15.9; y += 1.24) {
    pano('izq', 2, ZB, y, y + 0.025, 0.085, 'liso', JUNTA);
    pano('der', 2, ZB, y, y + 0.025, 26.965, 'liso', JUNTA);
  }
  for (let z = 5; z < ZB; z += 3) {
    pano('izq', z, z + 0.025, 0, 16.05, 0.085, 'liso', JUNTA);
    pano('der', z, z + 0.025, 0, 16.05, 26.965, 'liso', JUNTA);
  }

  // ---------- BACK (inferred) ----------
  for (let f = 0; f < 3; f++) {
    const y = 5.6 + f * 3.65;
    rejilla(6.8, 20.4, y, y + 2.1, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB + 0.02, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    }, {margenX: 0.08, margenY: 0});
    ventana('fondo', 2.4, 3.8, y, y + 2.1, ZB + 0.02, {vidrio: VID, marco: BLANCO});
    ventana('fondo', 23.3, 24.7, y, y + 2.1, ZB + 0.02, {vidrio: VID, marco: BLANCO});
  }
  rejilla(7.5, 19.7, 1.2, 3.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB + 0.02, {vidrio: VID2, marco: 0x8c8f93, nx: 2});
  }, {margenX: 0.3, margenY: 0});
  caja(2.3, 3.5, 0, 2.3, ZB, ZB + 0.06, 'metal', 0x6d7073);
}
