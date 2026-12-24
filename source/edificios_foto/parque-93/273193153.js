export const medidas = { ancho: 8.0, fondo: 4.8, alto: 6.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1b1b1d, GRIS = 0x5d636b, GRIS2 = 0x717983, LAMINA = 0xa9adb0;
  const BLANCO = 0xd6d7d3, NARANJA = 0xa8582c, CREMA = 0xdcdccb, BEIGE = 0xb7a88c;

  // Oblique left side: s = distance from the front corner, d = inward from the lot line
  const q = (s, y, d) => [1.5 - 0.298 * s + 0.954 * d, y, 0.954 * s + 0.298 * d];
  const lado = (s0, s1, y0, y1, d, m, c) =>
    cuad(q(s1, y0, d), q(s0, y0, d), q(s0, y1, d), q(s1, y1, d), m, c);
  const bloque = (s0, s1, y0, y1, d0, d1, m, c) => {
    lado(s0, s1, y0, y1, d0, m, c);
    cuad(q(s0, y0, d0), q(s0, y0, d1), q(s0, y1, d1), q(s0, y1, d0), m, c);
    cuad(q(s1, y0, d0), q(s1, y0, d1), q(s1, y1, d1), q(s1, y1, d0), m, c);
    cuad(q(s0, y1, d0), q(s1, y1, d0), q(s1, y1, d1), q(s0, y1, d1), m, c);
    cuad(q(s0, y0, d0), q(s1, y0, d0), q(s1, y0, d1), q(s0, y0, d1), m, c);
  };
  const disco = (s, y, r, d, m, c) => {
    const n = 16;
    const p = (i) => {
      const a = i * 2 * Math.PI / n;
      return q(s + r * Math.cos(a), y + r * Math.sin(a), d);
    };
    for (let i = 0; i < n; i += 2) cuad(q(s, y, d), p(i), p(i + 1), p(i + 2), m, c);
  };
  const prisma = (pts, y0, y1, m, c) => {
    for (let i = 0; i < 4; i++) {
      const a = pts[i], b = pts[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
    }
    cuad(...pts.map(a => [a[0], y1, a[1]]), m, c);
  };

  // ---------- Ground-floor glazed pavilion ----------
  prisma([[1.8, 0.1], [8, 0.1], [8, 4.8], [0.32, 4.8]], 0, 2.9, 'liso', 0x2a2625);

  // Front: black steel frame and dark glazing
  caja(1.8, 8, 0, 0.18, 0.0, 0.12, 'concreto', 0x3a3836);
  const ejes = [1.84, 2.9, 4.0, 5.2, 6.2, 7.2, 7.95];
  for (let i = 0; i < ejes.length - 1; i++) {
    const a = ejes[i] + 0.04, b = ejes[i + 1] - 0.04;
    const puerta = i === 4;
    ventana('frente', a, b, 0.18, 2.12, 0.09,
      {vidrio: puerta ? 0x59402f : 0x43302b, marco: NEGRO, grosor: 0.05, saliente: 0.04, nx: puerta ? 2 : 1, ny: 1});
    ventana('frente', a, b, 2.16, 2.82, 0.09,
      {vidrio: i < 2 ? 0x70452d : 0x3b3029, marco: NEGRO, grosor: 0.04, saliente: 0.04, nx: 2, ny: 1});
  }
  for (const x of ejes) caja(x - 0.05, x + 0.05, 0, 2.95, 0.0, 0.12, 'metal', NEGRO);
  caja(1.8, 8, 2.09, 2.18, 0.01, 0.12, 'metal', NEGRO);
  caja(1.8, 8, 2.8, 2.93, 0.0, 0.12, 'metal', NEGRO);
  // Door handles
  caja(5.64, 5.67, 0.9, 1.35, 0.0, 0.08, 'metal', 0xb8b8b8);
  caja(5.73, 5.76, 0.9, 1.35, 0.0, 0.08, 'metal', 0xb8b8b8);
  // Yellow and black chequered flag
  rejilla(7.3, 7.8, 1.15, 1.95, 3, 4, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.02, 'liso', (i + j) % 2 ? 0x222222 : 0xd1b43c);
  }, {margenX: 0, margenY: 0});

  // Left side: kerb, frames, glass, grey panels and orange mural
  bloque(0, 4.9, 0, 0.16, 0.05, 0.31, 'concreto', 0xa3a19a);
  const tr = [0.06, 1.75, 2.8, 3.8, 4.84];
  for (let i = 0; i < 4; i++) {
    const a = tr[i] + 0.04, b = tr[i + 1] - 0.04;
    if (i === 1) {
      lado(a, b, 0.2, 1.12, 0.26, 'liso', 0x55534f);
      lado(a, b, 1.18, 2.1, 0.26, 'liso', 0x605e59);
      bloque(a, b, 1.11, 1.19, 0.22, 0.3, 'metal', NEGRO);
    } else {
      lado(a, b, 0.16, 2.1, 0.26, 'vidrio', i === 0 ? 0x5b3527 : 0x4a3027);
      if (i > 1) bloque(a, b, 1.12, 1.18, 0.22, 0.3, 'metal', NEGRO);
    }
    lado(a, b, 2.16, 2.82, 0.26, 'vidrio', NARANJA);
    // Mural line work
    for (let k = 0; k < 4; k++) {
      const s = a + (b - a) * (k + 0.5) / 4;
      const y = 2.38 + 0.12 * (k % 2);
      cuad(q(s - 0.12, y, 0.245), q(s - 0.09, y - 0.02, 0.245),
        q(s + 0.12, y + 0.22, 0.245), q(s + 0.09, y + 0.24, 0.245), 'liso', 0x35211a);
    }
  }
  for (const s of tr) bloque(s - 0.045, s + 0.045, 0.1, 2.93, 0.19, 0.31, 'metal', NEGRO);
  bloque(0.02, 4.88, 2.09, 2.17, 0.2, 0.31, 'metal', NEGRO);
  bloque(0.02, 4.88, 2.8, 2.93, 0.2, 0.31, 'metal', NEGRO);
  bloque(1.6, 1.65, 0.16, 2.1, 0.2, 0.3, 'metal', 0x9a9a98);
  lado(0.18, 0.42, 1.82, 2.03, 0.235, 'liso', 0xd8cf9a);

  // Round CHORI ROCK logo
  disco(0.92, 1.3, 0.56, 0.225, 'liso', CREMA);
  const letras = {
    C: ['111', '100', '100', '100', '111'],
    H: ['101', '101', '111', '101', '101'],
    O: ['111', '101', '101', '101', '111'],
    R: ['110', '101', '110', '101', '101'],
    I: ['1', '1', '1', '1', '1'],
    K: ['101', '101', '110', '101', '101']
  };
  const texto = (t, sc, ytop, w, h) => {
    let n = -1;
    for (const l of t) n += letras[l][0].length + 1;
    let s = sc + n * w / 2;
    for (const l of t) {
      const f = letras[l];
      for (let r = 0; r < 5; r++) for (let c = 0; c < f[r].length; c++) {
        if (f[r][c] === '1')
          lado(s - (c + 1) * w, s - c * w, ytop - (r + 1) * h, ytop - r * h, 0.205, 'liso', 0x24282a);
      }
      s -= (f[0].length + 1) * w;
    }
  };
  texto('CHORI', 0.92, 1.68, 0.041, 0.064);
  texto('ROCK', 0.92, 1.32, 0.05, 0.064);
  lado(0.64, 1.2, 0.93, 0.96, 0.205, 'liso', 0x24282a);
  lado(0.72, 1.12, 0.86, 0.89, 0.205, 'liso', 0x24282a);

  // Corrugated lean-to roof wrapping the corner
  const fA = [1.62, 2.95, -0.35], fB = [8, 2.95, -0.35], fC = [8, 3.25, 1.7], fD = [2.435, 3.25, 1.7];
  const lB = [0.02, 2.95, 4.8], lC = [1.467, 3.25, 4.8];
  cuad(fA, fB, fC, fD, 'metal', LAMINA);
  cuad(lB, fA, fD, lC, 'metal', LAMINA);
  const mez = (a, b, t, e) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + e, a[2] + (b[2] - a[2]) * t];
  for (let i = 0; i < 26; i++) {
    const t = (i + 0.3) / 26, u = t + 0.01;
    cuad(mez(fA, fB, t, 0.015), mez(fA, fB, u, 0.015), mez(fD, fC, u, 0.015), mez(fD, fC, t, 0.015), 'metal', 0x7d8285);
  }
  for (let i = 0; i < 20; i++) {
    const t = (i + 0.3) / 20, u = t + 0.012;
    cuad(mez(fA, lB, t, 0.015), mez(fA, lB, u, 0.015), mez(fD, lC, u, 0.015), mez(fD, lC, t, 0.015), 'metal', 0x7d8285);
  }
  // Eave edges, soffits and end closures
  caja(1.63, 8, 2.86, 2.96, -0.36, -0.31, 'metal', 0xc3c6c6);
  cuad([1.62, 2.86, -0.35], [0.02, 2.86, 4.8], lB, fA, 'metal', 0xc3c6c6);
  cuad([1.63, 2.87, -0.33], [8, 2.87, -0.33], [8, 2.87, 0.12], [1.8, 2.87, 0.12], 'liso', 0x3a3a3a);
  cuad([1.62, 2.87, -0.33], [1.8, 2.87, 0.12], [0.33, 2.87, 4.8], [0.02, 2.87, 4.8], 'liso', 0x3a3a3a);
  cuad([8, 2.86, -0.35], [8, 2.86, 1.7], fC, fB, 'liso', NEGRO);
  cuad([0.02, 2.86, 4.8], [1.467, 2.86, 4.8], lC, lB, 'liso', NEGRO);

  // Square sign standing on the eave
  caja(5.55, 6.2, 2.65, 3.4, -0.42, -0.34, 'metal', NEGRO);
  aviso('frente', 5.58, 6.17, 2.68, 3.37, -0.43, 'CHORI ROCK', {fondo: 0x25282a, tinta: 0xdedfd2});

  // ---------- Grey upper volume with portholes ----------
  const D = 1.4, XR = 5.4;
  const perfil = [[1.345, 5.85], [2.1, 5.8], [3.5, 5.25], [3.5, 4.78], [4.594, 4.7]];
  for (let i = 0; i < perfil.length - 1; i++) {
    const [s0, h0] = perfil[i], [s1, h1] = perfil[i + 1];
    const a = q(s0, h0, D), b = q(s1, h1, D);
    if (s0 !== s1) {
      cuad(q(s1, 2.9, D), q(s0, 2.9, D), a, b, 'concreto', GRIS);
      cuad([XR, 2.9, a[2]], [XR, 2.9, b[2]], [XR, h1, b[2]], [XR, h0, a[2]], 'concreto', GRIS);
    }
    cuad(a, [XR, h0, a[2]], [XR, h1, b[2]], b, s0 === s1 ? 'liso' : 'metal', s0 === s1 ? 0x242426 : 0x85898b);
  }
  pano('frente', 2.435, XR, 2.9, 5.85, 1.7, 'concreto', GRIS);
  pano('fondo', 1.467, XR, 2.9, 4.7, 4.8, 'concreto', GRIS);
  // Lighter painted band along the bottom
  cuad(q(4.58, 3.22, 1.385), q(1.36, 3.22, 1.385), q(1.36, 3.85, 1.385), q(4.58, 3.5, 1.385), 'liso', GRIS2);
  // Dark waterproofing hanging over the sloping top edge
  cuad(q(3.5, 4.8, 1.37), q(2.1, 5.62, 1.37), q(2.1, 5.82, 1.37), q(3.5, 5.27, 1.37), 'liso', 0x242527);
  cuad(q(2.1, 5.68, 1.37), q(1.5, 5.77, 1.37), q(1.5, 5.86, 1.37), q(2.1, 5.82, 1.37), 'liso', 0x242527);
  // Seven portholes
  for (let i = 0; i < 7; i++) {
    const s = 1.62 + i * 0.45, y = 4.8 - i * 0.085;
    disco(s, y, 0.185, 1.37, 'metal', 0xc2c5c2);
    disco(s, y, 0.145, 1.35, 'vidrio', 0xa9bbbd);
  }
  // Extractor duct, floodlight with conduit, small yellow plate
  bloque(3.98, 4.2, 4.42, 4.6, 1.1, 1.41, 'metal', 0x8b9094);
  bloque(1.98, 2.13, 5.08, 5.2, 1.22, 1.41, 'metal', 0x1c1c1e);
  lado(1.84, 1.86, 3.3, 5.1, 1.375, 'liso', 0x44494f);
  lado(3.1, 3.28, 3.42, 3.52, 1.37, 'liso', 0xd6b22e);

  // Upper front: white-framed window strip and slab
  caja(2.52, 5.5, 5.72, 5.92, 1.45, 2.4, 'liso', BLANCO);
  caja(2.5, 5.4, 4.5, 4.64, 1.56, 1.75, 'liso', BLANCO);
  caja(2.5, 2.62, 4.6, 5.75, 1.58, 1.75, 'liso', BLANCO);
  caja(5.28, 5.4, 4.6, 5.75, 1.58, 1.75, 'liso', BLANCO);
  ventana('frente', 2.62, 5.28, 4.64, 5.72, 1.68,
    {vidrio: 0x5c6b70, marco: BLANCO, grosor: 0.06, saliente: 0.05, nx: 4, ny: 1});
  // Dark band with amber glazing under it
  pano('frente', 2.5, 5.4, 3.25, 4.5, 1.68, 'liso', NEGRO);
  ventana('frente', 2.75, 5.3, 3.38, 4.3, 1.66,
    {vidrio: 0xa8842c, marco: NEGRO, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1});

  // ---------- Right-hand volume with navy awning ----------
  caja(5.4, 8, 2.9, 4.45, 1.7, 4.8, 'liso', 0x29292b);
  ventana('frente', 5.55, 7.85, 3.38, 4.05, 1.69,
    {vidrio: 0x8f712c, marco: NEGRO, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1});
  caja(5.4, 8, 4.45, 5.25, 2.9, 4.8, 'concreto', BEIGE);
  caja(5.4, 8, 5.25, 5.37, 2.82, 4.8, 'liso', 0x75503f);
  for (const x of [6.25, 7.1]) pano('frente', x, x + 0.03, 4.45, 5.25, 2.885, 'liso', 0x91846c);
  techo(5.4, 8, 1.7, 2.9, 4.46, 'concreto', 0x55565a);
  // Awning
  inclinado(4.3, 8, 4.12, 0.75, 4.44, 1.7, 'liso', 0x232b45);
  inclinado(4.3, 8, 4.08, 0.75, 4.40, 1.7, 'liso', 0x1a2033);
  caja(4.3, 8, 3.98, 4.13, 0.72, 0.77, 'liso', 0x202842);
  for (const x of [4.3, 6.1, 7.95])
    cuad([x, 4.02, 0.75], [x, 4.12, 0.75], [x, 4.44, 1.7], [x, 4.3, 1.7], 'metal', NEGRO);

  // Rooftop services
  caja(3.7, 4.4, 5.3, 5.75, 2.75, 3.25, 'metal', 0x9b9fa0);
  caja(6.6, 7.2, 5.37, 5.7, 3.6, 4.1, 'metal', 0xa4a7a6);
}
