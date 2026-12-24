export const medidas = { ancho: 11.1, fondo: 26.6, alto: 16.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8e5a48, LAD2 = 0x7d4e40, CON = 0x858780, CON2 = 0x6f716c;
  const VID = 0x46525b, MAR = 0xc9c9c4, OSC = 0x2f3235, CUB = 0x77756f;
  const P = 2.8;

  // Main volumes
  caja(0, 3.6, 0, 14, 0, 10.2, 'ladrillo', LAD);
  caja(3.6, 6.3, 0, 14, 1.2, 10.2, 'ladrillo', LAD2);
  caja(6.3, 11.1, 0, 14.8, 0, 10.2, 'ladrillo', LAD);
  caja(0.8, 8.0, 0, 14, 10.2, 15.2, 'ladrillo', LAD2);
  caja(0, 11.0, 0, 14.3, 15.2, 26.5, 'ladrillo', LAD);

  // Roof surfaces with raised parapets
  const cubierta = (x0, x1, z0, z1, y) => {
    const g = 0.2, h = 0.4;
    techo(x0 + g, x1 - g, z0 + g, z1 - g, y + 0.02, 'concreto', CUB);
    caja(x0, x1, y, y + h, z0, z0 + g, 'ladrillo', LAD);
    caja(x0, x1, y, y + h, z1 - g, z1, 'ladrillo', LAD);
    caja(x0, x0 + g, y, y + h, z0 + g, z1 - g, 'ladrillo', LAD);
    caja(x1 - g, x1, y, y + h, z0 + g, z1 - g, 'ladrillo', LAD);
    caja(x0, x1, y + h, y + h + 0.08, z0, z0 + g, 'concreto', CON);
    caja(x0, x1, y + h, y + h + 0.08, z1 - g, z1, 'concreto', CON);
    caja(x0, x0 + g, y + h, y + h + 0.08, z0 + g, z1 - g, 'concreto', CON);
    caja(x1 - g, x1, y + h, y + h + 0.08, z0 + g, z1 - g, 'concreto', CON);
  };
  cubierta(0, 3.6, 0, 10.2, 14);
  cubierta(3.6, 6.3, 1.2, 10.2, 14);
  cubierta(6.3, 11.1, 0, 10.2, 14.8);
  cubierta(0.8, 8.0, 10.2, 15.2, 14);
  cubierta(0, 11.0, 15.2, 26.5, 14.3);

  // Tall grey concrete shafts with slotted caps
  const ducto = (x0, x1, z0, z1, h) => {
    caja(x0, x1, 0, h, z0, z1, 'concreto', CON);
    caja(x0 + 0.12, x1 - 0.12, h, h + 0.35, z0 + 0.12, z1 - 0.12, 'liso', OSC);
    for (let i = 0; i < 4; i++) {
      const a = x0 + i * (x1 - x0 - 0.16) / 3;
      caja(a, a + 0.16, h, h + 0.35, z0, z0 + 0.16, 'concreto', CON);
      caja(a, a + 0.16, h, h + 0.35, z1 - 0.16, z1, 'concreto', CON);
    }
    caja(x0, x1, h + 0.35, h + 0.5, z0, z1, 'concreto', CON2);
  };
  ducto(3.6, 4.9, -0.35, 1.3, 15.9);
  ducto(0, 1.3, 10.2, 11.7, 15.7);

  // Brick chimney and stair head on the roof
  caja(6.6, 7.7, 14.8, 16.1, 2.2, 3.5, 'ladrillo', LAD2);
  caja(6.5, 7.8, 16.1, 16.25, 2.1, 3.6, 'concreto', CON);
  caja(3.6, 7.2, 14.3, 16.2, 17.5, 21.5, 'ladrillo', LAD2);
  caja(3.5, 7.3, 16.2, 16.35, 17.4, 21.6, 'concreto', CON);
  pano('frente', 4.8, 5.7, 14.34, 16.1, 17.48, 'metal', 0x5b5f61);

  const op = { vidrio: VID, marco: MAR, nx: 2 };
  const alf = (a0, a1, y) => caja(a0 - 0.1, a1 + 0.1, y - 0.12, y, -0.12, 0.05, 'concreto', CON);

  // Main facade, upper floors
  for (let f = 1; f < 5; f++) {
    const y = f * P;
    // left bay: two narrow windows
    ventana('frente', 0.5, 1.5, y + 0.8, y + 2.3, 0, { vidrio: VID, marco: MAR });
    ventana('frente', 2.0, 3.0, y + 0.8, y + 2.3, 0, { vidrio: VID, marco: MAR });
    alf(0.5, 1.5, y + 0.8);
    alf(2.0, 3.0, y + 0.8);
    // recessed strip beside the shaft
    ventana('frente', 5.05, 6.15, y + 0.15, y + 2.35, 1.2, { vidrio: VID, marco: OSC });
    caja(4.9, 6.3, y - 0.12, y + 0.06, 0.1, 1.2, 'concreto', CON);
    baranda('frente', 4.9, 6.3, y + 0.06, 0.15, { alto: 0.95, color: OSC, cada: 0.16 });
    // right volume
    ventana('frente', 6.8, 7.6, y + 0.4, y + 2.35, 0, { vidrio: VID, marco: OSC });
    ventana('frente', 8.4, 10.4, y + 0.65, y + 2.35, 0, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
    alf(6.8, 7.6, y + 0.4);
    alf(8.4, 10.4, y + 0.65);
  }

  // Ground floor
  caja(0, 3.6, 0, 0.5, -0.08, 0.02, 'concreto', CON2);
  caja(6.3, 11.1, 2.6, 2.8, -0.1, 0.02, 'concreto', CON);
  ventana('frente', 0.5, 3.0, 0.8, 2.3, 0, { vidrio: VID, marco: MAR, nx: 3 });
  alf(0.5, 3.0, 0.8);
  caja(4.9, 6.3, 0, 0.12, 0.1, 1.2, 'concreto', CON);
  ventana('frente', 5.0, 6.2, 0.12, 2.4, 1.2, { vidrio: VID, marco: OSC, nx: 2 });
  caja(4.9, 6.3, 2.5, 2.66, -0.5, 1.2, 'concreto', CON);
  caja(6.9, 10.6, 0, 2.45, -0.05, 0.02, 'metal', 0x65686a);
  for (let i = 1; i < 8; i++) {
    caja(6.9, 10.6, i * 0.3, i * 0.3 + 0.03, -0.08, -0.04, 'metal', 0x4a4d4f);
  }

  // Left side: same window rhythm, broken by the recess and shaft
  for (let f = 0; f < 5; f++) {
    const y = f * P;
    for (const z of [1.2, 4.1, 7.0]) {
      ventana('izq', z, z + 1.6, y + 0.8, y + 2.3, 0, op);
    }
    ventana('izq', 12.3, 13.1, y + 0.6, y + 2.3, 0.8, { vidrio: VID, marco: OSC });
    ventana('izq', 13.7, 14.5, y + 0.6, y + 2.3, 0.8, { vidrio: VID, marco: OSC });
    for (const z of [16.3, 19.7, 23.1]) {
      ventana('izq', z, z + 1.8, y + 0.8, y + 2.3, 0, op);
    }
  }

  // Right side: party wall, windows only onto the light well
  for (let f = 0; f < 5; f++) {
    const y = f * P;
    ventana('der', 11.0, 12.2, y + 0.9, y + 2.2, 8.0, op);
    ventana('der', 13.1, 14.3, y + 0.9, y + 2.2, 8.0, op);
  }

  // Back
  for (let f = 0; f < 5; f++) {
    const y = f * P;
    for (const x of [1.0, 4.6, 8.2]) {
      ventana('fondo', x, x + 1.8, y + 0.8, y + 2.3, 26.5, op);
    }
  }
}
