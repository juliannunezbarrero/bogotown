export const medidas = { ancho: 10.1, fondo: 24.6, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const A = 10.1;
  const B = 1.7;    // front of the projecting white band and roof fascia
  const W = 2.3;    // wall plane, both storeys
  const R = W + 1.2; // back of the entrance recess
  const F = 16;     // back of the main volume
  const blanco = 0xf1efec, muro = 0xe3dcd8, junta = 0xc4bdb9, marco = 0xeeebe6;
  const reja = 0xe9e7e2, gris = 0x858a8c, oscuro = 0x3c4347, azul = 0x2458a6;

  // ---------- main volumes ----------
  caja(0, A, 0, 2.75, R, F, 'liso', muro);
  caja(0, 3.7, 0, 2.75, W, R, 'liso', muro);
  caja(5.7, A, 0, 2.75, W, R, 'liso', muro);
  caja(0, A, 2.75, 5.4, W, F, 'liso', muro);
  // projecting smooth white band and roof fascia
  caja(0, A, 2.75, 3.95, B, W, 'liso', blanco);
  caja(0, A, 5.4, 5.75, B, F, 'liso', blanco);
  // parapets and roof finish
  caja(0, A, 5.75, 5.95, B, B + 0.2, 'liso', blanco);
  caja(0, A, 5.75, 5.95, F - 0.2, F, 'liso', blanco);
  caja(0, 0.18, 5.75, 5.95, B + 0.2, F - 0.2, 'liso', blanco);
  caja(A - 0.18, A, 5.75, 5.95, B + 0.2, F - 0.2, 'liso', blanco);
  techo(0.18, A - 0.18, B + 0.2, F - 0.2, 5.765, 'concreto', 0x8f8983);
  // metal flashing on the front edge
  caja(0, A, 5.95, 5.98, B, B + 0.22, 'metal', 0xb9b6b1);

  // rear service wing
  caja(5.6, A, 0, 2.7, F, 24.6, 'liso', muro);
  caja(5.6, A, 2.7, 2.9, F, 24.6, 'concreto', 0xaaa49c);

  // ---------- upper floor, front ----------
  // horizontal siding joints on the solid wall stretches
  const lisos = [[0.02, 0.55], [3.25, 4.5], [6.05, 6.35]];
  for (const s of lisos)
    for (const y of [4.3, 4.65, 5.0])
      pano('frente', s[0], s[1], y, y + 0.025, W - 0.012, 'liso', junta);
  pano('frente', 4.5, 6.05, 4.4, 4.425, W - 0.012, 'liso', junta);

  function cartel(a0, a1, y0, y1, p) {
    const h = y1 - y0, m = (a1 - a0) * 0.12;
    aviso('frente', a0, a1, y0 + h * 0.74, y1, p, 'ARRIENDO', { fondo: azul, tinta: 0xffffff });
    pano('frente', a0, a1, y0, y0 + h * 0.74, p, 'liso', azul);
    pano('frente', a0 + m, a1 - m, y0 + h * 0.36, y0 + h * 0.68, p - 0.01, 'liso', 0xf4f4f4);
    pano('frente', a0 + m * 2, a1 - m * 2, y0 + h * 0.45, y0 + h * 0.54, p - 0.02, 'liso', azul);
    pano('frente', a0 + m, a1 - m, y0 + h * 0.2, y0 + h * 0.25, p - 0.01, 'liso', 0xf4f4f4);
    pano('frente', a0 + m, a1 - m, y0 + h * 0.09, y0 + h * 0.14, p - 0.01, 'liso', 0xf4f4f4);
  }

  // left group: big pane, louvres, pane with sign
  ventana('frente', 0.6, 1.6, 3.97, 5.38, W, { vidrio: gris, marco, grosor: 0.05 });
  ventana('frente', 1.6, 2.05, 3.97, 5.38, W, { vidrio: gris, marco, grosor: 0.07, ny: 5 });
  ventana('frente', 2.05, 3.2, 3.97, 5.38, W, { vidrio: gris, marco, grosor: 0.05 });
  cartel(2.3, 2.98, 4.15, 5.3, W - 0.07);
  // small high window
  ventana('frente', 4.55, 6.0, 4.75, 5.33, W, { vidrio: oscuro, marco, grosor: 0.08 });
  pano('frente', 4.64, 5.03, 4.84, 5.24, W - 0.065, 'vidrio', 0xa9adab);
  caja(5.03, 5.09, 4.77, 5.31, W - 0.07, W, 'liso', marco);
  // right group: louvres, big pane, pier, sign pane, louvres
  ventana('frente', 6.4, 6.88, 3.97, 5.38, W, { vidrio: gris, marco, grosor: 0.07, ny: 5 });
  ventana('frente', 6.88, 8.25, 3.97, 5.38, W, { vidrio: gris, marco, grosor: 0.05 });
  caja(8.25, 8.5, 3.95, 5.4, W - 0.12, W, 'liso', blanco);
  ventana('frente', 8.5, 9.42, 3.97, 5.38, W, { vidrio: gris, marco, grosor: 0.05 });
  cartel(8.62, 9.3, 4.2, 5.3, W - 0.07);
  ventana('frente', 9.42, 9.92, 3.97, 5.38, W, { vidrio: gris, marco, grosor: 0.07, ny: 5 });

  // ---------- ground floor, front ----------
  // barred window on the left
  ventana('frente', 0.75, 3.15, 0.55, 2.55, W, { vidrio: oscuro, marco, grosor: 0.08, nx: 4, ny: 3 });
  for (let i = 0; i < 13; i++) {
    const x = 0.88 + i * 0.178;
    caja(x, x + 0.02, 0.55, 2.55, W - 0.09, W - 0.05, 'metal', reja);
  }
  // recessed entrance with glazing, door and rental sign
  ventana('frente', 3.75, 4.6, 0.08, 2.55, R, { vidrio: oscuro, marco: 0x6a5a4c, grosor: 0.07 });
  ventana('frente', 4.6, 5.65, 0.08, 2.55, R, { vidrio: oscuro, marco, grosor: 0.07, nx: 2, ny: 2 });
  cartel(4.72, 5.52, 1.2, 2.45, R - 0.08);
  caja(3.7, 5.7, 0, 0.16, W, R, 'concreto', 0xa89f96);
  caja(4.4, 4.7, 2.6, 2.75, W + 0.1, W + 0.4, 'liso', 0x8c2f2a);
  // living room window behind the garden
  ventana('frente', 6.1, 9.6, 0.6, 2.5, W, { vidrio: oscuro, marco, grosor: 0.08, nx: 4 });
  caja(6.0, 9.7, 0.5, 0.6, W - 0.1, W, 'liso', blanco);

  // ---------- front yard and white fence ----------
  caja(0, 3.4, 0, 0.06, 0, W, 'ladrillo', 0xb8755c);
  caja(3.4, A, 0, 0.1, 0, W, 'concreto', 0x6d7048);
  caja(3.4, A, 0.1, 0.42, 0, 0.16, 'liso', 0xdedbd5);
  // low planting bed kerb
  caja(3.4, 3.52, 0.1, 0.3, 0.16, W, 'liso', 0xdedbd5);
  // fence rails
  caja(0, 3.4, 0.2, 0.26, 0.06, 0.1, 'metal', reja);
  caja(3.4, A, 0.56, 0.62, 0.06, 0.1, 'metal', reja);
  caja(0, A, 1.85, 1.91, 0.06, 0.1, 'metal', reja);
  // pickets: down to the ground at the driveway, on the low wall elsewhere
  for (let i = 0; i < 56; i++) {
    const x = 0.1 + i * 0.178;
    caja(x, x + 0.045, x < 3.36 ? 0.08 : 0.42, 2.1, 0.05, 0.095, 'metal', reja);
  }
  // posts, including the pedestrian gate jambs
  for (const x of [0, 2.3, 3.4, 5.6, 7.8, A - 0.1])
    caja(x, x + 0.1, 0, 2.14, 0.02, 0.12, 'metal', reja);
  caja(2.42, 2.58, 0.95, 1.15, 0.03, 0.12, 'metal', 0x77756f);
  // side railings of the yard
  baranda('izq', 0.12, B, 0.06, 0.03, { alto: 1.85, color: reja, cada: 0.2 });
  baranda('der', 0.12, B, 0.1, A - 0.03, { alto: 1.8, color: reja, cada: 0.2 });

  // ---------- back ----------
  ventana('fondo', 0.8, 2.6, 3.7, 5.0, F, { vidrio: gris, marco, nx: 2 });
  ventana('fondo', 3.4, 4.9, 3.7, 5.0, F, { vidrio: gris, marco, nx: 2 });
  ventana('fondo', 6.2, 7.6, 3.9, 5.0, F, { vidrio: gris, marco, nx: 2 });
  ventana('fondo', 8.2, 9.4, 3.9, 5.0, F, { vidrio: gris, marco, nx: 2 });
  ventana('fondo', 0.8, 2.8, 0.1, 2.35, F, { vidrio: oscuro, marco, nx: 2 });
  ventana('fondo', 3.4, 4.9, 0.9, 2.35, F, { vidrio: oscuro, marco, nx: 2 });
  ventana('izq', 17.2, 18.8, 0.9, 2.2, 5.6, { vidrio: oscuro, marco, nx: 2 });
  ventana('izq', 20, 21, 0.05, 2.2, 5.6, { vidrio: oscuro, marco });
  ventana('izq', 22, 23.4, 0.9, 2.2, 5.6, { vidrio: oscuro, marco, nx: 2 });

  // ---------- roof: black water tanks on a masonry base, mast ----------
  caja(5.9, 8.7, 5.75, 6.5, 6.0, 7.7, 'ladrillo', 0xa08a72);
  caja(5.8, 8.8, 6.5, 6.6, 5.9, 7.8, 'concreto', 0x9c958b);

  function tanque(cx, cz, y0, y1, r0, r1, color) {
    const n = 12, a = [], b = [];
    for (let i = 0; i <= n; i++) {
      const t = i * Math.PI * 2 / n;
      a.push([cx + r0 * Math.cos(t), y0, cz + r0 * Math.sin(t)]);
      b.push([cx + r1 * Math.cos(t), y1, cz + r1 * Math.sin(t)]);
    }
    for (let i = 0; i < n; i++) cuad(a[i], a[i + 1], b[i + 1], b[i], 'liso', color);
    for (let i = 0; i < n; i += 2) cuad([cx, y1, cz], b[i], b[i + 1], b[i + 2], 'liso', color);
  }
  tanque(6.6, 6.85, 6.6, 7.75, 0.52, 0.62, 0x25272a);
  tanque(6.6, 6.85, 7.75, 7.95, 0.66, 0.4, 0x303236);
  tanque(8.05, 6.85, 6.6, 7.2, 0.42, 0.52, 0x25272a);
  tanque(8.05, 6.85, 7.2, 7.35, 0.55, 0.32, 0x303236);

  // dark mast near the left end and a thin TV aerial
  caja(0.45, 0.53, 5.75, 7.3, 2.6, 2.68, 'metal', 0x2d2b2a);
  caja(4.6, 4.63, 5.75, 7.2, 5.0, 5.03, 'metal', 0x77777a);
  caja(4.3, 4.93, 7.0, 7.03, 5.0, 5.03, 'metal', 0x77777a);
  caja(4.4, 4.83, 6.8, 6.83, 5.0, 5.03, 'metal', 0x77777a);

  // rainwater pipe at the left joint
  caja(0.03, 0.11, 3.95, 5.4, W - 0.08, W, 'metal', 0xcfcac5);
}
