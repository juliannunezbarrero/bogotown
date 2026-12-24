export const medidas = { ancho: 9.6, fondo: 10.9, alto: 3.85 };

export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The photos show no tall building here: the marked lot is closed by a high
  // mural-painted wall, with only trees and distant buildings visible above it.
  // The orange/brick block in the oblique views is the neighbour on the right.
  // INFERRED: side and back walls, yard, and a low shed hidden behind the wall.
  // The street wall has no glazing; the only windows are on the inferred shed.
  const W = 9.6, D = 10.9, H = 3.75, T = 0.2;
  const GRIS = 0x777b7b, MURO = 0x85837d, REMATE = 0x5d5f5e;
  const NEGRO = 0x25292b, OSCURO = 0x414749, MEDIO = 0x5b6163;
  const CLARO = 0xaeb3b1, BLANCO = 0xd3d6d2, AZUL = 0x628b9c, VERDE = 0x3f7770;

  // Perimeter walls
  caja(0, W, 0, H, 0, T, 'liso', GRIS);
  caja(0, T, 0, H, T, D - T, 'concreto', MURO);
  caja(W - T, W, 0, H, T, D - T, 'ladrillo', 0x9a6550);
  caja(0, W, 0, H, D - T, D, 'ladrillo', 0x94614d);

  // Thin copings
  caja(0, W, H, H + 0.1, 0, T, 'concreto', REMATE);
  caja(0, T, H, H + 0.1, T, D - T, 'concreto', REMATE);
  caja(W - T, W, H, H + 0.1, T, D - T, 'concreto', REMATE);
  caja(0, W, H, H + 0.1, D - T, D, 'concreto', REMATE);

  // Yard
  caja(T, W - T, 0, 0.06, T, D - T, 'concreto', 0x77786a);

  // Inferred low shed against the back wall
  const sz = 7.4, sh = 2.6;
  caja(T, W - T, 0.06, sh, sz, D - T, 'concreto', 0x99958b);
  caja(T, W - T, sh, sh + 0.14, sz - 0.3, D - T, 'metal', 0x747a7b);
  rejilla(0.5, 6.7, 0.95, 2.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, sz,
      {vidrio: 0x52656c, marco: 0x3b4042, nx: 3, ny: 1});
  }, {margenX: 0.2, margenY: 0});
  caja(7.35, 8.35, 0.06, 2.2, sz - 0.05, sz, 'metal', 0x4b5355);

  // Mural helpers
  const cx = v => Math.max(0.03, Math.min(W - 0.03, v));
  const cy = v => Math.max(0.05, Math.min(H - 0.03, v));
  const z = n => -0.012 * n;
  const forma = (p, n, color) => cuad(
    [cx(p[0]), cy(p[1]), z(n)], [cx(p[2]), cy(p[3]), z(n)],
    [cx(p[4]), cy(p[5]), z(n)], [cx(p[6]), cy(p[7]), z(n)],
    'liso', color);

  const hoja = (x, y, largo, grados, ancho, color, n) => {
    const a = grados * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    const kite = (l, w, capa, col) => forma([
      x, y,
      x + c * l * 0.42 - s * w, y + s * l * 0.42 + c * w,
      x + c * l, y + s * l,
      x + c * l * 0.42 + s * w, y + s * l * 0.42 - c * w
    ], capa, col);
    kite(largo, ancho, n, NEGRO);
    kite(largo * 0.92, ancho * 0.8, n + 1, color);
    kite(largo * 0.85, ancho * 0.1, n + 2, NEGRO);
  };

  // Soft tonal background
  forma([0.03, 0.05, 9.57, 0.05, 9.57, 0.5, 0.03, 0.7], 1, MEDIO);
  forma([0.03, 2.5, 2.8, 3.1, 2.3, 3.72, 0.03, 3.72], 1, MEDIO);
  forma([5.6, 3.0, 9.57, 2.3, 9.57, 3.72, 5.2, 3.72], 1, 0x687173);

  // Large leaves on the left and along the top
  const hojas = [
    [0.15, 1.5, 1.5, 65, 0.27, CLARO], [0.4, 1.4, 1.9, 38, 0.3, MEDIO],
    [0.3, 1.2, 1.7, 8, 0.26, CLARO], [0.2, 1.1, 1.3, -32, 0.23, OSCURO],
    [1.6, 2.2, 1.5, 72, 0.25, OSCURO], [1.8, 2.2, 1.7, 40, 0.28, CLARO],
    [1.9, 2.1, 1.5, 12, 0.22, MEDIO], [1.6, 2.2, 1.4, 130, 0.23, CLARO],
    [3.6, 2.7, 1.2, 48, 0.2, OSCURO], [3.8, 2.7, 1.4, 20, 0.2, CLARO],
    [5.4, 2.7, 1.3, 42, 0.2, MEDIO], [5.6, 2.6, 1.4, 14, 0.18, OSCURO]
  ];
  for (const h of hojas) hoja(h[0], h[1], h[2], h[3], h[4], h[5], 2);

  // Dark mass behind the angular lettering
  forma([1.4, 0.65, 7.7, 0.35, 7.9, 1.9, 2.1, 2.45], 5, OSCURO);

  // Angular lettering: dark outline, pale face, highlight
  const trazos = [
    [1.1, 0.75, 2.5, 1.0, 2.85, 1.35, 1.6, 1.15],
    [2.1, 1.0, 2.5, 0.95, 3.1, 2.45, 2.65, 2.3],
    [2.4, 2.0, 3.7, 2.25, 4.0, 2.6, 2.7, 2.4],
    [3.0, 0.6, 3.45, 0.65, 3.75, 2.05, 3.35, 2.0],
    [3.3, 1.15, 4.4, 1.45, 4.6, 1.8, 3.5, 1.5],
    [4.1, 0.55, 4.5, 0.6, 4.95, 2.4, 4.5, 2.2],
    [4.6, 1.8, 5.7, 2.05, 6.0, 2.4, 4.8, 2.2],
    [4.7, 0.65, 5.8, 0.8, 6.05, 1.15, 4.85, 1.0],
    [5.4, 0.9, 5.8, 0.95, 6.2, 2.15, 5.8, 2.05],
    [6.1, 0.55, 6.5, 0.6, 6.85, 2.2, 6.45, 2.05],
    [6.4, 1.2, 7.4, 1.65, 7.9, 2.15, 6.6, 1.65],
    [6.5, 0.5, 7.7, 0.6, 8.05, 0.95, 6.7, 0.9]
  ];
  trazos.forEach((t, i) => {
    let mx = 0, my = 0;
    for (let k = 0; k < 8; k += 2) { mx += t[k] / 4; my += t[k + 1] / 4; }
    const escala = f => t.map((v, k) =>
      k % 2 ? my + (v - my) * f : mx + (v - mx) * f);
    forma(escala(1.15), 6, NEGRO);
    forma(escala(0.93), 7, i % 3 === 1 ? 0x929998 : CLARO);
    const q = escala(0.8);
    forma([
      q[0], q[1],
      q[0] + (q[2] - q[0]) * 0.25, q[1] + (q[3] - q[1]) * 0.25,
      q[6] + (q[4] - q[6]) * 0.25, q[7] + (q[5] - q[7]) * 0.25,
      q[6], q[7]
    ], 8, BLANCO);
  });

  // Fine slashes around the lettering
  for (let i = 0; i < 12; i++) {
    const x = 1.3 + i * 0.53, y = 0.25 + (i % 3) * 0.09;
    forma([x, y, x + 0.06, y, x + 0.48, y + 0.42, x + 0.4, y + 0.42],
      6, i % 2 ? CLARO : NEGRO);
  }

  // Blue-grey wings and circular bird emblem at the right end
  const ex = 8.55, ey = 1.95;
  for (let i = 0; i < 5; i++) {
    const y = ey + 0.35 + i * 0.2;
    forma([ex - 0.45, y - 0.1, ex - 0.4, y + 0.02,
      ex - 1.75 + i * 0.12, y + 0.55, ex - 1.6 + i * 0.12, y + 0.38],
      8, i % 2 ? AZUL : NEGRO);
    forma([ex + 0.4, y - 0.1, ex + 0.36, y + 0.02,
      ex + 0.96, y + 0.42, ex + 0.98, y + 0.28],
      8, i % 2 ? AZUL : NEGRO);
  }
  const anillo = (x, y, r0, r1, lados, n, color) => {
    for (let i = 0; i < lados; i++) {
      const a = i * 2 * Math.PI / lados, b = (i + 1) * 2 * Math.PI / lados;
      forma([
        x + r0 * Math.cos(a), y + r0 * Math.sin(a),
        x + r1 * Math.cos(a), y + r1 * Math.sin(a),
        x + r1 * Math.cos(b), y + r1 * Math.sin(b),
        x + r0 * Math.cos(b), y + r0 * Math.sin(b)
      ], n, color);
    }
  };
  anillo(ex, ey, 0.02, 0.86, 28, 9, NEGRO);
  anillo(ex, ey, 0.69, 0.8, 28, 10, BLANCO);
  anillo(ex, ey, 0.02, 0.63, 24, 10, AZUL);
  forma([ex - 0.5, ey + 0.25, ex - 0.12, ey - 0.42,
    ex, ey - 0.52, ex, ey + 0.08], 11, BLANCO);
  forma([ex + 0.5, ey + 0.25, ex + 0.12, ey - 0.42,
    ex, ey - 0.52, ex, ey + 0.08], 11, CLARO);
  anillo(ex - 0.19, ey + 0.2, 0.02, 0.18, 14, 12, BLANCO);
  anillo(ex + 0.19, ey + 0.2, 0.02, 0.18, 14, 12, BLANCO);
  anillo(ex - 0.19, ey + 0.2, 0.01, 0.08, 10, 13, NEGRO);
  anillo(ex + 0.19, ey + 0.2, 0.01, 0.08, 10, 13, NEGRO);
  forma([ex - 0.07, ey + 0.08, ex, ey + 0.14,
    ex + 0.07, ey + 0.08, ex, ey - 0.13], 13, 0xb39a62);

  // Scrollwork under the emblem
  for (let i = 0; i < 4; i++) {
    const y = 0.35 + i * 0.18;
    forma([ex - 0.7 + i * 0.1, y, ex + 0.55 - i * 0.05, y + 0.12,
      ex + 0.7 - i * 0.05, y + 0.25, ex - 0.6 + i * 0.1, y + 0.09],
      8, i % 2 ? BLANCO : AZUL);
  }

  // Narrow red and green edge strips at the right end of the wall
  caja(W - 0.16, W - 0.08, 0, H, -0.06, 0, 'metal', 0xa34336);
  caja(W - 0.08, W, 0, H, -0.06, 0, 'metal', VERDE);
}
