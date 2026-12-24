export const medidas = { ancho: 23.8, fondo: 24.7, alto: 23 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 23.8;
  const PIEDRA = 0x9c8567, PIEDRA2 = 0x8d785d, MURO = 0x958b7c, MARCO = 0x3b2a20, NEGRO = 0x17181a;
  const V = 0x6f7f8c, VC = 0xb9c1c4, VO = 0x39434b, VERDE = 0x8fc63d, METAL = 0x55585a;
  const ZV = 0.45, ZB = 0.06, ZP = 0.95, ZF = 20.5;

  // ---------- main volumes ----------
  caja(0, W, 0, 3.2, ZP, 24.7, 'concreto', 0x77706a);
  caja(0, W, 3.2, 12.7, ZV, ZF, 'concreto', MURO);
  techo(0, W, ZF, 24.7, 3.22, 'concreto', 0x7b7b78);
  techo(0, W, 13, ZF, 12.72, 'concreto', 0x74736f);

  // stone piers and bays
  const bays = [[0.45, 11.7], [12.4, 23.3]];
  caja(0, 0.45, 0, 12.7, 0, ZP, 'concreto', PIEDRA2);
  caja(11.7, 12.4, 0, 12.7, 0, ZP, 'concreto', PIEDRA2);
  caja(23.3, W, 0, 12.7, 0, ZP, 'concreto', PIEDRA2);

  // horizontal stone bands
  const bandas = [[3.2, 4.1], [6.0, 6.9], [8.7, 9.6], [11.4, 12.7]];
  for (const [a, b] of bays) {
    for (const [y0, y1] of bandas) {
      caja(a, b, y0, y1, ZB, ZV, 'concreto', PIEDRA);
      caja(a, b, y0, y0 + 0.06, ZB - 0.02, ZB, 'concreto', 0x6d5b46);
    }
  }

  // ---------- strip windows: wide, narrow, narrow, wide (x3) ----------
  const ritmo = [2, 1, 1, 2, 2, 1, 1, 2, 2, 1, 1, 2];
  const borde = (b, i) => {
    let s = 0;
    for (let k = 0; k < i; k++) s += ritmo[k];
    return bays[b][0] + (bays[b][1] - bays[b][0]) * s / 18;
  };
  const pisos = [[4.1, 6.0], [6.9, 8.7], [9.6, 11.4]];
  const tonos = [
    [
      [V, V, V, V, VO, VO, VO, VO, V, VO, VO, VO],
      [VO, VO, VO, VO, VO, VO, VC, VC, VC, VC, VC, VC]
    ],
    [
      [VC, VC, VC, VC, V, V, V, V, V, V, V, V],
      [VC, V, VO, V, V, V, VO, VC, V, V, V, VC]
    ],
    [
      [V, V, V, V, VC, VC, VC, VC, V, VO, VO, 0x47617f],
      [V, V, V, V, V, V, V, 0x5b7590, 0x5b7590, 0x47617f, 0x47617f, VC]
    ]
  ];
  for (let f = 0; f < 3; f++) {
    const [y0, y1] = pisos[f];
    for (let b = 0; b < 2; b++) {
      for (let i = 0; i < 12; i++) {
        ventana('frente', borde(b, i), borde(b, i + 1), y0, y1, ZV, {
          vidrio: tonos[f][b][i], marco: f === 0 ? 0x231d1a : MARCO, grosor: 0.06, saliente: 0.08
        });
      }
    }
  }
  // low bars behind the glass on the right bay, top floor
  baranda('frente', bays[1][0] + 0.1, borde(1, 5), 9.6, 0.36, { alto: 0.6, color: 0xb8bcbc, cada: 0.2 });
  // open casement on the right bay, third floor
  {
    const x = borde(1, 2);
    cuad([x, 7.0, 0.37], [x + 0.25, 7.0, -0.12], [x + 0.25, 8.6, -0.12], [x, 8.6, 0.37], 'vidrio', VC);
    caja(x + 0.22, x + 0.28, 6.97, 8.63, -0.15, -0.09, 'liso', MARCO);
    caja(x - 0.02, x + 0.26, 6.94, 7.0, -0.12, 0.4, 'liso', MARCO);
  }

  // posters and signs on the glass
  const zs = ZV - 0.03;
  const cartel = (b, i, j, y0, y1, t, fondo, tinta) =>
    aviso('frente', borde(b, i) + 0.08, borde(b, j) - 0.08, y0, y1, zs, t, { fondo, tinta });
  cartel(0, 4, 5, 4.2, 5.9, '»', 0x3c4152, 0x9fa6b5);
  cartel(0, 5, 6, 4.2, 5.9, '15 AÑOS', 0x1d2022, VERDE);
  cartel(0, 7, 8, 4.2, 5.9, 'COBERTURA CONTRA ROBO', 0x1d2022, 0xf0f0f0);
  cartel(0, 8, 9, 5.25, 5.9, 'gogreen', 0x3b4550, VERDE);
  cartel(0, 10, 11, 4.2, 5.9, 'go', VERDE, 0x20301a);
  cartel(0, 11, 12, 4.2, 5.9, 'EN 10 MINUTOS', 0x24282a, VERDE);
  cartel(1, 0, 1, 4.2, 5.9, 'MÁS DE 10.000 CLIENTES', 0x202224, 0xe8efe0);
  cartel(1, 1, 2, 4.2, 5.9, '«', 0x202224, VERDE);
  cartel(1, 2, 5, 4.2, 5.9, 'gogreen', 0x202224, VERDE);
  cartel(0, 7, 8, 7.45, 8.2, 'ARRIENDO', 0xf2f2f0, 0x33363c);
  cartel(0, 11, 12, 7.45, 8.2, 'ARRIENDO', 0xf2f2f0, 0x33363c);

  // ---------- glazed attic with sloped front ----------
  const AY0 = 12.7, AY1 = 14.35, AZ0 = 0.35, AZ1 = 0.95;
  caja(0.1, W - 0.1, AY0, AY1, 1.0, 13, 'liso', 0x7d7c78);
  const zAt = y => AZ0 + (AZ1 - AZ0) * (y - AY0) / (AY1 - AY0);
  const franja = (x0, x1, y0, y1, d, mat, col) =>
    inclinado(x0, x1, y0, zAt(y0) - d, y1, zAt(y1) - d, mat, col);
  const atico = (xs, cols, marco) => {
    const n = xs.length - 1;
    for (let i = 0; i < n; i++) {
      franja(xs[i], xs[i + 1], AY0, AY1, 0, 'vidrio', cols[i % cols.length]);
    }
    for (let i = 0; i <= n; i++) {
      const c = Math.min(Math.max(xs[i], xs[0] + 0.04), xs[n] - 0.04);
      franja(c - 0.04, c + 0.04, AY0, AY1, 0.03, 'liso', marco);
    }
    franja(xs[0], xs[n], AY0, AY0 + 0.09, 0.035, 'liso', marco);
    franja(xs[0], xs[n], AY1 - 0.09, AY1, 0.035, 'liso', marco);
  };
  atico([0.1, 0.75, 1.4, 2.05, 2.7, 3.35, 4.0], [0x7f8b91, 0x74828a], 0x50565a);
  atico([4.0, 5.9, 7.4, 7.85, 9.2, 10.6, 11.95], [VO, V, V, 0x66747c], 0x3d4144);
  atico([12.05, 14.6, 15.1, 17.5, 17.8, 18.9, 19.4, 20.5, 22.1, 23.7], [VC, V, VC, V, 0xa7adad, V, 0xa7adad, VO, VO], 0x352d28);
  caja(11.92, 12.08, AY0, AY1, 0.32, 1.0, 'liso', 0x4a4540);
  for (const x of [0.1, W - 0.1]) {
    cuad([x, AY0, AZ0], [x, AY0, 1.02], [x, AY1, 1.02], [x, AY1, AZ1], 'vidrio', V);
  }
  // for-sale board leaning on the attic glass
  caja(4.35, 5.85, 12.75, 13.75, 0.3, 0.72, 'liso', 0xe8e8e4);
  aviso('frente', 4.35, 5.85, 12.75, 13.75, 0.28, 'SE VENDE', { fondo: 0xf0f0ec, tinta: 0x2b2d33 });

  // corrugated metal roof with eave
  caja(0, 4.0, AY1, 14.45, 0.8, 13.2, 'metal', 0x70777a);
  caja(4.0, 12.0, AY1, 14.5, 0.45, 13.2, 'metal', METAL);
  caja(12.0, W, AY1, 14.45, 0.6, 13.2, 'metal', 0x4b4a48);
  for (let i = 0; i < 40; i++) {
    const x = 0.2 + i * 0.6;
    if (x > W - 0.2) break;
    const izq = x < 4, med = x >= 4 && x < 11.9;
    caja(x, x + 0.12, 14.44, med ? 14.56 : 14.51, izq ? 0.8 : med ? 0.43 : 0.58, 13.2, 'metal', 0x656a6c);
  }

  // parapets of the rear terrace
  caja(0, 0.2, 12.7, 13.3, 13, ZF, 'concreto', MURO);
  caja(W - 0.2, W, 12.7, 13.3, 13, ZF, 'concreto', MURO);
  caja(0.2, W - 0.2, 12.7, 13.3, ZF - 0.2, ZF, 'concreto', MURO);

  // stair / tank room with railing and white tank
  caja(12.9, 20.2, 14.4, 17.0, 4.2, 9, 'concreto', 0x9b9891);
  techo(12.9, 20.2, 4.2, 9, 17.02, 'concreto', 0x7d7c78);
  baranda('frente', 12.9, 20.2, 17.0, 4.3, { alto: 0.95, color: 0x4a4d4f, cada: 0.9 });
  baranda('izq', 4.3, 8.9, 17.0, 12.95, { alto: 0.95, color: 0x4a4d4f, cada: 0.9 });
  baranda('der', 4.3, 8.9, 17.0, 20.15, { alto: 0.95, color: 0x4a4d4f, cada: 0.9 });
  caja(15.6, 17.6, 17.0, 18.0, 5, 7, 'liso', 0xd9dad6);
  caja(17.3, 17.36, 17.0, 19.6, 4.6, 4.66, 'metal', 0xb5b8b8);
  caja(17.3, 17.75, 19.2, 19.4, 4.55, 4.7, 'metal', 0x3a3c3e);
  caja(19.9, 19.95, 17.0, 19.4, 4.6, 4.65, 'metal', 0xb5b8b8);

  // ---------- telecom mast ----------
  const mx = 9.3, mz = 5;
  caja(mx - 0.4, mx + 0.4, 14.45, 14.75, mz - 0.4, mz + 0.4, 'concreto', 0x86857f);
  caja(mx - 0.13, mx + 0.13, 14.6, 21.8, mz - 0.13, mz + 0.13, 'metal', 0x5d6468);
  caja(mx - 0.03, mx + 0.03, 21.8, 23, mz - 0.03, mz + 0.03, 'metal', 0x7d8387);
  for (let i = 0; i < 9; i++) {
    const y = 15.2 + i * 0.5;
    caja(mx - 0.22, mx + 0.22, y, y + 0.05, mz - 0.17, mz - 0.1, 'metal', 0x4b5256);
  }
  for (const y of [19.7, 20.6, 21.4]) {
    caja(mx - 0.8, mx + 0.8, y, y + 0.08, mz - 0.04, mz + 0.04, 'metal', 0x5d6468);
    caja(mx - 0.04, mx + 0.04, y, y + 0.08, mz - 0.8, mz + 0.8, 'metal', 0x5d6468);
    const r = 0.72;
    cuad([mx - r, y, mz], [mx, y, mz - r], [mx, y + 0.08, mz - r], [mx - r, y + 0.08, mz], 'metal', 0x5d6468);
    cuad([mx + r, y, mz], [mx, y, mz - r], [mx, y + 0.08, mz - r], [mx + r, y + 0.08, mz], 'metal', 0x5d6468);
    cuad([mx - r, y, mz], [mx, y, mz + r], [mx, y + 0.08, mz + r], [mx - r, y + 0.08, mz], 'metal', 0x5d6468);
    cuad([mx + r, y, mz], [mx, y, mz + r], [mx, y + 0.08, mz + r], [mx + r, y + 0.08, mz], 'metal', 0x5d6468);
  }
  caja(mx - 0.98, mx - 0.7, 20.2, 22.0, mz - 0.12, mz + 0.12, 'liso', 0xe4e6e6);
  caja(mx + 0.7, mx + 0.98, 20.3, 22.1, mz - 0.12, mz + 0.12, 'liso', 0xe4e6e6);
  caja(mx - 0.14, mx + 0.14, 20.0, 21.7, mz + 0.7, mz + 0.95, 'liso', 0xe4e6e6);
  caja(mx - 0.16, mx + 0.16, 19.5, 20.3, mz - 0.95, mz - 0.7, 'liso', 0x9da3a5);
  caja(mx - 0.6, mx - 0.3, 19.5, 20.1, mz - 0.15, mz + 0.15, 'liso', 0x8b9294);
  caja(mx + 0.3, mx + 0.6, 19.5, 20.1, mz - 0.15, mz + 0.15, 'liso', 0x8b9294);

  // ---------- ground floor, left: gogreen shop ----------
  pano('frente', 0.45, 11.7, 0, 3.2, ZP - 0.01, 'liso', NEGRO);
  const gf = ZP - 0.02;
  const optN = { vidrio: 0x2b3338, marco: 0x121314 };
  ventana('frente', 0.5, 2.3, 0.15, 3.05, gf, optN);
  ventana('frente', 2.4, 4.4, 0.05, 3.05, gf, { vidrio: 0x3a4549, marco: 0x8d9294, nx: 2 });
  ventana('frente', 4.55, 6.45, 0.15, 3.05, gf, optN);
  ventana('frente', 6.5, 7.75, 0.15, 3.05, gf, optN);
  ventana('frente', 7.85, 9.4, 0.05, 3.05, gf, { vidrio: 0x1b2023, marco: 0x121314 });
  ventana('frente', 9.5, 11.6, 0.15, 3.05, gf, optN);
  const pg = gf - 0.08;
  const promo = (a, b) => {
    aviso('frente', a, b, 2.0, 2.75, pg, 'UPGRADE', { fondo: 0xc0392f, tinta: 0xffffff });
    aviso('frente', a, b, 0.95, 2.0, pg, '40% OFF', { fondo: 0x1b1d1c, tinta: 0xa4d93c });
    pano('frente', a, b, 0.3, 0.95, pg, 'liso', VERDE);
    cuad([a, 0.3, pg - 0.01], [a + 0.9, 0.3, pg - 0.01], [a + 0.35, 0.95, pg - 0.01], [a, 0.95, pg - 0.01], 'liso', NEGRO);
  };
  promo(0.65, 2.15);
  promo(4.7, 6.3);
  promo(9.65, 11.45);
  aviso('frente', 6.6, 7.65, 0.9, 2.6, pg, 'GPS PARA TU PATINETA', { fondo: 0x1b1d1c, tinta: 0xa4d93c });
  aviso('frente', 2.6, 4.2, 1.7, 2.2, pg, 'gogreen', { fondo: 0x2a3133, tinta: VERDE });
  caja(3.4, 7.0, 3.25, 4.0, -0.08, ZB, 'liso', NEGRO);
  aviso('frente', 3.4, 7.0, 3.25, 4.0, -0.1, 'gogreen', { fondo: NEGRO, tinta: 0xd9efb4 });

  // ---------- ground floor, right ----------
  // white barred door
  caja(12.4, 13.4, 0, 0.18, 0.5, ZP, 'concreto', 0xb5b2aa);
  ventana('frente', 12.45, 13.35, 0.18, 3.1, gf, { vidrio: 0x3c444a, marco: 0xd0d2d0 });
  for (let i = 1; i < 7; i++) {
    caja(12.45 + i * 0.13, 12.475 + i * 0.13, 0.2, 3.05, gf - 0.1, gf, 'metal', 0xc3c7c7);
  }
  for (const y of [0.9, 1.6, 2.3]) caja(12.5, 13.3, y, y + 0.04, gf - 0.11, gf, 'metal', 0xc3c7c7);
  // shop window for rent over a pale projecting plinth
  caja(13.45, 17.0, 0, 0.95, 0.4, ZP, 'concreto', 0xc4c0b6);
  caja(13.4, 17.05, 0.95, 1.03, 0.36, ZP, 'concreto', 0xd2cfc6);
  ventana('frente', 13.5, 16.9, 1.03, 3.1, gf, { vidrio: 0x3e4a50, marco: 0xa9adad, nx: 2 });
  aviso('frente', 14.8, 15.7, 2.0, 2.75, pg, 'SE ARRIENDA', { fondo: 0xeeeeea, tinta: 0x303338 });
  aviso('frente', 13.65, 14.75, 1.35, 1.95, pg, 'ARRIENDA', { fondo: 0xe9e4e0, tinta: 0xc02f2a });
  // black glazed entrance
  pano('frente', 17.05, 19.3, 0, 3.2, ZP - 0.01, 'liso', NEGRO);
  ventana('frente', 17.1, 17.65, 0.1, 3.1, gf, optN);
  ventana('frente', 17.7, 19.25, 0.1, 2.75, gf, { vidrio: 0x23292d, marco: 0xb4b8b8, nx: 2 });
  ventana('frente', 17.7, 19.25, 2.78, 3.1, gf, { vidrio: 0x2f383d, marco: 0xb4b8b8 });
  // MIGO shop
  pano('frente', 19.35, 23.3, 0, 3.2, ZP - 0.01, 'liso', NEGRO);
  ventana('frente', 19.4, 20.55, 0.1, 2.65, gf, { vidrio: 0x5a666c, marco: 0xc9cccc });
  ventana('frente', 20.6, 22.1, 0.05, 2.65, gf, { vidrio: 0x39434a, marco: 0xc9cccc, nx: 2 });
  ventana('frente', 22.15, 23.25, 0.1, 2.65, gf, { vidrio: 0x46545a, marco: 0xc9cccc });
  aviso('frente', 19.5, 20.4, 0.35, 2.5, pg, 'TIME', { fondo: 0xc2323a, tinta: 0xffffff });
  aviso('frente', 22.25, 23.15, 1.9, 2.5, pg, 'MIGO', { fondo: 0x7cb342, tinta: 0xffffff });
  pano('frente', 22.25, 23.15, 0.35, 1.9, pg, 'liso', 0x35513c);
  caja(19.4, 23.35, 3.2, 4.0, -0.12, ZB, 'liso', NEGRO);
  aviso('frente', 19.4, 23.35, 3.2, 4.0, -0.14, 'MIGO', { fondo: 0x151617, tinta: 0xffffff });
  caja(19.4, 23.3, 2.75, 3.2, 0.3, ZP, 'liso', 0x1c1d1f);
  aviso('frente', 19.45, 23.25, 2.8, 3.15, 0.28, 'SMARTGYRO · FAETUL', { fondo: 0x1c1d1f, tinta: 0xdadada });

  // ---------- rear facade (inferred) ----------
  for (let f = 0; f < 3; f++) {
    const [y0, y1] = pisos[f];
    for (const [a, b] of bays) {
      rejilla(a + 0.4, b - 0.4, y0, y1, 4, 1, (x0, x1, c, d) => {
        ventana('fondo', x0, x1, c + 0.1, d - 0.1, ZF, { vidrio: V, marco: MARCO, nx: 3 });
      }, { margenX: 0.2, margenY: 0 });
    }
    caja(0, W, y0 - 0.18, y0 - 0.05, ZF, ZF + 0.08, 'concreto', 0x857b6c);
  }
  ventana('fondo', 3, 8, 1.0, 2.6, 24.6, { vidrio: V, marco: MARCO, nx: 4, saliente: 0.1 });
  // rear attic glazing facing the terrace
  ventana('fondo', 1, 11, 12.85, 14.2, 13, { vidrio: V, marco: 0x4a4540, nx: 6 });
  ventana('fondo', 13, 22.8, 12.85, 14.2, 13, { vidrio: V, marco: 0x4a4540, nx: 6 });
}
