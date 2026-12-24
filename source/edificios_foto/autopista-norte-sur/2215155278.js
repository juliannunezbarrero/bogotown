export const medidas = { ancho: 4.0, fondo: 18.2, alto: 4.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 4.0, D = 18.2;
  const BLANCO = 0xd3d2ce, SUCIO = 0xb4b2ab, GRIS = 0x8d8a80, OXIDO = 0x452e29, OXIDO2 = 0x36231f;
  const NEGRO = 0x17171a, PLATA = 0xa9abad, AZUL = 0x8fb4c8;
  const gx0 = 0.28, gx1 = 2.95, gy = 3.88;

  // ---------- main volumes ----------
  caja(0, W, 0, 3.6, 0.3, D, 'concreto', 0xb9b6ae);
  // front wall, with the gate opening left open
  caja(0, gx0, 0, 4.7, 0, 0.3, 'liso', BLANCO);
  caja(gx1, W, 0, 4.7, 0, 0.3, 'liso', BLANCO);
  caja(gx0, gx1, gy, 4.7, 0, 0.3, 'liso', BLANCO);
  caja(0, W, 4.7, 4.75, 0, 0.3, 'concreto', GRIS);
  // side and back parapets
  caja(0, 0.15, 3.6, 4.4, 0.3, D, 'concreto', 0xaaa79e);
  caja(W - 0.15, W, 3.6, 4.4, 0.3, D, 'concreto', 0xaaa79e);
  caja(0.15, W - 0.15, 3.6, 4.1, D - 0.15, D, 'concreto', 0xaaa79e);

  // ---------- roof: corrugated sheet sloping to the back ----------
  const rz0 = 0.3, rz1 = D - 0.15, ry0 = 4.25, ry1 = 3.68;
  inclinado(0.15, W - 0.15, ry0, rz0, ry1, rz1, 'metal', 0x8b8d8b);
  for (let i = 0; i < 12; i++) {
    const x = 0.3 + i * 0.3;
    inclinado(x, x + 0.07, ry0 + 0.02, rz0, ry1 + 0.02, rz1, 'metal', 0x747674);
  }
  const yr = z => ry0 + (ry1 - ry0) * (z - rz0) / (rz1 - rz0);
  for (const z of [4, 9, 14]) {
    inclinado(1.2, 2.7, yr(z) + 0.035, z, yr(z + 1.8) + 0.035, z + 1.8, 'liso', 0xc3c8c0);
  }

  // ---------- wall weathering and joints ----------
  pano('frente', 3.02, 3.94, 4.14, 4.7, -0.006, 'concreto', 0x77705f);
  pano('frente', 0, gx1, 4.6, 4.7, -0.005, 'liso', SUCIO);
  pano('frente', 0, gx0, 0, 0.45, -0.005, 'liso', 0x9b9890);
  pano('frente', gx1, W, 0, 0.45, -0.005, 'liso', 0x9b9890);
  pano('frente', gx1 + 0.03, gx1 + 0.05, 0.45, 4.7, -0.007, 'liso', 0x9a9892);
  pano('frente', 3.95, 3.97, 0, 4.7, -0.007, 'liso', 0x8f8d87);
  for (let i = 0; i < 9; i++) {
    const x = 0.15 + i * 0.32, h = 0.12 + ((i * 7) % 5) * 0.06;
    pano('frente', x, x + 0.05, 4.6 - h, 4.6, -0.006, 'liso', 0xbfbdb6);
  }

  // ---------- recessed gate ----------
  const gm = 1.55;
  caja(gx0, gx1, 0, gy, 0.22, 0.3, 'metal', OXIDO);
  for (let i = 0; i <= 18; i++) {
    const x = gx0 + (gx1 - gx0 - 0.025) * i / 18;
    caja(x, x + 0.025, 0.05, gy, 0.205, 0.22, 'metal', OXIDO2);
  }
  caja(gx0, gx0 + 0.06, 0, gy, 0.17, 0.22, 'metal', OXIDO2);
  caja(gx1 - 0.06, gx1, 0, gy, 0.17, 0.22, 'metal', OXIDO2);
  caja(gx0, gx1, gy - 0.08, gy, 0.17, 0.22, 'metal', OXIDO2);
  caja(gx0, gx1, 2.08, 2.13, 0.195, 0.22, 'metal', OXIDO2);
  caja(gm - 0.04, gm + 0.04, 0, gy, 0.195, 0.22, 'metal', 0x5a4038);
  caja(gm + 0.06, gm + 0.16, 1.05, 1.2, 0.15, 0.22, 'metal', 0x6b6660);
  // dark glazed strip in the shadowed gap at the top of the gate
  pano('frente', gx0 + 0.06, gx1 - 0.06, 3.44, gy - 0.08, 0.2, 'vidrio', 0x211d1e);

  // ---------- graffiti ----------
  const trazo = (x0, y0, x1, y1, w, z, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const ux = dx / l * w / 2, uy = dy / l * w / 2;
    const ax = x0 - ux, ay = y0 - uy, bx = x1 + ux, by = y1 + uy;
    cuad([ax - uy, ay + ux, z], [bx - uy, by + ux, z], [bx + uy, by - ux, z], [ax + uy, ay - ux, z], 'liso', col);
  };
  const L = {
    A: [[0, 0, 0.45, 1], [0.45, 1, 1, 0.05], [0.2, 0.4, 0.8, 0.4]],
    P: [[0.1, 0, 0.2, 1], [0.2, 1, 0.9, 0.8], [0.9, 0.8, 0.2, 0.45]],
    R: [[0.1, 0, 0.1, 1], [0.1, 1, 0.9, 0.78], [0.9, 0.78, 0.15, 0.5], [0.3, 0.5, 1, 0]],
    Z: [[0, 0.95, 0.95, 1], [0.95, 1, 0.05, 0.1], [0.05, 0.1, 1, 0]],
    E: [[0.1, 0, 0.1, 1], [0.1, 1, 0.95, 0.9], [0.1, 0.5, 0.8, 0.55], [0.1, 0, 1, 0.1]],
    S: [[1, 0.9, 0.1, 0.95], [0.1, 0.95, 0.15, 0.55], [0.15, 0.55, 0.9, 0.45], [0.9, 0.45, 0.85, 0.05], [0.85, 0.05, 0, 0.1]],
    D: [[0.1, 0, 0.1, 1], [0.1, 1, 0.9, 0.7], [0.9, 0.7, 0.9, 0.25], [0.9, 0.25, 0.1, 0]],
    O: [[0.1, 0.1, 0.1, 0.9], [0.1, 0.9, 0.9, 0.95], [0.9, 0.95, 0.9, 0.05], [0.9, 0.05, 0.1, 0.1]],
    K: [[0.1, 0, 0.1, 1], [0.95, 1, 0.15, 0.45], [0.3, 0.55, 1, 0]]
  };
  const letra = (c, x, y, w, h, capas) => {
    for (const [g, z, col] of capas) {
      for (const s of L[c]) trazo(x + s[0] * w, y + s[1] * h, x + s[2] * w, y + s[3] * h, g, z, col);
    }
  };
  const plata = [[0.31, 0.19, NEGRO], [0.22, 0.183, PLATA], [0.025, 0.176, 0x5d5f62]];
  const negra = [[0.29, 0.188, 0x8f9194], [0.235, 0.181, NEGRO], [0.02, 0.174, 0x77797c]];
  const azul = [[0.36, 0.19, AZUL], [0.3, 0.185, 0x23262b], [0.23, 0.179, 0xa3a5a6], [0.025, 0.173, 0x66696b]];
  // upper piece: silver letters, then black ones
  letra('A', 0.55, 2.4, 0.3, 0.98, plata);
  letra('P', 0.98, 2.5, 0.27, 0.98, plata);
  letra('R', 1.36, 2.38, 0.27, 0.98, plata);
  letra('Z', 1.8, 2.5, 0.24, 0.9, negra);
  letra('E', 2.16, 2.42, 0.22, 0.98, negra);
  letra('S', 2.5, 2.5, 0.22, 0.95, negra);
  // lower piece: silver with light blue outline
  letra('D', 0.55, 0.72, 0.36, 1.05, azul);
  letra('A', 1.14, 0.66, 0.36, 1.05, azul);
  letra('O', 1.72, 0.72, 0.32, 1.02, azul);
  letra('K', 2.3, 0.66, 0.38, 1.08, azul);
  // small tags along the bottom of the gate
  for (let i = 0; i < 10; i++) {
    const x = 1.15 + i * 0.13;
    trazo(x, 0.22 + (i % 3) * 0.03, x + 0.09, 0.38 - (i % 2) * 0.1, 0.02, 0.185, 0xb9b5b0);
    trazo(x + 0.09, 0.38 - (i % 2) * 0.1, x + 0.13, 0.24, 0.02, 0.184, 0xb9b5b0);
  }
  // black tags on the right pier
  const garabato = (pts, w, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      trazo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, -0.012, col);
    }
  };
  garabato([[3.12, 2.95], [3.22, 3.08], [3.18, 2.92], [3.3, 2.93], [3.36, 3.08], [3.42, 2.92], [3.48, 3.06], [3.55, 2.92], [3.62, 3.07], [3.68, 2.94], [3.82, 3.06]], 0.028, NEGRO);
  garabato([[3.1, 2.84], [3.84, 2.89]], 0.02, NEGRO);
  garabato([[3.12, 2.42], [3.16, 2.62], [3.28, 2.66], [3.3, 2.46], [3.42, 2.44], [3.46, 2.74], [3.54, 2.74], [3.56, 2.44], [3.68, 2.46], [3.7, 2.66], [3.82, 2.62], [3.86, 2.42]], 0.028, NEGRO);
  // tags on the left pier
  garabato([[0.06, 1.25], [0.2, 1.45], [0.08, 1.6], [0.21, 1.78], [0.07, 1.95]], 0.028, 0x2b4a63);
  garabato([[0.06, 2.6], [0.2, 2.72], [0.09, 2.85], [0.2, 2.98]], 0.022, NEGRO);

  // ---------- dark barred window, right pier ----------
  ventana('frente', 3.04, 3.93, 0.5, 2.2, 0, {vidrio: 0x2a2c33, marco: 0x4a403c, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
  for (let i = 0; i < 7; i++) {
    const x = 3.115 + i * 0.12;
    caja(x, x + 0.018, 0.5, 2.2, -0.055, 0, 'metal', 0x3a302d);
  }
  caja(3.0, 3.97, 0.43, 0.5, -0.07, 0, 'concreto', 0x9c9990);

  // ---------- sheet plate and floodlight above the gate ----------
  caja(1.28, 1.8, 3.8, 4.06, -0.05, 0, 'metal', 0x87969a);
  cuad([1.25, 3.77, -0.13], [1.83, 3.75, -0.13], [1.82, 4.07, -0.05], [1.27, 4.08, -0.05], 'metal', 0x94a3a6);
  caja(1.52, 1.56, 4.27, 4.31, -0.18, 0, 'metal', 0x55585a);
  caja(1.45, 1.63, 4.25, 4.35, -0.28, -0.16, 'metal', 0x6d7072);
  pano('frente', 1.47, 1.61, 4.265, 4.335, -0.285, 'liso', 0xd8d8cf);

  // ---------- blank party walls: stains and structural bands ----------
  for (let i = 0; i < 5; i++) {
    const z = 0.6 + i * 4.2;
    pano('izq', z, z + 0.25, 0, 3.6, 0, 'concreto', 0x9d9a91);
    pano('der', z, z + 0.25, 0, 3.6, W, 'concreto', 0x9d9a91);
  }

  // ---------- back facade (inferred) ----------
  pano('fondo', 0.5, 1.4, 0, 2.15, D, 'metal', 0x54433c);
  pano('fondo', 2.1, 3.4, 1.1, 2.2, D, 'vidrio', 0x39434a);
  pano('fondo', 0, W, 3.5, 3.6, D, 'concreto', GRIS);
}
