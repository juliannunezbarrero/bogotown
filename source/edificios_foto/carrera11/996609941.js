export const medidas = { ancho: 10.3, fondo: 28.4, alto: 23.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xb8b0a3, CON2 = 0xa39a8c, BAJO = 0x857d72, MURO = 0xc3beb3;
  const LAD = 0xa9603f, LAD2 = 0xb87350, OSC = 0x37332f, VID = 0x23282c;
  const MAD = 0x9b7a55, ACERO = 0x8b8e90, NEGRO = 0x29292b;
  const H = 3.1, E = 0.38;
  const T = [];
  for (let i = 0; i < 7; i++) T.push(3.7 + H * i);
  const X0 = 0.05, X1 = 10.0, ZF = 28.4;

  // ---------- slabs, with undersides and ribs ----------
  for (let i = 0; i < 7; i++) {
    const t = T[i], b = t - E;
    caja(X0, X1, b, t, 0, ZF, 'concreto', i % 2 ? CON : 0xbdb5a8);
    cuad([X0, b, 0], [X1, b, 0], [X1, b, ZF], [X0, b, ZF], 'concreto', BAJO);
    // ribs below the front overhang
    for (const x of [0.5, 3.4, 6.9, 9.3]) {
      caja(x, x + 0.25, b - 0.22, b, 0.35, 4.6, 'concreto', CON2);
      cuad([x, b - 0.22, 0.35], [x + 0.25, b - 0.22, 0.35], [x + 0.25, b - 0.22, 4.6], [x, b - 0.22, 4.6], 'concreto', BAJO);
    }
    // timber formwork projecting on the right side of the upper floors
    if (i >= 4) {
      caja(X1 - 0.1, 10.3, t - 0.12, t - 0.02, 1.5, 28.2, 'liso', MAD);
      cuad([X1, t - 0.12, 1.5], [10.3, t - 0.12, 1.5], [10.3, t - 0.12, 28.2], [X1, t - 0.12, 28.2], 'liso', 0x7d6040);
    }
  }

  // ---------- ground floor ----------
  caja(1.2, 8.8, 0, T[0] - E, 1.8, 27.4, 'liso', OSC);
  for (const x of [1.3, 5.0, 8.2]) caja(x, x + 0.85, 0, T[0] - E, 0.9, 1.8, 'concreto', CON2);
  caja(8.8, 9.6, 0, T[0] - E, 6.5, 27.4, 'ladrillo', 0x8f5b42);
  caja(0.3, 1.2, 0, T[0] - E, 2.5, 27.4, 'concreto', CON2);
  for (let k = 0; k < 4; k++) pano('der', 8 + k * 4.8, 10.6 + k * 4.8, 0.2, 2.7, 9.62, 'liso', OSC);

  // ---------- blank concrete core wall on the left side ----------
  caja(0.03, 2.6, 0, 23.4, 8.6, 18, 'concreto', MURO);
  for (let i = 0; i < 14; i++) {
    const y = 1.6 + i * 1.55;
    pano('izq', 8.6, 18, y, y + 0.04, 0.015, 'concreto', 0xa29d93);
  }
  for (let k = 1; k < 6; k++) {
    const z = 8.6 + k * 9.4 / 6;
    pano('izq', z, z + 0.035, 0, 23.4, 0.01, 'concreto', 0xaaa59b);
  }

  // ---------- upper storeys ----------
  const colsD = [1.0, 6.2, 11.4, 16.6, 21.8, 26.6];
  for (let i = 1; i < 7; i++) {
    const a = T[i - 1], b = T[i] - E, m = b - a;
    // recessed interior mass
    caja(1.9, 8.3, a, b, 4.6, 25.6, 'liso', OSC);

    // front: deep openings
    pano('frente', 1.95, 5.15, a + 0.02, b, 4.56, 'vidrio', VID);
    pano('frente', 5.85, 8.25, a + 0.02, b, 4.56, 'vidrio', VID);
    if (i <= 4) {
      caja(3.4, 5.1, a, b, 4.1, 4.6, 'ladrillo', i % 2 ? LAD : LAD2);
      if (i % 2 === 0) caja(6.9, 8.3, a, b, 4.0, 4.6, 'ladrillo', LAD2);
      else caja(5.9, 8.2, a, a + 1.1, 3.8, 4.6, 'ladrillo', LAD);
    }

    // front columns and central brick pier
    caja(1.3, 2.5, a, b, 1.0, 1.6, 'concreto', CON);
    caja(8.0, 9.1, a, b, 1.0, 1.6, 'concreto', CON);
    if (i <= 3) caja(5.2, 5.8, a, b, 1.3, 3.6, 'ladrillo', LAD);
    else caja(5.2, 5.75, a, b, 2.2, 3.0, 'concreto', CON2);

    // right side: columns with brick piers between them
    for (let k = 0; k < colsD.length; k++) {
      const z = colsD[k];
      if (k > 0) caja(8.9, 9.6, a, b, z, z + 0.9, 'concreto', CON);
      if (k < colsD.length - 1) {
        const s = z + 0.9, f = colsD[k + 1];
        if (i <= 4) {
          caja(8.3, 9.45, a, b, s + 1.0, s + 2.3, 'ladrillo', (i + k) % 2 ? LAD : LAD2);
          if ((i + k) % 3 !== 0) caja(9.2, 9.4, a, a + 1.0, s + 2.3, f, 'ladrillo', LAD);
          else caja(9.2, 9.4, a, b, f - 0.8, f, 'ladrillo', LAD2);
        }
        pano('der', s + 2.4, f - 0.1, a + 0.1, b - 0.1, 8.33, 'vidrio', VID);
      }
    }

    // left side, front bay
    caja(0.6, 1.2, a, b, 5.2, 6.1, 'concreto', CON);
    if (i <= 3) {
      caja(0.6, 0.8, a, i === 2 ? b : a + 1.6, 6.1, 8.6, 'ladrillo', LAD2);
      caja(1.2, 1.9, a, b, 4.7, 5.2, 'ladrillo', LAD);
    }
    pano('izq', 6.2, 8.5, a + 0.1, b - 0.1, 1.87, 'vidrio', VID);

    // left side, rear bay
    for (const z of [21.4, 26.6]) caja(0.5, 1.2, a, b, z, z + 0.8, 'concreto', CON);
    if (i <= 4) {
      caja(0.6, 0.8, a, b, 18, 19.3, 'ladrillo', LAD);
      caja(0.6, 0.8, a, i % 2 ? b : a + 1.1, 23.6, 25.2, 'ladrillo', LAD2);
    }
    pano('izq', 19.4, 21.3, a + 0.1, b - 0.1, 1.87, 'vidrio', VID);
    pano('izq', 22.3, 25.4, a + 0.1, b - 0.1, 1.87, 'vidrio', VID);

    // back, inferred with the same frame
    caja(4.8, 5.6, a, b, 26.6, 27.4, 'concreto', CON);
    pano('fondo', 2.1, 4.7, a + 0.1, b - 0.1, 25.64, 'vidrio', VID);
    pano('fondo', 5.7, 8.1, a + 0.1, b - 0.1, 25.64, 'vidrio', VID);
    if (i <= 4) {
      caja(1.2, 2.9, a, b, 26.8, 27.0, 'ladrillo', LAD);
      caja(5.6, 8.9, a, a + 1.1, 26.8, 27.0, 'ladrillo', LAD2);
    }

    // steel props under the most recent slabs
    if (i >= 4) {
      for (let k = 0; k < 14; k++) {
        const z = 2.4 + k * 1.9;
        caja(9.8, 9.86, a, b, z, z + 0.06, 'metal', ACERO);
      }
    }
    if (i >= 5) {
      for (let k = 0; k < 7; k++) {
        const x = 0.5 + k * 1.5;
        caja(x, x + 0.06, a, b, 0.4, 0.46, 'metal', ACERO);
        caja(x, x + 0.06, a, b, 2.9, 2.96, 'metal', ACERO);
      }
      for (let k = 0; k < 4; k++) caja(0.3, 0.36, a, b, 19 + k * 2.4, 19.06 + k * 2.4, 'metal', ACERO);
      // timber joists below the deck
      for (let k = 0; k < 6; k++) {
        const z = 0.8 + k * 0.6;
        caja(0.8, 9.2, b - 0.1, b, z, z + 0.1, 'liso', MAD);
      }
    }
  }

  // ---------- unfinished top ----------
  const R = T[6];
  techo(2.7, 9.9, 0.3, 28.1, R + 0.015, 'liso', 0xa58a66);
  techo(0.2, 2.6, 0.3, 8.5, R + 0.015, 'liso', 0xa58a66);
  techo(0.2, 2.6, 18.1, 28.1, R + 0.015, 'liso', 0xa58a66);
  const barras = (x, z) => {
    for (let k = 0; k < 6; k++) {
      const u = x + (k % 3) * 0.3, w = z + (k < 3 ? 0 : 0.45);
      caja(u, u + 0.035, R, R + 1.2 + (k % 2) * 0.3, w, w + 0.035, 'metal', 0x6b4a38);
    }
  };
  for (const z of [1.0, 6.2, 11.4, 16.6, 21.8, 26.6]) barras(8.8, z);
  for (const z of [1.0, 5.2, 21.4, 26.6]) barras(1.2, z);
  barras(5.1, 2.2);
  baranda('frente', 0.1, 9.9, R, 0.12, { alto: 1.0, color: ACERO, cada: 1.4 });
  baranda('der', 0.1, 28.2, R, 9.92, { alto: 1.0, color: ACERO, cada: 1.8 });
  baranda('fondo', 0.1, 9.9, R, 28.25, { alto: 1.0, color: ACERO, cada: 1.4 });
  baranda('izq', 0.1, 8.5, R, 0.12, { alto: 1.0, color: ACERO, cada: 1.4 });
  baranda('izq', 18.1, 28.2, R, 0.12, { alto: 1.0, color: ACERO, cada: 1.4 });
  // rebar emerging from the core wall
  for (let k = 0; k < 12; k++) caja(0.2, 0.235, 23.4, 23.9, 8.8 + k * 0.8, 8.835 + k * 0.8, 'metal', 0x6b4a38);

  // ---------- site materials seen on the slabs ----------
  const tanque = (x, z, y, r, h) => {
    const p = [];
    for (let k = 0; k < 8; k++) p.push([x + r * Math.cos(k * Math.PI / 4), z + r * Math.sin(k * Math.PI / 4)]);
    for (let k = 0; k < 8; k++) {
      const q = p[k], s = p[(k + 1) % 8];
      cuad([q[0], y, q[1]], [s[0], y, s[1]], [s[0], y + h, s[1]], [q[0], y + h, q[1]], 'liso', 0xe6e6e2);
    }
    cuad([p[0][0], y + h, p[0][1]], [p[2][0], y + h, p[2][1]], [p[4][0], y + h, p[4][1]], [p[6][0], y + h, p[6][1]], 'liso', 0xd8d8d4);
  };
  tanque(0.75, 0.75, T[3], 0.4, 1.0);
  tanque(3.1, 0.75, T[3], 0.45, 1.15);
  // sand heap
  const sy = T[2], ap = [1.0, sy + 0.75, 0.9];
  const base = [[0.15, sy, 0.1], [2.3, sy, 0.1], [2.3, sy, 1.9], [0.15, sy, 1.9]];
  for (let k = 0; k < 4; k++) cuad(base[k], base[(k + 1) % 4], ap, ap, 'liso', 0xc39a5c);
  // stacked bricks
  caja(0.5, 1.2, T[1], T[1] + 1.1, 2.4, 3.8, 'ladrillo', LAD2);
  caja(6.4, 7.2, T[0], T[0] + 0.9, 0.5, 1.3, 'ladrillo', LAD);
  // yellow hoist
  const gy = T[4];
  for (const d of [[5.3, 0.25], [6.1, 0.25], [5.3, 1.0], [6.1, 1.0]]) {
    cuad([d[0], gy, d[1]], [d[0] + 0.09, gy, d[1]], [5.75, gy + 1.9, 0.6], [5.66, gy + 1.9, 0.6], 'metal', 0xd9a51e);
  }
  caja(5.35, 6.15, gy, gy + 0.35, 0.3, 0.95, 'metal', 0xd9a51e);

  // black safety netting at the right front corner
  for (let k = 0; k < 4; k++) {
    const xa = 9.35 + k * 0.17, za = k % 2 ? -0.03 : -0.12, zb = k % 2 ? -0.12 : -0.03;
    cuad([xa, T[0] - 0.3, za], [xa + 0.17, T[0] - 0.3, zb], [xa + 0.17, T[3] - 0.1, zb], [xa, T[3] - 0.1, za], 'liso', k % 2 ? 0x37393c : 0x2b2d30);
  }
  for (let k = 0; k < 6; k++) {
    const za = -0.03 + k * 0.28, xa = k % 2 ? 10.12 : 10.02, xb = k % 2 ? 10.02 : 10.12;
    cuad([xa, T[0] - 0.3, za], [xb, T[0] - 0.3, za + 0.28], [xb, T[3] - 0.1, za + 0.28], [xa, T[3] - 0.1, za], 'liso', k % 2 ? 0x3b3d40 : 0x2d2f32);
  }
  // safety rails on the open floors
  for (let i = 0; i < 5; i++) {
    baranda('frente', 2.6, 5.2, T[i], 0.15, { alto: 0.95, color: 0x8a7a5c, cada: 1.3 });
    baranda('der', 2.2, 28, T[i], 9.9, { alto: 0.95, color: 0x8a7a5c, cada: 2.6 });
  }

  // ---------- site hoarding ----------
  caja(0.05, 10.0, 0, 2.5, 0, 0.12, 'liso', 0x3a332e);
  caja(9.88, 10.0, 0, 2.5, 0.12, 6.5, 'liso', 0xb9bcbd);
  caja(0.05, 0.17, 0, 2.5, 0.12, 8.6, 'liso', 0x3a332e);
  caja(9.6, 9.9, 0, 2.5, 6.4, 6.55, 'ladrillo', LAD);
  const pz = -0.02;
  pano('frente', 0.05, 1.5, 0.05, 2.45, pz, 'liso', 0x2f2723);
  pano('frente', 1.5, 3.9, 0.05, 2.45, pz, 'liso', 0x7a4a3a);
  pano('frente', 1.5, 3.9, 1.5, 2.45, -0.03, 'liso', 0xb99f8d);
  for (let k = 0; k < 5; k++) pano('frente', 1.65 + k * 0.45, 1.95 + k * 0.45, 0.8 + (k % 2) * 0.35, 1.2 + (k % 2) * 0.35, -0.04, 'liso', k % 2 ? 0xd2b48c : 0xa83a2c);
  pano('frente', 3.9, 5.7, 0.05, 2.45, pz, 'liso', 0x6e2b27);
  aviso('frente', 4.05, 5.55, 1.65, 2.25, -0.04, 'ESCANEA EL QR', { fondo: 0x6e2b27, tinta: 0xf0e6dc });
  pano('frente', 4.4, 5.2, 0.65, 1.45, -0.04, 'liso', 0xe8e4dc);
  rejilla(4.45, 5.15, 0.7, 1.4, 5, 5, (a0, a1, y0, y1, i, j) => {
    if ((i * 3 + j * 2 + i * j) % 3 !== 1) pano('frente', a0, a1, y0, y1, -0.05, 'liso', 0x221d1b);
  }, { margenX: 0.01, margenY: 0.01 });
  pano('frente', 5.7, 7.7, 0.05, 2.45, pz, 'liso', 0xc9b9a3);
  for (let k = 0; k < 3; k++) {
    const x = 5.82 + k * 0.63;
    pano('frente', x, x + 0.48, 0.1, 1.75, -0.03, 'liso', 0x54473f);
    cuad([x, 1.75, -0.03], [x + 0.48, 1.75, -0.03], [x + 0.36, 2.1, -0.03], [x + 0.12, 2.1, -0.03], 'liso', 0x54473f);
  }
  pano('frente', 7.7, 8.8, 0.05, 2.45, pz, 'liso', 0x39424e);
  rejilla(7.85, 8.65, 0.4, 2.0, 3, 4, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.03, 'liso', 0xc79b62);
  }, { margenX: 0.05, margenY: 0.07 });
  pano('frente', 8.8, 9.98, 0.05, 2.45, pz, 'liso', 0xc3c9cc);
  aviso('frente', 8.85, 9.93, 1.6, 2.3, -0.04, 'ENTRADA Y SALIDA DE VOLQUETAS', { fondo: 0xe07a2c, tinta: 0x1c1c1c });
  pano('der', 0.1, 6.4, 0.05, 2.45, 10.02, 'liso', 0xc3c9cc);
  pano('der', 3.4, 6.2, 0.9, 2.3, 10.035, 'liso', 0x9b5f4c);

  // ---------- dark protective canopy over the sidewalk ----------
  const N = 4;
  const cy = [2.75, 3.05, 3.24, 3.35, 3.4], cz = [-1.45, -1.15, -0.75, -0.35, 0.02];
  for (let k = 0; k < N; k++) {
    cuad([0, cy[k], cz[k]], [10.3, cy[k], cz[k]], [10.3, cy[k + 1], cz[k + 1]], [0, cy[k + 1], cz[k + 1]], 'liso', k % 2 ? 0x333335 : NEGRO);
  }
  caja(0, 10.3, 2.65, 2.77, -1.5, -1.42, 'metal', 0x3d3d40);
  for (let k = 0; k < 5; k++) {
    const x = 0.02 + k * 2.545;
    caja(x, x + 0.07, 0, 2.72, -1.48, -1.41, 'metal', 0x3d3d40);
    cuad([x, 2.66, -1.44], [x + 0.06, 2.66, -1.44], [x + 0.06, 3.33, 0.02], [x, 3.33, 0.02], 'metal', 0x4a4a4d);
  }
}
