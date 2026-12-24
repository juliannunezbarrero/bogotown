export const medidas = { ancho: 21.0, fondo: 33.6, alto: 27.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xc6a182, B2 = 0xb27f60, CON = 0xa9a698, DARK = 0x55483f;
  const VID = 0x3c4850, MAR = 0x2c2b2a, WOOD = 0x80583c, WOOD2 = 0x694530, REJ = 0x303236;
  const X0 = 6.4, X1 = 20.85, ZF = 1.5, ZR = 3.2, ZM = 20, ZB = 27, H = 26.1, TOP = 27;
  const F = k => 3.3 + (k - 2) * 2.85;
  const W = 3.35, G = 0.85, M = 1.35;
  const bx = i => X0 + M + i * (W + G);
  const xa = X0 + M, xb = X1 - M;
  // ceiling seen from the street
  const cielo = (a, b, y, z0, z1, c) =>
    cuad([a, y, z0], [b, y, z0], [b, y, z1], [a, y, z1], 'liso', c);

  // ---------- MASSING ----------
  caja(X0, X1, 3.0, H, ZR, ZM, 'ladrillo', B);
  caja(X0, X1, 0, 3.0, 5.2, ZM, 'ladrillo', B2);
  caja(X0, X1, 0, F(8), ZM, ZB, 'ladrillo', B);
  caja(X0, X1, 0, 6.15, ZB, 33.1, 'ladrillo', B2);

  // ---------- FRONT LATTICE ----------
  caja(X0, xa, 0, TOP, ZF, ZR, 'ladrillo', B);
  caja(xb, X1, 0, TOP, ZF, ZR, 'ladrillo', B);
  for (let i = 0; i < 2; i++)
    caja(bx(i) + W, bx(i + 1), 4.2, F(8) + 0.25, ZF, ZR, 'ladrillo', B);
  const opB = k => k === 2 ? 4.2 : F(k) + 0.25;
  const opT = k => F(k) + 2.35;
  for (let k = 2; k <= 7; k++) {
    for (let i = 0; i < 3; i++) {
      const a = bx(i), b = a + W, y0 = opB(k), y1 = opT(k);
      caja(a, b, y1, F(k + 1) + 0.25, ZF, ZR, 'ladrillo', B);
      cielo(a, b, y1 - 0.01, ZF + 0.02, ZR, DARK);
      pano('frente', a, b, y0, y1, ZR - 0.01, 'ladrillo', 0x9b7a62);
      ventana('frente', a + 0.3, b - 0.15, y0 + 0.03, y1 - 0.15, ZR - 0.02,
        { vidrio: VID, marco: MAR, nx: 3, ny: 1 });
      caja(a, b, y1 - 0.02, y1 + 0.08, ZF - 0.03, ZF, 'liso', 0x8a7768);
      if (k > 2) {
        for (let r = 0; r < 3; r++)
          caja(a, b, y0 + 0.16 + r * 0.17, y0 + 0.2 + r * 0.17, ZF + 0.1, ZF + 0.14, 'metal', REJ);
        for (let r = 0; r < 3; r++) {
          const px = a + 0.05 + r * (W - 0.14) / 2;
          caja(px, px + 0.04, y0, y0 + 0.56, ZF + 0.14, ZF + 0.18, 'metal', REJ);
        }
      }
    }
  }

  // ---------- TOP TWO FLOORS: full-width terraces ----------
  const a8 = F(8) + 0.25, t8 = F(8) + 2.15, b9 = F(9) + 0.65, t9 = F(9) + 2.3;
  caja(xa, xb, t8, b9, ZF + 0.02, ZR, 'concreto', 0xb9b5a5);
  caja(xa, xb, t9, TOP, ZF, ZR, 'ladrillo', B);
  cielo(xa, xb, t8 - 0.01, ZF + 0.03, ZR, DARK);
  cielo(xa, xb, t9 - 0.01, ZF + 0.02, ZR, DARK);
  for (const [y0, y1] of [[a8, t8], [b9, t9]]) {
    pano('frente', xa, xb, y0, y1, ZR - 0.01, 'liso', 0x7d6555);
    for (let i = 0; i < 3; i++) {
      const s = (xb - xa) / 3;
      ventana('frente', xa + i * s + 0.15, xa + (i + 1) * s - 0.15, y0 + 0.04, y1 - 0.12, ZR - 0.02,
        { vidrio: VID, marco: MAR, nx: 3, ny: 1 });
    }
  }
  baranda('frente', xa, xb, a8, ZF + 0.12, { alto: 0.5, color: REJ, cada: 0.6 });

  // ---------- GROUND FLOOR ----------
  // porch paving, reaching the front line of the lot
  caja(6.45, 14.95, 0, 0.1, 0.25, ZF, 'ladrillo', 0xa8694d);
  caja(xa, xb, 0, 0.1, ZF, 5.2, 'ladrillo', 0xa8694d);
  // long concrete beam / second-floor parapet
  caja(xa, X1 - 0.3, 2.95, 4.2, ZF - 0.12, ZR, 'concreto', CON);
  cielo(xa, xb, 2.94, ZF - 0.1, 5.2, 0x6b625a);
  // service door
  ventana('frente', 8.0, 9.2, 0.1, 2.6, 5.18, { vidrio: 0x23282b, marco: MAR, nx: 1, ny: 1 });
  // brick pier beside the lobby
  caja(9.3, 10.3, 0.1, 2.95, 3.6, 5.2, 'ladrillo', B2);
  // glazed lobby
  caja(10.3, 16.4, 0.1, 2.95, 4.0, 5.2, 'liso', 0x4a3a32);
  ventana('frente', 10.35, 12.2, 0.12, 2.85, 3.99, { vidrio: 0x2f3a40, marco: MAR, nx: 2, ny: 1 });
  ventana('frente', 12.2, 16.35, 0.12, 2.85, 3.99, { vidrio: 0x2f3a40, marco: MAR, nx: 3, ny: 1 });
  caja(12.0, 12.05, 0.9, 1.7, 3.88, 3.99, 'metal', 0xb8babb);
  // free pier right of the lobby, then the open porch
  caja(16.4, 17.0, 0.1, 2.95, 2.1, 5.2, 'ladrillo', B);
  pano('frente', 17.7, 18.7, 0.1, 2.35, 5.18, 'liso', 0x6e2f28);
  // vent grille on the left pier
  pano('frente', 6.75, 7.4, 0.3, 0.75, ZF - 0.01, 'metal', 0x2e2a27);

  // ---------- GARAGE WING (left, set back) ----------
  const GZ = 7.45;
  caja(0.25, X0, 2.95, 4.3, GZ, 33.1, 'ladrillo', B2);
  caja(0.25, X0, 0, 2.95, GZ + 0.35, 33.1, 'ladrillo', B2);
  caja(0.25, 0.85, 0, 2.95, GZ, GZ + 0.35, 'ladrillo', B2);
  caja(6.0, X0, 0, 2.95, GZ, GZ + 0.35, 'ladrillo', B2);
  caja(0.25, 0.6, 4.3, 5.3, GZ, 11.5, 'ladrillo', B2);
  cielo(0.85, 6.0, 2.94, GZ, GZ + 0.35, 0x3a322c);
  // timber slat door, two leaves
  pano('frente', 0.85, 6.0, 0, 2.95, GZ + 0.34, 'liso', 0x2a1f18);
  for (let r = 0; r < 16; r++) {
    const y = 0.08 + r * 0.177;
    const c = r % 3 === 0 ? WOOD2 : (r % 3 === 1 ? WOOD : 0x8d6547);
    caja(0.92, 3.4, y, y + 0.145, GZ + 0.26, GZ + 0.34, 'liso', c);
    caja(3.45, 5.93, y, y + 0.145, GZ + 0.26, GZ + 0.34, 'liso', r % 2 ? WOOD : WOOD2);
  }
  caja(0.85, 6.0, 2.85, 2.95, GZ + 0.2, GZ + 0.34, 'metal', MAR);
  // planter and terrace over the garage
  caja(0.6, X0, 4.3, 4.6, GZ + 0.1, GZ + 0.9, 'concreto', CON);
  caja(0.7, X0, 4.6, 4.95, GZ + 0.25, GZ + 0.8, 'liso', 0x5c6b3c);
  caja(0.6, X0, 4.3, 7.2, 11.5, 30, 'ladrillo', B2);
  caja(0.5, X0, 7.2, 7.45, 11.3, 30, 'concreto', CON);
  ventana('frente', 1.2, 5.8, 4.4, 6.8, 11.5, { vidrio: VID, marco: MAR, nx: 4, ny: 1 });
  baranda('frente', 0.6, X0 - 0.05, 7.45, 11.4, { alto: 0.95, color: 0x8b9294, vidrio: 0xa9bcc0 });

  // ---------- SIDES: square windows and tiny scattered openings ----------
  const lado = (cara, p, s) => {
    const out = (e) => p + s * e;
    const vc = { vidrio: 0x47545b, marco: 0x4a4038, nx: 1, ny: 1 };
    const minY = cara === 'izq' ? 7.6 : 3.5;
    for (let k = 3; k <= 9; k++) {
      const y = F(k) + 0.8;
      if (y < minY) continue;
      const pair = k === 4 || k === 5 || k >= 7;
      if (pair) {
        ventana(cara, 6.4, 7.7, y, y + 1.55, p, vc);
        if (k !== 8) ventana(cara, 10.6, 11.9, y, y + 1.55, p, vc);
      }
      if (k === 4) {
        for (const z of [6.4, 10.6]) {
          const q = out(0.08);
          caja(Math.min(p, q), Math.max(p, q), y + 1.6, F(5) + 0.75, z, z + 1.3, 'concreto', 0xb5a78f);
        }
      }
      // small square holes
      const zs = k % 2 ? [9.1, 13.6, 17.2] : [13.6, 15.4, 18.6];
      for (const z of zs)
        ventana(cara, z, z + 0.5, y + 0.7, y + 1.2, p, { vidrio: 0x2c3135, marco: 0x5a4a3f, grosor: 0.05, saliente: 0.03 });
      if (k <= 7)
        ventana(cara, 22.4, 23.8, y, y + 1.45, p, { vidrio: 0x47545b, marco: 0x4a4038, nx: 2, ny: 1 });
    }
  };
  lado('der', X1, 1);
  lado('izq', X0, -1);

  // ---------- BACK ----------
  for (let k = 3; k <= 7; k++)
    for (let i = 0; i < 3; i++)
      ventana('fondo', bx(i) + 0.3, bx(i) + W - 0.3, F(k) + 0.75, F(k) + 2.3, ZB,
        { vidrio: VID, marco: MAR, nx: 3, ny: 1 });
  for (let k = 8; k <= 9; k++)
    for (let i = 0; i < 3; i++)
      ventana('fondo', bx(i) + 0.2, bx(i) + W - 0.2, F(k) + 0.3, F(k) + 2.3, ZM,
        { vidrio: VID, marco: MAR, nx: 3, ny: 1 });
  for (let i = 0; i < 3; i++)
    ventana('fondo', bx(i) + 0.3, bx(i) + W - 0.3, 3.9, 5.4, 33.1,
      { vidrio: VID, marco: MAR, nx: 2, ny: 1 });

  // ---------- ROOFS ----------
  caja(X0, X0 + 0.25, H, TOP, ZR, ZM, 'ladrillo', B);
  caja(X1 - 0.25, X1, H, TOP, ZR, ZM, 'ladrillo', B);
  caja(X0 + 0.25, X1 - 0.25, H, TOP, ZM - 0.25, ZM, 'ladrillo', B);
  techo(X0 + 0.25, X1 - 0.25, ZR, ZM - 0.25, H + 0.02, 'concreto', 0x8f8b83);
  // lift / machine room
  caja(11, 16, H, 27.8, 10, 15, 'ladrillo', B2);
  caja(10.95, 16.05, 27.8, 27.9, 9.95, 15.05, 'concreto', CON);
  // low rail at the top left corner
  baranda('frente', X0 + 0.1, X0 + 5, TOP, ZF + 0.3, { alto: 0.45, color: 0x55585a, cada: 0.8 });
  // rear terrace over the lower back volume
  techo(X0, X1, ZM, ZB, F(8) + 0.02, 'concreto', 0x8f8b83);
  baranda('fondo', X0 + 0.05, X1 - 0.05, F(8), ZB - 0.1, { alto: 1, color: REJ, cada: 0.4 });
  baranda('der', ZM, ZB - 0.1, F(8), X1 - 0.1, { alto: 1, color: REJ, cada: 0.4 });
  baranda('izq', ZM, ZB - 0.1, F(8), X0 + 0.1, { alto: 1, color: REJ, cada: 0.4 });
  techo(X0, X1, ZB, 33.1, 6.17, 'concreto', 0x8f8b83);
}
