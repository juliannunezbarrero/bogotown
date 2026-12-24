export const medidas = { ancho: 19.1, fondo: 40.6, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1e20, GRIS = 0x8d9092, CONC = 0xb3afa5, ROJO = 0xa8322c,
        BLANCO = 0xdededa, VID = 0x2b343a, CREMA = 0xf1e6cf, AZUL = 0x3b8fd0;

  // ---------- drawing helpers (front-facing graphics) ----------
  // ellipse made of horizontal strips; t0..t1 in -1..1 selects a vertical slice
  const elipse = (cx, cy, rx, ry, z, col, t0 = -1, t1 = 1, n = 6) => {
    for (let i = 0; i < n; i++) {
      const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n;
      const wa = rx * Math.sqrt(Math.max(0.01, 1 - a * a));
      const wb = rx * Math.sqrt(Math.max(0.01, 1 - b * b));
      cuad([cx - wa, cy + a * ry, z], [cx + wa, cy + a * ry, z],
           [cx + wb, cy + b * ry, z], [cx - wb, cy + b * ry, z], 'liso', col);
    }
  };
  const hongo = (cx, y, w, h, z, col) => {
    pano('frente', cx - w * 0.14, cx + w * 0.14, y, y + h * 0.55, z, 'liso', CREMA);
    elipse(cx, y + h * 0.45, w / 2, h * 0.55, z - 0.01, col, 0, 1, 6);
    elipse(cx - w * 0.24, y + h * 0.63, w * 0.07, h * 0.08, z - 0.02, 0xf5f0e6, -1, 1, 4);
    elipse(cx + w * 0.05, y + h * 0.8, w * 0.08, h * 0.08, z - 0.02, 0xf5f0e6, -1, 1, 4);
    elipse(cx + w * 0.27, y + h * 0.6, w * 0.07, h * 0.07, z - 0.02, 0xf5f0e6, -1, 1, 4);
  };
  const pitufo = (cx, y, h, z, gorro) => {
    pano('frente', cx - h * 0.13, cx + h * 0.13, y, y + h * 0.25, z, 'liso', gorro);
    elipse(cx, y + h * 0.36, h * 0.2, h * 0.16, z - 0.01, AZUL, -1, 1, 5);
    elipse(cx, y + h * 0.58, h * 0.23, h * 0.2, z - 0.02, AZUL, -1, 1, 5);
    elipse(cx + h * 0.03, y + h * 0.7, h * 0.24, h * 0.28, z - 0.03, gorro, 0, 1, 5);
  };

  // ---------- main massing ----------
  caja(4.4, 14.5, 0, 3.6, 3.6, 26.8, 'liso', 0x34353a);        // ground floor
  caja(4.9, 13.9, 3.6, 5.9, 3.5, 20, 'liso', NEGRO);           // upper floor
  caja(4.3, 14.2, 5.85, 7.8, 3.1, 20.2, 'metal', GRIS);        // tall metal crown
  caja(3.15, 4.4, 0, 3.4, 5.2, 10.75, 'concreto', CONC);       // left side wall
  caja(0.1, 4.4, 0, 3.5, 10.8, 26.95, 'concreto', CONC);       // left rear wing
  caja(0.1, 18.55, 0, 4.2, 26.95, 34.6, 'concreto', 0xa7a39a); // rear body
  caja(0.1, 7.9, 0, 3.8, 34.6, 40.5, 'concreto', 0xa7a39a);    // back tail

  // crown coping
  caja(4.3, 14.2, 7.8, 7.95, 3.1, 3.25, 'metal', 0x3a3d3f);
  caja(4.3, 14.2, 7.8, 7.95, 20.05, 20.2, 'metal', GRIS);
  caja(4.3, 4.45, 7.8, 7.95, 3.25, 20.05, 'metal', GRIS);
  caja(14.05, 14.2, 7.8, 7.95, 3.25, 20.05, 'metal', GRIS);
  techo(4.45, 14.05, 3.25, 20.05, 7.82, 'concreto', 0x77787a);
  for (let z = 4.9; z < 20; z += 1.7) {
    caja(4.27, 4.3, 5.85, 7.8, z, z + 0.04, 'metal', 0x6f7274);
    caja(14.2, 14.23, 5.85, 7.8, z, z + 0.04, 'metal', 0x6f7274);
  }
  // rooftop equipment
  caja(6, 7.6, 7.8, 8.4, 12, 13.6, 'metal', 0xa4a8a9);
  caja(10.2, 12.2, 7.8, 8.45, 14.5, 16, 'metal', 0x9a9e9f);
  caja(8.6, 9.1, 7.8, 8.5, 17.4, 17.9, 'metal', 0x7c8082);
  caja(6.2, 8.4, 3.6, 4.5, 22, 23.6, 'metal', 0xa4a8a9);
  caja(10.5, 12, 3.6, 4.4, 22.4, 24, 'metal', 0x9a9e9f);
  // low parapets on rear roofs
  caja(0.1, 18.55, 4.2, 4.5, 26.95, 27.15, 'concreto', CONC);
  caja(0.1, 18.55, 4.2, 4.5, 34.4, 34.6, 'concreto', CONC);
  caja(0.1, 0.3, 4.2, 4.5, 27.15, 34.4, 'concreto', CONC);
  caja(18.35, 18.55, 4.2, 4.5, 27.15, 34.4, 'concreto', CONC);
  techo(0.3, 18.35, 27.15, 34.4, 4.22, 'concreto', 0x74757a);

  // ---------- crown billboard ----------
  pano('frente', 4.3, 14.2, 5.85, 7.95, 3.07, 'liso', 0x18291a);
  const hojas = [0x2f5a2b, 0x3f6e30, 0x25482a, 0x54803a];
  for (let i = 0; i < 9; i++) {
    const cx = 4.85 + (i % 3) * 0.52, cy = 6.2 + Math.floor(i / 3) * 0.5;
    elipse(cx, cy, 0.36, 0.22, 3.06 - i * 0.002, i % 2 ? 0x55776a : 0x34594b, -1, 1, 4);
  }
  for (let i = 0; i < 14; i++) {
    const cx = 6.8 + i * 0.42, cy = i % 2 ? 7.68 : 6.06;
    elipse(cx, cy, 0.4, 0.17, 3.06 - (i % 4) * 0.002, hojas[i % 4], -1, 1, 4);
  }
  elipse(12.25, 6.7, 0.42, 0.55, 3.045, 0x6c9a35);
  hongo(13.35, 5.95, 1.45, 1.6, 3.04, 0x9e2b22);
  hongo(12.45, 5.92, 0.6, 0.65, 3.035, 0xb8402c);
  aviso('frente', 7.45, 11.75, 6.35, 7.4, 3.03, 'BURGER KING', {fondo: 0x18291a, tinta: 0xffffff});
  // bun logo
  elipse(6.88, 6.88, 0.5, 0.58, 3.03, CREMA, -1, 1, 8);
  elipse(6.88, 7.06, 0.42, 0.34, 3.02, 0xf08a24, 0, 1, 5);
  elipse(6.88, 6.68, 0.42, 0.3, 3.02, 0xf08a24, -1, 0, 5);
  aviso('frente', 6.45, 7.31, 6.88, 7.08, 3.01, 'BURGER', {fondo: CREMA, tinta: 0xd0281c});
  aviso('frente', 6.45, 7.31, 6.67, 6.87, 3.01, 'KING', {fondo: CREMA, tinta: 0xd0281c});

  // ---------- upper floor front ----------
  rejilla(5.0, 13.8, 3.9, 5.8, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.5, {vidrio: VID, marco: 0x111214, nx: 2});
  }, {margenX: 0.05, margenY: 0.03});
  for (let i = 0; i <= 6; i++) {
    const x = 5.0 + i * 8.8 / 6;
    caja(x - 0.06, x + 0.06, 3.6, 5.85, 3.3, 3.5, 'metal', 0x141517);
  }
  // posters on the glass
  const cartel = (a0, a1, y0, y1) => caja(a0, a1, y0, y1, 3.26, 3.5, 'liso', 0x202a26);
  cartel(5.15, 6.8, 3.9, 5.7);
  hongo(5.98, 3.95, 1.55, 0.95, 3.24, 0xc22f2a);
  pitufo(5.98, 4.8, 0.85, 3.2, 0xc8322d);
  cartel(7.2, 8.85, 4.75, 5.7);
  aviso('frente', 7.25, 8.8, 5.02, 5.65, 3.24, 'PITUFOS', {fondo: 0x203a5c, tinta: 0xffffff});
  aviso('frente', 7.4, 8.65, 4.8, 4.98, 3.24, 'PROXIMAMENTE', {fondo: 0x202a26, tinta: 0xffffff});
  cartel(9.35, 11.0, 3.9, 5.7);
  hongo(10.18, 3.95, 1.55, 0.95, 3.24, 0xc22f2a);
  pitufo(9.88, 4.75, 0.9, 3.2, 0xf2f2ef);
  pitufo(10.48, 4.75, 0.85, 3.19, 0xf2f2ef);
  cartel(11.5, 13.05, 3.9, 5.7);
  hongo(12.28, 3.95, 1.45, 0.95, 3.24, 0xc22f2a);
  pitufo(12.28, 4.8, 0.85, 3.2, 0xc8322d);

  // red beam between floors
  caja(4.3, 14.9, 3.58, 3.84, 2.85, 3.62, 'metal', ROJO);
  baranda('frente', 4.4, 14.8, 3.84, 2.95, {alto: 0.45, color: 0x222325, cada: 0.6});

  // ---------- upper floor sides and back ----------
  rejilla(3.8, 19.8, 3.9, 5.75, 8, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 4.9, {vidrio: VID, marco: 0x111214, nx: 2});
    ventana('der', a0, a1, y0, y1, 13.9, {vidrio: VID, marco: 0x111214, nx: 2});
  }, {margenX: 0.12, margenY: 0.03});
  baranda('izq', 3.7, 20, 3.6, 4.46, {alto: 0.95, color: 0x2a2b2d, cada: 0.5});
  baranda('der', 3.7, 20, 3.6, 14.4, {alto: 0.95, color: 0x2a2b2d, cada: 0.5});
  rejilla(5.2, 13.6, 4.2, 5.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 20, {vidrio: VID, marco: 0x111214, nx: 2});
  }, {margenX: 0.25, margenY: 0.05});

  // ---------- ground floor behind the terrace ----------
  rejilla(4.5, 8.2, 0.3, 2.95, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.6, {vidrio: VID, marco: 0x111214, ny: 2});
  }, {margenX: 0.05, margenY: 0});
  ventana('frente', 8.3, 9.2, 0.15, 2.6, 3.6, {vidrio: 0x39444a, marco: ROJO});
  ventana('frente', 9.2, 10.1, 0.15, 2.6, 3.6, {vidrio: 0x39444a, marco: ROJO});
  rejilla(10.2, 14.4, 0.3, 2.95, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.6, {vidrio: VID, marco: 0x111214, ny: 2});
  }, {margenX: 0.05, margenY: 0});

  // ---------- front terrace ----------
  caja(3.15, 15.1, 0, 0.15, 0.3, 3.6, 'concreto', 0x8c6a60);
  caja(3.15, 8.2, 0, 0.2, 0.22, 0.32, 'liso', ROJO);
  caja(10.1, 15.1, 0, 0.2, 0.22, 0.32, 'liso', ROJO);
  caja(8.2, 10.1, 0, 0.08, 0.0, 0.3, 'concreto', ROJO);
  // planters
  caja(3.15, 8.2, 0.15, 0.75, 0.3, 0.7, 'concreto', 0xaaa595);
  caja(10.1, 15.1, 0.15, 0.75, 0.3, 0.7, 'concreto', 0xaaa595);
  caja(3.15, 3.55, 0.15, 1.0, 0.7, 5.2, 'concreto', 0xbab5a6);
  caja(3.1, 3.16, 0, 0.2, 0.3, 5.2, 'liso', ROJO);
  caja(14.7, 15.1, 0.15, 1.0, 0.7, 3.6, 'concreto', 0xbab5a6);
  for (let x = 4.15; x < 15; x += 1) {
    if (x > 8.1 && x < 10.2) continue;
    caja(x - 0.012, x + 0.012, 0.2, 0.75, 0.285, 0.3, 'liso', 0x7f7a6d);
  }
  // planting along the sides
  for (let i = 0; i < 11; i++) {
    const z = 0.75 + i * 0.4, h = 1.4 + ((i * 7) % 5) * 0.09;
    caja(3.18 + (i % 2) * 0.05, 3.48 + (i % 3) * 0.04, 0.98, h, z, z + 0.33, 'liso', hojas[i % 4]);
    if (i < 7) caja(14.75, 15.05, 0.98, h, z, z + 0.33, 'liso', hojas[(i + 1) % 4]);
  }

  // left printed screen: mushroom village
  caja(3.2, 8.15, 0.75, 2.1, 0.42, 0.48, 'liso', 0x35562c);
  pano('frente', 3.2, 8.15, 0.75, 1.02, 0.41, 'liso', 0x5f8f38);
  for (let i = 0; i < 9; i++)
    elipse(3.6 + i * 0.52, 1.88, 0.34, 0.16, 0.408 - (i % 2) * 0.003, hojas[i % 4], -1, 1, 4);
  aviso('frente', 3.25, 4.4, 1.3, 1.72, 0.395, 'PITUFOS', {fondo: 0x24456e, tinta: 0xffffff});
  hongo(4.85, 0.8, 1.05, 1.15, 0.39, 0x8c3a94);
  hongo(5.5, 0.78, 0.7, 0.75, 0.36, 0xd65a9c);
  hongo(6.25, 0.8, 1.15, 1.25, 0.39, 0xc22f2a);
  hongo(7.4, 0.8, 1.2, 1.2, 0.39, 0xb52c4e);
  pitufo(5.95, 0.78, 0.55, 0.35, 0xf2f2ef);
  pitufo(6.8, 0.78, 0.6, 0.35, 0xf2f2ef);
  pitufo(7.85, 0.78, 0.55, 0.35, 0xc8322d);

  // right printed screens: purple house and red menu
  caja(10.15, 12.5, 0.75, 2.1, 0.42, 0.48, 'liso', 0x4f7a34);
  for (let i = 0; i < 4; i++)
    elipse(10.55 + i * 0.52, 1.88, 0.34, 0.16, 0.408 - (i % 2) * 0.003, hojas[i % 4], -1, 1, 4);
  hongo(11.2, 0.8, 1.1, 1.1, 0.39, 0x8b56b0);
  pano('frente', 11.1, 11.3, 0.8, 1.15, 0.37, 'liso', 0x6b4226);
  pitufo(12.05, 0.8, 0.7, 0.38, 0xf2f2ef);
  ventana('frente', 12.55, 12.95, 0.75, 2.1, 0.46, {vidrio: 0x4a565b, marco: NEGRO, grosor: 0.04});
  caja(12.95, 15.05, 0.75, 2.1, 0.42, 0.48, 'liso', 0xc3261f);
  aviso('frente', 13.0, 14.1, 1.72, 2.04, 0.4, 'COMBOS', {fondo: 0xc3261f, tinta: 0xffffff});
  rejilla(13.0, 15.0, 0.8, 1.7, 4, 2, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.4, 'liso', 0xe25a35);
    pano('frente', a0 + 0.05, a1 - 0.05, y0 + 0.05, y0 + 0.15, 0.39, 'liso', 0xffe9c8);
    elipse((a0 + a1) / 2, (y0 + y1) / 2 + 0.04, 0.12, 0.09, 0.39, 0xf0b04a, -1, 1, 4);
  }, {margenX: 0.04, margenY: 0.04});
  pano('frente', 14.2, 14.95, 1.76, 2.0, 0.4, 'liso', 0xf3d9b0);

  // terrace posts and rails
  const postes = [3.22, 4.9, 6.55, 8.2, 10.1, 11.7, 13.35, 15.03];
  for (const x of postes)
    caja(x - 0.045, x + 0.045, 0.1, 2.84, 0.48, 0.57, 'metal', NEGRO);
  caja(3.18, 8.2, 2.1, 2.16, 0.42, 0.52, 'metal', NEGRO);
  caja(10.1, 15.07, 2.1, 2.16, 0.42, 0.52, 'metal', NEGRO);
  caja(3.18, 15.07, 2.72, 2.82, 0.48, 0.57, 'metal', NEGRO);

  // ---------- sloped canopy ----------
  cuad([3.15, 2.75, -0.2], [15.1, 2.75, -0.2], [15.1, 3.35, 3.6], [3.15, 3.35, 3.6], 'liso', BLANCO);
  caja(3.15, 15.1, 2.62, 2.77, -0.26, -0.18, 'metal', 0x2a2b2d);
  for (let i = 0; i <= 8; i++) {
    const x = 3.18 + i * 1.48;
    cuad([x, 2.78, -0.2], [x + 0.06, 2.78, -0.2], [x + 0.06, 3.38, 3.6], [x, 3.38, 3.6], 'metal', 0x2a2b2d);
    cuad([x, 2.65, -0.2], [x, 2.78, -0.2], [x, 3.38, 3.6], [x, 3.25, 3.6], 'metal', 0x2a2b2d);
  }
  // V-shaped tension struts
  const tirante = (xa, xb) => {
    cuad([xa, 2.76, 0], [xa + 0.05, 2.76, 0], [xb + 0.05, 4.5, 3.4], [xb, 4.5, 3.4], 'metal', NEGRO);
    cuad([xa, 2.76, 0], [xa, 2.82, 0], [xb, 4.56, 3.4], [xb, 4.5, 3.4], 'metal', NEGRO);
  };
  for (const x of [5.0, 7.93, 10.87, 13.8]) {
    tirante(Math.max(3.3, x - 0.9), x);
    tirante(Math.min(14.9, x + 0.9), x);
  }

  // ---------- left side: white panel, wall joints ----------
  caja(3.15, 4.9, 3.05, 4.0, 3.6, 5.6, 'liso', 0xd3d5d4);
  for (let z = 6.5; z < 10.7; z += 1.4)
    caja(3.13, 3.15, 0, 3.4, z, z + 0.03, 'concreto', 0x8f8b82);
  caja(3.15, 4.4, 3.4, 3.5, 5.6, 10.8, 'concreto', 0x9a968c);
  ventana('izq', 3.75, 5.1, 0.6, 2.8, 4.4, {vidrio: VID, marco: NEGRO, nx: 2});
  // dark service gate on the recessed left wing
  caja(0.3, 2.95, 0, 2.7, 10.74, 10.8, 'metal', 0x2b2c2f);
  for (let i = 1; i < 5; i++)
    caja(0.3 + i * 0.53, 0.33 + i * 0.53, 0, 2.7, 10.715, 10.74, 'metal', 0x17181a);

  // ---------- right side ground floor ----------
  rejilla(4.0, 14.8, 0.7, 2.9, 5, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 14.5, {vidrio: VID, marco: NEGRO, nx: 2});
  }, {margenX: 0.2, margenY: 0});
  caja(14.5, 14.54, 0, 2.3, 18, 19.1, 'metal', 0x4a4c4f);

  // ---------- rear body openings ----------
  rejilla(8.6, 18.2, 1.5, 3.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 34.6, {vidrio: 0x3c474c, marco: 0x55585a, nx: 2});
  }, {margenX: 0.4, margenY: 0});
  rejilla(27.6, 34, 1.5, 3.1, 2, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 18.55, {vidrio: 0x3c474c, marco: 0x55585a, nx: 2});
  }, {margenX: 0.5, margenY: 0});
  ventana('fondo', 4.6, 7.0, 1.5, 2.9, 40.5, {vidrio: 0x3c474c, marco: 0x55585a, nx: 3});
  caja(1.4, 2.5, 0, 2.3, 40.5, 40.54, 'metal', 0x4a4c4f);
}
