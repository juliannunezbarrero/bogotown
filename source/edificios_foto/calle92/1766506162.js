export const medidas = { ancho: 17.6, fondo: 32.1, alto: 24 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Note: no stray ')' was found on review; arrow functions, for-of loops and
  // brace-less nested statements were replaced by plain syntax as a precaution.
  // Geometry is unchanged. This version has not been executed.
  const B = 0xa9674c, B2 = 0x9a5a43, B3 = 0x8a4e3b, SOL = 0xb06f55;
  const NEG = 0x1d1f21, GRIS = 0x8f8a82, VID = 0x56636a, CORT = 0xa9b0ae, OSC = 0x2c3438;
  const N = 6, H = 2.75, Y0 = 3.65, YT = 21.0, YP = 21.8;
  function sill(i) { return 5.3 + i * H; }
  function head(i) { return 6.75 + i * H; }
  function sillR(i) { return 4.75 + i * H; }

  // ---------- ground floor, set back under the overhang ----------
  caja(1.3, 14.2, 0, Y0, 2.6, 31.5, 'ladrillo', B2);
  caja(1.3, 9.9, 0, Y0, 2.0, 2.65, 'ladrillo', B2);
  caja(12.8, 14.2, 0, Y0, 2.0, 2.65, 'ladrillo', B2);
  caja(9.9, 12.8, 3.25, Y0, 2.0, 2.65, 'ladrillo', B3);
  caja(9.0, 9.9, 0, Y0, 1.75, 2.05, 'ladrillo', B);
  caja(13.7, 14.55, 0, Y0, 1.6, 2.7, 'ladrillo', B);
  // large raised brick panel
  caja(3.2, 8.3, 0.95, 3.05, 1.86, 2.05, 'ladrillo', B2);
  caja(3.1, 8.4, 3.05, 3.17, 1.8, 2.05, 'ladrillo', B3);
  caja(3.1, 8.4, 0.83, 0.95, 1.8, 2.05, 'ladrillo', B3);
  caja(1.3, 9.0, 0, 0.45, 1.7, 2.05, 'ladrillo', B);
  ventana('frente', 1.9, 2.7, 1.45, 2.35, 2.0, {vidrio: OSC, marco: NEG, nx: 2, ny: 3});
  aviso('frente', 9.08, 9.82, 2.6, 2.95, 1.74, '9 8-13', {fondo: B, tinta: 0x1a1412});

  // garage door with its grille
  pano('frente', 9.9, 12.8, 0.3, 3.25, 2.58, 'vidrio', 0x15181a);
  for (let k = 0; k <= 4; k++) {
    const x = 9.9 + k * 0.705;
    caja(x, x + 0.08, 0.3, 3.25, 2.48, 2.6, 'metal', NEG);
  }
  for (let k = 0; k <= 14; k++) {
    const y = 0.42 + k * 0.198;
    caja(9.9, 12.8, y, y + 0.035, 2.51, 2.6, 'metal', NEG);
  }
  aviso('frente', 11.15, 11.55, 1.75, 2.02, 2.46, 'GARAJE', {fondo: 0xd8d2cc, tinta: 0xa52420});

  // ramp and its sloping brick kerbs
  inclinado(9.9, 12.8, 0.02, -1.3, 0.42, 2.6, 'concreto', GRIS);
  function muro(x0, x1) {
    const za = -1.3, zb = 2.0, ya = 0.22, yb = 0.78;
    cuad([x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb], 'ladrillo', SOL);
    cuad([x0, 0, za], [x0, 0, zb], [x0, yb, zb], [x0, ya, za], 'ladrillo', B);
    cuad([x1, 0, za], [x1, 0, zb], [x1, yb, zb], [x1, ya, za], 'ladrillo', B);
    cuad([x0, 0, za], [x1, 0, za], [x1, ya, za], [x0, ya, za], 'ladrillo', B);
  }
  muro(9.6, 9.9);
  muro(12.8, 13.1);
  // gravel planters
  caja(13.1, 14.6, 0, 0.55, 1.35, 2.1, 'ladrillo', B);
  techo(13.2, 14.5, 1.45, 2.0, 0.56, 'concreto', 0x77736b);
  caja(14.6, 17.5, 0, 0.55, 2.03, 2.65, 'ladrillo', B);
  techo(14.6, 17.4, 2.13, 2.6, 0.56, 'concreto', 0x77736b);

  // ---------- main tower ----------
  caja(0.75, 14.25, Y0, YT, 0.45, 31.8, 'ladrillo', B);
  caja(14.2, 14.6, Y0, YP, 0.9, 13.1, 'ladrillo', SOL);
  caja(14.2, 15.3, Y0, YP - 0.5, 13, 31.6, 'ladrillo', SOL);
  // left bay
  caja(0.6, 2.85, Y0, YP, 0.1, 5.0, 'ladrillo', B);
  caja(2.85, 3.1, Y0, YP, 0.25, 0.5, 'ladrillo', B2);
  // central bay: spandrel bands, windows recessed between them
  for (let i = 0; i <= N; i++) {
    const y0 = i === 0 ? Y0 : head(i - 1) + 0.12;
    const y1 = i === N ? 21.5 : sill(i) - 0.08;
    caja(3.1, 9.2, y0, y1, 0.18, 0.5, 'ladrillo', B);
    caja(3.1, 9.2, y0, y0 + 0.24, 0.08, 0.2, 'ladrillo', B3);
    caja(3.1, 9.2, y1 - 0.12, y1, 0.1, 0.2, 'ladrillo', B2);
  }
  // right bay: piers and spandrels around deep openings
  caja(9.2, 10.0, Y0, YP, 0, 0.5, 'ladrillo', B);
  caja(13.2, 13.75, Y0, YP, 0, 0.5, 'ladrillo', B);
  for (let i = 0; i <= N; i++) {
    const y0 = i === 0 ? Y0 : head(i - 1);
    const y1 = i === N ? YP : sillR(i);
    caja(10.0, 13.2, y0, y1, 0, 0.5, 'ladrillo', B);
    if (i > 0) {
      caja(9.9, 13.3, y0, y0 + 0.22, -0.03, 0.05, 'ladrillo', B3);
    }
  }
  // soldier course along the bottom of the overhang
  caja(0.6, 3.1, Y0, Y0 + 0.28, 0.04, 0.15, 'ladrillo', B3);
  caja(9.2, 13.75, Y0, Y0 + 0.28, -0.06, 0.05, 'ladrillo', B3);
  caja(13.75, 14.25, Y0, Y0 + 0.28, 0.39, 0.5, 'ladrillo', B3);

  for (let i = 0; i < N; i++) {
    const claro = i < 2 ? CORT : VID;
    ventana('frente', 1.4, 2.4, sill(i) + 0.1, head(i) - 0.1, 0.1, {vidrio: i % 3 === 2 ? CORT : VID, marco: NEG, nx: 2});
    ventana('frente', 3.6, 5.75, sill(i) - 0.08, head(i) + 0.1, 0.45, {vidrio: claro, marco: NEG, nx: 2});
    ventana('frente', 6.6, 8.75, sill(i) - 0.08, head(i) + 0.1, 0.45, {vidrio: i === 0 ? CORT : VID, marco: NEG, nx: 2});
    ventana('frente', 10.0, 13.2, sillR(i), head(i), 0.45, {vidrio: i === 0 ? 0x8d9490 : VID, marco: NEG, nx: i < 3 ? 8 : 4, ny: i < 3 ? 4 : 1});
    baranda('frente', 10.0, 13.2, sillR(i), 0.12, {alto: 0.8, color: NEG, cada: 0.4});
  }

  // ---------- left side ----------
  caja(0.62, 0.8, Y0, Y0 + 0.28, 5.0, 31.7, 'ladrillo', B3);
  const zIzq = [11.5, 14.4, 21.6, 24.5];
  for (let i = 0; i < N; i++) {
    const a = sill(i), b = head(i);
    ventana('izq', 6.2, 9.2, sillR(i), b, 0.75, {vidrio: OSC, marco: NEG, nx: 4});
    baranda('izq', 6.2, 9.2, sillR(i), 0.68, {alto: 0.8, color: NEG, cada: 0.5});
    for (let j = 0; j < zIzq.length; j++) {
      const z = zIzq[j];
      ventana('izq', z, z + 2.1, a, b, 0.75, {vidrio: (i + Math.floor(z)) % 3 === 0 ? CORT : VID, marco: NEG, nx: 2});
    }
    ventana('izq', 18.4, 19.6, a + 0.1, b - 0.1, 0.75, {vidrio: VID, marco: NEG, nx: 2});
    ventana('izq', 28.6, 30.6, a, b, 0.75, {vidrio: OSC, marco: NEG, nx: 2});
    caja(0.67, 0.8, a - 0.18, a - 0.06, 11.2, 16.8, 'ladrillo', B3);
    caja(0.67, 0.8, a - 0.18, a - 0.06, 21.3, 26.9, 'ladrillo', B3);
  }
  const zBajo = [7, 12, 16, 22, 27];
  for (let j = 0; j < zBajo.length; j++) {
    const z = zBajo[j];
    ventana('izq', z, z + 1.8, 1.5, 2.6, 1.3, {vidrio: OSC, marco: NEG, nx: 3});
  }

  // ---------- right side ----------
  const zDer1 = [3.2, 5.6, 9.6];
  const zDer2 = [14.6, 18.0, 21.4, 25.0, 28.4];
  for (let i = 0; i < N; i++) {
    const a = sill(i), b = head(i);
    for (let j = 0; j < zDer1.length; j++) {
      const z = zDer1[j];
      ventana('der', z, z + 1.5, a, b, 14.6, {vidrio: VID, marco: NEG, nx: 2});
    }
    for (let j = 0; j < zDer2.length; j++) {
      const z = zDer2[j];
      ventana('der', z, z + 1.6, a, b, 15.3, {vidrio: (i + Math.floor(z)) % 4 === 0 ? CORT : VID, marco: NEG, nx: 2});
    }
  }

  // ---------- back ----------
  const xFondo = [1.9, 5.0, 8.4, 11.5];
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < xFondo.length; j++) {
      const x = xFondo[j];
      ventana('fondo', x, x + 2.0, sill(i), head(i), 31.8, {vidrio: VID, marco: NEG, nx: 2});
    }
  }

  // ---------- low annex on the right, with an open window to its terrace ----------
  const xa = 15.55, xb = 16.55, ZA = 2.6;
  caja(14.2, 17.5, 0, 4.2, ZA + 0.02, 31.6, 'ladrillo', B2);
  techo(14.6, 17.5, ZA + 0.3, 31.6, 4.22, 'concreto', 0x8a7f76);
  caja(14.2, 17.5, 4.2, 4.75, ZA + 0.02, ZA + 0.32, 'ladrillo', B);
  caja(14.2, xa, 4.75, 6.2, ZA + 0.02, ZA + 0.32, 'ladrillo', B);
  caja(xb, 17.5, 4.75, 6.2, ZA + 0.02, ZA + 0.32, 'ladrillo', B);
  caja(14.2, 17.5, 6.2, 6.6, ZA + 0.02, ZA + 0.32, 'ladrillo', B);
  caja(14.2, 17.52, 6.6, 6.7, ZA - 0.02, ZA + 0.36, 'ladrillo', B3);
  caja(17.2, 17.5, 4.2, 6.6, ZA + 0.3, 9, 'ladrillo', B);
  caja(17.3, 17.5, 4.2, 5.3, 9, 31.6, 'ladrillo', B);
  caja(14.6, 17.5, 4.2, 5.3, 31.4, 31.6, 'ladrillo', B);
  // relief strips joining both openings
  caja(xa - 0.16, xa, 1.3, 6.35, ZA - 0.08, ZA + 0.05, 'ladrillo', B2);
  caja(xb, xb + 0.16, 1.3, 6.35, ZA - 0.08, ZA + 0.05, 'ladrillo', B2);
  caja(xa - 0.16, xb + 0.16, 1.2, 1.36, ZA - 0.14, ZA + 0.05, 'ladrillo', SOL);
  ventana('frente', xa, xb, 1.4, 3.05, ZA, {vidrio: OSC, marco: NEG, nx: 4, ny: 6});
  for (let k = 0; k <= 5; k++) {
    const x = xa + k * 0.194;
    caja(x, x + 0.03, 4.75, 6.2, ZA + 0.1, ZA + 0.13, 'metal', NEG);
  }
  for (let k = 0; k <= 6; k++) {
    const y = 4.75 + k * 0.236;
    caja(xa, xb, y, y + 0.03, ZA + 0.1, ZA + 0.13, 'metal', NEG);
  }
  caja(xa + 0.1, xa + 0.6, 4.75, 4.95, ZA + 0.04, ZA + 0.3, 'liso', 0x6b4030);
  // wall lamps
  caja(15.2, 15.3, 1.75, 1.95, ZA - 0.1, ZA + 0.05, 'metal', NEG);
  caja(16.8, 16.9, 1.75, 1.95, ZA - 0.1, ZA + 0.05, 'metal', NEG);
  caja(13.4, 13.52, 4.75, 4.95, -0.14, 0.02, 'metal', NEG);
  // security cameras beneath the corner
  caja(13.3, 13.42, 3.48, 3.66, 0.1, 0.35, 'metal', 0xd5d5d2);
  caja(13.6, 13.72, 3.48, 3.66, 0.15, 0.4, 'metal', 0xd5d5d2);

  // ---------- roof ----------
  techo(0.95, 14.2, 0.5, 31.6, YT + 0.02, 'concreto', 0x8c8279);
  caja(0.75, 0.97, YT - 0.1, YP, 4.9, 31.8, 'ladrillo', B);
  caja(0.75, 14.25, YT - 0.1, YP, 31.58, 31.8, 'ladrillo', B);
  caja(13.7, 14.25, YT - 0.1, YP, 0.45, 1.0, 'ladrillo', B);
  baranda('frente', 3.1, 9.2, 21.5, 0.3, {alto: 0.7, color: NEG, cada: 0.35});
  // chimney on the right corner
  caja(13.1, 14.2, YT, 23.2, 0.95, 2.5, 'ladrillo', SOL);
  caja(13.02, 14.28, 23.2, 23.35, 0.87, 2.58, 'ladrillo', B3);
  // terrace pergola with planting
  caja(3.2, 3.3, YT, 23.2, 0.9, 1.0, 'metal', NEG);
  caja(3.2, 3.3, YT, 23.2, 4.0, 4.1, 'metal', NEG);
  caja(6.1, 6.2, YT, 23.2, 0.9, 1.0, 'metal', NEG);
  caja(6.1, 6.2, YT, 23.2, 4.0, 4.1, 'metal', NEG);
  caja(3.1, 6.3, 23.2, 23.32, 0.8, 4.3, 'liso', 0x24382b);
  caja(3.2, 4.6, YT, 22.2, 0.6, 1.0, 'liso', 0x4f6b35);
  // set-back rooftop rooms
  caja(3.1, 12.6, YT, 23.0, 4.2, 11, 'ladrillo', B);
  caja(3.0, 12.7, 23.0, 23.12, 4.1, 11.1, 'concreto', 0x9a8f86);
  ventana('frente', 3.6, 5.9, YT + 0.1, 22.8, 4.2, {vidrio: OSC, marco: NEG, nx: 3});
  ventana('frente', 7.0, 8.9, 21.5, 22.7, 4.2, {vidrio: VID, marco: NEG, nx: 2});
  ventana('frente', 9.8, 11.8, 21.5, 22.7, 4.2, {vidrio: VID, marco: NEG, nx: 2});
  caja(6.9, 7.7, YT, 22.5, 1.2, 1.9, 'ladrillo', SOL);
  caja(8.3, 9.1, YT, 22.4, 1.2, 1.9, 'ladrillo', B);
  // lift and stair block
  caja(5.2, 9.8, YT, 23.8, 14, 18.5, 'ladrillo', B2);
  caja(5.1, 9.9, 23.8, 23.95, 13.9, 18.6, 'concreto', 0x8f867d);
}
