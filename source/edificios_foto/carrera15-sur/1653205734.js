export const medidas = { ancho: 13.8, fondo: 35.7, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.6;
  const GRIS = 0x5b6068, GRIS_OSC = 0x44484f, JUNTA = 0x33363b;
  const AZUL = 0x5f8fc6, MURO = 0xa7a498, NEGRO = 0x1d2024;
  const VID = 0x39464a, VID_CLARO = 0x8b9482, MARCO = 0x8f9490;
  const F = 0.5; // glazing plane, set back behind parapet and band

  // ---------- Main volume, with a real entrance recess ----------
  caja(0, W, 0, 6.1, 1.7, 17.5, 'concreto', MURO);
  caja(0, 6.2, 0, 2.75, F, 1.7, 'liso', GRIS_OSC);
  caja(8.3, W, 0, 2.75, F, 1.7, 'liso', GRIS_OSC);
  caja(0, W, 2.75, 6.1, F, 1.7, 'liso', GRIS_OSC);
  techo(0.2, W - 0.2, 1.2, 17.3, 6.12, 'concreto', 0x77756f);

  // ---------- Rear volumes, following the stepped lot ----------
  caja(0, 8.0, 0, 5.4, 17.5, 26.2, 'concreto', MURO);
  techo(0.2, 7.8, 17.5, 26.0, 5.42, 'concreto', 0x77756f);
  caja(0, 3.6, 0, 3.2, 26.2, 35.5, 'concreto', MURO);
  techo(0.15, 3.45, 26.2, 35.3, 3.22, 'concreto', 0x77756f);

  // ---------- Metal parapet ----------
  caja(0, W, 5.7, 6.8, 0, 1.2, 'liso', GRIS);
  caja(0, W, 5.62, 5.72, 0.04, F, 'metal', JUNTA);
  caja(0, W, 6.74, 6.8, -0.04, 1.2, 'metal', 0x747a82);
  for (let i = 1; i < 5; i++) {
    const x = i * W / 5;
    caja(x - 0.015, x + 0.015, 5.72, 6.74, -0.012, 0.02, 'liso', JUNTA);
  }
  // Side and rear parapets
  caja(0, 0.2, 6.1, 6.45, 1.2, 17.5, 'concreto', 0x989589);
  caja(W - 0.2, W, 6.1, 6.45, 1.2, 17.5, 'concreto', 0x989589);
  caja(0.2, W - 0.2, 6.1, 6.45, 17.3, 17.5, 'concreto', 0x989589);
  caja(0, 0.2, 5.4, 5.7, 17.5, 26.2, 'concreto', 0x989589);
  caja(7.8, 8.0, 5.4, 5.7, 17.5, 26.2, 'concreto', 0x989589);
  caja(0.2, 7.8, 5.4, 5.7, 26.0, 26.2, 'concreto', 0x989589);

  // ---------- Intermediate band ----------
  caja(0, W, 2.8, 3.42, 0, F, 'liso', GRIS_OSC);
  caja(0, W, 3.38, 3.46, -0.04, F, 'metal', 0x6b7078);
  caja(0, W, 2.74, 2.81, 0.03, F, 'metal', JUNTA);
  for (let i = 1; i < 5; i++) {
    const x = i * W / 5;
    caja(x - 0.012, x + 0.012, 2.81, 3.38, -0.01, 0.02, 'liso', JUNTA);
  }

  // ---------- Facade end posts ----------
  caja(0, 0.16, 0, 5.7, 0.1, F, 'liso', 0x77756b);
  caja(W - 0.24, W, 0, 5.7, 0.1, F, 'liso', 0x3b3e43);

  // ---------- Upper floor: glazing and LED screen ----------
  ventana('frente', 0.16, 0.85, 3.46, 5.62, F, {vidrio: VID_CLARO, marco: 0xb2b3a4, grosor: 0.06, ny: 2});
  ventana('frente', 0.85, 2.0, 3.46, 5.62, F, {vidrio: VID_CLARO, marco: MARCO, grosor: 0.05});
  ventana('frente', 11.6, 13.36, 3.46, 5.62, F, {vidrio: 0x59665f, marco: MARCO, grosor: 0.06, nx: 2});

  const sx0 = 2.0, sx1 = 11.6, sy0 = 3.52, sy1 = 5.56, sz = 0.3;
  caja(sx0, sx1, sy0, sy1, sz, F, 'liso', 0x171420);
  // Image on the screen: coloured light streaks
  const tonos = [0x342b58, 0x574084, 0x27385f, 0x7a4e88, 0x20222f, 0x446aa0, 0x51304f, 0x171925];
  const cols = 24, filas = 8;
  rejilla(sx0 + 0.05, sx1 - 0.05, sy0 + 0.05, sy1 - 0.05, cols, filas, (a0, a1, y0, y1, i, j) => {
    const k = (i * 5 + j * 3 + ((i * j) % 7)) % tonos.length;
    pano('frente', a0, a1, y0, y1, sz - 0.01, 'liso', tonos[k]);
  }, {margenX: 0, margenY: 0.012});

  // Flat ring on a front-facing plane
  function aro(cx, cy, r0, r1, z, n, color) {
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      cuad(
        [cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z],
        [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z],
        [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), z],
        [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), z],
        'liso', color);
    }
  }
  // Motorcycles shown on the screen
  const zi = sz - 0.02;
  aro(5.75, 4.3, 0.42, 0.57, zi, 16, 0x11121a);
  aro(7.75, 4.15, 0.35, 0.5, zi, 16, 0x11121a);
  aro(10.35, 4.15, 0.38, 0.53, zi, 16, 0xb85c60);
  cuad([7.7, 4.25, zi - 0.005], [8.9, 4.0, zi - 0.005], [9.3, 4.5, zi - 0.005], [8.3, 4.75, zi - 0.005], 'liso', 0x24202c);
  cuad([8.4, 4.55, zi - 0.01], [8.95, 4.5, zi - 0.01], [9.2, 5.25, zi - 0.01], [8.85, 5.35, zi - 0.01], 'liso', 0xd8683d);
  cuad([9.1, 4.5, zi - 0.01], [10.1, 4.65, zi - 0.01], [9.9, 4.95, zi - 0.01], [9.3, 4.9, zi - 0.01], 'liso', 0xc84d3c);
  cuad([6.5, 4.6, zi], [6.75, 4.55, zi], [6.95, 5.45, zi], [6.65, 5.45, zi], 'liso', 0xb9b4dc);
  aviso('frente', 2.3, 5.15, 4.2, 5.12, sz - 0.03, 'LIBERTAD', {fondo: 0x30284c, tinta: 0xffffff});
  aviso('frente', 2.3, 5.15, 3.95, 4.18, sz - 0.03, 'EN TRANCONES NI ESTRÉS', {fondo: 0x292139, tinta: 0xd38a57});
  // Slim screen frame
  caja(sx0, sx1, sy0 - 0.05, sy0 + 0.02, sz - 0.03, F, 'metal', NEGRO);
  caja(sx0, sx1, sy1 - 0.02, sy1 + 0.05, sz - 0.03, F, 'metal', NEGRO);
  caja(sx0 - 0.03, sx0 + 0.03, sy0, sy1, sz - 0.03, F, 'metal', NEGRO);
  caja(sx1 - 0.03, sx1 + 0.03, sy0, sy1, sz - 0.03, F, 'metal', NEGRO);

  // ---------- Ground floor: shopfronts ----------
  caja(0, 6.2, 0, 0.12, 0.38, F, 'concreto', 0x74736e);
  caja(8.3, W, 0, 0.12, 0.38, F, 'concreto', 0x74736e);
  // Pale glazed bay on the left
  ventana('frente', 0.16, 2.2, 0.12, 2.74, F, {vidrio: 0x7d877b, marco: MARCO, grosor: 0.05, nx: 2});
  // Left display window with blue surround
  caja(2.2, 6.2, 2.45, 2.75, 0.36, F, 'liso', AZUL);
  caja(5.6, 6.2, 0, 2.45, 0.36, F, 'liso', AZUL);
  ventana('frente', 2.2, 5.6, 0.12, 2.45, F, {vidrio: VID, marco: 0x5b6266, grosor: 0.05, nx: 2});
  // Right display window with blue surround
  caja(8.3, 13.36, 2.45, 2.75, 0.36, F, 'liso', AZUL);
  caja(8.3, 8.8, 0, 2.45, 0.36, F, 'liso', AZUL);
  caja(13.02, 13.36, 0, 2.45, 0.36, F, 'liso', AZUL);
  ventana('frente', 8.8, 13.02, 0.12, 2.45, F, {vidrio: VID, marco: 0x5b6266, grosor: 0.05, nx: 3});
  // Large teal circles on the display windows
  aro(3.55, 1.285, 1.04, 1.15, F - 0.05, 28, 0x276d79);
  aro(3.55, 1.285, 0.94, 0.98, F - 0.05, 28, 0x3557c4);
  aro(11.85, 1.285, 1.04, 1.15, F - 0.05, 28, 0x276d79);

  // ---------- Recessed entrance ----------
  pano('der', F, 1.7, 0, 2.75, 6.21, 'liso', 0x24464f);
  pano('izq', F, 1.7, 0, 2.75, 8.29, 'liso', 0x24464f);
  caja(6.2, 8.3, 0, 0.06, F, 1.7, 'concreto', 0x6d6c68);
  caja(6.2, 8.3, 2.5, 2.75, 1.5, 1.7, 'liso', NEGRO);
  ventana('frente', 6.22, 6.8, 0.06, 2.5, 1.7, {vidrio: 0x23434a, marco: NEGRO, grosor: 0.05});
  ventana('frente', 6.8, 7.54, 0.06, 2.5, 1.7, {vidrio: 0x2a363b, marco: NEGRO, grosor: 0.06});
  ventana('frente', 7.54, 8.28, 0.06, 2.5, 1.7, {vidrio: 0x2a363b, marco: NEGRO, grosor: 0.06});
  caja(7.42, 7.46, 0.75, 1.75, 1.58, 1.7, 'metal', 0xb9bdc0);
  caja(7.62, 7.66, 0.75, 1.75, 1.58, 1.7, 'metal', 0xb9bdc0);
  // Small plaque beside the door
  aviso('frente', 8.4, 8.7, 2.1, 2.35, 0.34, '21', {fondo: 0x20343f, tinta: 0xffffff});

  // ---------- Rear facades (inferred) ----------
  const op = {vidrio: 0x52616a, marco: 0x74787a, nx: 2};
  ventana('fondo', 8.7, 10.5, 3.9, 5.2, 17.5, op);
  ventana('fondo', 11.2, 13.0, 3.9, 5.2, 17.5, op);
  ventana('fondo', 8.7, 10.5, 1.0, 2.4, 17.5, op);
  caja(11.6, 12.6, 0, 2.2, 17.45, 17.56, 'metal', 0x5b5f61);
  ventana('fondo', 4.3, 5.7, 3.7, 4.9, 26.2, op);
  ventana('fondo', 6.1, 7.5, 3.7, 4.9, 26.2, op);
  ventana('fondo', 4.3, 5.7, 1.0, 2.3, 26.2, op);
  caja(6.3, 7.2, 0, 2.2, 26.15, 26.26, 'metal', 0x5b5f61);
  ventana('fondo', 1.0, 2.6, 1.0, 2.3, 35.5, op);

  // ---------- Rooftop elements (inferred) ----------
  caja(8.8, 10.2, 6.1, 6.6, 9, 10.2, 'metal', 0x9a9d9c);
  caja(3.2, 5.2, 6.1, 6.35, 6, 9, 'concreto', 0x8c8a82);
  techo(3.3, 5.1, 6.1, 8.9, 6.37, 'vidrio', 0x71828a);
}
