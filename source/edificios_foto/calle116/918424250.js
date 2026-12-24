export const medidas = { ancho: 10.1, fondo: 24.1, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, D = 24.1;
  const BEIGE = 0xcbc1b4, ROJO = 0xd3262b, OSCURO = 0x2b2d33, MARCO = 0x3a3d42;
  const VIDRIO = 0x66757d, VIDRIO2 = 0x4c5960, MURO = 0xa9a59d, ZOCALO = 0x55555a;
  const Y0 = 0.4, Y1 = 5.4, YM = 2.95, ZT = 0.9;
  // the showroom front leans back: z of the glass plane at height y
  const zg = y => ZT * (y - Y0) / (Y1 - Y0);

  // ---- massing ----
  caja(0, W, 0, 6.2, 1.0, D, 'concreto', MURO);
  caja(0, W, 0, Y0, 0, 1.0, 'concreto', ZOCALO);

  // ---- leaning glass front, two tall rows ----
  inclinado(0, W, Y0, zg(Y0), YM, zg(YM), 'vidrio', VIDRIO2);
  inclinado(0, W, YM, zg(YM), Y1, zg(Y1), 'vidrio', VIDRIO);
  for (const x of [0, W]) {
    cuad([x, Y0, 0], [x, Y0, 1.0], [x, Y1, 1.0], [x, Y1, ZT], 'liso', OSCURO);
  }

  // leaning bar, projecting in front of the glass
  const barra = (a, b, s, mat, col) => {
    const z0 = zg(Y0), z1 = zg(Y1);
    cuad([a, Y0, z0 - s], [b, Y0, z0 - s], [b, Y1, z1 - s], [a, Y1, z1 - s], mat, col);
    for (const x of [a, b]) {
      cuad([x, Y0, z0 - s], [x, Y0, z0], [x, Y1, z1], [x, Y1, z1 - s], mat, col);
    }
  };
  // dark slanted pier at the left end
  barra(0, 0.9, 0.14, 'liso', OSCURO);
  // mullions: five bays
  const paso = (W - 0.9) / 5;
  for (let i = 1; i <= 5; i++) {
    const x = i === 5 ? W - 0.05 : 0.9 + paso * i;
    barra(x - 0.05, x + 0.05, 0.08, 'metal', MARCO);
  }
  // transoms
  const travesano = (y, h) =>
    caja(0.9, W, y, y + h, zg(y) - 0.08, zg(y) + 0.12, 'metal', MARCO);
  travesano(Y0, 0.1);
  travesano(YM - 0.08, 0.16);
  travesano(Y1 - 0.12, 0.12);

  // ---- glazed entrance in the fourth bay ----
  const d0 = 0.9 + paso * 3 + 0.05, d1 = 0.9 + paso * 4 - 0.05;
  caja(d0, d1, 0, 2.65, -0.06, 0.6, 'metal', MARCO);
  ventana('frente', d0 + 0.06, d1 - 0.06, 0.06, 2.55, -0.06,
    { vidrio: VIDRIO2, marco: 0x55595e, grosor: 0.06, saliente: 0.04, nx: 2, ny: 1 });
  for (const s of [-0.12, 0.09]) {
    const c = (d0 + d1) / 2 + s;
    caja(c, c + 0.03, 0.95, 1.55, -0.15, -0.06, 'metal', 0xc4c6c8);
  }

  // ---- sign fascia ----
  const ZF = 0.68, ZL = ZF - 0.02;
  caja(0, W, Y1, 7.12, ZF, 1.6, 'liso', BEIGE);
  caja(0, W, 7.12, 7.2, ZF - 0.03, 1.65, 'metal', 0x8d8881);
  // fine panel joints
  for (let i = 1; i < 5; i++) {
    pano('frente', W * i / 5 - 0.01, W * i / 5 + 0.01, Y1, 7.12, ZF - 0.008, 'liso', 0xaea598);
  }
  // red strip under the right half
  caja(5.1, 9.45, Y1, 5.7, ZF - 0.05, ZF, 'liso', ROJO);

  // JMC emblem: stacked chevrons over a base bar
  const q = (a, b, c, d) => cuad(
    [a[0], a[1], ZL], [b[0], b[1], ZL], [c[0], c[1], ZL], [d[0], d[1], ZL], 'liso', ROJO);
  const cx = 1.0;
  for (const s of [-1, 1]) {
    q([cx + s * 0.36, 6.72], [cx + s * 0.36, 6.42], [cx, 6.12], [cx, 6.4]);
    q([cx + s * 0.36, 6.32], [cx + s * 0.36, 6.1], [cx, 5.86], [cx, 6.04]);
    q([cx + s * 0.2, 6.78], [cx + s * 0.06, 6.78], [cx + s * 0.02, 6.5], [cx + s * 0.2, 6.62]);
  }
  q([cx - 0.36, 5.8], [cx + 0.36, 5.8], [cx + 0.36, 5.7], [cx - 0.36, 5.7]);

  aviso('frente', 1.5, 3.95, 5.72, 6.78, ZL, 'JMC', { fondo: BEIGE, tinta: ROJO });
  aviso('frente', 6.05, 9.6, 5.98, 6.72, ZL, 'DEMCAUTOS', { fondo: BEIGE, tinta: 0x8f8a84 });

  // ---- shed roof, falling toward the back behind the fascia ----
  const zA = 1.6, yA = 6.95, yB = 6.3;
  const yr = z => yA + (yB - yA) * (z - zA) / (D - zA);
  inclinado(0, W, yA, zA, yB, D, 'metal', 0x9a9d9f);
  for (const x of [0, W]) {
    cuad([x, 6.2, zA], [x, 6.2, D], [x, yB, D], [x, yA, zA], 'concreto', MURO);
  }
  pano('fondo', 0, W, 6.2, yB, D, 'concreto', MURO);
  // roof ribs
  for (let i = 0; i <= 10; i++) {
    const a = Math.min(i * W / 10, W - 0.05);
    inclinado(a, a + 0.05, yA + 0.03, zA, yB + 0.03, D, 'metal', 0x7f8385);
  }
  // translucent roof sheets
  for (let i = 0; i < 3; i++) {
    const z0 = 5 + i * 6, z1 = z0 + 3;
    for (const x of [2.15, 7.15]) {
      inclinado(x, x + 0.8, yr(z0) + 0.02, z0, yr(z1) + 0.02, z1, 'vidrio', 0xb9c6c9);
    }
  }

  // ---- side party walls: blank, with structural bands ----
  for (const [cara, p] of [['izq', -0.0], ['der', W]]) {
    const o = cara === 'izq' ? 0.0 : W;
    const e = cara === 'izq' ? -0.005 : 0.005;
    for (let i = 0; i <= 4; i++) {
      const z = 1.1 + i * 5.65;
      pano(cara, z, Math.min(z + 0.3, D), 0, 6.2, p + e * 0.9, 'concreto', 0x918d86);
    }
    pano(cara, 1.0, D, 2.95, 3.2, o + e, 'concreto', 0x918d86);
  }

  // ---- back: service door and high windows ----
  rejilla(0.5, W - 0.5, 3.7, 5.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.06,
      { vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1 });
    pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, D, 'vidrio', VIDRIO);
  }, { margenX: 0.2, margenY: 0 });
  pano('fondo', 1.0, 4.6, 0, 2.9, D, 'metal', 0x74787b);
  pano('fondo', 7.4, 8.4, 0, 2.2, D, 'metal', OSCURO);
}
