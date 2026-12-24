export const medidas = { ancho: 9.0, fondo: 16.9, alto: 9.06 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.0, ZB = 16.8;
  const BLANCO = 0xdedcd8, JUNTA = 0xb9b7b4, NARANJA = 0xdf5a32, JUNTAN = 0xb84425;
  const NEGRO = 0x242528, LATERAL = 0x3b3c3f, MARCO = 0x2b2022, PUERTA = 0x17181b;

  // Wall layer with openings that share the same sill and head
  function muro(huecos, y0, y1, h0, h1, z0, z1, color){
    if (h0 > y0) caja(0, W, y0, h0, z0, z1, 'liso', color);
    if (y1 > h1) caja(0, W, h1, y1, z0, z1, 'liso', color);
    let x = 0;
    for (const h of huecos){
      caja(x, h[0], h0, h1, z0, z1, 'liso', color);
      x = h[1];
    }
    caja(x, W, h0, h1, z0, z1, 'liso', color);
  }

  // ---------- Main volumes ----------
  caja(0, W, 0, 3.2, 0.8, ZB, 'concreto', LATERAL);
  caja(0, W, 3.2, 8.5, 0.12, ZB, 'concreto', LATERAL);

  // ---------- Ground floor, set back under the upper storeys ----------
  const yPuerta = 2.85;
  muro([[0.35, 1.27], [5.24, 8.11]], 0, 3.2, 0, yPuerta, 0.6, 0.8, BLANCO);
  caja(0, W, 0, 0.14, 0.57, 0.62, 'concreto', 0x77756f);

  // Pedestrian door
  pano('frente', 0.35, 1.27, 0, yPuerta, 0.78, 'metal', PUERTA);
  caja(0.35, 0.41, 0, yPuerta, 0.66, 0.8, 'metal', MARCO);
  caja(1.21, 1.27, 0, yPuerta, 0.66, 0.8, 'metal', MARCO);
  caja(0.41, 1.21, 2.3, 2.36, 0.7, 0.8, 'metal', MARCO);
  caja(1.08, 1.12, 1.0, 1.25, 0.72, 0.8, 'metal', 0x8b8b8b);
  caja(0.05, 1.4, 0, 0.12, 0.3, 0.8, 'concreto', 0x3a3a3c);

  // Folding garage door
  pano('frente', 5.24, 8.11, 0, yPuerta, 0.78, 'metal', PUERTA);
  for (let i = 0; i <= 4; i++){
    const x = 5.24 + i * (2.87 - 0.06) / 4;
    caja(x, x + 0.06, 0, yPuerta, 0.7, 0.8, 'metal', 0x2a2b2f);
  }
  for (let i = 0; i < 12; i++){
    const x = 5.38 + i * 0.235;
    caja(x, x + 0.025, 0.08, 2.75, 0.755, 0.79, 'metal', 0x25262a);
  }
  caja(5.24, 8.11, 2.77, yPuerta, 0.68, 0.8, 'metal', 0x2a2b2f);
  // Small notices on the garage door
  caja(6.79, 7.13, 1.88, 2.3, 0.69, 0.79, 'liso', 0xf0eeee);
  aviso('frente', 6.81, 7.11, 2.0, 2.28, 0.675, 'P', {fondo: 0xf0eeee, tinta: 0xc81f2c});
  caja(6.08, 6.3, 1.98, 2.24, 0.69, 0.79, 'liso', 0xd2b98c);
  // Number plate and lamp over the garage
  caja(6.55, 6.8, 2.93, 3.05, 0.56, 0.62, 'liso', 0x2f4a3b);

  // Rental banner
  caja(2.03, 4.22, 0.28, 2.87, 0.55, 0.61, 'liso', 0x2a2020);
  pano('frente', 2.08, 4.17, 0.33, 2.82, 0.535, 'liso', 0xeeeceb);
  aviso('frente', 2.1, 4.15, 2.02, 2.8, 0.52, 'ARRIENDO', {fondo: 0xeeeceb, tinta: 0xc4222d});
  aviso('frente', 2.1, 4.15, 1.2, 2.02, 0.52, 'LOCAL 200 M²', {fondo: 0xeeeceb, tinta: 0x17171a});
  aviso('frente', 2.1, 4.15, 0.36, 1.2, 0.52, '315 604 5284', {fondo: 0xeeeceb, tinta: 0xc4222d});

  // Utility meters
  caja(1.5, 1.74, 1.75, 2.05, 0.54, 0.61, 'metal', 0xb4b4b2);
  caja(1.5, 1.74, 1.38, 1.68, 0.54, 0.61, 'metal', 0xc3c3c0);

  // Ground floor cladding joints
  for (const x of [1.42, 4.72, 8.55])
    pano('frente', x, x + 0.025, 0.14, 3.2, 0.585, 'liso', JUNTA);
  for (const y of [1.05, 2.1]){
    pano('frente', 1.27, 2.03, y, y + 0.025, 0.585, 'liso', JUNTA);
    pano('frente', 4.22, 5.24, y, y + 0.025, 0.585, 'liso', JUNTA);
    pano('frente', 8.11, W, y, y + 0.025, 0.585, 'liso', JUNTA);
  }

  // ---------- Second storey, white ----------
  const v2 = [[0.62, 2.54], [3.72, 5.66], [6.34, 8.25]];
  const a2 = 4.6, b2 = 6.1;
  muro(v2, 3.2, 6.45, a2, b2, 0, 0.12, BLANCO);
  const cortinas = [0xb9bcbd, 0x8a7868, 0xc3c6c8];
  v2.forEach((v, i) => {
    const l = 0.47;
    // Narrow side sashes, dark transom above a lighter pane
    for (const s of [[v[0], v[0] + l], [v[1] - l, v[1]]]){
      ventana('frente', s[0], s[1], a2, 5.62, 0.12, {vidrio: 0x9da3a6, marco: MARCO, grosor: 0.06});
      ventana('frente', s[0], s[1], 5.62, b2, 0.12, {vidrio: 0x3d3032, marco: MARCO, grosor: 0.06});
    }
    ventana('frente', v[0] + l, v[1] - l, a2, b2, 0.12, {vidrio: cortinas[i], marco: MARCO, grosor: 0.06});
    caja(v[0] - 0.04, v[1] + 0.04, a2 - 0.06, a2, -0.05, 0.06, 'liso', 0xcac8c4);
  });
  // White panel joints
  for (const y of [3.52, 4.08])
    pano('frente', 0, W, y, y + 0.025, -0.015, 'liso', JUNTA);
  for (const x of [1.55, 3.12, 4.68, 6.0, 7.3])
    pano('frente', x, x + 0.025, 3.2, 4.5, -0.015, 'liso', JUNTA);
  for (const x of [3.12, 6.0])
    pano('frente', x, x + 0.025, 4.5, 6.4, -0.015, 'liso', JUNTA);
  // Ledge between the white and orange cladding
  caja(0, W, 6.38, 6.52, -0.09, 0.05, 'liso', 0xe6e4e0);

  // ---------- Third storey, orange ----------
  const v3 = [[0.76, 2.7], [3.66, 5.75], [6.31, 8.31]];
  const a3 = 7.55, b3 = 8.72;
  muro(v3, 6.45, 8.9, a3, b3, 0, 0.12, NARANJA);
  const vidrio3 = [0x66605c, 0x3c302e, 0x80705f];
  v3.forEach((v, i) => {
    ventana('frente', v[0], v[1], a3, b3, 0.12, {vidrio: vidrio3[i], marco: MARCO, grosor: 0.07, nx: 3, ny: 1});
    // Slim security bars
    for (let k = 1; k < 9; k++){
      const x = v[0] + k * (v[1] - v[0]) / 9;
      caja(x - 0.009, x + 0.009, a3, b3, 0.045, 0.063, 'metal', 0x241d1e);
    }
    caja(v[0], v[1], 7.9, 7.925, 0.04, 0.065, 'metal', 0x241d1e);
    caja(v[0] - 0.03, v[1] + 0.03, a3 - 0.05, a3, -0.04, 0.06, 'liso', 0xc84d2a);
  });
  // Orange panel joints
  for (const y of [6.98, 7.44])
    pano('frente', 0, W, y, y + 0.022, -0.015, 'liso', JUNTAN);
  for (let i = 1; i < 10; i++){
    const x = i * 0.9;
    pano('frente', x, x + 0.022, 6.52, 7.46, -0.015, 'liso', JUNTAN);
  }
  for (const t of [[0, 0.76], [2.7, 3.66], [5.75, 6.31], [8.31, W]])
    for (const y of [7.86, 8.28])
      pano('frente', t[0], t[1], y, y + 0.022, -0.015, 'liso', JUNTAN);

  // ---------- Parapet, black coping and roof ----------
  caja(0, W, 8.5, 8.9, 0.12, 0.3, 'liso', NEGRO);
  caja(0, 0.18, 8.5, 8.95, 0.3, ZB, 'concreto', LATERAL);
  caja(W - 0.18, W, 8.5, 8.95, 0.3, ZB, 'concreto', LATERAL);
  caja(0.18, W - 0.18, 8.5, 8.95, ZB - 0.18, ZB, 'concreto', LATERAL);
  caja(0, W, 8.88, 9.06, -0.14, 0.34, 'metal', NEGRO);
  techo(0.18, W - 0.18, 0.3, ZB - 0.18, 8.52, 'concreto', 0x77787a);
  // Low rooftop skylights
  for (const z of [5.0, 10.5]){
    caja(3.4, 5.6, 8.5, 8.74, z, z + 1.8, 'metal', 0x6c6e70);
    techo(3.5, 5.5, z + 0.1, z + 1.7, 8.76, 'vidrio', 0x8b9aa0);
  }

  // ---------- Dark party walls: sheet joints ----------
  for (let i = 1; i < 14; i++){
    const z = i * 1.2;
    pano('izq', z, z + 0.03, 0, 8.9, 0.0, 'liso', 0x2f3033);
    pano('der', z, z + 0.03, 0, 8.9, W, 'liso', 0x2f3033);
  }

  // ---------- Rear facade ----------
  pano('fondo', 0, W, 0, 8.95, ZB + 0.015, 'concreto', 0xa7a49d);
  for (const y of [4.5, 7.35])
    for (const v of v2)
      ventana('fondo', v[0], v[1], y, y + 1.25, ZB + 0.02, {vidrio: 0x667278, marco: MARCO, saliente: 0.05, nx: 3, ny: 1});
  ventana('fondo', 5.3, 8.1, 1.0, 2.5, ZB + 0.02, {vidrio: 0x667278, marco: MARCO, saliente: 0.05, nx: 3, ny: 1});
  caja(1.2, 2.2, 0, 2.3, ZB - 0.05, ZB + 0.05, 'metal', 0x33353a);
}
