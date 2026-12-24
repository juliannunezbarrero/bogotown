export const medidas = { ancho: 19, fondo: 23.6, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xd6d9df, BL2 = 0xc6cad1, JUN = 0x8b9097, NEG = 0x25262a, GRA = 0x34343a;
  const VID = 0x1c2228, MAR = 0x4a3d31, GRIS = 0x8d8d8b, MURO = 0xb9b7b1, MAD = 0xa87f5f;
  const W = 19, D = 23.6, XP = 11.4, XC = 10.7, ZP = -0.9;

  // ---------- main masses ----------
  caja(0, W, 0, 3.6, 1.6, D, 'concreto', MURO);
  caja(0, 7.6, 0, 3.6, 0, 1.6, 'liso', GRA);
  caja(10.7, W, 0, 3.6, 0, 1.6, 'liso', GRA);
  caja(0, W, 3.6, 7.8, 0, D, 'liso', 0xc9cbce);
  // entrance platform / plinth
  caja(0, W, 0, 0.22, -0.45, 0, 'concreto', GRIS);
  caja(7.6, 10.7, 0, 0.22, 0, 1.6, 'concreto', GRIS);

  // ---------- projecting left volume ----------
  // lower white panel with its broken underside
  const yb = [[0, 3.2], [8, 3.62], [XC, 3.42]];
  const S = 5.15, T = 7.2, H = 8.4;
  for (let i = 0; i < 2; i++) {
    const a = yb[i], b = yb[i + 1];
    cuad([a[0], a[1], ZP], [b[0], b[1], ZP], [b[0], S, ZP], [a[0], S, ZP], 'liso', BL);
    cuad([a[0], a[1], ZP], [b[0], b[1], ZP], [b[0], b[1], 0], [a[0], a[1], 0], 'liso', 0x77797d);
  }
  cuad([XC, 3.42, ZP], [XP, 3.42, 0], [XP, S, 0], [XC, S, ZP], 'liso', BL2);
  cuad([XC, 3.42, ZP], [XP, 3.42, 0], [XC, 3.42, 0], [XC, 3.42, 0], 'liso', 0x77797d);
  cuad([0, S, ZP], [XC, S, ZP], [XC, S, 0], [0, S, 0], 'liso', BL2);
  cuad([XC, S, ZP], [XP, S, 0], [XC, S, 0], [XC, S, 0], 'liso', BL2);
  // white pier at the left end
  caja(0, 0.5, 3.2, H, ZP, 0, 'liso', BL);
  // top fascia
  cuad([0, T, ZP], [XC, T, ZP], [XC, H, ZP], [0, H, ZP], 'liso', BL);
  cuad([XC, T, ZP], [XP, T, 0], [XP, H, 0], [XC, H, ZP], 'liso', BL2);
  cuad([0, T, ZP], [XC, T, ZP], [XC, T, 0], [0, T, 0], 'liso', 0x85878b);
  cuad([XC, T, ZP], [XP, T, 0], [XC, T, 0], [XC, T, 0], 'liso', 0x85878b);
  cuad([0, H, ZP], [XC, H, ZP], [XC, H, 0], [0, H, 0], 'liso', BL2);
  cuad([XC, H, ZP], [XP, H, 0], [XC, H, 0], [XC, H, 0], 'liso', BL2);
  caja(0, XP, T, H, 0, 0.2, 'liso', BL2);
  // panel joints
  for (const x of [2.3, 4.6, 6.9, 9.2]) {
    pano('frente', x, x + 0.025, T, H, ZP - 0.008, 'liso', JUN);
  }
  for (const x of [1.0, 3.2, 5.4, 6.7, 8.0, 9.4]) {
    const y = x < 8 ? 3.2 + x * 0.42 / 8 : 3.62 - (x - 8) * 0.2 / 2.7;
    pano('frente', x, x + 0.025, y + 0.01, S, ZP - 0.008, 'liso', JUN);
  }

  // recessed ribbon window
  const ZW = -0.55;
  caja(0.5, 10.5, S, T, ZW, 0, 'liso', NEG);
  const vd = { vidrio: VID, marco: MAR, grosor: 0.06 };
  ventana('frente', 0.55, 1.1, S, T, ZW, vd);
  ventana('frente', 1.1, 4.05, S, T, ZW, vd);
  ventana('frente', 4.05, 4.65, S, T, ZW, vd);
  ventana('frente', 4.65, 8.7, S, T, ZW, vd);
  ventana('frente', 8.7, 10.5, S, T, ZW, vd);
  pano('frente', 8.75, 9.4, 6.9, 7.1, ZW - 0.07, 'liso', 0x8a4b35);
  // chamfered corner window
  cuad([10.5, S, ZW], [10.95, S, 0], [10.95, T, 0], [10.5, T, ZW], 'vidrio', VID);
  caja(10.44, 10.54, S, T, ZW - 0.05, ZW + 0.05, 'metal', MAR);
  caja(10.88, 10.98, S, T, -0.1, 0, 'metal', MAR);
  // casements standing ajar
  for (const x of [0.62, 4.12]) {
    cuad([x, S + 0.08, ZW - 0.05], [x + 0.2, S + 0.08, -0.93], [x + 0.2, T - 0.08, -0.93], [x, T - 0.08, ZW - 0.05], 'vidrio', 0x2a2a28);
    caja(x + 0.17, x + 0.23, S, T, -0.96, -0.9, 'metal', MAR);
    cuad([x, S, ZW], [x + 0.2, S, -0.93], [x + 0.2, S + 0.1, -0.93], [x, S + 0.1, ZW], 'metal', MAR);
    cuad([x, T - 0.1, ZW], [x + 0.2, T - 0.1, -0.93], [x + 0.2, T, -0.93], [x, T, ZW], 'metal', MAR);
  }

  // ---------- FrutSec sign ----------
  const VE = 0x24482b;
  caja(1.2, 6.4, 4.0, 5.32, -0.98, ZP, 'liso', VE);
  aviso('frente', 1.75, 4.55, 5.03, 5.29, -0.99, 'Frutos secos & semillas', { fondo: VE, tinta: 0xe9e58a });
  aviso('frente', 1.28, 4.85, 4.25, 5.02, -0.99, 'FrutSec', { fondo: VE, tinta: 0xc99a3c });
  aviso('frente', 2.2, 3.9, 4.04, 4.22, -0.99, 'Nutrición que da Vida', { fondo: VE, tinta: 0xf0f0e4 });
  aviso('frente', 4.65, 6.35, 4.04, 4.22, -0.99, 'Domicilios: 300 3963880', { fondo: VE, tinta: 0xe9e58a });
  const disco = (cx, cy, r, z, c) => {
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2, p = q => [cx + r * Math.cos(q), cy + r * Math.sin(q), z];
      cuad([cx, cy, z], p(a), p(a + Math.PI / 4), p(a + Math.PI / 2), 'liso', c);
    }
  };
  cuad([5.75, 4.9, -0.988], [6.3, 4.95, -0.988], [6.25, 5.26, -0.988], [5.9, 5.2, -0.988], 'liso', 0x6fa044);
  disco(5.3, 4.65, 0.27, -0.99, 0xdcd9ae);
  disco(5.88, 4.62, 0.27, -0.991, 0xd2cf9f);
  disco(5.45, 4.95, 0.24, -0.992, 0xe9e6c4);
  disco(5.78, 4.93, 0.24, -0.993, 0xe2dfb8);
  disco(5.6, 4.7, 0.27, -0.994, 0xf0edcf);

  // ---------- right part, upper floor (set back) ----------
  caja(XP, W, 7.05, 8.15, -0.12, 0.2, 'liso', BL);
  for (const x of [14.6, 17.7]) pano('frente', x, x + 0.025, 7.05, 8.15, -0.128, 'liso', JUN);
  caja(XP, 14.85, 3.6, 5.3, -0.12, 0, 'liso', BL);
  pano('frente', 13.1, 13.125, 3.6, 5.3, -0.128, 'liso', JUN);
  // brown ribbed cladding
  caja(14.85, W, 3.6, 5.3, -0.09, 0, 'liso', 0x8c674b);
  for (let i = 0; i < 32; i++) {
    const x = 14.86 + i * 0.129;
    caja(x, x + 0.075, 3.6, 5.3, -0.13, -0.09, 'liso', MAD);
  }
  const vc = { vidrio: 0x59636a, marco: 0x51463a, grosor: 0.06 };
  for (const [a, b, c] of [[11.45, 11.95, 14.55], [14.95, 15.4, 18.65]]) {
    ventana('frente', a, b, 5.3, 5.62, 0, vc);
    ventana('frente', a, b, 5.62, 7.05, 0, vc);
    ventana('frente', b, c, 5.3, 7.05, 0, vc);
  }
  caja(14.58, 14.92, 5.3, 7.05, -0.05, 0, 'liso', BL);
  caja(18.68, W, 5.3, 7.05, -0.05, 0, 'liso', BL);
  aviso('frente', 13.5, 14.4, 5.98, 6.55, -0.075, 'ARRIENDO 313 3941757', { fondo: 0xeeeeee, tinta: 0xa83232 });

  // ---------- ground floor: FrutSec shop ----------
  const barras = (a, b, y0, y1, z, paso, c) => {
    const n = Math.round((b - a) / paso);
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a - 0.025) * i / n;
      pano('frente', x, x + 0.025, y0, y1, z, 'metal', c);
    }
    for (let j = 0; j <= 4; j++) {
      const y = y0 + (y1 - y0 - 0.03) * j / 4;
      pano('frente', a, b, y, y + 0.03, z - 0.004, 'metal', c);
    }
  };
  const vt = { vidrio: 0x2b3437, marco: 0x55575a };
  ventana('frente', 0.35, 2.2, 0.25, 3.0, 0, vt);
  barras(0.4, 2.15, 0.28, 2.97, -0.08, 0.17, 0x18191b);
  // products and stickers on the display window
  aviso('frente', 0.65, 1.1, 2.5, 2.8, -0.07, 'Maní', { fondo: 0x2f6fae, tinta: 0xffffff });
  aviso('frente', 1.5, 1.95, 2.5, 2.8, -0.07, 'Nuez', { fondo: 0xc9a23a, tinta: 0x3a2a10 });
  disco(1.2, 1.85, 0.22, -0.07, 0xdfcfae);
  disco(1.45, 1.75, 0.2, -0.071, 0xd2bd96);
  aviso('frente', 0.95, 1.45, 1.05, 1.35, -0.07, 'Semillas', { fondo: 0x2f6fae, tinta: 0xffffff });
  // open doorway
  ventana('frente', 2.3, 4.7, 0.22, 3.0, 0, { vidrio: 0x141414, marco: 0x6d6f72 });
  aviso('frente', 2.9, 4.1, 2.5, 2.85, -0.03, 'FrutSec', { fondo: 0x1b1a17, tinta: 0x8f6e30 });
  ventana('frente', 4.8, 6.5, 0.25, 3.0, 0, { vidrio: 0x6b7678, marco: 0x85888a });
  barras(4.85, 6.45, 0.28, 2.97, -0.08, 0.16, 0x2a2b2d);
  aviso('frente', 4.92, 5.45, 1.6, 2.4, -0.09, 'FrutSec', { fondo: 0x9dbb55, tinta: 0x24482b });
  aviso('frente', 3.35, 3.65, 3.05, 3.2, -0.02, '20', { fondo: GRA, tinta: 0xd0d0d0 });
  // granite pilaster joints
  for (const y of [1.1, 2.1]) {
    pano('frente', 6.55, 7.6, y, y + 0.015, -0.01, 'liso', 0x55555b);
    pano('frente', 10.7, 11.3, y, y + 0.015, -0.01, 'liso', 0x55555b);
  }

  // ---------- recessed stair entrance ----------
  pano('frente', 7.6, 10.7, 0.22, 3.6, 1.59, 'liso', 0x2b2b30);
  pano('frente', 8.0, 10.4, 0.22, 3.05, 1.57, 'liso', 0x0e0e10);
  // steps glimpsed behind the gate
  for (let i = 0; i < 8; i++) {
    const y = 0.4 + i * 0.27;
    pano('frente', 8.7, 9.9, y, y + 0.07, 1.56, 'liso', 0x5d5b58);
  }
  cuad([9.9, 0.95, 1.55], [10.25, 1.9, 1.55], [10.25, 2.02, 1.55], [9.9, 1.07, 1.55], 'liso', 0x8a5c34);
  barras(8.0, 10.4, 0.22, 3.05, 1.53, 0.15, 0x17181a);
  caja(7.94, 8.02, 0.22, 3.1, 1.5, 1.6, 'metal', 0x3c3d40);
  caja(10.38, 10.46, 0.22, 3.1, 1.5, 1.6, 'metal', 0x3c3d40);
  caja(7.94, 10.46, 3.05, 3.13, 1.5, 1.6, 'metal', 0x3c3d40);
  aviso('frente', 9.0, 9.5, 3.17, 3.33, 1.57, '116-22', { fondo: 0x2b2b30, tinta: 0xd8d8d8 });

  // ---------- ground floor: shop to let ----------
  const BF = 0xdfe1e3;
  caja(11.4, 14.35, 0.22, 3.3, -0.04, 0, 'liso', BF);
  const vb = { vidrio: 0x566166, marco: BF, grosor: 0.08 };
  ventana('frente', 11.5, 12.55, 0.25, 2.8, -0.04, { vidrio: 0x7a858a, marco: BF, grosor: 0.09, ny: 4 });
  ventana('frente', 12.55, 13.5, 0.25, 2.8, -0.04, vb);
  ventana('frente', 13.5, 14.3, 0.25, 2.8, -0.04, vb);
  ventana('frente', 11.5, 14.3, 2.85, 3.25, -0.04, { vidrio: 0x566166, marco: BF, nx: 3 });
  aviso('frente', 12.62, 13.45, 1.95, 2.55, -0.11, 'ARRIENDO 315 822 7121', { fondo: 0xf0f0f0, tinta: 0xb03030 });
  aviso('frente', 13.6, 14.2, 2.15, 2.55, -0.11, '313 3941757', { fondo: 0xf0f0f0, tinta: 0x333333 });
  aviso('frente', 14.45, 14.75, 2.8, 3.02, -0.02, '5A', { fondo: 0xd9c04a, tinta: 0x222222 });

  // ---------- ground floor: roller shutter ----------
  caja(14.85, 15.0, 0, 3.35, -0.06, 0, 'liso', 0xb8bcc2);
  caja(18.8, W, 0, 3.35, -0.06, 0, 'liso', 0xb8bcc2);
  pano('frente', 15.0, 18.8, 0.22, 3.3, -0.015, 'metal', 0xb3b8c0);
  for (let i = 0; i < 30; i++) {
    const y = 0.3 + i * 0.1;
    pano('frente', 15.0, 18.8, y, y + 0.022, -0.022, 'metal', 0x868c95);
  }
  caja(15.0, 18.8, 0.22, 0.31, -0.05, 0, 'metal', 0x7f858d);
  aviso('frente', 16.8, 17.25, 3.35, 3.52, -0.03, '116-18', { fondo: 0xe6e2dc, tinta: 0xa03a30 });
  // sloped access ramp in front of the shutter
  inclinado(15.0, 18.8, 0.02, -1.35, 0.23, -0.44, 'concreto', 0xb5b6b8);

  // ---------- roof ----------
  techo(0.15, W - 0.15, 0.2, D - 0.15, 7.82, 'concreto', 0x8f8e8a);
  caja(0, 0.15, 7.8, 8.15, 0.2, D, 'liso', BL2);
  caja(W - 0.15, W, 7.8, 8.15, 0.2, D, 'liso', BL2);
  caja(0.15, W - 0.15, 7.8, 8.15, D - 0.15, D, 'liso', BL2);
  caja(XP - 0.15, XP, 7.8, 8.05, 0.2, D - 0.15, 'concreto', 0xa3a29d);
  // low skylights, out of sight from the street
  for (const x of [4.2, 13.8]) {
    caja(x, x + 2.4, 7.8, 8.1, 12, 15, 'concreto', 0xa3a29d);
    inclinado(x, x + 2.4, 8.1, 12, 8.5, 13.5, 'vidrio', 0x6d7f88);
    inclinado(x, x + 2.4, 8.1, 15, 8.5, 13.5, 'vidrio', 0x6d7f88);
    for (const e of [x, x + 2.4]) {
      cuad([e, 8.1, 12], [e, 8.1, 15], [e, 8.5, 13.5], [e, 8.5, 13.5], 'liso', 0xa3a29d);
    }
  }

  // ---------- back ----------
  rejilla(0.8, W - 0.8, 4.7, 6.7, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, { vidrio: 0x46535a, marco: 0x51463a, nx: 3 });
  }, { margenX: 0.5, margenY: 0.1 });
  for (const x of [2.2, 8.6, 15.0]) {
    pano('fondo', x, x + 1.1, 0, 2.3, D + 0 - 0.0, 'metal', 0x6c6f73);
    ventana('fondo', x + 1.5, x + 3.2, 1.2, 2.4, D, { vidrio: 0x46535a, marco: 0x51463a, nx: 2 });
  }
}
