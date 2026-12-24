export const medidas = { ancho: 13.1, fondo: 21.3, alto: 17.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e6, MURO = 0xc9cccc, PERFIL = 0xb9c3c3, OSCURO = 0x26383a, AZUL = 0x2b459c;
  const Y0 = 4.6, Y1 = 5.4, Y2 = 14.6, Y3 = 16.2, YR = 15.9;
  const G = 0.12, HP = (Y2 - Y1) / 3;

  // Footprint, inset by d: rounded left corner, straight front, wide curved right corner
  function planta(d){
    const P = [];
    for (let i = 0; i <= 4; i++){
      const a = Math.PI / 2 * i / 4;
      P.push([1.65 - (1.4 - d) * Math.cos(a), 1.65 - (1.4 - d) * Math.sin(a)]);
    }
    for (let i = 1; i <= 6; i++) P.push([1.65 + 6.95 * i / 6, 0.25 + d]);
    P.push([9.525, 0.25 + d]);
    for (let i = 0; i <= 6; i++){
      const a = Math.PI / 2 * i / 6;
      P.push([10.45 + (2.6 - d) * Math.sin(a), 2.85 - (2.6 - d) * Math.cos(a)]);
    }
    P.push([13.05 - d, 21.1 - d], [6.95 + d, 21.1 - d], [6.95 + d, 18 - d],
           [3.45 + d, 18 - d], [3.45 + d, 15.8 - d], [0.25 + d, 15.8 - d]);
    return P;
  }
  const N = 25;
  function tramo(P, i, y0, y1, mat, col){
    const a = P[i], b = P[(i + 1) % N];
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  }
  function anillo(A, B, i, y, mat, col){
    const j = (i + 1) % N;
    cuad([A[i][0], y, A[i][1]], [A[j][0], y, A[j][1]], [B[j][0], y, B[j][1]], [B[i][0], y, B[i][1]], mat, col);
  }
  function losa(d, y, mat, col){
    const P = planta(d);
    const q = (x0, x1, z0, z1) => cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);
    for (let i = 0; i < 18; i++){
      const a = P[i], b = P[i + 1];
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [b[0], y, 2.9], [a[0], y, 2.9], mat, col);
    }
    q(0.25 + d, 13.05 - d, 2.9, 15.8 - d);
    q(3.45 + d, 13.05 - d, 15.8 - d, 18 - d);
    q(6.95 + d, 13.05 - d, 18 - d, 21.1 - d);
  }
  const PE = planta(0), PV = planta(G), PH = planta(G - 0.025), PI = planta(0.28);

  // Solid core and slabs
  caja(0.6, 12.7, Y0 + 0.02, Y2 + 0.1, 3, 15.5, 'liso', 0x3a4646);
  losa(G, Y0, 'liso', 0x74787a);
  losa(0.28, YR, 'concreto', 0x9b9d9c);

  // Top white fascia with parapet
  for (let i = 0; i < N; i++){
    tramo(PE, i, Y2, Y3, 'liso', BLANCO);
    tramo(PI, i, YR, Y3, 'liso', 0xcfd1d1);
    anillo(PE, PI, i, Y3, 'liso', 0xd9dbdb);
    anillo(PE, PV, i, Y2, 'liso', 0xb5b9ba);
  }
  // Lower white band (only on the raised part and the back)
  for (let i = 0; i < N; i++){
    if (i >= 10 && i <= 18) continue;
    tramo(PE, i, Y0, Y1, 'liso', BLANCO);
    anillo(PE, PV, i, Y0, 'liso', 0xc4c7c8);
    anillo(PE, PV, i, Y1, 'liso', 0xd5d8d8);
  }
  for (const k of [10, 19]){
    const a = PE[k], b = PV[k];
    cuad([a[0], Y0, a[1]], [b[0], Y0, b[1]], [b[0], Y1, b[1]], [a[0], Y1, a[1]], 'liso', BLANCO);
  }

  // Curtain wall: front and both rounded corners
  const vid = [0x2b4648, 0x304f50, 0x43706e];
  const vidD = [0x44786f, 0x4c857a, 0x5b988b];
  function vidrio(i, y0, y1, col){
    if (i >= 4 && i < 12) pano('frente', PV[i][0], PV[i + 1][0], y0, y1, 0.25 + G, 'vidrio', col);
    else tramo(PV, i, y0, y1, 'vidrio', col);
  }
  for (let i = 0; i < 18; i++){
    const der = i >= 10;
    for (let f = 0; f < 3; f++){
      const a = Y1 + f * HP, b = a + HP;
      vidrio(i, a, b - 0.5, der ? vidD[f] : vid[f]);
      vidrio(i, b - 0.5, b, der ? 0x6fa99c : 0x527a78);
      tramo(PH, i, b - 0.53, b - 0.48, 'metal', OSCURO);
      if (f > 0) tramo(PH, i, a - 0.03, a + 0.03, 'metal', OSCURO);
    }
    if (der){
      tramo(PH, i, 0, 0.18, 'liso', 0x55595a);
      vidrio(i, 0.18, 2.7, 0x355f59);
      vidrio(i, 2.7, Y1, 0x40736a);
      tramo(PH, i, 2.67, 2.74, 'metal', OSCURO);
      tramo(PH, i, Y1 - 0.04, Y1 + 0.04, 'metal', OSCURO);
    }
  }
  for (let i = 0; i <= 18; i++){
    const x = PV[i][0], z = PV[i][1], r = 0.035;
    caja(x - r, x + r, i >= 10 ? 0 : Y1, Y2, z - 0.06, z + 0.03, 'metal', PERFIL);
  }

  // Sides: glass bays in front, wall with windows behind
  function lado(cara, p, z0, z1, zf, base){
    const n = 4, w = (z1 - z0) / n, s = cara === 'der' ? 1 : -1;
    const e0 = p - (s < 0 ? 0.05 : 0.02), e1 = p + (s > 0 ? 0.05 : 0.02);
    for (let f = base < 1 ? -1 : 0; f < 3; f++){
      const a = f < 0 ? 0 : Y1 + f * HP, b = f < 0 ? Y1 : a + HP;
      for (let k = 0; k < n; k++){
        const c = z0 + k * w;
        pano(cara, c, c + w, a, b - 0.5, p, 'vidrio', cara === 'der' ? 0x4c857a : 0x304f50);
        pano(cara, c, c + w, b - 0.5, b, p, 'vidrio', cara === 'der' ? 0x6fa99c : 0x527a78);
      }
      pano(cara, z0, z1, b - 0.53, b - 0.47, p + s * 0.025, 'metal', OSCURO);
    }
    for (let k = 0; k <= n; k++){
      const c = z0 + k * w;
      caja(e0, e1, base, Y2, c - 0.035, c + 0.035, 'metal', PERFIL);
    }
    pano(cara, z1, zf, base, Y2, p, 'liso', MURO);
    rejilla(z1, zf, Y1, Y2, 3, 3, (a0, a1, y0, y1) => {
      ventana(cara, a0, a1, y0, y1, p, {vidrio: 0x36575a, marco: PERFIL, nx: 2});
    }, {margenX: 0.45, margenY: 0.7});
  }
  lado('izq', PV[0][0], 1.65, 9, 15.68, Y1);
  lado('der', PV[18][0], 2.85, 10.8, 20.98, 0);
  rejilla(10.8, 20.98, 0.6, 4.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, PV[18][0], {vidrio: 0x36575a, marco: PERFIL, nx: 2});
  }, {margenX: 0.5, margenY: 0.6});

  // Stepped back walls
  for (let i = 19; i < 24; i++) tramo(PV, i, Y1, Y2, 'liso', MURO);
  const atras = [[7.07, 12.93, 20.98, 3], [3.57, 7.07, 17.88, 2], [0.37, 3.57, 15.68, 1]];
  for (const [x0, x1, z, n] of atras){
    rejilla(x0, x1, Y1, Y2, n, 3, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, z, {vidrio: 0x36575a, marco: PERFIL, nx: 2});
    }, {margenX: 0.35, margenY: 0.75});
  }

  // Ground floor: enclosed right part and service core at the back
  pano('izq', 0.37, 15.8, 0, Y0, 8.6, 'liso', 0xb9bdbd);
  rejilla(0.5, 12, 0.2, 4.2, 5, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 8.6, {vidrio: 0x355f59, marco: PERFIL, ny: 2});
  }, {margenX: 0.12, margenY: 0.1});
  caja(3.6, 12.9, 0, Y0, 15.7, 17.86, 'concreto', 0xa9acab);
  caja(7.09, 12.9, 0, Y0, 17.86, 20.95, 'concreto', 0xa9acab);
  ventana('fondo', 8.2, 9.4, 0, 2.3, 20.95, {vidrio: 0x3a4648, marco: 0x6d7374});
  ventana('fondo', 10.2, 12.2, 1.2, 3, 20.95, {vidrio: 0x36575a, marco: PERFIL, nx: 2});

  // Beams under the raised slab
  caja(3.2, 8.6, Y0 - 0.4, Y0, 3.4, 3.9, 'concreto', 0x8f9393);
  caja(1.65, 2.15, Y0 - 0.35, Y0, 2, 15, 'concreto', 0x85898a);
  caja(6.75, 7.25, Y0 - 0.35, Y0, 2, 15, 'concreto', 0x85898a);

  // Round pillars with black and yellow safety stripes
  const cortes = [0, 0.28, 0.56, 0.84, 1.12, 1.4, Y0];
  const tonos = [0x222222, 0xe0a321, 0x222222, 0xe0a321, 0x222222, 0xaeb3b5];
  function pilar(cx, cz, r){
    const n = 10;
    for (let k = 0; k < n; k++){
      const a = 2 * Math.PI * k / n, b = 2 * Math.PI * (k + 1) / n;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      for (let s = 0; s < 6; s++)
        cuad([xa, cortes[s], za], [xb, cortes[s], zb], [xb, cortes[s + 1], zb], [xa, cortes[s + 1], za], 'liso', tonos[s]);
    }
  }
  for (const z of [1.7, 8, 14.4]){
    pilar(1.9, z, 0.37);
    pilar(7, z, 0.37);
  }

  // Main sign on the fascia
  aviso('frente', 3.15, 9.3, 15.02, 16.02, 0.225, 'COASMEDAS', {fondo: BLANCO, tinta: AZUL});
  aviso('frente', 6.2, 9.3, 14.66, 14.98, 0.225, 'Cooperativa de Ahorro y Crédito', {fondo: BLANCO, tinta: 0x5d6570});
  // "CA" emblem
  function arco(cx, cy, r0, r1, g0, g1, n, z, col){
    for (let k = 0; k < n; k++){
      const a = (g0 + (g1 - g0) * k / n) * Math.PI / 180, b = (g0 + (g1 - g0) * (k + 1) / n) * Math.PI / 180;
      cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z], [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z],
           [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), z], [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), z], 'liso', col);
    }
  }
  const zl = 0.22;
  arco(2.1, 15.52, 0.25, 0.41, 50, 310, 10, zl, AZUL);
  caja(2.02, 2.18, 15.44, 15.6, zl, 0.26, 'liso', AZUL);
  cuad([2.3, 15.13, zl], [2.48, 15.13, zl], [2.78, 15.7, zl], [2.72, 15.93, zl], 'liso', AZUL);
  cuad([3.12, 15.13, zl], [2.94, 15.13, zl], [2.68, 15.7, zl], [2.74, 15.93, zl], 'liso', AZUL);
  caja(2.64, 2.8, 15.16, 15.36, zl, 0.26, 'liso', AZUL);

  // Tall banner on the glass of the right part
  const pb = 0.29;
  caja(8.66, 10.4, 8.7, 14.4, pb, 0.38, 'liso', 0xb4bfbd);
  aviso('frente', 8.75, 10.3, 13.1, 13.6, pb - 0.012, 'COASMEDAS', {fondo: 0xb4bfbd, tinta: 0x3f7f9c});
  arco(9.52, 13.95, 0.15, 0.27, 40, 320, 8, pb - 0.012, 0x3f7f9c);
  aviso('frente', 8.72, 10.34, 12.2, 12.85, pb - 0.012, 'TENEMOS', {fondo: 0xb4bfbd, tinta: 0x46595f});
  pano('frente', 8.75, 10.3, 11.75, 12.05, pb - 0.012, 'liso', 0x596a6e);
  aviso('frente', 8.72, 10.34, 10.9, 11.6, pb - 0.012, 'PARTE', {fondo: 0xb4bfbd, tinta: 0x46595f});

  // Entrance and insurance poster
  ventana('frente', 8.68, 9.48, 0.05, 2.6, 0.33, {vidrio: 0x2c4446, marco: 0xe8eaea, grosor: 0.09, nx: 2});
  caja(9.57, 10.42, 0.4, 3.2, pb, 0.38, 'liso', 0xd6d3cf);
  pano('frente', 9.62, 10.37, 1.75, 3.1, pb - 0.012, 'liso', 0x5b5552);
  aviso('frente', 9.57, 10.42, 1.2, 1.7, pb - 0.012, 'Seguros', {fondo: 0xe2553a, tinta: 0xffffff});
  pano('frente', 9.65, 10.34, 0.65, 0.95, pb - 0.012, 'liso', 0x3b4570);

  // White round emblem on the curved glass
  {
    const a = PH[14], b = PH[15], cx = (a[0] + b[0]) / 2, cz = (a[1] + b[1]) / 2;
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l;
    const pt = (r, g) => [cx + ux * r * Math.cos(g), 13.1 + r * Math.sin(g), cz + uz * r * Math.cos(g)];
    for (let k = 0; k < 10; k++){
      const g = 0.7 + 4.9 * k / 10, h = 0.7 + 4.9 * (k + 1) / 10;
      cuad(pt(0.17, g), pt(0.3, g), pt(0.3, h), pt(0.17, h), 'liso', 0xe6efec);
    }
  }

  // Low gabled rooftop volume
  const rx0 = 5.6, rx1 = 9.6, rz0 = 3.2, rz1 = 9, ya = 16.7, yb = 17.25, xm = 7.6;
  caja(rx0, rx1, YR, ya, rz0, rz1, 'liso', 0xd3d6d6);
  cuad([rx0, ya, rz0], [xm, yb, rz0], [xm, yb, rz1], [rx0, ya, rz1], 'metal', 0xb3b8b9);
  cuad([xm, yb, rz0], [rx1, ya, rz0], [rx1, ya, rz1], [xm, yb, rz1], 'metal', 0xb3b8b9);
  for (const z of [rz0, rz1])
    cuad([rx0, ya, z], [rx1, ya, z], [xm + 0.03, yb - 0.01, z], [xm - 0.03, yb - 0.01, z], 'liso', 0xd3d6d6);
  // Stair and equipment room at the back
  caja(8.4, 12, YR, 17.1, 14, 18, 'concreto', 0xb4b7b6);
  ventana('izq', 15.2, 16.2, YR + 0.05, 16.95, 8.4, {vidrio: 0x4a5557, marco: 0x7a8081});
  caja(3, 4.6, YR, 16.8, 11, 12.4, 'metal', 0xa3a8a9);
}
