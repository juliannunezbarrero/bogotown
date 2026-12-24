export const medidas = { ancho: 10.6, fondo: 24.4, alto: 7.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.6, D = 24.4;
  const blanco = 0xe6e3df, blanco2 = 0xdad7d3, sombra = 0xc9c6c3, zocalo = 0xa9a6a2;
  const marco = 0x77705f, esmerilado = 0x9eabb0, oscuro = 0x34463f, verde = 0x1f4a3a;
  const negro = 0x25272a, lamina = 0xd3d6d7, lamina2 = 0xbfc4c6;

  // ---------- main two-storey body ----------
  caja(0, W, 0, 6.3, 1.0, D, 'liso', blanco2);

  // ---------- upper bays, overhanging the ground floor ----------
  // Wall with a deep rectangular opening, built from solid pieces
  function cuerpo(x0, x1, y0, y1, zf, vx0, vx1, vy0, vy1, zv) {
    caja(x0, x1, y0, y1, zv, 1.05, 'liso', blanco);
    caja(x0, vx0, y0, y1, zf, zv, 'liso', blanco);
    caja(vx1, x1, y0, y1, zf, zv, 'liso', blanco);
    caja(vx0, vx1, y0, vy0, zf, zv, 'liso', blanco);
    caja(vx0, vx1, vy1, y1, zf, zv, 'liso', blanco);
  }
  // recessed plane linking the bays
  caja(0, W, 2.8, 6.45, 0.6, 1.05, 'liso', sombra);
  // left bay
  cuerpo(0.42, 3.65, 2.8, 6.6, 0.1, 0.98, 3.35, 3.5, 5.2, 0.5);
  // right bay
  cuerpo(7.5, W, 2.8, 6.6, 0.1, 7.9, 10.28, 3.5, 5.2, 0.5);
  // central portal, taller and further forward
  cuerpo(4.0, 7.15, 2.8, 7.0, -0.15, 4.65, 6.5, 3.12, 5.2, 0.45);

  // side windows: frosted lower pane and dark transom
  for (const [a, b] of [[0.98, 3.35], [7.9, 10.28]]) {
    ventana('frente', a, b, 3.5, 4.8, 0.5, { vidrio: esmerilado, marco, grosor: 0.05, saliente: 0.05 });
    ventana('frente', a, b, 4.8, 5.2, 0.5, { vidrio: oscuro, marco, grosor: 0.05, saliente: 0.06, nx: 2 });
    caja(a, b, 3.5, 3.54, 0.1, 0.5, 'liso', blanco2);
  }
  // central green window
  ventana('frente', 4.65, 6.5, 3.12, 4.78, 0.45, { vidrio: verde, marco, grosor: 0.06, saliente: 0.05, nx: 2 });
  ventana('frente', 4.65, 6.5, 4.78, 5.2, 0.45, { vidrio: oscuro, marco, grosor: 0.05, saliente: 0.06, nx: 2 });

  // thin copings
  caja(0.42, 3.65, 6.6, 6.64, 0.08, 1.05, 'liso', sombra);
  caja(7.5, W, 6.6, 6.64, 0.08, 1.05, 'liso', sombra);
  caja(4.0, 7.15, 7.0, 7.04, -0.17, 1.05, 'liso', sombra);

  // ---------- sign and logo ----------
  caja(4.3, 6.95, 5.45, 6.85, -0.23, -0.15, 'liso', 0xd9dce0);
  aviso('frente', 5.2, 6.88, 6.14, 6.72, -0.24, 'Clínica', { fondo: 0xd9dce0, tinta: 0x29477f });
  aviso('frente', 5.2, 6.88, 5.56, 6.14, -0.24, 'Ortholife', { fondo: 0xd9dce0, tinta: 0x29477f });
  const cx = 4.77, cy = 6.15, N = 20;
  function anillo(r0, r1, z, color) {
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
      cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z],
           [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z],
           [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), z],
           [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), z], 'liso', color);
    }
  }
  anillo(0.02, 0.34, -0.24, 0xf0f3f4);
  anillo(0.34, 0.41, -0.245, 0x5f8794);
  // two curved strokes inside the logo
  for (const s of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      const t0 = -0.25 + i * 0.0625, t1 = t0 + 0.0625;
      const f = t => cx + s * (0.07 + 1.6 * t * t);
      cuad([f(t0) - 0.025, cy + t0, -0.25], [f(t0) + 0.025, cy + t0, -0.25],
           [f(t1) + 0.025, cy + t1, -0.25], [f(t1) - 0.025, cy + t1, -0.25], 'liso', 0x3f6f8c);
    }
  }

  // ---------- recessed ground floor ----------
  // piers carrying the overhang
  caja(0, 0.42, 0, 6.45, 0.35, 1.05, 'liso', blanco);
  caja(3.65, 4.0, 0, 2.8, 0.5, 1.05, 'liso', blanco);
  caja(7.15, 7.5, 0, 2.8, 0.5, 1.05, 'liso', blanco);
  caja(9.85, W, 0, 2.8, 0.2, 1.05, 'liso', blanco);
  // plinth
  caja(0.42, 3.65, 0, 0.25, 0.94, 1.0, 'concreto', zocalo);
  caja(7.5, 9.2, 0, 0.25, 0.94, 1.0, 'concreto', zocalo);
  // left window
  ventana('frente', 0.95, 3.2, 0.9, 2.35, 1.0, { vidrio: oscuro, marco, nx: 3 });
  // glazed entrance
  caja(4.0, 7.15, 0, 0.12, 0.45, 1.0, 'concreto', 0xa8664e);
  ventana('frente', 4.4, 6.75, 0.12, 2.15, 1.0, { vidrio: verde, marco: 0x4a4c4b, nx: 4 });
  ventana('frente', 4.4, 6.75, 2.15, 2.6, 1.0, { vidrio: oscuro, marco: 0x4a4c4b, nx: 2 });
  caja(5.46, 5.5, 0.8, 1.4, 0.88, 1.0, 'metal', 0xb8bbbd);
  caja(5.65, 5.69, 0.8, 1.4, 0.88, 1.0, 'metal', 0xb8bbbd);
  // right window and louvred service door
  ventana('frente', 7.7, 8.95, 1.0, 2.35, 1.0, { vidrio: oscuro, marco, nx: 2 });
  caja(9.2, 9.8, 0, 2.5, 0.95, 1.0, 'metal', 0xa7aaab);
  for (let i = 0; i < 18; i++) {
    const y = 0.14 + i * 0.13;
    caja(9.26, 9.74, y, y + 0.05, 0.92, 0.95, 'metal', 0xd0d2d2);
  }

  // ---------- floodlight on the right parapet ----------
  caja(9.98, 10.03, 6.3, 6.42, -0.12, 0.1, 'metal', negro);
  caja(9.82, 10.2, 6.18, 6.48, -0.24, -0.12, 'metal', negro);
  pano('frente', 9.86, 10.16, 6.22, 6.44, -0.25, 'vidrio', 0x8b9296);

  // ---------- roof: light metal sheets behind the parapets ----------
  techo(0.2, W - 0.2, 1.0, 3.0, 6.32, 'concreto', 0x9b9a96);
  caja(0, 0.2, 6.3, 6.6, 1.0, 3.0, 'liso', blanco2);
  caja(W - 0.2, W, 6.3, 6.6, 1.0, 3.0, 'liso', blanco2);
  caja(0, 0.2, 6.3, 6.92, 3.0, D, 'liso', blanco2);
  caja(W - 0.2, W, 6.3, 6.92, 3.0, D, 'liso', blanco2);
  caja(0.2, W - 0.2, 6.3, 6.72, 3.0, 3.15, 'liso', blanco);
  caja(0.2, W - 0.2, 6.3, 6.6, D - 0.2, D, 'liso', blanco2);
  const n = 34, paso = (W - 0.4) / n;
  for (let i = 0; i < n; i++) {
    const a = 0.2 + i * paso, c = i % 2 ? lamina : lamina2;
    inclinado(a, a + paso, 6.72, 3.0, 6.9, 12.5, 'metal', c);
    inclinado(a, a + paso, 6.9, 12.5, 6.5, D - 0.2, 'metal', c);
  }
  caja(0.2, W - 0.2, 6.84, 6.94, 12.4, 12.6, 'metal', lamina);

  // ---------- back facade ----------
  rejilla(0.6, W - 0.6, 3.3, 5.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.4, y1 - 0.2, D - 0.06, { vidrio: esmerilado, marco, saliente: 0.05, nx: 2 });
    pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.47, y1 - 0.27, D, 'vidrio', esmerilado);
  }, { margenX: 0.4, margenY: 0 });
  pano('fondo', 1.2, 3.4, 1.0, 2.3, D, 'vidrio', oscuro);
  pano('fondo', 7.2, 9.4, 1.0, 2.3, D, 'vidrio', oscuro);
  pano('fondo', 4.8, 5.8, 0, 2.2, D, 'metal', 0x6c6f70);
}
