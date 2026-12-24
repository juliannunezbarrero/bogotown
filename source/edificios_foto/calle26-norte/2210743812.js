export const medidas = { ancho: 10.4, fondo: 24.2, alto: 5.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e4e0, ROJO = 0xa8322c, BEIGE = 0xb3a49a, OSCURO = 0x25282a;
  const BASE = 0x4b525c, VID = 0x55645f, GRIS = 0x8b8984, METAL = 0xb9bbb9;
  const ZF = 4.5, XD = 9.88, ZB = 20.05, YR = 4.35, YP = 4.7, R = 1.1;
  const CX = XD - R, CZ = ZF + R;

  // ---------- main store volume ----------
  caja(0, CX, 0, YR, ZF, CZ, 'liso', BEIGE);
  caja(0, XD, 0, YR, CZ, ZB, 'liso', BLANCO);
  caja(0, 6.48, 0, 4.0, ZB, 24.05, 'concreto', BEIGE);
  techo(0.2, XD - 0.2, CZ, ZB - 0.2, YR + 0.01, 'concreto', GRIS);
  techo(0.2, CX, ZF + 0.2, CZ, YR + 0.01, 'concreto', GRIS);
  techo(0.18, 6.3, ZB, 23.87, 4.01, 'concreto', GRIS);

  // parapets
  caja(0, 7.35, YR, YP, ZF, ZF + 0.2, 'liso', BEIGE);
  caja(7.35, CX, YR, YP, ZF, ZF + 0.2, 'liso', BLANCO);
  caja(0, 0.2, YR, YP, ZF + 0.2, ZB, 'liso', BEIGE);
  caja(XD - 0.2, XD, YR, YP, CZ, ZB, 'liso', BLANCO);
  caja(0.2, XD - 0.2, YR, YP, ZB - 0.2, ZB, 'liso', BEIGE);
  caja(0, 0.18, 4.0, 4.3, ZB, 24.05, 'concreto', BEIGE);
  caja(6.3, 6.48, 4.0, 4.3, ZB, 24.05, 'concreto', BEIGE);
  caja(0.18, 6.3, 4.0, 4.3, 23.87, 24.05, 'concreto', BEIGE);
  // metal coping on the front wall
  caja(0, 7.35, YP, YP + 0.05, ZF - 0.05, ZF + 0.22, 'metal', 0x8d8580);

  // white end of the front wall, with red band
  pano('frente', 7.35, CX, 0, YR, ZF - 0.012, 'liso', BLANCO);
  caja(7.6, CX, 2.9, 3.3, ZF - 0.04, ZF, 'liso', ROJO);

  // rounded corner
  const N = 12;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI / 2, b = ((i + 1) / N) * Math.PI / 2;
    const seg = (r, y0, y1, c) => cuad(
      [CX + r * Math.sin(a), y0, CZ - r * Math.cos(a)],
      [CX + r * Math.sin(b), y0, CZ - r * Math.cos(b)],
      [CX + r * Math.sin(b), y1, CZ - r * Math.cos(b)],
      [CX + r * Math.sin(a), y1, CZ - r * Math.cos(a)], 'liso', c);
    seg(R, 0, YP, BLANCO);
    seg(R + 0.012, 0, 0.25, GRIS);
    seg(R + 0.035, 2.9, 3.3, ROJO);
    const c = (a + b) / 2;
    cuad([CX, YR, CZ],
      [CX + R * Math.sin(a), YR, CZ - R * Math.cos(a)],
      [CX + R * Math.sin(c) * 0.998, YR, CZ - R * Math.cos(c) * 0.998],
      [CX + R * Math.sin(b), YR, CZ - R * Math.cos(b)], 'concreto', GRIS);
  }

  // ---------- right facade, facing the forecourt ----------
  caja(XD, XD + 0.035, 2.9, 3.3, CZ, ZB, 'liso', ROJO);
  caja(XD, XD + 0.03, YP - 0.08, YP, CZ, ZB, 'metal', 0xcfcfcc);
  caja(XD, XD + 0.02, 0, 0.25, 8.3, 15.6, 'liso', GRIS);

  // Subway shopfront: side lights and double door
  pano('der', 5.8, 8.2, 0, 2.75, XD + 0.01, 'liso', OSCURO);
  const op = { vidrio: 0x44524f, marco: 0x34383a, grosor: 0.06 };
  ventana('der', 5.85, 6.5, 0.1, 2.7, XD + 0.015, op);
  ventana('der', 6.5, 7.15, 0.05, 2.25, XD + 0.015, op);
  ventana('der', 7.15, 7.8, 0.05, 2.25, XD + 0.015, op);
  ventana('der', 6.5, 7.8, 2.25, 2.7, XD + 0.015, op);
  ventana('der', 7.8, 8.2, 0.1, 2.7, XD + 0.015, op);
  caja(XD, XD + 0.1, 0.9, 1.4, 7.07, 7.1, 'metal', METAL);
  caja(XD, XD + 0.1, 0.9, 1.4, 7.2, 7.23, 'metal', METAL);

  // convenience store shopfront
  const claro = { vidrio: 0x566864, marco: 0xd5d7d4, grosor: 0.07 };
  ventana('der', 8.5, 9.4, 0.5, 2.35, XD, claro);
  aviso('der', 8.5, 9.4, 2.37, 2.75, XD + 0.03, 'ABIERTO', { fondo: 0x2f9a55, tinta: 0xffffff });
  ventana('der', 9.6, 10.6, 0.05, 2.7, XD, { vidrio: 0x44524f, marco: 0xd5d7d4, ny: 2 });
  ventana('der', 10.75, 13.2, 0.5, 2.7, XD, { vidrio: 0x566864, marco: 0xd5d7d4, nx: 3 });
  caja(XD, XD + 0.03, 2.35, 2.42, 10.75, 13.2, 'liso', ROJO);

  // rear part: service door and dark windows under a small canopy
  caja(XD, XD + 0.04, 0, 2.15, 14.1, 15.0, 'metal', 0xc8c9c6);
  caja(XD + 0.04, XD + 0.09, 1.0, 1.1, 14.85, 14.92, 'metal', 0x444444);
  ventana('der', 15.8, 18.8, 0.9, 2.55, XD, { vidrio: 0x2b3740, marco: 0x3a4046, nx: 4 });
  caja(XD, XD + 0.3, 2.62, 2.7, 15.6, 19.0, 'metal', 0x4a4d50);

  // SUBWAY sign: yellow and green letters
  caja(XD, XD + 0.08, 3.4, 4.3, 5.9, 8.9, 'liso', BLANCO);
  aviso('der', 5.95, 7.4, 3.42, 4.28, XD + 0.09, 'SUB', { fondo: BLANCO, tinta: 0xe5ac18 });
  aviso('der', 7.4, 8.85, 3.42, 4.28, XD + 0.09, 'WAY', { fondo: BLANCO, tinta: 0x25793f });

  // PK logo: pointed orange shape with dark edge
  caja(XD, XD + 0.08, 3.1, 4.1, 10.5, 11.4, 'liso', 0xd9822b);
  const logo = (x, e, col) => {
    cuad([x, 3.45 - e, 9.75 - e], [x, 2.9 - e, 11.2], [x, 4.4 + e, 11.2], [x, 3.8 + e, 9.75 - e], 'liso', col);
    cuad([x, 2.9 - e, 11.2], [x, 3.15 - e, 11.6 + e], [x, 4.2 + e, 11.6 + e], [x, 4.4 + e, 11.2], 'liso', col);
  };
  logo(XD + 0.09, 0.06, 0x7c3a22);
  logo(XD + 0.105, 0, 0xe79a2d);
  aviso('der', 10.35, 11.45, 3.3, 4.05, XD + 0.12, 'PK', { fondo: 0xe79a2d, tinta: 0x244f9b });

  // small red sign and green notice
  aviso('der', 13.9, 15.1, 3.38, 3.75, XD + 0.04, 'TEXACO', { fondo: ROJO, tinta: 0xffffff });
  caja(XD, XD + 0.04, 3.38, 3.75, 13.9, 15.1, 'liso', ROJO);

  // ---------- glazed terrace facing the main street ----------
  const PX = 7.6, PZ = 0.12, H = 3.3, B = 0.75;
  caja(0.04, PX, 0, B, PZ, ZF, 'concreto', BASE);
  caja(0.1, PX - 0.06, B, H, PZ + 0.06, ZF, 'liso', 0x303634);
  caja(0.04, PX, B, B + 0.07, PZ - 0.03, PZ + 0.1, 'metal', OSCURO);
  caja(0.04, PX, H - 0.1, H, PZ - 0.02, PZ + 0.1, 'metal', OSCURO);

  // three unequal bays plus the narrow end pane
  const ejes = [0.08, 2.15, 4.4, 7.32, 7.56];
  for (let i = 0; i < 4; i++) {
    ventana('frente', ejes[i], ejes[i + 1], B + 0.05, H - 0.08, PZ + 0.05,
      { vidrio: VID, marco: OSCURO, grosor: 0.04, saliente: 0.05 });
  }
  for (let i = 0; i < 5; i++) {
    const w = i === 3 ? 0.025 : 0.045;
    caja(ejes[i] - w + 0.01, ejes[i] + w - 0.01, B, H, PZ - 0.03, PZ + 0.08, 'metal', OSCURO);
  }
  // green painted accents on the glass
  pano('frente', 0.17, 0.5, 2.1, 3.1, PZ + 0.035, 'liso', 0x3b7a57);
  pano('frente', 3.55, 4.25, 2.45, 3.12, PZ + 0.035, 'liso', 0x35704b);
  // timber slat benches against the lower glass
  for (let k = 0; k < 3; k++) {
    const y = B + 0.09 + k * 0.13;
    caja(0.17, 1.45, y, y + 0.08, PZ + 0.02, PZ + 0.07, 'liso', 0x57463a);
    caja(5.45, 7.1, y, y + 0.08, PZ + 0.02, PZ + 0.07, 'liso', 0x57463a);
  }

  // glazed right side with entrance door
  const lados = [0.2, 1.6, 3.0, 4.4];
  for (let i = 0; i < 3; i++) {
    ventana('der', lados[i], lados[i + 1], B + 0.03, H - 0.05, PX - 0.05,
      { vidrio: VID, marco: OSCURO, grosor: 0.05, saliente: 0.06 });
  }
  // left side: glazed front section, then party wall
  ventana('izq', 0.2, 2.2, B + 0.03, H - 0.05, 0.09, { vidrio: VID, marco: OSCURO, grosor: 0.05 });
  caja(0.02, 0.12, B, H, 2.25, ZF, 'concreto', 0x77716b);

  // corrugated lean-to roof
  const n = 38, x0 = 0, x1 = 7.7, d = (x1 - x0) / n, zA = -0.15;
  caja(0.04, PX, H, H + 0.06, PZ, ZF, 'metal', 0x5b5f60);
  for (let i = 0; i < n; i++) {
    const a = x0 + i * d, m = a + d / 2, b = a + d;
    const yA = H + 0.05, yB = H + 0.3, h = 0.06;
    cuad([a, yA, zA], [m, yA + h, zA], [m, yB + h, ZF], [a, yB, ZF], 'metal', 0xc3c4c0);
    cuad([m, yA + h, zA], [b, yA, zA], [b, yB, ZF], [m, yB + h, ZF], 'metal', 0xa9aba8);
  }
  caja(x0, x1, H, H + 0.055, zA, PZ + 0.02, 'metal', 0x8f918e);
  cuad([PX, H, PZ], [PX, H, ZF], [PX, H + 0.3, ZF], [PX, H + 0.06, PZ], 'metal', 0x6b6e6e);
  cuad([0.04, H, PZ], [0.04, H, ZF], [0.04, H + 0.3, ZF], [0.04, H + 0.06, PZ], 'metal', 0x6b6e6e);

  // attached masonry planter at the right of the terrace
  caja(PX, 9.8, 0, 0.65, 0.15, 3.3, 'concreto', 0x9b8b7c);
  caja(PX, 9.84, 0.65, 0.72, 0.1, 3.35, 'concreto', 0xb0a294);
  caja(PX + 0.15, 9.6, 0.72, 0.98, 0.35, 3.1, 'liso', 0x52682f);

  // ---------- back and party walls ----------
  ventana('fondo', 1.0, 2.2, 2.2, 3.1, 24.05, { vidrio: 0x46545a, marco: 0x777a7a, nx: 2, saliente: 0.04 });
  ventana('fondo', 4.2, 5.4, 2.2, 3.1, 24.05, { vidrio: 0x46545a, marco: 0x777a7a, nx: 2, saliente: 0.04 });
  caja(2.8, 3.7, 0, 2.1, 24.05, 24.09, 'metal', 0x666a6b);
  ventana('fondo', 7.4, 9.0, 2.0, 2.9, ZB, { vidrio: 0x46545a, marco: 0x777a7a, nx: 2, saliente: 0.04 });

  // ---------- roof equipment ----------
  caja(3.0, 4.3, YR, 5.1, 11.0, 12.1, 'metal', 0xa7aaa8);
  caja(3.15, 4.15, 5.1, 5.15, 11.15, 11.95, 'metal', 0x4c5051);
  caja(5.4, 6.4, YR, 5.0, 14.5, 15.4, 'metal', 0xa7aaa8);
  caja(3.5, 3.8, YR, YR + 0.25, 12.1, 16.5, 'metal', 0x92979a);
  caja(2.0, 3.0, YR, YR + 0.15, 7.5, 8.5, 'metal', 0x9fa3a2);
}
