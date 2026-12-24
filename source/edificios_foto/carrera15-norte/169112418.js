export const medidas = { ancho: 30.6, fondo: 12.9, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 30.6, D = 12.9, BAY = 5.1, PW = 1.275;
  const CREMA = 0xc9c5ba, COL = 0xc4c0b4, MARCO = 0x4a2f35, MARCO2 = 0x2c1d24, OSC = 0x24252b, ROJO = 0x7c2630;
  const YB = 5.6, YT = 17.0, ZS = 4.5;
  const filas = [5.6, 6.85, 8.65, 9.4, 10.65, 12.45, 13.2, 15.1, 17.0];

  // ---------- main volumes ----------
  caja(0.1, W, YB, 17.2, 0.06, 12.8, 'concreto', 0x8f8b84);
  caja(4.5, W, 0, YB, ZS, 12.8, 'concreto', 0xb5b0a4);
  caja(0.1, W, 5.42, YB, 0.06, 12.8, 'liso', 0xbdb8ac);
  cuad([0.1, 5.41, 0.06], [W, 5.41, 0.06], [W, 5.41, 12.8], [0.1, 5.41, 12.8], 'liso', 0xcfcabd);

  // ---------- curtain wall glass ----------
  const tonos = [
    [0x4b4247, 0x443c42, 0x51474a],
    [0x26303f, 0x2c3442, 0x222b3a],
    [0x252d3b, 0x2b3240, 0x212938],
    [0x1d2a44, 0x212d45, 0x1b263c],
    [0x343b47, 0x3c414b, 0x2b3341],
    [0x3a3f49, 0x31363f, 0x434750],
    [0x5e6067, 0x54575f, 0x696a6e],
    [0x77777a, 0x6c6d72, 0x818082]
  ];
  const tono = (i, j) => {
    // blue panes in the upper left bays, curtains and pale blinds elsewhere
    if (j === 6 && i >= 1 && i < 8) return i % 3 ? 0x25344b : 0x2d3b50;
    if (j === 4 && (i === 5 || i === 6 || i === 10 || i === 11)) return 0x6b6b6d;
    if (j === 4 && (i === 12 || i === 13)) return 0x89867f;
    if ((j === 1 || j === 2) && (i === 6 || i === 7)) return 0x4d5561;
    if (j <= 3 && i >= 17) return (i + j) % 2 ? 0x37313f : 0x3e3643;
    return tonos[j][(i * 7 + j * 5 + ((i * i) % 5)) % 3];
  };
  for (let j = 0; j < 8; j++) {
    for (let i = 0; i < 24; i++) {
      pano('frente', i === 0 ? 0.1 : i * PW, (i + 1) * PW, filas[j], filas[j + 1], 0.03, 'vidrio', tono(i, j));
    }
  }
  const NL = 10, PL = (12.8 - 0.06) / NL;
  for (let j = 0; j < 8; j++) {
    for (let i = 0; i < NL; i++) {
      pano('izq', 0.06 + i * PL, 0.06 + (i + 1) * PL, filas[j], filas[j + 1], 0.07, 'vidrio', tonos[j][(i * 5 + j) % 3]);
    }
  }

  // front mullions, heavier at every structural bay
  for (let i = 0; i <= 24; i++) {
    const g = i % 4 === 0, h = g ? 0.075 : 0.03;
    const x = Math.min(W - h, Math.max(h, i * PW));
    caja(x - h, x + h, YB, YT, g ? -0.09 : -0.05, 0.06, 'metal', g ? MARCO2 : MARCO);
  }
  for (let j = 0; j < 9; j++) {
    const g = j === 0 || j === 3 || j === 6, h = g ? 0.055 : 0.028;
    const y = j === 0 ? YB + h : filas[j];
    caja(0, W, y - h, y + h, g ? -0.06 : -0.04, 0.06, 'metal', g ? MARCO2 : MARCO);
  }
  // left side mullions
  for (let i = 0; i <= NL; i++) {
    const g = i % 5 === 0, h = g ? 0.07 : 0.03;
    const z = Math.min(12.8 - h, Math.max(0.06 + h, 0.06 + i * PL));
    caja(g ? 0 : 0.02, 0.1, YB, YT, z - h, z + h, 'metal', g ? MARCO2 : MARCO);
  }
  for (let j = 0; j < 9; j++) {
    const h = j % 3 === 0 ? 0.05 : 0.028;
    const y = j === 0 ? YB + h : filas[j];
    caja(0.01, 0.1, y - h, y + h, 0.06, 12.8, 'metal', MARCO);
  }

  // lettering on the glass
  aviso('frente', 7.72, 9.6, 10.95, 11.55, -0.065, 'Sound', { fondo: 0x2b3341, tinta: 0xd5d8dc });
  aviso('frente', 5.3, 10.0, 9.7, 10.3, -0.065, 'Tels:  618  08  08', { fondo: 0x1d2a44, tinta: 0x8f8574 });
  aviso('frente', 11.6, 15.1, 9.7, 10.3, -0.065, '618  11  58', { fondo: 0x1d2a44, tinta: 0x8f8574 });
  aviso('frente', 10.3, 11.4, 8.85, 9.2, -0.065, 'SONIDO', { fondo: 0x26346f, tinta: 0xd0d4e4 });
  aviso('frente', 11.55, 12.7, 7.6, 8.55, -0.065, 'Sound', { fondo: 0x9aa7b8, tinta: 0x2c4f86 });

  // ---------- parapet and roof ----------
  caja(0, W, YT, 18.2, -0.25, 0.2, 'concreto', CREMA);
  caja(0, 0.3, YT, 18.2, 0.2, D, 'concreto', CREMA);
  caja(W - 0.3, W, YT, 18.2, 0.2, D, 'concreto', CREMA);
  caja(0.3, W - 0.3, YT, 18.2, D - 0.3, D, 'concreto', CREMA);
  cuad([0, YT, -0.25], [W, YT, -0.25], [W, YT, 0.06], [0, YT, 0.06], 'liso', 0x9b978d);
  for (let b = 0; b <= 6; b++) {
    const x = Math.min(W - 0.2, Math.max(0.2, b * BAY));
    caja(x - 0.2, x + 0.2, 16.55, 17.05, -0.3, 0.06, 'concreto', CREMA);
    cuad([x - 0.2, 16.55, -0.3], [x + 0.2, 16.55, -0.3], [x + 0.2, 16.55, 0.06], [x - 0.2, 16.55, 0.06], 'liso', 0x9b978d);
  }
  // peeling paint on the parapet
  const manchas = [[9.2, 10.6, 18.0, 18.18], [12.2, 14.6, 17.02, 17.12], [16.6, 19.4, 17.02, 17.14],
    [20.3, 20.8, 17.75, 18.1], [21.2, 22.1, 17.7, 18.05], [22.7, 25.0, 17.8, 18.12], [20.7, 23.6, 17.02, 17.2], [25.6, 26.3, 17.98, 18.15]];
  for (const m of manchas) pano('frente', m[0], m[1], m[2], m[3], -0.26, 'concreto', 0x857b6e);
  techo(0.3, W - 0.3, 0.2, D - 0.3, 17.22, 'concreto', 0x77756f);
  caja(21, 24.5, 17.2, 18.15, 8.5, 11.5, 'concreto', 0xaaa69b);
  caja(9, 10.4, 17.2, 17.9, 7, 8.2, 'metal', 0x9a9c9c);

  // ---------- columns ----------
  for (let b = 0; b <= 6; b++) {
    const w = b === 0 ? 0.9 : 0.5;
    const x0 = b === 0 ? 0.15 : b === 6 ? W - 0.6 : b * BAY - w / 2;
    caja(x0, x0 + w, 0, 5.42, 1.7, 2.35, 'liso', COL);
    if (b > 1 && b < 6) caja(x0 - 0.2, x0 + w + 0.2, 0, 0.55, 1.5, 2.5, 'concreto', 0x85827b);
  }
  caja(0.15, 0.75, 0, 5.42, 6.9, 7.5, 'liso', COL);
  caja(0.15, 0.75, 0, 5.42, 12.1, 12.7, 'liso', COL);
  caja(W - 0.4, W, 0, 5.42, 2.35, ZS, 'liso', COL);

  // ---------- raised arcade: ramp, platform, steps ----------
  const PIEDRA = 0x6d6963, YP = 0.75, ZP = 2.4;
  cuad([10.2, 0, ZP], [20.4, 0, ZP], [20.4, YP, ZP], [10.2, 0.02, ZP], 'concreto', PIEDRA);
  cuad([10.2, 0.02, ZP], [20.4, YP, ZP], [20.4, YP, ZS], [10.2, 0.02, ZS], 'concreto', 0x827b73);
  caja(20.4, W, 0, YP, ZP, ZS, 'concreto', PIEDRA);
  for (let k = 0; k < 4; k++) {
    caja(25.0 - k * 0.0, 30.0, 0, YP - (k + 1) * 0.15, ZP - (k + 1) * 0.33, ZP - k * 0.33, 'concreto', k % 2 ? 0x8d877c : 0x979186);
  }
  caja(24.3, 25.0, 0, 0.95, 1.1, ZP, 'concreto', 0x8a857b);

  // sloping railing: flat rails plus posts
  const barandaInclinada = (x0, y0, x1, y1, z, n, color) => {
    for (const h of [0.25, 0.48, 0.71, 0.94]) {
      cuad([x0, y0 + h, z], [x1, y1 + h, z], [x1, y1 + h + 0.05, z], [x0, y0 + h + 0.05, z], 'metal', color);
    }
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = x0 + 0.03 + (x1 - x0 - 0.06) * t, y = y0 + (y1 - y0) * t;
      caja(x - 0.025, x + 0.025, y - 0.03, y + 0.99, z - 0.02, z + 0.03, 'metal', color);
    }
  };
  barandaInclinada(10.5, 0.03, 20.4, YP, ZP + 0.05, 8, ROJO);
  baranda('frente', 20.4, 24.9, YP, ZP + 0.05, { alto: 0.95, color: ROJO, cada: 0.6 });

  // ---------- mezzanine gallery ----------
  const YM = 3.3, ZM = 3.0, FIERRO = 0x3b2226;
  caja(3.2, W - 0.4, 3.1, YM, ZM, ZS, 'liso', 0xa9a498);
  caja(3.2, 4.5, 3.1, YM, ZS, 12.6, 'liso', 0xa9a498);
  cuad([3.2, 3.09, ZM], [W - 0.4, 3.09, ZM], [W - 0.4, 3.09, ZS], [3.2, 3.09, ZS], 'liso', 0xb9b4a8);
  cuad([3.2, 3.09, ZS], [4.5, 3.09, ZS], [4.5, 3.09, 12.6], [3.2, 3.09, 12.6], 'liso', 0xb9b4a8);
  baranda('frente', 3.2, W - 0.4, YM, ZM + 0.05, { alto: 0.95, color: FIERRO, cada: 0.85 });
  baranda('izq', ZM, 12.6, YM, 3.25, { alto: 0.95, color: FIERRO, cada: 0.85 });
  // upper ramp descending to the right
  caja(5.4, 7.2, 4.2, 4.38, ZM + 0.1, ZS, 'liso', 0xb3aea2);
  cuad([7.2, 4.38, ZM + 0.1], [18, YM + 0.01, ZM + 0.1], [18, YM + 0.01, 3.9], [7.2, 4.38, 3.9], 'concreto', 0x9d988d);
  cuad([7.2, 4.18, ZM + 0.1], [18, 3.12, ZM + 0.1], [18, YM + 0.01, ZM + 0.1], [7.2, 4.38, ZM + 0.1], 'liso', 0xb3aea2);
  barandaInclinada(7.2, 4.38, 18, YM, ZM + 0.13, 9, FIERRO);

  // mezzanine shopfronts
  for (let b = 1; b < 6; b++) {
    const a = b * BAY + 0.15;
    rejilla(a, a + 4.8, YM + 0.05, 5.3, 2, 1, (x0, x1, y0, y1, i) => {
      ventana('frente', x0, Math.min(x1, W - 0.45), y0, y1, ZS, { vidrio: (b + i) % 2 ? 0x2a2c30 : 0x3c4146, marco: 0x4b3a38, nx: 2 });
    }, { margenX: 0.08, margenY: 0.03 });
  }
  aviso('frente', 8.0, 9.9, 4.75, 5.2, ZS - 0.09, 'Regrama', { fondo: 0x2a2426, tinta: 0xb9b2a8 });
  aviso('frente', 10.9, 12.7, 4.4, 5.1, ZS - 0.09, 'DEMONTE', { fondo: 0x5b1f24, tinta: 0xe0d5cb });
  aviso('frente', 13.0, 15.0, 4.4, 5.1, ZS - 0.09, 'TATUAJES', { fondo: 0x8c2630, tinta: 0xe7ddd5 });
  aviso('frente', 28.4, 29.1, 4.7, 5.15, ZS - 0.09, 'ARRIENDO', { fondo: 0xd9d8d2, tinta: 0x9a2a2a });
  aviso('frente', 29.25, 29.95, 4.7, 5.15, ZS - 0.09, 'OFICINAS', { fondo: 0xd9d8d2, tinta: 0x333333 });

  // ---------- ground floor shopfronts ----------
  const local = (x0, x1, y0, vidrio, marco, texto, fondo, tinta, nx) => {
    ventana('frente', x0, x1, y0, 2.62, ZS, { vidrio, marco, nx: nx || 2 });
    caja(x0, x1, 2.64, 3.08, ZS - 0.16, ZS, 'liso', fondo);
    aviso('frente', x0, x1, 2.66, 3.06, ZS - 0.18, texto, { fondo, tinta });
  };
  local(5.4, 7.5, 0.1, 0x30333a, 0x8a8890, 'CAMISETAS', 0x6d5478, 0xe6dfe8);
  local(7.7, 9.9, 0.1, 0x25262b, 0x3a3335, 'MJ  VARIEDADES', 0x4a1a20, 0xe2574a);
  aviso('frente', 7.9, 9.5, 2.1, 2.45, ZS - 0.09, 'ES DE BA', { fondo: 0x101614, tinta: 0x4fe08a });
  local(10.5, 12.9, 0.12, 0x24231f, 0xc9a227, 'CERRAJERIA', 0x3a2c18, 0xe5b93a);
  caja(10.5, 10.68, 0.1, 2.6, ZS - 0.12, ZS, 'liso', 0xd2ac2a);
  caja(12.72, 12.9, 0.1, 2.6, ZS - 0.12, ZS, 'liso', 0xd2ac2a);
  local(13.05, 15.0, 0.25, 0x4a5058, 0x9b9c9e, 'Vigo', 0xa32a33, 0xf0e6e2);

  // servibanca: green cash machine front
  caja(15.6, 17.9, 0.3, 3.08, ZS - 0.12, ZS, 'liso', 0x6fae22);
  aviso('frente', 15.6, 17.9, 2.62, 3.04, ZS - 0.14, 'servibanca', { fondo: 0x2f6a35, tinta: 0xeaf4e0 });
  ventana('frente', 16.75, 17.7, 0.65, 2.45, ZS - 0.12, { vidrio: 0x3a5a2a, marco: 0x8bc53a });
  pano('frente', 15.8, 16.5, 1.2, 2.2, ZS - 0.14, 'liso', 0x8ccb35);
  local(18.05, 20.1, 0.62, 0x2b3440, 0x55606c, 'COMPUTADORES', 0x222a3a, 0xc5cede);
  local(20.75, 22.9, 0.78, 0x4b4a48, 0x9a9690, 'Deliciosa', 0x8d8580, 0x7d2430);
  local(23.05, 25.2, 0.78, 0x33323e, 0x5a4b6a, 'MORALES', 0x35245c, 0xe6dcf0);

  // main entrance: SHOPPING 104
  ventana('frente', 25.85, 28.1, 0.78, 3.0, ZS, { vidrio: 0x23282b, marco: 0x8c8f90, nx: 4 });
  caja(26.93, 27.02, 0.78, 2.9, ZS - 0.12, ZS, 'metal', 0xa5a8a8);
  caja(25.8, 28.15, 2.85, 3.38, ZM - 0.06, ZM + 0.04, 'liso', 0xd6d3c8);
  aviso('frente', 25.8, 28.15, 2.87, 3.36, ZM - 0.08, 'SHOPPING 104', { fondo: 0xd6d3c8, tinta: 0x1c1c1e });
  // corner shop
  local(28.25, 30.1, 0.78, 0x4f5a58, 0xa09c94, 'CIGARRERIA EL RODEITO', 0x5b2024, 0xf0e2c8, 3);
  aviso('frente', 28.35, 29.3, 2.3, 2.58, ZS - 0.09, 'ABIERTO', { fondo: 0xb3262a, tinta: 0xffffff });

  // ---------- left side of the recessed floors ----------
  rejilla(ZS + 0.2, 12.6, 0.15, 2.95, 3, 1, (a0, a1, y0, y1, i) => {
    ventana('izq', a0, a1, y0, y1, 4.5, { vidrio: i % 2 ? 0x3a4046 : 0x2d3238, marco: 0x77736c, nx: 2 });
  }, { margenX: 0.2, margenY: 0.12 });
  rejilla(ZS + 0.2, 12.6, YM + 0.05, 5.35, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 4.5, { vidrio: 0x353b42, marco: 0x4b3a38, nx: 2 });
  }, { margenX: 0.2, margenY: 0.08 });

  // ---------- back (inferred): plain concrete with office windows ----------
  for (let f = 0; f < 3; f++) {
    const y = YB + f * 3.8;
    rejilla(0.4, W - 0.4, y + 1.1, y + 3.0, 12, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, a1, y0, y1, 12.8, { vidrio: (i + f) % 3 ? 0x39424e : 0x4a525c, marco: MARCO, nx: 2 });
    }, { margenX: 0.25, margenY: 0 });
    caja(0.1, W, y - 0.02, y + 0.18, 12.8, 12.87, 'concreto', 0xa19d94);
  }
  rejilla(5, W - 0.5, YM + 0.6, 5.0, 8, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 12.8, { vidrio: 0x353b42, marco: MARCO });
  }, { margenX: 0.7, margenY: 0 });
  pano('fondo', 14, 16.2, 0, 2.4, 12.83, 'metal', 0x5e6062);
  pano('fondo', 24, 25.1, 0, 2.2, 12.83, 'metal', 0x4c4e50);
}
