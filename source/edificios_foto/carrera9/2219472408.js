export const medidas = { ancho: 11.4, fondo: 16.6, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.4, D = 16.6;
  const BLANCO = 0xd3d6d8, PARED = 0xbfc5c7, PANEL = 0xd9dcde, JUNTA = 0x8f9496;
  const ROJO = 0x9c2529, ROJO_OSC = 0x64171b, ALU = 0x9a9c9b, VID = 0x3c484e;
  const LATERAL = 0xb0b3b1, OSCURO = 0x33383a;

  // ---------- Massing ----------
  caja(0, W, 0, 8.3, 0.3, D, 'concreto', LATERAL);
  // front skin: ground floor piers, leaving entrance and garage recessed
  caja(0, 0.45, 0, 3.0, 0, 0.3, 'liso', BLANCO);
  caja(4.15, 6.15, 0, 3.0, 0, 0.3, 'liso', BLANCO);
  caja(8.15, W, 0, 3.0, 0, 0.3, 'liso', BLANCO);
  // upper front wall and tall parapet
  caja(0, W, 3.0, 9.3, 0, 0.3, 'concreto', PARED);
  // side and rear parapets
  caja(0, 0.2, 8.3, 9.3, 0.3, D, 'concreto', LATERAL);
  caja(W - 0.2, W, 8.3, 9.3, 0.3, D, 'concreto', LATERAL);
  caja(0.2, W - 0.2, 8.3, 9.0, D - 0.2, D, 'concreto', LATERAL);
  // parapet copings
  caja(0, W, 9.3, 9.37, -0.04, 0.34, 'concreto', 0xa3a8a8);
  caja(0, 0.24, 9.3, 9.35, 0.34, D, 'concreto', 0x9b9f9e);
  caja(W - 0.24, W, 9.3, 9.35, 0.34, D, 'concreto', 0x9b9f9e);

  // ---------- Roof ----------
  inclinado(0.2, W - 0.2, 8.75, 0.3, 8.36, D - 0.2, 'metal', 0x8b9090);
  for (let i = 1; i < 14; i++) {
    const x = 0.2 + i * (W - 0.4) / 14;
    inclinado(x - 0.03, x + 0.03, 8.78, 0.3, 8.39, D - 0.2, 'metal', 0x737979);
  }
  for (const x of [2.6, 7.8]) {
    inclinado(x, x + 0.9, 8.72, 4, 8.55, 11.5, 'liso', 0xb9c4c4);
  }

  // ---------- Second floor: continuous strip of 8 windows ----------
  const X0 = 0.15, PASO = 1.37, Y0 = 4.98, Y1 = 7.2;
  for (let i = 0; i < 8; i++) {
    const a = X0 + i * PASO, b = a + PASO;
    const cortina = i === 5;
    ventana('frente', a, b, Y0, Y1, 0, {
      vidrio: cortina ? 0xaeb7ba : VID, marco: ALU, grosor: 0.05, saliente: 0.07
    });
    if (!cortina) {
      // pale railing seen right against the glass
      pano('frente', a + 0.06, b - 0.06, 5.93, 6.05, -0.035, 'liso', 0xa4adaf);
      for (let k = 0; k < 5; k++) {
        const c = a + 0.17 + k * 0.257;
        pano('frente', c - 0.045, c + 0.045, Y0 + 0.05, 5.93, -0.035, 'liso', 0x8f9a9d);
      }
    }
  }
  // phone number for rent on the last two windows
  aviso('frente', 8.43, 9.68, 6.42, 6.74, -0.04, '300816', {fondo: 0xc9ced0, tinta: 0x3a3f45});
  aviso('frente', 9.8, 10.62, 6.42, 6.74, -0.04, '1831', {fondo: 0xc9ced0, tinta: 0x3a3f45});
  pano('frente', 10.68, 10.83, 6.5, 6.67, -0.04, 'liso', 0x4f9a55);
  pano('frente', 10.87, 11.03, 6.5, 6.67, -0.04, 'liso', 0x3f6ea8);

  // lintel ledge over the windows
  caja(0, W, 7.24, 7.4, -0.12, 0, 'concreto', 0xb4babb);
  caja(0, 11.15, 7.2, 7.24, -0.08, 0, 'liso', 0x5c6162);

  // ---------- Red fascia ----------
  caja(0, 11.2, 4.05, 4.9, -0.12, 0, 'liso', ROJO);
  caja(0, 11.2, 4.9, 4.96, -0.16, 0, 'metal', 0x7c2226);
  for (const x of [1.95, 4.3, 6.65, 9.0]) {
    pano('frente', x - 0.01, x + 0.01, 4.05, 4.9, -0.125, 'liso', ROJO_OSC);
  }
  // red pilaster at the right end, down to the ground
  caja(10.4, 11.2, 0, 4.05, -0.12, 0, 'liso', ROJO);
  pano('frente', 10.4, 11.2, 4.04, 4.06, -0.125, 'liso', ROJO_OSC);
  pano('frente', 10.4, 11.2, 1.29, 1.31, -0.125, 'liso', ROJO_OSC);

  // ---------- White panel band over the ground floor ----------
  caja(0, 10.4, 3.1, 4.05, -0.06, 0, 'liso', PANEL);
  for (let i = 1; i < 8; i++) {
    const x = X0 + i * PASO;
    pano('frente', x - 0.01, x + 0.01, 3.1, 4.05, -0.065, 'liso', JUNTA);
  }
  pano('frente', 4.15, 10.4, 3.05, 3.1, -0.01, 'liso', 0x55595a);

  // ---------- Entrance ----------
  ventana('frente', 0.45, 1.65, 0, 2.95, 0.3, {vidrio: 0x23282a, marco: 0xc9cdce, grosor: 0.06, saliente: 0.05});
  caja(1.65, 4.15, 0, 3.0, 0.12, 0.3, 'liso', BLANCO);
  for (let i = 0; i < 3; i++) {
    const a = 1.68 + i * 0.82;
    ventana('frente', a, a + 0.82, 0.05, 2.92, 0.12, {vidrio: 0x3b4648, marco: 0xe2e5e6, grosor: 0.07, saliente: 0.07});
  }
  // white surround
  caja(0.4, 4.2, 2.95, 3.06, -0.05, 0.12, 'liso', 0xe2e5e6);
  caja(4.1, 4.2, 0, 2.95, -0.05, 0.12, 'liso', 0xe2e5e6);
  caja(0.38, 0.46, 0, 2.95, -0.03, 0.1, 'liso', 0xe2e5e6);
  caja(0.85, 1.2, 2.86, 2.95, 0.05, 0.3, 'liso', OSCURO);
  aviso('frente', 1.8, 2.36, 1.75, 2.25, 0.07, 'ENTRADA', {fondo: 0x4a9a3c, tinta: 0xffffff});
  aviso('frente', 2.62, 3.18, 1.75, 2.15, 0.07, 'HORARIO', {fondo: 0xdfe8ea, tinta: 0x3a7f94});

  // ---------- Wall between entrance and garage ----------
  pano('frente', 4.79, 4.81, 0, 3.05, -0.005, 'liso', JUNTA);
  aviso('frente', 4.42, 4.62, 2.1, 2.45, -0.02, 'D1', {fondo: 0xe6e4de, tinta: 0x8a6a3a});
  // conduits and junction box
  caja(5.05, 5.1, 3.15, 4.05, -0.11, -0.06, 'metal', 0xa9adae);
  caja(5.15, 5.2, 3.15, 4.05, -0.11, -0.06, 'metal', 0xa9adae);
  caja(5.0, 5.25, 3.02, 3.17, -0.13, 0, 'metal', 0x9fa3a4);
  // caged meter box
  caja(5.25, 6.0, 1.45, 2.25, -0.08, 0, 'metal', 0x747a78);
  for (let i = 0; i <= 5; i++) {
    const x = 5.25 + i * 0.146;
    caja(x, x + 0.02, 1.45, 2.25, -0.12, -0.08, 'metal', 0xc2c5c4);
  }
  for (let j = 0; j <= 3; j++) {
    const y = 1.45 + j * 0.26;
    caja(5.25, 6.0, y, y + 0.02, -0.13, -0.08, 'metal', 0xc2c5c4);
  }

  // ---------- Garage roller shutter ----------
  caja(6.15, 8.15, 0, 3.0, 0.16, 0.3, 'metal', 0xa9adae);
  for (let j = 0; j < 24; j++) {
    const y = 0.06 + j * 0.122;
    caja(6.2, 8.1, y, y + 0.095, 0.13, 0.16, 'liso', 0xced1d2);
  }
  caja(6.03, 6.17, 0, 3.05, -0.04, 0.16, 'liso', 0xdee1e2);
  caja(8.13, 8.27, 0, 3.05, -0.04, 0.16, 'liso', 0xdee1e2);
  pano('frente', 7.02, 7.18, 0.18, 0.34, 0.125, 'liso', 0xb7babb);

  // ---------- Right blank wall ----------
  aviso('frente', 8.62, 8.84, 2.1, 2.46, -0.02, 'P', {fondo: 0xe4e4e6, tinta: 0x2c2c34});
  caja(8.45, 8.6, 3.0, 3.09, -0.12, 0, 'liso', 0x5a5e60);
  caja(9.85, 10.0, 2.98, 3.1, -0.14, 0, 'liso', 0x5a5e60);
  // cable from the lamp to the downpipes, over the pilaster
  const cable = [[10.0, 3.02], [10.35, 2.92], [10.65, 2.94], [10.85, 3.15], [10.98, 3.5], [11.1, 3.75], [11.25, 3.8]];
  for (let i = 0; i < cable.length - 1; i++) {
    const [xa, ya] = cable[i], [xb, yb] = cable[i + 1];
    cuad([xa, ya - 0.018, -0.135], [xb, yb - 0.018, -0.135], [xb, yb + 0.018, -0.135], [xa, ya + 0.018, -0.135], 'liso', 0x9a9ea0);
  }

  // ---------- Downpipes at the right edge ----------
  caja(11.21, 11.28, 0, 9.25, -0.1, 0, 'liso', 0xc6cacc);
  caja(11.31, 11.38, 0, 7.24, -0.1, 0, 'liso', 0xb7bcbe);
  for (const y of [1.2, 3.0, 4.9, 6.4]) {
    caja(11.2, 11.39, y, y + 0.05, -0.115, 0, 'metal', 0x8d9294);
  }

  // ---------- Floodlights and camera on the fascia ----------
  for (const x of [2.85, 5.6, 8.3]) {
    caja(x - 0.05, x + 0.05, 4.94, 5.04, -0.3, -0.05, 'metal', 0x6d7173);
    caja(x - 0.15, x + 0.15, 5.0, 5.16, -0.38, -0.28, 'liso', 0xd5d8d8);
    pano('frente', x - 0.13, x + 0.13, 5.02, 5.14, -0.385, 'liso', 0xfffff2);
  }
  caja(10.7, 10.83, 4.95, 5.08, -0.24, -0.02, 'liso', 0xe0e2e2);
  pano('frente', 10.74, 10.79, 4.99, 5.04, -0.245, 'liso', 0x222426);

  // ---------- D1 light box at the left end ----------
  caja(0.02, 0.95, 4.0, 5.75, -0.42, -0.1, 'metal', 0xc3c6c7);
  pano('frente', 0.06, 0.91, 4.04, 5.71, -0.425, 'liso', 0xc8202a);
  aviso('frente', 0.1, 0.87, 5.42, 5.67, -0.43, 'Tiendas', {fondo: 0xc8202a, tinta: 0xffffff});
  aviso('frente', 0.12, 0.85, 4.4, 5.38, -0.43, 'D1', {fondo: 0xc8202a, tinta: 0xffffff});
  aviso('frente', 0.08, 0.89, 4.08, 4.32, -0.43, '¡de todos!', {fondo: 0xf0f0ee, tinta: 0x222222});

  // ---------- Rear facade (inferred) ----------
  rejilla(0.8, W - 0.8, 5.2, 6.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: VID, marco: ALU, nx: 2});
  }, {margenX: 0.35, margenY: 0.1});
  ventana('fondo', 6.6, 9.4, 1.4, 2.6, D, {vidrio: VID, marco: ALU, nx: 3});
  pano('fondo', 2, 3.1, 0, 2.3, D + 0, 'metal', 0x6f7577);
  // side party walls stay blank, as they adjoin the neighbours
}
