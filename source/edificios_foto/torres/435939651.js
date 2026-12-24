export const medidas = { ancho: 23.1, fondo: 22.1, alto: 58 };
export default function edificio({caja, pano, techo, cuad, ventana}){
  const LAD = 0x9a5f45, LAD2 = 0x80492f, CON = 0x85817a, CO2 = 0x6f6b65, VID = 0x43525c, MAR = 0x2b2a29;
  const Y0 = 3.6, H = 2.75, N = 17, YT = Y0 + N * H, YP = YT + 0.8;
  const S = { frente: -1, fondo: 1, izq: -1, der: 1 };
  // Cuerpo central, brazos y cuatro esquinas salientes
  caja(2, 21.1, 0, YP - 0.4, 1.2, 20.9, 'ladrillo', LAD2);
  caja(6, 16.6, 0, YP, 0.1, 22, 'ladrillo', LAD);
  caja(1, 22.1, 0, YP, 8.6, 13.4, 'ladrillo', LAD);
  [[0.1, 4.6], [18.5, 23]].forEach(([a, b]) => [[0.6, 6], [16.1, 21.5]].forEach(([c, d]) => caja(a, b, 0, YP - 0.6, c, d, 'ladrillo', LAD)));
  // v: columna de ventanas con antepecho de concreto; b: ventana chica en muro de ladrillo
  const v = (c, a, b, p, w) => {
    const f = d => p + S[c] * d;
    pano(c, a, b, 0.9, YT, f(0.04), 'vidrio', VID);
    pano(c, a, b, 0, 0.9, f(0.12), 'concreto', CON);
    for (let i = 0; i <= N; i++) pano(c, a, b, Y0 + i * H - 0.45, i < N ? Y0 + i * H + 0.9 : YP - 0.6, f(0.12), 'concreto', CON);
    if (w) pano(c, w, w + 0.4, 0, YP - 0.6, f(0.3), 'concreto', CO2);
  };
  const b = (c, a, p) => { for (let i = 0; i < N; i++) pano(c, a, a + 0.9, Y0 + i * H + 0.9, Y0 + i * H + 2, p + S[c] * 0.05, 'vidrio', VID); };
  [['frente', 0.1, 0.6], ['fondo', 22, 21.5]].forEach(([c, pc, pe]) => {
    v(c, 0.5, 2.3, pe); v(c, 20.8, 22.6, pe);
    b(c, 3.3, pe); b(c, 18.9, pe);
    v(c, 6.3, 8.3, pc, 8.35); v(c, 14.3, 16.3, pc, 13.85);
    b(c, 10.85, pc);
    // Prisma de ladrillo que cuelga en la mitad alta
    const q = c === 'frente' ? [-0.7, 0.1] : [22, 22.8];
    caja(8.9, 10.3, Y0 + 7 * H, YP + 0.6, q[0], q[1], 'ladrillo', LAD);
    caja(12.3, 13.7, Y0 + 4 * H, YP + 0.6, q[0], q[1], 'ladrillo', LAD);
  });
  [['izq', 1, 0.1, 2], ['der', 22.1, 23, 21.1]].forEach(([c, pc, pe, ph]) => {
    v(c, 1.1, 2.9, pe); v(c, 19.2, 21, pe);
    b(c, 4.2, pe); b(c, 17, pe);
    v(c, 6.4, 8.2, ph); v(c, 13.8, 15.6, ph);
    v(c, 9.7, 12.3, pc, 12.4);
  });
  // Cajas de balcones en concreto: cuatro pisos en la esquina suroccidental y dos en la nororiental
  const balcon = (x0, x1, z0, z1, ex, ez, i0, n) => {
    for (let i = 0; i <= n; i++) caja(x0, x1, Y0 + (i0 + i) * H - 0.3, Y0 + (i0 + i) * H + (i < n ? 0.35 : 0.25), z0, z1, 'concreto', CO2);
    caja(ex, ex + 0.5, Y0 + i0 * H, Y0 + (i0 + n) * H, ez, ez + 0.5, 'concreto', CO2);
    for (let i = 0; i < n; i++) {
      const y = Y0 + (i0 + i) * H + 0.75;
      const fx = ex < 5 ? ['izq', x0 + 0.05] : ['der', x1 - 0.05], fz = ez < 5 ? ['frente', z0 + 0.05] : ['fondo', z1 - 0.05];
      pano(fx[0], z0, z1, y, y + 0.25, fx[1], 'metal', MAR); pano(fz[0], x0, x1, y, y + 0.25, fz[1], 'metal', MAR);
    }
  };
  balcon(-0.8, 4.9, -0.6, 5.9, -0.8, -0.6, 7, 4);
  balcon(18.2, 23.9, 16.2, 22.7, 23.4, 22.2, 13, 2);
  // Remate: cuatro aletas de ladrillo y tambor curvo de concreto
  [[5.2, 0.9], [16, 0.9], [5.2, 19.7], [16, 19.7]].forEach(([x, z], k) => caja(x, x + 1.6, YP - 1, k % 3 ? 58 : 56.6, z, z + 1.6, 'ladrillo', LAD));
  const P = [], M = 12, R = 7.2;
  for (let k = 0; k <= M; k++) P.push([11.55 + R * Math.cos(2 * Math.PI * k / M), 11.05 + R * Math.sin(2 * Math.PI * k / M)]);
  for (let k = 0; k < M; k++) {
    const [a, q] = [P[k], P[k + 1]];
    cuad([a[0], YP - 0.8, a[1]], [q[0], YP - 0.8, q[1]], [q[0], 54.6, q[1]], [a[0], 54.6, a[1]], 'concreto', CON);
  }
  for (let k = 0; k < M; k += 2) cuad([11.55, 54.2, 11.05], [P[k][0], 54.2, P[k][1]], [P[k + 1][0], 54.2, P[k + 1][1]], [P[k + 2][0], 54.2, P[k + 2][1]], 'concreto', CO2);
  // Portería
  ventana('frente', 9, 13.6, 0.05, 2.9, 0.1, { vidrio: VID, marco: MAR, nx: 4 });
  caja(8.4, 14.2, 3, 3.3, -1, 0.2, 'concreto', CON);
}
