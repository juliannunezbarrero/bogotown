export const medidas = { ancho: 14.4, fondo: 14.5, alto: 33.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb27c5f, CREMA = 0xcbc3a5, CREMA2 = 0xb9b092, LOSA = 0x9d9580;
  const HIERRO = 0x2f2825, MARCO = 0x4b443c, OSC = 0x4d5a62, CUBIERTA = 0x8b877c;
  const N = 12, H = 2.6, R = N * H, P = R + 0.7;
  const claros = [0xaebabd, 0x8b9ba3, 0xbcc3c1, 0x9aa9ae];

  // ---------- main volumes (H-shaped plan) ----------
  caja(0.1, 14.3, 0, R, 2.3, 5.7, 'concreto', CREMA);
  caja(1.6, 12.8, 0, R, 1.0, 2.3, 'concreto', CREMA);
  caja(4.1, 10.3, 0, R, 5.7, 8.9, 'concreto', CREMA);
  caja(1.6, 12.8, 0, R, 8.9, 13.5, 'concreto', CREMA);
  techo(0.1, 14.3, 2.3, 5.7, R + 0.02, 'concreto', CUBIERTA);
  techo(4.1, 10.3, 5.7, 8.9, R + 0.02, 'concreto', CUBIERTA);
  techo(1.6, 12.8, 8.9, 13.5, R + 0.02, 'concreto', CUBIERTA);

  // ---------- oblique corners ----------
  for (const m of [0, 1]) {
    const X = x => m ? 14.4 - x : x;
    // front: wide brick corner piers
    cuad([X(0.1), 0, 2.3], [X(1.6), 0, 0], [X(1.6), P, 0], [X(0.1), P, 2.3], 'ladrillo', LAD);
    cuad([X(1.6), 0, 0], [X(1.6), 0, 1.0], [X(1.6), P, 1.0], [X(1.6), P, 0], 'ladrillo', LAD);
    cuad([X(1.6), R + 0.03, 0], [X(0.1), R + 0.03, 2.3], [X(1.6), R + 0.03, 2.3], [X(2.4), R + 0.03, 1.0], 'concreto', CUBIERTA);
    // rear: oblique rendered side walls
    cuad([X(0.1), 0, 8.9], [X(1.6), 0, 14.5], [X(1.6), P, 14.5], [X(0.1), P, 8.9], 'concreto', CREMA);
    cuad([X(1.6), 0, 13.5], [X(1.6), 0, 14.5], [X(1.6), P, 14.5], [X(1.6), P, 13.5], 'ladrillo', LAD);
    cuad([X(0.1), 0, 8.9], [X(1.6), 0, 8.9], [X(1.6), P, 8.9], [X(0.1), P, 8.9], 'concreto', CREMA);
    cuad([X(0.1), R + 0.03, 8.9], [X(1.6), R + 0.03, 14.5], [X(2.4), R + 0.03, 13.5], [X(2.4), R + 0.03, 8.9], 'concreto', CUBIERTA);
  }

  // ---------- parapets ----------
  caja(0.1, 0.3, R, P, 2.3, 5.7, 'concreto', CREMA2);
  caja(14.1, 14.3, R, P, 2.3, 5.7, 'concreto', CREMA2);
  caja(0.3, 4.1, R, P, 5.5, 5.7, 'concreto', CREMA2);
  caja(10.3, 14.1, R, P, 5.5, 5.7, 'concreto', CREMA2);
  caja(4.1, 4.3, R, P, 5.7, 8.9, 'concreto', CREMA2);
  caja(10.1, 10.3, R, P, 5.7, 8.9, 'concreto', CREMA2);
  caja(1.6, 4.1, R, P, 8.9, 9.1, 'concreto', CREMA2);
  caja(10.3, 12.8, R, P, 8.9, 9.1, 'concreto', CREMA2);
  // lift and stair housing
  caja(5.6, 8.8, R, R + 1.9, 6.1, 8.6, 'concreto', CREMA2);
  techo(5.6, 8.8, 6.1, 8.6, R + 1.92, 'concreto', CUBIERTA);
  pano('der', 6.8, 7.6, R + 0.05, R + 1.75, 8.82, 'metal', 0x6b6a64);

  // ---------- main and rear facades ----------
  function fachada(cara, zf, s, frontal) {
    const bloque = (x0, x1, y0, y1, d0, d1, mat, col) => {
      const a = zf + s * d0, b = zf + s * d1;
      caja(x0, x1, y0, y1, Math.min(a, b), Math.max(a, b), mat, col);
    };
    const z = d => zf + s * d;
    const vuelo = frontal ? 0.65 : 0;
    const vc = frontal ? 0.1 : 0;
    const paso = frontal ? 0.3 : 0.7;

    // central bay wall, slightly behind the piers
    bloque(5.0, 9.4, 0, R, 0.35, 1.0, 'concreto', CREMA);
    bloque(5.0, 9.4, R, R + 0.8, 0.35, 0.6, 'concreto', CREMA2);
    bloque(5.0, 9.4, R - 0.2, R, 0.05, 0.35, 'concreto', CREMA2);
    bloque(7.1, 7.3, 0, R - 0.2, 0.2, 0.35, 'liso', CREMA2);

    // inner brick piers rising above the roof like chimneys
    for (const x of [3.7, 9.4]) {
      bloque(x, x + 1.3, 0, R + 1.85, 0, 1.6, 'ladrillo', LAD);
      bloque(x - 0.05, x + 1.35, R + 1.85, R + 2.05, 0, 1.65, 'concreto', CREMA2);
      pano(cara, x + 0.3, x + 1.0, R + 1.4, R + 1.65, z(-0.02 * vc * 10), 'liso', 0x3a332e);
    }

    // rendered blocks crowning the balcony bays
    bloque(1.6, 3.7, R - 0.25, R + 1.0, 0, 1.0, 'concreto', CREMA2);
    bloque(10.7, 12.8, R - 0.25, R + 1.0, 0, 1.0, 'concreto', CREMA2);

    for (let k = 0; k < N; k++) {
      const y = k * H;
      // central bay: two wide windows per storey
      ventana(cara, 5.08, 7.08, y + 0.28, y + 2.36, z(0.35),
        {vidrio: claros[(k * 3 + 1) % 4], marco: k === 0 ? CREMA2 : 0x81796a, nx: 2, ny: 1});
      ventana(cara, 7.32, 9.32, y + 0.28, y + 2.36, z(0.35),
        {vidrio: claros[(k * 5 + 2) % 4], marco: k === 0 ? CREMA2 : 0x81796a, nx: 2, ny: 1});
      if (k > 0) {
        bloque(4.93, 9.47, y - 0.16, y + 0.1, -vc, 0.4, 'concreto', LOSA);
        baranda(cara, 4.95, 9.45, y + 0.1, z(-vc + 0.05), {alto: 0.85, color: HIERRO, cada: paso});
      }

      // side bays: balconies on alternate storeys
      const balcon = k >= 2 && k % 2 === 0;
      for (const x of [1.6, 10.7]) {
        if (balcon) {
          ventana(cara, x + 0.25, x + 1.85, y + 0.1, y + 2.25, z(1.0),
            {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
          bloque(x, x + 2.1, y - 0.22, y + 0.08, 0, 1.0, 'concreto', LOSA);
          if (frontal) {
            bloque(x - 0.15, x + 2.25, y - 0.22, y + 0.08, -vuelo, 0, 'concreto', LOSA);
            baranda(cara, x - 0.1, x + 2.2, y + 0.08, z(-vuelo + 0.05), {alto: 0.95, color: HIERRO, cada: paso});
            baranda('izq', -vuelo + 0.05, 0, y + 0.08, x - 0.1, {alto: 0.95, color: HIERRO, cada: paso});
            baranda('der', -vuelo + 0.05, 0, y + 0.08, x + 2.2, {alto: 0.95, color: HIERRO, cada: paso});
          } else {
            baranda(cara, x, x + 2.1, y + 0.08, z(0.06), {alto: 0.95, color: HIERRO, cada: paso});
          }
        } else {
          ventana(cara, x + 0.2, x + 1.9, y + 0.8, y + 2.2, z(1.0),
            {vidrio: claros[(k + (x > 5 ? 1 : 3)) % 4], marco: MARCO, nx: 2, ny: 1});
        }
      }
    }
  }
  fachada('frente', 0, 1, true);
  fachada('fondo', 14.5, -1, false);

  // ---------- side walls and light wells ----------
  for (let k = 0; k < N; k++) {
    const y = k * H;
    // narrow slit windows near the end of the front block's sides
    pano('der', 4.85, 5.2, y + 0.9, y + 2.15, 14.33, 'vidrio', 0x39434a);
    pano('izq', 4.85, 5.2, y + 0.9, y + 2.15, 0.07, 'vidrio', 0x39434a);
    // connecting core
    pano('der', 6.8, 7.7, y + 1.0, y + 2.1, 10.33, 'vidrio', 0x46525a);
    pano('izq', 6.8, 7.7, y + 1.0, y + 2.1, 4.07, 'vidrio', 0x46525a);
    // windows of the rear block, facing the street through the notch
    ventana('frente', 11.35, 13.0, y + 0.85, y + 2.15, 8.9, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
    ventana('frente', 1.4, 3.05, y + 0.85, y + 2.15, 8.9, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
    // slits on the oblique rear side walls
    for (const m of [0, 1]) {
      const X = x => m ? 14.4 - x : x;
      const xo = zz => 0.1 + (zz - 8.9) * 1.5 / 5.6 - 0.04;
      cuad([X(xo(11.2)), y + 0.9, 11.2], [X(xo(12.0)), y + 0.9, 12.0],
           [X(xo(12.0)), y + 2.1, 12.0], [X(xo(11.2)), y + 2.1, 11.2], 'vidrio', 0x46525a);
    }
  }
  // downpipes on the rear block
  caja(13.35, 13.47, 0, R + 0.4, 8.78, 8.92, 'metal', 0xa9ad98);
  caja(0.93, 1.05, 0, R + 0.4, 8.78, 8.92, 'metal', 0xa9ad98);
}
