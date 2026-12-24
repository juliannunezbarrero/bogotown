export const medidas = { ancho: 27.5, fondo: 22.8, alto: 46.2 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9654a, BR2 = 0x9c5b42, BEIGE = 0xb8ad97, GL = 0x5d6d77, GD = 0x3c474e;
  const FR = 0xd9d9d4, DK = 0x413f3e, GRAVA = 0x8b8780;
  const Y0 = 6.5, FH = 2.75, N = 13;
  const H = Y0 + FH * N;      // top slab
  const T = H + 0.85;         // parapet top
  const POD = Y0 + FH;        // top of the blank brick podium
  const LOW = Y0 + FH * 10;   // lower rear step
  const y = i => Y0 + FH * i;

  // ---------- main volumes ----------
  // front-left wing (oblique left wall)
  caja(3.1, 5.0, 0, T, 0, 10.6, 'ladrillo', BR);
  caja(5.0, 7.6, 0, T, 3.0, 10.6, 'ladrillo', BR);
  const ox = z => 0.1 + z * 0.272;
  pano('frente', 0.1, 3.1, 0, T, 0, 'ladrillo', BR);
  cuad([ox(0), 0, 0], [ox(10.6), 0, 10.6], [ox(10.6), T, 10.6], [ox(0), T, 0], 'ladrillo', BR2);
  pano('fondo', ox(10.6), 3.1, 0, T, 10.6, 'ladrillo', BR);
  cuad([ox(0), T, 0], [3.1, T, 0], [3.1, T, 10.6], [ox(10.6), T, 10.6], 'concreto', GRAVA);
  // recessed middle of the main facade
  caja(7.6, 8.6, 0, T, 3.0, 8.9, 'ladrillo', BR);
  caja(8.6, 12.3, 0, T, 4.6, 8.9, 'ladrillo', BR2);
  caja(12.3, 17.9, 0, T, 3.6, 8.9, 'ladrillo', BR);
  caja(17.9, 21.2, 0, T, 6.3, 18.1, 'ladrillo', BR2);
  // ground walls under the balcony columns
  caja(8.6, 12.3, 0, Y0 - 0.25, 3.2, 4.6, 'ladrillo', BR);
  caja(17.9, 21.2, 0, Y0 - 0.25, 4.9, 6.3, 'ladrillo', BR);
  // rear bar and rear-left wing
  caja(7.6, 13.0, 0, T, 14.9, 20.5, 'ladrillo', BR);
  caja(13.0, 17.9, 0, T, 14.9, 18.1, 'ladrillo', BR);
  caja(0.8, 7.6, 0, T, 15.3, 22.65, 'ladrillo', BR);
  // right tower
  caja(21.2, 24.8, POD, T, 1.1, 17.5, 'ladrillo', BR);
  caja(24.8, 26.0, POD, T, 4.4, 17.5, 'ladrillo', BR);
  caja(26.0, 27.4, POD, T, 4.4, 9.0, 'ladrillo', BR);
  caja(26.0, 27.4, POD, T, 12.0, 17.5, 'ladrillo', BR);
  // lower rear step of the right tower
  caja(21.2, 27.3, 0, LOW + 0.6, 17.5, 21.7, 'ladrillo', BR);

  // ---------- blank podium with curved corner ----------
  caja(21.2, 24.2, 0, POD, 0.6, 17.5, 'ladrillo', BR);
  caja(24.2, 27.5, 0, POD, 4.6, 17.5, 'ladrillo', BR);
  const arc = [[24.2, 0.6], [25.8, 0.85], [26.9, 1.5], [27.5, 3.0], [27.5, 4.6]];
  for (let k = 0; k < 4; k++) {
    const a = arc[k], b = arc[k + 1];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], POD, b[1]], [a[0], POD, a[1]], 'ladrillo', BR);
    cuad([24.2, POD, 4.6], [a[0], POD, a[1]],
      [(a[0] + b[0]) / 2, POD, (a[1] + b[1]) / 2], [b[0], POD, b[1]], 'concreto', BEIGE);
  }
  ventana('frente', 22.2, 23.1, 6.7, 7.5, 0.6, { vidrio: 0x24282a, marco: DK, nx: 3 });

  // ---------- splayed corner bay windows ----------
  function bay(pts, inner, i0) {
    for (let k = 0; k < pts.length - 1; k++) {
      const a = pts[k], b = pts[k + 1];
      const q = (t0, t1, ya, yb, m, c) => {
        const xa = a[0] + (b[0] - a[0]) * t0, za = a[1] + (b[1] - a[1]) * t0;
        const xb = a[0] + (b[0] - a[0]) * t1, zb = a[1] + (b[1] - a[1]) * t1;
        cuad([xa, ya, za], [xb, ya, zb], [xb, yb, zb], [xa, yb, za], m, c);
      };
      q(0, 1, i0 === 0 ? 0 : y(i0), y(i0) + 0.75, 'ladrillo', BR);
      for (let i = i0; i < N; i++) {
        const s = y(i) + 0.75, e = y(i) + 2.3;
        q(0, 1, s, s + 0.08, 'metal', FR);
        q(0, 1, e - 0.08, e, 'metal', FR);
        q(0, 0.05, s + 0.08, e - 0.08, 'metal', FR);
        q(0.95, 1, s + 0.08, e - 0.08, 'metal', FR);
        q(0.05, 0.95, s + 0.08, e - 0.08, 'vidrio', GL);
        q(0, 1, e, i === N - 1 ? T : y(i + 1) + 0.75, 'ladrillo', BR);
      }
    }
    const p = pts.map(v => [v[0], T, v[1]]);
    cuad(p[0], p[1], p[2], p[3], 'concreto', GRAVA);
    cuad([inner[0], T, inner[1]], p[0],
      [(p[0][0] + p[3][0]) / 2, T, (p[0][2] + p[3][2]) / 2], p[3], 'concreto', GRAVA);
  }
  bay([[24.8, 1.1], [26.6, 1.6], [27.4, 3.0], [27.4, 4.4]], [24.8, 4.4], 1);
  bay([[5.0, 0], [6.9, 0.4], [7.6, 1.4], [7.6, 3.0]], [5.0, 3.0], 0);

  // ---------- cheap windows for hidden sides ----------
  function simple(cara, a0, a1, y0, y1, p) {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    pano(cara, a0, a1, y0, y1, p + s * 0.03, 'metal', FR);
    pano(cara, a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, p + s * 0.05, 'vidrio', GL);
  }

  // ---------- storeys ----------
  const w2 = { vidrio: GL, marco: FR, nx: 2 };
  const w1 = { vidrio: GD, marco: FR };
  for (let i = 0; i < N; i++) {
    const b = y(i), s = b + 0.95, e = b + 2.25;

    // main facade
    ventana('frente', 0.9, 2.3, s, e, 0, w2);
    ventana('frente', 13.0, 13.7, s + 0.35, e, 3.6, w1);
    ventana('frente', 14.7, 16.7, s, e, 3.6, w2);
    if (i > 0) ventana('frente', 22.2, 24.1, s, e, 1.1, w2);

    // balcony columns of the main facade
    caja(8.6, 12.3, b - 0.25, b, 3.2, 4.6, 'concreto', BEIGE);
    caja(8.6, 12.3, b, b + 0.85, 3.2, 3.35, 'concreto', BEIGE);
    caja(8.6, 12.3, b + 1.02, b + 1.07, 3.24, 3.3, 'metal', DK);
    ventana('frente', 9.0, 11.9, b + 0.05, b + 2.25, 4.6, { vidrio: GD, marco: DK, nx: 3 });
    caja(17.9, 21.2, b - 0.25, b, 4.9, 6.3, 'concreto', BEIGE);
    caja(17.9, 21.2, b, b + 0.85, 4.9, 5.05, 'concreto', BEIGE);
    caja(17.9, 21.2, b + 1.02, b + 1.07, 4.94, 5.0, 'metal', DK);
    ventana('frente', 18.2, 20.9, b + 0.05, b + 2.25, 6.3, { vidrio: GD, marco: DK, nx: 3 });

    // right side
    if (i > 0) {
      ventana('der', 5.2, 6.8, s, e, 27.4, w2);
      ventana('der', 7.5, 8.2, s + 0.35, e, 27.4, w1);
      ventana('der', 13.0, 14.6, s, e, 27.4, w2);
      ventana('der', 15.5, 16.4, s + 0.2, e, 27.4, w1);
      caja(26.0, 27.4, b - 0.25, b, 9.0, 12.0, 'concreto', BEIGE);
      caja(27.25, 27.4, b, b + 0.85, 9.0, 12.0, 'concreto', BEIGE);
      caja(27.3, 27.36, b + 1.02, b + 1.07, 9.0, 12.0, 'metal', DK);
      ventana('der', 9.4, 11.6, b + 0.05, b + 2.25, 26.0, { vidrio: GD, marco: DK, nx: 2 });
    }
    if (i < 10) {
      ventana('der', 18.7, 20.3, s, e, 27.3, w2);
      simple('fondo', 22.4, 24.0, s, e, 21.7);
      simple('fondo', 25.0, 26.3, s, e, 21.7);
    } else {
      simple('fondo', 22.4, 24.0, s, e, 17.5);
      simple('fondo', 25.0, 26.3, s, e, 17.5);
    }

    // back
    simple('fondo', 1.8, 3.6, s, e, 22.65);
    simple('fondo', 4.8, 6.6, s, e, 22.65);
    simple('fondo', 8.6, 9.4, s + 0.35, e, 20.5);
    simple('fondo', 10.4, 12.2, s, e, 20.5);
    simple('fondo', 14.0, 15.8, s, e, 18.1);
    simple('fondo', 18.4, 20.4, s, e, 18.1);

    // left side and side court
    simple('izq', 16.6, 18.2, s, e, 0.8);
    simple('izq', 19.6, 21.2, s, e, 0.8);
    simple('izq', 10.9, 12.7, s, e, 17.9);
    simple('fondo', 4.2, 6.0, s, e, 10.6);
    simple('fondo', 9.2, 11.0, s, e, 8.9);
    simple('fondo', 13.6, 15.4, s, e, 8.9);
    simple('frente', 3.0, 4.8, s, e, 15.3);
    simple('frente', 9.2, 11.0, s, e, 14.9);
    simple('frente', 13.6, 15.4, s, e, 14.9);
    for (let k = 0; k < 2; k++) {
      const z0 = 2.4 + k * 4.2, z1 = z0 + 1.7;
      cuad([ox(z0) - 0.03, s, z0], [ox(z1) - 0.03, s, z1],
        [ox(z1) - 0.03, e, z1], [ox(z0) - 0.03, e, z0], 'metal', FR);
      const g0 = z0 + 0.08, g1 = z1 - 0.08;
      cuad([ox(g0) - 0.05, s + 0.08, g0], [ox(g1) - 0.05, s + 0.08, g1],
        [ox(g1) - 0.05, e - 0.08, g1], [ox(g0) - 0.05, e - 0.08, g0], 'vidrio', GL);
    }
  }

  // caps over the balcony columns
  caja(8.6, 12.3, H - 0.25, T, 3.2, 4.6, 'ladrillo', BR);
  caja(17.9, 21.2, H - 0.25, T, 4.9, 6.3, 'ladrillo', BR);
  caja(26.0, 27.4, H - 0.25, T, 9.0, 12.0, 'ladrillo', BR);

  // ---------- ground level ----------
  ventana('frente', 13.4, 16.4, 0.05, 2.6, 3.6, { vidrio: GD, marco: DK, nx: 4 });
  caja(13.1, 16.6, 2.75, 2.95, 3.2, 3.6, 'concreto', BEIGE);
  ventana('frente', 13.6, 16.2, 4.2, 5.2, 3.6, { vidrio: GD, marco: DK, nx: 3 });
  ventana('frente', 0.9, 2.3, 3.6, 4.9, 0, w2);
  ventana('frente', 9.4, 11.5, 3.6, 4.9, 3.2, w2);

  // ---------- roof ----------
  techo(3.3, 7.4, 3.2, 10.4, T + 0.02, 'concreto', GRAVA);
  techo(7.8, 17.7, 4.8, 8.7, T + 0.02, 'concreto', GRAVA);
  techo(18.1, 21.0, 6.5, 17.9, T + 0.02, 'concreto', GRAVA);
  techo(21.4, 24.6, 1.4, 17.3, T + 0.02, 'concreto', GRAVA);
  techo(24.6, 27.2, 4.6, 17.3, T + 0.02, 'concreto', GRAVA);
  techo(7.8, 12.8, 15.1, 20.3, T + 0.02, 'concreto', GRAVA);
  techo(12.8, 17.7, 15.1, 17.9, T + 0.02, 'concreto', GRAVA);
  techo(1.0, 7.4, 15.5, 22.4, T + 0.02, 'concreto', GRAVA);
  techo(21.4, 27.1, 17.7, 21.5, LOW + 0.62, 'concreto', GRAVA);

  // dark set-back crown and terrace railings
  caja(21.6, 27.0, T, T + 0.55, 4.7, 17.1, 'metal', DK);
  baranda('der', 4.8, 17.0, T + 0.55, 26.9, { alto: 0.9, color: DK, vidrio: 0x7d8b92 });
  baranda('frente', 21.7, 26.9, T + 0.55, 4.8, { alto: 0.9, color: DK, vidrio: 0x7d8b92 });
  caja(3.4, 7.2, T, T + 0.55, 3.4, 10.2, 'metal', DK);
  baranda('frente', 3.5, 7.1, T + 0.55, 3.5, { alto: 0.9, color: DK, vidrio: 0x7d8b92 });
  baranda('frente', 8.8, 17.7, T, 3.9, { alto: 0.9, color: DK, cada: 0.6 });

  // penthouse terrace room with dark slab
  caja(9.2, 17.4, T, T + 1.9, 5.4, 8.6, 'ladrillo', BR2);
  rejilla(9.4, 17.2, T + 0.2, T + 1.75, 4, 1, (a0, a1, b0, b1) => {
    ventana('frente', a0, a1, b0, b1, 5.4, { vidrio: GD, marco: DK, nx: 2 });
  }, { margenX: 0.12, margenY: 0.05 });
  caja(8.9, 17.7, T + 1.9, T + 2.1, 4.7, 8.8, 'metal', DK);

  // lift and stair machine rooms
  caja(18.2, 21.0, T, 46.0, 9.0, 14.0, 'ladrillo', BR);
  caja(18.1, 21.1, 46.0, 46.2, 8.9, 14.1, 'concreto', BEIGE);
  caja(3.0, 6.6, T, T + 2.0, 17.0, 20.5, 'ladrillo', BR);
  caja(2.9, 6.7, T + 2.0, T + 2.2, 16.9, 20.6, 'concreto', BEIGE);
}
