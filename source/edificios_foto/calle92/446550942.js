export const medidas = { ancho: 18, fondo: 24.6, alto: 18.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xcaa97a, BANDA = 0xc6a676, CLARO = 0xd8c4a2, CREMA = 0xddd0b4;
  const PIEDRA = 0xab9470, PIEDRA2 = 0x967f5e, TECHO = 0x8f8578;
  const VID = 0x39444c, PERSIANA = 0xd3d6d2, CORTINA = 0x9a9484;
  const MARCO = 0xd9d6cc, OSCURO = 0x2b2826, MADERA = 0x6e3d26, VERDE = 0x55752f;
  const X0 = 2.6, X1 = 15.2, ZB = 23.8;

  // underside of projecting parts
  const sofito = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // ---------- main volumes ----------
  caja(X0, X1, 0, 5.0, 1.8, ZB, 'liso', CLARO);
  caja(X0, X1, 5.0, 14.6, 1.0, ZB, 'liso', CLARO);
  techo(X0, X1, 1.0, ZB, 14.62, 'concreto', TECHO);
  // rear left and rear right widenings
  caja(0.8, X0, 0, 14.6, 9, ZB, 'liso', CLARO);
  caja(X1, 16.5, 5.0, 14.6, 12, ZB, 'liso', CLARO);

  // ---------- semi-basement: stone and garage ----------
  caja(X0, 6.4, 0, 1.7, 1.0, 1.8, 'concreto', PIEDRA);
  caja(7.4, 8.3, 0, 1.7, 1.0, 1.8, 'concreto', PIEDRA);
  caja(11.5, X1, 0, 1.7, 1.0, 1.8, 'concreto', PIEDRA);
  pano('frente', 6.4, 7.4, 0, 1.7, 1.78, 'liso', OSCURO);
  pano('frente', 8.3, 11.5, 0, 1.7, 1.7, 'liso', MADERA);
  caja(8.3, 11.5, 0, 1.7, 1.72, 1.8, 'liso', MADERA);
  for (let i = 1; i < 6; i++) caja(8.3, 11.5, i * 0.28, i * 0.28 + 0.04, 1.66, 1.74, 'liso', 0x4c2817);
  sofito(6.4, 11.5, 1.0, 1.8, 1.7, 0x8f7753);
  // stone joints
  for (let j = 1; j < 4; j++) {
    const y = j * 0.42;
    pano('frente', X0, 6.4, y, y + 0.03, 0.99, 'liso', PIEDRA2);
    pano('frente', 7.4, 8.3, y, y + 0.03, 0.99, 'liso', PIEDRA2);
    pano('frente', 11.5, X1, y, y + 0.03, 0.99, 'liso', PIEDRA2);
  }

  // ---------- first floor (set back under the overhang) ----------
  caja(X0, X1, 1.7, 5.0, 1.0, 1.8, 'liso', BEIGE);
  ventana('frente', 4.0, 6.7, 3.0, 4.95, 1.0, {vidrio: CORTINA, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 8.2, 13.8, 3.0, 4.95, 1.0, {vidrio: CORTINA, marco: MARCO, nx: 4, ny: 1});
  // vertical blinds
  for (let x = 4.25; x < 6.6; x += 0.25) pano('frente', x, x + 0.07, 3.1, 4.85, 0.96, 'liso', 0xbdb6a2);
  for (let x = 8.45; x < 13.7; x += 0.25) pano('frente', x, x + 0.07, 3.1, 4.85, 0.96, 'liso', 0xbdb6a2);
  sofito(X0, X1, 0, 1.0, 5.0, 0xa98c62);

  // ---------- projecting horizontal bands ----------
  caja(X0, X1, 5.0, 6.2, 0, 1.0, 'liso', BANDA);
  caja(X0, X1, 8.0, 9.2, 0, 1.0, 'liso', BANDA);
  caja(X0, X1, 10.8, 12.0, 0, 1.0, 'liso', BANDA);
  caja(X0, X1, 13.7, 14.8, -0.15, 1.0, 'concreto', 0xbfa27a);
  sofito(X0, X1, -0.15, 1.0, 13.7, 0xa98c62);

  // piers between openings, per storey: [y0, y1, a, b, c, d]
  const pisos = [
    [6.2, 8.0, 4.0, 6.9, 8.2, 14.6],
    [9.2, 10.8, 3.9, 6.8, 8.1, 14.6],
    [12.0, 13.7, 2.95, 7.25, 7.6, 14.7]
  ];
  for (const [y0, y1, a, b, c, d] of pisos) {
    caja(X0, a, y0, y1, 0, 1.0, 'liso', BEIGE);
    caja(b, c, y0, y1, 0, 1.0, 'liso', BEIGE);
    caja(d, X1, y0, y1, 0, 1.0, 'liso', BEIGE);
    sofito(a, d, 0, 1.0, y1 - 0.01, 0xa98c62);
  }

  // second floor
  caja(4.0, 6.9, 6.2, 8.0, 0.35, 1.0, 'liso', BEIGE);
  ventana('frente', 4.0, 6.9, 6.2, 7.98, 0.35, {vidrio: VID, marco: MARCO, nx: 2});
  baranda('frente', 4.0, 6.9, 6.2, 0.15, {alto: 0.4, color: 0xe4e2da, cada: 0.7});
  caja(8.2, 14.6, 6.2, 8.0, 0.35, 1.0, 'liso', BEIGE);
  ventana('frente', 8.2, 10.9, 6.2, 7.98, 0.35, {vidrio: PERSIANA, marco: MARCO, nx: 2});
  ventana('frente', 10.9, 12.1, 6.2, 7.98, 0.35, {vidrio: 0x4a2a26, marco: MARCO});
  ventana('frente', 12.1, 14.6, 6.2, 7.98, 0.35, {vidrio: PERSIANA, marco: MARCO, nx: 2});

  // third floor: window and railed balcony
  caja(3.9, 6.8, 9.2, 10.8, 0.35, 1.0, 'liso', BEIGE);
  ventana('frente', 3.9, 6.8, 9.2, 10.78, 0.35, {vidrio: VID, marco: MARCO, nx: 2});
  baranda('frente', 3.9, 6.8, 9.2, 0.15, {alto: 0.4, color: 0xe4e2da, cada: 0.7});
  ventana('frente', 8.1, 14.6, 9.2, 10.78, 1.0, {vidrio: VID, marco: MARCO, nx: 4});
  baranda('frente', 8.1, 14.6, 9.2, 0.12, {alto: 0.9, color: 0xb9b0a0, cada: 0.14});

  // fourth floor: large window and flowered balcony
  caja(2.95, 7.25, 12.0, 13.7, 0.2, 1.0, 'liso', BEIGE);
  ventana('frente', 2.95, 7.25, 12.0, 13.68, 0.2, {vidrio: 0x46545f, marco: 0xe2e0d8, nx: 3});
  ventana('frente', 7.6, 14.7, 12.0, 13.68, 1.0, {vidrio: VID, marco: MARCO, nx: 4});
  caja(7.6, 14.7, 12.0, 12.2, 0.02, 0.4, 'liso', 0x3f5a2a);
  for (let i = 0; i < 35; i++) {
    const x = 7.62 + i * 0.2;
    const h = 0.14 + ((i * 7) % 5) * 0.045;
    const rojo = i % 4 !== 3;
    caja(x, x + 0.19, 11.92 - ((i * 3) % 4) * 0.04, 12.14 + h, -0.1 - ((i * 5) % 3) * 0.03, 0.25,
      'liso', rojo ? (i % 2 ? 0xa3232f : 0xb93a44) : 0x4c6b30);
  }

  // ---------- set-back penthouse ----------
  caja(X0, X1, 14.6, 17.2, 1.6, 20.5, 'liso', CREMA);
  techo(X0 + 0.2, X1 - 0.2, 1.8, 20.3, 17.22, 'concreto', TECHO);
  caja(X0, X1, 17.2, 17.35, 1.6, 1.8, 'liso', CREMA);
  caja(X0, X0 + 0.2, 17.2, 17.35, 1.8, 20.5, 'liso', CLARO);
  caja(X1 - 0.2, X1, 17.2, 17.35, 1.8, 20.5, 'liso', CLARO);
  caja(X0, X1, 17.2, 17.35, 20.3, 20.5, 'liso', CLARO);
  const atico = [[3.4, 6.6, 3], [7.5, 8.4, 1], [9.2, 13.3, 4]];
  for (const [a, b, n] of atico) {
    ventana('frente', a, b, 14.8, 16.3, 1.6, {vidrio: 0x5c6870, marco: MARCO, nx: n});
    baranda('frente', a, b, 14.8, 0.85, {alto: 0.85, color: 0xc9c6bd, cada: 0.16});
  }
  caja(6.6, 7.5, 14.7, 15.65, 0.75, 1.6, 'liso', CREMA);
  caja(8.4, 9.2, 14.7, 15.65, 0.75, 1.6, 'liso', CREMA);
  // tall end fins
  caja(X0, 3.15, 14.6, 18.0, 0.7, 2.6, 'concreto', 0xc4ab84);
  caja(14.65, X1, 14.6, 18.0, 1.2, 3.0, 'concreto', 0xc4ab84);
  // lift and stair housing
  caja(6.8, 10.6, 17.2, 18.35, 10, 14.5, 'concreto', 0xb8a284);
  techo(6.8, 10.6, 10, 14.5, 18.37, 'concreto', TECHO);
  // rear terrace railing
  baranda('fondo', X0, X1, 14.6, ZB - 0.1, {alto: 0.9, color: 0xb9b0a0, cada: 0.4});
  ventana('fondo', 4.5, 8.0, 14.8, 16.8, 20.5, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 9.8, 13.3, 14.8, 16.8, 20.5, {vidrio: VID, marco: MARCO, nx: 3});

  // ---------- entrance wing (right, recessed) ----------
  caja(X1, 18, 0, 6.2, 6.6, ZB, 'liso', BEIGE);
  caja(17.65, 18, 0, 5.0, 3.55, 6.6, 'liso', BEIGE);
  caja(X1, 18, 5.0, 6.2, 3.55, 6.6, 'liso', BANDA);
  sofito(X1, 18, 3.55, 6.6, 4.99, 0xa98c62);
  techo(X1, 18, 3.55, ZB, 6.22, 'concreto', TECHO);
  aviso('frente', 15.5, 17.7, 5.35, 5.85, 3.52, 'TRIPOLI 1', {fondo: BANDA, tinta: 0x4a3a28});
  // steps climbing inside the porch
  for (let i = 0; i < 7; i++) {
    caja(X1, 17.65, 0, (i + 1) * 0.22, 3.55 + i * 0.27, 6.6, 'concreto', i % 2 ? 0x9a7a62 : 0xa38268);
  }
  ventana('frente', 15.4, 17.45, 1.54, 4.3, 6.6, {vidrio: 0x24282b, marco: 0x3a2c22, nx: 3, ny: 1});
  baranda('frente', 15.4, 17.45, 1.54, 6.45, {alto: 2.4, color: 0x2e2824, cada: 0.2});

  // stone planters in front of the right end
  caja(11.9, 15.2, 0, 0.95, -1.0, 1.0, 'concreto', PIEDRA);
  caja(12.0, 15.1, 0.95, 1.2, -0.9, 0.95, 'liso', VERDE);
  caja(13.3, 15.2, 0, 1.6, 0.0, 1.0, 'concreto', PIEDRA);
  caja(13.4, 15.1, 1.6, 1.85, 0.1, 0.95, 'liso', 0x8f9c3a);
  // low planter to the left of the garage
  caja(2.7, 6.2, 0, 0.85, 0.1, 1.0, 'concreto', PIEDRA);
  caja(2.8, 6.1, 0.85, 1.12, 0.2, 0.95, 'liso', 0x8f9c3a);

  // ---------- left yard with railing ----------
  caja(0, X0, 0, 1.2, 1.3, 9, 'concreto', PIEDRA);
  techo(0.05, X0, 1.9, 9, 1.22, 'concreto', 0x8a8173);
  caja(0.05, X0, 1.2, 1.45, 1.35, 1.75, 'liso', VERDE);
  baranda('frente', 0.05, X0, 1.2, 1.85, {alto: 2.2, color: 0xd6d4ca, cada: 0.16});
  caja(0, 0.2, 1.2, 3.5, 1.75, 2.0, 'liso', BEIGE);

  // ---------- left side ----------
  const niveles = [[3.1, 4.7], [6.3, 7.9], [9.3, 10.8], [12.1, 13.6]];
  for (const [y0, y1] of niveles) {
    ventana('izq', 6.4, 8.2, y0, y1, X0, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 1.05, 2.4, y0, y1, 9, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 11, 12.8, y0, y1, 0.8, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 15.5, 16.7, y0 + 0.4, y1, 0.8, {vidrio: VID, marco: MARCO});
    ventana('izq', 19.5, 21.3, y0, y1, 0.8, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- right side ----------
  for (let k = 1; k < 4; k++) {
    const y0 = niveles[k][0] + (k === 1 ? 0.2 : 0), y1 = niveles[k][1];
    ventana('der', 5.2, 6.3, y0, y1, X1, {vidrio: VID, marco: MARCO});
    ventana('der', 8.6, 10.4, y0, y1, X1, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('der', 14, 15.8, y0, y1, 16.5, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('der', 19, 20.8, y0, y1, 16.5, {vidrio: VID, marco: MARCO, nx: 2});
  }
  ventana('der', 6, 7.5, 15.2, 16.5, X1, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('izq', 6, 7.5, 15.2, 16.5, X0, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- back ----------
  for (const [y0, y1] of niveles) {
    ventana('fondo', 1.6, 4.0, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 5.4, 8.2, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('fondo', 9.6, 12.4, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('fondo', 13.6, 15.8, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  }
  for (const y of [5.1, 8.3, 11.2]) {
    caja(0.8, 16.5, y, y + 0.2, ZB, ZB + 0.08, 'liso', BANDA);
  }
}
