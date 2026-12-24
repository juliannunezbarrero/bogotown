export const medidas = { ancho: 11, fondo: 20.7, alto: 7.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xb5202c, ROJO2 = 0x8c1822, NEGRO = 0x1d1e21, JUNTA = 0x35373b;
  const PLATA = 0xc6c8ca, GRIS = 0x8b8a86, VID = 0x2a3238, MARCO = 0x141517;

  // ---------- main volumes ----------
  caja(0, 11, 0, 6.4, 0.9, 20.6, 'concreto', GRIS);
  caja(0.8, 10.2, 3.9, 6.85, 0, 0.9, 'liso', NEGRO);
  caja(0, 0.8, 0, 6.85, -0.35, 0.9, 'liso', ROJO);
  caja(10.2, 11, 0, 6.85, -0.35, 0.9, 'liso', ROJO);
  caja(0, 11, 6.85, 7.3, -0.35, 0.9, 'liso', ROJO);
  caja(0, 11, 6.4, 6.85, 0.9, 1.1, 'concreto', GRIS);

  // roof: side and rear parapets, low-slope metal deck
  caja(0, 0.2, 6.4, 6.85, 1.1, 20.6, 'concreto', GRIS);
  caja(10.8, 11, 6.4, 6.85, 1.1, 20.6, 'concreto', GRIS);
  caja(0.2, 10.8, 6.4, 6.85, 20.4, 20.6, 'concreto', GRIS);
  inclinado(0.2, 10.8, 6.72, 1.1, 6.43, 20.4, 'metal', 0x8d9294);
  for (let i = 1; i < 14; i++) {
    const x = 0.2 + i * 10.6 / 14;
    inclinado(x - 0.03, x + 0.03, 6.75, 1.1, 6.46, 20.4, 'metal', 0x6f7476);
  }
  for (const x of [2.6, 7.4]) {
    for (const z of [5, 12]) caja(x, x + 1, 6.4, 6.82, z, z + 2.4, 'liso', 0xc5ced0);
  }
  caja(4.8, 6, 6.4, 7.2, 16, 17.1, 'metal', 0xa3a6a6);

  // ---------- cladding joints ----------
  const filas = [3.9, 4.64, 5.38, 6.12, 6.85];
  for (let r = 0; r < 4; r++) {
    if (r > 0) pano('frente', 0.8, 10.2, filas[r] - 0.012, filas[r] + 0.012, -0.01, 'liso', JUNTA);
    for (let x = 0.8 + (r % 2 ? 0.95 : 1.9); x < 10.1; x += 1.9) {
      pano('frente', x - 0.01, x + 0.01, filas[r], filas[r + 1], -0.01, 'liso', JUNTA);
    }
  }
  for (const x of [0, 10.2]) {
    for (let y = 1.15; y < 6.8; y += 1.14) {
      pano('frente', x, x + 0.8, y - 0.012, y + 0.012, -0.36, 'liso', ROJO2);
    }
  }
  for (let x = 1.1; x < 10.9; x += 1.1) {
    pano('frente', x - 0.01, x + 0.01, 6.85, 7.3, -0.36, 'liso', ROJO2);
  }

  // ---------- projecting red portal ----------
  caja(3.75, 4.5, 0, 3.8, -0.55, 0.9, 'liso', ROJO);
  caja(6.9, 7.9, 0, 3.8, -0.55, 0.9, 'liso', ROJO);
  caja(3.75, 7.9, 3.8, 4.6, -0.55, 0.9, 'liso', ROJO);
  for (const y of [1.27, 2.54, 3.8]) {
    pano('frente', 3.75, 4.5, y - 0.012, y + 0.012, -0.56, 'liso', ROJO2);
    pano('frente', 6.9, 7.9, y - 0.012, y + 0.012, -0.56, 'liso', ROJO2);
  }
  for (const x of [4.8, 5.8, 6.8]) {
    pano('frente', x - 0.01, x + 0.01, 3.8, 4.6, -0.56, 'liso', ROJO2);
  }

  // recessed entrance with half-raised roller shutter
  caja(4.5, 6.9, 2.9, 3.8, 0.3, 0.9, 'metal', 0xa9acad);
  for (let y = 3.0; y < 3.8; y += 0.1) {
    pano('frente', 4.5, 6.9, y - 0.012, y + 0.012, 0.29, 'metal', 0x65696b);
  }
  caja(4.5, 6.9, 2.83, 2.92, 0.26, 0.4, 'metal', 0x4b4e50);
  ventana('frente', 4.5, 6.9, 0.03, 2.9, 0.9, { vidrio: 0x1b2024, marco: MARCO, grosor: 0.09, nx: 4, ny: 1 });
  caja(4.5, 6.9, 2.2, 2.28, 0.82, 0.9, 'metal', MARCO);
  caja(5.62, 5.66, 0.9, 1.5, 0.78, 0.9, 'metal', PLATA);
  pano('frente', 4.68, 5.02, 1.45, 1.95, 0.83, 'liso', 0xe4e4df);
  pano('frente', 5.2, 5.5, 1.2, 1.6, 0.83, 'liso', 0xd8d9d4);

  // ---------- display windows ----------
  function vitrina(a, b, espejo) {
    caja(a, b, 0, 3.9, 0.25, 0.9, 'liso', NEGRO);
    caja(a, b, 0, 0.3, 0.05, 0.25, 'liso', ROJO);
    ventana('frente', a, b, 0.3, 3.9, 0.25, { vidrio: VID, marco: MARCO, grosor: 0.08, nx: 4, ny: 1 });
    const w = b - a;
    const X = t => espejo ? b - t * w : a + t * w;
    const q = (pts, z, c) => cuad(
      [X(pts[0]), pts[1], z], [X(pts[2]), pts[3], z],
      [X(pts[4]), pts[5], z], [X(pts[6]), pts[7], z], 'liso', c);
    // printed graphic with slanted lower edge
    q([0.03, 2.55, 0.97, 1.95, 0.97, 3.84, 0.03, 3.84], 0.18, 0xb99a2c);
    q([0.03, 3.1, 0.4, 3.35, 0.55, 3.84, 0.03, 3.84], 0.17, 0x53682d);
    q([0.55, 2.23, 0.97, 1.98, 0.97, 2.75, 0.7, 2.6], 0.17, 0x4c5f2b);
    q([0.62, 3.5, 0.97, 3.2, 0.97, 3.84, 0.7, 3.84], 0.17, 0xd9bd55);
    // quad bike silhouette
    q([0.32, 2.75, 0.74, 2.6, 0.8, 2.95, 0.38, 3.1], 0.16, 0x26352a);
    q([0.45, 3.0, 0.62, 2.95, 0.6, 3.5, 0.48, 3.45], 0.155, 0x39443a);
    q([0.28, 2.5, 0.42, 2.45, 0.43, 2.82, 0.29, 2.86], 0.15, 0x151616);
    q([0.66, 2.35, 0.82, 2.3, 0.83, 2.72, 0.67, 2.76], 0.15, 0x151616);
    q([0.4, 3.0, 0.52, 2.95, 0.54, 3.05, 0.42, 3.12], 0.145, 0x8fa43a);
    // red slashes
    q([0.0, 3.2, 0.0, 2.9, 0.24, 3.9, 0.15, 3.9], 0.14, ROJO);
    q([1.0, 1.75, 1.0, 2.15, 0.84, 2.95, 0.84, 2.75], 0.14, ROJO);
    // security grille
    const n = 13;
    for (let i = 1; i < n; i++) {
      const x = a + i * w / n;
      caja(x - 0.015, x + 0.015, 0.3, 2.15, 0.13, 0.17, 'metal', 0x303236);
    }
    for (const y of [0.32, 1.2, 2.12]) caja(a, b, y, y + 0.04, 0.12, 0.25, 'metal', 0x303236);
  }
  vitrina(0.8, 3.75, false);
  vitrina(7.9, 10.2, true);

  // ---------- signs on the portal ----------
  for (const s of [[3.82, 4.43], [7.05, 7.75]]) {
    pano('frente', s[0], s[1], 2.6, 3.12, -0.565, 'liso', 0xf0f0ee);
    aviso('frente', s[0] + 0.03, s[1] - 0.03, 2.87, 3.09, -0.575, 'LIQUI', { fondo: 0x1f3f8f, tinta: 0xffffff });
    aviso('frente', s[0] + 0.03, s[1] - 0.03, 2.63, 2.85, -0.575, 'MOLY', { fondo: 0xc92030, tinta: 0xffffff });
  }
  // small blade sign
  caja(7.2, 7.28, 3.95, 4.8, -1.0, -0.55, 'liso', 0xe8e6e2);
  aviso('izq', -0.98, -0.57, 4.0, 4.75, 7.19, 'PLR', { fondo: 0xe8e6e2, tinta: 0xb5202c });
  aviso('der', -0.98, -0.57, 4.0, 4.75, 7.29, 'PLR', { fondo: 0xe8e6e2, tinta: 0xb5202c });

  // cameras / floodlights
  for (const x of [0.62, 10.25]) {
    caja(x, x + 0.14, 4.0, 4.14, -0.6, -0.35, 'liso', 0xe2e2df);
    caja(x + 0.03, x + 0.11, 4.14, 4.24, -0.42, -0.35, 'liso', 0xbfc0be);
  }

  // ---------- line helper for logos ----------
  function linea(x0, y0, x1, y1, g, z, c) {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z],
         [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'metal', c);
  }

  // ---------- large PLR lettering ----------
  const H = (a, b, y) => caja(a, b, y, y + 0.17, -0.1, 0, 'metal', PLATA);
  const V = (x, y0, y1) => caja(x, x + 0.2, y0, y1, -0.1, 0, 'metal', PLATA);
  // P
  V(4.45, 5.4, 6.03);
  H(4.45, 5.42, 6.03);
  H(4.75, 5.42, 5.62);
  V(5.33, 5.7, 6.12);
  // L
  V(5.68, 5.4, 6.2);
  H(5.68, 6.55, 5.4);
  // R
  V(6.7, 5.4, 5.85);
  H(6.7, 7.68, 6.03);
  H(6.7, 7.68, 5.66);
  V(7.58, 5.74, 6.12);
  cuad([7.1, 5.68, -0.095], [7.4, 5.68, -0.095], [7.82, 5.4, -0.095], [7.5, 5.4, -0.095], 'metal', PLATA);

  // ---------- jaguar head emblem ----------
  const jag = [
    [[3.1, 6.0], [3.25, 6.22], [3.5, 6.32], [3.8, 6.3], [4.0, 6.36], [4.1, 6.22], [4.22, 6.0], [4.24, 5.75], [4.12, 5.52], [3.9, 5.38]],
    [[3.1, 6.0], [3.05, 5.86], [3.2, 5.8], [3.42, 5.84], [3.5, 5.72], [3.4, 5.6], [3.22, 5.62], [3.2, 5.48], [3.42, 5.38], [3.65, 5.42], [3.8, 5.58]],
    [[3.35, 6.08], [3.52, 6.12], [3.64, 6.03]],
    [[3.8, 6.18], [3.95, 6.22], [3.98, 6.06]],
    [[3.72, 5.9], [3.84, 5.78], [3.82, 5.62]],
    [[3.95, 5.95], [4.05, 5.78], [4.0, 5.6]]
  ];
  for (const t of jag) {
    for (let i = 0; i < t.length - 1; i++) {
      linea(t[i][0], t[i][1], t[i + 1][0], t[i + 1][1], 0.055, -0.03, PLATA);
    }
  }
  linea(3.2, 5.8, 3.24, 5.68, 0.05, -0.03, PLATA);
  linea(3.36, 5.84, 3.36, 5.72, 0.05, -0.03, PLATA);

  // ---------- raised letters along the top edge ----------
  const F = {
    C: [[0,0,0,1],[0,0,1,0],[0,1,1,1]],
    U: [[0,0,0,1],[1,0,1,1],[0,0,1,0]],
    A: [[0,0,0,1],[1,0,1,1],[0,1,1,1],[0,0.5,1,0.5]],
    T: [[0.5,0,0.5,1],[0,1,1,1]],
    R: [[0,0,0,1],[0,1,1,1],[1,0.5,1,1],[0,0.5,1,0.5],[0.4,0.5,1,0]],
    I: [[0.5,0,0.5,1]],
    M: [[0,0,0,1],[1,0,1,1],[0,1,0.5,0.4],[0.5,0.4,1,1]],
    O: [[0,0,0,1],[1,0,1,1],[0,0,1,0],[0,1,1,1]],
    S: [[0,0,1,0],[1,0,1,0.5],[0,0.5,1,0.5],[0,0.5,0,1],[0,1,1,1]],
    P: [[0,0,0,1],[0,1,1,1],[1,0.5,1,1],[0,0.5,1,0.5]],
    B: [[0,0,0,1],[1,0,1,1],[0,0,1,0],[0,0.5,1,0.5],[0,1,1,1]],
    K: [[0,0,0,1],[0,0.45,1,1],[0,0.45,1,0]],
    E: [[0,0,0,1],[0,0,1,0],[0,0.5,0.85,0.5],[0,1,1,1]]
  };
  const LETRA = 0xa39a9a, G = 0.05, YB = 7.0, YT = 7.5;
  function palabra(txt, a, b) {
    const paso = (b - a) / txt.length, w = paso * 0.72 - G;
    for (let i = 0; i < txt.length; i++) {
      const f = F[txt[i]];
      if (!f) continue;
      const x = a + i * paso + G / 2;
      for (const s of f) {
        const x0 = x + s[0] * w, x1 = x + s[2] * w;
        const h = YT - YB - G;
        const y0 = YB + G / 2 + s[1] * h, y1 = YB + G / 2 + s[3] * h;
        if (s[0] !== s[2] && s[1] !== s[3]) {
          linea(x0, y0, x1, y1, G, -0.43, LETRA);
        } else {
          caja(Math.min(x0, x1) - G / 2, Math.max(x0, x1) + G / 2,
               Math.min(y0, y1) - G / 2, Math.max(y0, y1) + G / 2,
               -0.45, -0.35, 'metal', LETRA);
        }
      }
    }
  }
  palabra('CUATRIMOTOS', 0.85, 3.3);
  palabra('PIT BIKE', 4.5, 6.4);
  palabra('MOTOCROSS', 7.5, 9.8);
  caja(0, 11, 7.3, 7.34, -0.35, 0.9, 'metal', ROJO2);
  caja(5.4, 5.46, 7.3, 7.55, 0.3, 0.36, 'metal', 0x55585a);

  // ---------- rear facade (inferred) ----------
  rejilla(0.8, 10.2, 4.1, 5.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 20.6, { vidrio: 0x3a464c, marco: 0x33363a, nx: 3, ny: 1 });
  }, { margenX: 0.35, margenY: 0.1 });
  pano('fondo', 1.2, 4.2, 0, 3, 20.63, 'metal', 0x777b7d);
  for (let y = 0.25; y < 3; y += 0.25) {
    pano('fondo', 1.2, 4.2, y - 0.012, y + 0.012, 20.64, 'metal', 0x55595b);
  }
  pano('fondo', 7.6, 8.6, 0, 2.2, 20.63, 'metal', 0x3c3f42);
}
