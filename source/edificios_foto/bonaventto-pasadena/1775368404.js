export const medidas = { ancho: 15.0, fondo: 24.7, alto: 8.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e2, BLANCO2 = 0xd3d4d4, OCRE = 0xc8921c, OCRE2 = 0xb27f17, TEAL = 0x147580, TEAL2 = 0x0e5a64;
  const NEGRO = 0x1d1e21, GRIS = 0x8d9092, METAL = 0xb9bdc0, VID = 0x67757c, VERDE = 0x8fc31f, TEJA = 0x6b4a3e;
  const XL = 0.1, XM = 9.3, XR = 14.82;

  // vertical faceted cylinder
  function cil(cx, cz, r0, r1, y0, y1, mat, col, n){
    const P = (r, y, i) => {
      const a = i / n * Math.PI * 2;
      return [cx + r * Math.cos(a), y, cz + r * Math.sin(a)];
    };
    for (let i = 0; i < n; i++) cuad(P(r0, y0, i), P(r0, y0, i + 1), P(r1, y1, i + 1), P(r1, y1, i), mat, col);
    for (let i = 0; i < n; i += 2) cuad([cx, y1, cz], P(r1, y1, i), P(r1, y1, i + 1), P(r1, y1, i + 2), mat, col);
  }
  // round sign on the front
  function disco(cx, cy, r, z, zb, col){
    const n = 20;
    const P = (i, zz) => {
      const a = i / n * Math.PI * 2;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a), zz];
    };
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], P(i, z), P(i + 1, z), P(i + 2, z), 'liso', col);
    for (let i = 0; i < n; i++) cuad(P(i, z), P(i + 1, z), P(i + 1, zb), P(i, zb), 'liso', 0xb8bcbc);
  }
  // line painted on the mural
  function trazo(x0, y0, x1, y1, z, w, col){
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const ux = -dy / l * w / 2, uy = dx / l * w / 2;
    cuad([x0 + ux, y0 + uy, z], [x1 + ux, y1 + uy, z], [x1 - ux, y1 - uy, z], [x0 - ux, y0 - uy, z], 'liso', col);
  }

  // ===== FRONT WHITE BUILDING =====
  caja(XL, 5.2, 0, 2.9, 0.9, 8.45, 'concreto', BLANCO2);
  caja(5.2, XM, 0, 2.9, 2.3, 8.45, 'liso', NEGRO);
  caja(XL, XM, 2.9, 6.4, 0.4, 8.45, 'concreto', BLANCO);
  caja(XL, XM, 5.98, 6.5, 0.1, 0.5, 'concreto', BLANCO);
  caja(XL, XM, 6.5, 6.55, 0.08, 0.55, 'liso', 0xb9bab9);
  techo(XL, XM, 0.5, 8.45, 6.42, 'concreto', 0x8f8f8c);
  // tiled roof behind the parapet
  inclinado(0.3, 6.6, 6.42, 0.9, 7.1, 4.8, 'ladrillo', TEJA);
  inclinado(0.3, 6.6, 7.1, 4.8, 6.42, 8.4, 'ladrillo', TEJA);
  for (const x of [0.3, 6.6]) cuad([x, 6.41, 0.9], [x, 6.41, 8.4], [x, 7.1, 4.8], [x, 6.76, 2.85], 'concreto', BLANCO2);
  for (let i = 0; i <= 21; i++) {
    const x = 0.32 + i * 0.29;
    inclinado(x, x + 0.09, 6.46, 0.9, 7.14, 4.8, 'liso', 0x4e352c);
  }

  // upper windows
  const mv = {vidrio: VID, marco: 0xc9cbca, grosor: 0.06};
  ventana('frente', 4.8, 8.65, 4.4, 5.8, 0.4, {...mv, nx: 1, ny: 1});
  caja(7.2, 7.27, 4.4, 5.8, 0.33, 0.42, 'metal', 0xc9cbca);
  caja(4.7, 8.75, 4.3, 4.4, 0.27, 0.42, 'concreto', BLANCO2);
  ventana('frente', 2.3, 4.0, 4.3, 5.75, 0.4, mv);
  caja(3.4, 3.46, 4.3, 5.75, 0.33, 0.42, 'metal', 0xc9cbca);
  caja(2.2, 4.1, 4.2, 4.3, 0.27, 0.42, 'concreto', BLANCO2);
  ventana('frente', 1.25, 1.65, 4.3, 5.7, 0.4, mv);
  ventana('frente', 0.4, 0.85, 4.3, 5.7, 0.4, mv);

  // white ground floor: small window, door, grille
  ventana('frente', 0.3, 1.2, 1.55, 2.35, 0.9, {vidrio: 0x4c565b, marco: 0x77797a, nx: 2, ny: 2});
  caja(0.22, 1.28, 1.47, 1.55, 0.78, 0.92, 'concreto', BLANCO2);
  caja(1.5, 2.3, 0, 2.4, 0.84, 0.92, 'metal', 0xd9dad8);
  for (let i = 0; i < 6; i++) caja(1.56 + i * 0.13, 1.59 + i * 0.13, 0.1, 2.3, 0.81, 0.85, 'metal', 0xb4b6b5);
  ventana('frente', 2.7, 5.05, 0.05, 2.45, 0.9, {vidrio: 0x59656a, marco: 0xe6e6e4, nx: 2, ny: 1});
  for (let i = 1; i < 16; i++) caja(2.7 + i * 0.147, 2.72 + i * 0.147, 0.1, 2.4, 0.8, 0.83, 'metal', 0xe6e6e4);
  for (const y of [0.1, 0.65, 1.2, 1.75, 2.36]) caja(2.7, 5.05, y, y + 0.04, 0.79, 0.9, 'metal', 0xe6e6e4);
  aviso('frente', 3.2, 3.75, 1.5, 1.95, 0.77, 'SE ARRIENDA', {fondo: 0xf0f0ec, tinta: 0xc02a20});

  // ===== LA AREPA =====
  caja(5.2, 5.6, 0, 2.9, 0.75, 2.35, 'liso', NEGRO);
  caja(8.9, XM, 0, 2.9, 0.75, 2.35, 'liso', NEGRO);
  caja(5.6, 8.9, 2.45, 2.9, 0.75, 2.35, 'liso', NEGRO);
  pano('frente', 5.6, 8.9, 0.02, 2.45, 2.27, 'liso', 0x2c2b2b);
  caja(5.9, 7.2, 1.3, 1.36, 2.0, 2.3, 'metal', GRIS);
  caja(6.3, 8.9, 0, 0.95, 0.7, 1.4, 'metal', 0x8b8f91);
  caja(6.3, 8.9, 0.95, 1.0, 0.62, 1.45, 'metal', 0xc3c7c8);
  pano('frente', 6.4, 8.8, 1.0, 1.35, 0.72, 'vidrio', 0x7f8d92);
  caja(6.3, 6.36, 1.0, 2.45, 0.72, 0.8, 'metal', METAL);
  caja(8.84, 8.9, 1.0, 2.45, 0.72, 0.8, 'metal', METAL);
  caja(5.9, 8.9, 1.95, 2.45, 0.7, 1.5, 'metal', 0xb4b5b2);
  aviso('frente', 6.7, 8.1, 0.2, 0.65, 0.67, 'La Arepa', {fondo: 0x1d1e21, tinta: 0x9ed62b});
  caja(4.4, 9.05, 3.0, 4.25, 0.22, 0.42, 'liso', NEGRO);
  aviso('frente', 4.75, 8.75, 3.5, 4.18, 0.2, 'La Arepa', {fondo: 0x1d1e21, tinta: 0xa6dc3c});
  aviso('frente', 4.9, 7.3, 3.2, 3.48, 0.2, 'chorizos & Bebidas', {fondo: 0x1d1e21, tinta: 0xf2f2f2});
  // green awning
  cuad([3.7, 3.1, 0.38], [9.0, 3.1, 0.38], [9.0, 2.68, -0.75], [3.7, 2.68, -0.75], 'liso', VERDE);
  pano('frente', 3.7, 9.0, 2.42, 2.68, -0.75, 'liso', 0x7fb01a);
  for (const x of [3.7, 9.0]) cuad([x, 3.1, 0.38], [x, 2.68, -0.75], [x, 2.42, -0.75], [x, 2.62, 0.38], 'liso', 0x76a517);
  aviso('frente', 5.4, 6.9, 2.45, 2.65, -0.77, 'La Arepa', {fondo: 0x7fb01a, tinta: 0xffffff});

  // ===== VECCHIA: MASSING =====
  caja(XM, 14.7, 0, 2.9, 2.3, 6.5, 'liso', BLANCO);
  caja(XM, XR, 2.9, 4.2, 0.4, 6.5, 'liso', TEAL);
  caja(XM, XR, 4.2, 6.4, 0.4, 6.5, 'concreto', OCRE);
  caja(XM, 10.25, 0, 6.4, 6.5, 8.45, 'concreto', BLANCO2);
  // projecting ochre parapet with sloped underside
  caja(XM, 14.66, 6.05, 6.6, 0.1, 0.55, 'concreto', OCRE);
  cuad([XM, 6.05, 0.1], [14.66, 6.05, 0.1], [14.66, 5.88, 0.4], [XM, 5.88, 0.4], 'concreto', OCRE2);
  caja(XM, 14.66, 6.6, 6.64, 0.08, 0.58, 'liso', 0x8a6414);
  techo(XM, XR, 0.5, 6.5, 6.43, 'concreto', 0x858582);
  techo(XM, 10.25, 6.5, 8.45, 6.43, 'concreto', 0x858582);
  // white side wall, rising above the roof and past the facade
  caja(14.64, XR, 2.85, 7.05, 0.1, 6.55, 'liso', BLANCO);
  caja(14.6, 14.86, 7.05, 7.11, 0.08, 6.57, 'metal', 0x9fa3a5);
  caja(10.25, 14.64, 6.4, 6.85, 6.35, 6.5, 'liso', BLANCO);

  // blind ochre window: moulding and sill
  caja(11.35, 11.45, 4.45, 5.88, 0.32, 0.42, 'concreto', OCRE2);
  caja(13.3, 13.4, 4.45, 5.88, 0.32, 0.42, 'concreto', OCRE2);
  caja(11.35, 13.4, 5.78, 5.88, 0.32, 0.42, 'concreto', OCRE2);
  caja(11.2, 13.55, 4.35, 4.45, 0.24, 0.42, 'concreto', OCRE2);
  pano('frente', 11.45, 13.3, 4.45, 5.78, 0.385, 'concreto', 0xbd8919);
  caja(12.95, 13.0, 4.45, 5.78, 0.35, 0.4, 'concreto', OCRE2);

  // ground floor of Vecchia
  caja(XM, 9.6, 0, 2.9, 0.8, 2.35, 'liso', TEAL);
  caja(9.6, 12.2, 2.58, 2.9, 0.85, 2.35, 'liso', TEAL2);
  caja(12.2, 14.7, 0, 2.6, 0.9, 2.35, 'liso', 0xe9e2c8);
  caja(12.2, 14.78, 2.6, 2.9, 0.7, 2.35, 'liso', TEAL);
  caja(9.6, 12.2, 2.05, 2.6, 0.98, 1.1, 'metal', 0xc9cac6);
  for (let i = 0; i < 6; i++) caja(9.6, 12.2, 2.07 + i * 0.09, 2.09 + i * 0.09, 0.95, 0.99, 'metal', 0x9da09e);
  pano('frente', 9.6, 12.2, 0.02, 2.05, 2.27, 'liso', 0x1b2427);
  ventana('frente', 9.8, 12.0, 0.1, 2.0, 2.27, {vidrio: 0x26343a, marco: TEAL2, nx: 3, ny: 1});
  aviso('frente', 10.3, 11.7, 2.64, 2.82, 0.83, 'CRA 11A No 104-28', {fondo: 0x5b2c1c, tinta: 0xe8b98a});
  // tables and chairs at the open threshold
  for (const x of [10.55, 11.75]) {
    caja(x - 0.3, x + 0.3, 0.7, 0.75, 1.45, 2.05, 'liso', 0x9b6237);
    caja(x - 0.05, x + 0.05, 0, 0.7, 1.7, 1.8, 'liso', 0x5a3a24);
  }
  for (const x of [9.95, 11.15]) {
    caja(x - 0.18, x + 0.18, 0.42, 0.46, 1.4, 1.76, 'liso', 0xe8e4d6);
    for (const dx of [-0.17, 0.13]) for (const z of [1.41, 1.71]) caja(x + dx, x + dx + 0.04, 0, z > 1.5 ? 0.9 : 0.42, z, z + 0.04, 'liso', 0xe8e4d6);
    caja(x - 0.18, x + 0.18, 0.82, 0.92, 1.71, 1.75, 'liso', 0xe8e4d6);
  }

  // curved teal awning
  const perfil = [[3.4, 0.38], [3.36, -0.1], [3.24, -0.45], [3.02, -0.65], [2.84, -0.68]];
  for (let i = 0; i < 4; i++) {
    const a = perfil[i], b = perfil[i + 1];
    cuad([9.45, a[0], a[1]], [12.75, a[0], a[1]], [12.75, b[0], b[1]], [9.45, b[0], b[1]], 'liso', i < 2 ? 0x1c7f88 : TEAL2);
  }
  for (const x of [9.47, 12.7]) {
    caja(x, x + 0.03, 2.95, 2.98, -0.66, 0.42, 'metal', TEAL2);
  }

  // round Vecchia sign
  disco(13.65, 3.62, 0.46, 0.3, 0.41, 0xf3f3ee);
  aviso('frente', 13.29, 14.01, 3.5, 3.76, 0.28, 'Vecchia', {fondo: 0xf3f3ee, tinta: 0x1f4a50});
  aviso('frente', 13.36, 13.94, 3.36, 3.46, 0.28, 'Pastas Artesanales', {fondo: 0xf3f3ee, tinta: 0x555555});
  trazo(13.5, 3.84, 13.82, 3.93, 0.28, 0.03, 0xd9a93a);

  // mural: colour patches and black line drawing
  const z1 = 0.88, z2 = 0.86, z3 = 0.84, LN = 0x2a2a28;
  const manchas = [
    [12.25, 12.75, 0.15, 1.25, 0xe5c23c], [13.0, 14.0, 1.7, 2.15, 0x55aab0], [13.95, 14.65, 1.15, 1.9, 0xe7b733],
    [12.8, 13.35, 0.9, 1.6, 0xe9cf62], [13.35, 13.95, 0.95, 1.55, 0x8ec1bd], [13.0, 14.0, 0.1, 0.6, 0xe3d28a],
    [14.05, 14.65, 0.2, 0.85, 0x9fc06a], [14.2, 14.6, 2.0, 2.45, 0xe8c247]
  ];
  for (const m of manchas) pano('frente', m[0], m[1], m[2], m[3], z1, 'liso', m[4]);
  const casas = [[12.3, 12.7, 0.2, 1.35], [12.8, 13.3, 0.7, 1.75], [13.1, 13.95, 1.6, 2.1], [13.4, 13.9, 0.85, 1.5], [14.0, 14.6, 1.0, 1.85], [14.05, 14.6, 0.2, 0.8]];
  for (const c of casas) {
    trazo(c[0], c[2], c[0], c[3], z2, 0.025, LN);
    trazo(c[1], c[2], c[1], c[3], z2, 0.025, LN);
    trazo(c[0], c[2], c[1], c[2], z2, 0.025, LN);
    trazo(c[0] - 0.04, c[3], c[1] + 0.04, c[3], z2, 0.03, LN);
    const m = (c[0] + c[1]) / 2;
    trazo(c[0], c[3], m, c[3] + 0.17, z2, 0.025, LN);
    trazo(m, c[3] + 0.17, c[1], c[3], z2, 0.025, LN);
    rejilla(c[0] + 0.03, c[1] - 0.03, c[2] + 0.05, c[3] - 0.05, 3, 3, (a0, a1, y0, y1) => {
      pano('frente', a0, a1, y0, y1, z2, 'liso', 0x4b4a43);
    }, {margenX: 0.04, margenY: 0.05});
  }
  // arch and stairs of the mural
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI, b = (i + 1) / 8 * Math.PI;
    for (const r of [0.28, 0.4]) trazo(13.5 + r * Math.cos(a), 0.3 + r * Math.sin(a), 13.5 + r * Math.cos(b), 0.3 + r * Math.sin(b), z3, 0.025, LN);
  }
  for (let i = 0; i < 5; i++) trazo(12.8, 0.08 + i * 0.09, 14.0, 0.08 + i * 0.09, z3, 0.018, LN);
  trazo(12.3, 1.45, 13.1, 2.3, z3, 0.02, LN);
  trazo(13.1, 2.3, 14.0, 2.2, z3, 0.02, LN);
  trazo(14.0, 2.2, 14.6, 2.45, z3, 0.02, LN);
  // blackboard and lanterns
  caja(12.24, 12.84, 1.42, 2.5, 0.78, 0.92, 'liso', 0x6d4728);
  aviso('frente', 12.29, 12.79, 1.47, 2.45, 0.76, 'MENU Pastas', {fondo: 0x20262a, tinta: 0xe9e9e2});
  for (const x of [12.45, 13.9]) {
    caja(x - 0.02, x + 0.02, 2.62, 2.8, 0.5, 0.72, 'metal', NEGRO);
    caja(x - 0.08, x + 0.08, 2.4, 2.62, 0.48, 0.64, 'vidrio', 0xd8cfa8);
    caja(x - 0.1, x + 0.1, 2.6, 2.65, 0.46, 0.66, 'metal', NEGRO);
  }

  // ===== DUCTS =====
  // square duct between both facades
  caja(9.1, 9.5, 2.75, 5.35, 0.0, 0.42, 'metal', METAL);
  for (const y of [3.5, 4.4, 5.3]) caja(9.07, 9.53, y, y + 0.05, -0.03, 0.42, 'metal', 0x989ca0);
  const b0 = [[9.1, 5.35, 0], [9.5, 5.35, 0], [9.5, 5.35, 0.4], [9.1, 5.35, 0.4]];
  const b1 = [[8.95, 5.95, -0.32], [9.35, 5.95, -0.32], [9.35, 5.95, 0.1], [8.95, 5.95, 0.1]];
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    cuad(b0[i], b0[j], b1[j], b1[i], 'metal', 0xa9adb0);
  }
  caja(8.95, 9.35, 5.95, 7.35, -0.32, 0.1, 'metal', METAL);
  caja(8.92, 9.38, 6.6, 6.65, -0.35, 0.12, 'metal', 0x989ca0);
  cil(9.15, -0.11, 0.21, 0.21, 7.33, 7.78, 'metal', METAL, 12);
  cil(9.15, -0.11, 0.22, 0.38, 7.72, 7.9, 'metal', 0xa9adaf, 12);
  cil(9.15, -0.11, 0.38, 0.36, 7.9, 7.96, 'metal', 0xc9cbca, 12);
  // round flue leaving the ochre wall
  const N = 12;
  const an = (k, i) => {
    const t = i / N * Math.PI * 2, c = 0.19 * Math.cos(t), s = 0.19 * Math.sin(t);
    if (k === 0) return [12.45 + c, 5.42 + s, 0.4];
    if (k === 1) return [12.45 + c, 5.47 + s * 0.8, 0.12 + s * 0.45];
    return [12.45 + c, 5.8, -0.1 + s];
  };
  for (let k = 0; k < 2; k++) for (let i = 0; i < N; i++) cuad(an(k, i), an(k, i + 1), an(k + 1, i + 1), an(k + 1, i), 'metal', k ? 0xaeb2b4 : 0x9a8a62);
  cil(12.45, -0.1, 0.19, 0.19, 5.8, 7.25, 'metal', METAL, N);
  for (const y of [6.2, 6.75]) cil(12.45, -0.1, 0.205, 0.205, y, y + 0.05, 'metal', 0x92979a, N);
  cil(12.45, -0.1, 0.27, 0.27, 7.22, 7.32, 'metal', 0x55595c, N);

  // roof tanks and antenna
  for (const t of [[11.1, 2.6], [13.1, 2.9]]) {
    caja(t[0] - 0.65, t[0] + 0.65, 6.4, 6.55, t[1] - 0.65, t[1] + 0.65, 'concreto', GRIS);
    cil(t[0], t[1], 0.5, 0.62, 6.55, 7.45, 'liso', 0x222325, 14);
    cil(t[0], t[1], 0.66, 0.6, 7.45, 7.55, 'liso', 0x2d2e30, 14);
  }
  caja(10.18, 10.22, 6.4, 7.9, 1.8, 1.84, 'metal', 0x6b6e70);
  caja(9.85, 10.55, 7.7, 7.73, 1.8, 1.83, 'metal', 0x6b6e70);
  for (let i = 0; i < 5; i++) caja(9.9 + i * 0.14, 9.92 + i * 0.14, 7.7, 7.73, 1.6, 2.04, 'metal', 0x6b6e70);

  // ===== RIGHT SIDE WALL (parking) =====
  ventana('der', 3.6, 6.2, 4.2, 5.8, XR, {vidrio: 0x3f4a50, marco: 0xe8e8e6, nx: 1, ny: 1, saliente: 0.05});
  aviso('der', 3.95, 5.8, 4.25, 5.75, 14.88, 'Vecchia Pastas Artesanales', {fondo: 0x17191d, tinta: 0xf4f4f0});
  aviso('der', 0.45, 0.95, 3.2, 3.55, 14.84, 'CARRERA 11A 104-28', {fondo: 0x1f5a43, tinta: 0xffffff});
  pano('der', 0.95, 6.5, 0.0, 0.32, 14.72, 'liso', 0x25272a);
  caja(14.68, 14.8, 2.6, 2.86, 0.7, 1.7, 'liso', TEAL);
  aviso('der', 1.8, 4.2, 1.95, 2.7, 14.74, 'Parqueadero Público', {fondo: 0x202124, tinta: 0xf0ead0});
  aviso('der', 2.3, 2.9, 1.6, 1.82, 14.74, 'PARQUEADERO', {fondo: 0x2448a0, tinta: 0xffffff});
  aviso('der', 4.7, 5.8, 1.3, 1.75, 14.74, 'TARIFAS', {fondo: 0xe8d43a, tinta: 0x222222});
  for (const z of [3.2, 5.6]) caja(14.69, 14.77, 0, 2.86, z, z + 0.09, 'metal', 0xd9a321);
  caja(14.8, 14.85, 3.6, 6.7, 0.25, 0.29, 'metal', 0x55585a);

  // ===== LINK AND REAR VOLUME =====
  caja(XL, 5.1, 0, 6.0, 8.4, 10.6, 'concreto', BLANCO2);
  techo(XL, 5.1, 8.45, 10.6, 6.02, 'concreto', 0x858582);
  ventana('der', 8.9, 10.0, 3.8, 5.2, 5.1, {vidrio: VID, marco: 0xc9cbca, nx: 2});
  const ZB = 24.35, ZR = 16;
  caja(XL, XR, 0, 6.0, 10.55, ZB, 'concreto', BLANCO2);
  caja(11.1, XR, 0, 6.0, 7.6, 10.6, 'concreto', 0x34363a);
  const yT = z => z <= ZR ? 6.1 + (z - 7.6) / (ZR - 7.6) * 0.9 : 7.0 - (z - ZR) / (ZB - ZR) * 0.9;
  inclinado(XL, 11.1, yT(10.55), 10.55, 7.0, ZR, 'metal', 0x77797a);
  inclinado(11.1, XR, 6.1, 7.6, 7.0, ZR, 'metal', 0x77797a);
  inclinado(XL, XR, 7.0, ZR, 6.1, ZB, 'metal', 0x77797a);
  pano('frente', XL, 11.1, 5.98, yT(10.55), 10.55, 'concreto', BLANCO2);
  pano('frente', 11.1, XR, 5.98, 6.1, 7.6, 'concreto', 0x34363a);
  pano('fondo', XL, XR, 5.98, 6.1, ZB, 'concreto', BLANCO2);
  cuad([XL, 5.98, 10.55], [XL, 5.98, ZR], [XL, 7.0, ZR], [XL, yT(10.55), 10.55], 'concreto', BLANCO2);
  cuad([XL, 5.98, ZR], [XL, 5.98, ZB], [XL, 6.1, ZB], [XL, 7.0, ZR], 'concreto', BLANCO2);
  cuad([11.1, 5.98, 7.6], [11.1, 5.98, 10.55], [11.1, yT(10.55), 10.55], [11.1, 6.1, 7.6], 'concreto', 0x34363a);
  // black gabled wall towards the parking lot
  cuad([14.84, 0, 7.6], [14.84, 0, ZR], [14.84, 7.0, ZR], [14.84, 6.1, 7.6], 'liso', NEGRO);
  cuad([14.84, 0, ZR], [14.84, 0, ZB], [14.84, 6.1, ZB], [14.84, 7.0, ZR], 'liso', NEGRO);
  for (let i = 0; i <= 41; i++) {
    const z = 7.65 + i * 0.4;
    caja(14.82, 14.87, 0, yT(z) - 0.02, z, z + 0.05, 'liso', 0x2a2b2f);
  }
  aviso('der', 15.4, 16.2, 2.9, 3.2, 14.88, 'PARQUEADERO', {fondo: 0x2c8a4b, tinta: 0xffffff});
  // tanks on the rear roof
  caja(8.6, 11.8, 6.4, 7.05, 17.3, 18.9, 'ladrillo', 0x8a5a44);
  for (const x of [9.45, 10.95]) cil(x, 18.1, 0.5, 0.6, 7.05, 7.85, 'liso', 0x232426, 12);

  // courtyard and back facade
  ventana('frente', 6.0, 7.6, 3.8, 5.2, 10.55, {vidrio: VID, marco: 0xc9cbca, nx: 2});
  ventana('frente', 8.6, 10.2, 3.8, 5.2, 10.55, {vidrio: VID, marco: 0xc9cbca, nx: 2});
  ventana('fondo', 6.2, 7.8, 3.8, 5.2, 8.45, {vidrio: VID, marco: 0xc9cbca, nx: 2});
  rejilla(0.8, 14.2, 3.8, 5.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: 0xc9cbca, nx: 2});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.08, y0, ZB - 0.02, ZB + 0.08, 'concreto', BLANCO);
  }, {margenX: 0.7, margenY: 0});
  ventana('fondo', 1.6, 3.4, 1.0, 2.3, ZB, {vidrio: VID, marco: 0xc9cbca, nx: 2});
  ventana('fondo', 11.2, 13.0, 1.0, 2.3, ZB, {vidrio: VID, marco: 0xc9cbca, nx: 2});
  caja(6.8, 7.8, 0, 2.2, ZB - 0.02, ZB + 0.05, 'metal', 0x6a6d6f);
}
