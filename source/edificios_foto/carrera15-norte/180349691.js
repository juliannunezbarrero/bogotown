export const medidas = { ancho: 17, fondo: 28.2, alto: 22.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa5694f, LAD2 = 0xb07a5c, CON = 0x8f8f88, CON2 = 0x74756f, NEG = 0x1d1f22, ROJO = 0x7a2f2c;
  const W = 17, Y1 = 4.6, YB = 6.7, HP = 2.5, HV = 1.65, YT = 19.2, YS = 19.6, YR = 20.7;
  const ZL = 2.8, ZF = 24, ZE = 28.1;

  // ---------- Ground floor volumes (recessed behind the ribs) ----------
  caja(0.02, 3.9, 0, Y1, ZL, ZF, 'ladrillo', LAD);
  caja(3.9, 5.5, 0, Y1, 4.6, ZF, 'liso', 0x35302d);
  caja(5.5, 12.3, 0, Y1, ZL, ZF, 'ladrillo', LAD);
  caja(12.3, 15.8, 0, Y1, 6.5, ZF, 'liso', 0x8b8378);
  caja(12.3, 15.8, 3.1, Y1, ZL, 6.5, 'ladrillo', LAD);
  caja(15.8, 16.98, 0, Y1, ZL, ZF, 'ladrillo', LAD);

  // ---------- Upper body ----------
  caja(0.02, 16.98, Y1, YT, 0, ZF, 'ladrillo', 0x94705c);
  caja(0.02, 16.98, YT, YR, 2, ZF, 'ladrillo', 0x94705c);
  pano('frente', 0.02, 16.98, YB, YT, -0.01, 'metal', NEG);
  // lower rear volume
  caja(0.02, 16.98, 0, 7.2, ZF, ZE, 'ladrillo', 0x94705c);
  techo(0.1, 16.9, ZF, ZE, 7.22, 'concreto', 0x85827b);

  // soffits
  cuad([0, 4.59, -0.02], [W, 4.59, -0.02], [W, 4.59, 4.6], [0, 4.59, 4.6], 'liso', 0x96938f);
  cuad([12.3, 3.09, ZL], [15.8, 3.09, ZL], [15.8, 3.09, 6.5], [12.3, 3.09, 6.5], 'liso', 0x8c8883);

  // ---------- Concrete ribs ----------
  const ribs = [0, 4.9, 11.85, 16.6], RW = 0.4;
  for (const r of ribs) {
    const s = r + RW;
    caja(r, s, 0, YS, -0.6, 0.12, 'concreto', CON);
    // rear face of the free-standing column
    pano('fondo', r, s, 0, Y1, 0.13, 'concreto', CON2);
    // bent top following the sloped crown
    cuad([r, YS, -0.6], [s, YS, -0.6], [s, 20.95, 2], [r, 20.95, 2], 'concreto', CON);
    for (const x of [r, s]) {
      cuad([x, YS, -0.6], [x, YS, 0.02], [x, YR, 2], [x, 20.95, 2], 'concreto', CON2);
    }
    // casting joints
    for (let k = 0; k < 7; k++) {
      const y = k === 0 ? Y1 : YB + (k - 1) * HP;
      pano('frente', r, s, y - 0.025, y + 0.025, -0.61, 'concreto', 0x5d5e59);
    }
    // central groove
    pano('frente', r + 0.18, r + 0.22, YB, YS, -0.608, 'concreto', 0x777871);
  }

  // ---------- Curtain wall bays ----------
  const bays = [
    { a: 0.4, b: 4.9, f: [0, 0.1, 0.325, 0.55, 0.775, 1] },
    { a: 5.3, b: 11.85, f: [0, 0.09, 0.26, 0.43, 0.51, 0.59, 0.76, 0.92, 1] },
    { a: 12.25, b: 16.6, f: [0, 0.2, 0.42, 0.64, 0.86, 1] }
  ];
  const tonos = [0x3a4048, 0x77716a, 0x5d5a58, 0x323943, 0x827b72, 0x4b4d52, 0x69645f];
  const rejas = { '1,1,0': 1, '1,1,4': 2, '1,3,3': 2, '1,4,4': 1 };

  bays.forEach((B, bi) => {
    const { a, b, f } = B, w = b - a, n = f.length - 1;

    // brick apron with splayed ends
    const c = 0.28, zp = -0.38;
    cuad([a + c, Y1, zp], [b - c, Y1, zp], [b - c, YB, zp], [a + c, YB, zp], 'ladrillo', LAD);
    cuad([a, Y1, -0.02], [a + c, Y1, zp], [a + c, YB, zp], [a, YB, -0.02], 'ladrillo', LAD);
    cuad([b - c, Y1, zp], [b, Y1, -0.02], [b, YB, -0.02], [b - c, YB, zp], 'ladrillo', LAD);
    cuad([a + c, YB, zp], [b - c, YB, zp], [b, YB, 0], [a, YB, 0], 'ladrillo', LAD2);
    cuad([a + c, Y1, zp], [b - c, Y1, zp], [b, Y1, 0], [a, Y1, 0], 'liso', 0x85827e);

    for (let j = 0; j < 5; j++) {
      const y0 = YB + j * HP, yv = y0 + HV, y1 = y0 + HP;
      for (let i = 0; i < n; i++) {
        const x0 = a + w * f[i], x1 = a + w * f[i + 1];
        const t = tonos[(i * 3 + j * 5 + bi * 2 + ((i * j) % 3)) % tonos.length];
        pano('frente', x0, x1, y0, yv, -0.03, 'vidrio', t);
        pano('frente', x0, x1, yv, y1, -0.03, 'vidrio', (i + j) % 3 === 0 ? 0x30343a : 0x272a2f);
        const v = rejas[bi + ',' + j + ',' + i];
        if (v) {
          const ya = v === 2 ? y0 + 0.95 : y0 + 0.08;
          pano('frente', x0 + 0.05, x1 - 0.05, ya, yv - 0.05, -0.04, 'metal', 0x25272a);
          for (let q = ya + 0.08; q < yv - 0.08; q += 0.14) {
            caja(x0 + 0.05, x1 - 0.05, q, q + 0.05, -0.09, -0.03, 'metal', 0x55585a);
          }
        }
      }
      // transoms
      caja(a, b, y0 - 0.04, y0 + 0.05, -0.12, 0, 'metal', NEG);
      caja(a, b, yv - 0.04, yv + 0.04, -0.12, 0, 'metal', NEG);
    }
    // small lower vents in the narrow left panes
    if (bi === 0) caja(a, a + w * f[1], YB + 0.72, YB + 0.78, -0.11, 0, 'metal', NEG);
    // vertical mullions
    for (let i = 0; i <= n; i++) {
      const x = Math.min(b - 0.06, Math.max(a, a + w * f[i] - 0.03));
      caja(x, x + 0.06, YB, YT, -0.14, 0, 'metal', NEG);
    }

    // head strip and sloped glass crown
    caja(a, b, YT, YS, -0.1, 0.1, 'metal', 0x2a2b2e);
    caja(a, b, YS - 0.1, YS, -0.16, 0.05, 'metal', ROJO);
    inclinado(a, b, YS, 0, YR, 2, 'vidrio', 0x4a5057);
    const m = bi === 1 ? 6 : 4;
    for (let i = 1; i < m; i++) {
      const x = a + w * i / m;
      cuad([x - 0.03, YS + 0.03, 0], [x + 0.03, YS + 0.03, 0], [x + 0.03, YR + 0.03, 2], [x - 0.03, YR + 0.03, 2], 'metal', NEG);
    }
    cuad([a, 20.16, 0.95], [b, 20.16, 0.95], [b, 20.21, 1.05], [a, 20.21, 1.05], 'metal', NEG);
  });
  // crown side closures
  for (const x of [0.01, 16.99]) {
    cuad([x, YT, 0], [x, YS, 0], [x, YR, 2], [x, YT, 2], 'concreto', CON2);
  }

  // building name on the brick apron
  aviso('frente', 7.4, 9.8, 5.5, 5.9, -0.4, 'EDIFICIO', { fondo: 0x98604a, tinta: 0x3f2c20 });

  // ---------- BARBER CLUB, stacked letters on the third rib ----------
  const letras = 'BARBER CLUB';
  caja(11.88, 12.22, 1.45, 4.15, -0.64, -0.6, 'metal', 0xc29a50);
  for (let i = 0; i < letras.length; i++) {
    if (letras[i] === ' ') continue;
    const y = 4.1 - i * 0.236;
    aviso('frente', 11.91, 12.19, y - 0.225, y, -0.65, letras[i], { fondo: 0xc9a45c, tinta: 0x17130f });
  }

  // ---------- Shopfronts with splayed sides ----------
  const ZV = 2.15, C = 0.4;
  const tienda = (a, b, base, nx) => {
    const p = [[a, ZL], [a + C, ZV], [b - C, ZV], [b, ZL]];
    for (let i = 0; i < 3; i++) {
      const [xa, za] = p[i], [xb, zb] = p[i + 1];
      const q = (y0, y1, mat, col) =>
        cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], mat, col);
      q(0, base, 'ladrillo', LAD);
      q(base, 2.05, 'vidrio', 0x39424a);
      q(2.05, 2.75, 'metal', 0x26282b);
      q(2.75, Y1, 'vidrio', 0x2c343b);
    }
    for (const x of [a + C, b - C]) caja(x - 0.04, x + 0.04, 0, Y1, ZV - 0.04, ZV + 0.05, 'metal', NEG);
    for (let i = 1; i < nx; i++) {
      const x = a + C + (b - a - 2 * C) * i / nx;
      caja(x - 0.025, x + 0.025, base, Y1, ZV - 0.04, ZV + 0.02, 'metal', NEG);
    }
    for (const y of [base, 2.05, 2.75, 4.5]) {
      caja(a + C, b - C, y - 0.03, y + 0.04, ZV - 0.05, ZV + 0.02, 'metal', NEG);
    }
  };
  tienda(1.1, 3.9, 0.45, 3);
  tienda(5.5, 8.5, 0.12, 3);
  tienda(8.95, 11.8, 0.5, 4);

  // Shop 1: phone / internet / copies
  aviso('frente', 1.52, 2.45, 3.35, 3.95, 2.09, 'Recargas a Celular', { fondo: 0x17466f, tinta: 0xffffff });
  aviso('frente', 1.52, 2.45, 2.82, 3.33, 2.09, 'Minutos', { fondo: 0x123250, tinta: 0xffffff });
  aviso('frente', 2.5, 3.48, 3.35, 3.95, 2.09, 'IMPRESION ESCANER', { fondo: 0x1d5584, tinta: 0xffffff });
  aviso('frente', 2.5, 3.48, 2.82, 3.33, 2.09, 'Internet', { fondo: 0x123250, tinta: 0xffffff });
  aviso('frente', 1.5, 2.6, 2.08, 2.72, 2.08, 'Recargas Minutos Internet', { fondo: 0xe6e3d8, tinta: 0x33383a });
  aviso('frente', 2.64, 3.5, 2.08, 2.72, 2.08, 'Papeleria', { fondo: 0xc5d183, tinta: 0x34452a });
  aviso('frente', 1.6, 2.3, 0.75, 1.7, 2.09, 'COPIAS', { fondo: 0x2c6b92, tinta: 0xf2e36b });

  // Passage between shops 1 and 2
  ventana('frente', 4.05, 5.35, 0.05, 2.5, 4.6, { vidrio: 0x20262b, marco: NEG, nx: 2 });
  ventana('frente', 4.05, 5.35, 2.65, 4.45, 4.6, { vidrio: 0x2a3036, marco: NEG, nx: 2 });
  pano('der', ZL, 4.6, 0, Y1, 3.91, 'ladrillo', LAD);
  pano('izq', ZL, 4.6, 0, Y1, 5.49, 'ladrillo', LAD);
  caja(3.9, 5.5, 2.7, 4.0, 2.86, 2.94, 'metal', 0x4a2420);
  aviso('frente', 3.98, 5.42, 2.75, 3.95, 2.84, 'PELUQUERIA', { fondo: 0x7c2f27, tinta: 0xeadfce });

  // Shop 2: Alejandro Vargas
  aviso('frente', 5.92, 8.08, 2.08, 2.74, 2.08, 'Alejandro Vargas S. - ALQUILER DE SMOKING', { fondo: 0xe9e6dc, tinta: 0x1e1d1c });
  cuad([5.48, 2.08, 2.74], [5.87, 2.08, 2.1], [5.87, 2.74, 2.1], [5.48, 2.74, 2.74], 'liso', 0xe2dfd5);
  ventana('frente', 6.65, 7.35, 0.05, 2.02, 2.13, { vidrio: 0x22282d, marco: 0x111214 });

  // Shop 3: repair centre
  aviso('frente', 9.36, 11.38, 2.36, 3.45, 2.08, 'CENTRO MUNDIAL', { fondo: 0xd9e0e0, tinta: 0x1c3f78 });
  aviso('frente', 9.36, 11.38, 2.06, 2.35, 2.08, 'CENTRO DE REPARACION Y VENTAS', { fondo: 0xf0ece2, tinta: 0xb02a25 });
  for (const y of [0.95, 1.4]) caja(9.38, 11.36, y, y + 0.04, 2.1, 2.16, 'metal', 0x9aa0a2);

  // ---------- Main entrance portal ----------
  aviso('frente', 13.1, 15.0, 3.55, 3.9, 2.77, 'AV 19 N 124-88', { fondo: 0x98604a, tinta: 0x2c1e17 });
  caja(12.3, 15.8, 3.0, 3.12, 2.72, 2.85, 'concreto', 0x5b514a);
  pano('der', ZL, 6.5, 0, 3.1, 12.31, 'liso', 0xb5aa9b);
  pano('izq', ZL, 6.5, 0, 3.1, 15.79, 'ladrillo', LAD);
  for (let i = 0; i < 6; i++) {
    caja(12.32, 13.5, 0, 0.17 * (i + 1), 4.8 + i * 0.28, 6.5, 'concreto', 0xa39c90);
  }
  baranda('der', 4.8, 6.4, 0, 13.55, { alto: 1.6, color: 0x2b2b2b, cada: 0.3 });
  ventana('frente', 13.75, 15.65, 0.05, 2.6, 6.5, { vidrio: 0x2b3338, marco: NEG, nx: 3 });
  pano('frente', 12.35, 13.5, 1.05, 2.9, 6.48, 'vidrio', 0x4a5258);

  // ---------- Roof ----------
  techo(0.1, 16.9, 2.1, 23.9, YR + 0.02, 'concreto', 0x7f7c76);
  caja(0.02, 16.98, YR, 21.2, 2, 2.2, 'metal', ROJO);
  caja(0.02, 0.22, YR, 21.1, 2.2, ZF, 'ladrillo', 0x94705c);
  caja(16.78, 16.98, YR, 21.1, 2.2, ZF, 'ladrillo', 0x94705c);
  caja(0.22, 16.78, YR, 21.1, 23.8, ZF, 'ladrillo', 0x94705c);
  caja(6.2, 10.2, YR, 22.3, 11, 15.5, 'ladrillo', 0x94705c);
  techo(6.15, 10.25, 10.95, 15.55, 22.32, 'concreto', 0x85827b);
  ventana('der', 12.2, 13.1, YR + 0.05, 22.1, 10.2, { vidrio: 0x3a4146, marco: 0x3b3d3f });
  // skylights
  for (const z of [6, 18]) {
    caja(3, 5, YR, 21, z, z + 2, 'metal', 0x5b5e60);
    techo(3.1, 4.9, z + 0.1, z + 1.9, 21.02, 'vidrio', 0x66737a);
  }
  // antennas near the third rib
  for (let i = 0; i < 4; i++) {
    const x = 12.3 + i * 0.45;
    caja(x, x + 0.06, YR, 22.8 - (i % 2) * 0.4, 2.8, 2.86, 'metal', 0x777b7d);
    if (i % 2 === 0) caja(x - 0.06, x + 0.12, 21.7, 22.4, 2.72, 2.8, 'metal', 0xb9bcbc);
  }
  caja(12.3, 13.71, 21.5, 21.56, 2.8, 2.86, 'metal', 0x777b7d);

  // ---------- Rear facade ----------
  for (let j = 0; j < 5; j++) {
    const y0 = YB + j * HP + 0.85;
    rejilla(0.5, 16.5, y0, y0 + 1.4, 5, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZF, { vidrio: 0x424a50, marco: 0x2a2c2e, nx: 3 });
    }, { margenX: 0.3, margenY: 0 });
    pano('fondo', 0.02, 16.98, y0 + 1.5, y0 + 1.64, ZF + 0.02, 'concreto', CON);
  }
  for (const y0 of [1.1, 4.7]) {
    rejilla(0.5, 16.5, y0, y0 + 1.5, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZE, { vidrio: 0x424a50, marco: 0x2a2c2e, nx: 3 });
    }, { margenX: 0.5, margenY: 0 });
  }

  // ---------- Party walls: exposed slab edges ----------
  for (let j = 0; j <= 5; j++) {
    const y = YB + j * HP;
    pano('izq', 0.15, ZF, y - 0.15, y + 0.1, 0.005, 'concreto', CON);
    pano('der', 0.15, ZF, y - 0.15, y + 0.1, 16.995, 'concreto', CON);
  }
}
