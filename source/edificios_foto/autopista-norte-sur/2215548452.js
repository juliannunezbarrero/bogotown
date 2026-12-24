export const medidas = { ancho: 14.6, fondo: 8.0, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The main facade follows the oblique street edge of the lot: (0,0) -> (14.3,1.8)
  const L = Math.hypot(14.3, 1.8);
  const ux = 14.3 / L, uz = 1.8 / L;
  // s = metres along the facade, d = depth behind it
  const P = (s, y, d) => [s * ux, y, s * uz + d];
  const zb = (x) => 8 - x * (0.4 / 14.6); // rear edge of the lot

  const BLANCO = 0xdedfe0, NEGRO = 0x242528, JUNTA = 0x77797c;
  const ACERO = 0xc3c6c9, VIDRIO = 0x71807f, MARCO = 0xd0d2d0;

  const frente = (s0, s1, y0, y1, d, m, c) =>
    cuad(P(s0, y0, d), P(s0, y1, d), P(s1, y1, d), P(s1, y0, d), m, c);
  // solid block parallel to the oblique facade
  const bloque = (s0, s1, y0, y1, d0, d1, m, c) => {
    frente(s0, s1, y0, y1, d0, m, c);
    cuad(P(s0, y0, d1), P(s0, y1, d1), P(s0, y1, d0), P(s0, y0, d0), m, c);
    cuad(P(s1, y0, d0), P(s1, y1, d0), P(s1, y1, d1), P(s1, y0, d1), m, c);
    cuad(P(s0, y1, d0), P(s0, y1, d1), P(s1, y1, d1), P(s1, y1, d0), m, c);
    cuad(P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1), m, c);
  };

  // ---------- Massing ----------
  caja(0.1, 14.2, 0, 7.6, 2.1, 7.6, 'liso', 0x4a4b4d);
  bloque(0.05, L - 0.05, 0, 2.7, 0.27, 0.5, 'liso', 0x2c2d2f);
  bloque(0, L, 2.7, 8.0, 0, 0.35, 'liso', BLANCO);      // white panelled upper volume
  caja(0, 0.2, 0, 8.2, 0.35, 7.98, 'liso', NEGRO);      // left side wall
  caja(14.1, 14.3, 0, 8.2, 2.15, 7.6, 'liso', NEGRO);   // right side wall

  // rear wall
  const zA = zb(0), zB = zb(14.3);
  cuad([14.3, 0, zB], [14.3, 8, zB], [0, 8, zA], [0, 0, zA], 'concreto', 0x8b8b89);
  cuad([0, 7.6, zA - 0.2], [0, 8, zA - 0.2], [14.3, 8, zB - 0.2], [14.3, 7.6, zB - 0.2], 'concreto', 0x8b8b89);
  cuad([0, 8, zA - 0.2], [0, 8, zA], [14.3, 8, zB], [14.3, 8, zB - 0.2], 'concreto', 0x9a9a98);

  // ---------- Roof ----------
  cuad([0.05, 7.62, 0.25], [0.05, 7.62, 7.9], [14.25, 7.62, 7.5], [14.25, 7.62, 2.05], 'concreto', 0x8d8e8c);
  caja(3.2, 4.5, 7.6, 8.1, 4.8, 5.8, 'metal', 0xa7aaab);
  caja(5.0, 6.3, 7.6, 8.1, 4.8, 5.8, 'metal', 0xa7aaab);
  caja(11.9, 12.5, 7.6, 8.18, 4.5, 5.1, 'metal', 0x55585b);

  // ---------- White cladding: joints and coping ----------
  const juntas = [3.72, 4.9, 6.05, 7.1];
  for (const y of juntas) frente(0, L, y - 0.014, y + 0.014, -0.006, 'liso', JUNTA);
  const filas = [2.7, 3.72, 4.9, 6.05, 7.1, 7.96];
  for (let j = 0; j < 5; j++) {
    for (let s = j % 2 ? 1.9 : 3.7; s < L - 0.4; s += 3.6) {
      frente(s - 0.005, s + 0.005, filas[j] + 0.015, filas[j + 1] - 0.015, -0.005, 'liso', 0xc3c5c7);
    }
  }
  bloque(0, L, 7.96, 8.02, -0.03, 0.37, 'metal', 0x9b9ea1);
  bloque(0, L, 2.67, 2.72, -0.01, 0.3, 'metal', 0x8f9295);

  // ---------- Ground floor: slate pillars ----------
  const vanos = [
    [0.4, 1.5], [1.95, 3.35], [3.8, 6.4], [6.9, 8.05],
    [8.55, 9.7], [10.2, 11.4], [11.9, 13.1]
  ];
  const piedra = [0x3c3e42, 0x46484b, 0x35373b, 0x4d4f51, 0x404246];
  const pilares = [[0, 0.4]];
  for (let i = 0; i < 6; i++) pilares.push([vanos[i][1], vanos[i + 1][0]]);
  pilares.push([13.1, L]);
  const nh = 10, hh = 2.68 / nh;
  pilares.forEach((q, k) => {
    bloque(q[0], q[1], 0, 2.68, 0.08, 0.35, 'concreto', 0x3d3f42);
    const ancho = q[1] - q[0];
    for (let j = 0; j < nh; j++) {
      const y0 = j * hh + 0.006, y1 = (j + 1) * hh - 0.006;
      if (ancho < 0.8) {
        frente(q[0] + 0.004, q[1] - 0.004, y0, y1, 0.073, 'concreto', piedra[(j * 3 + k * 2) % 5]);
      } else {
        const c = q[0] + ancho * (j % 2 ? 0.36 : 0.64);
        frente(q[0] + 0.004, c - 0.005, y0, y1, 0.073, 'concreto', piedra[(j * 2 + 1) % 5] + 0x0c0c0b);
        frente(c + 0.005, q[1] - 0.004, y0, y1, 0.073, 'concreto', piedra[(j * 3 + 2) % 5] + 0x0c0c0b);
      }
    }
  });

  // ---------- Ground floor: display windows ----------
  vanos.forEach((v, i) => {
    const a = v[0], b = v[1];
    bloque(a, b, 0, 0.06, 0.0, 0.3, 'liso', 0xd9dad8);
    bloque(a, b, 0.06, 0.22, 0.14, 0.3, 'liso', 0x2b2d30);
    bloque(a, b, 0.22, 0.31, 0.11, 0.3, 'metal', 0xdddedc);
    frente(a, b, 0.3, 2.68, 0.22, 'vidrio', VIDRIO);
    bloque(a, a + 0.045, 0.31, 2.67, 0.16, 0.27, 'metal', MARCO);
    bloque(b - 0.045, b, 0.31, 2.67, 0.16, 0.27, 'metal', MARCO);
    bloque(a + 0.045, b - 0.045, 2.58, 2.67, 0.16, 0.27, 'metal', MARCO);
    if (i === 2) {
      const m = (a + b) / 2;
      bloque(m - 0.015, m + 0.015, 0.31, 2.58, 0.19, 0.27, 'metal', 0xaeb2b1);
    }
  });

  // ---------- Raised steel letters: DECORCERAMICA ----------
  const Y = 4.88, H = 1.14, T = 0.115, D0 = -0.13;
  const trazo = (q) => {
    cuad(P(q[0][0], q[0][1], D0), P(q[1][0], q[1][1], D0),
         P(q[2][0], q[2][1], D0), P(q[3][0], q[3][1], D0), 'metal', ACERO);
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad(P(a[0], a[1], D0), P(a[0], a[1], 0), P(b[0], b[1], 0), P(b[0], b[1], D0), 'metal', 0x8b8f93);
    }
  };
  const barra = (s0, s1, y0, y1) => trazo([[s0, y0], [s0, y1], [s1, y1], [s1, y0]]);
  // diagonal with horizontal cuts, from (sa, ya) at the bottom to (sb, yb) at the top
  const diag = (sa, ya, sb, yb, t) => trazo([[sa, ya], [sb, yb], [sb + t, yb], [sa + t, ya]]);
  const arco = (cx, cy, rx, ry, g0, g1, n) => {
    for (let i = 0; i < n; i++) {
      const a = (g0 + (g1 - g0) * i / n) * Math.PI / 180;
      const b = (g0 + (g1 - g0) * (i + 1) / n) * Math.PI / 180;
      trazo([
        [cx + (rx - T) * Math.cos(a), cy + (ry - T) * Math.sin(a)],
        [cx + rx * Math.cos(a), cy + ry * Math.sin(a)],
        [cx + rx * Math.cos(b), cy + ry * Math.sin(b)],
        [cx + (rx - T) * Math.cos(b), cy + (ry - T) * Math.sin(b)]
      ]);
    }
  };
  const anchos = { D: 0.62, E: 0.42, C: 0.6, O: 0.74, R: 0.5, A: 0.7, M: 0.72, I: 0.115 };
  const letra = {
    D: (s, w) => {
      barra(s, s + T, Y, Y + H);
      barra(s + T, s + 0.2, Y, Y + T);
      barra(s + T, s + 0.2, Y + H - T, Y + H);
      arco(s + 0.2, Y + H / 2, w - 0.2, H / 2, -90, 90, 8);
    },
    E: (s, w) => {
      barra(s, s + T, Y, Y + H);
      barra(s + T, s + w, Y, Y + T);
      barra(s + T, s + w * 0.92, Y + H / 2 - T / 2, Y + H / 2 + T / 2);
      barra(s + T, s + w, Y + H - T, Y + H);
    },
    C: (s, w) => {
      arco(s + 0.42, Y + H / 2, 0.42, H / 2, 90, 270, 9);
      barra(s + 0.42, s + w, Y, Y + T);
      barra(s + 0.42, s + w, Y + H - T, Y + H);
    },
    O: (s, w) => arco(s + w / 2, Y + H / 2, w / 2, H / 2, 0, 360, 16),
    R: (s, w) => {
      const r = 0.31;
      barra(s, s + T, Y, Y + H);
      barra(s + T, s + w - r, Y + H - T, Y + H);
      barra(s + T, s + w - r, Y + H - 2 * r, Y + H - 2 * r + T);
      arco(s + w - r, Y + H - r, r, r, -90, 90, 6);
      diag(s + w - T * 1.1, Y, s + 0.17, Y + H - 2 * r, T * 1.1);
    },
    A: (s, w) => {
      diag(s, Y, s + w / 2 - T / 2, Y + H, T);
      trazo([[s + w - T, Y], [s + w / 2 - T / 2 + 0.03, Y + H], [s + w / 2 + T / 2 + 0.03, Y + H], [s + w, Y]]);
    },
    M: (s, w) => {
      barra(s, s + T, Y, Y + H);
      barra(s + w - T, s + w, Y, Y + H);
      diag(s + w / 2 - T / 2, Y + 0.3, s + T * 0.5, Y + H, T);
      diag(s + w / 2 - T / 2, Y + 0.3, s + w - T * 1.5, Y + H, T);
    },
    I: (s, w) => barra(s, s + w, Y, Y + H)
  };
  let s = 2.65;
  for (const ch of 'DECORCERAMICA') {
    letra[ch](s, anchos[ch]);
    s += anchos[ch] + 0.19;
  }

  // ---------- Right side: black wall with the ARISTAS billboard ----------
  const LONA = 0x35302e;
  caja(14.29, 14.33, 2.45, 7.35, 2.9, 7.15, 'liso', 0x55565a);
  pano('der', 2.95, 7.1, 2.5, 7.3, 14.335, 'liso', LONA);
  // pale stone tones at the top of the picture
  cuad([14.338, 6.5, 2.95], [14.338, 7.3, 2.95], [14.338, 7.3, 6.2], [14.338, 6.95, 4.6], 'liso', 0x6b6562);
  cuad([14.338, 6.3, 5.6], [14.338, 7.1, 7.1], [14.338, 6.85, 7.1], [14.338, 6.1, 5.9], 'liso', 0x817a75);
  // large copper-coloured basin
  const nb = 12;
  for (let i = 0; i < nb; i++) {
    const t0 = -1 + 2 * i / nb, t1 = -1 + 2 * (i + 1) / nb;
    const z0 = 4.75 + 1.75 * t0, z1 = 4.75 + 1.75 * t1;
    const y0 = 4.45 - 1.75 * Math.sqrt(Math.max(0, 1 - t0 * t0));
    const y1 = 4.45 - 1.75 * Math.sqrt(Math.max(0, 1 - t1 * t1));
    const col = i < 3 ? 0x8a5138 : i < 7 ? 0x74412d : 0x563123;
    cuad([14.339, y0, z0], [14.339, 4.5, z0], [14.339, 4.5, z1], [14.339, y1, z1], 'liso', col);
  }
  aviso('der', 3.9, 6.15, 5.45, 6.05, 14.343, 'ARISTAS', { fondo: LONA, tinta: 0xf0eeea });
  aviso('der', 3.3, 6.75, 5.05, 5.35, 14.343, 'UN MUNDO DE POSIBILIDADES', { fondo: LONA, tinta: 0xe6e3de });
  aviso('der', 3.9, 6.15, 4.7, 5.0, 14.343, 'DE ALTO DISEÑO', { fondo: LONA, tinta: 0xe6e3de });

  // ---------- Rear: inferred service door and high windows ----------
  const atras = (x0, x1, y0, y1, o, m, c) =>
    cuad([x1, y0, zb(x1) + o], [x1, y1, zb(x1) + o], [x0, y1, zb(x0) + o], [x0, y0, zb(x0) + o], m, c);
  atras(1.4, 2.5, 0, 2.2, -0.0 + 0.005, 'metal', 0x4d5053);
  for (let i = 0; i < 4; i++) {
    const x = 3.9 + i * 2.5;
    atras(x - 0.06, x + 1.46, 5.24, 6.16, 0.004, 'metal', 0x3b3d40);
    atras(x, x + 1.4, 5.3, 6.1, 0.009, 'vidrio', VIDRIO);
  }
}
