export const medidas = { ancho: 15.3, fondo: 27.0, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e6e8, W2 = 0xd6d7da, DK = 0x2a292b, GRIS = 0x8d8e90;
  const STONE = 0xa1988c, GRAVEL = 0xb8a78e, BLUE = 0x9aa7b8;
  const vid = [0x7f8d99, 0xb3a898, 0x66727d, 0xc3c6c8, 0x8f8b86];
  const g = (i) => vid[((i % 5) + 5) % 5];
  const base = [3.6, 6.25, 8.9, 11.55, 14.2]; // floors 2 to 6
  const TOP = 17.0;

  // low parapet around a flat roof
  function pretil(x0, x1, z0, z1, y, h, c){
    const t = 0.15;
    caja(x0, x1, y, y + h, z0, z0 + t, 'liso', c);
    caja(x0, x1, y, y + h, z1 - t, z1, 'liso', c);
    caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, 'liso', c);
    caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, 'liso', c);
  }

  // ---------- LEFT TOWER, oblique front ----------
  const A = [0.15, 1.7], B = [3.7, 0.1];
  const L = Math.sqrt((B[0]-A[0])*(B[0]-A[0]) + (B[1]-A[1])*(B[1]-A[1]));
  const ux = (B[0]-A[0])/L, uz = (B[1]-A[1])/L;
  const P = (t, y, o) => [A[0] + ux*t + uz*o, y, A[1] + uz*t - ux*o];
  const obl = (t0, t1, y0, y1, o, m, c) =>
    cuad(P(t0, y0, o), P(t1, y0, o), P(t1, y1, o), P(t0, y1, o), m, c);
  const TT = 17.3;
  caja(0.15, 3.7, 0, 3.6, 1.7, 9.15, 'liso', W);
  caja(0.15, 3.7, 3.6, TT, 1.7, 9.15, 'liso', W);
  obl(0, L, 3.6, TT, 0, 'liso', W);
  cuad([3.7, 3.6, 0.1], [3.7, 3.6, 1.7], [3.7, TT, 1.7], [3.7, TT, 0.1], 'liso', W);
  for (const y of [3.6, TT])
    cuad([0.15, y, 1.7], [3.7, y, 0.1], [3.7, y, 0.9], [3.7, y, 1.7], 'liso', y === TT ? GRIS : W2);
  techo(0.2, 3.65, 1.7, 9.1, TT + 0.01, 'concreto', GRIS);
  base.forEach((b, i) => {
    const y0 = b + 0.85, y1 = b + 2.2, t0 = 0.6, t1 = 3.4;
    obl(t0, t1, y0, y1, 0.03, 'metal', DK);
    const side = i === 0 ? 0x9b8259 : DK;
    obl(t0 + 0.07, t0 + 0.42, y0 + 0.08, y1 - 0.08, 0.045, 'metal', side);
    obl(t1 - 0.42, t1 - 0.07, y0 + 0.08, y1 - 0.08, 0.045, 'metal', side);
    obl(t0 + 0.12, t0 + 0.37, y0 + 0.13, y1 - 0.13, 0.06, 'vidrio', 0x8d979f);
    obl(t0 + 0.5, t1 - 0.5, y0 + 0.08, y1 - 0.08, 0.06, 'vidrio', i === 0 ? 0xa9a59b : g(i + 2));
    obl(t1 - 0.37, t1 - 0.12, y0 + 0.13, y1 - 0.13, 0.06, 'vidrio', 0x8d979f);
    obl(t0 - 0.05, t1 + 0.05, y0 - 0.06, y0, 0.05, 'metal', DK);
  });
  // barred ground floor window
  ventana('frente', 0.75, 3.25, 1.5, 3.2, 1.7, {vidrio: 0x59636a, marco: DK, grosor: 0.05, nx: 9, ny: 4});

  // ---------- MAIN BODY ----------
  const Z = 2.4, ZB = 8.7, XR = 15.15;
  // ground floor, with recessed entrance
  caja(3.7, 8.8, 0, 3.6, Z, ZB, 'liso', W);
  caja(10.0, 14.7, 0, 3.6, Z, ZB, 'liso', W);
  caja(8.8, 10.0, 0, 3.6, 3.4, ZB, 'liso', 0x77736f);
  // floors 2-5
  caja(3.7, XR, 3.6, 14.2, Z, ZB, 'liso', W);
  // floor 6: full-height ends and set-back penthouse
  caja(3.7, 5.2, 14.2, TOP, Z, ZB, 'liso', W);
  caja(12.7, XR, 14.2, TOP - 0.1, Z, ZB, 'liso', W);
  caja(5.2, 12.7, 14.2, 16.8, 4.0, ZB, 'liso', W2);
  techo(5.2, 12.7, Z, 4.0, 14.22, 'concreto', 0x9c958c);
  caja(5.2, 12.7, 16.8, 16.95, 3.6, ZB, 'liso', W);
  techo(5.25, 12.65, 3.65, ZB - 0.05, 16.96, 'concreto', GRIS);
  techo(3.75, 5.15, Z + 0.05, ZB - 0.05, TOP + 0.01, 'concreto', GRIS);
  techo(12.75, XR - 0.05, Z + 0.05, ZB - 0.05, TOP - 0.09, 'concreto', GRIS);
  // penthouse glazing and dividing chimney
  ventana('frente', 5.5, 8.7, 15.0, 16.45, 4.0, {vidrio: 0x5d6872, marco: DK, nx: 4});
  ventana('frente', 9.7, 12.4, 15.0, 16.45, 4.0, {vidrio: 0x5d6872, marco: DK, nx: 3});
  caja(8.95, 9.5, 14.2, 17.6, Z + 0.1, 4.4, 'liso', W);
  caja(9.0, 9.4, 14.2, 15.2, Z, Z + 0.15, 'liso', W);

  // ---------- PROJECTING BAYS ----------
  function mirador(x0, x1, zf, k){
    caja(x0 + 0.1, x1 - 0.1, 3.6, 14.0, zf + 0.12, Z, 'liso', W2);
    for (let i = 0; i < 4; i++){
      const b = base[i];
      caja(x0, x1, i === 0 ? 3.5 : b - 0.27, b + 1.0, zf, Z, 'liso', W);
      const v = i === 0 ? 0xb9b1a2 : g(i + k);
      ventana('frente', x0 + 0.12, x1 - 0.12, b + 1.0, b + 2.38, zf + 0.12,
        {vidrio: v, marco: DK, grosor: 0.06, nx: 2});
      ventana('izq', zf + 0.18, Z - 0.03, b + 1.0, b + 2.38, x0 + 0.1, {vidrio: v, marco: DK, grosor: 0.06});
      ventana('der', zf + 0.18, Z - 0.03, b + 1.0, b + 2.38, x1 - 0.1, {vidrio: v, marco: DK, grosor: 0.06});
    }
    // terrace slab and parapet
    caja(x0, x1, 13.93, 14.22, zf, Z, 'liso', W);
    caja(x0, x1, 14.22, 15.25, zf, zf + 0.15, 'liso', W);
    caja(x0, x0 + 0.15, 14.22, 15.25, zf + 0.15, Z, 'liso', W);
    caja(x1 - 0.15, x1, 14.22, 15.25, zf + 0.15, Z, 'liso', W);
  }
  mirador(5.2, 9.0, 1.4, 1);
  mirador(9.4, 12.7, 0.95, 3);

  // building name on the lowest band of the right bay
  aviso('frente', 9.7, 11.3, 4.05, 4.3, 0.93, 'MUIRFIELD GOLF', {fondo: W, tinta: 0x3a3634});

  // side columns of windows, floors 2-6
  base.forEach((b, i) => {
    ventana('frente', 3.95, 4.85, b + 0.95, b + 2.3, Z, {vidrio: g(i + 3), marco: DK, nx: 2});
    ventana('frente', 13.0, 14.85, b + 0.95, b + 2.3, Z, {vidrio: g(i + 1), marco: DK, nx: 2});
  });

  // ---------- GROUND FLOOR ----------
  const reja = (a0, a1, n, c) =>
    ventana('frente', a0, a1, 1.45, 3.25, Z, {vidrio: c, marco: DK, grosor: 0.05, nx: n, ny: 2});
  reja(3.9, 4.8, 5, 0x59636a);
  reja(5.95, 8.65, 12, 0x8a7a62);
  reja(10.2, 12.4, 10, 0x747a7c);
  reja(12.85, 14.45, 7, 0x747a7c);
  aviso('frente', 4.92, 5.84, 1.95, 2.3, Z - 0.02, '150-67', {fondo: W, tinta: 0x77777a});
  // entrance
  ventana('frente', 8.85, 9.95, 0.87, 3.2, 3.4, {vidrio: 0x2f3438, marco: 0x1d1c1d, nx: 2, ny: 2});
  caja(8.8, 10.0, 0, 0.85, Z, 3.4, 'concreto', 0xc9bfae);
  for (let s = 0; s < 5; s++)
    caja(8.7, 10.1, s * 0.17, (s + 1) * 0.17, 0.5 + s * 0.3, Z, 'concreto', 0xcfc5b3);
  baranda('der', 0.55, 2.3, 0.85, 10.15, {alto: 0.85, color: 0xb5b7b9, cada: 0.6});

  // stone planters
  caja(3.75, 8.7, 0, 0.85, 0.4, Z, 'concreto', STONE);
  caja(10.1, 12.1, 0, 0.85, 0.4, Z, 'concreto', STONE);
  caja(12.1, 14.7, 0, 0.85, 1.4, Z, 'concreto', STONE);
  techo(3.85, 8.6, 0.5, Z, 0.86, 'concreto', GRAVEL);
  techo(10.2, 12.1, 0.5, Z, 0.86, 'concreto', GRAVEL);
  techo(12.1, 14.7, 1.5, Z, 0.86, 'concreto', GRAVEL);
  // stone tile pattern and ventilation slots
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < 2; j++)
      if ((i + j) % 2 === 0)
        pano('frente', 3.77 + i * 0.61, 3.77 + (i + 1) * 0.61, j * 0.42, (j + 1) * 0.42, 0.39, 'concreto', j ? 0x8b8278 : 0xb7aea1);
  for (let i = 0; i < 3; i++)
    pano('frente', 4.2 + i * 1.55, 5.2 + i * 1.55, 0.1, 0.27, 0.375, 'liso', 0x1e1e20);
  pano('frente', 10.5, 11.6, 0.1, 0.27, 0.39, 'liso', 0x1e1e20);

  // ---------- RIGHT SIDE ----------
  caja(14.7, XR, 0, 1.05, 1.45, 5.4, 'ladrillo', BLUE);
  ventana('der', 3.3, 5.3, 1.65, 3.25, 14.7, {vidrio: 0x7b8284, marco: DK, grosor: 0.05, nx: 8});
  pano('der', 5.9, 8.4, 0, 2.1, 14.72, 'metal', 0x252629);
  for (let i = 0; i < 9; i++)
    pano('der', 6.0 + i * 0.27, 6.08 + i * 0.27, 0.05, 2.05, 14.735, 'metal', 0x46484b);
  caja(14.7, 14.9, 2.3, 2.42, 7.0, 7.3, 'metal', 0x55575a);
  // fine construction joints on the blank party wall
  for (let i = 1; i < 5; i++)
    pano('der', Z, ZB, base[i] - 0.02, base[i] + 0.02, XR + 0.01, 'liso', 0xc6c7ca);

  // ---------- CENTRAL STAIR / LIFT LINK ----------
  caja(6.45, 10.4, 0, TOP, 8.7, 13.9, 'liso', W2);
  techo(6.5, 10.35, 8.75, 13.85, TOP + 0.01, 'concreto', GRIS);
  caja(7.0, 9.9, TOP, 18.1, 9.4, 12.9, 'liso', W);
  caja(6.9, 10.0, 18.1, 18.2, 9.3, 13.0, 'concreto', GRIS);
  for (let i = 0; i < 6; i++){
    const y = i === 0 ? 1.4 : base[i - 1] + 1.0;
    ventana('izq', 10.7, 12.1, y, y + 1.2, 6.45, {vidrio: g(i), marco: DK, nx: 2});
    ventana('der', 10.7, 12.1, y, y + 1.2, 10.4, {vidrio: g(i), marco: DK, nx: 2});
  }

  // ---------- REAR BLOCK ----------
  const X0 = 0.1, X1 = 15.1, Z0 = 13.9, Z1 = 26.85;
  caja(X0, X1, 0, TOP, Z0, Z1, 'liso', W);
  techo(X0 + 0.1, X1 - 0.1, Z0 + 0.1, Z1 - 0.1, TOP + 0.01, 'concreto', GRIS);
  pretil(X0, X1, Z0, Z1, TOP, 0.4, W);
  caja(5.5, 9.0, TOP, 18.1, 18.5, 21.5, 'liso', W2);
  for (let i = 0; i < 6; i++){
    const y = i === 0 ? 1.3 : base[i - 1] + 0.95;
    // rear facade
    ventana('fondo', 0.9, 3.9, y, y + 1.35, Z1, {vidrio: g(i), marco: DK, nx: 3});
    ventana('fondo', 4.9, 6.3, y, y + 1.35, Z1, {vidrio: g(i + 2), marco: DK, nx: 2});
    ventana('fondo', 8.9, 10.3, y, y + 1.35, Z1, {vidrio: g(i + 1), marco: DK, nx: 2});
    ventana('fondo', 11.3, 14.3, y, y + 1.35, Z1, {vidrio: g(i + 3), marco: DK, nx: 3});
    // courtyard faces
    ventana('frente', 1.4, 4.6, y, y + 1.35, Z0, {vidrio: g(i + 1), marco: DK, nx: 3});
    ventana('frente', 11.5, 14.2, y, y + 1.35, Z0, {vidrio: g(i + 2), marco: DK, nx: 3});
    ventana('fondo', 1.0, 2.9, y, y + 1.35, 9.15, {vidrio: g(i), marco: DK, nx: 2});
    ventana('fondo', 11.4, 14.0, y, y + 1.35, ZB, {vidrio: g(i + 4), marco: DK, nx: 3});
  }
  for (let i = 1; i < 5; i++){
    pano('der', Z0, Z1, base[i] - 0.02, base[i] + 0.02, X1 + 0.01, 'liso', 0xc6c7ca);
    pano('izq', Z0, Z1, base[i] - 0.02, base[i] + 0.02, X0 - 0.01, 'liso', 0xc6c7ca);
  }
}
