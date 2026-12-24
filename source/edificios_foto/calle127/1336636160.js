export const medidas = { ancho: 77.3, fondo: 21.2, alto: 18.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9694c, LAD2 = 0xb27254, LADO = 0x8f573f;
  const CON = 0xb3a797, ZOC = 0x7d6a5e, ROOF = 0x77716b;
  const VID = 0x46525a, MAR = 0x2e2f31, CLARO = 0xc9c5bb;
  const FH = 2.65, BASE = 0.3;
  const op = (nx) => ({ vidrio: VID, marco: MAR, grosor: 0.06, saliente: 0.05, nx: nx, ny: 1 });

  // staggered brick blocks: x0, x1, front, back, storeys, mirrored, entrance
  const bloques = [
    [0.1, 15.2, 5.0, 18.4, 5, false, false],
    [15.2, 31.0, 2.4, 15.8, 6, false, true],
    [31.0, 46.2, 0.0, 13.6, 6, true, false],
    [46.2, 62.0, 3.0, 16.6, 6, false, true],
    [62.0, 77.2, 6.6, 21.05, 6, true, true]
  ];

  bloques.forEach((b, k) => {
    const [x0, x1, f, zb, n, esp, puerta] = b;
    const w = x1 - x0;
    const p = f + 0.9;
    const h = BASE + n * FH;
    const col = k % 2 ? LAD2 : LAD;
    // mirrored span helper
    const m = (a, c) => esp ? [x1 - c, x1 - a] : [x0 + a, x0 + c];

    // main volume, roof and parapets
    caja(x0, x1, 0, h, p, zb, 'ladrillo', col);
    techo(x0 + 0.25, x1 - 0.25, p + 0.25, zb - 0.25, h + 0.03, 'concreto', ROOF);
    const ph = h + 0.85;
    caja(x0, x1, h, ph, p, p + 0.25, 'ladrillo', col);
    caja(x0, x1, h, ph, zb - 0.25, zb, 'ladrillo', col);
    caja(x0, x0 + 0.25, h, ph, p + 0.25, zb - 0.25, 'ladrillo', col);
    caja(x1 - 0.25, x1, h, ph, p + 0.25, zb - 0.25, 'ladrillo', col);
    // coping
    caja(x0, x1, ph, ph + 0.08, p, p + 0.3, 'concreto', LADO);
    caja(x0, x1, ph, ph + 0.08, zb - 0.3, zb, 'concreto', LADO);

    // projecting bay, rising above the parapet
    const [ba, bb] = m(0.6, 6.4);
    const bh = h + 1.9;
    caja(ba, bb, 0, bh, f, p + 0.02, 'ladrillo', col);
    caja(ba, bb, h, bh, p + 0.02, f + 5.4, 'ladrillo', col);
    techo(ba, bb, f, f + 5.4, bh + 0.02, 'concreto', ROOF);

    // stair and lift tower on the roof
    const [ta, tb] = m(7.0, 10.0);
    caja(ta, tb, h, h + 2.55, p + 3.2, p + 8.0, 'ladrillo', LADO);
    caja(ta - 0.1, tb + 0.1, h + 2.55, h + 2.68, p + 3.1, p + 8.1, 'concreto', CON);

    // dark plinth
    pano('frente', x0, x1, 0, BASE, p - 0.02, 'concreto', ZOC);
    pano('frente', ba, bb, 0, BASE, f - 0.02, 'concreto', ZOC);
    pano('fondo', x0, x1, 0, BASE, zb + 0.02, 'concreto', ZOC);

    for (let j = 0; j < n; j++) {
      const y = BASE + j * FH;
      const v0 = y + 0.95, v1 = y + 2.3;
      // wide four-pane window in the bay
      const [a0, a1] = m(1.5, 5.5);
      ventana('frente', a0, a1, v0, v1, f, op(4));
      caja(a0 - 0.1, a1 + 0.1, v0 - 0.14, v0, f - 0.08, f + 0.02, 'concreto', CON);
      // stair window
      const [s0, s1] = m(7.7, 8.7);
      if (!(puerta && j === 0)) {
        ventana('frente', s0, s1, y + 0.6, y + 2.3, p, op(1));
      }
      // right-hand room window
      const [r0, r1] = m(10.6, 13.8);
      ventana('frente', r0, r1, v0, v1, p, op(3));
      caja(r0 - 0.1, r1 + 0.1, v0 - 0.14, v0, p - 0.08, p + 0.02, 'concreto', CON);
      // back facade
      const [c0, c1] = m(1.6, 4.4);
      ventana('fondo', c0, c1, v0, v1, zb, op(2));
      const [d0, d1] = m(6.9, 7.8);
      ventana('fondo', d0, d1, y + 1.4, v1, zb, op(1));
      const [e0, e1] = m(10.4, 13.2);
      ventana('fondo', e0, e1, v0, v1, zb, op(2));
      // subtle brick course at every slab
      if (j > 0) {
        pano('frente', x0, x1, y - 0.1, y + 0.1, p - 0.015, 'ladrillo', LADO);
        pano('frente', ba, bb, y - 0.1, y + 0.1, f - 0.015, 'ladrillo', LADO);
        pano('fondo', x0, x1, y - 0.1, y + 0.1, zb + 0.015, 'ladrillo', LADO);
      }
    }

    // entrances in the stair bay
    if (puerta) {
      const [q0, q1] = m(7.1, 9.5);
      ventana('frente', q0, q1, 0.05, 2.4, p, op(2));
      caja(q0 - 0.3, q1 + 0.3, 2.45, 2.65, p - 0.85, p + 0.05, 'concreto', CLARO);
      caja(q0 - 0.2, q1 + 0.2, 0, 0.12, p - 0.8, p + 0.05, 'concreto', CON);
    }
  });

  // exposed end walls
  const extremos = [
    ['izq', 0.1, 5.9, 18.4, 5],
    ['der', 77.2, 7.5, 21.05, 6]
  ];
  extremos.forEach(([cara, px, z0, z1, n]) => {
    const s = cara === 'izq' ? -1 : 1;
    pano(cara, z0, z1, 0, BASE, px + s * 0.02, 'concreto', ZOC);
    for (let j = 0; j < n; j++) {
      const y = BASE + j * FH;
      ventana(cara, z0 + 1.2, z0 + 3.6, y + 0.95, y + 2.3, px, op(2));
      ventana(cara, z0 + 6.0, z0 + 6.9, y + 1.4, y + 2.3, px, op(1));
      ventana(cara, z1 - 4.0, z1 - 1.6, y + 0.95, y + 2.3, px, op(2));
      if (j > 0) {
        pano(cara, z0, z1, y - 0.1, y + 0.1, px + s * 0.015, 'ladrillo', LADO);
      }
    }
  });
}
