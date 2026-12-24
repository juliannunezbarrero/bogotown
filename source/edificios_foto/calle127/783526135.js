export const medidas = { ancho: 13.2, fondo: 24.1, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e4e0, BL2 = 0xd6d6d2, GRIS = 0x8f97a3, VERDE = 0x1c5a35, TEJA = 0xb5694a, TEJA2 = 0x9c553b;
  const OSC = 0x2b2d30, VID = 0x46525c, LAD = 0x9a5a45, HIERRO = 0x3a3d40;

  // ---------- main volumes ----------
  caja(3.1, 13.0, 0, 5.9, 6, 24.1, 'liso', BL);          // two-storey house, set back
  caja(0, 3.1, 0, 3.0, 6, 24.1, 'liso', BL2);            // low left wing
  caja(0, 3.1, 3.0, 3.2, 6, 6.2, 'liso', BL);
  caja(0, 0.15, 3.0, 3.2, 6.2, 24.1, 'liso', BL);
  caja(0, 3.1, 3.0, 3.2, 23.9, 24.1, 'liso', BL);
  caja(9.2, 13.1, 0, 3.15, 0.12, 6, 'liso', BL2);        // garage body
  caja(6.9, 9.2, 0, 2.5, 0.2, 6, 'liso', BL);            // room behind the grilled window

  // ---------- patio ----------
  caja(0.2, 6.9, 0, 0.05, 0.1, 6, 'ladrillo', 0xa8604c);
  caja(0, 0.2, 0, 2.7, 0.4, 6, 'liso', BL);
  ventana('frente', 0.6, 2.6, 0.9, 2.2, 6, {vidrio: VID, marco: BL, nx: 3});
  caja(3.5, 4.5, 0.05, 2.2, 5.94, 6, 'metal', 0x5b4032);
  ventana('frente', 4.8, 6.5, 0.9, 2.2, 6, {vidrio: VID, marco: BL, nx: 3});

  // ---------- front wall ----------
  caja(0, 0.55, 0, 2.95, 0, 0.45, 'liso', BL);
  caja(4.5, 4.75, 0, 2.95, 0, 0.45, 'liso', BL);
  caja(0.55, 4.5, 2.55, 2.95, 0.02, 0.4, 'liso', BL2);
  caja(4.75, 9.0, 0, 2.5, 0, 0.25, 'liso', BL);
  caja(4.75, 9.0, 0, 0.14, -0.03, 0, 'concreto', 0x9a9891);

  // ---------- clay tile copings ----------
  function tejas(x0, x1, yF, zF, yB, zB, filas){
    caja(x0, x1, yF - 0.07, yF - 0.01, zF + 0.04, zB, 'liso', 0x7c4534);
    inclinado(x0, x1, yF, zF, yB, zB, 'liso', TEJA2);
    cuad([x0, yF - 0.05, zF + 0.04], [x0, yF - 0.05, zB], [x0, yB, zB], [x0, yF, zF], 'liso', TEJA2);
    cuad([x1, yF - 0.05, zF + 0.04], [x1, yF - 0.05, zB], [x1, yB, zB], [x1, yF, zF], 'liso', TEJA2);
    pano('fondo', x0, x1, yF - 0.05, yB, zB, 'liso', TEJA2);
    const n = Math.round((x1 - x0) / 0.24), w = (x1 - x0) / n;
    const tonos = [TEJA, 0xc27a58, 0xa85f43, 0xb97153, 0x945039];
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + 0.02, d = x0 + (i + 1) * w - 0.02;
      const b = a + (d - a) * 0.28, c = a + (d - a) * 0.72;
      for (let j = 0; j < filas; j++) {
        const t0 = j / filas, t1 = (j + 1) / filas;
        const z0 = zF + (zB - zF) * t0, z1 = zF + (zB - zF) * t1;
        const y0 = yF + (yB - yF) * t0, y1 = yF + (yB - yF) * t1;
        const h0 = 0.1, h1 = 0.06, col = tonos[(i * 3 + j * 2) % 5];
        cuad([a, y0, z0], [b, y0 + h0, z0], [b, y1 + h1, z1], [a, y1, z1], 'liso', col);
        cuad([b, y0 + h0, z0], [c, y0 + h0, z0], [c, y1 + h1, z1], [b, y1 + h1, z1], 'liso', col);
        cuad([c, y0 + h0, z0], [d, y0, z0], [d, y1, z1], [c, y1 + h1, z1], 'liso', col);
        cuad([a, y0, z0], [b, y0 + h0, z0], [c, y0 + h0, z0], [d, y0, z0], 'liso', 0x6e3c2c);
      }
    }
  }
  tejas(0, 4.85, 2.95, -0.45, 3.35, 0.5, 3);
  tejas(4.85, 9.1, 2.52, -0.35, 2.8, 0.5, 2);

  // brick wall rising behind the lower coping
  caja(4.85, 9.2, 0, 3.2, 0.5, 0.72, 'ladrillo', LAD);
  caja(4.85, 9.2, 3.2, 3.26, 0.47, 0.75, 'concreto', 0x8d837a);

  // ---------- razor wire above the gate ----------
  for (let i = 0; i < 5; i++) {
    const x = 0.1 + i * 1.12;
    caja(x, x + 0.04, 3.1, 4.15, 0.42, 0.46, 'metal', HIERRO);
  }
  caja(0.1, 4.62, 3.42, 3.435, 0.43, 0.445, 'metal', 0x6d7073);
  caja(0.1, 4.62, 3.98, 3.995, 0.43, 0.445, 'metal', 0x6d7073);
  for (let i = 0; i < 15; i++) {
    const cx = 0.42 + i * 0.275, r = 0.32, g = 0.018, N = 10;
    for (let k = 0; k < N; k++) {
      const p = k * 2 * Math.PI / N, q = (k + 1) * 2 * Math.PI / N;
      const P = (ang, rr) => [cx + Math.cos(ang) * rr, 3.69 + Math.sin(ang) * rr, 0.44];
      cuad(P(p, r), P(q, r), P(q, r - g), P(p, r - g), 'metal', 0x74787b);
    }
  }

  // ---------- green gate ----------
  const gz0 = 0.12, gz1 = 0.19;
  caja(0.55, 0.65, 0, 2.55, gz0, gz1, 'metal', VERDE);
  caja(4.4, 4.5, 0, 2.55, gz0, gz1, 'metal', VERDE);
  caja(0.65, 4.4, 2.45, 2.55, gz0, gz1, 'metal', VERDE);
  caja(0.65, 4.4, 0.05, 0.17, gz0, gz1, 'metal', VERDE);
  caja(3.45, 3.55, 0.17, 2.45, gz0, gz1, 'metal', VERDE);
  caja(0.65, 4.4, 1.2, 1.24, gz0 + 0.01, gz1 - 0.01, 'metal', VERDE);
  caja(0.65, 4.4, 1.42, 1.46, gz0 + 0.01, gz1 - 0.01, 'metal', VERDE);
  for (let i = 1; i < 20; i++) {
    const x = 0.65 + i * 0.14;
    caja(x - 0.011, x + 0.011, 0.17, 2.45, 0.143, 0.167, 'metal', 0x26382d);
  }
  for (let i = 1; i < 6; i++) {
    const x = 3.55 + i * 0.142;
    caja(x - 0.011, x + 0.011, 0.17, 2.45, 0.143, 0.167, 'metal', 0x26382d);
  }
  // scrollwork band
  for (let i = 0; i < 13; i++) {
    const cx = 0.79 + i * 0.28, cy = 1.33;
    if (cx > 3.36 && cx < 3.64) continue;
    for (let k = 0; k < 6; k++) {
      const p = k * Math.PI / 3, q = p + Math.PI / 3;
      cuad([cx + Math.cos(p) * 0.1, cy + Math.sin(p) * 0.1, 0.14], [cx + Math.cos(q) * 0.1, cy + Math.sin(q) * 0.1, 0.14],
        [cx + Math.cos(q) * 0.08, cy + Math.sin(q) * 0.08, 0.14], [cx + Math.cos(p) * 0.08, cy + Math.sin(p) * 0.08, 0.14], 'metal', 0x26382d);
    }
  }
  caja(2.75, 3.5, 1.12, 1.45, 0.19, 0.5, 'metal', 0x1d4a35);   // letter box
  caja(3.6, 4.35, 0.2, 1.15, 0.165, 0.185, 'metal', VERDE);

  // ---------- window with bulging green grille ----------
  ventana('frente', 5.6, 8.5, 0.8, 2.15, 0, {vidrio: 0x59666a, marco: 0xd9dad6, nx: 4});
  const rz = -0.25;
  for (let i = 0; i <= 16; i++) {
    const x = 5.5 + i * 3.1 / 16;
    caja(x - 0.011, x + 0.011, 0.72, 2.22, rz, rz + 0.022, 'metal', 0x3c5a48);
  }
  for (let j = 0; j <= 6; j++) {
    const y = 0.72 + j * 0.25;
    caja(5.49, 8.61, y - 0.011, y + 0.011, rz + 0.003, rz + 0.025, 'metal', 0x3c5a48);
    caja(5.49, 5.512, y - 0.011, y + 0.011, rz, 0, 'metal', 0x3c5a48);
    caja(8.588, 8.61, y - 0.011, y + 0.011, rz, 0, 'metal', 0x3c5a48);
  }
  for (let i = 0; i < 8; i++) {
    const x = 5.6 + i * 0.41;
    caja(x, x + 0.02, 0.71, 0.73, rz, 0, 'metal', 0x3c5a48);
    caja(x, x + 0.02, 2.21, 2.23, rz, 0, 'metal', 0x3c5a48);
  }
  // small ventilation block
  rejilla(5.15, 5.5, 0.25, 0.55, 3, 3, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.012, 'liso', 0x4a4440);
  }, {margenX: 0.02, margenY: 0.02});

  // ---------- garage front ----------
  caja(9.0, 9.35, 0, 2.6, -0.05, 0.3, 'ladrillo', GRIS);
  caja(12.5, 13.15, 0, 2.6, -0.05, 0.3, 'ladrillo', GRIS);
  caja(9.0, 13.15, 2.6, 3.35, -0.08, 0.3, 'ladrillo', GRIS);
  caja(9.0, 13.15, 3.35, 3.42, -0.12, 0.34, 'concreto', 0xa9adb3);
  caja(9.35, 12.5, 0.04, 2.6, 0.05, 0.12, 'metal', 0xdcdedd);
  for (let i = 0; i <= 4; i++) {
    const x = 9.37 + i * 0.765;
    caja(x, x + 0.05, 0.04, 2.58, 0.02, 0.05, 'metal', 0xc6c9c9);
  }
  caja(9.35, 12.5, 1.32, 1.37, 0.025, 0.05, 'metal', 0xc6c9c9);
  caja(9.35, 12.5, 2.52, 2.58, 0.022, 0.05, 'metal', 0xc6c9c9);
  caja(10.94, 11.0, 1.1, 1.28, -0.01, 0.05, 'metal', 0x55585a);
  // vertical pharmacy sign on the right pier
  caja(12.58, 13.04, 0.85, 2.5, -0.13, -0.05, 'metal', 0x1f3f86);
  const letras = 'DROGUERIA';
  for (let i = 0; i < 9; i++) {
    const y = 2.47 - i * 0.177;
    aviso('frente', 12.62, 13.0, y - 0.175, y, -0.145, letras[i], {fondo: 0x1f3f86, tinta: 0xffffff});
  }

  // ---------- upper storey ----------
  // left bay: three-pane window
  ventana('frente', 3.9, 5.9, 4.4, 5.15, 6, {vidrio: 0x36414a, marco: 0xf0f0ec, nx: 3});
  caja(3.8, 6.0, 4.3, 4.37, 5.9, 6, 'liso', BL2);
  // middle bay: long glazed band, slightly projecting
  caja(6.55, 10.75, 3.1, 5.7, 5.55, 6, 'liso', BL);
  ventana('frente', 6.8, 10.5, 3.75, 5.35, 5.55, {vidrio: 0x3b454c, marco: 0xe4e4df, nx: 6, ny: 1});
  baranda('frente', 6.75, 10.55, 3.6, 5.42, {alto: 0.75, color: HIERRO, cada: 0.16});
  caja(6.7, 10.6, 3.53, 3.6, 5.36, 5.55, 'concreto', 0xc4c4be);
  // right bay: brownish panels and glass
  ventana('frente', 11.0, 12.75, 3.8, 5.25, 6, {vidrio: 0x4c4a45, marco: 0x8c7762, nx: 3, ny: 2});
  caja(10.95, 12.8, 3.4, 3.72, 5.95, 6, 'liso', 0x9b8468);

  // eaves and roof
  caja(3.1, 13.0, 5.7, 5.9, 5.3, 6, 'liso', 0xf0f0ec);
  caja(3.1, 13.0, 5.9, 5.98, 5.25, 6.3, 'liso', 0xb9b9b4);
  techo(3.3, 12.8, 6.3, 23.9, 5.93, 'concreto', 0x96938c);
  caja(3.1, 3.3, 5.9, 6.2, 6.3, 24.1, 'liso', BL);
  caja(12.8, 13.0, 5.9, 6.2, 6.3, 24.1, 'liso', BL);
  caja(3.3, 12.8, 5.9, 6.2, 23.9, 24.1, 'liso', BL);
  caja(7.4, 9.0, 5.9, 6.4, 13, 14.6, 'liso', BL2);
  techo(7.5, 8.9, 13.1, 14.5, 6.42, 'vidrio', 0x7f929b);
  techo(9.4, 13.0, 0.4, 5.5, 3.17, 'concreto', 0x8f8c85);
  techo(0.2, 3.0, 6.3, 23.8, 3.02, 'concreto', 0x8f8c85);

  // ---------- sides and back ----------
  ventana('izq', 10, 11.2, 4.4, 5.2, 3.1, {vidrio: VID, marco: BL2, nx: 2});
  ventana('izq', 17, 18.2, 4.4, 5.2, 3.1, {vidrio: VID, marco: BL2, nx: 2});
  // Flat panes on the back wall keep the details within the lot.
  for (let i = 0; i < 3; i++) {
    const x = 4.0 + i * 3.0;
    pano('fondo', x, x + 1.9, 3.9, 5.2, 24.115, 'vidrio', VID);
    pano('fondo', x, x + 1.9, 0.9, 2.2, 24.115, 'vidrio', VID);
  }
  pano('fondo', 1.0, 2.0, 0.02, 2.15, 24.115, 'metal', 0x6b5a4a);
}
