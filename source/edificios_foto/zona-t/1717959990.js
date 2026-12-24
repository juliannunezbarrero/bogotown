export const medidas = { ancho: 15.6, fondo: 17.3, alto: 13.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xcdbf9d, PIEDRA = 0xd3bd92, BLANCO = 0xd2cfc6, GRIS = 0xa3a199;
  const NEGRO = 0x1d1b1a, VID = 0x39434a, NARANJA = 0xb0592a, SOFITO = 0xd9d6cf, OSC = 0x34363a;
  const PB = 3.1, H = 2.8, TOP = 12.2, ROOF = 11.7;
  const sof = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- Massing ----------
  // ground floor, set back from the upper floors
  caja(1.0, 15.5, 0, PB, 1.0, 10.5, 'concreto', BEIGE);
  caja(0.3, 1.0, 0, PB, 1.0, 7.0, 'concreto', BEIGE);
  caja(1.0, 11.6, 0, PB, 10.5, 14.7, 'concreto', BEIGE);
  caja(1.0, 15.5, 0, PB, 14.7, 16.9, 'concreto', BEIGE);
  // upper floors, leaving the balcony recess open on the left side
  caja(1.5, 15.5, PB, ROOF, 0.7, 10.5, 'concreto', BEIGE);
  caja(1.5, 11.6, PB, ROOF, 10.5, 14.7, 'concreto', BEIGE);
  caja(1.5, 15.5, PB, ROOF, 14.7, 16.9, 'concreto', BEIGE);
  caja(0.3, 1.5, PB, ROOF, 0.7, 7.0, 'concreto', BEIGE);
  caja(0.3, 1.5, PB, ROOF, 12.0, 16.9, 'concreto', BEIGE);
  // roof over the balcony recess
  caja(0.3, 1.5, 11.1, ROOF, 7.0, 12.0, 'concreto', BEIGE);
  sof(0.3, 1.5, 7.0, 12.0, 11.09, SOFITO);
  // undersides of the overhangs
  sof(0.3, 15.5, 0.5, 1.0, PB - 0.01, SOFITO);
  sof(0.3, 1.0, 7.0, 16.9, PB - 0.01, SOFITO);

  // ---------- Parapets ----------
  caja(0.1, 13.35, 11.5, TOP, 0.5, 0.75, 'concreto', 0xc2b391);
  caja(13.35, 15.5, 11.5, TOP, 0.55, 0.75, 'concreto', BEIGE);
  caja(0.3, 0.5, 11.5, TOP, 7.0, 16.9, 'concreto', PIEDRA);
  caja(0.3, 15.5, 11.5, TOP, 16.7, 16.9, 'concreto', BEIGE);
  caja(15.3, 15.5, 11.5, TOP, 0.75, 10.5, 'concreto', BEIGE);
  caja(15.3, 15.5, 11.5, TOP, 14.7, 16.7, 'concreto', BEIGE);
  caja(11.6, 15.3, 11.5, TOP, 10.3, 10.5, 'concreto', BEIGE);
  caja(11.6, 15.3, 11.5, TOP, 14.7, 14.9, 'concreto', BEIGE);
  caja(11.4, 11.6, 11.5, TOP, 10.3, 14.9, 'concreto', BEIGE);
  caja(0.08, 15.5, TOP, TOP + 0.06, 0.46, 0.78, 'metal', 0x4a4a48);
  caja(0.26, 0.54, TOP, TOP + 0.06, 7.0, 16.9, 'metal', 0x4a4a48);
  techo(1.0, 11.3, 1.0, 16.6, ROOF + 0.02, 'concreto', 0x8a8780);

  // ---------- Main facade, upper floors ----------
  const bx = [0.3, 3.5, 6.75, 10.0, 13.3];
  const rombos = (cara, a0, a1, y0, y1, p) => {
    const w = a1 - a0, h = y1 - y0, k = 1.35, t = 0.02, paso = 0.32;
    for (let c = paso / 2; c < h + k * w; c += paso) {
      // line y = c - k*u, clipped to the pane, and its mirror image
      const u0 = Math.max(0, (c - h) / k), u1 = Math.min(w, c / k);
      if (u1 - u0 < 0.05) continue;
      const v0 = c - k * u0, v1 = c - k * u1;
      for (const m of [0, 1]) {
        const A = m ? a1 - u0 : a0 + u0, B = m ? a1 - u1 : a0 + u1;
        cuad([A, y0 + v0 - t, p], [B, y0 + v1, p], [B, y0 + v1 + t, p], [A, y0 + v0, p], 'liso', 0xc9c9c3);
      }
    }
  };
  for (let f = 0; f < 3; f++) {
    const Y = PB + f * H;
    // slab edge and thin drip line
    caja(0.3, 13.35, Y, Y + 0.2, 0.5, 0.7, 'concreto', 0xbcb298);
    caja(0.3, 13.35, Y + 0.2, Y + 0.24, 0.53, 0.7, 'metal', 0x55524a);
    // beam above the windows
    caja(0.3, 13.35, Y + 2.62, Y + 2.8, 0.55, 0.7, 'concreto', BLANCO);
    for (let b = 0; b < 4; b++) {
      const a0 = bx[b] + (b ? 0.1 : 0.05), a1 = bx[b + 1] - 0.1;
      caja(a0, a1, Y + 0.24, Y + 1.05, 0.6, 0.7, 'concreto', (b + f) % 2 ? 0xcfc09c : 0xc8bb9b);
      caja(a0, a1, Y + 1.05, Y + 1.1, 0.56, 0.7, 'metal', 0x3a3734);
      const y0 = Y + 1.1, y1 = Y + 2.62, ym = Y + 2.2, s = 0.76;
      const lado = f === 1 ? 0x8d8c86 : f === 0 ? 0x4b4f50 : 0x4a555c;
      const centro = (f === 0 && b === 0) ? 0x8f9290 : (f === 2 && (b === 1 || b === 2)) ? 0x8a959b : VID;
      ventana('frente', a0 + s, a1 - s, y0, y1, 0.7, { vidrio: centro, marco: NEGRO, grosor: 0.06,
        nx: (f === 2 && b > 0) || (f === 0 && b === 0) ? 2 : 1, ny: 1 });
      for (const [c0, c1] of [[a0, a0 + s], [a1 - s, a1]]) {
        ventana('frente', c0, c1, y0, ym, 0.7, { vidrio: lado, marco: NEGRO, grosor: 0.06 });
        ventana('frente', c0, c1, ym, y1, 0.7, { vidrio: VID, marco: NEGRO, grosor: 0.06 });
        if (f === 0) rombos('frente', c0 + 0.06, c1 - 0.06, y0 + 0.06, ym - 0.06, 0.67);
      }
    }
  }
  // white vertical posts
  for (let b = 1; b < 5; b++)
    caja(bx[b] - 0.1, bx[b] + 0.1, PB, 11.5, 0.48, 0.7, 'concreto', BLANCO);
  // ribbed pale brick strip on the right
  caja(13.4, 15.5, PB, 11.5, 0.6, 0.7, 'ladrillo', 0x9d8f65);
  for (let i = 0; i < 46; i++) {
    const y = PB + 0.02 + i * 0.182;
    caja(13.4, 15.5, y, y + 0.115, 0.52, 0.6, 'liso', i % 3 === 0 ? 0xc4b588 : i % 3 === 1 ? 0xcfc297 : 0xbbad80);
  }

  // ---------- Main facade, ground floor ----------
  const puerta = (a0, a1) => {
    ventana('frente', a0, a1, 0.05, 2.98, 1.0, { vidrio: 0x1b1d20, marco: NEGRO, grosor: 0.1, nx: 4, ny: 1 });
    const m = (a0 + a1) / 2, w = (a1 - a0) / 2;
    for (const c of [m - w / 2, m + w / 2]) {
      caja(c - w * 0.3, c + w * 0.3, 0.42, 2.62, 0.91, 1.0, 'liso', NARANJA);
      sof(c - w * 0.3, c + w * 0.3, 0.91, 1.0, 0.42, 0x6d3518);
    }
    caja(m - 0.06, m + 0.06, 0.05, 2.95, 0.91, 1.0, 'metal', NEGRO);
    caja(m + 0.08, m + 0.12, 1.05, 1.55, 0.87, 1.0, 'metal', 0xb9b9b5);
    caja(a0, a1, 0, 0.16, 0.92, 1.0, 'metal', NEGRO);
  };
  puerta(0.75, 3.3);
  puerta(3.75, 6.55);
  puerta(7.0, 9.8);
  puerta(12.2, 14.6);
  // stone piers
  for (const [a, b] of [[0.3, 0.7], [3.35, 3.7], [6.6, 6.95], [9.85, 10.3]])
    caja(a, b, 0, PB, 0.88, 1.0, 'concreto', PIEDRA);
  // white brick at the right end
  caja(14.65, 15.5, 0, PB, 0.85, 1.0, 'ladrillo', 0xd6d3ca);
  // ornamental entrance grille and door
  ventana('frente', 10.35, 11.1, 0.12, 2.98, 1.0, { vidrio: 0x23272a, marco: NEGRO, nx: 3, ny: 7 });
  ventana('frente', 11.1, 12.1, 0.12, 2.98, 1.0, { vidrio: 0x23272a, marco: NEGRO, nx: 3, ny: 7 });
  caja(11.18, 11.22, 1.0, 1.6, 0.88, 1.0, 'metal', 0xb9b9b5);
  // plaque beside the entrance
  caja(9.93, 10.22, 1.75, 2.45, 0.84, 0.88, 'metal', 0x2c2926);

  // ---------- Entrance canopy ----------
  caja(10.2, 14.4, 0, 0.12, -1.45, 1.0, 'concreto', 0xb9b8b3);
  {
    const A = [9.95, 3.12, 0.5], B = [14.9, 3.12, 0.5], C = [15.4, 3.42, -1.48], D = [10.5, 3.42, -1.48];
    const up = (p, h) => [p[0], p[1] + h, p[2]];
    const g = 0.16;
    cuad(A, B, C, D, 'liso', SOFITO);
    cuad(up(A, g), up(B, g), up(C, g), up(D, g), 'concreto', 0x8b8982);
    cuad(D, C, up(C, g), up(D, g), 'concreto', 0x77746d);
    cuad(A, D, up(D, g), up(A, g), 'concreto', 0x77746d);
    cuad(B, C, up(C, g), up(B, g), 'concreto', 0x77746d);
  }
  const columna = (cx, cz, r, h) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const t0 = i / n * Math.PI * 2, t1 = (i + 1) / n * Math.PI * 2;
      const P = (t, y, q) => [cx + Math.cos(t) * q, y, cz + Math.sin(t) * q];
      cuad(P(t0, 0, r), P(t1, 0, r), P(t1, h - 0.1, r), P(t0, h - 0.1, r), 'concreto', 0x9c9992);
      cuad(P(t0, h - 0.1, r * 0.95), P(t1, h - 0.1, r * 0.95), P(t1, h, r * 0.95), P(t0, h, r * 0.95), 'metal', 0x2a2928);
    }
  };
  columna(10.95, -0.65, 0.25, 3.31);
  columna(13.45, -0.65, 0.25, 3.31);

  // ---------- Left side: blind stone wall ----------
  caja(0.1, 0.32, 0, TOP + 0.12, 0.5, 7.0, 'concreto', 0xa8956f);
  caja(0.07, 0.36, TOP + 0.12, TOP + 0.18, 0.47, 7.02, 'metal', 0x3f3e3c);
  const tonos = [0xd8c7a1, 0xcdb78a, 0xd4c199, 0xc6ab7b, 0xdccdab];
  for (let i = 0; i < 12; i++) for (let j = 0; j < 9; j++) {
    const w = 6.5 / 12, h = (TOP + 0.12) / 9;
    pano('izq', 0.5 + i * w + 0.01, 0.5 + (i + 1) * w - 0.01, j * h + 0.01, (j + 1) * h - 0.01,
      0.085, 'liso', tonos[(i * 2 + j * 3 + (i * j) % 3) % 5]);
  }

  // ---------- Left side: balconies ----------
  for (let f = 0; f < 3; f++) {
    const Y = PB + f * H;
    caja(0.3, 1.5, Y - 0.05, Y + 0.12, 7.0, 12.0, 'concreto', GRIS);
    sof(0.3, 1.5, 7.0, 12.0, Y - 0.06, SOFITO);
    // projecting concrete planter
    caja(0.02, 0.36, Y + 0.05, Y + 0.72, 7.0, 12.15, 'concreto', GRIS);
    sof(0.02, 0.36, 7.0, 12.15, Y + 0.05, 0x85837c);
    techo(0.08, 0.3, 7.08, 12.05, Y + 0.73, 'liso', 0x4a5a34);
    for (let k = 1; k < 4; k++)
      pano('izq', 7 + k * 1.29, 7.02 + k * 1.29, Y + 0.05, Y + 0.72, 0.012, 'liso', 0x74726c);
    // stone beam under the next planter
    if (f < 2) {
      caja(0.3, 0.5, Y + 2.4, Y + 2.8, 7.0, 12.0, 'concreto', PIEDRA);
      sof(0.3, 0.5, 7.0, 12.0, Y + 2.4, SOFITO);
    }
    // recessed glazing
    const v = f === 2 ? 0x2f373b : 0x59636a;
    ventana('izq', 7.3, 9.4, Y + 0.3, Y + 2.35, 1.5, { vidrio: v, marco: NEGRO, nx: 2 });
    ventana('izq', 9.75, 11.8, Y + 0.3, Y + 2.35, 1.5, { vidrio: v, marco: NEGRO, nx: 2 });
    caja(1.38, 1.5, Y + 0.12, Y + 2.7, 9.45, 9.7, 'concreto', BLANCO);
    ventana('fondo', 0.55, 1.4, Y + 0.6, Y + 2.35, 7.0, { vidrio: VID, marco: NEGRO, nx: 2 });

    // rear windowed section
    caja(0.2, 0.3, Y, Y + 0.2, 12.0, 16.9, 'concreto', 0xbcb298);
    caja(0.24, 0.3, Y + 0.2, Y + 1.05, 12.2, 16.9, 'concreto', PIEDRA);
    ventana('izq', 12.25, 14.45, Y + 1.1, Y + 2.55, 0.3, { vidrio: VID, marco: NEGRO, nx: 3 });
    ventana('izq', 14.6, 16.75, Y + 1.1, Y + 2.55, 0.3, { vidrio: VID, marco: NEGRO, nx: 3 });
    caja(0.2, 0.3, Y + 0.2, Y + 2.8, 12.0, 12.2, 'concreto', BLANCO);
  }

  // ---------- Left side: ground floor shops ----------
  caja(0.88, 1.0, 0, 0.8, 10.7, 16.9, 'concreto', 0xa8987a);
  caja(0.88, 1.0, 0, 0.65, 7.0, 9.3, 'concreto', 0x9b8d73);
  // irregular stone cladding on the base
  for (let i = 0; i < 12; i++) for (let j = 0; j < 2; j++) {
    const z = 10.75 + i * 0.51;
    pano('izq', z, z + 0.47 - (i % 3) * 0.03, 0.03 + j * 0.39, 0.38 + j * 0.39, 0.87, 'concreto',
      [0xb7a582, 0xa08e6c, 0xc0ae8b][(i + j * 2) % 3]);
  }
  ventana('izq', 7.25, 9.15, 0.7, 2.85, 1.0, { vidrio: 0x6b5a44, marco: NEGRO, grosor: 0.09 });
  caja(0.92, 1.0, 2.3, 2.37, 7.25, 9.15, 'metal', NEGRO);
  aviso('izq', 7.65, 8.95, 1.8, 2.15, 0.93, 'NATURA', { fondo: 0x5d5040, tinta: 0xf2efe8 });
  ventana('izq', 9.5, 10.5, 0.8, 2.75, 1.0, { vidrio: 0x3a2a22, marco: 0x2b1a14, grosor: 0.1, nx: 2 });
  ventana('izq', 10.95, 13.35, 0.85, 2.8, 1.0, { vidrio: 0x7a6446, marco: NEGRO, grosor: 0.09 });
  caja(0.92, 1.0, 0.85, 2.8, 12.45, 12.53, 'metal', NEGRO);
  caja(0.92, 1.0, 2.35, 2.42, 12.5, 13.35, 'metal', NEGRO);
  ventana('izq', 13.9, 16.4, 0.95, 2.8, 1.0, { vidrio: VID, marco: NEGRO, nx: 3 });
  caja(0.9, 1.0, 0.8, PB, 9.22, 9.45, 'concreto', PIEDRA);
  caja(0.9, 1.0, 0.8, PB, 10.55, 10.88, 'concreto', PIEDRA);
  aviso('izq', 10.58, 10.86, 2.1, 2.25, 0.89, '80-12', { fondo: PIEDRA, tinta: 0x3a3028 });
  aviso('izq', 9.05, 11.0, 2.83, 3.03, 0.87, 'DALMACIA', { fondo: 0xcabb98, tinta: 0x8a6a35 });
  caja(0.88, 1.0, 2.82, 3.04, 9.0, 11.05, 'concreto', 0xcabb98);
  // entrance steps
  for (let s = 0; s < 5; s++)
    caja(0.1 + s * 0.17, 1.0, s * 0.155, (s + 1) * 0.155, 9.25, 10.75, 'concreto', 0xc4c2bb);

  // ---------- Back (inferred) ----------
  for (let f = 0; f < 3; f++) {
    const Y = PB + f * H;
    caja(0.3, 15.5, Y, Y + 0.2, 16.9, 16.94, 'concreto', 0xb5ab92);
    for (let b = 0; b < 4; b++)
      ventana('fondo', 1.2 + b * 3.6, 3.4 + b * 3.6, Y + 1.1, Y + 2.5, 16.94, { vidrio: VID, marco: NEGRO, nx: 3 });
    // light well windows
    ventana('der', 11.4, 13.6, Y + 1.1, Y + 2.4, 11.6, { vidrio: VID, marco: NEGRO, nx: 2 });
  }
  ventana('fondo', 2.0, 4.2, 1.0, 2.5, 16.9, { vidrio: VID, marco: NEGRO, nx: 3 });
  ventana('fondo', 8.2, 10.4, 1.0, 2.5, 16.9, { vidrio: VID, marco: NEGRO, nx: 3 });
  caja(12.0, 13.0, 0, 2.2, 16.9, 16.95, 'metal', 0x4b4a47);

  // ---------- Penthouse with wide flat eaves ----------
  caja(2.2, 9.8, ROOF, 13.5, 4.4, 15.4, 'liso', 0xd5d1c6);
  for (let i = 0; i < 4; i++)
    ventana('izq', 4.8 + i * 2.6, 7.1 + i * 2.6, 12.15, 13.35, 2.2, { vidrio: VID, marco: NEGRO, nx: 2 });
  for (let i = 0; i < 3; i++)
    ventana('fondo', 2.6 + i * 2.4, 4.6 + i * 2.4, 12.2, 13.3, 15.4, { vidrio: VID, marco: NEGRO, nx: 2 });
  ventana('frente', 3.0, 5.6, 12.2, 13.3, 4.4, { vidrio: VID, marco: NEGRO, nx: 3 });
  caja(0.5, 10.4, 13.5, 13.62, 3.4, 16.2, 'liso', SOFITO);
  sof(0.5, 10.4, 3.4, 16.2, 13.5, SOFITO);
  caja(0.42, 10.48, 13.62, 13.78, 3.32, 16.28, 'metal', OSC);
  sof(0.42, 10.48, 3.32, 16.28, 13.615, OSC);
  // vents in the soffit
  for (let i = 0; i < 4; i++)
    sof(1.2, 1.55, 11.6 + i * 0.5, 11.95 + i * 0.5, 13.485, 0xa9a7a1);

  // ---------- Small gabled metal shed behind the front parapet ----------
  {
    const x0 = 11.5, x1 = 14.1, xm = 12.8, z0 = 1.3, z1 = 5.0, e = 13.2, c = 13.9;
    caja(x0, x1, ROOF, e, z0, z1, 'metal', 0x8f979b);
    for (const z of [z0, z1])
      cuad([x0, e, z], [x1, e, z], [xm, c, z], [xm, c, z], 'metal', 0x9aa2a6);
    cuad([x0 - 0.1, e - 0.03, z0 - 0.1], [xm, c + 0.03, z0 - 0.1], [xm, c + 0.03, z1 + 0.1], [x0 - 0.1, e - 0.03, z1 + 0.1], 'metal', 0x596166);
    cuad([x1 + 0.1, e - 0.03, z0 - 0.1], [xm, c + 0.03, z0 - 0.1], [xm, c + 0.03, z1 + 0.1], [x1 + 0.1, e - 0.03, z1 + 0.1], 'metal', 0x596166);
  }
}
