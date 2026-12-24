export const medidas = { ancho: 20.3, fondo: 9.0, alto: 6.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xeeeeec, W2 = 0xe2e3e2, RED = 0xc93a40, RED2 = 0xa52e35, NAVY = 0x363d49;
  const BLK = 0x26282b, GL = 0x3a454c, ROOF = 0x9b9b97, GREY = 0xa3a49f, LINE = 0xb9bbbb;
  const win = { vidrio: GL, marco: BLK };

  // ---------- Low white volume at the left, stepped in plan ----------
  caja(1.6, 6.3, 0, 4.15, 0.35, 9, 'liso', W);
  caja(0, 1.6, 0, 4.15, 3.6, 9, 'liso', W);
  techo(1.75, 6.3, 0.35, 8.85, 4.17, 'concreto', ROOF);
  techo(0.15, 1.75, 3.75, 8.85, 4.17, 'concreto', ROOF);
  // parapets
  caja(1.6, 1.75, 4.15, 4.4, 0.35, 3.6, 'liso', W);
  caja(0, 1.75, 4.15, 4.4, 3.6, 3.75, 'liso', W);
  caja(0, 0.15, 4.15, 4.4, 3.75, 9, 'liso', W);
  caja(0.15, 6.3, 4.15, 4.4, 8.85, 9, 'liso', W);
  // horizontal joint in the render
  pano('izq', 0.35, 3.6, 3.3, 3.33, 1.59, 'liso', LINE);
  pano('frente', 0, 1.6, 3.3, 3.33, 3.59, 'liso', LINE);
  pano('izq', 3.6, 9, 3.3, 3.33, -0.01, 'liso', LINE);
  // side windows
  ventana('izq', 1.0, 3.0, 1.35, 3.0, 1.6, { ...win, nx: 2, ny: 1 });
  ventana('izq', 4.2, 5.2, 1.3, 2.95, 0, win);
  ventana('izq', 6.6, 7.6, 1.3, 2.95, 0, win);

  // ---------- Tall white front slab with the recessed Ospinas sign ----------
  const S0 = 1.6, S1 = 6.3, R0 = 2.15, R1 = 5.95, RY0 = 2.6, RY1 = 4.02;
  caja(S0, S1, 0, RY0, 0, 0.35, 'liso', W);
  caja(S0, R0, RY0, RY1, 0, 0.35, 'liso', W);
  caja(R1, S1, RY0, RY1, 0, 0.35, 'liso', W);
  caja(S0, S1, RY1, 5.6, 0, 0.35, 'liso', W);
  pano('frente', R0, R1, RY0, RY1, 0.34, 'liso', W2);
  caja(2.45, 5.7, 2.75, 3.85, 0.2, 0.35, 'liso', NAVY);
  aviso('frente', 2.5, 4.68, 2.8, 3.75, 0.19, 'OSPINAS', { fondo: NAVY, tinta: 0xf2f2f2 });
  // red and white square logo
  pano('frente', 4.72, 5.7, 2.75, 3.85, 0.19, 'liso', RED);
  pano('frente', 4.92, 5.5, 2.98, 3.62, 0.18, 'liso', 0xf2f2f2);
  pano('frente', 5.02, 5.4, 2.98, 3.5, 0.17, 'liso', RED);
  pano('frente', 5.13, 5.29, 2.98, 3.3, 0.16, 'liso', 0xf2f2f2);

  // ---------- Main showroom volume ----------
  caja(6.3, 20.25, 0, 4.7, 1.0, 8.95, 'liso', W);
  techo(6.3, 20.1, 1.0, 8.8, 4.72, 'concreto', ROOF);
  // red fascia, wrapping the right side
  caja(6.3, 20.3, 3.9, 5.2, 0.2, 1.0, 'liso', RED);
  caja(20.05, 20.3, 3.9, 5.2, 1.0, 9, 'liso', RED);
  caja(6.3, 20.05, 4.4, 5.2, 8.8, 9, 'liso', W);
  caja(6.3, 6.5, 4.15, 5.2, 1.0, 8.8, 'liso', W);
  // fascia panel joints
  for (let i = 1; i < 10; i++) {
    const x = 6.3 + i * 1.4;
    if (x < 13.6 || x > 19.7) pano('frente', x - 0.012, x + 0.012, 3.9, 5.2, 0.19, 'liso', RED2);
  }
  pano('frente', 6.3, 13.6, 4.54, 4.56, 0.19, 'liso', RED2);
  for (let i = 1; i < 6; i++) {
    const z = 0.2 + i * 1.45;
    pano('der', z - 0.012, z + 0.012, 3.9, 5.2, 20.3, 'liso', RED2);
  }
  aviso('frente', 13.7, 19.6, 4.12, 4.95, 0.18, 'SALA DE NEGOCIOS', { fondo: RED, tinta: 0xeeeeee });

  // concrete roof box
  caja(9.2, 12.8, 4.7, 6.1, 2.8, 5.6, 'concreto', GREY);

  // ---------- Entrance ----------
  caja(6.3, 6.9, 0, 3.9, 0.3, 1.0, 'liso', W);
  // framed notices on the white pier
  rejilla(6.38, 6.84, 1.5, 2.65, 2, 3, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.29, 'liso', 0xb7bab8);
  }, { margenX: 0.02, margenY: 0.03 });
  ventana('frente', 6.9, 9.6, 3.22, 3.9, 1.0, { ...win, nx: 3, ny: 1 });
  ventana('frente', 6.9, 9.6, 0.75, 3.22, 1.0, { ...win, nx: 3, ny: 1 });
  caja(8.55, 8.6, 1.5, 2.3, 0.9, 1.0, 'metal', 0xb5b8ba);

  // ---------- White portal with the aitto sign ----------
  const P0 = 9.6, P1 = 13.1, Q0 = 10.4, Q1 = 12.75, QY0 = 1.0, QY1 = 3.6;
  caja(P0, Q0, 0, 3.9, 0.3, 1.0, 'liso', W);
  caja(Q1, P1, 0, 3.9, 0.3, 1.0, 'liso', W);
  caja(Q0, Q1, 0, QY0, 0.3, 1.0, 'liso', W);
  caja(Q0, Q1, QY1, 3.9, 0.3, 1.0, 'liso', W);
  caja(Q0, Q1, QY0, QY1, 0.75, 1.0, 'liso', W2);
  caja(10.78, 12.38, 1.4, 3.3, 0.64, 0.75, 'liso', 0xf6f6f6);
  aviso('frente', 10.88, 12.28, 2.38, 3.1, 0.63, 'aiTTo', { fondo: 0xf6f6f6, tinta: 0x353b48 });
  pano('frente', 11.38, 11.98, 3.02, 3.08, 0.62, 'liso', RED);
  aviso('frente', 11.3, 12.25, 2.02, 2.36, 0.63, 'salitre', { fondo: 0xf6f6f6, tinta: 0xb8323a });
  pano('frente', 10.9, 11.28, 2.18, 2.2, 0.63, 'liso', 0x353b48);
  aviso('frente', 10.9, 12.26, 1.68, 1.94, 0.63, 'APARTAMENTOS', { fondo: 0xf6f6f6, tinta: 0x353b48 });

  // ---------- Large shopfront ----------
  caja(13.1, 19.8, 0, 3.9, 0.55, 1.0, 'liso', W);
  caja(19.8, 20.3, 0, 3.9, 0.3, 1.0, 'liso', W);
  rejilla(13.1, 19.8, 3.32, 3.9, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.55, win);
  }, { margenX: 0, margenY: 0 });
  rejilla(13.1, 19.8, 0.5, 3.32, 5, 1, (a0, a1, y0, y1, i) => {
    if (i < 4) ventana('frente', a0, a1, y0, y1, 0.55, win);
    else ventana('frente', a0, a1, 0.05, y1, 0.55, { ...win, nx: 2, ny: 1 });
  }, { margenX: 0, margenY: 0 });
  caja(19.0, 19.05, 1.0, 1.9, 0.42, 0.55, 'metal', 0xb5b8ba);

  // black planters along the base
  caja(10.0, 13.1, 0, 0.3, -0.45, 0.3, 'liso', BLK);
  caja(13.1, 18.3, 0, 0.3, -0.45, 0.55, 'liso', BLK);
  techo(10.08, 18.22, -0.37, 0.25, 0.31, 'concreto', 0x5b4d3d);

  // ---------- Entrance deck and access ramp ----------
  const D = 0.75, ZF = -1.5, ZB = -0.3;
  caja(6.3, 10.0, 0, D, ZF, 0.3, 'liso', 0x303236);
  caja(6.9, 9.6, 0, D, 0.3, 1.0, 'liso', 0x303236);
  techo(6.3, 10.0, ZF, 0.3, D + 0.01, 'concreto', 0xaaa79f);
  techo(6.9, 9.6, 0.3, 0.98, D + 0.01, 'concreto', 0xaaa79f);

  const yr = x => 0.18 + (D - 0.18) * x / 6.3;
  const ya = yr(0), yb = D;
  cuad([0, ya, ZF], [6.3, yb, ZF], [6.3, yb, 0], [0, ya, 0], 'concreto', 0x99958c);
  cuad([0, ya - 0.18, ZF], [6.3, yb - 0.18, ZF], [6.3, yb, ZF], [0, ya, ZF], 'liso', BLK);
  cuad([0, ya - 0.18, 0], [6.3, yb - 0.18, 0], [6.3, yb, 0], [0, ya, 0], 'liso', BLK);
  cuad([0, 0, ZF], [0, 0, 0], [0, ya, 0], [0, ya, ZF], 'liso', BLK);
  for (let i = 0; i < 5; i++) {
    const x = 0.5 + i * 1.3;
    caja(x, x + 0.16, 0, yr(x) - 0.01, ZF + 0.05, ZF + 0.2, 'liso', BLK);
    caja(x, x + 0.16, 0, yr(x) - 0.01, -0.2, 0, 'liso', BLK);
  }

  // railings with horizontal rails; the ramp ones follow its slope
  const rails = [0.3, 0.52, 0.74, 0.98];
  const railRun = (x0, x1, y0, y1, z, n) => {
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const x = x0 + (x1 - x0 - 0.05) * t;
      const y = y0 + (y1 - y0) * t;
      caja(x, x + 0.05, y - 0.03, y + 1.0, z, z + 0.05, 'metal', BLK);
    }
    for (const h of rails) {
      cuad([x0, y0 + h, z + 0.02], [x1, y1 + h, z + 0.02],
           [x1, y1 + h + 0.045, z + 0.02], [x0, y0 + h + 0.045, z + 0.02], 'metal', BLK);
    }
    cuad([x0, y0 + 1.02, z], [x1, y1 + 1.02, z],
         [x1, y1 + 1.02, z + 0.05], [x0, y0 + 1.02, z + 0.05], 'metal', BLK);
  };
  railRun(0, 6.3, ya, yb, ZF + 0.02, 6);
  railRun(0, 6.3, ya, yb, ZB, 6);
  railRun(6.3, 10.0, D, D, ZF + 0.02, 4);
  // right end of the deck
  for (let i = 0; i < 3; i++) {
    const z = ZF + 0.02 + i * 0.85;
    caja(9.95, 10.0, D, D + 1.0, z, z + 0.05, 'metal', BLK);
  }
  for (const h of rails) {
    caja(9.955, 9.995, D + h, D + h + 0.045, ZF + 0.02, 0.3, 'metal', BLK);
  }

  // ---------- Right side and back (inferred) ----------
  ventana('der', 1.5, 4.3, 0.5, 3.4, 20.25, { ...win, saliente: 0.05, nx: 2, ny: 1 });
  for (const x of [2.2, 8.0, 11.2, 14.4, 17.2]) {
    const p = x < 6.3 ? 9 : 8.95;
    ventana('fondo', x, x + 1.4, 1.7, 2.8, p, { ...win, grosor: 0.05, saliente: p === 9 ? 0 : 0.04, nx: 2, ny: 1 });
  }
  caja(6.6, 7.5, 0, 2.2, 8.95, 8.99, 'metal', 0x6d7072);
}
