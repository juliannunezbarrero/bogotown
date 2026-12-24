export const medidas = { ancho: 13.1, fondo: 18.0, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.1, D = 18.0;
  const ZG = 1.2;            // recessed glazing plane
  const Y0 = 5.0, Y1 = 7.0;  // fascia
  const XS = 3.2;            // grey / brown split
  const BROWN = 0x40363a, GREY = 0x3b4043, DARK = 0x242527;
  const ALU = 0x9b9d9c, GLASS = 0x56625f, WALL = 0xa39e94, WHITE = 0xe6e4e0;

  // ---- main volume ----
  caja(0, W, 0, 6.2, ZG, D, 'concreto', WALL);

  // ---- forecourt slab under the overhang ----
  caja(0, W, 0, 0.06, 0, ZG, 'concreto', 0x8d8a84);

  // ---- overhang and sign fascia ----
  caja(0, W, Y0 + 0.1, 6.2, 0.3, ZG, 'liso', DARK);
  caja(0, XS, Y0, Y1, 0, 0.3, 'liso', GREY);
  caja(XS, W, Y0, Y1, 0, 0.3, 'liso', BROWN);
  caja(0, W, Y1, Y1 + 0.05, 0, 0.34, 'metal', 0x57504f);
  caja(0, W, Y0 - 0.06, Y0, 0, 0.3, 'metal', 0x1d1d1f);

  // panel joints
  pano('frente', XS - 0.025, XS + 0.025, Y0, Y1, -0.006, 'liso', 0x1f2022);
  pano('frente', 1.58, 1.61, Y0, Y1, -0.006, 'liso', 0x2a2e30);
  for (const x of [5.7, 8.2, 10.7]) {
    pano('frente', x, x + 0.015, Y0, Y1, -0.005, 'liso', 0x382f32);
  }

  // soffit light fittings
  for (let i = 0; i < 5; i++) {
    const x = 1.2 + i * 2.6;
    caja(x, x + 0.7, Y0 + 0.04, Y0 + 0.1, 0.65, 0.8, 'liso', 0xe9dfc0);
  }

  // ---- Peugeot shield ----
  const sx = 6.35, sy = 6.05, sz = -0.012;
  const pts = [[-0.36, 0.36], [0, 0.46], [0.36, 0.36], [0.33, -0.08], [0.2, -0.32], [0, -0.48], [-0.2, -0.32], [-0.33, -0.08]];
  const k = 0.87;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    cuad([sx + a[0], sy + a[1], sz], [sx + b[0], sy + b[1], sz],
         [sx + b[0] * k, sy + b[1] * k, sz], [sx + a[0] * k, sy + a[1] * k, sz], 'liso', WHITE);
  }
  // stylised lion head
  const lion = [
    [[-0.22, 0.24], [0.04, 0.33], [0.08, 0.27], [-0.2, 0.17]],
    [[0.04, 0.33], [0.24, 0.14], [0.17, 0.11], [0.03, 0.25]],
    [[-0.24, 0.11], [0.0, 0.18], [0.02, 0.12], [-0.23, 0.04]],
    [[0.24, 0.1], [0.23, -0.02], [0.06, 0.02], [0.08, 0.09]],
    [[-0.24, -0.02], [-0.02, 0.06], [0.0, -0.01], [-0.21, -0.11]],
    [[0.2, -0.07], [0.12, -0.18], [0.02, -0.12], [0.05, -0.05]],
    [[-0.18, -0.16], [-0.03, -0.06], [0.0, -0.14], [-0.12, -0.26]],
    [[-0.07, -0.29], [0.02, -0.19], [0.08, -0.25], [0.0, -0.37]]
  ];
  for (const q of lion) {
    cuad(...q.map(v => [sx + v[0], sy + v[1], sz]), 'liso', WHITE);
  }

  // ---- brand lettering ----
  aviso('frente', 7.1, 10.3, 5.78, 6.32, -0.012, 'PEUGEOT', {fondo: BROWN, tinta: WHITE});
  aviso('frente', 11.65, 12.85, 5.62, 6.46, -0.012, 'FIAT', {fondo: BROWN, tinta: WHITE});

  // ---- showroom glazing ----
  pano('frente', 0, W, 0, Y0 + 0.1, ZG - 0.01, 'liso', DARK);
  const m = [0.12, 1.1, 3.7, 6.3, 8.9, 11.5, 12.98];
  for (let i = 0; i < m.length - 1; i++) {
    const a = m[i], b = m[i + 1];
    ventana('frente', a, b, 3.12, 4.8, ZG - 0.02, {vidrio: GLASS, marco: ALU, grosor: 0.05, saliente: 0.05});
    const door = i === 4;
    ventana('frente', a, b, door ? 0.08 : 0.25, 3.0, ZG - 0.02,
      {vidrio: 0x46504e, marco: ALU, grosor: 0.05, saliente: 0.05, nx: (i === 0 || i === 5) ? 1 : 2});
  }
  // structural mullions and transom
  for (let i = 1; i < m.length - 1; i++) {
    caja(m[i] - 0.06, m[i] + 0.06, 0.06, Y0 + 0.1, ZG - 0.14, ZG, 'metal', ALU);
  }
  caja(0.1, W - 0.1, 3.0, 3.12, ZG - 0.12, ZG, 'metal', ALU);
  caja(0.1, W - 0.1, 0.06, 0.25, ZG - 0.09, ZG, 'concreto', 0x55565a);
  // door handles
  caja(10.08, 10.12, 0.9, 1.5, ZG - 0.14, ZG, 'metal', 0xc9cbcb);
  caja(10.28, 10.32, 0.9, 1.5, ZG - 0.14, ZG, 'metal', 0xc9cbcb);
  // end piers
  caja(0, 0.12, 0, Y0 + 0.1, 0.3, ZG, 'liso', DARK);
  caja(W - 0.12, W, 0, Y0 + 0.1, 0.3, ZG, 'liso', DARK);

  // ---- black security gate on the left bay ----
  const BLK = 0x17181a, gz = 0.12, gTop = 2.75;
  for (const x of [0.1, 1.68, 3.2]) {
    caja(x - 0.05, x + 0.05, 0, gTop + 0.1, gz - 0.05, gz + 0.05, 'metal', BLK);
  }
  for (const y of [0.12, 0.95, 1.8, gTop - 0.06]) {
    caja(0.1, 3.2, y, y + 0.06, gz - 0.025, gz + 0.025, 'metal', BLK);
  }
  for (let i = 1; i < 26; i++) {
    const x = 0.1 + i * 3.1 / 26;
    caja(x - 0.015, x + 0.015, 0.06, gTop, gz - 0.015, gz + 0.015, 'metal', BLK);
  }
  // razor wire on top of the gate
  const n = 20, dx = 3.1 / n;
  for (let i = 0; i < n; i++) {
    const x = 0.1 + i * dx, t = 0.014;
    cuad([x, gTop - 0.02, gz], [x + t, gTop - 0.02, gz], [x + dx + t, gTop + 0.35, gz], [x + dx, gTop + 0.35, gz], 'metal', 0x8b8d8d);
    cuad([x + dx, gTop - 0.02, gz], [x + dx + t, gTop - 0.02, gz], [x + t, gTop + 0.35, gz], [x, gTop + 0.35, gz], 'metal', 0x8b8d8d);
  }
  // tall thin mast rising past the fascia joint
  caja(XS - 0.025, XS + 0.025, 0, 7.9, -0.06, -0.01, 'metal', BLK);
  caja(XS - 0.05, XS + 0.05, 2.5, 2.6, -0.06, gz, 'metal', BLK);
  caja(XS - 0.05, XS + 0.05, 5.3, 5.38, -0.07, 0.02, 'metal', BLK);

  // ---- parapets ----
  caja(0, 0.18, 6.2, 6.9, 0.3, D, 'concreto', WALL);
  caja(W - 0.18, W, 6.2, 6.9, 0.3, D, 'concreto', WALL);
  caja(0.18, W - 0.18, 6.2, 6.5, D - 0.18, D, 'concreto', WALL);

  // ---- low-pitched metal roof ----
  const RF = 0x8f9494, ridge = 9.2, yr = 6.78, ye = 6.24;
  techo(0, W, 0.3, D, 6.205, 'concreto', 0x77756f);
  inclinado(0.18, W - 0.18, ye, 0.3, yr, ridge, 'metal', RF);
  inclinado(0.18, W - 0.18, yr, ridge, ye, D - 0.18, 'metal', RF);
  caja(0.18, W - 0.18, yr - 0.06, yr + 0.04, ridge - 0.15, ridge + 0.15, 'metal', 0x7c8181);
  const rib = (x, w, c, h) => {
    inclinado(x, x + w, ye + h, 0.3, yr + h, ridge, 'metal', c);
    inclinado(x, x + w, yr + h, ridge, ye + h, D - 0.18, 'metal', c);
  };
  for (let i = 1; i < 16; i++) rib(0.18 + i * 0.796, 0.06, 0x747979, 0.015);
  // translucent roof sheets
  for (const x of [2.7, 6.0, 9.3]) {
    inclinado(x, x + 0.6, ye + 0.3 * 0.54 + 0.02, 0.3 + 0.3 * 8.9, ye + 0.8 * 0.54 + 0.02, 0.3 + 0.8 * 8.9, 'liso', 0xc5cdca);
  }

  // ---- party walls: concrete frame lines ----
  for (const s of [0, 1]) {
    const cara = s ? 'der' : 'izq', p = s ? W : 0;
    pano(cara, ZG, D, 3.0, 3.25, p, 'concreto', 0x8b877e);
    for (let i = 0; i < 5; i++) {
      const z = ZG + i * (D - ZG - 0.3) / 4;
      pano(cara, z, z + 0.3, 0, 6.2, p, 'concreto', 0x8b877e);
    }
  }

  // ---- back facade ----
  rejilla(0.8, W - 0.8, 3.7, 5.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: GLASS, marco: 0x6f7272, saliente: 0.06, nx: 3});
    pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, D, 'vidrio', GLASS);
  }, {margenX: 0.35, margenY: 0});
  pano('fondo', 1.2, 4.4, 0, 2.9, D, 'metal', 0x676b6d);
  for (let i = 1; i < 9; i++) {
    pano('fondo', 1.2, 4.4, i * 0.32, i * 0.32 + 0.03, D, 'metal', 0x4d5153);
  }
  pano('fondo', 6.2, 7.2, 0, 2.2, D, 'metal', 0x3a3d40);
}
