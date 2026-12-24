export const medidas = { ancho: 17.1, fondo: 23.4, alto: 7.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e4, BLANCO2 = 0xd8dad9, GRIS = 0x8b8c8a, PUERTA = 0xdfe1df;
  const TEJA = 0xa34f49, TEJA2 = 0xb9655c, TEJAI = 0x96583f, TEJAI2 = 0xab6d50;
  const AMAR = 0xe3c04f, AZUL = 0x27357f;

  // Curved parapet: front, back and top strips
  const arco = (cx, y0, rx, ry, z0, z1, color, tapa) => {
    const n = 24, yb = y0 - 0.03;
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI * (1 - i / n), t1 = Math.PI * (1 - (i + 1) / n);
      const xa = cx + rx * Math.cos(t0), xb = cx + rx * Math.cos(t1);
      const ya = y0 + ry * Math.sin(t0), yc = y0 + ry * Math.sin(t1);
      cuad([xa, yb, z0], [xb, yb, z0], [xb, yc, z0], [xa, ya, z0], 'liso', color);
      cuad([xa, yb, z1], [xb, yb, z1], [xb, yc, z1], [xa, ya, z1], 'liso', color);
      cuad([xa, ya, z0], [xb, yc, z0], [xb, yc, z1], [xa, ya, z1], 'liso', tapa);
    }
  };

  // Clay tile slope with raised ribs running down it
  const faldon = (xa, ya, xb, yb, z0, z1, color, color2) => {
    cuad([xa, ya, z0], [xb, yb, z0], [xb, yb, z1], [xa, ya, z1], 'liso', color);
    const n = Math.round((z1 - z0) / 0.36), d = (z1 - z0) / n;
    for (let i = 0; i < n; i++) {
      const a = z0 + i * d + d * 0.2, m = z0 + (i + 0.5) * d, b = z0 + (i + 1) * d - d * 0.2;
      cuad([xa, ya, a], [xb, yb, a], [xb, yb + 0.07, m], [xa, ya + 0.07, m], 'liso', color2);
      cuad([xa, ya + 0.07, m], [xb, yb + 0.07, m], [xb, yb, b], [xa, ya, b], 'liso', color);
    }
  };

  // ===== MAIN WHITE VOLUME =====
  caja(6.9, 16.85, 0, 3.1, 0.3, 17.5, 'liso', BLANCO);
  // false front, with the garage opening on the right
  caja(6.9, 14.0, 0, 6.3, 0, 0.3, 'liso', BLANCO);
  caja(14.0, 16.7, 2.5, 6.3, 0, 0.3, 'liso', BLANCO);
  caja(16.7, 17.0, 0, 6.3, 0, 0.3, 'liso', BLANCO);
  arco(12.0, 6.3, 1.75, 1.28, 0, 0.3, BLANCO, GRIS);
  caja(6.9, 10.25, 6.3, 6.35, -0.03, 0.33, 'liso', GRIS);
  caja(13.75, 17.03, 6.3, 6.35, -0.03, 0.33, 'liso', GRIS);

  // recessed garage door
  pano('frente', 14.05, 16.65, 0.03, 2.45, 0.28, 'liso', PUERTA);
  for (let i = 1; i < 5; i++) pano('frente', 14.05, 16.65, i * 0.49, i * 0.49 + 0.025, 0.265, 'liso', 0xb4b7b6);
  caja(15.33, 15.37, 0, 2.5, 0.24, 0.3, 'liso', 0xc2c5c4);
  caja(13.9, 16.8, 2.5, 2.6, -0.05, 0, 'liso', 0xf0f0ee);
  // plinth
  caja(6.9, 14.0, 0, 0.25, -0.03, 0, 'liso', 0xbfc1bf);

  // large upper window: teal, blue and teal panes
  ventana('frente', 10.27, 10.98, 3.72, 5.25, 0, {vidrio: 0x5d9497, marco: 0xc9cfd0});
  ventana('frente', 10.98, 13.02, 3.72, 5.25, 0, {vidrio: 0x1f6ccb, marco: 0xc9cfd0});
  ventana('frente', 13.02, 13.77, 3.72, 5.25, 0, {vidrio: 0x5d9497, marco: 0xc9cfd0});
  caja(10.2, 13.84, 3.62, 3.72, -0.09, 0, 'liso', 0xd2d4d3);
  // green street plate
  caja(16.15, 16.75, 3.12, 3.38, -0.03, 0, 'metal', 0x1f5f4c);

  // tiled gable roof, ridge running front to back
  faldon(17.08, 3.1, 12.0, 6.1, 0.3, 17.5, TEJA, TEJA2);
  faldon(6.9, 4.0, 12.0, 6.1, 0.3, 17.5, TEJAI, TEJAI2);
  caja(11.88, 12.12, 6.03, 6.2, 0.3, 17.5, 'liso', TEJA2);
  // eave
  caja(16.85, 17.08, 3.0, 3.1, 0.3, 17.5, 'liso', 0xf0f0ee);
  // rear gable
  cuad([6.9, 3.0, 17.5], [12, 3.0, 17.5], [12, 6.1, 17.5], [6.9, 4.0, 17.5], 'liso', BLANCO2);
  cuad([12, 3.0, 17.5], [17.05, 3.0, 17.5], [17.05, 3.12, 17.5], [12, 6.1, 17.5], 'liso', BLANCO2);

  // ===== LONG DORMER ON THE SIDE STREET =====
  caja(13.8, 16.3, 3.4, 4.75, 5.6, 14.9, 'liso', BLANCO);
  caja(13.6, 16.65, 4.7, 5.05, 5.3, 15.2, 'liso', 0xf0f0ee);
  ventana('der', 6.0, 10.1, 3.82, 4.62, 16.3, {vidrio: 0x59666a, marco: 0xe8e8e6, nx: 2});
  ventana('der', 10.7, 14.5, 3.82, 4.62, 16.3, {vidrio: 0x59666a, marco: 0xe8e8e6, nx: 2});

  // ===== SIDE STREET GROUND FLOOR =====
  const porton = (a, b) => {
    pano('der', a, b, 0.03, 2.4, 16.87, 'liso', PUERTA);
    caja(16.85, 16.93, 0, 2.5, a - 0.08, a, 'liso', 0xf2f2f0);
    caja(16.85, 16.93, 0, 2.5, b, b + 0.08, 'liso', 0xf2f2f0);
    caja(16.85, 16.93, 2.4, 2.5, a, b, 'liso', 0xf2f2f0);
    for (let i = 1; i < 4; i++) {
      const z = a + (b - a) * i / 4;
      pano('der', z - 0.015, z + 0.015, 0.03, 2.4, 16.885, 'liso', 0xb7bab9);
    }
  };
  porton(1.2, 4.7);
  porton(5.9, 9.9);
  caja(16.87, 16.91, 1.75, 2.1, 7.6, 8.0, 'liso', 0x9a9c9c);
  caja(16.85, 16.97, 0, 3.0, 5.2, 5.4, 'liso', BLANCO);
  // glazed shopfront
  ventana('der', 10.7, 14.3, 0.12, 2.3, 16.85, {vidrio: 0x7f9490, marco: 0xd5d8d7, nx: 3});
  caja(16.85, 16.98, 2.38, 2.62, 10.6, 14.4, 'metal', 0xb3b7b6);
  // downpipe and meter box
  caja(16.85, 16.93, 0, 3.0, 16.9, 17.0, 'liso', 0xcfd1d0);
  caja(16.85, 16.97, 0.8, 1.4, 16.1, 16.6, 'metal', 0xb9bcbb);

  // ===== LEFT VOLUME: PODIATRY CENTRE =====
  caja(0, 6.9, 0, 3.0, 2.0, 17.5, 'liso', BLANCO);
  caja(0, 3.9, 0, 3.0, 0.12, 2.0, 'liso', BLANCO);
  caja(6.7, 6.9, 0, 3.0, 0, 2.0, 'liso', BLANCO);
  caja(3.9, 6.7, 2.8, 3.0, 0, 2.0, 'liso', BLANCO2);
  caja(0, 6.9, 2.95, 4.2, 0, 0.3, 'liso', BLANCO);
  faldon(0, 3.0, 6.9, 4.0, 0.3, 17.5, TEJAI, TEJAI2);
  cuad([0, 2.9, 17.5], [6.9, 2.9, 17.5], [6.9, 4.0, 17.5], [0, 3.0, 17.5], 'liso', BLANCO2);

  // frosted glazing on the left
  caja(0, 0.1, 0, 3.0, 0, 0.12, 'liso', BLANCO);
  ventana('frente', 0.1, 3.68, 0.1, 2.93, 0.12, {vidrio: 0xaacdc9, marco: 0xd9dfdd, nx: 3});
  caja(3.68, 3.9, 0, 3.0, -0.02, 0.12, 'liso', 0xeeeeec);
  // open entrance, recessed
  pano('frente', 3.9, 6.7, 0, 2.8, 1.98, 'liso', 0x55534f);
  ventana('frente', 4.9, 6.6, 0.05, 2.3, 1.97, {vidrio: 0x2c3336, marco: 0x8d9192, nx: 2});
  techo(3.9, 6.7, 0, 2.0, 0.02, 'liso', 0x8f8b84);
  caja(3.9, 6.7, 2.62, 2.8, 0.1, 0.35, 'metal', 0x4a4a48);

  // yellow sign with arched crown and white edging
  caja(0.05, 6.85, 2.95, 4.26, -0.2, 0, 'liso', 0xf0eee6);
  arco(3.6, 4.24, 1.72, 1.08, -0.2, 0.1, 0xf0eee6, 0xe4e2da);
  caja(0.13, 6.77, 3.02, 4.19, -0.26, -0.2, 'liso', AMAR);
  arco(3.6, 4.19, 1.58, 1.0, -0.26, -0.2, AMAR, AMAR);
  // oval logo: white edge, then blue
  const ovalo = (cx, cy, rx, ry, z, color) => {
    const n = 20;
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI * (0.02 + 0.96 * i / n), t1 = Math.PI * (0.02 + 0.96 * (i + 1) / n);
      const xa = cx - rx * Math.cos(t0), xb = cx - rx * Math.cos(t1);
      const ha = ry * Math.sin(t0), hb = ry * Math.sin(t1);
      cuad([xa, cy - ha, z], [xb, cy - hb, z], [xb, cy + hb, z], [xa, cy + ha, z], 'liso', color);
    }
  };
  ovalo(3.6, 4.6, 1.02, 0.47, -0.275, 0xf4f4f0);
  ovalo(3.6, 4.6, 0.96, 0.42, -0.29, AZUL);
  aviso('frente', 2.88, 4.32, 4.4, 4.8, -0.305, "DrScholl's", {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 0.2, 6.7, 3.58, 4.06, -0.275, 'CENTRO COLOMBIANO DE PODOLOGÍA', {fondo: AMAR, tinta: AZUL});
  aviso('frente', 0.75, 6.55, 3.1, 3.46, -0.275, 'Tel: 601 02 94 - 601 02 41  Cel: 310 7354223 - 316 3384190', {fondo: AMAR, tinta: AZUL});
  // small foot emblem
  ovalo(0.44, 3.3, 0.1, 0.18, -0.275, AZUL);

  // ===== REAR VOLUMES =====
  caja(7.0, 16.1, 0, 2.5, 17.5, 23.3, 'liso', BLANCO2);
  caja(7.0, 17.0, 2.5, 4.0, 17.5, 23.3, 'liso', BLANCO);
  caja(16.1, 17.0, 0, 2.5, 23.0, 23.3, 'liso', BLANCO);
  caja(16.1, 16.85, 0, 2.5, 17.5, 17.75, 'liso', BLANCO);
  caja(6.97, 17.04, 4.0, 4.06, 17.5, 23.33, 'liso', GRIS);
  pano('der', 18.3, 21.0, 0.03, 2.25, 16.12, 'liso', PUERTA);
  for (let i = 1; i < 4; i++) pano('der', 18.3, 21.0, i * 0.56, i * 0.56 + 0.025, 16.135, 'liso', 0xb4b7b6);
  ventana('der', 21.5, 22.6, 0.9, 2.1, 16.1, {vidrio: 0x66777a, marco: 0xdadddc});
  // low rear annex
  caja(0, 7.0, 0, 2.8, 17.5, 23.3, 'liso', BLANCO2);
  techo(0.05, 6.95, 17.55, 23.25, 2.82, 'concreto', 0x9c9a94);
  // rear openings
  ventana('fondo', 1.2, 2.8, 1.0, 2.1, 23.3, {vidrio: 0x5f6f73, marco: 0xd5d8d7, nx: 2});
  ventana('fondo', 8.6, 10.4, 1.0, 2.2, 23.3, {vidrio: 0x5f6f73, marco: 0xd5d8d7, nx: 2});
  ventana('fondo', 12.6, 14.4, 1.0, 2.2, 23.3, {vidrio: 0x5f6f73, marco: 0xd5d8d7, nx: 2});
  pano('fondo', 4.6, 5.5, 0, 2.1, 23.32, 'metal', 0x8b8f90);
}
