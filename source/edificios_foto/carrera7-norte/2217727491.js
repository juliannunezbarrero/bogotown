export const medidas = { ancho: 5.0, fondo: 22.8, alto: 3.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1d21, NEGRO2 = 0x18181b, PORTON = 0x17171c, VIGA = 0x34363c;
  const GRIS = 0x8f939b, CUBIERTA = 0x85878a, REVOQUE = 0x4a4a4c;

  // The street wall is oblique: it runs from (0, 0) to (5, 0.7)
  const zf = (x) => 0.14 * x;
  const obl = (x0, x1, y0, y1, d0, d1, mat, col) => {
    const p = (x, y, d) => [x, y, zf(x) + d];
    cuad(p(x0,y0,d0), p(x1,y0,d0), p(x1,y1,d0), p(x0,y1,d0), mat, col);
    cuad(p(x1,y0,d1), p(x0,y0,d1), p(x0,y1,d1), p(x1,y1,d1), mat, col);
    cuad(p(x0,y0,d1), p(x0,y0,d0), p(x0,y1,d0), p(x0,y1,d1), mat, col);
    cuad(p(x1,y0,d0), p(x1,y0,d1), p(x1,y1,d1), p(x1,y1,d0), mat, col);
    cuad(p(x0,y1,d0), p(x1,y1,d0), p(x1,y1,d1), p(x0,y1,d1), mat, col);
    cuad(p(x0,y0,d1), p(x1,y0,d1), p(x1,y0,d0), p(x0,y0,d0), mat, col);
  };

  // ---------- Black street wall ----------
  const G = 1.4; // boundary between gate and wall
  obl(G, 5.0, 0, 1.76, 0.07, 0.30, 'concreto', NEGRO2);
  obl(G, 5.0, 1.76, 3.27, 0.05, 0.30, 'concreto', NEGRO);
  // horizontal construction joint
  obl(G, 5.0, 1.72, 1.79, 0.03, 0.10, 'concreto', 0x26262a);
  // slightly different paint patch on the lower right
  obl(2.65, 4.98, 0.02, 1.70, 0.062, 0.09, 'liso', 0x1b1b1e);
  // dusty base
  obl(G, 5.0, 0, 0.10, 0.045, 0.12, 'concreto', 0x2d2c2b);
  // worn, irregular top edge
  const n = 18, w = (5.0 - G) / n;
  for (let i = 0; i < n; i++) {
    const h = 0.03 + 0.018 * ((i * 7) % 5);
    obl(G + i * w, G + (i + 1) * w, 3.26, 3.26 + h, 0.055 + 0.006 * (i % 3), 0.29, 'concreto', i % 4 === 1 ? REVOQUE : 0x29292c);
  }

  // ---------- Metal gate, set back from the wall ----------
  obl(0.02, 0.22, 0, 2.86, 0.06, 0.36, 'concreto', NEGRO);
  obl(0.22, G, 0.05, 2.18, 0.20, 0.26, 'metal', PORTON);
  obl(0.22, G, 0, 0.07, 0.17, 0.29, 'metal', 0x101013);
  // vertical ribs of the sheet metal
  for (let i = 0; i < 15; i++) {
    const x = 0.25 + i * 0.077;
    obl(x, x + 0.032, 0.07, 1.93, 0.175, 0.205, 'metal', 0x202026);
  }
  obl(0.22, G, 1.93, 1.98, 0.165, 0.21, 'metal', 0x27272d);
  obl(0.22, G, 2.15, 2.22, 0.155, 0.28, 'metal', 0x222228);
  // glazed strip behind the bars
  cuad([0.22, 2.20, zf(0.22) + 0.25], [G, 2.20, zf(G) + 0.25],
       [G, 2.62, zf(G) + 0.25], [0.22, 2.62, zf(0.22) + 0.25], 'vidrio', 0x7d6550);
  for (let i = 0; i < 14; i++) {
    const x = 0.26 + i * 0.083;
    obl(x, x + 0.022, 2.20, 2.62, 0.18, 0.205, 'metal', 0x1b1b1f);
  }
  // steel lintel
  obl(0.02, G, 2.60, 2.86, 0.12, 0.32, 'metal', VIGA);
  obl(0.02, G, 2.83, 2.88, 0.09, 0.34, 'metal', 0x45474d);
  // handle and lock
  obl(0.72, 0.90, 1.12, 1.16, 0.13, 0.205, 'metal', 0xa9a9ab);
  obl(0.76, 0.84, 1.00, 1.12, 0.165, 0.205, 'metal', 0x2c2c31);
  // wire over the gate
  for (const x of [0.06, 0.70, 1.34]) obl(x, x + 0.025, 2.86, 3.20, 0.20, 0.225, 'metal', 0x55565a);
  for (const y of [2.98, 3.08, 3.17]) obl(0.06, G + 0.02, y, y + 0.012, 0.205, 0.217, 'metal', 0x77787a);

  // ---------- Party walls and front yard ----------
  caja(0.2, 5.0, 0, 0.05, 0.95, 5.0, 'concreto', 0x7c7a75);
  caja(0.2, 0.36, 0, 2.8, 0.3, 5.0, 'concreto', GRIS);
  caja(4.84, 5.0, 0, 3.1, 0.9, 5.0, 'concreto', GRIS);

  // ---------- Single-storey volumes behind (inferred) ----------
  caja(0.2, 5.0, 0, 2.7, 5.0, 10.3, 'concreto', GRIS);
  caja(0.2, 3.6, 0, 2.7, 10.3, 22.4, 'concreto', GRIS);

  // yard facade
  ventana('frente', 0.65, 2.05, 0.95, 2.25, 5.0, {vidrio: 0x4d5b66, marco: 0x2a2b2f, nx: 2, ny: 1});
  ventana('frente', 3.30, 4.60, 0.95, 2.25, 5.0, {vidrio: 0x4d5b66, marco: 0x2a2b2f, nx: 2, ny: 1});
  caja(2.25, 3.10, 0, 2.15, 4.95, 5.02, 'metal', 0x3a3c42);
  caja(2.92, 2.98, 1.0, 1.12, 4.91, 4.96, 'metal', 0xa9a9ab);
  caja(0.2, 5.0, 2.55, 2.70, 4.75, 5.02, 'concreto', 0x76797f);

  // back facade
  ventana('fondo', 0.7, 1.7, 1.1, 2.1, 22.4, {vidrio: 0x4d5b66, marco: 0x2a2b2f, nx: 2});
  caja(2.2, 3.05, 0, 2.1, 22.38, 22.44, 'metal', 0x3a3c42);

  // ---------- Roof: ribbed sheeting inside low parapets ----------
  techo(0.35, 4.85, 5.1, 10.2, 2.72, 'metal', CUBIERTA);
  techo(0.35, 3.45, 10.2, 22.25, 2.72, 'metal', CUBIERTA);
  for (let i = 0; i < 15; i++) {
    const x = 0.5 + i * 0.3;
    if (x > 4.75) break;
    caja(x, x + 0.06, 2.69, 2.76, 5.15, x < 3.35 ? 22.25 : 10.15, 'metal', 0x94969a);
  }
  caja(0.2, 0.35, 2.7, 2.95, 5.0, 22.4, 'concreto', GRIS);
  caja(4.85, 5.0, 2.7, 3.1, 5.0, 10.3, 'concreto', GRIS);
  caja(3.6, 4.85, 2.7, 2.95, 10.15, 10.3, 'concreto', GRIS);
  caja(3.45, 3.6, 2.7, 2.95, 10.15, 22.4, 'concreto', GRIS);
  caja(0.35, 3.45, 2.7, 2.95, 22.25, 22.4, 'concreto', GRIS);
  // translucent roof panels
  for (const z of [7.0, 12.5, 17.5]) caja(1.4, 2.3, 2.7, 2.79, z, z + 1.6, 'vidrio', 0x9fb0b5);
}
