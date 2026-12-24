export const medidas = { ancho: 20.4, fondo: 32.9, alto: 24 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ALU = 0x99a3a8, DARK = 0x2b343a, CONC = 0xb3afa5, GRIS = 0x6d6d6b, BLANCO = 0xd9d6cc;
  const NEGRO = 0x17181b, SOF = 0x2d2a29, VT = 0x86a0b0, VS = 0x6c8595, TIENDA = 0x3f4c52;
  const XR = 20.3, XL = 0.1, ZB = 32.7, YB = 5.4, YR = 20.8, YT = 21.3;
  const filas = [5.4, 6.6, 8.55, 9.5, 11.45, 12.4, 14.35, 15.3, 17.25, 18.2, 20.15, 21.3];

  // thin bar attached to a wall plane, projecting d outwards
  function barra(cara, a0, a1, y0, y1, p, d, color){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.02, 'metal', color);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.02, p + d, 'metal', color);
    else if (cara === 'izq') caja(p - d, p + 0.02, y0, y1, a0, a1, 'metal', color);
    else caja(p - 0.02, p + d, y0, y1, a0, a1, 'metal', color);
  }
  // curtain wall: alternating tall vision panes and short spandrels
  function muro(cara, cortes, p, top){
    const ys = filas.slice();
    ys[ys.length - 1] = top;
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const n = cortes.length - 1;
    for (let j = 0; j < ys.length - 1; j++){
      for (let i = 0; i < n; i++){
        const alt = (i * 3 + j * 5) % 4 === 0;
        const c = j % 2 ? (alt ? 0x92abb9 : VT) : (alt ? 0x748d9c : VS);
        pano(cara, cortes[i], cortes[i + 1], ys[j], ys[j + 1], p + s * 0.02, 'vidrio', c);
      }
    }
    for (let j = 0; j < ys.length; j++){
      const y0 = j === ys.length - 1 ? ys[j] - 0.1 : (j === 0 ? ys[j] : ys[j] - 0.035);
      barra(cara, cortes[0], cortes[n], y0, y0 + (j === 0 || j === ys.length - 1 ? 0.1 : 0.07), p, 0.07, j % 2 ? ALU : 0x59646b);
    }
    for (let i = 0; i <= n; i++){
      const a = Math.min(Math.max(cortes[i] - 0.03, cortes[0]), cortes[n] - 0.06);
      barra(cara, a, a + 0.06, YB, top, p, 0.08, ALU);
    }
  }
  function divisiones(a, b, n){
    const r = [];
    for (let i = 0; i <= n; i++) r.push(a + (b - a) * i / n);
    return r;
  }

  // ---------- TOWER: five staggered strips ----------
  const tiras = [
    { x0: XL, x1: 3.0, z: 3.4, top: 21.3, c: [XL, 1.65, 3.0] },
    { x0: 3.0, x1: 5.7, z: 2.55, top: 21.6, c: [3.0, 4.45, 5.7] },
    { x0: 5.7, x1: 8.4, z: 1.7, top: 21.9, c: [5.7, 7.15, 8.4] },
    { x0: 8.4, x1: 11.0, z: 0.85, top: 22.1, c: [8.4, 9.9, 11.0] },
    { x0: 11.0, x1: XR, z: 0, top: 21.3, c: divisiones(11.0, XR, 6) }
  ];
  const ZM = 27.6, ZN = 28.8;
  for (let i = 0; i < tiras.length; i++){
    const t = tiras[i];
    caja(t.x0, t.x1, YB, YR, t.z, ZM, 'liso', DARK);
    caja(t.x0, t.x1, YR, t.top, t.z, t.z + 0.25, 'metal', 0x737d82);
    muro('frente', t.c, t.z, t.top);
    if (i > 0){
      const zp = tiras[i - 1].z;
      caja(t.x0, t.x0 + 0.25, YR, t.top, t.z, zp + 0.25, 'metal', 0x737d82);
      muro('izq', [t.z, zp], t.x0, t.top);
    }
    techo(t.x0, t.x1, t.z + 0.25, ZM, YR + 0.02, 'concreto', 0x8f8d87);
    // slatted soffit
    cuad([t.x0, 5.38, t.z], [t.x1, 5.38, t.z], [t.x1, 5.38, ZM], [t.x0, 5.38, ZM], 'liso', SOF);
  }
  for (let x = 0.3; x < 20.1; x += 0.4){
    let z = 0;
    for (const t of tiras) if (x >= t.x0 && x < t.x1) z = t.z;
    const fin = x > 17.2 ? ZM : 5.4;
    cuad([x, 5.365, z + 0.1], [x + 0.13, 5.365, z + 0.1], [x + 0.13, 5.365, fin], [x, 5.365, fin], 'metal', 0x57504c);
  }
  // rear notch and rear strip
  caja(XL, 19.5, YB, YR, ZM, ZN, 'liso', 0x353c41);
  caja(XL, XR, YB, YR, ZN, ZB, 'liso', DARK);
  techo(XL, XR, ZN, ZB, YR + 0.02, 'concreto', 0x8f8d87);
  cuad([17, 5.38, ZN], [XR, 5.38, ZN], [XR, 5.38, ZB], [17, 5.38, ZB], 'liso', SOF);

  // right side: full curtain wall
  muro('der', divisiones(0, ZM, 18), XR, YT);
  muro('der', divisiones(ZN, ZB, 3), XR, YT);
  caja(XR - 0.25, XR, YR, YT, 0.25, ZM, 'metal', 0x737d82);
  caja(XR - 0.25, XR, YR, YT, ZN, ZB, 'metal', 0x737d82);
  // left side: glazed front corner, then party wall
  muro('izq', [3.4, 4.9], XL, YT);
  caja(XL, XL + 0.25, YR, YT, 3.65, ZB, 'concreto', CONC);
  pano('izq', 4.9, ZB, YB, YT, XL - 0.02, 'concreto', CONC);
  for (let f = 0; f < 5; f++){
    const y = 6.9 + f * 2.9;
    for (let k = 0; k < 4; k++){
      const z = 9 + k * 5.6;
      ventana('izq', z, z + 1.8, y, y + 1.4, XL - 0.02, { vidrio: 0x6f8794, marco: 0x6b7276, nx: 2, saliente: 0.05 });
    }
  }
  // back
  caja(XL, XR, YR, YT, ZB - 0.25, ZB, 'concreto', CONC);
  pano('fondo', XL, XR, YB, YT, ZB + 0.02, 'concreto', CONC);
  for (let f = 0; f < 5; f++){
    const y = 6.6 + f * 2.9;
    rejilla(0.8, 19.6, y, y + 1.8, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB + 0.02, { vidrio: 0x7890a0, marco: 0x7c8589, nx: 2, saliente: 0.06 });
    }, { margenX: 0.3, margenY: 0 });
  }

  // ---------- ROOF ----------
  caja(11.3, 18.4, YR, 22.6, 2.3, 7.5, 'liso', DARK);
  techo(11.3, 18.4, 2.3, 7.5, 22.62, 'concreto', 0x85847f);
  rejilla(11.3, 18.4, YR, 22.5, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.3, { vidrio: 0x8099a8, marco: ALU, grosor: 0.05 });
  }, { margenX: 0, margenY: 0 });
  rejilla(2.3, 7.5, YR, 22.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 18.4, { vidrio: 0x8099a8, marco: ALU, grosor: 0.05 });
  }, { margenX: 0, margenY: 0 });
  caja(XL, 0.75, YR, 22.5, 4.2, 6.2, 'concreto', 0x5c5d5d);
  // lift and machine room
  caja(11.5, 18.6, YR, 23.4, 14.5, 20.5, 'concreto', 0x5f5e5b);
  caja(11.4, 18.7, 23.4, 23.55, 14.4, 20.6, 'concreto', 0x4a4a49);
  ventana('der', 16, 19, 21.7, 22.8, 18.6, { vidrio: 0x5d717d, marco: 0x40464a, nx: 3 });
  caja(4, 8, YR, 22.4, 17, 21, 'concreto', 0x7b7975);
  // glazed pyramid skylight
  {
    const a = 14.2, b = 17.8, c = 9.2, d = 12.8, y0 = 21.5, y1 = 23.9;
    const mx = 16, mz = 11, e = 0.05;
    caja(a, b, YR, y0, c, d, 'metal', 0x7f898e);
    const B = [[a, y0, c], [b, y0, c], [b, y0, d], [a, y0, d]];
    const T = [[mx - e, y1, mz - e], [mx + e, y1, mz - e], [mx + e, y1, mz + e], [mx - e, y1, mz + e]];
    for (let i = 0; i < 4; i++){
      const k = (i + 1) % 4;
      cuad(B[i], B[k], T[k], T[i], 'vidrio', 0x9db3bf);
    }
  }

  // ---------- TWO-STOREY RECESSED BASE ----------
  const GX = 18.6, ZG = 4.1, ZF = 3.7, X2 = 17.0, Z2 = 5.6;
  caja(1.9, GX, 0, 2.9, ZG, ZB, 'liso', 0x55565a);
  caja(XL, 1.9, 0, 2.9, 8.2, ZB, 'concreto', CONC);
  caja(XL, 0.35, 0, YB, ZF, 8.2, 'liso', 0xc9c8c2);
  caja(XL, GX + 0.1, 2.9, 3.1, ZF, ZB, 'concreto', 0x77777a);
  caja(XL, GX + 0.1, 2.3, 2.9, ZF, ZG, 'liso', 0x4b4c4f);
  caja(XL, X2, 3.1, YB, Z2, ZB, 'liso', 0x4a4643);
  // stairs up to the terrace
  for (let i = 0; i < 9; i++) caja(0.35, 1.9, 0, 0.3 * (i + 1), 4.0 + i * 0.46, 8.2, 'concreto', 0xa7a49c);
  baranda('izq', 4.0, 5.2, 0.6, 1.88, { alto: 0.9, color: ALU, cada: 0.3 });

  // columns: wide grey piers below, pale shafts above
  for (const x of [4.9, 10.6, 16.3]){
    caja(x - 0.45, x + 0.45, 0, 3.1, 3.55, ZG, 'concreto', GRIS);
    caja(x - 0.3, x + 0.3, 3.1, YB, 3.75, 4.35, 'liso', BLANCO);
  }
  for (const z of [10, 16, 22, 28]){
    caja(GX - 0.5, GX, 3.1, YB, z - 0.3, z + 0.3, 'liso', BLANCO);
    caja(GX - 0.1, GX + 0.12, 0, 2.3, z - 0.35, z + 0.35, 'concreto', GRIS);
  }
  // terrace balustrades
  for (const r of [[0.35, 4.6], [5.2, 10.3], [10.9, 16.0], [16.6, GX]])
    baranda('frente', r[0], r[1], 3.1, 3.78, { alto: 0.95, color: 0xb4babd, vidrio: 0x9fb0b6 });
  baranda('der', 3.8, 27.5, 3.1, GX + 0.02, { alto: 0.95, color: 0xb4babd, vidrio: 0x9fb0b6 });

  // upper shops, front
  rejilla(0.5, 16.9, 3.15, 5.2, 8, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, Z2, { vidrio: 0x4b5a60, marco: 0x8b9295, nx: 2 });
  }, { margenX: 0.08, margenY: 0.02 });
  aviso('frente', 1.6, 3.2, 4.45, 5.0, Z2 - 0.1, 'Cusbattol', { fondo: 0x3a3029, tinta: 0xd8c9a2 });
  aviso('frente', 3.3, 4.2, 4.3, 4.95, Z2 - 0.1, 'SE ARRIENDA', { fondo: 0xd8b92e, tinta: 0x2a2a2a });
  aviso('frente', 5.8, 7.8, 4.6, 5.1, Z2 - 0.1, 'BIKUTA', { fondo: 0x2a2421, tinta: 0xc9a77c });
  pano('frente', 6.4, 7.1, 3.75, 4.5, Z2 - 0.1, 'liso', 0xc4472f);
  aviso('frente', 11.4, 12.7, 4.45, 4.95, Z2 - 0.1, 'CATALAN', { fondo: 0xd5d3cd, tinta: 0x33363a });
  // upper shops, right side
  rejilla(Z2 + 0.2, 27.4, 3.15, 5.2, 9, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, X2, { vidrio: 0x4b5a60, marco: 0x8b9295, nx: 2 });
  }, { margenX: 0.15, margenY: 0.02 });

  // street-level shopfronts
  function local(a0, a1, nx, marco){
    ventana('frente', a0, a1, 0.12, 2.3, ZG, { vidrio: TIENDA, marco: marco, nx: nx });
  }
  local(2.0, 4.4, 2, 0xb5b9ba);
  local(5.4, 7.7, 3, 0xc2c5c5);
  local(7.75, 8.6, 1, 0xc2c5c5);
  local(8.7, 10.1, 2, 0x8f7a55);
  local(11.1, 12.0, 1, 0x3a3d40);
  local(12.1, 13.2, 2, 0xd5d7d7);
  local(14.1, 15.8, 2, 0x25272a);
  local(17.2, 18.55, 2, 0x25272a);
  // la rebaja posters
  pano('frente', 5.5, 6.2, 0.35, 2.1, ZG - 0.08, 'liso', 0xd9b44a);
  pano('frente', 5.6, 6.1, 1.2, 1.95, ZG - 0.09, 'liso', 0x4f9cad);
  pano('frente', 6.2, 7.7, 1.0, 1.18, ZG - 0.08, 'liso', 0xe0a52c);
  pano('frente', 7.85, 8.5, 0.2, 1.0, ZG - 0.08, 'liso', 0xb8323a);
  // white folding security grilles
  function reja(a0, a1){
    const n = 5, w = (a1 - a0) / n;
    for (let i = 0; i <= n; i++) barra('frente', a0 + i * w - 0.015, a0 + i * w + 0.015, 0, 2.3, ZG, 0.1, 0xe2e3e0);
    for (let j = 0; j < 7; j++) barra('frente', a0, a1, 0.15 + j * 0.34, 0.18 + j * 0.34, ZG, 0.09, 0xe2e3e0);
  }
  reja(13.25, 14.0);

  // signs
  const S = ZF - 0.04;
  caja(0.3, 18.65, 2.32, 2.36, S, ZF, 'metal', 0x34373a);
  aviso('frente', 0.35, 4.4, 2.38, 3.08, S, 'Supermercado Naturista', { fondo: 0x2f5a5c, tinta: 0xe6ece6 });
  pano('frente', 0.45, 1.0, 2.46, 3.0, S - 0.02, 'liso', 0x5b9aa0);
  aviso('frente', 5.4, 8.35, 2.38, 3.08, S, 'la rebaja', { fondo: 0xb8354a, tinta: 0xf4e36a });
  pano('frente', 5.4, 5.75, 2.38, 3.08, S - 0.02, 'liso', 0xe2c33f);
  pano('frente', 8.0, 8.35, 2.38, 3.08, S - 0.02, 'liso', 0xe2c33f);
  aviso('frente', 8.4, 10.1, 2.38, 3.08, S, 'Pet Gourmet', { fondo: 0x6fa9bd, tinta: 0x5a3d26 });
  aviso('frente', 11.7, 13.2, 2.55, 3.08, S, 'envia', { fondo: 0xc23038, tinta: 0xffffff });
  pano('frente', 11.7, 13.2, 2.1, 2.55, S, 'liso', 0xd6dcdf);
  aviso('frente', 13.35, 15.8, 2.3, 3.1, S, 'Catalan', { fondo: NEGRO, tinta: 0xe9e7e2 });
  caja(15.9, 17.7, 2.3, 3.2, 3.4, ZF, 'liso', NEGRO);
  aviso('frente', 15.95, 17.65, 2.78, 3.15, 3.38, 'ELECTRODOMESTICOS HIGH END', { fondo: NEGRO, tinta: 0xe9e7e2 });
  aviso('frente', 15.95, 17.65, 2.35, 2.76, 3.38, 'COCINAS ESPAÑOLAS', { fondo: NEGRO, tinta: 0xe9e7e2 });
  aviso('frente', 17.72, 18.68, 2.3, 3.1, S, 'SWEET HOME', { fondo: NEGRO, tinta: 0xffffff });
  // yellow Whirlpool pillar wrap
  caja(16.76, 17.15, 0, 2.3, 3.6, ZG, 'liso', 0xe3bd22);
  aviso('frente', 16.78, 17.13, 1.0, 1.3, 3.57, 'Whirlpool', { fondo: 0xe3bd22, tinta: 0x2a2a2a });

  // right side shops with continuous black fascia
  caja(GX, GX + 0.14, 2.25, 3.1, ZF, 27.6, 'liso', NEGRO);
  aviso('der', 4.0, 7.6, 2.35, 3.02, GX + 0.17, 'SWEET HOME', { fondo: NEGRO, tinta: 0xffffff });
  aviso('der', 10.4, 15.4, 2.4, 2.95, GX + 0.17, 'ELECTRODOMESTICOS HIGH END', { fondo: NEGRO, tinta: 0xe9e7e2 });
  aviso('der', 17, 21, 2.4, 2.95, GX + 0.17, 'COCINAS ESPAÑOLAS', { fondo: NEGRO, tinta: 0xe9e7e2 });
  for (const v of [[4.2, 9.5], [10.5, 15.5], [16.5, 21.5], [22.5, 27.5]])
    ventana('der', v[0], v[1], 0.15, 2.22, GX, { vidrio: TIENDA, marco: 0x2b2d30, nx: 4 });
  ventana('der', 29, 31.8, 0, 2.3, GX, { vidrio: 0x3a4246, marco: 0x6b7072, nx: 4 });

  // back, lower storeys
  for (const y of [0.9, 3.5])
    rejilla(1, 16.6, y, y + 1.3, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: 0x5f727c, marco: 0x7c8589, nx: 2 });
    }, { margenX: 0.5, margenY: 0 });
}
