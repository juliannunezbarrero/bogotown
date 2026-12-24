export const medidas = { ancho: 62.9, fondo: 45.3, alto: 45.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa39c8c, CON2 = 0x8f8778, LAD = 0x6b5546, LAD2 = 0x5c493d, NEG = 0x1b1b1e;
  const VID = 0x7f9fb8, VOSC = 0x27323b, MAR = 0x23272b, ROJO = 0xd5262c, JUNTA = 0x777063;
  const P = 2.4;    // terrace level
  const Y1 = 7.4;   // underside of the first brick band
  const H = 3.5;    // storey height
  const YT = Y1 + 10 * H; // 42.4
  const XM = 62.8, ZM = 45.1;

  // ---------- Brick plinth / terrace ----------
  caja(0.1, 62.7, 0, P, -1.4, 15.1, 'ladrillo', 0x705a49);
  caja(2.75, 60.05, 0, P, 15.1, 26.55, 'ladrillo', 0x705a49);
  caja(0.1, 62.7, 0, P, 26.55, 45.0, 'ladrillo', 0x705a49);
  techo(0.1, 62.7, -1.4, 0.6, P + 0.02, 'concreto', CON2);
  baranda('frente', 0.2, 62.6, P, -1.33, {alto: 1.0, color: 0xb4babb, vidrio: 0x9fb4b8});
  // ramps descending from the entrance to both sides
  for (const m of [0, 1]) {
    const X = v => m ? XM - v : v;
    cuad([X(27), 2.32, -1.43], [X(5), 0.75, -1.43], [X(5), 0.6, -1.43], [X(27), 2.17, -1.43], 'concreto', 0xb0a999);
  }

  // ---------- Central connecting body ----------
  const YC = Y1 + 9 * H + 1.5; // 40.4
  caja(3.6, 59.2, 0, YC, 6.6, 38.5, 'concreto', CON);
  techo(3.7, 59.1, 6.7, 38.4, YC + 0.02, 'concreto', 0x77736b);
  baranda('frente', 27.5, 35.3, YC, 6.75, {alto: 1.0, color: 0x9aa0a2, vidrio: 0xa9bfc4});
  baranda('izq', 15.1, 26.5, YC, 3.75, {alto: 1.0, color: 0x9aa0a2, vidrio: 0xa9bfc4});
  baranda('der', 15.1, 26.5, YC, 59.05, {alto: 1.0, color: 0x9aa0a2, vidrio: 0xa9bfc4});
  caja(24.5, 38.3, YC, 43.4, 18, 27, 'concreto', CON2);
  caja(14, 18, YC, 42, 19, 23, 'metal', 0x8d9294);
  caja(45, 49, YC, 42, 19, 23, 'metal', 0x8d9294);
  for (let i = 0; i < 9; i++) {
    const y0 = Y1 + i * H + 1.5, y1 = y0 + 1.95;
    ventana('frente', 27.5, 35.3, y0, y1, 6.6, {vidrio: 0x54697a, marco: MAR, nx: 4, ny: 1});
    ventana('fondo', 27.5, 35.3, y0, y1, 38.5, {vidrio: 0x54697a, marco: MAR, nx: 3, ny: 1});
    ventana('izq', 15.3, 26.3, y0, y1, 3.6, {vidrio: 0x607a8d, marco: MAR, nx: 3, ny: 1});
    ventana('der', 15.3, 26.3, y0, y1, 59.2, {vidrio: 0x607a8d, marco: MAR, nx: 3, ny: 1});
  }
  ventana('izq', 15.3, 26.3, P + 0.1, 6.9, 3.6, {vidrio: VOSC, marco: MAR, nx: 5, ny: 2});
  ventana('der', 15.3, 26.3, P + 0.1, 6.9, 59.2, {vidrio: VOSC, marco: MAR, nx: 5, ny: 2});
  ventana('fondo', 27.6, 35.2, P + 0.1, 6.9, 38.5, {vidrio: VOSC, marco: MAR, nx: 4, ny: 2});

  // ---------- Main entrance ----------
  ventana('frente', 27.5, 35.3, P + 0.05, 7.0, 6.6, {vidrio: 0x14181c, marco: NEG, nx: 5, ny: 2});
  caja(28.2, 31.4, 4.5, 5.4, 6.45, 6.62, 'liso', 0x101114);
  aviso('frente', 28.2, 31.4, 4.5, 5.4, 6.42, 'ISUZU', {fondo: 0x101114, tinta: 0xf2f2f2});
  // steel canopy with its grid
  caja(27.2, 35.6, 7.1, 7.4, -0.8, 6.6, 'metal', 0x2e3134);
  cuad([27.2, 7.1, -0.8], [35.6, 7.1, -0.8], [35.6, 7.1, 6.6], [27.2, 7.1, 6.6], 'metal', 0x54585a);
  for (let k = 0; k < 7; k++) {
    const x = 27.5 + k * 1.28;
    caja(x, x + 0.1, 6.98, 7.12, -0.75, 6.6, 'metal', 0x25282b);
  }
  for (let k = 0; k < 5; k++) {
    const z = -0.7 + k * 1.5;
    caja(27.4, 35.4, 7.0, 7.12, z, z + 0.1, 'metal', 0x25282b);
  }

  // ---------- Four corner wings ----------
  function ala(mx, mz, D) {
    const X = v => mx ? XM - v : v, Z = v => mz ? ZM - v : v;
    const B = (a0, a1, y0, y1, b0, b1, mat, col) => caja(
      Math.min(X(a0), X(a1)), Math.max(X(a0), X(a1)), y0, y1,
      Math.min(Z(b0), Z(b1)), Math.max(Z(b0), Z(b1)), mat, col);
    const cf = mz ? 'fondo' : 'frente', cl = mx ? 'der' : 'izq';
    const VF = (a0, a1, y0, y1, p, o) =>
      ventana(cf, Math.min(X(a0), X(a1)), Math.max(X(a0), X(a1)), y0, y1, Z(p), o);
    const VL = (b0, b1, y0, y1, p, o) =>
      ventana(cl, Math.min(Z(b0), Z(b1)), Math.max(Z(b0), Z(b1)), y0, y1, X(p), o);

    // volumes
    B(0.7, 23.8, 0, 44.3, 0.6, D, 'concreto', CON);
    B(23.8, 26, 0, 44.3, 1.8, D, 'metal', NEG);
    B(26, 27.4, 0, 44.3, 0.15, D, 'concreto', 0xaaa393);
    B(21.4, 23.8, P, YT, 0.2, 1.9, 'ladrillo', LAD);
    B(0.35, 1.2, P, YT, D - 3.6, D - 1.2, 'ladrillo', LAD);
    B(0.25, 1.2, P, 44.3, D - 1.2, D, 'concreto', 0xaaa393);

    // louvres in the black slot
    if (!mz) {
      for (let k = 0; k < 40; k++) {
        const y = P + 0.5 + k * 1.02;
        pano(cf, Math.min(X(23.8), X(26)), Math.max(X(23.8), X(26)), y, y + 0.12, 1.78, 'metal', 0x34353a);
      }
    }

    // office storeys
    const xb = 18.2, zb = D - 5.5;
    for (let i = 0; i < 10; i++) {
      const yb = Y1 + i * H;
      B(0.15, xb, yb + 0.2, yb + 1.5, 0.15, 0.62, 'ladrillo', LAD);
      B(0.15, 0.72, yb + 0.2, yb + 1.5, 0.6, zb, 'ladrillo', LAD);
      if (!mz) {
        B(0.1, xb + 0.03, yb, yb + 0.2, 0.1, 0.62, 'concreto', CON);
        B(0.1, 0.72, yb, yb + 0.2, 0.6, zb + 0.03, 'concreto', CON);
      } else {
        B(0.15, xb, yb, yb + 0.2, 0.15, 0.62, 'concreto', CON);
        B(0.15, 0.72, yb, yb + 0.2, 0.6, zb, 'concreto', CON);
      }
      cuad([X(0.15), yb, Z(0.15)], [X(xb), yb, Z(0.15)], [X(xb), yb, Z(0.6)], [X(0.15), yb, Z(0.6)], 'concreto', CON2);
      cuad([X(0.15), yb, Z(0.6)], [X(0.7), yb, Z(0.6)], [X(0.7), yb, Z(zb)], [X(0.15), yb, Z(zb)], 'concreto', CON2);
      const y0 = yb + 1.52, y1 = yb + 3.45;
      VF(2.4, 21.35, y0, y1, 0.6, {vidrio: VID, marco: MAR, nx: mz ? 4 : 11, ny: mz ? 1 : 2});
      VL(2.0, D - 3.65, y0, y1, 0.7, {vidrio: VID, marco: MAR, nx: mz ? 3 : 6, ny: 1});
    }

    // crown: dark fascia, sloping soffit and projecting slab
    B(0.45, 26, YT, 44.3, 0.45, D, 'ladrillo', LAD2);
    B(0.1, 27.4, 44.3, 45, 0.1, D, 'concreto', 0x8c8374);
    cuad([X(0.45), 43.95, Z(0.45)], [X(26), 43.95, Z(0.45)], [X(26), 44.3, Z(0.1)], [X(0.1), 44.3, Z(0.1)], 'concreto', 0x6e655a);
    cuad([X(0.45), 43.95, Z(0.45)], [X(0.45), 43.95, Z(D)], [X(0.1), 44.3, Z(D)], [X(0.1), 44.3, Z(0.1)], 'concreto', 0x6e655a);
    techo(Math.min(X(0.5), X(27)), Math.max(X(0.5), X(27)),
      Math.min(Z(0.5), Z(D - 0.4)), Math.max(Z(0.5), Z(D - 0.4)), 45.04, 'concreto', 0x716d66);

    // joints of the concrete wall facing the central recess
    const ci = mx ? 'izq' : 'der', pj = X(27.42);
    if (!mz) {
      for (let i = 0; i < 11; i++) {
        const y = Y1 + i * H;
        pano(ci, 0.2, 6.6, y, y + 0.07, pj, 'concreto', JUNTA);
        if (i < 10) pano(ci, 0.2, 6.6, y + 1.45, y + 1.51, pj, 'concreto', JUNTA);
      }
      pano(ci, 3.4, 3.47, P, 44.2, pj, 'concreto', JUNTA);
    }

    // ground floor glazing
    VF(2.4, 21.35, P + 0.05, mz ? 6.9 : 5.7, 0.6, {vidrio: VOSC, marco: MAR, nx: mz ? 6 : 10, ny: 2});
    VL(2.0, D - 3.65, P + 0.05, 7.0, 0.7, {vidrio: 0x3b4a55, marco: MAR, nx: 5, ny: 2});
  }
  ala(0, 0, 15.0);
  ala(1, 0, 15.0);
  ala(0, 1, 18.5);
  ala(1, 1, 18.5);

  // ---------- Left shop: Movelit / Isuzu ----------
  caja(0.45, 21.4, 5.7, 7.3, 0.38, 0.7, 'liso', 0x17191f);
  caja(0.45, 0.8, 5.7, 7.3, 0.7, 2.0, 'liso', 0x17191f);
  for (const y of [5.7, 5.9, 7.18]) {
    pano('frente', 0.45, 21.4, y, y + 0.09, 0.36, 'liso', ROJO);
    pano('izq', 0.38, 2.0, y, y + 0.09, 0.43, 'liso', ROJO);
  }
  aviso('frente', 1.3, 4.7, 6.1, 7.05, 0.35, 'Mövelit', {fondo: 0x17191f, tinta: 0xffffff});
  aviso('frente', 16.6, 20.8, 6.05, 7.1, 0.35, 'ISUZU', {fondo: 0x17191f, tinta: 0xffffff});

  // ---------- Right shops: sales room and OXXO ----------
  caja(41.4, 60.4, 5.75, 7.2, 0.42, 0.7, 'liso', 0x1c1d20);
  aviso('frente', 41.45, 43.3, 5.85, 7.1, 0.39, 'ARTIS', {fondo: 0xf1f1ef, tinta: 0x33476b});
  aviso('frente', 43.3, 48.9, 5.85, 7.1, 0.39, 'SALA DE VENTAS', {fondo: 0x1c1d20, tinta: 0xffffff});
  aviso('frente', 48.9, 50.8, 5.85, 7.1, 0.39, 'Alcabama', {fondo: 0xf1f1ef, tinta: 0xa3262c});
  pano('frente', 50.8, 60.4, 5.85, 7.1, 0.40, 'liso', ROJO);
  aviso('frente', 50.9, 52.6, 5.9, 7.05, 0.38, '24 HORAS', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 55.2, 57.4, 5.95, 7.0, 0.38, 'OXXO', {fondo: 0xe8b33a, tinta: 0xc4161c});
  aviso('frente', 43.8, 48.4, 5.0, 5.55, 0.52, 'APARTAMENTO MODELO', {fondo: 0x2b3238, tinta: 0xa9b0b4});
  // white panels behind the shop window
  caja(49.9, 50.9, P, 4.7, 0.5, 0.65, 'liso', 0xdedfdd);
  caja(51.0, 52.8, P, 4.7, 0.5, 0.65, 'liso', 0xdedfdd);
  caja(53.9, 55.7, P, 4.7, 0.5, 0.65, 'liso', 0xd2d3d0);
  caja(42.0, 43.2, P, 4.1, 0.5, 0.65, 'liso', 0xcfd8d8);
  // door frames
  for (const x of [9.6, 13.4, 46.4, 58.0]) {
    caja(x, x + 0.08, P, 4.6, 0.48, 0.65, 'metal', 0xa8adb0);
    caja(x + 1.7, x + 1.78, P, 4.6, 0.48, 0.65, 'metal', 0xa8adb0);
    caja(x, x + 1.78, 4.6, 4.7, 0.48, 0.65, 'metal', 0xa8adb0);
  }

  // ---------- Signs on the crown ----------
  aviso('frente', 1.6, 7.0, 42.65, 43.85, 0.42, 'ISUZU', {fondo: LAD2, tinta: 0xf4f4f4});
  aviso('izq', 1.6, 7.0, 42.65, 43.85, 0.42, 'ISUZU', {fondo: LAD2, tinta: 0xf4f4f4});
  pano('frente', 0.5, 9.5, 42.46, 42.56, 0.42, 'liso', ROJO);
  pano('izq', 0.5, 11.0, 42.46, 42.56, 0.42, 'liso', ROJO);
  aviso('frente', 53.0, 61.2, 42.65, 43.85, 0.42, 'foundever', {fondo: LAD2, tinta: 0xf4f4f4});
}
