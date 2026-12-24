export const medidas = { ancho: 20.4, fondo: 15.5, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 20.4, D = 15.5;
  const NEGRO = 0x2b2d30, NEGRO2 = 0x36393c, JUNTA = 0x1b1c1e, MURO = 0x8f8d87;
  const VID = 0x4a5658, MARCO = 0x9da2a3, OSC = 0x25282b, BLANCO = 0xf0f0ee;
  const ROJO = 0xd2232e, AZUL = 0x1d4391, NARANJA = 0xd9552f, VERDE = 0x1f7a3f;

  // ---------- helpers ----------
  function elipse(cx, cy, rx, ry, z, col, n){
    for (let i = 0; i < n; i++){
      const t0 = -Math.PI / 2 + Math.PI * i / n, t1 = -Math.PI / 2 + Math.PI * (i + 1) / n;
      const xa = rx * Math.cos(t0), ya = cy + ry * Math.sin(t0);
      const xb = rx * Math.cos(t1), yb = cy + ry * Math.sin(t1);
      cuad([cx - xa, ya, z], [cx + xa, ya, z], [cx + xb, yb, z], [cx - xb, yb, z], 'liso', col);
    }
  }
  function trazo(pts, w, z, col){
    for (let i = 0; i < pts.length - 1; i++){
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
      const ex = dx / l * w * 0.3, ey = dy / l * w * 0.3;
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      cuad([a[0] - ex + nx, a[1] - ey + ny, z], [a[0] - ex - nx, a[1] - ey - ny, z],
           [b[0] + ex - nx, b[1] + ey - ny, z], [b[0] + ex + nx, b[1] + ey + ny, z], 'liso', col);
    }
  }
  function muela(x, y, w, h, z, g){
    const p = [[0.42, 0.62], [0.25, 0.55], [0.2, 0.75], [0.36, 0.95], [0.55, 0.84], [0.78, 0.95],
               [0.97, 0.8], [0.93, 0.55], [0.8, 0.35], [0.74, 0.05], [0.6, 0.12], [0.55, 0.38], [0.42, 0.3], [0.35, 0.08]];
    trazo(p.map(q => [x + q[0] * w, y + q[1] * h]), g, z, BLANCO);
  }
  function persiana(a0, a1, y0, y1, nx){
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: 0x65716e, marco: MARCO, nx: nx, ny: 1});
    const n = 11, paso = (y1 - y0 - 0.3) / n;
    for (let i = 0; i < n; i++){
      const y = y0 + 0.15 + i * paso;
      pano('frente', a0 + 0.1, a1 - 0.1, y, y + paso * 0.62, -0.035, 'liso', 0xa7b1ab);
    }
  }

  // ---------- main volumes ----------
  caja(0, W, 0, 3.05, 0.4, D, 'concreto', MURO);
  caja(0, W, 3.05, 6.0, 0, D, 'concreto', MURO);
  // black stone cladding: front and side returns
  pano('frente', 0, W, 3.05, 6.0, -0.01, 'liso', NEGRO);
  pano('izq', 0, 2.2, 3.05, 6.0, 0, 'liso', NEGRO);
  pano('der', 0, 2.2, 3.05, 6.0, W, 'liso', NEGRO);
  // parapets
  caja(0, W, 6.0, 6.6, -0.12, 0.2, 'liso', NEGRO2);
  caja(0, 0.2, 6.0, 6.6, 0.2, D, 'concreto', NEGRO2);
  caja(W - 0.2, W, 6.0, 6.6, 0.2, D, 'concreto', NEGRO2);
  caja(0.2, W - 0.2, 6.0, 6.6, D - 0.2, D, 'concreto', MURO);
  techo(0.2, W - 0.2, 0.2, D - 0.2, 6.02, 'concreto', 0x77756f);
  for (let i = 1; i < 17; i++){
    const x = i * 1.2;
    pano('frente', x - 0.012, x + 0.012, 6.0, 6.6, -0.13, 'liso', JUNTA);
  }
  // front pillars, both storeys
  [[0, 0.88], [5.92, 6.33], [14.02, 14.33], [19.42, W]].forEach(q => {
    caja(q[0], q[1], 3.7, 6.0, -0.1, 0, 'liso', NEGRO2);
    for (let y = 4.25; y < 5.9; y += 0.55) pano('frente', q[0], q[1], y, y + 0.02, -0.11, 'liso', JUNTA);
  });
  [[0, 0.55], [6.0, 6.3], [9.85, 10.05], [10.95, 11.1], [12.4, 12.85], [16.6, 16.85], [20.0, W]].forEach(q =>
    caja(q[0], q[1], 0, 3.05, 0, 0.4, 'liso', NEGRO));

  // ---------- upper floor ----------
  ventana('frente', 0.92, 3.25, 3.8, 5.95, 0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  persiana(3.3, 5.88, 3.8, 5.95, 1);
  persiana(14.37, 16.88, 3.8, 5.95, 1);
  persiana(16.94, 19.38, 3.8, 5.95, 1);

  // dental posters
  [[6.37, 9.06], [11.29, 13.98]].forEach((q, k) => {
    caja(q[0], q[1], 3.8, 5.95, -0.06, 0, 'liso', 0xa4a7a8);
    pano('frente', q[0] + 0.06, q[1] - 0.06, 3.86, 5.89, -0.07, 'liso', k ? 0xd3c9c4 : 0xc9c6c5);
    const cx = q[0] + (k ? 1.45 : 1.0), cy = k ? 4.65 : 4.75;
    elipse(cx, cy, k ? 1.05 : 0.9, k ? 0.62 : 0.72, -0.075, 0xdcb9aa, 8);
    elipse(cx, cy, k ? 0.8 : 0.68, k ? 0.36 : 0.48, -0.08, 0xb9585a, 8);
    elipse(cx, cy + 0.02, k ? 0.64 : 0.52, k ? 0.2 : 0.31, -0.085, k ? 0xf6f3ee : 0x6b2a30, 6);
    if (k){
      for (let i = -3; i <= 3; i++)
        pano('frente', cx + i * 0.16 - 0.006, cx + i * 0.16 + 0.006, cy - 0.1, cy + 0.14, -0.09, 'liso', 0xc9c0ba);
      elipse(cx - 0.05, 5.62, 0.32, 0.14, -0.08, 0xc49a8b, 5);
      elipse(cx - 0.18, 5.56, 0.08, 0.04, -0.085, 0x7d5148, 4);
      elipse(cx + 0.1, 5.56, 0.08, 0.04, -0.085, 0x7d5148, 4);
    } else {
      pano('frente', cx - 0.38, cx + 0.38, cy + 0.1, cy + 0.23, -0.09, 'liso', 0xf3f0ea);
      pano('frente', cx - 0.34, cx + 0.34, cy - 0.2, cy - 0.1, -0.09, 'liso', 0xe9e5de);
      // dental instrument
      cuad([cx + 0.3, cy - 0.05, -0.095], [cx + 0.36, cy - 0.1, -0.095],
           [q[1] - 0.15, 5.7, -0.095], [q[1] - 0.24, 5.76, -0.095], 'liso', 0x8e979c);
    }
  });

  // central black body with signs
  caja(9.08, 11.27, 3.7, 6.0, -0.22, 0, 'liso', NEGRO);
  for (let y = 4.1; y < 5; y += 0.4) pano('frente', 9.08, 11.27, y, y + 0.02, -0.23, 'liso', JUNTA);
  caja(9.12, 11.23, 5.0, 5.95, -0.42, -0.22, 'liso', 0x1d1e20);
  aviso('frente', 9.16, 11.19, 5.36, 5.9, -0.43, 'PBX 465 00 23', {fondo: 0x1d1e20, tinta: 0xf4f4f2});
  muela(9.65, 3.78, 1.0, 1.2, -0.25, 0.1);
  caja(7.15, 11.0, 6.08, 6.72, -0.24, -0.12, 'liso', 0x232427);
  aviso('frente', 7.2, 10.2, 6.12, 6.69, -0.25, 'ODONTOLOGIA', {fondo: 0x232427, tinta: 0xffffff});
  caja(11.0, 11.6, 6.0, 6.6, -0.24, -0.12, 'liso', NEGRO);
  muela(10.95, 6.0, 0.7, 0.95, -0.25, 0.08);

  // ---------- sign band ----------
  const banda = (a, b, col) => caja(a, b, 3.05, 3.7, -0.25, 0, 'liso', col);
  banda(0.5, 6.15, AZUL);
  aviso('frente', 1.6, 5.0, 3.46, 3.67, -0.26, 'SALSAMENTARIA', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 0.7, 5.6, 3.08, 3.45, -0.26, 'LA ESMERALDA', {fondo: AZUL, tinta: 0xffffff});
  banda(6.15, 9.95, NARANJA);
  pano('frente', 6.15, 7.1, 3.05, 3.7, -0.26, 'liso', AZUL);
  for (let i = 0; i < 3; i++){
    const x = 6.45 + i * 0.27;
    cuad([x, 3.05, -0.27], [x + 0.13, 3.05, -0.27], [x + 0.38, 3.7, -0.27], [x + 0.25, 3.7, -0.27], 'liso', i === 1 ? NARANJA : BLANCO);
  }
  aviso('frente', 7.6, 9.75, 3.38, 3.66, -0.26, 'DROGUERÍA', {fondo: NARANJA, tinta: 0xffffff});
  aviso('frente', 7.6, 9.75, 3.1, 3.36, -0.26, 'VICTORIA NORTE', {fondo: NARANJA, tinta: 0xffffff});
  banda(10.55, 12.32, VERDE);
  elipse(10.82, 3.38, 0.16, 0.16, -0.265, BLANCO, 6);
  elipse(10.82, 3.38, 0.09, 0.09, -0.27, VERDE, 5);
  aviso('frente', 11.03, 12.27, 3.18, 3.58, -0.26, 'servientrega', {fondo: VERDE, tinta: 0xffffff});
  banda(12.36, 12.72, 0x17181a);
  elipse(12.54, 3.42, 0.13, 0.17, -0.265, 0xe0a32c, 6);
  banda(12.8, W, ROJO);
  elipse(13.45, 3.38, 0.27, 0.25, -0.265, BLANCO, 8);
  cuad([13.24, 3.33, -0.275], [13.42, 3.2, -0.275], [13.68, 3.54, -0.275], [13.4, 3.38, -0.275], 'liso', AZUL);
  aviso('frente', 13.8, 16.7, 3.11, 3.65, -0.26, 'Banco AV Villas', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 18.8, 20.2, 3.2, 3.55, -0.26, 'Oficina', {fondo: ROJO, tinta: 0xffffff});

  // ---------- ground floor shopfronts (recessed 0.4) ----------
  const P = 0.4;
  pano('frente', 0.55, W - 0.4, 0, 3.05, P - 0.01, 'liso', 0x3b3d40);
  // delicatessen: glazing behind white grilles
  [[0.6, 2.35], [2.4, 4.15], [4.2, 5.95]].forEach((q, i) => {
    ventana('frente', q[0], q[1], i === 1 ? 0.05 : 0.45, 2.9, P - 0.01, {vidrio: OSC, marco: 0xc9cbca, nx: 2, ny: 1});
    for (let y = 0.7; y < 2.8; y += 0.24)
      pano('frente', q[0] + 0.07, q[1] - 0.07, y, y + 0.035, P - 0.05, 'metal', 0xc4c8c8);
    if (i !== 1) caja(q[0], q[1], 0, 0.45, P - 0.08, P, 'liso', 0xb9b7b0);
  });
  // drugstore
  ventana('frente', 6.35, 7.35, 0.05, 2.75, P - 0.01, {vidrio: 0x31475a, marco: 0xb8bcbe});
  pano('frente', 6.5, 7.2, 0.9, 2.3, P - 0.05, 'liso', 0x2f66ad);
  pano('frente', 6.6, 7.1, 1.7, 2.1, P - 0.06, 'liso', BLANCO);
  ventana('frente', 7.4, 9.8, 0.05, 2.75, P - 0.01, {vidrio: OSC, marco: 0xb8bcbe, nx: 3, ny: 1});
  // clinic entrance
  caja(10.05, 10.95, 2.55, 3.05, 0.1, P, 'liso', NEGRO2);
  ventana('frente', 10.1, 10.9, 0.03, 2.5, P - 0.01, {vidrio: OSC, marco: 0x55595c, nx: 2, ny: 1});
  // courier
  ventana('frente', 11.15, 12.35, 0.05, 2.8, P - 0.01, {vidrio: OSC, marco: 0xaeb2b3, nx: 2, ny: 1});
  pano('frente', 11.25, 11.68, 1.3, 1.95, P - 0.05, 'liso', VERDE);
  // bank
  caja(12.85, 16.6, 0, 0.35, P - 0.1, P, 'liso', 0x8d8f8e);
  ventana('frente', 12.9, 16.55, 0.35, 2.45, P - 0.01, {vidrio: 0x2c3942, marco: 0xa9adaf, nx: 3, ny: 1});
  caja(12.85, 16.6, 2.5, 3.05, P - 0.12, P, 'metal', 0xb4b6b5);
  pano('frente', 15.65, 16.2, 1.45, 1.95, P - 0.05, 'liso', ROJO);
  ventana('frente', 16.9, 18.35, 0.05, 2.45, P - 0.01, {vidrio: 0x2c3942, marco: 0xc6c9c9, nx: 2, ny: 1});
  ventana('frente', 18.42, 19.95, 0.35, 2.45, P - 0.01, {vidrio: 0x2c3942, marco: 0xc6c9c9, nx: 2, ny: 1});
  caja(18.42, 19.95, 0, 0.35, P - 0.1, P, 'liso', 0x8d8f8e);
  caja(16.85, 20.0, 2.5, 3.05, P - 0.12, P, 'liso', 0xa82029);
  aviso('frente', 17.0, 18.3, 2.6, 2.95, P - 0.13, 'AV Villas', {fondo: 0xa82029, tinta: 0xffffff});

  // ---------- back facade (inferred) and party walls ----------
  rejilla(0.8, W - 0.8, 3.9, 5.4, 6, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: VID, marco: 0x8b8f90, nx: 2, ny: 1}), {margenX: 0.5, margenY: 0});
  [2.2, 8.9, 15.6].forEach(x => {
    ventana('fondo', x, x + 1.8, 1.2, 2.4, D, {vidrio: VID, marco: 0x8b8f90, nx: 2, ny: 1});
  });
  caja(12.6, 13.6, 0, 2.2, D - 0.06, D, 'metal', 0x54585a);
  pano('fondo', 0, W, 3.0, 3.15, D, 'concreto', 0x74726d);

  // ---------- roof: water tanks, skylight, stair box, dish ----------
  function tanque(cx, cz, r0, r1, y0, y1){
    const n = 10;
    for (let i = 0; i < n; i++){
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      const c0 = Math.cos(a), s0 = Math.sin(a), c1 = Math.cos(b), s1 = Math.sin(b);
      cuad([cx + r0 * c0, y0, cz + r0 * s0], [cx + r0 * c1, y0, cz + r0 * s1],
           [cx + r1 * c1, y1, cz + r1 * s1], [cx + r1 * c0, y1, cz + r1 * s0], 'liso', 0x202224);
      cuad([cx, y1, cz], [cx + r1 * c0, y1, cz + r1 * s0],
           [cx + r1 * (c0 + c1) / 2, y1, cz + r1 * (s0 + s1) / 2], [cx + r1 * c1, y1, cz + r1 * s1], 'liso', 0x2c2f31);
    }
  }
  tanque(14.8, 2.2, 0.48, 0.58, 6.0, 7.15);
  tanque(16.3, 2.2, 0.48, 0.58, 6.0, 7.2);
  caja(8.8, 11.4, 6.0, 7.1, 9.5, 12.5, 'concreto', 0x85837d);
  ventana('frente', 9.7, 10.5, 6.05, 7.0, 9.5, {vidrio: OSC, marco: 0x6b6f70});
  caja(4, 6.5, 6.0, 6.25, 6, 9, 'metal', 0x8d9192);
  techo(4.1, 6.4, 6.1, 8.9, 6.27, 'vidrio', 0x7b8b90);
  caja(1.97, 2.03, 6.0, 6.95, 0.57, 0.63, 'metal', 0x4a4d4f);
  for (let i = 0; i < 6; i++){
    const t0 = -Math.PI / 2 + Math.PI * i / 6, t1 = -Math.PI / 2 + Math.PI * (i + 1) / 6, r = 0.36;
    const f = (s, t) => [2 + s * r * Math.cos(t), 6.88 + r * Math.sin(t), 0.56 + 0.1 * Math.sin(t)];
    cuad(f(-1, t0), f(1, t0), f(1, t1), f(-1, t1), 'metal', 0x3a3d40);
  }
}
