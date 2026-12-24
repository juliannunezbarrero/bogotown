export const medidas = { ancho: 42.6, fondo: 44, alto: 10.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe3e5e6, BANDA = 0xcdd2da, AZUL = 0x213c88, AZUL2 = 0x162a66, GRIS = 0x8f9496;
  const VID = 0x56666f, LAMA = 0x929ca1, OSC = 0x3a4147, ROJO = 0xb3262e;

  // Lot outline: A front corner, B bend, C back left, D back right
  const V = [[30, 0], [18.4, 11.3], [0, 44], [42.6, 44]];
  const E = V.map((a, i) => {
    const b = V[(i + 1) % 4], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    return { a, L, ux: dx / L, uz: dz / L, nx: dz / L, nz: -dx / L };
  });
  // point on edge i, s metres along it, d metres inwards
  const P = (i, s, d, y) => {
    const e = E[i];
    return [e.a[0] + e.ux * s + e.nx * d, y, e.a[1] + e.uz * s + e.nz * d];
  };
  // outline inset by a different distance on each edge
  const ring = (ds) => V.map((v, i) => {
    const e = E[(i + 3) % 4], f = E[i], a = ds[(i + 3) % 4], b = ds[i];
    const det = e.nx * f.nz - e.nz * f.nx;
    return [v[0] + (a * f.nz - b * e.nz) / det, v[1] + (e.nx * b - f.nx * a) / det];
  });
  const at = (p, y) => [p[0], y, p[1]];
  const tapa = (r, y, mat, col) => cuad(at(r[0], y), at(r[1], y), at(r[2], y), at(r[3], y), mat, col);
  const prisma = (r, y0, y1, mat, cols, colTapa) => {
    for (let i = 0; i < 4; i++) {
      const a = r[i], b = r[(i + 1) % 4];
      cuad(at(b, y0), at(a, y0), at(a, y1), at(b, y1), mat, Array.isArray(cols) ? cols[i] : cols);
    }
    tapa(r, y1, mat, colTapa);
    if (y0 > 0) tapa(r, y0, mat, colTapa);
  };
  // flat strip and box parallel to an oblique wall
  const tira = (i, s0, s1, y0, y1, d, mat, col) =>
    cuad(P(i, s1, d, y0), P(i, s0, d, y0), P(i, s0, d, y1), P(i, s1, d, y1), mat, col);
  const bloque = (i, s0, s1, y0, y1, d0, d1, mat, col) => {
    tira(i, s0, s1, y0, y1, d0, mat, col);
    cuad(P(i, s0, d0, y0), P(i, s0, d1, y0), P(i, s0, d1, y1), P(i, s0, d0, y1), mat, col);
    cuad(P(i, s1, d0, y0), P(i, s1, d1, y0), P(i, s1, d1, y1), P(i, s1, d0, y1), mat, col);
    cuad(P(i, s0, d0, y1), P(i, s1, d0, y1), P(i, s1, d1, y1), P(i, s0, d1, y1), mat, col);
    cuad(P(i, s0, d0, y0), P(i, s1, d0, y0), P(i, s1, d1, y0), P(i, s0, d1, y0), mat, col);
  };
  // the street facade is edges 0 + 1: split a continuous range at the bend
  const L0 = E[0].L;
  const tramo = (s0, s1, fn) => {
    if (s0 < L0) fn(0, s0, Math.min(s1, L0));
    if (s1 > L0) fn(1, Math.max(s0, L0) - L0, s1 - L0);
  };

  // ---------- VOLUMES ----------
  prisma(ring([0.9, 0.9, 0.15, 3]), 0, 3.3, 'liso', BLANCO, GRIS);
  prisma(ring([0.2, 0.2, 0.15, 0.2]), 3.3, 4.7, 'liso', BANDA, 0xa9adb2);
  prisma(ring([0.3, 0.3, 0.15, 0.3]), 4.7, 9.3, 'liso', [AZUL, AZUL, BLANCO, AZUL], GRIS);

  // white parapet, set back and stopping short of the front corner
  const ro = ring([0.5, 0.5, 0.3, 2.2]), ri = ring([0.8, 0.8, 0.6, 2.5]);
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    cuad(at(ro[j], 9.3), at(ro[i], 9.3), at(ro[i], 10.1), at(ro[j], 10.1), 'liso', BLANCO);
    cuad(at(ri[i], 9.3), at(ri[j], 9.3), at(ri[j], 10.1), at(ri[i], 10.1), 'liso', 0xc9cccd);
    cuad(at(ro[i], 10.1), at(ro[j], 10.1), at(ri[j], 10.1), at(ri[i], 10.1), 'liso', 0xd5d8d9);
  }
  tapa(ri, 9.36, 'concreto', 0x85888a);

  // full-height white end at the far left
  const q1 = P(1, 31.8, 0.1, 0), q2 = P(1, 31.8, 5, 0), qc = ring([0.1, 0.1, 0.1, 0.1])[2];
  prisma([[q1[0], q1[2]], qc, [q2[0], 43.9], [q2[0], q2[2]]], 0, 10.15, 'liso', BLANCO, 0xd5d8d9);

  // ---------- BLUE CLADDING JOINTS ----------
  const junta = (s0, s1, y) => tramo(s0, s1, (i, a, b) => tira(i, a, b, y, y + 0.05, 0.25, 'liso', AZUL2));
  for (const y of [5.85, 7.0]) { junta(0.3, 10, y); junta(34, 48, y); }
  junta(0.3, 48, 8.15);
  for (let s = 2.4; s < 48; s += 2.4) {
    const y0 = s > 9.9 && s < 34.1 ? 7.5 : 4.7;
    tramo(s, s + 0.04, (i, a, b) => tira(i, a, b, y0, 9.3, 0.25, 'liso', AZUL2));
  }
  for (const y of [5.85, 7.0, 8.15]) {
    if (y > 7.5) tira(3, 0.4, E[3].L - 0.4, y, y + 0.05, 0.25, 'liso', AZUL2);
    else {
      tira(3, 0.4, 14, y, y + 0.05, 0.25, 'liso', AZUL2);
      tira(3, 34, E[3].L - 0.4, y, y + 0.05, 0.25, 'liso', AZUL2);
    }
  }
  // cap flashing on the blue volume
  tramo(0.4, 48, (i, a, b) => tira(i, a, b, 9.2, 9.32, 0.24, 'metal', 0x4a5f9c));

  // ---------- LOUVRED GLAZING ----------
  const lamas = (i, a, b) => {
    const y0 = 4.8, y1 = 7.45;
    tira(i, a, b, y0, y1, 0.2, 'vidrio', VID);
    for (let k = 0; k < 9; k++) {
      const y = y0 + 0.12 + k * 0.285;
      bloque(i, a, b, y, y + 0.09, 0.08, 0.22, 'metal', LAMA);
    }
    const n = Math.max(1, Math.round((b - a) / 1.55));
    for (let k = 0; k <= n; k++) {
      const s = a + (b - a - 0.07) * k / n;
      bloque(i, s, s + 0.07, y0, y1, 0.06, 0.3, 'metal', OSC);
    }
    bloque(i, a, b, y1, y1 + 0.08, 0.06, 0.3, 'metal', OSC);
    bloque(i, a, b, y0 - 0.08, y0, 0.06, 0.3, 'metal', OSC);
  };
  tramo(10, 34, lamas);
  lamas(3, 14, 34);

  // ---------- WHITE GROUND FLOOR WALL ----------
  tramo(2.2, 48, (i, a, b) => tira(i, a, b, 0, 0.35, 0.85, 'concreto', 0x9a9c9a));
  for (let s = 5; s < 47; s += 4.2)
    tramo(s, s + 0.04, (i, a, b) => tira(i, a, b, 0.35, 3.3, 0.86, 'liso', 0xbfc3c5));

  // recessed entrance and shopfront under the overhang, right side
  const fin = E[3].L;
  tira(3, fin - 21.8, fin - 3.8, 0.12, 3.0, 2.92, 'vidrio', 0x4d5d68);
  for (let k = 0; k <= 12; k++) {
    const s = fin - 21.8 + k * 1.5;
    bloque(3, s - 0.04, s + 0.04, 0, 3.08, 2.85, 3, 'metal', OSC);
  }
  bloque(3, fin - 21.8, fin - 3.8, 3.0, 3.1, 2.85, 3, 'metal', OSC);
  bloque(3, fin - 21.8, fin - 3.8, 0, 0.12, 2.85, 3, 'metal', OSC);
  bloque(3, fin - 21.8, fin - 3.8, 2.25, 2.32, 2.85, 3, 'metal', OSC);
  for (const t of [1.9, 9.5, 17, 24.5, 32, 39.5])
    bloque(3, fin - t, fin - t + 0.55, 0, 3.3, 0.6, 1.1, 'liso', 0xb9bdbf);

  // ---------- LETTERING (drawn as strokes, since the walls are oblique) ----------
  const F = {
    K: [[0, 0, 0, 6], [4, 6, 0, 3, 4, 0]], T: [[0, 6, 4, 6], [2, 6, 2, 0]],
    R: [[0, 0, 0, 6, 4, 6, 4, 3, 0, 3], [1.6, 3, 4, 0]], O: [[0, 0, 0, 6, 4, 6, 4, 0, 0, 0]],
    N: [[0, 0, 0, 6, 4, 0, 4, 6]], I: [[2, 0, 2, 6]], X: [[0, 0, 4, 6], [0, 6, 4, 0]],
    P: [[0, 0, 0, 6, 4, 6, 4, 3, 0, 3]], a: [[0, 4, 4, 4, 4, 0, 0, 0, 0, 2, 4, 2]],
    s: [[4, 4, 0, 4, 0, 2, 4, 2, 4, 0, 0, 0]], i: [[2, 0, 2, 4], [2, 5, 2, 6]],
    'í': [[2, 0, 2, 4], [2, 5, 3, 6.5]], o: [[0, 0, 0, 4, 4, 4, 4, 0, 0, 0]],
    'ó': [[0, 0, 0, 4, 4, 4, 4, 0, 0, 0], [2, 5, 3, 6.5]], n: [[0, 0, 0, 4, 4, 4, 4, 0]],
    p: [[0, -2, 0, 4, 4, 4, 4, 0, 0, 0]], r: [[0, 0, 0, 4, 3, 4]], l: [[2, 0, 2, 6]],
    e: [[4, 0, 0, 0, 0, 4, 4, 4, 4, 2, 0, 2]], c: [[4, 0, 0, 0, 0, 4, 4, 4]],
    g: [[4, 0, 0, 0, 0, 4, 4, 4, 4, -2, 0, -2]], t: [[1, 6, 1, 0, 3, 0], [0, 4, 3, 4]]
  };
  // s decreases while reading left to right
  const letras = (txt, i, sIzq, y, w, h, paso, g, d, col) => {
    for (let k = 0; k < txt.length; k++) {
      const G = F[txt[k]];
      if (!G) continue;
      const s0 = sIzq - k * paso;
      for (const l of G) for (let m = 0; m + 3 < l.length; m += 2) {
        let ax = l[m] * w / 4, ay = l[m + 1] * h / 6, bx = l[m + 2] * w / 4, by = l[m + 3] * h / 6;
        const dx = bx - ax, dy = by - ay, q = Math.sqrt(dx * dx + dy * dy);
        const ex = dx / q * g / 2, ey = dy / q * g / 2;
        ax -= ex; ay -= ey; bx += ex; by += ey;
        let e = i, s = s0;
        if (i < 0) { e = s0 - w / 2 < L0 ? 0 : 1; s = e ? s0 - L0 : s0; }
        cuad(P(e, s - ax - ey, d, y + ay - ex), P(e, s - bx - ey, d, y + by - ex),
          P(e, s - bx + ey, d, y + by + ex), P(e, s - ax + ey, d, y + ay + ex), 'liso', col);
      }
    }
  };
  const logo = (i, s0) => {
    bloque(i, s0, s0 + 4.6, 3.36, 4.66, 0.1, 0.22, 'liso', 0x1d3576);
    letras('K', i, s0 + 4.3, 3.62, 0.5, 0.78, 1, 0.16, 0.06, 0xffffff);
    letras('TRONIX', i, s0 + 3.6, 3.62, 0.42, 0.78, 0.6, 0.14, 0.06, 0xffffff);
  };
  logo(0, 3.1);
  logo(1, 30.4 - L0);
  logo(3, fin - 8.5);
  letras('Pasión por la Tecnología', -1, 22.5, 3.77, 0.27, 0.56, 0.455, 0.065, 0.16, 0x4a5058);
  bloque(1, 25.1 - L0, 28.9 - L0, 3.5, 4.5, 0.12, 0.22, 'liso', 0xe6e6e8);
  letras('pasión tecno', 1, 28.65 - L0, 3.85, 0.19, 0.42, 0.285, 0.055, 0.08, ROJO);
  for (const y of [3.52, 4.44]) tira(1, 25.1 - L0, 28.9 - L0, y, y + 0.04, 0.08, 'liso', ROJO);

  // ---------- BACK ----------
  pano('fondo', 30, 34.5, 0, 3.2, 43.92, 'metal', 0x7d8388);
  for (let k = 1; k < 6; k++) pano('fondo', 30, 34.5, k * 0.53, k * 0.53 + 0.05, 43.96, 'metal', 0x5d6367);
  pano('fondo', 26.5, 27.6, 0, 2.2, 43.92, 'metal', 0x5d6367);
  for (let k = 0; k < 6; k++)
    ventana('fondo', 10 + k * 5, 12.4 + k * 5, 6.4, 7.5, 43.86, { vidrio: VID, marco: OSC, nx: 3, ny: 1 });

  // ---------- ROOF EQUIPMENT (hidden behind the parapet) ----------
  for (let k = 0; k < 3; k++) {
    caja(20 + k * 5, 22.4 + k * 5, 9.3, 10.05, 28, 30, 'metal', 0xa7abad);
    caja(20 + k * 5, 23 + k * 5, 9.3, 9.65, 34, 38, 'liso', 0xc4ccd0);
  }
  caja(27, 29.5, 9.3, 10.0, 16, 18.5, 'metal', 0x9da1a3);
}
