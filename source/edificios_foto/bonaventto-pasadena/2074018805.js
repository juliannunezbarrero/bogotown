export const medidas = { ancho: 12.5, fondo: 20, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8c5c4a, BR2 = 0x7a4d3e, BLANCO = 0xd0cbc0, FASCIA = 0xb4b1a5;
  const TEJA = 0x4b4541, MADERA = 0x3b302a, PUERTA = 0xd9d6cc, BEIGE = 0xc8bfa9;
  const VID = 0x4a555a, MARCO = 0xb9b5a8;
  const XR = 5.6;
  const h = x => 6.35 - 0.34 * Math.abs(x - XR);

  // ---------- Massing ----------
  // main body, two storeys
  caja(2.8, 8.5, 0, 5.34, 3.9, 14.6, 'ladrillo', BR);
  // left wing, under the long roof slope
  caja(0.05, 2.8, 0, 4.4, 3.95, 14.55, 'ladrillo', BR);
  // back body
  caja(4.5, 9.0, 0, 5.15, 14.5, 19.9, 'ladrillo', BR);
  // front upper volume, flying over the carport
  caja(2.8, 8.3, 2.5, 5.38, 0.25, 3.95, 'ladrillo', BR);
  // garage wing, one storey
  caja(8.45, 12.3, 0, 2.95, 3.75, 9.7, 'ladrillo', BR);

  // ---------- Walls up to the slope of the roof ----------
  const hastial = (xa, xb, yb, z) => {
    cuad([xa, yb, z], [XR, yb, z], [XR, h(XR) + 0.05, z], [xa, h(xa) + 0.05, z], 'ladrillo', BR);
    cuad([XR, yb, z], [xb, yb, z], [xb, h(xb) + 0.05, z], [XR, h(XR) + 0.05, z], 'ladrillo', BR);
  };
  hastial(2.8, 8.3, 5.36, 0.25);
  hastial(4.5, 9.0, 5.13, 19.9);
  cuad([0.05, 4.38, 3.95], [2.8, 4.38, 3.95], [2.8, h(2.8) + 0.05, 3.95], [0.05, h(0.05) + 0.05, 3.95], 'ladrillo', BR);
  cuad([0.05, 4.38, 14.55], [4.5, 4.38, 14.55], [4.5, h(4.5) + 0.05, 14.55], [0.05, h(0.05) + 0.05, 14.55], 'ladrillo', BR);
  pano('izq', 14.5, 19.9, 5.1, h(4.5) + 0.05, 4.5, 'ladrillo', BR);

  // ---------- Roof ----------
  const faldon = (xa, xb, z0, z1, bajo, alto, mat, col, canto) => {
    const a0 = h(xa) + bajo, a1 = h(xa) + alto, b0 = h(xb) + bajo, b1 = h(xb) + alto;
    cuad([xa, a1, z0], [xb, b1, z0], [xb, b1, z1], [xa, a1, z1], mat, col);
    cuad([xa, a0, z0], [xb, b0, z0], [xb, b0, z1], [xa, a0, z1], 'liso', canto);
    cuad([xa, a0, z0], [xb, b0, z0], [xb, b1, z0], [xa, a1, z0], 'liso', canto);
    cuad([xa, a0, z1], [xb, b0, z1], [xb, b1, z1], [xa, a1, z1], 'liso', canto);
    cuad([xa, a0, z0], [xa, a0, z1], [xa, a1, z1], [xa, a1, z0], 'liso', canto);
    cuad([xb, b0, z0], [xb, b0, z1], [xb, b1, z1], [xb, b1, z0], 'liso', canto);
  };
  // front gable part
  faldon(2.4, XR, -0.2, 3.7, 0.03, 0.18, 'concreto', TEJA, MADERA);
  faldon(XR, 8.8, -0.2, 14.5, 0.03, 0.18, 'concreto', TEJA, MADERA);
  // left slope running down over the wing
  faldon(0.0, XR, 3.7, 14.8, 0.03, 0.18, 'concreto', TEJA, MADERA);
  // back body
  faldon(4.2, XR, 14.8, 20, 0.03, 0.18, 'concreto', TEJA, MADERA);
  faldon(XR, 9.35, 14.5, 20, 0.03, 0.18, 'concreto', TEJA, MADERA);
  // ridge cap
  caja(XR - 0.12, XR + 0.12, 6.45, 6.58, -0.2, 20, 'concreto', 0x5a524c);
  // thick pale concrete fascia on the street gable
  faldon(2.3, XR, -0.5, -0.15, -0.12, 0.26, 'concreto', FASCIA, FASCIA);
  faldon(XR, 8.9, -0.5, -0.15, -0.12, 0.26, 'concreto', FASCIA, FASCIA);
  // pale soffit between fascia and wall
  cuad([2.4, h(2.4) + 0.01, -0.2], [XR, h(XR) + 0.01, -0.2], [XR, h(XR) + 0.01, 0.27], [2.4, h(2.4) + 0.01, 0.27], 'liso', BLANCO);
  cuad([XR, h(XR) + 0.01, -0.2], [8.8, h(8.8) + 0.01, -0.2], [8.8, h(8.8) + 0.01, 0.27], [XR, h(XR) + 0.01, 0.27], 'liso', BLANCO);
  // exposed rafters along the right eave
  for (let i = 0; i < 24; i++) {
    const z = 0.5 + i * 0.58;
    caja(8.25, 8.74, 5.2, 5.33, z, z + 0.09, 'liso', MADERA);
  }

  // brick chimney
  caja(1.3, 2.1, 4.3, 6.8, 7.0, 7.7, 'ladrillo', BR2);
  caja(1.2, 2.2, 6.8, 7.0, 6.9, 7.8, 'ladrillo', BR);

  // ---------- White slab band ----------
  caja(2.74, 8.36, 2.42, 2.8, 0.19, 3.92, 'concreto', BLANCO);

  // ---------- Carport on the ground floor ----------
  caja(7.5, 8.3, 0, 2.45, 0.25, 1.15, 'ladrillo', BR);
  caja(7.47, 8.33, 0, 0.3, 0.22, 1.18, 'ladrillo', BR2);
  caja(2.8, 3.05, 0, 2.45, 0.3, 3.92, 'ladrillo', BR);
  baranda('frente', 3.05, 4.5, 0, 0.6, { alto: 0.8, color: 0x55585a, cada: 0.16 });

  // ribbed doors facing the street
  const porton = (a0, a1, y1, p, col, hojas) => {
    caja(a0, a1, 0, y1, p - 0.05, p + 0.05, 'metal', col);
    caja(a0 - 0.07, a0, 0, y1 + 0.07, p - 0.09, p + 0.05, 'metal', 0xc4c0b4);
    caja(a1, a1 + 0.07, 0, y1 + 0.07, p - 0.09, p + 0.05, 'metal', 0xc4c0b4);
    caja(a0, a1, y1, y1 + 0.07, p - 0.09, p + 0.05, 'metal', 0xc4c0b4);
    const n = Math.round((a1 - a0) / 0.17);
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.02, x + 0.02, 0.06, y1 - 0.04, p - 0.075, p - 0.04, 'metal', col);
    }
    for (let j = 1; j < hojas; j++) {
      const x = a0 + (a1 - a0) * j / hojas;
      pano('frente', x - 0.015, x + 0.015, 0.03, y1, p - 0.08, 'liso', 0x77736a);
    }
  };
  porton(5.75, 8.15, 2.25, 3.9, BEIGE, 2);
  porton(8.95, 11.95, 2.25, 3.75, PUERTA, 4);
  // horizontal rails of the white garage door
  caja(8.95, 11.95, 1.95, 2.03, 3.66, 3.72, 'metal', PUERTA);
  caja(8.95, 11.95, 0.15, 0.23, 3.66, 3.72, 'metal', PUERTA);

  // entrance door, glazed with a pale metal frame
  ventana('frente', 4.1, 5.15, 0.05, 2.25, 3.9, { vidrio: 0x8b8675, marco: 0xcfc9b8, grosor: 0.1, nx: 2, ny: 1 });
  caja(4.0, 5.25, 0, 0.06, 3.5, 3.92, 'concreto', 0x9a958a);
  caja(5.38, 5.52, 0.35, 0.55, 3.85, 3.92, 'metal', BLANCO);

  // ---------- Garage wing top ----------
  caja(8.45, 12.36, 2.95, 3.1, 3.68, 3.95, 'ladrillo', BR2);
  caja(12.08, 12.36, 2.95, 3.1, 3.95, 9.72, 'ladrillo', BR2);
  caja(8.45, 12.08, 2.95, 3.1, 9.47, 9.72, 'ladrillo', BR2);
  techo(8.5, 12.08, 3.95, 9.47, 2.97, 'concreto', 0x8b877d);

  // ---------- Windows ----------
  const vent = (cara, a0, a1, y0, y1, p, nx, ny) => {
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VID, marco: MARCO, nx: nx, ny: ny });
    const s0 = a0 - 0.08, s1 = a1 + 0.08;
    if (cara === 'frente') caja(s0, s1, y0 - 0.1, y0, p - 0.13, p + 0.03, 'concreto', BLANCO);
    if (cara === 'fondo') caja(s0, s1, y0 - 0.1, y0, p - 0.03, p + 0.1, 'concreto', BLANCO);
    if (cara === 'der') caja(p - 0.03, p + 0.13, y0 - 0.1, y0, s0, s1, 'concreto', BLANCO);
    if (cara === 'izq') caja(p - 0.05, p + 0.03, y0 - 0.1, y0, s0, s1, 'concreto', BLANCO);
  };
  // street gable: narrow vertical slots
  vent('frente', 6.35, 6.9, 3.4, 4.9, 0.25, 1, 1);
  vent('frente', 4.1, 4.65, 3.4, 4.9, 0.25, 1, 1);
  // left wing towards the street
  vent('frente', 0.6, 2.3, 0.6, 2.2, 3.95, 3, 1);
  vent('frente', 1.0, 2.1, 3.0, 4.05, 3.95, 2, 1);
  // right side, upper floor
  vent('der', 2.9, 3.4, 3.7, 4.85, 8.3, 1, 1);
  vent('der', 5.0, 5.6, 3.7, 4.85, 8.5, 1, 1);
  vent('der', 7.5, 8.4, 3.6, 4.85, 8.5, 2, 1);
  vent('der', 9.6, 10.5, 3.6, 4.85, 8.5, 2, 1);
  vent('der', 12.0, 13.2, 3.5, 4.8, 8.5, 2, 1);
  vent('der', 11.2, 13.2, 0.8, 2.2, 8.5, 3, 1);
  vent('der', 16.2, 17.8, 3.4, 4.7, 9.0, 2, 1);
  vent('der', 16.2, 17.8, 0.9, 2.2, 9.0, 2, 1);
  // left side of the front volume; the wing's left side is a blank party wall
  vent('izq', 1.6, 2.4, 3.6, 4.8, 2.8, 1, 1);
  // back
  vent('fondo', 5.2, 6.5, 3.4, 4.7, 19.9, 2, 1);
  vent('fondo', 7.1, 8.4, 3.4, 4.7, 19.9, 2, 1);
  ventana('fondo', 5.2, 7.0, 0.05, 2.25, 19.9, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  vent('fondo', 7.4, 8.4, 0.9, 2.2, 19.9, 2, 1);
  vent('fondo', 1.2, 3.0, 0.9, 2.2, 14.55, 2, 1);
  vent('fondo', 1.4, 2.8, 3.1, 4.2, 14.55, 2, 1);
}
