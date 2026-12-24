export const medidas = { ancho: 9.6, fondo: 24.0, alto: 8.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.6, D = 24.0, H = 8.0;
  const blanco = 0xd6d6d3, gris = 0xb9b9b5, negro = 0x202226, negro2 = 0x34373c;
  const vidrio = 0x3b464a, lamina = 0x9a9d9e;

  // ---- main volume (its front face is the bottom of the recesses) ----
  caja(0, W, 0, 7.2, 0.3, D, 'liso', blanco);

  // ---- front wall layer, with real openings ----
  const gx0 = 0.55, gx1 = 7.4;   // large black gate
  const px0 = 7.8, px1 = 8.95;   // narrow door
  const vx0 = 0.75, vx1 = 9.1;   // window band
  const yP = 3.3, v0 = 4.2, v1 = 6.15;
  caja(0, gx0, 0, yP, 0, 0.3, 'liso', blanco);
  caja(gx1, px0, 0, yP, 0, 0.3, 'liso', blanco);
  caja(px1, W, 0, yP, 0, 0.3, 'liso', blanco);
  caja(0, W, yP, v0, 0, 0.3, 'liso', blanco);
  caja(0, vx0, v0, v1, 0, 0.3, 'liso', blanco);
  caja(vx1, W, v0, v1, 0, 0.3, 'liso', blanco);
  caja(0, W, v1, H, 0, 0.3, 'liso', blanco);

  // ---- side and rear parapets ----
  caja(0, 0.2, 7.2, 7.9, 0.3, D, 'liso', blanco);
  caja(W - 0.2, W, 7.2, 7.9, 0.3, D, 'liso', blanco);
  caja(0.2, W - 0.2, 7.2, 7.5, D - 0.2, D, 'liso', blanco);
  // parapet flashing
  caja(0, W, H - 0.07, H, -0.04, 0, 'metal', gris);

  // ---- low gabled metal roof behind the parapets ----
  const rz0 = 0.3, rz1 = D - 0.2, xm = W / 2, yr = 7.8, ye = 7.25;
  cuad([0.2, ye, rz0], [xm, yr, rz0], [xm, yr, rz1], [0.2, ye, rz1], 'metal', lamina);
  cuad([xm, yr, rz0], [W - 0.2, ye, rz0], [W - 0.2, ye, rz1], [xm, yr, rz1], 'metal', lamina);
  cuad([0.2, 7.2, rz1], [W - 0.2, 7.2, rz1], [W - 0.2, ye, rz1], [xm, yr, rz1], 'metal', lamina);
  cuad([0.2, 7.2, rz1], [xm, yr, rz1], [0.2, ye, rz1], [0.2, 7.2, rz1], 'metal', lamina);
  caja(xm - 0.12, xm + 0.12, yr - 0.08, yr + 0.04, rz0, rz1, 'metal', 0x858889);
  // translucent roof sheets
  const yT = x => ye + (yr - ye) * (x - 0.2) / (xm - 0.2) + 0.025;
  for (let i = 0; i < 4; i++) {
    const z = 3.5 + i * 5;
    const a = 1.2, b = 3.9;
    cuad([a, yT(a), z], [b, yT(b), z], [b, yT(b), z + 1], [a, yT(a), z + 1], 'liso', 0xc9d2d2);
    cuad([W - a, yT(a), z], [W - b, yT(b), z], [W - b, yT(b), z + 1], [W - a, yT(a), z + 1], 'liso', 0xc9d2d2);
  }

  // ---- upper floor: continuous band of 8 panes ----
  const n = 8, paso = (vx1 - vx0) / n;
  for (let i = 0; i < n; i++) {
    ventana('frente', vx0 + i * paso, vx0 + (i + 1) * paso, v0, v1, 0.26,
      { vidrio: vidrio, marco: negro, grosor: 0.05, saliente: 0.06 });
  }
  caja(vx0 - 0.08, vx1 + 0.08, v0 - 0.08, v0, -0.06, 0.05, 'concreto', gris);

  // notices stuck on the glass
  const amar = 0xf0d83a, rojo = 0xc8322b, azul = 0x2b5fa5;
  const q0 = vx0 + paso, q1 = vx0 + 2 * paso, q2 = vx0 + 3 * paso;
  aviso('frente', q0 + 0.08, q1 - 0.06, 5.15, 5.6, 0.18, 'DIRECTA', { fondo: amar, tinta: rojo });
  aviso('frente', q0 + 0.08, q1 - 0.06, 4.65, 5.15, 0.18, 'Excelente', { fondo: amar, tinta: 0x222222 });
  aviso('frente', q1 + 0.06, q2 - 0.08, 5.15, 5.6, 0.18, 'VENTA', { fondo: amar, tinta: rojo });
  aviso('frente', q1 + 0.06, q2 - 0.08, 4.65, 5.15, 0.18, 'Ubicación', { fondo: amar, tinta: 0x222222 });
  aviso('frente', vx0 + 5 * paso + 0.08, vx0 + 7 * paso - 0.1, 4.55, 5.55, 0.18, 'SE ARRIENDA', { fondo: 0xe4e9ec, tinta: azul });

  // ---- large banner ----
  caja(0.9, 9.3, 6.55, 7.7, -0.06, 0, 'liso', rojo);
  aviso('frente', 0.96, 9.24, 7.08, 7.64, -0.075, 'SE ARRIENDA ESTE LOCAL', { fondo: 0xe9cf72, tinta: rojo });
  aviso('frente', 0.96, 5.0, 6.61, 7.08, -0.075, 'TU NEGOCIO ¡AQUÍ!', { fondo: 0xe9cf72, tinta: 0x2a2a2a });
  aviso('frente', 5.0, 9.24, 6.61, 7.08, -0.075, 'Tel.: 315 858 5966', { fondo: 0xe9cf72, tinta: 0x2a2a2a });

  // ---- large black panelled gate, recessed ----
  caja(gx0, gx1, 0, yP, 0.22, 0.3, 'metal', negro);
  for (let i = 0; i <= 8; i++) {
    const x = gx0 + (gx1 - gx0 - 0.06) * i / 8;
    caja(x, x + 0.06, 0, yP, 0.18, 0.22, 'metal', negro2);
  }
  for (let j = 0; j <= 6; j++) {
    const y = (yP - 0.05) * j / 6;
    caja(gx0, gx1, y, y + 0.05, 0.185, 0.22, 'metal', negro2);
  }
  caja(5.55, 5.62, 1.0, 1.3, 0.13, 0.18, 'metal', 0x8a8c8e);

  // ---- narrow black pedestrian door with glazed transom ----
  caja(px0, px1, 0, yP, 0.22, 0.3, 'metal', negro);
  ventana('frente', px0 + 0.05, px1 - 0.05, 2.4, yP - 0.05, 0.22,
    { vidrio: vidrio, marco: negro2, grosor: 0.05, saliente: 0.04 });
  caja(px0 + 0.06, px0 + 0.11, 0, 2.35, 0.18, 0.22, 'metal', negro2);
  caja(px1 - 0.11, px1 - 0.06, 0, 2.35, 0.18, 0.22, 'metal', negro2);
  caja(px0 + 0.11, px1 - 0.11, 1.1, 1.16, 0.18, 0.22, 'metal', negro2);
  caja(px0 + 0.18, px0 + 0.23, 1.2, 1.45, 0.16, 0.22, 'metal', 0x9a9c9e);

  // utility meter boxes and conduit at the left pier
  caja(0.1, 0.42, 1.25, 1.85, -0.12, 0, 'metal', 0x9b9c98);
  caja(0.14, 0.4, 0.65, 1.1, -0.1, 0, 'metal', 0xaaa9a3);
  caja(0.24, 0.29, 1.85, 4.0, -0.05, 0, 'metal', 0x8d8e8b);

  // weathered plinth on the piers
  caja(0, gx0, 0, 0.2, -0.02, 0, 'concreto', 0x9c9b96);
  caja(gx1, px0, 0, 0.2, -0.02, 0, 'concreto', 0x9c9b96);
  caja(px1, W, 0, 0.2, -0.02, 0, 'concreto', 0x9c9b96);

  // ---- side party walls: blank, with subtle structural joints ----
  for (let k = 1; k < 5; k++) {
    const z = k * 4.8;
    pano('izq', z - 0.03, z + 0.03, 0, 7.85, -0.005 + 0.005, 'concreto', gris);
    pano('der', z - 0.03, z + 0.03, 0, 7.85, W, 'concreto', gris);
  }

  // ---- back facade (inferred) ----
  rejilla(0.9, W - 0.9, 4.3, 5.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, { vidrio: vidrio, marco: negro, nx: 3, saliente: 0.06 });
    pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, D, 'vidrio', vidrio);
  }, { margenX: 0.3, margenY: 0 });
  pano('fondo', 1.2, 2.2, 0, 2.2, D, 'metal', negro);
  pano('fondo', 4.2, 8.2, 1.3, 2.6, D, 'vidrio', vidrio);
}
