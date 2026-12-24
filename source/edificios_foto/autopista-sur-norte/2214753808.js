export const medidas = { ancho: 8.0, fondo: 24.7, alto: 6.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xa83228, ROJO_OSC = 0x8a2a26, TAPA = 0x74221f;
  const LETRERO = 0xd01526, FRANJA = 0xdc4650;
  const BLANCO = 0xe2e2df, MURO = 0xcfcac0, OSCURO = 0x2a2f33;
  const W = 8.0, D = 24.7;
  const gx0 = 0.6, gx1 = 7.08, gy = 2.42;

  // Main volume, with the shopfront recessed behind the gate
  caja(0, W, 0, 4.9, 0.4, D, 'concreto', MURO);
  // Lintel and front parapet
  caja(gx0, gx1, gy, 5.72, 0, 0.4, 'liso', ROJO_OSC);
  caja(gx0, gx1, 5.72, 5.8, -0.03, 0.43, 'liso', TAPA);
  caja(0, W, 4.9, 5.7, 0.4, 0.6, 'liso', ROJO_OSC);
  // Pilasters
  caja(0, gx0, 0, 5.9, -0.08, 0.6, 'liso', ROJO);
  caja(0, gx0 + 0.04, 5.9, 6.0, -0.12, 0.64, 'liso', TAPA);
  caja(gx1, W, 0, 5.85, -0.08, 0.6, 'liso', ROJO);
  caja(gx1 - 0.04, W, 5.85, 5.95, -0.12, 0.64, 'liso', TAPA);

  // Side and rear parapets
  caja(0, 0.18, 4.9, 5.3, 0.6, D, 'concreto', MURO);
  caja(W - 0.18, W, 4.9, 5.3, 0.6, D, 'concreto', MURO);
  caja(0.18, W - 0.18, 4.9, 5.3, D - 0.18, D, 'concreto', MURO);

  // Low gabled metal roof hidden behind the parapets
  const zi = 0.6, zf = D - 0.18, xm = W / 2, ye = 4.95, yr = 5.55;
  const TEJA = 0x8f9493;
  cuad([0.18, ye, zi], [xm, yr, zi], [xm, yr, zf], [0.18, ye, zf], 'metal', TEJA);
  cuad([W - 0.18, ye, zi], [xm, yr, zi], [xm, yr, zf], [W - 0.18, ye, zf], 'metal', TEJA);
  cuad([0.18, ye, zf], [W - 0.18, ye, zf], [xm, yr, zf], [xm, yr, zf], 'concreto', MURO);
  caja(xm - 0.12, xm + 0.12, yr - 0.06, yr + 0.04, zi, zf, 'metal', 0x7d8281);
  const hTecho = x => ye + (yr - ye) * (x - 0.18) / (xm - 0.18);
  for (let i = 0; i < 4; i++) {
    const z0 = 3.5 + i * 5.2, z1 = z0 + 2.2;
    const a = 1.4, b = 2.6, ya = hTecho(a) + 0.02, yb = hTecho(b) + 0.02;
    cuad([a, ya, z0], [b, yb, z0], [b, yb, z1], [a, ya, z1], 'liso', 0xc9d2d0);
    cuad([W - a, ya, z0], [W - b, yb, z0], [W - b, yb, z1], [W - a, ya, z1], 'liso', 0xc9d2d0);
  }

  // Shop sign: large red panel and lighter lower band
  caja(gx0, gx1, 3.36, 5.02, -0.16, 0, 'liso', LETRERO);
  caja(gx0, gx1, 2.44, 3.36, -0.16, 0, 'liso', FRANJA);
  const ps = -0.175;
  aviso('frente', 1.45, 3.85, 4.5, 4.88, ps, 'COLCHONES', {fondo: LETRERO, tinta: 0xe9dedc});
  aviso('frente', 1.45, 4.45, 3.5, 4.45, ps, 'Sleepy', {fondo: LETRERO, tinta: 0xffffff});
  aviso('frente', 4.58, 6.25, 3.43, 4.07, ps, 'HOME', {fondo: LETRERO, tinta: 0x17151a});
  aviso('frente', 5.72, 6.05, 4.45, 4.78, ps, '®', {fondo: LETRERO, tinta: 0xffffff});
  aviso('frente', 1.85, 5.4, 2.5, 3.3, ps, 'Sleepwell', {fondo: FRANJA, tinta: 0xffffff});
  aviso('frente', 5.42, 5.65, 2.98, 3.24, ps, '®', {fondo: FRANJA, tinta: 0xffffff});

  // Recessed glass shopfront
  const div = [gx0, 2.72, 3.8, 4.92, gx1];
  for (let i = 0; i < 4; i++) {
    ventana('frente', div[i], div[i + 1], 0.06, gy - 0.02, 0.4,
      {vidrio: OSCURO, marco: 0x6d6f70, grosor: 0.06, saliente: 0.05, nx: (i === 0 || i === 3) ? 2 : 1, ny: 1});
  }
  caja(gx0, gx1, 0, 0.05, 0, 0.4, 'concreto', 0x9a8f86);
  // Notices on the glass
  pano('frente', 2.05, 2.3, 1.5, 1.85, 0.33, 'liso', 0xc93a3f);
  pano('frente', 3.15, 3.4, 1.45, 1.78, 0.33, 'liso', 0xe6e2dc);
  pano('frente', 4.45, 5.2, 0.4, 1.35, 0.33, 'liso', 0x8c4a46);

  // White security gate: frames, bars and staggered cross pieces
  const g0 = 0.03, g1 = 0.08;
  caja(gx0, gx1, gy - 0.07, gy, g0, g1, 'metal', BLANCO);
  caja(gx0, gx1, 0.05, 0.13, g0, g1, 'metal', BLANCO);
  for (let i = 0; i < 5; i++) {
    const c = Math.min(gx1 - 0.04, Math.max(gx0 + 0.04, div[i]));
    caja(c - 0.04, c + 0.04, 0.05, gy, g0 - 0.01, g1 + 0.01, 'metal', BLANCO);
  }
  const alturas = [[0.5, 1.2, 1.9], [0.28, 0.85, 1.55, 2.12]];
  const vanos = [10, 5, 5, 10];
  for (let i = 0; i < 4; i++) {
    const n = vanos[i], paso = (div[i + 1] - div[i]) / n;
    for (let k = 0; k < n; k++) {
      const x = div[i] + k * paso;
      if (k > 0) caja(x - 0.014, x + 0.014, 0.1, gy - 0.04, g0 + 0.01, g1 - 0.01, 'metal', BLANCO);
      for (const h of alturas[k % 2]) {
        caja(x, x + paso, h - 0.014, h + 0.014, g0 + 0.012, g1 - 0.012, 'metal', BLANCO);
      }
    }
  }
  // Lock plates
  caja(3.72, 3.88, 1.0, 1.22, 0.01, 0.09, 'metal', 0xcfcfcb);
  caja(4.84, 5.0, 1.0, 1.22, 0.01, 0.09, 'metal', 0xcfcfcb);

  // Meter cabinet on the left pilaster
  caja(0.05, 0.36, 1.13, 1.78, -0.13, -0.08, 'metal', 0xd8d6d1);
  rejilla(0.08, 0.33, 1.17, 1.74, 2, 3, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.137, 'liso', 0x77716d);
  }, {margenX: 0.02, margenY: 0.025});

  // Small floodlights on the pilasters
  caja(0.38, 0.44, 4.88, 4.94, -0.3, -0.08, 'metal', 0xc8c8c5);
  caja(0.28, 0.54, 4.86, 5.0, -0.42, -0.28, 'metal', 0xe0e0dd);
  caja(7.14, 7.2, 4.72, 4.78, -0.3, -0.08, 'metal', 0xc8c8c5);
  caja(7.08, 7.28, 4.7, 4.84, -0.42, -0.28, 'metal', 0xe0e0dd);

  // Inferred plain rear facade; the sides are blank party walls
  pano('fondo', 1.0, 2.0, 0, 2.15, D - 0.0, 'metal', 0x5b5f61);
  ventana('fondo', 2.8, 4.6, 1.1, 2.3, D - 0.06, {vidrio: OSCURO, marco: 0xd5d5d1, nx: 3, ny: 1});
  ventana('fondo', 5.3, 7.1, 1.1, 2.3, D - 0.06, {vidrio: OSCURO, marco: 0xd5d5d1, nx: 3, ny: 1});
}
