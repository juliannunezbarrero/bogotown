export const medidas = { ancho: 9.0, fondo: 28.6, alto: 7.4 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.0;
  const BLANCO = 0xe4e4e0, BLANCO2 = 0xd2d2cd, TEJA = 0xcfd1cf, TEJA2 = 0xb4b7b6;
  const PIEDRA = 0x4b4c50, NEGRO = 0x1d1e21, GRIS = 0x6d6e71, CANAL = 0x8f9291;
  const zc = 5.7;            // facade of the set-back two-storey house
  const xp0 = 0.35, xp1 = 3.8; // garage opening

  // corrugated sheet roof made of alternating strips
  const lamina = (x0, x1, y0, z0, y1, z1, n) => {
    const d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      inclinado(x0 + i * d, x0 + (i + 1) * d, y0, z0, y1, z1, 'metal', i % 2 ? TEJA2 : TEJA);
    }
  };

  // ---------- FRONT SINGLE-STOREY BODY ----------
  caja(0, W, 0, 3.0, 0.3, zc, 'liso', BLANCO2);
  caja(0, xp0, 0, 3.2, 0, 0.3, 'concreto', PIEDRA);
  caja(xp1, W, 0, 3.2, 0, 0.3, 'concreto', PIEDRA);
  caja(xp0, xp1, 2.75, 3.2, 0, 0.3, 'concreto', GRIS);
  caja(0, W, 3.2, 3.28, -0.04, 0.34, 'concreto', 0x57585b);

  // split-face stone cladding
  const tonos = [0x46474b, 0x535458, 0x3e3f43, 0x5c5d61, 0x4c4d52, 0x424348, 0x56575a];
  const filas = 20, hf = 3.2 / filas;
  for (let j = 0; j < filas; j++) {
    const y0 = j * hf, y1 = y0 + hf - 0.012;
    let x = xp1, i = 0;
    while (x < W - 0.001) {
      const largo = 0.38 + ((i * 5 + j * 3) % 7) * 0.07;
      let x1 = Math.min(W, x + largo);
      if (W - x1 < 0.15) x1 = W;
      pano('frente', x, x1 - 0.008, y0, y1, -0.012, 'concreto', tonos[(i * 3 + j * 5 + ((i * j) % 4)) % 7]);
      x = x1;
      i++;
    }
    pano('frente', 0, xp0, y0, y1, -0.012, 'concreto', tonos[(j * 3) % 7]);
  }

  // black folding metal gate, recessed
  pano('frente', xp0, xp1, 0, 2.75, 0.24, 'metal', NEGRO);
  const hojas = 4, ah = (xp1 - xp0) / hojas;
  for (let h = 0; h < hojas; h++) {
    const a = xp0 + h * ah, b = a + ah;
    caja(a, a + 0.05, 0, 2.75, 0.14, 0.3, 'metal', 0x2b2c30);
    caja(b - 0.05, b, 0, 2.75, 0.14, 0.3, 'metal', 0x2b2c30);
    for (let k = 1; k < 7; k++) {
      const c = a + k * ah / 7;
      caja(c - 0.015, c + 0.015, 0.08, 2.68, 0.19, 0.3, 'metal', 0x292a2e);
    }
    caja(a, b, 0.03, 0.12, 0.15, 0.3, 'metal', 0x2b2c30);
    caja(a, b, 2.65, 2.75, 0.15, 0.3, 'metal', 0x2b2c30);
  }
  caja(xp0 + 2 * ah + 0.07, xp0 + 2 * ah + 0.12, 1.0, 1.25, 0.1, 0.3, 'metal', 0x77797c);

  // meter box, vent and plaque on the stone wall
  caja(4.2, 4.65, 0.12, 0.5, -0.04, 0.02, 'metal', 0x8b8a82);
  pano('frente', 4.25, 4.42, 0.17, 0.45, -0.05, 'liso', 0x222326);
  pano('frente', 4.46, 4.6, 0.17, 0.45, -0.05, 'liso', 0x35363a);
  caja(4.75, 5.1, 1.5, 1.62, -0.03, 0.02, 'metal', 0x25262a);

  // "Urgencias 24 Horas" light box standing on the wall
  caja(2.95, 3.0, 3.2, 3.45, -0.02, 0.06, 'metal', 0x55575a);
  caja(3.95, 4.0, 3.2, 3.45, -0.02, 0.06, 'metal', 0x55575a);
  caja(2.8, 4.15, 3.36, 4.3, -0.12, 0.14, 'liso', 0xe9e6e6);
  aviso('frente', 2.86, 4.09, 3.98, 4.25, -0.135, 'Urgencias', { fondo: 0xf0eded, tinta: 0xb3264a });
  aviso('frente', 2.86, 4.09, 3.64, 3.98, -0.135, '24', { fondo: 0xb3264a, tinta: 0xffffff });
  aviso('frente', 2.86, 4.09, 3.4, 3.64, -0.135, 'Horas', { fondo: 0xf0eded, tinta: 0xb3264a });

  // lamp on a bent arm above the wall
  caja(7.4, 7.45, 3.2, 4.55, 0.1, 0.15, 'metal', 0x2a2b2e);
  caja(7.05, 7.45, 4.5, 4.55, 0.1, 0.15, 'metal', 0x2a2b2e);
  caja(6.9, 7.12, 4.44, 4.54, 0.04, 0.2, 'metal', 0x2a2b2e);

  // low corrugated roof rising toward the house
  lamina(0, W, 3.08, 0.3, 4.2, zc, 36);
  cuad([0, 3.0, 0.3], [0, 3.0, zc], [0, 4.2, zc], [0, 3.08, 0.3], 'liso', BLANCO2);
  cuad([W, 3.0, 0.3], [W, 3.0, zc], [W, 4.2, zc], [W, 3.08, 0.3], 'liso', BLANCO2);
  caja(0, W, 4.16, 4.26, zc - 0.08, zc, 'metal', CANAL);

  // ---------- TWO-STOREY HOUSE ----------
  const zf = 14.0, zr = 9.85, eave = 6.1, cum = 7.25;
  caja(0, W, 0, eave, zc, zf, 'liso', BLANCO);

  // upper street windows with security bars
  const vent = (a, b, n) => {
    ventana('frente', a, b, 4.55, 5.75, zc, { vidrio: 0x39424a, marco: 0xc9cac6, nx: n, ny: 1, grosor: 0.06 });
    const m = Math.round((b - a) / 0.16);
    for (let i = 1; i < m; i++) {
      const x = a + (b - a) * i / m;
      caja(x - 0.01, x + 0.01, 4.55, 5.75, zc - 0.09, zc, 'metal', 0xb9bab6);
    }
    caja(a, b, 5.13, 5.16, zc - 0.1, zc, 'metal', 0xb9bab6);
    caja(a - 0.08, b + 0.08, 4.46, 4.55, zc - 0.12, zc, 'liso', BLANCO2);
  };
  vent(2.3, 3.3, 2);
  vent(5.1, 7.1, 4);

  // shallow pilasters at the party walls and downpipe
  caja(0, 0.15, 4.2, eave, zc - 0.08, zc, 'liso', BLANCO2);
  caja(W - 0.15, W, 4.2, eave, zc - 0.08, zc, 'liso', BLANCO2);
  caja(8.55, 8.64, 4.2, 6.0, zc - 0.1, zc, 'metal', 0xbfc0bc);

  // eaves, gutter and gabled sheet roof
  caja(0, W, 5.94, 6.03, zc - 0.38, zc, 'liso', BLANCO2);
  caja(0, W, 5.96, 6.07, zc - 0.46, zc - 0.36, 'metal', CANAL);
  lamina(0, W, 6.05, zc - 0.4, cum, zr, 36);
  lamina(0, W, cum, zr, 6.05, zf + 0.35, 36);
  caja(0, W, 5.95, 6.05, zf, zf + 0.35, 'liso', BLANCO2);
  caja(0, W, cum - 0.07, cum + 0.06, zr - 0.14, zr + 0.14, 'metal', 0xa4a7a6);
  for (const x of [0, W]) {
    cuad([x, 6.05, zc - 0.4], [x, 6.05, zr], [x, 6.05, zf + 0.35], [x, cum, zr], 'liso', BLANCO);
  }

  // back windows of the upper floor (above the rear wing)
  ventana('fondo', 1.2, 2.8, 4.4, 5.6, zf, { vidrio: 0x39424a, marco: 0xc9cac6, nx: 3 });
  ventana('fondo', 5.8, 7.4, 4.4, 5.6, zf, { vidrio: 0x39424a, marco: 0xc9cac6, nx: 3 });

  // ---------- REAR SINGLE-STOREY WINGS (inferred) ----------
  caja(0, 8.9, 0, 3.1, zf, 22.25, 'liso', BLANCO2);
  lamina(0, 8.9, 3.75, zf, 3.15, 22.25, 30);
  for (const x of [0, 8.9]) {
    cuad([x, 3.1, zf], [x, 3.1, 22.25], [x, 3.15, 22.25], [x, 3.75, zf], 'liso', BLANCO2);
  }
  pano('fondo', 0, 8.9, 3.1, 3.15, 22.25, 'liso', BLANCO2);
  ventana('fondo', 5.7, 6.9, 1.0, 2.3, 22.25, { vidrio: 0x39424a, marco: 0xc9cac6, nx: 2 });
  caja(7.4, 8.3, 0, 2.15, 22.2, 22.29, 'metal', 0x55585b);

  caja(0, 5.0, 0, 2.7, 22.25, 28.55, 'liso', BLANCO2);
  lamina(0, 5.0, 3.0, 22.25, 2.74, 28.55, 18);
  for (const x of [0, 5.0]) {
    cuad([x, 2.7, 22.25], [x, 2.7, 28.55], [x, 2.74, 28.55], [x, 3.0, 22.25], 'liso', BLANCO2);
  }
  pano('fondo', 0, 5.0, 2.7, 2.74, 28.55, 'liso', BLANCO2);
  ventana('der', 24.0, 25.4, 1.0, 2.2, 5.0, { vidrio: 0x39424a, marco: 0xc9cac6, nx: 2 });
  caja(4.95, 5.04, 0, 2.1, 26.2, 27.1, 'metal', 0x55585b);
}
