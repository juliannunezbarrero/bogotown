export const medidas = { ancho: 17.9, fondo: 4.4, alto: 4.25 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x98a0a8, GRIS2 = 0x868e96, LOSA = 0x8b939b, CLARO = 0xc9cccb;
  const ZOC = 0x5d6266, VID = 0x2b3338, MARCO = 0xb9bec2, OSC = 0x2c2f32;
  const LAMINA = 0x7b838a, LAMINA2 = 0x687078;
  const H = 2.75, T = 3.08;

  // ---- main volumes (left wing is shallower, following the lot) ----
  caja(0.35, 6.1, 0, H, 0.4, 1.95, 'liso', GRIS);
  caja(6.1, 11.4, 0, H, 0.4, 4.1, 'liso', GRIS);
  caja(11.4, 13.4, 0, H, 1.5, 4.1, 'liso', GRIS2);   // recessed porch
  caja(13.4, 17.4, 0, H, 0.4, 4.1, 'liso', GRIS);    // guard room

  // plinths
  caja(0.33, 11.42, 0, 0.16, 0.36, 0.42, 'concreto', ZOC);
  caja(13.38, 17.42, 0, 0.16, 0.36, 0.42, 'concreto', ZOC);
  caja(17.38, 17.45, 0, 0.16, 0.4, 4.1, 'concreto', ZOC);
  caja(11.4, 13.4, 0, 0.1, 0.4, 1.52, 'concreto', 0x8a8a86);

  // ---- overhanging flat roof slab, stepped fascia ----
  caja(0.22, 6.1, H, H + 0.12, -0.12, 2.02, 'concreto', GRIS2);
  caja(6.1, 17.65, H, H + 0.12, -0.12, 4.22, 'concreto', GRIS2);
  caja(0.12, 6.02, H + 0.12, T, -0.3, 2.08, 'concreto', LOSA);
  caja(6.02, 17.78, H + 0.12, T, -0.3, 4.34, 'concreto', LOSA);
  techo(0.2, 6.05, -0.2, 2.0, T + 0.01, 'concreto', 0x777b7d);
  techo(6.05, 17.7, -0.2, 4.26, T + 0.01, 'concreto', 0x777b7d);
  // worn white paint along the slab edge
  const peladas = [[0.6, 1.5], [2.6, 3.1], [4.4, 5.6], [7.2, 7.9], [9.3, 10.5], [12.1, 12.7], [13.8, 15.1], [16.0, 17.5]];
  for (let i = 0; i < peladas.length; i++) {
    pano('frente', peladas[i][0], peladas[i][1], T - 0.07 - (i % 2) * 0.03, T, -0.306, 'liso', CLARO);
  }
  pano('der', -0.2, 0.9, T - 0.09, T, 17.786, 'liso', CLARO);
  pano('der', 1.4, 2.3, T - 0.06, T, 17.786, 'liso', CLARO);
  pano('der', 2.9, 3.3, T - 0.08, T, 17.786, 'liso', CLARO);

  // ---- round columns ----
  const columna = (cx, cz, r) => {
    const n = 14;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, 0, za], [xb, 0, zb], [xb, H, zb], [xa, H, za], 'liso', 0xa1a9b1);
    }
  };
  columna(17.3, 0.42, 0.24);
  columna(13.4, 0.42, 0.2);
  columna(11.4, 0.42, 0.2);
  columna(0.5, 0.42, 0.2);

  // ---- main facade: guard room ----
  ventana('frente', 13.8, 16.95, 1.2, 2.62, 0.4, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 3, ny: 1});
  caja(13.7, 17.0, 1.1, 1.18, 0.32, 0.42, 'liso', 0xaeb5bb);

  // recessed porch: door and side light
  pano('frente', 11.7, 12.6, 0.1, 2.3, 1.49, 'metal', OSC);
  ventana('frente', 11.8, 12.5, 1.15, 2.2, 1.485, {vidrio: VID, marco: OSC, grosor: 0.05, saliente: 0.04});
  caja(12.46, 12.52, 0.95, 1.1, 1.42, 1.5, 'metal', 0xc0c3c5);
  ventana('frente', 12.75, 13.3, 1.2, 2.5, 1.5, {vidrio: VID, marco: MARCO, grosor: 0.05});

  // facade portion hidden behind the hedge: same window rhythm
  for (let i = 0; i < 3; i++) {
    const a = 1.05 + i * 3.45;
    ventana('frente', a, a + 2.4, 1.2, 2.55, 0.4, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
    caja(a - 0.08, a + 2.48, 1.1, 1.18, 0.33, 0.42, 'liso', 0xaeb5bb);
    if (i < 2) caja(a + 2.78, a + 3.03, 0, H, 0.3, 0.42, 'liso', 0xa1a9b1);
  }

  // ---- right side, facing the vehicle gate ----
  ventana('der', 0.72, 3.3, 1.2, 2.65, 17.4, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
  caja(17.38, 17.48, 1.1, 1.18, 0.65, 3.4, 'liso', 0xaeb5bb);
  caja(17.36, 17.56, 0, H, 3.5, 4.12, 'liso', 0xa1a9b1);
  aviso('der', 0.85, 1.35, 2.3, 2.58, 17.475, 'AVISO', {fondo: 0xf0f0ec, tinta: 0x222222});
  aviso('der', 1.5, 1.92, 2.36, 2.62, 17.475, 'PARE', {fondo: 0xc23a35, tinta: 0xffffff});
  // outlet box and conduit
  caja(17.38, 17.48, 0.35, 0.58, 2.75, 2.92, 'metal', OSC);
  caja(17.38, 17.43, 0.16, 0.75, 3.2, 3.24, 'metal', 0xb5babd);
  caja(17.38, 17.43, 0.71, 0.75, 3.0, 3.24, 'metal', 0xb5babd);

  // convex traffic mirror hung from the slab corner
  caja(17.5, 17.54, 2.55, 2.9, 0.08, 0.12, 'metal', OSC);
  caja(17.4, 17.64, 2.4, 2.72, -0.06, 0.07, 'metal', OSC);
  pano('frente', 17.43, 17.61, 2.43, 2.69, -0.066, 'vidrio', 0x9aa5ad);

  // small camera under the eave
  caja(17.58, 17.64, 2.6, H + 0.01, 3.75, 3.81, 'metal', 0xdddddd);
  caja(17.55, 17.68, 2.5, 2.62, 3.65, 3.9, 'metal', 0xe6e6e4);

  // ---- left side and back ----
  ventana('izq', 0.8, 1.6, 1.4, 2.4, 0.35, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('fondo', 1.5, 2.9, 1.6, 2.4, 1.95, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 3.8, 5.2, 1.6, 2.4, 1.95, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 7.0, 8.8, 1.4, 2.45, 4.1, {vidrio: VID, marco: MARCO, nx: 2});
  pano('fondo', 10.0, 10.95, 0.05, 2.2, 4.112, 'metal', OSC);
  ventana('fondo', 14.0, 16.4, 1.3, 2.5, 4.1, {vidrio: VID, marco: MARCO, nx: 3});

  // ---- rooftop: low corrugated-metal enclosure ----
  caja(9.2, 15.4, T, 3.6, 1.7, 3.8, 'metal', LAMINA);
  caja(9.1, 15.5, 3.6, 3.66, 1.6, 3.9, 'metal', LAMINA2);
  for (let x = 9.3; x < 15.35; x += 0.2) {
    caja(x, x + 0.07, T, 3.6, 1.67, 1.71, 'metal', LAMINA2);
  }
  for (let z = 1.8; z < 3.75; z += 0.2) {
    caja(15.39, 15.43, T, 3.6, z, z + 0.07, 'metal', LAMINA2);
  }

  // upright equipment box with sloping lid
  caja(14.5, 15.3, T, 4.08, 1.0, 1.68, 'metal', 0x8e979e);
  caja(14.42, 15.38, 4.08, 4.14, 0.92, 1.76, 'metal', 0x5e666c);
  pano('frente', 14.6, 15.2, 3.2, 3.98, 0.99, 'metal', 0x79828a);
  caja(15.36, 15.4, T, 4.25, 1.5, 1.54, 'metal', 0xaab0b4);

  // tilted dark panel on short legs
  const py0 = 3.16, py1 = 3.62;
  cuad([15.7, py0, 1.2], [17.3, py0, 1.2], [17.3, py1, 3.0], [15.7, py1, 3.0], 'metal', 0x353c43);
  inclinado(15.76, 17.24, py0 + 0.03, 1.25, py1 + 0.02, 2.95, 'vidrio', 0x39434d);
  for (let i = 0; i < 2; i++) {
    const x = i ? 17.2 : 15.75;
    caja(x, x + 0.06, T, py0 + 0.02, 1.2, 1.26, 'metal', LAMINA2);
    caja(x, x + 0.06, T, py1, 2.94, 3.0, 'metal', LAMINA2);
  }

  // curved cable conduit near the back right edge
  caja(17.3, 17.35, T, 3.4, 3.7, 3.75, 'metal', 0xd2d5d6);
  caja(16.95, 17.35, 3.36, 3.41, 3.7, 3.75, 'metal', 0xd2d5d6);
  caja(16.95, 17.0, T, 3.4, 3.7, 3.75, 'metal', 0xd2d5d6);
}
