export const medidas = { ancho: 9.8, fondo: 6.9, alto: 8.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AM = 0xd89c22, AM2 = 0xc58a1f, GRIS = 0x8d8980, MARCO = 0xe6e4dc, VID = 0x33424c;
  const H = 8.4, HR = 8.05;
  const XA = 5.92, ZA = 0.1, XB = 9.66, ZB = 6.9, L = 7.76;

  // Wall frames: s along the wall, y height, o outward offset
  const F = (s, y, o) => [s, y, ZA - o];
  const D = (s, y, o) => [XA + 0.4819 * s + 0.8762 * o, y, ZA + 0.8762 * s - 0.4819 * o];
  const prisma = (P, s0, s1, y0, y1, o0, o1, m, c) => {
    cuad(P(s0, y0, o1), P(s1, y0, o1), P(s1, y1, o1), P(s0, y1, o1), m, c);
    cuad(P(s0, y0, o0), P(s1, y0, o0), P(s1, y1, o0), P(s0, y1, o0), m, c);
    cuad(P(s0, y1, o0), P(s1, y1, o0), P(s1, y1, o1), P(s0, y1, o1), m, c);
    cuad(P(s0, y0, o0), P(s1, y0, o0), P(s1, y0, o1), P(s0, y0, o1), m, c);
    cuad(P(s0, y0, o0), P(s0, y0, o1), P(s0, y1, o1), P(s0, y1, o0), m, c);
    cuad(P(s1, y0, o0), P(s1, y0, o1), P(s1, y1, o1), P(s1, y1, o0), m, c);
  };

  // Main volume: rectangular core plus the wedge behind the oblique facade
  caja(0, XA, 0, HR, ZA, ZB, 'liso', AM);
  cuad(D(0, 0, 0), D(L, 0, 0), D(L, H, 0), D(0, H, 0), 'liso', AM);
  cuad([XA, 0, ZB], [XB, 0, ZB], [XB, HR, ZB], [XA, HR, ZB], 'liso', AM2);
  cuad([0, HR + 0.01, ZA], [XA, HR + 0.01, ZA], [XB, HR + 0.01, ZB], [0, HR + 0.01, ZB], 'concreto', 0x85827b);

  // Parapets and metal coping
  caja(0, XA, HR, H, ZA, ZA + 0.15, 'liso', AM);
  caja(0, 0.15, HR, H, ZA, ZB, 'liso', AM2);
  caja(0, XB - 0.1, HR, H, ZB - 0.15, ZB, 'liso', AM2);
  prisma(D, 0.08, L - 0.02, HR, H, -0.15, 0, 'liso', AM);
  caja(0, XA, H, H + 0.05, ZA - 0.05, ZA + 0.17, 'metal', GRIS);
  caja(0, 0.17, H, H + 0.05, ZA, ZB, 'metal', GRIS);
  caja(0, XB - 0.1, H, H + 0.05, ZB - 0.17, ZB, 'metal', GRIS);
  prisma(D, 0, L - 0.04, H, H + 0.05, -0.17, 0.05, 'metal', GRIS);

  // Main facade windows
  ventana('frente', 4.5, 5.6, 6.6, 7.6, ZA, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  ventana('frente', 4.5, 5.6, 3.95, 5.0, ZA, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  ventana('frente', 1.0, 2.2, 3.95, 5.0, ZA, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });

  // Oblique facade windows
  const ventD = (s0, s1, y0, y1, nx, ny) => {
    const g = 0.07, o = 0.06;
    cuad(D(s0, y0, 0.02), D(s1, y0, 0.02), D(s1, y1, 0.02), D(s0, y1, 0.02), 'vidrio', VID);
    prisma(D, s0 - g, s1 + g, y1, y1 + g, 0, o, 'liso', MARCO);
    prisma(D, s0 - g, s1 + g, y0 - g, y0, 0, o + 0.03, 'liso', MARCO);
    prisma(D, s0 - g, s0, y0, y1, 0, o, 'liso', MARCO);
    prisma(D, s1, s1 + g, y0, y1, 0, o, 'liso', MARCO);
    for (let i = 1; i < nx; i++) {
      const s = s0 + (s1 - s0) * i / nx;
      prisma(D, s - 0.025, s + 0.025, y0, y1, 0, o - 0.01, 'liso', MARCO);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      prisma(D, s0, s1, y - 0.025, y + 0.025, 0, o - 0.015, 'liso', MARCO);
    }
  };
  ventD(2.85, 3.75, 6.05, 7.1, 2, 1);
  ventD(5.8, 6.8, 6.1, 7.0, 2, 2);
  ventD(2.6, 3.9, 3.5, 4.5, 2, 1);

  // Ground floor, main facade: roller shutter and glazed metal door
  caja(0.35, 2.2, 0, 2.5, ZA - 0.04, ZA + 0.02, 'metal', 0x77797a);
  for (let i = 0; i < 12; i++) {
    caja(0.42, 2.13, 0.12 + i * 0.19, 0.2 + i * 0.19, ZA - 0.06, ZA - 0.03, 'metal', 0x92948f);
  }
  caja(0.3, 2.25, 2.45, 2.62, ZA - 0.09, ZA + 0.02, 'metal', 0x5f6263);
  caja(2.4, 3.3, 0, 2.3, ZA - 0.05, ZA + 0.02, 'metal', 0x4b5559);
  ventana('frente', 2.52, 3.18, 1.0, 2.15, ZA - 0.05, { vidrio: VID, marco: 0x4b5559, grosor: 0.05, saliente: 0.03, nx: 2, ny: 1 });

  // Graffiti mural: overlapping leaning strokes on a pale blue base
  const tonos = [0x3f83b5, 0xdfe7e8, 0x2f5f93, 0x79b7cf, 0xc9d5da, 0x4a9fc0, 0x27405f, 0xb58a94, 0xeef0ec];
  const mural = (P, s0, s1, alto, n) => {
    cuad(P(s0, 0.02, 0.01), P(s1, 0.02, 0.01), P(s1, alto, 0.01), P(s0, alto, 0.01), 'liso', 0x91b4c6);
    const W = s1 - s0;
    for (let i = 0; i < n; i++) {
      const w = 0.16 + ((i * 7) % 5) * 0.06;
      const h = 0.45 + ((i * 5) % 7) * 0.13;
      const lean = (((i * 3) % 5) - 2) * 0.12;
      const s = s0 + 0.28 + (W - 1.02) * (i / (n - 1));
      const y = 0.12 + ((i * 11) % 6) / 5 * (alto - h - 0.22);
      const o = 0.016 + (i % 6) * 0.004;
      cuad(P(s, y, o), P(s + w, y + 0.06, o), P(s + w + lean, y + h, o), P(s + lean, y + h - 0.08, o), 'liso', tonos[(i * 4) % 9]);
    }
    for (let i = 0; i < Math.floor(n / 3); i++) {
      const s = s0 + 0.15 + (W - 0.85) * i / (Math.floor(n / 3) - 1);
      const y = 0.7 + ((i * 3) % 4) * 0.33;
      cuad(P(s, y, 0.042), P(s + 0.5, y + 0.22, 0.042), P(s + 0.55, y + 0.32, 0.042), P(s + 0.04, y + 0.1, 0.042), 'liso', i % 2 ? 0xf0f2ee : 0x223a58);
    }
  };
  mural(F, 3.4, 5.9, 2.4, 24);
  mural(D, 0.05, 7.6, 2.4, 60);

  // Downpipe on the oblique facade
  prisma(D, 7.55, 7.64, 0, H, 0, 0.08, 'metal', 0xb98422);
}
