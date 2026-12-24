export const medidas = { ancho: 12.1, fondo: 6.1, alto: 8.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcfc6a2, VERDE = 0x3f6242, BLANCO = 0xdcdcd4, ZOCALO = 0x8d8877;
  const TEJA = 0x8b8780, VIDRIO = 0x4a565a, OSCURO = 0x3a352e, LOSA = 0xb9b193;
  const H = 7.8, PISO = 2.6, ZB = 5.9, XR = 12.0, XM = 9.4, ZN = 3.3;
  const ALERO = 7.95, CUMB = 8.85, ZC = 3.0;

  // main volumes: L-shaped plan
  caja(0, XM, 0, H, 0, ZB, 'liso', CREMA);
  caja(XM, XR, 0, H, 0, ZN, 'liso', CREMA);

  // base course
  caja(0, XR, 0, 0.35, -0.04, 0, 'concreto', ZOCALO);

  // eaves slab
  caja(0, XR, H, ALERO, -0.35, ZN, 'concreto', LOSA);
  caja(0, XM, H, ALERO, ZN, 6.0, 'concreto', LOSA);

  // low pitched roof
  const yN = CUMB - (CUMB - ALERO) * (ZN - ZC) / (6.0 - ZC);
  inclinado(0, XR, ALERO, -0.35, CUMB, ZC, 'concreto', TEJA);
  cuad([0, CUMB, ZC], [XM, CUMB, ZC], [XM, ALERO, 6.0], [0, ALERO, 6.0], 'concreto', TEJA);
  cuad([XM, CUMB, ZC], [XR, CUMB, ZC], [XR, yN, ZN], [XM, yN, ZN], 'concreto', TEJA);

  // gable ends
  cuad([0, ALERO, -0.35], [0, CUMB, ZC], [0, ALERO, 6.0], [0, ALERO, ZC], 'liso', CREMA);
  cuad([XR, ALERO, -0.35], [XR, CUMB, ZC], [XR, yN, ZN], [XR, ALERO, ZN], 'liso', CREMA);
  cuad([XM, ALERO, ZN], [XM, yN, ZN], [XM, ALERO, 6.0], [XM, ALERO, 4.5], 'liso', CREMA);
  pano('fondo', XM, XR, ALERO, yN, ZN, 'liso', CREMA);

  // front: vertical green strips with stacked windows
  const reja = (a0, a1, y0, y1) => {
    const n = Math.round((a1 - a0) / 0.16);
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, -0.15, -0.05, 'metal', BLANCO);
    }
    for (let j = 0; j <= 3; j++) {
      const y = y0 + (y1 - y0) * j / 3;
      caja(a0 - 0.012, a1 + 0.012, y - 0.012, y + 0.012, -0.16, -0.05, 'metal', BLANCO);
    }
  };
  const franjas = [[3.4, 4.8, 0], [9.0, 9.95, 1], [10.3, 11.5, 0]];
  for (const [a0, a1, desde] of franjas) {
    caja(a0, a1, desde ? 2.5 : 0.7, H, -0.05, 0, 'liso', VERDE);
    for (let f = desde; f < 3; f++) {
      const y0 = f * PISO + 1.0, y1 = y0 + 1.4;
      ventana('frente', a0 + 0.04, a1 - 0.04, y0, y1, -0.05,
        { vidrio: VIDRIO, marco: BLANCO, grosor: 0.06, nx: 2, ny: 1 });
      caja(a0 - 0.03, a1 + 0.03, y0 - 0.07, y0, -0.13, 0, 'concreto', LOSA);
      if (f === 0) reja(a0 + 0.04, a1 - 0.04, y0, y1);
    }
  }

  // small louvred vents between the strips
  for (let f = 0; f < 3; f++) {
    const y0 = f * PISO + 1.95;
    ventana('frente', 6.05, 6.6, y0, y0 + 0.42, 0,
      { vidrio: OSCURO, marco: 0x8a7d63, grosor: 0.05, saliente: 0.04, nx: 3, ny: 2 });
  }

  // back facade (inferred)
  for (let f = 0; f < 3; f++) {
    const y0 = f * PISO + 1.0, y1 = y0 + 1.4;
    for (const [a0, a1] of [[1.0, 2.4], [6.6, 8.0]]) {
      pano('fondo', a0, a1, y0 - 0.8, y0, ZB + 0.02, 'liso', VERDE);
      ventana('fondo', a0, a1, y0, y1, ZB,
        { vidrio: VIDRIO, marco: BLANCO, nx: 2, ny: 1 });
    }
    if (f > 0) {
      ventana('fondo', 4.1, 5.1, y0 + 0.2, y1, ZB,
        { vidrio: VIDRIO, marco: BLANCO, nx: 2, ny: 1 });
    }
    ventana('fondo', 10.2, 11.2, y0, y1, ZN,
      { vidrio: VIDRIO, marco: BLANCO, nx: 2, ny: 1 });
  }

  // rear entrance
  caja(4.0, 5.2, 0, 2.25, ZB, ZB + 0.06, 'metal', VERDE);
  ventana('fondo', 4.15, 5.05, 0.9, 2.1, ZB + 0.06,
    { vidrio: VIDRIO, marco: BLANCO, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1 });

  // rain pipe at the notch
  caja(XM, XM + 0.09, 0, H, ZN, ZN + 0.09, 'metal', BLANCO);
}
