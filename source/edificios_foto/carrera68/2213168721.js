export const medidas = { ancho: 10, fondo: 23.1, alto: 9.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const F = 0.42;   // upper facade plane
  const G = 0.85;   // recessed ground floor plane
  const X0 = 0.3, X1 = 10;
  const STONE = 0x9a907f, STONE_D = 0x857b6b, CONC = 0x8d877c;
  const BROWN = 0x4f4236, DARK = 0x17181c, GLASS = 0x46525a, FRAME = 0x3a3733;
  const tones = [0xa0957f, 0x92886f, 0xa89d8a, 0x8a8172, 0x9c917e, 0xaea391, 0x958b7b];

  // ---------- Massing ----------
  caja(X0, X1, 0, 3.0, G, 14, 'concreto', CONC);
  caja(X0, X1, 3.0, 6.2, F, 14, 'concreto', STONE);
  caja(X0, X1, 0, 3.2, 14, 22.1, 'concreto', 0x99938a);
  caja(X0, 3.8, 0, 3.2, 22.1, 23.05, 'concreto', 0x99938a);

  // ---------- Stone cladding ----------
  function piedra(a0, a1, y0, y1, p, seed) {
    const ny = Math.max(1, Math.round((y1 - y0) / 0.32));
    const h = (y1 - y0) / ny;
    for (let j = 0; j < ny; j++) {
      const nx = Math.max(1, Math.round((a1 - a0) / 0.62));
      const w = (a1 - a0) / nx;
      const off = (j % 2) ? w / 2 : 0;
      for (let i = 0; i <= nx; i++) {
        const b0 = Math.max(a0, a0 + i * w - off);
        const b1 = Math.min(a1, a0 + (i + 1) * w - off);
        if (b1 - b0 < 0.08) continue;
        pano('frente', b0 + 0.012, b1 - 0.012, y0 + j * h + 0.012, y0 + (j + 1) * h - 0.012,
          p - 0.015, 'concreto', tones[(i * 3 + j * 5 + seed) % tones.length]);
      }
    }
  }
  const wy0 = 4.05, wy1 = 5.6;
  const wins = [[0.75, 4.35], [5.75, 9.65]];
  piedra(X0, X1, 3.2, wy0 - 0.08, F, 0);
  piedra(X0, wins[0][0], wy0, wy1, F, 2);
  piedra(wins[0][1], wins[1][0], wy0, wy1, F, 4);
  piedra(wins[1][1], X1, wy0, wy1, F, 1);
  piedra(X0, X1, wy1 + 0.05, 6.0, F, 3);

  // Slab edge, sills and coping
  caja(X0, X1, 2.95, 3.2, F - 0.1, F + 0.1, 'concreto', STONE_D);
  caja(X0, X1, 6.0, 6.3, F - 0.16, F + 0.25, 'concreto', 0x77716a);
  caja(X0, X1, 6.3, 6.35, F - 0.2, F + 0.3, 'metal', 0x5c5955);

  // ---------- Upper windows ----------
  for (const w of wins) {
    caja(w[0] - 0.08, w[1] + 0.08, wy0 - 0.1, wy0, F - 0.12, F + 0.05, 'concreto', 0xa9a18f);
    ventana('frente', w[0], w[1], wy0, 5.12, F, {vidrio: GLASS, marco: FRAME, nx: 4, ny: 1, grosor: 0.07});
    ventana('frente', w[0], w[1], 5.12, wy1, F, {vidrio: 0x3a444a, marco: FRAME, nx: 4, ny: 1, grosor: 0.06});
  }

  // ---------- Ground floor pillars ----------
  const pil = [[0.3, 0.55], [1.75, 2.05], [5.55, 5.88], [9.78, 10]];
  pil.forEach((q, k) => {
    caja(q[0], q[1], 0, 3.0, F, G + 0.05, 'concreto', STONE_D);
    piedra(q[0], q[1], 0.1, 2.95, F, k);
  });
  caja(X0, 5.88, 2.55, 2.97, F + 0.02, G + 0.05, 'concreto', STONE);

  // ---------- Brown metal gates ----------
  function reja(a0, a1, hojas) {
    const p = F + 0.12;
    pano('frente', a0, a1, 0, 2.55, G - 0.02, 'liso', 0x2c2723);
    for (const y of [0.05, 0.85, 1.7, 2.46]) caja(a0, a1, y, y + 0.08, p, p + 0.05, 'metal', BROWN);
    const n = Math.round((a1 - a0) / 0.13);
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0 - 0.035) * i / n;
      caja(x, x + 0.035, 0.03, 2.55, p + 0.005, p + 0.04, 'metal', 0x65554a);
    }
    for (let i = 0; i <= hojas; i++) {
      const x = a0 + (a1 - a0 - 0.08) * i / hojas;
      caja(x, x + 0.08, 0, 2.55, p - 0.015, p + 0.06, 'metal', BROWN);
    }
    pano('frente', a0, a1, 0.1, 0.87, p + 0.045, 'metal', 0x5a4b3f);
  }
  reja(0.55, 1.75, 1);
  reja(2.05, 5.55, 4);

  // ---------- Black shop with graffiti shutter ----------
  const S = F + 0.1;
  caja(5.88, 9.78, 0, 2.97, S, G + 0.05, 'metal', DARK);
  for (let i = 1; i < 12; i++) {
    const y = i * 0.21;
    caja(5.95, 8.75, y, y + 0.02, S - 0.015, S + 0.01, 'metal', 0x25262b);
  }
  // entrance door at the right
  caja(8.78, 8.86, 0, 2.6, S - 0.04, S + 0.02, 'metal', 0x2d2e33);
  ventana('frente', 8.9, 9.7, 0.05, 2.15, S, {vidrio: 0x20262b, marco: 0x2b2c30, nx: 1, ny: 2});
  pano('frente', 8.95, 9.65, 2.22, 2.55, S - 0.02, 'liso', 0x6e2a24);

  // graffiti strokes
  function trazo(pts, g, color) {
    const z = S - 0.03;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * g, ny = dx / l * g;
      cuad([a[0] - nx, a[1] - ny, z], [b[0] - nx, b[1] - ny, z],
        [b[0] + nx, b[1] + ny, z], [a[0] + nx, a[1] + ny, z], 'liso', color);
    }
  }
  const PINK = 0xd5b5bb;
  trazo([[6.75, 1.95], [6.35, 2.0], [6.1, 1.6], [6.15, 0.95], [6.5, 0.7], [6.8, 1.0], [6.75, 1.35], [6.45, 1.35]], 0.045, PINK);
  trazo([[6.95, 0.7], [6.95, 1.8], [7.25, 2.0], [7.45, 1.7], [7.2, 1.4], [7.5, 0.75]], 0.045, PINK);
  trazo([[7.65, 0.8], [7.6, 1.6], [7.85, 1.95], [8.1, 1.6], [8.05, 0.9], [7.8, 0.68], [7.65, 0.8]], 0.045, PINK);
  trazo([[8.6, 1.9], [8.3, 1.85], [8.25, 1.45], [8.55, 1.25], [8.55, 0.85], [8.2, 0.7]], 0.045, PINK);
  trazo([[6.1, 0.52], [7.2, 0.6], [8.6, 0.5]], 0.03, 0xb98f9b);

  // Sign box and round logo
  const B = F - 0.18;
  caja(5.85, 9.8, 2.7, 3.92, B, F + 0.12, 'metal', 0x191b2b);
  function disco(cx, cy, r, z, color) {
    const n = 16;
    for (let i = 0; i < n; i += 2) {
      const t = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
      cuad([cx, cy, z], t(i), t(i + 1), t(i + 2), 'liso', color);
    }
  }
  disco(7.55, 3.32, 0.52, B - 0.015, 0xc9793c);
  disco(7.55, 3.32, 0.45, B - 0.025, 0x20243a);
  pano('frente', 7.12, 7.98, 3.2, 3.44, B - 0.035, 'liso', 0xe6ddd0);
  pano('frente', 7.3, 7.8, 3.52, 3.62, B - 0.035, 'liso', 0xb8443a);
  pano('frente', 7.35, 7.75, 3.02, 3.1, B - 0.035, 'liso', 0xc9793c);
  for (let i = 0; i < 3; i++) {
    pano('frente', 8.5, 9.45 - i * 0.15, 3.5 - i * 0.2, 3.57 - i * 0.2, B - 0.015, 'liso', 0x9296a8);
  }

  // ---------- Pitched fibre-cement roof ----------
  const RY = 7.05, RZ = 7;
  inclinado(X0, X1, 6.22, 0.65, RY, RZ, 'concreto', 0x77736d);
  inclinado(X0, X1, RY, RZ, 6.2, 14, 'concreto', 0x706c66);
  for (let i = 0; i < 24; i++) {
    const x = 0.45 + i * 0.4;
    inclinado(x, x + 0.1, 6.24, 0.65, RY + 0.02, RZ, 'concreto', 0x5f5b56);
    if (x > 5.2) inclinado(x, x + 0.1, RY + 0.02, RZ, 6.22, 14, 'concreto', 0x5b5752);
  }
  caja(X0, X1, RY - 0.06, RY + 0.06, RZ - 0.12, RZ + 0.12, 'concreto', 0x625e59);
  for (const x of [X0, X1]) {
    cuad([x, 6.2, 0.65], [x, 6.2, RZ], [x, RY, RZ], [x, 6.22, 0.65], 'ladrillo', 0x8c6a58);
    cuad([x, 6.2, RZ], [x, 6.2, 14], [x, 6.21, 14], [x, RY, RZ], 'ladrillo', 0x8c6a58);
  }

  // Rough grey rooftop room and black water tank
  caja(X0, 5.2, 6.1, 8.2, 8.2, 14, 'concreto', 0x85827c);
  caja(X0, 5.2, 8.2, 8.3, 8.15, 14, 'concreto', 0x6a6762);
  ventana('fondo', 1.6, 3.6, 6.9, 7.8, 14, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  caja(1.0, 2.1, 8.3, 9.25, 9.2, 10.3, 'liso', 0x222326);
  caja(1.25, 1.85, 9.25, 9.4, 9.45, 10.05, 'liso', 0x2c2d30);

  // ---------- Rear ----------
  rejilla(0.8, 9.6, 3.9, 5.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 14, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
  }, {margenX: 0.45, margenY: 0});
  techo(X0, X1, 14, 22.1, 3.22, 'concreto', 0x77736c);
  // low parapets around the rear roof
  caja(X0, X0 + 0.15, 3.2, 3.65, 14, 23.05, 'ladrillo', 0x96705c);
  caja(X1 - 0.15, X1, 3.2, 3.65, 14, 22.1, 'ladrillo', 0x96705c);
  caja(3.8, X1, 3.2, 3.65, 21.95, 22.1, 'ladrillo', 0x96705c);
  caja(X0, 3.8, 3.2, 3.65, 22.9, 23.05, 'ladrillo', 0x96705c);
  // translucent skylight over the back rooms
  caja(4.2, 7.2, 3.2, 3.45, 16, 19, 'metal', 0x6b6b68);
  techo(4.3, 7.1, 16.1, 18.9, 3.47, 'vidrio', 0x7f8d90);
  // back wall openings
  ventana('fondo', 5.0, 6.8, 1.0, 2.3, 22.1, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  pano('fondo', 7.8, 8.7, 0, 2.1, 22.115, 'metal', BROWN);
}
