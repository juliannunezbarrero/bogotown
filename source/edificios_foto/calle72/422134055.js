export const medidas = { ancho: 8.4, fondo: 6.3, alto: 3.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.4, D = 6.3;
  const CON = 0x8f8a80, CONOSC = 0x6f6b64, SOF = 0xa39b8d, MURO = 0x85847f;
  const MARCO = 0x24221f, VID = 0x35424a, VIDCL = 0x5d6c72;

  // ---------- low plinth under the porch and booth ----------
  caja(0.9, 8.0, 0, 0.12, 0.6, 5.95, 'concreto', 0x8d8478);

  // ---------- roof slab with tapered soffit ----------
  const yB = 2.78, yT = 3.0, yS = 2.6;
  const X0 = 1.2, X1 = 7.2, Z0 = 1.2, Z1 = 5.1;
  caja(0, W, yB, yT, 0, D, 'concreto', CON);
  caja(X0, X1, yS, yB + 0.02, Z0, Z1, 'liso', SOF);
  cuad([0, yB, 0], [W, yB, 0], [X1, yS, Z0], [X0, yS, Z0], 'liso', SOF);
  cuad([0, yB, D], [W, yB, D], [X1, yS, Z1], [X0, yS, Z1], 'liso', SOF);
  cuad([0, yB, 0], [0, yB, D], [X0, yS, Z1], [X0, yS, Z0], 'liso', SOF);
  cuad([W, yB, 0], [W, yB, D], [X1, yS, Z1], [X1, yS, Z0], 'liso', SOF);
  // weathered upper lip around the slab
  const lip = 0.12, yL = 3.06;
  caja(0, W, yT, yL, 0, lip, 'concreto', CONOSC);
  caja(0, W, yT, yL, D - lip, D, 'concreto', CONOSC);
  caja(0, lip, yT, yL, lip, D - lip, 'concreto', CONOSC);
  caja(W - lip, W, yT, yL, lip, D - lip, 'concreto', CONOSC);
  techo(lip, W - lip, lip, D - lip, yT + 0.01, 'concreto', 0x77736b);

  // ---------- shallow vaulted skylight on the roof ----------
  const vx0 = 4.1, vx1 = 6.5, vz0 = 2.1, vz1 = 4.5, vh = 0.46, n = 14;
  const vy = (t) => yT + 0.02 + vh * (1 - (2 * t - 1) * (2 * t - 1));
  for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + 1) / n;
    const a = vx0 + (vx1 - vx0) * t0, b = vx0 + (vx1 - vx0) * t1;
    const ya = vy(t0), yb = vy(t1);
    cuad([a, ya, vz0], [b, yb, vz0], [b, yb, vz1], [a, ya, vz1], 'concreto', 0x9a917c);
    cuad([a, yT, vz0 + 0.06], [b, yT, vz0 + 0.06], [b, yb, vz0 + 0.06], [a, ya, vz0 + 0.06], 'liso', 0x7d7462);
    cuad([a, yT, vz1 - 0.06], [b, yT, vz1 - 0.06], [b, yb, vz1 - 0.06], [a, ya, vz1 - 0.06], 'liso', 0x7d7462);
  }

  // ---------- round concrete columns ----------
  const columna = (cx, cz, r) => {
    const m = 16;
    for (let i = 0; i < m; i++) {
      const p = 2 * Math.PI * i / m, q = 2 * Math.PI * (i + 1) / m;
      const xa = cx + r * Math.cos(p), za = cz + r * Math.sin(p);
      const xb = cx + r * Math.cos(q), zb = cz + r * Math.sin(q);
      cuad([xa, 0, za], [xb, 0, zb], [xb, 2.76, zb], [xa, 2.76, za], 'concreto', 0x827b70);
    }
  };
  columna(1.6, 1.1, 0.19);
  columna(1.6, 5.35, 0.19);
  columna(7.55, 5.5, 0.19);

  // ---------- glazed booth ----------
  const bx0 = 3.4, bx1 = 7.1, bz0 = 1.5, bz1 = 5.0;
  const ys = 1.0, yt = 2.12, yh = 2.62;
  caja(bx0, bx1, 0, ys, bz0, bz1, 'concreto', MURO);
  caja(bx0 + 0.03, bx1 - 0.03, ys, 2.7, bz0 + 0.03, bz1 - 0.03, 'liso', 0x2b2c2c);
  // projecting sill
  caja(bx0 - 0.05, bx1 + 0.05, ys - 0.07, ys, bz0 - 0.05, bz1 + 0.05, 'concreto', 0x96938b);

  const op = { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05 };
  const op2 = { vidrio: VIDCL, marco: MARCO, grosor: 0.05, saliente: 0.05 };
  const tramo = (cara, cortes, p) => {
    for (let i = 0; i < cortes.length - 1; i++) {
      ventana(cara, cortes[i], cortes[i + 1], ys, yt, p, op);
      ventana(cara, cortes[i], cortes[i + 1], yt, yh, p, op2);
    }
  };

  // front: three unequal panes, then a concrete pier with glass above
  tramo('frente', [bx0, 4.8, 5.8, 6.75], bz0 + 0.03);
  ventana('frente', 6.75, bx1, yt, yh, bz0 + 0.03, op2);
  caja(6.75, bx1 + 0.02, 0, yt, bz0 - 0.02, bz0 + 0.55, 'concreto', 0x77736c);

  // right side: pier, then panes
  ventana('der', bz0, bz0 + 0.55, yt, yh, bx1 - 0.03, op2);
  tramo('der', [bz0 + 0.55, 3.05, 4.05, bz1], bx1 - 0.03);

  // back: regular panes
  tramo('fondo', [bx0, 4.3, 5.25, 6.2, bx1], bz1 - 0.03);

  // left side, facing the porch: panes and entrance door
  tramo('izq', [bz0, 2.3, 3.1, 3.95], bx0 + 0.03);
  caja(bx0 - 0.07, bx0 + 0.04, 0.12, yt, 3.95, 4.9, 'metal', 0x3a3a38);
  ventana('izq', 4.05, 4.8, 0.95, 2.02, bx0 - 0.07, { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.03 });
  caja(bx0 - 0.12, bx0 - 0.06, 0.8, 1.1, 4.08, 4.12, 'metal', 0xb5b5b0);
  ventana('izq', 3.95, bz1, yt, yh, bx0 + 0.03, op2);

  // corner posts
  const pc = 0.07;
  caja(bx0 - 0.02, bx0 + pc, ys, 2.68, bz0 - 0.02, bz0 + pc, 'metal', MARCO);
  caja(bx0 - 0.02, bx0 + pc, ys, 2.68, bz1 - pc, bz1 + 0.02, 'metal', MARCO);
  caja(bx1 - pc, bx1 + 0.02, ys, 2.68, bz1 - pc, bz1 + 0.02, 'metal', MARCO);
  caja(bx1 - pc, bx1 + 0.02, yt, 2.68, bz0 - 0.02, bz0 + pc, 'metal', MARCO);

  // ---------- signs on the back ----------
  aviso('fondo', 4.35, 6.15, 2.2, 2.54, bz1 + 0.04, 'CAI CHILE', { fondo: 0x2b3032, tinta: 0xf0f0ea });
  caja(3.5, 7.0, 0.2, 0.9, bz1 - 0.01, bz1 + 0.03, 'liso', 0xe2552d);
  aviso('fondo', 3.5, 7.0, 0.2, 0.9, bz1 + 0.04, 'ALIMENTARTE FEST', { fondo: 0xe2552d, tinta: 0xffe9b0 });

  // ---------- fluorescent fixtures under the soffit ----------
  caja(4.7, 5.95, 2.55, 2.7, 1.22, 1.32, 'liso', 0xe6e4dc);
  caja(6.0, 7.15, 2.55, 2.7, 1.22, 1.32, 'liso', 0xe6e4dc);
  caja(2.4, 2.52, 2.54, 2.62, 2.4, 3.6, 'liso', 0xe6e4dc);
  // small floodlight at the front-left roof corner
  caja(0.1, 0.28, 2.98, 3.14, 0.02, 0.16, 'metal', 0x2a2a2a);
}
