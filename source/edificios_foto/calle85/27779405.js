export const medidas = { ancho: 13.6, fondo: 21.5, alto: 14.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xb9a88a, PIEDRA2 = 0xb3a284, CLARO = 0xc3bbab, BLANCO = 0xdeddd8;
  const NEGRO = 0x43454b, VID = 0x5d6a72, MARCO = 0xe2e2de, GRIS = 0x6f7276, OSC = 0x2b2c2f;
  const X0 = 0.45, XM = 8.0, X1 = 13.45, Z0 = 0.35, ZR = 0.75, ZB = 18.5;

  // ---------- Volumes ----------
  caja(0.6, XM, 0, 3.0, 0.65, ZB, 'liso', CLARO);                 // ground floor, left wing
  caja(X0, XM, 3.0, 11.4, ZR, ZB, 'concreto', PIEDRA);            // upper floors, left wing
  caja(X0, XM, 9.0, 10.8, Z0, ZR, 'liso', CLARO);                 // fourth floor front
  caja(XM, X1, 0, 11.4, Z0, ZB, 'concreto', PIEDRA);              // stone wing, right
  caja(1.2, 13.4, 0, 3.4, ZB, 21.15, 'liso', 0xd2cec4);           // low rear volume
  techo(1.2, 13.4, ZB, 21.15, 3.42, 'concreto', 0x8b8983);

  // Front bands and piers around the recessed windows
  caja(X0, XM, 3.0, 4.1, Z0, ZR, 'concreto', CLARO);
  caja(X0, XM, 5.8, 6.9, Z0, ZR, 'concreto', CLARO);
  caja(X0, XM, 8.4, 9.0, Z0, ZR, 'concreto', CLARO);
  for (const [y0, y1] of [[4.1, 5.8], [6.9, 8.4]]) {
    caja(X0, 0.95, y0, y1, Z0, ZR, 'concreto', PIEDRA);
    caja(4.35, 5.05, y0, y1, Z0, ZR, 'concreto', CLARO);
    caja(7.7, XM, y0, y1, Z0, ZR, 'concreto', PIEDRA);
    ventana('frente', 0.95, 4.35, y0, y1, ZR, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
    ventana('frente', 5.05, 7.7, y0, y1, ZR, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }
  baranda('frente', 0.95, 4.35, 6.9, 0.45, {alto: 0.55, color: 0xa9abac, cada: 0.3});
  baranda('frente', 5.05, 7.7, 6.9, 0.45, {alto: 0.55, color: 0xa9abac, cada: 0.3});

  // White projecting sill slab under the fourth floor
  caja(0.2, 8.05, 8.8, 9.05, -0.05, Z0 + 0.05, 'liso', BLANCO);
  caja(0.28, X0 + 0.05, 8.85, 9.02, Z0, ZB, 'liso', BLANCO);

  // Fourth floor ribbon, front
  for (let i = 0; i < 3; i++) {
    const a = 0.55 + i * 2.48;
    ventana('frente', a, a + 2.36, 9.1, 10.65, Z0, {vidrio: 0x74818a, marco: MARCO, nx: 3, ny: 1});
  }
  aviso('frente', 0.62, 2.8, 9.4, 10.6, Z0 - 0.09, '127.5 MTS 2', {fondo: 0xe99a35, tinta: 0x3a2415});

  // Dark fascia and parapet
  caja(0.15, 8.05, 10.7, 11.9, -0.15, 0.8, 'liso', NEGRO);
  caja(0.15, 0.75, 10.7, 11.9, 0.8, 18.55, 'liso', NEGRO);
  caja(0.75, 8.05, 11.3, 11.9, 18.25, 18.55, 'liso', NEGRO);
  caja(7.85, 8.05, 11.3, 11.9, 0.8, 18.25, 'liso', NEGRO);
  techo(0.75, 7.85, 0.8, 18.25, 11.43, 'concreto', 0x77756f);

  // Right wing parapet and roof
  caja(8.05, X1, 11.35, 11.75, Z0, 0.6, 'concreto', PIEDRA2);
  caja(13.2, X1, 11.35, 11.75, 0.6, ZB, 'concreto', PIEDRA2);
  caja(8.05, 13.2, 11.35, 11.75, 18.25, ZB, 'concreto', PIEDRA2);
  caja(8.05, X1 + 0.05, 11.75, 11.85, Z0 - 0.07, 0.65, 'concreto', 0x8f8470);
  techo(8.05, 13.2, 0.6, 18.25, 11.43, 'concreto', 0x807d76);

  // Roof hut and black water tank
  caja(9.9, 12.5, 11.4, 13.2, 9, 12, 'liso', 0xd6d5d0);
  caja(9.8, 12.6, 13.1, 13.25, 8.9, 12.1, 'concreto', 0x8c8a84);
  ventana('frente', 10.6, 11.6, 12.1, 12.8, 9, {vidrio: VID, marco: MARCO, nx: 2});
  const cx = 11.2, cz = 10.5, n = 10;
  for (let i = 0; i < n; i++) {
    const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
    const p = (t, r, y) => [cx + Math.cos(t) * r, y, cz + Math.sin(t) * r];
    cuad(p(a, 0.75, 13.22), p(b, 0.75, 13.22), p(b, 0.8, 14.2), p(a, 0.8, 14.2), 'liso', 0x232426);
    cuad(p(a, 0.8, 14.2), p(b, 0.8, 14.2), p(b, 0.25, 14.48), p(a, 0.25, 14.48), 'liso', 0x2c2d30);
  }
  techo(cx - 0.22, cx + 0.22, cz - 0.22, cz + 0.22, 14.47, 'liso', 0x2c2d30);

  // ---------- Right wing: stacked windows ----------
  for (const [y0, y1] of [[4.6, 5.8], [7.4, 8.65], [9.95, 11.15]]) {
    ventana('frente', 9.9, 12.2, y0, y1, Z0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.09});
    caja(9.95, 12.15, y1 - 0.4, y1 - 0.34, Z0 - 0.05, Z0 + 0.02, 'metal', MARCO);
    caja(9.8, 12.3, y0 - 0.1, y0, Z0 - 0.12, Z0 + 0.02, 'concreto', 0xa39679);
  }

  // ---------- Stone cladding tones ----------
  const tonos = [0xb9a582, 0xc1b091, 0xb09d7b, 0xbcab8c, 0xc5b495];
  rejilla(0.45, 3.95, 3.1, 8.8, 4, 9, (a0, a1, y0, y1, i, j) => {
    pano('izq', a0, a1, y0, y1, X0 - 0.02, 'concreto', tonos[(i * 3 + j * 2 + i * j) % 5]);
  }, {margenX: 0.01, margenY: 0.01});
  rejilla(8.1, 9.75, 3.2, 11.3, 2, 12, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, Z0 - 0.02, 'concreto', tonos[(i * 2 + j * 3 + i * j) % 5]);
  }, {margenX: 0.01, margenY: 0.01});

  // ---------- Left side facade ----------
  const L = {vidrio: VID, marco: MARCO};
  ventana('izq', 4.1, 9.5, 4.1, 6.0, X0, {...L, nx: 8, ny: 2, grosor: 0.09});
  ventana('izq', 4.1, 9.5, 7.0, 8.55, X0, {...L, nx: 7, ny: 2, grosor: 0.09});
  ventana('izq', 10.1, 12.0, 3.9, 8.55, X0, {...L, nx: 3, ny: 8, grosor: 0.09});
  for (const [y0, y1] of [[4.1, 5.7], [7.0, 8.5]]) {
    ventana('izq', 12.7, 15.0, y0, y1, X0, {...L, nx: 3, ny: 2});
    ventana('izq', 16.2, 17.8, y0, y1, X0, {...L, nx: 2, ny: 2});
    caja(X0 - 0.1, X0 + 0.02, y0 - 0.1, y0, 12.6, 15.1, 'concreto', 0xa39679);
    caja(X0 - 0.1, X0 + 0.02, y0 - 0.1, y0, 16.1, 17.9, 'concreto', 0xa39679);
    caja(X0 - 0.1, X0 + 0.02, y0 - 0.1, y0, 4.0, 9.6, 'concreto', 0xa39679);
  }
  // Fourth floor ribbon, side
  for (const [a, b, k] of [[0.5, 5.4, 6], [5.7, 10.6, 6], [10.9, 14.5, 5], [14.8, 18.3, 4]]) {
    ventana('izq', a, b, 9.1, 10.65, X0, {vidrio: 0x74818a, marco: MARCO, nx: k, ny: 2});
  }
  for (const z of [5.55, 10.75, 14.65]) caja(X0 - 0.08, X0 + 0.02, 9.0, 10.7, z - 0.13, z + 0.13, 'liso', BLANCO);
  aviso('izq', 0.6, 2.9, 9.4, 10.6, X0 - 0.09, '127.5 MTS 2', {fondo: 0xe99a35, tinta: 0x3a2415});
  caja(X0 - 0.08, X0 + 0.02, 6.35, 6.8, 6.1, 8.1, 'liso', 0x26396f);
  aviso('izq', 6.1, 8.1, 6.35, 6.8, X0 - 0.1, "Power's", {fondo: 0x26396f, tinta: 0xffffff});

  // ---------- Ground floor ----------
  const reja = (cara, a0, a1, y0, y1, p) => {
    pano(cara, a0, a1, y0, y1, p - 0.02, 'metal', 0x54575b);
    const k = Math.round((a1 - a0) / 0.16);
    for (let i = 0; i < k; i++) {
      const a = a0 + (i + 0.3) * (a1 - a0) / k;
      pano(cara, a, a + 0.05, y0, y1, p - 0.045, 'metal', 0x8d9093);
    }
    for (let j = 1; j < 5; j++) {
      const y = y0 + j * (y1 - y0) / 5;
      pano(cara, a0, a1, y, y + 0.035, p - 0.05, 'metal', 0x7b7e81);
    }
  };
  // Front, left wing: white posts, grilles, central entrance
  for (const [a, b] of [[0.6, 0.85], [3.0, 3.25], [5.5, 5.75], [7.8, 8.0]])
    caja(a, b, 0, 3.0, 0.45, 0.67, 'liso', BLANCO);
  caja(0.6, 8.0, 2.72, 3.0, 0.45, 0.67, 'liso', BLANCO);
  caja(0.85, 3.0, 0, 0.18, 0.5, 0.67, 'concreto', 0x9a968d);
  caja(5.75, 7.8, 0, 0.18, 0.5, 0.67, 'concreto', 0x9a968d);
  reja('frente', 0.85, 3.0, 0.18, 2.72, 0.65);
  reja('frente', 5.75, 7.8, 0.18, 2.72, 0.65);
  pano('frente', 3.25, 5.5, 0, 2.72, 0.63, 'liso', OSC);
  ventana('frente', 3.3, 4.05, 0.1, 2.1, 0.63, {vidrio: 0x39424a, marco: 0xc9cac8, nx: 1});
  ventana('frente', 4.1, 5.45, 0.05, 2.1, 0.63, {vidrio: 0x39424a, marco: 0xc9cac8, nx: 2});
  caja(3.2, 5.55, 2.15, 2.95, 0.28, 0.66, 'liso', 0x1c1b1c);
  aviso('frente', 3.2, 5.55, 2.15, 2.95, 0.26, 'Mr. Pollo', {fondo: 0x1c1b1c, tinta: 0xe9dfb8});
  caja(1.3, 4.1, 5.95, 6.65, 0.27, Z0 + 0.02, 'liso', 0x55a5cf);
  aviso('frente', 1.3, 4.1, 5.95, 6.65, 0.25, 'Pequeñín', {fondo: 0x55a5cf, tinta: 0xf4f8fa});

  // Front, right wing: roller shutter and narrow door
  caja(8.0, X1, 2.75, 3.05, Z0 - 0.1, Z0 + 0.02, 'concreto', CLARO);
  pano('frente', 8.45, 12.3, 0.05, 2.6, Z0 - 0.02, 'metal', 0x858a8d);
  for (let j = 0; j < 17; j++)
    pano('frente', 8.45, 12.3, 0.1 + j * 0.147, 0.15 + j * 0.147, Z0 - 0.04, 'metal', 0x5f6467);
  for (const x of [8.35, 10.35, 12.25]) caja(x, x + 0.1, 0, 2.7, Z0 - 0.08, Z0 + 0.02, 'metal', 0xb5b7b7);
  pano('frente', 12.5, 13.25, 0, 2.6, Z0 - 0.02, 'liso', OSC);
  ventana('frente', 12.5, 13.25, 0.05, 2.5, Z0 - 0.02, {vidrio: 0x353d43, marco: GRIS, ny: 2});

  // Left side ground floor
  for (const z of [0.66, 2.65, 4.75]) caja(0.45, 0.62, 0, 3.0, z, z + 0.2, 'liso', BLANCO);
  caja(0.45, 0.62, 2.72, 3.0, 0.66, 4.95, 'liso', BLANCO);
  reja('izq', 0.86, 2.65, 0.1, 2.72, 0.6);
  reja('izq', 2.85, 4.75, 0.1, 2.72, 0.6);
  pano('izq', 5.3, 7.3, 0, 2.5, 0.58, 'liso', 0x3a2c2a);
  for (let i = 1; i < 4; i++) pano('izq', 5.28 + i * 0.5, 5.32 + i * 0.5, 0, 2.5, 0.56, 'metal', 0x6a5650);
  ventana('izq', 8.4, 11.2, 1.8, 2.6, 0.6, {vidrio: 0x4a545b, marco: MARCO, nx: 5, ny: 2});
  caja(0.52, 0.62, 0, 0.5, 7.4, 13.2, 'concreto', 0x8f897d);
  ventana('izq', 13.4, 14.8, 0.9, 2.5, 0.6, {vidrio: VID, marco: MARCO, nx: 3});
  pano('izq', 15.3, 16.7, 0, 2.4, 0.58, 'liso', OSC);
  ventana('izq', 15.3, 16.7, 0.05, 2.4, 0.58, {vidrio: 0x39424a, marco: GRIS, nx: 2});
  caja(0.13, 0.65, 2.75, 2.95, 13.0, 17.6, 'liso', 0x2f4a3d); // dark green canopy

  // ---------- Back facade ----------
  for (const [y0, y1] of [[4.3, 5.7], [7.0, 8.4], [9.4, 10.6]]) {
    for (const [a, b] of [[1.4, 3.6], [4.8, 7.0], [9.0, 10.6], [11.4, 13.0]])
      ventana('fondo', a, b, y0, y1, ZB, {...L, nx: 3, ny: 1});
  }
  ventana('fondo', 2.2, 4.6, 1.1, 2.5, 21.15, {...L, nx: 3});
  ventana('fondo', 9.2, 11.6, 1.1, 2.5, 21.15, {...L, nx: 3});
  pano('fondo', 6.2, 7.2, 0, 2.3, 21.17, 'metal', GRIS);

  // ---------- Right party wall: slab lines ----------
  for (const y of [3.1, 6.1, 8.9])
    pano('der', Z0, ZB, y, y + 0.18, X1 + 0.02, 'concreto', 0xa09684);
}
