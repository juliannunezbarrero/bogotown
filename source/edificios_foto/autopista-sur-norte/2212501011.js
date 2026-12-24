export const medidas = { ancho: 14.0, fondo: 28.5, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 14.0, D = 28.4, H = 6.3;
  const PANEL = 0xb9b5a9, JUNTA = 0x918e84, OSCURO = 0x242827;
  const VIDRIO = 0x1b2622, VIDRIO2 = 0x222f2a, CANTO = 0x7f9c8e;
  const NEGRO = 0x2b2727, LAMA = 0x3b3634, GRIS = 0x4b4e4d;
  const xa = 0.06, xb = 13.94;

  // ---------- Main volume ----------
  caja(xa, xb, 0, 6.0, 1.0, D, 'liso', PANEL);
  techo(xa, xb, 1.0, D, 6.02, 'concreto', 0x85857f);
  // parapets
  caja(xa, xa + 0.2, 6.0, H, 1.0, D, 'liso', PANEL);
  caja(xb - 0.2, xb, 6.0, H, 1.0, D, 'liso', PANEL);
  caja(xa + 0.2, xb - 0.2, 6.0, H, D - 0.2, D, 'liso', PANEL);

  // ---------- Glazed front volume, with entrance recess ----------
  const e0 = 5.2, e1 = 7.2, piso = 1.0, dintel = 4.3;
  caja(xa, e0, 0, H - 0.04, 0.06, 1.0, 'liso', OSCURO);
  caja(e1, xb, 0, H - 0.04, 0.06, 1.0, 'liso', OSCURO);
  caja(e0, e1, dintel, H - 0.04, 0.06, 1.0, 'liso', OSCURO);
  caja(e0, e1, 0, piso, 0.0, 1.0, 'concreto', 0x454746);

  // front glass skin
  const izqX = [0.06, 1.75, 3.45, 5.2];
  const derX = [7.2, 8.55, 10.4, 12.15, 13.94];
  const filas = [[4.2, H - 0.04, VIDRIO], [3.2, 4.2, VIDRIO2]];
  function piel(xs, base){
    for (let i = 0; i < xs.length - 1; i++) {
      for (const f of filas) pano('frente', xs[i], xs[i + 1], f[0], f[1], 0.04, 'vidrio', f[2]);
      pano('frente', xs[i], xs[i + 1], base, 3.2, 0.04, 'vidrio', VIDRIO2);
    }
    for (let i = 0; i < xs.length; i++) {
      const x = Math.min(Math.max(xs[i], 0.03), 13.97);
      caja(x - 0.025, x + 0.025, 0, H, 0.0, 0.07, 'metal', CANTO);
      // spider fittings
      for (const y of [1.7, 3.2, 4.2]) {
        caja(Math.max(x - 0.08, 0), Math.min(x + 0.08, W), y - 0.035, y + 0.035, -0.03, 0.05, 'metal', 0xa9afaa);
      }
    }
    const a = xs[0], b = xs[xs.length - 1];
    caja(a, b, 4.185, 4.215, 0.01, 0.07, 'metal', CANTO);
    caja(a, b, 3.19, 3.21, 0.02, 0.07, 'metal', 0x53665d);
    caja(a, b, 0, 0.08, 0.0, 0.07, 'metal', 0x4d5652);
  }
  piel(izqX, 0.08);
  piel(derX, 0.08);
  pano('frente', e0, e1, dintel, H - 0.04, 0.04, 'vidrio', VIDRIO);

  // glass edge running along the top
  caja(0, W, H - 0.06, H, 0.0, 1.0, 'metal', CANTO);

  // glass returns on both sides
  pano('der', 0.07, 1.0, 0.08, H - 0.06, 13.96, 'vidrio', 0x3d5149);
  pano('izq', 0.07, 1.0, 0.08, H - 0.06, 0.04, 'vidrio', 0x3d5149);
  for (const x of [0.0, 13.94]) {
    caja(x, x + 0.06, 0, H, 0.96, 1.03, 'metal', CANTO);
    caja(x, x + 0.06, 4.185, 4.215, 0.05, 1.0, 'metal', CANTO);
  }

  // ---------- Entrance ----------
  ventana('frente', e0 + 0.03, 6.25, piso, dintel - 0.02, 0.99, {vidrio: 0x26312d, marco: 0x4a4f4d, grosor: 0.05, nx: 1, ny: 1});
  ventana('frente', 6.25, e1 - 0.03, piso, dintel - 0.02, 0.99, {vidrio: 0x26312d, marco: 0x4a4f4d, grosor: 0.05, nx: 1, ny: 1});
  caja(6.12, 6.16, 1.7, 2.8, 0.88, 0.99, 'metal', 0xc2c5c2);
  caja(6.34, 6.38, 1.7, 2.8, 0.88, 0.99, 'metal', 0xc2c5c2);
  aviso('frente', 5.5, 6.05, 3.3, 3.52, 0.9, '195-80', {fondo: 0x26312d, tinta: 0xf0f0ec});
  caja(5.45, 6.1, 3.26, 3.56, 0.91, 0.99, 'liso', 0x26312d);
  // pale column supporting the sign volume
  caja(6.62, 6.94, piso, 4.36, 0.02, 0.32, 'concreto', 0xa3a597);

  // entrance steps: dark treads over a recessed base
  const n = 5, huella = 0.28;
  for (let i = 0; i < n; i++) {
    const y = piso * (i + 1) / n;
    const z = -1.4 + huella * i;
    caja(5.45, 7.65, 0, y - 0.07, z + 0.06, z + huella + 0.06 > 0 ? 0 : z + huella + 0.06, 'liso', 0x202222);
    caja(5.35, 7.75, y - 0.07, y, z, Math.min(z + huella + 0.05, 0), 'concreto', 0x5b5d5d);
  }
  // low dark plinth left of the steps
  caja(0.3, 5.35, 0, 0.92, -0.4, 0.0, 'concreto', 0x414443);

  // ---------- Projecting slatted sign volume ----------
  const s0 = 0.4, s1 = 7.25, sy0 = 4.35, sy1 = 6.8, sz = -1.1;
  caja(s0, s1, sy0, 6.2, sz, 0.03, 'liso', NEGRO);
  const nl = 57;
  for (let i = 0; i < nl; i++) {
    const x = s0 + (s1 - s0 - 0.05) * i / (nl - 1);
    caja(x, x + 0.05, sy0, sy1, sz - 0.06, sz, 'metal', LAMA);
  }
  for (let i = 0; i < 9; i++) {
    const z = sz + 0.03 + i * 0.12;
    caja(s1, s1 + 0.04, sy0, sy1, z, z + 0.05, 'metal', LAMA);
    caja(s0 - 0.04, s0, sy0, sy1, z, z + 0.05, 'metal', LAMA);
  }
  // open crown frame
  for (const y of [6.44, 6.74]) {
    caja(s0, s1, y, y + 0.05, sz, sz + 0.05, 'metal', LAMA);
    caja(s0 - 0.04, s0 + 0.03, y, y + 0.05, sz, 0.05, 'metal', LAMA);
    caja(s1 - 0.03, s1 + 0.04, y, y + 0.05, sz, 0.05, 'metal', LAMA);
  }
  for (let i = 0; i <= 5; i++) {
    const x = s0 + 0.05 + (s1 - s0 - 0.15) * i / 5;
    caja(x, x + 0.05, 6.2, 6.79, sz, sz + 0.05, 'metal', LAMA);
    caja(x, x + 0.05, 6.7, 6.75, sz, 0.08, 'metal', LAMA);
    caja(x, x + 0.05, 6.2, 6.75, 0.03, 0.08, 'metal', LAMA);
  }
  // logo
  caja(0.95, 4.55, 4.95, 6.0, sz - 0.08, sz, 'liso', NEGRO);
  aviso('frente', 0.95, 4.55, 4.95, 6.0, sz - 0.09, 'ARISTAS', {fondo: NEGRO, tinta: 0xf4f4f2});

  // ---------- Panelled side walls ----------
  for (const lado of ['der', 'izq']) {
    const p = lado === 'der' ? 13.955 : 0.045;
    for (const y of [1.25, 2.5, 3.75, 5.0]) pano(lado, 1.03, D, y - 0.02, y + 0.02, p, 'liso', JUNTA);
    for (let i = 1; i < 9; i++) {
      const z = 1.0 + i * (D - 1.0) / 9;
      pano(lado, z - 0.015, z + 0.015, 0, H, p, 'liso', JUNTA);
    }
    pano(lado, 1.03, D, 0, 0.2, p, 'concreto', 0x77766f);
  }
  // metal copings
  caja(0.02, 0.3, H, H + 0.05, 1.0, D, 'metal', 0x9a9b95);
  caja(13.7, 13.98, H, H + 0.05, 1.0, D, 'metal', 0x9a9b95);
  caja(0.3, 13.7, H, H + 0.05, D - 0.24, D, 'metal', 0x9a9b95);
  // small dark cabinet on the right wall
  caja(13.94, 13.99, 0.7, 2.0, 6.2, 6.7, 'metal', 0x303433);

  // ---------- Back ----------
  for (const y of [1.25, 2.5, 3.75, 5.0]) pano('fondo', xa, xb, y - 0.02, y + 0.02, D + 0.01, 'liso', JUNTA);
  caja(1.2, 4.2, 0, 3.0, D, D + 0.05, 'metal', GRIS);
  for (let i = 1; i < 8; i++) pano('fondo', 1.2, 4.2, i * 0.375 - 0.015, i * 0.375 + 0.015, D + 0.06, 'metal', 0x343736);
  caja(5.4, 6.4, 0, 2.2, D, D + 0.05, 'metal', GRIS);
  for (let i = 0; i < 3; i++) {
    const x = 7.4 + i * 2.0;
    ventana('fondo', x, x + 1.6, 3.95, 4.85, D + 0.01, {vidrio: 0x2a3733, marco: 0x4a4f4d, grosor: 0.05, nx: 2, ny: 1});
  }

  // ---------- Roof equipment ----------
  caja(9.2, 10.6, 6.0, 6.7, 14.0, 15.2, 'metal', 0xa5a8a5);
  caja(11.0, 12.4, 6.0, 6.7, 14.0, 15.2, 'metal', 0xa5a8a5);
  for (const x of [9.35, 11.15]) {
    for (let i = 0; i < 4; i++) pano('frente', x, x + 1.1, 6.15 + i * 0.12, 6.2 + i * 0.12, 13.98, 'metal', 0x5d605e);
  }
  for (let i = 0; i < 3; i++) {
    const z = 6 + i * 7;
    caja(3.2, 5.2, 6.0, 6.2, z, z + 1.6, 'metal', 0x8f938f);
    techo(3.3, 5.1, z + 0.1, z + 1.5, 6.22, 'vidrio', 0x6f8580);
  }
}
