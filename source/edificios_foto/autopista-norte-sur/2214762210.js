export const medidas = { ancho: 6.0, fondo: 11.7, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.0, ZB = 11.3, ZR = 5.6, YE = 5.5, YR = 7.2;
  const muro = 0xd9d5ca, zocalo = 0x8b857b, blanco = 0xe9e8e3;
  const teja = 0x9a6350, tejaOsc = 0x7d4c3e, vid = 0x3d474c, madera = 0x5a4335;

  // Main volume: two-storey terraced house
  caja(0, W, 0, 5.58, 0, ZB, 'liso', muro);
  // Plinth and floor band
  caja(0, W, 0, 0.4, -0.04, 0, 'concreto', zocalo);
  caja(0, W, 2.7, 2.9, -0.1, 0, 'concreto', 0xc4beb1);

  // Gable ends under the pitched roof
  for (const x of [0.01, W - 0.01]) {
    cuad([x, 5.55, 0], [x, 5.55, ZB], [x, YR - 0.04, ZR + 0.08], [x, YR - 0.04, ZR - 0.08], 'liso', muro);
  }

  // Clay tile roof, ridge parallel to the street
  inclinado(0, W, YE, -0.6, YR, ZR, 'liso', teja);
  inclinado(0, W, YE, 11.7, YR, ZR, 'liso', teja);
  const n = 20, paso = W / n;
  for (let i = 0; i < n; i++) {
    const a = i * paso + 0.09, b = a + 0.1;
    inclinado(a, b, YE + 0.03, -0.6, YR + 0.03, ZR, 'liso', tejaOsc);
    inclinado(a, b, YE + 0.03, 11.7, YR + 0.03, ZR, 'liso', tejaOsc);
  }
  caja(0, W, YR - 0.08, 7.3, ZR - 0.13, ZR + 0.13, 'liso', tejaOsc);

  // Eaves, fascia and gutters
  caja(0, W, 5.4, YE, -0.6, 0, 'liso', 0xcfc8ba);
  caja(0, W, 5.38, 5.53, -0.66, -0.58, 'metal', blanco);
  caja(0, W, 5.4, YE, ZB, 11.7, 'liso', 0xcfc8ba);
  caja(5.82, 5.92, 0, 5.4, -0.1, 0, 'metal', blanco);

  // Ground floor: white garage door
  caja(0.3, 3.2, 0, 2.5, -0.07, 0, 'metal', blanco);
  for (let i = 1; i < 12; i++) {
    const x = 0.3 + i * 2.9 / 12;
    pano('frente', x - 0.015, x + 0.015, 0.1, 1.75, -0.08, 'metal', 0xb0b1ae);
  }
  rejilla(0.4, 3.1, 1.85, 2.4, 4, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.08, 'vidrio', vid);
  }, { margenX: 0.05, margenY: 0.03 });

  // Entrance door with fanlight
  caja(3.5, 4.45, 0, 2.5, -0.06, 0, 'liso', blanco);
  pano('frente', 3.58, 4.37, 0.08, 2.05, -0.07, 'liso', madera);
  pano('frente', 3.58, 4.37, 2.12, 2.43, -0.07, 'vidrio', vid);
  caja(4.24, 4.29, 0.95, 1.2, -0.12, -0.06, 'metal', 0xb8b8b4);
  caja(3.4, 4.55, 0, 0.08, -0.3, 0, 'concreto', zocalo);

  // Ground-floor window with security bars
  ventana('frente', 4.75, 5.7, 1.0, 2.4, 0, { vidrio: vid, marco: blanco, nx: 2, ny: 1 });
  caja(4.68, 5.77, 0.9, 1.0, -0.14, 0, 'concreto', 0xc4beb1);
  for (let i = 0; i < 6; i++) {
    const x = 4.8 + i * 0.17;
    caja(x - 0.01, x + 0.01, 1.0, 2.4, -0.09, -0.06, 'metal', blanco);
  }

  // Upper-floor windows
  for (const [a, b, nx] of [[0.5, 2.7, 3], [3.4, 5.5, 3]]) {
    ventana('frente', a, b, 3.65, 4.95, 0, { vidrio: vid, marco: blanco, nx: nx, ny: 1 });
    caja(a - 0.1, b + 0.1, 3.53, 3.65, -0.14, 0, 'concreto', 0xc4beb1);
  }

  // Rear facade
  caja(0, W, 2.7, 2.85, ZB, ZB + 0.06, 'concreto', 0xc4beb1);
  ventana('fondo', 0.6, 2.4, 3.7, 4.9, ZB, { vidrio: vid, marco: blanco, nx: 2, ny: 1 });
  ventana('fondo', 3.6, 5.4, 3.7, 4.9, ZB, { vidrio: vid, marco: blanco, nx: 2, ny: 1 });
  ventana('fondo', 0.6, 3.0, 0.9, 2.3, ZB, { vidrio: vid, marco: blanco, nx: 3, ny: 1 });
  caja(3.9, 4.8, 0, 2.2, ZB, ZB + 0.06, 'metal', blanco);
  pano('fondo', 4.0, 4.7, 1.0, 2.1, ZB + 0.07, 'vidrio', vid);

  // Side facades: blank party walls with a weathered base
  pano('izq', 0, ZB, 0, 0.4, -0.0, 'concreto', zocalo);
  pano('der', 0, ZB, 0, 0.4, W, 'concreto', zocalo);
}
