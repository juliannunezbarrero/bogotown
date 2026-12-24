export const medidas = { ancho: 13.6, fondo: 22.1, alto: 8.0 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.6, D = 22.1, H = 8.0;
  const GRIS = 0x3b3b3f, OSC = 0x29292c, NEGRO = 0x18191b;
  const MURO = 0xa9a69e, VID = 0x2b363b, MARCO = 0x202224, BLANCO = 0xe9e9e6;
  const YB = 3.45, YF = 5.7, ZR = 1.1, ZI = 4.2;   // banner base, fascia base, recess, showroom depth
  const xa = 0.75, xb = 8.0, xc = 8.6, xd = 12.9;  // bay limits

  // ---------- main massing ----------
  caja(0, xc, 0, 6.6, ZR, ZI, 'liso', GRIS);
  caja(xc, xd, YB, 6.6, ZR, ZI, 'liso', GRIS);
  caja(xd, W, 0, 6.6, ZR, ZI, 'liso', GRIS);
  caja(0, W, 0, 6.6, ZI, D, 'concreto', MURO);

  // ---------- dark portal frame ----------
  caja(0, xa, 0, YF, 0, ZR, 'liso', GRIS);
  caja(xb, xc, 0, YF, 0, ZR, 'liso', GRIS);
  caja(xd, W, 0, YF, 0, ZR, 'liso', GRIS);
  caja(0, W, YF, H, 0, ZR, 'liso', GRIS);
  caja(0, W, H - 0.07, H, -0.04, 0.02, 'metal', 0x4b4b4f);
  // fine panel joints on the fascia
  for (const x of [3.4, 6.8, 10.2]) pano('frente', x - 0.01, x + 0.01, YF, H - 0.07, -0.008, 'liso', 0x323236);

  // ---------- parapets and roof ----------
  caja(0, 0.2, 6.6, 7.6, ZR, D, 'concreto', MURO);
  caja(W - 0.2, W, 6.6, 7.6, ZR, D, 'concreto', MURO);
  caja(0.2, W - 0.2, 6.6, 7.0, D - 0.2, D, 'concreto', MURO);
  const zm = 11.5;
  inclinado(0.2, W - 0.2, 6.65, ZR, 7.45, zm, 'metal', 0x8f9496);
  inclinado(0.2, W - 0.2, 7.45, zm, 6.65, D - 0.2, 'metal', 0x8f9496);
  caja(0.2, W - 0.2, 7.38, 7.52, zm - 0.18, zm + 0.18, 'metal', 0x7b8082);
  // translucent roof sheets
  for (const x of [2.6, 6.3, 10.0]) {
    inclinado(x, x + 0.9, 6.65 + 0.8 * (3 - ZR) / (zm - ZR) + 0.03, 3, 6.65 + 0.8 * (10 - ZR) / (zm - ZR) + 0.03, 10, 'liso', 0xc3cccb);
    inclinado(x, x + 0.9, 7.45 - 0.8 * (13 - zm) / (D - 0.2 - zm) + 0.03, 13, 7.45 - 0.8 * (20 - zm) / (D - 0.2 - zm) + 0.03, 20, 'liso', 0xc3cccb);
  }

  // ---------- main sign: brushed German flag and lettering ----------
  const q = (pts, z, col) => cuad(
    [pts[0][0], pts[0][1], z], [pts[1][0], pts[1][1], z],
    [pts[2][0], pts[2][1], z], [pts[3][0], pts[3][1], z], 'liso', col);
  q([[2.38, 6.72], [3.88, 7.02], [3.8, 7.58], [2.46, 7.3]], -0.02, BLANCO);
  q([[2.3, 6.46], [4.08, 6.76], [4.0, 7.1], [2.4, 6.84]], -0.02, BLANCO);
  q([[2.52, 6.14], [3.94, 6.4], [4.04, 6.84], [2.42, 6.56]], -0.02, BLANCO);
  q([[2.46, 6.93], [3.84, 7.19], [3.76, 7.52], [2.52, 7.25]], -0.035, 0x151515);
  q([[2.38, 6.56], [4.02, 6.86], [3.92, 7.2], [2.46, 6.93]], -0.035, 0xc8282c);
  q([[2.58, 6.2], [3.9, 6.45], [3.98, 6.86], [2.48, 6.58]], -0.035, 0xe9b04a);
  aviso('frente', 4.3, 11.5, 6.4, 7.4, -0.03, 'GERMANY STORE', {fondo: GRIS, tinta: 0xf4f4f2});

  // ---------- advertising banners in the recess ----------
  const ZB = 0.4;
  caja(xa, xb, YB, YF, ZB, ZR, 'liso', NEGRO);
  caja(xc, xd, YB, YF, ZB, ZR, 'liso', NEGRO);
  const z1 = ZB - 0.012, z2 = ZB - 0.024, z3 = ZB - 0.036, z4 = ZB - 0.048;
  const r = (a, b, c, d, z, col) => pano('frente', a, b, c, d, z, 'liso', col);

  const auto = (x, y, w, col) => {
    const h = w * 0.42;
    r(x + w * 0.05, x + w * 0.95, y - 0.05, y + h * 0.3, z2, 0x111312);
    q([[x, y + h * 0.16], [x + w, y + h * 0.16], [x + w * 0.96, y + h * 0.62], [x + w * 0.04, y + h * 0.62]], z3, col);
    q([[x + w * 0.14, y + h * 0.6], [x + w * 0.88, y + h * 0.6], [x + w * 0.74, y + h], [x + w * 0.28, y + h]], z3, col);
    q([[x + w * 0.2, y + h * 0.62], [x + w * 0.82, y + h * 0.62], [x + w * 0.71, y + h * 0.92], [x + w * 0.31, y + h * 0.92]], z4, 0x20282b);
    r(x + w * 0.34, x + w * 0.66, y + h * 0.2, y + h * 0.42, z4, 0x141516);
    r(x + w * 0.07, x + w * 0.21, y + h * 0.42, y + h * 0.55, z4, 0xf0f0df);
    r(x + w * 0.79, x + w * 0.93, y + h * 0.42, y + h * 0.55, z4, 0xf0f0df);
  };

  // left banner: red compact car
  const m = 4.2;
  r(xa + 0.04, m, YB + 0.05, YF - 0.04, z1, 0x4a5450);
  r(xa + 0.04, m, YB + 0.05, YB + 0.72, z2, 0x34383a);
  q([[xa + 0.04, 4.6], [m, 4.35], [m, 5.1], [xa + 0.04, 5.45]], z2, 0x5f6b5d);
  auto(1.35, 3.8, 2.3, 0xb52a2b);

  // left banner: motorcycles on the road
  r(m, xb - 0.04, YB + 0.05, YF - 0.04, z1, 0x5f94c6);
  q([[m, 5.05], [xb - 0.04, 5.2], [xb - 0.04, 5.45], [m, 5.25]], z2, 0xc4d6e3);
  q([[m, 4.3], [xb - 0.04, 4.3], [xb - 0.04, 4.8], [m, 4.6]], z2, 0x8b7b55);
  r(m, xb - 0.04, YB + 0.05, 4.3, z2, 0x77736a);
  q([[m, 3.62], [xb - 0.04, 3.85], [xb - 0.04, 3.91], [m, 3.7]], z3, 0xd9d4c4);
  const moto = (x, y, s) => {
    const rueda = (cx) => {
      const k = 0.24 * s;
      q([[cx - k, y + k], [cx, y], [cx + k, y + k], [cx, y + 2 * k]], z3, 0x17181a);
      r(cx - k * 0.72, cx + k * 0.72, y + k * 0.28, y + k * 1.72, z3, 0x17181a);
    };
    rueda(x + 0.24 * s); rueda(x + 1.15 * s);
    q([[x + 0.25 * s, y + 0.25 * s], [x + 1.1 * s, y + 0.25 * s], [x + 0.98 * s, y + 0.68 * s], [x + 0.3 * s, y + 0.62 * s]], z4, 0x2b2d30);
    q([[x + 0.45 * s, y + 0.6 * s], [x + 0.78 * s, y + 0.6 * s], [x + 0.86 * s, y + 1.08 * s], [x + 0.58 * s, y + 1.08 * s]], z4, 0x23262b);
    r(x + 0.62 * s, x + 0.84 * s, y + 1.06 * s, y + 1.3 * s, z4, 0x101113);
  };
  moto(4.95, 3.78, 0.95);
  moto(6.2, 3.68, 1.1);

  // right banner: premium used cars
  r(xc + 0.04, xd - 0.04, YB + 0.05, YF - 0.04, z1, 0x26382f);
  q([[xc + 0.04, 4.95], [xd - 0.04, 4.8], [xd - 0.04, 5.35], [xc + 0.04, 5.5]], z2, 0x44594c);
  r(xc + 0.04, xd - 0.04, 4.15, 4.5, z2, 0x465049);
  auto(8.95, 4.35, 1.55, 0x2c6b50);
  auto(10.8, 4.35, 1.75, 0xa9cf35);
  aviso('frente', 9.2, 12.4, 3.6, 4.08, z3, 'USADOS PREMIUM', {fondo: 0x26382f, tinta: 0xf0f2ee});

  // ---------- left shopfront ----------
  caja(xa, xb, 0, 0.14, ZR - 0.12, ZR, 'concreto', 0x6d6c69);
  rejilla(xa, xb, 0.14, 2.6, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZR, {vidrio: VID, marco: MARCO, grosor: 0.06});
  });
  rejilla(xa, xb, 2.6, YB, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZR, {vidrio: VID, marco: MARCO, grosor: 0.05});
  });
  // glass door handles on the central panel
  caja(4.28, 4.33, 0.9, 1.6, ZR - 0.12, ZR, 'metal', 0xb9bcbe);
  caja(4.42, 4.47, 0.9, 1.6, ZR - 0.12, ZR, 'metal', 0xb9bcbe);

  // ---------- right bay: open showroom entrance ----------
  techo(xc, xd, 0.02, ZI, 0.03, 'concreto', 0x85837e);
  pano('frente', xc, xd, 0, YB, ZI - 0.015, 'liso', OSC);
  ventana('frente', xc + 0.35, xd - 0.35, 0.1, 2.75, ZI - 0.02, {vidrio: 0x20292d, marco: MARCO, nx: 3, ny: 1});
  // header and high glazing above the opening
  caja(xc, xd, 2.72, 2.84, ZR, ZR + 0.12, 'metal', MARCO);
  ventana('frente', xc, xd, 2.84, YB, ZR + 0.05, {vidrio: VID, marco: MARCO, nx: 4, grosor: 0.05});
  // fixed glazing at right
  caja(11.68, 11.78, 0, 2.72, ZR, ZR + 0.12, 'metal', MARCO);
  ventana('frente', 11.78, xd, 0.05, 2.72, ZR + 0.05, {vidrio: VID, marco: MARCO, nx: 1, ny: 3, grosor: 0.05});
  // pale door leaf folded open against the central pier
  caja(xc, xc + 0.09, 0, 2.72, ZR - 0.1, ZR + 0.12, 'metal', 0xc9cbca);
  caja(xc, xc + 0.05, 0.03, 2.6, ZR + 0.12, ZR + 1.3, 'vidrio', 0x4a5a60);

  // ---------- side party walls: structural bays ----------
  for (let i = 0; i <= 4; i++) {
    const z = ZI + 0.1 + i * 4.35;
    pano('izq', z, z + 0.3, 0, 7.6, -0.0, 'concreto', 0x99968e);
    pano('der', z, z + 0.3, 0, 7.6, W, 'concreto', 0x99968e);
  }

  // ---------- rear facade (inferred) ----------
  rejilla(0.6, W - 0.6, 4.3, 5.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: 0x4a5a60, marco: 0x55585a, nx: 3, saliente: 0.05});
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: 0x4a5a60, marco: 0x55585a, nx: 3, saliente: 0});
  }, {margenX: 0.35, margenY: 0.05});
  pano('fondo', 1.2, 4.4, 0, 3.2, D, 'metal', 0x74787a);
  pano('fondo', 10.8, 11.8, 0, 2.2, D, 'metal', 0x5b5f61);
}
