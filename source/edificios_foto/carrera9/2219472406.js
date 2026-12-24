export const medidas = { ancho: 6.3, fondo: 17.3, alto: 3.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xc9824f, AZUL = 0x2f78b5, AZOSC = 0x1f527f, BLANCO = 0xd6d6d0;
  const ZINC = 0xa9b4ba, NEGRO = 0x23272c, VID = 0x4a5a66, GRIS = 0x8d8b85;

  // ---------- Main volumes: low single-storey house following the lot ----------
  caja(0.05, 3.55, 0, 3.4, 2.4, 17.2, 'liso', NAR);
  caja(3.55, 6.15, 0, 3.4, 2.4, 6.35, 'liso', NAR);
  caja(3.55, 4.45, 0, 3.1, 13.75, 17.2, 'liso', BLANCO);

  // Plinth course
  caja(0.05, 6.15, 0, 0.45, 2.36, 2.42, 'concreto', GRIS);
  caja(3.53, 3.59, 0, 0.45, 6.35, 13.75, 'concreto', GRIS);

  // Roof: parapets, zinc sheets and ribs
  caja(0.03, 6.18, 3.4, 3.58, 2.32, 2.5, 'metal', AZUL);
  caja(0.03, 0.17, 3.4, 3.75, 2.5, 17.22, 'liso', BLANCO);
  caja(3.43, 3.57, 3.4, 3.58, 6.37, 17.22, 'metal', AZUL);
  caja(6.04, 6.18, 3.4, 3.58, 2.5, 6.37, 'metal', AZUL);
  caja(3.43, 6.18, 3.4, 3.58, 6.23, 6.37, 'metal', AZUL);
  caja(0.17, 3.43, 3.4, 3.58, 17.08, 17.22, 'metal', AZUL);
  techo(0.17, 3.43, 2.5, 17.08, 3.44, 'metal', ZINC);
  techo(3.43, 6.04, 2.5, 6.23, 3.44, 'metal', ZINC);
  techo(3.55, 4.45, 13.75, 17.2, 3.12, 'metal', ZINC);
  for (let i = 0; i < 14; i++) {
    const z = 3.2 + i * 1.0;
    caja(0.17, 3.43, 3.4, 3.49, z, z + 0.07, 'metal', 0x929da3);
  }
  for (let i = 0; i < 3; i++) {
    const z = 3.2 + i * 1.0;
    caja(3.43, 6.04, 3.4, 3.49, z, z + 0.07, 'metal', 0x929da3);
  }

  // Raised blue steel frame along the roof edge
  for (let i = 0; i < 5; i++) {
    const x = 0.1 + i * 1.48;
    caja(x, x + 0.08, 3.5, 3.88, 2.36, 2.44, 'metal', AZUL);
  }
  caja(0.05, 6.15, 3.87, 3.95, 2.36, 2.44, 'metal', AZUL);

  // ---------- Main facade behind the forecourt ----------
  const reja = (a0, a1, y0, y1) => {
    const n = Math.round((a1 - a0) / 0.16);
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0 - 0.02) * i / n;
      caja(x, x + 0.02, y0, y1, 2.27, 2.41, 'metal', NEGRO);
    }
    caja(a0, a1, y0 + 0.3, y0 + 0.33, 2.27, 2.41, 'metal', NEGRO);
    caja(a0, a1, y1 - 0.33, y1 - 0.3, 2.27, 2.41, 'metal', NEGRO);
  };
  ventana('frente', 0.35, 1.95, 1.0, 2.6, 2.4, { vidrio: VID, marco: AZUL, nx: 4, ny: 3 });
  reja(0.35, 1.95, 1.0, 2.6);
  // Entrance door with fanlight
  caja(2.25, 3.2, 0, 2.15, 2.33, 2.42, 'metal', AZOSC);
  ventana('frente', 2.25, 3.2, 2.17, 2.65, 2.4, { vidrio: VID, marco: AZUL, nx: 2 });
  ventana('frente', 3.5, 4.7, 1.0, 2.6, 2.4, { vidrio: VID, marco: NEGRO, nx: 3, ny: 2 });
  reja(3.5, 4.7, 1.0, 2.6);
  ventana('frente', 5.2, 6.0, 1.0, 2.6, 2.4, { vidrio: VID, marco: AZUL, nx: 2, ny: 2 });

  // ---------- Forecourt and street fence ----------
  caja(0.02, 5.08, 0, 0.06, 0.05, 2.4, 'concreto', 0x9a978f);
  caja(0.02, 5.08, 0, 0.6, 0.02, 0.24, 'concreto', BLANCO);
  caja(4.9, 5.08, 0, 0.6, 0.24, 2.18, 'concreto', BLANCO);

  // Backing sheet and rails, front
  pano('frente', 0.05, 5.05, 0.6, 2.15, 0.17, 'metal', AZOSC);
  pano('fondo', 0.05, 5.05, 0.6, 2.15, 0.18, 'metal', AZOSC);
  for (const y of [0.68, 1.4, 2.1]) {
    caja(0.04, 5.06, y, y + 0.05, 0.08, 0.18, 'metal', AZUL);
  }
  // Pickets with dark spear tips
  const n = 40;
  for (let i = 0; i <= n; i++) {
    const x = 0.06 + i * (4.94 / n);
    caja(x, x + 0.04, 0.58, 2.28, 0.06, 0.1, 'metal', AZUL);
    cuad([x - 0.025, 2.28, 0.08], [x + 0.02, 2.22, 0.08], [x + 0.065, 2.28, 0.08], [x + 0.02, 2.45, 0.08], 'metal', NEGRO);
  }
  // Ornamental dark scroll band
  for (let i = 0; i < 20; i++) {
    const x = 0.09 + i * 0.247;
    cuad([x, 1.93, 0.05], [x + 0.1, 1.83, 0.05], [x + 0.2, 1.93, 0.05], [x + 0.1, 2.03, 0.05], 'metal', AZOSC);
  }
  caja(0.04, 5.06, 1.91, 1.95, 0.045, 0.1, 'metal', AZOSC);

  // Posts carrying the canopy; the middle pair marks the gate
  for (const x of [0.04, 1.85, 3.1, 4.96]) {
    caja(x, x + 0.1, 0.5, 3.0, 0.07, 0.19, 'metal', AZUL);
  }
  caja(2.02, 2.1, 1.2, 1.45, 0.03, 0.1, 'metal', NEGRO);

  // Side return of the fence
  pano('der', 0.2, 2.35, 0.6, 2.15, 5.0, 'metal', AZOSC);
  pano('izq', 0.2, 2.35, 0.6, 2.15, 4.99, 'metal', AZOSC);
  for (let i = 0; i < 14; i++) {
    const z = 0.28 + i * 0.14;
    caja(4.99, 5.04, 0.58, 2.3, z, z + 0.04, 'metal', AZUL);
  }
  caja(4.98, 5.05, 2.1, 2.15, 0.18, 2.4, 'metal', AZUL);

  // ---------- Blue canopy over the forecourt ----------
  caja(0.04, 5.06, 2.95, 3.07, 0.06, 0.18, 'metal', AZUL);
  for (let i = 0; i < 5; i++) {
    const x = 0.04 + i * 1.235;
    caja(x, x + 0.08, 2.97, 3.05, 0.12, 2.4, 'metal', AZUL);
  }
  inclinado(0.04, 5.06, 3.08, 0.06, 3.36, 2.4, 'metal', 0xb9cbd6);
  cuad([0.04, 3.07, 0.07], [5.06, 3.07, 0.07], [5.06, 3.34, 2.39], [0.04, 3.34, 2.39], 'metal', 0x8fa9ba);

  // Laundry sign at the right end of the fence
  caja(3.15, 5.06, 2.42, 2.97, 0.03, 0.09, 'metal', AZUL);
  aviso('frente', 3.18, 5.03, 2.45, 2.94, 0.02, 'LAVASECO', { fondo: 0xb8d3e6, tinta: 0xc4202b });

  // ---------- Patio side, right side and back ----------
  for (let i = 0; i < 3; i++) {
    const z = 7.1 + i * 2.2;
    ventana('der', z, z + 1.3, 1.0, 2.4, 3.55, { vidrio: VID, marco: AZUL, nx: 2 });
  }
  ventana('fondo', 4.2, 5.5, 1.0, 2.4, 6.35, { vidrio: VID, marco: AZUL, nx: 2 });
  ventana('fondo', 0.6, 1.8, 1.0, 2.3, 17.2, { vidrio: VID, marco: BLANCO, nx: 2 });
  pano('fondo', 2.3, 3.15, 0, 2.1, 17.23, 'metal', AZOSC);
}
