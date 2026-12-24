export const medidas = { ancho: 72.4, fondo: 22.8, alto: 26.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e6e8, GR = 0x5a5b63, MA = 0x1f2023, VI = 0x75665a, VO = 0x4a4c50, RO = 0x8d8c88;
  const N = 8, HP = 2.7, Y0 = 1.0, H = 23.5, HA = 24.0;

  // solid box whose outer face lies on plane p, with thickness d going inward
  function bloque(cara, a0, a1, y0, y1, p, d, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p, p + d, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else if (cara === 'izq') caja(p, p + d, y0, y1, a0, a1, mat, col);
    else caja(p - d, p, y0, y1, a0, a1, mat, col);
  }
  const signo = (cara) => (cara === 'frente' || cara === 'izq') ? 1 : -1;

  function vidriera(cara, a0, a1, y0, y1, p, n, col){
    ventana(cara, a0, a1, y0, y1, p, {vidrio: col, marco: MA, grosor: 0.08});
    for (let k = 1; k < n; k++){
      const a = a0 + (a1 - a0) * k / n;
      pano(cara, a - 0.04, a + 0.04, y0, y1, p - signo(cara) * 0.04, 'metal', MA);
    }
  }

  // projecting spandrel bands with full-width recessed windows
  function fachada(cara, a0, a1, p, gris, n){
    const w0 = gris ? 0.85 : 0.95, w1 = gris ? 2.5 : 2.4;
    const mat = gris ? 'ladrillo' : 'liso', col = gris ? GR : BL;
    let y = 0;
    for (let i = 0; i < N; i++){
      const b = Y0 + i * HP;
      bloque(cara, a0, a1, y, b + w0, p, 0.15, mat, col);
      vidriera(cara, a0, a1, b + w0, b + w1, p + signo(cara) * 0.15, n, (i * 3 + n) % 5 === 0 ? VO : VI);
      y = b + w1;
    }
    bloque(cara, a0, a1, y, H, p, 0.15, 'liso', BL);
  }

  // simpler flat facade for the rear
  function trasera(a0, a1, p, gris){
    let y = 0;
    for (let i = 0; i < N; i++){
      const b = Y0 + i * HP;
      if (gris) pano('fondo', a0, a1, y, b + 0.9, p + 0.02, 'ladrillo', GR);
      ventana('fondo', a0, a1, b + 0.9, b + 2.4, p, {vidrio: VI, marco: MA});
      y = b + 2.4;
    }
  }

  function nucleo(x0, x1, z0, z1, gris){
    if (gris){
      caja(x0, x1, 0, H - 1.1, z0, z1, 'ladrillo', GR);
      caja(x0, x1, H - 1.1, H, z0, z1, 'liso', BL);
    } else caja(x0, x1, 0, H, z0, z1, 'liso', BL);
    techo(x0 + 0.2, x1 - 0.2, z0 + 0.2, z1 - 0.2, H + 0.03, 'concreto', RO);
  }

  // ---------- LEFT WING ----------
  nucleo(7.5, 10.75, 2.0, 11.65, false);
  nucleo(4.6, 8.15, 3.65, 13.5, false);
  nucleo(1.7, 4.6, 5.3, 7.2, true);
  nucleo(1.5, 4.6, 7.2, 13.5, false);
  nucleo(3.3, 8.15, 13.5, 17.4, false);
  nucleo(25.15, 28.2, 2.5, 11.65, false);
  nucleo(28.2, 31, 4.5, 11.65, false);
  nucleo(31, 33.65, 6.55, 11.65, true);
  // central and rear body
  nucleo(8.15, 55.6, 11.65, 20.7, false);

  fachada('frente', 7.5, 10.6, 1.85, false, 3);
  fachada('frente', 4.6, 7.5, 3.5, false, 3);
  fachada('frente', 1.7, 4.6, 5.15, true, 3);
  fachada('frente', 25.3, 28.2, 2.35, false, 3);
  fachada('frente', 28.2, 31, 4.35, false, 3);
  fachada('frente', 31, 33.8, 6.4, true, 3);
  fachada('der', 6.55, 11.5, 33.8, true, 3);
  fachada('izq', 13.5, 17.4, 3.15, false, 3);
  fachada('izq', 17.4, 20.7, 8.0, true, 3);

  // garage entrance under the first white step
  caja(7.8, 10.3, 0, 2.7, 1.79, 1.85, 'metal', 0x18191b);
  pano('frente', 7.95, 10.15, 0, 2.5, 1.77, 'metal', 0x2c2d30);

  // ribbon-window volumes on both ends
  for (let i = 0; i < N; i++){
    const b = Y0 + i * HP;
    vidriera('izq', 7.4, 13.3, b + 1.65, b + 2.35, 1.5, 4, VO);
    pano('izq', 10.2, 10.45, b + 0.75, b + 1.0, 1.48, 'metal', 0x55575a);
  }

  // ---------- FRONT GREY BAY WITH CHAMFERED CORNERS ----------
  caja(10.75, 25.15, 0, HA, 1.9, 11.65, 'liso', BL);
  caja(12, 24, 0, HA, 0.5, 1.9, 'liso', BL);
  techo(11, 24.9, 2.1, 11.4, HA + 0.03, 'concreto', RO);
  const esquinas = [
    {o: [10.6, 1.85], q: [12, 0.35], go: [10.75, 1.9], gq: [12, 0.56]},
    {o: [25.3, 1.85], q: [24, 0.35], go: [25.15, 1.9], gq: [24, 0.56]}
  ];
  function bandaFrontal(y0, y1, mat, col){
    caja(12, 24, y0, y1, 0.35, 0.5, mat, col);
    for (const e of esquinas){
      const o = e.o, q = e.q;
      cuad([o[0], y0, o[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [o[0], y1, o[1]], mat, col);
      for (const y of [y0, y1])
        cuad([o[0], y, o[1]], [q[0], y, q[1]], [q[0], y, 1.9], [o[0], y, 1.9], mat, col);
    }
    pano('der', 1.85, 2.5, y0, y1, 25.3, mat, col);
  }
  let yb = 0;
  for (let i = 0; i < N; i++){
    const b = Y0 + i * HP, s = b + 0.85, t = b + 2.5;
    bandaFrontal(yb, s, 'ladrillo', GR);
    vidriera('frente', 12, 16.9, s, t, 0.5, 3, VI);
    vidriera('frente', 19.1, 24, s, t, 0.5, 3, i % 3 === 1 ? VO : VI);
    for (const e of esquinas){
      const o = e.go, q = e.gq;
      cuad([o[0], s, o[1]], [q[0], s, q[1]], [q[0], t, q[1]], [o[0], t, o[1]], 'vidrio', VI);
      // slim dark rails at sill and head
      for (const r of [[s, s + 0.08], [t - 0.08, t]])
        cuad([o[0], r[0], o[1] - 0.04], [q[0], r[0], q[1] - 0.04], [q[0], r[1], q[1] - 0.04], [o[0], r[1], o[1] - 0.04], 'metal', MA);
    }
    yb = t;
  }
  bandaFrontal(yb, HA, 'liso', BL);
  // white vertical pier
  caja(16.9, 19.1, 0, HA, 0.23, 0.5, 'liso', BL);

  // ---------- CENTRAL RECESSED FRONT ----------
  fachada('frente', 33.8, 40, 11.5, false, 4);
  fachada('frente', 40, 47, 11.5, true, 4);
  fachada('frente', 47, 55.6, 11.5, false, 5);
  // main entrance
  caja(41.8, 45.2, 0, 3.2, 11.38, 11.5, 'metal', MA);
  ventana('frente', 42, 45, 0.05, 3.0, 11.38, {vidrio: VO, marco: MA, nx: 3, ny: 1});
  caja(41.5, 45.5, 3.2, 3.45, 11.24, 11.5, 'concreto', 0xc9cbcc);

  // ---------- RIGHT WING ----------
  nucleo(55.6, 58.1, 8.5, 20.7, false);
  nucleo(58.1, 60.6, 5.4, 21.0, false);
  nucleo(60.6, 64.6, 2.3, 21.0, true);
  nucleo(64.6, 68, 2.85, 21.0, false);
  nucleo(68, 70.9, 4.15, 19.6, false);
  nucleo(70.9, 71.65, 8, 13.5, false);

  fachada('frente', 55.6, 58.1, 8.35, false, 2);
  fachada('frente', 58.1, 60.6, 5.25, false, 2);
  fachada('frente', 60.6, 64.6, 2.15, true, 3);
  fachada('frente', 64.6, 68, 2.7, false, 3);
  fachada('frente', 68, 70.9, 4.0, true, 3);
  fachada('der', 4.15, 8, 71.05, true, 3);
  fachada('der', 13.5, 19.6, 71.05, false, 4);

  for (let i = 0; i < N; i++){
    const b = Y0 + i * HP;
    vidriera('der', 8.2, 13.3, b + 1.65, b + 2.35, 71.65, 4, VO);
    // windows on the stepped returns
    ventana('izq', 9.0, 11.0, b + 0.95, b + 2.4, 55.6, {vidrio: VI, marco: MA});
    ventana('izq', 5.9, 7.9, b + 0.95, b + 2.4, 58.1, {vidrio: VI, marco: MA});
  }

  // ---------- REAR ----------
  trasera(3.8, 7.4, 17.4, false);
  trasera(9.5, 16.5, 20.7, true);
  trasera(19, 26, 20.7, false);
  trasera(28.5, 35.5, 20.7, true);
  trasera(38, 45, 20.7, false);
  trasera(47.5, 54.5, 20.7, true);
  trasera(59.5, 66.5, 21.0, false);

  // ---------- ROOFTOP CORES ----------
  const cuartos = [[14, 20, 6, 11], [41, 47, 14, 18.5], [60.8, 66, 10, 15]];
  for (const c of cuartos){
    caja(c[0], c[1], H - 0.2, 25.8, c[2], c[3], 'liso', 0xd6d8da);
    caja(c[0] - 0.15, c[1] + 0.15, 25.8, 26.0, c[2] - 0.15, c[3] + 0.15, 'concreto', RO);
    ventana('frente', c[0] + 1, c[0] + 2.6, 24.5, 25.4, c[2], {vidrio: VO, marco: MA});
  }
}
