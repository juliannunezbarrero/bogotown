export const medidas = { ancho: 24.1, fondo: 38.5, alto: 15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb9ae90, BEIGE2 = 0xc4b999, VERDE = 0x56663f, MARCO = 0x2b2a28;
  const GRIS = 0x77756f, VID = 0x55636b, VIDCL = 0x8d979a, OSC = 0x30363a;
  const H = 13.6, P = 2.7, B = 0.2, N = 5;
  const XR = 24.0, ZF = 0.6, ZG = 1.4, ZB = 38.4;
  const ZM = 19.8, ZR = 15.2, XN = 8;
  const sill = i => B + i * P + 0.95;
  const top = i => B + i * P + 2.35;

  // Main volumes (L-shaped plan with a rear light court)
  caja(0, XR, 0, H, ZG, ZR, 'liso', BEIGE);
  caja(0, XR - 0.8, 0, H, ZR, ZM, 'liso', BEIGE);
  caja(XN, XR, 0, H, ZM, ZB, 'liso', BEIGE);

  // Front wall layer, leaving the two green recesses open
  caja(0, 6.5, 0, H, ZF, ZG, 'liso', BEIGE);
  caja(9, 14.4, 0, H, ZF, ZG, 'liso', BEIGE);
  caja(17, XR, 0, H, ZF, ZG, 'liso', BEIGE);

  // Projecting bays: they stop at the sill of the top floor
  const bays = [[4, 6.5], [11.1, 14.4], [17, 19.8]];
  for (const [a, b] of bays) {
    caja(a, b, 0, sill(4), 0, ZF, 'liso', BEIGE2);
    for (let i = 0; i < N; i++) {
      if (i < 4) {
        ventana('frente', a + 0.04, b - 0.04, sill(i), top(i), 0, {vidrio: VIDCL, marco: MARCO, nx: 3});
        ventana('izq', 0.05, 0.57, sill(i), top(i), a, {vidrio: OSC, marco: MARCO});
        ventana('der', 0.05, 0.57, sill(i), top(i), b, {vidrio: OSC, marco: MARCO});
      } else if (a > 16) {
        ventana('frente', a + 0.04, b - 0.04, sill(i), top(i) + 0.1, ZF, {vidrio: OSC, marco: 0x4a4b49, ny: 8});
      } else {
        ventana('frente', a + 0.04, b - 0.04, sill(i), top(i) + 0.1, ZF, {vidrio: VID, marco: MARCO, nx: 2});
      }
    }
  }

  // Green recesses between bays
  const recs = [[6.5, 9], [14.4, 17]];
  for (const [a, b] of recs) {
    pano('frente', a, b, 0, H, ZG - 0.02, 'liso', VERDE);
    for (let i = 0; i < N; i++) {
      if (i === 0 && a < 7) {
        // Entrance
        ventana('frente', a + 0.4, b - 0.4, 0.05, 2.35, ZG - 0.02, {vidrio: OSC, marco: MARCO, nx: 2});
        caja(a, b, 2.5, 2.65, 0.4, ZG, 'concreto', BEIGE2);
      } else if (i === 4) {
        // Dark open terrace on the top floor
        caja(a, b, B + 4 * P - 0.1, sill(4), ZF + 0.05, ZG, 'liso', VERDE);
        pano('frente', a, b, sill(4), H, ZG - 0.04, 'liso', 0x3b2a24);
        ventana('frente', a + 0.1, b - 0.1, sill(4), top(4), ZG - 0.04, {vidrio: 0x3a3634, marco: MARCO, nx: 2});
      } else {
        ventana('frente', a + 0.04, b - 0.04, sill(i), top(i), ZG - 0.02, {vidrio: VIDCL, marco: MARCO, nx: 2});
      }
    }
  }

  // Flat wall windows on the front: left end and right corner
  for (let i = 0; i < N; i++) {
    ventana('frente', 0.45, 2.85, sill(i), top(i), ZF, {vidrio: VID, marco: MARCO, nx: 3});
    const persiana = i === 4;
    const vid = i === 3 ? VIDCL : VID;
    ventana('frente', 21.2, XR - 0.03, sill(i), top(i), ZF,
      {vidrio: persiana ? 0x596066 : vid, marco: persiana ? 0x4a4b49 : MARCO, nx: persiana ? 1 : 3, ny: persiana ? 8 : 1});
    ventana('der', ZF + 0.03, ZF + 0.6, sill(i), top(i), XR, {vidrio: OSC, marco: MARCO});
  }
  // Ground floor window grilles
  for (const [a, b] of [[0.45, 2.85], [21.2, 23.9]]) {
    for (let k = 0; k <= 14; k++) {
      const x = a + 0.05 + (b - a - 0.14) * k / 14;
      caja(x, x + 0.03, sill(0), top(0), ZF - 0.1, ZF, 'metal', 0x25272a);
    }
  }

  // Right side facade
  for (let i = 0; i < N; i++) {
    const y0 = sill(i), y1 = top(i);
    ventana('der', 5.7, 6.45, y0 + 0.45, y1 - 0.05, XR, {vidrio: OSC, marco: MARCO});
    ventana('der', 7.2, 10.0, y0, y1, XR, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('der', 11.1, 13.9, y0, y1, XR, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('der', 21.2, 24.0, y0, y1, XR, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('der', 25.1, 27.9, y0, y1, XR, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('der', 28.7, 29.45, y0 + 0.45, y1 - 0.05, XR, {vidrio: OSC, marco: MARCO});
    ventana('der', 34.3, 37.3, y0, y1, XR, {vidrio: VID, marco: MARCO, nx: 3});
  }
  // Green recess with a small bay on the side facade
  pano('der', ZR, ZM, 0, H, XR - 0.78, 'liso', VERDE);
  caja(XR - 0.8, XR - 0.1, 0, sill(4), 17.5, ZM, 'liso', BEIGE2);
  for (let i = 0; i < N; i++) {
    ventana('der', ZR + 0.05, 17.45, sill(i), top(i), XR - 0.78, {vidrio: OSC, marco: MARCO, nx: 2});
    ventana('der', 17.55, ZM - 0.05, sill(i), top(i), i < 4 ? XR - 0.1 : XR - 0.78, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // Back facade
  for (let i = 0; i < N; i++) {
    for (const [a, b] of [[8.8, 11.4], [12.6, 15.2], [17.0, 19.6], [20.8, 23.4]]) {
      ventana('fondo', a, b, sill(i), top(i), ZB, {vidrio: VID, marco: MARCO, nx: 2});
    }
    // Rear light court
    ventana('fondo', 1.0, 3.4, sill(i), top(i), ZM, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 4.6, 7.0, sill(i), top(i), ZM, {vidrio: VID, marco: MARCO, nx: 2});
    for (const z of [22, 26, 30, 34]) {
      ventana('izq', z, z + 2.3, sill(i), top(i), XN, {vidrio: VID, marco: MARCO, nx: 2});
    }
  }

  // Roof slab with a thin projecting edge
  caja(0, 24.1, H, 13.9, 0.1, ZM, 'liso', BEIGE2);
  caja(XN - 0.1, 24.1, H, 13.9, ZM, 38.5, 'liso', BEIGE2);
  techo(0.3, 23.8, 0.4, ZM, 13.92, 'concreto', GRIS);
  techo(XN + 0.2, 23.8, ZM, 38.2, 13.92, 'concreto', GRIS);

  // Stair head and chimneys
  caja(12, 16, 13.9, 14.9, 15.5, 19.5, 'liso', BEIGE);
  caja(11.9, 16.1, 14.9, 15, 15.4, 19.6, 'concreto', GRIS);
  caja(21.8, 23.2, 13.9, 14.7, 16.6, 18.2, 'liso', BEIGE);
  caja(21.7, 23.3, 14.7, 14.8, 16.5, 18.3, 'concreto', GRIS);
  caja(10, 11, 13.9, 14.7, 29, 30.2, 'liso', BEIGE);

  // Base plinth
  caja(0, 4, 0, 0.35, ZF - 0.05, ZF, 'concreto', GRIS);
  caja(19.8, XR, 0, 0.35, ZF - 0.05, ZF, 'concreto', GRIS);
  caja(XR, XR + 0.05, 0, 0.35, ZF, ZR, 'concreto', GRIS);
  caja(XR, XR + 0.05, 0, 0.35, ZM, ZB, 'concreto', GRIS);
}
