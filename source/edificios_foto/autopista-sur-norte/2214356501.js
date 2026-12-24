export const medidas = { ancho: 13.4, fondo: 32.0, alto: 9.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.4, B = 31.9;
  const NEGRO = 0x24252a, NERV = 0x303138, REMATE = 0x34383e, BLANCO = 0xd6d5cf;
  const MURO = 0xc9c7c0, OSC = 0x1b1d20, VID = 0x2c3638, MARCO = 0x1d1f22;
  const LONA = 0xe4e4e8, AZUL = 0x24429a, NAR = 0xe98250;

  // ---------- Main volumes (entrance recess between x=5.3 and x=8.65) ----------
  caja(0, W, 0, 7.2, 2.3, B, 'concreto', MURO);
  caja(0, 5.3, 0, 3.6, 0.3, 2.3, 'liso', OSC);
  caja(8.65, W, 0, 3.6, 0.3, 2.3, 'liso', OSC);
  caja(0, W, 3.6, 7.2, 0.3, 2.3, 'liso', OSC);
  // light party walls covering the front side returns
  pano('izq', 0.3, 2.3, 0, 7.2, 0, 'concreto', MURO);
  pano('der', 0.3, 2.3, 0, 7.2, W, 'concreto', MURO);

  // ---------- Low gabled roof with skylights ----------
  const zr = 16, yr = 8.2, ye = 7.22;
  inclinado(0, W, ye, 0.6, yr, zr, 'metal', 0x8b8f91);
  inclinado(0, W, yr, zr, ye, B, 'metal', 0x858a8c);
  for (const x of [0, W]) {
    cuad([x, 7.2, 0.6], [x, yr, zr - 0.05], [x, yr, zr + 0.05], [x, 7.2, B], 'concreto', MURO);
  }
  caja(0, W, yr - 0.06, yr + 0.06, zr - 0.2, zr + 0.2, 'metal', 0x767b7e);
  const yf = z => ye + (yr - ye) * (z - 0.6) / (zr - 0.6);
  const yb = z => yr + (ye - yr) * (z - zr) / (B - zr);
  for (let i = 0; i < 6; i++) {
    const x = 1.1 + i * 2.1;
    inclinado(x, x + 0.7, yf(2.5) + 0.04, 2.5, yf(14) + 0.04, 14, 'vidrio', 0xc3d0d4);
    inclinado(x, x + 0.7, yb(18) + 0.04, 18, yb(29.5) + 0.04, 29.5, 'vidrio', 0xc3d0d4);
  }
  // rear gutter
  caja(0, W, 7.08, 7.26, B - 0.15, 31.98, 'metal', 0x6d7174);

  // ---------- Black corrugated fascia ----------
  caja(0, W, 5.65, 8.5, -0.3, 0.6, 'metal', NEGRO);
  for (let i = 0; i < 67; i++) {
    const x = 0.06 + i * 0.2;
    caja(x, x + 0.08, 5.74, 8.42, -0.33, -0.3, 'metal', NERV);
  }
  caja(0, W, 5.65, 5.74, -0.36, -0.3, 'metal', 0x17181b);
  caja(0, W, 8.42, 8.5, -0.38, -0.3, 'metal', 0x484c52);
  caja(0, W, 8.5, 9.0, -0.22, 0.6, 'metal', REMATE);
  caja(0, W, 8.96, 9.03, -0.26, 0.64, 'metal', 0x41464c);
  // fence posts and wire on the parapet
  for (let i = 0; i < 7; i++) {
    const x = 0.2 + i * 2.15;
    caja(x, x + 0.04, 9.0, 9.35, 0.1, 0.14, 'metal', 0x4a4d50);
  }
  caja(0.2, 13.14, 9.27, 9.285, 0.112, 0.127, 'metal', 0x4a4d50);

  // ---------- White columns and blue pilaster ----------
  for (const [a, b] of [[1.75, 2.2], [11.75, 12.25]]) {
    caja(a, b, 0, 5.65, -0.05, 0.3, 'concreto', BLANCO);
    for (let k = 1; k < 9; k++) {
      pano('frente', a, b, k * 0.62, k * 0.62 + 0.015, -0.056, 'liso', 0xaaa9a3);
    }
  }
  caja(11.36, 11.75, 0, 3.6, 0.0, 0.3, 'liso', 0x1f43b0);

  // ---------- Base kerb ----------
  caja(0, 5.3, 0, 0.12, 0.05, 0.3, 'concreto', 0x9b9a94);
  caja(8.65, W, 0, 0.12, 0.05, 0.3, 'concreto', 0x9b9a94);

  const op = (nx, ny) => ({ vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.06, nx, ny });
  const p = 0.28;

  // ---------- Left bay: full-height glazing ----------
  ventana('frente', 0, 1.75, 0.12, 2.9, p, op(1, 1));
  ventana('frente', 0, 1.75, 2.9, 3.95, p, op(1, 1));
  ventana('frente', 0, 1.75, 3.95, 5.1, p, op(1, 1));
  ventana('frente', 0, 1.75, 5.1, 5.65, p, op(1, 1));
  caja(0, 1.75, 3.9, 4.0, 0.16, 0.3, 'metal', 0x8d9291);

  // ---------- Central bay ----------
  ventana('frente', 2.2, 5.05, 5.06, 5.65, p, op(1, 1));
  ventana('frente', 5.05, 8.4, 5.06, 5.65, p, op(1, 1));
  ventana('frente', 8.4, 11.75, 5.06, 5.65, p, op(1, 1));
  ventana('frente', 2.2, 5.3, 0.12, 2.9, p, op(2, 1));
  ventana('frente', 2.2, 5.3, 2.9, 3.6, p, op(2, 1));
  ventana('frente', 8.65, 11.36, 0.12, 2.9, p, op(1, 1));
  ventana('frente', 8.65, 11.36, 2.9, 3.6, p, op(1, 1));

  // open entrance: recessed dark glazing, floor and jambs
  techo(5.3, 8.65, 0.1, 2.3, 0.03, 'concreto', 0x55565a);
  ventana('frente', 5.3, 8.65, 0.04, 3.6, 2.28,
    { vidrio: 0x14181a, marco: 0x15171a, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1 });
  caja(5.24, 5.34, 0, 3.6, 0.14, 0.34, 'metal', MARCO);
  caja(8.6, 8.7, 0, 3.6, 0.14, 0.34, 'metal', MARCO);
  // small house-number plate
  aviso('frente', 4.8, 5.15, 2.92, 3.08, 0.19, '53', { fondo: 0xb9c4c2, tinta: 0x222222 });

  // ---------- MASSY MOTORS banner ----------
  caja(2.2, 11.72, 3.6, 5.06, -0.12, 0.3, 'liso', LONA);
  aviso('frente', 4.4, 6.85, 3.98, 4.72, -0.135, 'MASSY', { fondo: LONA, tinta: 0x263f8f });
  aviso('frente', 7.2, 10.3, 3.98, 4.72, -0.135, 'MOTORS', { fondo: LONA, tinta: NAR });
  pano('frente', 7.0, 7.02, 4.0, 4.7, -0.135, 'liso', 0xc3b9b8);
  // folded M logo
  const z = -0.14;
  const q = (a, b, c, d, col) =>
    cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  q([3.5, 4.72], [3.68, 4.72], [3.98, 4.42], [3.8, 4.3], 0x263f8f);
  q([3.5, 4.72], [3.8, 4.3], [3.7, 4.22], [3.5, 4.36], 0x2f55b5);
  q([4.3, 4.72], [4.12, 4.72], [3.72, 4.32], [3.88, 4.2], 0xf0c04c);
  q([4.3, 4.72], [4.02, 4.32], [4.12, 4.24], [4.3, 4.36], 0xe9a94a);
  q([3.5, 4.32], [3.7, 4.18], [3.78, 4.12], [3.5, 3.95], NAR);
  q([3.88, 4.18], [4.12, 4.2], [4.3, 3.95], [4.1, 3.95], 0x5b9bd8);
  q([4.12, 4.2], [4.3, 4.32], [4.3, 3.95], [4.22, 4.0], 0x2f62bd);

  // ---------- Right bay: used-vehicles sign ----------
  ventana('frente', 12.25, W, 5.1, 5.65, p, op(1, 1));
  ventana('frente', 12.25, W, 0.12, 2.9, p, op(1, 1));
  ventana('frente', 12.25, W, 2.9, 3.6, p, op(1, 1));
  caja(12.25, W, 4.38, 5.1, -0.03, 0.3, 'liso', AZUL);
  caja(12.25, W, 3.6, 4.38, -0.03, 0.3, 'liso', NAR);
  aviso('frente', 12.28, 13.37, 4.5, 4.98, -0.045, 'VEHÍCULOS USADOS', { fondo: AZUL, tinta: 0xffffff });
  aviso('frente', 12.28, 13.37, 4.0, 4.28, -0.045, 'Pruébalo antes', { fondo: NAR, tinta: 0xffffff });
  aviso('frente', 12.28, 13.37, 3.69, 3.97, -0.045, 'de comprarlo', { fondo: NAR, tinta: 0xffffff });

  // ---------- Party walls: subtle pilasters flush with the lot ----------
  for (let i = 0; i < 6; i++) {
    const a = 2.6 + i * 5.75;
    pano('izq', a, a + 0.35, 0, 7.2, 0, 'concreto', 0xb5b3ac);
    pano('der', a, a + 0.35, 0, 7.2, W, 'concreto', 0xb5b3ac);
  }

  // ---------- Back facade ----------
  rejilla(0.6, 12.8, 4.9, 6.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B + 0.01,
      { vidrio: 0x4a575b, marco: 0x55595c, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1 });
  }, { margenX: 0.35, margenY: 0.1 });
  pano('fondo', 5.0, 8.4, 0, 3.4, B + 0.03, 'metal', 0x777c7f);
  for (let k = 1; k < 11; k++) {
    pano('fondo', 5.0, 8.4, k * 0.31, k * 0.31 + 0.03, B + 0.045, 'metal', 0x5c6164);
  }
  pano('fondo', 10.4, 11.4, 0, 2.2, B + 0.03, 'metal', 0x4b5053);
}
