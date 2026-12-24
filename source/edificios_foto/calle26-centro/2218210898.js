export const medidas = { ancho: 19.7, fondo: 12.8, alto: 19.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xf1eadd, CREMA = 0xe9d7b4, OCRE = 0xd8a75f, ROJO = 0xad544d;
  const MARCO = 0x5c3029, VIDRIO = 0x4a4b4e, REJA = 0x6d4c37, TEAL = 0x70b4bd;
  const JUNTA = 0xd5cbb9, TECHO = 0x8d8780, REMATE = 0xb9a88f, GRISV = 0x5d7486;

  // ---------- helpers ----------
  function vent(a0, a1, y0, y1, p, lados) {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VIDRIO, marco: MARCO, grosor: 0.07, saliente: 0.06});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.09, y0, p - 0.1, p, 'liso', 0x7a3a30);
    if (lados) {
      const w = (a1 - a0) * 0.13;
      caja(a0 + w, a0 + w + 0.05, y0, y1, p - 0.06, p, 'metal', MARCO);
      caja(a1 - w - 0.05, a1 - w, y0, y1, p - 0.06, p, 'metal', MARCO);
    }
  }
  function persiana(a0, a1, y0, y1, p) {
    const n = 11, h = (y1 - y0 - 0.14) / n;
    for (let i = 0; i < n; i++) {
      const y = y0 + 0.07 + i * h;
      pano('frente', a0 + 0.07, a1 - 0.07, y, y + h * 0.62, p - 0.05, 'liso', 0x77604e);
    }
  }
  function reja(a0, a1, y0, y1, p, nx, ny) {
    const q = p - 0.13, t = 0.035;
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.05, y0, q, p, 'metal', REJA);
    caja(a0 - 0.05, a1 + 0.05, y1, y1 + 0.05, q, p, 'metal', REJA);
    caja(a0 - 0.05, a0, y0, y1, q, p, 'metal', REJA);
    caja(a1, a1 + 0.05, y0, y1, q, p, 'metal', REJA);
    const dx = (a1 - a0) / nx, dy = (y1 - y0) / ny;
    for (let i = 1; i < nx; i++) pano('frente', a0 + i * dx - t / 2, a0 + i * dx + t / 2, y0, y1, q, 'metal', REJA);
    for (let j = 1; j < ny; j++) pano('frente', a0, a1, y0 + j * dy - t / 2, y0 + j * dy + t / 2, q, 'metal', REJA);
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const x = a0 + i * dx, y = y0 + j * dy;
      if ((i + j) % 2 === 0) {
        const mx = dx * 0.25, my = dy * 0.25;
        pano('frente', x + mx, x + dx - mx, y + my, y + my + t, q, 'metal', REJA);
        pano('frente', x + mx, x + dx - mx, y + dy - my - t, y + dy - my, q, 'metal', REJA);
        pano('frente', x + mx, x + mx + t, y + my, y + dy - my, q, 'metal', REJA);
        pano('frente', x + dx - mx - t, x + dx - mx, y + my, y + dy - my, q, 'metal', REJA);
      } else {
        pano('frente', x, x + dx, y + dy / 2 - t / 2, y + dy / 2 + t / 2, q, 'metal', REJA);
      }
    }
  }

  // ---------- LEFT WING ----------
  caja(0, 7.7, 0, 2.5, 1.2, 9, 'concreto', 0xd9c7a4);
  caja(2.9, 7.7, 2.5, 11.75, 0.15, 9, 'liso', BLANCO);
  caja(0, 2.9, 2.35, 12.45, 0, 3.2, 'liso', ROJO);
  caja(0, 2.9, 2.5, 11.75, 3.2, 9, 'liso', CREMA);
  caja(0, 7.2, 0, 11.75, 9, 12.8, 'liso', CREMA);
  // ochre courtyard wall
  pano('der', 0.17, 5.8, 2.5, 11.75, 7.71, 'liso', OCRE);
  pano('der', 1.2, 5.8, 0, 2.5, 7.71, 'liso', OCRE);
  for (const y of [5.95, 8.8]) pano('der', 0.17, 5.8, y, y + 0.04, 7.72, 'liso', 0xb98a4c);
  // parapets
  caja(7.45, 7.7, 11.75, 12.5, 0.15, 9, 'liso', OCRE);
  caja(7.43, 7.72, 12.5, 12.56, 0.15, 9, 'liso', 0x7d6248);
  caja(0, 0.2, 11.75, 12.45, 3.2, 12.8, 'liso', CREMA);
  caja(0.2, 7.2, 11.75, 12.45, 12.6, 12.8, 'liso', CREMA);
  caja(7, 7.2, 11.75, 12.45, 9, 12.6, 'liso', CREMA);
  caja(0, 2.95, 12.45, 12.51, 0, 3.2, 'liso', 0x8d5a50);
  techo(2.9, 7.45, 0.4, 9, 11.77, 'concreto', TECHO);
  techo(0.2, 7, 3.2, 12.6, 11.77, 'concreto', TECHO);
  // terrace posts and glass
  caja(2.9, 3.1, 11.75, 12.5, 0.15, 0.4, 'liso', BLANCO);
  caja(4.35, 4.7, 11.75, 12.5, 0.15, 0.4, 'liso', BLANCO);
  caja(7.3, 7.7, 11.75, 12.5, 0.15, 0.4, 'liso', BLANCO);
  baranda('frente', 3.1, 4.35, 11.75, 0.25, {alto: 0.7, color: 0x5b5f63, vidrio: GRISV});
  baranda('frente', 4.7, 7.3, 11.75, 0.25, {alto: 0.7, color: 0x5b5f63, vidrio: GRISV});
  pano('frente', 2.9, 7.7, 11.62, 11.75, 0.135, 'liso', REMATE);
  for (const y of [5.95, 8.8]) {
    pano('frente', 2.9, 7.7, y, y + 0.04, 0.135, 'liso', JUNTA);
    pano('frente', 0, 2.9, y, y + 0.04, -0.015, 'liso', 0x8f433d);
  }
  // red bay windows
  vent(0.45, 2.45, 9.55, 11.15, 0, true);
  vent(0.45, 2.45, 6.75, 8.4, 0, true);
  vent(0.45, 2.45, 3.85, 5.5, 0, false);
  reja(0.45, 2.45, 3.85, 5.5, 0, 6, 5);
  // white part windows
  vent(3.15, 4.25, 9.55, 11.15, 0.15, false);
  vent(4.75, 7.05, 9.55, 11.15, 0.15, true);
  vent(3.15, 4.25, 7.6, 8.4, 0.15, false);
  vent(4.75, 7.05, 6.75, 8.4, 0.15, true);
  vent(3.15, 4.25, 4.7, 5.5, 0.15, false);
  reja(3.15, 4.25, 4.7, 5.5, 0.15, 4, 3);
  vent(4.75, 7.05, 3.85, 5.5, 0.15, false);
  reja(4.75, 7.05, 3.85, 5.5, 0.15, 7, 5);
  // recessed ground floor: blue door and stone cladding
  caja(0.5, 1.6, 0, 2.2, 1.12, 1.2, 'metal', 0x1f4f9c);
  caja(0.42, 0.5, 0, 2.28, 1.1, 1.2, 'liso', 0xe6e2d8);
  caja(1.6, 1.68, 0, 2.28, 1.1, 1.2, 'liso', 0xe6e2d8);
  rejilla(1.9, 7.6, 0.1, 2.3, 8, 4, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 1.18, 'concreto', (i + j) % 2 ? 0xc9b48f : 0xd3c09c);
  }, {margenX: 0.03, margenY: 0.03});
  // side street windows (inferred)
  for (const [y0, y1] of [[3.85, 5.5], [6.75, 8.4], [9.55, 11.15]])
    for (const z of [4.2, 7.2, 10.2])
      ventana('izq', z, z + 1.8, y0, y1, 0, {vidrio: VIDRIO, marco: MARCO, nx: 2});

  // ---------- CENTRE (split-level, set back) ----------
  caja(7.7, 13.7, 0, 14.1, 5.8, 9, 'liso', CREMA);
  techo(7.7, 13.7, 5.8, 6.8, 14.12, 'concreto', TECHO);
  caja(7.7, 13.7, 14.1, 14.2, 5.75, 5.95, 'liso', REMATE);
  caja(7.7, 12.7, 14.1, 15.8, 6.8, 9, 'liso', 0xe6d5b3);
  caja(7.65, 12.75, 15.8, 15.9, 6.75, 9, 'concreto', 0xa8987f);
  for (const [y0, y1] of [[3.45, 5.35], [6.35, 8.25], [9.2, 11.1], [12, 13.75]]) {
    for (const [a0, a1] of [[8.3, 10.35], [11.4, 13.4]]) {
      vent(a0, a1, y0, y1, 5.8, false);
      caja(a0, a1, y0 + 0.5, y0 + 0.55, 5.74, 5.8, 'metal', MARCO);
      caja(a0 + 0.65, a0 + 0.7, y0, y1, 5.74, 5.8, 'metal', MARCO);
    }
  }
  // entrance and ground floor grille
  caja(10.7, 11.9, 0, 2.35, 5.7, 5.8, 'metal', 0x5a3a30);
  pano('frente', 10.8, 11.26, 0.9, 2.2, 5.69, 'vidrio', 0x3c4144);
  pano('frente', 11.34, 11.8, 0.9, 2.2, 5.69, 'vidrio', 0x3c4144);
  ventana('frente', 7.9, 9.4, 0.3, 2.35, 5.8, {vidrio: 0x45474a, marco: 0x6b625a, nx: 5, ny: 3});

  // courtyard: low wall, tie beam and tall bar screen
  caja(12.8, 13.7, 0, 2.6, 1.2, 5.8, 'liso', BLANCO);
  caja(7.7, 13.7, 2.6, 2.85, 1.2, 1.45, 'liso', CREMA);
  caja(7.7, 13.7, 11.1, 11.55, 1.15, 1.6, 'liso', 0xe2c08a);
  pano('frente', 7.7, 13.7, 11.47, 11.55, 1.135, 'liso', 0xa98a62);
  const BAR = 0x9a6a45;
  for (const y of [4.9, 7.1, 9.2]) caja(7.7, 13.7, y, y + 0.05, 1.3, 1.35, 'metal', BAR);
  for (let i = 0; i <= 30; i++) {
    const x = 7.8 + i * 0.193;
    caja(x, x + 0.035, 2.85, 9.3, 1.27, 1.305, 'metal', BAR);
  }

  // ---------- RIGHT WING ----------
  caja(13.7, 19.6, 0, 2.5, 1.2, 8.8, 'liso', BLANCO);
  caja(13.7, 19.6, 2.5, 11.75, 0.4, 8.8, 'liso', BLANCO);
  pano('izq', 0.42, 5.8, 2.5, 11.75, 13.69, 'liso', 0xe0b97c);
  pano('frente', 13.7, 19.6, 2.25, 2.5, 1.185, 'liso', 0xd99a63);
  techo(13.9, 19.4, 0.6, 8.6, 11.77, 'concreto', TECHO);
  caja(19.4, 19.6, 11.75, 12.5, 0.4, 8.8, 'liso', TEAL);
  caja(13.7, 13.9, 11.75, 12.5, 0.4, 8.8, 'liso', 0xe0b97c);
  caja(13.9, 19.4, 11.75, 12.5, 8.6, 8.8, 'liso', CREMA);
  caja(19.37, 19.63, 12.5, 12.56, 0.4, 8.8, 'liso', 0x75695a);
  caja(13.68, 13.92, 12.5, 12.56, 0.4, 8.8, 'liso', 0x75695a);
  for (const [a, b] of [[13.7, 14], [16.32, 16.75], [19.2, 19.6]]) {
    caja(a, b, 11.75, 12.5, 0.4, 0.65, 'liso', BLANCO);
    pano('frente', a, b, 12.4, 12.5, 0.385, 'liso', REMATE);
  }
  baranda('frente', 14, 16.32, 11.75, 0.5, {alto: 0.68, color: 0x5b5f63, vidrio: GRISV});
  baranda('frente', 16.75, 19.2, 11.75, 0.5, {alto: 0.68, color: 0x5b5f63, vidrio: GRISV});
  pano('frente', 13.7, 19.6, 11.6, 11.75, 0.385, 'liso', REMATE);
  for (const y of [5.95, 8.8]) pano('frente', 13.7, 19.6, y, y + 0.04, 0.385, 'liso', JUNTA);
  for (const [a0, a1] of [[14.1, 16.3], [16.8, 19.25]]) {
    vent(a0, a1, 9.55, 11.15, 0.4, false);
    persiana(a0, a1, 9.55, 11.15, 0.4);
    vent(a0, a1, 6.75, 8.4, 0.4, true);
    vent(a0, a1, 3.85, 5.55, 0.4, false);
    reja(a0, a1, 3.85, 5.55, 0.4, 8, 6);
  }
  for (const [a0, a1] of [[14.6, 16.5], [16.75, 18.95]]) {
    vent(a0, a1, 1.15, 2.4, 1.2, false);
    reja(a0, a1, 1.15, 2.4, 1.2, 7, 4);
  }

  // ---------- MURAL on the right party wall ----------
  const X = 19.6;
  function trazo(z0, y0, z1, y1, w, k, color) {
    const dz = z1 - z0, dy = y1 - y0, l = Math.sqrt(dz * dz + dy * dy);
    const nz = -dy / l * w / 2, ny = dz / l * w / 2, x = X + k;
    cuad([x, y0 + ny, z0 + nz], [x, y1 + ny, z1 + nz], [x, y1 - ny, z1 - nz], [x, y0 - ny, z0 - nz], 'liso', color);
  }
  function elipse(cz, cy, rz, ry, k, color, n) {
    for (let i = 0; i < n; i++) {
      const t0 = -Math.PI / 2 + Math.PI * i / n, t1 = -Math.PI / 2 + Math.PI * (i + 1) / n;
      const y0 = cy + ry * Math.sin(t0), y1 = cy + ry * Math.sin(t1);
      const w0 = rz * Math.cos(t0), w1 = rz * Math.cos(t1), x = X + k;
      cuad([x, y0, cz - w0], [x, y0, cz + w0], [x, y1, cz + w1], [x, y1, cz - w1], 'liso', color);
    }
  }
  pano('der', 0.4, 8.8, 2.5, 12.5, X + 0.012, 'liso', TEAL);
  pano('der', 1.2, 8.8, 0, 2.5, X + 0.012, 'liso', 0x3f7f84);
  // clouds
  elipse(1.7, 7.4, 1.2, 0.9, 0.022, 0xa9d0d3, 8);
  elipse(2.6, 6.3, 1.6, 0.8, 0.022, 0xb8d6d6, 8);
  elipse(1.3, 9.0, 0.7, 0.7, 0.022, 0x9ccacf, 8);
  elipse(7.7, 7.2, 0.9, 0.6, 0.022, 0x8cc3c9, 8);
  // block joints
  for (let y = 3.2; y < 12.3; y += 0.9) pano('der', 0.4, 8.8, y, y + 0.02, X + 0.026, 'liso', 0x5c9fa9);
  // shoulders, neck, face
  elipse(5.4, 4.5, 2.1, 1.5, 0.032, 0x8a6a58, 10);
  pano('der', 4.75, 5.75, 5.3, 7, X + 0.038, 'liso', 0x4c342e);
  elipse(5.2, 7.35, 0.95, 1.45, 0.044, 0x5d4038, 12);
  elipse(5.5, 7.25, 0.55, 1.1, 0.05, 0x7a574a, 10);
  trazo(4.75, 7.6, 5.15, 7.55, 0.09, 0.056, 0x1d1719);
  trazo(5.5, 7.55, 5.9, 7.6, 0.09, 0.056, 0x1d1719);
  trazo(5.35, 7.5, 5.45, 7.0, 0.07, 0.056, 0x3d2925);
  trazo(5.1, 6.6, 5.65, 6.6, 0.15, 0.056, 0x9a4b4a);
  elipse(4.25, 6.8, 0.14, 0.2, 0.05, 0xd8b45a, 6);
  // hair: cap, band and big bun
  elipse(5.1, 8.4, 1.0, 0.6, 0.056, 0x1b1d24, 8);
  elipse(4.75, 10.4, 2.2, 1.95, 0.062, 0x17191f, 16);
  trazo(4.1, 8.75, 5.8, 8.75, 0.32, 0.068, 0x8b93a8);
  trazo(4.1, 8.65, 5.8, 8.9, 0.08, 0.074, 0xd8dbe4);
  for (let i = -4; i <= 4; i++) trazo(4.85 + i * 0.13, 8.95, 4.75 + i * 0.4, 11.5 - Math.abs(i) * 0.14, 0.045, 0.069, 0x555b69);
  // raised hand
  trazo(8.0, 3.2, 8.25, 5.0, 0.4, 0.032, 0x6d4c40);
  for (let i = 0; i < 4; i++) trazo(8.05 + i * 0.14, 4.9, 7.95 + i * 0.2, 5.6, 0.1, 0.038, 0x6d4c40);
  // blue graffiti lettering
  const azul = [
    [0.8, 5.0, 2.3, 5.0], [1.6, 5.0, 1.2, 2.9], [2.3, 5.0, 1.7, 4.0], [1.7, 4.0, 2.7, 2.9],
    [3.0, 4.9, 4.5, 4.9], [3.7, 4.9, 3.5, 2.8],
    [4.8, 2.8, 4.9, 4.8], [4.9, 4.8, 5.5, 3.7], [5.5, 3.7, 6.1, 4.8], [6.1, 4.8, 6.2, 2.8],
    [6.7, 4.6, 7.3, 4.7], [6.9, 4.6, 6.8, 2.8], [6.8, 2.9, 7.7, 2.9]
  ];
  for (const s of azul) trazo(s[0], s[1], s[2], s[3], 0.62, 0.076, 0x2a2450);
  for (const s of azul) trazo(s[0], s[1], s[2], s[3], 0.4, 0.084, 0x5a7fd0);
  for (const s of azul) trazo(s[0] + 0.06, s[1], s[2] + 0.06, s[3], 0.08, 0.091, 0xa9c3f0);
  // yellow graffiti lettering, foliage and flowers
  for (let i = 0; i < 9; i++) {
    const z = 1.6 + i * 0.85;
    trazo(z, 0.1, z - 0.25, 1.9 + (i % 3) * 0.25, 0.4, 0.032, i % 2 ? 0x4f8a4a : 0x2f6a4c);
  }
  const amar = [
    [1.9, 0.35, 2.6, 2.1], [2.6, 2.1, 3.3, 2.1], [2.2, 0.35, 3.3, 0.45],
    [3.8, 2.2, 3.7, 0.4], [3.7, 0.4, 4.6, 0.4],
    [4.9, 0.35, 5.3, 2.1], [5.3, 2.1, 5.8, 0.35], [5.0, 1.0, 5.7, 1.0],
    [6.1, 2.1, 6.5, 0.4], [6.5, 0.4, 6.9, 2.1],
    [8.2, 2.0, 7.4, 1.9], [7.4, 1.9, 7.5, 1.2], [7.5, 1.2, 8.2, 1.1], [8.2, 1.1, 8.1, 0.4], [8.1, 0.4, 7.3, 0.4]
  ];
  for (const s of amar) trazo(s[0], s[1], s[2], s[3], 0.56, 0.076, 0x5a4a1e);
  for (const s of amar) trazo(s[0], s[1], s[2], s[3], 0.38, 0.084, 0xd6b53c);
  for (const [z, y] of [[1.75, 2.35], [7.9, 2.55]]) {
    for (let i = 0; i < 5; i++) {
      const t = i * Math.PI * 2 / 5;
      elipse(z + 0.24 * Math.cos(t), y + 0.24 * Math.sin(t), 0.18, 0.18, 0.088, 0xe9dde0, 5);
    }
    elipse(z, y, 0.13, 0.13, 0.095, 0xd98a4a, 5);
  }

  // ---------- BACK BLOCK ----------
  caja(10.7, 16.4, 0, 12.4, 8.8, 12.8, 'liso', OCRE);
  caja(10.7, 16.4, 12.4, 12.48, 8.8, 12.8, 'concreto', 0x9c8a70);
  techo(10.9, 16.2, 9, 12.6, 12.5, 'concreto', TECHO);
  for (const [y0, y1] of [[1.1, 2.3], [3.85, 5.5], [6.75, 8.4], [9.55, 11.15]]) {
    for (const [a0, a1] of [[1, 3], [4.3, 6.3], [11.3, 13.2], [14, 15.9]])
      ventana('fondo', a0, a1, y0, y1, 12.8, {vidrio: VIDRIO, marco: MARCO, nx: 2});
    ventana('der', 10, 11.6, y0, y1, 16.4, {vidrio: VIDRIO, marco: MARCO, nx: 2});
    ventana('fondo', 8.4, 9.8, y0, y1, 9, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  }

  // ---------- ROOFTOP DETAILS ----------
  for (const [x, z] of [[16.5, 1.6], [16.5, 7], [3.6, 1.6]]) {
    caja(x, x + 0.06, 11.75, 12.95, z, z + 0.06, 'metal', 0x4a4a4a);
    caja(x - 0.15, x + 0.21, 12.95, 13.1, z - 0.15, z + 0.21, 'metal', 0x4a4a4a);
  }
  // flagpole and Colombian flag
  caja(10.62, 10.68, 15.85, 19.6, 7.2, 7.26, 'metal', 0x77797c);
  const fl = [[10.67, 0, 7.23], [11.25, -0.18, 7.4], [11.95, -0.42, 7.2]];
  for (const [t, b, c] of [[19.5, 18.85, 0xf2cc2e], [18.85, 18.5, 0x24479a], [18.5, 18.15, 0xc22c36]])
    for (let i = 0; i < 2; i++) {
      const p = fl[i], q = fl[i + 1];
      cuad([p[0], b + p[1], p[2]], [q[0], b + q[1], q[2]], [q[0], t + q[1], q[2]], [p[0], t + p[1], p[2]], 'liso', c);
    }
}
