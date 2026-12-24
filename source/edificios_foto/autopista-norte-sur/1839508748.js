export const medidas = { ancho: 12, fondo: 21.2, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e1, BLANCO2 = 0xd6d6d2, ROJO = 0x7a352c, ROJO2 = 0x6a2c25;
  const TEJA = 0xb0603f, NEGRO = 0x17171a, VID = 0x23282d, MARCO = 0x2b2b2d;
  const AMAR = 0xe6cf3a, ALU = 0xc9cbca, GRIS = 0x8d8d89;
  const ZB = 21.1;   // back wall plane
  const ZR = 0.2;    // recessed red facade plane

  // ---------- main volume ----------
  caja(0, 12, 0, 7.7, 0.35, ZB, 'liso', BLANCO);
  techo(0.2, 11.8, 0.35, ZB - 0.2, 7.72, 'concreto', 0x85857f);

  // white frame around the recessed red front
  caja(0, 0.4, 0, 6.7, 0, 0.35, 'liso', BLANCO);
  caja(11, 12, 0, 6.7, 0, 0.35, 'liso', BLANCO);
  caja(0, 12, 6.7, 8.5, 0, 0.35, 'liso', BLANCO);
  caja(0, 12, 8.22, 8.5, -0.06, 0, 'liso', BLANCO2);

  // side and back parapets
  caja(0, 0.2, 7.7, 8.5, 0.35, ZB, 'liso', BLANCO2);
  caja(11.8, 12, 7.7, 8.5, 0.35, ZB, 'liso', BLANCO2);
  caja(0.2, 11.8, 7.7, 8.5, ZB - 0.2, ZB, 'liso', BLANCO2);

  // terracotta coping
  caja(0, 12, 8.5, 8.6, -0.1, 0.4, 'ladrillo', TEJA);
  caja(0, 0.24, 8.5, 8.57, 0.4, ZB, 'ladrillo', TEJA);
  caja(11.76, 12, 8.5, 8.57, 0.4, ZB, 'ladrillo', TEJA);
  caja(0.24, 11.76, 8.5, 8.57, ZB - 0.24, ZB, 'ladrillo', TEJA);

  // small floodlights on the parapet
  for (const x of [1.8, 4.6, 7.4, 10.1]) {
    caja(x - 0.02, x + 0.02, 7.56, 7.6, -0.22, 0, 'metal', 0x777777);
    caja(x - 0.09, x + 0.09, 7.5, 7.64, -0.32, -0.2, 'metal', 0x9a9a98);
  }

  // ---------- recessed red front ----------
  caja(0.4, 11, 0, 6.7, ZR, 0.35, 'liso', ROJO);
  caja(0.4, 11, 6.05, 6.7, 0.1, ZR, 'liso', ROJO);
  caja(5.22, 5.66, 3.4, 6.05, 0.1, ZR, 'liso', ROJO);
  caja(7.74, 8.17, 3.4, 6.05, 0.1, ZR, 'liso', ROJO);
  caja(0.4, 11, 0, 0.1, 0.02, ZR, 'concreto', GRIS);

  // ---------- upper floor: three windows flanked by louvres ----------
  const y0 = 3.42, y1 = 6.03;
  const persiana = (a, b) => {
    caja(a, b, y0, y1, 0.15, ZR, 'metal', 0x6f7271);
    const n = 20, h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      caja(a + 0.02, b - 0.02, y0 + i * h + 0.03, y0 + i * h + 0.09, 0.09, 0.15, 'metal', ALU);
    }
  };
  persiana(0.42, 0.7);
  ventana('frente', 0.7, 4.9, y0, y1, ZR, { vidrio: VID, marco: MARCO, grosor: 0.06, nx: 3, ny: 1 });
  persiana(4.9, 5.2);
  persiana(5.68, 5.94);
  ventana('frente', 5.94, 7.44, y0, y1, ZR, { vidrio: VID, marco: MARCO, grosor: 0.06, nx: 1, ny: 1 });
  persiana(7.44, 7.72);
  persiana(8.19, 8.42);
  ventana('frente', 8.42, 10.65, y0, y1, ZR, { vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2, ny: 1 });
  persiana(10.65, 10.98);

  // ---------- yellow signs ----------
  caja(0.3, 5.35, 2.92, 3.42, -0.08, ZR, 'liso', AMAR);
  aviso('frente', 0.34, 5.22, 2.95, 3.39, -0.095, 'CLÍNICA OCULAR DR. RINCÓN', { fondo: AMAR, tinta: 0x3b3a2a });
  caja(8.2, 11.15, 2.92, 3.42, -0.08, ZR, 'liso', AMAR);
  aviso('frente', 8.4, 11.12, 2.95, 3.39, -0.095, 'OFTALMOLOGÍA', { fondo: AMAR, tinta: 0x3b3a2a });

  // ---------- ground floor, left of the portal ----------
  ventana('frente', 0.75, 1.1, 0.1, 2.62, ZR, { vidrio: VID, marco: MARCO, grosor: 0.05 });
  ventana('frente', 1.1, 1.62, 0.1, 2.62, ZR, { vidrio: VID, marco: 0xdadad6, grosor: 0.07 });
  caja(1.62, 1.72, 0.1, 2.62, 0.12, ZR, 'liso', ROJO2);
  caja(1.72, 2.68, 0.1, 2.62, 0.13, ZR, 'liso', 0xe2e1dc);
  caja(2.68, 2.8, 0.1, 2.62, 0.12, ZR, 'liso', ROJO2);
  ventana('frente', 2.82, 3.7, 0.1, 2.62, ZR, { vidrio: VID, marco: 0xdadad6, grosor: 0.08, nx: 2 });
  ventana('frente', 3.7, 5.1, 0.1, 2.62, ZR, { vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2 });
  caja(0.4, 5.3, 2.66, 2.92, 0.08, ZR, 'liso', ROJO2);
  // door handles
  caja(1.18, 1.21, 1.0, 1.45, 0.06, ZR, 'metal', ALU);
  caja(3.32, 3.35, 1.0, 1.45, 0.06, ZR, 'metal', ALU);

  // ---------- ground floor, right of the portal ----------
  ventana('frente', 8.45, 10.92, 0.18, 2.62, ZR, { vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2 });
  caja(8.2, 11, 2.66, 2.92, 0.08, ZR, 'liso', ROJO2);

  // ---------- black entrance portal, flaring towards the top ----------
  const PZ = -0.5;
  const prisma = (pts, za, zb, mat, col) => {
    const f = pts.map(p => [p[0], p[1], za]);
    const b = pts.map(p => [p[0], p[1], zb]);
    cuad(f[0], f[1], f[2], f[3], mat, col);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad(f[i], f[j], b[j], b[i], mat, col);
    }
  };
  prisma([[5.45, 0], [5.95, 0], [5.95, 2.8], [5.32, 2.8]], PZ, ZR, 'liso', NEGRO);
  prisma([[7.6, 0], [8.1, 0], [8.23, 2.8], [7.6, 2.8]], PZ, ZR, 'liso', NEGRO);
  prisma([[5.32, 2.8], [8.23, 2.8], [8.3, 4.2], [5.25, 4.2]], PZ, ZR, 'liso', NEGRO);
  // recessed glass entrance
  caja(5.95, 7.6, 0, 0.08, -0.4, ZR, 'concreto', GRIS);
  ventana('frente', 5.95, 6.4, 0.1, 2.78, ZR, { vidrio: VID, marco: MARCO, grosor: 0.05 });
  ventana('frente', 6.4, 7.25, 0.1, 2.3, ZR, { vidrio: VID, marco: ALU, grosor: 0.07 });
  ventana('frente', 6.4, 7.25, 2.3, 2.78, ZR, { vidrio: VID, marco: MARCO, grosor: 0.05 });
  caja(7.25, 7.6, 0.08, 2.8, 0.1, ZR, 'liso', 0xd9d8d3);
  caja(6.5, 6.53, 0.95, 1.45, 0.06, ZR, 'metal', ALU);

  // logo panel with the eye
  caja(5.86, 7.7, 3.24, 4.08, PZ - 0.04, PZ, 'liso', 0xf1efea);
  aviso('frente', 5.8, 7.76, 2.94, 3.18, PZ - 0.015, 'Kra. 45 No. 93 - 45', { fondo: NEGRO, tinta: 0xffffff });
  const cx = 6.78, cy = 3.56;
  const franja = (w, yb, h, g, z, col) => {
    // curved band: parabola of half-width w and rise h, tapering to the tips
    const n = 12;
    const P = i => {
      const t = -1 + 2 * i / n, k = 1 - t * t;
      return [cx + t * w, yb + h * k, g * (0.25 + 0.75 * k)];
    };
    for (let i = 0; i < n; i++) {
      const a = P(i), b = P(i + 1);
      cuad([a[0], a[1], z], [b[0], b[1], z], [b[0], b[1] + b[2], z], [a[0], a[1] + a[2], z], 'liso', col);
    }
  };
  const disco = (r, z, col) => {
    const n = 12;
    for (let i = 0; i < n; i += 2) {
      const q = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
      cuad([cx, cy, z], q(i), q(i + 1), q(i + 2), 'liso', col);
    }
  };
  const LZ = PZ - 0.05;
  franja(0.78, 3.62, 0.27, 0.12, LZ, 0xe08a2c);
  franja(0.74, 3.6, 0.21, 0.08, LZ - 0.004, 0xb83a2a);
  franja(0.62, 3.54, 0.17, 0.05, LZ - 0.008, 0x2a1d1a);
  franja(0.62, 3.54, -0.17, 0.035, LZ - 0.008, 0x2a1d1a);
  disco(0.15, LZ - 0.012, 0x8a3b22);
  disco(0.07, LZ - 0.016, 0x101010);

  // ---------- meters and plates on the right white pier ----------
  rejilla(11.35, 11.85, 1.25, 2.25, 2, 3, (a0, a1, b0, b1) => {
    caja(a0, a1, b0, b1, -0.03, 0, 'metal', 0xbdbdb8);
    pano('frente', a0 + 0.05, a1 - 0.05, b0 + 0.08, b1 - 0.08, -0.04, 'liso', 0x55575a);
  }, { margenX: 0.03, margenY: 0.03 });

  // ---------- back facade (inferred) ----------
  rejilla(0.8, 11.2, 4.1, 5.7, 4, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
  }, { margenX: 0.4, margenY: 0 });
  ventana('fondo', 1.2, 3.0, 1.1, 2.4, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 9.0, 10.8, 1.1, 2.4, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
  caja(5.4, 6.5, 0, 2.3, ZB, ZB + 0.05, 'metal', 0x5b5d5f);

  // ---------- roof details, hidden behind the parapet ----------
  caja(4.6, 7.4, 7.7, 8.0, 8, 12, 'concreto', 0xa5a5a0);
  techo(4.7, 7.3, 8.1, 11.9, 8.02, 'vidrio', 0x5d6b73);
  caja(8.8, 10, 7.7, 8.4, 15, 16, 'metal', 0xb4b6b5);
}
