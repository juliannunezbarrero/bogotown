export const medidas = { ancho: 108.3, fondo: 145.6, alto: 87.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PL = 4.8, YC = 9.3, Y0 = 10.4, H = 3.6;
  const PIEDRA = 0x68696c, PIEDRA2 = 0x7b7c7f, NEGRO = 0x2b2d30, GRIS = 0x4a4b4d;
  const VID = 0x59606a, VIDOSC = 0x27313b, ANTE = 0xb4cac5, BLANCO = 0xdcdddc, CREMA = 0xd6cdb6;
  const MARCO = 0x5d6468, ACERO = 0x9aa1a4;

  // box attached to wall plane p, projecting d outwards
  function tira(cara, a0, a1, y0, y1, p, d, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.05, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.05, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p + 0.05, y0, y1, a0, a1, mat, col);
    else caja(p - 0.05, p + d, y0, y1, a0, a1, mat, col);
  }
  function signo(cara){ return (cara === 'frente' || cara === 'izq') ? -1 : 1; }

  // light curtain wall: pale spandrels, tinted glass, mullions, rail
  function fachada(cara, a0, a1, p, n, nt, detalle){
    const s = signo(cara);
    const m = Math.max(1, Math.round((a1 - a0) / 1.5)), w = (a1 - a0) / m;
    const tonos = [0x737983, 0x474f5a, 0x828a90];
    for (let j = 0; j < n; j++){
      const y = Y0 + j * H;
      const hueco = nt && j >= nt[0] && j < nt[1];
      const a = hueco ? a0 + 3 : a0;
      pano(cara, a, a1, y, y + H, p + s * 0.04, 'vidrio', VID);
      tira(cara, a0, a1, y, y + 1.1, p, 0.16, 'vidrio', ANTE);
      if (!detalle) continue;
      tira(cara, a0, a1, y + 1.6, y + 1.67, p, 0.24, 'metal', ACERO);
      for (let i = 0; i < m; i++){
        const b = a0 + i * w;
        if (b < a - 0.01) continue;
        const k = (i * 7 + j * 5 + i * j) % 11;
        if (k < 3) pano(cara, b, b + w, y + 1.1, y + H, p + s * 0.08, 'vidrio', tonos[k]);
        if ((i * 7 + j * 11) % 29 === 0)
          ventana(cara, b + 0.12, b + w - 0.12, y + 1.75, y + 2.25, p + s * 0.08, {vidrio: 0x30363d, marco: 0xb5babc, saliente: 0.2, grosor: 0.06});
      }
    }
    const yt = Y0 + n * H;
    for (let i = 0; i <= m; i++){
      let b0 = a0 + i * w - 0.035;
      b0 = Math.max(a0, Math.min(a1 - 0.07, b0));
      const q = p + s * 0.2;
      if (nt && b0 < a0 + 2.9){
        pano(cara, b0, b0 + 0.07, Y0, Y0 + nt[0] * H, q, 'metal', MARCO);
        pano(cara, b0, b0 + 0.07, Y0 + nt[1] * H, yt, q, 'metal', MARCO);
      } else pano(cara, b0, b0 + 0.07, Y0, yt, q, 'metal', MARCO);
    }
  }

  // dark glazing with projecting horizontal fins
  function oscura(cara, a0, a1, p, n, d){
    const s = signo(cara), yt = Y0 + n * H;
    pano(cara, a0, a1, Y0, yt, p + s * 0.04, 'vidrio', VIDOSC);
    for (let j = 0; j < n; j++){
      const y = Y0 + j * H;
      pano(cara, a0, a1, y, y + 0.75, p + s * 0.09, 'liso', 0x59646a);
      tira(cara, a0, a1, y + 0.75, y + 0.92, p, d, 'metal', 0x51575c);
      tira(cara, a0, a1, y + 1.5, y + 1.57, p, 0.22, 'metal', ACERO);
    }
    const m = Math.round((a1 - a0) / 1.6), w = (a1 - a0) / m;
    for (let i = 1; i < m; i++) pano(cara, a0 + i * w - 0.03, a0 + i * w + 0.03, Y0, yt, p + s * 0.13, 'metal', 0x3b4248);
  }

  function torre(t){
    const {x0, x1, z0, z1, gx, n, nt} = t;
    const zs = z0 + 8, yt = Y0 + n * H, xr = x0 + 1;
    // ground floor and canopy
    caja(x0 + 0.5, x1 - 0.5, 0, YC, z0 + 0.5, z1, 'concreto', PIEDRA);
    const cx0 = x0 - 3, cx1 = x1 + 2.2, cz0 = z0 - 2.6;
    caja(cx0, cx1, YC, Y0, cz0, z1, 'liso', BLANCO);
    cuad([cx0 + 0.1, YC - 0.02, cz0 + 0.1], [cx1 - 0.1, YC - 0.02, cz0 + 0.1], [cx1 - 0.1, YC - 0.02, z1], [cx0 + 0.1, YC - 0.02, z1], 'liso', CREMA);

    // front volume (glass corner), with open balconies at the notch
    if (nt){
      const ya = Y0 + nt[0] * H, yb = Y0 + nt[1] * H;
      caja(x0, gx, Y0, ya, z0, zs, 'liso', MARCO);
      caja(x0 + 3, gx, ya, yb, z0, zs, 'liso', MARCO);
      caja(x0, x0 + 3, ya, yb, z0 + 3, zs, 'liso', MARCO);
      caja(x0, gx, yb, yt, z0, zs, 'liso', MARCO);
      pano('frente', x0, x0 + 3, ya, yb, z0 + 2.96, 'vidrio', VIDOSC);
      pano('izq', z0, z0 + 3, ya, yb, x0 + 2.96, 'vidrio', VIDOSC);
      for (let j = nt[0] + 1; j < nt[1]; j++)
        caja(x0, x0 + 3, Y0 + j * H - 0.1, Y0 + j * H + 0.3, z0, z0 + 3, 'liso', CREMA);
    } else caja(x0, gx, Y0, yt, z0, zs, 'liso', MARCO);
    // shadow slot + stone corner
    caja(gx, gx + 0.8, Y0, yt + 1, z0 + 0.8, zs, 'liso', 0x1f2225);
    caja(gx + 0.8, x1, Y0, yt + 3, z0, zs, 'concreto', PIEDRA);
    for (let j = 0; j < n; j++){
      const y = Y0 + j * H;
      const c = j % 3 === 1 ? 0x858689 : PIEDRA2;
      pano('frente', gx + 0.8, x1, y + 0.2, y + 1.3, z0 - 0.04, 'concreto', c);
      pano('der', z0, zs, y + 0.2, y + 1.3, x1 + 0.04, 'concreto', c);
    }
    // rear volume
    caja(xr, x1, Y0, yt, zs, z1, 'liso', 0x3d4246);
    caja(x0 - 0.2, xr + 0.2, Y0, yt + 2.2, zs, zs + 0.9, 'concreto', PIEDRA);

    fachada('frente', x0, gx, z0, n, nt, true);
    fachada('izq', z0, zs, x0, n, nt, true);
    oscura('izq', zs + 0.9, z1, xr, n, 0.45);
    oscura('der', zs, z1, x1, n, 0.65);
    fachada('fondo', xr, x1, z1, n, null, false);

    // crown: glass parapet in front, recessed gallery under flat slab behind
    caja(x0, gx, yt, yt + 1.6, z0 - 0.1, z0 + 0.1, 'vidrio', ANTE);
    caja(x0 - 0.1, x0 + 0.1, yt, yt + 1.6, z0, zs, 'vidrio', ANTE);
    techo(x0 + 0.1, gx, z0 + 0.1, zs, yt + 0.04, 'concreto', 0x8d8d8a);
    caja(xr + 1.6, x1 - 1.6, yt, yt + 2.2, zs, z1 - 1.5, 'liso', 0x474c50);
    for (let k = 0; k < 5; k++){
      const z = zs + 1.8 + k * (z1 - zs - 2.6) / 4;
      caja(xr + 0.1, xr + 0.6, yt, yt + 2.2, z, z + 0.5, 'concreto', PIEDRA2);
      caja(x1 - 0.6, x1 - 0.1, yt, yt + 2.2, z, z + 0.5, 'concreto', PIEDRA2);
    }
    caja(x0 - 0.6, x1 + 0.9, yt + 2.2, yt + 2.8, zs, z1 + 0.8, 'liso', 0x777a7c);
    techo(x0 - 0.4, x1 + 0.7, zs + 0.2, z1 + 0.6, yt + 2.83, 'concreto', 0x969692);
    const xm = (x0 + x1) / 2;
    caja(xm - 5, xm + 6, yt + 2.8, yt + 5, zs + 3, z1 - 4, 'concreto', 0x85868a);

    // ground floor glazing
    const zf = z0 + 0.5, xi = x0 + 0.5, xd = x1 - 0.5;
    const nf = Math.max(2, Math.round((gx - xi) / 5.5));
    rejilla(xi, gx, PL + 0.1, 7.7, nf, 1, (a0, a1, y0, y1) => {
      ventana('frente', a0 + 0.08, a1 - 0.08, y0, y1, zf, {vidrio: 0x5f757b, marco: 0xc3c9c9, nx: 3});
    }, {margenX: 0, margenY: 0});
    pano('frente', xi, gx, 7.75, YC, zf - 0.05, 'vidrio', 0xb9c8c3);
    caja(gx + 0.1, gx + 1.7, 0, YC, z0 + 0.1, zf + 0.1, 'concreto', PIEDRA);
    rejilla(zf, z1, PL + 0.1, 7.7, 4, 1, (a0, a1, y0, y1, i) => {
      ventana('izq', a0 + 0.35, a1 - 0.35, y0, y1, xi, {vidrio: 0x5f757b, marco: 0xc3c9c9, nx: 3});
      ventana('der', a0 + 0.35, a1 - 0.35, y0, y1, xd, {vidrio: 0x55707e, marco: 0xc3c9c9, nx: 3});
      pano('izq', a0 + 0.35, a1 - 0.35, 7.8, YC, xi - 0.05, 'vidrio', 0xb9c8c3);
      pano('der', a0 + 0.35, a1 - 0.35, 7.8, YC, xd + 0.05, 'vidrio', 0xb9c8c3);
      if (i > 0){
        caja(x0 + 0.2, xi + 0.1, 0, YC, a0 - 0.3, a0 + 0.3, 'concreto', PIEDRA);
        caja(xd - 0.1, x1 - 0.2, 0, YC, a0 - 0.3, a0 + 0.3, 'concreto', PIEDRA);
      }
    }, {margenX: 0, margenY: 0});
  }

  // ---------- Podium ----------
  const L1 = [[1.1, 35.4, 107.9], [7.4, 41.7, 107.9], [26, 23.1, 107.8], [37.2, 11.9, 94.9]];
  const L2 = [[37.2, 2.7, 94.9], [42.4, 3.4, 88.9], [44.9, 3.7, 88.9], [60, 5.6, 72.0], [71.7, 8, 62.9], [83.5, 10.4, 55],
    [96.1, 13, 48.4], [111.6, 16.1, 42.2], [127.8, 19.4, 37.8], [143, 22.5, 35.4]];
  const PT = 5.6;
  function muro(xa, za, xb, zb, y1, col){
    cuad([xa, 0, za], [xb, 0, zb], [xb, y1, zb], [xa, y1, za], 'concreto', col);
  }
  function losas(L, izquierda){
    for (let i = 0; i < L.length - 1; i++){
      const a = L[i], b = L[i + 1];
      cuad([a[1], PL, a[0]], [a[2], PL, a[0]], [b[2], PL, b[0]], [b[1], PL, b[0]], 'concreto', 0xa7a39b);
      muro(a[2], a[0], b[2], b[0], PT, NEGRO);
      if (izquierda) muro(a[1], a[0], b[1], b[0], PT, GRIS);
    }
  }
  losas(L1, false);
  losas(L2, true);
  cuad([1.9, PL, 30.9], [5.6, PL, 30.9], [11.9, PL, 37.2], [2.7, PL, 37.2], 'concreto', 0xa7a39b);
  muro(1.9, 30.9, 5.6, 30.9, PT, GRIS);
  muro(1.9, 30.9, 2.7, 37.2, PT, GRIS);
  muro(22.5, 143, 35.4, 143, PT, GRIS);
  muro(35.4, 1.1, 41.7, 7.4, PL, GRIS);
  muro(5.6, 30.9, 11.9, 37.2, PL, GRIS);
  techo(21, 36, 92, 124, PL + 0.05, 'liso', 0x66784d);

  // front wall: grey stretch with sign, black stretch forward
  muro(35.4, 1.1, 72, 1.1, PL, GRIS);
  caja(71.9, 107.9, 0, PT, 0.5, 1.3, 'concreto', NEGRO);
  caja(70.6, 72.2, 0, PT + 0.2, 0.4, 1.4, 'concreto', 0x5b5c5e);
  caja(35.6, 37.0, 0, PL + 0.2, 0.9, 1.5, 'concreto', 0x3a3b3d);
  for (let k = 1; k < 7; k++){
    pano('frente', 72.2, 107.9, k * 0.8, k * 0.8 + 0.05, 0.46, 'liso', 0x55585b);
    if (k < 6) pano('frente', 42.2, 70.6, k * 0.8, k * 0.8 + 0.04, 1.06, 'liso', 0x3a3b3d);
  }
  for (let k = 0; k < 14; k++)
    pano('frente', 73.5 + k * 2.4, 75.3 + k * 2.4, 0.86 + ((k * 3) % 5) * 0.8, 1.58 + ((k * 3) % 5) * 0.8, 0.47, 'concreto', 0x3d4043);
  // louvred gate
  pano('frente', 37.2, 42, 0, 4.4, 1.04, 'metal', 0x2f363c);
  for (let k = 0; k < 14; k++) caja(37.2, 42, 0.2 + k * 0.3, 0.32 + k * 0.3, 0.95, 1.12, 'metal', 0x4d565d);
  // sign and stepped logo
  aviso('frente', 47, 54.5, 2.6, 3.6, 1.0, 'PARALELO 108', {fondo: GRIS, tinta: 0xd8d8d2});
  aviso('frente', 47, 54.5, 2.0, 2.5, 1.0, 'AV. CRA 45 No. 108 - 27', {fondo: GRIS, tinta: 0xc8c8c2});
  for (let k = 0; k < 6; k++){
    const y = 2.0 + k * 0.33;
    cuad([44.6 + k * 0.17, y, 1.0], [45.6, y - 0.1, 1.0], [45.6, y + 0.12, 1.0], [44.6 + k * 0.17, y + 0.2, 1.0], 'metal', 0xc9c9c4);
    cuad([45.7, y - 0.1, 1.0], [46.4, y + 0.05, 1.0], [46.4, y + 0.24, 1.0], [45.7, y + 0.12, 1.0], 'metal', 0xb0b0ab);
  }
  caja(44.4, 54.8, 1.72, 1.8, 0.98, 1.12, 'metal', 0xc9c9c4);
  baranda('frente', 37, 70.6, PL, 1.25, {alto: 1.05, color: ACERO, vidrio: 0xa9c4be});

  // ---------- Diagonal grand staircase with central escalators ----------
  const N = 26, R = 6.3;
  const pt = (s, o, y) => [5.6 + 29.8 * s + o, y, 30.9 - 29.8 * s + o];
  for (let k = 0; k < N; k++){
    const o0 = k * R / N, o1 = (k + 1) * R / N, ya = k * PL / N, yb = (k + 1) * PL / N;
    cuad(pt(0, o0, ya), pt(1, o0, ya), pt(1, o0, yb), pt(0, o0, yb), 'concreto', 0x857d70);
    cuad(pt(0, o0, yb), pt(1, o0, yb), pt(1, o1, yb), pt(0, o1, yb), 'concreto', 0xb5ac9c);
  }
  function rampa(s0, s1, dy, mat, col){
    cuad(pt(s0, 0, dy), pt(s1, 0, dy), pt(s1, R, PL + dy), pt(s0, R, PL + dy), mat, col);
  }
  function lateral(s, h, mat, col){
    cuad(pt(s, 0, 0), pt(s, R, PL), pt(s, R, PL + h), pt(s, 0, h), mat, col);
  }
  rampa(0.5, 0.53, 0.45, 'liso', 0xcfc8b8);
  rampa(0.53, 0.61, 0.3, 'metal', 0x3c4144);
  rampa(0.61, 0.64, 0.45, 'liso', 0xcfc8b8);
  cuad(pt(0.5, 0, 0), pt(0.64, 0, 0), pt(0.64, 0, 0.45), pt(0.5, 0, 0.45), 'liso', 0xcfc8b8);
  lateral(0.5, 0.45, 'liso', 0xcfc8b8);
  lateral(0.64, 0.45, 'liso', 0xcfc8b8);
  for (const s of [0.53, 0.57, 0.61]) lateral(s, 1.35, 'vidrio', 0x86aaa0);
  lateral(0.002, 1.05, 'vidrio', 0x9dbab3);
  lateral(0.998, 1.05, 'vidrio', 0x9dbab3);
  for (const s of [0.17, 0.33, 0.76, 0.88]){
    cuad(pt(s, 0, 0.92), pt(s, R, PL + 0.92), pt(s, R, PL + 1.0), pt(s, 0, 1.0), 'metal', 0xc2c6c7);
    for (let k = 0; k < 6; k++){
      const o = 0.03 + k * (R - 0.12) / 5, y = o / R * PL;
      cuad(pt(s, o, y - 0.05), pt(s, o + 0.05, y - 0.05), pt(s, o + 0.05, y + 1.0), pt(s, o, y + 0.95), 'metal', 0xc2c6c7);
    }
  }

  // ---------- Three stepped towers ----------
  torre({x0: 58, x1: 98, z0: 9, z1: 32, gx: 91, n: 20, nt: [16, 18]});
  torre({x0: 40, x1: 72, z0: 32, z1: 55, gx: 55, n: 16, nt: [8, 12]});
  torre({x0: 17, x1: 54, z0: 55, z1: 78, gx: 37, n: 11, nt: null});

  // ---------- Tenants on the front tower ----------
  ventana('frente', 93, 97.3, PL + 0.1, 7.7, 9.5, {vidrio: 0x40648c, marco: 0xc3c9c9, nx: 3});
  aviso('frente', 93, 97.3, 7.8, 9.1, 9.42, 'BBVA', {fondo: 0x8b9a9a, tinta: 0xffffff});
  aviso('der', 10.4, 14.2, 7.85, 9.1, 97.6, 'BBVA', {fondo: 0x8b9a9a, tinta: 0xffffff});
  aviso('der', 16.4, 20, 7.85, 9.1, 97.6, 'BBVA', {fondo: 0x8b9a9a, tinta: 0xffffff});
  aviso('izq', 10, 14.4, 7.9, 9.0, 58.4, 'Bancolombia', {fondo: 0x8f9d94, tinta: 0xffffff});
}
