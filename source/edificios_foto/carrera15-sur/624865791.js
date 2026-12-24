export const medidas = { ancho: 24.1, fondo: 30.7, alto: 12.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 24.1, B = W / 4, D = 16;
  const BLANCO = 0xd8d3c6, CREMA = 0xd6cbb2, PILAR = 0xcfc8b8, SUCIO = 0xa39a88, JUNTA = 0xa8a294;
  const MADERA = 0x9a6f42, MARCOBL = 0xc9c6bd, TEJA = 0xad7a69, TEJA2 = 0x8f5f51;
  const OSC = 0x2c3134, NEGRO = 0x17181a;
  const WZ = 0.3; // window plane, recessed from the spandrels
  const GZ = 0.7; // shopfront plane

  // ---------- massing ----------
  caja(0.03, W - 0.03, 2.9, 11.4, WZ, D, 'concreto', BLANCO);
  caja(0.03, W - 0.03, 0, 2.9, GZ, D, 'concreto', 0xc9c3b5);
  caja(3.5, 20.6, 0, 3.4, D, 30.7, 'concreto', 0xbdb6a8);

  // slab lines and parapets on the party walls
  for (const y of [2.9, 5.8, 8.6]) {
    caja(0, 0.06, y, y + 0.22, WZ, D, 'concreto', 0xb5ae9f);
    caja(W - 0.06, W, y, y + 0.22, WZ, D, 'concreto', 0xb5ae9f);
  }
  caja(0, 0.2, 11.2, 11.75, WZ, D, 'concreto', 0xc2bbad);
  caja(W - 0.2, W, 11.2, 11.75, WZ, D, 'concreto', 0xc2bbad);
  caja(0.2, W - 0.2, 11.2, 11.65, D - 0.2, D, 'concreto', 0xc2bbad);

  // ---------- roof ----------
  techo(0.2, W - 0.2, WZ, D - 0.2, 11.42, 'concreto', 0x8d8a83);
  for (let i = 1; i < 4; i++) caja(i * B - 0.1, i * B + 0.1, 11.4, 11.55, 0.4, D - 0.2, 'concreto', 0x9d978b);
  caja(10.4, 13.6, 11.4, 12.05, 7, 11, 'concreto', 0xbab3a5);
  techo(10.6, 13.4, 7.2, 10.8, 12.07, 'vidrio', 0x8fa3ab);
  caja(4, 5.4, 11.4, 11.8, 9, 10.4, 'metal', 0x9a9d9e);
  caja(18.6, 20, 11.4, 11.8, 9, 10.4, 'metal', 0x9a9d9e);

  // ---------- terracotta ribbed crown ----------
  caja(0, W, 11.25, 12.06, -0.1, 0.42, 'liso', TEJA2);
  const nr = 84;
  for (let i = 0; i < nr; i++) {
    const a = i * W / nr;
    caja(a + 0.03, a + W / nr - 0.05, 11.25, 12.06, -0.18, -0.1, 'liso', TEJA);
  }
  caja(0, W, 12.04, 12.1, -0.2, 0.44, 'metal', 0x9c6d5e);

  // ---------- spandrels ----------
  const bandas = [[3.05, 4.2], [5.95, 7.0], [8.75, 9.7]];
  for (let b = 0; b < 4; b++) {
    const x0 = b * B, x1 = x0 + B, col = b < 2 ? BLANCO : CREMA;
    for (const [y0, y1] of bandas) {
      caja(x0, x1, y0, y1, 0, WZ, 'concreto', col);
      caja(x0 + 0.15, x1 - 0.15, y1 - 0.02, y1 + 0.05, -0.05, WZ, 'concreto', SUCIO);
      for (let k = 1; k < 5; k++) {
        const jx = x0 + k * B / 5;
        pano('frente', jx - 0.012, jx + 0.012, y0 + 0.02, y1 - 0.04, -0.008, 'liso', JUNTA);
      }
      for (let k = 0; k < 4; k++) {
        const sx = x0 + 0.5 + ((k * 7 + b * 3) % 11) * 0.45;
        pano('frente', sx, sx + 0.3, y1 - 0.22, y1 - 0.03, -0.01, 'concreto', 0xb9b09e);
      }
    }
  }
  // slab edges (head of each window row)
  for (const y of [5.75, 8.55]) {
    caja(0, W, y, y + 0.17, -0.07, WZ, 'concreto', 0xddd8cc);
    pano('frente', 0.2, W - 0.2, y + 0.17, y + 0.21, -0.012, 'liso', 0x7d776b);
  }
  caja(0, W, 2.85, 3.05, -0.16, GZ, 'concreto', 0xc6c0b2);
  pano('frente', 0, W, 3.05, 3.1, -0.012, 'liso', 0x7d776b);

  // ---------- pilasters ----------
  for (let i = 0; i <= 4; i++) {
    const c = i * B;
    const a0 = Math.max(0, c - 0.18), a1 = Math.min(W, c + 0.18);
    caja(a0, a1, 3.05, 11.25, -0.09, WZ, 'concreto', PILAR);
    caja(a0, a1, 0, 2.85, 0.02, GZ, 'concreto', 0xd6d1c5);
  }

  // ---------- upper windows ----------
  // cortes: pane limits as fractions; colores: glass colour of each pane
  function vano(a0, a1, y0, y1, cortes, colores, marco) {
    for (let i = 0; i < cortes.length - 1; i++) {
      ventana('frente', a0 + (a1 - a0) * cortes[i], a0 + (a1 - a0) * cortes[i + 1], y0, y1, WZ,
        { vidrio: colores[i % colores.length], marco, grosor: 0.055, saliente: 0.07 });
    }
  }
  function cortina(a0, a1, y0, y1, color, paso) {
    const n = Math.max(1, Math.round((a1 - a0) / paso));
    for (let i = 0; i < n; i++) {
      const s = a0 + (i + 0.2) * (a1 - a0) / n;
      pano('frente', s, s + 0.55 * (a1 - a0) / n, y0 + 0.07, y1 - 0.07, WZ - 0.045, 'liso', color);
    }
  }
  function parteluz(c, y0, y1) {
    caja(c - 0.1, c + 0.1, y0, y1, 0.08, WZ, 'concreto', 0xc9c1af);
  }
  const X = (b, t) => b * B + 0.2 + t * (B - 0.4);
  const G1 = 0x4a5052, G2 = 0x5d6260, ROSA = 0x8f7b7a, PERS = 0xb9bcb8, CUR = 0xaaa08a;

  // storey 4 (top)
  let y0 = 9.75, y1 = 11.25;
  vano(X(0, 0), X(0, 1), y0, y1, [0, 0.27, 0.48, 0.84, 1], [0x5b4f49, G1, 0x4b4644, G1], MADERA);
  vano(X(1, 0), X(1, 0.48), y0, y1, [0, 0.62, 1], [CUR, G2], MADERA);
  vano(X(1, 0.52), X(1, 1), y0, y1, [0, 0.38, 1], [G1, G2], MADERA);
  parteluz(X(1, 0.5), y0, y1);
  cortina(X(1, 0.02), X(1, 0.28), y0, y1, 0xcfcbc0, 0.24);
  cortina(X(1, 0.76), X(1, 0.98), y0, y1, 0xc7c3b8, 0.24);
  vano(X(2, 0), X(2, 0.48), y0, y1, [0, 0.5, 1], [ROSA, 0x7d6c6b], MADERA);
  vano(X(2, 0.52), X(2, 1), y0, y1, [0, 0.4, 1], [0x7d6c6b, ROSA], MADERA);
  parteluz(X(2, 0.5), y0, y1);
  vano(X(3, 0), X(3, 1), y0, y1, [0, 0.32, 0.5, 0.84, 1], [0x75686a, ROSA, 0x86716f, 0x5a4c48], MADERA);

  // storey 3
  y0 = 7.05; y1 = 8.55;
  vano(X(0, 0), X(0, 1), y0, y1, [0, 0.18, 0.69, 1], [G2, 0x555b59, G1], MADERA);
  vano(X(1, 0), X(1, 0.48), y0, y1, [0, 0.34, 1], [0x8a8d88, G1], MADERA);
  vano(X(1, 0.52), X(1, 1), y0, y1, [0, 0.36, 1], [G1, 0x8b8f8b], MADERA);
  parteluz(X(1, 0.5), y0, y1);
  pano('frente', X(1, 0.74), X(1, 0.95), 7.35, 8.25, WZ - 0.045, 'liso', 0xb4b5ae);
  vano(X(2, 0), X(2, 0.48), y0, y1, [0, 0.36, 1], [0x9b8b67, CUR], MADERA);
  vano(X(2, 0.52), X(2, 1), y0, y1, [0, 0.36, 1], [G1, 0x858781], MADERA);
  parteluz(X(2, 0.5), y0, y1);
  cortina(X(2, 0.02), X(2, 0.46), y0, y1, 0xc6b68f, 0.23);
  cortina(X(2, 0.71), X(2, 0.98), y0, y1, 0xaaa9a0, 0.2);
  vano(X(3, 0), X(3, 1), y0, y1, [0, 0.17, 0.56, 0.78, 1], [CUR, CUR, 0x8b7b5c, G2], MADERA);
  cortina(X(3, 0.02), X(3, 0.53), y0, y1, 0xd4cab2, 0.22);
  cortina(X(3, 0.6), X(3, 0.86), y0, y1, 0xc2ad83, 0.22);

  // storey 2
  y0 = 4.25; y1 = 5.75;
  vano(X(0, 0), X(0, 1), y0, y1, [0, 0.33, 0.5, 0.86, 1], [PERS, 0xa9adaa, PERS, 0xa2a6a3], MARCOBL);
  vano(X(1, 0), X(1, 0.48), y0, y1, [0, 0.66, 1], [PERS, 0xa6aaa7], MARCOBL);
  vano(X(1, 0.52), X(1, 1), y0, y1, [0, 0.6, 1], [PERS, 0xa6aaa7], MARCOBL);
  parteluz(X(1, 0.5), y0, y1);
  // white roller blinds
  for (const [b, s, e] of [[0, 0.02, 0.31], [0, 0.35, 0.48], [0, 0.52, 0.84], [1, 0.02, 0.3], [1, 0.54, 0.79]])
    pano('frente', X(b, s), X(b, e), 4.6, 5.67, WZ - 0.045, 'liso', 0xd2d2cc);
  vano(X(2, 0), X(2, 0.48), y0, y1, [0, 0.5, 0.82, 1], [CUR, CUR, G1], MADERA);
  vano(X(2, 0.52), X(2, 1), y0, y1, [0, 0.5, 1], [0x4a5060, 0x545a64], MADERA);
  parteluz(X(2, 0.5), y0, y1);
  cortina(X(2, 0.02), X(2, 0.38), y0, y1, 0xc9c1ab, 0.2);
  baranda('frente', X(2, 0.4), X(2, 0.48), 4.25, 0.18, { alto: 1.45, color: 0xd8d8d4, cada: 0.12 });
  baranda('frente', X(2, 0.53), X(2, 1), 4.25, 0.18, { alto: 1.45, color: 0xd8d8d4, cada: 0.14 });
  caja(X(2, 0.53), X(2, 1), 4.95, 4.98, 0.17, WZ, 'metal', 0xd8d8d4);
  vano(X(3, 0), X(3, 1), y0, y1, [0, 0.52, 1], [0x4d5150, 0x565248], MADERA);
  // goods in the beauty shop's upper window
  pano('frente', X(3, 0.12), X(3, 0.17), 4.5, 5.35, WZ - 0.045, 'liso', 0xa34a44);
  pano('frente', X(3, 0.22), X(3, 0.28), 4.45, 5.3, WZ - 0.045, 'liso', 0xcdbfae);
  pano('frente', X(3, 0.36), X(3, 0.42), 4.5, 5.2, WZ - 0.045, 'liso', 0xb9b3a8);
  pano('frente', X(3, 0.66), X(3, 0.84), 5.32, 5.42, WZ - 0.045, 'liso', 0xd98a3c);

  // ---------- ground floor ----------
  function estantes(a0, a1, b0, b1, z) {
    const cols = [0x8c5a3c, 0xb9a06a, 0x54687c, 0xa8483c, 0xc8c0aa, 0x5d7050];
    rejilla(a0, a1, b0, b1, Math.max(2, Math.round((a1 - a0) / 0.3)), 5, (p0, p1, q0, q1, i, j) => {
      pano('frente', p0, p1, q0, q1, z, 'liso', cols[(i * 5 + j * 3 + i * j) % 6]);
    }, { margenX: 0.03, margenY: 0.06 });
  }

  // bay 1: bookshop
  caja(0.18, B - 0.18, 2.4, 2.85, 0.15, GZ, 'liso', 0xb9583a);
  aviso('frente', 0.3, B - 0.3, 2.44, 2.8, 0.13, 'LIBRERIA  PAPELERIA', { fondo: 0xc8683c, tinta: 0xf6e3a0 });
  caja(0.18, B - 0.18, 0, 0.2, 0.55, GZ, 'concreto', 0x8f887c);
  ventana('frente', 0.25, 2.4, 0.2, 2.4, GZ, { vidrio: 0x33363a, marco: MADERA, nx: 2 });
  ventana('frente', 2.4, 3.6, 0.05, 2.4, GZ, { vidrio: 0x23272a, marco: MADERA });
  ventana('frente', 3.6, B - 0.25, 0.2, 2.4, GZ, { vidrio: 0x33363a, marco: MADERA, nx: 2 });
  estantes(0.4, 2.3, 0.4, 2.0, GZ - 0.045);
  estantes(3.75, 5.65, 0.4, 2.0, GZ - 0.045);

  // bay 2: gated entrance + small shop
  let g = B + 0.2;
  pano('frente', g, g + 2.75, 0, 2.85, GZ - 0.02, 'liso', 0x8b5444);
  for (let i = 0; i < 9; i++) pano('frente', g + 0.1 + i * 0.3, g + 0.22 + i * 0.3, 0.05, 2.7, GZ - 0.035, 'liso', 0x6f4035);
  baranda('frente', g, g + 2.75, 0, 0.35, { alto: 2.8, color: 0xe4e0d6, cada: 0.17 });
  for (const x of [g, g + 0.9, g + 1.8, g + 2.68]) caja(x, x + 0.07, 0, 2.85, 0.32, 0.39, 'metal', 0xe4e0d6);
  caja(g, g + 2.75, 1.2, 1.27, 0.32, 0.39, 'metal', 0xe4e0d6);
  caja(g + 2.75, g + 3.05, 0, 2.85, 0.1, GZ, 'concreto', 0xd6d1c5);
  const s0 = g + 3.05, s1 = 2 * B - 0.18;
  caja(s0, s1, 2.4, 2.85, 0.2, GZ, 'liso', 0x6d6a3c);
  aviso('frente', s0 + 0.05, s1 - 0.05, 2.43, 2.82, 0.18, 'JUGUETES Y REGALOS', { fondo: 0x77743f, tinta: 0xf0d9a0 });
  ventana('frente', s0, s0 + 1.55, 0.1, 2.4, GZ, { vidrio: 0x2c3034, marco: 0x6b6358, nx: 2 });
  ventana('frente', s0 + 1.55, s1, 0.02, 2.4, GZ, { vidrio: 0x202427, marco: 0x6b6358 });
  estantes(s0 + 0.1, s0 + 1.45, 0.3, 1.9, GZ - 0.045);
  aviso('frente', s0 + 0.2, s0 + 1.45, 2.02, 2.28, GZ - 0.08, 'ABIERTO', { fondo: 0x10142c, tinta: 0x5a78ff });

  // bay 3: comic shop, white gate, dark door
  g = 2 * B + 0.18;
  caja(g, g + 2.95, 2.45, 2.85, 0.25, GZ, 'liso', NEGRO);
  caja(g, g + 0.14, 0, 2.45, 0.25, GZ, 'liso', NEGRO);
  caja(g + 2.81, g + 2.95, 0, 2.45, 0.25, GZ, 'liso', NEGRO);
  ventana('frente', g + 0.14, g + 1.3, 0.03, 2.45, GZ, { vidrio: 0x23282c, marco: NEGRO, nx: 2 });
  ventana('frente', g + 1.3, g + 2.81, 0.15, 2.45, GZ, { vidrio: 0x2a3a42, marco: NEGRO });
  aviso('frente', g + 1.42, g + 2.1, 1.35, 1.75, GZ - 0.08, 'ABIERTO', { fondo: 0x2a2412, tinta: 0xf0d050 });
  pano('frente', g + 2.15, g + 2.7, 0.5, 2.1, GZ - 0.05, 'liso', 0x3f6470);
  pano('frente', g + 0.25, g + 0.6, 0.9, 2.0, GZ - 0.05, 'liso', 0x5c4a7a);
  disco(g + 1.8, 0.5, 0.24, 0.13, GZ - 0.08, 0xe0b62c);
  caja(g + 2.95, g + 3.2, 0, 2.85, 0.1, GZ, 'concreto', 0xd6d1c5);
  pano('frente', g + 3.2, g + 4.5, 0, 2.85, GZ - 0.02, 'liso', 0x35322f);
  baranda('frente', g + 3.2, g + 4.5, 0, 0.3, { alto: 2.8, color: 0xeeece6, cada: 0.16 });
  caja(g + 3.2, g + 3.28, 0, 2.85, 0.26, 0.34, 'metal', 0xeeece6);
  caja(g + 4.42, g + 4.5, 0, 2.85, 0.26, 0.34, 'metal', 0xeeece6);
  caja(g + 3.2, g + 4.5, 1.3, 1.38, 0.27, 0.34, 'metal', 0xeeece6);
  caja(g + 4.5, 3 * B - 0.18, 0, 2.85, 0.5, GZ, 'liso', 0x3a2e29);
  pano('frente', g + 5.06, g + 5.09, 0.05, 2.75, 0.49, 'liso', 0x1e1815);

  // bay 4: beauty shop
  g = 3 * B + 0.18;
  caja(g, W - 0.18, 2.6, 2.85, 0.3, GZ, 'liso', 0xd9d6cc);
  caja(g, g + 2.0, 0, 0.75, 0.4, GZ, 'liso', 0xd9d6cc);
  ventana('frente', g + 0.05, g + 2.0, 0.75, 2.6, GZ - 0.1, { vidrio: 0x3b4447, marco: 0xb9b9b4, nx: 2 });
  caja(g + 0.1, g + 1.95, 2.12, 2.55, 0.42, GZ, 'liso', 0x101418);
  aviso('frente', g + 0.13, g + 1.92, 2.15, 2.52, 0.4, '13/01/2026', { fondo: 0x0c1418, tinta: 0x9fe4f4 });
  caja(g + 2.0, g + 2.15, 0, 2.6, 0.4, GZ, 'liso', 0xd9d6cc);
  ventana('frente', g + 2.15, g + 3.75, 0.03, 2.6, GZ, { vidrio: 0x2b3033, marco: 0xb9b9b4, nx: 2 });
  caja(g + 3.75, W - 0.18, 0, 0.6, 0.4, GZ, 'liso', 0xd9d6cc);
  ventana('frente', g + 3.75, W - 0.2, 0.6, 2.6, GZ - 0.1, { vidrio: 0x8d9690, marco: 0xd0cec6, nx: 2 });
  pano('frente', g + 3.86, g + 4.55, 0.8, 2.45, GZ - 0.16, 'liso', 0x5b4740);
  disco(g + 4.2, 1.95, 0.2, 0.27, GZ - 0.18, 0xd3a78c);
  aviso('frente', g + 4.75, g + 5.5, 2.1, 2.42, GZ - 0.18, 'BELLEZA', { fondo: 0xd8cfae, tinta: 0x5a4030 });
  for (let i = 0; i < 4; i++)
    pano('frente', g + 4.73 + i * 0.2, g + 4.86 + i * 0.2, 0.85, 1.2, GZ - 0.17, 'liso', [0x3f7f78, 0xa93f4e, 0x3d5d8a, 0xb88a3a][i]);

  // ---------- signs on the first spandrel ----------
  function disco(cx, cy, rx, ry, z, color) {
    const n = 16, pt = (i) => {
      const t = i * 2 * Math.PI / n;
      return [cx + rx * Math.cos(t), cy + ry * Math.sin(t), z];
    };
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], pt(i), pt(i + 1), pt(i + 2), 'liso', color);
  }
  const c0 = 2 * B;
  disco(c0 + 0.55, 3.62, 0.38, 0.33, -0.1, NEGRO);
  disco(c0 + 0.55, 3.62, 0.31, 0.26, -0.11, 0xc79a35);
  disco(c0 + 0.55, 3.62, 0.27, 0.22, -0.12, 0x1d1b1a);
  aviso('frente', c0 + 0.32, c0 + 0.78, 3.52, 3.72, -0.13, 'COMICS', { fondo: 0x1d1b1a, tinta: 0xf0c850 });
  caja(c0 + 1.05, c0 + 4.5, 3.33, 3.88, -0.08, 0, 'liso', 0xe6e3da);
  aviso('frente', c0 + 1.08, c0 + 4.47, 3.6, 3.86, -0.09, 'TIENDA DE COMICS, MANGA', { fondo: 0xe6e3da, tinta: 0x1c1c1c });
  aviso('frente', c0 + 1.08, c0 + 4.47, 3.35, 3.6, -0.09, 'Y COLECCIONABLES', { fondo: 0xe6e3da, tinta: 0x1c1c1c });

  const b0 = 3 * B + 1.0, b1 = W - 0.4;
  caja(b0, b1, 3.12, 3.98, -0.14, 0, 'liso', 0x1e4f9c);
  disco(b0 + 0.42, 3.55, 0.33, 0.33, -0.15, 0x58c0b4);
  disco(b0 + 0.42, 3.55, 0.27, 0.27, -0.16, 0xe8f4f0);
  aviso('frente', b0 + 0.25, b0 + 0.59, 3.4, 3.7, -0.17, 'BB', { fondo: 0xe8f4f0, tinta: 0x2f9c92 });
  aviso('frente', b0 + 0.85, b1 - 0.98, 3.5, 3.9, -0.15, 'BOGOTANA DE BELLEZA', { fondo: 0x1e4f9c, tinta: 0xffffff });
  aviso('frente', b0 + 0.85, b0 + 2.3, 3.22, 3.46, -0.15, 'expertos en ti', { fondo: 0x1e4f9c, tinta: 0x74cfe0 });
  aviso('frente', b1 - 0.92, b1 - 0.06, 3.68, 3.9, -0.15, 'Telefonos:', { fondo: 0x1e4f9c, tinta: 0xffffff });
  aviso('frente', b1 - 0.92, b1 - 0.06, 3.43, 3.66, -0.15, '805 34 63', { fondo: 0x15305c, tinta: 0xf4d23c });
  aviso('frente', b1 - 0.92, b1 - 0.06, 3.18, 3.41, -0.15, '309 97 94', { fondo: 0x15305c, tinta: 0xf4d23c });

  // downpipe on the right edge
  caja(W - 0.1, W, 0, 11.25, -0.17, -0.07, 'metal', 0x6f6a62);

  // ---------- back ----------
  for (let b = 0; b < 4; b++) {
    for (const y of [4.3, 7.1, 9.75]) {
      ventana('fondo', b * B + 0.7, b * B + 2.8, y, y + 1.3, D, { vidrio: G2, marco: MADERA, nx: 2 });
      ventana('fondo', b * B + 3.4, b * B + 5.3, y, y + 1.3, D, { vidrio: G1, marco: MADERA, nx: 2 });
    }
  }
  for (const y of [5.8, 8.6]) caja(0.03, W - 0.03, y, y + 0.2, D, D + 0.06, 'concreto', 0xb5ae9f);

  // low rear volume
  techo(3.5, 20.6, D, 30.7, 3.42, 'concreto', 0x85827b);
  caja(3.5, 3.7, 3.4, 3.8, D, 30.7, 'concreto', 0xb0a99b);
  caja(20.4, 20.6, 3.4, 3.8, D, 30.7, 'concreto', 0xb0a99b);
  caja(3.7, 20.4, 3.4, 3.8, 30.5, 30.7, 'concreto', 0xb0a99b);
  for (let i = 0; i < 3; i++) {
    caja(5.5 + i * 5, 8 + i * 5, 3.4, 3.65, 20, 25, 'metal', 0x9a9d9e);
    techo(5.6 + i * 5, 7.9 + i * 5, 20.1, 24.9, 3.67, 'vidrio', 0x8fa3ab);
  }
  for (let i = 0; i < 4; i++)
    ventana('fondo', 4.4 + i * 4.1, 6.6 + i * 4.1, 1.2, 2.5, 30.62, { vidrio: OSC, marco: 0x8b8880, nx: 2 });
}
