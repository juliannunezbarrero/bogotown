export const medidas = { ancho: 10.1, fondo: 13.7, alto: 6.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2d2a2d, BANDA = 0x322e31, LADR = 0x29272a, BLANCO = 0xe4e2dc;
  const VID = 0x7d878a, VIDOSC = 0x4d5658, FASCIA = 0x5d5856, TECHO = 0x77726c, MURO = 0x8d8880;
  const ZB = 1.15;  // recessed ground floor wall
  const ZV = 0.45;  // upper window wall
  const ZF = 0.3;   // front of black band

  // ---------- massing ----------
  caja(0, 10.0, 0, 2.7, ZB, 6.8, 'ladrillo', LADR);
  caja(0, 9.9, 0, 2.7, 6.8, 11.1, 'concreto', MURO);
  caja(0, 10.0, 2.7, 5.3, ZV, 6.8, 'liso', NEGRO);
  caja(0, 9.9, 2.7, 5.3, 6.8, 11.1, 'concreto', MURO);
  caja(6.32, 9.88, 0, 5.0, 11.1, 13.55, 'concreto', MURO);
  techo(6.32, 9.88, 11.1, 13.55, 5.02, 'concreto', TECHO);
  caja(6.32, 9.88, 5.0, 5.15, 13.4, 13.55, 'concreto', MURO);

  // black projecting band with panel joints
  caja(0, 10.05, 2.62, 3.86, ZF, ZV + 0.05, 'liso', BANDA);
  caja(0, 10.05, 2.6, 2.7, ZF, ZB + 0.05, 'liso', 0x3a3638);
  for (let i = 1; i < 9; i++) {
    const x = i * 10.05 / 9;
    pano('frente', x - 0.012, x + 0.012, 2.64, 3.84, ZF - 0.006, 'liso', 0x1b191b);
  }
  // end fins and lintel framing the upper windows
  caja(0, 0.5, 3.86, 5.45, ZF, ZV + 0.05, 'liso', NEGRO);
  caja(9.75, 10.05, 3.86, 5.45, ZF, ZV + 0.05, 'liso', NEGRO);
  caja(0.5, 9.75, 5.24, 5.45, ZF + 0.05, ZV + 0.05, 'liso', NEGRO);

  // ---------- roof ----------
  caja(0, 10.05, 5.42, 5.68, 0.06, 0.5, 'liso', FASCIA);
  caja(0, 10.05, 5.66, 5.76, 0.01, 0.5, 'metal', 0x393638);
  inclinado(0, 10.0, 5.75, 0.45, 5.52, 6.8, 'concreto', TECHO);
  inclinado(0, 9.9, 5.52, 6.8, 5.36, 11.12, 'concreto', TECHO);
  cuad([0, 5.25, 0.45], [0, 5.25, 11.1], [0, 5.36, 11.1], [0, 5.75, 0.45], 'liso', NEGRO);
  cuad([10.0, 5.25, 0.45], [10.0, 5.25, 6.8], [10.0, 5.52, 6.8], [10.0, 5.75, 0.45], 'liso', NEGRO);
  cuad([9.9, 5.25, 6.8], [9.9, 5.25, 11.1], [9.9, 5.36, 11.1], [9.9, 5.52, 6.8], 'liso', NEGRO);
  pano('fondo', 0, 9.9, 5.25, 5.36, 11.1, 'concreto', MURO);
  // roof sheet ribs
  for (let i = 1; i < 10; i++) {
    inclinado(i - 0.03, i + 0.03, 5.765, 0.45, 5.375, 11.1, 'concreto', 0x625e59);
  }

  // green water tank
  caja(7.1, 8.3, 5.45, 5.8, 2.4, 3.6, 'concreto', 0x6d6963);
  const cx = 7.7, cz = 3.0, N = 12;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    const P = (r, y, t) => [cx + r * Math.cos(t), y, cz + r * Math.sin(t)];
    cuad(P(0.46, 5.78, a), P(0.46, 5.78, b), P(0.54, 6.38, b), P(0.54, 6.38, a), 'liso', 0x2f4a40);
    cuad(P(0.58, 6.36, a), P(0.58, 6.36, b), P(0.58, 6.44, b), P(0.58, 6.44, a), 'liso', 0x3b5a4d);
    cuad(P(0.58, 6.44, a), P(0.58, 6.44, b), P(0.12, 6.54, b), P(0.12, 6.54, a), 'liso', 0x3b5a4d);
  }
  techo(cx - 0.12, cx + 0.12, cz - 0.12, cz + 0.12, 6.54, 'liso', 0x3b5a4d);

  // ---------- white security grille, staggered pattern ----------
  function reja(a0, a1, y0, y1, p, nx, ny) {
    const dx = (a1 - a0) / nx, dy = (y1 - y0) / ny, t = 0.011;
    for (let i = 1; i < nx; i++) {
      const x = a0 + i * dx;
      caja(x - t, x + t, y0, y1, p - 0.05, p - 0.025, 'metal', BLANCO);
    }
    for (let i = 0; i < nx; i++) {
      for (let j = 0; j < ny; j++) {
        const y = y0 + (j + [0.25, 0.7, 0.45, 0.9][(i + j * 2) % 4]) * dy;
        caja(a0 + i * dx, a0 + (i + 1) * dx, y - t, y + t, p - 0.05, p - 0.025, 'metal', BLANCO);
      }
    }
  }

  // ---------- upper windows ----------
  const Y0 = 3.95, Y1 = 5.18;
  const grupos = [
    [0.85, 1.45, 2.85, 4.2, 4.8],
    [5.55, 6.15, 7.55, 8.95, 9.68]
  ];
  for (const g of grupos) {
    for (let i = 0; i < 4; i++) {
      ventana('frente', g[i], g[i + 1], Y0, Y1, ZV, { vidrio: VID, marco: BLANCO, grosor: 0.05, saliente: 0.07 });
      const ancho = g[i + 1] - g[i];
      reja(g[i] + 0.05, g[i + 1] - 0.05, Y0 + 0.05, Y1 - 0.05, ZV, ancho > 1 ? 7 : 3, 3);
    }
    caja(g[0] - 0.05, g[4] + 0.05, Y1, Y1 + 0.06, ZV - 0.1, ZV, 'liso', BLANCO);
  }
  // continuous white sill
  caja(0.5, 9.75, 3.86, 3.95, ZF - 0.04, ZV + 0.02, 'liso', BLANCO);

  // open casements
  function hoja(xa, xb, zb) {
    const za = ZV - 0.06, y0 = Y0 + 0.03, y1 = Y1 - 0.03, w = 0.13;
    const q = (s, y) => [xa + (xb - xa) * s, y, za + (zb - za) * s];
    cuad(q(0, y0), q(1, y0), q(1, y1), q(0, y1), 'vidrio', 0x9aa4a6);
    for (const d of [-0.012, 0.012]) {
      const r = (s, y) => { const v = q(s, y); return [v[0], v[1], v[2] + d]; };
      cuad(r(0, y0), r(w, y0), r(w, y1), r(0, y1), 'metal', BLANCO);
      cuad(r(1 - w, y0), r(1, y0), r(1, y1), r(1 - w, y1), 'metal', BLANCO);
      cuad(r(0, y0), r(1, y0), r(1, y0 + 0.06), r(0, y0 + 0.06), 'metal', BLANCO);
      cuad(r(0, y1 - 0.06), r(1, y1 - 0.06), r(1, y1), r(0, y1), 'metal', BLANCO);
    }
  }
  hoja(0.87, 0.42, 0.05);
  hoja(4.78, 4.6, -0.05);
  hoja(5.57, 5.1, 0.08);

  // ---------- ground floor ----------
  // left shop window: three panes with transoms
  const L0 = 0.85, L1 = 4.4, lw = (L1 - L0) / 3;
  for (let i = 0; i < 3; i++) {
    const a = L0 + i * lw;
    ventana('frente', a, a + lw, 0.45, 2.3, ZB, { vidrio: 0x6d7578, marco: BLANCO, grosor: 0.055 });
    ventana('frente', a, a + lw, 2.3, 2.56, ZB, { vidrio: 0x8b8078, marco: BLANCO, grosor: 0.045, nx: 2 });
    reja(a + 0.055, a + lw - 0.055, 0.5, 2.25, ZB, 5, 3);
  }
  caja(L0 - 0.05, L1 + 0.05, 0.38, 0.45, ZB - 0.1, ZB, 'liso', BLANCO);

  // dark brick pier with horizontal joints and notices
  for (let y = 0.15; y < 2.55; y += 0.15) {
    pano('frente', 4.47, 5.22, y, y + 0.018, ZB - 0.008, 'liso', 0x171517);
  }
  caja(4.62, 4.95, 1.65, 1.92, ZB - 0.025, ZB, 'liso', 0xe9e9e6);
  caja(4.6, 4.82, 0.55, 0.82, ZB - 0.025, ZB, 'liso', 0xdedfdd);

  // entrance: dark opening with white barred gate
  caja(5.2, 6.6, 0, 0.12, ZB - 0.3, ZB, 'ladrillo', 0x8a5a45);
  ventana('frente', 5.28, 5.88, 0.12, 2.56, ZB, { vidrio: 0x15171a, marco: BLANCO, grosor: 0.05 });
  ventana('frente', 5.88, 6.5, 0.12, 2.56, ZB, { vidrio: VIDOSC, marco: BLANCO, grosor: 0.05 });
  reja(5.33, 5.83, 0.17, 2.51, ZB, 3, 5);
  reja(5.93, 6.45, 0.17, 2.51, ZB, 4, 5);
  caja(5.92, 5.97, 1.15, 1.35, ZB - 0.1, ZB, 'metal', 0x9a9a96);

  // right window: almost full height with grille
  const R0 = 6.78, R1 = 9.72, rw = (R1 - R0) / 3;
  for (let i = 0; i < 3; i++) {
    const a = R0 + i * rw;
    ventana('frente', a, a + rw, 0.22, 2.3, ZB, { vidrio: 0x7b8583, marco: BLANCO, grosor: 0.05 });
    ventana('frente', a, a + rw, 2.3, 2.56, ZB, { vidrio: 0x8b8078, marco: BLANCO, grosor: 0.045, nx: 2 });
    reja(a + 0.05, a + rw - 0.05, 0.27, 2.25, ZB, 5, 5);
  }
  caja(R0 - 0.04, R1 + 0.04, 0.14, 0.22, ZB - 0.08, ZB, 'liso', BLANCO);

  // left downpipe
  caja(0.12, 0.22, 2.6, 5.45, ZF - 0.1, ZF, 'metal', 0x3d393b);
  caja(0.12, 0.22, 0, 2.65, ZB - 0.1, ZB, 'metal', 0x3d393b);

  // ---------- rear (inferred) ----------
  for (const x of [0.9, 3.5]) {
    ventana('fondo', x, x + 1.7, 3.7, 4.9, 11.1, { vidrio: VIDOSC, marco: BLANCO, nx: 3 });
    ventana('fondo', x, x + 1.7, 0.9, 2.2, 11.1, { vidrio: VIDOSC, marco: BLANCO, nx: 3 });
  }
  ventana('fondo', 7.1, 9.1, 3.5, 4.6, 13.55, { vidrio: VIDOSC, marco: BLANCO, nx: 3 });
  ventana('fondo', 7.1, 8.0, 0.05, 2.2, 13.55, { vidrio: VIDOSC, marco: 0x55504c });
  ventana('fondo', 8.3, 9.4, 1.0, 2.2, 13.55, { vidrio: VIDOSC, marco: BLANCO, nx: 2 });
}
