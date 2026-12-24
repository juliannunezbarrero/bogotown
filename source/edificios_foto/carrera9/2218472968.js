export const medidas = { ancho: 19.1, fondo: 59.4, alto: 18.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcfc4a0, CREMA2 = 0xc5b993, LAD = 0x96593f, LAD2 = 0x8a5039;
  const MARCO = 0x2f2a28, VID = 0x55616a, VID2 = 0x6d777c, JUNTA = 0x9c9174;
  const TECHO = 0x8b8880, OSC = 0x3b3735, BASE = 0xb5aa8a;
  const Y0 = 2.7, H = 2.6;
  const piso = k => Y0 + H * k;

  // ---------- helpers ----------
  const fuera = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;
  function vent(cara, a0, a1, p, n, nx, desde) {
    for (let k = desde || 0; k < n; k++) {
      const y = piso(k);
      ventana(cara, a0, a1, y + 0.72, y + 2.12, p, { vidrio: k % 2 ? VID : VID2, marco: MARCO, nx: nx || 1, ny: 1 });
    }
  }
  function chica(cara, a0, a1, p, n) {
    for (let k = 0; k < n; k++) {
      const y = piso(k);
      ventana(cara, a0, a1, y + 1.45, y + 2.08, p, { vidrio: VID, marco: MARCO, grosor: 0.06 });
    }
  }
  function juntas(cara, a0, a1, p, n) {
    const q = fuera(cara, p, 0.02);
    for (let k = 1; k <= n; k++) {
      pano(cara, a0, a1, piso(k) - 0.02, piso(k) + 0.02, q, 'liso', JUNTA);
      pano(cara, a0, a1, piso(k) + 0.36, piso(k) + 0.40, q, 'liso', JUNTA);
    }
  }
  // rectangle on an oblique wall going a -> b (left to right seen from the street)
  function oblicuo(ax, az, bx, bz, t0, t1, y0, y1, d, mat, col) {
    const dx = bx - ax, dz = bz - az, L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L * d, nz = -dx / L * d;
    const x0 = ax + dx * t0 + nx, z0 = az + dz * t0 + nz;
    const x1 = ax + dx * t1 + nx, z1 = az + dz * t1 + nz;
    cuad([x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], mat, col);
  }
  function ventObl(ax, az, bx, bz, t0, t1, y0, y1) {
    const L = Math.sqrt((bx - ax) * (bx - ax) + (bz - az) * (bz - az)), m = 0.06 / L;
    oblicuo(ax, az, bx, bz, t0, t1, y0, y1, 0.03, 'metal', MARCO);
    oblicuo(ax, az, bx, bz, t0 + m, t1 - m, y0 + 0.06, y1 - 0.06, 0.055, 'vidrio', VID);
  }

  // ---------- recessed ground floor ----------
  caja(3, 17.6, 0, Y0, 4.4, 58.4, 'concreto', BASE);
  caja(1, 6, 0, Y0, 4.4, 29.5, 'concreto', BASE);
  caja(11.8, 17.8, 0, Y0, 1.9, 4.6, 'concreto', BASE);
  // soffits of the overhanging storeys
  cuad([0.4, Y0, 3.4], [4.4, Y0, 3.4], [4.4, Y0, 12], [0.4, Y0, 12], 'liso', CREMA2);
  cuad([4.4, Y0, 3.6], [5.6, Y0, 2.6], [11.3, Y0, 2.6], [11.3, Y0, 4.6], 'liso', CREMA2);
  cuad([11.3, Y0, 0.85], [14.8, Y0, 0.85], [14.8, Y0, 4.6], [11.3, Y0, 4.6], 'liso', CREMA2);
  cuad([14.8, Y0, 1.2], [18.7, Y0, 0.05], [18.7, Y0, 5.2], [14.8, Y0, 5.2], 'liso', CREMA2);
  cuad([17.4, Y0, 6.6], [18.5, Y0, 6.6], [18.5, Y0, 11.2], [17.4, Y0, 11.2], 'liso', CREMA2);
  cuad([17.4, Y0, 11.2], [18.2, Y0, 11.2], [18.2, Y0, 49], [17.4, Y0, 49], 'liso', CREMA2);
  cuad([17.4, Y0, 49], [18.6, Y0, 49], [18.6, Y0, 59], [17.4, Y0, 59], 'liso', CREMA2);
  cuad([0.4, Y0, 12], [3, Y0, 12], [3, Y0, 30], [0.4, Y0, 30], 'liso', CREMA2);
  cuad([2.5, Y0, 58.3], [18.6, Y0, 58.3], [18.6, Y0, 59], [2.5, Y0, 59], 'liso', CREMA2);
  // columns
  [[0.6, 3.6], [5.7, 2.8], [10.1, 2.8], [11.5, 1.1], [18.2, 0.6]].forEach(c =>
    caja(c[0], c[0] + 0.4, 0, Y0, c[1], c[1] + 0.4, 'concreto', CREMA2));
  // ground-floor openings
  ventana('frente', 1.6, 4.2, 0.9, 2.2, 4.4, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 6.0, 8.2, 0.9, 2.2, 4.4, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 8.9, 10.9, 0.05, 2.3, 4.4, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 12.4, 14.6, 0.9, 2.2, 1.9, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 15.2, 17.3, 0.9, 2.2, 1.9, { vidrio: VID, marco: MARCO, nx: 2 });
  for (let i = 0; i < 4; i++) {
    ventana('der', 7.2 + i * 4.2, 9.6 + i * 4.2, 0.9, 2.2, 17.6, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('der', 39 + i * 4.6, 41.4 + i * 4.6, 0.9, 2.2, 17.6, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('izq', 6 + i * 5.8, 8.2 + i * 5.8, 0.9, 2.2, 1, { vidrio: VID, marco: MARCO, nx: 2 });
  }

  // ---------- main body behind the projecting volumes ----------
  caja(4.4, 17.4, Y0, 13.3, 4.4, 58.6, 'concreto', CREMA2);
  techo(4.4, 17.4, 12, 58.6, 13.32, 'concreto', TECHO);

  // ---------- front, left: brick volume ----------
  caja(0.4, 4.4, Y0, 14.0, 3.4, 12, 'ladrillo', LAD);
  techo(0.6, 4.2, 3.6, 11.8, 14.02, 'concreto', TECHO);
  vent('frente', 0.8, 3.95, 3.4, 4, 2);
  aviso('frente', 0.75, 1.75, 2.86, 3.2, 3.37, 'CALLE 141', { fondo: 0x1f5a44, tinta: 0xffffff });

  // ---------- front, centre: cream volume with splayed corner ----------
  const TM = 14.3;
  caja(4.4, 10.6, Y0, TM, 3.6, 12, 'concreto', CREMA);
  caja(5.6, 10.6, Y0, TM, 2.6, 3.6, 'concreto', CREMA);
  oblicuo(4.4, 3.6, 5.6, 2.6, 0, 1, Y0, TM, 0, 'concreto', CREMA);
  cuad([4.4, TM, 3.6], [5.6, TM, 2.6], [5.6, TM, 3.6], [5.0, TM, 3.6], 'concreto', CREMA);
  techo(5.7, 10.4, 2.8, 11.8, TM + 0.02, 'concreto', TECHO);
  for (let k = 0; k < 4; k++) ventObl(4.4, 3.6, 5.6, 2.6, 0.24, 0.94, piso(k) + 1.45, piso(k) + 2.1);
  vent('frente', 7.6, 10.35, 2.6, 4, 2);
  juntas('frente', 5.6, 10.6, 2.6, 4);
  for (let k = 1; k <= 4; k++) {
    oblicuo(4.4, 3.6, 5.6, 2.6, 0, 1, piso(k) - 0.02, piso(k) + 0.02, 0.02, 'liso', JUNTA);
    oblicuo(4.4, 3.6, 5.6, 2.6, 0, 1, piso(k) + 0.36, piso(k) + 0.40, 0.02, 'liso', JUNTA);
  }

  // recessed slot with narrow windows and downpipe
  for (let k = 0; k < 4; k++)
    ventana('frente', 10.68, 11.22, piso(k) + 0.5, piso(k) + 2.2, 4.4, { vidrio: VID, marco: MARCO, grosor: 0.05 });
  caja(11.17, 11.3, Y0, 13.9, 2.9, 3.03, 'metal', CREMA2);

  // ---------- front, right: advanced block, blank flank + brick face ----------
  caja(11.3, 14.8, Y0, 14.3, 1.0, 12, 'concreto', CREMA);
  caja(11.3, 14.8, Y0, 14.35, 0.85, 1.0, 'ladrillo', LAD);
  techo(11.5, 14.8, 1.2, 11.8, 14.32, 'concreto', TECHO);
  juntas('izq', 1.0, 4.4, 11.3, 4);
  vent('frente', 11.7, 14.4, 0.85, 4, 2);

  // corner volume with oblique blank wall towards the street
  const TC = 14.6;
  caja(14.8, 18.7, Y0, TC, 1.4, 5.2, 'concreto', CREMA);
  oblicuo(14.8, 1.2, 18.7, 0.05, 0, 1, Y0, TC, 0, 'concreto', CREMA);
  cuad([18.7, Y0, 0.05], [18.7, Y0, 1.4], [18.7, TC, 1.4], [18.7, TC, 0.05], 'concreto', CREMA);
  cuad([14.8, Y0, 1.2], [14.8, Y0, 1.4], [14.8, TC, 1.4], [14.8, TC, 1.2], 'concreto', CREMA);
  cuad([14.8, TC, 1.2], [18.7, TC, 0.05], [18.7, TC, 1.4], [14.8, TC, 1.4], 'concreto', CREMA2);
  techo(15, 18.5, 1.4, 5, TC + 0.02, 'concreto', TECHO);
  for (let k = 0; k < 4; k++) ventObl(14.8, 1.2, 18.7, 0.05, 0.02, 0.13, piso(k) + 0.72, piso(k) + 2.12);
  for (let k = 1; k <= 4; k++) {
    oblicuo(14.8, 1.2, 18.7, 0.05, 0, 1, piso(k) - 0.02, piso(k) + 0.02, 0.02, 'liso', JUNTA);
    oblicuo(14.8, 1.2, 18.7, 0.05, 0, 1, piso(k) + 0.36, piso(k) + 0.40, 0.02, 'liso', JUNTA);
  }

  // ---------- right side, front to back ----------
  juntas('der', 0.05, 5.2, 18.7, 4);
  vent('der', 0.45, 4.45, 18.7, 4, 3);
  // recess with small windows
  caja(14.8, 17.5, Y0, 13.9, 5.2, 6.6, 'concreto', CREMA2);
  chica('der', 5.4, 6.4, 17.5, 4);
  // second cream bay
  caja(14, 18.5, Y0, 14.2, 6.6, 11.2, 'concreto', CREMA);
  techo(14.8, 18.3, 6.8, 11, 14.22, 'concreto', TECHO);
  juntas('der', 6.6, 11.2, 18.5, 4);
  vent('der', 7.05, 10.75, 18.5, 4, 3);
  // brick wing
  caja(10, 18.2, Y0, 13.5, 11.2, 24, 'ladrillo', LAD);
  techo(10.2, 18, 12, 23.8, 13.52, 'concreto', TECHO);
  vent('der', 11.7, 14.1, 18.2, 4, 2);
  vent('der', 14.7, 16.9, 18.2, 4, 2);
  vent('der', 17.6, 18.4, 18.2, 4, 1);
  vent('der', 19.0, 19.8, 18.2, 4, 1);
  vent('der', 20.4, 23.5, 18.2, 4, 3);

  // ---------- central tower ----------
  const TT = 17.8;
  caja(9, 18.9, 0, TT, 24, 31.4, 'concreto', CREMA);
  caja(9, 18.9, 0, TT, 33.2, 38, 'concreto', CREMA);
  caja(9, 17.4, 0, TT, 31.4, 33.2, 'concreto', 0x9d9374);
  caja(17.4, 18.9, 15.5, TT, 31.4, 33.2, 'concreto', CREMA);
  caja(8.9, 19.0, TT, 18.1, 23.9, 38.1, 'liso', OSC);
  vent('der', 24.7, 27.6, 18.9, 5, 2);
  vent('der', 27.9, 30.6, 18.9, 5, 2);
  for (let k = 0; k < 5; k++) {
    // open stair landings with solid parapets
    caja(17.4, 18.88, piso(k) - 0.15, piso(k) + 0.95, 31.4, 33.2, 'concreto', CREMA);
    pano('der', 31.8, 32.8, piso(k) + 0.95, piso(k) + 2.1, 17.43, 'liso', 0x5b5344);
  }
  chica('der', 33.6, 34.8, 18.9, 5);
  vent('der', 35.5, 37.6, 18.9, 5, 2);
  juntas('der', 24, 31.4, 18.9, 5);
  juntas('der', 33.2, 38, 18.9, 5);
  // entrance
  ventana('der', 27, 30, 0.05, 2.3, 18.9, { vidrio: VID, marco: MARCO, nx: 3 });
  pano('der', 31.6, 33, 0.02, 2.3, 17.43, 'metal', OSC);
  // tower flanks and rear
  for (let k = 4; k < 5; k++) {
    ventana('frente', 11, 13, piso(k) + 1.0, piso(k) + 2.2, 24, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('izq', 26, 28.5, piso(k) + 1.0, piso(k) + 2.2, 9, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('izq', 33.8, 36.3, piso(k) + 1.0, piso(k) + 2.2, 9, { vidrio: VID, marco: MARCO, nx: 2 });
  }

  // ---------- rear brick wing and rear cream volume ----------
  caja(10, 18.2, Y0, 13.5, 38, 49, 'ladrillo', LAD);
  techo(10.2, 18, 38.2, 48.8, 13.52, 'concreto', TECHO);
  vent('der', 38.5, 41.4, 18.2, 4, 3);
  vent('der', 42, 42.8, 18.2, 4, 1);
  vent('der', 43.5, 44.3, 18.2, 4, 1);
  vent('der', 45, 48.2, 18.2, 4, 3);
  caja(10, 18.6, Y0, 14.2, 49, 59, 'concreto', CREMA);
  techo(10.2, 18.4, 49.2, 58.8, 14.22, 'concreto', TECHO);
  juntas('der', 49, 59, 18.6, 4);
  vent('der', 49.6, 52.9, 18.6, 4, 3);
  chica('der', 53.5, 54.6, 18.6, 4);
  vent('der', 55.2, 58.4, 18.6, 4, 3);

  // ---------- set-back top floor with glazed terraces ----------
  function atico(z0, z1) {
    caja(6, 15.4, 13.3, 16.0, z0, z1, 'concreto', CREMA);
    techo(6.1, 15.3, z0 + 0.1, z1 - 0.1, 16.02, 'concreto', TECHO);
    const n = Math.max(2, Math.round((z1 - z0) / 3)), w = (z1 - z0) / n;
    for (let i = 0; i < n; i++) {
      ventana('der', z0 + i * w + 0.25, z0 + (i + 1) * w - 0.25, 13.7, 15.4, 15.4, { vidrio: VID2, marco: 0x77797a, nx: 2 });
      ventana('izq', z0 + i * w + 0.6, z0 + (i + 1) * w - 0.6, 14.1, 15.4, 6, { vidrio: VID, marco: MARCO, nx: 2 });
    }
    // sloping glass canopy with metal structure
    cuad([15.4, 15.9, z0], [15.4, 15.9, z1], [17.8, 15.3, z1], [17.8, 15.3, z0], 'vidrio', 0x8d9a9f);
    caja(17.72, 17.84, 15.2, 15.32, z0, z1, 'metal', 0x6e7072);
    for (let i = 0; i <= n; i++) {
      const z = Math.min(z0 + i * w, z1 - 0.1);
      caja(17.72, 17.82, 13.5, 15.3, z, z + 0.1, 'metal', 0x6e7072);
    }
    baranda('der', z0, z1, 13.5, 18.1, { alto: 0.95, color: 0x6e7072, vidrio: 0x8d9a9f });
  }
  atico(12.6, 23.9);
  atico(38.1, 48.8);
  ventana('frente', 7, 10, 14.45, 15.6, 12.6, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 11.4, 14.4, 14.45, 15.6, 12.6, { vidrio: VID, marco: MARCO, nx: 2 });

  // ---------- left side (inferred, same rhythm) ----------
  caja(0.4, 10, Y0, 13.8, 12, 21, 'concreto', CREMA);
  caja(0.7, 10, Y0, 13.5, 21, 30, 'ladrillo', LAD2);
  caja(2.5, 10, Y0, 13.8, 30, 40, 'concreto', CREMA);
  caja(2.8, 10, Y0, 13.5, 40, 49, 'ladrillo', LAD2);
  caja(2.5, 10, Y0, 14.2, 49, 59, 'concreto', CREMA);
  techo(0.6, 6, 12.2, 20.8, 13.82, 'concreto', TECHO);
  techo(0.9, 6, 21.2, 29.8, 13.52, 'concreto', TECHO);
  techo(2.7, 9, 30.2, 39.8, 13.82, 'concreto', TECHO);
  techo(3, 6, 40.2, 48.8, 13.52, 'concreto', TECHO);
  techo(2.7, 10, 49.2, 58.8, 14.22, 'concreto', TECHO);
  [[12, 21, 0.4], [21, 30, 0.7], [30, 40, 2.5], [40, 49, 2.8], [49, 59, 2.5]].forEach((t, i) => {
    vent('izq', t[0] + 0.8, t[0] + 3.6, t[2], 4, 2);
    chica('izq', t[0] + 4.3, t[0] + 5.1, t[2], 4);
    vent('izq', t[0] + 5.7, t[0] + 8.4, t[2], 4, 2);
    if (i % 2 === 0) juntas('izq', t[0], t[1], t[2], 4);
  });

  // ---------- back ----------
  juntas('fondo', 2.5, 18.6, 59, 4);
  vent('fondo', 3.3, 6.3, 59, 4, 2);
  chica('fondo', 7.2, 8.2, 59, 4);
  vent('fondo', 9.0, 12.0, 59, 4, 2);
  chica('fondo', 12.9, 13.9, 59, 4);
  vent('fondo', 14.8, 17.8, 59, 4, 2);
  for (let i = 0; i < 3; i++)
    ventana('fondo', 4.2 + i * 4.8, 6.6 + i * 4.8, 0.9, 2.2, 58.4, { vidrio: VID, marco: MARCO, nx: 2 });
}
