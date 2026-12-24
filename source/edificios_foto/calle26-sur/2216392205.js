export const medidas = { ancho: 10.1, fondo: 16.2, alto: 13.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, D = 16.0;
  const BRICK = 0x87503f, BAND = 0xb0a797, YEL = 0xc9a045, YELD = 0x9a7629;
  const WHITE = 0xe4e4df, DARK = 0x201d1c, BAR = 0x3a3432, GREY = 0x77777a, STEEL = 0xc9cccd;

  // ---------- main volumes ----------
  caja(0, W, 0, 2.55, 0.6, D, 'concreto', 0x4a4341);
  caja(0, W, 2.55, 10.5, 0, D, 'ladrillo', BRICK);
  caja(0, W, 10.5, 10.85, -0.4, D, 'concreto', GREY);
  techo(0, W, 0, D, 10.86, 'concreto', 0x8d8780);

  // ---------- ground floor: dark metal gates, recessed doorways ----------
  const gates = [[0.45, 4.85], [5.5, W]];
  for (const [g0, g1] of gates) {
    caja(g0, g1, 0, 2.55, 0.12, 0.6, 'metal', DARK);
    const n = Math.round((g1 - g0) / 0.17);
    const s = (g1 - g0) / n;
    for (let i = 0; i <= n; i++) {
      const x = Math.min(g1 - 0.03, g0 + i * s);
      caja(x, x + 0.03, 0.05, 2.5, 0.06, 0.12, 'metal', BAR);
    }
    for (const y of [0.05, 0.85, 1.65, 2.43]) {
      caja(g0, g1, y, y + 0.06, 0.04, 0.12, 'metal', BAR);
    }
    // ornamental zigzag between the bars
    for (let i = 0; i < n; i++) {
      const x = g0 + i * s;
      for (let j = 0; j < 3; j++) {
        const y = 0.11 + j * 0.8, up = (i + j) % 2;
        const ya = up ? y + 0.15 : y + 0.6, yb = up ? y + 0.6 : y + 0.15;
        cuad([x, ya, 0.07], [x + s, yb, 0.07], [x + s, yb + 0.04, 0.07], [x, ya + 0.04, 0.07], 'metal', 0x51443e);
      }
    }
    // heavier posts between gate leaves
    const m = Math.round((g1 - g0) / 1.5);
    for (let i = 0; i <= m; i++) {
      const x = Math.min(g1 - 0.08, g0 + i * (g1 - g0) / m);
      caja(x, x + 0.08, 0, 2.55, 0.02, 0.12, 'metal', 0x181616);
    }
  }
  // glazing glimpsed behind the gates
  pano('frente', 7.6, 8.15, 0.9, 2.2, 0.11, 'vidrio', 0x8b9190);
  pano('frente', 2.5, 3.0, 0.9, 2.2, 0.11, 'vidrio', 0x6d7474);
  // recessed doors
  pano('frente', 0.03, 0.43, 0.03, 2.35, 0.58, 'metal', 0x151313);
  caja(4.93, 5.42, 0.03, 2.3, 0.54, 0.6, 'metal', 0x171515);
  caja(5.32, 5.36, 1.0, 1.2, 0.5, 0.54, 'metal', 0x8a8478);
  // small white plate on the gate
  caja(6.15, 6.6, 1.65, 2.15, 0.01, 0.06, 'liso', 0xd9d9d4);
  pano('frente', 6.24, 6.51, 1.76, 2.04, 0.005, 'liso', 0x55595a);

  // ---------- floor bands ----------
  const bands = [2.55, 5.25, 7.95];
  for (const y of bands) {
    caja(0, W, y, y + 0.36, -0.07, 0, 'concreto', BAND);
  }
  // little lamps / vents under the first band
  caja(5.75, 6.05, 2.62, 2.78, -0.13, -0.07, 'liso', 0x5a5650);

  // ---------- upper storeys ----------
  const bayGlass = [[0x3d4a4b, 0x46607a], [0x737a78, 0xa9a48f], [0x565c62, 0x85817c]];
  const winGlass = [[0x5d7390, 0x8d979b, 0x66737d], [0xa39f8c, 0x59656c, 0xaaa690], [0x7f8789, 0x3a3432, 0x8c9190]];

  function wide(a0, a1, y0, y1, g) {
    const c = a0 + (a1 - a0) * 0.29;
    ventana('frente', a0, c, y0, y1 - 0.38, 0, {vidrio: g, marco: WHITE, grosor: 0.06});
    ventana('frente', a0, c, y1 - 0.38, y1, 0, {vidrio: g, marco: WHITE, grosor: 0.05});
    ventana('frente', c, a1, y0, y1, 0, {vidrio: g, marco: WHITE, grosor: 0.06});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.07, y0, -0.1, 0, 'concreto', 0xc4bdb0);
  }

  for (let f = 0; f < 3; f++) {
    const b = bands[f];
    const top = b + 2.68;

    // yellow projecting planter box running under the bay
    caja(0.05, 4.95, b - 0.04, b + 0.6, -0.62, 0, 'liso', YEL);
    caja(0, 5.0, b + 0.6, b + 0.68, -0.68, 0, 'liso', 0xd6b25c);
    caja(0.02, 4.98, b - 0.08, b - 0.04, -0.65, 0, 'liso', YELD);
    for (let i = 0; i < 4; i++) {
      const x = 0.8 + i * 1.13, y = b + 0.29;
      cuad([x - 0.1, y, -0.63], [x, y - 0.1, -0.63], [x + 0.1, y, -0.63], [x, y + 0.1, -0.63], 'liso', 0x6e5220);
    }

    // two large bay windows
    const wy0 = b + 0.7;
    const bays = [[0.3, 2.38], [2.65, 4.78]];
    for (let k = 0; k < 2; k++) {
      const [a, c] = bays[k];
      const g = bayGlass[f][k];
      const w = c - a;
      const s1 = a + w * 0.23, s2 = c - w * 0.23;
      ventana('frente', a, s1, wy0, top - 0.5, 0, {vidrio: g, marco: WHITE, grosor: 0.05});
      ventana('frente', a, s1, top - 0.5, top, 0, {vidrio: g, marco: WHITE, grosor: 0.05});
      ventana('frente', s1, s2, wy0, top, 0, {vidrio: g, marco: WHITE, grosor: 0.05});
      ventana('frente', s2, c, wy0, top - 0.5, 0, {vidrio: g, marco: WHITE, grosor: 0.05});
      ventana('frente', s2, c, top - 0.5, top, 0, {vidrio: g, marco: WHITE, grosor: 0.05});
    }

    // three windows to the right of the bay: medium, small, large
    const g = winGlass[f];
    const y0 = b + 1.28, y1 = b + 2.64;
    wide(5.25, 6.3, y0, y1, g[0]);
    ventana('frente', 6.75, 7.65, b + 1.72, y1, 0,
      {vidrio: g[1], marco: f === 2 ? 0x6b5a50 : WHITE, grosor: 0.06, nx: 2});
    if (f < 2) caja(7.2, 7.65, b + 2.1, b + 2.14, -0.06, 0, 'liso', WHITE);
    caja(6.7, 7.7, b + 1.65, b + 1.72, -0.1, 0, 'concreto', 0xc4bdb0);
    wide(8.1, 9.65, y0, y1, g[2]);
  }

  // plants in the lowest planter
  for (let i = 0; i < 9; i++) {
    const x = 0.25 + i * 0.24;
    const h = 0.2 + ((i * 7) % 5) * 0.06;
    caja(x, x + 0.2, 3.23, 3.23 + h, -0.5, -0.25, 'liso', i % 2 ? 0x46562f : 0x5b6a3a);
  }

  // downpipe at the right-hand boundary
  caja(9.98, 10.07, 2.55, 10.5, -0.13, 0, 'metal', 0x5d5551);

  // ---------- roof terrace ----------
  baranda('frente', 0.03, W - 0.03, 10.85, -0.3, {alto: 0.95, color: 0xb9bab8, cada: 0.16});
  caja(0, 0.15, 10.85, 11.7, 0.1, D, 'ladrillo', BRICK);
  caja(W - 0.15, W, 10.85, 11.7, 5.6, D, 'ladrillo', BRICK);
  caja(0.15, W - 0.15, 10.85, 11.7, D - 0.15, D, 'ladrillo', BRICK);

  // pergola: white posts, grey edge beam, translucent sheets
  const px0 = 2.2, px1 = W, pz0 = -0.2, pz1 = 5.6;
  const yF = 13.02, yB = 12.72;
  const posts = [px0, 4.8, 7.4, px1 - 0.09];
  for (const x of posts) {
    caja(x, x + 0.09, 10.85, yF, pz0, pz0 + 0.09, 'metal', WHITE);
    caja(x, x + 0.09, 10.85, yB, pz1 - 0.09, pz1, 'metal', WHITE);
  }
  caja(px0, px1, yF - 0.06, yF + 0.16, pz0 - 0.08, pz0 + 0.04, 'metal', 0x85898b);
  caja(px0, px1, yB - 0.1, yB + 0.06, pz1 - 0.08, pz1, 'metal', 0x85898b);
  inclinado(px0, px1, yF + 0.05, pz0, yB + 0.05, pz1, 'liso', 0xd2cfbf);
  // rafters just below the sheets
  for (let i = 0; i <= 12; i++) {
    const x = Math.min(px1 - 0.05, px0 + i * (px1 - px0) / 12);
    for (const xx of [x, x + 0.05]) {
      cuad([xx, yF - 0.06, pz0], [xx, yB - 0.06, pz1], [xx, yB + 0.05, pz1], [xx, yF + 0.05, pz0], 'metal', STEEL);
    }
    cuad([x, yF - 0.06, pz0], [x + 0.05, yF - 0.06, pz0], [x + 0.05, yB - 0.06, pz1], [x, yB - 0.06, pz1], 'metal', STEEL);
  }
  // purlins
  for (let j = 1; j < 6; j++) {
    const t = j / 6, z = pz0 + (pz1 - pz0) * t, y = yF + (yB - yF) * t;
    caja(px0, px1, y - 0.04, y + 0.03, z - 0.025, z + 0.025, 'metal', STEEL);
  }

  // rooftop access room behind the pergola, and brick chimney
  caja(5.6, 9.2, 10.85, 13.0, 5.6, 9.6, 'ladrillo', BRICK);
  caja(5.5, 9.3, 13.0, 13.15, 5.5, 9.7, 'concreto', GREY);
  ventana('frente', 6.0, 7.4, 11.75, 12.6, 5.6, {vidrio: 0x5f6b70, marco: WHITE, nx: 2});
  caja(7.9, 8.75, 10.85, 12.65, 5.54, 5.6, 'metal', 0x5b4a40);
  caja(0.5, 1.7, 10.85, 12.35, 3.2, 4.1, 'ladrillo', 0x7a4838);
  caja(0.42, 1.78, 12.35, 12.47, 3.12, 4.18, 'concreto', 0x6d6864);

  // terrace plants on the right, behind the railing
  for (let i = 0; i < 6; i++) {
    const x = 7.7 + i * 0.36;
    caja(x, x + 0.24, 10.85, 11.1, 0.15, 0.4, 'liso', 0x8c4a35);
    caja(x - 0.03, x + 0.27, 11.1, 11.5 + (i % 3) * 0.14, 0.12, 0.43, 'liso', i % 2 ? 0x3f5a32 : 0x567041);
  }

  // ---------- rear facade (inferred) ----------
  for (const y of bands) {
    caja(0, W, y, y + 0.36, D, D + 0.06, 'concreto', BAND);
    rejilla(0.5, W - 0.5, y + 1.25, y + 2.6, 4, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, a1, i === 2 ? y0 + 0.45 : y0, y1, D,
        {vidrio: 0x66747c, marco: WHITE, nx: 2});
    }, {margenX: 0.35, margenY: 0});
  }
  caja(1.2, 2.15, 0, 2.15, D, D + 0.05, 'metal', 0x4b423d);
  ventana('fondo', 3.6, 5.4, 1.0, 2.2, D, {vidrio: 0x5f6b70, marco: WHITE, nx: 2});
  ventana('fondo', 6.6, 8.4, 1.0, 2.2, D, {vidrio: 0x5f6b70, marco: WHITE, nx: 2});

  // ---------- side party walls: exposed slab lines ----------
  for (const y of bands) {
    pano('izq', 0, D, y, y + 0.3, 0.004, 'concreto', BAND);
    pano('der', 0, D, y, y + 0.3, W - 0.004, 'concreto', BAND);
  }
}
