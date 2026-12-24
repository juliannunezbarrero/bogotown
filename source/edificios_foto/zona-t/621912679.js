export const medidas = { ancho: 19.9, fondo: 34.2, alto: 21.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9674c, LAD2 = 0xa06047, REP = 0x8a4c38, CON = 0x7f796d;
  const VID = 0x94a5ae, OSC = 0x2b3338, MAR = 0x38302a, NEG = 0x17181a, GRIS = 0x77756f;
  const H = 20.3, HP = 20.7;       // roof slab / parapet
  const Y0 = 6.75, PISO = 2.75;    // first hotel floor, floor to floor

  // ---------- MASSING ----------
  caja(0.1, 19.9, 0, H, 4.5, 28.2, 'ladrillo', LAD);
  caja(4.0, 19.9, 0, H, 28.2, 31.2, 'ladrillo', LAD);
  caja(0.1, 8.0, 0, H, 31.2, 34.1, 'ladrillo', LAD);
  caja(16.0, 19.9, 0, H, 31.2, 34.1, 'ladrillo', LAD);
  // left tower: plain set-back strip + banded body + chamfer
  caja(0.1, 1.0, 0, HP, 0.85, 4.5, 'ladrillo', LAD2);
  caja(1.0, 6.0, 0, HP, 0.6, 4.5, 'ladrillo', LAD);
  caja(6.0, 7.3, 0, HP, 1.4, 4.5, 'ladrillo', LAD);
  cuad([6.0, 0, 0.6], [7.3, 0, 1.4], [7.3, HP, 1.4], [6.0, HP, 0.6], 'ladrillo', LAD);
  cuad([6.0, HP, 0.6], [7.3, HP, 1.4], [7.3, HP, 1.45], [6.0, HP, 1.45], 'ladrillo', LAD);
  // right tower
  caja(13.3, 19.0, 0, HP, 0.9, 4.5, 'ladrillo', LAD);
  caja(19.0, 19.9, 0, HP, 1.15, 4.5, 'ladrillo', LAD2);
  caja(12.3, 13.3, 0, HP, 1.7, 4.5, 'ladrillo', LAD);
  cuad([12.3, 0, 1.7], [13.3, 0, 0.9], [13.3, HP, 0.9], [12.3, HP, 1.7], 'ladrillo', LAD);
  cuad([12.3, HP, 1.7], [13.3, HP, 0.9], [13.3, HP, 1.75], [12.3, HP, 1.75], 'ladrillo', LAD);
  // projecting ground-floor bases
  caja(0.1, 6.0, 0, 3.1, 0.5, 0.9, 'ladrillo', LAD);
  caja(13.3, 19.9, 0, 3.1, 0.8, 1.2, 'ladrillo', LAD);

  // ---------- ROOF ----------
  techo(0.3, 19.7, 4.7, 28.0, H + 0.02, 'concreto', GRIS);
  techo(4.2, 19.7, 28.0, 31.2, H + 0.02, 'concreto', GRIS);
  techo(0.3, 7.8, 31.4, 33.9, H + 0.02, 'concreto', GRIS);
  techo(16.2, 19.7, 31.2, 33.9, H + 0.02, 'concreto', GRIS);
  techo(1.3, 5.8, 0.9, 4.5, HP + 0.02, 'concreto', GRIS);
  techo(13.5, 18.8, 1.2, 4.5, HP + 0.02, 'concreto', GRIS);
  const pret = (a, b, c, d) => caja(a, b, H, HP, c, d, 'ladrillo', LAD2);
  pret(7.3, 12.3, 4.5, 4.7);
  pret(0.1, 0.3, 4.5, 28.2);
  pret(19.7, 19.9, 4.5, 34.1);
  pret(0.3, 4.0, 28.0, 28.2);
  pret(4.0, 4.2, 28.0, 31.2);
  pret(0.1, 4.2, 31.2, 31.4);
  pret(0.1, 0.3, 31.4, 34.1);
  pret(0.3, 8.0, 33.9, 34.1);
  pret(7.8, 8.0, 31.2, 33.9);
  pret(8.0, 16.0, 31.0, 31.2);
  pret(16.0, 16.2, 31.2, 34.1);
  pret(16.2, 19.7, 33.9, 34.1);
  caja(8.0, 12.0, H, 21.9, 15, 20, 'ladrillo', LAD2);
  pano('frente', 8.8, 9.7, H, 21.7 - 0.1, 14.98, 'metal', 0x55585a);
  caja(13.5, 15.3, H, 21.3, 16, 18, 'metal', 0x9a9d9e);
  caja(5.0, 6.4, H, 21.2, 21, 22.6, 'metal', 0x8d9092);

  // ---------- HOTEL WINDOWS ----------
  const hueco = (a0, a1, y0, y1, p) => {
    ventana('frente', a0, a1, y0, y1, p, { vidrio: VID, marco: MAR, grosor: 0.07, saliente: 0.06 });
    caja(a0 + 0.24, a0 + 0.30, y0 + 0.05, y1 - 0.05, p - 0.05, p + 0.02, 'metal', MAR);
    caja(a1 - 0.30, a1 - 0.24, y0 + 0.05, y1 - 0.05, p - 0.05, p + 0.02, 'metal', MAR);
  };
  const torre = (x0, x1, cols, p) => {
    for (let k = 0; k < 5; k++) {
      const y = Y0 + k * PISO;
      caja(x0, x1, y - 0.12, y + 0.02, p - 0.16, p + 0.02, 'ladrillo', REP);
      caja(x0 + 0.08, x1 - 0.08, y - 0.24, y - 0.12, p - 0.09, p + 0.02, 'ladrillo', LAD2);
      for (const c of cols) {
        hueco(c[0], c[1], y + 0.1, y + 1.6, p);
        caja(c[0] - 0.12, c[1] + 0.12, y + 1.6, y + 2.0, p - 0.03, p + 0.02, 'concreto', CON);
      }
      caja(x0 + 0.3, x1 - 0.3, y + 2.0, y + 2.18, p - 0.14, p + 0.02, 'ladrillo', REP);
    }
    caja(x0, x1, HP - 0.22, HP, p - 0.15, p + 0.02, 'ladrillo', REP);
  };
  torre(1.0, 6.0, [[1.5, 3.0], [3.9, 5.4]], 0.6);
  torre(13.3, 19.0, [[14.1, 15.6], [16.6, 18.1]], 0.9);
  // recessed centre wall
  for (let k = 0; k < 5; k++) {
    const y = Y0 + k * PISO;
    if (k > 0) caja(7.3, 12.3, y - 0.14, y + 0.02, 4.36, 4.52, 'ladrillo', REP);
    const b = k === 0 ? y + 0.8 : y + 0.1;
    for (const c of [[8.1, 9.4], [10.2, 11.5]]) {
      hueco(c[0], c[1], b, y + 1.6, 4.5);
      caja(c[0] - 0.1, c[1] + 0.1, y + 1.6, y + 1.95, 4.46, 4.52, 'concreto', CON);
    }
    caja(7.3, 12.3, y + 2.0, y + 2.16, 4.38, 4.52, 'ladrillo', REP);
  }
  caja(7.3, 12.3, HP - 0.2, HP, 4.36, 4.52, 'ladrillo', REP);

  // ---------- GREAT FREE-STANDING ARCH ----------
  const cx = 9.8, ys = 12.5, R = 2.5, r = 2.02, za = 1.65, zb = 2.6;
  caja(7.3, 7.78, 0, ys, za, zb, 'ladrillo', LAD);
  caja(11.82, 12.3, 0, ys, za, zb, 'ladrillo', LAD);
  const N = 18;
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * i / N, t1 = Math.PI * (i + 1) / N;
    const P = (q, t, z) => [cx - q * Math.cos(t), ys + q * Math.sin(t), z];
    cuad(P(r, t0, za), P(r, t1, za), P(R, t1, za), P(R, t0, za), 'ladrillo', i % 2 ? LAD : LAD2);
    cuad(P(r, t0, zb), P(r, t1, zb), P(R, t1, zb), P(R, t0, zb), 'ladrillo', LAD);
    cuad(P(r, t0, za), P(r, t1, za), P(r, t1, zb), P(r, t0, zb), 'ladrillo', LAD2);
    cuad(P(R, t0, za), P(R, t1, za), P(R, t1, zb), P(R, t0, zb), 'ladrillo', LAD);
  }

  // ---------- HOTEL ENTRANCE PORTAL ----------
  const pz = 2.0, gz = 2.9, ey = 3.8, er = 1.8, top = 7.4;
  caja(7.3, 8.0, 0, top, pz, 4.5, 'ladrillo', LAD);
  caja(11.6, 12.3, 0, top, pz, 4.5, 'ladrillo', LAD);
  caja(8.0, 11.6, 5.8, top, pz, 4.5, 'ladrillo', LAD);
  caja(8.0, 11.6, 0, 5.8, gz, 4.5, 'liso', 0x25211f);
  caja(7.3, 12.3, top - 0.05, top + 0.12, pz - 0.12, 4.5, 'ladrillo', REP);
  const M = 16;
  for (let i = 0; i < M; i++) {
    const t0 = Math.PI * i / M, t1 = Math.PI * (i + 1) / M;
    const xa = cx - er * Math.cos(t0), ya = ey + er * Math.sin(t0);
    const xb = cx - er * Math.cos(t1), yb = ey + er * Math.sin(t1);
    cuad([xa, ya, pz], [xb, yb, pz], [xb, 5.8, pz], [xa, 5.8, pz], 'ladrillo', LAD);
    cuad([xa, ya, pz], [xb, yb, pz], [xb, yb, gz], [xa, ya, gz], 'ladrillo', LAD2);
    // brick voussoirs
    const q = er + 0.17;
    cuad([xa, ya, pz - 0.02], [xb, yb, pz - 0.02],
      [cx - q * Math.cos(t1), ey + q * Math.sin(t1), pz - 0.02],
      [cx - q * Math.cos(t0), ey + q * Math.sin(t0), pz - 0.02], 'ladrillo', REP);
    // concentric rings of the fanlight grille
    for (const g of [0.55, 1.15, 1.72]) {
      const h = g + 0.06;
      cuad([cx - g * Math.cos(t0), ey + g * Math.sin(t0), gz - 0.05],
        [cx - g * Math.cos(t1), ey + g * Math.sin(t1), gz - 0.05],
        [cx - h * Math.cos(t1), ey + h * Math.sin(t1), gz - 0.05],
        [cx - h * Math.cos(t0), ey + h * Math.sin(t0), gz - 0.05], 'metal', 0x8b8880);
    }
  }
  pano('frente', 8.0, 11.6, ey, 5.75, gz - 0.02, 'vidrio', OSC);
  for (let i = 1; i < 10; i++) {
    const t = Math.PI * i / 10, c = Math.cos(t), s = Math.sin(t), w = 0.025;
    cuad([cx - 0.55 * c - w * s, ey + 0.55 * s - w * c, gz - 0.05],
      [cx - 0.55 * c + w * s, ey + 0.55 * s + w * c, gz - 0.05],
      [cx - 1.76 * c + w * s, ey + 1.76 * s + w * c, gz - 0.05],
      [cx - 1.76 * c - w * s, ey + 1.76 * s - w * c, gz - 0.05], 'metal', 0x8b8880);
  }
  caja(8.0, 11.6, ey - 0.25, ey, gz - 0.12, gz, 'metal', MAR);
  ventana('frente', 8.0, 8.9, 0.05, 3.55, gz, { vidrio: OSC, marco: MAR, ny: 2 });
  ventana('frente', 8.9, 10.7, 0.05, 2.6, gz, { vidrio: 0x4a555a, marco: MAR, nx: 2 });
  ventana('frente', 8.9, 10.7, 2.6, 3.55, gz, { vidrio: OSC, marco: MAR, nx: 2 });
  ventana('frente', 10.7, 11.6, 0.05, 3.55, gz, { vidrio: OSC, marco: MAR, ny: 2 });
  caja(8.0, 11.6, 0, 0.06, pz, gz, 'concreto', 0x9a9488);
  aviso('frente', 7.4, 12.2, 6.05, 7.2, za - 0.03, 'AVANI', { fondo: LAD, tinta: 0x43346f });

  // ---------- LEFT: GARAGE GATE + T-SHIRT LAB ----------
  caja(0.1, 6.0, 3.1, 3.5, 0.45, 0.9, 'ladrillo', LAD2);
  caja(0.1, 6.0, 3.5, 3.68, 0.3, 0.9, 'ladrillo', REP);
  caja(0.1, 6.0, 3.0, 3.12, 0.36, 0.9, 'ladrillo', REP);
  pano('frente', 0.25, 3.15, 0, 2.95, 0.48, 'metal', 0x1d1b1a);
  for (let i = 0; i <= 22; i++) {
    const x = 0.27 + i * 0.128;
    caja(x, x + 0.035, 0.05, 2.85, 0.42, 0.5, 'metal', 0x0f0f10);
  }
  for (const y of [0.08, 1.15, 1.55, 2.5, 2.87]) caja(0.25, 3.15, y, y + 0.07, 0.4, 0.5, 'metal', 0x111112);
  for (const x of [0.25, 1.2, 2.13, 3.07]) caja(x, x + 0.08, 0, 2.95, 0.38, 0.5, 'metal', 0x111112);
  for (const x of [1.24, 2.17]) caja(x - 0.2, x + 0.24, 1.2, 1.55, 0.37, 0.5, 'metal', 0x202022);
  ventana('frente', 3.8, 5.85, 0.95, 2.75, 0.5, { vidrio: 0x5c6a70, marco: 0x24221f, nx: 3, ny: 2 });
  aviso('frente', 3.8, 5.85, 0.15, 0.95, 0.46, 'Nuevas Premium Tees!!!', { fondo: 0x5a3f94, tinta: 0xffffff });
  caja(4.15, 5.5, 2.62, 3.42, 0.28, 0.5, 'liso', 0x9b241f);
  aviso('frente', 4.15, 5.5, 3.02, 3.42, 0.26, 'T-SHIRT', { fondo: 0xb52a25, tinta: 0xf5dfa8 });
  aviso('frente', 4.3, 5.35, 2.64, 3.02, 0.26, 'lab', { fondo: 0xe2b765, tinta: 0x2b3f9a });

  // ---------- LEFT: MR. BARBER CLUB ----------
  for (const c of [[1.3, 3.15], [3.75, 5.65]]) {
    ventana('frente', c[0], c[1], 3.7, 5.8, 0.6, { vidrio: 0x37424a, marco: NEG, grosor: 0.08 });
    caja(c[0] + 0.14, c[0] + 0.19, 3.75, 5.75, 0.54, 0.62, 'metal', NEG);
    caja(c[1] - 0.19, c[1] - 0.14, 3.75, 5.75, 0.54, 0.62, 'metal', NEG);
  }
  caja(1.02, 5.88, 5.78, 6.58, 0.36, 0.62, 'liso', NEG);
  aviso('frente', 1.02, 5.88, 5.78, 6.58, 0.34, 'MR. BARBER CLUB', { fondo: NEG, tinta: 0xeeebe4 });
  caja(3.39, 3.51, 4.0, 5.1, 0.46, 0.62, 'metal', 0xd8d8d4);
  caja(3.36, 3.54, 4.35, 4.6, 0.43, 0.62, 'metal', 0xbcbcb8);
  const poste = (x, z) => {
    caja(x - 0.07, x + 0.07, 4.72, 5.46, z - 0.2, z - 0.06, 'liso', 0xf0efec);
    caja(x - 0.09, x + 0.09, 4.62, 4.72, z - 0.22, z + 0.02, 'metal', 0xc4c6c8);
    caja(x - 0.09, x + 0.09, 5.46, 5.58, z - 0.22, z + 0.02, 'metal', 0xc4c6c8);
    for (let i = 0; i < 5; i++) {
      const y = 4.74 + i * 0.13;
      cuad([x - 0.07, y, z - 0.21], [x + 0.07, y + 0.08, z - 0.21],
        [x + 0.07, y + 0.13, z - 0.21], [x - 0.07, y + 0.05, z - 0.21], 'liso', i % 2 ? 0x2c4f9e : 0xc23030);
    }
  };
  poste(0.86, 0.85);
  poste(5.84, 0.6);

  // ---------- RIGHT: SHOPS + SECOND FLOOR ----------
  caja(13.3, 19.9, 3.1, 3.5, 0.76, 1.2, 'ladrillo', LAD2);
  caja(13.3, 19.9, 3.5, 3.68, 0.62, 1.2, 'ladrillo', REP);
  caja(13.3, 19.9, 3.0, 3.12, 0.68, 1.2, 'ladrillo', REP);
  ventana('frente', 13.8, 15.8, 0.1, 2.25, 0.8, { vidrio: OSC, marco: NEG, nx: 2 });
  caja(13.8, 15.8, 2.25, 2.95, 0.68, 0.82, 'liso', 0xe6e4de);
  ventana('frente', 16.4, 17.5, 0.05, 2.3, 0.8, { vidrio: OSC, marco: NEG });
  ventana('frente', 17.5, 18.6, 0.05, 2.3, 0.8, { vidrio: OSC, marco: NEG });
  caja(16.4, 18.6, 2.3, 2.95, 0.68, 0.82, 'liso', NEG);
  ventana('frente', 13.95, 15.75, 3.75, 5.9, 0.9, { vidrio: 0x56656d, marco: MAR, grosor: 0.08 });
  caja(14.2, 14.26, 3.8, 5.85, 0.84, 0.92, 'metal', MAR);
  caja(15.44, 15.5, 3.8, 5.85, 0.84, 0.92, 'metal', MAR);
  caja(13.85, 15.85, 5.9, 6.25, 0.87, 0.92, 'concreto', CON);
  // advertising poster filling the second bay
  ventana('frente', 16.4, 18.3, 3.75, 5.9, 0.9, { vidrio: 0x4e87b4, marco: MAR, grosor: 0.08 });
  pano('frente', 16.5, 18.2, 3.85, 5.8, 0.87, 'liso', 0x4f8fbd);
  pano('frente', 16.85, 17.85, 3.85, 4.75, 0.86, 'liso', 0xd18a45);
  pano('frente', 17.12, 17.58, 4.75, 5.35, 0.86, 'liso', 0xb98062);
  pano('frente', 17.05, 17.65, 5.3, 5.5, 0.85, 'liso', 0x3a2620);
  caja(16.3, 18.4, 5.9, 6.25, 0.87, 0.92, 'concreto', CON);

  // ---------- BACK ----------
  const atras = (a0, a1, n, p) => {
    for (let k = 0; k < 7; k++) {
      const y = k === 0 ? 0.9 : k === 1 ? 4.2 : Y0 + (k - 2) * PISO + 0.1;
      rejilla(a0, a1, y, y + 1.5, n, 1, (u0, u1, v0, v1) => {
        const m = (u0 + u1) / 2;
        ventana('fondo', m - 0.7, m + 0.7, v0, v1, p, { vidrio: VID, marco: MAR, nx: 2 });
      });
      if (k > 0) caja(a0, a1, y - 0.24, y - 0.1, p - 0.02, p + 0.07, 'ladrillo', REP);
    }
  };
  atras(0.3, 7.8, 3, 34.1);
  atras(8.1, 15.9, 3, 31.2);
  atras(16.2, 19.7, 1, 34.1);
  caja(11.3, 12.7, 0, 0.12, 31.2, 31.9, 'concreto', 0x8f8a80);
}
