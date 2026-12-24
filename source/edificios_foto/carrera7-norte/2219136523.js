export const medidas = { ancho: 30.1, fondo: 30.1, alto: 34.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9623f, BR2 = 0x93513a, CR = 0xcfc8b2, CR2 = 0xbdb59e;
  const GL = 0x34414a, FR = 0x3b3733, DK = 0x2a2625, RF = 0x8b857b;
  const N = 11, G = 2.8, H = 2.6;
  const R = G + N * H;      // roof slab level
  const P = R + 0.9;        // parapet top

  // ---------- Main volumes ----------
  caja(0.3, 12, 0, R, 0.3, 29.7, 'ladrillo', BR);
  caja(18, 29.7, 0, R, 0.3, 12, 'ladrillo', BR);
  caja(18, 26.7, 0, R, 12, 18, 'ladrillo', BR);
  caja(18, 29.7, 0, R, 18, 29.7, 'ladrillo', BR);
  caja(12, 18, 0, R, 5, 25, 'concreto', CR2);

  // Roof finishes
  techo(0.5, 11.8, 0.5, 29.5, R + 0.03, 'concreto', RF);
  techo(18.2, 29.5, 0.5, 11.8, R + 0.03, 'concreto', RF);
  techo(18.2, 26.5, 11.8, 18.2, R + 0.03, 'concreto', RF);
  techo(18.2, 29.5, 18.2, 29.5, R + 0.03, 'concreto', RF);
  techo(12, 18, 5, 25, R + 0.03, 'concreto', RF);

  // Parapets
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, R, P, z0, z1, 'ladrillo', BR);
    caja(x0, x1, P, P + 0.08, z0, z1, 'concreto', CR2);
  };
  par(0.3, 12, 0.3, 0.55);
  par(0.3, 12, 29.45, 29.7);
  par(0.3, 0.55, 0.55, 29.45);
  par(11.75, 12, 0.55, 29.45);
  par(18, 29.7, 0.3, 0.55);
  par(18, 29.7, 29.45, 29.7);
  par(18, 18.25, 0.55, 29.45);
  par(29.45, 29.7, 0.55, 12);
  par(29.45, 29.7, 18, 29.45);
  par(26.45, 26.7, 12, 18);
  par(26.7, 29.45, 11.75, 12);
  par(26.7, 29.45, 18, 18.25);

  // ---------- Oblique cream walls between the two brick wings ----------
  const ob = (back, t0, t1, y0, y1, off, mat, col) => {
    const z = t => back ? 29.7 - 0.5 * t + off : 0.3 + 0.5 * t - off;
    cuad([12 + t0, y0, z(t0)], [12 + t1, y0, z(t1)], [12 + t1, y1, z(t1)], [12 + t0, y1, z(t0)], mat, col);
  };
  for (let b = 0; b < 2; b++) {
    const back = b === 1;
    const top = P + 0.6;
    ob(back, 0, 6, 0, top, 0, 'concreto', CR);
    // roof over the oblique wedge
    if (!back) cuad([12, R, 0.3], [18, R, 3.3], [18, R, 5], [12, R, 5], 'concreto', RF);
    else cuad([12, R, 29.7], [18, R, 26.7], [18, R, 25], [12, R, 25], 'concreto', RF);
    // thickness of the raised cream crown
    ob(back, 0, 6, R, top, -0.3, 'concreto', CR);
    const s = back ? -1 : 1, zb = back ? 29.7 : 0.3, ze = back ? 26.7 : 3.3;
    cuad([12, top, zb], [18, top, ze], [18, top, ze + s * 0.3], [12, top, zb + s * 0.3], 'concreto', CR2);
    cuad([12, R, zb], [12, top, zb], [12, top, zb + s * 0.3], [12, R, zb + s * 0.3], 'concreto', CR);
    cuad([18, R, ze], [18, top, ze], [18, top, ze + s * 0.3], [18, R, ze + s * 0.3], 'concreto', CR);
    for (let i = 0; i < N; i++) {
      const y = G + i * H;
      const w = [[0.7, 2.6], [3.4, 5.3]];
      for (let k = 0; k < 2; k++) {
        const a = w[k][0], c = w[k][1], m = (a + c) / 2;
        ob(back, a, c, y + 0.8, y + 2.3, 0.05, 'metal', FR);
        ob(back, a + 0.08, m - 0.03, y + 0.88, y + 2.22, 0.09, 'vidrio', GL);
        ob(back, m + 0.03, c - 0.08, y + 0.88, y + 2.22, 0.09, 'vidrio', GL);
      }
      ob(back, 0, 6, y - 0.04, y + 0.04, 0.03, 'liso', CR2);
    }
    // entrance hall
    ob(back, 1.2, 5.0, 0, 2.55, 0.05, 'metal', DK);
    ob(back, 1.35, 2.45, 0.1, 2.4, 0.09, 'vidrio', GL);
    ob(back, 2.55, 3.65, 0.1, 2.4, 0.09, 'vidrio', GL);
    ob(back, 3.75, 4.85, 0.1, 2.4, 0.09, 'vidrio', GL);
  }
  // cream return of the right wing beside the entrance
  caja(17.93, 19, 0, P + 0.6, 0.18, 3.3, 'concreto', CR);
  caja(17.93, 19, 0, P + 0.6, 26.7, 29.82, 'concreto', CR);

  // ---------- Window stacks ----------
  // Cream strip projecting d from the wall, with a window on every floor
  const stack = (cara, a0, a1, p, d, nx, ground) => {
    const neg = cara === 'frente' || cara === 'izq';
    const q = neg ? p - d : p + d;
    const lo = neg ? q : p - 0.1, hi = neg ? p + 0.1 : q;
    const yb = ground ? 0.5 : G + 0.1, yt = R - 0.12;
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, yb, yt, lo, hi, 'concreto', CR);
    else caja(lo, hi, yb, yt, a0, a1, 'concreto', CR);
    for (let i = ground ? -1 : 0; i < N; i++) {
      const y = G + i * H;
      ventana(cara, a0 + 0.12, a1 - 0.12, y + 0.9, y + 2.35, q,
        {vidrio: GL, marco: FR, grosor: 0.06, saliente: 0.04, nx: nx, ny: 1});
    }
  };
  // Separate pale-framed windows directly in the brick
  const loose = (cara, a0, a1, p, nx) => {
    for (let i = -1; i < N; i++) {
      const y = G + i * H;
      ventana(cara, a0, a1, y + 0.9, y + 2.3, p,
        {vidrio: GL, marco: CR, grosor: 0.13, saliente: 0.08, nx: nx, ny: 1});
    }
  };

  // Main facade
  stack('frente', 5.8, 8.6, 0.3, 0.12, 2, false);
  stack('frente', 19, 21.6, 0.3, 0.12, 2, true);
  stack('frente', 23, 25, 0.3, 0.12, 2, true);
  stack('frente', 26.7, 28.6, 0.3, 0.12, 2, true);

  // Left side
  stack('izq', 0.7, 3.4, 0.3, 0.2, 2, true);
  loose('izq', 5.6, 6.7, 0.3, 1);
  stack('izq', 8.4, 11.4, 0.3, 0.24, 2, true);
  loose('izq', 13.2, 14.3, 0.3, 1);
  loose('izq', 15.7, 16.8, 0.3, 1);
  stack('izq', 18.6, 21.6, 0.3, 0.24, 2, true);
  loose('izq', 23.3, 24.4, 0.3, 1);
  stack('izq', 26.6, 29.3, 0.3, 0.2, 2, true);

  // Right side, with its recessed bay
  loose('der', 2.2, 4.6, 29.7, 2);
  loose('der', 7.6, 10, 29.7, 2);
  stack('der', 12.7, 14.7, 26.7, 0.2, 2, true);
  stack('der', 15.3, 17.3, 26.7, 0.2, 2, true);
  loose('der', 20, 22.4, 29.7, 2);
  loose('der', 25.4, 27.8, 29.7, 2);

  // Back
  stack('fondo', 2, 4.4, 29.7, 0.12, 2, true);
  stack('fondo', 7, 9.6, 29.7, 0.12, 2, true);
  stack('fondo', 19.2, 21.8, 29.7, 0.12, 2, true);
  stack('fondo', 25.2, 27.8, 29.7, 0.12, 2, true);

  // ---------- Ground floor, main street ----------
  // garage gate and its frame
  caja(5.2, 5.6, 0, 2.7, 0.16, 0.4, 'concreto', CR);
  caja(10.9, 11.3, 0, 2.7, 0.16, 0.4, 'concreto', CR);
  caja(5.2, 11.3, 2.45, 2.75, 0.16, 0.4, 'concreto', CR);
  pano('frente', 5.6, 10.9, 0, 2.45, 0.27, 'metal', DK);
  for (let i = 1; i < 14; i++) {
    const x = 5.6 + i * 5.3 / 14;
    caja(x - 0.025, x + 0.025, 0, 2.45, 0.2, 0.31, 'metal', 0x4a3a34);
  }
  ventana('frente', 1.6, 3.8, 0.95, 2.2, 0.3, {vidrio: GL, marco: CR, grosor: 0.12, nx: 2, ny: 1});
  // darker brick plinth
  caja(0.2, 5.2, 0, 0.45, 0.2, 0.4, 'ladrillo', BR2);
  caja(19, 29.8, 0, 0.45, 0.2, 0.4, 'ladrillo', BR2);
  caja(0.2, 0.4, 0, 0.45, 0.4, 29.7, 'ladrillo', BR2);
  caja(29.6, 29.8, 0, 0.45, 0.4, 12, 'ladrillo', BR2);
  caja(29.6, 29.8, 0, 0.45, 18, 29.7, 'ladrillo', BR2);

  // ---------- Rooftop machine room ----------
  caja(12.5, 17.5, R, R + 3.0, 11, 19, 'ladrillo', BR);
  caja(12.35, 17.65, R + 3.0, R + 3.2, 10.85, 19.15, 'concreto', CR2);
  ventana('frente', 14, 16, R + 1.3, R + 2.3, 11, {vidrio: GL, marco: FR, nx: 2, ny: 1});
  pano('fondo', 14.4, 15.4, R + 0.05, R + 2.15, 19.02, 'metal', 0x5a5751);
  caja(3.5, 5.5, R, R + 0.7, 13, 16, 'concreto', CR2);
  caja(22, 24, R, R + 0.7, 13.5, 16.5, 'concreto', CR2);
}
