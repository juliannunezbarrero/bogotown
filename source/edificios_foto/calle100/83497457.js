export const medidas = { ancho: 10, fondo: 4.6, alto: 4.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x1f6fb8, AZUL2 = 0x1a4f94, BLANCO = 0xe4e7e8, GRIS = 0xb4b6b4;
  const VID = 0x4b5963, MARCO = 0xc9cfd2, OSC = 0x33383a;

  // main volume, plinth and roof
  caja(0.12, 9.88, 0, 4.1, 0, 4.5, 'liso', GRIS);
  caja(0.04, 9.96, 0, 0.18, -0.12, 4.56, 'concreto', 0x9a9a96);
  caja(0.1, 9.9, 0.18, 0.3, -0.1, 0.02, 'liso', AZUL2);
  techo(0.12, 9.88, 0, 4.5, 4.12, 'metal', 0x9ba1a3);
  for (let i = 1; i < 14; i++) {
    const x = 0.12 + i * 0.697;
    caja(x - 0.025, x + 0.025, 4.08, 4.17, 0.1, 4.4, 'metal', 0x8b9194);
  }

  // blue fascia, returning along the sides, and rear parapet
  caja(0, 10, 3.2, 4.4, -0.4, 0.12, 'liso', AZUL);
  caja(0, 0.15, 3.2, 4.4, 0.12, 4.6, 'liso', AZUL);
  caja(9.85, 10, 3.2, 4.4, 0.12, 4.6, 'liso', AZUL);
  caja(0.15, 9.85, 3.9, 4.4, 4.45, 4.6, 'liso', GRIS);
  caja(0, 10, 3.12, 3.2, -0.42, 0.12, 'metal', BLANCO);

  // fascia lettering
  aviso('frente', 0.9, 3.7, 3.82, 4.32, -0.415, 'CENTRO DE', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 0.3, 4.3, 3.28, 3.82, -0.415, 'EMBELLECIMIENTO', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 4.75, 5.9, 3.5, 4.1, -0.415, 'PICPRO', {fondo: 0x2a86d0, tinta: 0xffffff});
  aviso('frente', 6.3, 9.3, 3.42, 4.2, -0.415, 'DETAILING', {fondo: AZUL, tinta: 0xffffff});

  // glazed front, four bays
  const ejes = [0.12, 1.95, 4.95, 8.05, 9.88];
  const div = [2, 3, 3, 2];
  for (let i = 0; i < 4; i++) {
    ventana('frente', ejes[i] + 0.05, ejes[i + 1] - 0.05, 0.3, 2.95, 0,
      {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.05, nx: div[i], ny: 2});
  }

  // printed vinyl panels: dark photo base with angular light shapes
  const foto = (a, b, y0, y1, base, c1, c2) => {
    caja(a, b, y0, y1, -0.08, 0.01, 'liso', base);
    const w = b - a, h = y1 - y0, z = -0.088;
    const f = (u, v) => [a + u * w, y0 + v * h, z];
    cuad(f(0.05, 0.1), f(0.4, 0.05), f(0.55, 0.6), f(0.2, 0.75), 'liso', c1);
    cuad(f(0.5, 0.35), f(0.92, 0.2), f(0.85, 0.65), f(0.6, 0.9), 'liso', c2);
    cuad(f(0.1, 0.82), f(0.45, 0.72), f(0.5, 0.88), f(0.15, 0.95), 'liso', c2);
    // wheel / round machine part
    const n = 10, r = h * 0.27, cx = a + w * 0.66, cy = y0 + h * 0.42;
    for (let k = 0; k < n; k++) {
      const t0 = k * 2 * Math.PI / n, t1 = (k + 1) * 2 * Math.PI / n;
      const q = (t, s) => [cx + Math.cos(t) * r * s, cy + Math.sin(t) * r * s, -0.095];
      cuad(q(t0, 1), q(t1, 1), q(t1, 0.65), q(t0, 0.65), 'liso', OSC);
    }
  };
  const azul = (a, b, y0, y1, l1, l2) => {
    caja(a, b, y0, y1, -0.08, 0.01, 'liso', AZUL);
    const h = y1 - y0, m = 0.05;
    const op = {fondo: AZUL, tinta: 0xffffff};
    if (l2) {
      aviso('frente', a + m, b - m, y0 + h * 0.74, y0 + h * 0.94, -0.09, l1, op);
      aviso('frente', a + m, b - m, y0 + h * 0.52, y0 + h * 0.72, -0.09, l2, op);
    } else {
      aviso('frente', a + m, b - m, y0 + h * 0.62, y0 + h * 0.88, -0.09, l1, op);
    }
    aviso('frente', a + m, b - m, y0 + h * 0.12, y0 + h * 0.44, -0.09, 'PICPRO',
      {fondo: 0x2a86d0, tinta: 0xffffff});
  };

  // bay 1, lower
  azul(0.17, 1.0, 0.32, 1.42, 'LAVADO', 'DE CHASIS');
  foto(1.0, 1.9, 0.32, 1.42, 0x596052, 0xaeb5b0, 0xd0d3cc);
  // bay 2, upper
  foto(2.0, 3.0, 1.72, 2.85, 0x414b38, 0x8c9675, 0xb9bda9);
  azul(3.0, 4.0, 1.72, 2.85, 'POLICHADO', '');
  foto(4.0, 4.9, 1.72, 2.85, 0x4a4d3c, 0x9a8c58, 0xc0bda5);
  // bay 3, lower
  foto(5.0, 5.75, 0.32, 1.42, 0x68684a, 0xb5ae78, 0xd3cfab);
  azul(5.75, 6.75, 0.32, 1.42, 'LAVADO', 'DE MOTOR');
  foto(6.75, 8.0, 0.32, 1.42, 0x77744d, 0xc2ba83, 0xdad6b4);
  // bay 4, upper
  foto(8.1, 9.05, 1.72, 2.85, 0x4b5245, 0xa6ab98, 0xcbcdc0);
  azul(9.05, 9.83, 1.72, 2.85, 'LAVADO', 'EXTERIOR');
  // small logo on the glass of bay 3
  caja(5.95, 6.65, 2.2, 2.6, -0.07, 0.01, 'liso', 0x20262b);
  aviso('frente', 5.98, 6.62, 2.23, 2.57, -0.08, 'PICPRO', {fondo: 0x20262b, tinta: 0xffffff});

  // white posts and horizontal rails in front of the glazing
  for (let i = 0; i < 5; i++) {
    const x = Math.min(9.84, Math.max(0.16, ejes[i]));
    caja(x - 0.06, x + 0.06, 0.15, 3.2, -0.18, 0.02, 'metal', BLANCO);
  }
  const rieles = [1.5, 1.65, 2.45, 2.92];
  for (let i = 0; i < rieles.length; i++) {
    caja(0.1, 9.9, rieles[i] - 0.022, rieles[i] + 0.022, -0.17, -0.12, 'metal', BLANCO);
  }
  const finos = [1.05, 3.45, 5.98, 7.02, 9.0];
  for (let i = 0; i < finos.length; i++) {
    caja(finos[i] - 0.02, finos[i] + 0.02, 0.15, 3.15, -0.16, -0.11, 'metal', MARCO);
  }

  // sides: glazed front bay, then plain wall with a high window
  const lados = [['izq', 0.12], ['der', 9.88]];
  for (let i = 0; i < 2; i++) {
    const c = lados[i][0], p = lados[i][1];
    ventana(c, 0.2, 1.9, 0.3, 2.95, p, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
    ventana(c, 2.5, 3.9, 1.9, 2.8, p, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // back: service door and high windows
  caja(1.0, 2.0, 0.1, 2.3, 4.48, 4.55, 'metal', 0x6d7478);
  rejilla(2.8, 9.2, 1.9, 2.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 4.5, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.3, margenY: 0});
}
