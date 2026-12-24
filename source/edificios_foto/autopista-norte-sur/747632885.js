export const medidas = { ancho: 12, fondo: 21.2, alto: 9.06 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e0, LADO = 0xcfd0cc, GRIS = 0x9ea3a3, MARCO = 0xd4d6d4;
  const OSC = 0x4c5051, VERDE = 0x7fa62a, AZUL = 0x2450b4, NARANJA = 0xe39a2c;
  const F = 0.25;   // plane of the glazed panels, behind the pilasters
  const R = 1.5;    // back of the entrance recess
  const G = 0.19;   // plane of the printed graphics

  // ---------- Massing ----------
  caja(0.1, 11.9, 0, 7.6, R, 21.1, 'liso', LADO);
  caja(0.1, 4.3, 0, 7.6, F, R, 'liso', LADO);
  caja(8, 11.9, 0, 7.6, F, R, 'liso', LADO);
  caja(4.3, 8, 3.4, 7.6, F, R, 'liso', LADO);
  // Tall blank front parapet with metal coping
  caja(0, 12, 6.2, 9, 0, F, 'liso', BLANCO);
  caja(0, 12, 9, 9.06, 0, 0.3, 'metal', 0x8d9294);
  // Parapet returns
  caja(0, 0.2, 7.6, 8.7, F, 1.6, 'liso', LADO);
  caja(11.8, 12, 7.6, 8.7, F, 1.6, 'liso', LADO);

  // ---------- Low gabled metal roof ----------
  const E = 7.62, C = 8.55, zb = 21.1;
  cuad([0.05, E, F], [6, C, F], [6, C, zb], [0.05, E, zb], 'metal', 0xa4a9aa);
  cuad([6, C, F], [11.95, E, F], [11.95, E, zb], [6, C, zb], 'metal', 0xa4a9aa);
  cuad([0.1, 7.6, zb], [11.9, 7.6, zb], [6, C, zb], [6, C, zb], 'liso', LADO);
  caja(5.85, 6.15, C - 0.06, C + 0.05, F, zb, 'metal', 0x8b9092);
  const yr = x => E + (C - E) * (1 - Math.abs(x - 6) / 5.95);
  for (let k = 0; k < 4; k++) {
    const z0 = 2.6 + k * 4.7, z1 = z0 + 2.6;
    for (const [a, b] of [[2.2, 3.2], [8.8, 9.8]]) {
      cuad([a, yr(a) + 0.03, z0], [b, yr(b) + 0.03, z0], [b, yr(b) + 0.03, z1], [a, yr(a) + 0.03, z1], 'liso', 0xd5dddb);
    }
  }
  for (let k = 1; k < 20; k++) {
    const z = 0.6 + k;
    cuad([0.1, yr(0.1) + 0.02, z], [6, C + 0.02, z], [6, C + 0.02, z + 0.05], [0.1, yr(0.1) + 0.02, z + 0.05], 'metal', 0x8f9596);
    cuad([6, C + 0.02, z], [11.9, yr(11.9) + 0.02, z], [11.9, yr(11.9) + 0.02, z + 0.05], [6, C + 0.02, z + 0.05], 'metal', 0x8f9596);
  }

  // ---------- Party walls: structural ribs and gutters ----------
  for (let k = 0; k <= 5; k++) {
    const z = F + k * 4.11;
    caja(0, 0.1, 0, 7.5, z, z + 0.3, 'liso', BLANCO);
    caja(11.9, 12, 0, 7.5, z, z + 0.3, 'liso', BLANCO);
  }
  caja(0, 0.12, 7.46, 7.64, F, 21.1, 'metal', 0x8b9092);
  caja(11.88, 12, 7.46, 7.64, F, 21.1, 'metal', 0x8b9092);
  caja(0, 0.1, 5.2, 5.32, F, 21.1, 'liso', 0xb9bbb7);
  caja(11.9, 12, 5.2, 5.32, F, 21.1, 'liso', 0xb9bbb7);

  // ---------- Facade frame ----------
  for (const [a, b] of [[0, 0.3], [4, 4.3], [8, 8.3], [11.7, 12]]) {
    caja(a, b, 0, 6.2, 0, F, 'liso', BLANCO);
  }
  const vanos = [[0.3, 4], [4.3, 8], [8.3, 11.7]];
  for (const [a, b] of vanos) {
    caja(a, b, 3.4, 3.56, 0.08, F, 'liso', BLANCO);
    caja(a, b, 5.62, 5.76, 0.05, F, 'liso', BLANCO);
    // ventilation louvres
    pano('frente', a, b, 5.76, 6.2, F - 0.02, 'metal', 0x6d7272);
  }
  for (let i = 0; i < 4; i++) {
    const y = 5.79 + i * 0.105;
    caja(0, 12, y, y + 0.05, -0.04, F, 'metal', 0xb3b7b5);
  }

  // ---------- Glazed panels ----------
  const op = (nx, ny) => ({ vidrio: GRIS, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: nx, ny: ny });
  ventana('frente', 0.3, 4, 3.56, 5.62, F, op(3, 1));
  ventana('frente', 4.3, 8, 3.56, 5.62, F, op(1, 1));
  ventana('frente', 8.3, 11.7, 3.56, 5.62, F, op(2, 1));
  ventana('frente', 0.3, 4, 0.12, 3.4, F, op(3, 1));
  ventana('frente', 8.3, 11.7, 0.12, 3.4, F, op(3, 1));
  caja(0.3, 4, 0, 0.12, 0.1, F, 'concreto', 0x8c8d89);
  caja(8.3, 11.7, 0, 0.12, 0.1, F, 'concreto', 0x8c8d89);

  // Printed tree over the entrance
  const linea = (x0, y0, x1, y1, w0, w1, color) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / l / 2, ny = dx / l / 2;
    cuad([x0 + nx * w0, y0 + ny * w0, G], [x0 - nx * w0, y0 - ny * w0, G],
         [x1 - nx * w1, y1 - ny * w1, G], [x1 + nx * w1, y1 + ny * w1, G], 'liso', color);
  };
  const lim = (v, a, b) => Math.max(a, Math.min(b, v));
  const rama = (x, y, ang, l, w, n) => {
    const x1 = lim(x + Math.sin(ang) * l, 4.45, 7.85);
    const y1 = lim(y + Math.cos(ang) * l * 0.8, 3.68, 5.52);
    linea(x, y, x1, y1, w, w * 0.65, OSC);
    if (n > 0) {
      const s = n % 2 ? 0.06 : -0.06;
      rama(x1, y1, ang - 0.42 + s, l * 0.8, w * 0.65, n - 1);
      rama(x1, y1, ang + 0.46 + s, l * 0.76, w * 0.65, n - 1);
    }
  };
  linea(6.2, 3.62, 6.2, 4.05, 0.2, 0.13, OSC);
  for (const a of [-1.3, -0.75, -0.2, 0.3, 0.8, 1.3]) rama(6.2, 4.0, a, 0.5, 0.065, 5);

  // Printed aeroplane, left bay
  linea(0.9, 4.2, 1.85, 4.45, 0.09, 0.05, OSC);
  linea(1.35, 4.32, 1.12, 4.04, 0.16, 0.05, OSC);
  linea(1.4, 4.34, 1.2, 4.56, 0.12, 0.04, OSC);
  linea(0.95, 4.21, 0.85, 4.45, 0.1, 0.05, OSC);

  // Printed skylines
  const torre = (a, b, y0, y1, c) => pano('frente', a, b, y0, y1, G, 'liso', c);
  const izq = [[0.4, 0.7, 1.2], [0.7, 0.95, 1.75], [0.95, 1.3, 1.4], [1.3, 1.5, 2.2], [1.5, 1.85, 1.55], [1.85, 2.15, 1.9], [2.15, 2.4, 1.3], [3.7, 3.94, 1.7]];
  izq.forEach((t, i) => torre(t[0], t[1], 0.2, t[2], i % 2 ? 0x606566 : OSC));
  // arched tower
  torre(2.45, 2.75, 0.2, 3.3, OSC);
  torre(3.35, 3.65, 0.2, 3.3, OSC);
  torre(2.75, 3.35, 2.6, 3.3, OSC);
  cuad([2.75, 2.6, G], [2.75, 2.1, G], [2.9, 2.45, G], [3.05, 2.6, G], 'liso', OSC);
  cuad([3.35, 2.6, G], [3.35, 2.1, G], [3.2, 2.45, G], [3.05, 2.6, G], 'liso', OSC);
  const der = [[8.4, 8.8, 1.5], [8.8, 9.05, 2.3], [9.05, 9.35, 1.8], [9.35, 9.65, 2.75], [9.65, 10, 2.0], [10, 10.3, 2.5], [10.3, 10.6, 1.7], [10.6, 11.6, 3.3]];
  der.forEach((t, i) => torre(t[0], t[1], 0.2, t[2], i % 2 ? OSC : 0x606566));
  torre(10.65, 11.55, 3.62, 4.5, OSC);
  torre(10.8, 11.4, 4.5, 4.95, OSC);
  torre(11.0, 11.25, 4.95, 5.4, OSC);
  for (let i = 0; i < 6; i++) pano('frente', 10.85, 11.45, 1.5 + i * 0.22, 1.58 + i * 0.22, G - 0.015, 'liso', 0xb9bdbc);

  // ---------- Recessed entrance ----------
  caja(4.3, 8, 0, 0.03, F, R, 'concreto', 0x8f8e89);
  caja(4.3, 8, 2.85, 3.4, 0.3, 0.7, 'metal', 0x46494a);
  for (let i = 0; i < 5; i++) caja(4.3, 8, 2.88 + i * 0.1, 2.93 + i * 0.1, 0.25, 0.3, 'metal', 0x6b6f70);
  caja(4.3, 4.38, 0, 2.85, 0.27, 0.4, 'metal', 0x5b5f60);
  caja(7.92, 8, 0, 2.85, 0.27, 0.4, 'metal', 0x5b5f60);
  pano('frente', 4.3, 8, 0, 3.4, R - 0.01, 'liso', 0xa9adab);
  caja(4.3, 6.1, 0, 1.05, R - 0.1, R, 'liso', 0x294a7c);
  ventana('frente', 4.6, 6, 1.3, 2.4, R - 0.01, { vidrio: 0x39444a, marco: 0x777c7d, nx: 2 });
  ventana('frente', 6.2, 7.3, 0.03, 2.5, R - 0.01, { vidrio: 0x2d363b, marco: 0x777c7d, nx: 2 });
  caja(7.35, 7.95, 0, 2.7, R - 0.08, R, 'liso', 0x5d9132);

  // ---------- Raised C1 logo ----------
  const cx = 6.1, cy = 7.8, ro = 0.83, ri = 0.43, zf = -0.18, n = 20;
  const a0 = 0.72, a1 = Math.PI * 2 - 0.72;
  const pt = (a, r, z) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r * 1.05, z];
  for (let i = 0; i < n; i++) {
    const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n;
    cuad(pt(a, ri, zf), pt(a, ro, zf), pt(b, ro, zf), pt(b, ri, zf), 'liso', VERDE);
    cuad(pt(a, ro, zf), pt(a, ro, 0), pt(b, ro, 0), pt(b, ro, zf), 'liso', 0x5f8020);
    cuad(pt(a, ri, zf), pt(a, ri, 0), pt(b, ri, 0), pt(b, ri, zf), 'liso', 0x5f8020);
  }
  for (const a of [a0, a1]) cuad(pt(a, ri, zf), pt(a, ro, zf), pt(a, ro, 0), pt(a, ri, 0), 'liso', 0x5f8020);
  // serifs of the C
  caja(6.55, 6.74, 8.05, 8.6, zf, 0, 'liso', VERDE);
  // number 1
  caja(7.05, 7.55, 6.93, 8.7, -0.24, 0, 'liso', AZUL);
  caja(6.8, 7.05, 6.93, 7.23, -0.24, 0, 'liso', AZUL);
  caja(6.8, 7.05, 8.2, 8.5, -0.24, 0, 'liso', AZUL);
  caja(7.55, 7.86, 6.93, 8.7, -0.22, 0, 'liso', NARANJA);
  caja(7.86, 8.02, 6.93, 7.23, -0.22, 0, 'liso', NARANJA);
  const letras = (t, x0, x1, z, fondo, tinta) => {
    const h = 1.6 / t.length;
    for (let i = 0; i < t.length; i++) {
      aviso('frente', x0, x1, 8.62 - (i + 1) * h, 8.62 - i * h, z, t[i], { fondo: fondo, tinta: tinta });
    }
  };
  letras('CURADORA', 7.2, 7.42, -0.255, AZUL, 0xffffff);
  letras('URBANA', 7.6, 7.81, -0.235, NARANJA, 0x6b4a1c);

  // Wall lettering
  aviso('frente', 8.4, 11.7, 7.85, 8.45, -0.02, 'CURADURÍA', { fondo: BLANCO, tinta: 0x25282a });
  aviso('frente', 8.5, 11.6, 7.2, 7.68, -0.02, 'www.curaduria1.com', { fondo: BLANCO, tinta: 0x3b4a25 });

  // ---------- Back facade (inferred) ----------
  for (const x of [0.1, 3.95, 7.75, 11.6]) caja(x, x + 0.3, 0, 7.5, 21.1, 21.2, 'liso', BLANCO);
  for (const [a, b] of [[0.8, 3.5], [4.7, 7.3], [8.5, 11.2]]) {
    ventana('fondo', a, b, 4.6, 5.8, 21.1, { vidrio: 0x66757b, marco: 0x8b9092, nx: 3 });
  }
  pano('fondo', 5.4, 6.5, 0, 2.3, 21.12, 'metal', 0x6d7274);
}
