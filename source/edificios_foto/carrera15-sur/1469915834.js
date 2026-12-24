export const medidas = { ancho: 10, fondo: 17.3, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1e22, NEGRO2 = 0x141519, BLANCO = 0xd9dad6, AZUL = 0x2c5277, AZULOSC = 0x1c3854;
  const MURO = 0x8f8a80, MENTA = 0xb5d3ca, PLATA = 0xb4b8b8, LIMA = 0xc3cf5a, NARANJA = 0xc46a45;

  // ---------- helpers for painted graffiti ----------
  function trazo(pts, w, color, z) {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      const ex = dx / l * w * 0.3, ey = dy / l * w * 0.3;
      cuad([a[0] - ex + nx, a[1] - ey + ny, z], [b[0] + ex + nx, b[1] + ey + ny, z],
           [b[0] + ex - nx, b[1] + ey - ny, z], [a[0] - ex - nx, a[1] - ey - ny, z], 'liso', color);
    }
  }
  function mancha(cx, cy, rx, ry, color, z) {
    const n = 10, p = [];
    for (let i = 0; i < n; i++) {
      const t = i / n * Math.PI * 2;
      p.push([cx + Math.cos(t) * rx, cy + Math.sin(t) * ry, z]);
    }
    for (let i = 1; i < n - 1; i += 2) cuad(p[0], p[i], p[i + 1], p[(i + 2) % n], 'liso', color);
  }
  function persiana(x0, x1, y0, y1, z, color, linea) {
    pano('frente', x0, x1, y0, y1, z - 0.01, 'metal', color);
    const n = Math.floor((y1 - y0) / 0.13);
    for (let i = 1; i < n; i++) {
      const y = y0 + (y1 - y0) * i / n;
      pano('frente', x0, x1, y - 0.014, y + 0.014, z - 0.018, 'metal', linea);
    }
  }

  // ---------- massing ----------
  caja(0, 10, 0, 6.3, 1.2, 17.3, 'concreto', MURO);
  caja(0, 10, 3.75, 6.3, 0.15, 1.2, 'liso', NEGRO);
  caja(0, 3.05, 0, 3.75, 0.15, 1.2, 'liso', NEGRO);
  caja(5.55, 10, 0, 3.75, 0.15, 1.2, 'liso', NEGRO);

  // ---------- roof ----------
  techo(0.15, 9.85, 0.3, 17.15, 6.32, 'concreto', 0x77756f);
  caja(0, 0.15, 6.3, 6.5, 0.15, 17.3, 'concreto', MURO);
  caja(9.85, 10, 6.3, 6.5, 0.15, 17.3, 'concreto', MURO);
  caja(0.15, 9.85, 6.3, 6.5, 17.15, 17.3, 'concreto', MURO);
  caja(0, 10, 6.25, 6.5, 0, 0.3, 'liso', NEGRO);
  caja(0, 10, 6.42, 6.52, -0.18, 0.3, 'metal', 0x4b555e);
  // blue water tank on a plinth
  caja(2.7, 4.1, 6.3, 6.6, 3.3, 4.7, 'concreto', 0x85827b);
  {
    const n = 10, cx = 3.4, cz = 4, r = 0.6;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const ax = Math.cos(a), az = Math.sin(a), bx = Math.cos(b), bz = Math.sin(b);
      cuad([cx + ax * r, 6.6, cz + az * r], [cx + bx * r, 6.6, cz + bz * r],
           [cx + bx * r, 7.5, cz + bz * r], [cx + ax * r, 7.5, cz + az * r], 'liso', 0x2f6b9c);
      cuad([cx + ax * r, 7.5, cz + az * r], [cx + bx * r, 7.5, cz + bz * r],
           [cx + bx * 0.2, 7.72, cz + bz * 0.2], [cx + ax * 0.2, 7.72, cz + az * 0.2], 'liso', 0x3877a8);
    }
    techo(cx - 0.18, cx + 0.18, cz - 0.18, cz + 0.18, 7.72, 'liso', 0x3877a8);
  }
  // skylight and stair hatch at the back
  caja(6.2, 8.2, 6.3, 6.6, 7, 10, 'metal', 0x6f7476);
  techo(6.3, 8.1, 7.1, 9.9, 6.62, 'vidrio', 0x6f8288);

  // ---------- upper floor: front skin leaves the windows recessed ----------
  caja(0, 10, 3.75, 4.75, 0, 0.15, 'liso', NEGRO);
  for (const [a, b] of [[0, 0.13], [3.05, 3.2], [5.87, 6.58], [9.52, 10]])
    caja(a, b, 4.75, 6.25, 0, 0.15, 'liso', NEGRO);

  for (const [a, b, c] of [[0.13, 3.05, 0.42], [3.2, 5.87, 0.45], [6.58, 9.52, 0.38]]) {
    ventana('frente', a, a + c, 4.83, 6.25, 0.13, {vidrio: 0x59625f, marco: BLANCO, grosor: 0.06});
    ventana('frente', a + c, b, 4.83, 6.25, 0.13, {vidrio: 0x4c5452, marco: BLANCO, grosor: 0.06});
    caja(a, b, 4.73, 4.86, -0.06, 0.15, 'liso', BLANCO);
  }
  // slightly opened sash of the middle window
  caja(3.6, 3.66, 4.86, 6.22, 0.0, 0.14, 'liso', BLANCO);

  // CBE7 graffiti on the black band
  {
    const z = -0.012, w = 0.1;
    trazo([[3.92, 4.42], [3.5, 4.5], [3.42, 4.08], [3.88, 4.02]], w, MENTA, z);
    trazo([[4.05, 4.0], [4.08, 4.5], [4.36, 4.45], [4.12, 4.26], [4.4, 4.12], [4.05, 4.0]], w, MENTA, z);
    trazo([[4.82, 4.48], [4.52, 4.46], [4.52, 4.03], [4.84, 4.05]], w, MENTA, z);
    trazo([[4.54, 4.26], [4.78, 4.27]], w, MENTA, z - 0.003);
    trazo([[4.92, 4.45], [5.32, 4.5], [5.08, 3.98]], w, MENTA, z);
    trazo([[4.98, 4.23], [5.32, 4.27]], 0.07, MENTA, z - 0.003);
    trazo([[4.0, 4.61], [4.3, 4.67], [4.62, 4.62]], 0.04, MENTA, z);
  }

  // ---------- left shopfront ----------
  caja(0, 0.12, 0, 3.75, 0, 0.15, 'liso', AZULOSC);
  caja(2.9, 3.05, 0, 3.75, 0, 0.15, 'liso', NEGRO);
  caja(1.12, 1.22, 0, 3.05, 0.02, 0.15, 'metal', AZULOSC);
  caja(0.12, 2.9, 3.05, 3.14, 0.0, 0.15, 'metal', AZULOSC);
  caja(0.12, 2.9, 3.66, 3.75, 0, 0.15, 'liso', NEGRO);
  persiana(0.12, 1.12, 0.05, 3.05, 0.13, AZUL, AZULOSC);
  persiana(1.22, 2.9, 1.08, 3.05, 0.13, AZUL, AZULOSC);
  persiana(1.22, 2.9, 0.05, 1.0, 0.13, AZUL, AZULOSC);
  caja(1.22, 2.9, 1.0, 1.08, 0.05, 0.15, 'metal', AZULOSC);
  // food picture sign
  pano('frente', 0.12, 1.4, 3.14, 3.66, 0.13, 'liso', 0x2f6ca0);
  pano('frente', 0.4, 1.35, 3.24, 3.58, 0.12, 'liso', 0xd6cdb8);
  for (let i = 0; i < 4; i++) {
    mancha(0.54 + i * 0.22, 3.4, 0.09, 0.11, i % 2 ? 0xc98a2e : 0xa8402c, 0.112);
  }
  // red tag over the shutter
  pano('frente', 1.4, 2.9, 3.14, 3.66, 0.13, 'liso', 0x40262a);
  {
    const z = 0.115, c = 0xc0503a, w = 0.055;
    trazo([[1.72, 3.56], [1.5, 3.56], [1.5, 3.22], [1.72, 3.22]], w, c, z);
    trazo([[1.5, 3.39], [1.68, 3.39]], w, c, z);
    for (const x of [1.82, 2.1, 2.66])
      trazo([[x, 3.22], [x, 3.56], [x + 0.17, 3.5], [x + 0.02, 3.38], [x + 0.18, 3.22]], w, c, z);
    trazo([[2.4, 3.24], [2.38, 3.54], [2.56, 3.54], [2.57, 3.24], [2.4, 3.24]], w, c, z);
  }
  // white and black character on the left shutter
  mancha(0.62, 1.5, 0.45, 0.78, 0xc9d2d5, 0.1);
  mancha(0.62, 1.72, 0.3, 0.38, NEGRO2, 0.092);
  mancha(0.64, 1.76, 0.19, 0.25, 0xc9d2d5, 0.084);
  trazo([[0.62, 1.4], [0.78, 1.15], [0.52, 1.02]], 0.09, NEGRO2, 0.084);
  mancha(0.6, 0.84, 0.1, 0.09, NEGRO2, 0.084);
  // orange throw-up
  for (const [x, y, r, s] of [[1.58, 1.85, 0.32, 0.5], [2.03, 1.75, 0.34, 0.45], [2.5, 1.9, 0.34, 0.48]]) {
    mancha(x, y, r, s, NARANJA, 0.1);
    mancha(x, y, r * 0.78, s * 0.8, 0xb9a48c, 0.092);
    trazo([[x - r * 0.4, y + s * 0.4], [x + r * 0.4, y + s * 0.15], [x - r * 0.3, y - s * 0.1], [x + r * 0.35, y - s * 0.4]], 0.06, NARANJA, 0.084);
  }
  trazo([[1.35, 2.45], [1.8, 2.6], [2.3, 2.48], [2.8, 2.62]], 0.05, NARANJA, 0.1);
  trazo([[1.55, 1.2], [1.7, 1.32], [1.85, 1.18], [2.0, 1.32], [2.2, 1.2], [2.45, 1.3]], 0.05, 0xa9d6dc, 0.084);
  // green tag on the lower panel
  trazo([[1.5, 0.3], [1.65, 0.8], [1.85, 0.35], [2.05, 0.8], [2.25, 0.35], [2.45, 0.75]], 0.07, 0x3f8a72, 0.1);
  trazo([[1.45, 0.52], [2.55, 0.6]], 0.05, 0x3f8a72, 0.094);

  // ---------- recessed entrance and steps ----------
  caja(3.05, 5.55, 0, 1.38, 0, 1.2, 'concreto', 0x6d5d54);
  for (let i = 0; i < 5; i++) {
    const h = 0.23 * (i + 1), z = -1.25 + i * 0.25;
    caja(2.85, 5.5, 0, h, z, z + 0.25, 'concreto', 0x67544c);
    pano('frente', 2.85, 5.5, h - 0.05, h, z - 0.006, 'concreto', 0x91827a);
  }
  pano('frente', 2.85, 5.5, 1.32, 1.38, -0.006, 'concreto', 0x91827a);
  pano('frente', 3.05, 5.55, 1.38, 3.75, 1.19, 'liso', NEGRO2);
  pano('der', 0, 1.2, 1.38, 3.75, 3.06, 'liso', NEGRO2);
  pano('izq', 0, 1.2, 1.38, 3.75, 5.54, 'liso', NEGRO2);
  persiana(3.2, 4.6, 1.4, 3.55, 1.17, 0x2b2a2c, 0x111214);
  caja(4.6, 4.7, 1.38, 3.75, 0.05, 1.2, 'liso', NEGRO);
  // white barred door
  caja(4.7, 4.77, 1.38, 3.68, 0.08, 0.15, 'metal', BLANCO);
  caja(5.48, 5.55, 1.38, 3.68, 0.08, 0.15, 'metal', BLANCO);
  caja(4.7, 5.55, 3.6, 3.75, 0.08, 0.15, 'metal', BLANCO);
  caja(4.77, 5.48, 1.38, 2.3, 0.09, 0.14, 'metal', 0xc4c2ba);
  caja(4.77, 5.48, 2.9, 2.97, 0.09, 0.14, 'metal', BLANCO);
  for (let i = 1; i < 6; i++) {
    const x = 4.77 + 0.71 * i / 6;
    caja(x - 0.018, x + 0.018, 2.3, 3.6, 0.09, 0.13, 'metal', BLANCO);
  }

  // ---------- right bay: raised roller shutter over semi-basement ----------
  caja(5.55, 5.82, 0, 3.75, 0, 0.15, 'liso', NEGRO);
  caja(8.82, 10, 0, 3.75, 0, 0.15, 'liso', NEGRO);
  caja(5.82, 8.82, 1.08, 1.22, -0.04, 0.15, 'concreto', 0x34353a);
  caja(5.82, 8.82, 3.52, 3.75, -0.05, 0.15, 'metal', 0x2b2d31);
  persiana(5.82, 8.82, 1.22, 3.52, 0.13, 0x36383c, 0x17181b);
  caja(5.82, 5.89, 1.22, 3.52, 0.02, 0.15, 'metal', 0x2b2d31);
  caja(8.75, 8.82, 1.22, 3.52, 0.02, 0.15, 'metal', 0x2b2d31);
  // house number plate
  aviso('frente', 5.58, 5.79, 3.24, 3.46, -0.015, '67', {fondo: 0x7d2a28, tinta: 0xe8e4da});
  // silver throw-up with lime halo
  const letras = [[6.2, 1.98, 0.36, 0.55], [6.82, 1.9, 0.42, 0.52], [7.42, 1.98, 0.38, 0.56], [7.98, 1.9, 0.38, 0.54], [8.45, 1.96, 0.27, 0.5]];
  for (const [x, y, r, s] of letras) mancha(x, y, r + 0.1, s + 0.12, LIMA, 0.1);
  for (const [x, y, r, s] of letras) mancha(x, y, r + 0.03, s + 0.04, NEGRO2, 0.092);
  for (const [x, y, r, s] of letras) mancha(x, y, r - 0.03, s - 0.04, PLATA, 0.084);
  {
    const z = 0.076, w = 0.045;
    trazo([[6.08, 2.32], [6.1, 1.62]], w, NEGRO2, z);
    trazo([[6.4, 2.25], [6.12, 1.96], [6.42, 1.68]], w, NEGRO2, z);
    trazo([[6.7, 1.75], [6.7, 2.08], [6.94, 2.08], [6.94, 1.75], [6.7, 1.75]], w, NEGRO2, z);
    trazo([[7.6, 2.28], [7.28, 2.22], [7.28, 1.72], [7.62, 1.7]], w, NEGRO2, z);
    trazo([[7.28, 1.98], [7.56, 1.99]], w, NEGRO2, z);
    trazo([[8.18, 2.2], [7.84, 2.16], [7.88, 1.92], [8.14, 1.86], [8.1, 1.62], [7.8, 1.6]], w, NEGRO2, z);
    trazo([[8.42, 2.25], [8.46, 1.85]], w, NEGRO2, z);
    trazo([[8.44, 1.68], [8.48, 1.62]], w, NEGRO2, z);
  }
  // semi-basement windows with security bars
  caja(5.82, 8.82, 0, 0.12, 0, 0.15, 'concreto', 0x3a3a3c);
  for (let k = 0; k < 3; k++) {
    const a = 5.82 + k, b = a + 1;
    ventana('frente', a + 0.03, b - 0.03, 0.12, 1.08, 0.14, {vidrio: 0x2c3233, marco: 0x4a4b4c, grosor: 0.05, saliente: 0.04});
    for (let i = 1; i < 8; i++)
      caja(a + i / 8 - 0.01, a + i / 8 + 0.01, 0.12, 1.08, 0.04, 0.065, 'metal', 0x77766f);
  }
  caja(5.82, 8.82, 0.58, 0.61, 0.035, 0.07, 'metal', 0x77766f);
  // small meter box on the right pier
  caja(9.2, 9.6, 1.5, 2.05, -0.04, 0.0, 'metal', 0x3c3e42);

  // ---------- back facade (inferred) ----------
  rejilla(0.6, 9.4, 4.3, 5.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 17.3, {vidrio: 0x4c5452, marco: 0xb9bab5, nx: 3});
  }, {margenX: 0.35, margenY: 0});
  ventana('fondo', 0.95, 3.2, 1.1, 2.5, 17.3, {vidrio: 0x4c5452, marco: 0xb9bab5, nx: 2});
  ventana('fondo', 6.8, 9.05, 1.1, 2.5, 17.3, {vidrio: 0x4c5452, marco: 0xb9bab5, nx: 2});
  pano('fondo', 4.4, 5.4, 0, 2.3, 17.295 + 0.005, 'metal', 0x4a4d50);
}
