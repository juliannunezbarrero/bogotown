export const medidas = { ancho: 19.2, fondo: 7.6, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedbd2, SUCIO = 0xb9b8b2, TEJA = 0x8d5a45, TEJA2 = 0x6d4335;
  const LADR = 0x9a5f4a, OSC = 0x3a3d40, MARRON = 0x8c6455, AZULG = 0x7f93a0;
  const X0 = 0.1, XP = 7.0, X1 = 13.2, X2 = 19.1, ZB = 7.4, YB = 4.8;

  // ---- main gabled house: body ----
  caja(X0, X1, 0, YB, 0, ZB, 'liso', BLANCO);

  // asymmetric gable, front and back
  for (const z of [0, ZB]) {
    cuad([X0, YB, z], [XP, YB, z], [XP, 7.2, z], [X0, 5.4, z], 'liso', BLANCO);
    cuad([XP, YB, z], [X1, YB, z], [X1, 4.95, z], [XP, 6.2, z], 'liso', BLANCO);
  }
  pano('izq', 0, ZB, YB, 5.4, X0, 'liso', SUCIO);
  pano('der', 0, ZB, YB, 4.95, X1, 'liso', SUCIO);
  // step between the two roof slopes
  pano('der', 0, ZB, 6.1, 7.2, XP, 'liso', BLANCO);

  // ---- tiled roof slabs ----
  function faldon(xa, ya, xb, yb, z0, z1) {
    const t = 0.14;
    cuad([xa, ya + t, z0], [xb, yb + t, z0], [xb, yb + t, z1], [xa, ya + t, z1], 'ladrillo', TEJA);
    cuad([xa, ya, z0], [xb, yb, z0], [xb, yb, z1], [xa, ya, z1], 'liso', TEJA2);
    for (const z of [z0, z1])
      cuad([xa, ya, z], [xb, yb, z], [xb, yb + t, z], [xa, ya + t, z], 'liso', TEJA2);
    cuad([xa, ya, z0], [xa, ya, z1], [xa, ya + t, z1], [xa, ya + t, z0], 'liso', TEJA2);
    cuad([xb, yb, z0], [xb, yb, z1], [xb, yb + t, z1], [xb, yb + t, z0], 'liso', TEJA2);
    const n = 28, d = (z1 - z0) / n;
    for (let i = 0; i < n; i++) {
      const z = z0 + d * (i + 0.3);
      cuad([xa, ya + t + 0.02, z], [xb, yb + t + 0.02, z],
           [xb, yb + t + 0.02, z + d * 0.4], [xa, ya + t + 0.02, z + d * 0.4], 'liso', TEJA2);
    }
  }
  faldon(0, 5.38, 7.15, 7.2, -0.15, 7.55);
  faldon(XP, 6.2, 13.4, 4.9, -0.15, 7.55);

  // glazed clerestory volume beside the ridge
  const XC = 8.9;
  caja(XP, XC, 5.4, 7.1, 0, ZB, 'liso', BLANCO);
  caja(XP, XC + 0.2, 7.1, 7.2, -0.15, 7.55, 'liso', TEJA2);
  ventana('frente', 7.15, 8.8, 6.38, 7.02, 0, { vidrio: 0x46525a, marco: 0xd8d6cf, nx: 3, saliente: 0.05 });
  rejilla(0.3, 7.1, 6.1, 7.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0 + 0.06, a1 - 0.06, y0, y1, XC, { vidrio: 0x46525a, marco: 0xd8d6cf, nx: 2, saliente: 0.05 });
  });

  // chimney
  caja(0.6, 1.3, 5.2, 6.4, 4.6, 5.3, 'ladrillo', 0x7d5a4c);
  caja(0.5, 1.4, 6.4, 6.52, 4.5, 5.4, 'concreto', 0x55534f);

  // antenna mast
  caja(7.5, 7.55, 5.9, 10.6, 3.5, 3.55, 'metal', 0x77797a);
  caja(7.2, 7.85, 10.1, 10.14, 3.5, 3.55, 'metal', 0x77797a);
  caja(7.3, 7.75, 9.7, 9.74, 3.5, 3.55, 'metal', 0x77797a);

  // ---- facade: lower painted wall ----
  caja(X0, X1, 0, 2.35, -0.1, 0, 'concreto', 0xa5a8a6);
  caja(X0, X1, 2.35, 2.43, -0.14, 0, 'concreto', 0x85817a);
  caja(X0, X1, 0, 0.3, -0.13, -0.1, 'concreto', 0x6f706d);

  // upper windows
  ventana('frente', 0.2, 0.95, 3.1, 4.3, 0, { vidrio: 0x2f383d, marco: 0x77736c, ny: 2 });
  ventana('frente', 2.7, 4.0, 3.0, 4.35, 0, { vidrio: 0x2f383d, marco: 0x77736c, nx: 2, ny: 2 });
  caja(2.62, 4.08, 2.9, 2.98, -0.1, 0, 'concreto', SUCIO);

  // green sign
  caja(7.6, 13.0, 2.6, 3.55, -0.12, 0, 'metal', 0x687a35);
  aviso('frente', 7.65, 12.95, 2.65, 3.5, -0.14, 'SE ARRIENDA', { fondo: 0x8fa545, tinta: 0xe4e8c8 });

  // ---- graffiti, painted strokes ----
  function trazo(xa, ya, xb, yb, w, color, z) {
    const l = Math.sqrt((xb - xa) * (xb - xa) + (yb - ya) * (yb - ya));
    const nx = -(yb - ya) / l * w / 2, ny = (xb - xa) / l * w / 2;
    cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z],
         [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], 'liso', color);
  }
  // triangle on the left
  trazo(1.15, 2.95, 1.75, 4.75, 0.13, 0xa97c6b, -0.015);
  trazo(1.75, 4.75, 2.4, 2.95, 0.13, 0xa97c6b, -0.018);
  trazo(1.15, 2.95, 2.4, 2.95, 0.13, 0xa97c6b, -0.021);
  trazo(1.4, 3.6, 2.15, 3.6, 0.1, 0xa97c6b, -0.024);
  // large brown lettering
  const letras = [
    [4.3, 2.75, 4.3, 4.3, 0.42], [4.3, 4.25, 5.3, 4.45, 0.35], [4.3, 2.85, 5.4, 2.85, 0.35],
    [5.7, 2.75, 5.8, 5.1, 0.42], [5.8, 4.2, 6.7, 4.4, 0.35], [6.7, 2.75, 6.75, 4.4, 0.4],
    [5.8, 3.4, 6.7, 3.4, 0.3],
    [7.3, 3.65, 7.4, 5.0, 0.4], [7.4, 4.9, 8.5, 4.8, 0.32], [7.4, 4.25, 8.3, 4.2, 0.28],
    [8.9, 3.65, 9.0, 4.95, 0.38], [9.0, 4.8, 9.9, 4.65, 0.3], [9.9, 4.65, 9.8, 4.1, 0.32],
    [9.0, 4.15, 10.1, 3.7, 0.3],
    [10.5, 3.65, 10.6, 4.75, 0.36], [10.6, 4.65, 11.5, 4.5, 0.28], [10.6, 3.8, 11.6, 3.8, 0.28],
    [12.0, 3.65, 12.4, 4.55, 0.3], [12.4, 4.55, 12.8, 3.7, 0.28]
  ];
  letras.forEach((s, i) => {
    trazo(s[0] + 0.07, s[1], s[2] + 0.07, s[3], s[4] + 0.12, 0xc3a899, -0.01 - i * 0.0004);
    trazo(s[0], s[1], s[2], s[3], s[4], MARRON, -0.025 - i * 0.0004);
  });
  // grey-blue bubble letters along the lower wall
  const tonos = [AZULG, 0xc9cdca, 0x68777c, 0xb5bfae, 0x8e9aa8];
  for (let i = 0; i < 13; i++) {
    const c = 0.65 + i * 0.99, h = 1.95 + ((i * 7) % 4) * 0.08, r = 0.44, z = -0.135;
    cuad([c - r, 0.75, z], [c + r, 0.65, z], [c + r * 0.85, h, z], [c - r * 0.8, h - 0.1, z], 'liso', tonos[i % 5]);
    trazo(c - r * 0.6, 0.95, c - r * 0.4, h - 0.25, 0.09, 0x3f4a55, z - 0.008);
    trazo(c - r * 0.4, h - 0.25, c + r * 0.6, h - 0.35 - (i % 3) * 0.2, 0.09, 0x3f4a55, z - 0.011);
    trazo(c - r * 0.5, 1.35, c + r * 0.55, 1.0 + (i % 2) * 0.5, 0.09, 0x3f4a55, z - 0.014);
  }

  // ---- low brick wing on the right ----
  const YW = 3.1, ZW = 0.3;
  caja(X1, X2, 0, YW, ZW, ZB, 'ladrillo', LADR);
  inclinado(X1, X2, YW + 0.12, 0.05, 3.8, 3.85, 'ladrillo', TEJA);
  inclinado(X1, X2, 3.8, 3.85, YW + 0.12, 7.55, 'ladrillo', TEJA);
  caja(X1, X2, YW, YW + 0.12, 0.05, 7.55, 'liso', TEJA2);
  cuad([X2, YW + 0.12, 0.05], [X2, YW + 0.12, 7.55], [X2, 3.8, 3.85], [X2, 3.8, 3.85], 'ladrillo', LADR);
  for (let i = 0; i < 20; i++) {
    const x = X1 + 0.1 + i * 0.295;
    cuad([x, YW + 0.14, 0.05], [x + 0.12, YW + 0.14, 0.05], [x + 0.12, 3.82, 3.85], [x, 3.82, 3.85], 'liso', TEJA2);
    cuad([x, YW + 0.14, 7.55], [x + 0.12, YW + 0.14, 7.55], [x + 0.12, 3.82, 3.85], [x, 3.82, 3.85], 'liso', TEJA2);
  }
  // pedestrian door with glazed upper panel
  caja(13.6, 14.6, 0, 2.2, ZW - 0.06, ZW, 'metal', OSC);
  ventana('frente', 13.68, 14.52, 0.9, 2.12, ZW - 0.06, { vidrio: 0x3a464d, marco: OSC, saliente: 0.03, grosor: 0.05 });
  caja(14.4, 14.46, 0.7, 0.85, ZW - 0.11, ZW - 0.06, 'metal', 0xb0b0a8);
  // window
  ventana('frente', 14.85, 16.25, 0.6, 2.4, ZW, { vidrio: 0x3a464d, marco: 0xd2d0c8, nx: 3, ny: 2 });
  caja(14.78, 16.32, 0.5, 0.58, ZW - 0.1, ZW, 'concreto', SUCIO);
  // glazed gate behind a light metal grille
  caja(16.5, 18.8, 0, 2.45, ZW - 0.06, ZW, 'metal', 0xc9cbc8);
  ventana('frente', 16.5, 18.8, 0.2, 2.45, ZW - 0.06, { vidrio: 0x3a464d, marco: 0xc9cbc8, nx: 4, saliente: 0.04 });
  for (let i = 0; i <= 10; i++) {
    const x = 16.5 + i * 0.225;
    caja(x, x + 0.04, 0.05, 2.45, ZW - 0.15, ZW - 0.06, 'metal', 0x9a9d9c);
  }
  caja(16.4, 18.9, 2.45, 2.6, ZW - 0.17, ZW, 'concreto', SUCIO);

  // ---- rear (inferred) ----
  for (const x of [1.6, 5.0, 8.4, 11.2]) {
    ventana('fondo', x, x + 1.2, 3.1, 4.2, ZB, { vidrio: 0x3a464d, marco: 0x8a8780, nx: 2 });
    ventana('fondo', x, x + 1.2, 0.9, 2.1, ZB, { vidrio: 0x3a464d, marco: 0x8a8780, nx: 2 });
  }
  caja(14.0, 14.9, 0, 2.1, ZB, ZB + 0.06, 'metal', OSC);
  ventana('fondo', 16.2, 17.6, 1.0, 2.1, ZB, { vidrio: 0x3a464d, marco: 0x8a8780, nx: 2 });
}
