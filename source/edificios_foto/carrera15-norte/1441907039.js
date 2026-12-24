export const medidas = { ancho: 20.1, fondo: 25.1, alto: 21 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 20.1, D = 25.1, H = 21;
  const ALU = 0xbcc0c4, ALU2 = 0xa9adb2, JUNTA = 0x74787d, OSC = 0x55565c, NEGRO = 0x2b2d31;
  const MURO = 0x9b9c9c, MARCO = 0x4b7584;
  const GX0 = 1.5, GX1 = 18.2, GZ = -0.9, GY0 = 4.4;
  const EX0 = 8.9, EX1 = 13.5, EZ = 6.5, EH = 4.0;
  const TER = 17.3, FF = 2.0;

  // ---------- massing ----------
  caja(0.02, EX0, 0, EH, 0, EZ, 'liso', MURO);
  caja(EX1, W - 0.02, 0, EH, 0, EZ, 'liso', MURO);
  caja(0.02, W - 0.02, 0, EH, EZ, D, 'concreto', MURO);
  caja(0.02, W - 0.02, EH, TER, 0, D, 'concreto', MURO);
  // recessed top storey
  caja(0.02, W - 0.02, TER, 20.3, FF, D, 'concreto', MURO);
  // aluminium portal frame at the top
  caja(0.02, GX0, TER, H, 0, FF, 'metal', ALU);
  caja(GX1, W - 0.02, TER, H, 0, FF, 'metal', ALU);
  caja(GX0, GX1, 19.9, H, 0, FF, 'metal', ALU);

  // aluminium cladding of the side columns, front and returns
  pano('frente', 0.02, GX0, 0, H, -0.012, 'metal', ALU);
  pano('frente', GX1, W - 0.02, 0, H, -0.012, 'metal', ALU);
  pano('izq', 0, FF, 0, H, 0.012, 'metal', ALU2);
  pano('der', 0, FF, 0, H, W - 0.012, 'metal', ALU2);
  for (let i = 1; i < 26; i++) {
    const y = i * 0.81;
    if (y > H - 0.1) break;
    pano('frente', 0.02, GX0, y - 0.015, y + 0.015, -0.022, 'liso', JUNTA);
    pano('frente', GX1, W - 0.02, y - 0.015, y + 0.015, -0.022, 'liso', JUNTA);
    pano('izq', 0, FF, y - 0.015, y + 0.015, 0.004, 'liso', JUNTA);
    pano('der', 0, FF, y - 0.015, y + 0.015, W - 0.004, 'liso', JUNTA);
  }
  // top beam joints
  for (let i = 0; i <= 11; i++) {
    const x = GX0 + (GX1 - GX0) * i / 11;
    pano('frente', x - 0.015, x + 0.015, 19.9, H, -0.02, 'liso', JUNTA);
  }

  // ---------- projecting curtain wall ----------
  caja(GX0, GX1, GY0, TER, GZ, 0, 'liso', 0x3a6474);
  const filas = [];
  let y = GY0;
  for (let f = 0; f < 4; f++) {
    filas.push([y, y + 0.68, 0, f]);
    filas.push([y + 0.68, y + 1.36, 1, f]);
    filas.push([y + 1.36, y + 3.2, 2, f]);
    y += 3.2;
  }
  const yS = y;        // 17.2
  const yB = yS + 0.65;
  const yT = yB + 0.8; // top of the glass balustrade
  const N = 11, paso = (GX1 - GX0) / N;
  const bajos = [0x4d94ae, 0x5aa3bb, 0x468ba6];
  const medios = [0x4a8fa9, 0x3f829d, 0x5599b1];
  const altos = [
    [0x4c8dab, 0x5a9ab4, 0x437f9d],
    [0x5398b8, 0x4a8dae, 0x64a7c2],
    [0x8accdc, 0x9ad8e4, 0x5fabc4],
    [0x72bcd2, 0x8ccfde, 0x58a5c0]
  ];
  for (let r = 0; r < filas.length; r++) {
    const [a, b, t, f] = filas[r];
    for (let i = 0; i < N; i++) {
      const k = (i * 5 + r * 7 + ((i * i + f) % 4)) % 3;
      const c = t === 0 ? bajos[k] : t === 1 ? medios[k] : altos[f][k];
      pano('frente', GX0 + i * paso, GX0 + (i + 1) * paso, a, b, GZ - 0.012, 'vidrio', c);
    }
    const cs = t === 2 ? 0x6fb0c4 : 0x5597ad;
    pano('izq', GZ, 0, a, b, GX0 - 0.012, 'vidrio', cs);
    pano('der', GZ, 0, a, b, GX1 + 0.012, 'vidrio', cs);
  }
  // glass upstand and balustrade in front of the terrace
  caja(GX0, GX1, yS, yB, GZ, GZ + 0.06, 'vidrio', 0x5aa6bf);
  caja(GX0, GX1, yB, yT, GZ, GZ + 0.06, 'vidrio', 0x86cbdc);
  caja(GX0, GX0 + 0.06, yS, yT, GZ + 0.06, 0, 'vidrio', 0x7cc2d5);
  caja(GX1 - 0.06, GX1, yS, yT, GZ + 0.06, 0, 'vidrio', 0x7cc2d5);
  // mullions
  for (let i = 0; i <= N; i++) {
    const x = Math.min(GX1 - 0.02, Math.max(GX0 + 0.02, GX0 + i * paso));
    caja(x - 0.02, x + 0.02, GY0, yT, GZ - 0.035, GZ, 'metal', MARCO);
  }
  const lineas = filas.map(q => q[0]).concat([yS, yB, yT - 0.02]);
  for (const l of lineas) {
    caja(GX0, GX1, l - 0.018, l + 0.018, GZ - 0.03, GZ, 'metal', MARCO);
    pano('izq', GZ, 0, l - 0.018, l + 0.018, GX0 - 0.02, 'metal', MARCO);
    pano('der', GZ, 0, l - 0.018, l + 0.018, GX1 + 0.02, 'metal', MARCO);
  }
  // metal lip and dark soffit with downlights
  caja(GX0 - 0.03, GX1 + 0.03, GY0 - 0.08, GY0 + 0.05, GZ - 0.05, 0, 'metal', 0x8d9296);
  caja(GX0, GX1, GY0 - 0.1, GY0 - 0.07, GZ + 0.05, 0, 'liso', NEGRO);
  for (let i = 0; i < 7; i++) {
    const x = 2.7 + i * 2.38;
    caja(x - 0.07, x + 0.07, GY0 - 0.12, GY0 - 0.09, -0.52, -0.38, 'liso', 0xf4f0de);
  }

  // ---------- recessed top storey ----------
  techo(GX0, GX1, GZ + 0.06, FF, TER + 0.01, 'concreto', 0x8f8f8c);
  for (let i = 0; i < N; i++) {
    ventana('frente', GX0 + i * paso, GX0 + (i + 1) * paso, TER + 0.05, 19.88, FF,
      { vidrio: i % 3 === 1 ? 0x67b4d2 : 0x3f8fb4, marco: 0x39505c, grosor: 0.05 });
  }

  // ---------- ground floor ----------
  caja(GX0, EX0 - 0.2, 0, GY0 - 0.1, -0.04, 0, 'metal', 0x6d6e75);
  caja(EX1, GX1, 0, GY0 - 0.1, -0.04, 0, 'metal', 0x7b7d83);
  caja(GX0, GX1, EH, GY0 - 0.1, -0.06, 0, 'metal', 0x3b3c41);

  // slate plinth
  caja(GX0, EX0 - 0.2, 0, 0.6, -0.12, 0, 'concreto', 0x6b655f);
  const lajas = [0x77706a, 0x8a6a55, 0x5d6063, 0x94806c, 0x6a5b52, 0x7b7f7e, 0x54575c];
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 16; i++) {
      const a = GX0 + i * 0.45;
      pano('frente', a + 0.01, a + 0.44, j * 0.2 + 0.008, j * 0.2 + 0.192, -0.13, 'concreto',
        lajas[(i * 3 + j * 5 + (i * j) % 4) % 7]);
    }
  }

  // two shop windows: dark clear glass above, frosted glass below
  const vit = (a, m, b) => {
    for (const [p, q] of [[a, m], [m, b]]) {
      ventana('frente', p, q, 2.85, 3.95, -0.04, { vidrio: 0x2e3d41, marco: 0x24272a, grosor: 0.05 });
      ventana('frente', p, q, 0.62, 2.85, -0.04, { vidrio: 0xcfd6d6, marco: 0x24272a, grosor: 0.05 });
    }
  };
  vit(1.58, 3.4, 5.2);
  vit(5.95, 6.9, 8.65);
  // small plates on the pillars
  caja(0.75, 0.98, 1.6, 1.85, -0.04, 0, 'liso', 0xe8e8e4);
  caja(0.85, 1.05, 0.85, 1.0, -0.04, 0, 'liso', 0xe8e8e4);
  caja(5.45, 5.7, 1.6, 1.85, -0.07, 0, 'liso', 0xe8e8e4);

  // entrance recess
  caja(EX0 - 0.2, EX0, 0, EH, -0.14, 0.1, 'metal', 0xc3c7ca);
  caja(EX0, EX1, 0, 0.3, 0.1, EZ, 'concreto', 0x55524f);
  caja(EX0, EX1, 0, 0.15, -0.25, 0.1, 'concreto', 0x6b6763);
  caja(EX0, EX1, EH - 0.05, EH, 0, EZ, 'liso', 0xe6e4dc);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) {
    const x = 10.3 + i * 1.8, z = 1.2 + j * 1.9;
    caja(x - 0.08, x + 0.08, EH - 0.07, EH - 0.04, z - 0.08, z + 0.08, 'liso', 0xfff6d8);
  }
  pano('der', 0.1, EZ, 0.3, EH - 0.05, EX0 + 0.01, 'liso', NEGRO);
  pano('izq', 0.1, EZ, 0.3, EH - 0.05, EX1 - 0.01, 'liso', NEGRO);
  for (let i = 0; i < 5; i++) {
    const a = 0.3 + i * 1.22, b = a + 1.22;
    // left wall: dark panel above, glass below, silver posts
    ventana('der', a, b, 0.35, 2.9, EX0 + 0.01, { vidrio: 0x3c4a4e, marco: 0x8f9598, grosor: 0.05 });
    caja(EX0, EX0 + 0.14, 0.3, 2.95, b - 0.05, b + 0.03, 'metal', 0xb9bec1);
    // right wall: full-height glazing with fins
    ventana('izq', a, b, 0.35, 2.0, EX1 - 0.01, { vidrio: 0x4a5a5f, marco: 0x9da3a6, grosor: 0.05 });
    ventana('izq', a, b, 2.0, 2.45, EX1 - 0.01, { vidrio: 0xc9d0d0, marco: 0x9da3a6, grosor: 0.04 });
    ventana('izq', a, b, 2.45, 3.9, EX1 - 0.01, { vidrio: 0x3a494e, marco: 0x9da3a6, grosor: 0.05 });
    caja(EX1 - 0.16, EX1, 0.3, 3.95, b - 0.05, b + 0.03, 'metal', 0xc0c5c8);
  }
  // back of the lobby: frosted glass doors and transom
  pano('frente', EX0, EX1, 0.3, EH - 0.05, EZ - 0.01, 'liso', NEGRO);
  rejilla(EX0 + 0.1, EX1 - 0.1, 0.32, 2.5, 4, 1, (a, b, c, d, i) => {
    ventana('frente', a, b, c, d, EZ - 0.01,
      { vidrio: i === 1 || i === 2 ? 0xbcc6c6 : 0x4c5b5f, marco: 0xa4aaad, grosor: 0.05 });
  });
  ventana('frente', EX0 + 0.1, EX1 - 0.1, 2.5, 3.9, EZ - 0.01,
    { vidrio: 0x3d4d52, marco: 0xa4aaad, grosor: 0.05, nx: 4 });

  // louvred garage gate
  const P0 = 14.15, P1 = 18.05;
  caja(P0, P1, 0.02, 3.98, -0.06, 0, 'metal', 0x6f7478);
  for (let i = 0; i < 40; i++) {
    const a = 0.05 + i * 0.098;
    caja(P0 + 0.04, P1 - 0.04, a, a + 0.058, -0.1, -0.06, 'metal', 0xc3c7c9);
  }
  caja(P0, P0 + 0.05, 0, 4, -0.12, 0, 'metal', 0x8b9094);
  caja(P1 - 0.05, P1, 0, 4, -0.12, 0, 'metal', 0x8b9094);
  caja(P0, P1, 2.12, 2.17, -0.11, -0.05, 'metal', 0x858a8e);
  caja(16.0, 16.6, 1.44, 1.64, -0.12, -0.05, 'liso', 0xe9e4c8);
  aviso('frente', 16.0, 16.6, 1.44, 1.64, -0.13, 'NO PARQUEAR', { fondo: 0xf0e6b0, tinta: 0x222222 });

  // stone base and fittings on the right column
  caja(GX1, W - 0.02, 0, 0.55, -0.06, 0, 'concreto', 0x77787a);
  caja(19.3, 19.55, 0.65, 0.85, -0.04, 0, 'liso', 0xe4e4e0);
  caja(18.8, 19.0, 0.6, 0.78, -0.16, 0, 'metal', 0x7a6a55);

  // vertical BASIK 110 sign
  const letras = ['B', 'A', 'S', 'I', 'K'];
  for (let i = 0; i < 5; i++) {
    const t = 4.08 - i * 0.31;
    aviso('frente', 18.85, 19.25, t - 0.31, t, -0.035, letras[i], { fondo: ALU, tinta: 0x7d8186 });
  }
  aviso('frente', 18.75, 19.35, 2.24, 2.5, -0.035, '110', { fondo: ALU, tinta: 0x62666b });
  caja(18.65, 19.45, 2.12, 2.17, -0.035, 0, 'metal', 0x7d8186);

  // ---------- party walls: slab lines ----------
  for (let f = 0; f <= 4; f++) {
    const l = GY0 + f * 3.2 - 0.1;
    pano('izq', FF, D, l - 0.1, l + 0.1, 0.01, 'concreto', 0x868786);
    pano('der', FF, D, l - 0.1, l + 0.1, W - 0.01, 'concreto', 0x868786);
  }

  // ---------- rear facade ----------
  for (let f = 0; f < 5; f++) {
    const b = GY0 + f * 3.2;
    rejilla(1.2, W - 1.2, b + 0.9, Math.min(b + 2.7, 20), 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, D - 0.06, { vidrio: 0x5d8fa1, marco: 0x5b6266, nx: 2, saliente: 0.05 });
    }, { margenX: 0.2, margenY: 0 });
  }
  ventana('fondo', 2, 8, 0.9, 3.2, D - 0.06, { vidrio: 0x4d6a74, marco: 0x5b6266, nx: 4, saliente: 0.05 });
  ventana('fondo', 12, 14, 0.05, 2.5, D - 0.06, { vidrio: 0x4d6a74, marco: 0x5b6266, nx: 2, saliente: 0.05 });

  // ---------- roof ----------
  techo(0.25, W - 0.25, FF, D - 0.25, 20.32, 'concreto', 0x858580);
  caja(0.02, 0.25, 20.3, 20.8, FF, D, 'concreto', MURO);
  caja(W - 0.25, W - 0.02, 20.3, 20.8, FF, D, 'concreto', MURO);
  caja(0.25, W - 0.25, 20.3, 20.8, D - 0.23, D, 'concreto', MURO);
  caja(7.5, 12.5, 20.3, 20.98, 13, 18, 'concreto', 0x8f908e);
  caja(3, 5, 20.3, 20.95, 8, 9.6, 'metal', 0xa5a9ab);
  caja(14.5, 16.5, 20.3, 20.95, 8, 9.6, 'metal', 0xa5a9ab);
}
