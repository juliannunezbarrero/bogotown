export const medidas = { ancho: 39.5, fondo: 11.8, alto: 12.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xc6c9d3, LINEA = 0xaeb2be, BLANCO = 0xe2e4e8, VERDE = 0x3d5146;
  const TEJA = 0x46564a, TEJA2 = 0x35443a, VID = 0x59656e, CORT = 0x8d969c, ZOC = 0x8b8e93;
  const H = 2.45, EAVE = 9.75, TOP = 12.5;
  const X0 = 1.0, X1 = 38.6, ZF = 1.7, ZB = 10.6;

  // ---------- Volumes ----------
  caja(X0, X1, 0, EAVE, ZF, ZB, 'liso', MURO);
  caja(14.2, 24.3, 0, EAVE, 1.55, 2.2, 'liso', MURO);        // slightly projecting centre
  caja(X0, 3.3, 0, EAVE, 1.0, 2.2, 'liso', MURO);            // left end bay
  caja(36.0, X1, 0, EAVE, 0.95, 2.2, 'liso', MURO);          // right end bay
  caja(0.5, 1.3, 0, EAVE, 4.5, 9.2, 'liso', MURO);           // left side projection
  caja(6.0, 15.2, 0, EAVE, 10.2, 11.5, 'liso', MURO);        // rear projections
  caja(25.0, 34.5, 0, EAVE, 10.2, 11.2, 'liso', MURO);

  // ---------- Facade helpers ----------
  const base = f => 0.78 + f * H;
  const conPostigos = (c, y, p) => {
    ventana('frente', c - 0.48, c + 0.48, y, y + 1.5, p, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    caja(c - 0.9, c - 0.5, y - 0.03, y + 1.53, p - 0.06, p + 0.04, 'liso', VERDE);
    caja(c + 0.5, c + 0.9, y - 0.03, y + 1.53, p - 0.06, p + 0.04, 'liso', VERDE);
  };
  const ancha = (a, b, y, p) => {
    ventana('frente', a, b, y, y + 1.45, p, {vidrio: CORT, marco: BLANCO, nx: 4, ny: 1});
    caja(a - 0.06, b + 0.06, y - 0.12, y - 0.02, p - 0.08, p + 0.04, 'liso', BLANCO);
  };
  const chica = (c, y, p) =>
    ventana('frente', c - 0.22, c + 0.22, y + 0.45, y + 1.25, p, {vidrio: VID, marco: BLANCO, nx: 1, ny: 2});

  const tramos = [
    [X0, 3.3, 1.0], [3.3, 14.2, ZF], [14.2, 24.3, 1.55], [24.3, 36.0, ZF], [36.0, X1, 0.95]
  ];

  // ---------- Front: four white storeys ----------
  for (let f = 0; f < 4; f++) {
    const y = base(f);
    ancha(1.2, 3.1, y, 1.0);
    for (const c of [4.4, 8.4, 10.8]) conPostigos(c, y, ZF);
    chica(6.3, y, ZF);
    chica(13.2, y, ZF);
    conPostigos(15.15, y, 1.55);
    ancha(16.65, 18.55, y, 1.55);
    ancha(19.65, 21.55, y, 1.55);
    conPostigos(23.35, y, 1.55);
    chica(24.9, y, ZF);
    for (const c of [27.3, 29.7, 33.0, 35.0]) conPostigos(c, y, ZF);
    chica(31.4, y, ZF);
    ancha(36.3, 38.3, y, 0.95);
    // horizontal siding joints on the spandrels
    for (const t of tramos) {
      for (let k = 0; k < 3; k++) {
        const yy = f * H + 0.02 + k * 0.24;
        if (f > 0) pano('frente', t[0], t[1], yy, yy + 0.03, t[2] - 0.012, 'liso', LINEA);
      }
    }
  }
  // plinth
  for (const t of tramos) pano('frente', t[0], t[1], 0, 0.4, t[2] - 0.015, 'concreto', ZOC);
  // white corner boards
  for (const c of [[X0, 1.0], [3.18, 1.0], [14.2, 1.55], [24.18, 1.55], [36.0, 0.95], [38.48, 0.95]])
    pano('frente', c[0], c[0] + 0.12, 0.4, EAVE, c[1] - 0.02, 'liso', BLANCO);

  // ---------- Mansard storey ----------
  const zs = 1.6, zt = 2.7, bs = 10.6, bt = 9.5;
  caja(X0 + 0.03, X1 - 0.03, EAVE - 0.05, TOP - 0.02, zt + 0.02, bt - 0.02, 'liso', TEJA);
  cuad([X0, EAVE, zs], [X1, EAVE, zs], [X1, TOP, zt], [X0, TOP, zt], 'liso', TEJA);
  cuad([X0, EAVE, bs], [X1, EAVE, bs], [X1, TOP, bt], [X0, TOP, bt], 'liso', TEJA);
  for (const x of [X0, X1])
    cuad([x, EAVE, zs], [x, TOP, zt], [x, TOP, bt], [x, EAVE, bs], 'liso', TEJA);
  techo(X0, X1, zt, bt, TOP, 'concreto', 0x5b645e);
  // shingle courses
  for (let k = 1; k < 9; k++) {
    const y = EAVE + k * 0.3, y2 = y + 0.05;
    const z = q => zs + (zt - zs) * (q - EAVE) / (TOP - EAVE) - 0.015;
    const w = q => bs - (bs - bt) * (q - EAVE) / (TOP - EAVE) + 0.015;
    cuad([X0, y, z(y)], [X1, y, z(y)], [X1, y2, z(y2)], [X0, y2, z(y2)], 'liso', TEJA2);
    cuad([X0, y, w(y)], [X1, y, w(y)], [X1, y2, w(y2)], [X0, y2, w(y2)], 'liso', TEJA2);
  }
  // ridge caps
  caja(X0, X1, TOP - 0.08, TOP + 0.12, zt - 0.08, zt + 0.12, 'liso', TEJA2);
  caja(X0, X1, TOP - 0.08, TOP + 0.12, bt - 0.12, bt + 0.08, 'liso', TEJA2);
  caja(X0, X0 + 0.18, TOP - 0.08, TOP + 0.12, zt, bt, 'liso', TEJA2);
  caja(X1 - 0.18, X1, TOP - 0.08, TOP + 0.12, zt, bt, 'liso', TEJA2);
  // eaves fascia
  for (const t of tramos)
    caja(t[0], t[1], EAVE - 0.14, EAVE + 0.08, t[2] - 0.1, t[2] + 0.3, 'liso', TEJA2);
  caja(X0, X1, EAVE - 0.14, EAVE + 0.06, ZB - 0.2, ZB + 0.06, 'liso', TEJA2);

  // green top storey over the end bays
  caja(X0, 3.3, EAVE, TOP, 1.12, 3.0, 'liso', TEJA);
  caja(36.0, X1, EAVE, TOP, 1.07, 3.0, 'liso', TEJA);
  ventana('frente', 1.2, 3.1, 10.45, 11.9, 1.12, {vidrio: CORT, marco: BLANCO, nx: 4, ny: 1});
  ventana('frente', 36.3, 38.3, 10.45, 11.9, 1.07, {vidrio: CORT, marco: BLANCO, nx: 4, ny: 1});
  caja(X0, 3.3, TOP - 0.02, TOP + 0.1, 1.05, 3.0, 'liso', TEJA2);
  caja(36.0, X1, TOP - 0.02, TOP + 0.1, 1.0, 3.0, 'liso', TEJA2);

  // dormers
  const buhardilla = (c, m, n) => {
    caja(c - m, c + m, EAVE + 0.1, 12.15, 1.78, 2.9, 'liso', TEJA);
    caja(c - m - 0.08, c + m + 0.08, 12.12, 12.24, 1.7, 2.9, 'liso', TEJA2);
    ventana('frente', c - m + 0.15, c + m - 0.15, 10.5, 11.95, 1.78, {vidrio: VID, marco: BLANCO, nx: n, ny: 1});
  };
  for (const c of [4.4, 8.4, 10.8, 15.15, 23.35, 27.3, 29.7, 33.0, 35.0]) buhardilla(c, 0.68, 2);
  buhardilla(17.6, 0.98, 4);
  buhardilla(20.6, 0.98, 4);

  // ---------- Back ----------
  const zBack = x => (x > 6 && x < 15.2) ? 11.5 : (x > 25 && x < 34.5) ? 11.2 : ZB;
  const atras = [2.6, 4.6, 7.4, 9.5, 11.7, 13.8, 17.2, 20.1, 23.0, 26.4, 28.6, 30.9, 33.1, 36.6];
  for (let f = 0; f < 4; f++) {
    for (const c of atras) {
      const p = zBack(c);
      if (f === 0 && c === 20.1) {
        ventana('fondo', c - 0.95, c + 0.95, 0.05, 2.2, p, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
        caja(c - 1.3, c + 1.3, 2.3, 2.42, p - 0.1, p + 0.35, 'liso', TEJA2);
        continue;
      }
      const y = base(f);
      ventana('fondo', c - 0.5, c + 0.5, y, y + 1.45, p, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
      pano('fondo', c - 0.92, c - 0.55, y, y + 1.45, p + 0.02, 'liso', VERDE);
      pano('fondo', c + 0.55, c + 0.92, y, y + 1.45, p + 0.02, 'liso', VERDE);
    }
  }
  // green caps over the rear projections
  caja(6.0, 15.2, EAVE - 0.06, EAVE + 0.1, 10.3, 11.55, 'liso', TEJA2);
  caja(25.0, 34.5, EAVE - 0.06, EAVE + 0.1, 10.3, 11.25, 'liso', TEJA2);
  // rear dormers
  for (const c of [4.6, 9.5, 13.8, 17.2, 23.0, 28.6, 33.1, 36.6]) {
    caja(c - 0.68, c + 0.68, EAVE + 0.1, 12.15, 9.3, 10.42, 'liso', TEJA);
    ventana('fondo', c - 0.52, c + 0.52, 10.5, 11.95, 10.42, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  }

  // ---------- Sides ----------
  caja(0.48, 1.3, EAVE - 0.06, EAVE + 0.1, 4.45, 9.25, 'liso', TEJA2);
  for (let f = 0; f < 4; f++) {
    const y = base(f);
    ventana('izq', 2.7, 3.8, y, y + 1.45, X0, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    ventana('izq', 5.1, 6.4, y, y + 1.45, 0.5, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    ventana('izq', 7.3, 8.6, y, y + 1.45, 0.5, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    ventana('der', 3.0, 4.3, y, y + 1.45, X1, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    ventana('der', 5.9, 6.4, y + 0.4, y + 1.25, X1, {vidrio: VID, marco: BLANCO});
    ventana('der', 7.9, 9.2, y, y + 1.45, X1, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  }
  for (const z of [3.9, 7.4]) {
    ventana('izq', z, z + 1.2, 10.4, 11.85, X0, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    ventana('der', z, z + 1.2, 10.4, 11.85, X1, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  }
}
