export const medidas = { ancho: 33.1, fondo: 24.8, alto: 15.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x96604a, BLANCO = 0xd3d5d3, HORM = 0xb9bab3, ALETA = 0xc6c7bf;
  const MARCO = 0x5b3629, VID = 0x36424a, VCLARO = 0x7d8784, OSC = 0x2a2523;
  const X0 = 0.4, X1 = 32.98, ZB = 11.2;
  const T = 2.1; // terrace level, top of the stone base

  // ---------- STONE BASE ----------
  caja(0.1, 33.0, 0, T, 0, ZB, 'concreto', 0x4b4438);
  const piedra = [0x74695a, 0x665c4c, 0x81745f, 0x5d5548, 0x786b54, 0x6d6557];
  for (let j = 0; j < 5; j++) {
    let x = 0.12, i = 0;
    const y0 = 0.03 + j * 0.405;
    while (x < 32.9) {
      const w = 0.42 + ((i * 7 + j * 5) % 6) * 0.085;
      const xe = Math.min(x + w, 32.98);
      const dy = ((i * 3 + j) % 3) * 0.025;
      if (xe - x > 0.12) {
        pano('frente', x, xe - 0.035, y0 + dy, y0 + 0.37, -0.015, 'concreto', piedra[(i * 5 + j * 3 + (i % 4)) % 6]);
      }
      x = xe;
      i++;
    }
  }
  caja(0.1, 33.0, T, T + 0.06, 0, 0.35, 'concreto', 0x6b6354);

  // ---------- MAIN VOLUMES ----------
  caja(X0, X1, T, 4.6, 1.3, ZB, 'ladrillo', LAD);
  caja(X0, X1, 4.6, 4.95, 0, ZB, 'concreto', HORM);
  caja(X0, X1, 4.95, 5.7, 0, ZB, 'ladrillo', LAD);
  caja(X0, X1, 5.7, 10.95, 0.75, ZB, 'ladrillo', LAD);
  caja(X0, X1, 10.95, 11.75, 0, ZB, 'ladrillo', LAD);
  caja(X0, X1, 11.75, 13.5, 0.9, ZB, 'ladrillo', LAD);
  caja(X0, X1, 11.75, 11.84, -0.06, 0.9, 'concreto', HORM);
  // roof slab with deep overhang
  caja(0.1, 33.0, 13.5, 14.6, -0.95, ZB, 'liso', 0xc3c8ca);
  pano('frente', 0.1, 33.0, 14.5, 14.6, -0.965, 'metal', 0xa9aeb0);
  techo(0.3, 32.8, -0.7, ZB - 0.2, 14.62, 'concreto', 0x8c8c87);
  caja(14.6, 18.2, 14.6, 15.2, 6.5, 9.8, 'concreto', 0xa6a69f);
  for (const x of [5, 9, 23, 27]) {
    caja(x, x + 1.4, 14.6, 14.85, 6.8, 8.2, 'metal', 0x92979a);
    techo(x + 0.1, x + 1.3, 6.9, 8.1, 14.87, 'vidrio', 0x5c6c74);
  }

  // ---------- TWO-STOREY FRAMES WITH FINS ----------
  const borde = 0.36, pilar = 0.6;
  const W = (X1 - X0 - 2 * borde - pilar) / 2;
  const u = W / 12;
  const ritmo = [2, 1, 1, 2, 2, 1, 1, 2];
  const bloques = [X0 + borde, X0 + borde + W + pilar];
  // brick piers: both ends and centre
  caja(X0, X0 + borde, 5.7, 10.95, 0, 0.75, 'ladrillo', LAD);
  caja(bloques[0] + W, bloques[1], 5.7, 10.95, 0, 0.75, 'ladrillo', LAD);
  caja(X1 - borde, X1, 5.7, 10.95, 0, 0.75, 'ladrillo', LAD);

  bloques.forEach((b, k) => {
    pano('frente', b, b + W, 5.7, 10.95, 0.735, 'liso', BLANCO);
    caja(b, b + W, 10.72, 10.95, -0.06, 0.75, 'concreto', ALETA);
    caja(b, b + W, 5.7, 5.8, -0.06, 0.75, 'concreto', ALETA);
    caja(b, b + 0.14, 5.8, 10.72, -0.05, 0.75, 'concreto', ALETA);
    caja(b + W - 0.14, b + W, 5.8, 10.72, -0.05, 0.75, 'concreto', ALETA);
    let x = b;
    ritmo.forEach((n, i) => {
      const xe = x + n * u;
      if (i < 7) caja(xe - 0.07, xe + 0.07, 5.8, 10.72, -0.05, 0.75, 'concreto', ALETA);
      const a0 = x + (i === 0 ? 0.2 : 0.13), a1 = xe - (i === 7 ? 0.2 : 0.13);
      const claro = k === 1 && (i + 1) % 3 !== 0;
      ventana('frente', a0, a1, 5.86, 7.4, 0.73, { vidrio: claro ? VCLARO : VID, marco: MARCO, nx: n, ny: 1, grosor: 0.08 });
      ventana('frente', a0, a1, 8.88, 10.5, 0.73, { vidrio: (i + k) % 4 === 1 ? 0x55605f : VID, marco: MARCO, nx: n, ny: 1, grosor: 0.08 });
      x = xe;
    });
  });

  // small floodlights on the upper brick band
  for (const x of [4.6, 12.6, 20.8, 28.6]) caja(x, x + 0.28, 11.3, 11.44, -0.2, 0, 'metal', 0x77746c);

  // ---------- RECESSED TOP FLOOR ----------
  bloques.forEach((b) => {
    const a = b + 0.35, L = W - 0.7, n = 5, g = L / n;
    pano('frente', a, a + L, 11.84, 13.5, 0.885, 'liso', MARCO);
    for (let i = 0; i < n; i++) {
      ventana('frente', a + i * g + 0.06, a + (i + 1) * g - 0.06, 11.9, 13.42, 0.88, { vidrio: i % 3 === 1 ? 0x4b565b : 0x2c363c, marco: MARCO, nx: 2, ny: 1 });
    }
  });
  // partition fin in the middle of the top floor
  caja(bloques[0] + W + 0.2, bloques[1] - 0.2, 11.84, 13.5, 0.05, 0.9, 'liso', 0x6b5248);

  // ---------- GROUND FLOOR ----------
  const g0 = bloques[0], g1 = bloques[1];
  // left rooms: windows over a brick sill, blank white panel between them
  ventana('frente', g0 + 0.2, g0 + 2.9 * u, 2.75, 4.5, 1.28, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  pano('frente', g0 + 3 * u, g0 + 3.7 * u, T, 4.6, 1.28, 'liso', BLANCO);
  ventana('frente', g0 + 3.8 * u, g0 + 5.8 * u, 2.75, 4.5, 1.28, { vidrio: VID, marco: MARCO, nx: 2, ny: 2 });
  // entrance door and full-height glazing
  pano('frente', g0 + 6 * u, g0 + W, T, 4.6, 1.285, 'liso', OSC);
  ventana('frente', g0 + 6.15 * u, g0 + 7.1 * u, T + 0.05, 4.5, 1.28, { vidrio: 0x20282c, marco: MARCO, grosor: 0.1 });
  caja(g0 + 6.92 * u, g0 + 6.97 * u, 3.0, 3.4, 1.16, 1.3, 'metal', 0xb0b0aa);
  ventana('frente', g0 + 7.2 * u, g0 + 9.5 * u, T + 0.05, 4.5, 1.28, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  ventana('frente', g0 + 9.6 * u, g0 + 11.9 * u, T + 0.05, 4.5, 1.28, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  // right half
  for (let i = 0; i < 4; i++) {
    ventana('frente', g1 + i * 3 * u + 0.15, g1 + (i + 1) * 3 * u - 0.15, 2.6, 4.5, 1.28, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  }
  // columns carrying the overhang
  for (const b of bloques) {
    for (const c of [0, 6, 12]) {
      const x = Math.min(Math.max(b + c * u - 0.15, X0 + 0.05), X1 - 0.75);
      caja(x, x + 0.3, T, 4.6, 0.55, 0.95, 'concreto', 0xc9c9c1);
    }
  }
  // brick side wall reaching the base on the right
  caja(X1 - 0.35, X1, T, 4.6, 0, 1.3, 'ladrillo', LAD);

  // dark fence above the stone base, right half
  caja(16.9, X1 - 0.35, T, 3.5, 0.08, 0.14, 'metal', 0x1f1f24);
  baranda('frente', 16.9, X1 - 0.35, T, 0.11, { alto: 2.0, color: 0x1b1b1f, cada: 0.3 });
  aviso('frente', 22.2, 23.6, 3.3, 3.95, 0.04, 'SE VENDE', { fondo: 0xd9dcd8, tinta: 0x3c4a42 });

  // ---------- SIDES: brick with concrete slab lines ----------
  for (const y of [5.7, 10.8]) {
    pano('izq', 0.75, ZB, y, y + 0.12, X0 - 0.012, 'concreto', 0xa39a8d);
  }
  for (const y of [2.9, 5.95, 8.9, 11.95]) {
    ventana('izq', 7.6, 9.0, y, y + 1.4, X0, { vidrio: VID, marco: MARCO, nx: 2 });
  }

  // ---------- CONNECTING NECK AND REAR WING ----------
  caja(13.95, 19.05, 0, 10.95, ZB, 15.0, 'ladrillo', LAD);
  caja(13.95, 19.05, 10.95, 11.2, ZB, 15.0, 'concreto', HORM);
  caja(11.45, 19.05, 0, 10.95, 13.85, 24.7, 'ladrillo', LAD);
  caja(19.05, 25.98, 0, 10.95, 14.95, 24.7, 'ladrillo', LAD);
  caja(11.45, 19.05, 10.95, 11.4, 13.85, 24.7, 'concreto', HORM);
  caja(19.05, 25.98, 10.95, 11.4, 14.95, 24.7, 'concreto', HORM);
  techo(11.7, 25.7, 15.2, 24.45, 11.42, 'concreto', 0x85857f);

  const pisos = [2.9, 5.9, 8.9];
  for (const y of pisos) {
    // rear of the front bar
    for (let i = 0; i < 4; i++) {
      ventana('fondo', 1.1 + i * 3.15, 3.7 + i * 3.15, y, y + 1.5, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
      ventana('fondo', 19.9 + i * 3.2, 22.5 + i * 3.2, y, y + 1.5, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
    }
    // neck
    ventana('izq', 11.7, 13.4, y, y + 1.5, 13.95, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('der', 12.2, 14.4, y, y + 1.5, 19.05, { vidrio: VID, marco: MARCO, nx: 2 });
    // rear wing
    for (let i = 0; i < 5; i++) {
      ventana('fondo', 11.95 + i * 2.8, 14.25 + i * 2.8, y, y + 1.5, 24.7, { vidrio: VID, marco: MARCO, nx: 2 });
    }
    for (let i = 0; i < 3; i++) {
      ventana('izq', 14.7 + i * 3.3, 17.1 + i * 3.3, y, y + 1.5, 11.45, { vidrio: VID, marco: MARCO, nx: 2 });
      ventana('der', 15.5 + i * 3.1, 17.8 + i * 3.1, y, y + 1.5, 25.98, { vidrio: VID, marco: MARCO, nx: 2 });
    }
  }
  // top floor windows at the rear of the front bar
  for (let i = 0; i < 10; i++) {
    ventana('fondo', 1.0 + i * 3.15, 3.7 + i * 3.15, 11.9, 13.3, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
  }
  // rear service door
  ventana('fondo', 17.6, 19.8, 0.05, 2.4, 24.7, { vidrio: 0x2a3338, marco: MARCO, nx: 2 });
}
