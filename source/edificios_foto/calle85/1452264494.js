export const medidas = { ancho: 16.0, fondo: 22.5, alto: 14.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xc8b48c, CREMA2 = 0xb9a67f, NEGRO = 0x2c2f35, BANDA = 0x3a3e46;
  const LADR = 0x9a5a42, BAJO = 0x35363a, VID = 0x74838c, VCLARO = 0xa9b2b5, PANEL = 0x3b3e45;
  const PF = 0.2, PR = 1.3, PI = 0.25, PD = 15.8, PB = 22.4;
  const TOP = 12.0;

  // ---------- Massing: [x0, x1, z0, z1] ----------
  const vol = [
    [PI, 8.7, PF, 18.9],
    [2.25, 8.7, 18.9, PB],
    [8.7, 14.25, PR, PB],
    [14.25, PD, PR, 9.55],
    [14.25, 15.9, 17.6, PB]
  ];
  for (const [x0, x1, z0, z1] of vol) {
    caja(x0, x1, 0, 3.5, z0, z1, 'liso', BAJO);
    caja(x0, x1, 3.5, TOP, z0, z1, 'concreto', CREMA);
    techo(x0, x1, z0, z1, TOP + 0.02, 'concreto', 0x77766f);
  }

  // ---------- Dark slab bands wrapping each storey ----------
  const bandas = [[3.4, 3.8], [6.2, 6.58], [9.0, 9.38], [11.75, 12.15]];
  for (const [y0, y1] of bandas) {
    caja(0.1, 8.8, y0, y1, 0, 0.35, 'liso', BANDA);
    caja(0.1, 0.4, y0, y1, 0.35, 18.9, 'liso', BANDA);
    caja(8.6, 8.8, y0, y1, 0.35, 1.3, 'liso', BANDA);
    caja(8.7, 15.88, y0, y1, 1.12, 1.5, 'liso', BANDA);
    caja(15.6, 15.88, y0, y1, 1.5, 9.55, 'liso', BANDA);
    caja(2.25, 15.95, y0, y1, 22.2, 22.48, 'liso', BANDA);
  }

  // ---------- Upper storeys, main facade ----------
  const pisos = [3.6, 6.4, 9.2];
  pisos.forEach((b, i) => {
    const arr = b + 2.55, sill = b + 1.0, low = b + 0.32;
    const alto = i === 2;
    const op = (vidrio, ny) => ({ vidrio, marco: NEGRO, grosor: 0.07, saliente: 0.06, nx: 1, ny });

    // Large corner window on the projecting bay
    ventana('frente', 0.45, 1.3, low, arr, PF, op(alto ? VID : VCLARO, alto ? 2 : 1));
    ventana('frente', 1.3, 3.2, low, arr, PF, op(alto ? VID : VCLARO, 1));
    ventana('frente', 3.2, 4.05, low, arr, PF, op(alto ? VID : VCLARO, alto ? 2 : 1));

    // Second window of the projecting bay
    ventana('frente', 5.2, 5.95, sill, arr, PF, op(VID, 2));
    ventana('frente', 5.95, 7.5, sill, arr, PF, op(VCLARO, 1));
    ventana('frente', 7.5, 8.3, sill, arr, PF, op(VID, 2));
    caja(5.15, 8.35, sill - 0.08, sill, PF - 0.08, PF + 0.05, 'concreto', CREMA2);

    // Recessed wing: window, dark panel, window
    ventana('frente', 8.9, 9.85, sill, arr, PR, op(VID, 1));
    ventana('frente', 9.85, 10.7, sill, arr, PR, op(VID, alto ? 2 : 1));
    caja(10.7, 12.8, sill, arr, PR - 0.06, PR + 0.05, 'liso', PANEL);
    caja(11.72, 11.77, sill, arr, PR - 0.09, PR, 'metal', NEGRO);
    ventana('frente', 12.8, 13.85, sill, arr, PR, op(VCLARO, 1));
    ventana('frente', 13.85, 14.8, sill, arr, PR, op(VCLARO, alto ? 2 : 1));
    caja(8.85, 14.85, sill - 0.08, sill, PR - 0.08, PR + 0.05, 'concreto', CREMA2);

    // Right side: brick infill between slab bands
    pano('der', 1.95, 9.5, b + 0.15, b + 2.65, PD + 0.02, 'ladrillo', LADR);

    // Left side street facade
    ventana('izq', 0.5, 2.9, low, arr, PI, { vidrio: VID, marco: NEGRO, nx: 2, ny: 1 });
    for (let k = 0; k < 4; k++) {
      const z = 4.1 + k * 3.7;
      ventana('izq', z, z + 2.6, sill, arr, PI, { vidrio: k % 2 ? VCLARO : VID, marco: NEGRO, nx: 3, ny: 1 });
    }

    // Rear
    rejilla(2.7, 15.5, sill, arr, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, PB, { vidrio: VID, marco: NEGRO, nx: 3, ny: 1 });
    }, { margenX: 0.45, margenY: 0 });

    // Light well
    ventana('der', 11.0, 12.6, sill, arr, 14.25, { vidrio: VID, marco: NEGRO, nx: 2, ny: 1 });
    ventana('der', 14.2, 15.8, sill, arr, 14.25, { vidrio: VID, marco: NEGRO, nx: 2, ny: 1 });
  });

  // ---------- Second-floor signs ----------
  aviso('frente', 10.85, 12.65, 4.8, 5.95, PR - 0.11, "Tre's", { fondo: 0x2b2c30, tinta: 0xa08a68 });
  caja(14.87, 15.75, 3.8, 6.2, PR - 0.07, PR + 0.05, 'liso', 0x303238);
  const zl = PR - 0.09;
  const linea = (xa, ya, xb, yb) => {
    const dx = xb - xa, dy = yb - ya, L = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / L * 0.018, ny = dx / L * 0.018;
    cuad([xa + nx, ya + ny, zl], [xb + nx, yb + ny, zl], [xb - nx, yb - ny, zl], [xa - nx, ya - ny, zl], 'liso', 0xe6e4dc);
  };
  // Ice-cream cone outline
  const cono = [[15.07, 5.1], [15.31, 4.2], [15.55, 5.1], [15.07, 5.1], [15.05, 5.35], [15.14, 5.6], [15.31, 5.8], [15.48, 5.6], [15.57, 5.35], [15.55, 5.1]];
  for (let k = 0; k < cono.length - 1; k++) linea(cono[k][0], cono[k][1], cono[k + 1][0], cono[k + 1][1]);
  linea(15.15, 4.8, 15.43, 4.65);
  linea(15.47, 4.8, 15.22, 4.55);
  linea(15.09, 5.38, 15.5, 5.55);

  // ---------- Ground floor, left bay ----------
  for (let k = 0; k < 4; k++) {
    const a = 0.5 + k * 2.03;
    ventana('frente', a, a + 1.88, k === 2 ? 0.08 : 0.55, 2.65, PF, { vidrio: 0x47525a, marco: 0x1f2124, nx: 2, ny: 1 });
  }
  inclinado(0.15, 8.75, 2.75, -1.2, 3.4, 0.2, 'liso', 0x424348);
  caja(0.15, 8.75, 2.6, 2.77, -1.24, -1.18, 'liso', 0x4a4b50);
  caja(0.15, 8.75, 2.55, 2.61, -1.25, -1.17, 'liso', 0xd2d0c8);
  for (const x of [0.17, 4.45, 8.68]) caja(x, x + 0.05, 2.66, 2.72, -1.2, 0.22, 'metal', NEGRO);

  // ---------- Ground floor, green shopfront in the recessed wing ----------
  const VERDE = 0x2f4f38;
  caja(8.75, 15.8, 2.65, 3.4, PR - 0.1, PR + 0.05, 'liso', VERDE);
  caja(8.75, 15.8, 0, 0.45, PR - 0.1, PR + 0.05, 'liso', VERDE);
  for (const x of [8.75, 10.45, 12.15, 13.85, 15.55]) caja(x, x + 0.25, 0.45, 2.65, PR - 0.1, PR + 0.05, 'liso', VERDE);
  ventana('frente', 9.0, 10.45, 0.45, 2.65, PR, { vidrio: 0x4b5753, marco: 0x22352a, nx: 1, ny: 1 });
  ventana('frente', 12.4, 13.85, 0.45, 2.65, PR, { vidrio: 0x4b5753, marco: 0x22352a, nx: 2, ny: 1 });
  ventana('frente', 14.1, 15.55, 0.45, 2.65, PR, { vidrio: 0x4b5753, marco: 0x22352a, nx: 2, ny: 1 });
  // Food posters
  caja(10.7, 12.15, 0.45, 2.65, PR - 0.06, PR + 0.05, 'liso', 0x4a2a1c);
  pano('frente', 10.8, 12.05, 1.6, 2.5, PR - 0.08, 'liso', 0xb9793f);
  pano('frente', 10.8, 12.05, 0.6, 1.5, PR - 0.08, 'liso', 0xa8412c);
  // Grey awnings
  inclinado(8.85, 12.2, 2.75, -0.35, 3.4, 1.2, 'liso', 0x77787a);
  caja(8.85, 12.2, 2.58, 2.77, -0.39, -0.33, 'liso', 0x606164);
  inclinado(12.35, 15.8, 2.75, -0.35, 3.4, 1.2, 'liso', 0x8b8c8b);
  caja(12.35, 15.8, 2.58, 2.77, -0.39, -0.33, 'liso', 0x6d6e70);
  for (const x of [8.87, 12.13, 12.37, 15.73]) caja(x, x + 0.05, 2.66, 2.72, -0.35, 1.25, 'metal', NEGRO);

  // ---------- Ground floor, sides and rear ----------
  for (let k = 0; k < 4; k++) {
    const z = 1.0 + k * 4.4;
    ventana('izq', z, z + 2.8, 0.7, 2.8, PI, { vidrio: 0x47525a, marco: 0x1f2124, nx: 2, ny: 1 });
  }
  pano('der', 1.5, 9.5, 0, 3.4, PD + 0.02, 'ladrillo', LADR);
  caja(4, 5.1, 0, 2.3, PB - 0.05, PB + 0.05, 'metal', 0x55585c);
  ventana('fondo', 7, 9.4, 1.1, 2.6, PB, { vidrio: 0x47525a, marco: NEGRO, nx: 3, ny: 1 });
  ventana('fondo', 11, 13.4, 1.1, 2.6, PB, { vidrio: 0x47525a, marco: NEGRO, nx: 3, ny: 1 });

  // ---------- Roof terrace railing with horizontal bars ----------
  const Y = 12.15, H = 1.1, g = 0.04;
  const barX = (x0, x1, z) => {
    for (let r = 1; r <= 5; r++) {
      const y = Y + H * r / 5;
      caja(x0, x1, y - g, y, z, z + g, 'metal', NEGRO);
    }
    const n = Math.max(1, Math.round((x1 - x0) / 2.2));
    for (let k = 0; k <= n; k++) {
      const x = x0 + (x1 - x0 - 0.06) * k / n;
      caja(x, x + 0.06, Y - 0.05, Y + H, z - 0.01, z + 0.05, 'metal', NEGRO);
    }
  };
  const barZ = (z0, z1, x) => {
    for (let r = 1; r <= 5; r++) {
      const y = Y + H * r / 5;
      caja(x, x + g, y - g, y, z0, z1, 'metal', NEGRO);
    }
    const n = Math.max(1, Math.round((z1 - z0) / 2.2));
    for (let k = 0; k <= n; k++) {
      const z = z0 + (z1 - z0 - 0.06) * k / n;
      caja(x - 0.01, x + 0.05, Y - 0.05, Y + H, z, z + 0.06, 'metal', NEGRO);
    }
  };
  barX(0.25, 8.72, 0.15);
  barZ(0.15, 1.3, 8.68);
  barX(8.68, 15.78, 1.28);
  barZ(1.28, 9.5, 15.72);
  barZ(0.15, 18.85, 0.25);
  barX(2.4, 15.85, 22.3);

  // ---------- Rear stair enclosure ----------
  caja(9.2, 12.4, TOP, 14.15, 13.5, 17.5, 'concreto', CREMA2);
  caja(9.05, 12.55, 14.15, 14.3, 13.35, 17.65, 'liso', BANDA);
  caja(9.6, 10.5, TOP, 14.0, 13.45, 13.55, 'metal', 0x44474c);
  ventana('frente', 10.8, 12.1, 12.9, 13.9, 13.5, { vidrio: VID, marco: NEGRO, nx: 2, ny: 1 });
}
