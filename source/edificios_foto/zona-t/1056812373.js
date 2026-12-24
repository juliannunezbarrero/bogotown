export const medidas = { ancho: 10.1, fondo: 15.5, alto: 6.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd9d9dd, BLANCO = 0xe9e8e4, ROSA = 0xa67a7c, MADERA = 0x4b2a22;
  const OSCURO = 0x2e2c2d, VID = 0x59656b, REJA = 0xd2d3cf, CUB = 0x85827d, NEGRO = 0x15161c;
  const F = 0.12;   // main facade plane
  const H = 5.75;   // top of white wall

  // ---------- Massing ----------
  caja(0, 10.1, 0, H, 0.5, 10.5, 'concreto', MURO);
  caja(0, 5.1, 0, H, 10.5, 12.7, 'concreto', MURO);
  caja(0, 10.0, 0, H, 12.7, 15.2, 'concreto', MURO);

  // Front skin, with garage and entrance openings
  caja(0, 0.15, 0, 2.85, F, 0.5, 'concreto', MURO);
  caja(3.15, 3.85, 0, 2.85, F, 0.5, 'concreto', MURO);
  caja(5.35, 10.1, 0, 2.85, F, 0.5, 'concreto', MURO);
  caja(3.85, 5.35, 2.72, 2.85, F, 0.5, 'concreto', MURO);
  caja(0, 10.1, 2.85, H, F, 0.5, 'concreto', MURO);
  // Upper left volume projecting over the garage
  const P = -0.1;
  caja(0, 3.2, 2.88, H, P, F, 'concreto', MURO);

  // ---------- Pink fascia and roof ----------
  caja(0, 10.1, H, 6.25, -0.2, 0.4, 'liso', ROSA);
  caja(0, 10.1, 6.25, 6.33, -0.28, 0.45, 'liso', 0x3b3231);
  caja(0, 10.1, H - 0.05, H, -0.16, F, 'liso', 0x8d8686);
  caja(4.97, 5.0, H, 6.25, -0.22, -0.2, 'liso', 0x7c5658);
  // Side and rear parapets
  caja(0, 0.18, H, 6.15, 0.4, 15.2, 'concreto', MURO);
  caja(9.92, 10.1, H, 6.15, 0.4, 10.5, 'concreto', MURO);
  caja(5.1, 9.92, H, 6.0, 10.34, 10.5, 'concreto', MURO);
  caja(4.94, 5.1, H, 6.0, 10.5, 12.7, 'concreto', MURO);
  caja(4.94, 10.0, H, 6.0, 12.7, 12.86, 'concreto', MURO);
  caja(9.84, 10.0, H, 6.0, 12.86, 15.2, 'concreto', MURO);
  caja(0.18, 9.84, H, 6.0, 15.04, 15.2, 'concreto', MURO);
  // Roof surfaces
  inclinado(0.18, 9.92, 6.1, 0.4, 5.8, 10.34, 'concreto', CUB);
  techo(0.18, 4.94, 10.34, 12.86, 5.8, 'concreto', CUB);
  techo(0.18, 9.84, 12.86, 15.04, 5.8, 'concreto', CUB);

  // ---------- Security grille with staggered short bars ----------
  function reja(a0, a1, y0, y1, p, paso, filas) {
    const n = Math.max(2, Math.round((a1 - a0) / paso));
    const d = (a1 - a0) / n, t = 0.011;
    for (let i = 0; i <= n; i++) {
      const x = a0 + d * i;
      caja(x - t, x + t, y0, y1, p - 0.05, p, 'metal', REJA);
    }
    const h = (y1 - y0) / filas;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < filas; j++) {
        const y = y0 + h * (j + (i % 2 ? 0.75 : 0.25));
        pano('frente', a0 + d * i, a0 + d * (i + 1), y - t, y + t, p - 0.045, 'metal', REJA);
      }
    }
  }

  function vent(a0, a1, y0, y1, p) {
    ventana('frente', a0, a1, y0, y1, p, { vidrio: VID, marco: MADERA, grosor: 0.08, saliente: 0.07 });
    reja(a0 + 0.09, a1 - 0.09, y0 + 0.08, y1 - 0.08, p, 0.15, 4);
  }

  // ---------- Upper floor windows ----------
  // Left triple window
  vent(0.2, 1.4, 4.17, 5.58, P);
  vent(2.2, 3.02, 4.17, 5.58, P);
  caja(1.4, 2.2, 4.17, 4.35, P - 0.07, P, 'liso', MADERA);
  vent(1.4, 2.2, 4.35, 5.5, P);
  caja(1.4, 2.2, 5.5, 5.58, P - 0.07, P, 'liso', MADERA);
  caja(0, 3.2, 4.05, 4.14, P - 0.12, P, 'concreto', 0xe2e2e2);

  // Middle window
  vent(3.68, 4.22, 3.93, 5.27, F);
  vent(4.22, 5.02, 3.93, 5.27, F);
  caja(3.62, 5.08, 3.85, 3.93, F - 0.1, F, 'concreto', 0xcfcfd1);

  // Right triple window, lower edge behind the sign
  vent(6.3, 7.55, 4.0, 5.55, F);
  vent(7.55, 8.35, 4.0, 5.55, F);
  vent(8.35, 9.25, 4.0, 5.55, F);

  // ---------- Garage ----------
  const G = 0.27;
  caja(0.15, 3.15, 0, 2.85, G, 0.5, 'metal', BLANCO);
  caja(0.15, 3.15, 2.72, 2.85, G - 0.05, G, 'metal', BLANCO);
  caja(1.87, 1.93, 0.05, 2.72, G - 0.04, G, 'metal', 0xf2f0ea);
  pano('frente', 1.94, 1.96, 0.05, 2.72, G - 0.01, 'liso', 0x55534f);
  const grupos = [[0.27, 0.95, 6], [1.1, 1.78, 6], [2.05, 2.5, 4], [2.62, 3.06, 4]];
  for (const g of grupos) {
    const d = (g[1] - g[0]) / g[2];
    for (let i = 0; i < g[2]; i++) {
      const x = g[0] + d * (i + 0.24);
      pano('frente', x, x + d * 0.5, 0.3, 2.55, G - 0.012, 'liso', OSCURO);
    }
    caja(g[0], g[1], 1.39, 1.44, G - 0.03, G, 'metal', BLANCO);
  }
  caja(1.8, 1.86, 1.2, 1.42, G - 0.05, G, 'metal', 0x77756f);
  aviso('frente', 2.05, 2.45, 2.74, 2.84, G - 0.06, '7660', { fondo: BLANCO, tinta: 0x2a2a2a });

  // ---------- Entrance ----------
  caja(3.6, 5.65, 0, 0.14, -0.3, F, 'concreto', 0xa9a49c);
  caja(3.85, 5.35, 0, 0.18, F, 0.5, 'concreto', 0xa9a49c);
  pano('frente', 3.85, 5.35, 0.18, 2.72, 0.49, 'vidrio', 0x25282b);
  caja(3.9, 4.5, 0.18, 2.65, 0.42, 0.5, 'liso', 0xc9c7c1);
  caja(3.85, 3.91, 0.18, 2.72, 0.16, 0.22, 'metal', BLANCO);
  caja(5.29, 5.35, 0.18, 2.72, 0.16, 0.22, 'metal', BLANCO);
  caja(4.57, 4.63, 0.18, 2.72, 0.16, 0.22, 'metal', BLANCO);
  caja(3.85, 5.35, 2.66, 2.72, 0.16, 0.22, 'metal', BLANCO);
  caja(3.85, 5.35, 0.18, 0.24, 0.16, 0.22, 'metal', BLANCO);
  caja(3.85, 5.35, 1.3, 1.35, 0.17, 0.21, 'metal', BLANCO);
  reja(3.91, 5.29, 0.24, 2.66, 0.22, 0.15, 6);
  // Slab canopy
  caja(3.65, 5.55, 2.74, 2.93, -0.35, F, 'concreto', 0xd3d2d2);
  // House number plate and doorbell
  caja(3.33, 3.41, 1.85, 2.02, F - 0.02, F, 'liso', 0x77777a);
  caja(5.5, 5.58, 1.85, 2.02, F - 0.04, F, 'liso', 0x77777a);

  // ---------- Projecting shop window ----------
  const S = -0.4;
  caja(6.4, 10.08, 0.4, 2.95, S, F, 'liso', BLANCO);
  caja(6.4, 6.52, 0.4, 2.95, S - 0.1, S, 'liso', 0xf0f0ee);
  caja(9.96, 10.08, 0.4, 2.95, S - 0.1, S, 'liso', 0xf0f0ee);
  caja(6.52, 9.96, 0.4, 0.53, S - 0.1, S, 'liso', 0xf0f0ee);
  caja(6.52, 9.96, 2.85, 2.95, S - 0.1, S, 'liso', 0xf0f0ee);
  ventana('frente', 6.52, 9.96, 0.53, 2.85, S, {
    vidrio: 0x9fb0a8, marco: 0xe4e6e2, grosor: 0.05, saliente: 0.04, nx: 5, ny: 1
  });
  // Green vinyl strip at the foot of the glass
  for (let i = 0; i < 5; i++) {
    const w = 3.44 / 5, x = 6.52 + w * i;
    pano('frente', x + 0.06, x + w - 0.06, 0.59, 0.73, S - 0.045, 'liso', 0x6f9c82);
  }
  aviso('frente', 7.72, 7.95, 1.84, 2.02, S - 0.05, 'ABIERTO', { fondo: 0xe8eef4, tinta: 0x2b62a8 });

  // ---------- Black sign ----------
  const L = -0.5;
  caja(6.33, 10.08, 2.95, 4.15, L, F, 'liso', NEGRO);
  aviso('frente', 6.5, 9.92, 3.88, 4.1, L - 0.012, 'LAVANDERÍA - SASTRERÍA', { fondo: NEGRO, tinta: 0xf2f2f2 });
  aviso('frente', 6.95, 9.4, 3.2, 3.86, L - 0.012, "TAILOR'S SHOP", { fondo: NEGRO, tinta: 0xffffff });
  pano('frente', 7.5, 8.75, 3.13, 3.155, L - 0.012, 'liso', 0xc8d0c4);
  aviso('frente', 9.3, 9.96, 3.0, 3.14, L - 0.012, 'DESDE 1980', { fondo: NEGRO, tinta: 0xe6e6e6 });

  // ---------- Courtyard (inferred) ----------
  const op = { vidrio: VID, marco: MADERA, nx: 3, ny: 1 };
  ventana('fondo', 5.8, 7.4, 3.9, 5.2, 10.5, op);
  ventana('fondo', 8.0, 9.6, 3.9, 5.2, 10.5, op);
  ventana('fondo', 5.8, 7.4, 0.15, 2.4, 10.5, op);
  ventana('fondo', 8.0, 9.6, 1.0, 2.4, 10.5, op);
  ventana('der', 11.0, 12.2, 3.9, 5.2, 5.1, { vidrio: VID, marco: MADERA, nx: 2, ny: 1 });
  ventana('der', 11.0, 12.2, 1.0, 2.4, 5.1, { vidrio: VID, marco: MADERA, nx: 2, ny: 1 });
  ventana('frente', 6.6, 8.6, 3.9, 5.2, 12.7, op);
  ventana('frente', 6.6, 8.6, 1.0, 2.4, 12.7, op);

  // ---------- Rear facade (inferred) ----------
  rejilla(0.6, 9.4, 3.9, 5.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 15.2, op);
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.08, y0, 15.2, 15.28, 'concreto', 0xcfcfd1);
  }, { margenX: 0.6, margenY: 0 });
  ventana('fondo', 1.2, 2.9, 1.0, 2.4, 15.2, op);
  ventana('fondo', 7.1, 8.8, 1.0, 2.4, 15.2, op);
  caja(4.5, 5.5, 0, 2.3, 15.2, 15.26, 'metal', BLANCO);
}
