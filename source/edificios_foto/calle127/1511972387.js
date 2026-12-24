export const medidas = { ancho: 42.8, fondo: 15.4, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8603f, BRO = 0x8c4c34, PIZ = 0x3b3e44, BL = 0xe9e8e3, SOF = 0xd2d0c9, VI = 0x8fa3ad, GR = 0xb4b2ab;
  // triangle expressed as a quad with a midpoint on one side
  const tri = (a, b, c, m, col) => cuad(a, b, c, [(a[0]+c[0])/2, (a[1]+c[1])/2, (a[2]+c[2])/2], m, col);

  // ---------- GARAGE (left, side-gabled slate roof) ----------
  caja(1.0, 10.1, 0, 2.9, 3.2, 11.5, 'ladrillo', BRO);
  const zr = 7.35, yr = 5.6, ye = 2.9;
  tri([10.1, 2.9, 3.2], [10.1, 2.9, 11.5], [10.1, 5.5, zr], 'ladrillo', BRO);
  tri([1.0, 2.9, 3.2], [1.0, 2.9, 11.5], [1.0, 5.5, zr], 'ladrillo', BRO);
  cuad([0.8, ye, 2.75], [10.35, ye, 2.75], [10.35, yr, zr], [0.8, yr, zr], 'liso', PIZ);
  cuad([0.8, ye, 11.95], [10.35, ye, 11.95], [10.35, yr, zr], [0.8, yr, zr], 'liso', PIZ);
  // shingle courses
  for (let i = 1; i < 12; i++) {
    const t = i / 12, y = ye + (yr - ye) * t, z = 2.75 + (zr - 2.75) * t;
    cuad([0.8, y + 0.015, z - 0.01], [10.35, y + 0.015, z - 0.01], [10.35, y + 0.04, z + 0.025], [0.8, y + 0.04, z + 0.025], 'liso', 0x303338);
  }
  caja(0.8, 10.35, yr - 0.05, yr + 0.05, zr - 0.12, zr + 0.12, 'liso', 0x33363b);
  // white rakes
  for (const x of [0.8, 10.35]) {
    cuad([x, ye - 0.2, 2.75], [x, ye + 0.02, 2.75], [x, yr + 0.02, zr], [x, yr - 0.2, zr], 'liso', BL);
    cuad([x, ye - 0.2, 11.95], [x, ye + 0.02, 11.95], [x, yr + 0.02, zr], [x, yr - 0.2, zr], 'liso', BL);
  }
  // front eave, gutter and white board over the door
  caja(0.8, 10.35, 2.68, 2.9, 2.75, 3.25, 'liso', BL);
  caja(0.8, 10.35, 2.78, 2.92, 2.66, 2.76, 'metal', 0xf0efea);
  caja(0.8, 10.35, 2.68, 2.9, 11.45, 11.95, 'liso', BL);
  caja(1.5, 9.8, 2.25, 2.7, 3.1, 3.22, 'liso', 0xdedcd5);
  // garage door
  caja(1.7, 9.6, 0, 2.27, 3.13, 3.22, 'liso', 0xd6d5cf);
  rejilla(1.75, 9.55, 0.03, 2.23, 10, 4, (a0, a1, y0, y1) => {
    caja(a0 + 0.05, a1 - 0.05, y0 + 0.05, y1 - 0.05, 3.08, 3.15, 'liso', BL);
  }, {});
  caja(1.5, 1.72, 0, 2.27, 3.08, 3.22, 'liso', BL);
  caja(9.58, 9.8, 0, 2.27, 3.08, 3.22, 'liso', BL);
  caja(9.95, 10.07, 0, 2.75, 3.1, 3.21, 'metal', BL);
  // small gable windows
  ventana('der', 7.8, 8.25, 3.75, 4.3, 10.1, {vidrio: 0x5d6870, marco: BL, grosor: 0.05});
  ventana('izq', 7.0, 7.7, 3.6, 4.3, 1.0, {vidrio: 0x5d6870, marco: BL, grosor: 0.05});

  // ---------- REAR SINGLE-STOREY STRIP ----------
  caja(1.0, 35.8, 0, 2.7, 11.2, 15.2, 'ladrillo', BR);
  caja(0.9, 35.85, 2.65, 2.83, 11.96, 15.3, 'liso', GR);
  for (let i = 0; i < 9; i++) {
    const x = 2.4 + i * 3.7;
    if (i === 4) {
      caja(x, x + 1.1, 0, 2.2, 15.15, 15.27, 'liso', BL);
    } else {
      ventana('fondo', x, x + 1.9, 0.9, 2.2, 15.2, {vidrio: VI, marco: BL, nx: 2});
    }
  }
  ventana('izq', 12.6, 14.2, 1.0, 2.1, 1.0, {vidrio: VI, marco: BL, nx: 2});

  // ---------- LOW LINK WITH FOUR ARCHES ----------
  caja(10.05, 16.2, 0, 2.85, 5.0, 11.3, 'ladrillo', BR);
  caja(10.1, 16.3, 2.72, 2.95, 4.45, 12.0, 'liso', BL);
  caja(10.36, 15.75, 2.82, 2.98, 4.36, 4.47, 'metal', 0xf0efea);
  techo(10.36, 16.2, 4.5, 11.95, 2.965, 'concreto', 0x8d8b86);
  const arco = (x0, x1, yb, ys, p) => {
    const n = 10, c = (x0 + x1) / 2, r = (x1 - x0) / 2, g = 0.08;
    const pt = (i, rr) => {
      const a = Math.PI * (1 - i / n);
      return [c + rr * Math.cos(a), ys + rr * Math.sin(a)];
    };
    pano('frente', x0, x1, yb, ys, p - 0.03, 'vidrio', 0x9aa9ac);
    for (let i = 0; i < n; i++) {
      const a = pt(i, r), b = pt(i + 1, r), A = pt(i, r + g), B = pt(i + 1, r + g);
      cuad([a[0], ys - 0.01, p - 0.03], [b[0], ys - 0.01, p - 0.03], [b[0], b[1] + 0.001, p - 0.03], [a[0], a[1] + 0.001, p - 0.03], 'vidrio', 0x9aa9ac);
      cuad([a[0], a[1], p - 0.06], [b[0], b[1], p - 0.06], [B[0], B[1], p - 0.06], [A[0], A[1], p - 0.06], 'liso', BL);
      cuad([A[0], A[1], p - 0.06], [B[0], B[1], p - 0.06], [B[0], B[1], p], [A[0], A[1], p], 'liso', BL);
    }
    caja(x0 - g, x0, yb, ys, p - 0.06, p + 0.01, 'liso', BL);
    caja(x1, x1 + g, yb, ys, p - 0.06, p + 0.01, 'liso', BL);
    caja(x0 - g, x1 + g, yb - 0.1, yb, p - 0.1, p + 0.01, 'liso', SOF);
    for (let k = 1; k < 6; k++) {
      const x = x0 + (x1 - x0) * k / 6, h = Math.sqrt(r * r - (x - c) * (x - c));
      caja(x - 0.012, x + 0.012, yb, ys + h, p - 0.055, p - 0.02, 'metal', 0xc9cecd);
    }
  };
  for (let i = 0; i < 4; i++) arco(10.72 + i * 1.36, 11.76 + i * 1.36, 0.2, 1.85, 5.0);

  // ---------- LOW WING WITH HIPPED ROOF, NEXT TO THE HOUSE ----------
  caja(16.15, 20.95, 0, 2.85, 3.25, 11.3, 'ladrillo', BR);
  caja(15.75, 20.95, 2.72, 2.95, 2.8, 11.7, 'liso', BL);
  caja(15.75, 20.9, 2.82, 2.97, 2.71, 2.81, 'metal', 0xf0efea);
  cuad([15.75, 2.95, 2.8], [20.95, 2.95, 2.8], [20.95, 4.25, 7.25], [19.2, 4.25, 7.25], 'liso', PIZ);
  cuad([15.75, 2.95, 11.7], [20.95, 2.95, 11.7], [20.95, 4.25, 7.25], [19.2, 4.25, 7.25], 'liso', PIZ);
  tri([15.75, 2.95, 2.8], [15.75, 2.95, 11.7], [19.2, 4.25, 7.25], 'liso', 0x373a40);
  ventana('frente', 17.0, 20.3, 0.95, 2.35, 3.25, {vidrio: 0x5f6d75, marco: BL, grosor: 0.1, nx: 4});
  caja(16.9, 20.4, 0.83, 0.95, 3.12, 3.27, 'liso', BL);

  // ---------- TWO-STOREY HOUSE ----------
  const X0 = 20.9, X1 = 40.2, Z0 = 1.3, Z1 = 10.5;
  caja(X0, X1, 0, 5.45, Z0, Z1, 'ladrillo', BR);
  caja(X0 + 0.1, 35.8, 0, 2.7, Z1 - 0.1, 11.3, 'ladrillo', BR);
  // wide stepped white eaves
  const e0 = 20.1, e1 = 41.0, f0 = 0.5, f1 = 11.3, yE = 5.62;
  caja(e0 + 0.35, e1 - 0.35, 5.3, 5.45, f0 + 0.35, f1 - 0.35, 'liso', SOF);
  caja(e0, e1, 5.42, yE, f0, f1, 'liso', BL);
  caja(e0 - 0.08, e1 + 0.08, 5.52, 5.66, f0 - 0.09, f0 + 0.01, 'metal', 0xf2f1ed);
  caja(e0 - 0.08, e0 + 0.01, 5.52, 5.66, f0, f1, 'metal', 0xf2f1ed);
  caja(e1 - 0.01, e1 + 0.08, 5.52, 5.66, f0, f1, 'metal', 0xf2f1ed);
  // hipped slate roof
  const R0 = 25.5, R1 = 35.6, rz = 5.9, ry = 7.45;
  cuad([e0, yE, f0], [e1, yE, f0], [R1, ry, rz], [R0, ry, rz], 'liso', PIZ);
  cuad([e0, yE, f1], [e1, yE, f1], [R1, ry, rz], [R0, ry, rz], 'liso', PIZ);
  tri([e0, yE, f0], [e0, yE, f1], [R0, ry, rz], 'liso', 0x373a40);
  tri([e1, yE, f0], [e1, yE, f1], [R1, ry, rz], 'liso', 0x373a40);
  for (let i = 1; i < 12; i++) {
    const t = i / 12, y = yE + (ry - yE) * t, z = f0 + (rz - f0) * t;
    const a = e0 + (R0 - e0) * t, b = e1 + (R1 - e1) * t;
    cuad([a, y + 0.012, z - 0.01], [b, y + 0.012, z - 0.01], [b, y + 0.03, z + 0.03], [a, y + 0.03, z + 0.03], 'liso', 0x303338);
  }
  caja(R0, R1, ry - 0.06, ry + 0.05, rz - 0.12, rz + 0.12, 'liso', 0x33363b);
  // twin brick chimneys
  const chim = (a, b, z0, z1, h) => {
    caja(a, b, 6.3, h, z0, z1, 'ladrillo', 0x874630);
    caja(a - 0.07, b + 0.07, h - 0.3, h - 0.16, z0 - 0.07, z1 + 0.07, 'ladrillo', 0x74392a);
    caja(a - 0.05, b + 0.05, h, h + 0.1, z0 - 0.05, z1 + 0.05, 'concreto', 0x5b4a43);
    caja(a - 0.06, b + 0.06, 6.4, 6.98, z0 - 0.06, z1 + 0.06, 'metal', 0xc4c7c8);
  };
  chim(32.6, 33.3, 4.0, 4.9, 8.4);
  chim(33.65, 34.25, 4.2, 4.9, 8.05);

  // upper floor, front
  ventana('frente', 20.98, 21.6, 3.5, 5.28, Z0, {vidrio: VI, marco: BL, grosor: 0.09});
  ventana('frente', 21.6, 23.4, 3.5, 5.28, Z0, {vidrio: 0x7f95a3, marco: BL, grosor: 0.09});
  ventana('izq', 1.38, 3.5, 3.5, 5.28, X0, {vidrio: VI, marco: BL, grosor: 0.09, nx: 3});
  ventana('frente', 25.0, 25.85, 4.5, 5.08, Z0, {vidrio: 0x9aa6ab, marco: BL, grosor: 0.08});
  caja(24.93, 25.92, 4.36, 4.48, Z0 - 0.12, Z0 + 0.02, 'ladrillo', 0x8f4a32);
  ventana('frente', 27.9, 32.6, 3.35, 5.2, Z0, {vidrio: 0x5c6870, marco: BL, grosor: 0.1, nx: 4});
  caja(27.7, 32.8, 3.22, 3.35, Z0 - 0.14, Z0 + 0.02, 'liso', BL);
  ventana('frente', 35.0, 36.5, 3.5, 5.2, Z0, {vidrio: VI, marco: BL, grosor: 0.11, nx: 2});
  caja(34.9, 36.6, 3.38, 3.5, Z0 - 0.12, Z0 + 0.02, 'ladrillo', 0x8f4a32);
  ventana('frente', 37.9, 38.45, 3.5, 5.28, Z0, {vidrio: VI, marco: BL, grosor: 0.09});
  ventana('frente', 38.45, 40.12, 3.5, 5.28, Z0, {vidrio: 0x7f95a3, marco: BL, grosor: 0.09});
  ventana('der', 1.38, 3.5, 3.5, 5.28, X1, {vidrio: VI, marco: BL, grosor: 0.09, nx: 3});
  // rental banner
  caja(27.7, 32.8, 3.95, 5.25, Z0 - 0.12, Z0 + 0.01, 'liso', 0x2c2a26);
  aviso('frente', 27.8, 32.75, 4.62, 5.22, Z0 - 0.14, 'SE ARRIENDA', {fondo: 0xe8d827, tinta: 0x2a2620});
  aviso('frente', 27.8, 32.75, 4.0, 4.62, Z0 - 0.14, '321 892 24 60', {fondo: 0xe8d827, tinta: 0xb3271e});
  // downpipes
  for (const x of [27.2, 33.05]) {
    caja(x, x + 0.1, 0, 5.32, Z0 - 0.1, Z0 + 0.01, 'metal', BL);
  }

  // ground floor, front (mostly hidden by the hedge)
  ventana('frente', 21.6, 24.0, 0.8, 2.4, Z0, {vidrio: VI, marco: BL, grosor: 0.09, nx: 3});
  ventana('frente', 28.2, 32.3, 0.6, 2.4, Z0, {vidrio: 0x6d7c85, marco: BL, grosor: 0.09, nx: 4});
  ventana('frente', 34.8, 36.7, 0.8, 2.4, Z0, {vidrio: VI, marco: BL, grosor: 0.09, nx: 2});
  ventana('frente', 37.9, 39.8, 0.8, 2.4, Z0, {vidrio: VI, marco: BL, grosor: 0.09, nx: 2});
  caja(25.0, 26.3, 0, 2.35, Z0 - 0.08, Z0 + 0.01, 'liso', BL);
  caja(25.12, 26.18, 0, 2.23, Z0 - 0.12, Z0, 'liso', 0x6a4530);

  // upper floor, sides and back
  ventana('izq', 8.3, 9.7, 4.2, 5.15, X0, {vidrio: VI, marco: BL, nx: 2});
  ventana('der', 5.0, 6.4, 3.7, 5.1, X1, {vidrio: VI, marco: BL, nx: 2});
  ventana('der', 7.9, 9.3, 3.7, 5.1, X1, {vidrio: VI, marco: BL, nx: 2});
  for (let i = 0; i < 6; i++) {
    const x = 21.8 + i * 3.1;
    ventana('fondo', x, x + 1.7, 3.6, 5.1, Z1, {vidrio: VI, marco: BL, nx: 2});
  }
  ventana('fondo', 37.0, 39.2, 0.9, 2.3, Z1, {vidrio: VI, marco: BL, nx: 2});

  // ---------- LOW ANNEX ON THE RIGHT ----------
  caja(40.15, 42.05, 0, 2.75, 2.85, 10.9, 'ladrillo', BR);
  caja(40.15, 42.15, 2.7, 2.92, 2.72, 11.0, 'liso', BL);
  techo(40.2, 42.05, 2.8, 10.9, 2.935, 'concreto', 0x8d8b86);
  ventana('frente', 40.6, 41.6, 1.0, 2.2, 2.85, {vidrio: VI, marco: BL});
  ventana('der', 4.5, 6.0, 1.0, 2.2, 42.05, {vidrio: VI, marco: BL, nx: 2});
  ventana('der', 7.8, 9.3, 1.0, 2.2, 42.05, {vidrio: VI, marco: BL, nx: 2});
}
