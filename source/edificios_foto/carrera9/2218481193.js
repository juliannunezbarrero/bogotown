export const medidas = { ancho: 24.8, fondo: 13.1, alto: 5.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x1f4fa8, AZUL_OSC = 0x173a78, GRIS = 0x8b8d86, TEJA = 0xa8553f;
  const BLANCO = 0xd9dbd8, LADRILLO = 0xa9674c, VIDRIO = 0x4b5f70, METAL = 0xb9bec2;
  const X0 = 0.1, X1 = 24.7, Z1 = 13.0, YB = 4.2, YP = 4.75;

  // Main volume
  caja(X0, X1, 0, YB, 0, Z1, 'liso', AZUL);

  // Parapets
  caja(X0, X1, YB, YP, 0, 0.25, 'liso', AZUL);
  caja(X0, X1, YB, YP - 0.25, Z1 - 0.2, Z1, 'ladrillo', LADRILLO);

  // Reddish coping on the front wall
  caja(X0, X1, YP, YP + 0.12, -0.12, 0.33, 'ladrillo', TEJA);

  // Low gabled sheet roof: blue sheets on the left, light sheets elsewhere
  const zA = 0.25, zM = 6.6, zB = Z1 - 0.2, yA = 4.22, yM = 5.4;
  const tramos = [[X0, 8.4, 0x2f68c4], [8.4, X1, 0xc3c7c8]];
  for (const [a, b, c] of tramos) {
    inclinado(a, b, yA, zA, yM, zM, 'metal', c);
    inclinado(a, b, yA, zB, yM, zM, 'metal', c);
  }
  // Sheet joints
  for (let i = 1; i < 24; i++) {
    const x = X0 + i * (X1 - X0) / 24;
    const c = x < 8.4 ? 0x24539f : 0x9da3a5;
    inclinado(x - 0.04, x + 0.04, yA + 0.02, zA, yM + 0.02, zM, 'metal', c);
    inclinado(x - 0.04, x + 0.04, yA + 0.02, zB, yM + 0.02, zM, 'metal', c);
  }
  // Translucent roof sheets
  for (const x of [11.4, 15.5, 19.6]) {
    const t0 = 0.25, t1 = 0.8;
    const y0 = yA + (yM - yA) * t0 + 0.03, y1 = yA + (yM - yA) * t1 + 0.03;
    inclinado(x, x + 0.8, y0, zA + (zM - zA) * t0, y1, zA + (zM - zA) * t1, 'liso', 0xe4e8e2);
    inclinado(x, x + 0.8, y0, zB + (zM - zB) * t0, y1, zB + (zM - zB) * t1, 'liso', 0xe4e8e2);
  }
  // Ridge cap
  caja(X0, X1, yM - 0.06, yM + 0.06, zM - 0.18, zM + 0.18, 'metal', 0xaeb3b5);

  // Gable ends
  for (const x of [X0, X1]) {
    cuad([x, YB, zA], [x, YB, zB], [x, yM, zM + 0.05], [x, yM, zM - 0.05], 'ladrillo', LADRILLO);
  }

  // Front: dark plinth, interrupted at the openings
  for (const [a, b] of [[X0, 1.0], [5.2, 6.7], [7.9, 9.2], [13.6, 18.3], [22.1, X1]]) {
    caja(a, b, 0, 0.55, -0.05, 0, 'liso', AZUL_OSC);
  }

  // Grey masonry section in the middle
  caja(9.2, 13.6, 0, YP, -0.08, 0, 'concreto', GRIS);
  for (let k = 1; k < 6; k++) {
    pano('frente', 9.2, 13.6, k * 0.75, k * 0.75 + 0.03, -0.09, 'liso', 0x6d6f69);
  }

  // Piers between bays
  for (const x of [X0, 5.7, 8.5, 14.0, 17.8, 22.5, X1 - 0.35]) {
    caja(x, x + 0.35, 0, YP, -0.1, 0, 'liso', AZUL_OSC);
  }

  // Vehicle gates
  function porton(a, b, h, color, junta) {
    caja(a - 0.1, a, 0, h + 0.1, -0.09, 0, 'metal', AZUL_OSC);
    caja(b, b + 0.1, 0, h + 0.1, -0.09, 0, 'metal', AZUL_OSC);
    caja(a - 0.1, b + 0.1, h, h + 0.12, -0.09, 0, 'metal', AZUL_OSC);
    pano('frente', a, b, 0, h, -0.02, 'metal', color);
    const n = Math.round(h / 0.3);
    for (let i = 1; i < n; i++) {
      const y = i * h / n;
      pano('frente', a, b, y - 0.015, y + 0.015, -0.03, 'metal', junta);
    }
  }
  porton(1.1, 5.1, 3.1, BLANCO, 0xa5a9aa);
  porton(18.4, 22.0, 3.1, 0x2b5fb8, 0x1b448c);

  // Pedestrian door with a glazed transom
  caja(6.7, 7.9, 0, 2.2, -0.05, 0, 'metal', AZUL_OSC);
  pano('frente', 6.8, 7.8, 0.03, 2.1, -0.06, 'metal', METAL);
  caja(7.6, 7.68, 0.95, 1.15, -0.12, -0.05, 'metal', 0x333333);
  ventana('frente', 6.7, 7.9, 2.25, 2.85, 0, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  caja(6.4, 8.2, 2.95, 3.05, -0.7, 0, 'concreto', 0xa5a7a3);

  // Windows
  rejilla(9.5, 13.3, 1.5, 3.0, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, -0.08, {vidrio: VIDRIO, marco: BLANCO, nx: 3, ny: 2});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.1, y0, -0.2, -0.08, 'concreto', 0xb3b4ae);
  }, {margenX: 0.2, margenY: 0});
  ventana('frente', 14.7, 17.4, 1.6, 2.9, 0, {vidrio: VIDRIO, marco: BLANCO, nx: 4, ny: 2});
  caja(14.6, 17.5, 1.5, 1.6, -0.13, 0, 'concreto', 0xb3b4ae);
  // High strip windows above the gates
  ventana('frente', 1.4, 4.8, 3.45, 4.1, 0, {vidrio: VIDRIO, marco: BLANCO, nx: 5});
  ventana('frente', 18.7, 21.7, 3.45, 4.1, 0, {vidrio: VIDRIO, marco: BLANCO, nx: 5});

  // Side party walls: brick with concrete frame
  for (const [cara, p, xa, xb] of [['izq', X0, 0.04, X0], ['der', X1, X1, 24.76]]) {
    pano(cara, 0.3, Z1 - 0.2, 0.3, YB - 0.2, cara === 'izq' ? p - 0.01 : p + 0.01, 'ladrillo', LADRILLO);
    for (let i = 0; i < 5; i++) {
      const z = i * (Z1 - 0.3) / 4;
      caja(xa, xb, 0, YB, z, z + 0.3, 'concreto', 0xa7a298);
    }
    caja(xa, xb, YB - 0.25, YB, 0, Z1, 'concreto', 0xa7a298);
  }

  // Back wall: painted blockwork, high windows and a service door
  pano('fondo', X0, X1, 0, YB, Z1 + 0.01, 'concreto', 0xaaa69b);
  rejilla(1.0, 23.8, 2.7, 3.6, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, Z1 + 0.01, {vidrio: VIDRIO, marco: METAL, nx: 3});
  }, {margenX: 0.8, margenY: 0});
  pano('fondo', 11.9, 12.9, 0, 2.1, Z1 + 0.03, 'metal', AZUL_OSC);

  // Downpipes on the front
  for (const x of [8.95, 22.95]) {
    caja(x, x + 0.1, 0, YP, -0.12, 0, 'metal', METAL);
  }
}
