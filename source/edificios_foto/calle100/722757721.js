export const medidas = { ancho: 56.1, fondo: 47.9, alto: 33.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x80827e, GRIS2 = 0x747672, NEGRO = 0x29292d, BLANCO = 0xdcdcd6, REMATE = 0x3d3d40;
  const VID = [0xb4bcbe, 0x76838a, 0xa3adb0, 0x8b979c, 0x65727a];
  const N = 9, Y0 = 4, H = 2.7, YT = 28.7;
  const sg = { frente: -1, izq: -1, fondo: 1, der: 1 };
  const off = (c, p, d) => p + sg[c] * d;
  const vid = k => VID[k % 5];

  // solid box growing out of a wall plane
  const saliente = (c, a0, a1, y0, y1, p, d, mat, col) => {
    const q = off(c, p, d), m = Math.min(p, q), M = Math.max(p, q);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, m, M, mat, col);
    else caja(m, M, y0, y1, a0, a1, mat, col);
  };
  // low-cost window
  const vent = (c, a0, a1, y0, y1, p, k) => {
    pano(c, a0, a1, y0, y1, off(c, p, 0.03), 'liso', BLANCO);
    pano(c, a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, off(c, p, 0.05), 'vidrio', vid(k));
    const m = (a0 + a1) / 2;
    pano(c, m - 0.03, m + 0.03, y0, y1, off(c, p, 0.07), 'liso', BLANCO);
  };
  const volumen = (x0, x1, y1, z0, z1) => {
    caja(x0, x1, 0, y1, z0, z1, 'concreto', GRIS);
    caja(x0, x1, y1, y1 + 0.18, z0, z1, 'concreto', REMATE);
  };

  // black projecting bay with continuous glazing on every storey
  const mirador = (c, a0, a1, p, s) => {
    const d = 0.34, q = off(c, p, d);
    saliente(c, a0, a1, Y0, YT, p, d, 'concreto', NEGRO);
    for (let i = 0; i < N; i++) {
      const y = Y0 + i * H, w0 = y + 1.1, w1 = y + 2.55;
      saliente(c, a0, a1, i ? y - 0.15 : y, w0, p, 0.5, 'concreto', NEGRO);
      const t = (a1 - a0) / 3;
      for (let j = 0; j < 3; j++)
        pano(c, a0 + j * t, a0 + (j + 1) * t, w0, w1, off(c, q, 0.02), 'vidrio', vid(i * 3 + j * 2 + s));
      pano(c, a0, a1, w0, w0 + 0.08, off(c, q, 0.05), 'liso', BLANCO);
      pano(c, a0, a1, w1 - 0.08, w1, off(c, q, 0.05), 'liso', BLANCO);
      for (let j = 0; j <= 6; j++) {
        const g = j % 2 ? 0.03 : 0.065;
        const m = Math.min(a1 - g, Math.max(a0 + g, a0 + j * t / 2));
        pano(c, m - g, m + g, w0, w1, off(c, q, 0.06), 'liso', BLANCO);
      }
      const m0 = Math.min(p, q), m1 = Math.max(p, q);
      pano('frente', m0, m1, w0, w1, a0 - 0.02, 'vidrio', vid(i + s));
      pano('fondo', m0, m1, w0, w1, a1 + 0.02, 'vidrio', vid(i + s + 1));
    }
    saliente(c, a0, a1, YT - 0.6, YT + 0.1, p, 0.5, 'concreto', NEGRO);
  };

  // long side: grey end, bay, two loose windows, bay, grey end
  const costado = (c, p, z0, z1, s) => {
    const L = z1 - z0, f = t => z0 + t * L;
    mirador(c, f(0.17), f(0.46), p, s);
    mirador(c, f(0.64), f(0.91), p, s + 2);
    const m0 = f(0.46), mw = f(0.64) - m0;
    for (let i = 0; i < N; i++) {
      const y = Y0 + i * H;
      vent(c, f(0.17) - 1.1, f(0.17) - 0.12, y + 1.1, y + 2.5, p, i + s);
      vent(c, f(0.91) + 0.12, f(0.91) + 0.95, y + 1.1, y + 2.5, p, i + s + 3);
      ventana(c, m0 + 0.15, m0 + mw * 0.44, y + 1.1, y + 2.5, p, { vidrio: vid(i * 2 + s), marco: BLANCO, nx: 2 });
      ventana(c, m0 + mw * 0.56, m0 + mw - 0.15, y + 1.1, y + 2.5, p, { vidrio: vid(i * 3 + s + 1), marco: BLANCO, nx: 2 });
    }
  };

  // end of a wing: black outer part with a window at its inner edge, grey inner strip
  const ala = (c, x0, x1, p, izquierda, rico, s) => {
    const w = x1 - x0;
    const b0 = izquierda ? x0 : x0 + 0.32 * w, b1 = izquierda ? x0 + 0.68 * w : x1;
    const v0 = izquierda ? x0 + 0.34 * w : b0, v1 = izquierda ? b1 : x0 + 0.66 * w;
    pano(c, b0, b1, Y0, YT + 0.18, off(c, p, 0.02), 'concreto', NEGRO);
    for (let i = 0; i < N; i++) {
      const y = Y0 + i * H;
      if (rico) {
        saliente(c, v0, v1, i ? y - 0.12 : y, y + 1.1, p, 0.25, 'concreto', NEGRO);
        ventana(c, v0 + 0.03, v1 - 0.03, y + 1.12, y + 2.53, off(c, p, 0.02), { vidrio: vid(i * 2 + s), marco: BLANCO, saliente: 0.12, nx: 2 });
      } else vent(c, v0, v1, y + 1.1, y + 2.5, off(c, p, 0.02), i + s);
    }
    if (rico) saliente(c, v0, v1, YT - 0.12, YT + 0.18, p, 0.25, 'concreto', NEGRO);
  };

  const torre = o => {
    const { x0, x1, xa, xb, xc, zL, zR, zr, br, bL, bR, s } = o;
    volumen(x0, x1, YT, zr, br);
    volumen(x0, xa, YT, zL, zr);
    volumen(xb, x1, YT, zR, zr);
    volumen(x0, xa, YT, br, bL);
    volumen(xc, x1, YT, br, bR);

    ala('frente', x0, xa, zL, true, true, s);
    ala('frente', xb, x1, zR, false, true, s + 1);
    ala('fondo', x0, xa, bL, true, false, s + 2);
    ala('fondo', xc, x1, bR, false, false, s + 3);
    costado('izq', x0, zL, bL, s);
    costado('der', x1, zR, bR, s + 1);

    // recessed centre and the inner walls of the notch
    const w = xb - xa, dL = zr - zL, dR = zr - zR;
    for (let i = 0; i < N; i++) {
      const y = Y0 + i * H, a = y + 1.55, b = y + 2.35;
      ventana('frente', xa + 0.2, xa + w * 0.38, a, b, zr, { vidrio: 0x59656b, marco: BLANCO, grosor: 0.05, nx: 2 });
      ventana('frente', xa + w * 0.46, xb - 0.25, a, b, zr, { vidrio: 0x6d7a80, marco: BLANCO, grosor: 0.05, nx: 4 });
      vent('der', zL + dL * 0.16, zL + dL * 0.42, a + 0.2, b, xa, i);
      vent('der', zL + dL * 0.58, zL + dL * 0.86, a + 0.2, b, xa, i + 2);
      vent('izq', zR + dR * 0.12, zR + dR * 0.42, a + 0.2, b, xb, i + 1);
      vent('izq', zR + dR * 0.56, zR + dR * 0.88, a + 0.2, b, xb, i + 3);
      vent('fondo', xa + 0.6, xa + 2.2, y + 1.3, y + 2.4, br, i);
      vent('fondo', xc - 2.4, xc - 0.7, y + 1.3, y + 2.4, br, i + 1);
    }
    // downpipe in the recess
    caja(xa + w * 0.42 - 0.05, xa + w * 0.42 + 0.05, 0, YT, zr - 0.1, zr, 'metal', 0x55575a);

    // setback penthouse
    const r = YT + 0.1, D = br - zr, px0 = xa - 1.6, px1 = xb + 1.9;
    const z1 = zr + D * 0.34, z2 = zr + D * 0.66, z3 = zr + D * 0.92;
    caja(px0, px1, r, 31.2, zr, z1, 'concreto', GRIS);
    caja(px0, px1, 31.2, 31.4, zr, z1, 'concreto', REMATE);
    caja(px0 + 0.4, px1 - 0.4, r, 32.1, z1, z2, 'concreto', GRIS2);
    caja(px0 + 0.4, px1 - 0.4, 32.1, 32.3, z1, z2, 'concreto', REMATE);
    caja(px0, px1, r, 31, z2, z3, 'concreto', GRIS);
    caja(px0, px1, 31, 31.2, z2, z3, 'concreto', REMATE);
    const zc = (z1 + z2) / 2;
    caja(px1 - 1.4, px1 - 0.1, r, 33.6, zc - 0.55, zc + 0.55, 'concreto', GRIS2);
    // projecting penthouse window box
    caja(xa + 2.1, xa + 4.6, 28.95, 31.2, zr - 0.85, zr, 'concreto', GRIS);
    ventana('frente', xa + 2.25, xa + 4.45, 29.8, 30.9, zr - 0.85, { vidrio: VID[0], marco: BLANCO, nx: 3 });
    ventana('frente', xb - 1.2, xb - 0.1, 29.8, 30.8, zr, { vidrio: VID[1], marco: BLANCO, nx: 2 });
    for (const [c, p] of [['izq', px0], ['der', px1]]) {
      ventana(c, zr + 0.6, zr + (z1 - zr) * 0.48, 29.6, 30.8, p, { vidrio: VID[0], marco: BLANCO, nx: 3 });
      ventana(c, zr + (z1 - zr) * 0.55, z1 - 0.3, 29.6, 30.8, p, { vidrio: VID[3], marco: BLANCO, nx: 3 });
      ventana(c, z2 + 0.5, z3 - 0.6, 29.6, 30.7, p, { vidrio: VID[2], marco: BLANCO, nx: 4 });
    }
    // entrance at the bottom of the notch
    ventana('frente', xa + 0.6, xb - 0.6, 0.1, 2.8, zr, { vidrio: 0x3c464b, marco: 0x4a4c4e, nx: 4 });
    caja(xa, xb, 3.1, 3.5, zr - 1.6, zr, 'concreto', GRIS2);
  };

  // LEFT TOWER
  torre({ x0: 2.9, x1: 18.9, xa: 8.4, xb: 13.4, xc: 13.4, zL: 3.4, zR: 1.2, zr: 7, br: 27, bL: 30.5, bR: 30.5, s: 0 });
  // RIGHT TOWER
  torre({ x0: 37.5, x1: 53.7, xa: 41.9, xb: 48.1, xc: 51, zL: 16, zR: 19.3, zr: 22.7, br: 41.2, bL: 44.8, bR: 43.3, s: 2 });

  // roof terrace railing on the left tower
  baranda('frente', 2.95, 8.35, YT + 0.18, 3.5, { alto: 0.9, color: 0x5a5c5e, cada: 0.45 });
  baranda('izq', 3.5, 12, YT + 0.18, 2.98, { alto: 0.9, color: 0x5a5c5e, cada: 0.45 });
  baranda('der', 3.5, 6.9, YT + 0.18, 8.3, { alto: 0.9, color: 0x5a5c5e, cada: 0.45 });

  // SHOPS beside the left tower
  caja(18.9, 26.7, 0, 4, 0.75, 12, 'concreto', GRIS);
  techo(19, 26.6, 0.85, 11.9, 4.02, 'concreto', 0x686a68);
  aviso('frente', 19, 22.6, 2.9, 3.9, 0.69, 'New York Shoes', { fondo: 0xe6e4e0, tinta: 0x222222 });
  aviso('frente', 22.7, 24.6, 3.42, 3.9, 0.69, 'croydon', { fondo: 0x2467a8, tinta: 0xffffff });
  aviso('frente', 24.7, 26.6, 3.42, 3.9, 0.69, 'ROMULO', { fondo: 0xd9d4d2, tinta: 0xd0524a });
  aviso('frente', 22.7, 24.6, 2.9, 3.38, 0.69, 'SALVATORE', { fondo: 0x1c1d1c, tinta: 0xd6c94a });
  aviso('frente', 24.7, 26.6, 2.9, 3.38, 0.69, 'VIZZANO', { fondo: 0x1c1d1c, tinta: 0xf2f2f2 });
  ventana('frente', 19.2, 20.4, 0.3, 2.7, 0.75, { vidrio: 0x59666c, marco: 0xc9c9c5 });
  ventana('frente', 20.8, 23.3, 0.1, 2.7, 0.75, { vidrio: 0x3b4347, marco: 0x8a8c8c, nx: 2 });
  ventana('frente', 23.8, 26.4, 0.5, 2.7, 0.75, { vidrio: 0x59666c, marco: 0x3a3a3a, nx: 2 });
  aviso('der', 1.2, 3.4, 2.9, 3.8, 26.76, 'NORTH STAR', { fondo: 0x1d3f78, tinta: 0xffffff });
  ventana('der', 1.2, 3.8, 0.4, 2.7, 26.7, { vidrio: 0x59666c, marco: 0x3a3a3a, nx: 2 });

  // CONNECTING BLOCK: recessed garage level, projecting upper storey
  caja(26.7, 36, 0, 3.4, 6.6, 12.1, 'liso', 0x8d8f8c);
  caja(26.7, 36, 3.4, 7, 5, 12.1, 'concreto', GRIS);
  pano('frente', 26.7, 36, 3.4, 3.75, 4.97, 'concreto', GRIS2);
  techo(26.8, 35.9, 5.1, 12, 7.02, 'concreto', 0x686a68);
  cuad([26.7, 3.39, 5], [36, 3.39, 5], [36, 3.39, 6.6], [26.7, 3.39, 6.6], 'concreto', 0x5e605e);
  for (const [a, b] of [[28.8, 31.2], [32.7, 35]]) {
    ventana('frente', a, b, 4.5, 6.4, 5, { vidrio: 0x4c565b, marco: 0x55585a, nx: 6, ny: 2 });
    ventana('fondo', a, b, 4.5, 6.2, 12.1, { vidrio: 0x5b666b, marco: 0x55585a, nx: 3 });
  }
  pano('frente', 28, 29.7, 0, 2.8, 6.56, 'metal', 0x252628);
  pano('frente', 30.4, 33.4, 0, 2.8, 6.56, 'metal', 0x2c2d2f);
  for (let i = 1; i < 6; i++) pano('frente', 30.4, 33.4, i * 0.46, i * 0.46 + 0.03, 6.53, 'metal', 0x4a4b4d);
  aviso('frente', 26.9, 28, 2.4, 3.2, 6.54, 'SALA', { fondo: 0x2a6db0, tinta: 0xffffff });

  // DRUGSTORE
  caja(36, 41.3, 0, 3.9, 5.4, 16.1, 'concreto', GRIS);
  techo(36.1, 41.2, 5.5, 15.9, 3.92, 'concreto', 0x686a68);
  aviso('frente', 37.1, 41.2, 2.75, 3.55, 5.34, 'droguería', { fondo: 0x55256f, tinta: 0xffffff });
  aviso('der', 5.6, 10.2, 2.75, 3.55, 41.36, 'droguería', { fondo: 0x55256f, tinta: 0xffffff });
  pano('der', 10.2, 11.2, 2.75, 3.55, 41.36, 'liso', 0xe8c62c);
  aviso('der', 11.2, 15.4, 2.75, 3.55, 41.36, 'droguería Colsubsidio', { fondo: 0x55256f, tinta: 0xffffff });
  pano('frente', 36.15, 36.95, 0.2, 2.4, 5.36, 'metal', 0xc8cac8);
  ventana('frente', 37.1, 39, 0.5, 2.3, 5.4, { vidrio: 0xc3cbcb, marco: BLANCO, nx: 2 });
  ventana('frente', 39.3, 41.1, 0.5, 2.3, 5.4, { vidrio: 0xc3cbcb, marco: BLANCO, nx: 2 });
  ventana('der', 5.9, 8.2, 0.5, 2.4, 41.3, { vidrio: 0xc3cbcb, marco: BLANCO, nx: 2 });
  ventana('der', 8.5, 9.8, 0.05, 2.5, 41.3, { vidrio: 0x3b4347, marco: 0x77797a, nx: 2 });
  ventana('der', 10.1, 15.2, 0.5, 2.4, 41.3, { vidrio: 0xc3cbcb, marco: BLANCO, nx: 4 });
  // water tank
  caja(36.5, 37.4, 3.9, 5.1, 14.2, 15.1, 'metal', 0x4c86a8);
  caja(36.65, 37.25, 5.1, 5.35, 14.35, 14.95, 'metal', 0x9fb0b6);

  // GROUND FLOOR of the left tower
  pano('frente', 14, 18.4, 0, 2.7, 1.16, 'metal', 0xa7a8a3);
  for (let i = 1; i < 8; i++) pano('frente', 14, 18.4, i * 0.33, i * 0.33 + 0.03, 1.13, 'metal', 0x858782);
  ventana('frente', 3.4, 7.9, 0.4, 2.7, 3.4, { vidrio: 0x59666c, marco: BLANCO, nx: 4 });
  for (let i = 0; i < 5; i++) {
    const a = 5 + i * 5;
    ventana('izq', a, a + 3.8, 0.4, 2.8, 2.9, { vidrio: 0x59666c, marco: 0xa0a2a0, nx: 3 });
    if (i > 1) ventana('der', a, a + 3.4, 0.9, 2.7, 18.9, { vidrio: 0x59666c, marco: 0xa0a2a0, nx: 3 });
  }

  // GROUND FLOOR of the right tower
  ventana('frente', 48.6, 53.2, 0.3, 2.7, 19.3, { vidrio: 0x6b787e, marco: BLANCO, nx: 5 });
  aviso('frente', 50.8, 53.4, 2.9, 3.7, 19.24, 'Pollo Fiesta', { fondo: 0x1f5fa8, tinta: 0xffe04a });
  const locales = [
    ['Pollo Fiesta', 0x1f5fa8, 0xffe04a],
    ['MINIMERCADO', 0xd8d8d2, 0x33507a],
    ['La Pizzería', 0xe3cfcb, 0xb03038],
    ['EXPRESS', 0x7c1f24, 0xffffff],
    ['El Salón', 0x1d3f9a, 0xffffff]
  ];
  locales.forEach(([t, f, k], i) => {
    const a = 19.8 + i * 4.65, b = a + 4.2;
    aviso('der', a, b, 2.9, 3.8, 53.76, t, { fondo: f, tinta: k });
    ventana('der', a, a + 2.7, 0.4, 2.75, 53.7, { vidrio: 0x5c696f, marco: 0xb5b7b4, nx: 3 });
    ventana('der', a + 2.85, b, 0.05, 2.75, 53.7, { vidrio: 0x343c40, marco: 0x8a8c8c });
  });
  for (let i = 0; i < 4; i++) {
    const a = 20 + i * 6;
    ventana('izq', a, a + 3.2, 1, 2.7, 37.5, { vidrio: 0x5c696f, marco: 0xa0a2a0, nx: 3 });
  }
}
