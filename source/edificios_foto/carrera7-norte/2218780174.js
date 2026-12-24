export const medidas = { ancho: 28.6, fondo: 33.6, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa2674b, LAD2 = 0x925a42, CON = 0xa0957f, CON2 = 0x8b816e;
  const OSC = 0x2b2623, MAR = 0x4d453b, TEJ = 0x77706a;
  const VID = [0x59656e, 0xb4b8b5, 0x4b565e, 0x8d979b, 0x626e75, 0xc2c1b6, 0x515c64];
  const N = 5, H = 2.65, Y0 = 2.7, HV = 1.3, B = 1.6, T = 15.2;
  const vid = k => VID[((k * 5 + (k >> 2)) % 7 + 7) % 7];

  // One window per storey
  const columna = (cara, a0, a1, p, nx, k, desde = 0, alto = HV) => {
    for (let i = desde; i < N; i++) {
      const y = Y0 + i * H;
      ventana(cara, a0, a1, y, y + alto, p, { vidrio: vid(k + i * 3), marco: MAR, nx, ny: 1 });
    }
  };

  // Volume with a sloped top (shed roof)
  const cuna = (x0, x1, z0, z1, y, ya, yb) => {
    pano('frente', x0, x1, y, ya, z0, 'ladrillo', LAD);
    pano('fondo', x0, x1, y, yb, z1, 'ladrillo', LAD);
    cuad([x0, y, z0], [x0, y, z1], [x0, yb, z1], [x0, ya, z0], 'ladrillo', LAD);
    cuad([x1, y, z0], [x1, y, z1], [x1, yb, z1], [x1, ya, z0], 'ladrillo', LAD);
    inclinado(x0, x1, ya, z0, yb, z1, 'concreto', TEJ);
  };

  // Oblique wall with windows; (nx,nz) is the outward normal
  const oblicuo = (xa, za, xb, zb, nx, nz, vanos, k) => {
    cuad([xa, 0, za], [xb, 0, zb], [xb, T, zb], [xa, T, za], 'ladrillo', LAD);
    const P = (t, y, d) => [xa + (xb - xa) * t + nx * d, y, za + (zb - za) * t + nz * d];
    for (let i = 0; i < N; i++) {
      const y = Y0 + i * H;
      vanos.forEach(([t0, t1], j) => {
        const m = 0.012;
        cuad(P(t0 - m, y - 0.07, 0.03), P(t1 + m, y - 0.07, 0.03), P(t1 + m, y + HV + 0.07, 0.03), P(t0 - m, y + HV + 0.07, 0.03), 'metal', MAR);
        const c = (t0 + t1) / 2;
        cuad(P(t0, y, 0.06), P(c - 0.005, y, 0.06), P(c - 0.005, y + HV, 0.06), P(t0, y + HV, 0.06), 'vidrio', vid(k + i + j));
        cuad(P(c + 0.005, y, 0.06), P(t1, y, 0.06), P(t1, y + HV, 0.06), P(c + 0.005, y + HV, 0.06), 'vidrio', vid(k + i + j));
      });
    }
  };

  // ---------- FRONT WING: masses ----------
  caja(0.1, 15.4, B, T, 2.6, 6.1, 'ladrillo', LAD);
  caja(5.1, 14.2, 0, T, 6.1, 11.3, 'ladrillo', LAD);
  caja(0.1, 14.2, 0, T, 11.3, 17.9, 'ladrillo', LAD);
  caja(14.2, 15.9, 0, T, 13.3, 18.4, 'ladrillo', LAD);
  caja(12.7, 14.2, 0, T, 17.9, 18.4, 'ladrillo', LAD);

  // Semi-basement parking under the front wing
  caja(3, 15.4, 0, B, 3.6, 6.1, 'ladrillo', 0x5d4136);
  caja(0.1, 3, 0, B, 3.2, 6.1, 'ladrillo', LAD);
  for (const [a, b] of [[3.4, 5.1], [5.9, 9.1], [9.9, 12.5], [13.1, 15.2]])
    pano('frente', a, b, 0.1, 1.45, 3.57, 'liso', OSC);
  cuad([0.1, B, 0.2], [15.4, B, 2.2], [15.4, B, 3.6], [0.1, B, 3.6], 'concreto', 0x5b554c);
  for (const [x, z] of [[0.2, 0.4], [5.3, 1.1], [9.3, 1.6], [12.7, 2.3]])
    caja(x, x + 0.38, 0, B, z, z + 0.4, 'concreto', CON);

  // ---------- MAIN FACADE: stepped bays and brick piers ----------
  caja(0.1, 0.8, B, 15.8, 0.15, 2.6, 'ladrillo', LAD);
  caja(4.9, 6.5, B, 15.9, 0.88, 2.6, 'ladrillo', LAD);
  caja(9.0, 10.1, B, 15.9, 1.36, 2.6, 'ladrillo', LAD);
  const bahias = [[0.8, 4.9, 1.05, 3], [6.5, 9.0, 1.55, 3], [10.1, 12.9, 1.85, 3], [12.9, 15.4, 2.2, 3]];
  bahias.forEach(([a, b, z, nx], j) => {
    caja(a, b, B, 15.4, z, 2.6, 'concreto', CON);
    columna('frente', a + 0.1, b - 0.1, z, nx, j * 2 + 1);
    for (let i = 0; i < N; i++) {
      const y = Y0 + i * H;
      pano('frente', a, b, y - 0.13, y - 0.08, z - 0.012, 'concreto', CON2);
      if (i > 0) pano('frente', a, b, y - H + HV + 0.08, y - H + HV + 0.13, z - 0.012, 'concreto', CON2);
    }
  });

  // ---------- RIGHT SIDE: blind brick wall and deep recess ----------
  caja(15.4, 15.95, 0, 15.9, 2.2, 7.5, 'ladrillo', LAD);
  caja(14.2, 15.4, 0, T, 6.1, 7.5, 'ladrillo', LAD);
  columna('der', 7.6, 13.2, 14.2, 4, 2);
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    ventana('frente', 14.3, 15.45, y, y + HV, 13.3, { vidrio: 0x4b565e, marco: MAR, nx: 2, ny: 1 });
  }
  pano('der', 7.7, 13.1, 0.1, 1.4, 14.22, 'liso', OSC);
  caja(15.5, 15.95, 0, 14.7, 12.85, 13.3, 'concreto', CON);
  caja(14.2, 15.95, 14.65, 15.55, 7.5, 13.3, 'concreto', CON2);
  cuad([14.2, 14.63, 7.5], [15.93, 14.63, 7.5], [15.93, 14.63, 13.3], [14.2, 14.63, 13.3], 'liso', 0x3a2921);

  // ---------- LEFT SIDE: entrance and oblique notch ----------
  columna('izq', 1.0, 2.8, 0.1, 2, 4);
  columna('izq', 4.0, 5.6, 0.1, 2, 1, 1);
  ventana('izq', 3.9, 5.8, 0.1, 2.4, 0.1, { vidrio: 0x3d474d, marco: 0x2f2b27, nx: 2, ny: 1 });
  aviso('izq', 3.5, 5.95, 2.6, 3.1, 0.06, 'KALINA', { fondo: 0xe9e4d6, tinta: 0x3a2a20 });
  oblicuo(5.15, 6.9, 0.15, 11.4, -0.669, -0.743, [[0.2, 0.45], [0.58, 0.85]], 2);
  cuad([5.15, T, 6.9], [5.15, T, 11.4], [2.65, T, 11.4], [0.15, T, 11.4], 'concreto', TEJ);
  columna('izq', 12.2, 14.2, 0.1, 2, 3);
  columna('izq', 15.2, 17.2, 0.1, 2, 6);
  columna('fondo', 1.2, 3.8, 17.9, 3, 1);
  columna('fondo', 5.0, 7.6, 17.9, 3, 4);
  columna('fondo', 8.8, 11.4, 17.9, 3, 2);

  // ---------- REAR WING: masses ----------
  caja(15.9, 18.1, 0, T, 15.9, 18.4, 'ladrillo', LAD);
  caja(18.1, 28.5, 0, T, 15.9, 32.95, 'ladrillo', LAD);
  caja(5.85, 18.1, 0, T, 26.8, 32.95, 'ladrillo', LAD);
  oblicuo(12.8, 18.4, 18.15, 25.95, -0.815, 0.579, [[0.15, 0.4], [0.58, 0.83]], 5);
  cuad([12.8, T, 18.4], [15.5, T, 18.4], [18.15, T, 18.4], [18.15, T, 25.95], 'concreto', TEJ);

  // Front of the set-back wing
  caja(15.9, 19.1, 0, 15.6, 14.75, 15.9, 'ladrillo', LAD);
  columna('frente', 16.15, 16.95, 14.75, 1, 2);
  caja(19.1, 21.4, 0, 15.3, 14.95, 15.9, 'concreto', CON);
  columna('frente', 19.2, 21.3, 14.95, 3, 5);
  caja(21.4, 23.6, 0, 15.3, 15.3, 15.9, 'concreto', CON);
  columna('frente', 21.5, 23.5, 15.3, 2, 1);
  caja(23.6, 25.0, 0, 16.0, 15.2, 15.9, 'ladrillo', LAD);
  caja(25.0, 28.5, 0, 15.3, 15.55, 15.9, 'concreto', CON);
  columna('frente', 25.1, 26.75, 15.55, 2, 3);
  columna('frente', 26.85, 28.4, 15.55, 2, 6);

  // Right side of the rear wing: brick with discreet windows
  columna('der', 19.0, 20.2, 28.5, 1, 2);
  columna('der', 23.8, 25.0, 28.5, 1, 5);
  columna('der', 28.6, 29.8, 28.5, 1, 1);

  // Back facade
  for (let j = 0; j < 5; j++) {
    const a = 7.0 + j * 4.4;
    caja(a - 0.15, a + 2.75, 0, 15.3, 32.9, 32.99, 'concreto', CON);
    columna('fondo', a, a + 2.6, 32.99, 3, j * 2);
  }
  // Inner courtyard and left end
  columna('frente', 7.0, 9.4, 26.8, 2, 3);
  columna('frente', 10.8, 13.2, 26.8, 2, 1);
  columna('frente', 14.4, 16.8, 26.8, 2, 6);
  columna('izq', 28.6, 31.0, 5.85, 2, 4);

  // ---------- ROOFS ----------
  techo(0.4, 15.3, 2.7, 6.1, T + 0.03, 'concreto', TEJ);
  techo(5.2, 14.2, 6.1, 11.3, T + 0.03, 'concreto', TEJ);
  techo(0.3, 14.2, 11.3, 17.7, T + 0.03, 'concreto', TEJ);
  techo(18.2, 28.3, 16.0, 32.7, T + 0.03, 'concreto', TEJ);
  techo(6.0, 18.2, 27.0, 32.7, T + 0.03, 'concreto', TEJ);

  cuna(10.2, 15.4, 3.4, 9.6, T, 15.7, 17.0);
  cuna(10.2, 14.2, 9.6, 14.6, T, 17.0, 15.7);
  cuna(1.0, 4.9, 2.7, 6.0, T, 15.5, 16.4);
  cuna(5.4, 9.2, 3.0, 9.0, T, 15.6, 16.7);
  cuna(1.5, 8.5, 12.0, 17.5, T, 16.5, 15.6);
  cuna(16.0, 19.1, 15.9, 18.3, T, 15.7, 16.5);
  cuna(19.3, 23.4, 16.6, 22.5, T, 15.6, 16.9);
  cuna(23.8, 28.2, 16.4, 23.5, T, 15.8, 17.0);
  cuna(19.0, 28.0, 25.5, 32.0, T, 16.8, 15.6);
  cuna(7.0, 17.0, 27.4, 32.0, T, 16.6, 15.6);

  // Brick chimneys and stair head
  caja(12.6, 13.6, T, 17.2, 4.2, 5.2, 'ladrillo', LAD2);
  caja(12.5, 13.7, 17.2, 17.35, 4.1, 5.3, 'concreto', CON2);
  caja(22.4, 23.5, T, 17.1, 16.7, 17.8, 'ladrillo', LAD2);
  caja(22.3, 23.6, 17.1, 17.25, 16.6, 17.9, 'concreto', CON2);
  caja(9.4, 12.2, T, 17.1, 14.9, 17.4, 'ladrillo', LAD2);
}
