export const medidas = { ancho: 9.8, fondo: 11.9, alto: 6.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.8, D = 11.9;
  const BLANCO = 0xd3d4d2, SUCIO = 0xb4b4b0, GRIS = 0x8f908d;
  const PUERTA = 0x2b2c30, LAMA = 0x37383d, MARCO = 0x1f2023;
  const LADRILLO = 0x8a5a43, TEJA = 0x7d6350, VIDRIO = 0x36424c;
  const H = 4.8, HL = 3.0, R = 0.25;

  // ---- Main volume (single tall storey) ----
  caja(0, W, 0, 4.35, R, D, 'concreto', BLANCO);

  // ---- Front skin: piers and lintel, leaving recessed door bays ----
  const puertas = [[1.55, 4.35], [4.75, 7.35], [7.75, 9.3]];
  let x = 0;
  for (const [a, b] of puertas) {
    caja(x, a, 0, HL, 0, R, 'concreto', BLANCO);
    x = b;
  }
  caja(x, W, 0, HL, 0, R, 'concreto', BLANCO);
  caja(0, W, HL, 4.35, 0, R, 'concreto', BLANCO);

  // ---- Parapets and coping ----
  caja(0, W, 4.35, H - 0.07, 0, 0.22, 'concreto', BLANCO);
  caja(0, 0.2, 4.35, H - 0.07, 0.22, D, 'concreto', BLANCO);
  caja(W - 0.2, W, 4.35, H - 0.07, 0.22, D, 'concreto', BLANCO);
  caja(0, W, H - 0.07, H, -0.04, 0.26, 'concreto', GRIS);
  caja(0, 0.24, H - 0.07, H, 0.26, D, 'concreto', GRIS);
  caja(W - 0.24, W, H - 0.07, H, 0.26, D, 'concreto', GRIS);

  // ---- Weathered plinth ----
  x = 0;
  for (const [a, b] of puertas) {
    caja(x, a, 0, 0.35, -0.025, 0, 'concreto', SUCIO);
    x = b;
  }
  caja(x, W, 0, 0.35, -0.025, 0, 'concreto', SUCIO);
  pano('izq', 0, D, 0, 0.35, -0.0, 'concreto', SUCIO);

  // ---- Two wide roller shutters with glazed transom ----
  for (let k = 0; k < 2; k++) {
    const [a, b] = puertas[k];
    pano('frente', a, b, 0, HL, R - 0.01, 'metal', PUERTA);
    for (let i = 0; i < 12; i++) {
      const y = 0.06 + i * 0.195;
      caja(a + 0.07, b - 0.07, y, y + 0.14, R - 0.05, R, 'metal', LAMA);
    }
    caja(a, a + 0.07, 0, HL, 0.1, R, 'metal', MARCO);
    caja(b - 0.07, b, 0, HL, 0.1, R, 'metal', MARCO);
    caja(a + 0.07, b - 0.07, 2.38, 2.46, 0.12, R, 'metal', MARCO);
    ventana('frente', a + 0.07, b - 0.07, 2.46, HL, R - 0.02,
      { vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 5, ny: 1 });
  }

  // ---- Narrow entrance on the right: metal door with glazed panes ----
  {
    const [a, b] = puertas[2];
    pano('frente', a, b, 0, HL, R - 0.01, 'metal', PUERTA);
    caja(a, b, 0, 0.1, 0.05, R, 'concreto', GRIS);
    const m = (a + b) / 2;
    for (const [p, q] of [[a, m], [m, b]]) {
      caja(p + 0.04, q - 0.04, 0.1, 0.95, R - 0.06, R, 'metal', LAMA);
      ventana('frente', p + 0.04, q - 0.04, 0.95, 2.3, R - 0.02,
        { vidrio: VIDRIO, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 1, ny: 3 });
    }
    ventana('frente', a + 0.04, b - 0.04, 2.36, HL, R - 0.02,
      { vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 3, ny: 1 });
    caja(m - 0.12, m - 0.08, 1.0, 1.3, R - 0.12, R - 0.02, 'metal', 0x9a9a98);
  }

  // ---- Graffiti on the front wall ----
  const zg = -0.012, zh = -0.022;
  const trazo = (x0, y0, x1, y1, g, z, c) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z],
         [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', c);
  };
  // Large pale-green throw-up with dark outlines, upper left of the facade
  const VERDE = 0x9db5a2, NEGRO = 0x2a2e30, CLARO = 0xe2e8e0;
  for (let i = 0; i < 6; i++) {
    const a = 1.05 + i * 0.58, s = (i % 2) * 0.08;
    cuad([a, 3.4 + s, zg], [a + 0.55, 3.36 + s, zg],
         [a + 0.6, 4.2 - s, zg], [a + 0.06, 4.26 - s, zg], 'liso', NEGRO);
    cuad([a + 0.06, 3.47 + s, zh], [a + 0.48, 3.43 + s, zh],
         [a + 0.52, 4.13 - s, zh], [a + 0.12, 4.18 - s, zh], 'liso', i % 2 ? CLARO : VERDE);
    trazo(a + 0.28, 3.62, a + 0.32, 3.95, 0.07, -0.03, NEGRO);
  }
  // Blue patch by the corner
  cuad([0.25, 3.55, zg], [0.8, 3.45, zg], [0.9, 4.0, zg], [0.4, 4.15, zg], 'liso', 0x5f7892);
  trazo(0.35, 3.65, 0.8, 3.95, 0.06, zh, NEGRO);
  // Fainter tags above the second and third doors
  for (let i = 0; i < 7; i++) {
    const a = 5.0 + i * 0.5;
    trazo(a, 3.6, a + 0.18, 4.05, 0.05, zg, 0x70777a);
    trazo(a + 0.18, 4.05, a + 0.34, 3.62, 0.05, zg, 0x70777a);
  }
  // Black tag on the left pier
  const tag = [[0.4, 0.9], [0.62, 1.75], [0.8, 1.1], [1.05, 1.8], [1.2, 1.0], [0.55, 1.25], [1.25, 1.5]];
  for (let i = 0; i < tag.length - 1; i++)
    trazo(tag[i][0], tag[i][1], tag[i + 1][0], tag[i + 1][1], 0.05, zg, NEGRO);
  // Grey tag on the first shutter
  const t2 = [[1.95, 0.8], [2.2, 1.75], [2.9, 1.95], [3.6, 1.65], [3.9, 0.95], [3.1, 1.3], [2.5, 0.7]];
  for (let i = 0; i < t2.length - 1; i++)
    trazo(t2[i][0], t2[i][1], t2[i + 1][0], t2[i + 1][1], 0.08, R - 0.065, 0x85888c);

  // ---- Damp stains under the coping ----
  for (let i = 0; i < 9; i++) {
    const a = 0.3 + i * 1.06, h = 0.18 + ((i * 7) % 5) * 0.05;
    pano('frente', a, a + 0.3, H - 0.07 - h, H - 0.07, -0.006, 'concreto', SUCIO);
  }

  // ---- Low roof behind the parapet ----
  techo(0.2, W - 0.2, 0.22, 7.0, 4.37, 'concreto', 0x77736c);
  inclinado(0.2, W - 0.2, 4.4, 0.3, 4.72, 7.0, 'metal', TEJA);
  for (let i = 0; i < 16; i++) {
    const a = 0.4 + i * 0.59;
    inclinado(a, a + 0.09, 4.42, 0.3, 4.74, 7.0, 'metal', 0x64503f);
  }

  // ---- Slightly higher brick volume at the rear ----
  caja(0.2, W - 0.2, 4.35, 5.2, 7.0, D, 'ladrillo', LADRILLO);
  caja(0.1, W - 0.1, 5.2, 5.3, 6.9, D, 'concreto', TEJA);
  techo(0.1, W - 0.1, 6.9, D, 5.305, 'metal', 0x75665a);
  rejilla(1.0, W - 1.0, 4.78, 5.15, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 7.0,
      { vidrio: VIDRIO, marco: 0x55504a, grosor: 0.05, nx: 2, ny: 1 });
  }, { margenX: 0.4, margenY: 0.0 });

  // ---- Satellite dish ----
  caja(3.98, 4.03, 5.3, 5.75, 7.4, 7.45, 'metal', 0x8b8d8f);
  cuad([3.72, 5.52, 7.38], [4.26, 5.52, 7.38], [4.26, 5.98, 7.46], [3.72, 5.98, 7.46], 'metal', 0xc9cbcc);

  // ---- Back: service door and high windows ----
  ventana('fondo', 1.2, 2.8, 2.4, 3.2, D - 0.06, { vidrio: VIDRIO, marco: 0x55504a, nx: 2, ny: 1 });
  ventana('fondo', 6.8, 8.4, 2.4, 3.2, D - 0.06, { vidrio: VIDRIO, marco: 0x55504a, nx: 2, ny: 1 });
  caja(4.4, 5.4, 0, 2.2, D - 0.05, D, 'metal', LAMA);
}
