export const medidas = { ancho: 18, fondo: 23, alto: 11.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9583a, BR2 = 0x8a452e, ROOF = 0x4f6f5c, ROOF2 = 0x3c5648;
  const CON = 0xb8b1a3, STONE = 0x827c70, GL = 0x34424a, FR = 0x2e2c29, WOOD = 0x4d3324;

  // ---------- main volumes ----------
  caja(0.3, 10, 0, 8.1, 0, 17, 'ladrillo', BR);
  caja(10, 17.7, 0, 5.3, 0.6, 17, 'ladrillo', BR);
  caja(2.3, 17.7, 0, 5.3, 17, 22.7, 'ladrillo', BR);

  // stone plinths
  caja(0.22, 10.05, 0, 0.5, -0.08, 0.1, 'concreto', STONE);
  caja(10.05, 12.3, 0, 0.5, 0.52, 0.7, 'concreto', STONE);
  caja(14.3, 17.78, 0, 0.5, 0.52, 0.7, 'concreto', STONE);
  caja(17.6, 17.78, 0, 0.5, 0.7, 22.7, 'concreto', STONE);
  caja(0.22, 0.4, 0, 0.5, 0.1, 17, 'concreto', STONE);

  // ---------- tall left wing: gable towards the street ----------
  const xr = 5.15, yr = 11.2, ye = 7.91;
  for (const z of [0, 17]) {
    cuad([0.3, 8.1, z], [xr, 8.1, z], [10, 8.1, z], [xr, yr, z], 'ladrillo', BR);
  }
  cuad([0, ye, -0.5], [0, ye, 17.4], [xr, yr, 17.4], [xr, yr, -0.5], 'metal', ROOF);
  cuad([10.3, ye, -0.5], [10.3, ye, 17.4], [xr, yr, 17.4], [xr, yr, -0.5], 'metal', ROOF);
  // verge boards and eaves
  for (const z of [-0.5, 17.4]) {
    cuad([0, ye - 0.25, z], [xr, yr - 0.25, z], [xr, yr, z], [0, ye, z], 'liso', ROOF2);
    cuad([10.3, ye - 0.25, z], [xr, yr - 0.25, z], [xr, yr, z], [10.3, ye, z], 'liso', ROOF2);
  }
  caja(0, 0.32, ye - 0.25, ye - 0.02, -0.5, 17.4, 'metal', ROOF2);
  caja(9.98, 10.3, ye - 0.25, ye - 0.02, -0.5, 17.4, 'metal', ROOF2);
  caja(xr - 0.12, xr + 0.12, yr - 0.08, yr + 0.08, -0.5, 17.4, 'metal', ROOF2);
  // standing seams
  for (let i = 1; i < 18; i++) {
    const z = -0.5 + i;
    cuad([0, ye + 0.03, z], [xr, yr + 0.03, z], [xr, yr + 0.03, z + 0.06], [0, ye + 0.03, z + 0.06], 'metal', ROOF2);
    cuad([10.3, ye + 0.03, z], [xr, yr + 0.03, z], [xr, yr + 0.03, z + 0.06], [10.3, ye + 0.03, z + 0.06], 'metal', ROOF2);
  }

  // ---------- lower right wing: single slope falling to the right ----------
  cuad([10, 5.3, 0.6], [17.7, 5.3, 0.6], [17.7, 5.38, 0.6], [10, 7.4, 0.6], 'ladrillo', BR);
  cuad([10, 7.4, 0.1], [18, 5.3, 0.1], [18, 5.3, 17], [10, 7.4, 17], 'metal', ROOF);
  cuad([10, 7.15, 0.1], [18, 5.05, 0.1], [18, 5.3, 0.1], [10, 7.4, 0.1], 'liso', ROOF2);
  caja(17.68, 18, 5.05, 5.29, 0.1, 23, 'metal', ROOF2);
  for (let i = 1; i < 17; i++) {
    const z = 0.1 + i;
    cuad([10, 7.43, z], [18, 5.33, z], [18, 5.33, z + 0.06], [10, 7.43, z + 0.06], 'metal', ROOF2);
  }

  // ---------- rear wing: slope falling to the back ----------
  inclinado(2, 18, 7.3, 17, 5.2, 23, 'metal', ROOF);
  caja(2, 18, 4.96, 5.18, 22.68, 23, 'metal', ROOF2);
  for (const x of [2.3, 17.7]) {
    cuad([x, 5.3, 17], [x, 5.3, 22.7], [x, 5.31, 22.7], [x, 7.3, 17], 'ladrillo', BR);
  }
  cuad([10.4, 7.3, 17], [14.2, 6.3, 17], [18, 5.3, 17], [18, 7.3, 17], 'ladrillo', BR);

  // ---------- brick chimney ----------
  caja(7.2, 8.3, 8.1, 11.7, 9, 10.1, 'ladrillo', BR2);
  caja(7.1, 8.4, 11.7, 11.9, 8.9, 10.2, 'concreto', CON);

  // ---------- facade bands ----------
  for (const y of [2.6, 5.3]) {
    caja(0.24, 10.02, y, y + 0.16, -0.06, 0.05, 'concreto', CON);
    pano('izq', 0, 17, y, y + 0.16, 0.28, 'concreto', CON);
  }
  caja(10.02, 17.76, 2.6, 2.76, 0.54, 0.65, 'concreto', CON);
  pano('der', 0.6, 22.7, 2.6, 2.76, 17.72, 'concreto', CON);

  // window with sill and lintel
  const vent = (cara, a0, a1, y0, y1, p, nx) => {
    ventana(cara, a0, a1, y0, y1, p, { vidrio: GL, marco: FR, nx: nx, ny: 1 });
    const s = 0.12, b0 = a0 - 0.1, b1 = a1 + 0.1;
    if (cara === 'frente') {
      caja(b0, b1, y0 - 0.12, y0, p - s, p + 0.05, 'concreto', CON);
      caja(b0, b1, y1, y1 + 0.16, p - 0.05, p + 0.05, 'ladrillo', BR2);
    } else if (cara === 'fondo') {
      caja(b0, b1, y0 - 0.12, y0, p - 0.05, p + s, 'concreto', CON);
    } else if (cara === 'der') {
      caja(p - 0.05, p + s, y0 - 0.12, y0, b0, b1, 'concreto', CON);
    } else {
      caja(p - s, p + 0.05, y0 - 0.12, y0, b0, b1, 'concreto', CON);
    }
  };

  // ---------- main facade, left wing ----------
  for (let f = 0; f < 3; f++) {
    const y = f * 2.7;
    vent('frente', 1.1, 2.9, y + 0.95, y + 2.25, 0, 2);
    vent('frente', 7.4, 9.2, y + 0.95, y + 2.25, 0, 2);
    if (f === 0) {
      vent('frente', 3.9, 6.4, 0.75, 2.25, 0, 3);
    } else {
      ventana('frente', 3.9, 6.4, y + 0.12, y + 2.25, 0, { vidrio: GL, marco: FR, nx: 3 });
      caja(3.6, 6.7, y - 0.12, y + 0.08, -0.95, 0.05, 'concreto', CON);
      baranda('frente', 3.6, 6.7, y + 0.08, -0.9, { alto: 0.95, color: FR, cada: 0.16 });
      baranda('izq', -0.9, 0, y + 0.08, 3.65, { alto: 0.95, color: FR, cada: 0.16 });
      baranda('der', -0.9, 0, y + 0.08, 6.65, { alto: 0.95, color: FR, cada: 0.16 });
    }
  }
  vent('frente', 4.55, 5.75, 8.75, 9.75, 0, 2);

  // ---------- main facade, right wing with entrance ----------
  caja(12.3, 14.3, 0, 0.15, 0.1, 0.65, 'concreto', CON);
  pano('frente', 12.75, 13.85, 0.15, 2.3, 0.57, 'liso', WOOD);
  ventana('frente', 12.4, 12.72, 0.15, 2.3, 0.6, { vidrio: GL, marco: FR });
  ventana('frente', 13.88, 14.2, 0.15, 2.3, 0.6, { vidrio: GL, marco: FR });
  caja(13.65, 13.72, 1.0, 1.35, 0.5, 0.58, 'metal', 0xb8b8b4);
  caja(12.1, 14.5, 2.42, 2.6, -0.6, 0.65, 'concreto', CON);
  caja(12.15, 12.3, 0, 2.42, -0.5, -0.35, 'metal', FR);
  caja(14.3, 14.45, 0, 2.42, -0.5, -0.35, 'metal', FR);
  vent('frente', 10.5, 11.8, 0.95, 2.25, 0.6, 2);
  vent('frente', 15.1, 17.0, 0.95, 2.25, 0.6, 2);
  vent('frente', 10.6, 12.0, 3.6, 4.9, 0.6, 2);
  vent('frente', 12.6, 14.0, 3.6, 4.9, 0.6, 2);
  vent('frente', 15.1, 17.0, 3.6, 4.8, 0.6, 2);

  // ---------- left side ----------
  for (let f = 0; f < 3; f++) {
    for (let i = 0; i < 4; i++) {
      const z = 1.6 + i * 4;
      vent('izq', z, z + 1.6, f * 2.7 + 0.95, f * 2.7 + 2.2, 0.3, 2);
    }
  }
  // ---------- right side ----------
  for (let f = 0; f < 2; f++) {
    for (let i = 0; i < 5; i++) {
      const z = 2 + i * 4.2;
      vent('der', z, z + 1.6, f * 2.7 + 0.95, f * 2.7 + 2.2, 17.7, 2);
    }
  }
  // ---------- back ----------
  for (let f = 0; f < 2; f++) {
    for (let i = 0; i < 4; i++) {
      const x = 3.4 + i * 3.7;
      if (f === 0 && i === 1) {
        pano('fondo', x + 0.3, x + 1.3, 0, 2.2, 22.73, 'liso', WOOD);
      } else {
        vent('fondo', x, x + 1.8, f * 2.7 + 0.95, f * 2.7 + 2.2, 22.7, 2);
      }
    }
  }
  vent('fondo', 4.4, 5.9, 8.3, 9.4, 17, 2);

  // downpipes
  caja(9.86, 9.98, 0, 7.8, -0.1, 0.02, 'metal', ROOF2);
  caja(17.55, 17.67, 0, 5.2, 0.48, 0.62, 'metal', ROOF2);
}
