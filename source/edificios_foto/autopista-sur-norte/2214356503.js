export const medidas = { ancho: 10, fondo: 18.7, alto: 5.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x2a3fc0, BLANCO = 0xe6e8ea, PARED = 0xc9ccce, NEGRO = 0x0d111c;
  const VID = 0x2c353b, GRIS = 0xb3b7b9, NOCHE = 0x12357f, SOMBRA = 0xb4b8bb;
  const X0 = 0.25, X1 = 9.75, F = 18.7, L = 5.5; // L = length of the exposed side fronts

  // ---------- Massing ----------
  caja(X0, 6.5, 0, 2.7, 0, 1.2, 'liso', AZUL);
  caja(9.25, X1, 0, 2.7, 0, 1.2, 'liso', AZUL);
  caja(X0, X1, 0, 2.7, 1.2, L, 'liso', AZUL);
  caja(X0, X1, 0, 2.7, L, F, 'concreto', PARED);
  caja(X0, X1, 2.7, 3.0, 0, L, 'liso', AZUL);
  caja(X0, X1, 2.7, 3.0, L, F, 'concreto', PARED);
  caja(X0, X1, 3.0, 5.1, 0, F, 'liso', PARED);

  // Parapet, coping and roof
  caja(X0, X1, 5.1, 5.62, 0, 0.18, 'liso', PARED);
  caja(X0, X1, 5.1, 5.62, F - 0.18, F, 'liso', PARED);
  caja(X0, X0 + 0.18, 5.1, 5.62, 0.18, F - 0.18, 'liso', PARED);
  caja(X1 - 0.18, X1, 5.1, 5.62, 0.18, F - 0.18, 'liso', PARED);
  caja(X0 - 0.04, X1 + 0.04, 5.62, 5.7, -0.04, 0.22, 'metal', 0xdfe2e3);
  caja(X0 - 0.04, X1 + 0.04, 5.62, 5.7, F - 0.22, F, 'metal', 0xdfe2e3);
  caja(X0 - 0.04, X0 + 0.22, 5.62, 5.7, 0.22, F - 0.22, 'metal', 0xdfe2e3);
  caja(X1 - 0.22, X1 + 0.04, 5.62, 5.7, 0.22, F - 0.22, 'metal', 0xdfe2e3);
  techo(X0 + 0.18, X1 - 0.18, 0.18, F - 0.18, 5.12, 'concreto', 0x8d9092);
  for (let i = 0; i < 6; i++) {
    const z = 2.5 + i * 2.7;
    caja(X0 + 0.18, X1 - 0.18, 5.1, 5.17, z, z + 0.08, 'metal', 0x9da1a3);
  }
  caja(6.8, 7.8, 5.1, 5.6, 11, 11.9, 'metal', 0xb9bcbd);

  // Sheet seams on the white cladding
  for (let i = 1; i < 19; i++) {
    const x = X0 + i * 0.5;
    pano('frente', x, x + 0.025, 4.32, 5.6, -0.012, 'liso', SOMBRA);
  }
  for (let i = 1; i < 37; i++) {
    const z = i * 0.5, y = z < 5.45 ? 4.32 : 3.05;
    pano('izq', z, z + 0.025, y, 5.6, X0 - 0.012, 'liso', SOMBRA);
    pano('der', z, z + 0.025, y, 5.6, X1 + 0.012, 'liso', SOMBRA);
  }

  // ---------- Projecting sign fascia, wrapping three sides ----------
  const S0 = 3.0, S1 = 4.15, ZS = 5.4;
  caja(0, 10, S0, S1, -0.25, 0, 'liso', NEGRO);
  caja(0, X0, S0, S1, 0, ZS, 'liso', NEGRO);
  caja(X1, 10, S0, S1, 0, ZS, 'liso', NEGRO);
  // sloping flashing over the fascia
  cuad([0, S1, -0.25], [10, S1, -0.25], [X1, 4.3, 0], [X0, 4.3, 0], 'metal', 0xd5d8da);
  cuad([0, S1, -0.25], [X0, 4.3, 0], [X0, 4.3, ZS], [0, S1, ZS], 'metal', 0xd5d8da);
  cuad([10, S1, -0.25], [X1, 4.3, 0], [X1, 4.3, ZS], [10, S1, ZS], 'metal', 0xd5d8da);

  // Front sign: blue planet-like glow made of stacked arcs
  const FP = -0.25;
  function arco(xa, xb, base, alto, z, color) {
    const n = 14;
    for (let i = 0; i < n; i++) {
      const u0 = i / n, u1 = (i + 1) / n;
      const h0 = alto * Math.sin(Math.PI * u0), h1 = alto * Math.sin(Math.PI * u1);
      cuad([xa + (xb - xa) * u0, base, z], [xa + (xb - xa) * u1, base, z],
           [xa + (xb - xa) * u1, base + h1, z], [xa + (xb - xa) * u0, base + h0, z], 'liso', color);
    }
  }
  arco(0.2, 7.6, S0 + 0.02, 1.0, FP - 0.008, 0x10285f);
  arco(0.6, 7.2, S0 + 0.02, 0.86, FP - 0.014, NOCHE);
  arco(1.0, 6.9, S0 + 0.02, 0.68, FP - 0.02, 0x0f2352);

  // "Punto de Fabrica" round badge
  function disco(cx, cy, r, z, color) {
    const n = 20;
    for (let i = 0; i < n; i += 2) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n, c = (i + 2) * 2 * Math.PI / n;
      cuad([cx, cy, z], [cx + r * Math.cos(a), cy + r * Math.sin(a), z],
           [cx + r * Math.cos(b), cy + r * Math.sin(b), z],
           [cx + r * Math.cos(c), cy + r * Math.sin(c), z], 'liso', color);
    }
  }
  disco(1.5, 3.575, 0.53, FP - 0.028, 0xf2f4f6);
  disco(1.5, 3.575, 0.48, FP - 0.036, NEGRO);
  aviso('frente', 1.16, 1.84, 3.7, 3.88, FP - 0.044, 'Punto', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 1.3, 1.7, 3.51, 3.67, FP - 0.044, 'de', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 1.1, 1.9, 3.29, 3.48, FP - 0.044, 'Fábrica', {fondo: NEGRO, tinta: 0xffffff});

  // Main logo and slogan
  aviso('frente', 3.45, 4.15, 3.2, 3.98, FP - 0.03, 'S', {fondo: 0xf4f6f8, tinta: 0x1b3f9c});
  aviso('frente', 4.2, 6.1, 3.6, 3.98, FP - 0.03, 'UEÑO', {fondo: NOCHE, tinta: 0xffffff});
  aviso('frente', 4.2, 6.5, 3.2, 3.58, FP - 0.03, 'IMPERIAL', {fondo: NOCHE, tinta: 0xffffff});
  aviso('frente', 7.4, 9.5, 3.6, 3.86, FP - 0.03, 'Calidad y Comodidad', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 7.4, 9.5, 3.32, 3.58, FP - 0.03, 'Para Su Descanso', {fondo: NEGRO, tinta: 0xffffff});

  // Side signs: logo over blue glow, white contact strip below
  function letreroLateral(cara, p, s) {
    const q = d => p + s * d;
    // text reads left to right: on 'der' z grows to the right, on 'izq' to the left
    const r = (a, b) => cara === 'der' ? [a, b] : [5.15 - b, 5.15 - a];
    const put = (a, b, y0, y1, d, t, o) => { const k = r(a, b); aviso(cara, k[0], k[1], y0, y1, q(d), t, o); };
    let k = r(0.8, 4.7);
    pano(cara, k[0], k[1], 3.27, 4.08, q(0.008), 'liso', 0x10285f);
    k = r(1.1, 4.4);
    pano(cara, k[0], k[1], 3.27, 4.0, q(0.014), 'liso', NOCHE);
    pano(cara, -0.2, ZS - 0.05, 3.08, 3.22, q(0.012), 'liso', 0xe9ecef);
    put(1.3, 1.95, 3.3, 3.98, 0.025, 'S', {fondo: 0xf4f6f8, tinta: 0x1b3f9c});
    put(2.0, 3.7, 3.65, 3.98, 0.025, 'UEÑO', {fondo: NOCHE, tinta: 0xffffff});
    put(2.0, 4.1, 3.3, 3.63, 0.025, 'IMPERIAL', {fondo: NOCHE, tinta: 0xffffff});
  }
  letreroLateral('der', 10, 1);
  letreroLateral('izq', 0, -1);

  // Floodlights standing on the fascia
  caja(5.2, 5.26, 4.12, 4.5, -0.2, -0.14, 'metal', 0x3a3d40);
  caja(4.7, 5.75, 4.45, 4.54, -0.3, -0.12, 'metal', 0x2c2f32);
  caja(0.1, 0.16, 4.12, 4.5, 1.7, 1.76, 'metal', 0x3a3d40);
  caja(0.03, 0.22, 4.45, 4.54, 1.25, 2.2, 'metal', 0x2c2f32);
  caja(9.84, 9.9, 4.12, 4.5, 1.7, 1.76, 'metal', 0x3a3d40);
  caja(9.78, 9.97, 4.45, 4.54, 1.25, 2.2, 'metal', 0x2c2f32);

  // ---------- Ground floor ----------
  // security-grille slats seen against the glass
  function lamas(cara, a0, a1, y0, y1, p, paso) {
    for (let y = y0; y < y1; y += paso) pano(cara, a0, a1, y, y + 0.03, p, 'liso', GRIS);
  }
  const marco = {vidrio: VID, marco: BLANCO, grosor: 0.07};
  function vitrina(cara, a0, a1, p, nx) {
    ventana(cara, a0, a1, 1.05, 2.6, p, {...marco, nx: nx, ny: 1});
    ventana(cara, a0, a1, 0.35, 1.05, p, {...marco, nx: nx, ny: 1});
  }

  // Front: large 3-pane window, 2-pane window, recessed entrance
  caja(0.55, 3.6, 0, 0.35, -0.05, 0, 'liso', BLANCO);
  vitrina('frente', 0.55, 3.6, 0, 3);
  caja(4.0, 6.25, 0, 0.35, -0.05, 0, 'liso', BLANCO);
  vitrina('frente', 4.0, 6.25, 0, 2);
  lamas('frente', 4.1, 5.07, 1.25, 2.5, -0.045, 0.17);
  caja(3.68, 3.92, 0, 2.7, -0.06, 0, 'liso', AZUL);

  // Entrance: tiled floor, side trims, glazed back with folding grille
  caja(6.5, 9.25, 0, 0.08, 0, 1.2, 'liso', 0x7a4a35);
  pano('frente', 6.5, 9.25, 0.0, 0.08, -0.01, 'liso', 0xc9a227);
  ventana('frente', 6.55, 9.2, 0.1, 2.65, 1.2, {vidrio: 0x23292d, marco: BLANCO, nx: 3, ny: 1});
  lamas('frente', 6.65, 7.4, 0.3, 2.55, 1.155, 0.17);
  caja(6.44, 6.52, 0, 2.7, -0.05, 0.05, 'liso', BLANCO);
  caja(9.22, 9.3, 0, 2.7, -0.05, 0.05, 'liso', BLANCO);
  caja(6.44, 9.3, 2.62, 2.7, -0.05, 0.05, 'liso', BLANCO);

  // Right side: narrow door by the corner, then the wide shop window
  ventana('der', 0.5, 1.6, 0.05, 2.65, X1, {...marco, grosor: 0.09, nx: 1, ny: 1});
  pano('der', 0.58, 1.52, 0.95, 1.03, X1 + 0.05, 'liso', BLANCO);
  lamas('der', 0.6, 1.5, 0.25, 2.5, X1 + 0.045, 0.17);
  caja(X1, X1 + 0.06, 0, 0.35, 1.7, 5.25, 'liso', BLANCO);
  vitrina('der', 1.7, 5.25, X1, 3);
  lamas('der', 4.12, 5.15, 1.2, 2.5, X1 + 0.045, 0.17);
  caja(X1, X1 + 0.08, 0, 2.7, 5.27, 5.42, 'liso', BLANCO);
  caja(X1, X1 + 0.08, 0, 2.7, 1.58, 1.72, 'liso', BLANCO);

  // Left side: barred white door near the corner, then the window
  ventana('izq', 0.65, 2.1, 0.05, 2.65, X0, {...marco, grosor: 0.1, nx: 2, ny: 1});
  lamas('izq', 0.77, 1.98, 0.25, 2.5, X0 - 0.045, 0.17);
  caja(X0 - 0.06, X0, 0, 0.35, 2.4, 5.2, 'liso', BLANCO);
  vitrina('izq', 2.4, 5.2, X0, 3);
  lamas('izq', 2.5, 5.1, 1.2, 2.5, X0 - 0.045, 0.17);

  // Back: plain service wall
  ventana('fondo', 1.6, 3.2, 1.4, 2.5, F - 0.07, {...marco, nx: 2, ny: 1, saliente: 0.05});
  pano('fondo', 1.6, 3.2, 1.3, 1.4, F + 0.0, 'liso', BLANCO);
  pano('fondo', 6.6, 7.6, 0, 2.2, F + 0.0, 'metal', 0x7d8286);
}
