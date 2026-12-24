export const medidas = { ancho: 5.5, fondo: 46, alto: 14 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x99978d, GRIS2 = 0x8b8a81, JUNTA = 0x7c7b73;
  const AZUL = 0x2c4265, AZUL_OSC = 0x25364e;
  const LAD = 0xa8755c, VID = 0x56636b, MARCO = 0xc2c4c0, CUB = 0x6f6f6b;
  const N = 5, H = 2.45, HM = 12.4, HT = 13.0;
  const X0 = 0.1, XM = 0.35, XC = 2.1, XR = 5.5;
  const ZF = 0.06, ZR = 1.3, ZRB = 44.7, ZB = 45.85, XB = 4.3;

  // central body, party wall on the right
  caja(XC, XR, 0, HM, ZR, ZRB, 'concreto', GRIS);
  techo(XC, XR - 0.15, ZR + 0.15, ZRB - 0.15, HM + 0.02, 'concreto', CUB);
  caja(XR - 0.15, XR, HM, HM + 0.3, ZR, ZRB, 'concreto', GRIS2);
  caja(XB, XR - 0.15, HM, HM + 0.3, ZR, ZR + 0.15, 'concreto', GRIS2);
  caja(XB, XR - 0.15, HM, HM + 0.3, ZRB - 0.15, ZRB, 'concreto', GRIS2);
  // floor joints on the party wall
  for (let f = 1; f <= N; f++) {
    pano('der', ZR, ZRB, f * H - 0.04, f * H + 0.04, XR, 'liso', JUNTA);
  }

  // projecting blue volumes at the front and the back
  caja(XC, XB, 0, HT, ZF, ZR + 0.8, 'concreto', GRIS);
  pano('frente', XC, XB, 0, HT, ZF - 0.02, 'liso', AZUL_OSC);
  pano('der', ZF, ZR, 0, HT, XB + 0.01, 'concreto', GRIS2);
  caja(XC, XB, 0, HT, ZRB - 0.8, ZB, 'concreto', GRIS);
  pano('fondo', XC, XB, 0, HT, ZB + 0.02, 'liso', AZUL);
  techo(XC + 0.1, XB - 0.1, ZF + 0.1, ZR + 0.7, HT + 0.01, 'concreto', CUB);
  techo(XC + 0.1, XB - 0.1, ZRB - 0.7, ZB - 0.1, HT + 0.01, 'concreto', CUB);

  for (let f = 0; f < N; f++) {
    const y = f * H;
    // recessed window columns beside the blue volumes
    ventana('frente', XB + 0.12, XR - 0.08, y + 0.85, y + 2.2, ZR, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', XB + 0.12, XR - 0.08, y + 0.85, y + 2.2, ZRB, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    // slab and sill bands
    caja(XB, XR, y + H - 0.12, y + H + 0.06, ZR - 0.12, ZR, 'concreto', GRIS2);
    caja(XB, XR, y + H - 0.12, y + H + 0.06, ZRB, ZRB + 0.12, 'concreto', GRIS2);
    caja(XB + 0.05, XR, y + 0.76, y + 0.84, ZR - 0.1, ZR, 'concreto', GRIS);
    caja(XB + 0.05, XR, y + 0.76, y + 0.84, ZRB, ZRB + 0.1, 'concreto', GRIS);
    // narrow windows on the left return of the blue volumes
    pano('izq', 0.5, 1.5, y + 0.15, y + 0.9, XC - 0.02, 'ladrillo', LAD);
    ventana('izq', 0.5, 1.5, y + 0.95, y + 2.2, XC, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('izq', 44.4, 45.4, y + 0.95, y + 2.2, XC, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }

  // blocks of the long left facade
  const BAY = 2.2;
  const bloques = [[1.95, 10.9], [13.0, 21.9], [24.0, 34.0], [34.0, 43.95]];
  for (let b = 0; b < bloques.length; b++) {
    const z0 = bloques[b][0], z1 = bloques[b][1];
    const m0 = z0 + BAY, m1 = z1 - BAY;
    // recessed centre part
    caja(XM, XC, 0, HM, m0, m1, 'concreto', GRIS);
    techo(XM + 0.15, XC, m0, m1, HM + 0.02, 'concreto', CUB);
    caja(XM, XM + 0.15, HM, HM + 0.25, m0, m1, 'concreto', GRIS2);
    // taller corner bays, blue on the long side
    const bahias = [[z0, m0], [m1, z1]];
    for (let k = 0; k < 2; k++) {
      const a = bahias[k][0], c = bahias[k][1], zc = (a + c) / 2;
      caja(X0, XC + 0.01, 0, HT, a, c, 'concreto', GRIS);
      pano('izq', a, c, 0, HT, X0 - 0.02, 'liso', AZUL);
      techo(X0 + 0.1, XC - 0.05, a + 0.1, c - 0.1, HT + 0.01, 'concreto', CUB);
      for (let f = 0; f < N; f++) {
        const y = f * H;
        pano('izq', zc - 0.5, zc + 0.5, y + 0.1, y + 0.9, X0 - 0.035, 'ladrillo', LAD);
        ventana('izq', zc - 0.5, zc + 0.5, y + 0.92, y + 2.25, X0 - 0.02, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
      }
    }
    // two wide window columns with brick spandrels
    const paso = (m1 - m0) / 2;
    for (let j = 0; j < 2; j++) {
      const zc = m0 + paso * (j + 0.5), w = paso / 2 - 0.27;
      for (let f = 0; f < N; f++) {
        const y = f * H;
        pano('izq', zc - w, zc + w, y + 0.1, y + 0.9, XM - 0.02, 'ladrillo', LAD);
        ventana('izq', zc - w, zc + w, y + 0.92, y + 2.25, XM, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
      }
    }
    for (let f = 1; f <= N; f++) {
      caja(XM - 0.06, XM, f * H - 0.08, f * H + 0.06, m0, m1, 'concreto', GRIS2);
      // joints on the blank end walls
      pano('frente', X0, XC, f * H - 0.03, f * H + 0.03, z0 - 0.015, 'liso', JUNTA);
      pano('fondo', X0, XC, f * H - 0.03, f * H + 0.03, z1 + 0.015, 'liso', JUNTA);
    }
  }

  // recesses between blocks: entrances and stair windows
  const huecos = [[10.9, 13.0], [21.9, 24.0]];
  for (let h = 0; h < huecos.length; h++) {
    const zc = (huecos[h][0] + huecos[h][1]) / 2;
    pano('izq', zc - 0.6, zc + 0.6, 0, 2.15, XC - 0.02, 'metal', 0x3a4248);
    ventana('izq', zc - 0.45, zc + 0.45, 0.9, 2.0, XC - 0.02, {vidrio: VID, marco: 0x3a4248, nx: 2, ny: 1});
    caja(XC - 0.7, XC, 2.25, 2.4, huecos[h][0], huecos[h][1], 'concreto', GRIS2);
    for (let f = 1; f < N; f++) {
      ventana('izq', zc - 0.5, zc + 0.5, f * H + 0.8, f * H + 2.1, XC, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
      pano('izq', huecos[h][0], huecos[h][1], f * H - 0.05, f * H + 0.05, XC - 0.015, 'liso', JUNTA);
    }
  }

  // rooftop aerial and small satellite dish
  const MET = 0x8d9091;
  caja(3.9, 3.94, HT, 13.95, 0.9, 0.94, 'metal', MET);
  caja(3.4, 4.45, 13.8, 13.83, 0.9, 0.93, 'metal', MET);
  for (let i = 0; i < 5; i++) {
    const x = 3.45 + i * 0.23;
    caja(x, x + 0.025, 13.8, 13.83, 0.68, 1.15, 'metal', MET);
  }
  caja(2.4, 2.45, HT, 13.4, 0.7, 0.75, 'metal', MET);
  cuad([2.15, 13.3, 0.6], [2.7, 13.3, 0.6], [2.7, 13.75, 0.85], [2.15, 13.75, 0.85], 'metal', 0xa5a7a5);
}
