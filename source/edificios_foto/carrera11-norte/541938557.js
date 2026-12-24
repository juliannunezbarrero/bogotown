export const medidas = { ancho: 24.8, fondo: 8.6, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x17171a, NEGRO2 = 0x222226, VERDE = 0x4a7d4c, VERDE_OSC = 0x376239;
  const BLANCO = 0xdcdcd8, GRIS = 0x8d9190, VIDRIO = 0x3c4a54, MARCO = 0x2e2f33;
  const ZF = 0.2, BASE = 4.1, SUBE = 0.06;

  // ---------- Main volumes ----------
  caja(0.15, 6.7, 0, BASE, ZF, 4.25, 'liso', NEGRO);
  caja(6.7, 22.8, 0, BASE, ZF, 8.55, 'liso', NEGRO);
  caja(22.8, 24.72, 0, 3.2, 0.3, 8.5, 'liso', NEGRO2);

  // ---------- Zigzag roof: [x0, y0, x1, y1, back z] ----------
  const tramos = [
    [0.15, 5.3, 6.7, 4.4, 4.25],
    [6.7, 4.4, 8.6, 5.1, 8.55],
    [8.6, 5.1, 14.6, 4.2, 8.55],
    [14.6, 4.2, 19.3, 5.5, 8.55],
    [19.3, 5.5, 22.8, 4.35, 8.55]
  ];
  const alza = (y, z) => y + (z - ZF) * SUBE;
  for (const [x0, y0, x1, y1, zb] of tramos) {
    const p = 0.12, zi = ZF + 0.16;
    // black front wall following the roof line, with its parapet
    cuad([x0, BASE, ZF], [x1, BASE, ZF], [x1, y1 + p, ZF], [x0, y0 + p, ZF], 'liso', NEGRO);
    cuad([x0, y0 + p, ZF], [x1, y1 + p, ZF], [x1, y1 + p, zi], [x0, y0 + p, zi], 'liso', 0x3a3b3e);
    cuad([x0, BASE, zi], [x1, BASE, zi], [x1, y1 + p, zi], [x0, y0 + p, zi], 'liso', NEGRO);
    // back wall
    cuad([x0, BASE, zb], [x1, BASE, zb], [x1, alza(y1, zb), zb], [x0, alza(y0, zb), zb], 'liso', NEGRO2);
    // green sheet
    cuad([x0, y0, ZF], [x1, y1, ZF], [x1, alza(y1, zb), zb], [x0, alza(y0, zb), zb], 'metal', VERDE);
    // corrugation ribs running down the slope
    for (let z = 0.55; z < zb - 0.1; z += 0.38) {
      cuad([x0, alza(y0, z) + 0.02, z], [x1, alza(y1, z) + 0.02, z],
           [x1, alza(y1, z + 0.07) + 0.02, z + 0.07], [x0, alza(y0, z + 0.07) + 0.02, z + 0.07], 'metal', VERDE_OSC);
    }
    // sheet overlaps
    for (let k = 1; k < 3; k++) {
      const t = k / 3, xa = x0 + (x1 - x0) * t, ya = y0 + (y1 - y0) * t;
      const m = (y1 - y0) / (x1 - x0);
      cuad([xa, ya + 0.03, ZF + 0.17], [xa + 0.06, ya + 0.06 * m + 0.03, ZF + 0.17],
           [xa + 0.06, alza(ya + 0.06 * m, zb) + 0.03, zb], [xa, alza(ya, zb) + 0.03, zb], 'metal', VERDE_OSC);
    }
  }

  // side closures up to the roof
  cuad([0.15, BASE, ZF], [0.15, BASE, 4.25], [0.15, alza(5.3, 4.25), 4.25], [0.15, 5.42, ZF], 'liso', NEGRO);
  cuad([6.7, BASE, ZF], [6.7, BASE, 8.55], [6.7, alza(4.4, 8.55), 8.55], [6.7, 4.4, ZF], 'liso', NEGRO2);
  cuad([22.8, BASE, ZF], [22.8, BASE, 8.55], [22.8, alza(4.35, 8.55), 8.55], [22.8, 4.47, ZF], 'liso', NEGRO);

  // patch laid on part of a slope
  const parche = (i, xa, xb, za, zb, dy, color) => {
    const [x0, y0, x1, y1] = tramos[i];
    const h = x => y0 + (y1 - y0) * (x - x0) / (x1 - x0);
    cuad([xa, alza(h(xa), za) + dy, za], [xb, alza(h(xb), za) + dy, za],
         [xb, alza(h(xb), zb) + dy, zb], [xa, alza(h(xa), zb) + dy, zb], 'metal', color);
  };
  // grey valley gutter
  parche(2, 14.0, 14.6, 0.4, 8.5, 0.045, 0x5f6b65);
  parche(3, 14.6, 14.95, 0.4, 8.5, 0.045, 0x5f6b65);
  // pale sheets and skylights
  parche(2, 11.6, 13.9, 0.4, 1.1, 0.05, 0xc9cecb);
  parche(4, 20.5, 21.2, 5.2, 6.0, 0.05, 0xc4d2c8);
  parche(3, 16.2, 17.6, 6.2, 7.0, 0.05, 0xb9c6bc);
  // ridge caps
  parche(1, 8.4, 8.6, 0.4, 8.5, 0.05, 0x5a8d5b);
  parche(2, 8.6, 8.8, 0.4, 8.5, 0.05, 0x5a8d5b);
  parche(3, 19.1, 19.3, 0.4, 8.5, 0.05, 0x5a8d5b);
  parche(4, 19.3, 19.5, 0.4, 8.5, 0.05, 0x5a8d5b);
  // white flashing on the right edge
  parche(4, 22.55, 22.8, 0.4, 8.5, 0.06, BLANCO);

  // ---------- Low lean-to on the side street ----------
  const lx0 = 22.8, lx1 = 24.75, ly0 = 3.95, ly1 = 3.25;
  cuad([lx0, 3.2, 0.3], [24.72, 3.2, 0.3], [24.72, ly1, 0.3], [lx0, ly0, 0.3], 'liso', NEGRO2);
  cuad([lx0, 3.2, 8.5], [24.72, 3.2, 8.5], [24.72, ly1, 8.5], [lx0, ly0, 8.5], 'liso', NEGRO2);
  const colores = [0xd5d8d6, 0xc7cdcb, 0x899a98, 0x7d908e, 0x93a19e, 0x82938f];
  for (let i = 0; i < 6; i++) {
    const za = 0.25 + i * 1.38, zb = za + 1.38;
    cuad([lx0, ly0, za], [lx1, ly1, za], [lx1, ly1, zb], [lx0, ly0, zb], 'metal', colores[i]);
    cuad([lx0, ly0 + 0.02, za], [lx1, ly1 + 0.02, za], [lx1, ly1 + 0.02, za + 0.06], [lx0, ly0 + 0.02, za + 0.06], 'metal', 0x6c7775);
  }
  caja(24.68, 24.78, 3.15, 3.27, 0.25, 8.53, 'metal', BLANCO);

  // ---------- Sloping ledge on the black facade ----------
  cuad([7.0, 4.42, 0.12], [14.4, 3.72, 0.12], [14.4, 3.72, ZF], [7.0, 4.42, ZF], 'concreto', 0x77787a);
  cuad([7.0, 4.32, 0.12], [14.4, 3.62, 0.12], [14.4, 3.72, 0.12], [7.0, 4.42, 0.12], 'concreto', 0x55565a);
  cuad([7.0, 4.32, 0.12], [14.4, 3.62, 0.12], [14.4, 3.62, ZF], [7.0, 4.32, ZF], 'liso', NEGRO2);
  // vertical wall joints
  for (const x of [6.7, 14.6]) caja(x - 0.05, x + 0.05, 0, 4.2, 0.14, 0.25, 'liso', 0x29292d);
  // plinth
  caja(0.2, 22.8, 0, 0.3, 0.14, 0.25, 'concreto', 0x3b3b3d);

  // ---------- Ground floor ----------
  const op = { vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1 };
  ventana('frente', 1.3, 3.2, 1.1, 2.5, ZF, op);
  ventana('frente', 4.0, 5.9, 1.1, 2.5, ZF, op);
  ventana('frente', 7.6, 9.6, 1.1, 2.5, ZF, op);
  ventana('frente', 12.2, 14.1, 1.1, 2.5, ZF, op);
  ventana('frente', 19.8, 21.9, 1.1, 2.5, ZF, op);
  // entrance
  caja(10.25, 11.55, 0, 2.6, 0.13, 0.25, 'metal', 0x3a3b3f);
  ventana('frente', 10.35, 11.45, 0.3, 2.5, 0.13, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  caja(10.1, 11.7, 2.65, 2.75, -0.45, 0.25, 'metal', 0x303136);
  // roller shutter
  caja(15.3, 18.9, 0, 3.05, 0.13, 0.25, 'metal', 0x2b2c30);
  pano('frente', 15.45, 18.75, 0.05, 2.9, 0.12, 'metal', 0x4b4d51);
  for (let i = 1; i < 12; i++) caja(15.45, 18.75, i * 0.24, i * 0.24 + 0.03, 0.09, 0.14, 'metal', 0x37393d);

  // white poster at the left end
  caja(0.3, 1.05, 2.9, 4.5, 0.15, 0.24, 'liso', 0xd9dcd6);
  pano('frente', 0.4, 0.95, 3.8, 4.35, 0.14, 'liso', 0x8fa595);
  for (let i = 0; i < 4; i++) pano('frente', 0.42, 0.93, 3.05 + i * 0.17, 3.11 + i * 0.17, 0.14, 'liso', 0x7a807c);

  // security cameras
  for (const [x, y] of [[13.5, 3.35], [22.35, 3.95]]) {
    caja(x, x + 0.1, y, y + 0.1, -0.05, 0.22, 'metal', BLANCO);
    caja(x - 0.18, x + 0.14, y - 0.08, y + 0.06, -0.18, -0.03, 'liso', 0xeeeeea);
  }

  // ---------- Side street face ----------
  ventana('der', 0.9, 2.5, 1.1, 2.4, 24.72, { vidrio: VIDRIO, marco: MARCO, nx: 2, saliente: 0.04 });
  ventana('der', 6.5, 8.0, 1.1, 2.4, 24.72, { vidrio: VIDRIO, marco: MARCO, nx: 2, saliente: 0.04 });
  pano('der', 3.2, 5.8, 0.05, 2.7, 24.75, 'metal', 0x55585c);
  for (let i = 1; i < 11; i++) pano('der', 3.2, 5.8, i * 0.24, i * 0.24 + 0.03, 24.765, 'metal', 0x37393d);

  // ---------- White masonry pedestal and water tank ----------
  caja(17.6, 19.3, 4.75, 6.25, 0.15, 1.5, 'concreto', BLANCO);
  caja(18.8, 20.1, 4.8, 7.2, 0.45, 1.95, 'concreto', 0xe4e4e0);
  caja(17.5, 18.0, 6.25, 6.5, 0.2, 1.2, 'concreto', 0xcfcfca);
  const cx = 19.5, cz = 1.2, N = 14;
  const anillo = (r0, y0, r1, y1, color) => {
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)], [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)], [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], 'liso', color);
    }
  };
  anillo(0.58, 7.2, 0.7, 8.3, 0x141416);
  anillo(0.76, 8.3, 0.76, 8.5, 0x202023);
  anillo(0.7, 8.3, 0.76, 8.3, 0x202023);
  anillo(0.76, 8.5, 0.2, 8.66, 0x1b1b1e);
  anillo(0.2, 8.66, 0.01, 8.68, 0x242427);
  aviso('frente', 19.0, 20.0, 8.08, 8.3, 0.48, 'COLEMPAQUES', { fondo: 0x141416, tinta: 0xdfe5df });
  // tank pipe
  caja(20.1, 20.16, 4.9, 7.5, 1.1, 1.16, 'metal', 0xd0d0cc);
  caja(20.0, 20.16, 7.44, 7.5, 1.1, 1.16, 'metal', 0xd0d0cc);

  // electrical service masts on the right slope
  for (const [x, z] of [[21.2, 1.6], [21.9, 2.0]]) {
    caja(x, x + 0.06, 4.5, 5.75, z, z + 0.06, 'metal', 0x2f3033);
    caja(x - 0.25, x + 0.31, 5.45, 5.5, z, z + 0.06, 'metal', 0x2f3033);
    caja(x - 0.25, x - 0.2, 5.45, 5.65, z, z + 0.06, 'metal', 0x2f3033);
    caja(x + 0.26, x + 0.31, 5.45, 5.65, z, z + 0.06, 'metal', 0x2f3033);
  }

  // ---------- Back: blank party wall with small high vents ----------
  for (const x of [9.0, 13.5, 18.0]) {
    ventana('fondo', x, x + 1.2, 2.6, 3.3, 8.55, { vidrio: VIDRIO, marco: GRIS, nx: 2, saliente: 0.03 });
  }
}
