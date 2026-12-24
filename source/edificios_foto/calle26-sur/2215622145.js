export const medidas = { ancho: 25.1, fondo: 33.0, alto: 11.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedfdc, GRIS = 0xa9a89f, ZOCALO = 0x86857e, TEJA = 0xa58e70;
  const OSCURO = 0x34383b, VIDRIO = 0x3c4a52, MARCO = 0x4a4e50, LAMA = 0x5d6468, LOSA = 0x9a9a94;
  const X0 = 5.6, X1 = 18.8, ZF = 4, ZB = 32.9;
  const W0 = 0.3, W1 = 24.9, WZ0 = 20.1, WZ1 = 25.9;

  // Main volumes: ground body, set-back upper level, and side wings
  caja(X0, X1, 0, 6.2, 0, ZB, 'liso', BLANCO);
  caja(X0, X1, 6.2, 10.7, ZF, ZB, 'liso', BLANCO);
  caja(W0, X0, 0, 8.6, WZ0, WZ1, 'liso', BLANCO);
  caja(X1, W1, 0, 8.6, WZ0, WZ1, 'liso', BLANCO);

  // Upper parapet and coping
  const parapeto = (x0, x1, z0, z1, y0, y1) => {
    const g = 0.22;
    caja(x0, x1, y0, y1, z0, z0 + g, 'liso', BLANCO);
    caja(x0, x1, y0, y1, z1 - g, z1, 'liso', BLANCO);
    caja(x0, x0 + g, y0, y1, z0 + g, z1 - g, 'liso', BLANCO);
    caja(x1 - g, x1, y0, y1, z0 + g, z1 - g, 'liso', BLANCO);
    const c = 0.04, h = 0.1;
    caja(x0 - c, x1 + c, y1, y1 + h, z0 - c, z0 + g, 'metal', GRIS);
    caja(x0 - c, x1 + c, y1, y1 + h, z1 - g, z1 + c, 'metal', GRIS);
    caja(x0 - c, x0 + g, y1, y1 + h, z0 + g, z1 - g, 'metal', GRIS);
    caja(x1 - g, x1 + c, y1, y1 + h, z0 + g, z1 - g, 'metal', GRIS);
  };
  parapeto(X0, X1, ZF, ZB, 10.7, 11.5);
  parapeto(W0, X0, WZ0, WZ1, 8.6, 9.1);
  parapeto(X1, W1, WZ0, WZ1, 8.6, 9.1);

  // Low-pitched metal roof behind the parapet
  const zm = (ZF + ZB) / 2;
  inclinado(X0 + 0.22, X1 - 0.22, 10.74, ZF + 0.22, 11.25, zm, 'metal', TEJA);
  inclinado(X0 + 0.22, X1 - 0.22, 11.25, zm, 10.74, ZB - 0.22, 'metal', TEJA);
  techo(W0 + 0.22, X0 - 0.22, WZ0 + 0.22, WZ1 - 0.22, 8.63, 'concreto', LOSA);
  techo(X1 + 0.22, W1 - 0.22, WZ0 + 0.22, WZ1 - 0.22, 8.63, 'concreto', LOSA);
  for (let i = 0; i < 3; i++) {
    const z = 9 + i * 7;
    caja(8.2, 9.4, 10.7, 11.48, z, z + 1.4, 'metal', GRIS);
    caja(15, 16.2, 10.7, 11.48, z, z + 1.4, 'metal', GRIS);
  }

  // Front terrace canopy: tan sloping sheet, dark eave and posts
  const E0 = -0.5, YE = 9.05, YR = 10.35;
  cuad([X0, YE, E0], [X1, YE, E0], [X1, YR, ZF], [X0, YR, ZF], 'metal', TEJA);
  cuad([X0, YE - 0.2, E0], [X1, YE - 0.2, E0], [X1, YR - 0.2, ZF], [X0, YR - 0.2, ZF], 'metal', OSCURO);
  caja(X0, X1, YE - 0.24, YE + 0.02, E0 - 0.06, E0 + 0.06, 'metal', OSCURO);
  for (const x of [X0, X1]) {
    cuad([x, YE - 0.2, E0], [x, YE, E0], [x, YR, ZF], [x, YR - 0.2, ZF], 'metal', OSCURO);
  }
  // Standing seams on the canopy
  for (let i = 1; i < 22; i++) {
    const x = X0 + i * (X1 - X0) / 22;
    cuad([x - 0.03, YE + 0.03, E0], [x + 0.03, YE + 0.03, E0],
         [x + 0.03, YR + 0.03, ZF], [x - 0.03, YR + 0.03, ZF], 'metal', 0x857258);
  }
  for (let i = 0; i < 5; i++) {
    const x = X0 + 0.1 + i * (X1 - X0 - 0.36) / 4;
    caja(x, x + 0.16, 6.2, 9.05, 0.15, 0.31, 'metal', OSCURO);
    cuad([x + 0.08, 8.0, 0.23], [x + 0.08, 8.15, 0.23],
         [x + 0.08, 9.35, 1.4], [x + 0.08, 9.2, 1.4], 'metal', OSCURO);
  }
  techo(X0, X1, 0, ZF, 6.22, 'concreto', LOSA);
  baranda('frente', X0 + 0.1, X1 - 0.1, 6.2, 0.08, { alto: 1.0, color: OSCURO, cada: 0.35 });
  baranda('izq', 0.1, ZF, 6.2, X0 + 0.08, { alto: 1.0, color: OSCURO, cada: 0.35 });
  baranda('der', 0.1, ZF, 6.2, X1 - 0.08, { alto: 1.0, color: OSCURO, cada: 0.35 });

  // Recessed upper facade
  const op = { vidrio: VIDRIO, marco: MARCO, nx: 2 };
  ventana('frente', 6.8, 8.6, 7.3, 8.7, ZF, op);
  ventana('frente', 9.5, 11.3, 7.3, 8.7, ZF, op);
  ventana('frente', 15.5, 17.3, 7.3, 8.7, ZF, op);
  ventana('frente', 12.5, 14.3, 6.25, 8.7, ZF, op);

  // Lower front facade
  pano('frente', X0, X1, 0, 0.7, -0.02, 'concreto', ZOCALO);
  caja(X0, X1, 5.95, 6.25, -0.12, 0, 'concreto', GRIS);
  rejilla(X0 + 0.4, X1 - 0.4, 3.9, 5.4, 5, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 0, { vidrio: VIDRIO, marco: MARCO, nx: 3 });
  }, { margenX: 0.25, margenY: 0.05 });
  ventana('frente', 6.3, 8.6, 1.0, 2.7, 0, { vidrio: VIDRIO, marco: MARCO, nx: 3 });
  ventana('frente', 15.8, 18.1, 1.0, 2.7, 0, { vidrio: VIDRIO, marco: MARCO, nx: 3 });
  ventana('frente', 13.4, 15.1, 0.05, 2.7, 0, { vidrio: VIDRIO, marco: OSCURO, nx: 2 });
  caja(9.3, 12.7, 0, 3.0, -0.08, 0, 'metal', LAMA);
  for (let i = 1; i < 10; i++) {
    caja(9.35, 12.65, i * 0.3, i * 0.3 + 0.04, -0.11, -0.08, 'metal', OSCURO);
  }
  caja(9.1, 15.3, 3.1, 3.25, -0.7, 0, 'metal', OSCURO);

  // Long side facades: high windows and shallow pilasters
  for (const lado of ['izq', 'der']) {
    const x = lado === 'izq' ? X0 : X1;
    const s = lado === 'izq' ? -1 : 1;
    pano(lado, 0, WZ0, 0, 0.7, x + s * 0.02, 'concreto', ZOCALO);
    pano(lado, WZ1, ZB, 0, 0.7, x + s * 0.02, 'concreto', ZOCALO);
    for (let i = 0; i < 5; i++) {
      const z = 0.8 + i * 3.8;
      ventana(lado, z, z + 2.4, 3.9, 5.2, x, op);
      if (i > 0) ventana(lado, z + 0.3, z + 2.1, 7.7, 8.9, x, op);
    }
    for (let i = 0; i < 5; i++) {
      const z = 4 + i * 3.8;
      caja(Math.min(x, x + s * 0.08), Math.max(x, x + s * 0.08), 0, 10.7, z - 0.12, z + 0.12, 'liso', 0xcfd0cc);
    }
    ventana(lado, 27.4, 29.2, 7.7, 8.9, x, op);
    ventana(lado, 30.2, 32, 7.7, 8.9, x, op);
    ventana(lado, 28, 31.4, 3.9, 5.2, x, { vidrio: VIDRIO, marco: MARCO, nx: 3 });
  }

  // Wings, with grey louvres high on the walls
  const lamas = (cara, a, b, y0, y1, p) => {
    pano(cara, a, b, y0, y1, p, 'metal', LAMA);
    const n = 8, h = (y1 - y0) / n;
    const d = (cara === 'frente' || cara === 'izq') ? -0.08 : 0.08;
    const base = cara === 'frente' || cara === 'izq' ? p + 0.02 : p - 0.02;
    const q0 = Math.min(base, base + d), q1 = Math.max(base, base + d);
    for (let i = 0; i < n; i++) {
      const y = y0 + i * h;
      if (cara === 'frente' || cara === 'fondo') caja(a, b, y, y + h * 0.35, q0, q1, 'metal', OSCURO);
      else caja(q0, q1, y, y + h * 0.35, a, b, 'metal', OSCURO);
    }
  };
  for (const [a, b] of [[W0, X0], [X1, W1]]) {
    pano('frente', a, b, 0, 0.7, WZ0 - 0.02, 'concreto', ZOCALO);
    pano('fondo', a, b, 0, 0.7, WZ1 + 0.02, 'concreto', ZOCALO);
    lamas('frente', a + 0.6, b - 0.6, 6.3, 8.1, WZ0 - 0.02);
    ventana('frente', a + 1, b - 1, 3.4, 4.8, WZ0, { vidrio: VIDRIO, marco: MARCO, nx: 3 });
    ventana('fondo', a + 1, b - 1, 6.3, 7.6, WZ1, { vidrio: VIDRIO, marco: MARCO, nx: 3 });
  }
  pano('izq', WZ0, WZ1, 0, 0.7, W0 - 0.02, 'concreto', ZOCALO);
  pano('der', WZ0, WZ1, 0, 0.7, W1 + 0.02, 'concreto', ZOCALO);
  ventana('izq', 21.8, 24.2, 6.3, 7.6, W0, op);
  ventana('der', 21.8, 24.2, 6.3, 7.6, W1, op);

  // Rear facade: service gate and high windows
  pano('fondo', X0, X1, 0, 0.7, ZB + 0.02, 'concreto', ZOCALO);
  caja(10.2, 14.2, 0, 3.6, ZB, ZB + 0.07, 'metal', LAMA);
  rejilla(X0 + 0.5, X1 - 0.5, 7.5, 9, 4, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, ZB, op);
  }, { margenX: 0.5, margenY: 0.05 });
}
