export const medidas = { ancho: 43.4, fondo: 12.8, alto: 16.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb5694f, LAD2 = 0xa85f47, VERDE = 0x4f6b4a, CON = 0x9a9284, CHI = 0xd2d0ca;
  const MARCO = 0x5a5348, NEGRO = 0x23221f, VID = 0x9fb4b8, VIDC = 0xb9c8c8;
  const T = 3.4;            // terrace level, on top of the stone wall
  const ZB = 12.6, ZF = 2.9; // back plane and recessed front plane
  const ZR = 7.2, YR = 15.2; // ridge
  const roofY = z => 10.1 + (z - 0.3) * (YR - 10.1) / (ZR - 0.3);

  // prism with sloping top and bottom, running along z
  const prisma = (x0, x1, z0, b0, t0, z1, b1, t1, mat, col) => {
    cuad([x0,b0,z0],[x0,b1,z1],[x0,t1,z1],[x0,t0,z0],mat,col);
    cuad([x1,b0,z0],[x1,b1,z1],[x1,t1,z1],[x1,t0,z0],mat,col);
    cuad([x0,t0,z0],[x1,t0,z0],[x1,t1,z1],[x0,t1,z1],mat,col);
    cuad([x0,b0,z0],[x1,b0,z0],[x1,t0,z0],[x0,t0,z0],mat,col);
    cuad([x0,b1,z1],[x1,b1,z1],[x1,t1,z1],[x0,t1,z1],mat,col);
  };

  // ---------- stone base ----------
  caja(0, 43.4, 0, T, -1.2, 11.4, 'concreto', 0x7d725f);
  caja(1.8, 41.5, 0, T, 11.4, ZB, 'concreto', 0x8d8270);
  const piedra = [0xb9ab8f, 0xa99c84, 0xc4b596, 0xb0a28a, 0xbfae88, 0xa39a88, 0xc9bda3];
  const filas = 7, cols = 56, pw = 43.4 / cols, ph = T / filas;
  const borde = (i, j) => (i <= 0 ? 0 : i >= cols ? 43.4 : i * pw + (((i * 37 + j * 53) % 11) - 5) * 0.04);
  for (let j = 0; j < filas; j++) for (let i = 0; i < cols; i++) {
    const dy = ((i * 5 + j * 3) % 4) * 0.02;
    pano('frente', borde(i, j) + 0.02, borde(i + 1, j) - 0.02, j * ph + 0.02, (j + 1) * ph - 0.02 - dy, -1.225,
      'concreto', piedra[(i * 11 + j * 17 + ((i * j) % 5)) % 7]);
  }
  aviso('frente', 40.5, 42.5, 2.5, 3.05, -1.25, 'Pinos', {fondo: 0xb9ab8f, tinta: 0x3a3a3c});

  // dark steel fence on the wall
  for (let i = 0; i <= 108; i++) {
    const x = 0.05 + i * 0.4;
    caja(x, x + 0.09, T, T + 2.0, -1.1, -1.0, 'metal', 0x2f2b29);
  }
  caja(0.05, 43.34, T + 0.2, T + 0.27, -1.0, -0.95, 'metal', 0x2f2b29);
  caja(0.05, 43.34, T + 1.7, T + 1.77, -1.0, -0.95, 'metal', 0x2f2b29);

  // ---------- main body ----------
  caja(3.8, 39.6, T, 11.95, ZF, ZB, 'ladrillo', LAD);
  inclinado(3.8, 39.6, YR, ZR, 11.95, ZB, 'liso', VERDE);

  // brick gable wall between modules
  const muro = (x0, x1) => {
    caja(x0, x1, T, 11.4, 0.35, 0.9, 'ladrillo', LAD);
    prisma(x0, x1, 0.9, T, 11.4, ZF, T, 13.09, 'ladrillo', LAD);
    prisma(x0, x1, ZF, 11.8, 13.09, 6.0, 11.8, 15.7, 'ladrillo', LAD);
    caja(x0, x1, 11.8, 15.7, 6.0, 7.4, 'ladrillo', LAD);
    prisma(x0, x1, 7.4, 11.8, 15.7, ZB, 11.8, 12.4, 'ladrillo', LAD);
  };

  // balcony wrapping the corner of a projecting module; s = -1 left corner, 1 right corner
  const balcon = (xc, s) => {
    const xa = s < 0 ? xc - 0.9 : xc - 1.9, xb = s < 0 ? xc + 1.9 : xc + 0.9;
    const xe = xc + s * 0.9;
    caja(xa, xb, 6.2, 6.4, -0.5, 0.62, 'concreto', CON);
    caja(Math.min(xc, xe), Math.max(xc, xe), 6.2, 6.4, 0.62, ZF, 'concreto', CON);
    baranda('frente', xa, xb, 6.4, -0.45, {alto: 0.95, color: NEGRO, cada: 0.35});
    baranda('izq', -0.45, s < 0 ? 2.0 : 0.6, 6.4, xa + 0.05, {alto: 0.95, color: NEGRO, cada: 0.35});
    baranda('der', -0.45, s < 0 ? 0.6 : 2.0, 6.4, xb - 0.05, {alto: 0.95, color: NEGRO, cada: 0.35});
  };

  // ---------- projecting modules with the long green roof ----------
  const saliente = (x0, x1) => {
    const g = 0.35, xm = (x0 + x1) / 2;
    caja(x0 + g, x1 - g, T, 10.0, 0.6, ZF, 'ladrillo', LAD);
    muro(x0, x0 + g);
    muro(x1 - g, x1);
    inclinado(x0 + g, x1 - g, roofY(0.3), 0.3, YR, ZR, 'liso', VERDE);
    prisma(xm - 0.17, xm + 0.17, 0.5, 10.0, roofY(0.5) + 0.32, ZR, YR - 0.2, YR + 0.32, 'ladrillo', LAD);
    // concrete frame
    caja(x0 - 0.1, x1 + 0.1, 9.35, 10.1, -0.25, 0.62, 'concreto', CON);
    caja(xm - 0.27, xm + 0.27, T, 9.35, 0.05, 0.62, 'concreto', CON);
    caja(x0 + g, x1 - g, 6.05, 6.4, 0.3, 0.62, 'concreto', CON);
    [[x0 + g + 0.08, xm - 0.32], [xm + 0.32, x1 - g - 0.08]].forEach(([a, b]) => {
      ventana('frente', a, b, 6.45, 9.3, 0.6, {vidrio: VID, marco: MARCO, nx: 2, grosor: 0.09});
      ventana('frente', a, b, T + 0.15, 5.95, 0.6, {vidrio: 0x7d9094, marco: MARCO, nx: 2});
      // pair of skylights
      const w = 1.12, c = (a + b) / 2;
      [c - w - 0.06, c + 0.06].forEach(s0 => {
        const za = 2.0, zb = 2.95;
        prisma(s0, s0 + w, za, roofY(za) - 0.05, roofY(za) + 0.09, zb, roofY(zb) - 0.05, roofY(zb) + 0.09, 'metal', 0x6b6a62);
        const zc = za + 0.1, zd = zb - 0.1;
        cuad([s0 + 0.09, roofY(zc) + 0.11, zc], [s0 + w - 0.09, roofY(zc) + 0.11, zc],
             [s0 + w - 0.09, roofY(zd) + 0.11, zd], [s0 + 0.09, roofY(zd) + 0.11, zd], 'vidrio', 0xc3d2d8);
      });
    });
    balcon(x0, -1);
    balcon(x1, 1);
  };
  saliente(11.2, 17.8);
  saliente(25.55, 32.15);

  // ---------- chimneys ----------
  const chimenea = (x0, lado) => {
    const x1 = x0 + 0.75, z0 = 2.05, z1 = 2.95, top = 16.2;
    caja(x0, x1, T, top, z0, z1, 'liso', CHI);
    for (let y = T + 0.6; y < top - 0.2; y += 0.6) {
      pano('frente', x0, x1, y, y + 0.035, z0 - 0.012, 'liso', 0x8b8a86);
      pano('izq', z0, z1, y, y + 0.035, x0 - 0.012, 'liso', 0x8b8a86);
      pano('der', z0, z1, y, y + 0.035, x1 + 0.012, 'liso', 0x8b8a86);
    }
    pano(lado, z0 + 0.12, z1 - 0.12, 13.3, 15.8, lado === 'izq' ? x0 - 0.025 : x1 + 0.025, 'metal', NEGRO);
    caja(x0 - 0.04, x1 + 0.04, top, top + 0.1, z0 - 0.04, z1 + 0.04, 'metal', 0x55534f);
  };

  // ---------- recessed brick modules between chimneys ----------
  const ladrillo = (x0, x1) => {
    const xm = (x0 + x1) / 2;
    chimenea(x0 + 0.03, 'izq');
    chimenea(x1 - 0.78, 'der');
    caja(x0, x1, 11.9, 12.6, ZF, 3.15, 'ladrillo', LAD);
    caja(xm - 0.27, xm + 0.27, T, 12.9, 2.5, 3.15, 'ladrillo', LAD2);
    techo(x0, x1, 3.15, 4.6, 11.97, 'concreto', 0x8c857a);
    // set back attic
    caja(x0, x1, 11.9, 13.75, 4.6, 5.0, 'ladrillo', LAD);
    inclinado(x0, x1, 13.65, 4.3, YR, ZR, 'liso', VERDE);
    caja(x0, x1, 13.55, 13.67, 4.28, 4.62, 'liso', 0x3f5540);
    prisma(xm - 0.17, xm + 0.17, 3.1, 11.9, 12.9, 6.4, 11.9, 15.35, 'ladrillo', LAD);
    [[x0 + 0.9, xm - 0.37], [xm + 0.37, x1 - 0.9]].forEach(([a, b]) => {
      [[10.0, 11.7], [7.0, 8.7], [4.1, 5.8]].forEach(([y0, y1], k) => {
        ventana('frente', a, b, y0 + 0.42, y1, ZF, {vidrio: k === 0 ? VIDC : VID, marco: MARCO});
        ventana('frente', a, b, y0, y0 + 0.42, ZF, {vidrio: 0x7f9497, marco: MARCO, nx: 2});
      });
      ventana('frente', a - 0.5, b + 0.1, 12.1, 13.5, 4.6, {vidrio: VID, marco: 0x4a4640, nx: 3});
      baranda('frente', a - 0.1, b + 0.08, 12.6, 3.02, {alto: 0.65, color: NEGRO, cada: 0.45});
    });
  };
  ladrillo(3.8, 11.2);
  ladrillo(17.8, 25.55);
  ladrillo(32.15, 39.6);

  // ---------- end modules with terrace and rounded brick tower ----------
  const extremo = (der) => {
    const m = x => der ? x : 43.4 - x;
    const box = (a, b, y0, y1, z0, z1, mat, col) =>
      caja(Math.min(m(a), m(b)), Math.max(m(a), m(b)), y0, y1, z0, z1, mat, col);
    const rg = (a, b) => [Math.min(m(a), m(b)), Math.max(m(a), m(b))];
    const xi = 39.6, xo = 43.2, zt = 3.4, r = 2.0, y0 = 9.9, y1 = 15.6;
    const lado = der ? 'der' : 'izq';
    box(xi + 0.3, xo, T, 9.95, 0.6, 11.4, 'ladrillo', LAD);
    const [g0, g1] = rg(xi, xi + 0.3);
    muro(g0, g1);
    // concrete frame
    box(xi + 0.2, xo, 9.3, 10.05, 0.1, 0.65, 'concreto', CON);
    box(xo - 0.4, xo, T, 9.3, 0.2, 0.65, 'concreto', CON);
    box(xi + 0.3, xo - 0.4, 6.05, 6.4, 0.3, 0.62, 'concreto', CON);
    pano(lado, 0.65, 3.4, 9.3, 9.95, m(xo + 0.015), 'concreto', CON);
    const [w0, w1] = rg(xi + 0.38, xo - 0.46);
    ventana('frente', w0, w1, 6.45, 9.22, 0.6, {vidrio: VIDC, marco: MARCO, nx: 2, grosor: 0.09});
    ventana('frente', w0, w1, T + 0.15, 5.95, 0.6, {vidrio: 0x7d9094, marco: MARCO, nx: 2});
    balcon(m(xi), der ? -1 : 1);
    // terrace
    const [t0, t1] = rg(xi + 0.3, xo);
    techo(t0, t1, 0.65, zt, 9.98, 'concreto', 0x8c857a);
    baranda('frente', t0, t1, 10.05, 0.3, {alto: 0.95, color: NEGRO, cada: 0.35});
    baranda(lado, 0.65, zt + 1.0, 9.95, m(xo - 0.06), {alto: 1.0, color: NEGRO, cada: 0.35});
    // rounded tower
    const pts = [[xi, zt], [xo - r, zt]];
    const N = 10;
    for (let i = 1; i <= N; i++) {
      const a = i / N * Math.PI / 2;
      pts.push([xo - r + r * Math.sin(a), zt + r - r * Math.cos(a)]);
    }
    pts.push([xo, 11.4]);
    pts.push([xi, 11.4]);
    pts.push([xi, zt]);
    for (let i = 0; i < pts.length - 1; i++) {
      const p = pts[i], q = pts[i + 1];
      cuad([m(p[0]), y0, p[1]], [m(q[0]), y0, q[1]], [m(q[0]), y1, q[1]], [m(p[0]), y1, p[1]], 'ladrillo', LAD);
    }
    for (let i = 1; i < N + 2; i++) {
      const p = pts[i], q = pts[i + 1];
      cuad([m(xi), y1, p[1]], [m(p[0]), y1, p[1]], [m(q[0]), y1, q[1]], [m(xi), y1, q[1]], 'concreto', 0x857c70);
    }
    const [v0, v1] = rg(40.55, 41.15);
    ventana('frente', v0, v1, 10.15, 12.0, zt, {vidrio: VIDC, marco: MARCO});
    // outer side windows
    [[4.2, 5.7], [7.1, 8.6], [10.3, 11.8], [13.0, 14.3]].forEach(([a, b]) => {
      ventana(lado, 6.2, 7.5, a, b, m(xo), {vidrio: VID, marco: MARCO});
      ventana(lado, 8.7, 10.0, a, b, m(xo), {vidrio: VID, marco: MARCO});
    });
    // back windows
    const [b0, b1] = rg(xi + 0.9, xo - 0.7);
    [[4.2, 5.7], [7.1, 8.6], [10.3, 11.8]].forEach(([a, b]) =>
      ventana('fondo', b0, b1, a, b, 11.4, {vidrio: VID, marco: MARCO, nx: 2}));
  };
  extremo(false);
  extremo(true);

  // ---------- back facade ----------
  [[3.8, 11.2], [11.2, 17.8], [17.8, 25.55], [25.55, 32.15], [32.15, 39.6]].forEach(([x0, x1]) => {
    rejilla(x0 + 0.4, x1 - 0.4, T, 11.8, 2, 3, (a0, a1, y0, y1, i, j) => {
      ventana('fondo', a0, a1, y0 + (j === 0 ? 0.1 : 0.75), y1 - 0.35, ZB,
        {vidrio: VID, marco: MARCO, nx: 2});
    }, {margenX: 0.45, margenY: 0});
  });
  caja(3.8, 39.6, 11.75, 11.97, ZB - 0.05, ZB + 0.12, 'concreto', CON);
}
