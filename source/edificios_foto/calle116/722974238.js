export const medidas = { ancho: 10.5, fondo: 24.9, alto: 7.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e1de, BL2 = 0xd6d3cf, NEG = 0x1b1b1d, GRIS = 0x8f9193, MET = 0xc9cbcc;
  const ZB = 15;      // back of the two-storey volume
  const XG = 9.25;    // right end of the gable
  const XM = 4.62;    // ridge position
  const YE = 6.15, YC = 7.5;

  // ---------- main massing ----------
  caja(0, 10.5, 0, 2.9, 1.2, ZB, 'liso', BL);
  caja(0, 10.5, 2.9, 6.1, 0, ZB, 'liso', BL);
  // front strip of the ground floor, with real recesses
  caja(0, 3.6, 0, 2.9, 0, 1.2, 'liso', BL);
  caja(5.35, 5.75, 0, 2.9, 0, 1.2, 'liso', BL);
  caja(5.75, 8.5, 0, 2.9, 0.25, 1.2, 'liso', BL);
  caja(5.75, 8.5, 2.75, 2.9, 0, 0.25, 'liso', BL);
  caja(8.5, 9.05, 0, 2.9, 0, 1.2, 'liso', BL);
  caja(9.05, 10.2, 0, 2.9, 0.15, 1.2, 'liso', BL);
  caja(9.05, 10.2, 2.5, 2.9, 0, 0.15, 'liso', BL);
  caja(10.2, 10.5, 0, 2.9, 0, 1.2, 'liso', BL);
  // soffit above the entrance
  cuad([3.6, 2.89, 0], [5.35, 2.89, 0], [5.35, 2.89, 1.2], [3.6, 2.89, 1.2], 'liso', BL2);

  // black plinth
  caja(5.35, 5.75, 0, 0.16, -0.04, 0, 'liso', NEG);
  caja(5.75, 8.5, 0, 0.3, -0.04, 0.25, 'liso', NEG);
  caja(8.5, 10.5, 0, 0.16, -0.04, 0, 'liso', NEG);

  // ---------- entrance ----------
  caja(3.6, 5.35, 0, 0.17, -0.05, 1.2, 'liso', 0x2c2b2c);
  caja(3.6, 5.35, 0.17, 0.34, 0.3, 1.2, 'liso', 0x39383a);
  ventana('frente', 3.62, 4.48, 0.34, 2.85, 1.18, {vidrio: 0x3b4240, marco: 0x222324, grosor: 0.06});
  ventana('frente', 4.48, 5.33, 0.34, 2.85, 1.18, {vidrio: 0x15181a, marco: 0x222324, grosor: 0.06});
  caja(4.4, 4.44, 1.1, 1.7, 1.06, 1.13, 'metal', MET);

  // ---------- shop window ----------
  caja(5.75, 8.5, 0.3, 0.42, -0.02, 0.25, 'liso', 0xa79c8e);
  ventana('frente', 5.75, 7.6, 0.42, 2.75, 0.24, {vidrio: 0xc3cac6, marco: 0xb9bab8, grosor: 0.05, nx: 2});
  ventana('frente', 7.6, 8.5, 0.42, 2.75, 0.24, {vidrio: 0x4b5152, marco: 0xb9bab8, grosor: 0.05, nx: 3});

  // ---------- panelled metal door ----------
  caja(9.05, 10.2, 0, 0.22, -0.06, 0.15, 'liso', 0x2a2a2b);
  pano('frente', 9.05, 10.2, 0.22, 2.5, 0.14, 'metal', 0x9b9ea0);
  caja(9.05, 9.12, 0.22, 2.5, 0.08, 0.15, 'metal', 0xb3b5b6);
  caja(10.13, 10.2, 0.22, 2.5, 0.08, 0.15, 'metal', 0xb3b5b6);
  caja(9.12, 10.13, 2.43, 2.5, 0.08, 0.15, 'metal', 0xb3b5b6);
  rejilla(9.15, 10.1, 0.27, 2.4, 4, 6, (a0, a1, y0, y1) => {
    caja(a0 + 0.025, a1 - 0.025, y0 + 0.03, y1 - 0.03, 0.105, 0.145, 'metal', 0xbfc1c2);
  });
  pano('frente', 9.5, 9.75, 2.6, 2.72, -0.012, 'liso', 0x55585a);

  // ---------- GUZATTO sign ----------
  caja(6.2, 8.1, 3.0, 3.62, -0.1, 0, 'liso', 0xd9d8d5);
  aviso('frente', 6.8, 8.02, 3.08, 3.52, -0.115, 'Guzatto', {fondo: 0xd9d8d5, tinta: 0x9a7d5c});
  const zorro = (cx, cy, s, z, col, mat) => {
    const q = (a, b, c, d) => cuad([cx + a[0]*s, cy + a[1]*s, z], [cx + b[0]*s, cy + b[1]*s, z],
      [cx + c[0]*s, cy + c[1]*s, z], [cx + d[0]*s, cy + d[1]*s, z], mat, col);
    q([-0.05, 0.1], [0.2, -0.02], [0.24, 0.24], [0.08, 0.5]);     // head and ear
    q([0.2, -0.02], [0.5, 0.02], [0.44, 0.14], [0.24, 0.24]);     // snout
    q([0.18, 0.2], [0.32, 0.18], [0.36, 0.44], [0.3, 0.36]);      // second ear
    q([-0.05, 0.1], [0.2, -0.02], [0.14, -0.3], [-0.06, -0.14]);  // neck
    q([-0.06, -0.14], [0.14, -0.3], [0.02, -0.5], [-0.18, -0.36]);// chest
    q([-0.18, -0.36], [0.02, -0.5], [-0.3, -0.4], [-0.38, -0.24]);// tail
    q([-0.38, -0.24], [-0.24, -0.26], [-0.34, 0.02], [-0.5, 0.04]);
    q([-0.5, 0.04], [-0.34, 0.02], [-0.18, 0.18], [-0.3, 0.24]);
  };
  zorro(6.53, 3.31, 0.42, -0.115, 0xa88a66, 'liso');

  // ---------- upper windows with thick black surrounds ----------
  const ventanaNegra = (x0, x1, y0, y1) => {
    const g = 0.2, s = -0.16;
    caja(x0, x1, y0, y0 + g, s, 0, 'liso', NEG);
    caja(x0, x1, y1 - g, y1, s, 0, 'liso', NEG);
    caja(x0, x0 + g, y0 + g, y1 - g, s, 0, 'liso', NEG);
    caja(x1 - g, x1, y0 + g, y1 - g, s, 0, 'liso', NEG);
    ventana('frente', x0 + g, x1 - g, y0 + g, y1 - g, -0.02, {vidrio: 0x8d9292, marco: 0xe8e8e6, grosor: 0.06, nx: 4});
    // vertical blinds seen in the panes
    const n = 20, w = (x1 - x0 - 2*g - 0.16) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + g + 0.08 + i*w;
      pano('frente', a + w*0.3, a + w*0.62, y0 + g + 0.07, y1 - g - 0.07, -0.032, 'liso', 0xbdbfbc);
    }
  };
  ventanaNegra(0.2, 2.8, 3.8, 5.42);
  ventanaNegra(6.55, 9.15, 3.8, 5.42);

  // ---------- central chamfered bay ----------
  const bx = [3.35, 3.72, 5.63, 6.0], bz = [0, -0.55, -0.55, 0];
  const Y0 = 3.05, Y1 = 3.32, Y2 = 5.28, Y3 = 5.5;
  for (let i = 0; i < 3; i++) {
    const f = (ya, yb, m, c) => cuad([bx[i], ya, bz[i]], [bx[i+1], ya, bz[i+1]], [bx[i+1], yb, bz[i+1]], [bx[i], yb, bz[i]], m, c);
    f(Y0, Y1, 'liso', NEG);
    f(Y2, Y3, 'liso', NEG);
    if (i !== 1) f(Y1, Y2, 'vidrio', 0xa9b2ae);
  }
  cuad([bx[0], Y0, 0], [bx[1], Y0, bz[1]], [bx[2], Y0, bz[2]], [bx[3], Y0, 0], 'liso', NEG);
  cuad([bx[0], Y3, 0], [bx[1], Y3, bz[1]], [bx[2], Y3, bz[2]], [bx[3], Y3, 0], 'liso', NEG);
  ventana('frente', 3.72, 5.63, Y1, Y2, -0.55, {vidrio: 0xb9c1bd, marco: 0xd2d4d2, grosor: 0.04, saliente: 0.02});
  pano('frente', 4.46, 4.9, Y1 + 0.04, Y2 - 0.12, -0.562, 'vidrio', 0x7d8786);
  caja(3.2, 3.42, Y0, Y3, -0.14, 0, 'liso', NEG);
  caja(5.93, 6.15, Y0, Y3, -0.14, 0, 'liso', NEG);

  // ---------- projecting fascia and pediment ----------
  caja(0, XG, 5.5, YE, -0.62, 0, 'liso', 0xdfdcd6);
  cuad([0, 5.495, -0.62], [XG, 5.495, -0.62], [XG, 5.495, 0], [0, 5.495, 0], 'liso', 0xc9c5bf);
  caja(0, XG, 5.5, 5.55, -0.65, -0.62, 'liso', 0x3a3938);
  caja(0, XG, 6.1, 6.16, -0.67, -0.62, 'liso', 0x77746f);
  caja(XG - 0.05, XG + 0.02, 5.5, 6.16, -0.67, 0, 'liso', 0x2a2a2a);
  const fronton = (z, c) => {
    cuad([0, YE, z], [XM, YE, z], [XM, YC, z], [XM/2, (YE + YC)/2, z], 'liso', c);
    cuad([XM, YE, z], [XG, YE, z], [(XM + XG)/2, (YE + YC)/2, z], [XM, YC, z], 'liso', c);
  };
  fronton(-0.58, 0xe0ddd7);
  fronton(ZB, BL2);
  zorro(XM, 6.78, 0.78, -0.61, 0x85888a, 'metal');
  // dark edge of the pediment
  const t = 0.07;
  cuad([0, YE - 0.02, -0.67], [XM, YC - t, -0.67], [XM, YC + 0.03, -0.67], [0, YE + 0.07, -0.67], 'liso', 0x2b2b2b);
  cuad([XG, YE - 0.02, -0.67], [XM, YC - t, -0.67], [XM, YC + 0.03, -0.67], [XG, YE + 0.07, -0.67], 'liso', 0x2b2b2b);

  // ---------- gable roof, ridge running to the back ----------
  const TE = 0x85807a;
  cuad([0, YE + 0.06, -0.67], [XM, YC + 0.02, -0.67], [XM, YC + 0.02, ZB], [0, YE + 0.06, ZB], 'concreto', TE);
  cuad([XG, YE + 0.06, -0.67], [XM, YC + 0.02, -0.67], [XM, YC + 0.02, ZB], [XG, YE + 0.06, ZB], 'concreto', TE);
  pano('izq', 0, ZB, 6.1, YE + 0.06, 0, 'liso', BL2);
  pano('der', 0, ZB, 6.1, YE + 0.06, XG, 'liso', BL2);
  caja(XM - 0.1, XM + 0.1, YC - 0.05, YC + 0.05, -0.6, ZB, 'concreto', 0x6f6b66);
  for (let k = 1; k < 10; k++) {
    const z = k * 1.5;
    cuad([0, YE + 0.075, z], [XM, YC + 0.035, z], [XM, YC + 0.035, z + 0.06], [0, YE + 0.075, z + 0.06], 'concreto', 0x6b6762);
    cuad([XG, YE + 0.075, z], [XM, YC + 0.035, z], [XM, YC + 0.035, z + 0.06], [XG, YE + 0.075, z + 0.06], 'concreto', 0x6b6762);
  }
  // flat strip at the right of the gable
  techo(XG, 10.5, 0, ZB, 6.11, 'concreto', 0x8c8883);
  caja(XG, 10.5, 6.08, 6.2, -0.06, 0.12, 'concreto', 0x9a8f80);
  caja(10.38, 10.5, 6.1, 6.2, 0.12, ZB, 'concreto', 0x9a958e);

  // ---------- cafe front with red corrugated canopy ----------
  const CX = 3.3, ZF = -1.38;
  const n = 26, w = CX / n;
  for (let i = 0; i < n; i++) {
    const a = i*w, m = a + w/2, b = a + w;
    cuad([a, 2.42, -1.5], [m, 2.47, -1.5], [m, 3.1, 0], [a, 3.05, 0], 'liso', 0xc23a44);
    cuad([m, 2.47, -1.5], [b, 2.42, -1.5], [b, 3.05, 0], [m, 3.1, 0], 'liso', 0x9c2731);
  }
  caja(0, CX, 2.3, 2.42, -1.44, ZF, 'metal', NEG);
  for (const px of [0, 1.38, 2.78, CX - 0.08]) caja(px, px + 0.08, 0, 2.4, -1.44, ZF + 0.02, 'metal', NEG);
  caja(CX - 0.08, CX, 0, 3.02, -0.08, 0, 'metal', NEG);
  caja(CX - 0.08, CX, 2.3, 2.4, ZF, 0, 'metal', NEG);
  caja(0, 2.86, 0, 0.62, ZF, -1.05, 'liso', 0x242527);
  for (let i = 0; i < 2; i++) {
    const a = 0.08 + i*1.4, b = a + 1.3;
    ventana('frente', a, b, 0.62, 1.78, ZF, {vidrio: 0x2f3a34, marco: NEG, grosor: 0.04, saliente: 0.03});
    aviso('frente', a, b, 1.78, 1.98, ZF - 0.02, i ? 'CAPPUCCINO' : 'EXPRESSO', {fondo: 0x7e8182, tinta: 0x151515});
    // plants against the glass
    for (let k = 0; k < 13; k++) {
      const c = a + 0.1 + k*0.09, h = 0.32 + ((k*7 + i*3) % 5)*0.09, d = ((k*3) % 5 - 2)*0.025;
      cuad([c - 0.025, 0.63, ZF - 0.02], [c + 0.025, 0.63, ZF - 0.02], [c + d + 0.008, 0.63 + h, ZF - 0.02], [c + d - 0.008, 0.63 + h, ZF - 0.02], 'liso', k % 2 ? 0x6f8550 : 0x4a6239);
    }
  }
  // round red OMA sign
  const ox = 0.72, oy = 1.5, r = 0.2;
  for (let k = 0; k < 6; k++) {
    const p = j => [ox + r*Math.cos(j*Math.PI/6), oy + r*Math.sin(j*Math.PI/6), ZF - 0.04];
    cuad([ox, oy, ZF - 0.04], p(2*k), p(2*k + 1), p(2*k + 2), 'liso', 0xc93c3a);
  }
  aviso('frente', ox - 0.14, ox + 0.14, oy - 0.08, oy + 0.06, ZF - 0.05, 'OMA', {fondo: 0xc93c3a, tinta: 0xffffff});
  // dark cafe side and interior backdrop
  ventana('der', ZF, -0.08, 0.62, 2.3, CX - 0.05, {vidrio: 0x25292a, marco: NEG, grosor: 0.05, saliente: 0.03, nx: 2});
  caja(CX - 0.1, CX, 0, 0.62, ZF, 0, 'liso', 0x242527);
  pano('frente', 0.05, 3.25, 0, 2.85, -0.015, 'liso', 0x1d1c1c);
  // vertical CIGARRERIA sign
  caja(2.88, 3.2, 0.5, 2.4, -1.45, ZF, 'liso', 0x161617);
  const letras = 'CIGARRERÍA';
  for (let i = 0; i < letras.length; i++) {
    const y1 = 2.36 - i*0.182;
    aviso('frente', 2.93, 3.15, y1 - 0.178, y1, -1.462, letras[i], {fondo: 0x161617, tinta: 0xf0f0ee});
  }

  // ---------- rear: single-storey annex and patio ----------
  caja(0, 6.6, 0, 3.0, ZB, 24.9, 'liso', BL2);
  caja(0, 6.6, 3.0, 3.2, 24.75, 24.9, 'concreto', 0xa8a39b);
  caja(0, 0.15, 3.0, 3.2, ZB, 24.75, 'concreto', 0xa8a39b);
  caja(6.45, 6.6, 3.0, 3.2, ZB, 24.75, 'concreto', 0xa8a39b);
  techo(0.15, 6.45, ZB, 24.75, 3.02, 'concreto', 0x86827c);
  caja(6.6, 10.5, 0, 2.5, 24.75, 24.9, 'concreto', 0xb5b0a8);
  caja(10.35, 10.5, 0, 2.5, ZB, 24.75, 'concreto', 0xb5b0a8);
  techo(6.6, 10.35, ZB, 24.75, 0.04, 'concreto', 0x8f8a83);
  // rear windows
  for (const a of [1.0, 4.2, 7.4])
    ventana('fondo', a, a + 1.9, 3.9, 5.2, ZB, {vidrio: 0x6f7a7c, marco: 0xe0e0de, nx: 3});
  ventana('fondo', 7.2, 9.6, 0.1, 2.3, ZB, {vidrio: 0x59666a, marco: 0xd0d0ce, nx: 3});
  ventana('fondo', 1.2, 2.8, 1.2, 2.3, 24.9, {vidrio: 0x6f7a7c, marco: 0xe0e0de, nx: 2});
  ventana('fondo', 3.9, 5.5, 1.2, 2.3, 24.9, {vidrio: 0x6f7a7c, marco: 0xe0e0de, nx: 2});
  for (const a of [16.5, 19.5, 22.2])
    ventana('der', a, a + 1.6, 1.0, 2.3, 6.6, {vidrio: 0x6f7a7c, marco: 0xe0e0de, nx: 2});
}
