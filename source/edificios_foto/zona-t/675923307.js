export const medidas = { ancho: 8.2, fondo: 14.5, alto: 9.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8f959f, JUNTA = 0x7c828c, PIEDRA = 0xae9875, NEGRO = 0x1d1e22;
  const VID = 0x46525a, BLANCO = 0xdcdcd8, OSC = 0x303236;
  const W = 8.2, F = 14.5, Y0 = 8.4, ZF = 0.25;
  const yTecho = z => 9.17 - 0.045 * (z + 0.12);

  // ---------- main volume ----------
  caja(0.02, W - 0.04, 0, Y0, ZF, F - 0.04, 'concreto', GRIS);

  // ---------- facade wall with real openings ----------
  const muro = (x0, x1, y0, y1) => {
    if (x1 - x0 < 0.01 || y1 - y0 < 0.01) return;
    caja(x0, x1, y0, y1, 0, ZF + 0.02, 'concreto', GRIS);
    for (let k = 1; k < 24; k++) {
      const y = k * 0.39;
      if (y > y0 + 0.03 && y < y1 - 0.05) pano('frente', x0, x1, y, y + 0.022, -0.008, 'liso', JUNTA);
    }
  };
  const TOP = 9.06;
  const tramo = (x0, x1, huecos) => {
    let y = 0;
    for (const [a0, a1, b0, b1] of huecos) {
      muro(x0, x1, y, b0);
      muro(x0, a0, b0, b1);
      muro(a1, x1, b0, b1);
      y = b1;
    }
    muro(x0, x1, y, TOP);
  };
  muro(0, 0.4, 0, TOP);
  tramo(0.4, 3.1, [[0.4, 3.1, 0.5, 2.5], [0.4, 3.1, 3.8, 5.5], [0.4, 3.1, 6.7, 8.15]]);
  muro(3.1, 3.5, 0, TOP);
  tramo(3.5, 5.1, [[3.5, 5.1, 0, 2.45], [4.05, 4.9, 4.4, 5.4], [4.0, 4.75, 6.6, 8.15]]);
  muro(5.1, 5.4, 0, TOP);
  tramo(5.4, 7.6, [[5.4, 7.6, 0.5, 2.5], [5.4, 7.6, 3.75, 5.5], [5.4, 7.6, 6.7, 8.2]]);
  muro(7.6, W, 0, TOP);

  // plinth
  caja(0, 3.5, 0, 0.22, -0.04, 0.02, 'concreto', 0x757a82);
  caja(5.1, W, 0, 0.22, -0.04, 0.02, 'concreto', 0x757a82);

  // sills
  const alfeizar = (a0, a1, y) => caja(a0 - 0.05, a1 + 0.05, y - 0.07, y, -0.05, 0.2, 'concreto', 0x9da2aa);
  alfeizar(0.4, 3.1, 6.7); alfeizar(4.0, 4.75, 6.6); alfeizar(5.4, 7.6, 6.7);
  alfeizar(4.05, 4.9, 4.4); alfeizar(0.4, 3.1, 0.5); alfeizar(5.4, 7.6, 0.5);

  // ---------- third floor ----------
  const P = 0.19;
  // left: high transom over three panes
  ventana('frente', 0.4, 3.1, 6.7, 7.8, P, { vidrio: VID, marco: BLANCO, grosor: 0.06, nx: 3, ny: 1 });
  ventana('frente', 0.4, 3.1, 7.8, 8.15, P, { vidrio: VID, marco: BLANCO, grosor: 0.06, nx: 2, ny: 1 });
  // narrow barred window
  ventana('frente', 4.0, 4.75, 6.6, 8.15, P, { vidrio: 0x3d474d, marco: OSC, grosor: 0.06, nx: 3, ny: 2 });
  // right: single pane, white lower band
  ventana('frente', 5.4, 7.6, 6.7, 8.2, P, { vidrio: 0x59656c, marco: OSC, grosor: 0.06, nx: 1, ny: 1 });
  pano('frente', 5.47, 7.53, 6.76, 7.12, P - 0.03, 'liso', 0xa9aeb2);

  // ---------- main sign ----------
  caja(1.1, 7.05, 5.86, 6.42, -0.12, 0.01, 'metal', NEGRO);
  aviso('frente', 1.13, 7.02, 5.89, 6.39, -0.13, 'CENTRO COMERCIAL EL LAGO', { fondo: 0x1d1e22, tinta: 0xf2f2f2 });

  // ---------- second floor ----------
  ventana('frente', 0.4, 3.1, 3.8, 5.5, P, { vidrio: VID, marco: OSC, grosor: 0.06, nx: 3, ny: 1 });
  aviso('frente', 0.5, 2.95, 5.02, 5.42, 0.115, 'CONFECCION', { fondo: 0x9cc9cf, tinta: 0x20364a });
  aviso('frente', 0.5, 2.95, 4.68, 5.02, 0.115, 'CLINICA DEL VESTIDO', { fondo: 0x9cc9cf, tinta: 0x1f6b52 });
  ventana('frente', 4.05, 4.9, 4.4, 5.4, P, { vidrio: 0x3a444a, marco: OSC, grosor: 0.07, nx: 1, ny: 1 });
  ventana('frente', 5.4, 7.6, 3.75, 5.5, P, { vidrio: 0x4e5d63, marco: OSC, grosor: 0.05, nx: 2, ny: 1 });

  // small floodlight under the main sign
  caja(4.45, 4.51, 5.68, 5.74, -0.22, 0.01, 'metal', 0x55585c);
  caja(4.38, 4.58, 5.6, 5.72, -0.32, -0.2, 'metal', 0xc8cacc);

  // ---------- shop signs ----------
  // blue
  caja(0.3, 3.2, 2.66, 3.5, -0.1, 0.01, 'metal', 0x2468ad);
  aviso('frente', 0.33, 3.17, 3.02, 3.47, -0.11, 'ARREGLOS', { fondo: 0x2371bd, tinta: 0xffffff });
  aviso('frente', 0.33, 3.17, 2.69, 3.02, -0.11, 'CONFECCION Y MODA', { fondo: 0x2371bd, tinta: 0xffffff });
  // green
  caja(3.27, 5.28, 2.7, 3.48, -0.1, 0.01, 'metal', 0x55786f);
  aviso('frente', 3.3, 5.25, 3.22, 3.45, -0.11, '312 603 3768', { fondo: 0x5b8479, tinta: 0xf4f4f0 });
  aviso('frente', 3.3, 5.25, 2.97, 3.22, -0.11, 'SE REFORMA', { fondo: 0x5b8479, tinta: 0xf4f4f0 });
  aviso('frente', 3.3, 5.25, 2.73, 2.97, -0.11, 'TODA CLASE DE PRENDAS', { fondo: 0x5b8479, tinta: 0xf4f4f0 });
  // white "Victor"
  caja(3.22, 5.33, 3.5, 4.34, -0.14, 0.01, 'metal', 0xd0d0d0);
  aviso('frente', 3.25, 4.65, 3.85, 4.31, -0.15, 'Victor', { fondo: 0xe6e6e6, tinta: 0x18181a });
  pano('frente', 4.65, 5.3, 3.85, 4.31, -0.15, 'liso', 0xe6e6e6);
  pano('frente', 4.82, 5.16, 3.93, 4.22, -0.16, 'liso', 0xa52a3c);
  aviso('frente', 3.25, 5.3, 3.53, 3.85, -0.15, 'Sastreria - Arreglos', { fondo: 0xe6e6e6, tinta: 0x6a6a6a });
  // pink "La aguja de oro"
  caja(5.36, 7.72, 2.74, 3.64, -0.12, 0.01, 'metal', 0x9c2447);
  aviso('frente', 5.39, 6.5, 3.42, 3.61, -0.13, 'SASTRERIA', { fondo: 0xb02a50, tinta: 0xf0dc6a });
  pano('frente', 6.5, 7.69, 3.42, 3.61, -0.13, 'liso', 0xb02a50);
  aviso('frente', 5.39, 7.69, 3.03, 3.42, -0.13, 'La aguja de oro', { fondo: 0xb02a50, tinta: 0xe9c65a });
  aviso('frente', 5.39, 7.69, 2.77, 3.03, -0.13, 'REPARACION DE TODA CLASE DE PRENDAS', { fondo: 0xb02a50, tinta: 0xffffff });

  // ---------- ground floor ----------
  ventana('frente', 0.4, 3.1, 0.5, 2.5, P, { vidrio: 0x2f393e, marco: OSC, grosor: 0.07, nx: 3, ny: 1 });
  // entrance: dark recess, metal frame and glazed leaves
  pano('frente', 3.5, 5.1, 0, 2.45, 0.24, 'liso', 0x17181b);
  caja(3.5, 3.58, 0, 2.45, 0.06, 0.26, 'metal', NEGRO);
  caja(5.02, 5.1, 0, 2.45, 0.06, 0.26, 'metal', NEGRO);
  caja(3.5, 5.1, 2.37, 2.45, 0.06, 0.26, 'metal', NEGRO);
  ventana('frente', 3.58, 4.3, 0.04, 2.37, 0.22, { vidrio: 0x2a3338, marco: 0x2b2c30, grosor: 0.08, nx: 1, ny: 2 });
  ventana('frente', 4.3, 5.02, 0.04, 2.37, 0.22, { vidrio: 0x20272b, marco: 0x2b2c30, grosor: 0.08, nx: 1, ny: 1 });
  caja(3.5, 5.1, 0, 0.05, -0.12, 0.26, 'concreto', 0x8b8a86);
  // right shop window with vinyl and white grille
  ventana('frente', 5.4, 7.6, 0.5, 2.5, P, { vidrio: 0x39434a, marco: OSC, grosor: 0.07, nx: 2, ny: 1 });
  aviso('frente', 5.5, 7.5, 1.55, 1.78, 0.115, 'SASTRERIA', { fondo: 0xa3957c, tinta: 0x5f2430 });
  aviso('frente', 5.5, 7.5, 0.98, 1.55, 0.115, 'La aguja de oro', { fondo: 0xa3957c, tinta: 0x5f2430 });
  aviso('frente', 5.5, 7.5, 0.6, 0.98, 0.115, 'REPARACION DE PRENDAS', { fondo: 0xa3957c, tinta: 0xeee6cc });
  for (let i = 0; i < 8; i++) {
    const x = 6.55 + i * 0.13;
    caja(x, x + 0.02, 1.78, 2.46, 0.09, 0.14, 'metal', 0xd8d8d4);
  }
  caja(6.5, 7.55, 2.1, 2.13, 0.085, 0.14, 'metal', 0xd8d8d4);

  // ---------- side walls: sloping tops ----------
  const lado = (x, col, mat) => cuad([x, Y0 - 0.02, ZF], [x, Y0 - 0.02, F - 0.04],
    [x, yTecho(F - 0.04) - 0.02, F - 0.04], [x, yTecho(ZF) - 0.02, ZF], mat, col);
  lado(0.02, GRIS, 'concreto');
  lado(W - 0.04, PIEDRA, 'ladrillo');
  // exposed stone on the right side, behind the painted return
  pano('der', 0.9, F - 0.04, 0, Y0, W - 0.03, 'ladrillo', PIEDRA);
  cuad([W - 0.03, Y0 - 0.02, ZF], [W - 0.03, Y0 - 0.02, 0.9],
    [W - 0.03, yTecho(0.9) - 0.02, 0.9], [W - 0.03, yTecho(ZF) - 0.02, ZF], 'concreto', GRIS);
  // irregular stone blocks
  const tonos = [0xc2ad88, 0x978260, 0xb8a27c, 0x86745a, 0xcab792];
  for (let j = 0; j < 14; j++) {
    for (let i = 0; i < 19; i++) {
      const h = (i * 7 + j * 11 + i * j * 3) % 10;
      if (h > 5) continue;
      const z = 1.0 + i * 0.7 + (j % 2) * 0.3;
      const y = 3.6 + j * 0.34;
      if (z + 0.56 > F - 0.1) continue;
      pano('der', z, z + 0.42 + (h % 3) * 0.06, y, y + 0.27, W - 0.018, 'concreto', tonos[(i + j * 2) % 5]);
    }
  }
  // concrete columns and tie beam in the party wall
  for (const z of [5.2, 9.8]) caja(W - 0.05, W - 0.005, 0, Y0, z, z + 0.28, 'concreto', 0x9b9282);
  // round vents
  for (const z of [4.2, 11.6]) {
    const R = 0.26, y = 7.3, n = 10, x = W - 0.003;
    for (let k = 0; k < n; k += 2) {
      const q = t => [x, y + R * Math.sin(t * 2 * Math.PI / n), z + R * Math.cos(t * 2 * Math.PI / n)];
      cuad([x, y, z], q(k), q(k + 1), q(k + 2), 'concreto', 0xd2cec2);
    }
    pano('der', z - 0.1, z + 0.1, y - 0.1, y + 0.1, W - 0.001, 'liso', 0x3b3a37);
  }
  // dark weathered coping along the sloping edge
  cuad([W - 0.012, yTecho(0.02) - 0.2, 0.02], [W - 0.012, yTecho(F - 0.04) - 0.2, F - 0.04],
    [W - 0.012, yTecho(F - 0.04), F - 0.04], [W - 0.012, yTecho(0.02), 0.02], 'concreto', 0x5b5851);

  // ---------- back ----------
  caja(0.02, W - 0.04, Y0 - 0.02, yTecho(F) - 0.02, F - 0.2, F - 0.04, 'concreto', GRIS);
  for (const y of [3.9, 6.8]) {
    ventana('fondo', 1.0, 2.8, y, y + 1.3, F - 0.04, { vidrio: VID, marco: BLANCO, saliente: 0.03, nx: 3, ny: 1 });
    ventana('fondo', 5.4, 7.2, y, y + 1.3, F - 0.04, { vidrio: VID, marco: BLANCO, saliente: 0.03, nx: 3, ny: 1 });
  }
  pano('fondo', 3.6, 4.6, 0, 2.2, F - 0.025, 'metal', 0x50545a);

  // ---------- roof: corrugated metal sheet with front eave ----------
  inclinado(0, W, yTecho(-0.12), -0.12, yTecho(F), F, 'metal', 0x858a8e);
  for (let i = 0; i < 27; i++) {
    const x = 0.05 + i * 0.3;
    inclinado(x, x + 0.07, yTecho(-0.12) + 0.02, -0.12, yTecho(F) + 0.02, F, 'metal', 0x6b7074);
    caja(x, x + 0.07, 9.12, 9.19, -0.13, -0.06, 'metal', 0x5e6367);
  }
  caja(0, W, 9.04, 9.15, -0.12, 0.05, 'metal', 0x54595e);
}
