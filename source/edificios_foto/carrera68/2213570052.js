export const medidas = { ancho: 12, fondo: 34, alto: 6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xc4202b, NEGRO = 0x2b2c2f, BLANCO = 0xf1f0ec, GRIS = 0xb9b8b2, SOF = 0xcfcbc2;
  const Y0 = 4.85, YR = 5.62, Y1 = 6.0, YD = 5.6;

  // ---------- canopy: decks and soffits following the lot outline ----------
  const zonas = [
    [[1.6, 0.05], [6.35, 0.35], [10.95, 9.55], [1.55, 9.55]],
    [[1.55, 9.55], [10.95, 9.55], [10.95, 16.45], [1.5, 16.5]],
    [[0.05, 16.5], [12, 16.45], [12, 25.6], [0.1, 25.6]],
    [[4.5, 25.6], [12, 25.6], [12, 33.9], [4.5, 33.95]]
  ];
  for (const q of zonas) {
    const a = q.map(p => [p[0], YD, p[1]]);
    cuad(a[0], a[1], a[2], a[3], 'concreto', 0x77777a);
    const b = q.map(p => [p[0], Y0, p[1]]);
    cuad(b[0], b[1], b[2], b[3], 'metal', SOF);
  }
  // inner body of the canopy
  caja(2.0, 6.2, 4.88, 5.55, 1.0, 17.2, 'liso', NEGRO);
  caja(0.5, 11.5, 4.88, 5.55, 17.0, 25.2, 'liso', NEGRO);
  caja(5.0, 11.5, 4.88, 5.55, 25.0, 33.4, 'liso', NEGRO);

  // ---------- fascia ----------
  const borde = (a, b, frontal) => {
    const f = (y0, y1, c) => cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'liso', c);
    if (frontal) {
      f(Y0, 5.42, 0x303135);
      f(5.42, Y1, NEGRO);
    } else {
      f(Y0, YR, ROJO);
      f(YR, Y1, NEGRO);
    }
  };
  borde([1.6, 0.05], [6.35, 0.35], true);
  borde([6.35, 0.35], [10.95, 9.55], false);
  borde([10.95, 9.55], [10.95, 16.45], false);
  borde([10.95, 16.45], [12, 16.45], false);
  borde([12, 16.45], [12, 33.9], false);
  borde([12, 33.9], [4.5, 33.95], false);
  borde([4.5, 33.95], [4.5, 25.6], false);
  borde([4.5, 25.6], [0.1, 25.6], false);
  borde([0.1, 25.6], [0.05, 16.5], false);
  borde([0.05, 16.5], [1.5, 16.5], false);
  borde([1.5, 16.5], [1.6, 0.05], false);

  // ---------- drawing on any vertical plane (letters and star) ----------
  const plano = (ax, az, bx, bz, off) => {
    const L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L;
    return (s, y) => [ax + ux * s + uz * off, y, az + uz * s - ux * off];
  };
  const trazo = (P, s0, y0, s1, y1, w, c) => {
    const L = Math.hypot(s1 - s0, y1 - y0), nx = -(y1 - y0) / L * w / 2, ny = (s1 - s0) / L * w / 2;
    cuad(P(s0 - nx, y0 - ny), P(s1 - nx, y1 - ny), P(s1 + nx, y1 + ny), P(s0 + nx, y0 + ny), 'liso', c);
  };
  const letras = {
    T: [[0, .92, 1, .92], [.5, 0, .5, .9]],
    E: [[.1, 0, .1, 1], [.1, .92, .95, .92], [.1, .5, .85, .5], [.1, .08, .95, .08]],
    X: [[.05, 0, .95, 1], [.05, 1, .95, 0]],
    A: [[.03, 0, .5, 1], [.97, 0, .5, 1], [.22, .32, .78, .32]],
    C: [[.1, .1, .1, .9], [.1, .92, .95, .92], [.1, .08, .95, .08]],
    O: [[.1, .05, .1, .95], [.9, .05, .9, .95], [.1, .92, .9, .92], [.1, .08, .9, .08]]
  };
  const P = plano(6.35, 0.35, 10.95, 9.55, 0.03);
  'TEXACO'.split('').forEach((ch, i) => {
    const s = 0.65 + i * 0.6;
    for (const t of letras[ch]) trazo(P, s + t[0] * 0.44, 4.97 + t[1] * 0.52, s + t[2] * 0.44, 4.97 + t[3] * 0.52, 0.1, BLANCO);
  });
  const logo = (Q, s, y, r) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2, k = 0.86;
      cuad(Q(s + r * Math.cos(a), y + r * Math.sin(a)), Q(s + r * Math.cos(b), y + r * Math.sin(b)),
        Q(s + r * k * Math.cos(b), y + r * k * Math.sin(b)), Q(s + r * k * Math.cos(a), y + r * k * Math.sin(a)), 'liso', BLANCO);
    }
    for (let i = 0; i < 5; i++) {
      const a = Math.PI / 2 + i * Math.PI * 2 / 5, d = Math.PI / 5, m = r * 0.32, R = r * 0.82;
      cuad(Q(s, y), Q(s + m * Math.cos(a - d), y + m * Math.sin(a - d)), Q(s + R * Math.cos(a), y + R * Math.sin(a)),
        Q(s + m * Math.cos(a + d), y + m * Math.sin(a + d)), 'liso', BLANCO);
    }
  };
  logo(plano(1.6, 0.05, 6.35, 0.35, 0.03), 4.2, 5.42, 0.33);

  // ---------- red flared pillars with pumps ----------
  const surtidor = (x0, x1, z0, z1) => {
    caja(x0, x1, 0.1, 0.75, z0, z1, 'liso', BLANCO);
    caja(x0, x1, 0.75, 1.75, z0, z1, 'liso', 0x25262a);
    caja(x0, x1, 1.75, 2.1, z0, z1, 'liso', ROJO);
    ventana('frente', x0 + 0.08, x1 - 0.08, 1.15, 1.7, z0, { vidrio: 0x3a4650, marco: 0xd8d8d4, grosor: 0.05, saliente: 0.04 });
    ventana('fondo', x0 + 0.08, x1 - 0.08, 1.15, 1.7, z1, { vidrio: 0x3a4650, marco: 0xd8d8d4, grosor: 0.05, saliente: 0.04 });
    for (let i = 0; i < 3; i++) {
      const x = x0 + 0.14 + i * (x1 - x0 - 0.36) / 2;
      caja(x, x + 0.08, 0.7, 1.05, z0 - 0.07, z0 + 0.02, 'liso', i === 1 ? 0x2f7a45 : ROJO);
      caja(x, x + 0.08, 0.7, 1.05, z1 - 0.02, z1 + 0.07, 'liso', i === 1 ? 0x2f7a45 : ROJO);
    }
  };
  const pilar = (x0, z0, num) => {
    const x1 = x0 + 1.75, z1 = z0 + 0.9, n = 7;
    caja(x0 - 0.2, x1 + 0.2, 0, 0.15, z0 - 0.75, z1 + 0.75, 'concreto', 0xb5b2a9);
    caja(x0 + 0.05, x1 - 0.75, 0.1, 4.9, z0 + 0.05, z1 - 0.05, 'liso', ROJO);
    const e = t => x1 - 0.6 * Math.pow(1 - t, 1.6);
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const ya = 0.12 + t0 * (Y0 - 0.12), yb = 0.12 + t1 * (Y0 - 0.12);
      const ea = e(t0), eb = e(t1);
      const wa = 0.03 + 0.17 * (1 - t0), wb = 0.03 + 0.17 * (1 - t1);
      for (const z of [z0, z1]) {
        cuad([x0, ya, z], [ea - wa, ya, z], [eb - wb, yb, z], [x0, yb, z], 'liso', ROJO);
        cuad([ea - wa, ya, z], [ea, ya, z], [eb, yb, z], [eb - wb, yb, z], 'liso', BLANCO);
      }
      cuad([ea, ya, z0], [ea, ya, z1], [eb, yb, z1], [eb, yb, z0], 'liso', ROJO);
    }
    pano('izq', z0, z1, 0.12, Y0, x0, 'liso', ROJO);
    logo(plano(x0, z0, x1, z0, 0.02), 0.62, 4.4, 0.17);
    aviso('frente', x0 + 0.85, x0 + 1.5, 4.28, 4.52, z0 - 0.02, 'TEXACO', { fondo: ROJO, tinta: BLANCO });
    aviso('frente', x0 + 0.55, x0 + 1.05, 2.3, 2.95, z0 - 0.02, num, { fondo: ROJO, tinta: BLANCO });
    aviso('fondo', x0 + 0.55, x0 + 1.05, 2.3, 2.95, z1 + 0.02, num, { fondo: ROJO, tinta: BLANCO });
    surtidor(x0 + 0.35, x0 + 1.35, z0 - 0.5, z0 + 0.02);
    surtidor(x0 + 0.35, x0 + 1.35, z1 - 0.02, z1 + 0.5);
    // protective bollards
    for (const x of [x0 - 0.12, x1]) for (const z of [z0 - 0.68, z1 + 0.56])
      caja(x, x + 0.12, 0.1, 1.0, z, z + 0.12, 'liso', ROJO);
  };
  pilar(2.15, 3.2, '8');
  pilar(5.45, 3.2, '7');
  pilar(2.15, 12.2, '6');
  pilar(6.7, 12.2, '5');

  // ---------- slim grey columns of the rear half ----------
  for (const c of [[1.0, 17.6], [4.9, 17.6], [10.9, 17.6], [1.0, 24.4], [5.2, 24.4], [10.9, 24.4], [5.2, 32.4], [10.9, 32.4]]) {
    caja(c[0] - 0.3, c[0] + 0.6, 0, 0.18, c[1] - 0.3, c[1] + 0.6, 'concreto', 0xaaa79e);
    caja(c[0], c[0] + 0.3, 0.1, 4.9, c[1], c[1] + 0.3, 'metal', GRIS);
  }

  // ---------- blue and yellow service kiosk ----------
  const AZUL = 0x24386e, AMAR = 0xe0a92a;
  // island kerb joining the kiosk base to the columns before and behind it
  caja(0.8, 1.5, 0, 0.14, 17.5, 24.6, 'concreto', 0xaaa79e);
  // slim posts tying the kiosk roof to the canopy
  for (const x of [1.3, 3.1]) caja(x, x + 0.2, 3.0, 4.95, 20.65, 20.85, 'metal', GRIS);
  caja(0.5, 4.2, 0, 0.18, 18.9, 22.6, 'concreto', 0x46597f);
  caja(1.0, 3.6, 0.1, 2.5, 19.5, 22.0, 'liso', AZUL);
  caja(0.85, 3.75, 2.5, 3.1, 19.3, 22.2, 'liso', AZUL);
  for (const x of [0.88, 3.52]) for (const z of [19.35, 21.95])
    caja(x, x + 0.2, 0.1, 2.52, z, z + 0.2, 'liso', AMAR);
  ventana('frente', 1.2, 3.4, 0.35, 2.4, 19.5, { vidrio: 0x46606e, marco: AMAR, nx: 3 });
  ventana('izq', 19.8, 21.7, 0.9, 2.4, 1.0, { vidrio: 0x46606e, marco: AMAR, nx: 2 });
  ventana('der', 19.8, 21.7, 0.9, 2.4, 3.6, { vidrio: 0x46606e, marco: AMAR, nx: 2 });
  pano('fondo', 1.8, 2.8, 0.18, 2.3, 22.02, 'metal', 0x8b8f94);
  pano('frente', 0.85, 3.75, 2.5, 2.6, 19.28, 'liso', AMAR);
  pano('izq', 19.3, 22.2, 2.5, 2.6, 0.83, 'liso', AMAR);
  for (const x of [0.55, 3.95]) caja(x, x + 0.15, 0.1, 1.0, 18.95, 19.1, 'liso', AMAR);

  // ---------- soffit: panel joints and light fixtures ----------
  const luz = (x, z) => caja(x - 0.3, x + 0.3, 4.77, 4.9, z - 0.3, z + 0.3, 'liso', 0xfbfaf2);
  for (const z of [2, 6.5, 10.2, 15]) { luz(2.8, z); luz(5.7, z); }
  for (const z of [10.2, 15]) luz(9.2, z);
  for (const z of [18.6, 22.8]) for (const x of [2.3, 6.8, 9.6]) luz(x, z);
  for (const z of [27, 30.8]) for (const x of [6.8, 9.6]) luz(x, z);
  for (let z = 1; z < 16.4; z += 1.2) caja(1.75, 6.3, 4.835, 4.87, z, z + 0.03, 'liso', 0x9b978e);
  for (let z = 17; z < 25.4; z += 1.2) caja(0.3, 11.8, 4.835, 4.87, z, z + 0.03, 'liso', 0x9b978e);
  for (let z = 26; z < 33.6; z += 1.2) caja(4.7, 11.8, 4.835, 4.87, z, z + 0.03, 'liso', 0x9b978e);
}
