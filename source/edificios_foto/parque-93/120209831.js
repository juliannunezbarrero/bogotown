export const medidas = { ancho: 11, fondo: 31.4, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x7d8495, GRIS_OSC = 0x5b606c, LETRERO = 0x47474b, NEGRO = 0x1b1c20;
  const BLANCO = 0xd3d6da, BEIGE = 0xa89c8c, VERDE = 0x1f5a45, MURO = 0xb9bec6;
  const zv = 0.9;   // glazing plane
  const zs = 0.4;   // sign plane

  // ---------- main volumes ----------
  caja(0, 11, 0, 5.2, 2.3, 31.4, 'concreto', 0x9a9da3);
  caja(0, 5.62, 0, 5.2, zv, 2.3, 'liso', GRIS);
  caja(7.2, 11, 0, 5.2, zv, 2.3, 'liso', GRIS);
  caja(5.62, 7.2, 2.95, 5.2, zv, 2.3, 'liso', GRIS);
  cuad([5.62, 2.94, zv], [7.2, 2.94, zv], [7.2, 2.94, 2.3], [5.62, 2.94, 2.3], 'liso', 0x3a3a3c);

  // ---------- grey portal frame ----------
  caja(0, 0.6, 0, 5.9, 0, zv, 'liso', GRIS);
  caja(10.55, 11, 0, 5.9, 0, zv, 'liso', GRIS);
  caja(0.6, 10.55, 5.4, 5.9, 0, zv, 'liso', GRIS);
  caja(0, 11, 5.2, 5.9, zv, 1.15, 'liso', GRIS);
  cuad([0.6, 5.39, 0], [10.55, 5.39, 0], [10.55, 5.39, zs], [0.6, 5.39, zs], 'liso', GRIS_OSC);
  caja(0, 11, 5.9, 5.95, 0, 1.15, 'metal', 0x969cab);
  caja(0, 0.6, 0, 0.1, -0.02, 0, 'liso', 0x34363c);
  caja(10.55, 11, 0, 0.1, -0.02, 0, 'liso', 0x34363c);

  // ---------- sign band ----------
  caja(0.6, 10.55, 4.05, 5.4, zs, zv, 'liso', LETRERO);
  cuad([0.6, 4.04, zs], [10.55, 4.04, zs], [10.55, 4.04, zv], [0.6, 4.04, zv], 'liso', 0x2c2c30);
  [3.05, 5.5, 7.95].forEach(x => pano('frente', x, x + 0.015, 4.05, 5.4, zs - 0.01, 'liso', 0x3b3b3f));

  // black "93" symbol: two lobes and a notch
  const zl = zs - 0.02;
  const lobulo = (cx, cy, rx, ry) => {
    const n = 16, P = k => [cx + rx * Math.cos(k * 2 * Math.PI / n), cy + ry * Math.sin(k * 2 * Math.PI / n), zl];
    for (let k = 0; k < n; k += 2) cuad([cx, cy, zl], P(k), P(k + 1), P(k + 2), 'liso', NEGRO);
  };
  lobulo(2.12, 5.0, 0.42, 0.31);
  lobulo(2.16, 4.5, 0.46, 0.36);
  pano('frente', 1.66, 1.98, 4.71, 4.8, zl - 0.01, 'liso', LETRERO);

  const T = { fondo: LETRERO, tinta: 0xe4e2dc };
  aviso('frente', 2.72, 3.35, 4.62, 4.84, zl, '93IN', { fondo: LETRERO, tinta: 0xb9b8b5 });
  aviso('frente', 2.72, 3.5, 4.4, 4.62, zl, 'HOUSE', { fondo: LETRERO, tinta: 0xb9b8b5 });
  aviso('frente', 4.5, 7.15, 5.02, 5.28, zl, 'Un espacio sin muros,', T);
  aviso('frente', 4.5, 7.25, 4.76, 5.02, zl, 'sin fronteras, para vivir', T);
  aviso('frente', 4.5, 6.75, 4.5, 4.76, zl, 'más allá del límite.', T);
  aviso('frente', 4.45, 5.35, 4.2, 4.37, zl, '@93inhouse', T);
  aviso('frente', 5.6, 6.8, 4.2, 4.37, zl, '/93inhouse.com', T);
  aviso('frente', 8.6, 9.2, 4.61, 4.83, zl, 'MAYA', T);
  aviso('frente', 9.3, 10.2, 4.61, 4.82, zl, 'SOLERIUM.', T);

  // green triangle pattern above and below the brands
  for (let i = 0; i < 4; i++) {
    const a = 8.5 + i * 0.44, b = a + 0.44, m = (a + b) / 2;
    cuad([a, 5.2, zl], [m, 5.2, zl], [b, 5.2, zl], [m, 4.92, zl], 'liso', 0x2b5a4f);
    cuad([a, 4.16, zl], [m, 4.16, zl], [b, 4.16, zl], [b, 4.5, zl], 'liso', 0x2b5a4f);
  }

  // ---------- ground floor, left: pale wall and dark shopfront ----------
  pano('frente', 0.6, 1.7, 0, 4.05, zv - 0.02, 'liso', MURO);
  const osc = { vidrio: 0x23262b, marco: 0x17181b, grosor: 0.05, saliente: 0.05 };
  [[1.7, 2.92], [2.92, 4.14], [4.14, 5.36]].forEach(([a, b]) => {
    ventana('frente', a, b, 0.08, 3.1, zv, osc);
    ventana('frente', a, b, 3.1, 4.05, zv, osc);
  });
  caja(1.7, 5.36, 0, 0.08, zv - 0.06, zv, 'liso', 0x2a2b2e);

  // ---------- entrance ----------
  caja(5.42, 7.42, 3.12, 4.05, zv - 0.2, zv, 'liso', BEIGE);
  aviso('frente', 5.72, 7.12, 3.5, 3.7, zv - 0.22, 'CALLE 93 # 14-25', { fondo: BEIGE, tinta: 0xeeeae2 });
  caja(5.36, 5.62, 0, 3.12, zv - 0.28, zv, 'liso', BLANCO);
  caja(7.2, 7.46, 0, 3.12, zv - 0.28, zv, 'liso', BLANCO);
  caja(5.62, 7.2, 2.95, 3.12, zv - 0.28, zv, 'liso', BLANCO);
  cuad([5.62, 2.94, zv - 0.28], [7.2, 2.94, zv - 0.28], [7.2, 2.94, zv], [5.62, 2.94, zv], 'liso', BLANCO);
  // recessed vestibule
  pano('der', zv, 2.3, 0, 2.95, 5.63, 'liso', 0x35353a);
  pano('izq', zv, 2.3, 0, 2.95, 7.19, 'liso', 0x55534f);
  techo(5.62, 7.2, zv - 0.28, 2.3, 0.02, 'liso', 0x77736c);
  caja(5.64, 6.06, 0, 2.93, 1.0, 1.07, 'liso', 0x202226);
  caja(6.0, 6.03, 0.9, 1.7, 0.95, 1.0, 'metal', 0x9a9a9a);
  ventana('frente', 5.66, 7.17, 0.03, 2.9, 2.3, { vidrio: 0x2a2a2d, marco: 0x18191b, nx: 2 });

  // ---------- ground floor, right: pale shopfront ----------
  const cla = { vidrio: 0x98a3a8, marco: 0x24272b, grosor: 0.04, saliente: 0.05 };
  [[7.46, 7.85], [7.85, 10.55]].forEach(([a, b]) => {
    ventana('frente', a, b, 0.08, 3.1, zv, cla);
    ventana('frente', a, b, 3.1, 4.05, zv, cla);
  });
  caja(7.46, 10.55, 0, 0.08, zv - 0.06, zv, 'liso', 0x3b3e42);
  // inner framed window seen through the glass
  ventana('frente', 8.55, 10.1, 0.3, 2.35, zv - 0.02, { vidrio: 0x59625f, marco: 0x33373a, grosor: 0.06, saliente: 0.03, nx: 2 });
  // spotlight rail
  caja(8.7, 10.0, 2.55, 2.58, zv - 0.05, zv, 'metal', 0x222428);
  for (let i = 0; i < 5; i++) {
    const x = 8.75 + i * 0.28;
    caja(x, x + 0.06, 2.46, 2.56, zv - 0.07, zv, 'metal', 0x222428);
  }

  // ---------- built-in white planter boxes ----------
  [[1.75, 2.55], [2.62, 3.42], [3.49, 4.29], [4.36, 5.16], [7.55, 8.25], [8.33, 9.38], [9.46, 10.5]].forEach(([a, b]) => {
    caja(a, b, 0, 0.36, 0.42, 0.8, 'concreto', 0xc4c2ba);
    techo(a + 0.04, b - 0.04, 0.46, 0.76, 0.37, 'liso', 0x34482c);
    pano('frente', a, b, 0.17, 0.19, 0.41, 'liso', 0x96958f);
  });

  // ---------- green flags on the roof edge ----------
  const bandera = (xp, s) => {
    caja(xp - 0.03, xp + 0.03, 5.2, 8.3, 1.15, 1.21, 'metal', 0x2b302f);
    const z = 1.18;
    const top = [8.2, 7.85, 7.55, 7.35], bot = [6.0, 5.98, 6.05, 6.2];
    const dx = [0, 0.32, 0.62, 0.9], dz = [0, 0.13, -0.04, 0.12];
    const tono = [VERDE, 0x2a6b53, 0x1a4e3c];
    for (let i = 0; i < 3; i++) {
      cuad([xp + s * dx[i], bot[i], z + dz[i]], [xp + s * dx[i + 1], bot[i + 1], z + dz[i + 1]],
           [xp + s * dx[i + 1], top[i + 1], z + dz[i + 1]], [xp + s * dx[i], top[i], z + dz[i]], 'liso', tono[i]);
    }
  };
  bandera(0.65, 1);
  bandera(10.6, -1);

  // ---------- roof ----------
  techo(0.18, 10.82, 1.15, 31.22, 5.22, 'concreto', 0x85868a);
  caja(0, 0.18, 5.2, 5.6, 1.15, 31.4, 'liso', GRIS);
  caja(10.82, 11, 5.2, 5.6, 1.15, 31.4, 'liso', GRIS);
  caja(0.18, 10.82, 5.2, 5.6, 31.22, 31.4, 'liso', GRIS);
  for (let i = 0; i < 4; i++) {
    const z = 6 + i * 5.6;
    caja(3.6, 7.4, 5.2, 5.42, z, z + 1.6, 'metal', 0x8d9196);
    techo(3.7, 7.3, z + 0.1, z + 1.5, 5.44, 'vidrio', 0x8fa3ad);
  }
  caja(8.4, 9.6, 5.2, 6.05, 21, 22, 'metal', 0xb4b7b9);
  caja(8.4, 9.6, 5.2, 6.05, 23, 24, 'metal', 0xb4b7b9);

  // ---------- party walls: blank with panel joints ----------
  for (let i = 1; i < 6; i++) {
    const z = 1.15 + i * 5;
    pano('izq', z, z + 0.04, 0, 5.2, -0.01, 'liso', 0x7c7f85);
    pano('der', z, z + 0.04, 0, 5.2, 11 - 0.0 + 0.01, 'liso', 0x7c7f85);
  }

  // ---------- back ----------
  rejilla(0.8, 7.4, 1.1, 3.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 31.33, { vidrio: 0x59666d, marco: 0x2b2e32, saliente: 0.1, nx: 2 });
    pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, 31.41, 'vidrio', 0x59666d);
  }, { margenX: 0.25, margenY: 0.1 });
  pano('fondo', 8.4, 9.6, 0, 2.4, 31.41, 'metal', 0x4a4e54);
}
