export const medidas = { ancho: 100.7, fondo: 48.6, alto: 49.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const XL = 0.6, XM = 58, XR = 100.1;      // left end, joint between blocks, right end
  const ZL = 7.6, ZR = 0.6, ZB = 48;        // left block front, right block front, back
  const Y0 = 4.6, NF = 6, HF = 3.93, YT = Y0 + NF * HF;
  const REDS = [0x5c2620, 0x4b1d1a, 0x6c3029, 0x54221e, 0x431917];
  const DARK = 0x2b1715, CONC = 0xa8a297, GLASS = 0x6f8796, FRAME = 0x34383b;

  // ---------- main volumes ----------
  caja(XL, XM, 0, Y0, ZL + 2, ZB, 'concreto', 0x7d766d);
  caja(XM, XR, 0, Y0, ZR + 2.5, ZB, 'concreto', 0x7d766d);
  caja(XL, XM, Y0, YT, ZL, ZB, 'liso', DARK);
  caja(XM, XR, Y0, YT, ZR, ZB, 'liso', DARK);
  // soffits of the overhanging upper floors
  cuad([XL, Y0, ZL], [XM, Y0, ZL], [XM, Y0, ZL + 2], [XL, Y0, ZL + 2], 'liso', 0xb9b4aa);
  cuad([XM, Y0, ZR], [XR, Y0, ZR], [XR, Y0, ZR + 2.5], [XM, Y0, ZR + 2.5], 'liso', 0xb9b4aa);

  // ---------- box / glass on any face ----------
  function bloque(cara, a0, a1, y0, y1, p, d, color) {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p, 'liso', color);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + d, 'liso', color);
    else if (cara === 'izq') caja(p - d, p, y0, y1, a0, a1, 'liso', color);
    else caja(p, p + d, y0, y1, a0, a1, 'liso', color);
  }
  function fuera(cara, p, d) {
    return (cara === 'frente' || cara === 'izq') ? p - d : p + d;
  }

  // ---------- weathered red vertical panels, staggered floor by floor ----------
  function piel(cara, a0, a1, p, paso, plano) {
    const n = Math.round((a1 - a0) / paso), w = (a1 - a0) / n;
    for (let f = 0; f < NF; f++) {
      const y = Y0 + f * HF;
      pano(cara, a0, a1, y + 0.7, y + 3.35, fuera(cara, p, 0.03), 'vidrio', 0x50616b);
      for (let i = 0; i < n; i++) {
        const h = (i * 7 + f * 11 + (i * i) % 13 + (i * f) % 5) % 17;
        const color = REDS[(h + i) % 5];
        const rendija = h === 3 || h === 9 || h === 14;
        const ancho = rendija ? w * 0.5 : w * 0.87;
        const s = a0 + i * w + ((h % 2) ? w * 0.03 : w * 0.1);
        const yb = y + 0.1;
        let yt = y + HF - 0.08;
        if (f === NF - 1) yt = (i % 2) ? YT + 1.15 : YT + 0.45;
        if (plano) {
          pano(cara, s, s + ancho, yb, Math.min(yt, YT), fuera(cara, p, 0.07), 'liso', color);
        } else {
          bloque(cara, s, s + ancho, yb, yt, p, 0.16 + (h % 4) * 0.08, color);
        }
      }
    }
  }
  piel('frente', XL, XM, ZL, 1.6, false);
  piel('frente', XM + 3.1, XR, ZR, 1.6, false);
  piel('izq', ZL, ZB, XL, 2.0, false);
  piel('der', ZR, ZB, XR, 2.0, false);
  piel('fondo', XL, XR, ZB, 1.8, true);

  // ---------- vertical glass corner between the two blocks ----------
  ventana('izq', ZR + 0.1, ZL - 0.1, Y0 + 0.1, YT + 0.3, XM, { vidrio: 0x8ba3af, marco: 0x586168, nx: 4, ny: 12, grosor: 0.12 });
  ventana('frente', XM + 0.05, XM + 2.6, Y0 + 0.1, YT + 0.3, ZR, { vidrio: 0x7d95a2, marco: 0x3b4247, nx: 2, ny: 12, grosor: 0.12 });
  caja(XM + 2.6, XM + 3.05, Y0, YT + 0.9, ZR - 0.4, ZR, 'metal', 0x2b2d30);
  caja(XM, XM + 3.05, YT, YT + 0.6, ZR, ZR + 0.3, 'metal', 0x4a5156);
  caja(XM, XM + 0.3, YT, YT + 0.6, ZR + 0.3, ZL + 0.3, 'metal', 0x4a5156);

  // ---------- roof of the red blocks ----------
  techo(XL + 0.3, XM, ZL + 0.3, ZB - 0.3, YT + 0.03, 'concreto', 0x8d8a84);
  techo(XM, XR - 0.3, ZR + 0.3, ZB - 0.3, YT + 0.03, 'concreto', 0x8d8a84);
  caja(XL, XM, YT, YT + 0.6, ZL, ZL + 0.3, 'liso', 0x4b1d1a);
  caja(XM + 3.05, XR, YT, YT + 0.6, ZR, ZR + 0.3, 'liso', 0x4b1d1a);
  caja(XL, XR, YT, YT + 0.6, ZB - 0.3, ZB, 'liso', 0x4b1d1a);
  caja(XL, XL + 0.3, YT, YT + 0.6, ZL + 0.3, ZB - 0.3, 'liso', 0x4b1d1a);
  caja(XR - 0.3, XR, YT, YT + 0.6, ZR + 0.3, ZB - 0.3, 'liso', 0x4b1d1a);
  caja(70, 82, YT, YT + 2.8, 24, 34, 'concreto', 0x9a958b);
  caja(86, 89, YT, YT + 1.6, 22, 26, 'metal', 0x8f9496);
  caja(86, 89, YT, YT + 1.6, 28, 32, 'metal', 0x8f9496);
  caja(86, 89, YT, YT + 1.6, 34, 38, 'metal', 0x8f9496);

  // ---------- set-back tower with horizontal window bands ----------
  const TX0 = 5, TX1 = 50, TZ0 = 17, TZ1 = 41, TF = 5, TH = 3.6;
  const TT = YT + TF * TH;
  caja(TX0, TX1, YT, TT, TZ0, TZ1, 'concreto', 0xb3a99b);
  for (let f = 0; f < TF; f++) {
    const y = YT + f * TH;
    const o = { vidrio: 0x7f929d, marco: 0x5b6063, nx: 10, ny: 1 };
    const l = { vidrio: 0x7f929d, marco: 0x5b6063, nx: 5, ny: 1 };
    ventana('frente', TX0 + 0.5, TX1 - 0.5, y + 1.0, y + 3.1, TZ0, o);
    ventana('fondo', TX0 + 0.5, TX1 - 0.5, y + 1.0, y + 3.1, TZ1, o);
    ventana('izq', TZ0 + 0.5, TZ1 - 0.5, y + 1.0, y + 3.1, TX0, l);
    ventana('der', TZ0 + 0.5, TZ1 - 0.5, y + 1.0, y + 3.1, TX1, l);
    caja(TX0 - 0.5, TX1 + 0.5, y + 3.2, y + 3.6, TZ0 - 0.5, TZ1 + 0.5, 'concreto', 0xc3b9aa);
  }
  caja(TX0, TX1, TT, TT + 0.7, TZ0, TZ0 + 0.25, 'concreto', 0xb3a99b);
  caja(TX0, TX1, TT, TT + 0.7, TZ1 - 0.25, TZ1, 'concreto', 0xb3a99b);
  caja(TX0, TX0 + 0.25, TT, TT + 0.7, TZ0 + 0.25, TZ1 - 0.25, 'concreto', 0xb3a99b);
  caja(TX1 - 0.25, TX1, TT, TT + 0.7, TZ0 + 0.25, TZ1 - 0.25, 'concreto', 0xb3a99b);
  techo(TX0 + 0.25, TX1 - 0.25, TZ0 + 0.25, TZ1 - 0.25, TT + 0.03, 'concreto', 0x8a8782);
  caja(20, 33, TT, TT + 2.9, 25, 34, 'concreto', 0xa1988b);

  // ---------- ground floor, left block ----------
  const zl = ZL + 2;
  rejilla(XL + 0.4, XM - 0.4, 0, Y0, 11, 1, (a0, a1, y0, y1, i) => {
    if (i === 3 || i === 7) {
      pano('frente', a0 + 0.2, a1 - 0.2, 0.05, 4.3, zl - 0.03, 'ladrillo', 0x7a3a2e);
    } else {
      ventana('frente', a0 + 0.2, a1 - 0.2, i === 10 ? 0.08 : 0.5, 4.1, zl, { vidrio: GLASS, marco: FRAME, nx: 3, ny: 2 });
    }
  });
  for (let i = 0; i <= 11; i++) {
    const x = XL + 0.1 + i * 5.1;
    caja(x, x + 0.5, 0, Y0, ZL + 0.15, ZL + 0.65, 'concreto', CONC);
  }
  caja(XL, XM, Y0 - 0.35, Y0 + 0.08, ZL - 0.45, ZL + 0.12, 'concreto', 0xc0bbb1);
  // sloping concrete stair flights seen under the overhang
  cuad([29, 0, ZL + 1.1], [30.3, 0, ZL + 1.1], [37.3, Y0, ZL + 1.1], [36, Y0, ZL + 1.1], 'concreto', 0xb9b4aa);
  cuad([29, 0, ZL + 1.1], [36, Y0, ZL + 1.1], [36, Y0, ZL + 2], [29, 0, ZL + 2], 'concreto', 0x9b958b);

  // ---------- ground floor, right block ----------
  const zr = ZR + 2.5;
  rejilla(XM + 0.4, XR - 0.4, 0, Y0, 8, 1, (a0, a1, y0, y1, i) => {
    if (i === 5) {
      pano('frente', a0 + 0.2, a1 - 0.2, 0.05, 4.3, zr - 0.03, 'concreto', 0x8f887d);
    } else {
      ventana('frente', a0 + 0.2, a1 - 0.2, i < 2 ? 0.08 : 0.5, 4.1, zr, { vidrio: GLASS, marco: FRAME, nx: i < 2 ? 4 : 3, ny: 2 });
    }
  });
  for (let i = 0; i <= 8; i++) {
    const x = XM + 0.1 + i * 5.17;
    caja(x, x + 0.55, 0, Y0, ZR + 0.15, ZR + 0.7, 'concreto', CONC);
  }
  caja(XM + 0.1, XR, Y0 - 0.35, Y0 + 0.08, ZR - 0.42, ZR + 0.12, 'concreto', 0xc0bbb1);
  ventana('izq', zr + 0.3, zl - 0.3, 0.08, 4.1, XM, { vidrio: GLASS, marco: FRAME, nx: 4, ny: 2 });
  // entrance canopy at the inner corner
  caja(XM - 9, XM, 3.45, 3.75, ZL - 1.8, zl, 'concreto', 0xd0cbc1);
  caja(XM - 8.8, XM - 8.5, 0, 3.45, ZL - 1.6, ZL - 1.3, 'metal', 0x6b7073);

  // ---------- ground floor, sides and back ----------
  for (let i = 0; i < 5; i++) {
    const z = 12 + i * 7;
    ventana('izq', z, z + 4, 1.0, 3.6, XL, { vidrio: GLASS, marco: FRAME, nx: 2, ny: 1 });
    ventana('der', z, z + 4, 1.0, 3.6, XR, { vidrio: GLASS, marco: FRAME, nx: 2, ny: 1 });
  }
  for (let i = 0; i < 9; i++) {
    const x = 5 + i * 10.5;
    if (i % 4 === 2) pano('fondo', x, x + 5, 0.05, 3.7, ZB + 0.03, 'metal', 0x777c7e);
    else ventana('fondo', x, x + 5, 1.0, 3.6, ZB, { vidrio: GLASS, marco: FRAME, nx: 2, ny: 1 });
  }

  // ---------- LOS COBOS sign on the projecting block ----------
  const zs = ZR - 0.62;
  caja(68.6, 85, 22.9, 26.2, zs, ZR, 'liso', 0x4b1d1a);
  aviso('frente', 68.8, 84.8, 24.1, 26.1, zs - 0.02, 'LOS COBOS', { fondo: 0x4b1d1a, tinta: 0xf5f5f2 });
  aviso('frente', 68.8, 84.8, 22.95, 24.05, zs - 0.02, 'MEDICAL CENTER', { fondo: 0x4b1d1a, tinta: 0xe0dcd6 });
  // square white logo box
  caja(64.6, 68.2, 22.7, 26.4, zs - 0.35, ZR, 'liso', 0xf0f0ee);
  const zk = zs - 0.38;
  pano('frente', 65.2, 65.8, 23.3, 25.8, zk, 'liso', 0x3d4349);
  cuad([65.8, 24.55, zk], [66.6, 24.55, zk], [67.7, 25.8, zk], [66.8, 25.8, zk], 'liso', 0x3d4349);
  cuad([65.8, 24.55, zk], [66.8, 23.3, zk], [67.7, 23.3, zk], [66.6, 24.55, zk], 'liso', 0x3d4349);
  // smaller partner signs below
  caja(69, 76, 20.7, 22.1, zs, ZR, 'liso', 0x4b1d1a);
  aviso('frente', 69.1, 75.9, 20.75, 22.05, zs - 0.02, 'compensar', { fondo: 0x4b1d1a, tinta: 0xf5f5f2 });
  caja(77.5, 84.5, 20.7, 22.1, zs, ZR, 'liso', 0x4b1d1a);
  aviso('frente', 77.6, 84.4, 20.75, 22.05, zs - 0.02, 'EL BOSQUE', { fondo: 0x4b1d1a, tinta: 0xf5f5f2 });
}
