export const medidas = { ancho: 29.6, fondo: 35.0, alto: 22.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 29.6, ZB = 34.9, X0 = 0.1;
  const RO = 20.0, H = 20.6;            // roof slab, parapet top
  const NF = 6, S0 = 4.3, P = 2.7;      // upper storeys, first sill, storey pitch
  const BR = 0xa3634c, BR2 = 0x8c523f, CAP = 0x7a4a3b;
  const FR = 0x24272b, GR = 0x6d6a66;
  const VID = [0x9aa6aa, 0x7f8c91, 0xaab4b6, 0x56626a, 0x8d999d];
  const XM = 1.8;                       // recessed middle part of the side facades
  const XB = 0.9;                       // projecting side bays
  const CX = 1.4, CZ = 1.9, ZC = 0.25;  // chamfered front corners
  const tono = (i, j) => VID[(i * 3 + j * 2 + ((i * j) % 3)) % 5];

  // thin box projecting d metres out of a wall plane
  function barra(c, a0, a1, y0, y1, p, d, mat, col){
    if (c === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else if (c === 'fondo') caja(a0, a1, y0, y1, p, p + d, mat, col);
    else if (c === 'izq') caja(p - d, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + d, y0, y1, a0, a1, mat, col);
  }
  // small window with an off-centre sash
  function chica(c, a0, a1, y0, y1, p, v, lado){
    ventana(c, a0, a1, y0, y1, p, { vidrio: v, marco: FR, grosor: 0.08 });
    const w = a1 - a0, m = lado ? a0 + w * 0.24 : a1 - w * 0.24;
    barra(c, m - 0.03, m + 0.03, y0 + 0.04, y1 - 0.04, p, 0.055, 'metal', FR);
  }
  // corner window: low transom and one sash
  function media(c, a0, a1, y0, y1, p, v, lado){
    ventana(c, a0, a1, y0, y1, p, { vidrio: v, marco: FR, grosor: 0.08 });
    const w = a1 - a0, m = lado ? a0 + w * 0.2 : a1 - w * 0.2;
    barra(c, a0 + 0.04, a1 - 0.04, y0 + 0.42, y0 + 0.55, p, 0.055, 'metal', FR);
    barra(c, m - 0.03, m + 0.03, y0 + 0.5, y1 - 0.04, p, 0.055, 'metal', FR);
  }
  // large living-room window: thick central post, transom, two sashes
  function grande(c, a0, a1, y0, y1, p, v){
    ventana(c, a0, a1, y0, y1, p, { vidrio: v, marco: FR, grosor: 0.1 });
    const w = a1 - a0, m = (a0 + a1) / 2;
    barra(c, a0 + 0.04, a1 - 0.04, y0 + 0.42, y0 + 0.57, p, 0.055, 'metal', FR);
    barra(c, m - 0.13, m + 0.13, y0 + 0.04, y1 - 0.04, p, 0.07, 'metal', FR);
    for (const f of [0.1, 0.9]) {
      const q = a0 + w * f;
      barra(c, q - 0.03, q + 0.03, y0 + 0.5, y1 - 0.04, p, 0.055, 'metal', FR);
    }
  }

  // ---------- MASSING ----------
  caja(X0, W - X0, 0, RO, CZ, 4.1, 'ladrillo', BR);
  caja(CX, W - CX, 0, RO, ZC, CZ, 'ladrillo', BR);
  caja(3.95, W - 3.95, 0, RO, 0, ZC, 'ladrillo', BR);
  caja(XM, W - XM, 0, RO, 4.1, 29.7, 'ladrillo', BR);
  caja(X0, W - X0, 0, RO, 29.7, ZB, 'ladrillo', BR);
  techo(XM, W - XM, 0.5, ZB - 0.2, RO + 0.02, 'concreto', GR);

  // parapet strip with a darker brick coping
  function pret(x0, x1, z0, z1){
    caja(x0, x1, RO, H - 0.12, z0, z1, 'ladrillo', BR);
    caja(x0 - 0.04, x1 + 0.04, H - 0.12, H, z0 - 0.04, z1 + 0.04, 'ladrillo', CAP);
  }
  pret(3.95, W - 3.95, 0, 0.25);
  pret(X0, W - X0, ZB - 0.25, ZB);

  for (const s of [0, 1]) {
    const m = x => s ? W - x : x;
    const bx = (x0, x1, y0, y1, z0, z1, mat, col) =>
      caja(Math.min(m(x0), m(x1)), Math.max(m(x0), m(x1)), y0, y1, z0, z1, mat, col);
    const pr = (x0, x1, z0, z1) =>
      pret(Math.min(m(x0), m(x1)), Math.max(m(x0), m(x1)), z0, z1);
    const lado = s ? 'der' : 'izq';

    // side parapets following the stepped outline
    pr(CX, 3.95, ZC, ZC + 0.25);
    pr(X0, X0 + 0.25, CZ, 4.1);
    pr(X0 + 0.25, XM + 0.25, 3.85, 4.1);
    pr(XM, XM + 0.25, 4.1, 29.7);
    pr(X0, X0 + 0.25, 29.7, ZB - 0.25);
    pr(X0 + 0.25, XM + 0.25, 29.7, 29.95);

    // chamfered corner
    cuad([m(X0), 0, CZ], [m(CX), 0, ZC], [m(CX), H, ZC], [m(X0), H, CZ], 'ladrillo', BR);
    cuad([m(X0), RO, CZ], [m(CX), RO, ZC], [m(CX + 0.1), RO, ZC], [m(CX + 0.1), RO, CZ], 'concreto', GR);
    cuad([m(X0), H, CZ], [m(CX), H, ZC], [m(CX + 0.3), H, ZC], [m(X0 + 0.3), H, CZ], 'ladrillo', CAP);

    // chamfer windows
    const dx = CX - X0, dz = ZC - CZ, L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L, nz = -dx / L;
    const pt = (t, y, o) => [m(X0 + dx * t + nx * o), y, CZ + dz * t + nz * o];
    const ch = (t0, t1, y0, y1, o, mat, col) =>
      cuad(pt(t0, y0, o), pt(t1, y0, o), pt(t1, y1, o), pt(t0, y1, o), mat, col);
    for (let j = 0; j < NF; j++) {
      const y = S0 + j * P;
      ch(0.2, 0.97, y, y + 1.9, 0.02, 'metal', FR);
      ch(0.25, 0.92, y + 0.08, y + 0.42, 0.045, 'vidrio', tono(j, 1 + s));
      ch(0.25, 0.92, y + 0.55, y + 1.82, 0.045, 'vidrio', tono(j, 2 + s));
    }

    // projecting side bays
    for (const b of [[8.0, 12.6], [25.2, 28.8]]) {
      bx(XB, XM, 3.5, H - 0.12, b[0], b[1], 'ladrillo', BR);
      bx(XB - 0.04, XM, H - 0.12, H, b[0] - 0.04, b[1] + 0.04, 'ladrillo', CAP);
      for (let j = 0; j < NF; j++) {
        const y = S0 + j * P;
        grande(lado, b[0] + 0.12, b[1] - 0.12, y - 0.1, y + 1.9, m(XB), tono(j, s + (b[0] > 20 ? 3 : 0)));
        ventana('frente', Math.min(m(XB + 0.08), m(XM - 0.06)), Math.max(m(XB + 0.08), m(XM - 0.06)),
          y - 0.1, y + 1.9, b[0], { vidrio: tono(j, 4), marco: FR });
      }
    }

    // remaining side windows
    for (let j = 0; j < NF; j++) {
      const y = S0 + j * P;
      [[13.5, 15.0], [16.2, 17.8], [20.1, 21.8], [22.6, 24.3]].forEach((q, i) =>
        chica(lado, q[0], q[1], y + 0.3, y + 1.75, m(XM), tono(j, i + s), i % 2));
      // service window with projecting brick apron
      ventana(lado, 6.0, 7.75, y + 0.75, y + 1.75, m(XM), { vidrio: 0x3d474d, marco: FR, nx: 2 });
      bx(XM - 0.4, XM, y - 0.15, y + 0.6, 5.85, 8.0, 'ladrillo', BR2);
      // stair slits
      ventana(lado, 4.45, 4.7, y, y + 1.9, m(XM), { vidrio: 0x3d474d, marco: FR, grosor: 0.04 });
      ventana(lado, 5.3, 5.55, y, y + 1.9, m(XM), { vidrio: 0x3d474d, marco: FR, grosor: 0.04 });
      media(lado, 30.6, 33.0, y, y + 1.9, m(X0), tono(j, 2 + s), s);
    }
    // ground floor side windows
    for (const q of [[20.1, 21.8], [22.6, 24.3], [25.8, 28.2]])
      ventana(lado, q[0], q[1], 1.2, 2.6, m(XM), { vidrio: 0x56626a, marco: FR, nx: 2 });
    ventana(lado, 30.6, 33.0, 1.0, 2.7, m(X0), { vidrio: 0x7f8c91, marco: FR, nx: 2 });
  }

  // ---------- MAIN FACADE ----------
  const chicas = [[4.5, 6.7], [7.5, 9.7], [19.9, 22.1], [22.9, 25.1]];
  for (let j = 0; j < NF; j++) {
    const y = S0 + j * P;
    chicas.forEach((q, i) => chica('frente', q[0], q[1], y + 0.35, y + 1.8, 0, tono(j, i), i % 2 === 0));
    grande('frente', 11.5, 18.1, y - 0.1, y + 1.95, 0, tono(j, 2));
    media('frente', 1.48, 3.8, y, y + 1.9, ZC, tono(j, 1), 0);
    media('frente', W - 3.8, W - 1.48, y, y + 1.9, ZC, tono(j, 3), 1);
  }
  // ground floor, behind the hedge
  chicas.forEach((q, i) => chica('frente', q[0], q[1], 1.2, 2.65, 0, tono(1, i), i % 2 === 0));
  grande('frente', 11.5, 18.1, 0.7, 2.75, 0, 0x7f8c91);
  media('frente', 1.48, 3.8, 0.8, 2.7, ZC, 0x8d999d, 0);
  media('frente', W - 3.8, W - 1.48, 0.8, 2.7, ZC, 0x8d999d, 1);

  // ---------- BACK ----------
  for (let j = 0; j <= NF; j++) {
    const y = j === 0 ? 0.9 : S0 + (j - 1) * P;
    chicas.forEach((q, i) =>
      ventana('fondo', q[0], q[1], y + 0.3, y + 1.75, ZB, { vidrio: tono(j, i + 1), marco: FR }));
    ventana('fondo', 11.5, 18.1, y - 0.1, y + 1.9, ZB, { vidrio: tono(j, 4), marco: FR, nx: 2 });
    ventana('fondo', 1.2, 3.5, y, y + 1.9, ZB, { vidrio: tono(j, 2), marco: FR });
    ventana('fondo', W - 3.5, W - 1.2, y, y + 1.9, ZB, { vidrio: tono(j, 0), marco: FR });
  }

  // ---------- LEFT SIDE: ENTRANCE AND GARAGE ----------
  // garage opening
  pano('izq', 13.3, 17.9, 0, 2.75, XM - 0.03, 'liso', 0x17181a);
  caja(XM - 0.15, XM, 2.75, 3.05, 13.1, 18.1, 'concreto', 0x8f8a83);
  caja(XM - 0.15, XM, 0, 2.75, 13.1, 13.3, 'ladrillo', BR2);
  caja(XM - 0.15, XM, 0, 2.75, 17.9, 18.1, 'ladrillo', BR2);
  caja(XM - 0.1, XM, 2.3, 2.45, 13.3, 17.9, 'metal', 0xd9a520);
  // glazed lobby door under a sloping canopy
  ventana('izq', 8.6, 11.6, 0.05, 2.45, XM, { vidrio: 0x4a565c, marco: FR, nx: 3 });
  cuad([XM, 3.3, 8.1], [XM, 3.3, 12.1], [0.15, 2.65, 12.1], [0.15, 2.65, 8.1], 'metal', 0xc9ccca);
  caja(0.12, 0.2, 2.55, 2.68, 8.1, 12.1, 'metal', 0x8b8f90);
  for (const z of [8.1, 12.02]) {
    caja(0.12, XM, 2.55, 2.63, z, z + 0.08, 'metal', 0x8b8f90);
    caja(0.14, 0.22, 0, 2.6, z, z + 0.08, 'metal', 0x8b8f90);
  }
  aviso('izq', 6.4, 7.3, 2.7, 3.4, XM - 0.04, 'E1', { fondo: BR, tinta: 0xf0ece4 });

  // ---------- ROOF: LIFT AND STAIR HOUSING ----------
  caja(11.8, 17.8, RO, 22.05, 13.5, 19.0, 'ladrillo', BR2);
  caja(11.7, 17.9, 22.05, 22.2, 13.4, 19.1, 'concreto', GR);
  pano('frente', 12.4, 13.3, RO + 0.05, 21.9, 13.47, 'metal', 0x555a5c);
}
