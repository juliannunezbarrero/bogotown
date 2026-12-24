export const medidas = { ancho: 14, fondo: 5, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x2f62a3, AZUL_OSC = 0x24487c, LONA = 0x9ba3a6, LONA2 = 0x8b9498;
  const VERDE = 0x62ae90, VERDE_CLARO = 0x9ccfba, VERDE_OSC = 0x4b9478;
  const LIMA = 0xa9bf3a, OSCURO = 0x33383c;

  // Roof slope: low eave on the street, rising to the back
  const Z0 = 0.15, Z1 = 4.95, Y0 = 3.0, Y1 = 4.6;
  const yr = z => Y0 + (z - Z0) * (Y1 - Y0) / (Z1 - Z0);

  // Main enclosed volume, set back behind the fence
  const bx0 = 0.14, bx1 = 13.72, bz0 = 0.42, bz1 = 4.9;
  caja(bx0, bx1, 0, 3.05, bz0, bz1, 'liso', OSCURO);
  // Back wall and side gables up to the sloping roof
  caja(bx0, bx1, 3.0, yr(4.78), 4.78, bz1, 'ladrillo', 0x9a7460);
  pano('fondo', bx0, bx1, 0, 3.0, bz1 + 0.01, 'ladrillo', 0x9a7460);
  cuad([bx1, 3.0, bz0], [bx1, 3.0, bz1], [bx1, yr(bz1), bz1], [bx1, yr(bz0), bz0], 'liso', LONA);
  cuad([bx0, 3.0, bz0], [bx0, 3.0, bz1], [bx0, yr(bz1), bz1], [bx0, yr(bz0), bz0], 'liso', LIMA);

  // Green corrugated roof with pale weathered streaks
  const n = 28, rx0 = 0.12, rx1 = 13.9, w = (rx1 - rx0) / n;
  for (let i = 0; i < n; i++) {
    const a = rx0 + i * w, b = a + w;
    const c = i % 4 === 1 ? VERDE_CLARO : (i % 4 === 3 ? 0x57a386 : VERDE);
    cuad([a, Y0, Z0], [b, Y0, Z0], [b, Y1, Z1], [a, Y1, Z1], 'liso', c);
    // raised rib at each sheet joint
    cuad([a, Y0 + 0.03, Z0], [a + 0.05, Y0 + 0.03, Z0],
         [a + 0.05, Y1 + 0.03, Z1], [a, Y1 + 0.03, Z1], 'liso', i % 4 === 1 ? 0xb9dccd : VERDE_OSC);
  }
  // Eave fascia and gutter
  caja(rx0, rx1, 2.88, 3.02, Z0, Z0 + 0.1, 'metal', VERDE_OSC);
  caja(rx0, rx1, 2.76, 2.9, Z0 + 0.04, bz0 + 0.02, 'metal', AZUL_OSC);
  // Upper edge at the back
  caja(rx0, rx1, Y1 - 0.12, Y1 + 0.04, 4.88, 4.97, 'metal', VERDE_OSC);

  // Left end wall: lime green, with the CARWASH banner above the roof
  caja(0, 0.14, 0, 4.7, 0.1, 4.97, 'liso', LIMA);
  caja(0.02, 0.12, 4.7, 6.25, 0.5, 4.8, 'liso', 0xa9c9dc);
  caja(0, 0.14, 4.6, 6.3, 0.42, 0.5, 'metal', 0x77736a);
  caja(0, 0.14, 4.6, 6.3, 4.8, 4.88, 'metal', 0x77736a);
  aviso('der', 0.5, 4.8, 5.45, 6.2, 0.135, 'CARWASH', {fondo: 0x9fc3da, tinta: 0xf4f8fa});
  aviso('der', 0.5, 4.8, 4.75, 5.45, 0.135, 'ProntoWash', {fondo: 0x86b3d2, tinta: 0xf4f8fa});

  // Translucent grey sheeting between the structural posts
  const postes = [0.1, 4.65, 8.6, 12.65, 13.9];
  for (let k = 0; k < 4; k++) {
    const a = Math.max(postes[k] + 0.08, 0.22), b = Math.min(postes[k + 1] - 0.08, 13.66);
    const m = k === 3 ? 1 : 3;
    for (let j = 0; j < m; j++) {
      const s = (b - a) / m;
      ventana('frente', a + j * s, a + (j + 1) * s, 0.35, 2.74, bz0 - 0.01,
        {vidrio: (j + k) % 2 ? LONA2 : LONA, marco: 0x7d868b, grosor: 0.04, saliente: 0.03});
    }
  }
  // Blue lettering on the sheeting
  aviso('frente', 2.95, 4.5, 1.3, 1.85, bz0 - 0.06, 'ProntoWash', {fondo: LONA, tinta: 0x3f78ad});
  aviso('frente', 10.7, 12.45, 1.3, 1.9, bz0 - 0.06, 'ProntoWash', {fondo: LONA, tinta: 0x3f78ad});
  // Gate jambs seen behind the fence
  for (const x of [7.62, 7.84, 13.45, 13.6]) {
    caja(x - 0.045, x + 0.045, 0, 2.8, 0.3, bz0 + 0.01, 'metal', AZUL_OSC);
  }

  // Front fence: posts tied back to the volume, rails and pointed bars
  for (const x of postes) {
    caja(x - 0.075, x + 0.075, 0, 4.0, -0.075, 0.075, 'metal', AZUL);
    caja(x - 0.04, x + 0.04, 2.76, 2.88, 0.05, bz0 + 0.02, 'metal', AZUL_OSC);
  }
  caja(0.03, 13.97, 0.12, 0.22, -0.035, 0.035, 'metal', AZUL);
  caja(0.03, 13.97, 2.84, 2.94, -0.035, 0.035, 'metal', AZUL);
  const nb = 56;
  for (let i = 1; i < nb; i++) {
    const x = 0.1 + i * 13.8 / nb;
    caja(x - 0.022, x + 0.022, 0.04, 3.12, -0.022, 0.022, 'metal', AZUL);
    cuad([x - 0.022, 3.12, 0], [x + 0.022, 3.12, 0], [x + 0.004, 3.24, 0], [x - 0.004, 3.24, 0], 'metal', AZUL);
  }

  // Right side: same fence returning along the depth, with sheeting behind
  for (const z of [2.5, 4.88]) {
    caja(13.83, 13.97, 0, 4.0, z - 0.07, z + 0.07, 'metal', AZUL);
    caja(13.7, 13.86, 2.76, 2.88, z - 0.04, z + 0.04, 'metal', AZUL_OSC);
  }
  caja(13.87, 13.93, 0.12, 0.22, 0, 4.9, 'metal', AZUL);
  caja(13.87, 13.93, 2.84, 2.94, 0, 4.9, 'metal', AZUL);
  for (let i = 1; i < 19; i++) {
    const z = i * 4.88 / 19;
    caja(13.88, 13.92, 0.04, 2.95, z - 0.022, z + 0.022, 'metal', AZUL);
  }
  pano('der', 0.5, 2.6, 0.35, 2.74, bx1 + 0.015, 'liso', LONA);
  pano('der', 2.7, 4.8, 0.35, 2.74, bx1 + 0.015, 'liso', LONA2);
}
