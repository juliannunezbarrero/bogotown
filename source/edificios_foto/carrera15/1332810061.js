export const medidas = { ancho: 13.3, fondo: 32.0, alto: 33.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.3, ZB = 27.0;
  const LAD = 0xb9a992, LAD2 = 0xab9c86, CON = 0xaaa396, CON2 = 0x979083;
  const OSC = 0x2b2725, MARCO = 0x20252b, MALLA = 0x3f7590;
  const PL = 0.45;                       // recessed window wall
  const pisos = [5.0, 8.4, 11.8, 15.2, 18.6]; // glazed storeys
  const altos = [22.0, 26.0];            // open, unglazed storeys
  const TOP = 30.0;
  const vanos = [[0.35, 1.6], [2.7, 5.1], [5.75, 8.15], [10.15, 12.7]];

  // ---------- Massing ----------
  caja(0.05, W - 0.05, 0, 22, PL, ZB - 0.05, 'ladrillo', LAD);
  caja(0.05, W - 0.05, 22, TOP, 1.8, ZB - 0.05, 'ladrillo', LAD);
  // rear core
  caja(3.85, 8.35, 0, 25.6, ZB - 0.1, 31.85, 'ladrillo', LAD2);
  caja(3.85, 8.35, 25.6, 25.9, ZB - 0.1, 31.9, 'concreto', CON);

  // slab lines showing on the sides and back
  for (const y of [5.0, 8.4, 11.8, 15.2, 18.6, 22.0, 26.0]) {
    caja(0, W, y - 0.3, y, PL, ZB, 'concreto', CON);
  }

  // ---------- Main facade: projecting bands ----------
  for (const y of pisos.concat([22.0])) {
    caja(0, W, y - 0.22, y + 0.1, -0.14, 0.5, 'concreto', CON);
    caja(0, W, y - 0.45, y - 0.22, 0, 0.5, 'concreto', CON2);
  }

  // ---------- Five glazed storeys ----------
  pisos.forEach((y, k) => {
    const y0 = y + 0.1, y1 = y + 2.95;
    // piers and thin fins
    caja(0, 0.22, y0, y1, 0, 0.5, 'ladrillo', LAD);
    caja(1.75, 2.2, y0, y1, 0, 0.5, 'concreto', CON);
    caja(5.3, 5.55, y0, y1, 0, 0.5, 'concreto', CON);
    caja(8.95, 9.35, y0, y1, 0, 0.5, 'concreto', CON);
    caja(12.98, W, y0, y1, 0, 0.5, 'concreto', CON);
    // recessed lintel
    caja(0.22, 12.98, y + 2.75, y1, 0.2, 0.5, 'concreto', CON2);
    const vid = [0x2f5f98, 0x3f7196, 0x5f8ca8, 0x5a8bab, 0x4f86a8][k];
    vanos.forEach(v => {
      ventana('frente', v[0], v[1], y + 0.16, y + 2.65, PL,
        { vidrio: vid, marco: MARCO, grosor: 0.08, saliente: 0.07, nx: 2, ny: 1 });
    });
  });

  // ---------- Two top storeys with deep open bays ----------
  const huecos = [[0.4, 1.6], [2.75, 4.95], [5.9, 8.1], [10.2, 12.55]];
  altos.forEach((y, k) => {
    const y0 = y + 0.1;
    const techoP = k === 0 ? 26.0 - 0.3 : TOP;
    const dintel = techoP - 0.4;
    let a = 0;
    huecos.forEach(h => {
      caja(a, h[0], y0 - 0.1, techoP, 0, 1.85, 'ladrillo', LAD);
      caja(h[0], h[1], dintel, techoP, 0, 1.85, 'ladrillo', LAD);
      pano('frente', h[0], h[1], y0 - 0.1, dintel, 1.78, 'liso', OSC);
      caja(h[0], h[1], y - 0.1, y + 0.03, 0, 1.85, 'concreto', CON2);
      a = h[1];
    });
    caja(a, W, y0 - 0.1, techoP, 0, 1.85, 'ladrillo', LAD);
  });
  caja(0, W, 25.7, 26.05, -0.14, 1.85, 'concreto', CON);

  // ---------- Cornice, parapet and roof ----------
  caja(0, W, TOP, TOP + 0.3, -0.16, ZB, 'concreto', CON);
  techo(0.2, W - 0.2, 0.2, ZB - 0.2, TOP + 0.31, 'concreto', 0x8d8a84);
  caja(0, W, TOP + 0.3, TOP + 0.75, 0, 0.2, 'concreto', CON);
  caja(0, W, TOP + 0.3, TOP + 0.75, ZB - 0.2, ZB, 'concreto', CON);
  caja(0, 0.2, TOP + 0.3, TOP + 0.75, 0.2, ZB - 0.2, 'concreto', CON);
  caja(W - 0.2, W, TOP + 0.3, TOP + 0.75, 0.2, ZB - 0.2, 'concreto', CON);
  // stair / lift housing
  caja(4.2, 8.6, TOP + 0.3, 33.0, 17.5, 23.5, 'ladrillo', LAD2);
  caja(4.1, 8.7, 33.0, 33.2, 17.4, 23.6, 'concreto', CON);
  pano('frente', 5.0, 5.95, TOP + 0.31, TOP + 2.4, 17.48, 'metal', 0x55585a);
  caja(9.8, 11.6, TOP + 0.3, TOP + 1.4, 19, 21, 'metal', 0x8b8f91);

  // ---------- Ground floor behind the hoarding ----------
  for (const p of [[0, 0.3], [1.75, 2.2], [5.25, 5.6], [8.95, 9.35], [12.95, W]]) {
    caja(p[0], p[1], 0, 4.56, 0, 0.5, 'concreto', CON);
  }
  for (const v of [[2.4, 5.1], [5.8, 8.75], [9.55, 12.75]]) {
    ventana('frente', v[0], v[1], 0.15, 3.9, PL,
      { vidrio: 0x34444d, marco: MARCO, nx: 2, ny: 1 });
  }
  pano('frente', 0.45, 1.6, 0, 3.0, PL - 0.02, 'metal', 0x3d4245);

  // ---------- Site hoarding with posters ----------
  const ZH = -1.2;
  caja(0, W, 0, 0.28, ZH - 0.03, ZH + 0.12, 'concreto', 0x6d675d);
  caja(0, W, 0.28, 3.0, ZH, ZH + 0.08, 'metal', 0x48676a);
  caja(0, 0.06, 0, 3.0, ZH + 0.08, 0.05, 'metal', 0x48676a);
  caja(W - 0.06, W, 0, 3.0, ZH + 0.08, 0.05, 'metal', 0x48676a);
  // graffiti on the bare panel at the left
  aviso('frente', 0.12, 0.92, 1.05, 2.0, ZH - 0.015, 'DUK', { fondo: 0xb5473c, tinta: 0xe8e6dc });
  // poster grid, 3 rows
  const nCol = 18;
  rejilla(1.05, 13.25, 0.35, 2.94, nCol, 3, (a0, a1, y0, y1, i, j) => {
    if (i === 8) {
      aviso('frente', a0, a1, y0, y1, ZH - 0.015, '3214064588', { fondo: 0xb8683f, tinta: 0x2c1c1c });
    } else {
      const f = (i + j) % 2 ? 0x74465a : 0x6a4054;
      aviso('frente', a0, a1, y0, y1, ZH - 0.015, 'Cris MJ', { fondo: f, tinta: 0xeadfe2 });
    }
  }, { margenX: 0.012, margenY: 0.015 });

  // ---------- Blue construction netting draped up to the first band ----------
  const postes = [0.05, 2.3, 6.4, 10.0, 13.25];
  postes.forEach(x => {
    caja(x - 0.04, x + 0.04, 0, 5.1, ZH + 0.08, ZH + 0.16, 'metal', 0x2c3a42);
    caja(x - 0.03, x + 0.03, 4.8, 4.86, ZH + 0.1, 0, 'metal', 0x2c3a42);
  });
  for (let i = 0; i < postes.length - 1; i++) {
    const a = postes[i], b = postes[i + 1], n = 4;
    for (let s = 0; s < n; s++) {
      const t0 = s / n, t1 = (s + 1) / n;
      const x0 = a + (b - a) * t0, x1 = a + (b - a) * t1;
      const h0 = 4.95 - 2.0 * t0 * (1 - t0), h1 = 4.95 - 2.0 * t1 * (1 - t1);
      cuad([x0, 2.95, ZH + 0.06], [x1, 2.95, ZH + 0.06],
           [x1, h1, ZH + 0.14], [x0, h0, ZH + 0.14],
           'liso', s % 2 ? MALLA : 0x477f99);
    }
  }

  // ---------- Back facade ----------
  pisos.concat(altos).forEach(y => {
    const h = y >= 22 ? 2.9 : 2.4;
    for (const v of [[0.6, 3.2], [9.0, 10.7], [11.1, 12.8]]) {
      ventana('fondo', v[0], v[1], y + 0.35, y + h, ZB - 0.05,
        { vidrio: 0x4d7690, marco: MARCO, nx: 2, ny: 1 });
    }
    if (y < 22) {
      ventana('fondo', 5.3, 6.9, y + 0.9, y + 2.3, 31.85,
        { vidrio: 0x4d7690, marco: MARCO, nx: 2, ny: 1 });
    }
  });
  pano('fondo', 9.4, 10.5, 0, 2.3, ZB - 0.03, 'metal', 0x4a4d4f);
}
