export const medidas = { ancho: 10.5, fondo: 15.3, alto: 11.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xa3283a, ROJO2 = 0x84202f, NEGRO = 0x25262a, MURO = 0x918a7a;
  const GRIS = 0x85827b, TEAL = 0x3f9499, VID = 0x9fb0b5, BLANCO = 0xe9e7e2;
  const F = 2.6;     // set-back facade plane
  const CW = 4.6;    // container width
  const T = 11.2;    // roof level

  // ---------- main volumes ----------
  caja(4.5, 10.5, 0, 2.9, F, 10.6, 'liso', NEGRO);
  caja(0, 4.5, 0, 2.9, 4.6, 10.6, 'liso', 0x2c2a2b);
  caja(2, 10.5, 2.9, T, F, 10.6, 'concreto', MURO);
  caja(0, 2, 2.9, T, 5.4, 10.6, 'concreto', GRIS);
  // rear wings around the light well
  caja(0, 3.3, 0, T, 10.6, 15.1, 'concreto', GRIS);
  caja(6.3, 10.5, 0, T, 10.6, 15.2, 'concreto', GRIS);

  // ---------- roof ----------
  techo(2, 10.5, F, 10.6, T + 0.01, 'concreto', 0x6f6e6b);
  techo(0, 2, 5.4, 10.6, T + 0.01, 'concreto', 0x6f6e6b);
  techo(0, 3.3, 10.6, 15.1, T + 0.01, 'concreto', 0x6f6e6b);
  techo(6.3, 10.5, 10.6, 15.2, T + 0.01, 'concreto', 0x6f6e6b);
  cuad([0.1, T, 5.4], [1.05, T, 4.0], [2, T, 2.6], [2, T, 5.4], 'concreto', 0x6f6e6b);
  caja(10.3, 10.5, T, 11.4, F, 15.2, 'liso', NEGRO);
  caja(0, 0.2, T, 11.4, 5.4, 15.1, 'liso', NEGRO);
  caja(0.2, 3.3, T, 11.4, 14.9, 15.1, 'concreto', GRIS);
  caja(6.3, 10.3, T, 11.4, 15.0, 15.2, 'concreto', GRIS);
  caja(3.1, 3.3, T, 11.4, 10.6, 14.9, 'concreto', GRIS);
  caja(6.3, 6.5, T, 11.4, 10.6, 15.0, 'concreto', GRIS);
  caja(3.3, 6.3, T, 11.4, 10.4, 10.6, 'concreto', GRIS);

  // ---------- black fascia and DULCEMENTA sign ----------
  caja(2, 10.5, 10.5, 11.4, F - 0.12, F + 0.12, 'liso', NEGRO);
  caja(4.3, 10.15, 10.72, 11.6, F - 0.26, F - 0.1, 'liso', NEGRO);
  aviso('frente', 4.3, 10.15, 10.72, 11.6, F - 0.28, 'DULCEMENTA', {fondo: NEGRO, tinta: TEAL});
  caja(2, 2.18, 8, 10.5, F - 0.08, F + 0.05, 'liso', NEGRO);
  caja(10.32, 10.5, 2.9, 10.5, F - 0.08, F + 0.05, 'liso', NEGRO);

  // ---------- oblique black and white striped wall ----------
  cuad([0.1, 2.9, 5.4], [2, 2.9, 2.6], [2, 11.4, 2.6], [0.1, 11.4, 5.4], 'liso', 0x1d1d20);
  const yLo = 8.15, yHi = 11.3;
  const lim = (v) => Math.max(yLo, Math.min(yHi, v));
  const pt = (u, y) => [0.1 + 1.9 * u - 0.025, y, 5.4 - 2.8 * u - 0.018];
  for (let h = 0; h < 2; h++) {
    const u0 = h === 0 ? 0.01 : 0.5, u1 = h === 0 ? 0.5 : 0.98;
    const s0 = h === 0 ? 1.7 : 0, s1 = h === 0 ? 0 : 1.7;
    for (let k = -4; k < 8; k++) {
      const b = yLo + k * 0.44;
      const a0 = lim(b + s0), a1 = lim(b + s0 + 0.2);
      const b0 = lim(b + s1), b1 = lim(b + s1 + 0.2);
      if (a1 - a0 < 0.02 || b1 - b0 < 0.02) continue;
      cuad(pt(u0, a0), pt(u1, b0), pt(u1, b1), pt(u0, a1), 'liso', BLANCO);
    }
  }

  // ---------- projecting box windows, three bays by three storeys ----------
  const bays = [[3.0, 4.95], [5.6, 7.55], [8.2, 10.15]];
  const rows = [[3.2, 5.0, 0.3], [5.7, 7.55, 0.3], [8.2, 10.3, 0.55]];
  for (let j = 0; j < 3; j++) {
    const [y0, y1, s] = rows[j];
    for (let i = 0; i < 3; i++) {
      const [a, b] = bays[i];
      if (i === 0 && j < 2) {
        // partly hidden behind the containers
        caja(CW, 5.2, y0, y1, F - s, F, 'metal', NEGRO);
        ventana('frente', CW + 0.03, 5.17, y0 + 0.05, y1 - 0.05, F - s, {vidrio: VID, marco: NEGRO, ny: 2});
        continue;
      }
      caja(a, b, y0, y1, F - s, F, 'metal', NEGRO);
      ventana('frente', a + 0.03, b - 0.03, y0 + 0.04, y1 - 0.04, F - s,
        {vidrio: j === 2 ? 0xb4c2c6 : VID, marco: NEGRO, grosor: 0.09, ny: 2});
      if (j === 2) {
        pano('izq', F - s + 0.08, F - 0.06, y0 + 0.1, y1 - 0.1, a - 0.01, 'vidrio', 0x55636a);
        pano('der', F - s + 0.08, F - 0.06, y0 + 0.1, y1 - 0.1, b + 0.01, 'vidrio', 0x55636a);
      }
    }
  }
  // thin slab lines
  for (const y of [2.9, 5.3, 7.85]) caja(CW, 10.5, y, y + 0.12, F - 0.06, F + 0.05, 'liso', 0x45433f);

  // ---------- Dulcementa ground floor ----------
  ventana('frente', 5.3, 6.7, 0.35, 2.3, F, {vidrio: 0x5d6b70, marco: 0x17181a, nx: 2});
  ventana('frente', 6.95, 8.35, 0.05, 2.3, F, {vidrio: 0x4d5a60, marco: 0x17181a, nx: 2});
  ventana('frente', 8.6, 10.2, 0.35, 2.3, F, {vidrio: 0x5d6b70, marco: 0x17181a, nx: 2});
  aviso('frente', 6.5, 8.8, 2.45, 2.78, F - 0.03, 'DULCEMENTA.COM', {fondo: NEGRO, tinta: 0xf2f2f2});
  // black and white fin beside the containers, with teal edge
  caja(CW, 5.05, 0, 2.95, 0.7, F, 'liso', 0x1d1d20);
  caja(5.05, 5.12, 0, 2.95, 0.7, F, 'liso', 0x2f7f78);
  for (let k = 0; k < 5; k++) {
    const y = 0.15 + k * 0.5, up = k % 2 === 0;
    cuad([CW + 0.03, y + (up ? 0 : 0.4), 0.68], [5.02, y + (up ? 0.4 : 0), 0.68],
      [5.02, y + (up ? 0.62 : 0.22), 0.68], [CW + 0.03, y + (up ? 0.22 : 0.62), 0.68], 'liso', BLANCO);
  }

  // ---------- Pizzardi: two stacked red containers ----------
  const Z0 = 0.12, Z1 = 5.4;
  const niveles = [[2.9, 5.5], [5.5, 8.1]];
  for (const [y0, y1] of niveles) {
    caja(0.08, CW - 0.06, y0, y1 - 0.02, Z0 + 0.08, Z1, 'metal', ROJO);
    // frame rails and corner posts
    caja(0, CW, y0, y0 + 0.17, Z0, Z0 + 0.16, 'metal', ROJO2);
    caja(0, CW, y1 - 0.14, y1, Z0, Z0 + 0.16, 'metal', ROJO2);
    caja(0, 0.16, y0, y0 + 0.17, Z0 + 0.16, Z1, 'metal', ROJO2);
    caja(0, 0.16, y1 - 0.14, y1, Z0 + 0.16, Z1, 'metal', ROJO2);
    caja(CW - 0.16, CW, y0, y0 + 0.17, Z0 + 0.16, F, 'metal', ROJO2);
    caja(CW - 0.16, CW, y1 - 0.14, y1, Z0 + 0.16, F, 'metal', ROJO2);
    caja(0, 0.17, y0 + 0.17, y1 - 0.14, Z0, Z0 + 0.17, 'metal', ROJO);
    caja(CW - 0.17, CW, y0 + 0.17, y1 - 0.14, Z0, Z0 + 0.17, 'metal', ROJO);
    // corrugation
    for (let i = 0; i < 15; i++) {
      const x = 0.27 + i * 0.28;
      caja(x, x + 0.14, y0 + 0.17, y1 - 0.14, Z0 + 0.03, Z0 + 0.09, 'metal', ROJO);
    }
    for (let i = 0; i < 18; i++) {
      const z = Z0 + 0.27 + i * 0.28;
      caja(0.03, 0.09, y0 + 0.17, y1 - 0.14, z, z + 0.14, 'metal', ROJO);
    }
    for (let i = 0; i < 8; i++) {
      const z = Z0 + 0.25 + i * 0.28;
      caja(CW - 0.07, CW - 0.02, y0 + 0.17, y1 - 0.14, z, z + 0.14, 'metal', ROJO);
    }
    // dark locking bars
    for (const x of [1.18, 2.3, 3.42]) {
      caja(x, x + 0.05, y0 + 0.2, y1 - 0.16, Z0, Z0 + 0.09, 'metal', 0x5e1822);
    }
  }
  techo(0.08, CW - 0.06, Z0 + 0.08, Z1, 8.09, 'metal', ROJO2);

  // PIZZARDI sign
  caja(0.45, 4.45, 3.1, 4.55, -0.02, Z0 + 0.1, 'metal', ROJO);
  aviso('frente', 0.75, 4.3, 3.68, 4.45, -0.04, 'PIZZARDI', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 1.25, 4.0, 3.28, 3.58, -0.04, 'ARTIGIANALE', {fondo: 0xa88a4c, tinta: 0x3d2a1c});

  // ---------- open ground floor below the containers ----------
  for (const x of [0, CW - 0.22]) {
    caja(x, x + 0.22, 0, 2.9, Z0, Z0 + 0.22, 'metal', ROJO);
    for (let k = 0; k < 4; k++) {
      pano('frente', x + 0.02, x + 0.2, 0.3 + k * 0.16, 0.38 + k * 0.16, Z0 - 0.01, 'liso', k % 2 ? 0x222222 : 0xd9a13a);
    }
  }
  caja(0, 0.2, 0, 2.9, 2.5, 2.7, 'metal', ROJO);
  caja(0.2, CW - 0.2, 2.72, 2.9, Z0 + 0.03, Z0 + 0.2, 'metal', ROJO2);
  // brick wall on the right, with posters
  caja(4.3, CW, 0, 2.9, Z0 + 0.22, 4.6, 'ladrillo', 0xb08a62);
  caja(4.24, 4.32, 0, 2.9, 2.3, 2.42, 'metal', ROJO);
  for (const z of [0.95, 1.6]) {
    pano('izq', z, z + 0.48, 1.25, 1.95, 4.28, 'liso', 0xe8e4da);
    pano('izq', z + 0.11, z + 0.37, 1.45, 1.75, 4.27, 'liso', 0x2a2a2a);
  }
  // left side: dark enclosure at the back, low rail at the front
  caja(0.03, 0.15, 0, 2.9, 2.7, 4.6, 'liso', 0x3a2f30);
  baranda('izq', Z0 + 0.22, 2.5, 0, 0.1, {alto: 1.0, color: ROJO, cada: 0.2});
  // restaurant front at the back of the porch
  ventana('frente', 0.35, 2.3, 0.1, 2.5, 4.6, {vidrio: 0x3f484c, marco: 0x18181a, nx: 2, ny: 2});
  ventana('frente', 2.5, 4.1, 0.05, 2.5, 4.6, {vidrio: 0x3f484c, marco: 0x18181a, nx: 2});
  // ceiling lights
  for (const z of [1.3, 2.9]) caja(0.9, 3.7, 2.84, 2.91, z, z + 0.08, 'liso', 0xfff1cf);

  // ---------- back facades and light well ----------
  for (let j = 0; j < 4; j++) {
    const y = 0.9 + j * 2.65;
    ventana('fondo', 0.8, 2.5, y, y + 1.4, 15.1, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('fondo', 6.9, 8.2, y, y + 1.4, 15.2, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('fondo', 8.7, 10.0, y, y + 1.4, 15.2, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('fondo', 4.0, 5.6, y, y + 1.4, 10.6, {vidrio: VID, marco: NEGRO, nx: 2});
  }
}
