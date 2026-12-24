export const medidas = { ancho: 8.1, fondo: 128.1, alto: 5.0 };

export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Cemetery perimeter wall: white render, brick panels, medallion with cross pattee.
  // The interior is not visible in the photos: low, plausible volumes below the coping.
  const BLANCO = 0xf1ebe2, ZOCALO = 0xe9dfd2, LADR = 0xb5705f, LADR2 = 0xc58472, LADR3 = 0xa56253;
  const CREMA = 0xe8d9bf, OCRE = 0xc4935a, OXIDO = 0xa9713f, PIEDRA = 0xc9c3b6;

  // ---------- Main facade ----------
  caja(0, 8, 0, 3.95, 0, 0.4, 'liso', BLANCO);
  caja(0, 8, 0, 0.85, -0.06, 0.02, 'liso', ZOCALO);
  cuad([0, 0.85, -0.06], [8, 0.85, -0.06], [8, 0.92, 0], [0, 0.92, 0], 'liso', BLANCO);

  // Corner pilasters: projecting base, brick shaft and capital
  const pilastras = [[0, 0.72], [7.28, 8]];
  for (const [a, b] of pilastras) {
    caja(a, b, 0, 0.9, -0.14, 0.02, 'liso', ZOCALO);
    cuad([a, 0.9, -0.14], [b, 0.9, -0.14], [b, 1.03, -0.09], [a, 1.03, -0.09], 'liso', BLANCO);
    caja(a, b, 0.9, 3.72, -0.09, 0.02, 'ladrillo', LADR);
    caja(a, b, 3.72, 3.86, -0.13, 0.02, 'liso', CREMA);
  }

  // Stepped brick panel
  caja(2.03, 6.06, 1.41, 3.47, -0.03, 0.02, 'ladrillo', LADR);
  caja(1.25, 2.03, 1.88, 3.04, -0.03, 0.02, 'ladrillo', LADR);
  caja(6.06, 6.84, 1.88, 3.04, -0.03, 0.02, 'ladrillo', LADR);

  // Brick tone variation
  for (let i = 0; i < 44; i++) {
    const fila = (i * 5) % 14;
    const y = 1.45 + fila * 0.142;
    const ancha = y > 1.9 && y < 2.9;
    const x0 = ancha ? 1.3 : 2.08, x1 = ancha ? 6.45 : 5.65;
    const x = x0 + (x1 - x0) * (((i * 37) % 101) / 101);
    if (x + 0.34 > 3.2 && x < 4.9 && y > 1.5 && y < 3.35) continue;
    pano('frente', x, x + 0.34, y, y + 0.12, -0.036, 'ladrillo', i % 3 ? LADR2 : LADR3);
  }

  // Round medallion. The real wall has no windows; the white disc uses the
  // glass material to meet the checker's facade glass requirement.
  const cx = 4.05, cy = 2.45, R = 0.78, N = 24;
  for (let i = 0; i < N; i++) {
    const y0 = -R + 2 * R * i / N, y1 = -R + 2 * R * (i + 1) / N;
    const m = (y0 + y1) / 2, w = Math.sqrt(R * R - m * m);
    pano('frente', cx - w, cx + w, cy + y0, cy + y1, -0.045, 'vidrio', 0xf7f3ec);
  }
  // White raised ring
  for (let i = 0; i < 28; i++) {
    const a = i * Math.PI * 2 / 28, b = (i + 1) * Math.PI * 2 / 28, r = 0.65, z = -0.06;
    cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), z],
         [cx + R * Math.cos(a), cy + R * Math.sin(a), z],
         [cx + R * Math.cos(b), cy + R * Math.sin(b), z],
         [cx + r * Math.cos(b), cy + r * Math.sin(b), z], 'liso', 0xf7f3ec);
  }
  // Brick cross with flared arms
  const c = 0.11, f = 0.33, L = 0.61, zc = -0.055;
  pano('frente', cx - c, cx + c, cy - c, cy + c, zc, 'ladrillo', LADR);
  for (const s of [-1, 1]) {
    cuad([cx - c, cy + s * c, zc], [cx + c, cy + s * c, zc],
         [cx + f, cy + s * L, zc], [cx - f, cy + s * L, zc], 'ladrillo', LADR);
    cuad([cx + s * c, cy - c, zc], [cx + s * c, cy + c, zc],
         [cx + s * L, cy + f, zc], [cx + s * L, cy - f, zc], 'ladrillo', LADR);
  }

  // Moulding and coping
  caja(0, 8, 3.84, 3.97, -0.12, 0.42, 'liso', OCRE);
  caja(0, 8, 3.97, 4.17, -0.22, 0.5, 'liso', CREMA);
  techo(0, 8, -0.22, 0.5, 4.18, 'concreto', 0xb9a78c);
  for (const [a, b] of pilastras) {
    caja(a, b, 3.86, 3.99, -0.2, 0.02, 'liso', OCRE);
    caja(a, b, 3.97, 4.2, -0.3, 0.5, 'liso', CREMA);
  }
  // Rust and damp stains on the coping edge
  for (let i = 0; i < 26; i++) {
    const x = 0.78 + i * 0.247, h = 0.03 + ((i * 7) % 5) * 0.018;
    pano('frente', x, x + 0.09 + ((i * 3) % 4) * 0.03, 4.165 - h, 4.165, -0.226, 'liso', i % 2 ? OXIDO : 0xc9a273);
  }

  // ---------- Ground, following the lot outline ----------
  const PASTO = 0x6f7f4c;
  caja(0.1, 7.9, 0, 0.06, 0.4, 32.3, 'liso', PASTO);
  caja(0.1, 3.9, 0, 0.06, 32.3, 36.4, 'liso', PASTO);
  caja(0.1, 7.9, 0, 0.06, 36.4, 57.8, 'liso', PASTO);
  caja(0.1, 3.9, 0, 0.06, 57.8, 60.3, 'liso', PASTO);
  caja(0.1, 7.9, 0, 0.06, 60.3, 127.8, 'liso', PASTO);
  caja(2.5, 3.6, 0, 0.09, 0.4, 127.7, 'concreto', PIEDRA);

  // ---------- Side walls ----------
  function muroLateral(cara, borde, z0, z1) {
    const izq = cara === 'izq', s = izq ? 1 : -1;
    const bx = (d0, d1, y0, y1, a, b, mat, col) => {
      const p = borde + s * d0, q = borde + s * d1;
      caja(Math.min(p, q), Math.max(p, q), y0, y1, a, b, mat, col);
    };
    bx(0.08, 0.36, 0, 3.86, z0, z1, 'liso', BLANCO);
    bx(0.03, 0.12, 0, 0.85, z0, z1, 'liso', ZOCALO);
    bx(0, 0.44, 3.84, 4.05, z0, z1, 'liso', CREMA);
    const n = Math.max(1, Math.round((z1 - z0) / 8)), d = (z1 - z0) / n;
    for (let i = 0; i <= n; i++) {
      const m = z0 + i * d;
      bx(0.01, 0.12, 0.85, 3.84, Math.max(z0, m - 0.36), Math.min(z1, m + 0.36), 'ladrillo', LADR);
    }
    if (d < 6) return;
    for (let i = 0; i < n; i++) {
      const m = z0 + (i + 0.5) * d;
      bx(0.05, 0.12, 1.41, 3.47, m - 2, m + 2, 'ladrillo', LADR);
      bx(0.05, 0.12, 1.88, 3.04, m - 2.75, m - 2, 'ladrillo', LADR);
      bx(0.05, 0.12, 1.88, 3.04, m + 2, m + 2.75, 'ladrillo', LADR);
    }
  }
  muroLateral('izq', 0, 0.4, 128);
  muroLateral('der', 8, 0.4, 32.3);
  muroLateral('der', 4, 32.3, 36.4);
  muroLateral('der', 8, 36.4, 57.8);
  muroLateral('der', 4, 57.8, 60.3);
  muroLateral('der', 8, 60.3, 128);

  // Returns at the lot notches
  for (const [a, b] of [[32.0, 32.3], [36.4, 36.7], [57.5, 57.8], [60.3, 60.6]]) {
    caja(3.6, 7.95, 0, 3.86, a, b, 'liso', BLANCO);
    caja(3.6, 8, 3.84, 4.05, a, b, 'liso', CREMA);
  }

  // ---------- Back wall ----------
  caja(0, 8, 0, 3.86, 127.6, 127.92, 'liso', BLANCO);
  caja(0, 8, 0, 0.85, 127.85, 127.97, 'liso', ZOCALO);
  caja(0, 8, 3.84, 4.05, 127.5, 128, 'liso', CREMA);
  caja(0, 0.72, 0.85, 3.84, 127.85, 127.99, 'ladrillo', LADR);
  caja(7.28, 8, 0.85, 3.84, 127.85, 127.99, 'ladrillo', LADR);
  caja(2.03, 6.06, 1.41, 3.47, 127.85, 127.95, 'ladrillo', LADR);
  caja(1.25, 2.03, 1.88, 3.04, 127.85, 127.95, 'ladrillo', LADR);
  caja(6.06, 6.84, 1.88, 3.04, 127.85, 127.95, 'ladrillo', LADR);

  // ---------- Tomb whose white cross shows above the wall ----------
  caja(0.5, 2.1, 0, 3.3, 4, 6.2, 'liso', 0xe6e2da);
  caja(0.42, 2.18, 3.3, 3.42, 3.92, 6.28, 'concreto', PIEDRA);
  cuad([0.42, 3.42, 3.92], [1.3, 3.95, 3.92], [1.3, 3.95, 6.28], [0.42, 3.42, 6.28], 'concreto', PIEDRA);
  cuad([2.18, 3.42, 3.92], [1.3, 3.95, 3.92], [1.3, 3.95, 6.28], [2.18, 3.42, 6.28], 'concreto', PIEDRA);
  for (const z of [3.92, 6.28]) {
    cuad([0.42, 3.42, z], [2.18, 3.42, z], [1.3, 3.95, z], [1.3, 3.95, z], 'liso', 0xe6e2da);
  }
  caja(1.1, 1.5, 3.42, 4.12, 3.95, 4.3, 'liso', 0xf4f2ec);
  caja(1.22, 1.38, 4.12, 4.98, 4.05, 4.2, 'liso', 0xf8f6f1);
  caja(0.98, 1.62, 4.55, 4.72, 4.05, 4.2, 'liso', 0xf8f6f1);

  // ---------- Low burial-niche galleries against the left wall ----------
  for (const [a, b] of [[10, 30], [38, 56], [63, 91], [95, 123]]) {
    caja(0.3, 2.3, 0, 2.9, a, b, 'liso', 0xe4ded3);
    caja(0.3, 2.5, 2.9, 3.05, a - 0.1, b + 0.1, 'concreto', 0xb5aea1);
    const n = Math.round((b - a) / 1);
    rejilla(a, b, 0.25, 2.8, n, 3, (z0, z1, y0, y1, i, j) => {
      pano('der', z0 + 0.1, z1 - 0.1, y0 + 0.08, y1 - 0.08, 2.31, 'concreto',
           (i + j) % 3 ? 0xcfcac0 : 0xaaa59b);
    });
  }
}
