export const medidas = { ancho: 48, fondo: 68.3, alto: 21.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5642, LAD2 = 0x8e4d3b, LOSA = 0x5b6152, GRAVA = 0x77746c;
  const VID = 0x8fa5b3, MAR = 0x35332f;
  const H = 2.75, N = 6;
  const L0 = 0.3;   // floor level of the balcony wings
  const R0 = 1.5;   // the right block is staggered about half a level higher
  const TOP = 17.4;

  // brick volume with a gravel roof inside its parapet line
  function vol(x0, x1, y1, z0, z1, color) {
    caja(x0, x1, 0, y1, z0, z1, 'ladrillo', color || LAD);
    if (x1 - x0 > 1 && z1 - z0 > 1) techo(x0 + 0.3, x1 - 0.3, z0 + 0.3, z1 - 0.3, y1 + 0.02, 'concreto', GRAVA);
  }
  // box described relative to a facade: a0..a1 along it, p..q in depth
  function cj(cara, a0, a1, y0, y1, p, q, mat, col) {
    const m = Math.min(p, q), M = Math.max(p, q);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, m, M, mat, col);
    else caja(m, M, y0, y1, a0, a1, mat, col);
  }
  // vertical stack of windows
  function pila(cara, a0, a1, p, base, desde, nx) {
    for (let i = desde || 0; i < N; i++) {
      const y = base + i * H;
      ventana(cara, a0, a1, y + 0.82, y + 2.38, p, { vidrio: VID, marco: MAR, nx: nx || 1, ny: 1 });
    }
  }
  // bay: recessed balconies (a0..am) + wide windows (am..a1) between brick bands
  // p = outer plane, d = depth back to the core wall
  function bahia(cara, a0, am, a1, p, d, cada) {
    const s = (cara === 'frente' || cara === 'izq') ? 1 : -1;
    const q = p + s * d;
    const pv = p + s * 0.3;
    cj(cara, am, a1, 0, TOP - 0.5, pv, q, 'ladrillo', LAD2);
    for (let i = 0; i < N; i++) {
      const y = L0 + i * H;
      cj(cara, a0, a1, i === 0 ? 0 : y - 0.35, y + 0.72, p, q, 'ladrillo', LAD);
      ventana(cara, am + 0.05, a1 - 0.35, y + 0.76, y + 2.36, pv, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
      pano(cara, a0 + 0.15, am - 0.15, y + 0.72, y + 2.3, q - s * 0.03, 'vidrio', 0x71838e);
      baranda(cara, a0 + 0.05, am - 0.05, y + 0.72, p + s * 0.12, { alto: 0.5, color: 0x252525, cada: cada });
    }
    cj(cara, a0, a1, L0 + 5 * H + 2.4, TOP + 0.05, p - s * 0.06, q, 'concreto', LOSA);
  }

  // ---------- FRONT WING, LEFT PART ----------
  vol(18.65, 19.8, 15.5, 8.2, 18.85, LAD2);
  vol(19.8, 30.6, TOP, 8.2, 18.9);
  caja(19.8, 23.5, 0, TOP, 6.9, 8.2, 'ladrillo', LAD);
  caja(23.2, 23.65, TOP - 1, TOP + 0.6, 6.75, 8.6, 'concreto', LOSA);
  bahia('frente', 23.5, 26.6, 30.6, 6.6, 1.6, 0.25);
  // tall slender chimney
  caja(29.8, 30.6, TOP - 0.2, 20.7, 9, 12, 'ladrillo', LAD2);
  caja(29.75, 30.65, 20.7, 20.82, 8.95, 12.05, 'concreto', 0x6b675f);

  // ---------- RECESSED STAIR CORE AND ENTRANCE ----------
  vol(30.6, 32.2, 16.9, 9.5, 19.0, LAD2);
  pila('frente', 30.8, 32.0, 9.5, L0, 1, 1);
  ventana('frente', 30.75, 32.05, 0.05, 2.4, 9.5, { vidrio: 0x5f7078, marco: MAR, nx: 2, ny: 1 });
  caja(30.6, 32.2, 2.65, 2.85, 7.6, 9.5, 'concreto', LOSA);

  // ---------- RIGHT BLOCK, STEPPING FORWARD ----------
  vol(32.2, 36.6, 19.1, 6.2, 19.0);
  vol(36.6, 42.2, 19.1, 4.45, 19.0);
  vol(42.2, 46.8, 19.6, 2.1, 19.0);
  pila('frente', 33.7, 36.3, 6.2, R0, 0, 1);
  pila('frente', 37.4, 39.15, 4.45, R0, 0, 1);
  pila('frente', 39.9, 41.75, 4.45, R0, 0, 1);
  pila('izq', 2.8, 3.6, 42.2, R0, 0, 1);
  pila('der', 5.5, 7.7, 46.8, R0, 0, 1);
  pila('der', 11.5, 14.5, 46.8, R0, 0, 2);
  // dark coping strips
  caja(42.2, 46.8, 19.6, 19.7, 2.1, 2.4, 'concreto', 0x6b5a50);
  caja(36.6, 42.2, 19.1, 19.2, 4.45, 4.75, 'concreto', 0x6b5a50);
  caja(32.2, 36.6, 19.1, 19.2, 6.2, 6.5, 'concreto', 0x6b5a50);

  // left end and rear of the front wing
  pila('izq', 10, 11.8, 18.65, L0, 0, 1);
  // the lower end piece stops at 15.5, below the top window: close it with a brick cap
  caja(18.65, 19.8, 15.5, TOP - 0.1, 9.6, 12.2, 'ladrillo', LAD2);
  pila('fondo', 21, 23.2, 18.9, L0, 0, 1);
  pila('fondo', 25, 27.2, 18.9, L0, 0, 1);

  // ---------- RIGHT REAR WING ----------
  vol(28.7, 45.9, TOP, 19.0, 34.85);
  caja(45.9, 47.3, 0, TOP, 19.0, 20.5, 'ladrillo', LAD);
  caja(45.9, 47.3, 0, TOP, 33.1, 34.85, 'ladrillo', LAD);
  bahia('der', 24.2, 26.8, 20.5, 47.3, 1.4, 0.35 ) === undefined;
  bahia('der', 30.5, 33.1, 26.8, 47.3, 1.4, 0.35) === undefined;
  pila('fondo', 32, 34.4, 34.85, L0, 0, 1);
  pila('fondo', 37, 39.4, 34.85, L0, 0, 1);
  pila('fondo', 42, 44.4, 34.85, L0, 0, 1);
  pila('izq', 22.5, 25, 28.7, L0, 0, 1);
  // chimneys seen from the right-hand street
  caja(43.6, 44.9, TOP - 0.2, 21.4, 21.5, 24.3, 'ladrillo', LAD);
  caja(43.55, 44.95, 21.4, 21.5, 21.45, 24.35, 'concreto', 0x6b675f);
  caja(43.2, 44.9, TOP - 0.2, 19.6, 29, 31, 'ladrillo', LAD);
  caja(43.15, 44.95, 19.6, 19.72, 28.95, 31.05, 'concreto', 0x6b675f);

  // ---------- LEFT REAR WING ----------
  const T2 = 17.6;
  vol(1.9, 4.5, T2, 25.6, 60.2);
  vol(4.5, 8, T2, 27.3, 59.2);
  vol(8, 16.7, T2, 28.95, 56.1);
  vol(16.7, 29.5, T2, 28.95, 45);
  vol(16.7, 30.2, T2, 45, 56.1);
  caja(8, 11, 0, T2, 56.1, 58.1, 'ladrillo', LAD);
  // left facade: solid piers with balcony bays between them
  caja(0.45, 1.9, 0, T2, 25.6, 33, 'ladrillo', LAD);
  caja(0.45, 1.9, 0, T2, 40, 47, 'ladrillo', LAD);
  caja(0.45, 1.9, 0, T2, 54, 60.2, 'ladrillo', LAD);
  bahia('izq', 33, 35.8, 40, 0.45, 1.45, 0.7);
  bahia('izq', 47, 49.8, 54, 0.45, 1.45, 0.7);
  pila('izq', 28.5, 30.7, 0.45, L0, 0, 1);
  pila('izq', 42.4, 44.6, 0.45, L0, 0, 1);
  pila('izq', 56, 58.2, 0.45, L0, 0, 1);
  // front, set far back on the left
  pila('frente', 1.2, 3.6, 25.6, L0, 0, 1);
  pila('frente', 5.2, 7.3, 27.3, L0, 0, 1);
  pila('frente', 9.6, 12.2, 28.95, L0, 0, 1);
  pila('frente', 14.2, 16.8, 28.95, L0, 0, 1);

  // rear block
  vol(16.7, 31, T2, 56.1, 66.4);
  caja(16.7, 17.7, 0, T2, 66.4, 67.8, 'ladrillo', LAD);
  caja(30, 31, 0, T2, 66.4, 67.8, 'ladrillo', LAD);
  bahia('fondo', 17.7, 20.2, 23.85, 67.8, 1.4, 0.7);
  bahia('fondo', 23.85, 26.35, 30, 67.8, 1.4, 0.7);
  pila('fondo', 1.6, 3.8, 60.2, L0, 0, 1);
  pila('fondo', 5.2, 7.3, 59.2, L0, 0, 1);
  pila('fondo', 12.4, 15, 56.1, L0, 0, 1);
  pila('der', 38.5, 41, 29.5, L0, 0, 1);
  pila('der', 49, 51.5, 30.2, L0, 0, 1);
  pila('der', 60, 62.5, 31, L0, 0, 1);

  // chimneys and roof housings
  caja(6, 7.2, T2 - 0.2, 20.4, 34, 36.6, 'ladrillo', LAD2);
  caja(5.95, 7.25, 20.4, 20.52, 33.95, 36.65, 'concreto', 0x6b675f);
  caja(6, 7.2, T2 - 0.2, 20.4, 49, 51.6, 'ladrillo', LAD2);
  caja(5.95, 7.25, 20.4, 20.52, 48.95, 51.65, 'concreto', 0x6b675f);
  caja(23, 24.2, T2 - 0.2, 20.4, 60, 62.6, 'ladrillo', LAD2);
  caja(18.5, 23, T2 - 0.2, 19.9, 38, 43, 'ladrillo', LAD);
  techo(18.7, 22.8, 38.2, 42.8, 19.92, 'concreto', GRAVA);
}
