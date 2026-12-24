export const medidas = { ancho: 11.3, fondo: 6.4, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const blanco = 0xe4e5e2, gris = 0xa3a8aa, claro = 0xc6cac9, oscuro = 0x565b5c;
  const verde = 0x2f6044, amarillo = 0xe0b321, cemento = 0xaaa89f, vidrioOsc = 0x24343b;

  // ---------- Curved canopy over the access lanes ----------
  const perfil = [[0.2, 6.68], [1.2, 6.76], [2.2, 6.74], [3.0, 6.62], [3.7, 6.44],
                  [4.3, 6.2], [4.85, 5.88], [5.35, 5.5], [5.8, 5.08]];
  const zf = -0.95, zb = 6.3, g = 0.24;
  const yTecho = (x) => {
    for (let i = 0; i < perfil.length - 1; i++) {
      const a = perfil[i], b = perfil[i + 1];
      if (x <= b[0]) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
    }
    return perfil[perfil.length - 1][1];
  };
  for (let i = 0; i < perfil.length - 1; i++) {
    const [xa, ya] = perfil[i], [xb, yb] = perfil[i + 1];
    cuad([xa, ya, zf], [xb, yb, zf], [xb, yb, zb], [xa, ya, zb], 'metal', claro);
    cuad([xa, ya - g, zf], [xb, yb - g, zf], [xb, yb - g, zb], [xa, ya - g, zb], 'liso', oscuro);
    for (const z of [zf, zb]) {
      cuad([xa, ya - g, z], [xb, yb - g, z], [xb, yb, z], [xa, ya, z], 'metal', blanco);
    }
  }
  pano('izq', zf, zb, 6.68 - g, 6.68, 0.2, 'metal', blanco);
  pano('der', zf, zb, 5.08 - g, 5.08, 5.8, 'metal', blanco);

  // Purlins running front to back beneath the roof
  for (const x of [0.35, 1.2, 2.2, 3.0, 3.7, 4.3, 4.85, 5.3]) {
    const y = yTecho(x) - g;
    caja(x - 0.05, x + 0.05, y - 0.13, y + 0.06, zf + 0.12, zb - 0.12, 'metal', 0x8d9393);
  }
  // Ribs following the curve
  for (const z of [0.6, 2.9, 5.3]) {
    for (let i = 0; i < perfil.length - 1; i++) {
      const [xa, ya] = perfil[i], [xb, yb] = perfil[i + 1];
      for (const dz of [-0.07, 0.07]) {
        cuad([xa, ya - g - 0.24, z + dz], [xb, yb - g - 0.2, z + dz],
             [xb, yb - g, z + dz], [xa, ya - g, z + dz], 'metal', blanco);
      }
      cuad([xa, ya - g - 0.24, z - 0.07], [xb, yb - g - 0.2, z - 0.07],
           [xb, yb - g - 0.2, z + 0.07], [xa, ya - g - 0.24, z + 0.07], 'metal', blanco);
    }
  }

  // Columns, masts and stay cables
  const mastiles = [0.75, 3.9];
  for (const z of [0.6, 5.3]) {
    for (const x of mastiles) {
      caja(x - 0.24, x + 0.24, 0, 0.75, z - 0.24, z + 0.24, 'concreto', cemento);
      caja(x - 0.15, x + 0.15, 0.7, 6.8, z - 0.15, z + 0.15, 'metal', blanco);
      caja(x - 0.12, x + 0.12, 6.0, 9.4, z - 0.12, z + 0.12, 'metal', blanco);
      caja(x - 0.2, x + 0.2, yTecho(x) - 0.1, yTecho(x) + 0.13, z - 0.2, z + 0.2, 'metal', gris);
      // Struts bracing the curved end
      for (const s of [-1, 1]) {
        const xe = x + s * 1.25;
        if (xe < 0.3) continue;
        const ye = yTecho(xe) - g - 0.12;
        cuad([x, 4.75, z], [x, 4.95, z], [xe, ye + 0.08, z], [xe, ye - 0.1, z], 'metal', blanco);
      }
    }
    const cable = (x0, y0, x1) => {
      const y1 = yTecho(x1);
      cuad([x0, y0 - 0.05, z], [x0, y0, z], [x1, y1 + 0.03, z], [x1, y1 - 0.03, z], 'metal', blanco);
    };
    cable(0.75, 9.15, 2.3);
    cable(3.9, 9.15, 2.3);
    cable(3.9, 9.15, 5.4);
    cable(3.9, 8.3, 4.9);
    cable(0.75, 9.15, 0.25);
  }

  // Sign beam and green lane signs
  caja(0.3, 4.2, 5.78, 5.94, -0.82, -0.68, 'metal', gris);
  for (const x of [0.5, 1.7, 2.9, 4.0]) {
    caja(x - 0.04, x + 0.04, 5.85, yTecho(x) - 0.08, -0.79, -0.71, 'metal', gris);
  }
  const letreros = [[0.4, 2.05, '4  VEHÍCULOS'], [2.45, 4.1, '5  VEHÍCULOS']];
  for (const [a, b, t] of letreros) {
    caja(a, b, 5.3, 5.82, -0.8, -0.7, 'liso', verde);
    aviso('frente', a + 0.03, b - 0.03, 5.33, 5.79, -0.815, t, {fondo: verde, tinta: 0xf1f4ee});
  }

  // ---------- Lane island and control kiosk ----------
  caja(2.85, 5.0, 0, 0.18, 0.1, 5.8, 'concreto', cemento);
  caja(3.15, 4.7, 0.15, 2.7, 1.3, 4.3, 'metal', gris);
  caja(3.02, 4.83, 2.65, 2.83, 1.15, 4.45, 'metal', blanco);
  // Glazed kiosk front: main pane plus lower lights
  ventana('frente', 3.22, 4.63, 0.98, 2.52, 1.3, {vidrio: vidrioOsc, marco: blanco, nx: 2});
  ventana('frente', 3.22, 4.63, 0.3, 0.94, 1.3, {vidrio: vidrioOsc, marco: blanco, nx: 2});
  ventana('izq', 1.5, 3.1, 1.05, 2.45, 3.15, {vidrio: vidrioOsc, marco: blanco, nx: 2});
  ventana('der', 1.5, 3.1, 1.05, 2.45, 4.7, {vidrio: vidrioOsc, marco: blanco, nx: 2});
  ventana('fondo', 3.4, 4.45, 1.05, 2.35, 4.3, {vidrio: vidrioOsc, marco: blanco});
  pano('der', 3.3, 4.1, 0.2, 2.3, 4.72, 'metal', 0x858c8f);
  // Yellow and black protection bollards
  for (const x of [3.1, 4.7]) {
    for (let k = 0; k < 4; k++) {
      caja(x - 0.09, x + 0.09, 0.15 + k * 0.22, 0.37 + k * 0.22, 0.2, 0.38,
           'liso', k % 2 ? 0x252525 : amarillo);
    }
  }

  // Metal fence joining kiosk island and pedestrian gatehouse
  baranda('frente', 4.65, 6.3, 0, 4.0, {alto: 2.35, color: 0xa9b1b5, cada: 0.14});
  caja(5.4, 5.48, 0, 2.4, 3.96, 4.04, 'metal', gris);

  // ---------- Pedestrian gatehouse, set back on the right ----------
  caja(5.95, 11.15, 2.88, 3.12, 3.4, 6.32, 'concreto', 0xbfc0ba);
  caja(6.0, 11.1, 3.1, 3.17, 3.48, 6.25, 'metal', 0x8e9492);
  caja(6.05, 11.05, 2.7, 2.9, 3.62, 3.76, 'metal', 0x777d7e);
  caja(6.05, 11.05, 2.7, 2.9, 6.02, 6.15, 'metal', 0x777d7e);

  // Guard cabin
  caja(6.15, 8.0, 0, 2.9, 3.72, 6.15, 'metal', 0xa7afb3);
  caja(6.13, 8.02, 0, 0.16, 3.7, 6.17, 'concreto', 0x85867f);
  ventana('frente', 6.25, 7.9, 1.1, 2.44, 3.72, {vidrio: vidrioOsc, marco: 0x3b4144, nx: 2});
  pano('frente', 6.3, 7.85, 2.46, 2.66, 3.7, 'liso', 0xd5d8d6);
  ventana('izq', 4.1, 5.7, 1.3, 2.4, 6.15, {vidrio: vidrioOsc, marco: 0x3b4144, nx: 2});
  ventana('der', 3.95, 4.8, 1.3, 2.4, 8.0, {vidrio: vidrioOsc, marco: 0x3b4144});
  pano('der', 5.05, 5.9, 0.17, 2.3, 8.02, 'metal', 0x757e82);
  ventana('fondo', 6.6, 7.5, 1.4, 2.3, 6.15, {vidrio: vidrioOsc, marco: 0x3b4144});

  // Concrete side wall and passage supports
  caja(10.55, 11.05, 0, 2.9, 3.72, 6.15, 'concreto', 0xb9b6ab);
  caja(8.2, 8.34, 0, 2.9, 3.74, 3.88, 'metal', claro);
  caja(9.38, 9.5, 0, 2.9, 3.74, 3.88, 'metal', claro);
  caja(9.38, 9.5, 0, 2.9, 5.95, 6.07, 'metal', claro);
  caja(8.0, 10.55, 0, 0.06, 3.72, 6.15, 'concreto', 0x969790);

  // Glazed screen closing the back of the passage, behind the turnstiles (inferred)
  ventana('frente', 8.0, 10.55, 0.06, 2.72, 6.08, {vidrio: 0x4f6670, marco: 0x777d7e, nx: 4});
  ventana('fondo', 8.0, 10.55, 0.06, 2.72, 6.1, {vidrio: 0x4f6670, marco: 0x777d7e, nx: 4});

  // Full-height turnstiles
  for (const cx of [8.85, 10.02]) {
    const cz = 4.85;
    caja(cx - 0.05, cx + 0.05, 0.03, 2.89, cz - 0.05, cz + 0.05, 'metal', 0x5b6265);
    for (let k = 0; k < 9; k++) {
      const y = 0.35 + k * 0.23;
      caja(cx - 0.45, cx + 0.45, y, y + 0.04, cz - 0.02, cz + 0.02, 'metal', 0x73797b);
      caja(cx - 0.02, cx + 0.02, y, y + 0.04, cz - 0.45, cz + 0.45, 'metal', 0x73797b);
    }
    caja(cx - 0.51, cx - 0.46, 0.03, 2.89, 4.3, 4.36, 'metal', gris);
    caja(cx + 0.46, cx + 0.51, 0.03, 2.89, 4.3, 4.36, 'metal', gris);
  }
  baranda('frente', 9.5, 10.55, 0.05, 3.82, {alto: 1.05, color: 0x7c8385, cada: 0.15});

  // Yellow pedestrian diamond above the entrance
  caja(9.28, 9.34, 3.05, 3.4, 3.5, 3.56, 'metal', gris);
  cuad([9.31, 3.2, 3.48], [9.65, 3.54, 3.48], [9.31, 3.88, 3.48], [8.97, 3.54, 3.48], 'liso', 0xd5dd22);
  caja(9.28, 9.34, 3.4, 3.62, 3.46, 3.5, 'liso', 0x202020);
  caja(9.27, 9.35, 3.64, 3.71, 3.46, 3.5, 'liso', 0x202020);
}
