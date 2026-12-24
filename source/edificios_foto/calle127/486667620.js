export const medidas = { ancho: 13.2, fondo: 23, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x94969a, GRIS_LAT = 0x8d8f93, OSC = 0x303236, MARCO = 0x26282b;
  const VID = 0x2c3a42, ROJO = 0xc3262c, BLANCO = 0xe9eaec, CUB = 0x77787a;
  const H = 7.6, HB = 5.0;      // parapet top, underside of the fascia
  const XF = 12.95, ZF = 0.1;   // right wall plane, front wall plane

  // ---------- main volume ----------
  caja(0, 12.6, 0, 7.0, 0.9, 17.7, 'liso', GRIS_LAT);
  techo(0.2, 12.6, 0.9, 17.5, 7.02, 'concreto', CUB);

  // front fascia and columns
  caja(0, XF, HB, H, ZF, 0.9, 'liso', GRIS);
  caja(1.9, 3.0, 0, HB, ZF, 0.9, 'liso', GRIS);
  caja(6.0, 6.35, 0, HB, ZF, 0.9, 'liso', GRIS);
  caja(11.0, XF, 0, HB, ZF, 0.9, 'liso', GRIS);
  caja(0, 0.15, 0, HB, ZF, 0.9, 'liso', GRIS);

  // right side skin, leaving real recesses for shop window and door
  caja(12.6, XF, HB, H, 0.9, 17.7, 'liso', GRIS_LAT);
  caja(12.6, XF, 0, HB, 0.9, 4.5, 'liso', GRIS_LAT);
  caja(12.6, XF, 0, HB, 10.5, 13.0, 'liso', GRIS_LAT);
  caja(12.6, XF, 3.1, HB, 13.0, 15.8, 'liso', GRIS_LAT);
  caja(12.6, XF, 0, HB, 15.8, 17.7, 'liso', GRIS_LAT);

  // parapets on the party wall and the back
  caja(0, 0.2, 7.0, H, 0.9, 17.7, 'liso', GRIS_LAT);
  caja(0.2, 12.6, 7.0, H, 17.5, 17.7, 'liso', GRIS_LAT);

  // metal coping
  const COP = 0x6f7175;
  techo(0, XF, ZF, 0.9, H, 'metal', COP);
  techo(12.6, XF, 0.9, 17.7, H, 'metal', COP);

  // ---------- front ground floor ----------
  // left bay: entrance
  ventana('frente', 0.15, 1.9, 3.0, HB, 0.9, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 0.15, 1.9, 0.05, 3.0, 0.9, {vidrio: VID, marco: MARCO, nx: 2});
  caja(0.96, 0.99, 1.0, 1.7, 0.8, 0.9, 'metal', 0xb8babd);
  caja(1.06, 1.09, 1.0, 1.7, 0.8, 0.9, 'metal', 0xb8babd);

  // middle bay: shop window, almost flush
  caja(3.0, 6.0, 0, HB, 0.4, 0.9, 'liso', OSC);
  ventana('frente', 3.0, 6.0, 0.2, 4.0, 0.4, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  ventana('frente', 3.0, 6.0, 4.0, HB, 0.4, {vidrio: 0x2f4c78, marco: MARCO});
  aviso('frente', 3.5, 5.5, 4.2, 4.8, 0.32, 'JMEV', {fondo: 0x2b4a7c, tinta: 0xe8eef6});

  // right bay: recessed glazing under the red canopy
  ventana('frente', 6.35, 11.0, 0.1, 3.1, 0.9, {vidrio: VID, marco: MARCO, nx: 4});
  ventana('frente', 6.35, 11.0, 3.1, HB, 0.9, {vidrio: VID, marco: MARCO, nx: 4});
  caja(6.35, 11.0, 0, 0.1, 0.75, 0.9, 'concreto', 0x6d6e70);

  // red projecting band
  caja(6.2, 12.1, 4.98, 5.36, -0.65, 0.12, 'liso', ROJO);

  // small blue plate on the column
  aviso('frente', 2.15, 2.75, 2.75, 3.05, 0.07, 'JMEV', {fondo: 0x1f4fa8, tinta: 0xffffff});

  // ---------- right side ground floor ----------
  ventana('der', 4.5, 10.5, 0.15, 3.1, 12.6, {vidrio: VID, marco: MARCO, nx: 4});
  ventana('der', 4.5, 10.5, 3.1, HB, 12.6, {vidrio: VID, marco: MARCO, nx: 4});
  caja(12.6, 12.8, 0, 0.15, 4.5, 10.5, 'concreto', 0x6d6e70);
  ventana('der', 13.0, 15.8, 0.05, 3.1, 12.6, {vidrio: 0x20272c, marco: MARCO, nx: 2});
  aviso('der', 11.4, 12.1, 2.75, 3.05, 12.98, 'JMEV', {fondo: 0x1f4fa8, tinta: 0xffffff});

  // ---------- raised lettering ----------
  // a stroke is a convex quad in (u, v), extruded from the wall
  const trazo = (cara, q) => {
    const P = (a, d) => cara === 'frente'
      ? [a[0], a[1], ZF - d]
      : [XF + d, a[1], a[0]];
    const D = cara === 'frente' ? 0.09 : 0.05;
    cuad(P(q[0], D), P(q[1], D), P(q[2], D), P(q[3], D), 'liso', BLANCO);
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad(P(a, 0), P(b, 0), P(b, D), P(a, D), 'liso', 0xb9bbbe);
    }
  };
  const barra = (cara, u0, u1, v0, v1) =>
    trazo(cara, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]);

  const jmev = (cara, u, v, w, h, g) => {
    const t = 0.17, k = 0.2;
    // J
    barra(cara, u, u + w - k, v, v + t);
    barra(cara, u + w - k, u + w, v, v + h);
    // M
    let a = u + w + g;
    barra(cara, a, a + k, v, v + h);
    barra(cara, a + w - k, a + w, v, v + h);
    trazo(cara, [[a + k, v + h - 0.28], [a + w / 2, v + 0.12], [a + w / 2, v + 0.38], [a + k, v + h]]);
    trazo(cara, [[a + w / 2, v + 0.12], [a + w - k, v + h - 0.28], [a + w - k, v + h], [a + w / 2, v + 0.38]]);
    // E
    a += w + g;
    barra(cara, a, a + w, v, v + t);
    barra(cara, a, a + w, v + h / 2 - t / 2, v + h / 2 + t / 2);
    barra(cara, a, a + w, v + h - t, v + h);
    // V
    a += w + g;
    trazo(cara, [[a + w / 2 - 0.12, v], [a + w / 2 + 0.12, v], [a + 0.25, v + h], [a, v + h]]);
    trazo(cara, [[a + w / 2 - 0.12, v], [a + w / 2 + 0.12, v], [a + w, v + h], [a + w - 0.25, v + h]]);
  };

  // slanted emblem made of parallel diagonal strokes
  const emblema = (cara, u, v, s) => {
    const q = (pts) => trazo(cara, pts.map(p => [u + p[0] * s, v + p[1] * s]));
    q([[0.0, 0.62], [0.2, 0.5], [0.62, 1.3], [0.62, 1.6]]);
    q([[0.12, 0.38], [0.32, 0.26], [0.78, 1.0], [0.78, 1.3]]);
    q([[0.32, 0.0], [0.52, 0.0], [1.0, 0.82], [0.88, 1.0]]);
  };

  emblema('frente', 0.15, 5.6, 0.98);
  jmev('frente', 1.5, 6.0, 0.88, 0.72, 0.3);
  aviso('frente', 9.4, 12.1, 6.05, 6.65, 0.06, 'COMAGRO', {fondo: GRIS, tinta: 0xf2f3f4});

  emblema('der', 1.9, 5.6, 1.05);
  jmev('der', 4.6, 6.0, 1.4, 0.8, 0.45);

  // ---------- rear left wing ----------
  caja(0, 2.95, 0, 4.4, 17.7, 22.85, 'concreto', 0x8a8b8c);
  techo(0.1, 2.85, 17.7, 22.75, 4.42, 'concreto', CUB);
  ventana('der', 19.0, 21.0, 1.4, 2.6, 2.94, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});

  // ---------- back ----------
  ventana('fondo', 4.5, 7.0, 3.6, 4.8, 17.7, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 8.5, 11.0, 3.6, 4.8, 17.7, {vidrio: VID, marco: MARCO, nx: 3});
  pano('fondo', 4.8, 5.8, 0, 2.2, 17.73, 'metal', 0x55585c);

  // ---------- low rooftop equipment, hidden behind the parapet ----------
  caja(3.0, 4.6, 7.0, 7.5, 11.0, 12.4, 'metal', 0xa9abad);
  caja(7.5, 9.1, 7.0, 7.5, 11.0, 12.4, 'metal', 0xa9abad);
}
