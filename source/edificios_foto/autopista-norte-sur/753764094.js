export const medidas = { ancho: 12.9, fondo: 25.1, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.9, D = 25.1, H = 6.1, F = 0.5;
  const muro = 0xb9b6ad, blanco = 0xd6d5cf, crema = 0xc9c2b0;
  const oscuro = 0x3b3c3e, negro = 0x1b1c1e, letra = 0xe4e4e0;
  const vidrio = 0x4a555c, marco = 0xbfc0bc;

  // ---------- Main volumes (left bay recessed at street level) ----------
  caja(0, W, 0, H, 2.5, D, 'concreto', muro);
  caja(3.3, W, 0, H, F, 2.5, 'concreto', muro);
  caja(0, 3.3, 3.2, H, F, 2.5, 'concreto', muro);
  caja(0, 0.25, 0, 3.2, F, 2.5, 'concreto', muro);

  // ---------- Low gabled metal roof ----------
  const cx = W / 2, R = 6.9;
  cuad([0, H, F], [cx, R, F], [cx, R, D], [0, H, D], 'metal', 0x8f9394);
  cuad([cx, R, F], [W, H, F], [W, H, D], [cx, R, D], 'metal', 0x8f9394);
  cuad([cx, R, D], [0, H, D], [cx, H, D], [W, H, D], 'liso', muro);
  cuad([cx, R, F], [0, H, F], [cx, H, F], [W, H, F], 'liso', muro);
  const ry = x => H + (R - H) * (x < cx ? x / cx : (W - x) / cx) + 0.03;
  for (let i = 0; i < 4; i++) {
    const z0 = 3.5 + i * 5.4, z1 = z0 + 3;
    cuad([2.2, ry(2.2), z0], [3.3, ry(3.3), z0], [3.3, ry(3.3), z1], [2.2, ry(2.2), z1], 'liso', 0xc9d2d2);
    cuad([9.6, ry(9.6), z0], [10.7, ry(10.7), z0], [10.7, ry(10.7), z1], [9.6, ry(9.6), z1], 'liso', 0xc9d2d2);
  }
  caja(cx - 0.18, cx + 0.18, R - 0.1, R + 0.06, F, D, 'metal', 0x7d8182);

  // ---------- Big AUTOSELL fascia ----------
  const S0 = 5.4, S1 = 7.2, SZ = -0.25;
  caja(0, W, S0, S1, SZ, F, 'liso', oscuro);
  caja(0, W, S0 - 0.06, S0, SZ + 0.05, F, 'metal', 0x2a2b2d);

  const lz = SZ - 0.02, ly = 5.65, h = 1.3, t = 0.36, c = 0.3;
  let ox = 0.65;
  const q = (a, b, d, e) => cuad(
    [ox + a[0], ly + a[1], lz], [ox + b[0], ly + b[1], lz],
    [ox + d[0], ly + d[1], lz], [ox + e[0], ly + e[1], lz], 'liso', letra);
  const r = (x0, x1, y0, y1) => q([x0, y0], [x1, y0], [x1, y1], [x0, y1]);
  const abajo = w => { q([c, 0], [w - c, 0], [w, c], [0, c]); r(0, w, c, t); };
  const arriba = w => { q([0, h - c], [w, h - c], [w - c, h], [c, h]); r(0, w, h - t, h - c); };
  const letras = {
    A: () => {
      q([0, 0], [0.42, 0], [1.05, h], [0.62, h]);
      q([0.62, h], [1.08, h], [1.7, 0], [1.25, 0]);
      q([0.72, 0.22], [1.2, 0.22], [1.08, 0.48], [0.86, 0.48]);
    },
    U: w => { abajo(w); r(0, t, t, h); r(w - t, w, t, h); },
    T: w => { r(0, w, h - t, h); r(w / 2 - 0.2, w / 2 + 0.2, 0, h - t); },
    O: w => { abajo(w); arriba(w); r(0, t, t, h - t); r(w - t, w, t, h - t); },
    S: w => {
      const m0 = 0.5, m1 = 0.8;
      q([0, 0], [w - c, 0], [w, c], [0, c]);
      r(w - t, w, c, m0);
      q([0.2, m0], [w, m0], [w - 0.2, m1], [0, m1]);
      r(0, t, m1, h - c);
      q([0, h - c], [w, h - c], [w, h], [c, h]);
    },
    E: w => { r(0, t, 0, h); r(t, w, 0, 0.3); r(t, w - 0.1, 0.5, 0.8); r(t, w, h - 0.3, h); },
    L: w => { r(0, t, 0, h); r(t, w, 0, 0.32); }
  };
  const palabra = [['A', 1.7], ['U', 1.35], ['T', 1.3], ['O', 1.5], ['S', 1.4], ['E', 1.2], ['L', 1.05], ['L', 1.05]];
  for (const [l, w] of palabra) { letras[l](w); ox += w + 0.15; }

  // ---------- White columns and beams ----------
  caja(0, 0.4, 0, S0, 0, F, 'concreto', blanco);
  caja(3.2, 3.42, 0, S0, 0.2, F, 'liso', blanco);
  caja(8.25, 8.55, 0, S0, 0.1, F, 'concreto', blanco);
  caja(12.5, W, 0, S0, 0, F, 'concreto', blanco);
  caja(0.4, 12.5, 3.15, 3.38, 0.25, F, 'liso', 0x55575a);

  // ---------- Upper glazing ----------
  ventana('frente', 0.42, 3.18, 3.4, 5.3, F, { vidrio, marco, nx: 3, ny: 2, grosor: 0.06 });
  ventana('frente', 8.57, 12.48, 3.4, 5.3, F, { vidrio, marco, nx: 4, ny: 2, grosor: 0.06 });

  // ---------- Central banner ----------
  caja(3.42, 8.25, 3.3, 5.22, 0.12, F, 'liso', negro);
  aviso('frente', 3.47, 8.2, 4.28, 5.18, 0.1, 'COMPRAMOS SU VEHICULO', { fondo: negro, tinta: 0xf2f2ee });
  aviso('frente', 3.47, 8.2, 3.34, 4.26, 0.1, 'PAGO INMEDIATO', { fondo: negro, tinta: 0xf2f2ee });
  for (let i = 0; i < 2; i++) {
    caja(3.42, 8.25, 5.24 + i * 0.08, 5.28 + i * 0.08, 0.3, F, 'metal', 0x2c2d2f);
  }

  // ---------- Left recessed vehicle entrance ----------
  pano('frente', 0.25, 3.3, 0, 3.2, 2.48, 'liso', crema);
  caja(1.0, 2.9, 0, 2.6, 2.4, 2.5, 'metal', 0x34373a);
  ventana('frente', 1.1, 2.8, 0.9, 2.5, 2.4, { vidrio: 0x38434a, marco: 0x55585a, nx: 2, ny: 1 });

  // ---------- Central showroom glazing ----------
  caja(3.42, 8.25, 0, 0.22, 0.3, F, 'concreto', 0x77766f);
  ventana('frente', 3.44, 8.23, 0.22, 3.13, F, { vidrio: 0x3b474e, marco, nx: 4, ny: 1, grosor: 0.08 });
  caja(3.46, 4.6, 2.45, 3.13, 0.38, F, 'liso', negro);
  aviso('frente', 3.48, 4.58, 2.8, 3.11, 0.36, 'AUT. NORTE', { fondo: negro, tinta: 0xf2f2ee });
  aviso('frente', 3.48, 4.58, 2.47, 2.79, 0.36, '120-37', { fondo: negro, tinta: 0xf2f2ee });

  // ---------- Right bay: barred gate and glazing ----------
  pano('frente', 8.55, 10.1, 0, 3.15, F - 0.02, 'liso', 0x2b3033);
  for (let i = 0; i <= 9; i++) {
    const x = 8.6 + i * 0.155;
    caja(x, x + 0.045, 0, 3.15, 0.36, 0.41, 'metal', 0xd2d3cf);
  }
  for (const y of [0.1, 1.5, 2.9]) caja(8.55, 10.1, y, y + 0.07, 0.38, F, 'metal', 0xd2d3cf);
  caja(10.1, 10.25, 0, 3.15, 0.3, F, 'liso', blanco);
  caja(10.25, 12.5, 0, 0.22, 0.3, F, 'concreto', 0x77766f);
  ventana('frente', 10.27, 12.48, 0.22, 3.13, F, { vidrio: 0x3b474e, marco, nx: 2, ny: 2, grosor: 0.07 });

  // ---------- Party walls: blank, with shallow structural ribs flush to the lot ----------
  for (let i = 0; i < 5; i++) {
    const z = 3 + i * 5.3;
    pano('izq', z, z + 0.35, 0, H, -0.01 + 0.005, 'concreto', 0xa7a49b);
    pano('der', z, z + 0.35, 0, H, W + 0.005, 'concreto', 0xa7a49b);
  }

  // ---------- Back facade ----------
  rejilla(0.8, 12.1, 3.9, 5.3, 4, 1, (a0, a1, y0, y1) => {
    pano('fondo', a0, a1, y0, y1, D + 0.005, 'vidrio', vidrio);
  }, { margenX: 0.35, margenY: 0.1 });
  pano('fondo', 5.2, 7.7, 0, 2.8, D + 0.005, 'metal', 0x6b6f70);
  pano('fondo', 9.6, 10.6, 0, 2.2, D + 0.005, 'metal', 0x4a4d4f);
}
