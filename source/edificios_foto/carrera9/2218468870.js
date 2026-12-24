// The trees hide almost all of this building in the photos. Visible: low height, orange-tan
// brick, pale trim, dark barred windows. The plan follows the cadastre; the rest is inferred.
export const medidas = { ancho: 18.9, fondo: 16.8, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8734f, CO = 0xb9b0a0, PALE = 0xd8d4c8, DARK = 0x3a3b3c, GL = 0x36424a, ROOF = 0x7d7a74;
  const X0 = 0.1, X1 = 18.8, ZB = 16.7, H = 5.7, TOP = 6.3;
  const zones = [
    [X0, 4.8, 0],
    [4.8, 14.9, 1.7],
    [14.9, X1, 0.12]
  ];

  // Main volumes, with projecting wings and a recessed centre
  for (const [a, b, z] of zones) {
    caja(a, b, 0, H, z, ZB, 'ladrillo', BR);
    techo(a, b, z, ZB, H + 0.02, 'concreto', ROOF);
    // front parapet and coping
    caja(a, b, H, TOP, z, z + 0.2, 'ladrillo', BR);
    caja(a, b, TOP, TOP + 0.1, z - 0.06, z + 0.26, 'concreto', CO);
    // plinth and floor slab band
    caja(a, b, 0, 0.35, z - 0.05, z + 0.1, 'concreto', 0x8d877c);
    caja(a, b, 2.75, 2.97, z - 0.05, z + 0.1, 'concreto', CO);
  }

  // Side and rear parapets
  caja(X0, X0 + 0.2, H, TOP, 0.2, ZB, 'ladrillo', BR);
  caja(X1 - 0.2, X1, H, TOP, 0.32, ZB, 'ladrillo', BR);
  caja(X0, X1, H, TOP, ZB - 0.2, ZB, 'ladrillo', BR);
  caja(X0 - 0.04, X0 + 0.25, TOP, TOP + 0.1, 0.26, ZB, 'concreto', CO);
  caja(X1 - 0.25, X1 + 0.04, TOP, TOP + 0.1, 0.38, ZB, 'concreto', CO);
  caja(X0, X1, TOP, TOP + 0.1, ZB - 0.25, ZB + 0.04, 'concreto', CO);
  // returns of the wings above the recess
  caja(4.6, 4.8, H, TOP, 0.2, 1.7, 'ladrillo', BR);
  caja(14.9, 15.1, H, TOP, 0.32, 1.7, 'ladrillo', BR);
  caja(4.55, 4.85, TOP, TOP + 0.1, 0.26, 1.7, 'concreto', CO);
  caja(14.85, 15.15, TOP, TOP + 0.1, 0.38, 1.7, 'concreto', CO);

  const win = (cara, a, b, y0, y1, p, nx) =>
    ventana(cara, a, b, y0, y1, p, {vidrio: GL, marco: PALE, nx: nx, ny: 1});

  // Security bars in front of the ground-floor windows
  const bars = (a, b, y0, y1, z) => {
    const n = Math.round((b - a) / 0.28);
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, z - 0.1, z - 0.07, 'metal', DARK);
    }
    caja(a - 0.03, b + 0.03, y0 - 0.03, y0 + 0.02, z - 0.1, z + 0.01, 'metal', DARK);
    caja(a - 0.03, b + 0.03, y1 - 0.02, y1 + 0.03, z - 0.1, z + 0.01, 'metal', DARK);
  };

  // Wing windows
  for (const [a, b, z] of [[1.15, 3.75, 0], [15.6, 18.1, 0.12]]) {
    win('frente', a, b, 0.95, 2.35, z, 3);
    bars(a, b, 0.95, 2.35, z);
    win('frente', a, b, 3.8, 5.15, z, 3);
    caja(a - 0.1, b + 0.1, 3.68, 3.79, z - 0.12, z + 0.05, 'concreto', CO);
    caja(a - 0.1, b + 0.1, 5.18, 5.3, z - 0.12, z + 0.05, 'concreto', CO);
  }

  // Recessed centre, ground floor
  for (const [a, b] of [[5.5, 8.0], [11.7, 14.2]]) {
    win('frente', a, b, 0.95, 2.35, 1.7, 3);
    bars(a, b, 0.95, 2.35, 1.7);
  }
  // Entrance with sidelights
  caja(8.65, 11.05, 0, 0.12, 0.7, 1.7, 'concreto', CO);
  caja(9.35, 10.35, 0.12, 2.3, 1.62, 1.72, 'liso', 0x55402f);
  caja(10.18, 10.24, 1.0, 1.35, 1.57, 1.63, 'metal', 0xb8b8b4);
  ventana('frente', 8.8, 9.3, 0.4, 2.3, 1.7, {vidrio: GL, marco: PALE});
  ventana('frente', 10.4, 10.9, 0.4, 2.3, 1.7, {vidrio: GL, marco: PALE});

  // Recessed centre, upper balcony, which also shelters the entrance
  caja(7.9, 11.8, 2.75, 2.97, 0.6, 1.75, 'concreto', CO);
  baranda('frente', 7.95, 11.75, 2.97, 0.66, {alto: 0.95, color: DARK, cada: 0.16});
  baranda('izq', 0.66, 1.7, 2.97, 7.95, {alto: 0.95, color: DARK, cada: 0.16});
  baranda('der', 0.66, 1.7, 2.97, 11.75, {alto: 0.95, color: DARK, cada: 0.16});
  win('frente', 8.6, 11.1, 3.02, 5.15, 1.7, 4);
  for (const [a, b] of [[5.4, 7.4], [12.3, 14.3]]) {
    win('frente', a, b, 3.8, 5.15, 1.7, 2);
    caja(a - 0.1, b + 0.1, 3.68, 3.79, 1.58, 1.75, 'concreto', CO);
    caja(a - 0.1, b + 0.1, 5.18, 5.3, 1.58, 1.75, 'concreto', CO);
  }

  // Side facades
  for (const y of [0.95, 3.8]) {
    for (const z of [2.6, 7.4, 12.2]) {
      win('izq', z, z + 1.7, y, y + 1.35, X0, 2);
      win('der', z, z + 1.7, y, y + 1.35, X1, 2);
    }
  }
  caja(X0 - 0.04, X0 + 0.1, 2.75, 2.97, 0.1, ZB, 'concreto', CO);
  caja(X1 - 0.1, X1 + 0.04, 2.75, 2.97, 0.22, ZB, 'concreto', CO);

  // Back facade
  rejilla(X0, X1, 3.0, 5.7, 5, 1, (a, b) => {
    const c = (a + b) / 2;
    win('fondo', c - 0.95, c + 0.95, 3.8, 5.15, ZB, 2);
  });
  rejilla(X0, X1, 0, 2.7, 5, 1, (a, b, y0, y1, i) => {
    const c = (a + b) / 2;
    if (i === 2) {
      win('fondo', c - 1.2, c + 1.2, 0.1, 2.3, ZB, 3);
    } else {
      win('fondo', c - 0.95, c + 0.95, 0.95, 2.35, ZB, 2);
    }
  });
  caja(X0, X1, 2.75, 2.97, ZB - 0.1, ZB + 0.04, 'concreto', CO);

  // Roof: stair and tank housing, skylight, vents
  caja(8.0, 11.2, H, 7.55, 9.6, 13.0, 'ladrillo', BR);
  caja(7.9, 11.3, 7.55, 7.7, 9.5, 13.1, 'concreto', CO);
  caja(8.5, 9.4, H, 7.4, 9.55, 9.65, 'metal', 0x6b6e70);
  ventana('frente', 9.9, 10.8, 6.6, 7.2, 9.6, {vidrio: GL, marco: PALE});
  caja(8.6, 10.6, H, 5.95, 5.0, 7.0, 'concreto', CO);
  techo(8.7, 10.5, 5.1, 6.9, 5.97, 'vidrio', 0x7f929b);
  for (const x of [3.0, 15.8]) {
    caja(x, x + 0.35, H, 6.6, 11.5, 11.85, 'metal', 0x8b8e90);
  }
}
