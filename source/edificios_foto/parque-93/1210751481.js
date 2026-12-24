export const medidas = { ancho: 18, fondo: 26.5, alto: 10.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c8468, LAD2 = 0xa8906f, HUECO = 0x3a2e25, NEGRO = 0x17171a;
  const GRIS = 0xa9a8a4, ROSA = 0xbb5a83, CONC = 0x92938c, ROJO = 0xd8433f;

  // flat ellipse on the front, made of horizontal strips
  function elipse(cx, cy, rx, ry, z, color, n) {
    for (let i = 0; i < n; i++) {
      const t0 = (-82 + 164 * i / n) * Math.PI / 180;
      const t1 = (-82 + 164 * (i + 1) / n) * Math.PI / 180;
      const y0 = cy + ry * Math.sin(t0), y1 = cy + ry * Math.sin(t1);
      const w0 = rx * Math.cos(t0), w1 = rx * Math.cos(t1);
      cuad([cx - w0, y0, z], [cx + w0, y0, z], [cx + w1, y1, z], [cx - w1, y1, z], 'liso', color);
    }
  }

  // ===== 1. TALL BRICK VOLUME =====
  const B = 9.2;
  caja(0, B, 0, 8.6, 0.9, 26.5, 'concreto', GRIS);
  // brick front with a deep opening
  caja(0, 1.0, 0, 3.8, 0, 0.9, 'ladrillo', LAD);
  caja(5.0, B, 0, 3.8, 0, 0.9, 'ladrillo', LAD);
  caja(0, B, 3.8, 9.75, 0, 0.9, 'ladrillo', LAD);
  caja(0, B, 9.75, 9.83, 0, 0.94, 'concreto', 0x6d6053);

  // sloping metal roof and its side walls
  inclinado(0, B, 9.6, 0.9, 8.9, 26.5, 'metal', 0x8b918f);
  for (const x of [0, B]) {
    cuad([x, 8.6, 0.9], [x, 8.6, 26.5], [x, 8.9, 26.5], [x, 9.6, 0.9], 'concreto', GRIS);
  }
  pano('fondo', 0, B, 8.6, 8.9, 26.5, 'concreto', GRIS);
  for (let i = 1; i < 12; i++) {
    const x = i * B / 12;
    cuad([x - 0.03, 9.62, 0.9], [x + 0.03, 9.62, 0.9], [x + 0.03, 8.92, 26.5], [x - 0.03, 8.92, 26.5], 'metal', 0x737977);
  }
  // panel joints on the exposed right side
  for (let z = 3; z < 26; z += 2.4) {
    caja(B, B + 0.04, 5.5, 8.85, z, z + 0.06, 'metal', 0x77787a);
  }

  // soldier course band above the opening
  pano('frente', 0, B, 3.86, 4.6, -0.012, 'ladrillo', LAD2);
  for (let i = 1; i < 46; i++) {
    const x = i * 0.2;
    pano('frente', x - 0.008, x + 0.008, 3.88, 4.58, -0.02, 'liso', 0x826c54);
  }
  pano('frente', 0, B, 4.6, 4.64, -0.02, 'liso', 0x75614c);
  pano('frente', 0, B, 8.36, 8.39, -0.015, 'liso', 0x806a52);
  // top soldier course
  pano('frente', 0, B, 9.42, 9.75, -0.012, 'ladrillo', 0x8b745b);

  // staggered open-brick lattice
  for (let r = 0; r < 16; r++) {
    const y = 4.82 + r * 0.22;
    for (let c = 0; c < 20; c++) {
      const x = 0.16 + c * 0.455 + (r % 2) * 0.225;
      if (x > B - 0.15) continue;
      if (y > 5.6 && y < 6.42 && x > 4.4 && x < 8.05) continue;
      if (y > 5.8 && y < 6.8 && x > 0.3 && x < 3.95) continue;
      if (y >= 6.3 && y < 7.3 && x > 5.5 && x < 7.2) continue;
      pano('frente', x, x + 0.07, y, y + 0.16, -0.015, 'liso', HUECO);
    }
  }

  // recessed restaurant glazing
  ventana('frente', 1.0, 5.0, 0.05, 3.8, 0.9, {vidrio: 0x20262a, marco: NEGRO, nx: 4, ny: 2, grosor: 0.09});
  caja(1.0, 5.0, 3.68, 3.8, 0.1, 0.9, 'metal', NEGRO);

  // Piccola Italia sign
  aviso('frente', 0.4, 1.95, 6.15, 6.6, -0.03, 'PICCOLA', {fondo: LAD, tinta: 0xc3202e});
  aviso('frente', 2.5, 3.85, 6.15, 6.6, -0.03, 'ITALIA', {fondo: LAD, tinta: 0xc3202e});
  aviso('frente', 2.75, 3.75, 5.85, 6.13, -0.03, 'Pizzeria', {fondo: LAD, tinta: 0x253a78});
  cuad([1.98, 6.65, -0.05], [2.25, 6.72, -0.05], [2.35, 6.38, -0.05], [2.08, 6.4, -0.05], 'liso', 0x3e9a4c);
  cuad([2.1, 6.42, -0.05], [2.34, 6.4, -0.05], [2.5, 6.08, -0.05], [2.36, 6.02, -0.05], 'liso', 0x3e9a4c);
  cuad([2.27, 6.06, -0.05], [2.42, 6.12, -0.05], [2.4, 5.94, -0.05], [2.26, 5.95, -0.05], 'liso', 0x3e9a4c);

  // La Bonga del Sinu sign with tree emblem
  aviso('frente', 4.5, 8.0, 5.72, 6.3, -0.03, 'La Bonga del Sinú', {fondo: LAD, tinta: 0x1c1a19});
  for (let i = 0; i < 6; i++) {
    const a0 = i / 6 * Math.PI / 2 * 0.95, a1 = (i + 1) / 6 * Math.PI / 2 * 0.95;
    const w0 = 0.72 * Math.cos(a0), w1 = 0.72 * Math.cos(a1);
    const y0 = 6.68 + 0.5 * Math.sin(a0), y1 = 6.68 + 0.5 * Math.sin(a1);
    cuad([6.35 - w0, y0, -0.05], [6.35 + w0, y0, -0.05], [6.35 + w1, y1, -0.05], [6.35 - w1, y1, -0.05], 'liso', 0x1d1c1c);
  }
  cuad([6.22, 6.45, -0.05], [6.48, 6.45, -0.05], [6.4, 6.7, -0.05], [6.3, 6.7, -0.05], 'liso', 0x1d1c1c);
  caja(5.85, 6.85, 6.41, 6.45, -0.05, 0, 'metal', 0x1d1c1c);

  // cylindrical-type downlights, floodlights, camera, meters
  for (const x of [1.3, 2.7, 5.3, 6.7]) caja(x, x + 0.11, 4.62, 4.88, -0.14, 0, 'metal', 0x202022);
  for (const x of [1.5, 6.1]) {
    caja(x + 0.14, x + 0.2, 9.8, 9.95, 0.02, 0.12, 'metal', 0x2a2a2a);
    caja(x, x + 0.36, 9.92, 10.06, -0.3, 0.12, 'metal', 0x3a3a38);
  }
  caja(7.55, 7.75, 4.02, 4.13, -0.25, 0, 'metal', 0xe3e3df);
  caja(0.12, 0.88, 1.05, 2.15, -0.08, 0, 'metal', 0xd2d1c9);
  rejilla(0.15, 0.85, 1.1, 2.1, 3, 3, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.095, 'liso', 0x55595a);
  }, {margenX: 0.05, margenY: 0.07});

  // ===== 2. LOW HANASHI VOLUME =====
  caja(B, 18, 0, 5.5, 1.2, 24, 'concreto', 0xc9c6bd);
  techo(B, 18, 1.2, 24, 5.51, 'concreto', 0x7d7e7b);
  caja(17.82, 18, 5.5, 5.8, 1.2, 24, 'concreto', 0xb9b6ad);
  caja(B, 18, 5.5, 5.8, 23.8, 24, 'concreto', 0xb9b6ad);
  // roof equipment
  caja(11, 12.4, 5.5, 6.15, 13, 14.2, 'metal', 0xa7abab);
  caja(14.6, 15.3, 5.5, 6.3, 16, 16.7, 'metal', 0x8f9393);
  caja(12.3, 16, 5.5, 5.75, 7, 9.5, 'metal', 0x6c7071);
  techo(12.4, 15.9, 7.1, 9.4, 5.77, 'vidrio', 0x7f979f);

  // large sign box
  const S0 = 9.22, S1 = 17.5;
  caja(S0, S1, 3.85, 6.55, -0.22, 1.2, 'metal', NEGRO);
  caja(S0, S1 + 0.1, 3.85, 4.12, -0.34, -0.22, 'metal', 0x202024);
  pano('frente', S0 + 0.13, S1 - 0.12, 4.18, 6.45, -0.235, 'liso', ROSA);
  for (let i = 1; i < 7; i++) {
    const x = S0 + 0.13 + i * 1.147;
    pano('frente', x - 0.008, x + 0.008, 4.18, 6.45, -0.24, 'liso', 0xa64c73);
  }
  // salmon slices
  const lon = [10.0, 10.45, 10.95];
  for (let k = 0; k < 3; k++) {
    elipse(lon[k], 5.52, 0.52, 0.54, -0.25 - k * 0.025, 0xf0a49b, 8);
    elipse(lon[k] - 0.02, 5.5, 0.47, 0.49, -0.262 - k * 0.025, ROJO, 8);
  }
  for (let k = 0; k < 3; k++) {
    const x = 10.72 + k * 0.2;
    cuad([x, 5.22, -0.325], [x + 0.03, 5.22, -0.325], [x + 0.14, 5.8, -0.325], [x + 0.11, 5.8, -0.325], 'liso', 0xf0a49b);
  }
  // chopsticks
  cuad([9.5, 4.86, -0.27], [9.5, 4.92, -0.27], [11.6, 4.7, -0.27], [11.6, 4.65, -0.27], 'liso', NEGRO);
  cuad([9.5, 4.72, -0.28], [9.5, 4.78, -0.28], [11.6, 4.84, -0.28], [11.6, 4.79, -0.28], 'liso', NEGRO);
  aviso('frente', 11.65, 16.7, 5.05, 6.15, -0.26, 'hanashi', {fondo: ROSA, tinta: 0x18151a});
  cuad([16.5, 5.88, -0.28], [16.6, 5.86, -0.28], [16.72, 6.16, -0.28], [16.58, 6.1, -0.28], 'liso', 0xd52549);
  caja(13.65, 16.75, 4.55, 4.87, -0.32, -0.22, 'metal', NEGRO);
  aviso('frente', 13.7, 16.7, 4.57, 4.85, -0.335, 'SUSHI TEPPAN', {fondo: NEGRO, tinta: 0xf4f4f4});

  // recessed shopfront
  pano('frente', B, 18, 0, 3.85, 1.18, 'liso', 0x211e1f);
  aviso('frente', 9.6, 12.7, 3.0, 3.75, 1.15, 'Rolls · Mochi · Amor', {fondo: 0x1b1a1a, tinta: 0xd9d2bd});
  aviso('frente', 12.8, 17.2, 3.0, 3.75, 1.15, 'Langostinos · Sushiadictos', {fondo: 0x1b1a1a, tinta: 0xd9d2bd});
  ventana('frente', 9.6, 13.6, 0.5, 2.85, 1.18, {vidrio: 0x2a3438, marco: NEGRO, nx: 4});
  ventana('frente', 13.8, 15.0, 0.06, 2.85, 1.18, {vidrio: 0x33262a, marco: 0x7c2230, nx: 2, ny: 3, grosor: 0.12});
  ventana('frente', 15.2, 17.7, 0.5, 2.85, 1.18, {vidrio: 0x2a3438, marco: NEGRO, nx: 2});

  // ===== 3. FRONT PERGOLA =====
  const P0 = 9.5, P1 = 17.98, F = -1.42, T = 3.1;
  caja(P0, P1, 0, 0.06, F, 1.2, 'concreto', 0x68744d);
  for (const x of [P0, 15.95, 17.0, P1 - 0.1]) caja(x, x + 0.1, 0, T, F, F + 0.1, 'metal', NEGRO);
  caja(P0, P1, T, T + 0.12, F, F + 0.12, 'metal', NEGRO);
  caja(P0, P0 + 0.1, T, T + 0.12, F, 1.2, 'metal', NEGRO);
  caja(P1 - 0.1, P1, T, T + 0.12, F, 1.2, 'metal', NEGRO);
  for (let i = 1; i < 6; i++) {
    const x = P0 + i * 1.4;
    caja(x, x + 0.06, T, T + 0.1, F + 0.1, 1.2, 'metal', NEGRO);
  }
  techo(P0, P1, F + 0.05, 1.2, T + 0.125, 'vidrio', 0x4b5658);

  // concrete planter, five panels with a wavy crest
  const ancho = (15.95 - P0 - 0.1) / 5;
  const cresta = [1.13, 1.09, 1.12, 1.1, 1.13, 1.2];
  caja(P0 + 0.1, 15.95, 0.06, 0.98, F + 0.04, F + 0.5, 'concreto', CONC);
  techo(P0 + 0.12, 15.93, F + 0.06, F + 0.48, 0.99, 'liso', 0x3f5230);
  for (let i = 0; i < 5; i++) {
    const x0 = P0 + 0.1 + i * ancho, x1 = x0 + ancho, xm = (x0 + x1) / 2;
    const z = F + 0.035, ym = 1.02;
    cuad([x0, 0.08, z], [xm, 0.08, z], [xm, ym, z], [x0, cresta[i], z], 'concreto', CONC);
    cuad([xm, 0.08, z], [x1, 0.08, z], [x1, cresta[i + 1], z], [xm, ym, z], 'concreto', 0x989991);
    if (i > 0) pano('frente', x0 - 0.012, x0 + 0.012, 0.08, 1.06, F + 0.025, 'liso', 0x3b3c39);
  }

  // glass windbreak above it
  pano('frente', P0 + 0.1, 15.95, 0.98, 2.5, F + 0.06, 'vidrio', 0x4d5c55);
  caja(P0 + 0.1, 15.95, 2.48, 2.54, F + 0.02, F + 0.08, 'metal', 0x4a4d4e);
  for (let i = 1; i < 4; i++) {
    const x = P0 + 0.1 + i * 1.5875;
    pano('frente', x - 0.012, x + 0.012, 1.1, 2.48, F + 0.045, 'metal', 0x2a2e2e);
  }
  // round sticker and notices on the glass
  elipse(13.95, 2.03, 0.29, 0.29, F + 0.03, 0xc4473c, 10);
  elipse(13.95, 2.03, 0.2, 0.2, F + 0.02, 0xf1ebdd, 8);
  aviso('frente', 13.79, 14.11, 1.96, 2.1, F + 0.01, 'SUSHI', {fondo: 0xf1ebdd, tinta: 0xb8322d});
  pano('frente', 15.1, 15.38, 1.75, 2.1, F + 0.03, 'liso', 0xe9ecec);
  pano('frente', 15.68, 15.9, 1.42, 1.78, F + 0.03, 'liso', 0xe9ecec);

  // glazed left side of the terrace
  pano('izq', F + 0.1, 1.2, 0.06, 1.0, P0 + 0.04, 'concreto', CONC);
  pano('izq', F + 0.1, 1.2, 1.0, 2.5, P0 + 0.04, 'vidrio', 0x4d5c55);
  caja(P0, P0 + 0.08, 2.48, 2.54, F, 1.2, 'metal', NEGRO);

  // entrance bay and right-hand concrete panel
  caja(15.95, P1, 2.68, 2.74, F + 0.02, F + 0.08, 'metal', NEGRO);
  caja(17.1, P1 - 0.1, 0.06, 1.42, F + 0.03, F + 0.4, 'concreto', 0xa3a299);
  caja(P1 - 0.08, P1, 0.06, 1.42, F + 0.1, 1.2, 'concreto', 0xa3a299);
  caja(P1 - 0.08, P1, 2.48, 2.54, F, 1.2, 'metal', NEGRO);
  // open door leaf, folded inwards
  caja(16.93, 16.98, 0.06, 2.68, F + 0.1, F + 0.95, 'metal', 0x25282a);
  pano('izq', F + 0.18, F + 0.87, 0.2, 2.55, 16.92, 'vidrio', 0x596862);

  // wicker lamps hanging from the pergola
  for (const x of [11.2, 11.95, 15.2, 16.4]) {
    caja(x - 0.02, x + 0.02, 2.88, T + 0.02, -0.82, -0.78, 'metal', NEGRO);
    caja(x - 0.12, x + 0.12, 2.74, 2.94, -0.92, -0.68, 'liso', 0xa87b48);
    caja(x - 0.24, x + 0.24, 2.42, 2.74, -1.04, -0.56, 'liso', 0x916638);
  }
  caja(13.58, 13.62, 2.9, T + 0.02, -0.72, -0.68, 'metal', NEGRO);
  caja(13.05, 14.15, 2.62, 2.96, -1.15, -0.25, 'liso', 0x9b6d3d);

  // ===== 4. REAR FACADES =====
  rejilla(0.6, 8.6, 4.8, 7.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 26.5, {vidrio: 0x3d4a50, marco: 0x3a3c3d, nx: 2});
  }, {margenX: 0.35, margenY: 0.4});
  ventana('fondo', 1.2, 3.4, 1.2, 2.8, 26.5, {vidrio: 0x3d4a50, marco: 0x3a3c3d, nx: 3});
  caja(6.0, 7.2, 0, 2.3, 26.42, 26.5, 'metal', 0x55585a);
  pano('fondo', 6.0, 7.2, 0.02, 2.3, 26.5, 'metal', 0x55585a);
  ventana('fondo', 10.2, 12.4, 1.2, 2.7, 24, {vidrio: 0x3d4a50, marco: 0x3a3c3d, nx: 2});
  ventana('fondo', 14.8, 17.0, 1.2, 2.7, 24, {vidrio: 0x3d4a50, marco: 0x3a3c3d, nx: 2});
  caja(13.0, 14.0, 0, 2.2, 24, 24.06, 'metal', 0x55585a);
}
