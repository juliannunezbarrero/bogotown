export const medidas = { ancho: 9.2, fondo: 23.7, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e2, SOFITO = 0xd9d8d3, OSCURO = 0x3b3f4a, NEGRO = 0x1d1e21;
  const PIEDRA = 0x9b9184, PIEDRA2 = 0x857a6c, NAVY = 0x292a3b, REJA = 0xc9cbc8;
  const CORTINA = 0xa4aaac, VIDRIO = 0x68747a, CUBIERTA = 0x8b8a85, PATIO = 0xd5d3cb;

  // ---------- Main volumes ----------
  caja(0.05, 9.1, 0, 3.0, 1.3, 10, 'concreto', PATIO);
  caja(0, 9.2, 3.0, 6.05, 0, 1.0, 'concreto', BLANCO);
  caja(0.05, 9.1, 3.0, 6.05, 1.0, 10, 'concreto', BLANCO);
  caja(5.9, 8.95, 0, 5.8, 10, 20.85, 'concreto', PATIO);
  caja(0.1, 8.9, 0, 3.1, 20.85, 23.65, 'concreto', PATIO);

  // ---------- Roofs ----------
  caja(0, 9.2, 6.05, 6.35, -0.55, 1.0, 'liso', OSCURO);
  caja(0, 9.2, 5.96, 6.05, -0.5, 0, 'liso', SOFITO);
  techo(0.05, 9.15, -0.45, 0.95, 6.36, 'concreto', CUBIERTA);
  caja(0.05, 9.1, 6.05, 6.2, 1.0, 10, 'concreto', CUBIERTA);
  for (let i = 0; i < 18; i++) {
    const x = 0.3 + i * 0.5;
    caja(x, x + 0.08, 6.2, 6.24, 1.0, 9.9, 'concreto', 0x7b7a76);
  }
  caja(3.9, 5.3, 6.2, 6.42, 5.0, 6.6, 'metal', 0x6d7072);
  techo(4.0, 5.2, 5.1, 6.5, 6.44, 'vidrio', 0x8fa3ab);
  caja(5.9, 8.95, 5.8, 5.95, 10, 20.85, 'concreto', CUBIERTA);
  caja(0.1, 8.9, 3.1, 3.25, 20.85, 23.65, 'concreto', CUBIERTA);

  // ---------- Upper floor windows ----------
  function ventanaAlta(xs, y0, y1) {
    for (let i = 0; i < 3; i++) {
      ventana('frente', xs[i], xs[i + 1], y0, y1, 0,
        { vidrio: i === 1 ? CORTINA : VIDRIO, marco: NEGRO, grosor: 0.06, saliente: 0.07 });
      // White security bars seen against the panes
      const a = xs[i] + 0.09, b = xs[i + 1] - 0.09;
      const n = Math.max(3, Math.round((b - a) / 0.16));
      for (let k = 1; k < n; k++) {
        const x = a + (b - a) * k / n;
        pano('frente', x - 0.007, x + 0.007, y0 + 0.07, y1 - 0.07, -0.05, 'metal', REJA);
      }
      for (const f of [0.2, 0.5, 0.8]) {
        const y = y0 + (y1 - y0) * f;
        pano('frente', a, b, y - 0.007, y + 0.007, -0.052, 'metal', REJA);
      }
      // Diamond ornament
      const c = (a + b) / 2, m = (y0 + y1) / 2, w = Math.min(0.17, (b - a) / 2), h = 0.34, t = 0.018;
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
        cuad([c + sx * w, m, -0.054], [c, m + sy * h, -0.054],
          [c, m + sy * (h - t * 2), -0.054], [c + sx * (w - t), m, -0.054], 'metal', REJA);
      }
    }
    caja(xs[0] - 0.05, xs[3] + 0.07, y0 - 0.08, y0, -0.13, 0, 'liso', OSCURO);
  }
  ventanaAlta([1.1, 1.62, 3.5, 4.05], 4.17, 5.6);
  ventanaAlta([6.1, 6.63, 7.95, 8.65], 4.2, 5.6);

  // Rough stucco flower box, flared towards the top
  caja(0.85, 4.4, 3.38, 3.96, -0.32, 0, 'concreto', BLANCO);
  caja(0.75, 4.5, 3.55, 3.96, -0.42, 0, 'concreto', BLANCO);
  techo(0.85, 4.4, -0.36, -0.03, 3.97, 'concreto', 0x77736a);
  caja(0.85, 4.45, 3.29, 3.38, -0.38, 0, 'liso', OSCURO);

  // Dark canopy over entrance and garage
  caja(4.1, 9.2, 3.0, 3.13, -0.5, 0.02, 'liso', OSCURO);
  // Small wall lamp between windows
  caja(5.88, 6.0, 3.62, 3.85, -0.16, 0, 'liso', 0xd8d8d4);

  // ---------- Ground floor, left ----------
  caja(0, 0.35, 0, 3.0, 0, 1.3, 'concreto', PIEDRA);
  caja(0.35, 4.15, 0, 3.0, 0.6, 1.3, 'concreto', PIEDRA2);
  const op = { vidrio: 0xb4b9ba, marco: NEGRO, grosor: 0.07, saliente: 0.07 };
  ventana('frente', 0.65, 1.4, 0.75, 2.52, 0.6, op);
  ventana('frente', 0.65, 1.4, 2.52, 2.88, 0.6, op);
  ventana('frente', 1.4, 2.87, 0.75, 2.88, 0.6, op);
  ventana('frente', 2.87, 3.62, 0.75, 2.52, 0.6, op);
  ventana('frente', 2.87, 3.62, 2.52, 2.88, 0.6, op);
  pano('frente', 2.62, 2.74, 1.95, 2.07, 0.52, 'liso', 0xd9a420);
  // Planter at the foot of the window
  caja(0.35, 4.15, 0, 0.42, 0.0, 0.14, 'concreto', PIEDRA);
  caja(0.35, 4.15, 0, 0.34, 0.14, 0.6, 'concreto', 0x5a4a38);

  // ---------- Entrance, recessed ----------
  caja(4.15, 5.85, 0, 0.14, 0.45, 1.3, 'concreto', 0x77736d);
  pano('frente', 4.15, 5.85, 0.14, 3.0, 1.28, 'metal', NEGRO);
  ventana('frente', 4.2, 5.8, 2.4, 2.92, 1.28,
    { vidrio: 0x4b5357, marco: NEGRO, grosor: 0.06, saliente: 0.06, nx: 4 });
  ventana('frente', 4.2, 4.72, 0.2, 2.36, 1.28,
    { vidrio: 0x3c4347, marco: NEGRO, grosor: 0.06, saliente: 0.06 });
  ventana('frente', 4.76, 5.8, 0.2, 2.36, 1.28,
    { vidrio: 0x30363a, marco: NEGRO, grosor: 0.08, saliente: 0.08 });
  for (let i = 0; i < 13; i++) {
    const x = 4.26 + i * 0.122;
    caja(x, x + 0.022, 0.14, 2.95, 1.18, 1.2, 'metal', 0x2b2c30);
  }
  for (const y of [0.25, 1.15, 1.3, 2.36]) {
    caja(4.15, 5.85, y, y + 0.04, 1.17, 1.3, 'metal', 0x2b2c30);
  }
  caja(4.86, 4.92, 1.05, 1.4, 1.12, 1.18, 'metal', 0x9a9a96);

  // Stone pier with house number
  caja(5.85, 6.35, 0, 3.0, 0.3, 1.3, 'concreto', PIEDRA);
  pano('frente', 5.96, 6.25, 2.71, 2.84, 0.28, 'liso', 0x4b6388);
  aviso('frente', 5.97, 6.24, 2.4, 2.67, 0.28, '5A', { fondo: 0xd9cc86, tinta: 0x25252a });

  // ---------- Garage ----------
  caja(6.35, 8.95, 0, 3.0, 0.6, 1.3, 'metal', NAVY);
  caja(8.95, 9.2, 0, 3.0, 0, 1.3, 'concreto', PIEDRA);
  for (let i = 0; i <= 20; i++) {
    const x = 6.37 + i * 0.1265;
    caja(x, x + 0.03, 0.06, 2.3, 0.565, 0.6, 'metal', 0x34354a);
  }
  for (const x of [6.35, 7.63, 8.89]) {
    caja(x, x + 0.06, 0, 2.95, 0.54, 0.6, 'metal', 0x212230);
  }
  for (const y of [0.02, 2.3, 2.88]) {
    caja(6.35, 8.95, y, y + 0.06, 0.55, 0.6, 'metal', 0x212230);
  }
  rejilla(6.43, 8.87, 2.38, 2.86, 12, 2, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.58, 'vidrio', 0x4a5368);
  }, { margenX: 0.025, margenY: 0.025 });
  caja(7.54, 7.62, 1.0, 1.15, 0.52, 0.6, 'metal', 0x8a8a88);

  // ---------- Courtyard and rear (inferred) ----------
  const vp = { vidrio: VIDRIO, marco: 0x2b2c2e, nx: 3 };
  ventana('fondo', 0.8, 2.6, 4.1, 5.4, 10, vp);
  ventana('fondo', 3.4, 5.2, 4.1, 5.4, 10, vp);
  ventana('fondo', 0.8, 3.2, 0.2, 2.4, 10, vp);
  ventana('fondo', 4.0, 4.95, 0.05, 2.25, 10, { vidrio: 0x4b5357, marco: 0x2b2c2e });
  for (const z of [11.2, 14.4, 17.6]) {
    ventana('izq', z, z + 1.8, 0.95, 2.3, 5.9, vp);
    ventana('izq', z, z + 1.8, 3.85, 5.15, 5.9, vp);
  }
  ventana('frente', 0.8, 2.8, 0.95, 2.3, 20.85, vp);
  ventana('frente', 3.8, 4.7, 0.05, 2.2, 20.85, { vidrio: 0x4b5357, marco: 0x2b2c2e });
  ventana('fondo', 6.5, 8.2, 3.95, 5.15, 20.85, vp);
}
