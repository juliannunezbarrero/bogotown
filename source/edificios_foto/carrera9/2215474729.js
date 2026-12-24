export const medidas = { ancho: 8.0, fondo: 24.7, alto: 7.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8, D = 24.6;
  const blanco = 0xe9ebee, ladr = 0xa9694f, azul = 0x26386e, teja = 0xa9a69f;
  const oliva = 0x85803a, gris = 0x8d8a84, crema = 0xc9b993;
  const alero = 5.9, cumbre = 7.15, zR = 0.45;
  const yT = x => alero + (cumbre - alero) * (1 - Math.abs(x - 4) / 4);

  // ---------- Floor and enclosing walls ----------
  caja(0, W, 0, 0.04, 0, D, 'concreto', 0x9b958b);
  caja(0, 0.15, 0, alero, 0.2, D, 'ladrillo', ladr);
  caja(W - 0.15, W, 0, alero, 0.2, D, 'ladrillo', ladr);
  caja(0.15, W - 0.15, 0, alero, D - 0.2, D, 'ladrillo', ladr);
  for (const z of [D - 0.2, D]) {
    cuad([0, alero, z], [4, cumbre, z], [W, alero, z], [4, alero, z], 'metal', teja);
  }

  // Blue corrugated cladding inside, on the upper part of the side walls
  pano('der', 0.2, D - 0.2, 3.0, alero, 0.17, 'metal', azul);
  pano('izq', 0.2, D - 0.2, 3.0, alero, W - 0.17, 'metal', azul);
  for (let i = 0; i < 48; i++) {
    const z = 0.5 + i * 0.5;
    caja(0.15, 0.21, 3.0, alero - 0.05, z, z + 0.12, 'metal', 0x304680);
    caja(W - 0.21, W - 0.15, 3.0, alero - 0.05, z, z + 0.12, 'metal', 0x304680);
  }

  // High glazing on the back wall, visible through the open bay
  rejilla(0.5, 7.5, 3.5, 5.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, D - 0.2, {vidrio: 0x9db4c4, marco: blanco, nx: 3, ny: 2});
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: 0x7f95a5, marco: blanco, nx: 3, ny: 2});
  }, {margenX: 0.15, margenY: 0.05});
  // Dark low store at the far end
  caja(0.15, W - 0.15, 0, 2.9, 19.5, D - 0.2, 'liso', 0x4a443d);

  // ---------- Gable roof ----------
  const faldon = (xa, xb, za, zb, dy, color) => cuad(
    [xa, yT(xa) + dy, za], [xb, yT(xb) + dy, za],
    [xb, yT(xb) + dy, zb], [xa, yT(xa) + dy, zb], 'metal', color);
  for (const [xa, xb] of [[0, 4], [4, 8]]) {
    faldon(xa, xb, zR, D, 0.05, teja);
    faldon(xa, xb, zR, D, 0, 0x99948b);
    cuad([xa, yT(xa) - 0.03, zR], [xb, yT(xb) - 0.03, zR],
         [xb, yT(xb) + 0.07, zR], [xa, yT(xa) + 0.07, zR], 'metal', blanco);
  }
  // Translucent roof sheets
  for (let i = 0; i < 6; i++) {
    const z = 2.6 + i * 3.7;
    for (const [xa, xb] of [[1.0, 3.0], [5.0, 7.0]]) {
      faldon(xa, xb, z, z + 0.7, 0.07, 0xdfe6e6);
      faldon(xa, xb, z, z + 0.7, -0.02, 0xf2f5f3);
    }
  }
  // Corrugation ribs and ridge cap
  for (let i = 0; i < 40; i++) {
    const z = 0.7 + i * 0.6;
    faldon(0, 4, z, z + 0.08, 0.075, 0x8f8d88);
    faldon(4, 8, z, z + 0.08, 0.075, 0x8f8d88);
  }
  caja(3.85, 4.15, cumbre - 0.02, cumbre + 0.1, zR, D, 'metal', 0xb9b7b1);

  // White steel portal frames
  for (let i = 0; i < 7; i++) {
    const z = 0.55 + i * 3.7, g = 0.14;
    for (const [xa, xb] of [[0.15, 4], [4, 7.85]]) {
      const ha = xa === 4 ? 0.2 : 0.36, hb = xb === 4 ? 0.2 : 0.36;
      for (const zz of [z, z + g]) {
        cuad([xa, yT(xa), zz], [xb, yT(xb), zz],
             [xb, yT(xb) - hb, zz], [xa, yT(xa) - ha, zz], 'metal', blanco);
      }
      cuad([xa, yT(xa) - ha, z], [xb, yT(xb) - hb, z],
           [xb, yT(xb) - hb, z + g], [xa, yT(xa) - ha, z + g], 'metal', 0xd5d7d9);
    }
    caja(0.15, 0.35, 0, alero, z, z + g, 'metal', blanco);
    caja(W - 0.35, W - 0.15, 0, alero, z, z + g, 'metal', blanco);
  }
  // Purlins
  for (const x of [1.2, 2.4, 3.5, 4.5, 5.6, 6.8]) {
    caja(x - 0.04, x + 0.04, yT(x) - 0.13, yT(x) - 0.01, zR, D - 0.2, 'metal', 0xc9c8c3);
  }

  // ---------- White steel street frame ----------
  caja(0, 0.2, 0, 7.5, 0, 0.2, 'metal', blanco);
  caja(W - 0.2, W, 0, 7.5, 0, 0.2, 'metal', blanco);
  caja(0, W, 4.98, 5.2, -0.03, 0.22, 'metal', blanco);
  caja(0, W, 5.88, 6.0, 0.02, 0.16, 'metal', blanco);
  caja(0, W, 6.68, 6.8, 0.02, 0.16, 'metal', blanco);
  caja(0, W, 7.4, 7.54, 0, 0.18, 'metal', blanco);
  caja(3.9, 4.1, 5.2, 7.4, 0, 0.2, 'metal', blanco);
  // Ties from the street frame to the roof
  caja(3.93, 4.07, 6.95, 7.1, 0.18, 0.6, 'metal', blanco);
  caja(0, 0.15, alero - 0.12, alero, 0.15, 0.6, 'metal', blanco);
  caja(W - 0.15, W, alero - 0.12, alero, 0.15, 0.6, 'metal', blanco);
  // Posts either side of the vehicle entrance
  caja(2.25, 2.5, 0, 4.98, 0, 0.22, 'metal', blanco);
  caja(6.6, 6.82, 0, 4.98, 0, 0.22, 'metal', blanco);

  // ---------- Left bay: brick, glazing and rental sign ----------
  caja(0.2, 2.25, 0, 3.05, 0.06, 0.22, 'ladrillo', 0xb0705a);
  caja(2.25, 2.4, 0, 3.05, 0.22, 3.4, 'liso', crema);
  caja(0.15, 2.4, 0, 3.05, 3.25, 3.4, 'ladrillo', ladr);
  caja(0.15, 2.4, 3.0, 3.1, 0.1, 3.4, 'concreto', gris);
  caja(0.2, 2.25, 3.05, 3.15, 0.03, 0.2, 'concreto', 0xa39d92);
  caja(0.2, 2.25, 3.42, 3.54, 0.02, 0.18, 'metal', blanco);
  caja(0.2, 2.25, 3.15, 3.42, 0.12, 0.2, 'ladrillo', ladr);
  caja(0.2, 2.25, 3.54, 4.98, 0.12, 0.2, 'ladrillo', ladr);
  ventana('frente', 0.25, 2.2, 3.56, 4.36, 0.12, {vidrio: 0x54636d, marco: blanco, nx: 2, ny: 1});
  caja(0.24, 0.5, 1.45, 2.0, 0.0, 0.08, 'metal', 0xa8aaa8);
  // Yellow banner
  caja(0.3, 2.42, 4.36, 4.98, -0.07, 0.13, 'liso', 0xe8dc62);
  aviso('frente', 0.3, 2.42, 4.67, 4.98, -0.08, 'SE ARRIENDA BODEGA', {fondo: 0xf0e9b0, tinta: 0xc02a2a});
  aviso('frente', 0.3, 2.42, 4.36, 4.67, -0.08, '3002156735-3204499380', {fondo: 0xecdf4e, tinta: 0x1c1c1c});

  // ---------- Right bay: olive door and white corrugated panel ----------
  caja(6.82, 7.8, 0, 2.6, 0.08, 0.16, 'metal', oliva);
  caja(6.82, 6.88, 0, 2.6, 0.04, 0.1, 'metal', 0x9a954c);
  caja(7.74, 7.8, 0, 2.6, 0.04, 0.1, 'metal', 0x9a954c);
  caja(6.88, 7.74, 2.54, 2.6, 0.04, 0.1, 'metal', 0x9a954c);
  caja(6.93, 6.98, 1.05, 1.3, 0.02, 0.1, 'metal', 0x3a3a34);
  caja(6.82, 7.8, 2.6, 2.74, 0.02, 0.18, 'metal', blanco);
  caja(6.82, 7.8, 2.74, 4.72, 0.1, 0.16, 'metal', 0xd4d6d4);
  for (let i = 0; i < 7; i++) {
    const x = 6.87 + i * 0.135;
    caja(x, x + 0.06, 2.74, 4.72, 0.06, 0.11, 'metal', 0xe6e8e6);
  }
  ventana('frente', 6.84, 7.78, 4.72, 4.98, 0.14, {vidrio: 0x3a4a68, marco: blanco, grosor: 0.04});
  // Wrought scrollwork at the foot of the white panel
  caja(7.0, 7.65, 2.95, 2.98, 0.03, 0.07, 'metal', 0x55524c);
  caja(7.1, 7.13, 2.74, 2.97, 0.03, 0.07, 'metal', 0x55524c);
  caja(7.5, 7.53, 2.74, 2.97, 0.03, 0.07, 'metal', 0x55524c);

  // Gate leaves folded into the open bay
  caja(2.5, 2.56, 0, 3.3, 0.15, 1.9, 'metal', crema);
  caja(6.54, 6.6, 0, 3.3, 0.15, 1.9, 'metal', 0xb5a778);
  caja(2.56, 2.62, 0, 3.1, 0.3, 0.4, 'metal', 0xa03a2c);
}
