export const medidas = { ancho: 28.6, fondo: 29.4, alto: 14.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa5644a, BRICK_D = 0x8f543d, CREMA = 0xcfc8b6, CONC = 0xb3aa9b;
  const GRIS = 0x8b8a86, VID = 0x2b333a, MARCO = 0x3a3431, PUERTA = 0x9a917f;
  const X0 = 0.75, X1 = 28.5, ZF = 3.95, ZN = 4.3, ZB = 25.3;
  const LOSA = 9.1, PRETIL = 9.9;

  // ---------- main brick volume (core behind the front wall skin) ----------
  caja(X0, X1, 0, LOSA, ZN, ZB, 'ladrillo', BRICK);
  techo(X0 + 0.3, X1 - 0.3, ZN + 0.1, ZB - 0.3, LOSA + 0.02, 'concreto', GRIS);

  // ---------- front ground floor, with recessed garage gate ----------
  const G0 = 16.3, G1 = 21.2, GH = 3.9;
  caja(X0, G0, 0, 4.5, ZF, ZN, 'ladrillo', BRICK);
  caja(G1, X1, 0, 4.5, ZF, ZN, 'ladrillo', BRICK);
  caja(G0, G1, GH, 4.5, ZF, ZN, 'ladrillo', BRICK);
  pano('frente', G0, G1, 0, GH, ZN - 0.03, 'metal', PUERTA);
  for (let i = 0; i <= 8; i++) {
    const x = G0 + 0.04 + i * (G1 - G0 - 0.14) / 8;
    caja(x, x + 0.06, 0, GH, ZN - 0.09, ZN, 'metal', 0x857d6d);
  }
  caja(G0, G1, 1.9, 2.0, ZN - 0.1, ZN, 'metal', 0x857d6d);
  // plinth
  caja(X0, G0, 0, 0.45, ZF - 0.06, ZF, 'concreto', 0x8d867b);
  caja(G1, X1, 0, 0.45, ZF - 0.06, ZF, 'concreto', 0x8d867b);
  // service door at the right end
  caja(25.0, 26.1, 0, 2.3, ZF - 0.08, ZF, 'metal', 0x5b5651);

  // ---------- projecting concrete ledge ----------
  caja(X0 + 0.1, 27.8, 4.5, 4.95, 3.52, ZN, 'concreto', CONC);

  // ---------- upper floor: brick skin with recessed windows ----------
  const V0 = 6.2, V1 = 8.0;
  const vent = [[2.3, 4.2], [5.2, 7.2], [8.3, 10.3], [11.4, 13.4],
                [14.7, 16.9], [17.8, 20.0], [22.4, 24.7], [25.6, 26.3]];
  caja(X0, X1, 4.5, V0, ZF, ZN, 'ladrillo', BRICK);
  caja(X0, X1, V1, PRETIL, ZF, ZN, 'ladrillo', BRICK);
  let prev = X0;
  for (const [a, b] of vent) {
    caja(prev, a, V0, V1, ZF, ZN, 'ladrillo', BRICK);
    ventana('frente', a, b, V0, V1, ZN - 0.05, {
      vidrio: VID, marco: MARCO, nx: b - a > 1 ? 2 : 1, ny: 1
    });
    caja(a - 0.05, b + 0.05, V0 - 0.1, V0, ZF - 0.07, ZN, 'concreto', 0x9c7660);
    prev = b;
  }
  caja(prev, X1, V0, V1, ZF, ZN, 'ladrillo', BRICK);
  // soldier course below the coping
  caja(X0, X1, 9.3, 9.42, ZF - 0.04, ZF, 'ladrillo', BRICK_D);

  // ---------- parapets and copings ----------
  caja(X0, X0 + 0.3, LOSA, PRETIL, ZN, ZB, 'ladrillo', BRICK);
  caja(X1 - 0.3, X1, LOSA, PRETIL, ZN, ZB, 'ladrillo', BRICK);
  caja(X0 + 0.3, X1 - 0.3, LOSA, PRETIL, ZB - 0.3, ZB, 'ladrillo', BRICK);
  caja(X0, X1, PRETIL, PRETIL + 0.1, ZF - 0.06, ZN + 0.04, 'concreto', 0xb59a86);
  caja(X0, X0 + 0.34, PRETIL, PRETIL + 0.1, ZN, ZB, 'concreto', 0xb59a86);
  caja(X1 - 0.34, X1, PRETIL, PRETIL + 0.1, ZN, ZB, 'concreto', 0xb59a86);
  caja(X0 + 0.3, X1 - 0.3, PRETIL, PRETIL + 0.1, ZB - 0.34, ZB, 'concreto', 0xb59a86);
  // small brick pier rising over the parapet
  caja(17.1, 17.7, PRETIL, 11.0, ZF, ZN + 0.25, 'ladrillo', BRICK_D);
  baranda('frente', 0.95, 9.5, PRETIL + 0.1, ZF + 0.15, { alto: 0.7, color: 0x77736c, cada: 0.6 });

  // ---------- set-back cream third floor, two heights ----------
  const T0 = 3.0, TM = 16.6, T1 = 28.1, ZT = 6.4, ZTB = 21.5, HA = 12.3, HB = 13.1;
  caja(T0, TM, LOSA, HA, ZT, ZTB, 'liso', CREMA);
  caja(TM, T1, LOSA, HB, ZT - 0.5, ZTB, 'liso', CREMA);
  caja(T0 - 0.12, TM, HA, HA + 0.18, ZT - 0.15, ZTB + 0.1, 'concreto', 0xa9a294);
  caja(TM - 0.12, T1 + 0.1, HB, HB + 0.18, ZT - 0.65, ZTB + 0.1, 'concreto', 0xa9a294);
  techo(T0, TM - 0.15, ZT, ZTB, HA + 0.2, 'concreto', 0x96938c);
  techo(TM, T1, ZT - 0.5, ZTB, HB + 0.2, 'concreto', 0x96938c);

  const op3 = { vidrio: VID, marco: 0x5a4a40, nx: 2, ny: 1 };
  for (const [a, b] of [[4.4, 6.2], [8.2, 10.2], [11.9, 13.9]])
    ventana('frente', a, b, 10.1, 11.7, ZT, op3);
  for (const [a, b] of [[18.2, 20.2], [21.6, 23.7], [24.8, 27.0]])
    ventana('frente', a, b, 10.5, 12.3, ZT - 0.5, op3);
  // vertical joints on the cream wall
  for (const x of [7.2, 11.0, 15.2])
    caja(x, x + 0.08, LOSA, HA, ZT - 0.05, ZT, 'liso', 0xb0a898);
  for (const x of [20.8, 24.2])
    caja(x, x + 0.08, LOSA, HB, ZT - 0.55, ZT - 0.5, 'liso', 0xb0a898);
  // sides and rear of the third floor
  for (let i = 0; i < 4; i++) {
    const z = 7.8 + i * 3.5;
    ventana('der', z, z + 1.8, 10.5, 12.2, T1, op3);
    ventana('izq', z, z + 1.8, 10.2, 11.7, T0, op3);
  }
  for (let i = 0; i < 6; i++) {
    const x = 4.6 + i * 3.95;
    ventana('fondo', x, x + 1.9, 10.2, 11.8, ZTB, op3);
  }

  // ---------- right side: brick below, cream render above, small windows ----------
  pano('der', 9.0, ZB, 8.1, PRETIL, X1 + 0.02, 'liso', CREMA);
  caja(X1 - 0.02, X1 + 0.07, 4.5, 4.85, ZF, ZB, 'concreto', CONC);
  for (let i = 0; i < 6; i++) {
    const z = 6.0 + i * 3.2;
    ventana('der', z, z + 1.7, 6.3, 7.5, X1, { vidrio: VID, marco: MARCO, nx: 2 });
  }

  // ---------- rear facade ----------
  for (let i = 0; i < 7; i++) {
    const x = 4.5 + i * 3.4;
    ventana('fondo', x, x + 2.0, V0, V1, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
    if (i !== 3)
      ventana('fondo', x, x + 2.0, 1.6, 3.2, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
  }
  caja(14.8, 16.6, 0, 2.5, ZB, ZB + 0.06, 'metal', 0x5b5651);
  caja(3.2, X1, 4.5, 4.8, ZB, ZB + 0.07, 'concreto', CONC);

  // ---------- low projections of the lot at the left end ----------
  caja(0.75, 3.05, 0, 3.6, 0.2, ZF, 'ladrillo', BRICK);
  caja(0.75, 3.08, 3.6, 3.75, 0.15, ZF, 'concreto', CONC);
  caja(0.7, 3.0, 0, 4.2, ZB, 29.2, 'ladrillo', BRICK);
  caja(0.68, 3.03, 4.2, 4.35, ZB, 29.24, 'concreto', CONC);
  ventana('der', 26.6, 28.0, 1.5, 2.8, 3.0, { vidrio: VID, marco: MARCO });

  // ---------- roof equipment ----------
  const RY = HB + 0.18;
  const cx = 26.3, cz = 12.5, r = 0.75, top = 14.38;
  const P = [];
  for (let i = 0; i < 8; i++) {
    const t = i * Math.PI / 4;
    P.push([cx + r * Math.cos(t), cz + r * Math.sin(t)]);
  }
  for (let i = 0; i < 8; i++) {
    const a = P[i], b = P[(i + 1) % 8];
    cuad([a[0], RY, a[1]], [b[0], RY, b[1]], [b[0], top, b[1]], [a[0], top, a[1]], 'liso', 0x25272a);
  }
  for (let i = 0; i < 3; i++) {
    const q = [P[0], P[2 * i + 1], P[2 * i + 2], P[(2 * i + 3) % 8]];
    cuad(...q.map(v => [v[0], top, v[1]]), 'liso', 0x303236);
  }
  caja(19.0, 20.4, RY, RY + 0.8, 14, 15.2, 'metal', 0x9b9d9c);
  caja(21.4, 22.8, RY, RY + 0.8, 14, 15.2, 'metal', 0x9b9d9c);
  for (let i = 0; i < 3; i++) {
    const x = 5 + i * 3.6;
    caja(x, x + 1.8, HA + 0.18, HA + 0.45, 11, 15, 'metal', 0x8a8d8e);
    techo(x + 0.1, x + 1.7, 11.1, 14.9, HA + 0.47, 'vidrio', 0x6f8088);
  }
}
