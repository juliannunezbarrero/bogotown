export const medidas = { ancho: 10.2, fondo: 27.1, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2b2d, OSC = 0x1d1d1f, GRIS = 0x8d8b86, ROJO = 0xc4202b, BLANCO = 0xf0f0ee;
  const X0 = 0.05, X1 = 10.15, ZR = 5.5, ZB = 27.0;
  const YF = 4.7, YT = 6.9, ZF = -0.25;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 6.0, ZR, ZB, 'concreto', 0x99958c);        // rear workshop
  caja(X0, X1, YF, 6.0, 0.3, ZR, 'liso', OSC);               // slab over the open bay
  caja(X0, 0.35, 0, YF, 0, ZR, 'liso', 0x343436);            // left party wall
  caja(9.85, X1, 0, YF, 0, ZR, 'liso', NEGRO);               // right party wall
  caja(0.35, 9.85, 0, 0.05, 0, ZR, 'concreto', 0x77756f);    // bay floor
  pano('frente', X0, 0.35, 0, YF, -0.015, 'ladrillo', 0xb9683c);

  // ---------- sign fascia, returning along both sides ----------
  caja(X0, X1, YF, YT, ZF, 0.3, 'liso', NEGRO);
  caja(X0, 0.25, 6.0, YT, 0.3, ZR, 'liso', NEGRO);
  caja(9.95, X1, 6.0, YT, 0.3, ZR, 'liso', NEGRO);
  pano('der', 0.3, ZR, YF, 6.0, X1 + 0.01, 'liso', NEGRO);
  pano('izq', 0.3, ZR, YF, 6.0, X0 - 0.01, 'liso', NEGRO);
  caja(X0, X1, YT, YT + 0.05, ZF, 0.3, 'metal', 0x4a4a4c);
  caja(X0, X1, YF - 0.06, YF, ZF, 0.3, 'metal', 0x111112);
  for (let i = 1; i < 8; i++) {
    const x = X0 + i * (X1 - X0) / 8;
    pano('frente', x - 0.01, x + 0.01, YF, YT, ZF - 0.006, 'liso', 0x1c1c1e);
  }
  pano('frente', X0, X1, 5.79, 5.81, ZF - 0.006, 'liso', 0x1f1f21);

  // ---------- Yokohama emblem ----------
  const zl = ZF - 0.03;
  const q = (a, b, c, d) => cuad([a[0], a[1], zl], [b[0], b[1], zl], [c[0], c[1], zl], [d[0], d[1], zl], 'liso', ROJO);
  q([0.5, 6.22], [0.98, 6.22], [1.4, 5.88], [0.92, 5.88]);
  q([0.5, 5.3], [0.98, 5.3], [2.05, 6.22], [1.57, 6.22]);
  q([1.14, 5.3], [1.62, 5.3], [1.92, 5.56], [1.44, 5.56]);
  q([1.44, 5.62], [1.92, 5.62], [2.12, 5.8], [1.64, 5.8]);

  // ---------- lettering ----------
  aviso('frente', 2.1, 6.4, 5.28, 6.25, ZF - 0.025, 'YOKOHAMA', {fondo: NEGRO, tinta: BLANCO});
  aviso('frente', 6.85, 9.65, 5.78, 6.3, ZF - 0.025, 'Tullanta.com', {fondo: NEGRO, tinta: BLANCO});
  pano('frente', 6.95, 9.55, 5.7, 5.73, ZF - 0.03, 'liso', 0xd59a2c);
  aviso('frente', 6.95, 9.55, 5.46, 5.66, ZF - 0.025, 'Profesionales en llantas', {fondo: NEGRO, tinta: 0xc9c4b8});

  // ---------- floodlights on arms ----------
  for (const x of [1.9, 4.9, 7.9]) {
    caja(x - 0.05, x + 0.05, YT, YT + 0.15, -0.1, 0.05, 'metal', 0x333335);
    cuad([x - 0.03, 7.0, -0.05], [x + 0.03, 7.0, -0.05], [x + 0.03, 7.55, -0.95], [x - 0.03, 7.55, -0.95], 'metal', 0x3a3a3c);
    cuad([x, 6.97, -0.05], [x, 7.03, -0.05], [x, 7.58, -0.95], [x, 7.52, -0.95], 'metal', 0x3a3a3c);
    caja(x - 0.19, x + 0.19, 7.48, 7.6, -1.15, -0.9, 'metal', 0x454547);
    pano('fondo', x - 0.15, x + 0.15, 7.5, 7.58, -0.89, 'liso', 0xe8e6da);
  }

  // ---------- recessed interior front ----------
  pano('frente', 0.35, 9.85, 0.05, YF, ZR - 0.01, 'liso', 0x262628);

  // tyre facing the street
  const llanta = (cx, cy, r, z) => {
    const oct = (R, zz, col) => {
      const k = R * 0.414;
      cuad([cx - k, cy - R, zz], [cx + k, cy - R, zz], [cx + R, cy - k, zz], [cx - R, cy - k, zz], 'liso', col);
      cuad([cx - R, cy - k, zz], [cx + R, cy - k, zz], [cx + R, cy + k, zz], [cx - R, cy + k, zz], 'liso', col);
      cuad([cx - R, cy + k, zz], [cx + R, cy + k, zz], [cx + k, cy + R, zz], [cx - k, cy + R, zz], 'liso', col);
    };
    oct(r, z, 0x0d0d0e);
    oct(r * 0.55, z - 0.012, 0x55565a);
  };
  const estante = (a0, a1, y0, filas, n) => {
    const h = 0.72, z = 4.9;
    caja(a0, a1, y0, y0 + filas * h, z, ZR, 'liso', 0x303033);
    for (let j = 0; j <= filas; j++) {
      const y = y0 + j * h;
      caja(a0, a1, y, y + 0.05, z - 0.12, z, 'metal', 0x77787a);
    }
    for (let j = 0; j < filas; j++) {
      for (let i = 0; i < n; i++) {
        llanta(a0 + (i + 0.5) * (a1 - a0) / n, y0 + j * h + 0.37, 0.31, z - 0.03);
      }
    }
  };
  estante(0.45, 3.35, 0.05, 6, 4);
  estante(7.05, 9.75, 1.55, 2, 4);

  // racks along the side walls of the bay
  for (let j = 0; j < 5; j++) {
    const y = 0.3 + j * 0.8;
    caja(0.35, 0.75, y, y + 0.05, 1.2, 4.7, 'metal', 0x707174);
    caja(9.45, 9.85, y, y + 0.05, 1.2, 4.7, 'metal', 0x707174);
    for (let i = 0; i < 5; i++) {
      const z = 1.3 + i * 0.68;
      caja(0.36, 0.72, y + 0.05, y + 0.62, z, z + 0.56, 'liso', 0x121213);
      caja(9.48, 9.84, y + 0.05, y + 0.62, z, z + 0.56, 'liso', 0x121213);
    }
  }

  // central office: glazed door front with mezzanine banner over it
  ventana('frente', 3.6, 6.8, 0.08, 2.55, ZR - 0.02, {vidrio: 0x39444a, marco: 0x8b8c8e, nx: 4, ny: 1});
  caja(3.45, 6.95, 2.65, 4.5, 4.7, ZR, 'liso', 0x5a564c);
  aviso('frente', 3.6, 6.8, 2.85, 4.3, 4.68, 'Gran Llanta', {fondo: 0x4b4437, tinta: 0xe6dfcb});
  caja(3.45, 6.95, 2.57, 2.67, 4.62, ZR, 'metal', 0x9a9a98);

  // right-hand side: upper glazing and red tool cabinets
  ventana('frente', 7.1, 9.75, 3.2, 4.5, ZR - 0.02, {vidrio: 0x3f4b52, marco: 0x6d6e70, nx: 4, ny: 1});
  for (let i = 0; i < 3; i++) {
    const x = 7.1 + i * 0.9;
    caja(x, x + 0.75, 0.05, 1.15, 4.6, 5.2, 'metal', ROJO);
    for (let j = 1; j < 4; j++) {
      pano('frente', x + 0.05, x + 0.7, 0.05 + j * 0.27, 0.08 + j * 0.27, 4.59, 'liso', 0x6e1117);
    }
  }

  // slim posts, beam and ceiling lights in the bay
  for (const x of [3.4, 6.95]) {
    caja(x - 0.07, x + 0.07, 0.05, YF, 3.2, 3.34, 'metal', 0x5d5e60);
  }
  caja(0.35, 9.85, 4.45, YF, 3.17, 3.37, 'metal', 0x3a3a3c);
  for (const x of [2, 5.1, 8.2]) {
    caja(x - 0.6, x + 0.6, 4.62, YF, 1.6, 1.8, 'liso', 0xf1f1e6);
  }
  aviso('frente', 4.6, 5.7, 4.38, 4.62, 3.15, 'SERVICIO', {fondo: 0xe4e4e0, tinta: 0x333333});

  // ---------- right side return: tyre graphic and brand ----------
  const xs = X1 + 0.025;
  const discoLado = (cz, cy, R, x, col) => {
    const k = R * 0.414;
    cuad([x, cy - R, cz - k], [x, cy - R, cz + k], [x, cy - k, cz + R], [x, cy - k, cz - R], 'liso', col);
    cuad([x, cy - k, cz - R], [x, cy - k, cz + R], [x, cy + k, cz + R], [x, cy + k, cz - R], 'liso', col);
    cuad([x, cy + k, cz - R], [x, cy + k, cz + R], [x, cy + R, cz + k], [x, cy + R, cz - k], 'liso', col);
  };
  discoLado(1.3, 5.8, 0.85, xs, 0x77787b);
  discoLado(1.3, 5.8, 0.76, xs + 0.006, 0x111112);
  discoLado(1.3, 5.8, 0.45, xs + 0.012, 0x9a9b9d);
  aviso('der', 2.4, 5.2, 5.45, 6.15, xs, 'YOKOHAMA', {fondo: NEGRO, tinta: BLANCO});

  // ---------- low gabled metal roof, hidden behind the fascia ----------
  const zr0 = 0.3, zr1 = ZB, xa = 4.95, xb = 5.25, ye = 6.0, yr = 6.7;
  const TEJA = 0x8f9192;
  cuad([X0, ye, zr0], [xa, yr, zr0], [xa, yr, zr1], [X0, ye, zr1], 'metal', TEJA);
  cuad([X1, ye, zr0], [xb, yr, zr0], [xb, yr, zr1], [X1, ye, zr1], 'metal', TEJA);
  techo(xa, xb, zr0, zr1, yr, 'metal', 0x7d7f80);
  cuad([X0, ye, zr1], [X1, ye, zr1], [xb, yr, zr1], [xa, yr, zr1], 'concreto', 0x99958c);
  const pend = (yr - ye) / (xa - X0);
  for (let i = 0; i < 4; i++) {
    const z = 7.5 + i * 4.8;
    const yA = ye + pend * 1.2 + 0.02, yB = ye + pend * 3.9 + 0.02;
    cuad([X0 + 1.2, yA, z], [X0 + 3.9, yB, z], [X0 + 3.9, yB, z + 1], [X0 + 1.2, yA, z + 1], 'liso', 0xc9d2d2);
    cuad([X1 - 1.2, yA, z], [X1 - 3.9, yB, z], [X1 - 3.9, yB, z + 1], [X1 - 1.2, yA, z + 1], 'liso', 0xc9d2d2);
  }

  // ---------- blank party walls: expressed concrete frame ----------
  for (let i = 0; i < 5; i++) {
    const z = 5.6 + i * 5.25;
    pano('izq', z, z + 0.3, 0, 6.0, X0 - 0.015, 'concreto', 0x7f7c75);
    pano('der', z, z + 0.3, 0, 6.0, X1 + 0.015, 'concreto', 0x7f7c75);
  }
  pano('izq', ZR, ZB, 5.7, 6.0, X0 - 0.02, 'concreto', 0x7f7c75);
  pano('der', ZR, ZB, 5.7, 6.0, X1 + 0.02, 'concreto', 0x7f7c75);

  // ---------- back ----------
  rejilla(0.6, 9.6, 3.6, 5.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x4a565c, marco: 0x6d6e70, saliente: 0.05, nx: 3, ny: 1});
  }, {margenX: 0.25, margenY: 0.1});
  pano('fondo', 1.0, 2.0, 0, 2.2, ZB + 0.02, 'metal', 0x55575a);
  pano('fondo', 5.6, 8.8, 0, 3.0, ZB + 0.02, 'metal', GRIS);
  for (let j = 1; j < 10; j++) {
    pano('fondo', 5.6, 8.8, j * 0.3, j * 0.3 + 0.03, ZB + 0.03, 'metal', 0x65676a);
  }
}
