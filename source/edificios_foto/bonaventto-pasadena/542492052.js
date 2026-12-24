export const medidas = { ancho: 9.3, fondo: 25.1, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e2, LADRILLO = 0x8f5642, MARCO = 0x3b2019, PUERTA = 0x42201a;
  const PUERTA2 = 0x532a21, CORNISA = 0xc3c1bc, TEJA = 0x9c5a45, PIEDRA = 0x9d9484;
  const CORTINA = 0xa4a8b6, OSCURO = 0x241613;

  // ---------- main volumes ----------
  caja(0, 8.94, 0, 8.0, 0.7, 17.55, 'liso', BLANCO);
  // front strip, with the garage recessed below it
  caja(0, 9.28, 2.5, 7.8, 0.12, 0.72, 'liso', BLANCO);
  caja(0, 0.42, 0, 2.5, 0.12, 0.72, 'liso', BLANCO);
  caja(8.86, 9.28, 0, 2.5, 0.12, 0.72, 'concreto', PIEDRA);
  // oblique right side wall
  cuad([9.28, 0, 0.7], [8.94, 0, 17.55], [8.94, 8, 17.55], [9.28, 8, 0.7], 'liso', BLANCO);
  cuad([8.94, 8, 0.7], [9.28, 8, 0.7], [8.94, 8, 17.55], [8.94, 8, 9], 'liso', CORNISA);
  // stone base along the park side
  cuad([9.29, 0, 0.7], [8.95, 0, 17.55], [8.95, 0.7, 17.55], [9.29, 0.7, 0.7], 'concreto', PIEDRA);

  // ---------- lower rear volume ----------
  caja(2.92, 8.78, 0, 5.2, 17.5, 24.95, 'liso', BLANCO);
  caja(2.92, 8.79, 5.2, 5.4, 17.5, 24.98, 'concreto', CORNISA);

  // ---------- projecting brick storey ----------
  caja(0, 9.3, 5.2, 7.75, -0.6, 0.14, 'ladrillo', LADRILLO);
  caja(0, 9.3, 5.12, 5.2, -0.6, 0.14, 'liso', BLANCO);
  // eave and cornice
  caja(0, 9.3, 7.75, 7.84, -0.72, 0.72, 'liso', 0x77716b);
  caja(0, 9.3, 7.84, 8.02, -0.88, 0.72, 'liso', CORNISA);

  // ---------- window sets with uneven panes ----------
  const juego = (cortes, y0, y1, p) => {
    const n = cortes.length - 1;
    pano('frente', cortes[0], cortes[n], y0, y1, p - 0.01, 'liso', MARCO);
    for (let i = 0; i < n; i++) {
      ventana('frente', cortes[i], cortes[i + 1], y0, y1, p - 0.015,
        { vidrio: CORTINA, marco: MARCO, grosor: 0.07, saliente: 0.06 });
    }
    caja(cortes[0] - 0.05, cortes[n] + 0.05, y0 - 0.08, y0, p - 0.13, p + 0.02, 'liso', MARCO);
  };
  // top storey
  juego([0.3, 0.72, 2.3, 2.88], 6.55, 7.68, -0.6);
  juego([3.35, 3.78, 5.4, 5.98], 6.55, 7.68, -0.6);
  juego([6.42, 6.85, 7.95, 9.08], 6.55, 7.68, -0.6);
  // middle storey
  juego([0.14, 0.55, 1.62, 2.72, 3.0], 3.58, 5.04, 0.12);
  juego([3.24, 6.14], 3.58, 5.04, 0.12);
  juego([6.38, 6.7, 7.9, 8.6], 3.58, 5.04, 0.12);
  // white piers between the middle windows
  caja(3.05, 3.19, 3.5, 5.12, -0.03, 0.14, 'liso', 0xeeeeec);
  caja(6.19, 6.33, 3.5, 5.12, -0.03, 0.14, 'liso', 0xeeeeec);

  // ---------- wooden garage doors ----------
  caja(0.42, 8.86, 0, 2.5, 0.38, 0.72, 'liso', PUERTA);
  caja(3.14, 3.36, 0, 2.5, 0.26, 0.4, 'liso', PUERTA);
  caja(0.42, 8.86, 2.38, 2.5, 0.2, 0.4, 'liso', MARCO);
  caja(0.42, 0.54, 0, 2.38, 0.26, 0.4, 'liso', MARCO);
  caja(8.74, 8.86, 0, 2.38, 0.26, 0.4, 'liso', MARCO);
  const tablero = (a0, a1, nx) => rejilla(a0, a1, 0.08, 2.34, nx, 5, (x0, x1, y0, y1) => {
    caja(x0, x1, y0, y1, 0.34, 0.39, 'liso', PUERTA2);
    pano('frente', x0 + 0.07, x1 - 0.07, y0 + 0.07, y1 - 0.07, 0.335, 'liso', PUERTA);
  }, { margenX: 0.04, margenY: 0.04 });
  tablero(0.58, 3.12, 4);
  tablero(3.4, 7.76, 7);
  tablero(7.84, 8.72, 2);
  pano('frente', 7.78, 7.82, 0.05, 2.38, 0.37, 'liso', OSCURO);
  caja(7.9, 7.96, 1.0, 1.18, 0.29, 0.36, 'metal', 0xb09a62);

  // ---------- facade details ----------
  aviso('frente', 4.72, 5.04, 2.62, 2.76, 0.1, '65', { fondo: 0x4b5a54, tinta: 0xf0f0f0 });
  caja(8.22, 8.46, 3.3, 3.44, -0.08, 0.13, 'metal', 0x25211f);
  caja(8.2, 8.52, 2.9, 3.18, 0.08, 0.13, 'liso', 0xc3a283);
  caja(0.02, 0.1, 0, 5.15, 0.03, 0.13, 'liso', 0xf0f0ee);
  caja(0.02, 0.1, 5.15, 7.78, -0.68, -0.59, 'metal', 0x6e4035);
  // small lantern bracket on the brick
  caja(3.7, 3.76, 6.18, 6.4, -0.72, -0.59, 'metal', 0x201c1a);

  // ---------- low pitched clay-tile roof ----------
  const zf = -0.85, zc = 8.4, zb = 17.55, yb = 8.02, yc = 8.95;
  const xd = z => 9.28 - (z - zf) * 0.34 / (zb - zf);
  cuad([0, yb, zf], [xd(zf), yb, zf], [xd(zc), yc, zc], [0, yc, zc], 'liso', TEJA);
  cuad([0, yc, zc], [xd(zc), yc, zc], [xd(zb), yb, zb], [0, yb, zb], 'liso', TEJA);
  const zm = (zf + zc) / 2, ym = (yb + yc) / 2;
  cuad([0, yb - 0.03, zf], [0, yb - 0.03, zb], [0, yc, zc], [0, ym, zm], 'liso', BLANCO);
  cuad([xd(zf), yb - 0.03, zf], [xd(zb), yb - 0.03, zb], [xd(zc), yc, zc], [xd(zm), ym, zm], 'liso', BLANCO);
  // tile ribs on the front slope
  for (let i = 0; i <= 30; i++) {
    const x = 0.05 + i * 0.295;
    cuad([x, yb + 0.025, zf], [x + 0.08, yb + 0.025, zf],
      [x + 0.08, yc + 0.025, zc], [x, yc + 0.025, zc], 'liso', 0xb06c53);
  }
  caja(0, 8.94, yc - 0.06, yc + 0.07, zc - 0.12, zc + 0.12, 'liso', 0x86483a);
  // light rooftop skylight box
  caja(1.0, 2.8, 8.2, 9.52, 6.4, 8.0, 'liso', 0xcfd3d2);
  caja(0.95, 2.85, 9.52, 9.6, 6.35, 8.05, 'metal', 0xb9bcbc);
  ventana('frente', 1.1, 2.7, 8.85, 9.45, 6.4, { vidrio: 0xbfc9cb, marco: 0xd8dad8, nx: 2 });

  // ---------- right side, facing the park ----------
  const pared = z => 9.28 - (z - 0.7) * 0.34 / 16.85;
  const lateral = (z0, z1, y0, y1) => {
    ventana('der', z0, z1, y0, y1, pared(z0),
      { vidrio: CORTINA, marco: MARCO, nx: 2, saliente: 0.01 });
  };
  lateral(5.0, 6.3, 6.3, 7.4);
  lateral(9.6, 10.9, 6.3, 7.4);
  lateral(14.0, 15.3, 6.3, 7.4);
  lateral(9.6, 10.9, 3.6, 4.8);
  lateral(14.0, 15.3, 3.6, 4.8);
  ventana('der', 19.2, 20.7, 3.5, 4.7, 8.78, { vidrio: CORTINA, marco: MARCO, nx: 2 });
  ventana('der', 22.2, 23.7, 3.5, 4.7, 8.78, { vidrio: CORTINA, marco: MARCO, nx: 2 });

  // ---------- back ----------
  for (let i = 0; i < 2; i++) {
    const x = 3.5 + i * 2.7;
    ventana('fondo', x, x + 1.9, 3.4, 4.7, 24.95, { vidrio: CORTINA, marco: MARCO, nx: 3 });
    ventana('fondo', x, x + 1.9, i ? 0.9 : 0.05, 2.3, 24.95, { vidrio: CORTINA, marco: MARCO, nx: 2 });
    ventana('fondo', x, x + 1.9, 6.2, 7.4, 17.55, { vidrio: CORTINA, marco: MARCO, nx: 3 });
  }
  ventana('fondo', 0.7, 2.2, 6.2, 7.4, 17.55, { vidrio: CORTINA, marco: MARCO, nx: 2 });
  ventana('fondo', 0.7, 2.2, 3.5, 4.7, 17.55, { vidrio: CORTINA, marco: MARCO, nx: 2 });
  pano('fondo', 0.9, 1.9, 0, 2.2, 17.57, 'liso', PUERTA);
  // patio-side windows of the rear wing
  ventana('izq', 19.3, 20.8, 3.4, 4.6, 2.92, { vidrio: CORTINA, marco: MARCO, nx: 2 });
  ventana('izq', 19.3, 20.8, 0.9, 2.2, 2.92, { vidrio: CORTINA, marco: MARCO, nx: 2 });
}
