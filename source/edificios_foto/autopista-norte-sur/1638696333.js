export const medidas = { ancho: 13.6, fondo: 29.0, alto: 24.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x68696e, GRIS2 = 0x5c5d63, JUNTA = 0x3f4045, OSCURO = 0x37373c;
  const BLANCO = 0xe4e7ea, VID = 0x2b3754, VID2 = 0x2c334b, MONT = 0x1d2438;
  const CHAPA = 0xcfd2cb, CHAPA2 = 0xb9bdb7, ESMERIL = 0x93a1a6, ALU = 0xc3c8ca;
  const FT = 11.1;      // top of the projecting grey frame
  const AT = 23.6;      // roof slab
  const ZG = 0.25;      // glass plane
  const ZB = 0.95;      // recessed ground floor plane

  // ---------- MASSING ----------
  caja(0.1, 13.5, 0, 3.3, ZB, 28.9, 'liso', OSCURO);
  caja(0.1, 13.5, 3.3, FT, 0.3, 28.9, 'concreto', 0x85868a);
  caja(0.1, 12.8, FT, AT, 0.3, 28.9, 'liso', CHAPA);

  // ---------- PROJECTING GREY FRAME ----------
  caja(0, 13.6, 3.3, 4.15, 0, 1.2, 'liso', GRIS);
  caja(0, 13.6, 10.6, FT, 0, 1.2, 'liso', GRIS);
  caja(0, 0.8, 4.15, 10.6, 0, 1.2, 'liso', GRIS);
  caja(3.9, 5.4, 4.15, 10.6, 0, 0.4, 'liso', GRIS);
  caja(13.0, 13.6, 4.15, 10.6, 0, 1.2, 'liso', GRIS);
  // soffits
  cuad([0, 3.3, 0], [13.6, 3.3, 0], [13.6, 3.3, 1.2], [0, 3.3, 1.2], 'liso', GRIS2);
  cuad([0.8, 10.6, 0], [13.0, 10.6, 0], [13.0, 10.6, 0.3], [0.8, 10.6, 0.3], 'liso', GRIS2);

  // cladding joints
  const jh = (a0, a1, y) => pano('frente', a0, a1, y - 0.012, y + 0.012, -0.012, 'liso', JUNTA);
  const jv = (x, y0, y1) => pano('frente', x - 0.012, x + 0.012, y0, y1, -0.012, 'liso', JUNTA);
  jh(0, 13.6, 3.72);
  jh(0, 13.6, 4.15);
  jh(0, 13.6, 10.6);
  for (let i = 1; i < 11; i++) {
    const x = i * 13.6 / 11;
    jv(x, 3.3, 4.13);
    jv(x, 10.62, FT);
  }
  for (let i = 1; i < 8; i++) {
    const y = 4.15 + i * 6.45 / 8;
    jh(0, 0.8, y);
    jh(3.9, 5.4, y);
    jh(13.0, 13.6, y);
    pano('izq', 0, 1.2, y - 0.012, y + 0.012, -0.004 + 0.004, 'liso', JUNTA);
  }

  // ---------- CURTAIN WALL HELPERS ----------
  const cristal = (a0, a1, y0, y1, n, color) => {
    pano('frente', a0, a1, y0, y1, ZG, 'vidrio', color);
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      pano('frente', x - 0.018, x + 0.018, y0, y1, ZG - 0.015, 'metal', MONT);
    }
  };
  const banda = (a0, a1, y, n) => {
    caja(a0, a1, y, y + 0.08, ZG - 0.1, ZG + 0.05, 'metal', BLANCO);
    caja(a0, a1, y + 0.33, y + 0.41, ZG - 0.1, ZG + 0.05, 'metal', BLANCO);
    for (let i = 0; i <= n; i++) {
      const x = Math.min(a1 - 0.06, Math.max(a0, a0 + (a1 - a0) * i / n - 0.03));
      caja(x, x + 0.06, y + 0.08, y + 0.33, ZG - 0.09, ZG + 0.05, 'metal', BLANCO);
    }
  };

  // ---------- LOWER GLASS (inside the frame) ----------
  const bandasBajas = [5.95, 7.35, 9.45];
  const paños = [[0.8, 3.9, 3], [5.4, 13.0, 7]];
  for (const [a0, a1, n] of paños) {
    cristal(a0, a1, 4.15, 10.6, n, VID2);
    for (const y of bandasBajas) banda(a0, a1, y, n);
    // white perimeter
    caja(a0, a1, 4.15, 4.23, ZG - 0.16, ZG + 0.05, 'metal', BLANCO);
    caja(a0, a1, 10.52, 10.6, ZG - 0.16, ZG + 0.05, 'metal', BLANCO);
    caja(a0, a0 + 0.07, 4.23, 10.52, ZG - 0.16, ZG + 0.05, 'metal', BLANCO);
    caja(a1 - 0.07, a1, 4.23, 10.52, ZG - 0.16, ZG + 0.05, 'metal', BLANCO);
    // operable vents in alternate cells
    const w = (a1 - a0) / n;
    for (const y of bandasBajas) {
      if (y === 7.35) continue;
      for (let i = 1; i < n; i += 2) {
        ventana('frente', a0 + i * w + 0.03, a0 + (i + 1) * w - 0.03, y + 0.04, y + 0.37, ZG - 0.09,
          { vidrio: VID2, marco: BLANCO, grosor: 0.06, saliente: 0.04 });
      }
    }
  }
  // small windows in the central pier
  for (const y of [5.95, 9.45]) {
    ventana('frente', 3.92, 4.3, y + 0.04, y + 0.38, 0, { vidrio: 0x1c2233, marco: OSCURO, grosor: 0.03, saliente: 0.02 });
    ventana('frente', 4.3, 5.38, y + 0.02, y + 0.4, 0, { vidrio: 0x1c2233, marco: BLANCO, grosor: 0.05, saliente: 0.05 });
  }
  // open awning sashes
  const abierta = (a0, a1, y, z) => {
    cuad([a0, y + 0.38, z], [a1, y + 0.38, z], [a1, y + 0.1, z - 0.3], [a0, y + 0.1, z - 0.3], 'metal', BLANCO);
    cuad([a0 + 0.07, y + 0.36, z - 0.035], [a1 - 0.07, y + 0.36, z - 0.035],
         [a1 - 0.07, y + 0.15, z - 0.26], [a0 + 0.07, y + 0.15, z - 0.26], 'vidrio', 0x56627c);
  };
  abierta(4.32, 5.36, 5.95, -0.03);
  abierta(10.85, 11.9, 5.95, 0.14);

  // ---------- UPPER CURTAIN WALL: 5 storeys ----------
  cristal(0.1, 12.8, FT, AT, 12, VID);
  for (let k = 0; k <= 5; k++) {
    const y = 11.13 + 2.4 * k;
    banda(0.1, 12.8, y, 12);
    // glass return on the left corner
    pano('izq', 0.25, 1.2, y + 0.03, y + 0.06, 0.05, 'metal', BLANCO);
    pano('izq', 0.25, 1.2, y + 0.35, y + 0.38, 0.05, 'metal', BLANCO);
  }
  pano('izq', 0.25, 1.2, FT, AT, 0.07, 'vidrio', VID);
  pano('der', 0.25, 1.2, FT, AT, 12.83, 'vidrio', VID);
  caja(0.05, 0.1, FT, AT, 1.2, 1.28, 'metal', OSCURO);

  // ---------- TOP: grey crown and roof ----------
  caja(0, 12.95, 23.58, 24.7, 0, 1.1, 'liso', 0x686d73);
  cuad([0, 23.58, 0], [12.95, 23.58, 0], [12.95, 23.58, 0.3], [0, 23.58, 0.3], 'liso', OSCURO);
  for (let i = 1; i < 10; i++) jvTop(i * 1.295);
  function jvTop(x) {
    pano('frente', x - 0.012, x + 0.012, 23.6, 24.7, -0.012, 'liso', JUNTA);
  }
  techo(0.1, 12.8, 1.1, 28.9, AT + 0.02, 'concreto', 0x85868a);
  caja(0, 0.3, 23.25, 23.95, 1.1, 28.95, 'metal', 0x474b50);
  caja(12.6, 12.9, 23.25, 23.95, 1.1, 28.95, 'metal', 0x474b50);
  caja(0.3, 12.6, 23.25, 23.95, 28.65, 28.95, 'metal', 0x474b50);
  caja(7.6, 11.6, AT, 24.65, 17, 22, 'concreto', 0x8c8d8e);
  caja(2.2, 4.0, AT, 24.4, 12, 13.6, 'metal', 0xa9adaf);
  caja(2.2, 4.0, AT, 24.4, 14.6, 16.2, 'metal', 0xa9adaf);

  // ---------- LEFT SIDE: white ribbed cladding over party wall ----------
  for (let i = 1; i <= 34; i++) {
    const z = 1.28 + i * 0.8;
    caja(0.04, 0.1, FT, 23.25, z - 0.05, z + 0.05, 'metal', CHAPA2);
  }
  caja(0.03, 0.1, FT, FT + 0.2, 1.28, 28.9, 'metal', 0x6d7175);

  // ---------- RIGHT SIDE: grey panelled wall with a few rear windows ----------
  pano('der', 1.2, 28.9, FT, 23.25, 12.82, 'liso', GRIS);
  for (let k = 1; k < 10; k++) {
    const y = FT + k * 1.2;
    pano('der', 1.2, 28.9, y - 0.015, y + 0.015, 12.835, 'liso', JUNTA);
  }
  for (let i = 1; i < 12; i++) {
    const z = 1.2 + i * 27.7 / 12;
    pano('der', z - 0.015, z + 0.015, FT, 23.25, 12.835, 'liso', JUNTA);
  }
  for (let k = 0; k < 5; k++) {
    const y = 11.13 + 2.4 * k;
    for (const z of [12, 17.5, 23]) {
      ventana('der', z, z + 2, y + 0.8, y + 2.1, 12.84, { vidrio: VID, marco: BLANCO, nx: 2 });
    }
  }

  // ---------- BACK ----------
  for (let k = 0; k < 5; k++) {
    const y = 11.13 + 2.4 * k;
    rejilla(0.7, 12.2, y + 0.75, y + 2.15, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 28.9, { vidrio: VID, marco: BLANCO, nx: 2 });
    }, { margenX: 0.2, margenY: 0 });
  }
  for (const y of [4.5, 8.0]) {
    rejilla(0.7, 12.9, y, y + 1.6, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 28.9, { vidrio: VID2, marco: BLANCO, nx: 2 });
    }, { margenX: 0.2, margenY: 0 });
  }
  ventana('fondo', 2, 5, 0.9, 2.6, 28.9, { vidrio: VID2, marco: ALU, nx: 3 });
  caja(9, 10.2, 0, 2.3, 28.85, 28.95, 'metal', 0x55585c);

  // ---------- GROUND FLOOR ----------
  // side returns of the porch
  caja(0, 0.12, 0, 3.3, 0.9, 1.4, 'liso', OSCURO);
  caja(13.48, 13.6, 0, 3.3, 0.9, 1.4, 'liso', OSCURO);
  // dark panel joints on the piers
  for (const [a0, a1] of [[0.12, 1.05], [5.45, 6.1], [12.7, 13.48]]) {
    for (let k = 1; k < 5; k++) {
      pano('frente', a0, a1, k * 0.66 - 0.01, k * 0.66 + 0.01, ZB - 0.012, 'liso', 0x232327);
    }
  }
  const vitrina = (a0, a1, color) => {
    ventana('frente', a0, a1, 0.08, 2.72, ZB, { vidrio: color, marco: ALU, grosor: 0.06, saliente: 0.06 });
    ventana('frente', a0, a1, 2.72, 3.26, ZB, { vidrio: color, marco: ALU, grosor: 0.06, saliente: 0.06 });
  };
  vitrina(1.05, 2.95, ESMERIL);
  vitrina(2.95, 4.5, ESMERIL);
  vitrina(4.5, 5.45, ESMERIL);
  vitrina(6.1, 8.45, ESMERIL);
  vitrina(10.6, 12.7, ESMERIL);
  // left glass door
  caja(1.98, 2.01, 0.12, 2.68, ZB - 0.05, ZB, 'metal', 0x6f7a7e);
  caja(1.86, 1.9, 0.85, 1.55, ZB - 0.1, ZB, 'metal', 0xd8dcde);
  caja(2.09, 2.13, 0.85, 1.55, ZB - 0.1, ZB, 'metal', 0xd8dcde);
  // main entrance: double glass door
  ventana('frente', 8.5, 10.6, 0.05, 2.72, ZB, { vidrio: 0x3c4a54, marco: ALU, grosor: 0.05, saliente: 0.06, nx: 2 });
  caja(9.4, 9.44, 0.8, 1.7, ZB - 0.12, ZB, 'metal', 0xdfe3e5);
  caja(9.66, 9.7, 0.8, 1.7, ZB - 0.12, ZB, 'metal', 0xdfe3e5);
  // address sign over the door
  caja(8.5, 10.6, 2.72, 3.26, ZB - 0.05, ZB, 'liso', 0x4b5257);
  aviso('frente', 8.56, 10.54, 2.8, 3.18, ZB - 0.06, 'Av Cra 45 # 106-15', { fondo: 0x4b5257, tinta: 0xe9edef });
  // logo on the door glass
  caja(9.75, 10.5, 1.42, 1.72, ZB - 0.05, ZB, 'liso', 0x8f9ba0);
  aviso('frente', 9.76, 10.49, 1.43, 1.71, ZB - 0.06, 'MESSATI', { fondo: 0x8f9ba0, tinta: 0x20262b });
  // small plaques on the left pier
  for (const y of [1.75, 2.35]) {
    caja(0.5, 0.86, y, y + 0.17, ZB - 0.03, ZB, 'liso', 0xe6e4e2);
    pano('frente', 0.53, 0.61, y + 0.04, y + 0.13, ZB - 0.04, 'liso', 0xb5434a);
  }
}
