export const medidas = { ancho: 18.7, fondo: 16.9, alto: 23.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xb9b09c, CREMA2 = 0xaaa18d, JUNTA = 0x8d8574;
  const VERDE = 0x34483a, VERDE2 = 0x293a2f, LADR = 0x9a5f45, LADR2 = 0x87503b;
  const MARCO = 0xc9ccce, VID = 0x5b6b7a, VIDC = 0x9aa6ac, PIEDRA = 0x8b8882, GRIS = 0x77756f;
  const REJ = 0xc4b998;
  const PB = 4.7, H = 2.45, N = 7, TOP = 21.75;
  const ZA = 0.42, ZG = 0.36, ZR = 0.6, ZB = 2.0, ZC = 3.2, ZF = 16.3;
  const XA = 9.6, XB = 15.6, XG = 17.28, XC = 18.7, ZCF = 13.6;

  // ---------- main volumes ----------
  caja(0, XA, 0, PB, ZG, ZF, 'concreto', VERDE);
  caja(XA, XG, 0, PB, ZR, ZC, 'concreto', VERDE);
  caja(XA, XB, 0, PB, ZC, ZF, 'concreto', VERDE);
  caja(0, XA, PB, TOP, ZA, ZF, 'concreto', CREMA);
  caja(XA, XB, PB, TOP, ZB, ZF, 'concreto', CREMA);
  caja(XB, XC, 0, 21.0, ZC, ZCF, 'ladrillo', LADR);
  caja(XB, XG, 0, TOP, ZCF, ZF, 'concreto', CREMA);

  // ---------- roofs, parapets and copings ----------
  function pretil(x0, x1, z0, z1, y, h, col) {
    const g = 0.16;
    techo(x0 + g, x1 - g, z0 + g, z1 - g, y + 0.02, 'concreto', GRIS);
    const t = [[x0, x1, z0, z0 + g], [x0, x1, z1 - g, z1], [x0, x0 + g, z0 + g, z1 - g], [x1 - g, x1, z0 + g, z1 - g]];
    for (const [a, b, c, d] of t) {
      caja(a, b, y, y + h, c, d, 'concreto', col);
      caja(a, b, y + h, y + h + 0.08, c, d, 'ladrillo', LADR2);
    }
  }
  pretil(0, XA, ZA, ZF, TOP, 0.4, CREMA);
  pretil(XA, XB, ZB, ZF, TOP, 0.25, CREMA);
  pretil(XB, XC, ZC, ZCF, 21.0, 0.25, CREMA2);
  pretil(XB, XG, ZCF, ZF, TOP, 0.25, CREMA);
  // stair and lift housing, set back from the street
  caja(11.2, 14.8, TOP, 23.1, 7.5, 11, 'concreto', CREMA2);
  caja(11.1, 14.9, 23.1, 23.2, 7.4, 11.1, 'concreto', GRIS);

  // ---------- column of paired windows with green spandrels ----------
  function columnaVerde(cara, x0, x1, p, s) {
    const q = p + s * 0.015;
    pano(cara, x0, x1, PB, PB + (N - 1) * H + 2.2, q, 'concreto', VERDE);
    const m = (x0 + x1) / 2;
    for (let f = 0; f < N; f++) {
      const y = PB + f * H;
      const o = { vidrio: f % 3 === 1 ? VIDC : VID, marco: MARCO, nx: 2, grosor: 0.055 };
      ventana(cara, x0 + 0.05, m - 0.07, y + 0.78, y + 2.18, q, o);
      ventana(cara, m + 0.07, x1 - 0.05, y + 0.78, y + 2.18, q, { vidrio: f % 3 === 2 ? VIDC : VID, marco: MARCO, nx: 2, grosor: 0.055 });
      const za = Math.min(p, p + s * 0.08), zb = Math.max(p, p + s * 0.08);
      caja(x0, x1, y + 0.7, y + 0.78, za, zb, 'ladrillo', LADR);
      if (f > 0) {
        pano(cara, m - 0.24, m - 0.06, y + 0.42, y + 0.54, q + s * 0.012, 'liso', VERDE2);
        pano(cara, m + 0.06, m + 0.24, y + 0.42, y + 0.54, q + s * 0.012, 'liso', VERDE2);
      }
    }
  }

  // ---------- large living-room windows, low transom ----------
  function ventanal(cara, x0, x1, y, p, s, f) {
    const v = f % 3 === 1 ? VIDC : VID;
    ventana(cara, x0, x1, y + 0.84, y + 2.2, p, { vidrio: v, marco: MARCO, nx: 2, grosor: 0.06 });
    ventana(cara, x0, x1, y + 0.2, y + 0.84, p, { vidrio: VIDC, marco: MARCO, nx: 2, grosor: 0.06 });
    const za = Math.min(p, p + s * 0.08), zb = Math.max(p, p + s * 0.08);
    caja(x0 - 0.03, x1 + 0.03, y + 0.1, y + 0.2, za, zb, 'ladrillo', LADR);
  }

  function juntas(cara, a0, a1, p, s) {
    for (let f = 0; f < N; f++) {
      const y = PB + f * H + 2.3;
      pano(cara, a0, a1, y, y + 0.03, p + s * 0.01, 'liso', JUNTA);
    }
  }

  // ---------- main facade, front (left) body ----------
  juntas('frente', 0, 0.3, ZA, -1);
  juntas('frente', 2.75, 3.7, ZA, -1);
  columnaVerde('frente', 0.3, 2.75, ZA, -1);
  caja(6.0, 7.25, PB - 0.2, TOP + 0.2, 0.33, ZA, 'ladrillo', LADR);
  for (let f = 0; f < N; f++) {
    const y = PB + f * H;
    ventanal('frente', 3.75, 5.97, y, ZA, -1, f);
    ventanal('frente', 7.28, 9.45, y, ZA, -1, f + 1);
    for (const x of [6.08, 6.97]) {
      caja(x, x + 0.2, y + 0.18, y + 0.4, 0.3, 0.33, 'liso', REJ);
      pano('frente', x + 0.04, x + 0.16, y + 0.22, y + 0.36, 0.292, 'liso', 0x8f866c);
    }
  }
  // side return of the front body over the terrace
  juntas('der', ZA, ZB, XA, 1);

  // ---------- main facade, set-back (right) body ----------
  juntas('frente', XA, 11.25, ZB, -1);
  juntas('frente', 13.95, XB, ZB, -1);
  columnaVerde('frente', 11.25, 13.95, ZB, -1);
  juntas('der', ZB, ZC, XB, 1);

  // ---------- recessed brick strip with concrete fin ----------
  caja(16.95, 17.25, PB, 21.33, 2.75, ZC, 'concreto', CREMA);
  for (let f = 0; f < N; f++) {
    const y = 4.2 + f * H;
    const cols = [[15.75, 16.88], [17.38, 18.55]];
    for (let c = 0; c < 2; c++) {
      const a = cols[c][0], b = cols[c][1];
      ventana('frente', a, b, y + 0.75, y + 2.1, ZC, { vidrio: (f + c) % 3 === 0 ? VIDC : VID, marco: MARCO, nx: 2, grosor: 0.05 });
      caja(a - 0.03, b + 0.03, y + 0.68, y + 0.75, ZC - 0.07, ZC, 'ladrillo', LADR2);
      if (f > 0) caja(b - 0.4, b - 0.2, y + 0.36, y + 0.5, ZC - 0.03, ZC, 'liso', REJ);
    }
  }
  ventana('frente', 17.45, 18.55, 2.5, 3.75, ZC, { vidrio: VID, marco: MARCO, nx: 2 });

  // ---------- terrace over the ground floor ----------
  techo(XA, XG - 0.15, ZR + 0.15, ZB, PB + 0.02, 'concreto', 0x8c7f72);
  techo(XB, XG - 0.15, ZB, ZC, PB + 0.02, 'concreto', 0x8c7f72);
  caja(XA, XG, PB, 5.33, ZR, ZR + 0.15, 'ladrillo', LADR);
  caja(XA, XG, 5.33, 5.4, ZR - 0.03, ZR + 0.17, 'ladrillo', LADR2);
  caja(XG - 0.15, XG, PB, 5.4, ZR + 0.17, ZC, 'ladrillo', LADR);
  caja(XA, XG, PB - 0.06, PB + 0.06, ZR - 0.03, ZR, 'ladrillo', LADR2);
  baranda('frente', XA + 0.05, XG - 0.05, 5.4, ZR + 0.07, { alto: 0.4, color: 0xb5b8b8, cada: 1.1 });
  baranda('der', ZR + 0.1, ZC - 0.05, 5.4, XG - 0.07, { alto: 0.4, color: 0xb5b8b8, cada: 1.1 });

  // ---------- ground floor ----------
  // joints in the green fascia
  pano('frente', 0, XA, 3.5, 3.54, ZG - 0.01, 'liso', VERDE2);
  pano('frente', XA, XG, 3.5, 3.54, ZR - 0.01, 'liso', VERDE2);
  pano('frente', 3.6, 3.63, 3.54, PB, ZG - 0.01, 'liso', VERDE2);
  // stone plinth
  caja(3.35, XA, 0, 0.38, ZG - 0.04, ZG, 'concreto', PIEDRA);
  caja(0, 1.42, 0, 0.35, ZG - 0.04, ZG, 'concreto', PIEDRA);
  caja(11.68, XG, 0, 0.32, ZR - 0.04, ZR, 'concreto', PIEDRA);

  function vitrina(x0, x1, p, nx) {
    const y = [0.42, 1.4, 2.4, 3.27];
    for (let j = 0; j < 3; j++) {
      ventana('frente', x0, x1, y[j], y[j + 1], p, { vidrio: j < 2 ? 0xa3a8a8 : 0x6d767a, marco: 0xd5d8da, nx: nx, grosor: 0.06 });
    }
    // striped privacy film
    for (const h of [0.6, 0.72, 0.84, 1.62, 1.74, 2.15, 2.27]) {
      pano('frente', x0 + 0.08, x1 - 0.08, h, h + 0.03, p - 0.045, 'liso', 0x77746c);
    }
    caja(x0 - 0.04, x1 + 0.04, 0.32, 0.42, p - 0.08, p, 'ladrillo', LADR);
  }
  function puerta(x0, x1, p) {
    ventana('frente', x0, x1, 0.04, 3.27, p, { vidrio: 0x8b9290, marco: 0xd5d8da, grosor: 0.05 });
    const m = (x0 + x1) / 2;
    pano('frente', m - 0.012, m + 0.012, 0.09, 2.4, p - 0.045, 'metal', 0xcfd4d4);
    pano('frente', x0 + 0.05, x1 - 0.05, 2.4, 2.425, p - 0.045, 'metal', 0xcfd4d4);
    for (const x of [m - 0.16, m + 0.12]) {
      caja(x, x + 0.04, 0.75, 1.65, p - 0.09, p, 'metal', 0xd8dcdc);
    }
    caja(x0, x1, 0, 0.05, p - 0.06, p, 'metal', 0xb9bdbd);
  }
  vitrina(0.06, 1.1, ZG, 1);
  puerta(1.5, 3.3, ZG);
  puerta(9.68, 11.58, ZR);
  vitrina(11.92, 17.18, ZR, 3);
  // entry phone beside the left entrance
  caja(1.24, 1.38, 1.4, 1.62, ZG - 0.05, ZG, 'liso', 0xd6d6d0);

  // ---------- rear facade ----------
  columnaVerde('fondo', 0.6, 3.05, ZF, 1);
  columnaVerde('fondo', 11.25, 13.95, ZF, 1);
  caja(6.0, 7.25, PB - 0.2, TOP, ZF, ZF + 0.08, 'ladrillo', LADR);
  juntas('fondo', 3.05, 3.72, ZF, 1);
  juntas('fondo', 9.5, 11.25, ZF, 1);
  juntas('fondo', 13.95, XG, ZF, 1);
  for (let f = 0; f < N; f++) {
    const y = PB + f * H;
    ventanal('fondo', 3.75, 5.97, y, ZF, 1, f + 2);
    ventanal('fondo', 7.28, 9.45, y, ZF, 1, f);
  }
  rejilla(0.6, 14.6, 1.3, 3.1, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF, { vidrio: VID, marco: MARCO, nx: 2 });
  }, { margenX: 0.45, margenY: 0 });
  pano('fondo', 15.7, 16.7, 0, 2.2, ZF + 0.015, 'metal', 0x6b6f6d);

  // ---------- side party walls ----------
  juntas('izq', ZA, ZF, 0, -1);
  pano('der', ZC, ZCF, 0, 21.0, XC - 0.001 + 0.001, 'concreto', CREMA2);
  juntas('der', ZCF, ZF, XG, 1);
}
