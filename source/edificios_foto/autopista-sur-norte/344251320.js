export const medidas = { ancho: 23, fondo: 32.3, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c5c45, LAD2 = 0x8a4e3b, LAD3 = 0xa8674e;
  const CON = 0xa3a096, TEJA = 0x1d1d20, MARCO = 0x25221f;
  const VID = 0x3a4348, CORT = 0xb4b9b8, PERS = 0xc3c7c5, GRIS = 0x6d6b67;
  const LED = 3.6, TOP = 7.0, ZB = 2.3;

  // ---------- main volumes ----------
  caja(5.1, 22.92, 0, TOP, ZB, 9, 'ladrillo', LAD);
  caja(3.25, 5.1, 0, 5.4, ZB, 9, 'ladrillo', LAD);
  caja(3.4, 19.15, 0, 6.4, 9, 19.1, 'ladrillo', LAD);
  caja(3.4, 22.92, 0, TOP, 19.1, 26.4, 'ladrillo', LAD);
  caja(0.08, 22.92, 0, TOP, 26.4, 30.95, 'ladrillo', LAD);

  // ---------- lower brick front and mansard roofs ----------
  const tramos = [[6.6, 7.4], [10.55, 11.6], [14.85, 18.6], [22.05, 22.6]];
  for (const [a, b] of tramos) {
    caja(a, b, 0, LED, 0.4, ZB, 'ladrillo', LAD);
    caja(a, b, 3.42, LED + 0.04, 0.26, 0.5, 'ladrillo', LAD2);
    caja(a, b, 3.05, 3.17, 0.32, 0.42, 'ladrillo', LAD2);
    inclinado(a, b, LED, 0.42, TOP + 0.06, ZB + 0.05, 'concreto', TEJA);
  }
  ventana('frente', 16.1, 17.5, 1.6, 2.85, 0.4, {vidrio: 0x6f6a5e, marco: MARCO, grosor: 0.09, nx: 2, ny: 1});

  // ---------- brick fins ----------
  const aletas = [[6.3, 6.6], [7.4, 7.75], [10.2, 10.55], [11.6, 12.0], [14.5, 14.85], [18.6, 19.0], [21.7, 22.05]];
  aletas.forEach(([a, b], i) => {
    const h = i === 0 ? 6.9 : 7.2;
    caja(a, b, 0, h, 0.1, ZB + 0.2, 'ladrillo', LAD3);
    techo(a, b, 0.1, ZB + 0.2, h + 0.01, 'concreto', 0x7d5b4c);
  });

  // ---------- window bays ----------
  const bahias = [[7.75, 10.2, 0], [12.0, 14.5, 1], [19.0, 21.7, 2]];
  for (const [a, b, t] of bahias) {
    caja(a, b, 0, 6.75, 0.5, ZB, 'concreto', CON);
    caja(a, b, 0, 0.7, 0.26, 0.5, 'concreto', CON);
    caja(a, b, 3.1, 3.7, 0.26, 0.5, 'concreto', CON);
    caja(a, b, 6.1, 6.75, 0.26, 0.5, 'concreto', CON);
    for (let k = 0; k < 2; k++) {
      const y0 = k ? 3.7 : 0.7, y1 = k ? 6.1 : 3.1;
      ventana('frente', a + 0.03, b - 0.03, y0, y1, 0.5, {vidrio: t === 2 ? PERS : VID, marco: MARCO, grosor: 0.08, nx: 2, ny: 1});
      if (t === 0) pano('frente', b - 0.75, b - 0.13, y0 + 0.1, y1 - 0.1, 0.46, 'vidrio', CORT);
      if (t === 1 && k === 1) {
        pano('frente', a + 0.13, a + 0.45, y0 + 0.1, y1 - 0.1, 0.46, 'vidrio', CORT);
        pano('frente', b - 1.0, b - 0.13, y0 + 0.1, y1 - 0.1, 0.46, 'vidrio', 0x949b9b);
      }
      if (t === 2) {
        for (let s = 1; s < 9; s++) {
          const y = y0 + s * 0.26;
          pano('frente', a + 0.12, b - 0.12, y, y + 0.025, 0.455, 'liso', 0x969b9a);
        }
      }
      baranda('frente', a, b, y0, 0.32, {alto: 0.8, color: 0x1c1c1c, cada: 0.14});
    }
    // corrugated sheet roof and its scalloped edge
    inclinado(a, b, 6.84, 0.14, 7.08, ZB + 0.15, 'metal', 0x6b6a60);
    caja(a, b, 6.73, 6.79, 0.2, 0.5, 'metal', 0x57564e);
    const n = Math.round((b - a) / 0.24), w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      caja(a + i * w, a + (i + 0.55) * w, 6.77, 6.87, 0.13, 0.6, 'metal', 0x67665c);
    }
  }
  aviso('frente', 12.25, 13.2, 2.35, 2.95, 0.41, 'SE ARRIENDA 315 344 1984', {fondo: 0xf0eeea, tinta: 0xb3262a});
  aviso('frente', 13.45, 14.4, 2.3, 2.98, 0.41, 'SE VENDE 3153441984', {fondo: 0xf0eeea, tinta: 0xc02a35});

  // ---------- left bay with glazed, vaulted top ----------
  const tx0 = 3.25, tx1 = 6.3, tz0 = 0.2, tz1 = 2.7;
  caja(tx0, tx1, 0, 4.4, tz0, ZB, 'ladrillo', LAD);
  caja(tx0, tx1, 4.3, 4.45, tz0 - 0.05, ZB, 'ladrillo', LAD2);
  caja(tx0 + 0.05, tx1, 4.4, 5.85, tz0 + 0.07, tz1, 'liso', 0x2b2926);
  ventana('frente', tx0 + 0.05, tx1, 4.45, 5.8, tz0 + 0.07, {vidrio: VID, marco: MARCO, grosor: 0.08, nx: 4, ny: 1});
  ventana('izq', tz0 + 0.12, tz1 - 0.05, 4.45, 5.8, tx0 + 0.05, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  aviso('frente', 4.5, 5.35, 4.95, 5.5, 0.17, 'SE VENDE 3153441984', {fondo: 0xe8ddd2, tinta: 0xb3262a});
  caja(tx0, tx1, 5.8, 5.88, tz0 - 0.05, tz1, 'metal', 0x3b3833);
  const N = 10;
  const arco = i => [tx0 + (tx1 - tx0) * i / N, 5.86 + 0.5 * Math.sin(Math.PI * i / N)];
  for (let i = 0; i < N; i++) {
    const p = arco(i), q = arco(i + 1);
    cuad([p[0], p[1], 0.15], [q[0], q[1], 0.15], [q[0], q[1], tz1], [p[0], p[1], tz1], 'metal', 0x5d584f);
    for (const z of [0.2, tz1 - 0.02])
      cuad([p[0], 5.84, z], [q[0], 5.84, z], [q[0], q[1], z], [p[0], p[1], z], 'liso', 0x37342f);
  }

  // ---------- double chimney ----------
  caja(5.1, 6.6, 0, 7.3, 2.25, 3.3, 'ladrillo', LAD);
  for (const x of [5.2, 5.95]) {
    caja(x, x + 0.52, 7.3, 7.82, 2.4, 3.05, 'ladrillo', LAD2);
    pano('frente', x + 0.13, x + 0.39, 7.42, 7.7, 2.38, 'liso', 0x17120f);
    pano('fondo', x + 0.13, x + 0.39, 7.42, 7.7, 3.07, 'liso', 0x17120f);
  }

  // ---------- right gable: vertical below, following the mansard above ----------
  caja(22.6, 22.92, 0, LED, 0.3, ZB, 'ladrillo', LAD);
  for (const x of [22.6, 22.92])
    cuad([x, LED - 0.05, 0.3], [x, LED + 0.05, 0.3], [x, 7.2, ZB], [x, LED - 0.05, ZB], 'ladrillo', LAD);
  inclinado(22.6, 22.92, LED + 0.03, 0.3, 7.2, ZB, 'ladrillo', LAD2);

  // ---------- roofs and parapets ----------
  techo(6.6, 22.6, 2.6, 8.8, TOP + 0.02, 'concreto', GRIS);
  techo(3.4, 5.1, 2.75, 8.8, 5.42, 'concreto', GRIS);
  techo(3.6, 18.95, 9.2, 18.9, 6.42, 'concreto', GRIS);
  techo(3.6, 22.7, 19.3, 26.6, TOP + 0.02, 'concreto', GRIS);
  techo(0.3, 22.7, 26.6, 30.75, TOP + 0.02, 'concreto', GRIS);
  caja(22.6, 22.92, TOP, 7.2, ZB, 9, 'ladrillo', LAD2);
  caja(5.1, 22.6, TOP, 7.2, 8.78, 9, 'ladrillo', LAD2);
  caja(3.4, 3.62, 6.4, 6.65, 9, 19.1, 'ladrillo', LAD2);
  caja(18.93, 19.15, 6.4, 6.65, 9, 19.1, 'ladrillo', LAD2);
  caja(3.4, 22.92, TOP, 7.2, 19.1, 19.32, 'ladrillo', LAD2);
  caja(22.7, 22.92, TOP, 7.2, 19.32, 30.95, 'ladrillo', LAD2);
  caja(3.4, 3.62, TOP, 7.2, 19.32, 26.4, 'ladrillo', LAD2);
  caja(0.08, 3.62, TOP, 7.2, 26.4, 26.62, 'ladrillo', LAD2);
  caja(0.08, 0.3, TOP, 7.2, 26.62, 30.95, 'ladrillo', LAD2);
  caja(0.3, 22.7, TOP, 7.2, 30.73, 30.95, 'ladrillo', LAD2);
  // skylights
  for (const x of [7, 12, 16]) {
    caja(x, x + 1.4, 6.4, 6.7, 12.5, 14.5, 'concreto', CON);
    techo(x + 0.1, x + 1.3, 12.6, 14.4, 6.72, 'vidrio', 0x59666b);
  }

  // ---------- right side: patio and rear volume ----------
  for (const z of [10, 13.2, 16.4]) {
    ventana('der', z, z + 1.8, 3.7, 5.8, 19.15, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    if (z !== 13.2) ventana('der', z, z + 1.8, 0.8, 2.9, 19.15, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
  ventana('der', 13.4, 14.5, 0.05, 2.4, 19.15, {vidrio: 0x3b2a20, marco: MARCO, grosor: 0.1});
  pano('der', 9.05, 19.05, 3.15, 3.35, 19.17, 'ladrillo', LAD2);
  ventana('frente', 20.6, 21.4, 3.6, 6.1, 19.1, {vidrio: 0x22282b, marco: MARCO, nx: 1, ny: 2});
  ventana('der', 27.2, 27.75, 2.6, 6.2, 22.92, {vidrio: 0x22282b, marco: MARCO, nx: 1, ny: 3});
  ventana('fondo', 20.2, 21.6, 3.8, 5.8, 9, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- left side ----------
  for (const z of [11, 15, 21]) {
    for (const y of [1.0, 4.0])
      ventana('izq', z, z + 1.5, y, y + 1.5, 3.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }

  // ---------- rear facade ----------
  pano('fondo', 0.1, 22.9, 3.15, 3.5, 30.97, 'concreto', CON);
  rejilla(1, 22, 0.6, 6.6, 6, 2, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0, a1, y0 + 0.2, y0 + 2.3, 30.95, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.7, margenY: 0.1});
}
