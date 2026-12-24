export const medidas = { ancho: 9.1, fondo: 21.4, alto: 10.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8603f, BR2 = 0x96523a, BRD = 0x7d4433, GR = 0x8d8f8e, BL = 0x9a958a;
  const MAD = 0x43181a, MAD2 = 0x2c0e11, MARCO = 0x2e211c, VID = 0x46525a, ROOF = 0x77746e;
  const X0 = 0.1, X1 = 9.1, ZF = 1.15, ZC = 1.4, ZB = 3.7, ZE = 10.3;
  const YR = 9.1, YT = 10.65;
  const PX0 = 3.1, PX1 = 6.55, PZ = 0.25, PZC = 0.42, PY0 = 2.5;

  // ---------- main volumes ----------
  caja(X0, X1, 0, YR, ZC, ZB, 'ladrillo', BR);
  caja(X0, X1, 0, YR, ZB, ZE, 'concreto', GR);
  caja(3.0, 6.6, 0, YR, ZE, 13.7, 'concreto', GR);
  caja(X0, 9.0, 0, YR, 13.7, 20.3, 'concreto', GR);
  caja(2.0, 9.0, 0, YR, 20.3, 21.15, 'ladrillo', BR);
  techo(X0 + 0.2, X1 - 0.2, ZC, ZE, YR + 0.02, 'concreto', ROOF);
  techo(3.1, 6.5, ZE, 13.7, YR + 0.02, 'concreto', ROOF);
  techo(X0 + 0.2, 8.8, 13.7, 20.3, YR + 0.02, 'concreto', ROOF);

  // ---------- front brick skin with real openings ----------
  function banda(x0, x1, y0, y1, huecos){
    let x = x0;
    for (const h of huecos){
      if (h[0] > x) caja(x, h[0], y0, y1, ZF, ZC, 'ladrillo', BR);
      x = h[1];
    }
    if (x1 > x) caja(x, x1, y0, y1, ZF, ZC, 'ladrillo', BR);
  }
  const Y2A = 3.6, Y2B = 5.2, Y3A = 6.6, Y3B = 8.1;
  const izq2 = [[0.32, 1.35], [1.73, 2.98]];
  const izq3 = [[0.38, 1.05], [1.37, 2.04], [2.37, 3.04]];
  const der2 = [[7.06, 7.7], [8.0, 8.64]];
  const der3 = [[7.06, 7.7], [8.0, 8.64]];
  // solid bands
  caja(X0, X1, 2.25, Y2A, ZF, ZC, 'ladrillo', BR);
  caja(X0, PX0, Y2B, Y3A, ZF, ZC, 'ladrillo', BR);
  caja(PX1, X1, Y2B, Y3A, ZF, ZC, 'ladrillo', BR);
  caja(X0, PX0, Y3B, YR, ZF, ZC, 'ladrillo', BR);
  caja(PX1, X1, Y3B, YR, ZF, ZC, 'ladrillo', BR);
  caja(PX0, PX1, Y2A, YR, ZF, ZC, 'ladrillo', BR);
  // window bands
  banda(X0, PX0, Y2A, Y2B, izq2);
  banda(PX1, X1, Y2A, Y2B, der2);
  banda(X0, PX0, Y3A, Y3B, izq3);
  banda(PX1, X1, Y3A, Y3B, der3);

  function vent(h, y0, y1, nx, cortina, col){
    ventana('frente', h[0], h[1], y0, y1, ZC - 0.02, {vidrio: VID, marco: MARCO, nx: nx, ny: 1, grosor: 0.07});
    if (cortina > 0){
      const w = (h[1] - h[0]) / nx;
      for (let i = 0; i < nx; i++)
        pano('frente', h[0] + i * w + 0.08, h[0] + (i + 1) * w - 0.08, y1 - 0.08 - cortina, y1 - 0.08, ZC - 0.045, 'liso', col);
    }
    caja(h[0], h[1], y0 - 0.05, y0 + 0.02, ZF - 0.02, ZC, 'ladrillo', BRD);
  }
  for (const h of izq2) vent(h, Y2A, Y2B, 2, 0, 0);
  for (const h of izq3) vent(h, Y3A, Y3B, 1, 0.42, 0xc3c7c6);
  for (const h of der2) vent(h, Y2A, Y2B, 1, 0, 0);
  for (const h of der3) vent(h, Y3A, Y3B, 1, 0.68, 0xc9cbc8);

  // concrete blocks at the window corners
  function bloque(x0, x1, y0, y1){
    caja(x0, x1, y0, y1, ZF - 0.012, ZF + 0.05, 'concreto', BL);
  }
  for (const y of [Y2A, Y3A]){
    bloque(7.72, 7.98, y - 0.1, y + 0.05);
    bloque(6.86, 7.04, y - 0.1, y + 0.05);
  }
  for (const y of [Y2B, Y3B]) bloque(7.72, 7.98, y - 0.05, y + 0.1);
  bloque(1.4, 1.68, Y2A - 0.1, Y2A + 0.05);
  bloque(1.4, 1.68, Y2B - 0.05, Y2B + 0.1);
  bloque(1.1, 1.32, Y3A - 0.1, Y3A + 0.05);
  bloque(2.09, 2.32, Y3A - 0.1, Y3A + 0.05);
  bloque(1.1, 1.32, Y3B - 0.05, Y3B + 0.1);
  bloque(2.09, 2.32, Y3B - 0.05, Y3B + 0.1);

  // ---------- central projecting volume ----------
  caja(PX0, PX1, PY0, YR, PZC, ZF, 'ladrillo', BR);
  function pielCentro(y0, y1, hx0, hx1, hy0, hy1, cort){
    caja(PX0, PX1, y0, hy0, PZ, PZC, 'ladrillo', BR);
    caja(PX0, PX1, hy1, y1, PZ, PZC, 'ladrillo', BR);
    caja(PX0, hx0, hy0, hy1, PZ, PZC, 'ladrillo', BR);
    caja(hx1, PX1, hy0, hy1, PZ, PZC, 'ladrillo', BR);
    ventana('frente', hx0, hx1, hy0, hy1, PZC - 0.02, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.07});
    const m = (hx0 + hx1) / 2;
    if (cort === 1){
      pano('frente', hx0 + 0.08, m - 0.05, hy1 - 0.42, hy1 - 0.08, PZC - 0.045, 'liso', 0xb9bdba);
      pano('frente', m + 0.05, hx1 - 0.08, hy1 - 0.42, hy1 - 0.08, PZC - 0.045, 'liso', 0xb9bdba);
    } else {
      // gathered curtains
      for (let i = 0; i < 4; i++){
        const a = m + 0.08 + i * 0.14;
        pano('frente', a, a + 0.08, hy0 + 0.08, hy1 - 0.08, PZC - 0.045, 'liso', 0xa6a7a5);
      }
      pano('frente', hx0 + 0.08, hx0 + 0.2, hy0 + 0.08, hy1 - 0.08, PZC - 0.045, 'liso', 0x85888a);
    }
    caja(hx0, hx1, hy0 - 0.05, hy0 + 0.02, PZ - 0.02, PZC, 'ladrillo', BRD);
    const q = [[hx0 - 0.2, hy0 - 0.1], [hx1 + 0.02, hy0 - 0.1], [hx0 - 0.2, hy1 - 0.05], [hx1 + 0.02, hy1 - 0.05]];
    for (const b of q) caja(b[0], b[0] + 0.18, b[1], b[1] + 0.15, PZ - 0.012, PZ + 0.05, 'concreto', BL);
  }
  pielCentro(PY0, 6.2, 4.5, 5.92, 4.05, 5.35, 2);
  pielCentro(6.2, YR, 3.78, 5.15, 7.05, 8.3, 1);
  caja(PX0, PX1, YR, YR + 0.06, PZ, ZF, 'ladrillo', BR2);
  // lower brick edge of the projection
  caja(PX0, PX1, PY0, PY0 + 0.1, PZ - 0.015, PZ + 0.05, 'ladrillo', BRD);

  // ---------- parapet with the open notch ----------
  const N0 = 4.7, N1 = 5.05;
  caja(X0, N0, YR, YT, ZF, ZC, 'ladrillo', BR);
  caja(N1, X1, YR, YT, ZF, ZC, 'ladrillo', BR);
  caja(X0, N0, YT, YT + 0.07, ZF - 0.03, ZC + 0.03, 'ladrillo', BRD);
  caja(N1, X1, YT, YT + 0.07, ZF - 0.03, ZC + 0.03, 'ladrillo', BRD);
  for (const x of [X0, X1 - 0.2]){
    caja(x, x + 0.2, YR, YT, ZC, ZB, 'ladrillo', BR);
    caja(x, x + 0.2, YR, YT, ZB, ZE, 'concreto', GR);
    caja(x, x + 0.2, YT, YT + 0.05, ZC + 0.03, ZE, 'concreto', 0x7d7d7a);
  }
  caja(X0 + 0.2, X1 - 0.2, YR, YR + 0.35, ZE - 0.2, ZE, 'concreto', GR);
  // low parapets of the rear block
  caja(X0, X0 + 0.2, YR, YR + 0.4, 13.7, 20.3, 'concreto', GR);
  caja(8.8, 9.0, YR, YR + 0.4, 13.7, 21.15, 'concreto', GR);
  caja(2.0, 8.8, YR, YR + 0.4, 20.95, 21.15, 'ladrillo', BR);
  caja(X0 + 0.2, 2.0, YR, YR + 0.4, 20.1, 20.3, 'concreto', GR);

  // slim corner pilasters
  caja(X0, X0 + 0.2, 0, YT, ZF - 0.06, ZF + 0.02, 'ladrillo', BR2);
  caja(X1 - 0.38, X1, 0, YT, ZF - 0.06, ZF + 0.02, 'ladrillo', BR2);
  // downpipe / cable on the right pier
  caja(8.78, 8.82, 3.0, 5.3, ZF - 0.1, ZF - 0.05, 'metal', 0x2b2523);

  // ---------- ground floor ----------
  const G = 2.25;
  caja(X0, 0.3, 0, G, ZF, ZC, 'ladrillo', BR);
  caja(8.7, X1, 0, G, ZF, ZC, 'ladrillo', BR);
  caja(4.35, 4.73, 0, G, ZF - 0.03, ZC, 'concreto', 0x99958a);
  caja(5.95, 6.31, 0, G, ZF - 0.03, ZC, 'concreto', 0x99958a);
  function tablas(x0, x1, y0, y1, n){
    pano('frente', x0, x1, y0, y1, ZC - 0.03, 'liso', MAD2);
    caja(x0, x1, y0, y1, ZC - 0.025, ZC, 'liso', MAD2);
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++)
      caja(x0 + i * w + 0.015, x0 + (i + 1) * w - 0.015, y0 + 0.03, y1 - 0.02, ZC - 0.09, ZC - 0.02, 'liso', i % 3 === 1 ? 0x4c1c1d : MAD);
  }
  tablas(0.3, 4.35, 0, G, 24);
  tablas(6.31, 8.7, 0, G, 14);
  tablas(4.8, 5.88, 0.1, G - 0.03, 7);
  // steel frames and rails
  caja(0.3, 4.35, G - 0.07, G, ZF + 0.04, ZC, 'liso', MAD2);
  caja(6.31, 8.7, G - 0.07, G, ZF + 0.04, ZC, 'liso', MAD2);
  caja(4.73, 4.8, 0, G, ZF + 0.05, ZC, 'liso', MAD2);
  caja(5.88, 5.95, 0, G, ZF + 0.05, ZC, 'liso', MAD2);
  // threshold, notice and handle
  caja(4.73, 5.95, 0, 0.1, ZF - 0.03, ZC, 'concreto', 0x7f7a6e);
  caja(5.27, 5.43, 1.5, 1.62, ZC - 0.11, ZC - 0.08, 'liso', 0xd8d5cc);
  caja(5.76, 5.81, 1.0, 1.18, ZC - 0.14, ZC - 0.08, 'metal', 0xb09a5c);
  // building sign above the door
  caja(4.75, 5.93, 2.24, 2.5, ZF - 0.07, ZF + 0.01, 'liso', 0x1d1719);
  aviso('frente', 4.77, 5.91, 2.26, 2.48, ZF - 0.08, 'Edificio Anela', {fondo: 0x1d1719, tinta: 0xc9836a});
  // street number plate at the foot of the projection
  caja(4.85, 5.15, 2.62, 2.72, PZ - 0.03, PZ + 0.02, 'liso', 0xd5d2c8);

  // ---------- light wells and rear facade ----------
  for (let k = 0; k < 3; k++){
    const y = 0.95 + k * 2.95;
    ventana('izq', 11.0, 12.9, y, y + 1.3, 3.0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('der', 11.0, 12.9, y, y + 1.3, 6.6, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 2.6, 4.4, y, y + 1.35, 21.15, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    if (k > 0) ventana('fondo', 5.1, 5.8, y + 0.4, y + 1.35, 21.15, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
    ventana('fondo', 6.6, 8.4, y, y + 1.35, 21.15, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
  caja(5.05, 5.85, 0, 2.1, 21.13, 21.2, 'metal', 0x4a3a34);

  // ---------- roof: stair head with water tank ----------
  caja(3.6, 6.0, YR, YR + 1.2, 10.6, 13.2, 'concreto', 0x94918a);
  techo(3.6, 6.0, 10.6, 13.2, YR + 1.22, 'concreto', ROOF);
}
