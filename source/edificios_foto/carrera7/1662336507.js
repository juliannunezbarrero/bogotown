export const medidas = { ancho: 36, fondo: 20.2, alto: 46.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 36, D = 20.2;
  const Y0 = 5.0, FH = 3.4, N = 12, TOP = Y0 + FH * N; // 45.8
  const G = 0.6;            // glass line set back behind the screen
  const S = 0.12;           // slab edge line that carries the screen
  const CONC = 0x8f897d, DARK = 0x2a2624;

  // ---------- upper volume ----------
  caja(G + 0.02, W - G - 0.02, Y0, TOP - 0.1, G + 0.02, D - G - 0.02, 'vidrio', 0x26303f);

  // slab edges, one per storey, plus the roof edge
  for (let k = 0; k <= N; k++) {
    const y = Y0 + k * FH;
    caja(S, W - S, y - 0.12, y + 0.1, S, D - S, 'liso', k === N ? 0x4b4947 : 0x625f5a);
  }

  // main facade glass: 16 modules by 12 storeys, with tonal variation
  const tonos = [
    [0x1a202b, 0x222a37, 0x151a23],
    [0x263c58, 0x324d6e, 0x1f2f47],
    [0x3d4f6a, 0x4a5d79, 0x33435c]
  ];
  const M = 16, mw = (W - 2 * G) / M;
  rejilla(G, W - G, Y0, TOP, M, N, (a0, a1, y0, y1, i, j) => {
    const x0 = G + i * mw, yy = Y0 + j * FH;
    const t = tonos[j < 3 ? 0 : (j < 7 ? 1 : 2)];
    pano('frente', x0, x0 + mw, yy + 0.1, yy + FH - 0.12, G, 'vidrio', t[(i * 5 + j * 7 + ((i * j) % 4)) % 3]);
  });

  // vertical mullions
  for (let i = 0; i <= M; i++) {
    const x = G + i * mw;
    caja(x - 0.05, x + 0.05, Y0, TOP, G - 0.1, G + 0.05, 'liso', i % 2 ? 0x55504d : 0x43352f);
  }
  for (let i = 0; i < 10; i++) {
    const z = G + i * (D - 2 * G) / 9;
    caja(G - 0.1, G + 0.05, Y0, TOP, z - 0.05, z + 0.05, 'liso', 0x43352f);
  }
  for (let i = 0; i < 5; i++) {
    const z = G + i * (D - 2 * G) / 4;
    caja(W - G - 0.05, W - G + 0.1, Y0, TOP, z - 0.05, z + 0.05, 'liso', 0x43352f);
  }
  for (let i = 0; i < 9; i++) {
    const x = G + i * (W - 2 * G) / 8;
    caja(x - 0.05, x + 0.05, Y0, TOP, D - G - 0.05, D - G + 0.1, 'liso', 0x43352f);
  }

  // ---------- wavy vertical slat screen ----------
  const pantalla = (cara, n, seg) => {
    const L = (cara === 'frente' || cara === 'fondo') ? W : D;
    const punto = (a, y, d) =>
      cara === 'frente' ? [a, y, d] :
      cara === 'fondo' ? [a, y, D - d] :
      cara === 'izq' ? [d, y, a] : [W - d, y, a];
    const paso = (L - 0.7) / (n - 1);
    const total = N * seg;
    const nodo = (i, k) => {
      const base = 0.35 + i * paso;
      const a = base + 0.17 * Math.sin(i * 2.4 + k * 1.75 + 0.6 * Math.sin(i * 1.3));
      const enLosa = k % seg === 0;
      const d = enLosa ? 0.09 : 0.13 + 0.08 * Math.sin(i * 1.7 + k * 2.1);
      let y = Y0 + k * FH / seg;
      if (k === 0) y = 4.45 + 0.15 * Math.sin(i * 2.9);
      return [a, y, d];
    };
    const h = 0.055;
    for (let i = 0; i < n; i++) {
      const col = i % 3 === 0 ? 0x3b302b : (i % 3 === 1 ? DARK : 0x23211f);
      let p = nodo(i, 0);
      for (let k = 1; k <= total; k++) {
        const q = nodo(i, k);
        cuad(punto(p[0] - h, p[1], p[2] - 0.03), punto(p[0] + h, p[1], p[2] + 0.03),
             punto(q[0] + h, q[1], q[2] + 0.03), punto(q[0] - h, q[1], q[2] - 0.03), 'liso', col);
        p = q;
      }
      // free tips rising above the roof line
      const a = p[0] + 0.1 * Math.sin(i * 3.1);
      const y = TOP + 0.85 + 0.2 * Math.sin(i * 2.3);
      cuad(punto(p[0] - h, p[1], p[2] - 0.03), punto(p[0] + h, p[1], p[2] + 0.03),
           punto(a + h * 0.7, y, p[2] + 0.03), punto(a - h * 0.7, y, p[2] - 0.03), 'liso', 0x5d5a58);
    }
  };
  pantalla('frente', 58, 2);
  pantalla('izq', 24, 2);
  pantalla('der', 24, 1);
  pantalla('fondo', 20, 1);

  // ---------- roof ----------
  techo(G, W - G, G, D - G, TOP + 0.12, 'concreto', 0x77746e);
  caja(12, 24, TOP, TOP + 0.95, 7.5, 14, 'concreto', 0x6d6a65);

  // ---------- ground floor: concrete transfer slab on piers, recessed lobby ----------
  caja(0.45, W - 0.45, 4.15, Y0, 0.45, D - 0.45, 'concreto', CONC);
  caja(0.3, W - 0.3, 0, 0.25, 0.5, D - 0.3, 'concreto', 0x7d7a73);

  const cols = [2.0, 13.8, 22.2, 34.0];
  for (const x of cols) {
    caja(x - 0.6, x + 0.6, 0.2, 4.2, 0.8, 3.0, 'concreto', 0x99948a);
    caja(x - 0.6, x + 0.6, 0.2, 4.2, D - 3.0, D - 0.8, 'concreto', 0x99948a);
  }

  // recessed lobby
  const lx0 = 6, lx1 = 30, lz0 = 4.6, lz1 = 16.6;
  caja(lx0, lx1, 0.2, 4.2, lz0, lz1, 'liso', 0x24262a);
  const vl = { vidrio: 0x1c252e, marco: 0x18191b, nx: 2, ny: 1 };
  for (let i = 0; i < 6; i++) {
    const a = lx0 + i * 4;
    if (i === 3) {
      ventana('frente', a + 0.1, a + 3.9, 2.9, 4.1, lz0, vl);
      ventana('frente', a + 0.1, a + 3.9, 0.27, 2.8, lz0,
        { vidrio: 0x2a3640, marco: 0x55585b, grosor: 0.09, nx: 4 });
    } else {
      ventana('frente', a + 0.1, a + 3.9, 0.3, 4.1, lz0, vl);
    }
  }
  for (let i = 0; i < 3; i++) {
    const z = lz0 + i * 4;
    ventana('izq', z + 0.1, z + 3.9, 0.3, 4.1, lx0, vl);
    ventana('der', z + 0.1, z + 3.9, 0.3, 4.1, lx1, vl);
  }
  for (let i = 0; i < 3; i++) {
    const a = lx0 + i * 8;
    ventana('fondo', a + 0.3, a + 7.7, 0.6, 4.0, lz1, vl);
  }
}
