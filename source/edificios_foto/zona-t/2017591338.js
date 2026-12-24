export const medidas = { ancho: 13.2, fondo: 33.5, alto: 17.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1e20, OXIDO = 0x54352b, OXIDO2 = 0x6b4033, MADERA = 0x76574c, MADERA2 = 0x5c4239;
  const CREMA = 0xb9ac98, ACERO = 0x34383d, HIELO = 0xa3b3ae, OSCURO = 0x4b5860, VERDE = 0x7f948a;
  const TURQ = 0x2f9fb4, LETRA = 0xd5e8e6, LATON = 0xa58443;

  // ---------- MAIN VOLUMES ----------
  caja(0.3, 13.1, 0, 11.2, 2.5, 33.1, 'ladrillo', CREMA);
  caja(0, 13.2, 0, 5.2, 0.2, 2.6, 'liso', NEGRO);
  caja(0, 10.3, 5.2, 11.2, 1.3, 3.0, 'metal', OXIDO);
  caja(0.3, 3.9, 11.2, 14.6, 3.0, 33.1, 'metal', ACERO);
  caja(3.8, 13.1, 11.2, 14.6, 11.9, 33.1, 'concreto', 0x85807a);
  caja(3.8, 13.15, 11.2, 16.6, 0.9, 12, 'liso', MADERA);

  // ---------- GROUND FLOOR ----------
  const postes = [0.08, 2.4, 4.75, 7.45, 9.9, 13.12];
  caja(0, 13.2, 0, 0.18, 0.08, 0.25, 'concreto', 0x3a3a3a);
  for (let i = 0; i < 5; i++) {
    const a = postes[i] + 0.07, b = postes[i + 1] - 0.07;
    // clerestory
    ventana('frente', a, b, 3.32, 5.05, 0.2, {vidrio: VERDE, marco: NEGRO, grosor: 0.05, nx: 2});
    // street level
    if (i === 2) {
      ventana('frente', a, a + 0.42, 0.2, 2.98, 0.2, {vidrio: 0x39443f, marco: NEGRO, grosor: 0.05});
      ventana('frente', a + 0.45, b - 0.3, 0.2, 2.98, 0.2, {vidrio: 0x47524c, marco: NEGRO, grosor: 0.09});
      caja(b - 0.42, b - 0.38, 0.9, 1.5, 0.08, 0.2, 'metal', 0x8a8a88);
    } else {
      ventana('frente', a, b, 0.2, 2.98, 0.2, {vidrio: 0x46534d, marco: NEGRO, grosor: 0.07, nx: 2, ny: i === 3 ? 1 : 2});
    }
  }
  for (const x of postes) caja(x - 0.08, x + 0.08, 0, 5.25, 0.06, 0.25, 'metal', NEGRO);
  caja(0, 13.2, 3.0, 3.3, 0.04, 0.25, 'metal', NEGRO);

  // curved steel bars
  const arco = (cx, y0, rx, ry, t0, t1, n) => {
    const g = 0.035;
    for (let k = 0; k < n; k++) {
      const t = t0 + (t1 - t0) * k / n, u = t0 + (t1 - t0) * (k + 1) / n, z = 0.13;
      cuad([cx + (rx - g) * Math.cos(t), y0 + (ry - g) * Math.sin(t), z],
           [cx + (rx + g) * Math.cos(t), y0 + (ry + g) * Math.sin(t), z],
           [cx + (rx + g) * Math.cos(u), y0 + (ry + g) * Math.sin(u), z],
           [cx + (rx - g) * Math.cos(u), y0 + (ry - g) * Math.sin(u), z], 'metal', NEGRO);
    }
  };
  arco(2.5, 3.3, 2.4, 1.65, 0, Math.PI, 16);
  arco(8.4, 3.3, 3.1, 1.65, 0, Math.PI, 18);
  arco(5.25, 0.95, 2.0, 2.0, 0, Math.PI / 2, 10);

  // glazed canopy with steel fascia
  caja(0, 13.2, 5.15, 5.45, -0.4, -0.22, 'metal', 0x30231f);
  inclinado(0, 13.2, 5.4, -0.25, 5.5, 1.3, 'vidrio', 0x7f8d8c);
  for (let i = 0; i <= 10; i++) {
    const x = 0.05 + i * 1.3;
    caja(x, x + 0.08, 5.2, 5.36, -0.25, 1.35, 'metal', NEGRO);
  }
  caja(6.9, 11.4, 4.95, 5.17, -0.36, 0.22, 'liso', 0x7b4c32);
  caja(6.9, 11.4, 5.0, 5.05, -0.39, -0.35, 'liso', 0x583523);

  // BAMBULE sign, lion emblem, brass fittings
  caja(3.55, 7.0, 3.28, 3.8, 0.0, 0.2, 'metal', NEGRO);
  aviso('frente', 3.6, 6.95, 3.3, 3.78, -0.01, 'BAMBULE', {fondo: 0x1d211d, tinta: 0x4d7a45});
  caja(5.24, 5.36, 3.8, 4.95, 0.1, 0.2, 'metal', NEGRO);
  for (let k = 0; k < 12; k++) {
    const t = k * Math.PI / 6, u = t + Math.PI / 6, m = t + Math.PI / 12, X = 5.3, Y = 4.36, z = 0.09;
    cuad([X + 0.22 * Math.cos(t), Y + 0.22 * Math.sin(t), z], [X + 0.31 * Math.cos(t), Y + 0.31 * Math.sin(t), z],
         [X + 0.39 * Math.cos(m), Y + 0.39 * Math.sin(m), z], [X + 0.22 * Math.cos(u), Y + 0.22 * Math.sin(u), z], 'liso', 0xc3d2bf);
  }
  caja(5.14, 5.24, 4.38, 4.46, 0.08, 0.2, 'liso', 0xc3d2bf);
  caja(5.36, 5.46, 4.38, 4.46, 0.08, 0.2, 'liso', 0xc3d2bf);
  caja(5.22, 5.38, 4.2, 4.28, 0.08, 0.2, 'liso', 0xc3d2bf);
  caja(7.68, 7.74, 0.9, 3.9, 0.0, 0.07, 'metal', LATON);
  for (const x of [1.5, 7.4]) {
    caja(x - 0.03, x + 0.03, 3.1, 3.3, -0.12, 0.1, 'metal', LATON);
    caja(x - 0.13, x + 0.13, 3.26, 3.52, -0.2, 0.06, 'liso', 0xe6dfd0);
  }
  aviso('frente', 6.75, 7.1, 2.3, 2.48, 0.1, 'PISO 1', {fondo: NEGRO, tinta: 0xd9b94a});

  // ---------- RUST LATTICE FACADE ----------
  const gx0 = 0.4, paso = 9.4 / 13, zf = 1.3;
  const op = {vidrio: HIELO, marco: OXIDO2, grosor: 0.045, saliente: 0.05};
  for (let c = 0; c < 13; c++) {
    const a = gx0 + c * paso + 0.03, b = a + paso - 0.06;
    ventana('frente', a, b, 5.65, 6.6, zf, op);
    ventana('frente', a, b, 6.66, 7.2, zf, op);
    const h = 0.46, base = 7.7;
    if (c % 3 === 2) {
      for (let r = 0; r < 3; r++) ventana('frente', a, b, base + r * 2 * h + 0.03, base + (r + 1) * 2 * h - 0.03, zf, op);
    } else {
      for (let r = 0; r < 6; r++) {
        const y0 = base + r * h + 0.03, y1 = y0 + h - 0.06;
        if (c % 3 === 1 && (r === 1 || r === 3)) caja(a, b, y0, y1, zf - 0.04, zf + 0.05, 'liso', 0x5d3024);
        else ventana('frente', a, b, y0, y1, zf, op);
      }
    }
  }
  caja(0, 10.3, 7.28, 7.38, zf - 0.07, zf + 0.05, 'metal', OXIDO2);
  caja(0, 10.3, 7.56, 7.64, zf - 0.07, zf + 0.05, 'metal', OXIDO2);
  caja(0, 0.12, 5.2, 11.2, zf - 0.07, zf + 0.05, 'metal', OXIDO2);
  caja(9.98, 10.3, 5.2, 11.2, zf - 0.07, zf + 0.05, 'metal', OXIDO2);

  // signs on the facade
  caja(0.1, 5.9, 5.44, 6.2, 1.05, 1.32, 'metal', 0x35302e);
  aviso('frente', 0.12, 5.88, 5.46, 6.18, 1.04, '4.40 MUSIC HALL', {fondo: 0x35302e, tinta: 0xc9c9c6});
  caja(3.7, 9.0, 10.42, 11.18, 1.02, 1.32, 'metal', OXIDO);
  aviso('frente', 3.72, 8.98, 10.44, 11.16, 1.01, 'RIBBERA', {fondo: OXIDO, tinta: LETRA});
  caja(4.9, 7.8, 9.98, 10.4, 1.08, 1.32, 'metal', OXIDO);
  aviso('frente', 4.92, 7.78, 10.0, 10.38, 1.07, 'ROOFTOP', {fondo: OXIDO, tinta: LETRA});

  // three palm trees
  const palma = (x, y0, y1, r) => {
    caja(x - 0.035, x + 0.035, y0, y1, 1.05, 1.32, 'liso', LETRA);
    for (let k = 0; k < 7; k++) {
      const t = -0.5 + k * (Math.PI + 1) / 6, dx = Math.cos(t), dy = Math.sin(t) * 0.75, z = 1.045;
      cuad([x, y1, z], [x + dx * r * 0.55 - dy * 0.06, y1 + dy * r * 0.65 + 0.07, z],
           [x + dx * r, y1 + dy * r - 0.05, z], [x + dx * r * 0.5 + dy * 0.06, y1 + dy * r * 0.5 - 0.03, z],
           'liso', k % 2 ? LETRA : 0x9fd3cf);
    }
  };
  palma(9.65, 9.9, 10.75, 0.48);
  palma(9.32, 9.95, 10.4, 0.34);
  palma(10.0, 9.95, 10.45, 0.34);

  // ---------- RIGHT RECESSED BAY ----------
  pano('frente', 10.3, 13.1, 5.2, 11.2, 2.48, 'liso', 0x2b2a2b);
  ventana('frente', 10.4, 11.05, 8.3, 10.6, 2.47, {vidrio: OSCURO, marco: NEGRO, ny: 2});
  ventana('frente', 10.4, 11.2, 5.7, 7.1, 2.47, {vidrio: OSCURO, marco: NEGRO});
  caja(11.1, 13.1, 7.7, 11.2, 1.75, 2.55, 'ladrillo', 0xc4b9a4);
  for (let k = 0; k < 12; k++) {
    caja(12.86, 13.12, 7.76 + k * 0.285, 7.9 + k * 0.285, 1.72, 1.8, 'ladrillo', 0xa58870);
    caja(11.08, 11.24, 7.76 + k * 0.285, 7.9 + k * 0.285, 1.72, 1.8, 'ladrillo', 0xa58870);
  }
  caja(10.3, 13.1, 7.3, 7.7, 1.7, 2.55, 'metal', 0x2c2b2c);
  caja(11.3, 13.1, 5.2, 7.3, 1.85, 2.55, 'liso', TURQ);

  // ---------- TIMBER-CLAD UPPER BOX ----------
  const wx0 = 4.45, wx1 = 10.75;
  for (let k = 1; k < 24; k++) {
    const y = 11.2 + k * 0.225, enV = (y > 11.6 && y < 13.25) || (y > 13.95 && y < 15.95);
    if (enV) {
      pano('frente', 3.8, wx0, y, y + 0.025, 0.89, 'liso', MADERA2);
      pano('frente', wx1, 13.15, y, y + 0.025, 0.89, 'liso', MADERA2);
    } else pano('frente', 3.8, 13.15, y, y + 0.025, 0.89, 'liso', MADERA2);
    pano('der', 0.9, 12, y, y + 0.025, 13.16, 'liso', MADERA2);
    pano('izq', 0.9, 3.0, y, y + 0.025, 3.79, 'liso', MADERA2);
  }
  caja(wx0 - 0.1, wx1 + 0.1, 11.6, 11.7, 0.78, 0.95, 'liso', MADERA2);
  caja(wx0 - 0.1, wx1 + 0.1, 13.95, 14.05, 0.78, 0.95, 'liso', MADERA2);
  rejilla(wx0, wx1, 14.05, 15.9, 6, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 0.9, {vidrio: i === 5 ? 0x707a80 : 0x9aa9ae, marco: 0x4b3027, grosor: 0.06});
  }, {margenX: 0.02, margenY: 0});
  rejilla(wx0, wx1, 11.7, 13.2, 5, 1, (a0, a1, y0, y1, i) => {
    const o = {vidrio: 0x68747b, marco: 0x4b3027, grosor: 0.06};
    if (i % 2 === 0) {
      ventana('frente', a0, a1, y0, y0 + 1.0, 0.9, {vidrio: i === 4 ? 0xa0abad : 0x68747b, marco: 0x4b3027, grosor: 0.06});
      ventana('frente', a0, a1, y0 + 1.02, y1, 0.9, {vidrio: 0x4c565c, marco: 0x38251f, grosor: 0.06, saliente: 0.12});
    } else ventana('frente', a0, a1, y0, y1, 0.9, o);
  }, {margenX: 0.02, margenY: 0});
  // coping and roof
  caja(3.75, 13.2, 16.55, 16.7, 0.82, 1.05, 'metal', 0x4c3a34);
  caja(3.75, 3.95, 16.55, 16.7, 1.0, 12.05, 'metal', 0x4c3a34);
  caja(13.0, 13.2, 16.55, 16.7, 1.0, 12.05, 'metal', 0x4c3a34);
  caja(3.75, 13.2, 16.55, 16.7, 11.9, 12.08, 'metal', 0x4c3a34);
  techo(3.95, 13.0, 1.05, 11.9, 16.62, 'concreto', 0x77746f);
  caja(6.0, 8.2, 16.6, 17.05, 2.2, 4.6, 'metal', 0x3a3d40);
  inclinado(5.8, 8.4, 17.05, 1.9, 17.4, 4.8, 'metal', 0x2d3033);
  caja(6.0, 8.2, 17.0, 17.32, 4.4, 4.6, 'metal', 0x3a3d40);
  caja(9.5, 11.3, 16.6, 17.3, 7.5, 9.5, 'metal', 0x8c8f90);

  // ---------- LEFT GLASSHOUSE (front) ----------
  techo(0, 3.8, 1.3, 3.0, 11.22, 'concreto', 0x5b5754);
  rejilla(0.4, 3.75, 11.3, 12.45, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.0, {vidrio: 0x687b8a, marco: ACERO, grosor: 0.05});
  }, {margenX: 0.02, margenY: 0});
  rejilla(0.4, 3.75, 12.6, 14.5, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.0, {vidrio: 0x83949a, marco: ACERO, grosor: 0.05, nx: 4, ny: 4});
  }, {margenX: 0.02, margenY: 0});

  // ---------- LEFT SIDE ----------
  caja(0.12, 0.4, 8.7, 14.6, 3.0, 33.1, 'metal', ACERO);
  caja(0.02, 0.3, 8.6, 8.78, 3.0, 33.15, 'metal', 0x2b2e32);
  caja(0.02, 0.3, 11.2, 11.45, 3.0, 33.15, 'metal', 0x2b2e32);
  const nb = 10, lz = 30 / nb;
  for (let i = 0; i < nb; i++) {
    const a = 3.05 + i * lz, b = a + lz - 0.08;
    ventana('izq', a, b, 8.85, 11.1, 0.12, {vidrio: 0x55636c, marco: ACERO, grosor: 0.06, nx: 4, ny: 2});
    ventana('izq', a, b, 11.55, 14.45, 0.12, {vidrio: 0x67757d, marco: ACERO, grosor: 0.06, nx: 5, ny: 4});
    if (i % 2 === 0) {
      pano('izq', a + 0.82, a + 1.42, 9.05, 9.9, 0.045, 'vidrio', 0xb9c6c8);
      pano('izq', a + 1.52, a + 2.12, 9.05, 9.9, 0.045, 'vidrio', 0xb9c6c8);
    }
    // round vents in the brick wall
    if (i % 3 !== 1) {
      const zc = a + 1.4, yc = 7.7;
      for (let k = 0; k < 4; k++) {
        const t = k * Math.PI / 2, m = t + Math.PI / 4, u = t + Math.PI / 2, r = 0.24;
        cuad([0.27, yc, zc], [0.27, yc + r * Math.sin(t), zc + r * Math.cos(t)],
             [0.27, yc + r * Math.sin(m), zc + r * Math.cos(m)], [0.27, yc + r * Math.sin(u), zc + r * Math.cos(u)], 'metal', 0x3a3634);
      }
    }
  }
  // glass and red pergola crown on steel frames
  for (let i = 0; i <= nb; i++) {
    const z = 3.0 + i * lz;
    caja(0.15, 0.25, 14.5, 15.3, z, z + 0.08, 'metal', ACERO);
    caja(3.6, 3.7, 14.5, 15.75, z, z + 0.08, 'metal', ACERO);
    cuad([0.0, 15.17, z + 0.04], [0.0, 15.27, z + 0.04], [3.7, 15.75, z + 0.04], [3.7, 15.65, z + 0.04], 'metal', ACERO);
    if (i < nb) {
      const rojo = i > 0 && i < 8;
      cuad([0.0, 15.28, z], [3.7, 15.76, z], [3.7, 15.76, z + lz], [0.0, 15.28, z + lz], rojo ? 'liso' : 'vidrio', rojo ? 0xa84a3e : 0x8b999e);
    }
  }
  caja(0.0, 0.08, 15.2, 15.32, 3.0, 33.1, 'metal', ACERO);
  caja(3.62, 3.7, 15.66, 15.78, 3.0, 33.1, 'metal', ACERO);
  baranda('izq', 3.1, 33.0, 14.6, 0.25, {alto: 0.6, color: ACERO, cada: 1.0});

  // ---------- RIGHT SIDE (party wall) ----------
  for (const y of [5.2, 7.5, 11.1]) caja(13.05, 13.18, y, y + 0.2, 2.6, 33.1, 'concreto', 0x807a72);
  for (let i = 0; i < 5; i++) {
    const a = 14 + i * 3.8;
    ventana('der', a, a + 1.8, 12.2, 13.7, 13.1, {vidrio: OSCURO, marco: ACERO, nx: 2});
  }

  // ---------- BACK ----------
  for (const y of [3.6, 7.3, 11.1]) caja(0.3, 13.1, y, y + 0.22, 33.05, 33.2, 'concreto', 0x807a72);
  for (const y of [4.5, 8.2, 12.0]) {
    rejilla(0.8, 12.6, y, y + 1.8, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 33.1, {vidrio: OSCURO, marco: ACERO, nx: 3, ny: 2});
    }, {margenX: 0.2, margenY: 0});
  }
  caja(1.2, 2.4, 0, 2.3, 33.05, 33.16, 'metal', 0x3c3f42);
  caja(5.0, 9.0, 0, 3.0, 33.05, 33.16, 'metal', 0x5a5d5f);

  // ---------- REAR ROOF ----------
  techo(3.9, 13.0, 12.08, 33.0, 14.63, 'concreto', 0x7b7873);
  caja(12.92, 13.12, 14.55, 15.1, 12, 33.1, 'concreto', 0x85807a);
  caja(3.8, 13.1, 14.55, 15.1, 32.9, 33.1, 'concreto', 0x85807a);
  caja(9.2, 12.0, 14.6, 16.4, 25, 29, 'concreto', 0x8c877f);
  caja(5.5, 7.3, 14.6, 15.6, 17, 19.2, 'metal', 0x94979a);
  caja(8.2, 9.6, 14.6, 15.4, 17.4, 19.0, 'metal', 0x94979a);
}
