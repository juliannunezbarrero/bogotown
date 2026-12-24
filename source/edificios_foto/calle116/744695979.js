export const medidas = { ancho: 9.4, fondo: 23.1, alto: 8.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.4, D = 23.1, H = 8.8;
  const GRIS = 0x6f747a, GRIS_OSC = 0x565b61, ROJO = 0xb3262b, NEGRO = 0x25282d;
  const CLARO = 0xb9bbb8, MURO = 0x9a9891, PISO = 0xa8a59d;
  const VID = 0x3a474d, VID2 = 0x46545a, MARCO = 0x2e3236;
  const F = 0.35; // glazing plane, recessed behind fascia and pillars

  // main volume
  caja(0, W, 0, 8.2, F, D, 'concreto', MURO);
  techo(0.2, W - 0.2, 0.5, D - 0.2, 8.22, 'metal', 0x8b8f91);

  // parapets
  caja(0, 0.2, 8.2, 8.6, F, D, 'concreto', MURO);
  caja(W - 0.2, W, 8.2, 8.6, F, D, 'concreto', MURO);
  caja(0.2, W - 0.2, 8.2, 8.6, D - 0.2, D, 'concreto', MURO);

  // front fascia: grey panelled band with the red strip beneath
  caja(0, W, 7.8, H, 0, 0.6, 'liso', GRIS);
  caja(0, W, 8.72, H, -0.05, 0.6, 'metal', GRIS_OSC);
  for (let i = 1; i < 6; i++) {
    const x = i * W / 6;
    pano('frente', x - 0.015, x + 0.015, 7.82, 8.7, -0.01, 'liso', GRIS_OSC);
  }
  caja(1.4, 8.3, 7.42, 7.82, -0.08, F, 'liso', ROJO);
  caja(0, 1.4, 7.42, 7.8, 0, F, 'liso', GRIS_OSC);
  caja(8.3, W, 7.42, 7.8, 0, F, 'liso', GRIS_OSC);

  // raised entrance platform
  caja(0, W, 0, 0.35, -1.3, F, 'concreto', PISO);
  caja(0, W, 0, 0.42, -1.35, -1.15, 'concreto', 0x8f8c85);

  // dark full-height pillar at the right, narrow one at the left
  caja(7.7, 8.85, 0.35, 7.42, -0.03, F, 'liso', NEGRO);
  caja(0, 0.14, 0.35, 7.42, 0.05, F, 'liso', GRIS_OSC);
  caja(W - 0.1, W, 0.35, 7.42, 0.05, F, 'liso', NEGRO);

  // light beam between storeys
  caja(0.14, 7.7, 4.2, 4.55, 0, F, 'liso', CLARO);
  caja(8.85, W - 0.1, 4.2, 4.55, 0, F, 'liso', CLARO);

  // upper storey: tall curtain wall panes
  const up = [0.14, 1.45, 2.75, 4.05, 5.3, 6.5, 7.7];
  for (let i = 0; i < up.length - 1; i++) {
    ventana('frente', up[i], up[i + 1], 4.55, 7.42, F, {
      vidrio: i === 0 ? 0x7f8a88 : (i % 2 ? VID : VID2),
      marco: MARCO, grosor: 0.05, saliente: 0.08
    });
  }
  caja(1.37, 1.53, 4.55, 7.42, 0.1, F, 'metal', NEGRO);
  ventana('frente', 8.85, W - 0.1, 4.55, 7.42, F, { vidrio: VID, marco: MARCO, grosor: 0.05 });

  // ground floor: showroom glazing with pale frames and a transom line
  const low = [0.14, 1.45, 2.75, 4.05, 5.75, 7.7];
  for (let i = 0; i < low.length - 1; i++) {
    const a = low[i], b = low[i + 1];
    ventana('frente', a, b, 3.1, 4.2, F, { vidrio: VID2, marco: CLARO, grosor: 0.06, saliente: 0.08 });
    if (i === 2) {
      // double entrance door
      ventana('frente', a, b, 0.35, 3.1, F, { vidrio: VID, marco: CLARO, grosor: 0.09, saliente: 0.12, nx: 2, ny: 1 });
      const m = (a + b) / 2;
      caja(m - 0.13, m - 0.09, 1.2, 1.9, 0.2, F, 'metal', 0xc4c6c6);
      caja(m + 0.09, m + 0.13, 1.2, 1.9, 0.2, F, 'metal', 0xc4c6c6);
    } else {
      ventana('frente', a, b, 0.35, 3.1, F, { vidrio: VID, marco: CLARO, grosor: 0.06, saliente: 0.08 });
    }
  }
  for (const x of [1.45, 4.05]) {
    caja(x - 0.07, x + 0.07, 0.35, 4.2, 0.08, F, 'metal', CLARO);
  }
  ventana('frente', 8.85, W - 0.1, 0.35, 4.2, F, { vidrio: VID, marco: MARCO, grosor: 0.05, ny: 2 });

  // dark bar fence along the sidewalk
  baranda('frente', 0.08, W - 0.08, 0.42, -1.25, { alto: 1.75, color: NEGRO, cada: 0.25 });
  for (let i = 0; i <= 4; i++) {
    const x = 0.05 + i * (W - 0.18) / 4;
    caja(x, x + 0.08, 0.35, 2.25, -1.29, -1.21, 'metal', NEGRO);
  }

  // party walls: blank, with slim structural joints
  for (let i = 1; i < 5; i++) {
    const z = F + i * (D - F) / 5;
    pano('izq', z - 0.03, z + 0.03, 0, 8.6, 0, 'concreto', 0x807e78);
    pano('der', z - 0.03, z + 0.03, 0, 8.6, W, 'concreto', 0x807e78);
  }

  // back: inferred simple windows and service door
  rejilla(0.7, W - 0.7, 4.8, 7.0, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, { vidrio: VID, marco: MARCO, nx: 2, saliente: 0.06 });
    pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, D, 'vidrio', VID);
  }, { margenX: 0.3, margenY: 0.1 });
  pano('fondo', 1.0, 4.0, 0, 3.0, D, 'metal', 0x7b8084);
  pano('fondo', 6.4, 7.4, 0, 2.2, D, 'metal', GRIS_OSC);

  // roof: skylight strips and low equipment
  for (let i = 0; i < 4; i++) {
    const z = 3.5 + i * 4.2;
    caja(1.6, 4.0, 8.2, 8.38, z, z + 2.2, 'metal', 0xa9adae);
    techo(1.7, 3.9, z + 0.1, z + 2.1, 8.4, 'vidrio', 0x8fa3aa);
  }
  caja(6.2, 7.6, 8.2, 8.75, 9.5, 10.9, 'metal', 0xb0b3b2);
  caja(6.2, 7.6, 8.2, 8.75, 12.0, 13.4, 'metal', 0xb0b3b2);
}
