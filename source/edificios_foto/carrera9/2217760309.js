export const medidas = { ancho: 15.9, fondo: 31, alto: 24.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8714f, BR2 = 0x9c6748, CR = 0xc9c0a2, GR = 0x8f969c, DK = 0x2b2a2c;
  const GL = 0x74868f, MA = 0xb9bab5, CO = 0x8d8a82, RAIL = 0x33262a;
  const N = 7, H = 2.65, B = 3.0, R = B + N * H, T = R + 0.45;
  const fl = i => B + i * H;

  // ---------- Massing ----------
  caja(0, 14.3, 0, B, 0, 4.6, 'ladrillo', BR2);            // podium
  caja(0.15, 14.3, B, R, 2.6, 4.6, 'ladrillo', BR);        // front body
  caja(0.15, 15.85, 0, R, 4.6, 24, 'ladrillo', BR);        // main body
  caja(2.5, 15.85, 0, R, 24, 30.9, 'ladrillo', BR);        // rear body
  caja(3.0, 8.0, B, T + 0.15, 1.0, 2.6, 'ladrillo', BR);   // projecting pier around the bay

  // ---------- Roof and parapets ----------
  techo(0.4, 15.6, 4.6, 24, R + 0.02, 'concreto', 0x85827b);
  techo(2.7, 15.6, 24, 30.7, R + 0.02, 'concreto', 0x85827b);
  const parapeto = (x0, x1, z0, z1) => {
    caja(x0, x1, R, T, z0, z1, 'ladrillo', BR);
    caja(x0, x1, T, T + 0.08, z0, z1, 'concreto', CO);
  };
  parapeto(0.15, 3.0, 2.6, 2.85);
  parapeto(8.0, 14.3, 2.6, 2.85);
  parapeto(14.05, 14.3, 2.85, 4.6);
  parapeto(14.05, 15.85, 4.6, 4.85);
  parapeto(15.6, 15.85, 4.85, 30.9);
  parapeto(0.15, 0.4, 2.85, 24);
  parapeto(0.15, 2.75, 23.75, 24);
  parapeto(2.5, 2.75, 24, 30.9);
  parapeto(2.75, 15.6, 30.65, 30.9);
  caja(3.0, 8.0, T + 0.15, T + 0.23, 1.0, 2.6, 'concreto', CO);

  // chimney over the right-hand pier
  caja(6.75, 7.95, T + 0.2, 23.25, 1.05, 2.3, 'ladrillo', BR);
  caja(6.9, 7.8, 23.25, 23.55, 1.2, 2.15, 'liso', DK);
  for (const x of [6.75, 7.27, 7.8]) {
    caja(x, x + 0.15, 23.25, 23.55, 1.05, 1.2, 'ladrillo', BR);
    caja(x, x + 0.15, 23.25, 23.55, 2.15, 2.3, 'ladrillo', BR);
  }
  caja(6.6, 8.1, 23.55, 23.7, 0.9, 2.45, 'metal', 0x3a3633);

  // rear stair / lift volume above the roof
  caja(9.2, 15.6, R, 24.1, 22.5, 29.5, 'ladrillo', BR);
  caja(9.1, 15.65, 24.1, 24.2, 22.4, 29.6, 'concreto', CO);
  ventana('frente', 10.4, 12.2, R + 0.8, R + 1.9, 22.5, { vidrio: GL, marco: MA, nx: 2 });
  ventana('izq', 24.5, 26, R + 0.8, R + 1.9, 9.2, { vidrio: GL, marco: MA, nx: 2 });

  // ---------- Podium: vents, coping, fence ----------
  for (const x of [1.9, 3.9, 5.8, 7.8, 9.8, 13.1]) {
    pano('frente', x - 0.42, x + 0.42, 0.5, 1.35, -0.02, 'liso', 0x17181a);
    caja(x - 0.48, x + 0.48, 0.42, 0.5, -0.05, 0.02, 'concreto', 0x6d5a4c);
    for (let k = -1; k <= 1; k++)
      caja(x + k * 0.21 - 0.012, x + k * 0.21 + 0.012, 0.5, 1.35, -0.045, -0.02, 'metal', DK);
  }
  caja(0, 14.3, B, B + 0.08, 0, 0.25, 'concreto', 0x8a6a55);
  baranda('frente', 0.05, 14.25, B + 0.08, 0.12, { alto: 1.3, color: 0x24282a, cada: 0.16 });
  baranda('izq', 0.15, 2.6, B, 0.08, { alto: 1.35, color: 0x24282a, cada: 0.16 });
  baranda('der', 0.15, 4.5, B, 14.22, { alto: 1.35, color: 0x24282a, cada: 0.16 });

  // ---------- Cream bay window ----------
  const bx0 = 4.1, bx1 = 6.6, fx0 = 4.6, fx1 = 6.1, zb = 1.0, zf = 0.35;
  caja(fx0, fx1, B, R - 0.1, zf, zb, 'liso', CR);
  const lado = (y0, y1, mat, col) => {
    cuad([bx0, y0, zb], [fx0, y0, zf], [fx0, y1, zf], [bx0, y1, zb], mat, col);
    cuad([fx1, y0, zf], [bx1, y0, zb], [bx1, y1, zb], [fx1, y1, zf], mat, col);
  };
  for (let i = 0; i < N; i++) {
    const y = fl(i), a = y + 0.95, b = y + 2.25, e = i === N - 1 ? R - 0.1 : y + H;
    lado(y, a, 'liso', CR);
    lado(a, b, 'vidrio', GL);
    lado(b, e, 'liso', CR);
    ventana('frente', fx0 + 0.03, fx1 - 0.03, a, b, zf, { vidrio: GL, marco: MA, nx: 2 });
    // light blinds showing at a few levels
    if (i % 3 === 0) pano('frente', fx0 + 0.12, fx0 + 0.72, a + 0.55, b - 0.08, zf - 0.035, 'liso', 0xc8cbc8);
  }
  cuad([bx0, R - 0.1, zb], [fx0, R - 0.1, zf], [fx1, R - 0.1, zf], [bx1, R - 0.1, zb], 'concreto', CR);

  // ---------- Balconies ----------
  const balcon = (x0, x1, i, abiertoIzq) => {
    const y = fl(i), z0 = 1.2, z1 = 2.6, yb = y - 0.25, yt = y + 0.62;
    caja(x0, x1, yb, y, z0, z1, 'liso', CR);
    caja(x0, x1, y, yt, z0, z0 + 0.12, 'liso', CR);
    const xs = abiertoIzq ? x0 : x1 - 0.12;
    caja(xs, xs + 0.12, y, yt, z0 + 0.12, z1, 'liso', CR);
    // horizontal-bar railing
    for (let k = 1; k <= 3; k++) {
      const h = yt + k * 0.15;
      caja(x0, x1, h - 0.02, h + 0.02, z0 + 0.04, z0 + 0.08, 'metal', RAIL);
      caja(xs + 0.04, xs + 0.08, h - 0.02, h + 0.02, z0 + 0.08, z1, 'metal', RAIL);
    }
    for (let k = 0; k <= 3; k++) {
      const x = x0 + 0.02 + k * (x1 - x0 - 0.08) / 3;
      caja(x, x + 0.04, yt, yt + 0.47, z0 + 0.04, z0 + 0.08, 'metal', RAIL);
    }
  };
  for (let i = 0; i < N; i++) {
    const y = fl(i);
    if (i > 0) {
      balcon(0.5, 3.0, i, true);
      balcon(8.0, 10.7, i, false);
    }
    ventana('frente', 0.95, 2.8, y + 0.05, y + 2.25, 2.6, { vidrio: 0x55646c, marco: 0x77736c, nx: 2 });
    ventana('frente', 8.2, 10.3, y + 0.05, y + 2.25, 2.6, { vidrio: 0x55646c, marco: 0x77736c, nx: 2 });
    // square windows in the brick wall
    ventana('frente', 11.1, 12.6, y + 0.9, y + 2.25, 2.6, { vidrio: GL, marco: MA, nx: 2 });
    if (i % 2 === 0) pano('frente', 11.2, 11.8, y + 1.0, y + 2.15, 2.565, 'liso', 0xbfc4c3);
  }

  // ---------- Set-back cream window column at the right ----------
  caja(14.3, 15.6, B, R, 4.5, 4.6, 'liso', CR);
  caja(14.3, 15.85, 0, B, 4.5, 4.6, 'concreto', 0x9a958a);
  for (let i = 0; i < N; i++) {
    const y = fl(i);
    if (i === 5) {
      pano('frente', 14.4, 15.5, y + 0.3, y + 2.3, 4.48, 'liso', 0x35302d);
      ventana('frente', 14.85, 15.45, y + 0.35, y + 2.2, 4.47, { vidrio: 0x4c5960, marco: 0x6b6761 });
    } else {
      ventana('frente', 14.4, 15.5, y + 0.3, y + 2.3, 4.5, { vidrio: GL, marco: MA, nx: 2 });
    }
    caja(14.4, 15.5, y + 0.28, y + 0.34, 4.32, 4.5, 'metal', RAIL);
    baranda('frente', 14.42, 15.48, y + 0.34, 4.36, { alto: 0.62, color: RAIL, cada: 0.11 });
  }

  // ---------- Right side: grey blank party wall ----------
  pano('der', 4.75, 30.9, 0, T - 0.12, 15.88, 'liso', GR);
  for (let i = 1; i < N; i += 2)
    pano('der', 4.75, 30.9, fl(i), fl(i) + 0.03, 15.89, 'liso', 0x80878d);

  // ---------- Left side: cream bands with wide windows ----------
  const tramos = [[3.3, 9.0], [10.2, 16.0], [17.2, 23.2]];
  for (const [a, b] of tramos) {
    caja(0.08, 0.15, B, T, a, b, 'liso', CR);
    for (let i = 0; i < N; i++) {
      const y = fl(i);
      ventana('izq', a + 0.35, b - 0.5, y + 0.9, y + 2.25, 0.08, { vidrio: 0x86a0ad, marco: MA, nx: 4 });
    }
  }
  for (const z of [9.4, 16.4]) {
    caja(0.04, 0.15, 0, T, z, z + 0.14, 'metal', DK);
    for (let i = 0; i < N; i++)
      ventana('izq', z + 0.22, z + 0.72, fl(i) + 1.2, fl(i) + 2.1, 0.15, { vidrio: 0x4c5960, marco: 0x6b6761 });
  }
  // side entrance and ground-level openings (inferred)
  ventana('izq', 11.6, 13.8, 0.05, 2.4, 0.15, { vidrio: 0x55646c, marco: DK, nx: 2 });
  caja(0.02, 0.15, 2.5, 2.7, 11.3, 14.1, 'concreto', CR);
  for (const z of [6, 8, 18.5, 21])
    ventana('izq', z, z + 0.9, 0.9, 1.7, 0.15, { vidrio: 0x30373b, marco: DK });

  // ---------- Rear ----------
  for (let i = 0; i < N; i++) {
    const y = fl(i);
    rejilla(3.0, 15.4, y + 0.9, y + 2.25, 4, 1, (a0, a1, y0, y1) => {
      const m = (a0 + a1) / 2;
      ventana('fondo', m - 0.95, m + 0.95, y0, y1, 30.9, { vidrio: GL, marco: MA, nx: 2 });
    });
    pano('fondo', 2.5, 15.85, y - 0.15, y + 0.12, 30.92, 'liso', CR);
    ventana('izq', 25.6, 27.4, y + 0.9, y + 2.25, 2.5, { vidrio: GL, marco: MA, nx: 2 });
    ventana('fondo', 0.7, 2.0, y + 0.9, y + 2.25, 24, { vidrio: GL, marco: MA, nx: 2 });
  }
  ventana('fondo', 8.2, 9.8, 0.05, 2.3, 30.9, { vidrio: 0x4c5960, marco: DK, nx: 2 });
}
