export const medidas = { ancho: 10.6, fondo: 24.4, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.6, ZG = 0.2;
  const BLANCO = 0xe2e3e4, BANDA = 0xd3d6da, JUNTA = 0xb9bcc0, MARCO = 0xf0f1f2;
  const VID = 0x6f7776, VOSC = 0x3b4347, GRIS = 0x8b8e90, NEGRO = 0x1d1f21;

  // ---------- Volumes ----------
  caja(0, W, 0, 2.85, ZG, 14, 'liso', BLANCO);
  caja(0, W, 2.8, 5.75, 0, 14, 'liso', BLANCO);
  caja(0, W, 0, 5.2, 13.95, 24.3, 'liso', 0xd2d2ce);
  // ground floor end piers and plinths
  caja(0, 0.26, 0, 2.85, 0, 0.3, 'liso', BLANCO);
  caja(10.42, W, 0, 2.85, 0, 0.3, 'liso', BLANCO);
  caja(5.75, 10.42, 0, 0.12, 0.12, 0.3, 'concreto', 0xb5b5b2);

  // projecting parapet band
  caja(0, W, 5.5, 6.36, -0.3, 0.15, 'liso', BANDA);
  caja(0, W, 6.34, 6.42, -0.34, 0.2, 'concreto', 0xa9adb1);
  pano('frente', 0, W, 5.5, 5.55, -0.306, 'liso', 0xa4a8ac);
  // remaining parapets
  caja(0, 0.15, 5.7, 6.3, 0.15, 14, 'liso', BLANCO);
  caja(W - 0.15, W, 5.7, 6.3, 0.15, 14, 'liso', BLANCO);
  caja(0, W, 5.7, 6.3, 13.85, 14, 'liso', BLANCO);
  caja(0, 0.15, 5.15, 5.5, 14, 24.3, 'liso', 0xd2d2ce);
  caja(W - 0.15, W, 5.15, 5.5, 14, 24.3, 'liso', 0xd2d2ce);
  caja(0, W, 5.15, 5.5, 24.15, 24.3, 'liso', 0xd2d2ce);
  // roof surfaces
  techo(0.15, W - 0.15, 0.2, 13.85, 5.77, 'concreto', 0x8f8d88);
  techo(0.15, W - 0.15, 14, 24.15, 5.22, 'concreto', 0x858580);
  // skylight on the rear block
  caja(4, 6.6, 5.15, 5.45, 17, 20, 'liso', 0xb8bab8);
  techo(4.1, 6.5, 17.1, 19.9, 5.47, 'vidrio', 0x8fa0a5);

  // ---------- Panel joints, upper storey ----------
  for (const y of [3.84, 5.24]) pano('frente', 0, W, y, y + 0.02, -0.008, 'liso', JUNTA);
  for (const x of [0.2, 3.25, 6.65, 10.45]) pano('frente', x - 0.01, x + 0.01, 2.85, 5.5, -0.009, 'liso', JUNTA);
  pano('frente', 0, W, 2.8, 2.85, -0.008, 'liso', 0xaaaeb2);

  // ---------- Upper windows: narrow / wide / narrow ----------
  const altas = [[0.35, 0.88, 2.55, 3.05], [3.45, 3.98, 5.92, 6.45], [6.85, 7.4, 9.72, 10.3]];
  for (const v of altas) {
    for (let i = 0; i < 3; i++) {
      ventana('frente', v[i], v[i + 1], 3.95, 5.15, 0, {
        vidrio: i === 1 ? VID : 0x7d8586, marco: MARCO, grosor: 0.06, saliente: 0.05,
        nx: 1, ny: 1
      });
      if (i !== 1) {
        caja(v[i] + 0.03, v[i + 1] - 0.03, 4.79, 4.83, -0.05, 0.02, 'metal', MARCO);
      }
    }
    // horizontal blinds
    for (let k = 1; k < 9; k++) {
      const y = 3.99 + k * 0.125;
      pano('frente', v[1] + 0.06, v[2] - 0.06, y, y + 0.018, -0.045, 'liso', 0x969b98);
    }
    caja(v[0] - 0.05, v[3] + 0.05, 3.88, 3.95, -0.09, 0.02, 'liso', 0xd0d3d6);
  }

  // ---------- Raised lettering ----------
  const TINTA = 0xb4b8c0;
  aviso('frente', 2.25, 6.75, 3.54, 3.82, -0.015, 'Centro de Atención Integral', { fondo: BLANCO, tinta: TINTA });
  aviso('frente', 4.15, 4.85, 3.29, 3.53, -0.015, 'de', { fondo: BLANCO, tinta: TINTA });
  aviso('frente', 2.2, 6.95, 3.0, 3.28, -0.015, 'Heridas Crónicas Complejas', { fondo: BLANCO, tinta: TINTA });

  // Diamond security grille, clipped to its rectangle
  function rombos(a0, a1, y0, y1, p, paso, g, color) {
    const h = y1 - y0, w = a1 - a0;
    for (let c = -h + paso / 2; c < w; c += paso) {
      const t0 = Math.max(0, -c), t1 = Math.min(h, w - c);
      if (t1 - t0 < 0.04) continue;
      const xa = a0 + c + t0, xb = a0 + c + t1;
      cuad([xa, y0 + t0, p], [xa + g, y0 + t0, p], [xb + g, y0 + t1, p], [xb, y0 + t1, p], 'metal', color);
      const ma = a0 + a1 - xa, mb = a0 + a1 - xb;
      cuad([ma, y0 + t0, p], [ma - g, y0 + t0, p], [mb - g, y0 + t1, p], [mb, y0 + t1, p], 'metal', color);
    }
  }

  // ---------- Garage door ----------
  caja(0.3, 3.48, 0.03, 2.68, 0.13, 0.25, 'metal', 0xdcdee0);
  caja(0.28, 3.5, 2.62, 2.72, 0.07, 0.25, 'metal', MARCO);
  for (const x of [0.3, 1.86, 3.42]) caja(x, x + 0.06, 0.03, 2.65, 0.08, 0.2, 'metal', MARCO);
  for (let l = 0; l < 2; l++) {
    const a = 0.38 + l * 1.56, b = a + 1.46;
    rejilla(a, b, 1.18, 2.58, 2, 1, (x0, x1, y0, y1) => {
      ventana('frente', x0, x1, y0, y1, 0.13, { vidrio: 0x59615f, marco: MARCO, grosor: 0.06, saliente: 0.04, nx: 3, ny: 3 });
    }, { margenX: 0.02, margenY: 0.02 });
    // embossed lower panels
    rejilla(a, b, 0.1, 1.12, 4, 2, (x0, x1, y0, y1) => {
      caja(x0, x1, y0, y1, 0.105, 0.14, 'metal', 0xc9ccd0);
      caja(x0 + 0.06, x1 - 0.06, y0 + 0.07, y1 - 0.07, 0.085, 0.12, 'metal', 0xe9eaec);
    }, { margenX: 0.03, margenY: 0.035 });
    // small notice
    pano('frente', a + 0.62, a + 0.86, 1.66, 1.9, 0.07, 'liso', 0xd6c23e);
    pano('frente', a + 0.67, a + 0.81, 1.71, 1.85, 0.065, 'liso', 0x35342c);
  }

  // ---------- Entrance ----------
  caja(3.82, 5.62, 0, 0.14, 0.02, 0.3, 'concreto', 0x9b9994);
  pano('frente', 3.9, 5.52, 0.14, 2.6, 0.19, 'vidrio', 0x23292c);
  caja(3.84, 5.58, 2.56, 2.66, 0.08, 0.25, 'metal', MARCO);
  for (const x of [3.84, 4.98, 5.5]) caja(x, x + 0.08, 0.14, 2.6, 0.08, 0.25, 'metal', MARCO);
  caja(3.9, 5.52, 0.14, 0.22, 0.1, 0.22, 'metal', MARCO);
  rombos(3.92, 4.98, 0.22, 2.56, 0.13, 0.24, 0.028, 0xe6e8ea);
  for (let i = 1; i < 4; i++) {
    const x = 3.92 + i * 0.265;
    caja(x - 0.012, x + 0.012, 0.2, 2.58, 0.115, 0.14, 'metal', MARCO);
  }
  caja(3.9, 5.0, 1.22, 1.29, 0.1, 0.15, 'metal', MARCO);
  for (let i = 1; i < 4; i++) {
    const x = 5.06 + i * 0.11;
    caja(x - 0.01, x + 0.01, 0.2, 2.58, 0.12, 0.145, 'metal', MARCO);
  }
  caja(4.86, 4.92, 1.05, 1.4, 0.06, 0.13, 'metal', 0x55595c);
  // intercom
  caja(5.65, 5.75, 1.35, 1.6, 0.15, 0.22, 'metal', GRIS);

  // ---------- Ground floor glazing ----------
  const bajas = [5.95, 6.48, 8.07, 9.78, 10.36];
  for (let i = 0; i < 4; i++) {
    const a = bajas[i], b = bajas[i + 1];
    ventana('frente', a, b, 0.82, 2.62, ZG, { vidrio: VOSC, marco: MARCO, grosor: 0.055, saliente: 0.06 });
    // frosted film strips
    for (const s of [[1.02, 0.13], [1.25, 0.12], [1.48, 0.1], [1.7, 0.07], [1.89, 0.04]]) {
      pano('frente', a + 0.06, b - 0.06, s[0], s[0] + s[1], ZG - 0.045, 'liso', 0x9ba3a5);
    }
  }
  rombos(5.99, 10.32, 0.86, 2.58, ZG - 0.055, 0.29, 0.011, 0xaeb3b5);
  caja(5.88, 10.42, 0.74, 0.82, 0.08, 0.25, 'liso', 0xd4d6d8);
  // vents in the base wall
  for (const x of [6.35, 7.85, 9.35]) {
    caja(x, x + 0.32, 0.3, 0.54, 0.17, 0.22, 'metal', 0x9a9c9c);
    for (let k = 0; k < 3; k++) pano('frente', x + 0.03, x + 0.29, 0.34 + k * 0.065, 0.37 + k * 0.065, 0.165, 'liso', 0x4b4d4e);
  }
  // brick courses showing through the painted base
  for (let k = 1; k < 5; k++) pano('frente', 5.8, 10.42, 0.12 + k * 0.125, 0.128 + k * 0.125, 0.192, 'liso', 0xc6c8ca);

  // ---------- Razor wire on the parapet ----------
  const zA = 0.02, yA = 7.0;
  for (let i = 0; i < 5; i++) {
    const x = 0.2 + i * 2.55;
    caja(x - 0.018, x + 0.018, 6.4, 7.35, zA - 0.018, zA + 0.018, 'metal', 0x55585a);
  }
  for (const y of [6.7, 7.0, 7.25]) caja(0.2, 10.4, y - 0.006, y + 0.006, zA - 0.006, zA + 0.006, 'metal', 0x7a7e80);
  for (let i = 0; i < 25; i++) {
    const cx = 0.45 + i * 0.4, r = 0.24, n = 8;
    for (let k = 0; k < n; k++) {
      const t0 = k * 2 * Math.PI / n, t1 = (k + 1) * 2 * Math.PI / n, q = r - 0.012;
      cuad([cx + r * Math.cos(t0), yA + r * Math.sin(t0), zA],
           [cx + r * Math.cos(t1), yA + r * Math.sin(t1), zA],
           [cx + q * Math.cos(t1), yA + q * Math.sin(t1), zA],
           [cx + q * Math.cos(t0), yA + q * Math.sin(t0), zA], 'metal', 0x8b8f91);
    }
  }

  // ---------- Black water tank on its stand ----------
  const tx = 1.8, tz = 4;
  caja(tx - 0.65, tx + 0.65, 5.7, 6.85, tz - 0.6, tz + 0.6, 'concreto', 0xb9b8b3);
  caja(tx - 0.72, tx + 0.72, 6.82, 6.93, tz - 0.7, tz + 0.7, 'concreto', 0x9a9994);
  const N = 14;
  function anillo(r0, y0, r1, y1, color) {
    for (let k = 0; k < N; k++) {
      const a = k * 2 * Math.PI / N, b = (k + 1) * 2 * Math.PI / N;
      cuad([tx + r0 * Math.cos(a), y0, tz + r0 * Math.sin(a)],
           [tx + r0 * Math.cos(b), y0, tz + r0 * Math.sin(b)],
           [tx + r1 * Math.cos(b), y1, tz + r1 * Math.sin(b)],
           [tx + r1 * Math.cos(a), y1, tz + r1 * Math.sin(a)], 'liso', color);
    }
  }
  anillo(0.54, 6.92, 0.64, 7.9, NEGRO);
  anillo(0.68, 7.9, 0.68, 7.98, 0x2b2d2f);
  anillo(0.64, 7.9, 0.68, 7.9, 0x2b2d2f);
  anillo(0.68, 7.98, 0.02, 8.15, 0x27292b);
  caja(tx + 0.78, tx + 0.82, 5.7, 7.6, tz - 0.02, tz + 0.02, 'metal', GRIS);
  caja(tx + 0.5, tx + 0.82, 7.56, 7.6, tz - 0.02, tz + 0.02, 'metal', GRIS);

  // ---------- TV antenna and satellite dish ----------
  caja(8.88, 8.92, 5.7, 8.0, 2.48, 2.52, 'metal', 0x6b6e70);
  caja(8.5, 9.3, 7.84, 7.87, 2.485, 2.515, 'metal', 0x6b6e70);
  for (let i = 0; i < 5; i++) caja(8.54 + i * 0.17, 8.56 + i * 0.17, 7.845, 7.865, 2.25, 2.75, 'metal', 0x6b6e70);
  const dx = 9.65, dy = 7.1, dz = 3;
  caja(dx - 0.035, dx + 0.035, 5.7, dy, dz, dz + 0.07, 'metal', 0x6b6e70);
  for (let k = 0; k < 12; k++) {
    const a = k * Math.PI / 6, b = (k + 1) * Math.PI / 6, m = (a + b) / 2, r = 0.45;
    const P = t => [dx + r * Math.cos(t), dy + r * Math.sin(t), dz - 0.14 - 0.15 * Math.sin(t)];
    cuad([dx, dy, dz], P(a), P(m), P(b), 'metal', 0x8d8f90);
  }
  cuad([dx - 0.015, dy - 0.43, dz - 0.02], [dx + 0.015, dy - 0.43, dz - 0.02],
       [dx + 0.015, dy, dz - 0.5], [dx - 0.015, dy, dz - 0.5], 'metal', 0x6b6e70);

  // ---------- Inferred rear facade; party walls stay blank ----------
  rejilla(0.5, 10.1, 3.2, 4.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 24.3, { vidrio: VID, marco: MARCO, nx: 3 });
  }, { margenX: 0.45, margenY: 0.05 });
  ventana('fondo', 0.95, 3.25, 1.0, 2.3, 24.3, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('fondo', 7.35, 9.65, 1.0, 2.3, 24.3, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('fondo', 4.8, 5.8, 0.05, 2.3, 24.3, { vidrio: VOSC, marco: MARCO, ny: 2 });
  pano('fondo', 0, W, 2.8, 2.86, 24.31, 'liso', JUNTA);
  for (const z of [4.7, 9.4]) {
    pano('izq', z, z + 0.03, 0, 5.7, -0.005, 'liso', JUNTA);
    pano('der', z, z + 0.03, 0, 5.7, W + 0.005, 'liso', JUNTA);
  }
}
