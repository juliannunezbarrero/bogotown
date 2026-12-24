export const medidas = { ancho: 16.6, fondo: 13.1, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OCRE = 0xc48d4c, OCRE2 = 0xb57b43, CREMA = 0xd9ceb0, TEJA = 0x8a6350, TEJA2 = 0x6d5046;
  const MADERA = 0x4a3426, HIERRO = 0x2c2826, TURQ = 0x3fa58c, VID = 0x2b3237, GRANATE = 0x6b2229;
  const AZUL = 0x5495a3, MOST = 0xdaa945, OSC = 0x211d1b;

  // ---------- helpers ----------
  const sg = (c) => (c === 'frente' || c === 'izq') ? -1 : 1;
  const pt = (c, a, y, p) => (c === 'frente' || c === 'fondo') ? [a, y, p] : [p, y, a];
  // box on a wall, between outward distances d0 and d1
  function bx(c, a0, a1, y0, y1, p, d0, d1, mat, col){
    const q0 = p + sg(c) * d0, q1 = p + sg(c) * d1;
    const lo = Math.min(q0, q1), hi = Math.max(q0, q1);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, lo, hi, mat, col);
    else caja(lo, hi, y0, y1, a0, a1, mat, col);
  }
  function rejas(c, a0, a1, y0, y1, p, d, paso){
    const n = Math.max(2, Math.round((a1 - a0) / paso));
    for (let i = 0; i <= n; i++){
      const a = a0 + (a1 - a0) * i / n;
      bx(c, a - 0.011, a + 0.011, y0, y1, p, d - 0.022, d, 'metal', HIERRO);
    }
    for (const f of [0.04, 0.5, 0.96]){
      const y = y0 + (y1 - y0) * f;
      bx(c, a0, a1, y - 0.014, y + 0.014, p, d - 0.03, d, 'metal', HIERRO);
      bx(c, a0 - 0.012, a0 + 0.012, y - 0.014, y + 0.014, p, 0, d, 'metal', HIERRO);
      bx(c, a1 - 0.012, a1 + 0.012, y - 0.014, y + 0.014, p, 0, d, 'metal', HIERRO);
    }
  }
  function formaArco(c, m, w, y0, y1, p, mat, col){
    const r = w / 2, n = 8, ys = y1 - r;
    const h = (a) => ys + Math.sqrt(Math.max(0, r * r - a * a));
    for (let i = 0; i < n; i++){
      const u0 = -r + w * i / n, u1 = -r + w * (i + 1) / n;
      cuad(pt(c, m + u0, y0, p), pt(c, m + u1, y0, p), pt(c, m + u1, h(u1), p), pt(c, m + u0, h(u0), p), mat, col);
    }
  }
  function arco(c, m, w, y0, y1, p){
    const s = sg(c);
    formaArco(c, m, w + 0.14, y0 - 0.05, y1 + 0.07, p + s * 0.012, 'liso', 0x5a3a28);
    formaArco(c, m, w, y0, y1, p + s * 0.026, 'vidrio', VID);
    bx(c, m - 0.025, m + 0.025, y0, y1, p, 0, 0.045, 'liso', 0x5a3a28);
    bx(c, m - w / 2, m + w / 2, y1 - w / 2 - 0.025, y1 - w / 2 + 0.025, p, 0, 0.045, 'liso', 0x5a3a28);
  }
  function panelArcos(c, a0, a1, y0, y1, p, n){
    bx(c, a0, a1, y0, y1, p, 0, 0.06, 'concreto', CREMA);
    const q = p + sg(c) * 0.06, paso = (a1 - a0 - 0.3) / n;
    for (let i = 0; i < n; i++)
      arco(c, a0 + 0.15 + paso * (i + 0.5), Math.min(0.92, paso - 0.22), y0 + 0.16, y1 - 0.18, q);
    rejas(c, a0 + 0.05, a1 - 0.05, y0 + 0.05, y1 - 0.02, p, 0.24, 0.17);
  }
  function ventanaMarco(c, a0, a1, y0, y1, p, col){
    bx(c, a0, a1, y0, y1, p, 0, 0.05, 'concreto', col);
    ventana(c, a0 + 0.14, a1 - 0.14, y0 + 0.14, y1 - 0.14, p + sg(c) * 0.055, {vidrio: VID, marco: 0x4b3527, grosor: 0.05, saliente: 0.04, nx: 2, ny: 2});
    rejas(c, a0 + 0.1, a1 - 0.1, y0 + 0.1, y1 - 0.1, p, 0.15, 0.16);
  }
  // tiled slope: eave from (ox,oz) along (dx,dz), rising along (nx,nz)
  function faldon(ox, oz, dx, dz, nx, nz, L, R, H, y, h0, h1){
    const P = (s, t, e) => [ox + dx * s + nx * t, y + H * t / R + e, oz + dz * s + nz * t];
    cuad(P(0, 0, 0), P(L, 0, 0), P(h1 ? L - R : L, R, 0), P(h0 ? R : 0, R, 0), 'concreto', TEJA);
    const n = Math.floor(L / 0.27), w = 0.075;
    for (let i = 0; i < n; i++){
      const s = L * (i + 0.5) / n;
      let t = R;
      if (h0) t = Math.min(t, s);
      if (h1) t = Math.min(t, L - s);
      if (t < 0.12) continue;
      const col = i % 3 === 0 ? TEJA2 : (i % 3 === 1 ? 0x97705a : 0x7c5a4b);
      cuad(P(s - w, 0, 0), P(s, 0, 0.075), P(s, t, 0.075), P(s - w, t, 0), 'concreto', col);
      cuad(P(s, 0, 0.075), P(s + w, 0, 0), P(s + w, t, 0), P(s, t, 0.075), 'concreto', col);
    }
  }

  // ---------- massing ----------
  // left tall volume, with the hardware shop recessed at street level
  caja(1.6, 5.9, 0, 6.12, 1.2, 9, 'concreto', OCRE);
  caja(1.6, 2.65, 0, 2.6, 0, 1.2, 'concreto', OCRE);
  caja(4.85, 5.9, 0, 2.6, 0, 1.2, 'concreto', OCRE);
  caja(1.6, 5.9, 2.6, 6.12, 0, 1.2, 'concreto', OCRE);
  // middle/right volume, set back
  caja(5.9, 12.3, 0, 5.82, 1, 9, 'concreto', OCRE2);
  // back block
  caja(1.6, 12.3, 0, 5, 9, 13.1, 'concreto', 0xbd8850);
  caja(1.6, 12.3, 5, 5.15, 12.95, 13.1, 'concreto', 0x9c7044);
  techo(1.6, 12.3, 9, 12.95, 5.01, 'concreto', 0x8b8379);
  // single-storey side wing
  caja(12.3, 16.3, 0, 2.85, 4.8, 13.1, 'concreto', OCRE);
  // empanada shop wing
  caja(0, 1.6, 0, 3, 1.3, 13.1, 'concreto', OCRE);
  caja(0, 0.25, 0, 3, 0.2, 1.3, 'concreto', OCRE);
  caja(0.25, 1.6, 2.35, 3, 0.2, 1.3, 'concreto', OCRE);

  // ---------- tiled roofs ----------
  // tall volume, full hip
  caja(1.1, 6.4, 6.1, 6.2, -0.5, 9.5, 'liso', MADERA);
  {
    const w = 5.3, d = 10, R = 2.64, H = 0.92, y = 6.2;
    faldon(1.1, -0.5, 1, 0, 0, 1, w, R, H, y, true, true);
    faldon(1.1, 9.5, 1, 0, 0, -1, w, R, H, y, true, true);
    faldon(1.1, -0.5, 0, 1, 1, 0, d, R, H, y, true, true);
    faldon(6.4, -0.5, 0, 1, -1, 0, d, R, H, y, true, true);
    caja(3.66, 3.84, 7.04, 7.2, 2.1, 6.9, 'concreto', TEJA2);
  }
  // right volume, hipped towards the corner
  caja(5.9, 12.8, 5.8, 5.9, 0.45, 9.5, 'liso', MADERA);
  {
    const d = 9.05, R = 4.515, H = 1.25, y = 5.9, L = 9.05;
    faldon(3.75, 0.45, 1, 0, 0, 1, L, R, H, y, false, true);
    faldon(3.75, 9.5, 1, 0, 0, -1, L, R, H, y, false, true);
    faldon(12.8, 0.45, 0, 1, -1, 0, d, R, H, y, true, true);
    caja(3.75, 8.35, 7.08, 7.24, 4.89, 5.06, 'concreto', TEJA2);
  }
  // rafter ends under the eaves
  for (let x = 1.3; x < 6.3; x += 0.55) caja(x, x + 0.09, 5.98, 6.1, -0.42, 0, 'liso', 0x3b2a20);
  for (let x = 6.5; x < 12.3; x += 0.55) caja(x, x + 0.09, 5.68, 5.8, 0.52, 1, 'liso', 0x3b2a20);
  for (let z = 0.3; z < 9; z += 0.6) caja(1.18, 1.6, 5.98, 6.1, z, z + 0.09, 'liso', 0x3b2a20);
  for (let z = 1.2; z < 9; z += 0.6) caja(12.3, 12.72, 5.68, 5.8, z, z + 0.09, 'liso', 0x3b2a20);
  // lean-to roof over the side wing
  caja(16.3, 16.56, 2.75, 2.85, 4.8, 13.1, 'liso', MADERA);
  faldon(16.56, 4.8, 0, 1, -1, 0, 8.3, 4.26, 1.2, 2.86, false, false);
  cuad([16.3, 2.8, 13.09], [12.3, 2.8, 13.09], [12.3, 4.05, 13.09], [16.3, 2.92, 13.09], 'concreto', OCRE);
  // chimney and water tank
  caja(11.3, 11.9, 5, 7.2, 9.55, 10.15, 'concreto', 0x4d4640);
  caja(11.2, 12, 7.2, 7.4, 9.45, 10.25, 'concreto', 0x38332f);
  caja(2.3, 3.3, 5, 5.25, 10.6, 11.6, 'concreto', 0x8f8a80);
  caja(2.4, 3.2, 5.25, 6.2, 10.7, 11.5, 'liso', 0xb98a55);

  // ---------- hardware shop FERREIDEAL ----------
  pano('frente', 2.65, 4.85, 0, 2.6, 1.19, 'liso', OSC);
  ventana('frente', 2.75, 3.45, 0.9, 2.45, 1.17, {vidrio: 0x3b3a34, marco: 0x5b4a35, ny: 3});
  ventana('frente', 3.5, 4.78, 0.05, 2.45, 1.17, {vidrio: 0x33322e, marco: 0x3f3a33, nx: 2, ny: 3});
  caja(2.67, 2.73, 0, 2.6, -0.03, 0.06, 'metal', 0x2f6b52);
  caja(4.77, 4.83, 0, 2.6, -0.03, 0.06, 'metal', 0x2f6b52);
  caja(2.8, 3.25, 0, 0.85, 0.5, 1.17, 'liso', 0x2456a0);
  caja(4.3, 4.75, 0, 1.15, 0.5, 1.17, 'liso', 0xd8d8d4);
  caja(4.35, 4.7, 0.2, 1.0, 0.48, 0.5, 'liso', 0x55585a);
  caja(2.6, 4.88, 2.58, 3.28, -0.1, 0, 'metal', 0x2f6fa8);
  aviso('frente', 3.2, 4.86, 2.92, 3.26, -0.112, 'FERREIDEAL', {fondo: 0x3a86bd, tinta: 0xc9281f});
  aviso('frente', 2.62, 3.2, 2.76, 3.26, -0.112, 'BLER', {fondo: 0x1d4f94, tinta: 0xffffff});
  aviso('frente', 3.2, 4.86, 2.76, 2.92, -0.112, 'Eléctricos - Ferretería - Cerrajería', {fondo: 0x3a86bd, tinta: 0xffffff});
  aviso('frente', 2.62, 4.86, 2.6, 2.76, -0.112, 'DOMICILIOS  TELEFONO: 256 52 19', {fondo: 0x2a6ba6, tinta: 0xf4e04a});
  aviso('frente', 4.93, 5.23, 2.62, 2.8, -0.015, '79-12', {fondo: 0x2d6b4a, tinta: 0xffffff});
  // menu board and blue mural
  caja(1.68, 2.24, 0.98, 2.38, -0.03, 0, 'liso', 0xe4e2dc);
  aviso('frente', 1.68, 2.24, 2.38, 2.6, -0.02, 'Pecorizzo', {fondo: GRANATE, tinta: 0xe0b070});
  for (let i = 0; i < 9; i++)
    pano('frente', 1.74, 2.06 + (i * 5 % 4) * 0.035, 1.1 + i * 0.13, 1.13 + i * 0.13, -0.035, 'liso', 0x77736e);
  caja(2.26, 2.6, 1.2, 2.05, -0.012, 0, 'liso', 0x2f79ab);
  for (let i = 0; i < 4; i++) pano('frente', 2.29, 2.57, 1.28 + i * 0.19, 1.36 + i * 0.19, -0.018, 'liso', 0xd6d3c4);

  // projecting upper window with cage, plants and little tiled hood
  caja(3, 4.7, 3.36, 4.62, -0.25, 0, 'concreto', OCRE);
  caja(2.95, 4.75, 4.6, 4.68, -0.46, 0, 'concreto', 0xb58a58);
  caja(3, 4.7, 4.68, 5.84, -0.05, 0, 'concreto', CREMA);
  arco('frente', 3.85, 1.02, 4.74, 5.68, -0.05);
  rejas('frente', 3, 4.7, 4.68, 5.84, 0, 0.44, 0.15);
  for (const x of [3, 4.7]) for (const z of [-0.33, -0.2, -0.09]) caja(x - 0.011, x + 0.011, 4.68, 5.84, z, z + 0.02, 'metal', HIERRO);
  inclinado(2.92, 4.78, 5.84, -0.52, 5.98, 0, 'concreto', TEJA2);
  caja(2.92, 4.78, 5.8, 5.85, -0.5, 0, 'liso', MADERA);
  for (let i = 0; i < 9; i++){
    const x = 2.95 + i * 0.2;
    cuad([x, 5.85, -0.52], [x + 0.08, 5.91, -0.52], [x + 0.08, 6.03, 0], [x, 5.98, 0], 'concreto', TEJA);
    cuad([x + 0.08, 5.91, -0.52], [x + 0.16, 5.85, -0.52], [x + 0.16, 5.98, 0], [x + 0.08, 6.03, 0], 'concreto', TEJA);
  }
  for (let i = 0; i < 6; i++){
    const x = 3.1 + i * 0.26;
    caja(x, x + 0.15, 4.68, 4.82, -0.36, -0.2, 'liso', 0xa4492f);
    caja(x - 0.02, x + 0.17, 4.82, 4.94 + (i * 3 % 4) * 0.05, -0.38, -0.18, 'liso', i % 2 ? 0x4c6b34 : 0x3b5529);
  }
  caja(2.72, 2.98, 3.7, 4.45, -0.06, 0, 'liso', 0x5d7238);
  // hanging round sign, seen edge-on from the front
  caja(3.8, 3.84, 4.2, 4.24, -0.85, -0.25, 'metal', HIERRO);
  caja(3.76, 3.88, 3.68, 4.2, -0.72, -0.42, 'liso', 0x9ccb4c);
  caja(3.76, 3.88, 3.79, 4.09, -0.83, -0.31, 'liso', 0x9ccb4c);
  caja(3.75, 3.89, 3.82, 4.06, -0.69, -0.45, 'liso', 0xeef0e4);
  // yellow conduit
  caja(4.86, 4.91, 3.45, 4.1, -0.06, 0, 'metal', 0xc9a03c);
  caja(4.86, 5.4, 3.45, 3.5, -0.06, 0, 'metal', 0xc9a03c);

  // ---------- empanada shop ----------
  pano('frente', 0.25, 1.6, 0, 2.35, 1.29, 'liso', OSC);
  ventana('frente', 0.32, 0.95, 0.05, 2.25, 1.27, {vidrio: 0x33291f, marco: 0x4a2a22, ny: 2});
  caja(0.95, 1.55, 0, 1.4, 0.3, 1.29, 'liso', 0xb58c58);
  ventana('frente', 1.0, 1.5, 0.6, 1.32, 0.29, {vidrio: 0xb79a68, marco: 0xc49a62, ny: 3, grosor: 0.04});
  for (let i = 0; i < 6; i++) caja(0.98 + i * 0.095, 1.02 + i * 0.095, 0.05, 0.52, 0.28, 0.3, 'liso', 0x8d6a3f);
  caja(0.1, 1.6, 2.3, 2.75, 0.1, 0.2, 'liso', GRANATE);
  aviso('frente', 0.12, 1.58, 2.3, 2.75, 0.09, 'Al mundo love empanadas', {fondo: GRANATE, tinta: 0xd9a35a});
  inclinado(0, 1.72, 2.92, -0.7, 3.12, 0.3, 'metal', 0xc9c5bd);
  for (let i = 0; i < 11; i++){
    const x = 0.02 + i * 0.152;
    cuad([x, 2.92, -0.7], [x + 0.06, 2.97, -0.7], [x + 0.06, 3.17, 0.3], [x, 3.12, 0.3], 'metal', 0xdedad2);
    cuad([x + 0.06, 2.97, -0.7], [x + 0.12, 2.92, -0.7], [x + 0.12, 3.12, 0.3], [x + 0.06, 3.17, 0.3], 'metal', 0xa9a49c);
  }
  caja(0, 1.72, 2.7, 2.93, -0.7, -0.66, 'liso', GRANATE);
  aviso('frente', 0.02, 1.7, 2.7, 2.92, -0.71, 'Pecorizzo - ALL YOU NEED IS LOVE', {fondo: 0x74262d, tinta: 0xe0b070});
  cuad([0.01, 2.7, -0.7], [0.01, 2.7, 0.25], [0.01, 3.1, 0.25], [0.01, 2.93, -0.7], 'liso', GRANATE);
  techo(0, 1.6, 0.3, 13.1, 3.01, 'concreto', 0x8f877b);
  baranda('frente', 0.03, 1.58, 3, 0.36, {alto: 1.35, color: HIERRO, cada: 0.14});
  baranda('izq', 0.36, 9, 3, 0.05, {alto: 1.35, color: HIERRO, cada: 0.18});

  // left flank: three white-framed windows over the terrace
  for (const z of [1.7, 4.4, 6.9]) ventanaMarco('izq', z, z + 1.05, 4.2, 5.5, 1.6, CREMA);

  // ---------- recessed middle section ----------
  // door
  caja(6.25, 7.35, 0, 2.62, 0.94, 1, 'liso', 0x6d4a32);
  caja(6.33, 7.27, 0.04, 2.54, 0.9, 0.95, 'liso', 0x4b2f26);
  for (let i = 0; i < 5; i++) caja(6.38 + i * 0.2, 6.41 + i * 0.2, 0.06, 2.52, 0.87, 0.9, 'metal', 0x33231e);
  for (let j = 0; j < 6; j++) caja(6.33, 7.27, 0.2 + j * 0.42, 0.23 + j * 0.42, 0.865, 0.9, 'metal', 0x33231e);
  // low window
  ventanaMarco('frente', 7.6, 8.32, 0.98, 2.08, 1, 0x7a5638);
  // upper small window and double arched window
  ventanaMarco('frente', 6.35, 7.28, 4.58, 5.62, 1, CREMA);
  panelArcos('frente', 8.4, 11.2, 4.32, 5.7, 1, 2);
  // ivy covered canopy
  caja(5.9, 8.5, 2.72, 2.95, -0.1, 1, 'concreto', 0x9d7142);
  inclinado(5.9, 8.5, 2.95, -0.12, 4.05, 1, 'liso', 0x466329);
  cuad([8.5, 2.9, -0.1], [8.5, 2.9, 1], [8.5, 4.05, 1], [8.5, 2.97, -0.1], 'liso', 0x3a5423);
  for (let i = 0; i < 15; i++) for (let j = 0; j < 6; j++){
    const k = (i * 7 + j * 5) % 6, x = 5.91 + i * 0.17, z = -0.1 + j * 0.18, y = 2.95 + j * 0.177;
    caja(x, x + 0.17, y - 0.08, y + 0.1 + k * 0.022, z - 0.04 - (k % 3) * 0.03, z + 0.17, 'liso', [0x4f7030, 0x3c5825, 0x5e8038, 0x456629, 0x6a8a40, 0x37501f][k]);
  }
  for (let i = 0; i < 5; i++){
    const x = 5.45 + i * 0.13, l = 0.5 + (i * 3 % 5) * 0.2;
    caja(x, x + 0.14, 3.35 - l, 3.4, -0.1, 0.02, 'liso', i % 2 ? 0x4a6a2c : 0x3b5624);
  }

  // ---------- taqueria terrace ----------
  // roof
  caja(8.5, 16.4, 3.1, 3.2, -0.8, 0.5, 'liso', 0xcfc6b2);
  caja(8.5, 16.4, 3.1, 3.93, 0.5, 4.8, 'liso', 0x8d938c);
  // back wall of the dining area
  pano('frente', 8.55, 12.3, 0, 3.1, 0.985, 'liso', 0xb9b0a0);
  ventana('frente', 8.8, 10.4, 0.9, 2.6, 0.97, {vidrio: VID, marco: 0x4a3a2c, nx: 3});
  caja(10.7, 11.1, 1.7, 2.3, 0.93, 0.985, 'liso', 0x6b4030);
  caja(11.35, 12.15, 0, 2.3, 0.94, 0.985, 'liso', 0x3a2c25);
  pano('frente', 12.3, 16.3, 0, 3.1, 4.78, 'liso', 0xb9b0a0);
  ventana('frente', 13, 15.4, 0.9, 2.5, 4.77, {vidrio: VID, marco: 0x4a3a2c, nx: 3});
  pano('der', 1, 4.8, 0, 3.1, 12.32, 'liso', 0xc49a5a);
  // awning
  const nf = 15, ax0 = 8.3, ax1 = 16.52, paso = (ax1 - ax0) / nf;
  const perfil = [[3.96, 0.98], [3.86, -0.1], [3.68, -0.75], [3.46, -1.08]];
  for (let i = 0; i < nf; i++){
    const x0 = ax0 + i * paso, x1 = x0 + paso, c = i % 2 ? MOST : AZUL;
    for (let k = 0; k < 3; k++) inclinado(x0, x1, perfil[k + 1][0], perfil[k + 1][1], perfil[k][0], perfil[k][1], 'liso', c);
    pano('frente', x0, x1, 3.0, 3.13, -1.1, 'liso', c);
  }
  caja(ax0, ax1, 3.1, 3.47, -1.09, -1.04, 'liso', MOST);
  caja(ax0, ax1, 3.1, 3.16, -1.09, -0.78, 'metal', 0x8b8f88);
  aviso('frente', ax0, ax1, 3.12, 3.47, -1.1, 'AL PASTOR, TORTAS, CERVEZAS, AGUAS FRESCAS', {fondo: 0xdcae50, tinta: 0xb0341f});
  for (const x of [ax0, ax1]) for (let k = 0; k < 3; k++)
    cuad([x, 3.1, perfil[k + 1][1]], [x, 3.1, perfil[k][1]], [x, perfil[k][0], perfil[k][1]], [x, perfil[k + 1][0], perfil[k + 1][1]], 'liso', x === ax0 ? AZUL : 0xe0b13c);
  // yellow sign along the side street
  caja(16.4, 16.52, 3.05, 3.95, -0.8, 4.8, 'liso', 0xe0b13c);
  aviso('der', 0.2, 4.7, 3.62, 3.92, 16.535, 'RESERVAS Y TAQUIZAS', {fondo: 0xe0b13c, tinta: 0xa8321f});
  aviso('der', 0.2, 4.7, 3.32, 3.62, 16.535, 'TAQUERIA DON CLEMENTE', {fondo: 0xe0b13c, tinta: 0xa8321f});
  aviso('der', 0.2, 4.7, 3.07, 3.32, 16.535, 'TEL. 311 453 4931', {fondo: 0xe0b13c, tinta: 0xa8321f});
  // globe lights
  for (let i = 0; i < 18; i++){
    const x = 8.45 + i * 0.46;
    caja(x, x + 0.15, 2.9, 3.11, -1.07, -0.92, 'liso', 0xf6f3e8);
    caja(x - 0.025, x + 0.175, 2.94, 3.06, -1.05, -0.94, 'liso', 0xf6f3e8);
  }
  for (let i = 0; i < 9; i++) caja(16.4, 16.55, 2.88, 3.06, -0.5 + i * 0.58, -0.34 + i * 0.58, 'liso', 0xf6f3e8);
  // turquoise enclosure, front
  function cerca(a0, a1, n){
    caja(a0, a1, 0, 0.66, -0.86, -0.76, 'liso', TURQ);
    caja(a0, a1, 0.62, 0.69, -0.89, -0.73, 'liso', 0x57b89f);
    const w = (a1 - a0) / n;
    for (let i = 0; i <= n; i++){
      const x = Math.min(a1 - 0.07, a0 + i * w);
      caja(x, x + 0.07, 0, 2.15, -0.87, -0.76, 'metal', TURQ);
    }
    for (let i = 0; i < n; i++)
      ventana('frente', a0 + i * w + 0.06, a0 + (i + 1) * w, 0.7, 1.95, -0.8, {vidrio: 0x4c5f4c, marco: TURQ, grosor: 0.04, saliente: 0.03});
    // planting showing above the glass
    caja(a0 + 0.08, a1 - 0.08, 0, 0.75, -0.74, -0.5, 'liso', 0x3a7f6d);
    const m = Math.floor((a1 - a0) / 0.24);
    for (let i = 0; i < m; i++){
      const x = a0 + 0.1 + i * 0.235, h = 1.75 + (i * 5 % 7) * 0.09;
      caja(x, x + 0.2, 0.7, h, -0.72 + (i % 3) * 0.04, -0.54 + (i % 2) * 0.05, 'liso', [0x47692f, 0x37562a, 0x5b7d3b][i % 3]);
    }
  }
  cerca(8.5, 11.7, 3);
  cerca(12.95, 16.4, 3);
  for (const x of [8.5, 11.63, 12.95, 16.32]) caja(x, x + 0.08, 0, 3.12, -0.78, -0.7, 'metal', TURQ);
  // left return
  caja(8.5, 8.58, 0, 0.66, -0.8, 1, 'liso', TURQ);
  ventana('izq', -0.75, 0.95, 0.7, 1.95, 8.5, {vidrio: 0x4c5f4c, marco: TURQ, nx: 2, grosor: 0.05});
  // tables and pink / red chairs by the entrance
  for (const [x, z, c] of [[12.75, 0.9, 0xc22f86], [13.9, 1.4, 0xb93a2a], [15.1, 1.2, 0xd08a2c]]){
    caja(x, x + 0.4, 0, 0.45, z, z + 0.4, 'liso', c);
    caja(x + 0.35, x + 0.4, 0.45, 0.95, z, z + 0.4, 'liso', c);
    caja(x + 0.55, x + 0.63, 0, 0.72, z + 0.15, z + 0.23, 'metal', HIERRO);
    caja(x + 0.42, x + 0.98, 0.72, 0.77, z - 0.1, z + 0.5, 'liso', 0x7d5a3a);
  }
  // side of the terrace: turquoise return, then shop window on mosaic plinth
  caja(16.3, 16.4, 0, 0.66, -0.8, 1, 'liso', TURQ);
  ventana('der', -0.75, 0.95, 0.7, 1.95, 16.36, {vidrio: 0x4c5f4c, marco: TURQ, nx: 2, grosor: 0.05});
  caja(16.2, 16.4, 0, 0.75, 1, 4.8, 'concreto', 0xcdbfa4);
  rejilla(1.02, 4.78, 0.03, 0.73, 16, 3, (a0, a1, y0, y1, i, j) => {
    const k = (i * 5 + j * 7) % 4;
    if (k < 3) pano('der', a0, a1, y0, y1, 16.408, 'liso', [0xa8623f, 0xe0d8c4, 0x8f7a63][k]);
  }, {margenX: 0.02, margenY: 0.02});
  caja(16.2, 16.4, 2.75, 3.1, 1, 4.8, 'liso', TURQ);
  caja(16.24, 16.32, 0.75, 2.75, 1.05, 4.75, 'liso', 0x3a3a36);
  ventana('der', 1.05, 4.75, 0.77, 2.74, 16.33, {vidrio: 0x33434a, marco: TURQ, nx: 2});
  aviso('der', 1.4, 2, 2.2, 2.6, 16.41, 'TACOS', {fondo: 0xb5361f, tinta: 0xffe9b0});
  for (const z of [1, 4.7]) caja(16.2, 16.42, 0, 3.1, z, z + 0.1, 'liso', TURQ);

  // ---------- side street facade ----------
  panelArcos('der', 2.1, 4.7, 4.32, 5.7, 12.3, 2);
  panelArcos('der', 6.5, 7.75, 4.4, 5.7, 12.3, 1);
  caja(12.3, 12.34, 4.75, 5.2, 1.2, 1.9, 'liso', 0xe6e4dc);
  // satellite dish
  caja(12.3, 12.62, 4.7, 4.74, 6.0, 6.04, 'metal', 0x9a9a98);
  caja(12.6, 12.65, 4.55, 5.1, 5.75, 6.3, 'liso', 0xc9c9c6);
  // ground floor barred windows and door
  function vanoBajo(z0, z1, y0, y1){
    caja(16.3, 16.34, y0 - 0.08, y1 + 0.08, z0 - 0.08, z1 + 0.08, 'liso', 0x8c5f38);
    ventana('der', z0, z1, y0, y1, 16.345, {vidrio: VID, marco: 0x5a3b28, nx: 3, ny: 2});
    rejas('der', z0 - 0.05, z1 + 0.05, y0 - 0.05, y1 + 0.05, 16.3, 0.22, 0.15);
  }
  vanoBajo(5.6, 7.9, 0.65, 2.25);
  vanoBajo(9, 10.4, 0.65, 2.25);
  caja(16.3, 16.36, 0, 2.4, 11.2, 12.4, 'liso', 0x5b3a2a);
  for (let i = 0; i < 5; i++) caja(16.36, 16.38, 0.08, 2.32, 11.28 + i * 0.24, 11.32 + i * 0.24, 'liso', 0x40281e);
  // set-back upper rear on the side street
  ventana('der', 10.6, 12.2, 4.2, 4.85, 12.3, {vidrio: VID, marco: 0x7b7469, nx: 3});

  // ---------- back (inferred) ----------
  for (const x of [2.6, 5.4, 8.2, 10.5]){
    ventana('fondo', x, x + 1.1, 3.3, 4.4, 13.1 - 0.07, {vidrio: VID, marco: CREMA, nx: 2, saliente: 0.05});
    caja(x, x + 1.1, 3.22, 3.3, 13.0, 13.1, 'concreto', CREMA);
    pano('fondo', x + 0.07, x + 1.03, 3.37, 4.33, 13.1, 'vidrio', VID);
  }
}
