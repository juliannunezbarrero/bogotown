export const medidas = { ancho: 12.0, fondo: 18.7, alto: 7.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xd9dadd, AZ = 0x566f96, MA = 0x3a2723, MO = 0x2c1d1b;
  const VI = 0x5a6468, TE = 0x8b8780, NE = 0x1b1c1e, GR = 0xb9babb;
  const X0 = 0.1, X1 = 11.97, ZL = 0.1, ZR = 0.4, ZC = 1.2, ZB = 11.5, YT = 5.35;

  // ---------- Volumes ----------
  caja(X0, 3.2, 0, YT, ZL, ZB, 'concreto', BL);            // left body
  caja(3.2, 5.6, 0, YT, ZC, ZB, 'concreto', BL);           // recessed centre
  caja(5.6, X1, 2.75, YT, ZR, ZB, 'concreto', BL);         // right upper floor
  caja(5.6, X1, 0, 2.75, 0.75, ZB, 'concreto', BL);        // right ground floor, behind garage
  caja(5.6, 5.9, 0, 2.75, ZR, 0.75, 'concreto', BL);       // garage jambs
  caja(11.75, X1, 0, 2.75, ZR, 0.75, 'concreto', BL);
  caja(7.55, X1, 0, 5.2, ZB, 18.6, 'concreto', BL);        // rear wing

  // Oblique walls of the central recess
  cuad([3.2, 0, ZL], [4.0, 0, ZC], [4.0, 3.1, ZC], [3.2, 3.1, ZL], 'concreto', BL);
  cuad([3.2, 3.7, ZL], [4.0, 3.7, ZC], [4.0, YT, ZC], [3.2, YT, ZL], 'concreto', BL);

  // Balcony band over the entrance, with blue edges
  caja(3.2, 5.6, 3.1, 3.7, 0.22, ZC, 'concreto', BL);
  caja(3.1, 5.6, 3.68, 3.76, 0.14, ZC, 'liso', AZ);
  caja(3.05, 5.6, 3.02, 3.14, 0.06, ZC, 'liso', AZ);

  // ---------- Windows ----------
  const hueco = (a0, a1, y0, y1, p, lados) => {
    const g = 0.08, s = 0.05;
    caja(a0 - g, a1 + g, y0 - g, y0, p - s - 0.05, p, 'liso', AZ);
    if (lados) {
      caja(a0 - g, a0, y0, y1, p - s, p, 'liso', AZ);
      caja(a1, a1 + g, y0, y1, p - s, p, 'liso', AZ);
    }
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VI, marco: MA, grosor: 0.08, saliente: 0.06});
    const w = a1 - a0;
    [0.18, 0.82].forEach(f => {
      const m = a0 + w * f;
      caja(m - 0.03, m + 0.03, y0, y1, p - 0.055, p, 'liso', MA);
    });
  };
  hueco(0.5, 2.6, 3.78, 5.05, ZL, true);
  hueco(4.08, 5.52, 3.98, 5.15, ZC, false);
  hueco(5.98, 8.0, 3.82, 5.2, ZR, true);
  hueco(8.95, 11.1, 3.86, 5.24, ZR, true);

  // Left ground floor
  hueco(0.95, 2.2, 1.05, 2.65, ZL, true);
  ventana('frente', 2.72, 3.02, 1.3, 2.65, ZL, {vidrio: VI, marco: AZ, grosor: 0.05, ny: 2});

  // ---------- Entrance ----------
  caja(3.95, 5.6, 0, 0.14, 0.55, ZC, 'concreto', 0x8d7468);
  caja(4.2, 5.52, 0.14, 2.78, ZC - 0.06, ZC, 'liso', MO);
  caja(4.27, 4.83, 0.18, 2.7, ZC - 0.1, ZC - 0.05, 'liso', MA);
  caja(4.89, 5.45, 0.18, 2.7, ZC - 0.1, ZC - 0.05, 'liso', MA);
  for (let i = 0; i < 3; i++) {
    const a = 4.38 + i * 0.16;
    caja(a, a + 0.03, 0.25, 2.6, ZC - 0.12, ZC - 0.09, 'liso', MO);
    caja(a + 0.62, a + 0.65, 0.25, 2.6, ZC - 0.12, ZC - 0.09, 'liso', MO);
  }
  caja(4.8, 4.83, 1.1, 1.4, ZC - 0.15, ZC - 0.09, 'metal', 0x9a8a60);
  // Lantern hanging under the slab
  caja(4.64, 4.67, 2.9, 3.05, 0.6, 0.63, 'metal', NE);
  caja(4.57, 4.74, 2.68, 2.92, 0.53, 0.7, 'metal', NE);

  // ---------- Garage ----------
  const G0 = 5.9, G1 = 11.75, zg = 0.75;
  caja(G0, G1, 0.04, 2.75, zg - 0.06, zg, 'liso', MA);
  caja(G0, G1, 2.32, 2.4, zg - 0.12, zg - 0.05, 'liso', MO);
  caja(G0, G1, 0.04, 0.16, zg - 0.12, zg - 0.05, 'liso', MO);
  caja(G0, G1, 2.67, 2.75, zg - 0.12, zg - 0.05, 'liso', MO);
  const hojas = 4, wh = (G1 - G0) / hojas;
  for (let i = 0; i <= hojas; i++) {
    const c = Math.min(G1 - 0.05, Math.max(G0 + 0.05, G0 + i * wh));
    caja(c - 0.05, c + 0.05, 0.04, 2.75, zg - 0.13, zg - 0.05, 'liso', MO);
  }
  for (let i = 1; i < 36; i++) {
    const c = G0 + i * (G1 - G0) / 36;
    caja(c - 0.015, c + 0.015, 0.16, 2.67, zg - 0.085, zg - 0.05, 'liso', MO);
  }
  pano('frente', 6.05, 6.25, 2.42, 2.62, zg - 0.14, 'liso', 0xd6b63c);
  pano('frente', 9.42, 9.66, 2.42, 2.62, zg - 0.14, 'liso', 0xd6b63c);
  // Blue garage trim
  caja(5.82, 5.9, 0, 2.75, ZR - 0.04, ZR, 'liso', AZ);
  caja(5.6, 5.67, 0, YT, ZR - 0.04, ZR, 'liso', AZ);
  caja(11.75, 11.82, 0, 2.75, ZR - 0.04, ZR, 'liso', AZ);
  caja(5.82, 11.82, 2.75, 2.82, ZR - 0.04, ZR, 'liso', AZ);

  // Skirting, corner strips and downpipe
  caja(X0, 3.2, 0, 0.2, ZL - 0.03, ZL, 'liso', AZ);
  caja(5.67, 5.82, 0, 0.2, ZR - 0.03, ZR, 'liso', AZ);
  caja(X0, 0.2, 0.2, YT, ZL - 0.05, ZL, 'liso', AZ);
  caja(11.87, X1, 0, YT, ZR - 0.05, ZR, 'liso', AZ);

  // ---------- Eaves ----------
  caja(X0, X1, 5.31, 5.46, -0.08, 1.3, 'concreto', GR);
  caja(X0, X1, 5.27, 5.32, -0.1, 0.1, 'liso', AZ);

  // ---------- Corrugated gable roof ----------
  const zF = -0.22, zM = 5.6, yE = 5.46, yR = 6.12, n = 42, A = 0.065;
  const dx = (X1 - X0) / n;
  for (let i = 0; i < n; i++) {
    const a = X0 + i * dx, m = a + dx / 2, b = a + dx;
    cuad([a, yE, zF], [m, yE + A, zF], [m, yR + A, zM], [a, yR, zM], 'concreto', TE);
    cuad([m, yE + A, zF], [b, yE, zF], [b, yR, zM], [m, yR + A, zM], 'concreto', 0x787570);
    cuad([a, yR, zM], [m, yR + A, zM], [m, yE + A, ZB], [a, yE, ZB], 'concreto', TE);
    cuad([m, yR + A, zM], [b, yR, zM], [b, yE, ZB], [m, yE + A, ZB], 'concreto', 0x787570);
  }
  caja(X0, X1, yR - 0.02, yR + 0.1, zM - 0.14, zM + 0.14, 'concreto', TE);
  // Gable ends
  [X0, X1].forEach(x => {
    cuad([x, 5.3, -0.08], [x, 5.3, zM], [x, yR, zM], [x, yE, -0.08], 'concreto', BL);
    cuad([x, 5.3, zM], [x, 5.3, ZB], [x, yE, ZB], [x, yR, zM], 'concreto', BL);
  });
  caja(X0, X1, 5.3, 5.47, ZB - 0.12, ZB, 'concreto', GR);

  // Rear wing roof and parapets
  techo(7.55, X1, ZB, 18.6, 5.22, 'concreto', TE);
  caja(7.55, 7.7, 5.2, 5.45, ZB, 18.6, 'concreto', BL);
  caja(11.82, X1, 5.2, 5.45, ZB, 18.6, 'concreto', BL);
  caja(7.7, 11.82, 5.2, 5.45, 18.45, 18.6, 'concreto', BL);

  // ---------- Water tank ----------
  const cx = 1.65, cz = 3.8, r = 0.43, t0 = 6.2, t1 = 7.08;
  caja(cx - 0.5, cx + 0.5, 6.12, 6.2, cz - 0.45, cz + 0.45, 'metal', 0x4a4a4a);
  [-0.47, 0.42].forEach(ox => [-0.42, 0.37].forEach(oz => {
    caja(cx + ox, cx + ox + 0.05, 5.7, 6.15, cz + oz, cz + oz + 0.05, 'metal', 0x4a4a4a);
  }));
  caja(cx - 0.52, cx - 0.48, 6.12, 6.95, cz - 0.03, cz + 0.03, 'metal', 0x4a4a4a);
  caja(cx + 0.48, cx + 0.52, 6.12, 6.8, cz - 0.03, cz + 0.03, 'metal', 0x4a4a4a);
  const anillo = (rr, y) => {
    const v = [];
    for (let i = 0; i < 12; i++) {
      const g = i * Math.PI / 6;
      v.push([cx + rr * Math.cos(g), y, cz + rr * Math.sin(g)]);
    }
    return v;
  };
  const cilindro = (ra, rb, ya, yb) => {
    const p = anillo(ra, ya), q = anillo(rb, yb);
    for (let i = 0; i < 12; i++) {
      const j = (i + 1) % 12;
      cuad(p[i], p[j], q[j], q[i], 'liso', NE);
    }
    for (let i = 0; i < 5; i++) cuad(q[i], q[i + 1], q[10 - i], q[11 - i], 'liso', NE);
  };
  cilindro(r - 0.05, r, t0, t1 - 0.08);
  cilindro(r + 0.04, r + 0.02, t1 - 0.1, t1);
  cilindro(0.2, 0.18, t1 - 0.01, t1 + 0.08);

  // Small roof vent and corner mast
  caja(4.5, 4.8, 5.7, 6.15, 3.0, 3.3, 'concreto', 0x77736d);
  caja(0.2, 0.24, 5.4, 6.4, 0.7, 0.74, 'metal', 0x55585a);
  caja(0.11, 0.33, 6.1, 6.13, 0.7, 0.74, 'metal', 0x55585a);

  // ---------- Back (inferred) ----------
  const op = {vidrio: VI, marco: MA, grosor: 0.07, nx: 3};
  ventana('fondo', 0.8, 2.8, 3.8, 5.0, ZB, op);
  ventana('fondo', 4.4, 6.4, 3.8, 5.0, ZB, op);
  ventana('fondo', 0.8, 3.4, 0.2, 2.5, ZB, op);
  ventana('fondo', 4.6, 6.2, 1.0, 2.5, ZB, op);
  ventana('fondo', 8.6, 10.9, 3.7, 4.9, 18.6, op);
  ventana('fondo', 8.6, 10.9, 0.9, 2.4, 18.6, op);
  ventana('izq', 13.0, 14.6, 3.7, 4.9, 7.55, op);
  ventana('izq', 15.8, 17.4, 3.7, 4.9, 7.55, op);
  ventana('izq', 13.0, 14.6, 0.9, 2.4, 7.55, op);
  caja(7.49, 7.55, 0, 2.3, 15.9, 16.9, 'liso', MA);
}
