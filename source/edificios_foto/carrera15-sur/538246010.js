export const medidas = { ancho: 11.9, fondo: 24.6, alto: 14.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd6d3cb, NEGRO = 0x202124, GRIS = 0x9b978e, OSCURO = 0x17181a;
  const VID = 0x46515c, CORT = 0xaaa79f, ORO = 0x9a7b4c, NARANJA = 0xf0652a;
  const L = 7.7, R0 = 8.05, R1 = 11.6;

  // ---------- main volumes ----------
  caja(0, 11.9, 0, 2.9, 1.4, 24.6, 'concreto', GRIS);
  caja(0, 7.9, 2.7, 11.3, 0.35, 19, 'concreto', GRIS);
  caja(7.9, 11.9, 2.7, 11.3, 0.9, 19, 'concreto', GRIS);
  techo(0.1, 11.8, 19.1, 24.5, 2.92, 'concreto', 0x85827b);
  techo(0.2, 11.7, 0.4, 18.8, 11.32, 'concreto', 0x8d7468);

  // full-height piers
  caja(L, R0, 0, 11.7, -0.06, 1.4, 'liso', BLANCO);
  caja(R1, 11.9, 0, 11.7, -0.06, 1.4, 'liso', BLANCO);

  // ---------- left section, ground floor ----------
  caja(0, 0.45, 0, 2.7, 0.2, 1.4, 'liso', BLANCO);
  pano('frente', 0.45, 2.25, 0, 2.7, 1.38, 'metal', 0x1d1e20);
  for (let i = 0; i < 8; i++) caja(0.45, 2.25, 0.3 + i * 0.3, 0.33 + i * 0.3, 1.34, 1.4, 'metal', 0x303236);
  caja(2.25, L, 0, 2.7, 0.35, 1.4, 'liso', 0x2b2d30);
  caja(2.25, L, 0, 0.3, 0.27, 0.35, 'liso', BLANCO);
  caja(2.25, 2.37, 0.3, 2.45, 0.27, 0.35, 'liso', 0xe4e3df);
  caja(3.82, 4.12, 0.3, 2.45, 0.22, 0.35, 'liso', 0xe4e3df);
  caja(6.02, 6.16, 0.3, 2.45, 0.22, 0.35, 'liso', 0xe4e3df);
  caja(7.4, L, 0.3, 2.45, 0.22, 0.35, 'liso', 0xe4e3df);
  caja(2.25, L, 2.45, 2.7, 0.2, 0.35, 'liso', 0x2f4648);
  ventana('frente', 2.4, 3.8, 0.32, 2.42, 0.35, {vidrio: 0x3b444b, marco: 0xe4e3df, nx: 2, ny: 3});
  ventana('frente', 4.14, 6.0, 0.32, 2.42, 0.35, {vidrio: 0x343c43, marco: 0xe4e3df, nx: 2, ny: 1});
  ventana('frente', 6.18, 7.38, 0.32, 2.42, 0.35, {vidrio: 0x3b444b, marco: 0xe4e3df, nx: 2, ny: 2});
  aviso('frente', 4.2, 5.95, 0.36, 0.72, 0.27, 'TECNOLOGÍA', {fondo: 0x5a55a5, tinta: 0xffffff});
  pano('frente', 7.45, 7.66, 1.95, 2.25, 0.2, 'liso', 0xe6bd2e);

  // black projecting fascia above the shops
  caja(0, L, 2.7, 3.3, -0.45, 0.35, 'liso', NEGRO);
  caja(0, L, 3.18, 3.26, -0.49, -0.45, 'metal', 0x3a3c40);

  // ---------- left section, second floor: perforated screen ----------
  caja(0, L, 3.3, 7.05, 0, 0.35, 'liso', NEGRO);
  caja(0.1, L, 3.35, 5.6, -0.25, 0, 'liso', 0x141414);
  caja(0.05, 2.75, 3.35, 5.65, -0.33, -0.25, 'liso', ORO);
  caja(5.1, 7.68, 3.35, 5.65, -0.33, -0.25, 'liso', ORO);
  for (const x of [0.5, 2.4, 3.6, 5.4, 7.2]) caja(x, x + 0.05, 5.55, 5.85, -0.3, 0, 'metal', 0x5d4a35);

  const calado = (a0, a1, y0, y1, centros, bolas) => {
    const z = -0.343;
    for (let c = 0; c < centros.length; c++) {
      const [cx, cy] = centros[c];
      for (let ring = 0; ring < 14; ring++) {
        const r = 0.22 + ring * 0.19;
        const n = Math.round(2 * Math.PI * r / 0.145);
        for (let k = 0; k < n; k++) {
          const a = (k + (ring % 2) * 0.5) * 2 * Math.PI / n + ring * 0.12;
          const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
          if (x < a0 + 0.1 || x > a1 - 0.1 || y < y0 + 0.1 || y > y1 - 0.1) continue;
          let libre = true;
          for (let d = 0; d < centros.length; d++) {
            if (d !== c && Math.hypot(x - centros[d][0], y - centros[d][1]) < r) libre = false;
          }
          for (const b of bolas) if (Math.hypot(x - b[0], y - b[1]) < 0.18) libre = false;
          if (!libre) continue;
          const t = a + 0.55 + 0.35 * Math.sin(ring * 0.9);
          const ux = Math.cos(t) * 0.085, uy = Math.sin(t) * 0.085;
          const vx = -Math.sin(t) * 0.032, vy = Math.cos(t) * 0.032;
          cuad([x - ux, y - uy, z], [x + vx, y + vy, z], [x + ux, y + uy, z], [x - vx, y - vy, z], 'liso', 0x1a140d);
        }
      }
    }
    for (const [bx, by, col] of bolas) {
      caja(bx - 0.1, bx + 0.1, by - 0.06, by + 0.06, -0.42, -0.33, 'liso', col);
      caja(bx - 0.06, bx + 0.06, by - 0.1, by + 0.1, -0.42, -0.33, 'liso', col);
      pano('frente', bx - 0.035, bx + 0.035, by - 0.035, by + 0.035, -0.43, 'liso', 0xf2efe6);
    }
  };
  calado(0.05, 2.75, 3.35, 5.65, [[0.85, 5.1], [2.25, 4.75]],
    [[0.85, 5.1, 0xb3262c], [2.25, 4.75, 0xb3262c], [1.9, 3.85, 0x27418f]]);
  calado(5.1, 7.68, 3.35, 5.65, [[6.9, 5.15], [5.5, 4.8]],
    [[6.9, 5.15, 0xb3262c], [5.5, 4.8, 0x18181a], [5.8, 3.85, 0xd9592b]]);

  // central BILLAR sign
  caja(2.75, 5.1, 3.35, 5.68, -0.38, -0.25, 'liso', 0xd9cf9f);
  pano('frente', 2.84, 5.01, 3.44, 5.59, -0.39, 'liso', 0x5f9663);
  cuad([2.84, 3.44, -0.397], [5.01, 3.44, -0.397], [5.01, 4.15, -0.397], [2.84, 4.15, -0.397], 'liso', 0xd4703c);
  cuad([2.84, 3.44, -0.403], [3.35, 3.44, -0.403], [3.05, 4.15, -0.403], [2.84, 4.15, -0.403], 'liso', 0x5f9663);
  cuad([5.01, 3.44, -0.403], [4.5, 3.44, -0.403], [4.8, 4.15, -0.403], [5.01, 4.15, -0.403], 'liso', 0x5f9663);
  aviso('frente', 2.95, 4.9, 3.9, 4.75, -0.415, 'BILLAR', {fondo: 0xe6dcb0, tinta: 0x1d211c});
  aviso('frente', 3.4, 4.45, 3.55, 3.75, -0.415, 'COUNTRY CLUB', {fondo: 0x25231f, tinta: 0xe6dcb0});
  aviso('frente', 3.3, 4.55, 4.88, 5.15, -0.415, 'Club Pool', {fondo: 0xd4703c, tinta: 0xf4e9bd});
  caja(3.8, 4.06, 5.17, 5.39, -0.42, -0.38, 'liso', 0x161616);
  aviso('frente', 3.87, 3.99, 5.22, 5.34, -0.43, '8', {fondo: 0xf2efe6, tinta: 0x111111});
  // bulbs around the sign
  for (let i = 0; i < 14; i++) {
    const x = 2.88 + i * 0.16;
    pano('frente', x, x + 0.035, 5.61, 5.645, -0.39, 'liso', 0xfff4c4);
    pano('frente', x, x + 0.035, 3.38, 3.415, -0.39, 'liso', 0xfff4c4);
  }

  // ---------- long green sign ----------
  caja(0, 1.3, 6.2, 7.05, -0.05, 0, 'liso', 0xc4c1b9);
  caja(1.3, L, 6.2, 7.05, -0.14, 0, 'liso', 0x17443a);
  pano('frente', 1.36, 2.45, 6.25, 7.0, -0.15, 'liso', 0x26386d);
  cuad([1.5, 6.35, -0.157], [1.9, 6.3, -0.157], [2.0, 6.85, -0.157], [1.65, 6.9, -0.157], 'liso', 0x5a90b8);
  cuad([1.95, 6.3, -0.16], [2.35, 6.4, -0.16], [2.25, 6.85, -0.16], [2.05, 6.7, -0.16], 'liso', 0xb7784d);
  aviso('frente', 2.55, 4.0, 6.27, 6.52, -0.155, 'SALÓN DE POOL', {fondo: 0x17443a, tinta: 0xe9cf62});
  aviso('frente', 4.15, 5.85, 6.35, 6.83, -0.155, 'Café Billard', {fondo: 0x2a2419, tinta: 0xf0c65a});
  pano('frente', 4.12, 5.88, 6.83, 6.87, -0.155, 'liso', 0xc99b3c);
  pano('frente', 4.12, 5.88, 6.31, 6.35, -0.155, 'liso', 0xc99b3c);
  const bolasV = [[6.45, 6.65, 0xe8e4d8], [6.75, 6.5, 0x2e8060], [7.0, 6.7, 0xb52f32], [7.27, 6.52, 0x2c3b78]];
  for (const [x, y, c] of bolasV) {
    pano('frente', x - 0.1, x + 0.1, y - 0.06, y + 0.06, -0.15, 'liso', c);
    pano('frente', x - 0.06, x + 0.06, y - 0.1, y + 0.1, -0.153, 'liso', c);
    pano('frente', x - 0.03, x + 0.03, y - 0.03, y + 0.03, -0.158, 'liso', 0xf4f1e8);
  }

  // ---------- left section, third and fourth floors ----------
  caja(0, L, 7.05, 8.6, 0.2, 0.35, 'liso', NEGRO);
  caja(0, L, 9.7, 11.1, 0.2, 0.35, 'liso', NEGRO);
  caja(0, L, 8.6, 8.85, -0.06, 0.35, 'liso', NEGRO);
  caja(0, L, 8.85, 9.7, -0.06, 0.35, 'liso', BLANCO);
  caja(0, L, 9.62, 9.7, -0.1, -0.06, 'liso', 0xbab6ad);
  const fila = (y0, y1, cols) => {
    caja(0, 0.08, y0, y1, -0.03, 0.2, 'liso', NEGRO);
    caja(3.72, 4.02, y0, y1, -0.03, 0.2, 'liso', NEGRO);
    const xs = [[0.1, 0.43], [0.45, 1.88], [1.9, 2.26], [2.28, 3.7], [4.04, 5.4], [5.42, 5.78], [5.8, 7.2], [7.22, 7.66]];
    xs.forEach(([a, b], i) => ventana('frente', a, b, y0 + 0.04, y1 - 0.04, 0.2, {vidrio: cols[i], marco: 0x1b1c1e, grosor: 0.06}));
  };
  fila(7.05, 8.6, [CORT, 0xb9b6ae, VID, 0xc04a36, 0xb2afa8, VID, 0xbab7b0, VID]);
  fila(9.7, 11.1, [VID, 0x6d8298, VID, 0x62758a, 0x555c61, 0x343a40, 0x4c5358, 0x343a40]);

  // cornice
  caja(0, L, 11.1, 11.45, -0.12, 0.35, 'liso', 0xc6c3ba);
  caja(0, L, 11.45, 11.7, -0.3, 0.35, 'liso', 0xb5b1a7);
  // downpipe on left edge
  caja(0, 0.07, 6.0, 11.45, -0.13, -0.02, 'metal', 0xc9c7c0);

  // ---------- right section ----------
  // ground floor: recessed store entrance
  pano('frente', R0, R1, 0, 2.75, 1.38, 'liso', OSCURO);
  ventana('frente', 8.1, 9.65, 0.05, 2.4, 1.36, {vidrio: 0x5c4938, marco: 0x2a2a2c, nx: 2});
  ventana('frente', 9.7, 11.55, 0.05, 2.4, 1.36, {vidrio: 0x353a40, marco: 0x2a2a2c, nx: 2, ny: 3});
  caja(9.62, 9.74, 0, 2.5, 1.1, 1.4, 'liso', NARANJA);
  caja(R0, R1, 2.5, 2.8, 0.1, 1.4, 'metal', 0x2b2b2d);
  for (let i = 0; i < 4; i++) caja(R0, R1, 2.53 + i * 0.06, 2.55 + i * 0.06, 0.07, 0.1, 'metal', 0x55565a);

  // orange Xiaomi sign
  caja(7.82, 11.88, 2.78, 4.2, -0.3, 0.9, 'liso', NARANJA);
  caja(8.68, 9.32, 3.19, 3.83, -0.335, -0.3, 'liso', 0xffffff);
  caja(8.63, 9.37, 3.25, 3.77, -0.333, -0.3, 'liso', 0xffffff);
  aviso('frente', 8.76, 9.24, 3.3, 3.72, -0.345, 'mi', {fondo: 0xffffff, tinta: NARANJA});
  pano('frente', 9.77, 9.79, 3.1, 3.9, -0.31, 'liso', 0xffffff);
  aviso('frente', 10.05, 11.6, 3.52, 3.82, -0.31, 'Tu tienda', {fondo: NARANJA, tinta: 0xffffff});
  aviso('frente', 10.05, 11.6, 3.18, 3.48, -0.31, 'Tecnológica', {fondo: NARANJA, tinta: 0xffffff});

  // second-floor window, nearly flush
  caja(R0, R1, 4.2, 5.9, 0.2, 0.9, 'liso', 0x3a3b3c);
  ventana('frente', 8.1, 11.55, 4.25, 5.82, 0.2, {vidrio: 0x59605f, marco: 0x26272a, nx: 3});
  aviso('frente', 10.3, 11.35, 5.0, 5.25, 0.12, 'BOLIRANA', {fondo: 0x3d4447, tinta: 0xe6e6e6});

  // slotted white balconies in front of recessed windows
  const balcon = (y0, y1) => {
    caja(R0, R1, y0, y0 + 0.14, -0.15, 0.9, 'liso', BLANCO);
    caja(R0, R1, y0 + 0.14, y0 + 0.3, -0.15, 0, 'liso', BLANCO);
    caja(R0, R1, y1 - 0.2, y1, -0.15, 0, 'liso', BLANCO);
    const n = 10, ranura = 0.13, w = (R1 - R0 - n * ranura) / (n + 1);
    for (let i = 0; i <= n; i++) {
      const x = R0 + i * (w + ranura);
      caja(x, Math.min(x + w, R1), y0 + 0.3, y1 - 0.2, -0.15, 0, 'liso', BLANCO);
    }
    for (const i of [2, 7]) {
      const x = R0 + i * (w + ranura) + w;
      caja(x, x + ranura, y0 + 0.3, y0 + 0.5, -0.13, 0, 'liso', BLANCO);
    }
  };
  balcon(5.88, 7.05);
  balcon(8.6, 9.7);
  ventana('frente', 8.1, 11.55, 6.1, 8.45, 0.9, {vidrio: 0x454d52, marco: 0x222326, nx: 4});
  ventana('frente', 8.1, 11.55, 8.8, 11.05, 0.9, {vidrio: 0x3e464c, marco: 0x222326, nx: 4});
  caja(R0, R1, 8.45, 8.6, 0, 0.9, 'liso', 0xb9b6ae);
  caja(R0, R1, 11.1, 11.45, -0.06, 0.95, 'liso', 0xc6c3ba);
  caja(R0 - 0.35, 11.9, 11.45, 11.7, -0.25, 0.95, 'liso', 0xaaa69d);

  // ---------- roof ----------
  caja(0, 0.15, 11.3, 11.7, 0.35, 19, 'concreto', 0xaaa69d);
  caja(11.75, 11.9, 11.3, 11.7, 0.95, 19, 'concreto', 0xaaa69d);
  caja(0.15, 11.75, 11.3, 11.7, 18.85, 19, 'concreto', 0xaaa69d);
  baranda('frente', 0.1, 7.8, 11.7, 0.05, {alto: 0.9, color: 0x222326, cada: 0.16});
  baranda('izq', 0.1, 7, 11.7, 0.08, {alto: 0.9, color: 0x222326, cada: 0.2});
  // set-back rooftop rooms
  caja(4.6, 11.5, 11.3, 13.7, 3.6, 12, 'liso', 0xcbc8c0);
  caja(4.45, 11.65, 13.7, 13.85, 3.4, 12.15, 'concreto', 0x99958c);
  ventana('frente', 5.1, 7.1, 12.2, 13.35, 3.6, {vidrio: VID, marco: 0x303236, nx: 3});
  ventana('frente', 8.6, 10.8, 12.2, 13.35, 3.6, {vidrio: VID, marco: 0x303236, nx: 3});
  pano('frente', 7.4, 8.25, 11.32, 13.35, 3.58, 'metal', 0x55585b);
  ventana('izq', 5.5, 7.5, 12.2, 13.35, 4.6, {vidrio: VID, marco: 0x303236, nx: 2});
  caja(8.8, 10.4, 13.85, 14.7, 7, 8.6, 'liso', 0x3b3f45);
  caja(9.3, 10.2, 11.7, 12.15, 0.15, 0.7, 'metal', 0xa9aaa8);

  // ---------- back ----------
  rejilla(0.5, 11.4, 3.3, 11.0, 4, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.45, y1 - 0.15, 19, {vidrio: VID, marco: 0x393b3e, nx: 3});
  }, {margenX: 0.4, margenY: 0.2});
  for (const y of [5.75, 8.35]) caja(0, 11.9, y, y + 0.14, 19, 19.06, 'liso', 0xb4b0a6);
  ventana('fondo', 1.2, 4.2, 1.1, 2.4, 24.52, {vidrio: VID, marco: 0x393b3e, nx: 3, saliente: 0.04});
  pano('fondo', 6, 7, 0, 2.2, 24.6, 'metal', 0x55585b);

  // blank party walls with exposed floor-slab lines
  for (const y of [5.75, 8.35, 11.0]) {
    pano('izq', 0.4, 18.95, y, y + 0.18, 0, 'liso', 0x86827a);
    pano('der', 1.4, 18.95, y, y + 0.18, 11.9, 'liso', 0x86827a);
  }
}
