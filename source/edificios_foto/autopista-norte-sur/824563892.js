export const medidas = { ancho: 10.5, fondo: 17.9, alto: 12.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x8fa6b8, AZUL_OSC = 0x7c92a4, ZOCALO = 0x74808a;
  const MADERA = 0xb0935a, MANCHA = 0x4a3c2a, ALERO = 0x6e604a, TEJA = 0x59605a;
  const MARCO = 0xd4d3cb, MARCO_OSC = 0x8c7b5c, VID = 0x55636e, CORTINA = 0xb3ac9b;
  const W = 9.8, D = 17.5;      // wall faces; the roof overhangs to the lot edge
  const H = 11.2;               // underside of the eaves

  // ---- main volume, four storeys ----
  caja(0, W, 0, H, 0, D, 'liso', AZUL);
  caja(0, W + 0.04, 0, 0.45, -0.05, D + 0.04, 'concreto', ZOCALO);

  // ---- roof slab with deep timber fascia ----
  const RX = 10.5, ZF = -0.8, ZB = 17.9, ZM = 8.5, YE = 11.65, YR = 12.25;
  caja(0, RX, H - 0.02, YE, ZF, ZB, 'liso', MADERA);
  pano('frente', 0, RX, YE - 0.09, YE, ZF - 0.02, 'metal', TEJA);
  pano('der', ZF, ZB, YE - 0.09, YE, RX - 0.001 + 0.001, 'metal', TEJA);
  // weathered stains and beam ends on the fascia
  const manchas = [[0.25, 0.75], [1.9, 2.5], [3.7, 4.3], [5.5, 6.0], [7.1, 7.8], [8.9, 9.4]];
  for (const [a, b] of manchas) {
    pano('frente', a, b, H + 0.12, H + 0.36, ZF - 0.02, 'liso', MANCHA);
    caja(a + 0.15, a + 0.33, H - 0.16, H, ZF + 0.12, 0, 'liso', ALERO);
  }
  // low-pitched roof planes
  inclinado(0, RX, YE, ZF, YR, ZM, 'metal', TEJA);
  inclinado(0, RX, YR, ZM, YE, ZB, 'metal', TEJA);
  for (const x of [0, RX]) {
    cuad([x, YE - 0.1, ZF], [x, YE - 0.1, ZM], [x, YR, ZM], [x, YE, ZF], 'liso', MADERA);
    cuad([x, YE - 0.1, ZM], [x, YE - 0.1, ZB], [x, YE, ZB], [x, YR, ZM], 'liso', MADERA);
  }

  // ---- facade helpers ----
  const alfeizar = (a, b, y) => caja(a - 0.08, b + 0.08, y - 0.1, y, -0.12, 0, 'concreto', 0xb9bdbd);

  function ventanaChica(y0, y1) {
    // olive-brown frame, one vertical and one horizontal division
    ventana('frente', 0.9, 3.1, y0, y1, 0, {vidrio: VID, marco: MARCO_OSC, grosor: 0.1, saliente: 0.08, nx: 2, ny: 2});
    alfeizar(0.9, 3.1, y0);
  }
  function ventanal(y0, y1, cortinaCentral) {
    const a = 4.9, b = 9.5;
    const c = cortinaCentral ? 5.95 : 5.6;
    const d = cortinaCentral ? 8.6 : 8.1;
    ventana('frente', a, c, y0, y1, 0, {vidrio: VID, marco: MARCO, nx: cortinaCentral ? 2 : 1, ny: 1});
    ventana('frente', c, d, y0, y1, 0, {vidrio: cortinaCentral ? CORTINA : VID, marco: MARCO, nx: 1, ny: 1});
    ventana('frente', d, b, y0, y1, 0, {vidrio: cortinaCentral ? VID : CORTINA, marco: MARCO, nx: 2, ny: 1});
    alfeizar(a, b, y0);
  }

  // ---- main facade ----
  // top storey: small window at left, wide window at right
  ventanaChica(8.95, 10.8);
  ventanal(8.95, 10.8, false);
  // third storey: blank wall at left, curtained wide window at right
  ventanal(6.25, 8.1, true);
  // second storey (hidden by the trees, same rhythm)
  ventanaChica(3.55, 5.35);
  ventanal(3.55, 5.35, false);
  // ground floor: entrance and wide window
  caja(1.05, 2.95, 0, 0.16, -0.7, 0, 'concreto', 0x99958c);
  caja(1.2, 2.2, 0.16, 2.35, -0.07, 0, 'liso', 0x5b4330);
  caja(2.0, 2.07, 1.1, 1.4, -0.12, -0.07, 'metal', 0xc0c0b8);
  ventana('frente', 2.25, 2.8, 0.16, 2.35, 0, {vidrio: VID, marco: MARCO_OSC, nx: 1, ny: 3});
  caja(0.9, 3.1, 2.5, 2.64, -0.8, 0, 'concreto', 0xa5aaaa);
  ventanal(0.85, 2.5, true);

  // ---- right side ----
  for (let f = 0; f < 4; f++) {
    const y = 0.95 + f * 2.7;
    for (const z of [2.6, 7.2, 13.2]) {
      const ancho = z === 7.2 ? 0.9 : 1.8;
      const y0 = z === 7.2 ? y + 0.65 : y;
      ventana('der', z, z + ancho, y0, y + 1.6, W, {vidrio: VID, marco: MARCO, nx: z === 7.2 ? 1 : 2, ny: 1});
    }
  }

  // ---- left side: party wall with faint floor joints ----
  for (let f = 1; f < 4; f++) {
    pano('izq', 0, D, f * 2.75, f * 2.75 + 0.06, -0.0, 'liso', AZUL_OSC);
  }

  // ---- back ----
  for (let f = 0; f < 4; f++) {
    const y = 0.95 + f * 2.7;
    if (f === 0) {
      ventana('fondo', 1.2, 3.4, 0.46, 2.55, D, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    } else {
      ventana('fondo', 1.0, 3.4, y, y + 1.6, D, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }
    ventana('fondo', 4.5, 5.3, y + 0.65, y + 1.6, D, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
    ventana('fondo', 6.3, 9.0, y, y + 1.6, D, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }
}
