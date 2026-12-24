export const medidas = { ancho: 15, fondo: 15.3, alto: 17 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xc4c8c6, OSC = 0x1b2026, GRIS = 0x85878a;
  const VID = [0x1d242c, 0x252d36, 0x191f27, 0x2b333b];
  const X0 = 0.3, X1 = 14.7, Z0 = 0.3, Z1 = 15.0, H = 12.5, PB = 3.2;
  const N = 14, bw = (X1 - X0) / N;
  const e0 = X0 + 7 * bw, e1 = X0 + 11 * bw, ZR = 1.9;

  // Volumes: upper block, and ground floor with a recessed entrance
  caja(X0, X1, PB, H, Z0, Z1, 'liso', OSC);
  caja(X0, X1, 0, PB, ZR, Z1, 'liso', OSC);
  caja(X0, e0, 0, PB, Z0, ZR, 'liso', OSC);
  caja(e1, X1, 0, PB, Z0, ZR, 'liso', OSC);

  // Horizontal lines: slab and sill of each storey
  const ys = [0.12, 1.05, 3.2, 4.2, 6.3, 7.3, 9.4, 10.4, 12.4];
  const m = 0.035;

  function barra(cara, a0, a1, y0, y1, s) {
    if (cara === 'frente') caja(a0, a1, y0, y1, Z0 - s, Z0, 'metal', BLANCO);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, Z1, Z1 + s, 'metal', BLANCO);
    else if (cara === 'izq') caja(X0 - s, X0, y0, y1, a0, a1, 'metal', BLANCO);
    else caja(X1, X1 + s, y0, y1, a0, a1, 'metal', BLANCO);
  }

  function muro(cara, a0, a1, n, p) {
    const w = (a1 - a0) / n;
    const front = cara === 'frente';
    for (let j = 0; j < ys.length - 1; j++) {
      for (let i = 0; i < n; i++) {
        if (front && j < 2 && i >= 7 && i < 11) continue;
        const c = j % 2 === 0 ? 0x20262c : VID[(i * 7 + j * 5 + i * j) % 4];
        pano(cara, a0 + i * w, a0 + (i + 1) * w, ys[j], ys[j + 1], p, 'vidrio', c);
      }
    }
    for (let i = 0; i <= n; i++) {
      const c = Math.min(a1 - m, Math.max(a0 + m, a0 + i * w));
      const base = front && i > 7 && i < 11 ? PB : 0;
      barra(cara, c - m, c + m, base, H, 0.12);
    }
    for (let j = 0; j < ys.length; j++) {
      const g = j % 2 === 0 ? 0.06 : 0.04;
      if (front && j < 2) {
        barra(cara, a0, e0, ys[j] - g, ys[j] + g, 0.14);
        barra(cara, e1, a1, ys[j] - g, ys[j] + g, 0.14);
      } else {
        barra(cara, a0, a1, ys[j] - g, ys[j] + g, 0.14);
      }
    }
  }
  muro('frente', X0, X1, N, Z0 - 0.02);
  muro('fondo', X0, X1, N, Z1 + 0.02);
  muro('izq', Z0, Z1, N, X0 - 0.02);
  muro('der', Z0, Z1, N, X1 + 0.02);

  // White corner posts
  for (const x of [X0 - 0.14, X1])
    for (const z of [Z0 - 0.14, Z1])
      caja(x, x + 0.14, 0, H, z, z + 0.14, 'metal', BLANCO);

  // Recessed entrance
  ventana('frente', e0 + 0.08, e0 + bw, 0.1, 3.0, ZR, {vidrio: 0x28313a, marco: BLANCO, ny: 2});
  ventana('frente', e0 + bw, e1 - bw, 0.1, 2.4, ZR, {vidrio: 0x303a43, marco: BLANCO, nx: 2});
  ventana('frente', e0 + bw, e1 - bw, 2.4, 3.0, ZR, {vidrio: 0x28313a, marco: BLANCO, nx: 2});
  ventana('frente', e1 - bw, e1 - 0.08, 0.1, 3.0, ZR, {vidrio: 0x28313a, marco: BLANCO, ny: 2});
  caja(e0, e1, 0, 0.1, Z0, ZR, 'concreto', 0x9a9a95);
  for (const s of [-0.09, 0.09]) {
    const x = (e0 + e1) / 2 + s;
    caja(x - 0.02, x + 0.02, 0.9, 1.5, ZR - 0.12, ZR, 'metal', 0xb8bcbe);
  }

  // Flat roof with a low parapet
  techo(X0, X1, Z0, Z1, H + 0.02, 'concreto', GRIS);
  caja(X0 - 0.14, X1 + 0.14, H, H + 0.3, Z0 - 0.14, Z0 + 0.12, 'metal', 0xa5aaaa);
  caja(X0 - 0.14, X1 + 0.14, H, H + 0.3, Z1 - 0.12, Z1 + 0.14, 'metal', 0xa5aaaa);
  caja(X0 - 0.14, X0 + 0.12, H, H + 0.3, Z0 + 0.12, Z1 - 0.12, 'metal', 0xa5aaaa);
  caja(X1 - 0.12, X1 + 0.14, H, H + 0.3, Z0 + 0.12, Z1 - 0.12, 'metal', 0xa5aaaa);

  // Low plant room and equipment, set back
  caja(5.2, 9.2, H, H + 1.6, 9.5, 13, 'concreto', 0x92938f);
  caja(5.1, 9.3, H + 1.6, H + 1.72, 9.4, 13.1, 'concreto', 0x7d7e7b);
  ventana('frente', 6.6, 7.5, H + 0.05, H + 1.5, 9.5, {vidrio: 0x3a4146, marco: 0x777b7d});
  caja(10.6, 12, H, H + 0.9, 10, 11.4, 'metal', 0xa9adad);

  // Rooftop phone antennas: mast, braced foot and panels
  function mastil(x, z, alto) {
    caja(x - 0.05, x + 0.05, H, H + alto, z - 0.05, z + 0.05, 'metal', 0x8b9092);
    caja(x - 0.6, x + 0.6, H, H + 0.1, z - 0.05, z + 0.05, 'metal', 0x8b9092);
    caja(x - 0.05, x + 0.05, H, H + 0.1, z - 0.6, z + 0.6, 'metal', 0x8b9092);
    for (const d of [-0.55, 0.55]) {
      cuad([x + d, H + 0.05, z], [x + d * 0.85, H + 0.05, z], [x, H + 1.5, z], [x, H + 1.6, z], 'metal', 0x8b9092);
      cuad([x, H + 0.05, z + d], [x, H + 0.05, z + d * 0.85], [x, H + 1.5, z], [x, H + 1.6, z], 'metal', 0x8b9092);
    }
  }
  function panel(x, z, y0, y1) {
    caja(x - 0.16, x + 0.16, y0, y1, z - 0.2, z - 0.04, 'liso', 0xb3b9b2);
  }
  mastil(3.2, 2.6, 4.2);
  panel(3.2, 2.6, H + 2.0, H + 4.4);
  caja(2.6, 3.2, H + 2.6, H + 2.68, 2.56, 2.64, 'metal', 0x8b9092);
  panel(2.6, 2.6, H + 1.7, H + 3.7);

  mastil(6.6, 2.6, 2.9);
  caja(5.9, 7.3, H + 2.0, H + 2.08, 2.56, 2.64, 'metal', 0x8b9092);
  caja(5.9, 7.3, H + 2.6, H + 2.68, 2.56, 2.64, 'metal', 0x8b9092);
  panel(5.9, 2.6, H + 0.8, H + 3.0);
  panel(6.6, 2.6, H + 1.9, H + 2.7);
  panel(7.3, 2.6, H + 2.0, H + 3.1);

  mastil(10.8, 2.6, 4.3);
  panel(10.8, 2.6, H + 3.4, H + 4.5);
  caja(10.68, 10.92, H + 1.9, H + 2.5, 2.4, 2.56, 'liso', 0xa4aaa8);
}
