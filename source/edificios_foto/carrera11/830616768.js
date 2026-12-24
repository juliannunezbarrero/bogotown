export const medidas = { ancho: 11, fondo: 28.2, alto: 31.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x2a3250, LINEA = 0x4b5678, LINEA2 = 0x161c30;
  const LOSA = 0xaaa89f, MARCO = 0xc9cdca, NEGRO = 0x1b1d23;
  const VID = 0xa9c0c2, VIDOSC = 0x5f7a86, PORTAL = 0xd2d1cb;
  const X0 = 0.5, X1 = 10.4, ZT = 24, YB = 4.9, YT = 29.1, YP = 29.7;

  // ---------- Ground floor ----------
  caja(0, 11, 0, YB, 1.5, 28.2, 'liso', NEGRO);
  caja(0, 2.3, 0, YB, 0, 1.5, 'liso', NEGRO);
  caja(9.4, 11, 0, YB, 0, 1.5, 'liso', NEGRO);
  caja(2.3, 9.4, 3.5, YB, 0, 1.5, 'liso', NEGRO);
  // light entrance portal
  caja(2.0, 2.4, 0, 3.8, -0.45, 1.5, 'concreto', PORTAL);
  caja(9.3, 9.7, 0, 3.8, -0.45, 1.5, 'concreto', PORTAL);
  caja(2.0, 9.7, 3.45, 3.8, -0.45, 1.5, 'concreto', PORTAL);
  // recessed entrance glazing
  ventana('frente', 2.4, 4.6, 0.05, 3.42, 1.5, {vidrio: 0x3b3a38, marco: 0x22242a, nx: 2, ny: 1});
  ventana('frente', 4.6, 7.1, 0.05, 3.42, 1.5, {vidrio: 0x5a4a3a, marco: 0x22242a, nx: 2, ny: 1});
  ventana('frente', 7.1, 9.3, 0.05, 3.42, 1.5, {vidrio: 0x3b3a38, marco: 0x22242a, nx: 2, ny: 1});
  aviso('frente', 2.8, 9.0, 3.88, 4.6, -0.03, 'CLICK CLACK', {fondo: 0x1b1d23, tinta: 0xf1eee4});
  // dark panels beside the portal
  for (let i = 0; i < 4; i++) {
    caja(0.1 + i * 0.47, 0.5 + i * 0.47, 0.15, 4.6, -0.04, 0.02, 'metal', 0x292d38);
  }
  for (let i = 0; i < 2; i++) {
    caja(9.8 + i * 0.58, 10.32 + i * 0.58, 0.15, 4.6, -0.04, 0.02, 'metal', 0x292d38);
  }
  // canopy
  caja(0, 11, YB, 5.08, -0.9, 0.6, 'metal', 0x3b424b);
  // rear terrace over the ground floor
  techo(0, 11, ZT, 28.2, YB + 0.02, 'concreto', 0x8b8a85);
  baranda('fondo', 0.1, 10.9, YB, 28.1, {alto: 1.0, color: 0x3a3f48, cada: 0.5});

  // ---------- Tower ----------
  caja(X0, X1, YB, YT, 0, ZT, 'liso', AZUL);
  techo(X0, X1, 0, ZT, YT + 0.02, 'concreto', 0x85847f);
  caja(X0, X1, YT, YP, 0, 0.2, 'liso', AZUL);
  caja(X0, X1, YT, YP, ZT - 0.2, ZT, 'liso', AZUL);
  caja(X0, X0 + 0.2, YT, YP, 0.2, ZT - 0.2, 'liso', AZUL);
  caja(X1 - 0.2, X1, YT, YP, 0.2, ZT - 0.2, 'liso', AZUL);

  // ---------- Projecting glass boxes ----------
  // lado: the side that the box wraps around, down to depth zd
  function cajon(x0, x1, y0, y1, lado, zd, nx, ny, nz, vid) {
    const zf = -1.2, s = 0.26, m = 0.12;
    const bx0 = x0 + m, bx1 = x1 - m, bz = zf + m;
    const wy0 = y0 + s, wy1 = y1 - 0.16;
    caja(x0, x1, y0, wy0, zf, 0.1, 'concreto', LOSA);
    caja(x0, x1, wy1, y1, zf, 0.1, 'concreto', LOSA);
    caja(bx0, bx1, wy0, wy1, bz, 0.1, 'liso', MARCO);
    ventana('frente', bx0, bx1, wy0, wy1, bz, {vidrio: vid, marco: MARCO, nx: nx, ny: ny, grosor: 0.08});
    const izq = lado === 'izq';
    if (izq) {
      caja(x0, X0 + 0.1, y0, wy0, 0.1, zd, 'concreto', LOSA);
      caja(x0, X0 + 0.1, wy1, y1, 0.1, zd, 'concreto', LOSA);
      caja(bx0, X0 + 0.1, wy0, wy1, 0.1, zd - m, 'liso', MARCO);
    } else {
      caja(X1 - 0.1, x1, y0, wy0, 0.1, zd, 'concreto', LOSA);
      caja(X1 - 0.1, x1, wy1, y1, 0.1, zd, 'concreto', LOSA);
      caja(X1 - 0.1, bx1, wy0, wy1, 0.1, zd - m, 'liso', MARCO);
    }
    ventana('izq', bz, izq ? zd - m : -0.02, wy0, wy1, bx0,
      {vidrio: vid, marco: MARCO, nx: izq ? nz : 1, ny: ny, grosor: 0.08});
    ventana('der', bz, izq ? -0.02 : zd - m, wy0, wy1, bx1,
      {vidrio: vid, marco: MARCO, nx: izq ? 1 : nz, ny: ny, grosor: 0.08});
  }
  cajon(4.5, 10.95, 5.2, 12.2, 'der', 6.0, 4, 2, 4, VID);
  cajon(0.05, 6.2, 12.3, 15.7, 'izq', 11.0, 4, 1, 7, 0x91aaa9);
  cajon(4.5, 10.75, 15.9, 18.9, 'der', 8.5, 3, 1, 5, VIDOSC);
  cajon(0.15, 5.7, 19.2, 25.4, 'izq', 5.0, 3, 2, 3, VID);
  cajon(4.6, 10.75, 25.6, 28.7, 'der', 6.0, 3, 1, 4, VID);

  // ---------- Side windows: [z0, z1, y0, y1, nx, ny] ----------
  const vIzq = [
    [4.0, 10.5, 5.6, 7.6, 4, 1],
    [17.5, 21.5, 6.2, 11.6, 2, 2],
    [12.5, 19.5, 14.0, 21.0, 3, 2],
    [7.0, 10.0, 21.8, 25.0, 1, 1],
    [12.5, 16.0, 22.6, 25.6, 1, 1],
    [20.3, 23.0, 21.8, 24.6, 1, 1],
    [20.5, 23.3, 16.0, 19.0, 2, 1],
    [7.5, 11.5, 26.0, 28.4, 2, 1]
  ];
  const vDer = [
    [2.5, 7.5, 12.8, 15.3, 6, 1],
    [9.0, 13.0, 6.0, 11.6, 2, 2],
    [15.5, 20.5, 9.0, 11.6, 3, 1],
    [11.5, 16.5, 16.0, 18.7, 3, 1],
    [3.0, 7.0, 20.0, 24.8, 2, 2],
    [10.5, 14.0, 21.8, 24.8, 2, 1],
    [17.5, 21.5, 19.5, 24.8, 2, 2],
    [10.0, 15.0, 26.0, 28.4, 3, 1]
  ];
  for (const v of vIzq) ventana('izq', v[0], v[1], v[2], v[3], X0,
    {vidrio: 0xb3c4ca, marco: MARCO, nx: v[4], ny: v[5], grosor: 0.1, saliente: 0.1});
  for (const v of vDer) ventana('der', v[0], v[1], v[2], v[3], X1,
    {vidrio: 0xa9bfc6, marco: MARCO, nx: v[4], ny: v[5], grosor: 0.1, saliente: 0.1});

  // Rear facade: one row of windows per upper storey
  const vFondo = [];
  for (let i = 0; i < 7; i++) {
    const y = 5.6 + i * 3.42;
    const a = i % 2 ? 1.2 : 4.2;
    vFondo.push([a, a + 5.4, y, y + 2.3]);
    ventana('fondo', a, a + 5.4, y, y + 2.3, ZT, {vidrio: 0x8fa6ad, marco: MARCO, nx: 4, ny: 1});
  }

  // ---------- Random-line pattern of the perforated metal skin ----------
  function h(n) {
    const s = Math.sin(n * 12.9898 + 4.137) * 43758.5453;
    return s - Math.floor(s);
  }
  function trama(cara, a0, a1, y0, y1, p, paso, evitar, semilla) {
    const na = Math.floor((a1 - a0) / paso), ny = Math.floor((y1 - y0) / paso);
    const g = 0.03;
    for (let i = 0; i < na; i++) for (let j = 0; j < ny; j++) {
      const k = semilla + i * 131 + j * 17;
      const ca = a0 + (i + h(k)) * (a1 - a0) / na;
      const cy = y0 + (j + h(k + 0.37)) * (y1 - y0) / ny;
      const t = h(k + 0.71) * Math.PI;
      const L = paso * (0.7 + 0.6 * h(k + 0.93));
      const da = Math.cos(t) * L, dy = Math.sin(t) * L;
      const ma = Math.abs(da) + g, my = Math.abs(dy) + g;
      if (ca - ma < a0 || ca + ma > a1 || cy - my < y0 || cy + my > y1) continue;
      let choca = false;
      for (const r of evitar) {
        if (ca + ma > r[0] - 0.05 && ca - ma < r[1] + 0.05 &&
            cy + my > r[2] - 0.05 && cy - my < r[3] + 0.05) { choca = true; break; }
      }
      if (choca) continue;
      const qa = -Math.sin(t) * g, qy = Math.cos(t) * g;
      const P = (a, y) => cara === 'frente' ? [a, y, p] : [p, y, a];
      cuad(P(ca - da - qa, cy - dy - qy), P(ca + da - qa, cy + dy - qy),
           P(ca + da + qa, cy + dy + qy), P(ca - da + qa, cy - dy + qy),
           'liso', h(k + 0.19) > 0.3 ? LINEA : LINEA2);
    }
  }
  const eFrente = [
    [4.5, 10.95, 5.2, 12.2], [0.05, 6.2, 12.3, 15.7], [4.5, 10.75, 15.9, 18.9],
    [0.15, 5.7, 19.2, 25.4], [4.6, 10.75, 25.6, 28.7]
  ];
  for (let c = 0; c < 3; c++) {
    trama('frente', X0, X1, 5.1, YP, -0.02, 0.6, eFrente, 1000 + c * 7001);
  }
  const eIzq = vIzq.concat([[-1.2, 11.0, 12.3, 15.7], [-1.2, 5.0, 19.2, 25.4]]);
  const eDer = vDer.concat([[-1.2, 6.0, 5.2, 12.2], [-1.2, 8.5, 15.9, 18.9], [-1.2, 6.0, 25.6, 28.7]]);
  trama('izq', 0, ZT, 5.1, YP, X0 - 0.02, 0.85, eIzq, 31001);
  trama('der', 0, ZT, 5.1, YP, X1 + 0.02, 0.85, eDer, 52001);

  // ---------- Roof ----------
  baranda('frente', X0 + 0.1, X1 - 0.1, YP, 0.1, {alto: 0.9, color: 0x8c9496, vidrio: 0xa9c0c2});
  baranda('izq', 0.1, 10, YP, X0 + 0.1, {alto: 0.9, color: 0x8c9496, vidrio: 0xa9c0c2});
  baranda('der', 0.1, 10, YP, X1 - 0.1, {alto: 0.9, color: 0x8c9496, vidrio: 0xa9c0c2});
  caja(3.0, 8.0, YT, 31.1, 11, 18, 'liso', 0x343b52);
  caja(2.8, 8.2, 31.0, 31.2, 10.8, 18.2, 'concreto', LOSA);
  ventana('frente', 3.3, 7.7, YT + 0.1, 30.9, 11, {vidrio: VIDOSC, marco: MARCO, nx: 4, ny: 1});
  caja(2.0, 4.2, YT, 30.4, 20, 22, 'metal', 0x9a9d9c);
  caja(6.0, 8.6, YT, 30.2, 20, 22.4, 'metal', 0x8b8f90);
}
