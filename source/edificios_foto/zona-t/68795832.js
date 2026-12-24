export const medidas = { ancho: 7.6, fondo: 10.7, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.6, D = 10.7;
  const blanco = 0xe4e4e0, negro = 0x25272a, teja = 0x34343a, madera = 0xb98a54, maderaOsc = 0x94693c;
  const vid = 0x2b343b, gris = 0x77787a, zocalo = 0x55565a;

  // ---- main volumes ----
  caja(0, W, 0, 3.0, 0.4, D, 'liso', 0xcfcfca);
  caja(0, W, 2.9, 5.75, 0, D, 'liso', blanco);
  caja(0, W, 5.75, 8.0, 1.4, D, 'liso', 0xc9c9c4);
  techo(0.1, W - 0.1, 1.5, D - 0.1, 8.02, 'concreto', 0x5b5c5e);
  // roof parapets and roof hatch
  caja(0, 0.15, 8.0, 8.2, 1.6, D, 'liso', blanco);
  caja(W - 0.15, W, 8.0, 8.2, 1.6, D, 'liso', blanco);
  caja(0.15, W - 0.15, 8.0, 8.2, D - 0.15, D, 'liso', blanco);
  caja(5.2, 6.2, 8.0, 8.3, 6.5, 7.5, 'metal', 0x8b8e90);

  // ---- mansard roof ----
  const mz0 = -0.12, my0 = 5.85, mz1 = 1.4, my1 = 8.03;
  inclinado(0, W, my0, mz0, my1, mz1, 'concreto', teja);
  for (let i = 1; i < 6; i++) {
    const t = i / 6, y = my0 + (my1 - my0) * t, z = mz0 + (mz1 - mz0) * t;
    caja(0, W, y - 0.02, y + 0.015, z - 0.025, z + 0.05, 'liso', 0x2a2a2f);
  }
  for (const x of [0.01, W - 0.01]) {
    cuad([x, 5.7, mz0], [x, my0, mz0], [x, my1, mz1], [x, 5.7, mz1], 'liso', blanco);
  }
  caja(0, W, 5.68, 5.87, -0.2, 0.05, 'liso', negro);
  caja(0, W, 7.98, 8.08, 1.33, 1.55, 'metal', negro);

  // ---- three barrel dormers with arched timber windows ----
  const centros = [1.35, 3.8, 6.25];
  const base = 5.98, arr = 7.25, R = 0.74, RO = 0.87, zf = 0.06, zs = -0.08, zb = 2.0;
  const N = 12;
  for (const cx of centros) {
    const P = (r, a, z) => [cx + r * Math.cos(a), arr + r * Math.sin(a), z];
    // cheeks
    caja(cx - RO, cx - R, base - 0.08, arr, zs, 1.45, 'liso', negro);
    caja(cx + R, cx + RO, base - 0.08, arr, zs, 1.45, 'liso', negro);
    caja(cx - RO, cx + RO, base - 0.12, base, -0.3, 0.3, 'liso', negro);
    // timber face
    pano('frente', cx - R, cx + R, base, arr, zf, 'liso', madera);
    for (let k = 0; k < N; k++) {
      const a = Math.PI * k / N, b = Math.PI * (k + 1) / N;
      cuad(P(RO, a, zs), P(RO, b, zs), P(RO, b, zb), P(RO, a, zb), 'liso', teja);
      cuad(P(R, a, zs), P(R, b, zs), P(RO, b, zs), P(RO, a, zs), 'liso', negro);
      cuad(P(R, a, zs), P(R, b, zs), P(R, b, zf), P(R, a, zf), 'liso', negro);
      cuad(P(0.02, a, zf), P(0.02, b, zf), P(R, b, zf), P(R, a, zf), 'liso', madera);
      cuad(P(0.02, a, zb), P(0.02, b, zb), P(RO, b, zb), P(RO, a, zb), 'liso', teja);
    }
    // fanlight panes, timber bars left between them
    for (let s = 0; s < 4; s++) {
      const a0 = Math.PI * s / 4 + 0.09, a1 = Math.PI * (s + 1) / 4 - 0.09;
      for (let q = 0; q < 2; q++) {
        const a = a0 + (a1 - a0) * q / 2, b = a0 + (a1 - a0) * (q + 1) / 2;
        cuad(P(0.2, a, zf - 0.025), P(0.2, b, zf - 0.025), P(0.6, b, zf - 0.025), P(0.6, a, zf - 0.025), 'vidrio', vid);
      }
    }
    // two casements
    for (const s of [-1, 1]) {
      const m = cx + s * 0.335;
      ventana('frente', m - 0.29, m + 0.29, base + 0.12, arr - 0.03, zf, { vidrio: vid, marco: madera, grosor: 0.08, saliente: 0.05, nx: 2, ny: 3 });
    }
    caja(cx - R, cx + R, arr - 0.03, arr + 0.05, zf - 0.07, zf + 0.02, 'liso', maderaOsc);
    baranda('frente', cx - 0.82, cx + 0.82, base, -0.24, { alto: 0.55, color: negro, cada: 0.16 });
  }

  // ---- first floor: tall timber French doors ----
  for (const cx of centros) {
    const h = 0.68, y0 = 3.12, y1 = 5.42;
    caja(cx - h, cx + h, y0, y1, -0.06, 0.05, 'liso', madera);
    caja(cx - h - 0.06, cx + h + 0.06, y1, y1 + 0.09, -0.1, 0.05, 'liso', maderaOsc);
    for (const s of [-1, 1]) {
      const m = cx + s * 0.3;
      ventana('frente', m - 0.24, m + 0.24, y0 + 0.6, y1 - 0.1, -0.06, { vidrio: vid, marco: madera, grosor: 0.08, saliente: 0.04, nx: 1, ny: 3 });
      caja(m - 0.18, m + 0.18, y0 + 0.12, y0 + 0.5, -0.085, -0.05, 'liso', maderaOsc);
    }
    caja(cx - 0.02, cx + 0.02, y0, y1, -0.11, -0.05, 'liso', maderaOsc);
  }

  // ---- balconies ----
  for (const [a, b] of [[0.08, 5.0], [5.16, 7.52]]) {
    caja(a, b, 2.98, 3.12, -0.85, 0.02, 'liso', negro);
    baranda('frente', a + 0.05, b - 0.05, 3.12, -0.79, { alto: 0.95, color: negro, cada: 0.17 });
    baranda('izq', -0.79, -0.02, 3.12, a + 0.05, { alto: 0.95, color: negro, cada: 0.17 });
    baranda('der', -0.79, -0.02, 3.12, b - 0.05, { alto: 0.95, color: negro, cada: 0.17 });
  }

  // ---- ground floor: glazed bar front ----
  caja(0, 0.22, 0, 2.95, 0, 0.5, 'liso', blanco);
  caja(4.95, 5.2, 0, 2.95, 0, 0.5, 'liso', blanco);
  caja(W - 0.2, W, 0, 2.95, 0, 0.5, 'liso', blanco);
  caja(0.22, 4.95, 0, 0.45, 0.2, 0.5, 'concreto', zocalo);
  caja(0.22, 4.95, 2.6, 2.95, 0.15, 0.5, 'liso', 0x3a3532);
  rejilla(0.22, 4.95, 0.45, 2.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0 + 0.04, a1 - 0.04, y0, y1, 0.4, { vidrio: 0x2a2524, marco: 0xa9a8a2, grosor: 0.07, saliente: 0.08, nx: 2, ny: 1 });
  }, { margenX: 0, margenY: 0 });
  for (const x of [1.8, 3.37]) caja(x - 0.05, x + 0.05, 0.4, 2.65, 0.2, 0.45, 'liso', 0xc8c7c0);

  // sloped grey awning
  inclinado(0.05, 5.2, 2.5, -1.4, 2.97, 0, 'liso', gris);
  caja(0.05, 5.2, 2.36, 2.51, -1.42, -1.38, 'liso', 0x66676a);
  for (const x of [0.06, 1.75, 3.45, 5.19]) {
    cuad([x, 2.42, -1.4], [x, 2.5, -1.4], [x, 2.96, 0], [x, 2.88, 0], 'metal', 0x56585b);
  }

  // ---- tattoo shop: vertical sign and entrance ----
  caja(5.22, 5.98, 0.12, 2.93, -0.14, 0.45, 'liso', 0x141416);
  aviso('frente', 5.27, 5.93, 2.6, 2.86, -0.155, 'GOOD', { fondo: 0x141416, tinta: 0xf2f2ee });
  const letras = 'TATTOO';
  for (let i = 0; i < 6; i++) {
    const y = 2.56 - i * 0.39;
    aviso('frente', 5.36, 5.84, y - 0.38, y, -0.155, letras[i], { fondo: 0x141416, tinta: 0xe8f3fa });
  }
  caja(5.23, 5.26, 0.14, 2.91, -0.165, -0.13, 'metal', 0xb59a55);
  caja(5.94, 5.97, 0.14, 2.91, -0.165, -0.13, 'metal', 0xb59a55);
  caja(5.98, 7.4, 2.5, 2.95, 0.1, 0.5, 'liso', 0x232326);
  ventana('frente', 6.03, 6.85, 0.05, 2.48, 0.4, { vidrio: 0x25292c, marco: 0x2b2b2d, grosor: 0.09, saliente: 0.06, nx: 1, ny: 2 });
  caja(6.88, 7.4, 0, 1.15, 0.2, 0.5, 'liso', 0x2f7f9b);
  ventana('frente', 6.9, 7.38, 1.15, 2.48, 0.4, { vidrio: vid, marco: 0x2b2b2d, saliente: 0.06 });
  caja(5.98, 6.88, 0, 0.08, 0.05, 0.45, 'concreto', 0x8c8a84);

  // ---- back facade ----
  for (const cx of centros) {
    ventana('fondo', cx - 0.6, cx + 0.6, 3.9, 5.2, D - 0.08, { vidrio: vid, marco: 0xd8d8d2, saliente: 0.075, nx: 2, ny: 1 });
    ventana('fondo', cx - 0.5, cx + 0.5, 6.4, 7.4, D - 0.08, { vidrio: vid, marco: 0xd8d8d2, saliente: 0.075, nx: 2, ny: 1 });
  }
}
