export const medidas = { ancho: 12.0, fondo: 32.2, alto: 9.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e3, PANEL = 0xc3c7c9, CHAPA = 0xcfd0cb, CHAPA2 = 0xb9bbb6;
  const JUNTA = 0x5c6063, CREMA = 0xd9d5c2, CREMA2 = 0xaaa693, OSCURO = 0x2b2d2f;
  const VID = 0x3b4043, MARCO = 0xa9adae, MOSC = 0x55585a, GRIS = 0x8d9193;
  const X0 = 0.08, X1 = 11.92, ZB = 7.5;

  // ---------- Front block: ground floor with open garages ----------
  caja(X0, X1, 0, 3.1, 4.0, ZB, 'liso', BLANCO);
  caja(X0, 0.55, 0, 3.1, 0, 4.0, 'liso', BLANCO);
  caja(5.2, 5.65, 0, 3.1, 0, 4.0, 'liso', CREMA);
  caja(9.35, X1, 0, 3.1, 0.12, 4.0, 'liso', BLANCO);
  caja(9.35, 9.6, 0, 3.1, 0, 0.12, 'liso', CREMA);
  caja(11.65, X1, 0, 3.1, 0, 0.12, 'liso', BLANCO);
  caja(0.55, 9.35, 0, 0.04, 0.05, 4.0, 'concreto', 0x6f7071);

  const garajes = [[0.55, 5.2], [5.65, 9.35]];
  for (const [a, b] of garajes) {
    // cream lintel / rolled shutter
    caja(a, b, 2.35, 3.1, 0.06, 0.4, 'liso', CREMA);
    for (let k = 1; k < 5; k++) pano('frente', a, b, 2.35 + k * 0.15, 2.365 + k * 0.15, 0.05, 'liso', CREMA2);
    caja(a, b, 2.27, 2.35, 0.03, 0.4, 'metal', 0x9c9a90);
    caja(a, a + 0.1, 0, 2.3, 0.03, 0.2, 'metal', CREMA);
    caja(b - 0.1, b, 0, 2.3, 0.03, 0.2, 'metal', CREMA);
    // interior back wall
    pano('frente', a, b, 0.04, 3.1, 3.98, 'liso', 0x4a4c4d);
    pano('frente', a, b, 1.25, 2.0, 3.96, 'liso', 0x9a9b98);
    pano('frente', a, b, 1.1, 1.25, 3.95, 'liso', 0xc79a2a);
    pano('frente', a, b, 0.95, 1.1, 3.95, 'liso', 0x1c1c1c);
    // small plaque
    const c = (a + b) / 2;
    caja(c - 0.42, c + 0.42, 2.48, 3.02, 0.0, 0.06, 'liso', 0x4b4745);
    pano('frente', c - 0.3, c + 0.3, 2.68, 2.84, -0.01, 'liso', 0x8f8a86);
  }
  // guard stripes on inner walls
  for (const [cara, p] of [['izq', 5.19], ['der', 5.66], ['izq', 9.34], ['der', 0.56]]) {
    pano(cara, 0.45, 3.95, 1.1, 1.25, p, 'liso', 0xd2a22c);
    pano(cara, 0.45, 3.95, 0.95, 1.1, p, 'liso', 0x1c1c1c);
  }
  // closed cream shutter, right bay
  pano('frente', 9.6, 11.65, 0.05, 2.95, 0.1, 'liso', CREMA);
  for (let k = 1; k < 15; k++) pano('frente', 9.6, 11.65, k * 0.19, k * 0.19 + 0.015, 0.09, 'liso', CREMA2);

  // ---------- Front block: upper floors ----------
  caja(X0, X1, 3.1, 8.5, 0.18, ZB, 'liso', BLANCO);
  caja(X0, 0.4, 3.1, 7.5, 0, 0.18, 'liso', BLANCO);
  caja(11.7, X1, 3.1, 7.5, 0, 0.18, 'liso', BLANCO);

  // second floor strip above the canopy
  caja(0.4, 11.7, 3.1, 4.72, 0.02, 0.18, 'liso', BLANCO);
  const tramos = [[0.4, 4.05], [4.25, 7.9], [8.1, 11.7]];
  for (const [a, b] of tramos)
    ventana('frente', a, b, 4.74, 5.28, 0.18, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 4, ny: 1});

  // spandrel of large grey panels
  caja(0.36, 11.74, 5.28, 6.3, -0.04, 0.18, 'liso', PANEL);
  for (const x of [2.35, 4.5, 6.65, 8.8, 10.7])
    pano('frente', x - 0.015, x + 0.015, 5.28, 6.3, -0.05, 'liso', JUNTA);
  pano('frente', 0.36, 11.74, 6.25, 6.3, -0.05, 'liso', 0xdadcdc);

  // third floor windows: narrow - wide - wide - narrow
  for (const [a, b] of tramos) {
    const n = 0.42, m = (a + b) / 2;
    const cortes = [a, a + n, m, b - n, b];
    for (let i = 0; i < 4; i++) {
      ventana('frente', cortes[i], cortes[i + 1], 6.32, 7.48, 0.18, {vidrio: VID, marco: MARCO, grosor: 0.045});
      // vertical blinds
      const w = cortes[i + 1] - cortes[i], q = i === 1 || i === 2 ? 8 : 0;
      for (let k = 1; k < q; k++) {
        const x = cortes[i] + w * k / q;
        pano('frente', x - 0.012, x + 0.012, 6.38, 7.42, 0.15, 'liso', 0x6d7072);
      }
    }
  }
  caja(4.05, 4.25, 6.3, 7.5, 0.02, 0.18, 'liso', BLANCO);
  caja(7.9, 8.1, 6.3, 7.5, 0.02, 0.18, 'liso', BLANCO);

  // ---------- Projecting panelled canopy ----------
  caja(0, 12, 3.1, 4.8, -1.25, 0.03, 'liso', PANEL);
  pano('frente', 0, 12, 3.74, 3.77, -1.26, 'liso', JUNTA);
  pano('frente', 0, 12, 3.1, 3.14, -1.26, 'liso', 0x8f9392);
  for (const x of [3.0, 6.0, 8.8, 10.9])
    pano('frente', x - 0.015, x + 0.015, 3.1, 4.8, -1.26, 'liso', JUNTA);
  techo(0.1, 11.9, -1.15, 0, 4.81, 'concreto', 0x9b9d9c);

  // ---------- Ribbed metal crown ----------
  caja(0.03, 11.97, 7.5, 9.0, -0.1, 0.18, 'metal', CHAPA);
  caja(0.03, 0.2, 7.5, 9.0, 0.18, ZB, 'metal', CHAPA);
  caja(11.8, 11.97, 7.5, 9.0, 0.18, ZB, 'metal', CHAPA);
  caja(0.03, 11.97, 7.5, 9.0, ZB, ZB + 0.15, 'metal', CHAPA);
  for (let i = 0; i <= 48; i++) {
    const x = 0.03 + i * (11.9 / 48);
    caja(x, x + 0.04, 7.5, 8.98, -0.13, -0.1, 'metal', CHAPA2);
  }
  for (let i = 0; i <= 30; i++) {
    const z = -0.1 + i * (7.7 / 30);
    caja(0, 0.03, 7.5, 8.98, z, z + 0.04, 'metal', CHAPA2);
    caja(11.97, 12, 7.5, 8.98, z, z + 0.04, 'metal', CHAPA2);
  }
  techo(0.2, 11.8, 0.18, ZB, 8.52, 'concreto', 0x8c8c88);
  caja(7.8, 9.6, 8.5, 8.85, 4.2, 5.8, 'concreto', 0xa7a7a2);

  // ---------- Left side of the front block ----------
  ventana('izq', 2.1, 4.9, 6.15, 7.4, X0, {vidrio: VID, marco: MOSC, nx: 3, ny: 1});
  ventana('izq', 1.9, 4.7, 3.85, 5.2, X0, {vidrio: VID, marco: MOSC, nx: 3, ny: 1});
  ventana('izq', 6.2, 6.85, 4.25, 4.8, X0, {vidrio: VID, marco: MOSC, grosor: 0.05});
  caja(0.05, X0, 0, 2.2, 1.15, 2.05, 'liso', 0xb9b9b5);
  caja(0.03, 0.05, 0.03, 2.14, 1.21, 1.99, 'liso', 0xdededa);
  caja(0.02, X0, 0, 3.1, 0.45, 0.52, 'metal', 0xc9c9c5);
  caja(0.01, X0, 0, 5.8, 7.42, 7.52, 'metal', 0xb4b5b2);
  pano('izq', 0, ZB, 0, 0.22, 0.07, 'liso', 0xb5b4af);

  // ---------- Rear warehouse, white painted brick ----------
  const ZF = 32.1;
  caja(X0, X1, 0, 5.3, ZB, ZF, 'ladrillo', 0xe2e2de);
  const pasos = [[7.65, 10, 5.8], [10, 13.5, 6.4], [13.5, 20.5, 7.0], [20.5, 24.5, 6.4], [24.5, ZF, 5.8]];
  for (const [a, b, h] of pasos) {
    caja(X0, 0.3, 5.3, h, a, b, 'ladrillo', 0xe2e2de);
    caja(11.7, X1, 5.3, h, a, b, 'ladrillo', 0xe2e2de);
    caja(0.04, 0.34, h, h + 0.07, a, b, 'concreto', 0xc4c4bf);
    caja(11.66, 11.96, h, h + 0.07, a, b, 'concreto', 0xc4c4bf);
  }
  caja(0.3, 11.7, 5.3, 5.8, ZF - 0.22, ZF, 'ladrillo', 0xe2e2de);
  caja(0.3, 11.7, 5.8, 5.87, ZF - 0.25, ZF, 'concreto', 0xc4c4bf);

  // low gabled sheet roof behind the stepped parapets
  inclinado(0.3, 11.7, 5.31, 7.65, 6.6, 17, 'metal', 0x9a9d9c);
  inclinado(0.3, 11.7, 6.6, 17, 5.31, ZF - 0.22, 'metal', 0x9a9d9c);
  for (let i = 1; i < 16; i++) {
    const x = 0.3 + i * 11.4 / 16;
    inclinado(x - 0.03, x + 0.03, 5.33, 7.65, 6.62, 17, 'metal', 0x7f8382);
    inclinado(x - 0.03, x + 0.03, 6.62, 17, 5.33, ZF - 0.22, 'metal', 0x7f8382);
  }
  caja(0.3, 11.7, 6.5, 6.68, 16.85, 17.15, 'metal', 0x858988);

  // left wall: smooth plinth, grey painted stretch, plastered panel
  pano('izq', ZB, 10.4, 0, 2.7, 0.07, 'liso', 0xe4e4e0);
  pano('izq', 10.4, 27, 0, 2.0, 0.07, 'liso', GRIS);
  pano('izq', 10.4, 27, 2.0, 2.7, 0.07, 'liso', 0xe4e4e0);
  pano('izq', 27, ZF, 0, 2.7, 0.07, 'liso', 0xe4e4e0);
  caja(0.05, X0, 2.85, 5.15, 7.85, 9.75, 'liso', 0xbfc0bc);
  caja(0.03, 0.05, 2.92, 5.08, 7.92, 9.68, 'liso', 0xdedfdb);
  ventana('izq', 7.9, 8.8, 2.05, 2.5, X0, {vidrio: VID, marco: BLANCO, grosor: 0.05, nx: 2, ny: 1});
  ventana('izq', 11.6, 12.5, 2.1, 2.55, X0, {vidrio: VID, marco: BLANCO, grosor: 0.05, nx: 2, ny: 1});

  // ---------- Back ----------
  for (const x of [1.2, 4.6, 8.0])
    ventana('fondo', x, x + 2.4, 3.3, 4.4, ZF, {vidrio: VID, marco: MOSC, nx: 3, ny: 1});
  caja(4.9, 6.9, 0, 2.4, ZF, ZF + 0.05, 'metal', 0x9b9e9d);
  pano('fondo', X0, 4.9, 0, 0.3, ZF + 0.01, 'liso', 0xb5b4af);
  pano('fondo', 6.9, X1, 0, 0.3, ZF + 0.01, 'liso', 0xb5b4af);
  // windows of the front block looking over the warehouse roof
  for (const x of [1.5, 5.0, 8.5])
    ventana('fondo', x, x + 2.0, 6.3, 7.3, ZB, {vidrio: VID, marco: MOSC, nx: 2, ny: 1});
}
