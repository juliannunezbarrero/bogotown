export const medidas = { ancho: 10.7, fondo: 9.7, alto: 5.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa57a5c, LAD2 = 0x8f5f4c, MUSGO = 0x77756a, OSC = 0x55544b;
  const TEJA = 0x9a5a40, ZINC = 0x8f979c, BLANCO = 0xc3c6c6, VID = 0x2b3338;

  // ---------- yard behind the fence ----------
  caja(2.9, 10.55, 0, 0.06, 0.08, 3.5, 'concreto', 0x6f7357);
  caja(2.3, 2.9, 0, 0.06, 2.05, 3.5, 'concreto', 0x6f7357);

  // ---------- main volumes ----------
  caja(0.45, 3.4, 0, 5.0, 3.1, 9.6, 'ladrillo', LAD);
  caja(3.4, 10.55, 0, 4.0, 3.4, 9.6, 'concreto', MUSGO);

  // ---------- brick volume, left ----------
  caja(0.45, 3.44, 2.55, 2.75, 3.06, 3.12, 'concreto', 0x8d877b);
  caja(0.45, 3.44, 4.32, 4.45, 3.04, 3.12, 'concreto', 0x8d877b);
  caja(0.45, 0.62, 0, 5.0, 3.05, 3.12, 'concreto', 0x8d877b);
  caja(3.26, 3.44, 0, 5.0, 3.05, 3.12, 'concreto', 0x8d877b);
  rejilla(0.68, 3.22, 3.2, 4.28, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.1, {vidrio: VID, marco: 0x5d4a3c, nx: 2, ny: 1});
  }, {margenX: 0.06, margenY: 0.02});
  ventana('frente', 0.8, 1.9, 1.0, 2.2, 3.1, {vidrio: VID, marco: 0x5d4a3c, nx: 2, ny: 1});
  caja(2.2, 3.1, 0, 2.15, 3.05, 3.12, 'metal', 0x6b3b34);
  // zinc roof with overhang and loose bricks on the edge
  caja(0.45, 3.5, 5.0, 5.07, 3.05, 9.62, 'metal', 0x7f8283);
  for (let i = 0; i < 6; i++) {
    const x = 0.6 + i * 0.48;
    caja(x, x + 0.24, 5.07, 5.16 + (i % 3) * 0.05, 3.15, 3.35, 'ladrillo', LAD2);
  }
  // mast and dish
  caja(1.38, 1.42, 5.07, 5.6, 3.6, 3.64, 'metal', 0x4a4a4a);
  cuad([1.2, 5.38, 3.58], [1.6, 5.38, 3.58], [1.6, 5.72, 3.68], [1.2, 5.72, 3.68], 'metal', 0x3f4245);
  caja(2.78, 2.82, 5.07, 5.55, 3.5, 3.54, 'metal', 0x4a4a4a);
  caja(2.6, 3.0, 5.42, 5.45, 3.5, 3.54, 'metal', 0x4a4a4a);

  // ---------- mossy wall volume ----------
  caja(3.4, 10.55, 3.88, 4.08, 3.34, 3.52, 'concreto', 0x8b867a);
  caja(3.4, 10.55, 3.5, 3.88, 3.37, 3.42, 'concreto', 0x69685d);
  for (let i = 0; i < 24; i++) {
    const x = 3.45 + i * 0.29;
    const h = 0.25 + ((i * 7) % 5) * 0.13;
    pano('frente', x, x + 0.27, 3.5 - h, 3.5, 3.385, 'concreto', i % 3 ? OSC : 0x626257);
  }
  // reddish brick piers with exposed rebar
  caja(4.95, 5.6, 0, 4.4, 3.25, 3.9, 'ladrillo', LAD2);
  caja(4.4, 4.7, 4.0, 4.3, 3.4, 3.7, 'ladrillo', LAD);
  for (const x of [5.05, 5.45]) caja(x, x + 0.03, 4.4, 4.75, 3.4, 3.43, 'metal', 0x5b463b);
  // openings to the yard
  ventana('frente', 3.7, 4.75, 1.0, 2.2, 3.4, {vidrio: VID, marco: 0x6e6a62, nx: 2, ny: 1});
  caja(5.8, 6.7, 0, 2.15, 3.35, 3.42, 'metal', 0x5c6468);
  ventana('frente', 7.0, 8.3, 1.0, 2.2, 3.4, {vidrio: VID, marco: 0x6e6a62, nx: 3, ny: 1});
  ventana('frente', 8.8, 10.1, 1.0, 2.2, 3.4, {vidrio: VID, marco: 0x6e6a62, nx: 3, ny: 1});

  // rooftop shed with flat overhanging slab
  caja(7.55, 9.0, 4.0, 4.6, 3.55, 5.2, 'concreto', 0x85847a);
  caja(7.35, 9.2, 4.6, 4.68, 3.4, 5.4, 'metal', 0x4d4f4b);
  ventana('frente', 8.2, 8.85, 4.13, 4.5, 3.55, {vidrio: VID, marco: 0x55564f, grosor: 0.05, nx: 2, ny: 1});

  // hipped terracotta roof
  const xa = 5.9, xb = 10.53, za = 3.55, zb = 9.58, ye = 4.02, yr = 4.95;
  const r0 = 8.17, r1 = 8.27, zr0 = 5.6, zr1 = 7.6;
  cuad([xa, ye, za], [xb, ye, za], [r1, yr, zr0], [r0, yr, zr0], 'ladrillo', TEJA);
  cuad([xb, ye, zb], [xa, ye, zb], [r0, yr, zr1], [r1, yr, zr1], 'ladrillo', TEJA);
  cuad([xa, ye, zb], [xa, ye, za], [r0, yr, zr0], [r0, yr, zr1], 'ladrillo', TEJA);
  cuad([xb, ye, za], [xb, ye, zb], [r1, yr, zr1], [r1, yr, zr0], 'ladrillo', TEJA);
  caja(r0 - 0.04, r1 + 0.04, yr - 0.06, yr + 0.05, zr0, zr1, 'ladrillo', 0x86492f);
  // flat slab between the brick volume and the tiled roof
  techo(3.4, 5.9, 3.5, 9.6, 4.02, 'concreto', 0x77766f);

  // ---------- corrugated sheet fence, front ----------
  // x0, x1, height, colour, rib colour
  const hojas = [
    [2.95, 4.1, 2.95, 0x85867d, 0x96968b],
    [4.1, 5.1, 2.9, 0x7d858c, 0x8e969c],
    [5.1, 6.45, 2.88, 0x979da0, 0xa9afb1],
    [6.45, 7.65, 3.0, 0x77746a, 0x88857a],
    [7.65, 8.45, 2.85, 0x82858c, 0x8d9097],
    [8.45, 9.7, 2.98, 0x7e7e75, 0x8f8f85],
    [9.7, 10.55, 3.02, 0x6b4030, 0x7d4c38]
  ];
  hojas.forEach((h, k) => {
    const [x0, x1, alto, c, cr] = h;
    caja(x0, x1, 0, alto, 0.07, 0.11, 'metal', c);
    const n = Math.round((x1 - x0) / 0.14), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d, v = ((i * 5 + k * 3) % 7) / 7;
      if (k !== 4) caja(a + d * 0.25, a + d * 0.75, 0, alto, 0.04, 0.07, 'metal', cr);
      // peeling white paint
      let p = null;
      if (k === 2) p = [1.7 + v * 0.4, 2.55 + v * 0.25];
      if (k === 5) p = [0.95 + v * 0.35 + (i < 3 ? 0.4 : 0), 2.0 + v * 0.25];
      if (k === 6) p = [0.4 + v * 0.3, 1.5 + v * 0.85];
      if (p) pano('frente', a, a + d, p[0], p[1], 0.03, 'liso', BLANCO);
      // rust and dirt near the ground
      pano('frente', a, a + d, 0, 0.12 + v * 0.22, 0.028, 'metal', k === 6 ? 0x54362b : 0x686a62);
    }
    // overlap joint
    caja(x0, x0 + 0.04, 0, alto, 0.03, 0.07, 'metal', 0x5f6466);
  });
  // flat sheet door with frame and pale patches
  pano('frente', 7.78, 8.35, 1.75, 2.7, 0.06, 'liso', 0xa9b0b4);
  pano('frente', 7.9, 8.3, 0.85, 1.35, 0.06, 'liso', 0xa9b0b4);
  caja(7.69, 8.45, 1.55, 1.6, 0.04, 0.07, 'metal', 0x656970);
  caja(8.4, 8.45, 0, 2.85, 0.03, 0.07, 'metal', 0x656970);
  // paint marks
  pano('frente', 5.13, 5.32, 1.2, 1.75, 0.027, 'liso', 0xaaa678);
  pano('frente', 4.2, 4.7, 1.55, 1.68, 0.032, 'liso', 0x6f7f9c);
  // rust streaks on the last sheet
  pano('frente', 9.95, 10.15, 2.35, 2.95, 0.032, 'metal', 0x9a8371);
  pano('frente', 10.3, 10.45, 2.45, 2.9, 0.032, 'metal', 0x8b6a55);

  // ---------- oblique fence, left corner ----------
  const oblicua = (ax, az, bx, bz, n, alto) => {
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const x0 = ax + (bx - ax) * t0, x1 = ax + (bx - ax) * t1;
      const z0 = az + (bz - az) * t0, z1 = az + (bz - az) * t1;
      const hh = alto - (Math.floor(i / 6) % 2) * 0.08;
      cuad([x0, 0, z0], [x1, 0, z1], [x1, hh, z1], [x0, hh, z0], 'metal', i % 2 ? ZINC : 0xa0a8ad);
    }
  };
  oblicua(2.97, 0.08, 2.28, 2.04, 16, 2.92);
  oblicua(2.28, 2.04, 0.5, 3.11, 16, 2.85);

  // ---------- side fence, right ----------
  caja(10.5, 10.54, 0, 2.9, 0.1, 3.42, 'metal', 0x858b8d);
  for (let i = 0; i < 16; i++) {
    const z = 0.15 + i * 0.2;
    caja(10.54, 10.57, 0, 2.9, z, z + 0.1, 'metal', 0x979d9f);
  }

  // timber posts and rail behind the sheets
  for (const x of [3.1, 5.05, 8.4, 10.35]) caja(x, x + 0.09, 0, 2.8, 0.11, 0.2, 'liso', 0x65513f);
  caja(3.0, 10.5, 2.2, 2.28, 0.11, 0.17, 'liso', 0x65513f);

  // ---------- faded ochre sign on its post ----------
  caja(6.78, 6.86, 0, 4.2, 0.11, 0.19, 'liso', 0x6b5a45);
  caja(6.35, 7.3, 3.5, 4.15, 0.07, 0.11, 'liso', 0xa08142);
  for (let i = 0; i < 4; i++)
    pano('frente', 6.47 + (i % 2) * 0.06, 7.18 - (i % 2) * 0.06, 3.6 + i * 0.13, 3.65 + i * 0.13, 0.06, 'liso', 0xb99c62);

  // ---------- inferred party walls and back ----------
  for (const z of [3.1, 6.2, 9.35]) {
    caja(0.41, 0.46, 0, 5.0, Math.max(z, 3.15), z + 0.22, 'concreto', 0x8d877b);
    caja(10.54, 10.59, 0, 4.0, z + 0.1 < 3.4 ? 3.42 : z, z + 0.24 < 3.4 ? 3.62 : z + 0.24, 'concreto', 0x8b867a);
  }
  ventana('fondo', 1.2, 2.6, 3.2, 4.3, 9.6, {vidrio: VID, marco: 0x5d4a3c, saliente: 0.05, nx: 2, ny: 1});
  ventana('fondo', 4.4, 5.6, 1.2, 2.3, 9.6, {vidrio: VID, marco: 0x6e6a62, saliente: 0.05, nx: 2, ny: 1});
  ventana('fondo', 7.8, 9.0, 1.2, 2.3, 9.6, {vidrio: VID, marco: 0x6e6a62, saliente: 0.05, nx: 2, ny: 1});
}
