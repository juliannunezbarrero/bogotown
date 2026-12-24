export const medidas = { ancho: 37.3, fondo: 18.1, alto: 25.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd0c5a9, CREMA2 = 0xc6ba9d, BASE = 0xb9b09c, GRIS = 0x8f8c84;
  const VID = 0x55626a, VID2 = 0x3f4a50, MARCO = 0x26282a, OSC = 0x3a3834;
  const Y0 = 3.6, P = 2.75, H1 = 20.85, HM = 22.2, H2 = 23.6;

  // Vertical prism over a four-sided plan
  function prisma(pts, y0, y1, color){
    for (let i = 0; i < 4; i++){
      const a = pts[i], b = pts[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'concreto', color);
    }
    const t = pts.map(q => [q[0], y1, q[1]]);
    cuad(t[0], t[1], t[2], t[3], 'concreto', GRIS);
    if (y0 > 0){
      const s = pts.map(q => [q[0], y0, q[1]]);
      cuad(s[0], s[1], s[2], s[3], 'concreto', CREMA2);
    }
  }
  function rect(x0, x1, z0, z1, y0, y1, color){
    prisma([[x0, z0], [x1, z0], [x1, z1], [x0, z1]], y0, y1, color);
  }
  // Window on an oblique wall from p to q; d0 and d1 are distances along it
  function oblicua(p, q, d0, d1, y0, y1, n, vid){
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz, nz = -ux;
    const pt = (d, y, o) => [p[0] + ux * d + nx * o, y, p[1] + uz * d + nz * o];
    cuad(pt(d0, y0, 0.03), pt(d1, y0, 0.03), pt(d1, y1, 0.03), pt(d0, y1, 0.03), 'metal', MARCO);
    const w = (d1 - d0 - 0.07) / n;
    for (let i = 0; i < n; i++){
      const a = d0 + 0.07 + i * w, b = a + w - 0.07;
      cuad(pt(a, y0 + 0.07, 0.055), pt(b, y0 + 0.07, 0.055), pt(b, y1 - 0.07, 0.055), pt(a, y1 - 0.07, 0.055), 'vidrio', vid);
    }
  }
  // Wide window with unequal panes
  function ancha(a0, a1, y0, y1, p, partes){
    let a = a0;
    for (let i = 0; i < partes.length; i++){
      const b = a + (a1 - a0) * partes[i];
      ventana('frente', a, b, y0, y1, p, {vidrio: i % 2 ? VID : VID2, marco: MARCO, grosor: 0.06});
      a = b;
    }
  }

  // ---------- MASSING ----------
  // Left wing, one storey lower
  prisma([[0, 5.7], [8.7, 5.7], [8.7, 17.8], [0.1, 16.9]], 0, H1, CREMA);
  prisma([[8.7, 16.4], [11.9, 16.4], [11.4, 18.05], [8.7, 17.8]], 0, H1, CREMA);
  // Recessed base below the bays and the central body
  rect(8.7, 15.2, 5.7, 16.4, 0, Y0, BASE);
  rect(15.2, 21.5, 0.9, 16.4, 0, Y0, BASE);
  rect(21.5, 27.5, 5.7, 16.4, 0, Y0, BASE);
  // Left stepped bays
  const yb = 3.3;
  prisma([[8.7, 5.7], [10.8, 4.6], [10.8, 16.4], [8.7, 16.4]], yb, H1, CREMA);
  rect(10.8, 12.3, 4.6, 16.4, yb, H1, CREMA);
  prisma([[12.3, 3.8], [13.7, 2.0], [13.7, 16.4], [12.3, 16.4]], yb, HM, CREMA);
  rect(13.7, 15.2, 2.0, 16.4, yb, HM, CREMA);
  // Central projecting body
  rect(15.2, 21.5, 0.3, 16.4, yb, H2, CREMA);
  // Right stepped bays
  rect(21.5, 23.3, 1.9, 16.4, yb, H2, CREMA);
  prisma([[23.3, 1.9], [24.4, 2.86], [24.4, 16.4], [23.3, 16.4]], yb, H2, CREMA);
  rect(24.4, 26.0, 4.3, 16.4, yb, H2, CREMA);
  prisma([[26.0, 4.3], [27.5, 5.6], [27.5, 16.4], [26.0, 16.4]], yb, H2, CREMA);
  rect(24.7, 27.5, 16.4, 18.0, 0, H2, CREMA);
  // Right wing
  prisma([[27.5, 5.7], [32.7, 5.7], [32.7, 18.0], [27.5, 18.0]], 0, H2, CREMA);
  prisma([[32.7, 5.7], [37.3, 5.7], [36.5, 16.9], [32.7, 18.0]], 0, H2, CREMA);

  // ---------- WINDOWS BY STOREY ----------
  for (let i = 0; i < 7; i++){
    const y = Y0 + i * P, a = y + 0.75, b = y + 2.35;
    // Central body: narrow high strips
    ventana('frente', 15.9, 20.6, y + 1.5, b, 0.3, {vidrio: VID2, marco: MARCO, nx: 6});
    // Right bays: front pane and angled corner pane
    ventana('frente', 21.75, 23.27, a, b, 1.9, {vidrio: VID, marco: MARCO});
    oblicua([23.3, 1.9], [24.4, 2.86], 0.03, 1.36, a, b, 1, VID2);
    ventana('frente', 24.6, 25.97, a, b, 4.3, {vidrio: VID, marco: MARCO});
    oblicua([26.0, 4.3], [27.5, 5.6], 0.03, 1.85, a, b, 1, VID2);
    // Right wing
    ancha(28.1, 36.5, a, b, 5.7, [0.07, 0.43, 0.42, 0.08]);
    // Right side
    const d0 = [37.3, 5.7], d1 = [36.5, 16.9];
    oblicua(d0, d1, 2.0, 2.7, a, b, 1, VID2);
    oblicua(d0, d1, 4.6, 5.3, a, b, 1, VID2);
    oblicua(d0, d1, 7.4, 10.4, a, b, 2, VID);
    // Back
    rejilla(12.6, 24.2, a, b, 4, 1, (x0, x1, v0, v1) => {
      if (i < 6 || x0 > 15.2) ventana('fondo', x0, x1, v0 + 0.3, v1, 16.4, {vidrio: VID2, marco: MARCO, nx: 2});
    }, {margenX: 0.45, margenY: 0});
    ventana('fondo', 25.4, 28.4, a, b, 18.0, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 29.2, 32.2, a, b, 18.0, {vidrio: VID, marco: MARCO, nx: 2});
    oblicua([36.5, 16.9], [32.7, 18.0], 0.7, 3.2, a, b, 2, VID);

    if (i < 6){
      // Left wing
      ancha(0.7, 8.1, a, b, 5.7, [0.18, 0.32, 0.32, 0.18]);
      // Left bays
      oblicua([8.7, 5.7], [10.8, 4.6], 0.25, 2.34, a, b, 1, VID2);
      ventana('frente', 10.83, 12.1, a, b, 4.6, {vidrio: VID, marco: MARCO});
      oblicua([12.3, 3.8], [13.7, 2.0], 0.2, 2.25, a, b, 1, VID2);
      ventana('frente', 13.73, 14.95, a, b, 2.0, {vidrio: VID, marco: MARCO});
      // Left side
      const s0 = [0.1, 16.9], s1 = [0, 5.7];
      oblicua(s0, s1, 0.9, 3.9, a, b, 2, VID);
      oblicua(s0, s1, 6.0, 6.7, a, b, 1, VID2);
      oblicua(s0, s1, 8.6, 9.3, a, b, 1, VID2);
      // Back of the left wing
      oblicua([8.7, 17.8], [0.1, 16.9], 0.8, 3.9, a, b, 2, VID);
      oblicua([8.7, 17.8], [0.1, 16.9], 4.8, 7.9, a, b, 2, VID);
    }
  }

  // Sale and rental notices on the top-floor window
  const ya = Y0 + 6 * P;
  aviso('frente', 29.0, 30.7, ya + 1.0, ya + 2.1, 5.61, 'VENDE PH', {fondo: 0xe6e8e6, tinta: 0x30343a});
  aviso('frente', 33.6, 35.3, ya + 1.0, ya + 2.1, 5.61, 'ARRIENDA PH', {fondo: 0xe6e8e6, tinta: 0x30343a});

  // ---------- BASE ----------
  // Shadow line and long ventilation slots of the parking level
  for (let k = 0; k < 2; k++){
    pano('frente', 15.5 + k * 3.0, 18.2 + k * 3.0, 2.3, 2.65, 0.87, 'liso', OSC);
    pano('frente', 0.6 + k * 4.0, 4.2 + k * 4.0, 2.3, 2.65, 5.67, 'liso', OSC);
    pano('frente', 9.0 + k * 3.1, 11.8 + k * 3.1, 2.3, 2.65, 5.67, 'liso', OSC);
    pano('frente', 28.1 + k * 4.4, 32.1 + k * 4.4, 2.3, 2.65, 5.67, 'liso', OSC);
  }
  // Glazed lobby sheltered below the right bays
  ventana('frente', 22.2, 24.2, 0.05, 2.7, 5.7, {vidrio: VID2, marco: MARCO, nx: 2});
  ventana('frente', 24.4, 26.9, 0.5, 2.7, 5.7, {vidrio: VID, marco: MARCO, nx: 2});
  // Rear service doors
  pano('fondo', 14.0, 17.0, 0, 2.6, 16.43, 'metal', 0x77766f);
  pano('fondo', 19.0, 20.1, 0, 2.2, 16.43, 'metal', 0x55544f);

  // ---------- ROOF ----------
  // Stair and lift housing
  caja(20.5, 26.5, H2, 25.4, 8.0, 14.0, 'concreto', CREMA2);
  caja(20.4, 26.6, 25.4, 25.6, 7.9, 14.1, 'concreto', GRIS);
  ventana('frente', 23.5, 25.7, H2 + 0.4, H2 + 1.4, 8.0, {vidrio: VID2, marco: MARCO, nx: 2});
  // Penthouse terrace pergola
  for (let k = 0; k < 3; k++){
    const x = 27.2 + k * 4.0;
    caja(x, x + 0.12, H2, 24.9, 7.0, 7.12, 'metal', OSC);
    caja(x, x + 0.12, H2, 24.9, 11.5, 11.62, 'metal', OSC);
  }
  caja(26.5, 35.8, 24.9, 25.08, 7.0, 7.12, 'metal', OSC);
  caja(26.5, 35.8, 24.9, 25.08, 11.5, 11.62, 'metal', OSC);
  for (let k = 0; k < 14; k++){
    const x = 26.7 + k * 0.68;
    caja(x, x + 0.08, 25.08, 25.2, 6.7, 11.9, 'metal', OSC);
  }
  // Small rooftop volumes on the lower left wing
  caja(3.5, 6.5, H1, H1 + 1.3, 10.0, 13.0, 'concreto', CREMA2);
  caja(16.8, 18.6, H2, H2 + 0.7, 9.0, 11.0, 'concreto', GRIS);
}
