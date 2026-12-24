export const medidas = { ancho: 13.1, fondo: 16, alto: 32.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd6d4ce, CONC = 0xa8a49b, CONC2 = 0x8b8880, LAD = 0xb0694a;
  const OSC = 0x2b3032, NARANJA = 0xb8643a, MET = 0x55595b, NEGRO = 0x26282a;
  const Y0 = 5.4, H = 3.1, N = 8, YT = Y0 + N * H;

  // ---------- Recessed ground floor and columns ----------
  caja(0.05, 10, 0, Y0, 2.5, 15.6, 'ladrillo', 0xb98a70);
  for (const x of [0.3, 4.2, 8.4, 11.4]) caja(x, x + 0.55, 0, Y0, 0.6, 1.15, 'concreto', CONC);
  for (const z of [5, 9.5, 14.6]) caja(11.4, 11.95, 0, Y0, z, z + 0.55, 'concreto', CONC);
  ventana('frente', 0.8, 3.6, 3.2, 4.6, 2.5, {vidrio: OSC, marco: NEGRO, nx: 4});
  ventana('frente', 6.6, 9.4, 0.3, 4.6, 2.5, {vidrio: OSC, marco: NEGRO, nx: 3, ny: 2});
  // round brick window
  pano('frente', 4.85, 5.55, 4.05, 4.75, 2.48, 'vidrio', OSC);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6, cx = 5.2, cy = 4.4, r = 0.36, R = 0.62;
    cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), 2.46], [cx + R * Math.cos(a), cy + R * Math.sin(a), 2.46],
         [cx + R * Math.cos(b), cy + R * Math.sin(b), 2.46], [cx + r * Math.cos(b), cy + r * Math.sin(b), 2.46], 'liso', 0xb87860);
  }

  // ---------- Main body, set back behind the openings ----------
  caja(0.05, 11.4, Y0, YT, 1.0, 15.6, 'ladrillo', LAD);

  const pilares = [[3.2, 4.4], [5.7, 6.7], [8.0, 9.0], [10.3, 11.3], [12.6, 13.6], [14.8, 15.6]];
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * H, s = y + 0.35, t = y + H;
    // projecting slab with a concrete upstand on the terrace side
    caja(0, 13, y, s, 0, 16, 'concreto', CONC);
    caja(12.88, 13, s, s + 0.22, 0, 16, 'concreto', 0xb5b1a8);
    caja(12.2, 12.88, s, s + 0.22, 0, 0.12, 'concreto', 0xb5b1a8);

    // white front wall: spandrel, lintel, piers
    caja(0, 12.2, s, y + 0.8, 0, 0.3, 'liso', BLANCO);
    pano('frente', 0, 12.2, y, s, -0.01, 'liso', BLANCO);
    caja(0, 12.2, t - 0.45, t, 0.01, 0.3, 'liso', BLANCO);
    caja(0, 0.8, y + 0.8, t - 0.45, 0, 1.0, 'liso', BLANCO);
    caja(8.1, 9.4, y + 0.8, t - 0.45, 0, 0.3, 'liso', BLANCO);
    caja(11.85, 12.2, y + 0.8, t - 0.45, 0, 0.3, 'liso', BLANCO);
    const partida = k < 2;
    if (partida) caja(3.4, 3.75, y + 0.8, t - 0.45, 0, 0.3, 'liso', BLANCO);

    // dark glazing at the back of the recesses
    if (partida) {
      ventana('frente', 0.85, 3.45, s, t - 0.1, 1.0, {vidrio: k === 0 ? 0x8fa9b8 : OSC, marco: MET, nx: 2});
      ventana('frente', 3.7, 8.2, s, t - 0.1, 1.0, {vidrio: OSC, marco: MET, nx: 3});
    } else {
      ventana('frente', 0.85, 8.2, s, t - 0.1, 1.0, {vidrio: OSC, marco: MET, nx: 5});
    }
    ventana('frente', 9.3, 11.35, s, t - 0.1, 1.0, {vidrio: OSC, marco: MET, nx: 2});

    // orange site barriers in the openings
    if (partida) {
      baranda('frente', 0.8, 3.4, y + 0.8, 0.15, {alto: 0.55, color: NARANJA, cada: 0.35});
      baranda('frente', 3.75, 8.1, y + 0.8, 0.15, {alto: 0.55, color: NARANJA, cada: 0.35});
    } else {
      baranda('frente', 0.8, 8.1, y + 0.8, 0.15, {alto: 0.55, color: NARANJA, cada: 0.35});
    }
    baranda('frente', 9.4, 11.85, y + 0.8, 0.15, {alto: 0.55, color: NARANJA, cada: 0.35});

    // right side: brick piers, glazing between them, open terrace edge
    for (let i = 0; i < pilares.length; i++) {
      const q = pilares[i];
      caja(11.4, 12.2, s, t, q[0], q[1], 'ladrillo', i % 2 ? 0xa9654a : 0xb97355);
      caja(11.4, 12.24, s, t, q[0] - 0.22, q[0], 'concreto', CONC);
      if (i < pilares.length - 1)
        ventana('der', q[1], pilares[i + 1][0] - 0.22, s, t - 0.1, 11.4, {vidrio: OSC, marco: MET});
    }
    ventana('der', 1.1, 2.95, s, t - 0.1, 11.4, {vidrio: OSC, marco: MET, nx: 2});
    baranda('der', 0.1, 15.9, s + 0.22, 12.94, {alto: 0.75, color: NARANJA, cada: 0.45});
    for (const z of [0.15, 5.2, 10.4, 15.75])
      caja(12.7, 12.76, s, t, z, z + 0.06, 'metal', 0xa3a59f);

    // back
    rejilla(0.6, 11, y + 1.1, t - 0.4, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 15.6, {vidrio: OSC, marco: MET, nx: 2});
    }, {margenX: 0.4, margenY: 0});
    // left side: nearly blank party wall
    pano('izq', 1.0, 15.6, s, t, 0.03, 'liso', 0xc6c2b9);
    ventana('izq', 6.2, 7.2, y + 1.3, y + 2.4, 0.03, {vidrio: OSC, marco: MET});
    ventana('izq', 10.2, 11.2, y + 1.3, y + 2.4, 0.03, {vidrio: OSC, marco: MET});
  }

  // ---------- Roof ----------
  caja(0, 13, YT, YT + 0.35, 0, 16, 'concreto', CONC);
  techo(0.2, 12.8, 0.2, 15.8, YT + 0.36, 'concreto', CONC2);
  const R = YT + 0.35;
  caja(0, 13, R, R + 0.55, 0, 0.18, 'liso', BLANCO);
  caja(0, 13, R, R + 0.55, 15.82, 16, 'concreto', CONC);
  caja(0, 0.18, R, R + 0.55, 0.18, 15.82, 'concreto', CONC);
  caja(12.82, 13, R, R + 0.55, 0.18, 15.82, 'concreto', CONC);
  baranda('der', 0.1, 15.9, R + 0.55, 12.91, {alto: 0.6, color: NARANJA, cada: 0.8});
  baranda('frente', 0.1, 12.9, R + 0.55, 0.09, {alto: 0.6, color: NARANJA, cada: 0.8});
  caja(3.6, 8.2, R, 32.6, 7.2, 12.2, 'ladrillo', LAD);
  caja(3.4, 8.4, 32.6, 32.8, 7, 12.4, 'concreto', CONC);
  ventana('frente', 5.2, 6.2, R, 32.4, 7.2, {vidrio: OSC, marco: MET});
  for (const x of [1.2, 11.4]) for (const z of [2.5, 8, 13.8])
    caja(x, x + 0.4, R, R + 1.0, z, z + 0.4, 'concreto', CONC);

  // ---------- Site hoarding ----------
  caja(0, 13, 0, 2.6, -0.12, 0, 'liso', 0xdcdcd8);
  caja(0, 13, 2.6, 3.7, -0.08, 0, 'liso', 0xbdb3a4);
  caja(12.88, 13, 0, 2.6, 0, 16, 'liso', 0xdcdcd8);
  caja(12.9, 12.98, 2.6, 3.7, 0, 16, 'liso', 0xbdb3a4);
  caja(0, 13, 0, 0.12, -0.15, -0.12, 'concreto', CONC2);

  const cielo = [0x5d7f9e, 0x7fb0cf, 0x4f86bd, 0x74b3c4, 0x8794a3];
  const tierra = [0x5b5a34, 0xb9ad84, 0xb08a35, 0x3f8f96, 0x5e4638];
  const cuadro = (cara, a, w, p, d, i) => {
    pano(cara, a - 0.1, a + w + 0.1, 0.6, 2.25, p + d, 'liso', 0xf0f0ec);
    pano(cara, a, a + w, 1.25, 2.15, p + 2 * d, 'liso', cielo[i]);
    pano(cara, a, a + w, 0.7, 1.25, p + 2 * d, 'liso', tierra[i]);
    const x0 = a + w * 0.15, x1 = a + w * 0.6, x2 = a + w * 0.95, q = p + 3 * d;
    if (cara === 'frente')
      cuad([x0, 1.25, q], [x1, 1.65, q], [x2, 1.4, q], [x2, 1.25, q], 'liso', tierra[i]);
    else
      cuad([q, 1.25, x0], [q, 1.65, x1], [q, 1.4, x2], [q, 1.25, x2], 'liso', tierra[i]);
  };
  for (let i = 0; i < 4; i++) cuadro('frente', 0.6 + i * 3.2, 2.0, -0.12, -0.01, i);
  for (let i = 0; i < 5; i++) cuadro('der', 0.8 + i * 3.05, 1.8, 13, 0.01, (i + 2) % 5);
  // graffiti between the pictures
  aviso('frente', 2.75, 3.65, 1.35, 1.8, -0.135, 'SKDR', {fondo: 0xdcdcd8, tinta: 0x4f86b0});
  aviso('frente', 5.95, 6.85, 1.2, 1.75, -0.135, 'BESOR', {fondo: 0xdcdcd8, tinta: 0x26282a});

  // corrugated canopy over the sidewalk
  inclinado(0, 13, 3.45, -1.42, 3.75, 0, 'metal', 0x6d7072);
  caja(0, 13, 3.36, 3.46, -1.45, -1.38, 'metal', NEGRO);
  for (let i = 0; i <= 26; i++) {
    const x = 0.03 + i * 0.496;
    cuad([x, 3.47, -1.42], [x + 0.06, 3.47, -1.42], [x + 0.06, 3.77, 0], [x, 3.77, 0], 'metal', 0x4b4e50);
  }
  for (let i = 0; i < 5; i++) {
    const x = 0.05 + i * 3.2;
    caja(x, x + 0.08, 2.5, 3.7, -0.16, -0.08, 'metal', NEGRO);
    cuad([x, 2.6, -0.14], [x + 0.08, 2.6, -0.14], [x + 0.08, 3.42, -1.4], [x, 3.42, -1.4], 'metal', NEGRO);
    cuad([x + 0.04, 2.6, -0.14], [x + 0.04, 2.7, -0.14], [x + 0.04, 3.46, -1.4], [x + 0.04, 3.36, -1.4], 'metal', NEGRO);
  }
  // dark frame along the right side
  caja(12.86, 13.04, 3.62, 3.74, 0, 16, 'metal', NEGRO);
  for (let i = 0; i < 6; i++) caja(12.98, 13.04, 2.6, 3.7, 0.1 + i * 3.1, 0.18 + i * 3.1, 'metal', NEGRO);

  // ---------- Sales billboard on the right side ----------
  caja(12.92, 13.06, 3.7, 6.7, 0.3, 9.7, 'metal', 0x202326);
  aviso('der', 0.4, 5.9, 5.95, 6.6, 13.075, '317 367 1557', {fondo: 0x202326, tinta: 0xffffff});
  aviso('der', 0.4, 5.9, 5.4, 5.95, 13.075, 'WWW.86ONCE.COM', {fondo: 0x202326, tinta: 0xe0483c});
  aviso('der', 0.4, 5.9, 4.85, 5.4, 13.075, 'Apartamentos desde 59m²', {fondo: 0x202326, tinta: 0xffffff});
  aviso('der', 0.4, 7.0, 4.3, 4.85, 13.075, 'Muchas experiencias a pocos pasos', {fondo: 0xc93a36, tinta: 0xffffff});
  pano('der', 0.4, 9.6, 3.8, 4.3, 13.075, 'liso', 0xeeeeea);
  aviso('der', 5.9, 7.0, 4.95, 5.5, 13.075, '8Once', {fondo: 0x202326, tinta: 0xe0483c});
  pano('der', 6.0, 6.9, 5.6, 6.5, 13.075, 'liso', 0xf2f2f2);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++)
    if ((i * 3 + j * 5 + i * j) % 3 !== 1)
      pano('der', 6.08 + i * 0.19, 6.23 + i * 0.19, 5.68 + j * 0.19, 5.83 + j * 0.19, 13.085, 'liso', 0x1a1a1a);
  // rendering of the finished tower
  pano('der', 7.0, 9.6, 4.3, 6.6, 13.075, 'liso', 0x7fa6c4);
  pano('der', 7.6, 9.0, 4.3, 6.3, 13.082, 'liso', 0xe4e2dc);
  for (let i = 0; i < 7; i++) pano('der', 7.7, 8.9, 4.45 + i * 0.26, 4.57 + i * 0.26, 13.09, 'liso', 0x5d6a72);
}
