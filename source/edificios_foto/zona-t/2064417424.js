export const medidas = { ancho: 26.2, fondo: 18.9, alto: 12.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e7e9, BL2 = 0xf2f3f4, GR = 0xa9adb1, NEG = 0x111216, NEGV = 0x15171c;
  const VERDE = 0x9dbdb3, PIEDRA = 0xa39f97, AZUL = 0x27334d, ROOF = 0x8b8c8b, MUROS = 0xd3d3d0;
  const F = 0.25;   // main facade plane
  const H = 9.4;    // parapet height
  const R = 8.9;    // roof slab height
  const M = 8.2;    // boundary between Lacoste and Le Collezioni

  // ---------- MASSING ----------
  // front layer, with the two entrances left open
  caja(0.25, 5.1, 0, R, F, 1.5, 'liso', BL);
  caja(5.1, 7.8, 2.75, R, F, 1.5, 'liso', BL);
  caja(7.8, M, 0, R, F, 1.5, 'liso', BL);
  caja(M, 15.5, 0, R, F, 1.5, 'liso', NEG);
  caja(15.5, 17.5, 2.9, R, F, 1.5, 'liso', NEG);
  caja(17.5, 26.1, 0, R, F, 1.5, 'liso', NEG);
  // main body
  caja(0.25, M, 0, R, 1.5, 10.4, 'liso', BL);
  caja(M, 25.9, 0, R, 1.5, 10.4, 'liso', MUROS);
  // rear wings around the courtyard
  caja(1.4, 4.55, 0, 8.6, 10.4, 18.55, 'concreto', MUROS);
  caja(16.7, 25.7, 0, 8.6, 10.4, 18.8, 'concreto', MUROS);
  // white volume set back on the roof
  caja(0.35, 25.8, R, 12.0, 5.2, 10.35, 'liso', 0xe2e3e4);
  caja(0.3, 25.85, 12.0, 12.2, 5.15, 10.38, 'metal', 0xc9cccf);
  for (let i = 1; i < 12; i++) pano('frente', 0.35 + i * 2.12, 0.38 + i * 2.12, 9, 12, 5.18, 'liso', GR);
  for (let j = 1; j < 3; j++) pano('frente', 0.35, 25.8, 9 + j, 9.03 + j, 5.18, 'liso', GR);

  // roofs and parapets
  techo(0.3, M, 0.6, 5.2, R + 0.02, 'concreto', ROOF);
  techo(M, 25.85, 0.6, 5.2, R + 0.02, 'concreto', ROOF);
  techo(1.5, 4.5, 10.5, 18.5, 8.63, 'concreto', ROOF);
  techo(16.8, 25.6, 10.5, 18.7, 8.63, 'concreto', ROOF);
  caja(0.25, M, R, H, F, 0.55, 'liso', BL);
  caja(M, 26.1, R, H, F, 0.55, 'liso', NEG);
  caja(0.25, 0.45, R, H, 0.55, 5.2, 'liso', BL);
  caja(25.7, 25.9, R, H, 0.55, 5.2, 'liso', MUROS);
  caja(M - 0.1, M + 0.1, R, 9.3, 0.55, 5.2, 'liso', BL);
  caja(1.4, 1.55, 8.6, 9.0, 10.4, 18.55, 'liso', MUROS);
  caja(4.4, 4.55, 8.6, 9.0, 10.4, 18.55, 'liso', MUROS);
  caja(1.55, 4.4, 8.6, 9.0, 18.4, 18.55, 'liso', MUROS);
  caja(16.7, 16.85, 8.6, 9.0, 10.4, 18.8, 'liso', MUROS);
  caja(25.55, 25.7, 8.6, 9.0, 10.4, 18.8, 'liso', MUROS);
  caja(16.85, 25.55, 8.6, 9.0, 18.65, 18.8, 'liso', MUROS);
  // rooftop equipment
  caja(19, 20.6, 8.6, 9.8, 13, 14.4, 'metal', 0xb4b7b9);
  caja(21.4, 23, 8.6, 9.8, 13, 14.4, 'metal', 0xb4b7b9);
  caja(2.3, 3.5, 8.6, 9.5, 14, 15.2, 'metal', 0xb4b7b9);

  // ---------- LACOSTE ----------
  caja(0.25, M, 9.1, H + 0.02, 0.02, F, 'liso', BL2);          // cornice
  caja(0.25, 0.95, 0, 9.1, 0.12, F, 'liso', 0xdcdee0);         // left pier
  caja(7.8, M, 0, 9.1, -0.08, F, 'liso', BL2);                 // right pier
  caja(4.7, 5.1, 0, 6.3, -0.05, F, 'liso', BL2);               // centre pier
  caja(0.95, 4.7, 6.1, 6.3, -0.05, F, 'liso', BL2);            // upper window head
  caja(0.95, 4.7, 2.85, 3.15, -0.05, F, 'liso', BL2);          // floor band
  caja(5.1, 7.8, 2.75, 3.1, -0.03, F, 'liso', BL2);
  caja(0.95, 4.7, 0, 0.22, -0.02, F, 'liso', BL2);
  // cladding joints
  for (let y = 6.75; y < 9; y += 0.55) caja(0.95, 7.8, y, y + 0.035, F - 0.015, F, 'liso', GR);
  for (let y = 3.55; y < 6.5; y += 0.55) caja(5.1, 7.8, y, y + 0.035, F - 0.015, F, 'liso', GR);
  // projecting trays: greenish glass and white
  const verdes = [[3.7, 7.8, 8.72, 9.08], [1.5, 7.3, 6.88, 7.2], [0.95, 4.9, 6.42, 6.66], [5.1, 6.85, 5.66, 6.05], [5.7, 7.8, 3.55, 4.2]];
  for (const b of verdes) {
    caja(b[0], b[1], b[2], b[3], -0.12, F, 'liso', VERDE);
    pano('frente', b[0] + 0.03, b[1] - 0.03, b[2] + 0.04, b[3] - 0.04, -0.135, 'vidrio', 0xa9c9bf);
    caja(b[0], b[1], b[3] - 0.03, b[3] + 0.02, -0.16, F, 'metal', 0x7f9c94);
  }
  const blancos = [[1.2, 3.5, 8.32, 8.86], [5.2, 7.8, 8.3, 8.64], [5.2, 7.8, 5.38, 5.63], [5.1, 7.3, 4.35, 5.05]];
  for (const b of blancos) caja(b[0], b[1], b[2], b[3], -0.02, F, 'liso', BL2);

  // crocodile made of flat pieces: normalised coordinates, facing right
  const croc = (ox, oy, w, h, z, c, roja) => {
    const q = (a, b, d, e, col, dz) => cuad(
      [ox + a[0] * w, oy + a[1] * h, z - dz], [ox + b[0] * w, oy + b[1] * h, z - dz],
      [ox + d[0] * w, oy + d[1] * h, z - dz], [ox + e[0] * w, oy + e[1] * h, z - dz], 'liso', col);
    q([0.0, 0.42], [0.14, 0.22], [0.2, 0.42], [0.08, 0.6], c, 0);
    q([0.0, 0.42], [0.08, 0.5], [0.16, 0.85], [0.05, 0.78], c, 0.002);
    q([0.05, 0.78], [0.14, 0.76], [0.44, 0.88], [0.36, 0.98], c, 0.004);
    q([0.12, 0.22], [0.42, 0.12], [0.46, 0.6], [0.16, 0.54], c, 0.006);
    q([0.4, 0.12], [0.68, 0.16], [0.7, 0.52], [0.44, 0.6], c, 0.008);
    q([0.64, 0.14], [0.97, 0.1], [1.0, 0.2], [0.68, 0.36], c, 0.01);
    q([0.66, 0.34], [0.74, 0.32], [1.0, 0.86], [0.9, 0.94], c, 0.012);
    q([0.7, 0.32], [0.97, 0.2], [0.93, 0.27], [0.77, 0.42], roja, 0.014);
    q([0.2, 0.0], [0.32, 0.0], [0.34, 0.25], [0.22, 0.25], c, 0.016);
    q([0.52, 0.0], [0.66, 0.0], [0.62, 0.25], [0.5, 0.25], c, 0.018);
  };
  aviso('frente', 1.65, 5.2, 7.46, 8.2, F - 0.05, 'LACOSTE', {fondo: BL, tinta: 0x2b2e33});
  croc(5.55, 7.38, 1.8, 0.82, F - 0.05, 0x1f6b50, 0xc0473f);

  // large upper display window
  ventana('frente', 0.95, 4.7, 3.15, 6.1, F - 0.02, {vidrio: 0xb7ccd0, marco: 0xd8dbdd, grosor: 0.08});
  croc(1.15, 4.15, 3.3, 1.4, F - 0.1, 0x20414c, 0xb5533f);
  aviso('frente', 1.75, 3.75, 3.4, 3.75, F - 0.1, 'LACOSTE  PLAY BIG', {fondo: 0xb7ccd0, tinta: 0x26343a});
  // ground display window
  ventana('frente', 0.95, 3.75, 0.22, 2.85, F - 0.02, {vidrio: 0x14663f, marco: 0xc9cdcf, grosor: 0.06});
  ventana('frente', 3.75, 4.7, 0.22, 2.85, F - 0.02, {vidrio: 0x7f9890, marco: 0xc9cdcf, grosor: 0.06});
  aviso('frente', 1.9, 3.0, 2.15, 2.5, F - 0.1, 'LACOSTE', {fondo: 0xe8efea, tinta: 0x14663f});
  croc(1.95, 1.65, 1.0, 0.42, F - 0.1, 0xe8efea, 0xe8efea);
  aviso('frente', 2.1, 2.8, 1.3, 1.57, F - 0.1, 'PARIS', {fondo: 0xe8efea, tinta: 0x14663f});
  // recessed entrance
  ventana('frente', 5.1, 5.75, 0, 2.75, 1.44, {vidrio: 0x55656a, marco: 0x9ea3a6});
  ventana('frente', 5.75, 7.05, 0, 2.75, 1.44, {vidrio: 0x2b3236, marco: 0x9ea3a6, nx: 2});
  ventana('frente', 7.05, 7.8, 0, 2.75, 1.44, {vidrio: 0x55656a, marco: 0x9ea3a6});
  aviso('frente', 7.2, 7.75, 2.82, 3.02, -0.05, '82-45', {fondo: 0x202226, tinta: 0xffffff});

  // ---------- LE COLLEZIONI: black glazed skin ----------
  const juntas = [M, 10.4, 12.6, 15.0, 17.4, 19.6, 21.7];
  for (let i = 0; i < juntas.length - 1; i++) {
    pano('frente', juntas[i] + 0.015, juntas[i + 1] - 0.015, 6.1, 8.55, F - 0.02, 'vidrio', NEGV);
    pano('frente', juntas[i] + 0.015, juntas[i + 1] - 0.015, 8.58, 9.33, F - 0.02, 'vidrio', 0x20242b);
    if (i > 0) caja(juntas[i] - 0.015, juntas[i] + 0.015, 6.1, 9.33, F - 0.03, F, 'metal', 0x34373d);
  }
  pano('frente', M, 12.6, 3.1, 6.08, F - 0.02, 'vidrio', NEGV);
  pano('frente', 12.1, 12.6, 0, 3.1, F - 0.02, 'vidrio', NEGV);
  caja(M, 26.1, 9.33, H + 0.03, F - 0.06, 0.56, 'metal', 0x3a3d42);
  // glass band above the diamond panel, with blue fins
  for (let i = 0; i < 4; i++) {
    const a = 21.7 + i * 1.1;
    pano('frente', a + 0.01, a + 1.09, 8.5, 9.33, F - 0.02, 'vidrio', 0x3a424c);
    caja(a + 0.3, a + 0.46, 8.5, 9.33, F - 0.05, F, 'liso', 0x4c6685);
  }
  // black return on the right side
  pano('der', F, 1.5, 0, 9.33, 26.115, 'vidrio', NEGV);

  // white framed display window
  caja(M, 12.1, 2.75, 3.1, -0.08, F, 'liso', BL2);
  caja(M, 12.1, 0, 0.25, -0.08, F, 'liso', BL2);
  caja(11.75, 12.1, 0.25, 2.75, -0.08, F, 'liso', BL2);
  ventana('frente', M, 11.75, 0.25, 2.75, F - 0.02, {vidrio: 0x76868a, marco: 0xb8bcbf, grosor: 0.05, nx: 3});

  // framed SALE billboard
  caja(8.7, 12.45, 3.65, 6.0, 0.02, F, 'metal', 0x6c6961);
  pano('frente', 8.86, 12.29, 3.81, 5.84, 0.005, 'liso', 0x17191d);
  pano('frente', 8.92, 10.6, 3.87, 5.78, -0.005, 'liso', 0x7d8583);
  pano('frente', 8.92, 10.6, 3.87, 4.55, -0.012, 'liso', 0x4d5148);
  cuad([9.15, 3.87, -0.02], [10.3, 3.87, -0.02], [10.05, 5.05, -0.02], [9.45, 5.05, -0.02], 'liso', 0x23262b);
  pano('frente', 9.6, 9.9, 5.05, 5.5, -0.02, 'liso', 0xb28d78);
  pano('frente', 9.58, 9.92, 5.42, 5.58, -0.027, 'liso', 0x2d2420);
  aviso('frente', 10.75, 12.15, 4.98, 5.55, -0.01, 'SALE', {fondo: 0x17191d, tinta: 0xffffff});
  aviso('frente', 10.85, 12.05, 4.72, 4.92, -0.01, 'THE LUXURY SALE', {fondo: 0x17191d, tinta: 0xe0e0e0});
  aviso('frente', 10.75, 12.15, 4.32, 4.62, -0.01, 'UP TO 50% OFF', {fondo: 0xb3262d, tinta: 0xffffff});

  // main sign
  aviso('frente', 15.75, 17.05, 7.72, 8.42, F - 0.06, 'LE', {fondo: NEGV, tinta: 0xf0eee8});
  aviso('frente', 13.4, 19.4, 6.85, 7.68, F - 0.06, 'COLLEZIONI', {fondo: NEGV, tinta: 0xf0eee8});

  // double-height glazed front: three bays between mirrored black columns
  const V = 0x9fb0b0, MA = 0xb9bdbd;
  const bahias = [[12.6, 14.7, 1], [15.5, 17.5, 1], [18.3, 21.5, 2]];
  bahias.forEach((b, i) => {
    ventana('frente', b[0], b[1], 3.3, 6.1, F - 0.02, {vidrio: V, marco: MA, nx: b[2]});
    const c = (b[0] + b[1]) / 2;
    aviso('frente', c - 0.65, c + 0.65, 4.45, 4.88, F - 0.1, 'BOGGI', {fondo: V, tinta: 0x1c1f22});
    aviso('frente', c - 0.4, c + 0.4, 4.22, 4.38, F - 0.1, 'MILANO', {fondo: V, tinta: 0x3a3f42});
    caja(b[0], b[1], 2.9, 3.3, F - 0.06, F, 'metal', 0xa7adad);
    if (i !== 1) {
      caja(b[0], b[1], 0, 0.18, F - 0.05, F, 'metal', 0x8e9292);
      ventana('frente', b[0], b[1], 0.18, 2.9, F - 0.02, {vidrio: 0x66757a, marco: MA, nx: b[2]});
    }
  });
  caja(14.7, 15.5, 0, 6.1, 0.0, F, 'liso', NEG);
  pano('frente', 14.74, 15.46, 0.05, 6.05, -0.012, 'vidrio', 0x2a2725);
  caja(17.5, 18.3, 0, 6.1, 0.0, F, 'liso', NEG);
  pano('frente', 17.54, 18.26, 0.05, 6.05, -0.012, 'vidrio', 0x2a2725);
  caja(12.6, 21.5, 6.05, 6.15, -0.04, F, 'metal', 0x9a9d9d);
  caja(21.5, 21.72, 0, 6.15, -0.02, F, 'liso', NEG);
  aviso('frente', 20.1, 21.0, 1.4, 1.85, F - 0.1, 'SALE', {fondo: 0x66757a, tinta: 0xffffff});
  // recessed door
  ventana('frente', 15.5, 17.5, 0, 2.9, 1.44, {vidrio: 0x3c474b, marco: MA, nx: 2});

  // ---------- diamond panel and small shop below ----------
  const px = 21.72, py = 3.7, W = 4.4, HP = 4.8, pz = -0.15;
  caja(px, px + W, py, py + HP, pz, F, 'liso', PIEDRA);
  const m = 1.6 / 1.1, g = 0.03;
  for (let k = -3; k <= 3; k++) {
    const v0 = Math.max(0, -k * 1.1 * m), v1 = Math.min(HP, (W - k * 1.1) * m);
    if (v1 - v0 < 0.05) continue;
    const u0 = k * 1.1 + v0 / m, u1 = k * 1.1 + v1 / m;
    const linea = (a, b, z) => cuad(
      [px + Math.max(0, a - g), py + v0, z], [px + Math.min(W, a + g), py + v0, z],
      [px + Math.min(W, b + g), py + v1, z], [px + Math.max(0, b - g), py + v1, z], 'liso', AZUL);
    linea(u0, u1, pz - 0.012);
    linea(W - u0, W - u1, pz - 0.018);
  }
  caja(px, px + W, py + HP - 0.05, py + HP, pz - 0.03, F, 'metal', AZUL);
  caja(px, px + W, py, py + 0.06, pz - 0.03, F, 'metal', AZUL);
  caja(px, px + 0.05, py, py + HP, pz - 0.03, F, 'metal', AZUL);
  caja(px + W - 0.05, px + W, py, py + HP, pz - 0.03, F, 'metal', AZUL);
  // shop sign and glazing
  caja(px, px + W, 2.75, 3.7, -0.1, F, 'liso', 0x18233a);
  aviso('frente', 22.7, 25.1, 2.9, 3.55, -0.12, 'LF', {fondo: 0x18233a, tinta: 0xf2f2f2});
  caja(px, 21.95, 0, 2.75, -0.05, F, 'liso', 0x18233a);
  caja(25.9, px + W, 0, 2.75, -0.05, F, 'liso', 0x18233a);
  ventana('frente', 21.95, 23.2, 0.15, 2.75, F - 0.02, {vidrio: 0x5d6c74, marco: 0x1d2433});
  ventana('frente', 23.2, 24.7, 0, 2.75, F - 0.02, {vidrio: 0x39444b, marco: 0x1d2433, nx: 2});
  ventana('frente', 24.7, 25.9, 0.15, 2.75, F - 0.02, {vidrio: 0x5d6c74, marco: 0x1d2433});

  // ---------- SIDES AND BACK (inferred) ----------
  for (const y of [3.05, 6.1]) {
    pano('izq', 0.4, 10.3, y, y + 0.05, 0.235, 'liso', GR);
    pano('der', 1.6, 10.3, y, y + 0.05, 25.915, 'liso', GR);
    pano('der', 10.5, 18.7, y, y + 0.05, 25.715, 'liso', GR);
  }
  const VT = {vidrio: 0x66747b, marco: 0x8b8f92, nx: 2};
  rejilla(17.2, 25.2, 3.1, 8.5, 3, 2, (a, b, c, d) => ventana('fondo', a, b, c, d, 18.8, VT), {margenX: 0.5, margenY: 0.65});
  rejilla(1.6, 4.4, 3.1, 8.5, 1, 2, (a, b, c, d) => ventana('fondo', a, b, c, d, 18.55, VT), {margenX: 0.6, margenY: 0.65});
  rejilla(5, 16.4, 3.1, 8.5, 4, 2, (a, b, c, d) => ventana('fondo', a, b, c, d, 10.4, VT), {margenX: 0.5, margenY: 0.65});
  pano('fondo', 18, 20.6, 0, 2.7, 18.82, 'metal', 0x777c80);
  pano('fondo', 22.4, 23.4, 0, 2.2, 18.82, 'metal', 0x5e6367);
  pano('fondo', 2.4, 3.4, 0, 2.2, 18.57, 'metal', 0x5e6367);
  pano('fondo', 9.8, 11.4, 0, 2.3, 10.42, 'metal', 0x5e6367);
}
