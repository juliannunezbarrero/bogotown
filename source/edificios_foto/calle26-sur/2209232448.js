export const medidas = { ancho: 29.4, fondo: 25.9, alto: 46.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa3a5a6, CLARO = 0xb9bbbc, BEIGE = 0xa39e98, TAUPE = 0x80776d;
  const JUNTA = 0x8b8d8e, OXIDO = 0x63382b, HUECO = 0x24130f, OSC = 0x3a3b3d;
  const VID = 0x9fb2c0, VIDOSC = 0x33424c, MARCO = 0x4a4c4e;
  const Y1 = 4, Y2 = 12.6, YT = 40.2, YR = 44, H = 3.1;

  // ---------- Ground floor, set back under the podium ----------
  caja(1.5, 27.2, 0, Y1, 1.6, 25.1, 'liso', 0x55534f);
  for (const x of [0.4, 6.4, 13.2, 20.2, 27.3]) {
    caja(x, x + 0.6, 0, Y1, 0.9, 1.6, 'concreto', 0x8a8a88);
  }
  for (const z of [7.5, 13.5, 19.5, 24.4]) {
    caja(27.2, 27.9, 0, Y1, z, z + 0.6, 'concreto', 0x8a8a88);
  }
  // hotel lobby
  ventana('frente', 1.7, 6.2, 0.1, 3.3, 1.6, {vidrio: VIDOSC, marco: MARCO, nx: 4, ny: 1});
  ventana('frente', 7.2, 9.6, 0.1, 3.3, 1.6, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 9.8, 13.0, 0.1, 3.3, 1.6, {vidrio: VIDOSC, marco: MARCO, nx: 3, ny: 1});
  caja(7.0, 9.8, 3.3, 3.55, 0.85, 1.6, 'metal', OSC);
  // convenience store with red fascia and blue tiled piers
  caja(13.8, 20.2, 3.0, Y1, 1.35, 1.6, 'liso', 0xb3202a);
  pano('frente', 13.8, 20.2, 3.0, 3.12, 1.32, 'liso', 0xe6b52c);
  aviso('frente', 15.2, 18.6, 3.16, 3.92, 1.3, 'OXXO', {fondo: 0xc01f2b, tinta: 0xffffff});
  caja(13.8, 14.6, 0, 3.0, 1.45, 1.6, 'liso', 0x3f6fa5);
  caja(19.4, 20.2, 0, 3.0, 1.45, 1.6, 'liso', 0x3f6fa5);
  ventana('frente', 14.7, 16.9, 0.1, 2.9, 1.6, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 17.0, 19.3, 0.1, 2.9, 1.6, {vidrio: VID, marco: MARCO, nx: 2});
  // right-hand shop and glazed right side
  ventana('frente', 20.9, 24.0, 0.1, 3.2, 1.6, {vidrio: VIDOSC, marco: MARCO, nx: 3});
  ventana('frente', 24.1, 27.1, 0.1, 3.2, 1.6, {vidrio: VIDOSC, marco: MARCO, nx: 3});
  pano('frente', 20.9, 27.1, 3.3, 3.9, 1.57, 'liso', 0x9b2229);
  for (const [a, b] of [[1.8, 7.4], [8.2, 13.4], [14.2, 19.4]]) {
    ventana('der', a, b, 0.1, 3.3, 27.2, {vidrio: VIDOSC, marco: MARCO, nx: 5});
  }
  // service doors at the back
  pano('fondo', 4, 7.5, 0, 3, 25.13, 'metal', 0x6d6f70);
  pano('fondo', 14, 15.2, 0, 2.3, 25.13, 'metal', 0x6d6f70);

  // ---------- Perforated weathering-steel podium ----------
  caja(0.15, 7.3, Y1, Y2, 0.1, 15.7, 'metal', OXIDO);
  caja(7.3, 8.6, Y1, Y2, 0.8, 15.7, 'metal', OXIDO);
  caja(8.6, 28.05, Y1, Y2, 0.15, 15.7, 'metal', OXIDO);
  caja(1.4, 20.8, Y1, Y2, 15.7, 25.7, 'metal', OXIDO);
  caja(20.8, 22.2, Y1, Y2, 15.7, 25.1, 'metal', OXIDO);
  caja(22.2, 28.05, Y1, Y2, 15.7, 25.7, 'metal', OXIDO);
  const sof = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);
  sof(0.15, 7.3, 0.1, 15.7, Y1, 0x4c4744);
  sof(7.3, 8.6, 0.8, 15.7, Y1, 0x4c4744);
  sof(8.6, 28.05, 0.15, 15.7, Y1, 0x4c4744);
  sof(1.4, 20.8, 15.7, 25.7, Y1, 0x4c4744);
  sof(22.2, 28.05, 15.7, 25.7, Y1, 0x4c4744);

  // irregular horizontal slots and panel joints
  const calado = (cara, a0, a1, p, semilla) => {
    const nx = Math.max(1, Math.round((a1 - a0) / 0.9));
    rejilla(a0, a1, Y1 + 0.2, Y2 - 0.2, nx, 19, (u0, u1, v0, v1, i, j) => {
      const h = (i * 37 + j * 91 + i * j * 13 + semilla) % 17;
      if (h > 7) return;
      const w = 0.25 + (h % 4) * 0.13;
      const s = u0 + 0.05 + (h % 3) * 0.07;
      const v = v0 + 0.08 + (h % 2) * 0.12;
      pano(cara, s, s + w, v, v + 0.1, p, 'liso', HUECO);
    }, {margenX: 0, margenY: 0});
    const n = Math.max(1, Math.round((a1 - a0) / 3.2));
    for (let i = 1; i < n; i++) {
      const u = a0 + (a1 - a0) * i / n;
      pano(cara, u - 0.02, u + 0.02, Y1, Y2, p, 'liso', 0x42241c);
    }
    for (let k = 1; k < 3; k++) {
      const y = Y1 + (Y2 - Y1) * k / 3;
      pano(cara, a0, a1, y - 0.02, y + 0.02, p, 'liso', 0x42241c);
    }
  };
  calado('frente', 0.15, 7.3, 0.08, 3);
  calado('frente', 8.6, 28.05, 0.13, 7);
  calado('der', 0.15, 25.7, 28.07, 5);
  calado('izq', 0.1, 15.7, 0.13, 11);

  // ---------- Tower volumes ----------
  caja(0.15, 7.3, Y2, YR, 0.1, 15.7, 'liso', BEIGE);
  caja(7.3, 28.0, Y2, YT, 0.8, 15.7, 'liso', GRIS);
  caja(7.3, 28.0, YT, YR, 3.8, 15.7, 'liso', 0x77736e);
  caja(1.4, 20.8, Y2, YR, 15.7, 25.7, 'liso', GRIS);
  caja(20.8, 22.2, Y2, 41.5, 15.7, 25.1, 'liso', GRIS);
  caja(22.2, 29.2, 11.8, 41.5, 10.3, 25.7, 'liso', CLARO);
  sof(28.05, 29.2, 10.3, 25.7, 11.8, 0x77797a);

  // projecting frame: right fin, bottom lip, roof slab
  caja(27.9, 28.5, Y2, YR, 0.05, 1.1, 'liso', CLARO);
  caja(8.6, 28.5, 43.3, 44.3, 0.05, 1.1, 'liso', CLARO);
  caja(8.6, 28.0, 43.3, 44.3, 1.1, 3.9, 'liso', CLARO);
  caja(7.3, 8.6, 43.3, 44.3, 0.85, 3.9, 'liso', CLARO);
  sof(8.6, 28.0, 0.05, 3.8, 43.29, 0x4a4541);
  sof(28.0, 28.5, 0.05, 1.1, Y2, 0x77797a);

  // recessed terrace with taupe band, glass balustrade and glazed back wall
  caja(8.6, 27.9, 38.3, YT, 0.3, 0.85, 'liso', TAUPE);
  sof(8.6, 27.9, 0.3, 0.85, 38.3, 0x4a4541);
  techo(7.3, 28.0, 0.8, 3.8, YT + 0.02, 'liso', 0x6f6a64);
  baranda('frente', 8.6, 27.9, YT, 0.42, {alto: 1.05, color: 0x8d9193, vidrio: 0xa9bfc4});
  baranda('der', 1.1, 3.8, YT, 27.9, {alto: 1.05, color: 0x8d9193, vidrio: 0xa9bfc4});
  for (let i = 0; i < 5; i++) {
    const a = 8.2 + i * 3.9;
    ventana('frente', a, a + 3.5, YT + 0.15, 42.9, 3.8, {vidrio: VIDOSC, marco: MARCO, nx: 3});
  }
  for (const x of [14.6, 21.2]) caja(x, x + 0.4, YT, 43.3, 2.4, 2.8, 'liso', 0x6c665f);

  // ---------- Storey joints ----------
  for (let k = 0; k <= 8; k++) {
    const y = Y2 + 0.65 + k * H;
    if (y < 38.2) {
      pano('frente', 7.3, 27.9, y - 0.02, y + 0.02, 0.78, 'liso', JUNTA);
    }
    pano('frente', 0.15, 7.3, y - 0.02, y + 0.02, 0.08, 'liso', 0x8c8781);
    pano('izq', 0.1, 15.7, y - 0.02, y + 0.02, 0.13, 'liso', 0x8c8781);
    pano('der', 1.1, 10.3, y - 0.02, y + 0.02, 28.02, 'liso', JUNTA);
    pano('der', 10.3, 25.7, y - 0.02, y + 0.02, 29.22, 'liso', JUNTA);
    pano('fondo', 1.4, 20.8, y - 0.02, y + 0.02, 25.72, 'liso', JUNTA);
  }
  for (const x of [1.9, 3.7]) {
    pano('frente', x - 0.02, x + 0.02, Y2, 38.2, 0.08, 'liso', 0x8c8781);
  }
  for (const z of [4.2, 7.3]) pano('der', z - 0.02, z + 0.02, Y2, YR, 28.02, 'liso', JUNTA);
  for (const z of [14.1, 18, 21.9]) pano('der', z - 0.02, z + 0.02, 11.8, 41.5, 29.22, 'liso', JUNTA);

  // ---------- Windows: 8 hotel storeys, staggered on alternate floors ----------
  // off = outward direction of the face along its axis
  const hueco = (cara, c, yc, p, off, ancho, alto) => {
    const a0 = c - ancho / 2, a1 = c + ancho / 2;
    pano(cara, a0, a1, yc - alto / 2 - 0.35, yc + alto / 2 + 0.45, p + off * 0.03, 'liso', TAUPE);
    ventana(cara, a0, a1, yc - alto / 2, yc + alto / 2, p + off * 0.035,
      {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05});
  };
  for (let k = 0; k < 8; k++) {
    const yc = 14.9 + k * H;
    const par = k % 2 === 0;
    // main facade: five bays, 4 m rhythm
    for (let i = 0; i < 5; i++) {
      hueco('frente', (par ? 26.7 : 25.4) - i * 4, yc, 0.8, -1, 1.3, 1.75);
    }
    // left section: one column of narrow windows
    pano('frente', 5.0, 6.7, yc - 1.3, yc + 1.35, 0.07, 'liso', 0x8a8178);
    ventana('frente', par ? 5.1 : 5.6, par ? 6.1 : 6.6, yc - 0.95, yc + 0.95, 0.07,
      {vidrio: VIDOSC, marco: MARCO, grosor: 0.06, saliente: 0.05});
    // left side: one window per floor, alternating
    hueco('izq', par ? 11.2 : 4.4, yc, 0.15, -1, 1.4, 1.75);
    hueco('izq', par ? 22.6 : 19.2, yc, 1.4, -1, 1.3, 1.75);
    // rear
    for (let i = 0; i < 4; i++) {
      hueco('fondo', (par ? 4.2 : 5.5) + i * 4, yc, 25.7, 1, 1.3, 1.75);
    }
    hueco('fondo', par ? 24.8 : 26.4, yc, 25.7, 1, 1.3, 1.75);
    // right side: rear volume, single narrow column
    hueco('der', 23.8, yc, 29.2, 1, 0.9, 1.75);
  }
  // vertical glazed slot between the two right-hand volumes
  pano('der', 9.3, 10.25, Y2 + 0.3, YT, 28.03, 'vidrio', VIDOSC);

  // ---------- Top floor of the left section and brand sign ----------
  ventana('frente', 0.7, 6.9, 38.8, 41.4, 0.1, {vidrio: VID, marco: MARCO, nx: 4, saliente: 0.05});
  aviso('frente', 0.9, 6.7, 42.0, 43.5, 0.05, 'Hampton by Hilton', {fondo: 0x9a958f, tinta: 0xb3262e});
  ventana('izq', 10.4, 15.2, 38.8, 42.2, 0.15, {vidrio: VID, marco: MARCO, nx: 3, ny: 2, saliente: 0.05});
  for (let i = 0; i < 4; i++) {
    ventana('fondo', 2.6 + i * 4.4, 6.0 + i * 4.4, 39.6, 42.2, 25.7, {vidrio: VID, marco: MARCO, nx: 3});
  }

  // ---------- Roof ----------
  techo(0.15, 7.3, 0.1, 15.7, YR + 0.02, 'concreto', 0x8c8c89);
  techo(7.3, 28.0, 3.9, 15.7, YR + 0.02, 'concreto', 0x8c8c89);
  techo(1.4, 20.8, 15.7, 25.7, YR + 0.02, 'concreto', 0x8c8c89);
  techo(22.2, 29.2, 15.7, 25.7, 41.52, 'concreto', 0x8c8c89);
  // parapets
  caja(0.15, 7.3, YR, 44.3, 0.1, 0.35, 'liso', BEIGE);
  caja(0.15, 0.4, YR, 44.3, 0.35, 15.7, 'liso', BEIGE);
  caja(0.4, 1.65, YR, 44.3, 15.45, 15.7, 'liso', BEIGE);
  caja(1.4, 1.65, YR, 44.3, 15.7, 25.7, 'liso', GRIS);
  caja(1.65, 20.8, YR, 44.3, 25.45, 25.7, 'liso', GRIS);
  caja(20.55, 20.8, YR, 44.3, 15.7, 25.45, 'liso', GRIS);
  caja(20.8, 28.0, YR, 44.3, 15.45, 15.7, 'liso', GRIS);
  caja(27.75, 28.0, YR, 44.3, 3.9, 15.45, 'liso', CLARO);
  caja(28.95, 29.2, 41.5, 41.9, 10.3, 25.7, 'liso', CLARO);
  caja(22.2, 28.95, 41.5, 41.9, 25.45, 25.7, 'liso', CLARO);
  // lift overrun and plant
  caja(9.5, 15.5, YR, 46.5, 12.5, 18.5, 'liso', 0x969899);
  pano('frente', 11.5, 12.5, YR + 0.05, 46.1, 12.47, 'metal', 0x606264);
  caja(17, 19.4, YR, 45.4, 10, 12, 'metal', 0x9da0a1);
  caja(20.4, 22.8, YR, 45.4, 10, 12, 'metal', 0x9da0a1);
  caja(4, 6.2, YR, 45.2, 19, 22, 'metal', 0x9da0a1);
  caja(24, 26.4, 41.5, 42.8, 18.5, 21, 'metal', 0x9da0a1);
}
