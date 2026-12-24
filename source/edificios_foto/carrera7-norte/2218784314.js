export const medidas = { ancho: 12.9, fondo: 10.3, alto: 10.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcfc3a9, CREMA2 = 0xc4b89e, JUNTA = 0x9d927c;
  const OCRE = 0x8f7550, OCRE2 = 0x7d6545, LAD = 0xa0694c, PIEDRA = 0xb09a74;
  const NEGRO = 0x25272a, MADERA = 0x5e3b28, VIGA = 0xa87443, PISO = 0x8f8a80;
  const VID = 0x6f7c84, VCLARO = 0xa9bcc4;
  const vent = { vidrio: VID, marco: NEGRO };

  // ---------- Main volumes ----------
  caja(0.1, 9.4, 0, 8.2, 2.65, 10.2, 'liso', CREMA);
  caja(9.4, 12.8, 0, 8.2, 2.65, 9.0, 'liso', CREMA);
  techo(0.3, 9.4, 2.7, 10.0, 8.22, 'concreto', PISO);
  techo(9.4, 12.6, 2.7, 8.8, 8.22, 'concreto', PISO);

  // Stone-coloured base
  caja(0.1, 8.3, 0, 2.5, 2.4, 2.65, 'concreto', PIEDRA);

  // Projecting upper band and terrace parapets
  caja(0.1, 8.3, 7.4, 9.0, 2.4, 2.65, 'liso', CREMA);
  caja(0.1, 0.3, 8.2, 9.0, 2.65, 10.2, 'liso', CREMA);
  caja(0.3, 9.4, 8.2, 9.0, 10.0, 10.2, 'liso', CREMA);
  caja(9.2, 9.4, 8.2, 9.0, 9.0, 10.0, 'liso', CREMA);
  caja(9.4, 12.6, 8.2, 9.0, 8.8, 9.0, 'liso', CREMA);
  // Higher party wall on the right
  caja(12.55, 12.8, 8.2, 10.3, 2.65, 9.0, 'liso', CREMA2);

  // Horizontal joints
  pano('frente', 0.1, 8.3, 8.28, 8.31, 2.385, 'liso', JUNTA);
  pano('izq', 2.4, 10.2, 8.28, 8.31, 0.085, 'liso', JUNTA);
  pano('izq', 2.65, 10.2, 7.4, 7.43, 0.085, 'liso', JUNTA);
  pano('izq', 2.65, 10.2, 4.3, 4.33, 0.085, 'liso', JUNTA);

  // ---------- Left wing, upper storey ----------
  caja(0.1, 6.6, 4.3, 5.45, 2.57, 2.65, 'ladrillo', LAD);
  ventana('frente', 0.14, 0.5, 5.5, 7.3, 2.65, vent);
  ventana('frente', 1.05, 3.9, 5.5, 7.3, 2.65, { vidrio: VID, marco: NEGRO, grosor: 0.1 });
  caja(1.32, 1.38, 5.55, 7.25, 2.58, 2.65, 'metal', NEGRO);
  caja(3.52, 3.58, 5.55, 7.25, 2.58, 2.65, 'metal', NEGRO);
  ventana('frente', 4.3, 5.0, 5.5, 7.3, 2.65, vent);

  // Timber louvre next to the brown volume
  pano('frente', 6.7, 8.3, 4.9, 7.35, 2.63, 'liso', 0x2c1f19);
  for (let i = 0; i < 16; i++) {
    const y = 4.93 + i * 0.15;
    caja(6.7, 8.3, y, y + 0.09, 2.54, 2.65, 'liso', MADERA);
  }
  caja(6.66, 6.73, 4.88, 7.4, 2.52, 2.65, 'liso', MADERA);
  caja(7.47, 7.53, 4.88, 7.4, 2.52, 2.65, 'liso', MADERA);

  // Lower storey, behind the hedge
  ventana('frente', 0.9, 3.7, 2.65, 4.1, 2.65, { vidrio: VID, marco: NEGRO, nx: 3 });
  ventana('frente', 4.6, 7.2, 2.65, 4.1, 2.65, { vidrio: VID, marco: NEGRO, nx: 3 });

  // ---------- Projecting brown volume ----------
  caja(8.3, 12.8, 0, 2.5, 0, 2.65, 'concreto', PIEDRA);
  caja(8.3, 12.8, 2.5, 5.0, 0, 2.65, 'liso', OCRE);
  caja(8.3, 12.8, 5.0, 8.6, 0.45, 2.65, 'liso', OCRE);
  caja(8.3, 8.6, 5.0, 8.6, 0, 0.45, 'liso', OCRE);
  caja(12.35, 12.8, 5.0, 8.6, 0, 0.45, 'liso', OCRE);
  caja(8.3, 12.8, 8.6, 9.0, 0, 2.65, 'liso', OCRE);
  techo(8.45, 12.65, 0.15, 2.5, 9.01, 'concreto', PISO);
  // Upper glazed strip, beam and large window
  ventana('frente', 8.6, 12.35, 8.15, 8.58, 0.45, { vidrio: VID, marco: NEGRO, nx: 3 });
  caja(8.6, 12.35, 7.5, 8.1, 0.2, 0.45, 'liso', OCRE2);
  ventana('frente', 8.6, 12.35, 5.02, 7.48, 0.45, { vidrio: VID, marco: NEGRO, grosor: 0.09, nx: 3 });
  caja(8.65, 12.3, 5.5, 5.56, 0.37, 0.45, 'metal', NEGRO);
  ventana('frente', 9.2, 11.9, 2.75, 4.3, 0, { vidrio: VID, marco: NEGRO, nx: 3 });
  // Joint on the visible side
  pano('izq', 0, 2.4, 5.0, 5.03, 8.285, 'liso', OCRE2);

  // ---------- Left facade ----------
  ventana('izq', 5.7, 6.1, 5.3, 6.9, 0.1, vent);
  ventana('izq', 6.7, 8.1, 5.3, 6.9, 0.1, { vidrio: VID, marco: NEGRO, nx: 2 });
  ventana('izq', 4.2, 5.4, 2.7, 4.0, 0.1, { vidrio: VID, marco: NEGRO, nx: 2 });
  ventana('izq', 7.0, 8.2, 2.7, 4.0, 0.1, { vidrio: VID, marco: NEGRO, nx: 2 });

  // ---------- Back ----------
  for (const y of [2.7, 5.5]) {
    ventana('fondo', 0.9, 3.1, y, y + 1.6, 10.2, { vidrio: VID, marco: NEGRO, nx: 3 });
    ventana('fondo', 4.0, 5.2, y, y + 1.6, 10.2, { vidrio: VID, marco: NEGRO, nx: 2 });
    ventana('fondo', 6.1, 8.5, y, y + 1.6, 10.2, { vidrio: VID, marco: NEGRO, nx: 3 });
    ventana('fondo', 10.1, 12.1, y, y + 1.6, 9.0, { vidrio: VID, marco: NEGRO, nx: 2 });
  }
  caja(4.1, 5.1, 0, 2.15, 10.2, 10.26, 'liso', MADERA);
  pano('fondo', 0.1, 9.4, 4.75, 4.79, 10.215, 'liso', JUNTA);

  // ---------- Terrace railings ----------
  baranda('frente', 0.15, 8.3, 9.0, 2.5, { alto: 0.28, color: NEGRO, cada: 1.3 });
  baranda('izq', 2.5, 10.1, 9.0, 0.2, { alto: 0.28, color: NEGRO, cada: 1.3 });
  baranda('izq', 4.2, 9.6, 8.2, 0.6, { alto: 1.65, color: 0xb8c2c4, vidrio: VCLARO });
  baranda('fondo', 0.3, 9.3, 9.0, 10.1, { alto: 0.28, color: NEGRO, cada: 1.5 });

  // ---------- Steel, timber and glass pergola ----------
  const pergola = (x0, x1, y, z0, z1, n) => {
    // posts
    for (const x of [x0 + 0.15, x1 - 0.27]) {
      for (const z of [z0 + 0.6, z1 - 0.3]) {
        caja(x, x + 0.12, 8.2, y, z, z + 0.12, 'metal', NEGRO);
      }
    }
    // main beams
    caja(x0, x1, y - 0.04, y + 0.14, z0 + 0.6, z0 + 0.72, 'metal', NEGRO);
    caja(x0, x1, y - 0.04, y + 0.14, z1 - 0.3, z1 - 0.18, 'metal', NEGRO);
    // rafters
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - 0.08) * i / n;
      caja(x, x + 0.08, y, y + 0.16, z0, z1, 'metal', NEGRO);
    }
    // timber battens under the rafters
    for (let k = 0; k < 4; k++) {
      const z = z0 + 1.2 + k * (z1 - z0 - 1.9) / 3;
      caja(x0 + 0.05, x1 - 0.05, y - 0.08, y + 0.01, z, z + 0.09, 'liso', VIGA);
    }
    // glass strips, leaving part of the structure open
    for (let i = 0; i < n; i++) {
      const w = (x1 - x0 - 0.08) / n;
      const x = x0 + w * i;
      caja(x + 0.04, x + w - 0.1, y + 0.15, y + 0.18, z0 + 0.1, z1 - 0.1, 'vidrio', VCLARO);
    }
  };
  pergola(3.9, 8.3, 10.35, 2.9, 7.4, 5);
  pergola(8.2, 12.5, 10.72, 2.75, 7.4, 5);
  // Glass screen on the terrace beside the brown volume
  baranda('frente', 8.5, 12.5, 8.2, 2.8, { alto: 1.75, color: NEGRO, vidrio: VCLARO });
}
