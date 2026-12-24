export const medidas = { ancho: 14.5, fondo: 25.3, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 14.5, D = 25.1;
  const BRICK = 0xcfb384, WOOD = 0x80634f, WOODD = 0x68503f, CAP = 0x6b5c50;
  const ORANGE = 0xd9502c, DARK = 0x2a2523, GATE = 0x4a2b20, GATEL = 0x70432f;
  const GLASS = 0x46545c, FRAME = 0x2b2a29, PARTY = 0xb5a68c;

  // ---------- main volumes ----------
  caja(0, W, 0, 2.8, 0.6, D, 'ladrillo', BRICK);
  caja(0, W, 2.8, 6.9, 0, D, 'ladrillo', BRICK);
  cuad([0, 2.8, 0], [W, 2.8, 0], [W, 2.8, 0.6], [0, 2.8, 0.6], 'liso', 0xb59d78);

  // roof and parapets
  techo(0.2, W - 0.2, 0.2, D - 0.2, 6.92, 'concreto', 0x85827c);
  caja(0, W, 6.9, 7.46, 0, 0.2, 'liso', CAP);
  caja(0, 0.2, 6.9, 7.3, 0.2, D, 'concreto', PARTY);
  caja(W - 0.2, W, 6.9, 7.3, 0.2, D, 'concreto', PARTY);
  caja(0.2, W - 0.2, 6.9, 7.3, D - 0.2, D, 'concreto', PARTY);
  caja(9.5, 11.5, 6.9, 7.45, 15, 17, 'metal', 0x9a9c9b);
  caja(4, 5.2, 6.9, 7.4, 17.5, 18.7, 'metal', 0xa8aaa8);
  caja(3, 6, 6.9, 7.1, 9, 11, 'liso', 0xb8b8b4);
  techo(3.1, 5.9, 9.1, 10.9, 7.12, 'vidrio', 0x6d8088);

  // ---------- timber-clad pylon on the left ----------
  const PX = 2.35, PZ = -0.4, GZ = -0.25;
  caja(0, PX, 2.8, 7.5, PZ, 0, 'liso', WOOD);
  caja(0, PX, 0, 2.8, GZ, 0.6, 'liso', WOOD);
  cuad([0, 2.8, PZ], [PX, 2.8, PZ], [PX, 2.8, GZ], [0, 2.8, GZ], 'liso', WOODD);
  const tones = [0x8a6b55, 0x7b5e4b, 0x846754, 0x755a48, 0x8f715b];
  const cladding = (y0, y1, rows, z) => {
    const h = (y1 - y0) / rows;
    for (let r = 0; r < rows; r++) {
      const a = y0 + r * h + 0.01, b = y0 + (r + 1) * h - 0.01;
      const s = r % 2 ? 0.28 : 0.48;
      pano('frente', 0.01, s - 0.005, a, b, z - 0.012, 'liso', tones[(r * 3) % 5]);
      pano('frente', s + 0.005, 0.74, a, b, z - 0.012, 'liso', tones[(r * 2 + 1) % 5]);
      const t = r % 2 ? 1.8 : 2.05;
      pano('frente', 1.51, t - 0.005, a, b, z - 0.012, 'liso', tones[(r * 4 + 2) % 5]);
      pano('frente', t + 0.005, PX - 0.01, a, b, z - 0.012, 'liso', tones[(r * 3 + 3) % 5]);
    }
  };
  cladding(2.82, 7.3, 16, PZ);
  cladding(0, 2.78, 10, GZ);
  caja(0, PX, 7.36, 7.5, PZ - 0.04, PZ, 'liso', CAP);

  // chevron strip: V-shaped tiles, each half in a slightly different shade
  const chevrons = (y0, y1, z, cols) => {
    const xa = 0.77, xb = 1.48, xc = (xa + xb) / 2, rise = 0.23;
    pano('frente', 0.75, 1.5, y0, y1, z - 0.015, 'liso', 0xc9c6a4);
    const n = Math.round((y1 - y0 - rise) / 0.25);
    const st = (y1 - y0 - rise) / n;
    for (let i = 0; i < n; i++) {
      const y = y0 + i * st, t = st - 0.012, c = cols[i % cols.length], q = z - 0.03;
      cuad([xa, y + rise, q], [xc, y, q], [xc, y + t, q], [xa, y + rise + t, q], 'liso', c[0]);
      cuad([xc, y, q], [xb, y + rise, q], [xb, y + rise + t, q], [xc, y + t, q], 'liso', c[1]);
    }
  };
  chevrons(2.84, 7.28, PZ, [
    [0x25291f, 0x34382b], [0x8fa63a, 0x7a9130], [0xe9e8dc, 0xd2d2c5],
    [0x5d7a2e, 0x4c6726], [0xb4bd58, 0x9dab45], [0x2b3024, 0x3b4031],
    [0xdedfcf, 0xf0efe5], [0x7f9b35, 0x95ad45]
  ]);
  chevrons(0.02, 2.77, GZ, [
    [0xe6e4d8, 0xcfcdc0], [0x2a2c22, 0x3a3b2f], [0x8fa63a, 0x768d30],
    [0xb58a5c, 0x9c744a], [0x5d7a2e, 0x4c6726], [0xd9d6c4, 0xeceade],
    [0x5a3427, 0x6d4232]
  ]);

  // ---------- projecting sign band ----------
  caja(PX, W, 5.55, 7.5, -0.22, 0, 'liso', WOOD);
  cuad([PX, 5.55, PZ], [W, 5.55, PZ], [W, 5.55, 0], [PX, 5.55, 0], 'liso', WOODD);
  caja(PX, W, 5.55, 5.73, PZ, -0.22, 'liso', WOODD);
  caja(PX, W, 7.22, 7.5, PZ, -0.22, 'liso', WOOD);
  caja(13.95, W, 5.73, 7.22, PZ, -0.22, 'liso', WOOD);
  caja(PX, W, 7.38, 7.5, PZ - 0.04, PZ, 'liso', CAP);
  for (let k = 1; k < 5; k++)
    pano('frente', 13.96, W - 0.01, 5.73 + k * 0.3, 5.745 + k * 0.3, PZ - 0.012, 'liso', WOODD);
  for (let x = 3.6; x < 14; x += 1.25)
    pano('frente', x, x + 0.015, 5.56, 5.72, PZ - 0.012, 'liso', 0x4d3b30);
  pano('frente', PX, 13.95, 5.73, 7.22, -0.24, 'liso', ORANGE);
  for (let x = 4.65; x < 8.5; x += 2.3)
    pano('frente', x, x + 0.012, 5.73, 7.22, -0.248, 'liso', 0xc04526);

  // logo
  aviso('frente', 8.45, 12.25, 6.2, 7.14, -0.27, 'Cali mio', { fondo: ORANGE, tinta: 0xf4f2ec });
  aviso('frente', 10.3, 12.3, 5.86, 6.16, -0.27, 'Fresca Tradición', { fondo: ORANGE, tinta: 0xf2b632 });
  for (let i = 0; i < 11; i++) {
    const x = 8.6 + i * 0.15, y = 6.01, z = -0.27, h = 0.06;
    cuad([x, y + h, z], [x + 0.05, y + h, z], [x + 0.12, y, z], [x + 0.07, y, z], 'liso', 0xf2b632);
    cuad([x, y - h, z], [x + 0.05, y - h, z], [x + 0.12, y, z], [x + 0.07, y, z], 'liso', 0xf2b632);
  }

  // ---------- upper-floor windows with deep timber surrounds ----------
  const surround = (a, b) => {
    const y0 = 3.3, y1 = 5.55, t = 0.22, z = -0.2;
    caja(a, a + t, y0, y1, z, 0, 'liso', WOOD);
    caja(b - t, b, y0, y1, z, 0, 'liso', WOOD);
    caja(a + t, b - t, y0, y0 + t, z, 0, 'liso', WOOD);
    caja(a + t, b - t, y1 - 0.12, y1, z, 0, 'liso', WOODD);
    cuad([a, y0, z], [b, y0, z], [b, y0, 0], [a, y0, 0], 'liso', WOODD);
  };
  const vo = { vidrio: GLASS, marco: FRAME, grosor: 0.06, saliente: 0.05 };
  surround(2.88, 4.82);
  ventana('frente', 3.1, 4.6, 3.52, 5.43, 0, vo);
  surround(5.0, 9.72);
  ventana('frente', 5.22, 8.85, 3.52, 5.43, 0, vo);
  ventana('frente', 8.85, 9.5, 3.52, 5.43, 0, vo);
  surround(9.86, 14.3);
  ventana('frente', 10.08, 13.28, 3.52, 5.43, 0, vo);
  ventana('frente', 13.28, 14.08, 3.52, 5.43, 0, vo);

  // ---------- ground floor ----------
  const G = 0.6;
  // glazed entrance
  ventana('frente', 3.2, 4.8, 0.05, 2.65, G, { vidrio: 0x343d40, marco: FRAME, grosor: 0.08, saliente: 0.06, nx: 2 });
  pano('frente', 3.62, 3.9, 1.55, 1.72, G - 0.08, 'liso', 0xe8e3d2);
  caja(3.9, 3.94, 0.95, 1.4, G - 0.12, G, 'metal', 0xb8b8b4);

  // herringbone timber gates
  const gate = (a, b, cols) => {
    const y0 = 0.04, y1 = 2.62, z = G - 0.02, f = 0.1;
    pano('frente', a, b, 0, y1, z, 'liso', GATE);
    caja(a, a + f, 0, y1 + f, G - 0.12, G, 'liso', WOODD);
    caja(b - f, b, 0, y1 + f, G - 0.12, G, 'liso', WOODD);
    caja(a + f, b - f, y1, y1 + f, G - 0.12, G, 'liso', WOODD);
    const w = (b - a - 2 * f) / cols, r = w * 0.8;
    const n = Math.floor((y1 - y0 - r) / 0.19);
    const st = (y1 - y0 - r) / n;
    for (let c = 0; c < cols; c++) {
      const xa = a + f + c * w, xb = xa + w, up = c % 2 === 0;
      for (let i = 0; i < n; i++) {
        const y = y0 + i * st, ya = up ? y : y + r, yb = up ? y + r : y, t = st * 0.72;
        cuad([xa, ya, z - 0.02], [xb, yb, z - 0.02], [xb, yb + t, z - 0.02], [xa, ya + t, z - 0.02],
          'liso', (i + c) % 3 ? GATEL : 0x643a29);
      }
    }
    const m = (a + b) / 2;
    pano('frente', m - 0.015, m + 0.015, 0, y1, z - 0.035, 'liso', DARK);
  };
  gate(5.15, 9.2, 8);
  gate(11.2, 13.85, 5);
  baranda('frente', 11.35, 13.7, 0, 0.42, { alto: 0.95, color: 0xb9b5aa, cada: 0.18 });

  // stone plinth
  caja(2.35, 3.2, 0, 0.12, G - 0.04, G, 'concreto', 0x8f8069);
  caja(9.2, 11.2, 0, 0.12, G - 0.04, G, 'concreto', 0x8f8069);
  caja(13.85, W, 0, 0.12, G - 0.04, G, 'concreto', 0x8f8069);

  // ---------- roof floodlights ----------
  const lamp = (x, dx) => {
    caja(x - 0.03, x + 0.03, 7.4, 7.92, 0.05, 0.11, 'metal', 0x3a3a3a);
    cuad([x - 0.03, 7.86, 0.08], [x + 0.03, 7.92, 0.08], [x + dx + 0.03, 8.13, -0.32], [x + dx - 0.03, 8.08, -0.32], 'metal', 0x3a3a3a);
    caja(x + dx - 0.16, x + dx + 0.16, 8.07, 8.16, -0.55, -0.27, 'metal', 0x444546);
  };
  lamp(1.0, -0.1);
  lamp(6.6, 0.3);
  lamp(12.5, 0.75);

  // ---------- side party walls: slab line ----------
  pano('izq', 0.6, D, 2.7, 2.9, 0, 'concreto', PARTY);
  pano('der', 0.6, D, 2.7, 2.9, W, 'concreto', PARTY);

  // ---------- back ----------
  rejilla(0.8, W - 0.8, 3.5, 5.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, { vidrio: GLASS, marco: FRAME, nx: 2 });
  }, { margenX: 0.5, margenY: 0.1 });
  ventana('fondo', 2, 4.5, 1, 2.3, D, { vidrio: GLASS, marco: FRAME, nx: 2 });
  ventana('fondo', 9.5, 12, 1, 2.3, D, { vidrio: GLASS, marco: FRAME, nx: 2 });
  caja(6.6, 7.7, 0, 2.2, D, D + 0.05, 'metal', 0x5c5650);
}
