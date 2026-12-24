export const medidas = { ancho: 32.7, fondo: 17.4, alto: 22 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb79d78, BRL = 0xc2aa84, BRD = 0x9a7a5e, DK = 0x24272c, PANEL = 0x3a3d43;
  const ST = 0x66686b, GL = 0x8fa3ad, SILL = 0xc9c8c2, ROOF = 0x85827b, MR = 0x25282c;
  const N = 5, H = 2.9, Y0 = 5.0, OP = 2.0, TOP = 19.5, G = 1.3, RX = 31.0;
  const F = i => Y0 + H * i;

  // box with a visible underside
  const vol = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };
  // railing with horizontal bars and posts
  const rail = (cara, a0, a1, y, p) => {
    const b = (s0, s1, h0, h1, t) => {
      if (cara === 'frente' || cara === 'fondo') caja(s0, s1, h0, h1, p - t, p + t, 'metal', DK);
      else caja(p - t, p + t, h0, h1, s0, s1, 'metal', DK);
    };
    for (let k = 0; k < 5; k++) b(a0, a1, y + 0.14 + k * 0.17, y + 0.19 + k * 0.17, 0.025);
    const n = Math.max(1, Math.round((a1 - a0) / 1.3));
    for (let k = 0; k <= n; k++) {
      const c = a0 + 0.04 + (a1 - a0 - 0.08) * k / n;
      b(c - 0.035, c + 0.035, y, y + 0.9, 0.04);
    }
  };

  // ---------- MASSING ----------
  caja(0.2, 31.2, 0, 3.2, 1.5, 13.3, 'concreto', ST);
  caja(4, RX, 3.2, TOP, G, 13.3, 'ladrillo', BR);
  caja(0.2, 4, 3.2, 19, 1.5, 16.3, 'ladrillo', BR);
  caja(4, 14, 3.2, TOP, 13.3, 16.3, 'ladrillo', BR);
  caja(14, 24, 3.2, TOP, 13.3, 14.9, 'ladrillo', BR);
  caja(0.2, 24, 0, 3.2, 13.3, 17.2, 'ladrillo', BR);
  techo(4.1, 30.9, 1.4, 13.2, TOP + 0.02, 'concreto', ROOF);
  techo(0.4, 3.9, 1.7, 16.1, 19.02, 'concreto', ROOF);

  // chimney on the set-back left end
  caja(2.1, 3.7, 19, 20.9, 1.5, 3.0, 'ladrillo', BR);
  caja(2.0, 3.8, 20.9, 21.1, 1.5, 3.1, 'metal', DK);
  caja(2.2, 3.6, 21.1, 21.8, 1.6, 2.9, 'metal', DK);
  caja(2.0, 3.8, 21.8, 22, 1.5, 3.1, 'metal', DK);
  pano('frente', 3.7, 3.98, 3.2, 19, 1.48, 'liso', DK);

  // ---------- MAIN FACADE ----------
  // base: lower band, dark groove, continuous first-floor band
  vol(4, 28.9, 3.2, 3.95, 0.45, 1.5, 'ladrillo', BRL);
  caja(4, 28.9, 3.95, 4.2, 0.85, 1.3, 'liso', DK);
  vol(4, 28.4, 4.2, Y0, 0.3, 1.3, 'ladrillo', BRL);
  caja(5.6, 25.4, Y0, Y0 + 0.05, 0.27, 1.3, 'liso', SILL);

  // full-height brick piers
  for (const [a, b] of [[4, 5.6], [13.1, 14.3], [16.7, 17.1], [25.4, 28.4]])
    caja(a, b, Y0, TOP, 0.55, 1.3, 'ladrillo', BRL);
  // parapet
  vol(5.6, 14.3, F(4) + OP, TOP, 0.6, 1.3, 'ladrillo', BRD);
  vol(16.7, 25.4, F(4) + OP, TOP, 0.6, 1.3, 'ladrillo', BRD);
  caja(4, 28.4, TOP, TOP + 0.08, 0.5, 1.4, 'concreto', 0x9b9184);

  // bays: small = two separate windows, large = projecting with four panes
  const small = [[5.6, 8.9], [21.7, 25.4]];
  const large = [[8.9, 13.1], [17.1, 21.7]];
  for (let i = 0; i < N; i++) {
    const y = F(i);
    for (const [a, b] of small) {
      const m = (a + b) / 2, z = i ? 0.62 : 0.3;
      if (i) {
        vol(a, b, y - 0.9, y, z, G, 'ladrillo', BRD);
        caja(a, b, y, y + 0.05, z - 0.03, G, 'liso', SILL);
      }
      ventana('frente', a + 0.12, m - 0.14, y + 0.05, y + OP - 0.02, G, {vidrio: GL, marco: MR, grosor: 0.08});
      ventana('frente', m + 0.14, b - 0.12, y + 0.05, y + OP - 0.02, G, {vidrio: GL, marco: MR, grosor: 0.08});
      caja(m - 0.13, m + 0.13, y, y + OP, 1.0, G, 'ladrillo', BR);
      rail('frente', a + 0.03, b - 0.03, y + 0.05, z + 0.07);
    }
    for (const [a, b] of large) {
      if (i) {
        vol(a, b, y - 0.9, y, 0.1, G, 'ladrillo', BRD);
        caja(a, b, y, y + 0.05, 0.07, G, 'liso', SILL);
      }
      const z = i ? 0.17 : 0.37;
      ventana('frente', a + 0.1, b - 0.1, y + 0.05, y + OP - 0.02, G, {vidrio: GL, marco: MR, nx: 4, grosor: 0.09});
      rail('frente', a + 0.03, b - 0.03, y + 0.05, z);
      if (i) {
        rail('izq', z, 0.6, y + 0.05, a + 0.05);
        rail('der', z, 0.6, y + 0.05, b - 0.05);
      }
    }
    // dark stair column: glass strip + grooved panel
    ventana('frente', 14.32, 16.68, y + 0.05, y + 0.6, 1.2, {vidrio: 0xa9b9c0, marco: MR, grosor: 0.05});
    caja(14.3, 16.7, y, y + 0.05, 0.75, G, 'liso', SILL);
    const yt = i < N - 1 ? y + H : TOP;
    vol(14.3, 16.7, y + 0.6, yt, 0.82, G, 'liso', PANEL);
    for (let k = 1; k < 4; k++) {
      const g = y + 0.6 + (yt - y - 0.6) * k / 4;
      pano('frente', 14.3, 16.7, g - 0.015, g + 0.015, 0.81, 'liso', 0x24262a);
    }
    // recessed slot beside the corner tower
    pano('frente', 28.4, 28.9, y - 0.8, y + 0.4, 1.27, 'liso', DK);
    ventana('frente', 28.42, 28.88, y + 0.4, y + OP, 1.26, {vidrio: GL, marco: MR, grosor: 0.05, saliente: 0.03});
  }

  // ---------- GROUND FLOOR, MAIN STREET ----------
  ventana('frente', 5.0, 12.9, 0.3, 3.15, 1.5, {vidrio: 0x9fb0b2, marco: 0x55595c, nx: 4, grosor: 0.05});
  caja(4, 5, 0, 3.2, 1.1, 1.5, 'concreto', 0x77797b);
  ventana('frente', 0.6, 1.6, 0, 2.6, 1.5, {vidrio: 0x30363b, marco: DK});
  // black stone platform and steps
  caja(5.2, 12.6, 0, 0.3, 0.6, 1.5, 'concreto', 0x3d4045);
  caja(5.2, 9.2, 0, 0.15, 0.2, 0.6, 'concreto', 0x3d4045);
  caja(12.9, 16.8, 0, 3.2, 1.0, 1.5, 'concreto', ST);
  vol(14.2, 16.8, 2.45, 3.2, 0.5, 1.0, 'liso', PANEL);
  pano('frente', 14.2, 16.8, 2.8, 2.83, 0.49, 'liso', 0x24262a);
  ventana('frente', 14.3, 16.7, 2.05, 2.42, 1.0, {vidrio: 0x20262b, marco: DK, grosor: 0.04});
  // glass entrance with frosted band
  ventana('frente', 16.9, 21.5, 0.05, 3.15, 1.5, {vidrio: 0x74868a, marco: 0x4b5053, nx: 3, grosor: 0.05});
  pano('frente', 17.0, 21.4, 0.95, 1.7, 1.43, 'liso', 0xa3b0b0);
  caja(18.38, 18.43, 0.9, 1.4, 1.36, 1.5, 'metal', 0xb8bcbe);
  caja(21.5, 31.2, 0, 3.0, 0.9, 1.5, 'concreto', ST);
  caja(21.5, 31.1, 3.0, 3.2, 1.1, 1.5, 'liso', DK);
  for (let k = 1; k < 8; k++)
    pano('frente', 21.5 + k * 1.2, 21.52 + k * 1.2, 0, 3.0, 0.89, 'liso', 0x515356);
  // floodlight
  caja(17.2, 17.26, 3.5, 3.56, 0.15, 0.45, 'metal', DK);
  caja(17.05, 17.42, 3.52, 3.66, 0.02, 0.2, 'metal', DK);

  // ---------- CORNER TOWER / RIGHT FACADE ----------
  vol(28.9, 31.7, 3.2, 20.9, 0.4, 1.9, 'ladrillo', BRL);
  vol(30.0, 31.7, 3.2, 20.9, 11.8, 13.3, 'ladrillo', BRL);
  vol(30.8, 31.7, 20.2, 20.9, 1.9, 11.8, 'ladrillo', BRL);
  caja(RX, 31.65, 19.2, TOP, 1.9, 11.8, 'ladrillo', BR);
  for (let k = 0; k < 2; k++)
    caja(31.3, 31.36, 19.72 + k * 0.22, 19.78 + k * 0.22, 1.9, 11.8, 'metal', 0x5b6065);
  for (let k = 1; k < 6; k++)
    caja(31.27, 31.39, TOP, 20.2, 1.9 + k * 1.65 - 0.04, 1.9 + k * 1.65 + 0.04, 'metal', 0x5b6065);
  // dark groove framing the tray
  caja(RX, 31.15, 3.95, 19.2, 1.9, 2.15, 'liso', DK);
  caja(RX, 31.15, 3.95, 19.2, 11.55, 11.8, 'liso', DK);
  caja(RX, 31.15, 3.95, 4.2, 1.9, 11.8, 'liso', DK);
  vol(RX, 31.6, 3.2, 3.95, 1.9, 11.8, 'ladrillo', BRL);
  // tray jambs, base and head
  caja(RX, 31.75, 4.2, 19.2, 2.15, 2.5, 'ladrillo', BRL);
  caja(RX, 31.75, 4.2, 19.2, 11.2, 11.55, 'ladrillo', BRL);
  vol(RX, 31.75, F(4) + OP, 19.2, 2.5, 11.2, 'ladrillo', BRL);
  for (let i = 0; i < N; i++) {
    const y = F(i), px = i ? 31.92 : 31.76;
    vol(RX, px, y - (i ? 0.9 : 0.8), y, i ? 2.4 : 2.15, i ? 11.3 : 11.55, 'ladrillo', BRL);
    caja(RX, px + 0.02, y, y + 0.05, 2.5, 11.2, 'liso', SILL);
    ventana('der', 2.55, 5.1, y + 0.05, y + OP - 0.02, RX, {vidrio: GL, marco: MR, nx: 2, grosor: 0.09});
    caja(RX, RX + 0.06, y, y + OP, 5.1, 5.95, 'liso', PANEL);
    ventana('der', 5.95, 8.5, y + 0.05, y + OP - 0.02, RX, {vidrio: GL, marco: MR, nx: 2, grosor: 0.09});
    ventana('der', 8.55, 11.15, y + 0.05, y + OP - 0.02, RX, {vidrio: GL, marco: MR, nx: 2, grosor: 0.09});
    rail('der', 2.53, 11.17, y + 0.05, px - 0.07);
  }
  // ground floor, right side: slate wall and black panelled garage gate
  caja(31.2, 31.26, 3.0, 3.2, 1.5, 13.3, 'liso', DK);
  for (let k = 1; k < 5; k++)
    pano('der', 1.2 + k * 1.15, 1.22 + k * 1.15, 0, 3.0, 31.21, 'liso', 0x515356);
  caja(31.2, 31.3, 0, 3.0, 6.9, 11.1, 'metal', 0x1c1e22);
  rejilla(7.0, 11.0, 0.1, 2.9, 7, 4, (a0, a1, y0, y1) => {
    caja(31.3, 31.36, y0, y1, a0, a1, 'metal', 0x2b2e33);
  }, {margenX: 0.05, margenY: 0.05});
  caja(31.2, 31.55, 2.95, 3.2, 6.7, 13.3, 'metal', DK);

  // ---------- REAR TERRACE ----------
  caja(24, 31.6, 0, 3.0, 13.3, 17.2, 'concreto', ST);
  caja(24, 31.65, 3.0, 3.2, 13.3, 17.25, 'liso', DK);
  caja(24, 31.6, 3.2, 5.6, 13.3, 17.2, 'ladrillo', BRL);
  techo(24.1, 31.5, 13.4, 17.1, 5.62, 'concreto', ROOF);
  baranda('der', 13.4, 17.1, 5.6, 31.5, {alto: 1, color: 0x8a9294, vidrio: 0xa8bcbc});
  baranda('fondo', 24.1, 31.5, 5.6, 17.1, {alto: 1, color: 0x8a9294, vidrio: 0xa8bcbc});
  caja(30.7, 31.3, 5.6, 6.0, 13.8, 16.8, 'concreto', 0x77756f);
  for (let k = 0; k < 5; k++)
    caja(30.75, 31.25, 6.0, 6.45 + (k * 3 % 4) * 0.13, 13.9 + k * 0.58, 14.4 + k * 0.58, 'liso', 0x4d6b38);

  // ---------- BACK ----------
  for (let i = 0; i < N; i++) {
    const y = F(i), low = i === 0 ? y + 0.75 : y + 0.1;
    // narrow glazed slot and windows on the wall above the terrace
    ventana('fondo', 28.7, 29.4, low, y + OP, 13.3, {vidrio: GL, marco: MR});
    pano('fondo', 28.7, 29.4, y + OP, i < N - 1 ? y + H + 0.1 : TOP - 0.2, 13.32, 'liso', PANEL);
    ventana('fondo', 25.2, 26.9, low, y + OP, 13.3, {vidrio: GL, marco: MR, nx: 2});
    ventana('der', 13.6, 14.6, low, y + OP, 24, {vidrio: GL, marco: MR});
    rejilla(14.6, 23.6, y + 0.1, y + OP, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 14.9, {vidrio: GL, marco: MR, nx: 2});
    }, {margenX: 0.45, margenY: 0});
    rejilla(1.0, 13.6, y + 0.1, y + OP, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 16.3, {vidrio: GL, marco: MR, nx: 2});
    }, {margenX: 0.5, margenY: 0});
    rail('fondo', 15.0, 20.2, y + 0.05, 14.93);
    // left side, sparse windows
    ventana('izq', 6.0, 7.2, y + 0.5, y + OP, 0.2, {vidrio: GL, marco: MR});
    ventana('izq', 11.2, 12.8, y + 0.5, y + OP, 0.2, {vidrio: GL, marco: MR, nx: 2});
  }
  rejilla(1.5, 23, 0.8, 2.5, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 17.2, {vidrio: GL, marco: MR, nx: 2});
  }, {margenX: 0.6, margenY: 0});

  // ---------- ROOF ----------
  // stair and lift head over the dark column
  caja(14.3, 16.7, TOP, 21.6, 1.3, 5.6, 'liso', PANEL);
  caja(14.2, 16.8, 21.6, 21.72, 1.2, 5.7, 'metal', DK);
  // set-back penthouses with sloped glass fronts
  for (const [a, b] of [[5.8, 13.2], [17.6, 25.2]]) {
    caja(a, b, TOP, 21.3, 2.7, 9.5, 'ladrillo', BR);
    caja(a - 0.1, b + 0.1, 21.3, 21.42, 2.6, 9.6, 'metal', DK);
    pano('frente', a, b, TOP, 19.95, 1.6, 'metal', DK);
    inclinado(a, b, 19.95, 1.6, 21.3, 2.7, 'vidrio', GL);
    for (const x of [a, b])
      cuad([x, TOP, 1.6], [x, TOP, 2.7], [x, 21.3, 2.7], [x, 19.95, 1.6], 'vidrio', GL);
    for (let k = 0; k <= 5; k++) {
      const x = a + (b - a - 0.08) * k / 5;
      inclinado(x, x + 0.08, 19.99, 1.6, 21.34, 2.7, 'metal', DK);
    }
    ventana('fondo', a + 0.8, b - 0.8, TOP + 0.1, 21.1, 9.5, {vidrio: GL, marco: MR, nx: 4});
    ventana('der', 3.2, 6.4, TOP + 0.3, 21.1, b, {vidrio: GL, marco: MR, nx: 2});
    ventana('izq', 3.2, 6.4, TOP + 0.3, 21.1, a, {vidrio: GL, marco: MR, nx: 2});
  }
  // rear parapets and roof equipment
  caja(24, 30, TOP, 19.9, 13.1, 13.3, 'ladrillo', BR);
  caja(14, 24, TOP, 19.9, 14.7, 14.9, 'ladrillo', BR);
  caja(4, 14, TOP, 19.9, 16.1, 16.3, 'ladrillo', BR);
  caja(26.4, 28.2, TOP, 20.5, 6, 8.2, 'metal', 0x8b8f92);
  caja(14.6, 16.4, TOP, 20.7, 8, 10.5, 'concreto', 0x8f8b83);
}
