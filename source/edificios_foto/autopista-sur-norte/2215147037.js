export const medidas = { ancho: 9.6, fondo: 23.5, alto: 7.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x55846a, VERDE_OSC = 0x34604a, BLANCO = 0xe4e5e1, GRIS = 0x9a9890;
  const CREMA = 0xcfcabb, VIDRIO = 0x5d6d74, MARCO = 0xe2e2dc, TEJA = 0x8b8780;
  const X1 = 9.5, ZF = 7.2, ZM = 7.42, ZB = 23.25, H = 6.3;

  // Paved forecourt: the facade is set back from the street line
  caja(0.02, 8.05, 0, 0.06, 0.65, ZM, 'concreto', 0x9d9b95);

  // Main two-storey volume, long and narrow
  caja(0, X1, 0, H, ZM, ZB, 'liso', CREMA);

  // Tall green side wall along the right of the forecourt
  caja(7.93, 8.09, 0, 6.6, 0.1, ZM, 'liso', VERDE);
  caja(7.89, 8.09, 6.6, 6.7, 0.1, ZM, 'concreto', 0xa9aaa2);
  caja(7.9, 7.93, 0, 0.45, 0.1, ZF, 'liso', VERDE_OSC);

  // Ground floor: green piers framing three white roller shutters
  const vanos = [[0.4, 3.0], [3.35, 5.0], [5.65, 7.65]];
  const piers = [[0, 0.4], [3.0, 3.35], [5.0, 5.65], [7.65, 7.93]];
  for (const [a, b] of piers) {
    caja(a, b, 0, 3.0, ZF, ZM, 'liso', VERDE);
    caja(a, b, 0, 0.4, ZF - 0.03, ZF, 'liso', VERDE_OSC);
  }
  for (const [a, b] of vanos) {
    pano('frente', a, b, 0.06, 3.0, ZM - 0.02, 'metal', BLANCO);
    for (let k = 0; k < 14; k++) {
      const y = 0.22 + k * 0.19;
      caja(a, b, y, y + 0.03, ZM - 0.05, ZM, 'metal', 0xbfc2bf);
    }
    caja(a, b, 2.8, 3.0, ZF + 0.04, ZM, 'metal', 0xc9ccc8);
    caja(a, a + 0.06, 0, 2.8, ZM - 0.1, ZM, 'metal', 0x8d918e);
    caja(b - 0.06, b, 0, 2.8, ZM - 0.1, ZM, 'metal', 0x8d918e);
    caja(a, b, 0.06, 0.16, ZM - 0.07, ZM, 'metal', 0x8d918e);
  }

  // Upper floor facade
  caja(0, 7.93, 3.0, 6.85, ZF, ZM, 'liso', VERDE);
  caja(7.93, X1, 3.0, 6.85, ZF + 0.02, ZM, 'liso', VERDE);
  caja(0, 7.93, 3.0, 3.22, ZF - 0.14, ZF, 'liso', VERDE_OSC);
  caja(0, 7.93, 6.85, 6.98, ZF - 0.08, ZM + 0.05, 'concreto', 0xb9bab2);
  caja(7.93, X1, 6.85, 6.98, ZF + 0.02, ZM + 0.05, 'concreto', 0xb9bab2);

  // Upper windows, aligned with the shutters
  const altas = [[0.65, 2.75, 3], [3.45, 4.9, 2], [5.7, 7.6, 3]];
  for (const [a, b, n] of altas) {
    ventana('frente', a, b, 4.1, 5.6, ZF, {vidrio: VIDRIO, marco: MARCO, nx: n, ny: 1});
    caja(a - 0.08, b + 0.08, 3.98, 4.08, ZF - 0.12, ZF, 'concreto', 0xc4c5bd);
  }

  // Side and rear parapets
  caja(0, 0.16, H, 6.85, ZM, ZB, 'liso', CREMA);
  caja(X1 - 0.16, X1, H, 6.85, ZM, ZB, 'liso', CREMA);
  caja(0.16, X1 - 0.16, H, 6.6, ZB - 0.16, ZB, 'liso', CREMA);
  caja(0, 0.2, 6.85, 6.92, ZM, ZB, 'concreto', GRIS);
  caja(X1 - 0.2, X1, 6.85, 6.92, ZM, ZB, 'concreto', GRIS);

  // Low double-pitched sheet roof behind the parapets
  const zr = 15.3, yr = 6.8, ye = H + 0.03;
  inclinado(0.16, X1 - 0.16, ye, ZM, yr, zr, 'metal', TEJA);
  inclinado(0.16, X1 - 0.16, yr, zr, ye, ZB - 0.16, 'metal', TEJA);
  caja(0.16, X1 - 0.16, yr - 0.06, yr + 0.04, zr - 0.15, zr + 0.15, 'metal', 0x74716b);
  // Roof ribs
  for (let i = 1; i < 12; i++) {
    const x = 0.16 + i * (X1 - 0.32) / 12;
    inclinado(x - 0.03, x + 0.03, ye + 0.02, ZM, yr + 0.02, zr, 'metal', 0x6f6c66);
    inclinado(x - 0.03, x + 0.03, yr + 0.02, zr, ye + 0.02, ZB - 0.16, 'metal', 0x6f6c66);
  }
  // Translucent skylights lying on the slopes
  const yf = z => ye + (yr - ye) * (z - ZM) / (zr - ZM) + 0.04;
  const yb = z => yr + (ye - yr) * (z - zr) / (ZB - 0.16 - zr) + 0.04;
  for (const x of [2.3, 6.2]) {
    inclinado(x, x + 0.9, yf(10), 10, yf(12.4), 12.4, 'vidrio', 0x9fb0b0);
    inclinado(x, x + 0.9, yb(18), 18, yb(20.4), 20.4, 'vidrio', 0x9fb0b0);
  }

  // Rear facade: plain, with modest windows and a service door
  rejilla(0.5, 9.0, 3.8, 5.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  }, {margenX: 0.5, margenY: 0.15});
  ventana('fondo', 1.0, 2.8, 1.1, 2.4, ZB, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  ventana('fondo', 6.7, 8.5, 1.1, 2.4, ZB, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  caja(4.2, 5.2, 0, 2.2, ZB, ZB + 0.05, 'metal', VERDE_OSC);
  caja(0, X1, 3.0, 3.15, ZB, ZB + 0.04, 'concreto', GRIS);

  // Blank party walls with exposed slab lines and base
  pano('izq', ZM, ZB, 3.0, 3.18, -0.005 + 0.005, 'concreto', GRIS);
  caja(X1, X1 + 0.02, 3.0, 3.18, ZM, 15, 'concreto', GRIS);
}
