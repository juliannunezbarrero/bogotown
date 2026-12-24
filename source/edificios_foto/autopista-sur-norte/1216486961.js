export const medidas = { ancho: 20, fondo: 32.3, alto: 9.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AM = 0xd6c93a, AM2 = 0xc4b934, JUNTA = 0xdedcae, PALIDO = 0xd5d9d0;
  const GRIS = 0x918d8a, MASILLA = 0xb9b6b2, CREMA = 0xd8d0bd, OSC = 0x25262a;
  const MURO = 0xa29b8f, OXIDO = 0x7d4a3c, TUBO = 0x8f9396, TABLA = 0x5c4438;
  const NEG = 0x191a1a, NAR = 0xc08a45, VER = 0x6fae68, ROSA = 0xc9a3b4, TEAL = 0x55a598;

  // ---------- main hall and rear wing ----------
  caja(0.1, 19.9, 0, 7.2, 6.2, 27.2, 'concreto', MURO);
  caja(10.2, 19.9, 0, 5.5, 27.2, 32.1, 'concreto', 0x9b9488);
  techo(10.2, 19.9, 27.2, 32.1, 5.52, 'concreto', 0x85827b);
  caja(10.2, 19.9, 5.5, 5.85, 31.9, 32.1, 'concreto', MURO);
  caja(10.2, 10.4, 5.5, 5.85, 27.2, 31.9, 'concreto', MURO);
  caja(19.7, 19.9, 5.5, 5.85, 27.2, 31.9, 'concreto', MURO);

  // gabled metal roof, hidden from the street by the portal
  cuad([0.1, 7.2, 6.2], [0.1, 7.2, 27.2], [10, 8.3, 27.2], [10, 8.3, 6.2], 'metal', 0xa7aaa8);
  cuad([19.9, 7.2, 6.2], [19.9, 7.2, 27.2], [10, 8.3, 27.2], [10, 8.3, 6.2], 'metal', 0xa7aaa8);
  for (const z of [6.22, 27.2]) {
    cuad([0.1, 7.2, z], [19.9, 7.2, z], [10, 8.3, z], [5.05, 7.75, z], 'concreto', MURO);
  }
  caja(9.8, 10.2, 8.2, 8.36, 6.2, 27.2, 'metal', 0x8d908f);
  for (let i = 0; i < 6; i++) {
    const z = 8 + i * 3.2;
    cuad([2, 7.44, z], [2, 7.44, z + 0.9], [8.5, 8.16, z + 0.9], [8.5, 8.16, z], 'vidrio', 0xc5d2d2);
    cuad([18, 7.44, z], [18, 7.44, z + 0.9], [11.5, 8.16, z + 0.9], [11.5, 8.16, z], 'vidrio', 0xc5d2d2);
  }
  // party walls: concrete frame
  for (let i = 0; i < 6; i++) {
    const z = 6.4 + i * 4.08;
    caja(0.02, 0.1, 0, 7.2, z, z + 0.35, 'concreto', 0x8c867c);
    caja(19.9, 19.98, 0, 7.2, z, z + 0.35, 'concreto', 0x8c867c);
  }
  caja(0.02, 0.1, 6.9, 7.25, 6.3, 27.2, 'concreto', 0x8c867c);
  caja(19.9, 19.98, 6.9, 7.25, 6.3, 27.2, 'concreto', 0x8c867c);
  // back
  rejilla(0.8, 9.6, 4.2, 5.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 27.2, { vidrio: 0x5d6b70, marco: 0x55585a, nx: 3 });
  }, { margenX: 0.35, margenY: 0.1 });
  pano('fondo', 3.5, 6.5, 0, 3, 27.23, 'metal', 0x6f7373);
  rejilla(10.6, 19.5, 2.8, 4.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 32.1, { vidrio: 0x5d6b70, marco: 0x55585a, nx: 2 });
  }, { margenX: 0.4, margenY: 0.1 });

  // ---------- big yellow portal ----------
  caja(0, 1.9, 0, 7.7, 3.9, 6.3, 'liso', AM);
  caja(18.1, 20, 0, 7.7, 3.9, 6.3, 'liso', AM);
  caja(0, 20, 7.7, 9.2, 3.9, 6.3, 'liso', AM);
  caja(0, 20, 9.2, 9.25, 3.88, 6.32, 'metal', 0x9c9a80);
  pano('frente', 18.4, 19.95, 0, 7.65, 3.885, 'liso', PALIDO);
  for (const y of [2.4, 4.85, 7.3]) pano('frente', 18.4, 19.95, y, y + 0.07, 3.875, 'liso', 0xb9c0bd);

  const logo = (x, y) => {
    const z = 3.87;
    cuad([x - 0.27, y, z], [x - 0.17, y, z], [x + 0.03, y + 0.23, z], [x, y + 0.27, z], 'liso', 0x4a4a28);
    cuad([x + 0.27, y, z], [x + 0.14, y, z], [x - 0.03, y + 0.2, z], [x, y + 0.27, z], 'liso', 0x4a4a28);
    pano('frente', x - 0.25, x + 0.25, y - 0.12, y - 0.05, z, 'liso', 0x77742f);
  };
  for (let i = 0; i < 16; i++) {
    const x = 0.65 + i * 1.24;
    logo(x, 8.6);
    if (i > 0) pano('frente', x - 0.66, x - 0.59, 7.7, 9.2, 3.88, 'liso', JUNTA);
  }
  for (const y of [4.4, 5.6, 6.8]) { logo(0.55, y); logo(1.35, y); }
  for (const y of [2.4, 4.85, 7.3]) pano('frente', 0, 1.9, y, y + 0.07, 3.88, 'liso', JUNTA);
  pano('frente', 0.92, 0.98, 0, 7.7, 3.88, 'liso', JUNTA);

  // ---------- recessed drywall fascia ----------
  caja(1.9, 18.1, 4.75, 7.7, 5.0, 6.2, 'liso', GRIS);
  for (const y of [5.65, 6.75]) pano('frente', 1.9, 18.1, y, y + 0.24, 4.985, 'liso', MASILLA);
  for (let i = 1; i < 14; i++) {
    const x = 1.9 + i * 1.157;
    const s = i % 2;
    pano('frente', x - 0.11, x + 0.11, s ? 4.75 : 5.65, s ? 6.8 : 7.7, 4.98, 'liso', MASILLA);
    if (i % 3 === 0) pano('frente', x, x + 0.8, 5.95, 6.6, 4.983, 'liso', 0x7e7a78);
  }
  caja(1.9, 18.1, 4.68, 4.82, 4.94, 5.1, 'metal', 0x4d4038);

  // ---------- recessed ground floor ----------
  caja(6.1, 6.4, 0, 4.75, 5.3, 5.6, 'metal', OSC);
  caja(13.1, 13.4, 0, 4.75, 5.3, 5.6, 'metal', OSC);
  ventana('frente', 6.4, 13.1, 0.1, 4.65, 6.2, { vidrio: 0x5b686c, marco: 0x2f3234, nx: 5, ny: 2 });
  ventana('frente', 2.1, 6.1, 0.1, 3.5, 6.2, { vidrio: 0x6b777a, marco: 0x2f3234, nx: 3 });
  ventana('frente', 13.4, 17.9, 0.1, 3.5, 6.2, { vidrio: 0x6b777a, marco: 0x2f3234, nx: 3 });
  pano('frente', 1.9, 6.2, 3.6, 4.75, 6.17, 'liso', CREMA);
  pano('frente', 13.3, 18.1, 3.6, 4.75, 6.17, 'liso', CREMA);
  // sloping ribbed soffits glimpsed over the fence
  cuad([2.6, 4.74, 6.14], [6.1, 4.74, 6.14], [6.1, 3.8, 6.14], [5.4, 3.9, 6.14], 'metal', 0xa39c8d);
  cuad([16.8, 4.74, 6.14], [13.4, 4.74, 6.14], [13.4, 3.8, 6.14], [14.1, 3.9, 6.14], 'metal', 0xa39c8d);
  for (let i = 0; i < 4; i++) {
    const d = i * 0.6;
    cuad([3.4 + d, 4.74, 6.12], [3.47 + d, 4.74, 6.12], [5.57 + d * 0.2, 4.0, 6.12], [5.5 + d * 0.2, 4.0, 6.12], 'liso', 0xe9e4d5);
    cuad([16.1 - d, 4.74, 6.12], [16.03 - d, 4.74, 6.12], [13.93 - d * 0.2, 4.0, 6.12], [14.0 - d * 0.2, 4.0, 6.12], 'liso', 0xe9e4d5);
  }

  // ---------- scaffolding ----------
  const xs = [2.2, 4.5, 6.5, 9.0, 11.1, 13.6, 15.8, 17.7, 19.7];
  xs.forEach((x, i) => {
    const c = i % 3 === 0 || i === 7 ? OXIDO : TUBO;
    const top = i === 8 ? 7.9 : 8.5;
    for (const z of [2.95, 3.75]) caja(x - 0.03, x + 0.03, 0, top, z - 0.03, z + 0.03, 'metal', c);
    for (let y = 3.9; y < 8; y += 0.6) caja(x - 0.02, x + 0.02, y, y + 0.04, 2.95, 3.75, 'metal', c);
    if (i < 8) {
      const x2 = xs[i + 1], z = 2.94;
      for (const y of [3.7, 5.3]) {
        cuad([x, y, z], [x, y + 0.05, z], [x2, y + 1.55, z], [x2, y + 1.5, z], 'metal', c);
        cuad([x, y + 1.5, z], [x, y + 1.55, z], [x2, y + 0.05, z], [x2, y, z], 'metal', c);
      }
    }
  });
  caja(2.0, 18.3, 5.0, 5.07, 2.95, 3.5, 'liso', TABLA);
  caja(2.0, 13.9, 6.3, 6.37, 2.95, 3.4, 'liso', TABLA);
  caja(13.4, 19.8, 5.75, 5.82, 2.95, 3.4, 'liso', TABLA);
  caja(1.7, 19.8, 7.15, 7.22, 2.95, 3.92, 'liso', TABLA);
  caja(12.8, 19.9, 8.15, 8.21, 2.95, 3.92, 'liso', 0x6b5142);
  caja(2.0, 13.0, 7.8, 7.84, 2.92, 2.98, 'metal', OXIDO);

  // ---------- corrugated zinc fence, bending forward at the right ----------
  const H = 3.7;
  const P = (s, y, off) => [s, y, (s <= 13.9 ? 2.6 : 2.6 - (s - 13.9) * 0.2) - off];
  const Q = (a, b, c, d, off, col) =>
    cuad(P(a[0], a[1], off), P(b[0], b[1], off), P(c[0], c[1], off), P(d[0], d[1], off), 'liso', col);
  const zinc = [0xa8aaa8, 0x989b9a, 0xb3b4b0, 0xa09f99, 0x8f9391];
  for (let i = 0; i < 100; i++) {
    const s = i * 0.2, k = Math.floor(i / 5), c = zinc[(k * 3 + (k % 4)) % 5];
    const h = H + ((k * 7) % 3) * 0.035;
    const e = Math.min(s + 0.2, 19.98);
    cuad(P(s, 0, 0), P(s + 0.1, 0, 0.04), P(s + 0.1, h, 0.04), P(s, h, 0), 'metal', c);
    cuad(P(s + 0.1, 0, 0.04), P(e, 0, 0), P(e, h, 0), P(s + 0.1, h, 0.04), 'metal', c - 0x141414);
  }
  // fence returns to the building
  pano('izq', 2.6, 3.95, 0, H, 0.02, 'metal', 0x989b9a);
  pano('der', 2.6, 3.95, 0, H, 0.03, 'metal', 0x989b9a);
  caja(19.82, 19.94, 0, 0.5, 1.45, 3.95, 'ladrillo', 0x9a6348);
  for (let i = 0; i < 13; i++) {
    const z = 1.4 + i * 0.196;
    cuad([19.94, 0.4, z], [19.98, 0.4, z + 0.098], [19.98, H, z + 0.098], [19.94, H, z], 'metal', 0xb0b2b0);
    cuad([19.98, 0.4, z + 0.098], [19.94, 0.4, z + 0.196], [19.94, H, z + 0.196], [19.98, H, z + 0.098], 'metal', 0x969998);
  }
  pano('der', 1.5, 2.65, 0.7, 2.7, 19.985, 'liso', ROSA);
  pano('der', 2.65, 3.85, 0.7, 2.8, 19.985, 'liso', TEAL);
  for (let i = 0; i < 5; i++) {
    const z = 1.6 + i * 0.44;
    cuad([19.99, 0.8, z], [19.99, 0.8, z + 0.1], [19.99, 2.5, z + 0.36], [19.99, 2.5, z + 0.26], 'liso', NEG);
    cuad([19.99, 1.9, z], [19.99, 2.0, z], [19.99, 1.4, z + 0.36], [19.99, 1.3, z + 0.36], 'liso', NEG);
  }
  // rusty posts
  for (const s of [17.1, 18.4, 19.35]) {
    const z = 2.6 - (s - 13.9) * 0.2;
    caja(s - 0.05, s + 0.05, 0, 3.6, z - 0.1, z + 0.05, 'metal', 0x5f4030);
  }

  // ---------- graffiti ----------
  const oct = (x, y, w, h, off, col) => {
    const a = w / 2, b = h / 2, k = a * 0.55, m = b * 0.6;
    Q([x - k, y - b], [x + k, y - b], [x + a, y - m], [x - a, y - m], off, col);
    Q([x - a, y - m], [x + a, y - m], [x + a, y + m], [x - a, y + m], off, col);
    Q([x - a, y + m], [x + a, y + m], [x + k, y + b], [x - k, y + b], off, col);
  };
  const bola = (x, y, w, h, col) => {
    oct(x, y, w + 0.2, h + 0.2, 0.05, NEG);
    oct(x, y, w, h, 0.06, col);
  };
  const raya = (x0, y0, x1, y1, g, col, off) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    Q([x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny], off, col);
  };
  // each entry: x, y, width, height
  const naranja = [
    [0.55, 1.75, 0.75, 1.5], [1.3, 1.7, 0.7, 1.4], [2.05, 1.75, 0.75, 1.5], [2.8, 1.8, 0.65, 1.25], [3.35, 2.15, 0.4, 0.6],
    [4.35, 1.6, 0.95, 1.45], [4.5, 2.4, 0.45, 0.45], [5.15, 1.7, 0.6, 1.55], [5.8, 1.6, 0.65, 1.5],
    [6.45, 1.6, 0.65, 1.45], [7.1, 1.65, 0.65, 1.6], [7.65, 1.0, 0.5, 0.6]
  ];
  const verde = [
    [8.5, 1.75, 0.7, 1.5], [9.2, 1.7, 0.65, 1.6], [9.9, 1.65, 0.7, 1.45], [10.6, 1.6, 0.7, 1.3], [11.3, 1.75, 0.65, 1.4],
    [11.75, 2.3, 0.45, 0.45], [12.3, 2.15, 0.3, 0.35], [12.3, 1.55, 0.3, 0.35],
    [13.1, 1.6, 0.95, 1.4], [13.0, 2.4, 0.45, 0.45], [13.85, 1.65, 0.6, 1.6], [14.5, 1.6, 0.6, 1.4],
    [15.15, 1.6, 0.65, 1.4], [15.8, 1.7, 0.65, 1.5], [16.4, 0.9, 0.55, 0.55], [16.75, 1.4, 0.3, 0.3]
  ];
  for (const b of naranja) bola(b[0], b[1], b[2], b[3], NAR);
  for (const b of verde) bola(b[0], b[1], b[2], b[3], VER);
  // inner strokes and tags
  for (const x of [1.3, 2.05, 5.15, 5.8, 6.45, 7.1, 9.2, 9.9, 10.6, 13.85, 14.5, 15.15, 15.8]) {
    raya(x, 0.95, x + 0.03, 1.5, 0.06, NEG, 0.07);
    raya(x - 0.12, 2.0, x + 0.12, 2.05, 0.06, NEG, 0.07);
  }
  for (const x of [4.35, 13.1]) {
    for (let i = 0; i < 4; i++) raya(x - 0.32 + i * 0.18, 1.25, x - 0.2 + i * 0.18, 1.65, 0.05, NEG, 0.07);
    raya(x - 0.35, 1.45, x + 0.35, 1.5, 0.05, NEG, 0.07);
  }
  // black CRAZ tag
  const T = [
    [5.9, 3.35, 5.35, 3.3], [5.35, 3.3, 5.3, 2.95], [5.3, 2.95, 5.95, 2.85],
    [6.2, 2.8, 6.2, 3.35], [6.2, 3.35, 6.65, 3.25], [6.65, 3.25, 6.25, 3.05], [6.25, 3.05, 6.75, 2.75],
    [6.95, 2.75, 7.2, 3.35], [7.2, 3.35, 7.5, 2.75], [7.0, 3.0, 7.45, 3.0],
    [7.7, 3.35, 8.3, 3.35], [8.3, 3.35, 7.75, 2.75], [7.75, 2.75, 8.6, 2.75]
  ];
  for (const t of T) raya(t[0], t[1], t[2], t[3], 0.14, 0x2b2526, 0.055);

  // green character between the posts
  bola(17.75, 1.05, 0.95, 1.2, VER);
  bola(17.75, 2.0, 0.75, 0.75, VER);
  bola(17.75, 2.55, 0.5, 0.3, VER);
  bola(17.2, 1.15, 0.25, 0.4, VER);
  bola(18.28, 1.15, 0.25, 0.4, VER);
  oct(17.75, 1.05, 0.5, 0.6, 0.07, NEG);
  oct(17.75, 1.05, 0.38, 0.46, 0.08, 0x9ccc8f);
  for (const x of [17.6, 17.92]) {
    raya(x - 0.09, 2.0, x + 0.09, 2.18, 0.05, NEG, 0.075);
    raya(x - 0.09, 2.18, x + 0.09, 2.0, 0.05, NEG, 0.08);
  }
  raya(17.5, 1.8, 18.0, 1.8, 0.06, NEG, 0.075);
  // faded pink letters on the last sheets
  for (const b of [[18.85, 1.4, 0.5, 1.6], [19.6, 1.45, 0.4, 1.6]]) {
    oct(b[0], b[1], b[2] + 0.12, b[3] + 0.12, 0.05, 0xd9d6da);
    oct(b[0], b[1], b[2], b[3], 0.06, 0xb193a0);
    raya(b[0], 1.0, b[0], 1.9, 0.08, 0xd9d6da, 0.07);
  }

  // small notice and meter box on the fence
  aviso('frente', 3.7, 4.2, 3.05, 3.32, 2.54, 'PROPIEDAD PRIVADA', { fondo: 0xc9cbc9, tinta: 0x33363a });
  caja(10.75, 11.1, 1.55, 2.3, 2.515, 2.6, 'metal', 0x9b9c92);
}
