export const medidas = { ancho: 85.3, fondo: 7.7, alto: 17.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OCRE = 0xb27d2c, OCRE2 = 0x9c6b25, CREMA = 0xcdc3a9, TERRA = 0x99644a;
  const LOSA = 0xb5aa90, GRIS = 0x8d8a83, VID = 0x55636b, MARCO = 0xd9d8d2, OSC = 0x4a4a48;
  const X0 = 0.15, X1 = 85.15, ZB = 7.5, H = 12.8, P = 2.5, N = 6;
  const M = (X1 - X0) / N;
  const zS = 0.1, zC = 0.35, zE = 0.95; // strips, cream bays, recessed stairs

  // main body
  caja(X0, X1, 0, H, zE, ZB, 'liso', OCRE);

  const sw = 2.4, st = 1.7;
  const cw = (M - 2 * sw - st) / 2;

  for (let m = 0; m < N; m++) {
    const a = X0 + m * M;
    const c1 = a + sw, s0 = c1 + cw, s1 = s0 + st, c2 = s1 + cw, b = a + M;

    // front volumes
    caja(a, c1, 0, H, zS, zE, 'liso', OCRE);
    caja(c2, b, 0, H, zS, zE, 'liso', OCRE);
    caja(c1, s0, 0, H, zC, zE, 'liso', CREMA);
    caja(s1, c2, 0, H, zC, zE, 'liso', CREMA);

    // terracotta vertical window strips
    pano('frente', a + 0.6, c1 - 0.4, 0.35, H - 0.4, zS - 0.02, 'ladrillo', TERRA);
    pano('frente', c2 + 0.4, b - 0.6, 0.35, H - 0.4, zS - 0.02, 'ladrillo', TERRA);

    // back: cream bays
    pano('fondo', c1, s0, 0, H - 0.2, ZB + 0.02, 'liso', CREMA);
    pano('fondo', s1, c2, 0, H - 0.2, ZB + 0.02, 'liso', CREMA);

    for (let f = 0; f < 5; f++) {
      const y = f * P;
      // small windows in the strips
      ventana('frente', a + 0.75, c1 - 0.55, y + 0.95, y + 2.15, zS - 0.02, {vidrio: VID, marco: MARCO});
      ventana('frente', c2 + 0.55, b - 0.75, y + 0.95, y + 2.15, zS - 0.02, {vidrio: VID, marco: MARCO});
      // wide windows in the cream bays
      ventana('frente', c1 + 0.3, s0 - 0.3, y + 0.85, y + 2.2, zC, {vidrio: VID, marco: MARCO, nx: 4});
      ventana('frente', s1 + 0.3, c2 - 0.3, y + 0.85, y + 2.2, zC, {vidrio: VID, marco: MARCO, nx: 4});
      // floor slab lines
      if (f > 0) {
        pano('frente', c1, s0, y - 0.06, y + 0.06, zC - 0.015, 'liso', LOSA);
        pano('frente', s1, c2, y - 0.06, y + 0.06, zC - 0.015, 'liso', LOSA);
        // stair landing window
        ventana('frente', s0 + 0.35, s1 - 0.35, y + 0.5, y + 1.7, zE, {vidrio: VID, marco: OSC});
        pano('fondo', s0 + 0.4, s1 - 0.4, y + 0.9, y + 1.9, ZB + 0.03, 'vidrio', VID);
      }
      // back windows
      ventana('fondo', a + 0.7, c1 - 0.5, y + 0.95, y + 2.15, ZB, {vidrio: VID, marco: MARCO});
      ventana('fondo', c2 + 0.5, b - 0.7, y + 0.95, y + 2.15, ZB, {vidrio: VID, marco: MARCO});
      ventana('fondo', c1 + 0.7, s0 - 0.7, y + 0.95, y + 2.15, ZB + 0.02, {vidrio: VID, marco: MARCO});
      ventana('fondo', s1 + 0.7, c2 - 0.7, y + 0.95, y + 2.15, ZB + 0.02, {vidrio: VID, marco: MARCO});
    }

    // stair entrance: door, side glass, canopy and step
    pano('frente', s0 + 0.2, s1 - 0.65, 0.12, 2.15, zE - 0.03, 'metal', OSC);
    pano('frente', s1 - 0.6, s1 - 0.2, 0.12, 2.15, zE - 0.03, 'vidrio', VID);
    caja(s0, s1, 0, 0.12, zC, zE, 'concreto', GRIS);
    caja(s0 - 0.15, s1 + 0.15, 2.3, 2.45, -0.3, zE, 'concreto', LOSA);

    // plinth
    pano('frente', a, c1, 0, 0.3, zS - 0.025, 'concreto', GRIS);
    pano('frente', c2, b, 0, 0.3, zS - 0.025, 'concreto', GRIS);
    pano('frente', c1, s0, 0, 0.3, zC - 0.02, 'concreto', GRIS);
    pano('frente', s1, c2, 0, 0.3, zC - 0.02, 'concreto', GRIS);
  }

  // right end: blank cream wall, terracotta window strip, ochre back part
  const pr = X1 + 0.02;
  pano('der', zS, 4.5, 0, H, pr, 'liso', CREMA);
  pano('der', 4.5, 5.9, 0, H, pr, 'ladrillo', TERRA);
  pano('der', 5.9, ZB, 0, H, pr, 'liso', OCRE);
  // left end: ochre toward the street, cream toward the back
  const pl = X0 - 0.02;
  pano('izq', zS, 3.7, 0, H, pl, 'liso', OCRE);
  pano('izq', 3.7, 4.9, 0, H, pl, 'ladrillo', TERRA);
  pano('izq', 4.9, ZB, 0, H, pl, 'liso', CREMA);
  for (let f = 0; f < 5; f++) {
    const y = f * P;
    ventana('der', 4.7, 5.7, y + 0.95, y + 2.15, pr, {vidrio: VID, marco: MARCO});
    ventana('izq', 3.85, 4.75, y + 0.95, y + 2.15, pl, {vidrio: VID, marco: MARCO});
    if (f > 0) {
      pano('der', zS, 4.5, y - 0.03, y + 0.03, pr + 0.015, 'liso', LOSA);
      pano('izq', 4.9, ZB, y - 0.03, y + 0.03, pl - 0.015, 'liso', LOSA);
    }
  }

  // roof slab edge and low parapet
  const T = H + 0.15;
  caja(0.05, 85.25, H, T, 0, 7.6, 'concreto', LOSA);
  techo(0.35, 84.95, 0.3, 7.3, T + 0.02, 'concreto', GRIS);
  caja(0.05, 85.25, T, T + 0.2, 0, 0.2, 'liso', OCRE2);
  caja(0.05, 85.25, T, T + 0.2, 7.4, 7.6, 'liso', OCRE2);
  caja(0.05, 0.25, T, T + 0.2, 0.2, 7.4, 'liso', OCRE2);
  caja(85.05, 85.25, T, T + 0.2, 0.2, 7.4, 'liso', OCRE2);

  // ochre rooftop volumes, at both ends and over each module joint
  const bw = 6.2, R = 14.7;
  for (let i = 0; i <= N; i++) {
    let c = X0 + i * M;
    if (i === 0) c = X0 + 0.7 + bw / 2;
    if (i === N) c = X1 - 0.7 - bw / 2;
    const r0 = c - bw / 2, r1 = c + bw / 2;
    caja(r0, r1, T, R, 1.7, 6.0, 'liso', OCRE);
    caja(r0 - 0.15, r1 + 0.15, R, R + 0.18, 1.5, 6.2, 'liso', OCRE2);
    pano('fondo', c - 0.45, c + 0.45, T + 0.05, R - 0.1, 6.02, 'metal', OSC);
    // lower annex beside the box
    if (i > 0 && i < N) {
      caja(r1, r1 + 1.6, T, T + 0.95, 2.2, 5.5, 'liso', OCRE2);
    }
  }

  // antennas standing on the end boxes
  const ant = [3.6, 81.2];
  for (let i = 0; i < 2; i++) {
    const x = ant[i];
    caja(x - 0.03, x + 0.03, R + 0.18, 17.2, 3.8, 3.86, 'metal', GRIS);
    caja(x - 0.55, x + 0.55, 16.85, 16.9, 3.8, 3.86, 'metal', GRIS);
    caja(x - 0.35, x + 0.35, 16.5, 16.55, 3.8, 3.86, 'metal', GRIS);
  }
}
