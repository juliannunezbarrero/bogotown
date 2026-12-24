export const medidas = { ancho: 7.5, fondo: 7.9, alto: 5.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x9a9a98, GRIS_OSC = 0x74777a, AZUL = 0x4f5a92, LADR = 0x9a6a50;
  const NEGRO = 0x1d1c2a, ROSA = 0xe58a86, MENTA = 0x7cc4b6, MAGENTA = 0xb8416f, AMAR = 0xe6bd3c, BLANCO = 0xe4e2da;
  const F1 = 0.12, F2 = 0.3;

  // ---------- volumes ----------
  caja(0.2, 3.2, 0, 4.6, F1, 2.9, 'concreto', 0x8b8a88);
  caja(3.2, 7.5, 0, 3.9, F2, 7.7, 'concreto', GRIS);

  // left volume: painted wall, parapet and coping
  caja(0.2, 3.2, 4.6, 4.95, F1, F1 + 0.18, 'concreto', 0x6d6c86);
  caja(0.2, 0.36, 4.6, 4.9, F1 + 0.18, 2.9, 'ladrillo', LADR);
  caja(3.04, 3.2, 4.6, 4.9, F1 + 0.18, 2.9, 'ladrillo', LADR);
  caja(0.2, 3.2, 4.95, 5.02, F1 - 0.04, F1 + 0.22, 'concreto', 0x77736e);
  techo(0.36, 3.04, F1 + 0.18, 2.9, 4.62, 'concreto', 0x77756f);

  // right volume: eave slab, weathered brick parapet, sloped sheet roof
  caja(3.2, 7.5, 3.86, 3.98, F2 - 0.35, F2 + 0.15, 'concreto', 0x85827c);
  caja(3.2, 7.5, 3.9, 4.62, F2 + 0.08, F2 + 0.28, 'ladrillo', LADR);
  caja(3.2, 7.5, 4.62, 4.7, F2 + 0.03, F2 + 0.33, 'concreto', 0x6f665c);
  for (let i = 0; i < 5; i++) {
    const a = 3.35 + i * 0.85;
    pano('frente', a, a + 0.38, 4.05 + (i % 2) * 0.12, 4.4 + (i % 3) * 0.07, F2 + 0.065, 'concreto', i % 2 ? 0xa89a88 : 0x80583f);
  }
  caja(3.2, 3.36, 3.9, 4.6, F2 + 0.28, 7.7, 'ladrillo', 0x8d6551);
  caja(7.34, 7.5, 3.9, 4.6, F2 + 0.28, 7.7, 'ladrillo', 0x8d6551);
  inclinado(3.36, 7.34, 4.5, F2 + 0.28, 4.02, 7.7, 'metal', 0x8b8a84);
  for (let i = 0; i < 12; i++) {
    const x = 3.5 + i * 0.33;
    inclinado(x, x + 0.09, 4.525, F2 + 0.28, 4.045, 7.7, 'metal', 0x706f6a);
  }

  // ---------- mural helpers ----------
  const poli = (z, c, a, b, d, e) =>
    cuad([a[0], a[1], z], [b[0], b[1], z], [d[0], d[1], z], [e[0], e[1], z], 'liso', c);
  const disco = (z, cx, cy, rx, ry, c, n = 12) => {
    const p = k => [cx + rx * Math.cos(k * 2 * Math.PI / n), cy + ry * Math.sin(k * 2 * Math.PI / n)];
    for (let k = 0; k < n; k += 2) poli(z, c, [cx, cy], p(k), p(k + 1), p(k + 2));
  };

  // ---------- creature mural (left wall) ----------
  const L = k => F1 - 0.012 * k;
  const cx = 1.7;
  pano('frente', 0.2, 3.2, 0, 4.95, L(1), 'liso', AZUL);
  pano('frente', 0.2, 3.2, 0, 0.3, L(2), 'liso', 0x35395c);
  for (const s of [-1, 1]) {
    const m = (z, c, ...pts) => {
      const q = pts.map(p => [cx + s * p[0], p[1]]);
      poli(z, c, q[0], q[1], q[2], q[3]);
    };
    // horns / ears
    m(L(2), NEGRO, [0.3, 3.55], [1.02, 3.2], [1.42, 3.85], [1.32, 4.7]);
    m(L(3), MAGENTA, [0.45, 3.58], [0.98, 3.32], [1.32, 3.88], [1.25, 4.5]);
    m(L(4), ROSA, [0.8, 3.65], [1.0, 3.5], [1.22, 3.9], [1.2, 4.28]);
    // head
    m(L(3), NEGRO, [0, 4.6], [0.62, 4.15], [0.95, 3.2], [0, 2.3]);
    m(L(4), MENTA, [0, 4.45], [0.55, 4.06], [0.85, 3.22], [0, 2.45]);
    m(L(5), MAGENTA, [0.12, 4.2], [0.48, 3.98], [0.6, 3.7], [0.2, 3.72]);
    m(L(5), NEGRO, [0.1, 3.3], [0.42, 3.62], [0.8, 3.3], [0.4, 3.02]);
    // cheeks and jaw
    m(L(2), NEGRO, [0.3, 2.95], [1.05, 3.1], [0.95, 2.45], [0.35, 2.15]);
    m(L(3), 0x5a78b8, [0.4, 2.8], [0.95, 2.95], [0.86, 2.52], [0.42, 2.28]);
    m(L(5), BLANCO, [0.08, 2.72], [0.3, 2.86], [0.24, 2.62], [0.08, 2.52]);
    disco(L(6), cx + s * 0.42, 3.32, 0.18, 0.18, AMAR);
    disco(L(7), cx + s * 0.42, 3.32, 0.08, 0.08, NEGRO, 8);
    for (let k = 0; k < 4; k++) disco(L(4), cx + s * (0.62 + k * 0.15), 3.55 + k * 0.17, 0.035, 0.035, BLANCO, 6);
  }
  disco(L(6), cx, 3.88, 0.2, 0.2, AMAR);
  disco(L(7), cx, 3.88, 0.09, 0.09, NEGRO, 8);
  poli(L(6), MAGENTA, [cx, 3.5], [cx + 0.12, 3.05], [cx, 2.85], [cx - 0.12, 3.05]);

  // pink wild-style lettering
  poli(L(2), NEGRO, [0.28, 0.32], [3.14, 0.32], [3.05, 2.42], [0.42, 2.5]);
  const letra = (a, b, c, d) => poli(L(4), ROSA, a, b, c, d);
  letra([0.36, 0.45], [0.66, 0.45], [0.92, 2.3], [0.62, 2.35]);
  letra([0.66, 2.35], [0.94, 2.3], [1.28, 0.5], [0.98, 0.45]);
  letra([0.55, 1.1], [1.1, 1.1], [1.05, 1.4], [0.6, 1.4]);
  letra([1.38, 0.6], [1.66, 0.45], [1.68, 2.1], [1.36, 1.95]);
  letra([1.5, 1.8], [2.12, 1.72], [2.02, 2.15], [1.55, 2.12]);
  letra([1.5, 0.45], [2.05, 0.6], [2.1, 0.95], [1.5, 0.85]);
  letra([2.24, 0.45], [2.52, 0.45], [2.5, 2.3], [2.2, 2.2]);
  letra([2.5, 1.2], [2.68, 1.55], [3.02, 2.3], [2.72, 2.25]);
  letra([2.5, 1.35], [2.72, 1.5], [3.08, 0.5], [2.78, 0.42]);
  for (let i = 0; i < 5; i++) {
    const a = 0.5 + i * 0.55;
    poli(L(5), 0xf3b9ae, [a, 0.7], [a + 0.06, 0.7], [a + 0.12, 1.05], [a + 0.06, 1.05]);
  }

  // ---------- grey central bay ----------
  const R = k => F2 - 0.012 * k;
  pano('frente', 3.2, 5.0, 0, 0.45, R(1), 'liso', GRIS_OSC);
  // tag on the wall
  disco(R(2), 3.62, 0.95, 0.3, 0.42, 0xb9b04a, 10);
  disco(R(3), 3.62, 1.0, 0.18, 0.26, 0x3c4644, 8);
  poli(R(4), BLANCO, [3.5, 0.95], [3.75, 1.05], [3.75, 1.14], [3.5, 1.04]);
  // metal door with glazed transom
  caja(4.02, 4.1, 0, 3.05, F2 - 0.06, F2 + 0.02, 'metal', 0x63676a);
  caja(4.9, 4.98, 0, 3.05, F2 - 0.06, F2 + 0.02, 'metal', 0x63676a);
  caja(4.02, 4.98, 3.0, 3.08, F2 - 0.06, F2 + 0.02, 'metal', 0x63676a);
  pano('frente', 4.1, 4.9, 0, 2.35, R(2), 'metal', 0x858a8d);
  caja(4.485, 4.515, 0, 2.35, F2 - 0.045, F2, 'metal', 0x565a5d);
  caja(4.56, 4.6, 1.0, 1.2, F2 - 0.08, F2, 'metal', 0x2b2b2b);
  ventana('frente', 4.1, 4.9, 2.4, 3.0, F2, {vidrio: 0x3a4650, marco: 0x63676a, grosor: 0.05, nx: 2});

  // ---------- shutter bay with bird mural ----------
  caja(5.0, 5.14, 0, 3.86, F2 - 0.08, F2 + 0.02, 'concreto', 0x8f8f8d);
  caja(7.36, 7.5, 0, 3.86, F2 - 0.08, F2 + 0.02, 'concreto', 0x8f8f8d);
  pano('frente', 5.14, 7.36, 0, 2.95, R(1), 'metal', 0x292b38);
  for (let i = 1; i < 12; i++)
    pano('frente', 5.14, 7.36, i * 0.245, i * 0.245 + 0.02, R(1.5), 'metal', 0x3b3e4c);
  const bx = 6.25;
  disco(R(2), bx, 0.95, 0.92, 0.9, 0x2f7f8c, 16);
  disco(R(3), bx, 0.92, 0.74, 0.74, 0xc9653a, 16);
  disco(R(4), bx, 0.88, 0.54, 0.58, 0x3e9a9a, 14);
  for (let k = 0; k < 9; k++) {
    const t = Math.PI * k / 8;
    disco(R(5), bx + 0.82 * Math.cos(t), 0.95 + 0.8 * Math.sin(t), 0.07, 0.07, k % 2 ? AMAR : 0xd8493d, 8);
  }
  poli(R(5), BLANCO, [bx - 0.3, 0.75], [bx + 0.3, 0.75], [bx + 0.13, 2.1], [bx - 0.13, 2.1]);
  disco(R(6), bx, 2.15, 0.25, 0.26, BLANCO);
  for (let k = -1; k <= 1; k++)
    poli(R(5), 0xc8362f, [bx + k * 0.12 - 0.07, 2.3], [bx + k * 0.12 + 0.07, 2.3], [bx + k * 0.2 + 0.05, 2.7], [bx + k * 0.2 - 0.05, 2.7]);
  poli(R(7), 0xd9822f, [bx - 0.07, 2.15], [bx + 0.07, 2.15], [bx + 0.02, 1.92], [bx - 0.02, 1.92]);
  disco(R(7), bx - 0.11, 2.22, 0.035, 0.035, NEGRO, 6);
  disco(R(7), bx + 0.11, 2.22, 0.035, 0.035, NEGRO, 6);
  poli(R(6), 0xc8362f, [bx, 1.6], [bx + 0.16, 1.2], [bx, 0.8], [bx - 0.16, 1.2]);
  // lintel and high glazed strip under the eave
  caja(5.14, 7.36, 2.95, 3.12, F2 - 0.1, F2 + 0.02, 'metal', 0x6e7275);
  ventana('frente', 5.2, 7.3, 3.18, 3.74, F2, {vidrio: 0x3a4650, marco: 0x6e7275, grosor: 0.05, nx: 4});

  // ---------- back and hidden sides ----------
  ventana('fondo', 3.9, 5.1, 1.2, 2.4, 7.7, {vidrio: 0x46525a, marco: 0x77797a, nx: 2});
  caja(5.9, 6.8, 0, 2.15, 7.66, 7.74, 'metal', 0x6b6e70);
  ventana('fondo', 1.1, 2.1, 2.6, 3.5, 2.9, {vidrio: 0x46525a, marco: 0x77797a, nx: 2});
}
