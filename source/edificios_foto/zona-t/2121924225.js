export const medidas = { ancho: 11.3, fondo: 5.6, alto: 5.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.3, F = 5.6, H = 4.9, D = 5.2, T = 3.5;
  const BLANCO = 0xe9e8ea, LILA = 0xc8b4dc, LILA2 = 0xb9a3cf, NEGRO = 0x1d1c20;
  const GRIS = 0x8f8f8c, ESMERIL = 0x77837d, OSCURO = 0x2c2a2e, ACERO = 0xb9bdbf;

  // ---------- helpers ----------
  // convex polygon with an even number of points, on a plane z = p
  function poligono(pts, cx, cy, p, mat, col){
    const n = pts.length;
    for (let i = 0; i < n; i += 2){
      const a = pts[i], b = pts[(i + 1) % n], c = pts[(i + 2) % n];
      cuad([cx, cy, p], [a[0], a[1], p], [b[0], b[1], p], [c[0], c[1], p], mat, col);
    }
  }
  function disco(cx, cy, r, p, mat, col, n){
    const pts = [];
    for (let i = 0; i < n; i++){
      const t = i / n * Math.PI * 2;
      pts.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]);
    }
    poligono(pts, cx, cy, p, mat, col);
  }
  function redondeado(cx, cy, w, h, r, p, mat, col){
    const pts = [];
    const esq = [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]];
    for (const [sx, sy, q] of esq){
      for (let k = 0; k < 4; k++){
        const t = (q + k / 3) * Math.PI / 2;
        pts.push([cx + sx * (w / 2 - r) + r * Math.cos(t), cy + sy * (h / 2 - r) + r * Math.sin(t)]);
      }
    }
    poligono(pts, cx, cy, p, mat, col);
  }
  function corazon(cx, cy, s, p, col){
    for (const k of [-1, 1]){
      cuad([cx, cy - 0.5 * s, p], [cx + k * 0.5 * s, cy + 0.12 * s, p],
           [cx + k * 0.27 * s, cy + 0.45 * s, p], [cx, cy + 0.22 * s, p], 'liso', col);
    }
  }

  // ---------- main volume ----------
  caja(0, D, 0, 4.45, 1.0, F, 'liso', BLANCO);
  caja(D, W, 0, 4.45, 1.0, F, 'liso', BLANCO);
  // side and rear parapets
  caja(0, 0.18, 4.45, 4.8, 0.25, F, 'liso', BLANCO);
  caja(W - 0.18, W, 4.45, 4.8, 0.25, F, 'liso', BLANCO);
  caja(0.18, W - 0.18, 4.45, 4.65, F - 0.18, F, 'liso', BLANCO);
  caja(D - 0.08, D + 0.08, 4.45, 4.78, 0.25, F - 0.18, 'liso', 0xd5d4d4);
  // roof, gently falling to the back
  inclinado(0.18, D - 0.08, 4.72, 0.25, 4.5, F - 0.18, 'concreto', GRIS);
  inclinado(D + 0.08, W - 0.18, 4.72, 0.25, 4.5, F - 0.18, 'concreto', GRIS);
  for (let i = 1; i < 11; i++){
    const x = i * W / 11;
    if (Math.abs(x - D) < 0.2) continue;
    inclinado(x - 0.04, x + 0.04, 4.74, 0.25, 4.52, F - 0.18, 'concreto', 0x7c7c7a);
  }

  // ---------- front: fascias and pillars ----------
  caja(0, D, T, H, 0, 1.0, 'liso', BLANCO);
  caja(D, W, T, H, 0, 1.0, 'liso', LILA);
  caja(0, 0.35, 0, T, 0, 1.0, 'liso', BLANCO);
  caja(4.92, D, 0, T, 0, 1.0, 'liso', BLANCO);
  caja(D, 5.52, 0, T, 0, 1.0, 'liso', LILA);
  caja(10.78, W, 0, T, 0, 1.0, 'liso', LILA);
  // white painted side of the right corner
  pano('der', 0.12, 1.0, 0, H, W, 'liso', BLANCO);
  // parapet flashing
  caja(0, D, H, H + 0.05, -0.04, 0.3, 'metal', 0xd8d8d8);
  caja(D, W, H, H + 0.05, -0.04, 0.3, 'metal', 0xb8adc2);
  // stone sill
  caja(0, W, 0, 0.1, -0.1, 0.12, 'concreto', 0x9a948a);

  // ---------- left shop: frosted glass front ----------
  caja(0.35, 4.92, 0.1, T, 0.14, 1.0, 'vidrio', ESMERIL);
  caja(0.35, 4.92, T - 0.08, T, 0.06, 0.14, 'metal', 0x8b908f);
  caja(0.35, 4.92, 0.1, 0.2, 0.09, 0.14, 'metal', 0x9da19f);
  for (const x of [1.2, 2.4, 3.65]) caja(x - 0.012, x + 0.012, 0.2, T - 0.08, 0.12, 0.14, 'liso', 0x424a47);
  // aeroplane windows
  const ojos = [[0.79, false], [1.88, true], [3.06, true], [4.3, true]];
  for (const [x, fuerte] of ojos){
    redondeado(x, 1.78, 0.8, 0.98, 0.24, 0.125, 'liso', fuerte ? 0x202423 : 0x66716c);
    redondeado(x, 1.78, 0.74, 0.92, 0.22, 0.115, 'liso', fuerte ? 0x8c9893 : 0x7c8882);
    redondeado(x, 1.78, 0.62, 0.8, 0.19, 0.105, 'liso', fuerte ? 0x202423 : 0x6b7671);
    redondeado(x, 1.76, 0.56, 0.72, 0.17, 0.095, 'vidrio', fuerte ? 0x353d3b : 0x75817b);
    if (fuerte) caja(x - 0.24, x + 0.24, 2.03, 2.07, 0.08, 0.1, 'liso', 0xaab3af);
  }
  // door handles
  for (const x of [2.27, 2.53]){
    caja(x - 0.02, x + 0.02, 0.98, 1.72, 0.02, 0.06, 'metal', ACERO);
    caja(x - 0.015, x + 0.015, 1.1, 1.13, 0.05, 0.14, 'metal', ACERO);
    caja(x - 0.015, x + 0.015, 1.57, 1.6, 0.05, 0.14, 'metal', ACERO);
  }
  aviso('frente', 2.3, 2.46, 1.68, 1.9, 0.11, 'HALE', {fondo: 0x2f62ad, tinta: 0xffffff});

  // logo: map pin and lettering
  const px = 2.12, py = 4.28;
  cuad([px - 0.345, py - 0.1, -0.03], [px, py + 0.02, -0.03], [px + 0.345, py - 0.1, -0.03], [px + 0.02, 3.8, -0.03], 'liso', 0xeda63a);
  disco(px, py, 0.36, -0.035, 'liso', 0xeda63a, 20);
  disco(px, py + 0.02, 0.26, -0.042, 'liso', 0xf1e9e4, 16);
  disco(px, py + 0.02, 0.22, -0.049, 'liso', 0xc93440, 16);
  disco(px + 0.01, py + 0.02, 0.14, -0.056, 'liso', 0xf1e9e4, 14);
  disco(px + 0.02, py + 0.01, 0.095, -0.063, 'liso', 0xc93440, 12);
  aviso('frente', 2.52, 3.68, 3.93, 4.19, -0.015, 'Viaja Fácil', {fondo: BLANCO, tinta: 0x23325f});
  aviso('frente', 1.42, 2.36, 3.54, 3.93, -0.015, 'Colo', {fondo: BLANCO, tinta: 0xeda63a});
  aviso('frente', 2.36, 3.1, 3.54, 3.93, -0.015, 'mb', {fondo: BLANCO, tinta: 0x263b80});
  aviso('frente', 3.1, 3.6, 3.54, 3.93, -0.015, 'ia', {fondo: BLANCO, tinta: 0xc93440});

  // street number plates
  aviso('frente', 4.94, 5.38, 3.04, 3.25, -0.02, '79-38', {fondo: 0x1f5b45, tinta: 0xffffff});
  aviso('frente', 5.0, 5.28, 3.34, 3.42, -0.02, 'LOCAL 2', {fondo: 0x202024, tinta: 0xffffff});

  // ---------- right shop: display window and recessed entrance ----------
  const E = 9.2;
  caja(5.52, E, 0.1, T, 0.14, 1.0, 'vidrio', OSCURO);
  pano('frente', 7.2, E - 0.05, 0.9, T - 0.1, 0.13, 'vidrio', 0x48282c);
  caja(5.52, 10.78, T - 0.06, T, 0.06, 0.16, 'metal', 0x57505c);
  caja(5.52, E, 0.1, 0.16, 0.09, 0.14, 'metal', 0x8c8c8c);
  for (const x of [5.54, 7.2, E - 0.02]) caja(x - 0.015, x + 0.015, 0.16, T - 0.06, 0.1, 0.14, 'metal', 0x77777a);
  // entrance
  caja(E, 10.78, 0, 0.1, 0.12, 1.0, 'concreto', 0x86817b);
  pano('izq', 0.14, 1.0, 0.1, T, 10.775, 'liso', LILA2);
  ventana('frente', E + 0.02, 10.76, 0.1, T - 0.05, 0.99, {vidrio: 0x25232a, marco: 0x4c4652, nx: 2, ny: 1});
  // little hearts on the glass
  const tonos = [0xf0e6ea, 0xe3a9b8, 0xb8394c];
  for (let j = 0; j < 4; j++){
    for (let i = 0; i < 9; i++){
      const x = 5.78 + i * 0.4 + (j % 2) * 0.16;
      const y = 3.22 - j * 0.33 - ((i * 7 + j * 3) % 5) * 0.035;
      if (x > E - 0.12) continue;
      if (j === 2 && x > 7.45 && x < 8.8) continue;
      corazon(x, y, 0.1 + ((i + j) % 3) * 0.015, 0.105, tonos[(i * 2 + j) % 3]);
    }
  }
  aviso('frente', 7.7, 8.55, 2.2, 2.48, 0.115, 'Amor & Vibes', {fondo: 0x48282c, tinta: 0xf25bc8});
  aviso('frente', 5.6, 5.98, 0.24, 0.6, 0.085, 'bold', {fondo: 0x2b4fa3, tinta: 0xffffff});

  // black hearts running down both pilasters
  for (let i = 0; i < 9; i++){
    const y = 2.86 - i * 0.31;
    corazon(5.36 + (i % 2 ? 0.05 : -0.04), y, 0.15, -0.012, NEGRO);
    corazon(11.04 + (i % 2 ? 0.08 : -0.08), y, 0.16, -0.012, NEGRO);
  }

  // SANTO GRIAL sign
  aviso('frente', 6.4, 9.85, 3.92, 4.46, -0.015, 'SANTO GRIAL', {fondo: LILA, tinta: 0x2b2733});
  caja(6.45, 8.05, 3.86, 3.885, -0.03, 0, 'liso', 0x2b2733);
  caja(8.2, 9.8, 3.86, 3.885, -0.03, 0, 'liso', 0x2b2733);
  disco(8.12, 3.87, 0.035, -0.025, 'liso', 0x2b2733, 8);
  // sprig above the lettering
  caja(9.115, 9.135, 4.4, 4.64, -0.03, 0, 'liso', 0x2b2733);
  for (let i = 0; i < 3; i++){
    const y = 4.46 + i * 0.065;
    for (const k of [-1, 1]){
      cuad([9.125, y, -0.03], [9.125 + k * 0.05, y + 0.06, -0.03], [9.125 + k * 0.11, y + 0.06, -0.03], [9.125 + k * 0.06, y + 0.01, -0.03], 'liso', 0x2b2733);
    }
  }

  // black gooseneck lamps
  for (const x of [6.2, 8.1, 10.05]){
    caja(x - 0.06, x + 0.06, H + 0.05, H + 0.09, 0.02, 0.16, 'metal', NEGRO);
    caja(x - 0.022, x + 0.022, H + 0.05, 5.36, 0.07, 0.115, 'metal', NEGRO);
    caja(x - 0.022, x + 0.022, 5.32, 5.365, -0.27, 0.115, 'metal', NEGRO);
    caja(x - 0.022, x + 0.022, 5.16, 5.365, -0.27, -0.225, 'metal', NEGRO);
    const zc = -0.25, n = 10;
    for (let i = 0; i < n; i++){
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const q = (t, r, y) => [x + r * Math.cos(t), y, zc + r * Math.sin(t)];
      cuad(q(a, 0.2, 4.98), q(b, 0.2, 4.98), q(b, 0.12, 5.1), q(a, 0.12, 5.1), 'metal', NEGRO);
      cuad(q(a, 0.12, 5.1), q(b, 0.12, 5.1), q(b, 0.03, 5.2), q(a, 0.03, 5.2), 'metal', NEGRO);
      if (i % 2 === 0) cuad([x, 5.0, zc], q(a, 0.19, 5.0), q(b, 0.19, 5.0), q((i + 2) / n * Math.PI * 2, 0.19, 5.0), 'liso', 0xd9d2bd);
    }
  }
  // small floodlights on the parapet
  for (const x of [5.32, 10.65]){
    caja(x - 0.12, x + 0.12, H + 0.03, H + 0.11, -0.16, 0.06, 'metal', 0x3a3a3e);
    pano('frente', x - 0.1, x + 0.1, H + 0.04, H + 0.1, -0.165, 'liso', 0xd8dadd);
  }
  // dark sensor box over the entrance
  caja(9.62, 9.84, T - 0.05, T + 0.1, -0.1, 0.02, 'metal', NEGRO);

  // round pink blade sign at the right corner
  {
    const cy = 4.0, cz = -0.52, r = 0.42, x0 = 11.08, x1 = 11.2, n = 20;
    const q = (i, x) => {
      const t = i / n * Math.PI * 2;
      return [x, cy + r * Math.sin(t), cz + r * Math.cos(t)];
    };
    for (let i = 0; i < n; i++){
      cuad(q(i, x0), q(i + 1, x0), q(i + 1, x1), q(i, x1), 'liso', 0xb98f88);
      if (i % 2 === 0){
        cuad([x0, cy, cz], q(i, x0), q(i + 1, x0), q(i + 2, x0), 'liso', 0xe3c3c6);
        cuad([x1, cy, cz], q(i, x1), q(i + 1, x1), q(i + 2, x1), 'liso', 0xe3c3c6);
      }
    }
    for (const x of [x0 - 0.01, x1 + 0.01]){
      for (const k of [-1, 1]){
        cuad([x, cy - 0.22, cz], [x, cy + 0.05, cz + k * 0.22], [x, cy + 0.19, cz + k * 0.12], [x, cy + 0.09, cz], 'liso', 0xf5e9ee);
      }
    }
    caja(11.11, 11.17, cy - 0.04, cy + 0.04, -0.16, 0.02, 'metal', 0x6b5f63);
  }

  // ---------- right side (parking lot): plain white wall ----------
  caja(W - 0.02, W, 4.8, 4.84, 0.3, F, 'metal', 0xc9c9c9);
  pano('der', 0.12, F, 0, 0.3, W, 'concreto', 0xb4b2ae);

  // ---------- back: blank wall with small service openings ----------
  ventana('fondo', 1.6, 2.8, 2.2, 3.0, F - 0.06, {vidrio: 0x46525a, marco: 0xc8c8c8, nx: 2, saliente: 0.05});
  ventana('fondo', 7.6, 8.8, 2.2, 3.0, F - 0.06, {vidrio: 0x46525a, marco: 0xc8c8c8, nx: 2, saliente: 0.05});
}
