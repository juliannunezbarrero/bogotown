export const medidas = { ancho: 10.9, fondo: 26.1, alto: 6.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Oblique street line: d = depth measured from the front lot line
  const F = x => x * 4.8 / 10.9;
  const B = x => 22.1 + x * 4 / 10.8;
  const P = (x, y, d) => [x, y, F(x) + d];
  const q = (x0, x1, y0, y1, d, m, c) =>
    cuad(P(x0, y0, d), P(x1, y0, d), P(x1, y1, d), P(x0, y1, d), m, c);
  const h = (x0, x1, y, d0, d1, m, c) =>
    cuad(P(x0, y, d0), P(x1, y, d0), P(x1, y, d1), P(x0, y, d1), m, c);
  const lado = (x, y0, y1, d0, d1, m, c) =>
    cuad(P(x, y0, d0), P(x, y0, d1), P(x, y1, d1), P(x, y1, d0), m, c);
  const ob = (x0, x1, y0, y1, d0, d1, m, c) => {
    q(x0, x1, y0, y1, d0, m, c);
    q(x0, x1, y0, y1, d1, m, c);
    lado(x0, y0, y1, d0, d1, m, c);
    lado(x1, y0, y1, d0, d1, m, c);
    h(x0, x1, y1, d0, d1, m, c);
    h(x0, x1, y0, d0, d1, m, c);
  };
  // Glass with frame and mullions on the oblique facade
  const vid = (x0, x1, y0, y1, d, nx, marco, vidrio) => {
    q(x0, x1, y0, y1, d - 0.02, 'vidrio', vidrio);
    const g = 0.05;
    q(x0, x1, y0, y0 + g, d - 0.05, 'metal', marco);
    q(x0, x1, y1 - g, y1, d - 0.05, 'metal', marco);
    for (let i = 0; i <= nx; i++) {
      const x = x0 + (x1 - x0 - g) * i / nx;
      q(x, x + g, y0, y1, d - 0.05, 'metal', marco);
    }
  };
  // Corrugated sloping sheet
  const teja = (x0, x1, y0, d0, y1, d1, n, amp, c1, c2) => {
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, b = a + w;
      const ha = i % 2 ? amp : 0, hb = i % 2 ? 0 : amp;
      cuad(P(a, y0 + ha, d0), P(b, y0 + hb, d0), P(b, y1 + hb, d1), P(a, y1 + ha, d1), 'metal', i % 2 ? c1 : c2);
    }
  };
  // Painted lettering lying on the oblique plane
  const font = {
    E: [15, 8, 14, 8, 15], R: [14, 9, 14, 10, 9], S: [7, 8, 6, 1, 14], T: [14, 4, 4, 4, 4],
    A: [6, 9, 15, 9, 9], U: [9, 9, 9, 9, 6], N: [9, 13, 11, 9, 9], P: [14, 9, 14, 8, 8],
    I: [4, 4, 4, 4, 4], L: [8, 8, 8, 8, 15], O: [6, 9, 9, 9, 6], C: [7, 8, 8, 8, 7],
    G: [7, 8, 11, 9, 7], D: [14, 9, 9, 9, 14]
  };
  const texto = (s, x0, x1, y0, y1, d, c) => {
    const cw = (x1 - x0) / (s.length * 5 - 1), ch = (y1 - y0) / 5;
    for (let k = 0; k < s.length; k++) {
      const g = font[s[k]];
      if (!g) continue;
      for (let r = 0; r < 5; r++) {
        let i = 0;
        while (i < 4) {
          if (g[r] & (8 >> i)) {
            let j = i;
            while (j < 4 && (g[r] & (8 >> j))) j++;
            const a = x0 + (k * 5 + i) * cw;
            q(a, a + (j - i) * cw, y1 - (r + 1) * ch, y1 - r * ch, d, 'liso', c);
            i = j;
          } else i++;
        }
      }
    }
  };

  const X = 3.9, R = 10.75, W = 0.9, G = 1.7, M = 9;
  const gris = 0x9b9da1, oscuro = 0x5c6068, panel = 0xb9b8b1, beige = 0x8b7c58;
  const rojo = 0xb3262b, acero = 0xa9adaf, negro = 0x25262a;
  const zf = F(R) + W, zm = F(R) + M, zb = B(R);

  // ===== RESTAURANT: two-storey body =====
  cuad([R, 0, zf], [R, 0, zm], [R, 5.0, zm], [R, 5.65, zf], 'concreto', panel);
  cuad([R, 0, zm], [R, 0, zb], [R, 5.15, zb], [R, 5.15, zm], 'concreto', panel);
  cuad(P(X, 0, W), P(X, 0, M), P(X, 5.0, M), P(X, 5.65, W), 'concreto', 0xa7a49c);
  cuad(P(X, 0, M), [X, 0, B(X)], [X, 5.15, B(X)], P(X, 5.15, M), 'concreto', 0xa7a49c);
  cuad([X, 0, B(X)], [R, 0, zb], [R, 5.15, zb], [X, 5.15, B(X)], 'concreto', 0xa39f96);
  q(X, R, 4.9, 5.15, M, 'concreto', panel);
  // roofs
  teja(X - 0.1, R + 0.05, 5.7, 0.55, 5.02, M, 36, 0.05, 0x77736d, 0x68635d);
  q(X - 0.1, R + 0.05, 5.62, 5.7, 0.56, 'metal', 0x4b4038);
  h(X, R, 5.62, 0.56, 1.0, 'metal', 0x4b4038);
  cuad(P(X, 5.16, M), P(R, 5.16, M), [R, 5.16, zb], [X, 5.16, B(X)], 'metal', 0x85837d);
  for (let i = 1; i < 12; i++) {
    const x = X + i * (R - X) / 12;
    cuad([x, 5.16, F(x) + M], [x, 5.22, F(x) + M], [x, 5.22, B(x)], [x, 5.16, B(x)], 'metal', 0x6f6d68);
  }

  // right side wall: dark painted base, panels above
  pano('der', zf, zb, 0, 3.25, R + 0.015, 'liso', oscuro);
  for (let i = 1; i < 9; i++) {
    const z = zf + i * (zb - zf) / 9;
    pano('der', z - 0.025, z + 0.025, 3.25, 4.95, R + 0.02, 'liso', 0x85857f);
  }
  pano('der', zf, zb, 3.23, 3.29, R + 0.025, 'liso', 0x7c7d7c);
  pano('der', 9.2, 13.4, 3.75, 4.85, R + 0.03, 'metal', 0x989c9e);
  for (let i = 0; i < 9; i++)
    pano('der', 9.2, 13.4, 3.8 + i * 0.115, 3.83 + i * 0.115, R + 0.04, 'metal', 0x73787b);
  pano('der', zm - 0.05, zm + 0.05, 0, 5.0, R + 0.035, 'metal', 0x6b6e72);
  pano('der', 21.6, 23.2, 0, 2.2, R + 0.03, 'metal', 0x353c48);
  pano('der', 22.37, 22.42, 0, 2.2, R + 0.04, 'metal', 0x20252d);
  pano('der', zf, zf + 0.12, 0, 5.6, R + 0.03, 'liso', rojo);

  // upper facade: grey parapet band
  q(X, R, 2.75, 4.0, W, 'liso', gris);
  h(X, R, 2.75, W, G, 'liso', 0x4d4a44);
  q(X, X + 0.28, 3.1, 4.0, W - 0.015, 'liso', rojo);
  q(X, X + 0.12, 4.0, 5.62, W - 0.015, 'liso', 0xc9c5bc);
  // cream corrugated sheet
  const xc = 6.0, nc = 22;
  for (let i = 0; i < nc; i++) {
    const a = X + i * (xc - X) / nc, b = X + (i + 1) * (xc - X) / nc;
    const da = W - (i % 2 ? 0.05 : 0), db = W - (i % 2 ? 0 : 0.05);
    cuad(P(a, 4.0, da), P(b, 4.0, db), P(b, 5.64, db), P(a, 5.64, da), 'metal', i % 2 ? 0xb9ae99 : 0xa69b87);
  }
  // recessed terrace behind bars
  h(xc, R, 4.0, W, 1.7, 'concreto', 0x77736b);
  lado(xc, 4.0, 5.6, W, 1.7, 'metal', 0x8d8270);
  q(xc, R, 4.0, 5.62, 1.7, 'metal', 0x6b5043);
  vid(6.4, 8.1, 4.3, 5.35, 1.7, 3, 0x8a8175, 0x3a4348);
  vid(8.6, 10.3, 4.3, 5.35, 1.7, 3, 0x8a8175, 0x3a4348);
  for (let i = 0; i <= 30; i++) {
    const x = xc + i * (R - xc - 0.03) / 30;
    q(x, x + 0.03, 4.0, 5.62, W, 'metal', 0x4a3d37);
  }
  q(xc, R, 5.2, 5.24, W - 0.01, 'metal', 0x4a3d37);
  q(xc, R, 4.55, 4.59, W - 0.01, 'metal', 0x4a3d37);
  q(10.42, 10.6, 4.0, 4.85, W - 0.02, 'liso', 0x2c5f9e);

  // main banner
  ob(5.9, 10.35, 4.05, 4.88, 0.8, W, 'liso', 0x3d4a22);
  q(5.95, 10.3, 4.09, 4.84, 0.785, 'liso', 0xb9bd58);
  q(5.95, 6.95, 4.09, 4.84, 0.775, 'liso', 0x4a5a24);
  q(6.95, 7.2, 4.09, 4.5, 0.775, 'liso', 0x66782f);
  q(9.75, 10.3, 4.09, 4.38, 0.775, 'liso', 0x4a5a24);
  q(7.2, 9.75, 4.7, 4.74, 0.775, 'liso', 0xdedc92);
  q(7.2, 9.75, 4.18, 4.22, 0.775, 'liso', 0xdedc92);
  texto('RESTAURANTE PARRILLA', 7.25, 9.7, 4.32, 4.6, 0.76, 0x1e2a35);
  texto('SOPAS CARNES', 6.0, 6.9, 4.52, 4.65, 0.76, 0xe8e6a8);
  texto('GALLINA PICADAS', 6.0, 6.9, 4.25, 4.38, 0.76, 0xe8e6a8);

  // ===== Restaurant ground floor =====
  q(X, R, 0, 2.75, G, 'liso', 0x3b3631);
  ob(X, R, 2.45, 2.75, W, W + 0.15, 'liso', beige);
  h(X, R, 0.12, W, G, 'concreto', 0x8b8379);
  q(6.6, R, 0, 0.12, W, 'ladrillo', 0x9a5a42);
  q(X, 6.6, 0, 0.12, W, 'concreto', 0x9a948a);
  for (const c of [[X, 4.12], [4.98, 5.16], [7.66, 7.82], [10.57, R]])
    ob(c[0], c[1], 0, 2.5, W, W + 0.18, 'liso', beige);
  // side door with poster
  vid(4.12, 4.98, 0.12, 2.45, G, 1, 0x3a3029, 0x23282b);
  q(4.2, 4.85, 0.35, 2.0, G - 0.07, 'liso', 0x2f6f95);
  q(4.32, 4.73, 0.6, 1.75, G - 0.08, 'liso', 0xb8424a);
  q(4.42, 4.62, 0.8, 1.55, G - 0.09, 'liso', 0xe0a59b);
  // glazed openings
  vid(5.16, 6.6, 0.12, 2.45, G, 2, 0x4b4841, 0x1f2528);
  vid(6.6, 7.66, 0.12, 2.45, G, 2, 0x4b4841, 0x262b2c);
  vid(7.82, 10.57, 0.12, 2.45, G, 4, 0x4b4841, 0x1f2528);
  q(6.75, 7.55, 1.3, 2.4, G - 0.06, 'ladrillo', 0x9c5b45);
  for (let i = 0; i < 7; i++)
    q(6.75 + i * 0.13, 6.78 + i * 0.13, 1.3, 2.4, G - 0.08, 'metal', 0xc9c5b8);
  // small display and arepas poster
  ob(6.6, 7.6, 0, 1.15, 0.5, 0.95, 'metal', acero);
  ob(6.6, 7.6, 1.15, 1.72, 0.55, 0.95, 'vidrio', 0x56636a);
  ob(6.58, 7.62, 1.72, 1.77, 0.5, 0.97, 'metal', acero);
  q(6.68, 7.55, 0.18, 1.08, 0.485, 'liso', 0xd9a92c);
  q(6.8, 7.42, 0.24, 0.6, 0.475, 'liso', 0xb8702a);
  texto('AREPAS', 6.76, 7.46, 0.74, 0.96, 0.475, 0x7a1f1a);
  // long steel and glass counter
  ob(7.84, 9.85, 0.08, 1.0, 0.35, 0.95, 'metal', acero);
  ob(7.9, 9.8, 0, 0.08, 0.42, 0.95, 'metal', negro);
  cuad(P(7.84, 1.0, 0.35), P(9.85, 1.0, 0.35), P(9.85, 1.8, 0.55), P(7.84, 1.8, 0.55), 'vidrio', 0x64737a);
  lado(7.84, 1.0, 1.8, 0.55, 0.95, 'vidrio', 0x64737a);
  lado(9.85, 1.0, 1.8, 0.55, 0.95, 'vidrio', 0x64737a);
  ob(7.82, 9.87, 1.8, 1.86, 0.5, 0.97, 'metal', 0xc3c6c7);
  for (let i = 0; i <= 4; i++) {
    const x = 7.84 + i * 0.49;
    cuad(P(x, 1.0, 0.33), P(x + 0.04, 1.0, 0.33), P(x + 0.04, 1.8, 0.53), P(x, 1.8, 0.53), 'metal', 0xc3c6c7);
    if (i < 4) q(x + 0.05, x + 0.46, 0.2, 0.85, 0.335, 'metal', 0xb9bdbf);
  }
  // grill, hood and chimney at the right corner
  ob(9.95, 10.7, 0, 0.9, 0.1, 0.95, 'metal', 0x979b9d);
  q(10.0, 10.65, 0.35, 0.8, 0.085, 'liso', 0x8d6b4d);
  ob(9.97, 10.68, 0.9, 1.75, 0.13, 0.95, 'vidrio', 0x5a6468);
  for (const x of [9.95, 10.3, 10.66]) q(x, x + 0.04, 0.9, 1.75, 0.11, 'metal', 0xc3c6c7);
  ob(9.93, 10.72, 1.75, 2.0, 0.08, 0.97, 'metal', acero);
  cuad(P(9.93, 2.0, 0.08), P(10.72, 2.0, 0.08), P(10.62, 2.5, 0.4), P(10.15, 2.5, 0.4), 'metal', acero);
  ob(10.15, 10.62, 2.0, 6.35, 0.4, 0.88, 'metal', 0x9ea2a5);
  for (const y of [3.6, 4.5, 5.4]) ob(10.13, 10.64, y, y + 0.05, 0.38, 0.9, 'metal', 0x7d8285);
  ob(10.2, 10.57, 6.35, 6.5, 0.45, 0.83, 'metal', negro);
  ob(10.05, 10.72, 6.5, 6.6, 0.3, 0.98, 'metal', 0x55585b);

  // red corrugated awning
  teja(X, R + 0.05, 2.8, -0.45, 3.25, W, 44, 0.05, 0xb23a3e, 0x952c32);
  ob(X, R + 0.05, 2.7, 2.79, -0.44, -0.38, 'metal', 0xb3a78c);
  for (const x of [4.0, 5.7, 7.4, 9.1, 10.68]) {
    cuad(P(x, 2.72, -0.4), P(x + 0.05, 2.72, -0.4), P(x + 0.05, 3.18, W), P(x, 3.18, W), 'metal', 0xb3a78c);
    cuad(P(x, 2.74, -0.38), P(x + 0.05, 2.74, -0.38), P(x + 0.05, 2.5, W), P(x, 2.5, W), 'metal', 0xb3a78c);
  }
  // green side sign below the awning
  const zs = F(10.78);
  aviso('der', zs - 0.35, zs + 0.85, 2.15, 2.75, 10.79, 'RESTAURANTE', { fondo: 0xa9bd3a, tinta: 0x24401c });

  // ===== LEFT BAY: low volume with gate =====
  cuad([0, 0, W], [0, 0, 11], [0, 3.6, 11], [0, 3.1, W], 'ladrillo', 0x94604a);
  cuad([0, 0, 11], [0, 0, 22.1], [0, 3.1, 22.1], [0, 3.6, 11], 'ladrillo', 0x94604a);
  cuad([0, 0, 22.1], [X, 0, B(X)], [X, 3.1, B(X)], [0, 3.1, 22.1], 'ladrillo', 0x94604a);
  q(0, X, 2.45, 3.1, W, 'liso', 0x857a68);
  q(0, X, 0, 2.5, 1.4, 'liso', 0x35322e);
  h(0, X, 2.45, W, 1.4, 'liso', 0x4d4a44);
  teja(0, X, 3.1, W, 3.6, 11, 22, 0.05, 0xb5604a, 0x9c4e3d);
  for (let i = 0; i < 11; i++) {
    const a = i * X / 11, b = (i + 1) * X / 11;
    cuad(P(a, 3.62, 11), P(b, 3.62, 11), [b, 3.12, B(b)], [a, 3.12, B(a)], 'metal', i % 2 ? 0xb5604a : 0x9c4e3d);
  }
  // left window with brick planter
  vid(0.15, 1.95, 0.75, 2.4, 1.4, 3, 0x7c776c, 0x2b3230);
  ob(0.02, 1.85, 0, 0.7, W, 1.4, 'ladrillo', 0xa35a43);
  for (let i = 0; i < 11; i++) q(0.1 + i * 0.17, 0.13 + i * 0.17, 0.7, 2.5, W + 0.02, 'metal', 0xc9c6bb);
  q(0, 2.0, 1.6, 1.64, W + 0.01, 'metal', 0xc9c6bb);
  // white barred gate
  vid(2.1, 3.8, 0.1, 2.4, 1.4, 2, 0x5a564e, 0x24292b);
  ob(1.95, 2.07, 0, 2.5, W, 1.4, 'liso', 0xb8b2a4);
  ob(3.78, X, 0, 2.5, W, 1.4, 'liso', beige);
  for (let i = 0; i <= 15; i++) {
    const x = 2.07 + i * 0.112;
    q(x, x + 0.03, 0, 2.45, W + 0.02, 'metal', 0xdedbd2);
  }
  for (const y of [0.1, 0.95, 1.75, 2.38]) q(2.07, 3.78, y, y + 0.05, W + 0.01, 'metal', 0xdedbd2);
  // bunting
  const col = [0xc93a3a, 0xe0b52f, 0x3a7fb5, 0x4b9a55, 0xd9702c];
  q(2.05, 3.85, 2.18, 2.2, W - 0.01, 'liso', 0xd8d4c8);
  for (let i = 0; i < 9; i++) {
    const a = 2.08 + i * 0.195;
    cuad(P(a, 2.19, W - 0.02), P(a + 0.17, 2.19, W - 0.02), P(a + 0.095, 1.97, W - 0.02), P(a + 0.075, 1.97, W - 0.02), 'liso', col[i % 5]);
  }
  // small upper room
  ob(2.0, X - 0.01, 3.0, 4.3, W, 5, 'liso', 0x77716a);
  q(2.0, X - 0.01, 3.1, 3.65, W - 0.015, 'liso', 0x8e9092);
  q(2.92, 2.96, 3.1, 4.3, W - 0.02, 'metal', 0x5b5650);
  teja(1.8, X, 4.42, 0.6, 4.3, 5.2, 12, 0.05, 0x77675c, 0x65574e);
  q(1.8, X, 4.3, 4.42, 0.61, 'metal', 0x54473e);
  h(1.8, X, 4.3, 0.61, W, 'metal', 0x54473e);
  // weathered tile canopy with thin posts
  teja(0, X, 2.65, -0.45, 3.12, W, 24, 0.06, 0xa35a50, 0x80504a);
  ob(0, X, 2.55, 2.64, -0.44, -0.38, 'metal', 0x6b5b4c);
  for (const x of [0.05, 2.0, 3.8]) ob(x, x + 0.06, 0, 2.6, -0.43, -0.37, 'metal', 0xbdb8aa);

  // ===== BACK: plausible service openings =====
  const atras = (x0, x1, y0, y1, e, m, c) =>
    cuad([x0, y0, B(x0) + e], [x1, y0, B(x1) + e], [x1, y1, B(x1) + e], [x0, y1, B(x0) + e], m, c);
  for (const x of [4.8, 7.0, 9.0]) {
    atras(x - 0.06, x + 1.16, 3.44, 4.56, 0.01, 'metal', 0x77756f);
    atras(x, x + 1.1, 3.5, 4.5, 0.02, 'vidrio', 0x47545a);
  }
  atras(5.0, 6.0, 0, 2.1, 0.015, 'metal', 0x4a4d50);
}
