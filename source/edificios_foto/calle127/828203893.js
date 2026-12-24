export const medidas = { ancho: 20.6, fondo: 8.7, alto: 10 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 20.6, D = 8.7, H = 10;
  const GRIS = 0x3a3e44, OSC = 0x2c2f34, JUNTA = 0x202327, NEGRO = 0x17191c;
  const CLARO = 0xe8eaec, COL = 0x8d9194, VID = 0x2b3438, MARCO = 0x1b1d20;
  const XU = 5.5;      // left end of the tall volume
  const YB = 5.2;      // underside of the band
  const YT = 6.3;      // top of the band / low left wing
  const YP = 8.5;      // underside of the crown
  const ZG = 0.5;      // recessed shopfront plane
  const ZW = 0.2;      // upper window plane

  // ---------- massing ----------
  caja(0, W, 0, YT - 0.25, ZG, D, 'liso', GRIS);
  caja(0, W, YB, YT, 0, ZG, 'liso', GRIS);
  cuad([0, YB, 0], [W, YB, 0], [W, YB, ZG], [0, YB, ZG], 'liso', OSC);
  caja(XU, W, YT - 0.25, H - 0.45, ZW, D, 'liso', GRIS);

  // set-back block on the left
  caja(3.2, XU, YT - 0.25, 9.2, 2.2, D, 'liso', OSC);
  caja(3.12, XU, 9.2, 9.32, 2.12, D, 'metal', JUNTA);
  ventana('frente', 3.45, 4.7, 6.55, 7.7, 2.2, {vidrio: 0x4a555c, marco: MARCO, nx: 2});
  pano('frente', 3.2, XU, 8.2, 8.24, 2.185, 'liso', JUNTA);
  ventana('izq', 4.0, 5.4, 7.0, 8.3, 3.2, {vidrio: 0x4a555c, marco: MARCO, nx: 2});

  // low wing roof and parapet
  techo(0.15, 3.2, 0.5, D - 0.15, YT - 0.23, 'concreto', 0x74767a);
  caja(0, 0.15, YT - 0.25, YT, ZG, D, 'liso', GRIS);
  caja(0.15, 3.2, YT - 0.25, YT, D - 0.15, D, 'liso', GRIS);

  // ---------- crown and main roof ----------
  caja(XU - 0.1, W, YP, H, -0.15, ZW, 'liso', GRIS);
  cuad([XU - 0.1, YP, -0.15], [W, YP, -0.15], [W, YP, ZW], [XU - 0.1, YP, ZW], 'liso', JUNTA);
  caja(XU - 0.1, W, H - 0.1, H, -0.21, -0.15, 'metal', JUNTA);
  caja(XU, XU + 0.18, H - 0.45, H, ZW, D, 'liso', GRIS);
  caja(W - 0.18, W, H - 0.45, H, ZW, D, 'liso', GRIS);
  caja(XU + 0.18, W - 0.18, H - 0.45, H, D - 0.18, D, 'liso', GRIS);
  techo(XU + 0.18, W - 0.18, ZW, D - 0.18, H - 0.43, 'concreto', 0x7b7d80);
  caja(15.6, 17.0, H - 0.45, H - 0.08, 5.4, 6.6, 'metal', 0x9a9da0);
  caja(8.0, 9.0, H - 0.45, H - 0.12, 5.8, 6.8, 'metal', 0x8a8d90);

  // crown panel joints
  for (let i = 1; i < 8; i++) {
    const x = XU + i * (W - XU) / 8;
    if (x > 6.3 && x < 10.0) {
      pano('frente', x - 0.012, x + 0.012, YP, 8.9, -0.158, 'liso', JUNTA);
    } else {
      pano('frente', x - 0.012, x + 0.012, YP, H - 0.1, -0.158, 'liso', JUNTA);
    }
  }

  // ---------- upper windows between projecting piers ----------
  const vent = [[7.0, 9.2], [10.35, 12.6], [13.8, 15.95], [17.05, 19.25]];
  let previo = XU;
  for (let i = 0; i <= vent.length; i++) {
    const fin = i < vent.length ? vent[i][0] : W;
    caja(previo, fin, YT, YP, 0, ZW, 'liso', GRIS);
    pano('frente', previo, fin, 7.38, 7.4, -0.008, 'liso', JUNTA);
    if (i < vent.length) previo = vent[i][1];
  }
  for (const [a, b] of vent) {
    const w = b - a;
    ventana('frente', a, b, YT, 8.45, ZW, {vidrio: 0x77736f, marco: MARCO, grosor: 0.06, saliente: 0.05});
    caja(a + w * 0.2 - 0.025, a + w * 0.2 + 0.025, YT, 8.45, ZW - 0.05, ZW, 'metal', MARCO);
    caja(a + w * 0.82 - 0.025, a + w * 0.82 + 0.025, YT, 8.45, ZW - 0.05, ZW, 'metal', MARCO);
    caja(a, b, 7.82, 7.87, ZW - 0.05, ZW, 'metal', MARCO);
  }

  // band joints
  pano('frente', 0, W, YT - 0.05, YT, -0.01, 'liso', JUNTA);
  for (let i = 1; i < 11; i++) {
    const x = i * W / 11;
    if (x > 5.2 && (x < 8.3 || x > 12.5)) {
      pano('frente', x - 0.012, x + 0.012, YB, YT, -0.008, 'liso', JUNTA);
    }
  }

  // ---------- ground floor columns ----------
  caja(0, 0.25, 0, YB, 0, ZG, 'liso', GRIS);
  caja(4.05, 4.65, 0, YB, 0, ZG, 'liso', GRIS);
  caja(4.2, 4.5, 0, 2.95, -0.05, 0, 'liso', COL);
  caja(12.5, 12.75, 0, YB, 0, ZG, 'liso', COL);
  caja(16.15, 16.4, 0, YB, 0, ZG, 'liso', OSC);
  caja(19.5, W, 0, YB, 0, ZG, 'liso', GRIS);
  pano('frente', 19.5, W, 2.9, 2.93, -0.008, 'liso', JUNTA);

  // ---------- left shopfront ----------
  ventana('frente', 0.25, 4.05, 0.12, 2.9, ZG, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 4.65, 8.35, 0.12, 2.9, ZG, {vidrio: VID, marco: MARCO, nx: 3});
  caja(0.25, 4.05, 2.95, 5.15, 0.1, ZG, 'liso', 0xb9bdc0);
  cuad([0.25, 2.95, 0.1], [4.05, 2.95, 0.1], [4.05, 2.95, ZG], [0.25, 2.95, ZG], 'liso', OSC);
  aviso('frente', 0.95, 3.0, 4.45, 4.95, 0.08, 'CFMOTO', {fondo: 0xb9bdc0, tinta: 0x24272b});
  aviso('frente', 0.6, 2.7, 3.95, 4.35, 0.08, 'Cada vez', {fondo: 0xb9bdc0, tinta: 0x3a3e42});
  aviso('frente', 0.6, 2.9, 3.5, 3.9, 0.08, 'más grandes.', {fondo: 0xb9bdc0, tinta: 0x3a3e42});
  // motorcycle silhouette on the banner
  cuad([3.05, 3.75, 0.075], [3.7, 3.7, 0.075], [3.85, 4.2, 0.075], [3.2, 4.1, 0.075], 'liso', 0x33373b);

  caja(4.65, 8.35, 2.95, 5.0, 0.2, ZG, 'liso', 0x20282b);
  cuad([4.65, 2.95, 0.2], [8.35, 2.95, 0.2], [8.35, 2.95, ZG], [4.65, 2.95, ZG], 'liso', NEGRO);
  aviso('frente', 5.2, 7.0, 4.5, 4.82, 0.18, 'Esta es la', {fondo: 0x20282b, tinta: 0x69c5bd});
  aviso('frente', 5.2, 7.2, 4.15, 4.47, 0.18, 'nueva casa', {fondo: 0x20282b, tinta: 0x69c5bd});
  aviso('frente', 5.2, 7.2, 3.8, 4.12, 0.18, 'de CFMOTO.', {fondo: 0x20282b, tinta: 0x69c5bd});
  for (let i = 0; i < 3; i++) {
    pano('frente', 5.2, 7.0 - i * 0.2, 3.5 - i * 0.12, 3.54 - i * 0.12, 0.18, 'liso', 0x9ba8a8);
  }

  // ---------- projecting entrance portal ----------
  const ZP = -0.6, PX0 = 8.3, PX1 = 12.5, PY0 = 2.95, PY1 = 5.9;
  caja(PX0, PX1, PY0, PY1, ZP, ZG, 'liso', OSC);
  cuad([PX0, PY0, ZP], [PX1, PY0, ZP], [PX1, PY0, ZG], [PX0, PY0, ZG], 'liso', NEGRO);
  caja(PX0, PX0 + 0.6, 0, PY0, ZP, ZG, 'liso', GRIS);
  caja(PX1 - 0.6, PX1, 0, PY0, ZP, ZG, 'liso', GRIS);
  pano('frente', PX0, PX1, PY1 - 0.06, PY1, ZP - 0.01, 'metal', JUNTA);
  pano('frente', PX0, PX1, PY0, PY0 + 0.05, ZP - 0.01, 'metal', JUNTA);
  ventana('frente', 8.9, 11.9, 0.05, 2.85, ZG, {vidrio: 0x3b3a35, marco: MARCO, nx: 4});
  caja(10.18, 10.23, 0.7, 1.9, ZG - 0.12, ZG, 'metal', 0xc4c8ca);
  caja(10.57, 10.62, 0.7, 1.9, ZG - 0.12, ZG, 'metal', 0xc4c8ca);

  // ---------- circular CFMOTO emblem ----------
  function logo(cx, cy, r, z) {
    const n = 28, ri = r * 0.82;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), z],
           [cx + r * Math.cos(b), cy + r * Math.sin(b), z],
           [cx + ri * Math.cos(b), cy + ri * Math.sin(b), z],
           [cx + ri * Math.cos(a), cy + ri * Math.sin(a), z], 'liso', CLARO);
    }
    const q = (p) => cuad(...p.map(([u, v]) => [cx + u * r, cy + v * r, z]), 'liso', CLARO);
    q([[-0.32, 0.22], [0.62, 0.22], [0.5, 0.45], [-0.15, 0.45]]);
    q([[-0.62, -0.1], [-0.36, -0.1], [-0.15, 0.45], [-0.36, 0.33]]);
    q([[-0.3, -0.09], [0.4, -0.09], [0.48, 0.1], [-0.2, 0.1]]);
    q([[-0.62, -0.45], [0.2, -0.45], [0.35, -0.22], [-0.5, -0.22]]);
    q([[0.2, -0.45], [0.42, -0.32], [0.62, 0.1], [0.38, 0.1]]);
  }
  logo(10.35, 4.45, 0.7, ZP - 0.02);

  // ---------- right double-height shopfront ----------
  ventana('frente', 12.75, 16.15, 3.0, 5.15, ZG, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 12.75, 16.15, 0.12, 2.8, ZG, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 16.4, 19.5, 3.1, 5.15, ZG, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 16.4, 19.5, 0.05, 2.6, ZG, {vidrio: VID, marco: MARCO, nx: 3});
  caja(12.75, 16.15, 2.8, 3.0, ZG - 0.12, ZG, 'metal', MARCO);
  caja(16.4, 19.5, 2.6, 3.1, 0.1, ZG, 'liso', NEGRO);
  cuad([16.4, 2.6, 0.1], [19.5, 2.6, 0.1], [19.5, 2.6, ZG], [16.4, 2.6, ZG], 'liso', NEGRO);
  aviso('frente', 16.5, 18.5, 2.64, 3.06, 0.08, 'SERVICIO', {fondo: NEGRO, tinta: 0xffffff});
  caja(18.4, 18.45, 0.8, 1.8, ZG - 0.12, ZG, 'metal', 0xb8bcbe);

  // ---------- facade signs ----------
  aviso('frente', 0.5, 4.3, 5.45, 6.1, -0.02, 'Autocolombiana', {fondo: GRIS, tinta: 0xf2f3f4});
  logo(6.75, 9.22, 0.37, -0.175);
  aviso('frente', 7.2, 9.95, 8.95, 9.5, -0.17, 'CFMOTO', {fondo: GRIS, tinta: 0xf5f6f7});

  // ---------- left side ----------
  ventana('izq', 0.8, 3.6, 0.12, 2.9, 0, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('izq', 0.8, 3.6, 3.1, 5.1, 0, {vidrio: VID, marco: MARCO, nx: 2});
  for (let i = 0; i < 3; i++) {
    const z = 4.4 + i * 1.4;
    pano('izq', z - 0.012, z + 0.012, 0, YT, -0.0, 'liso', JUNTA);
  }

  // ---------- right side: blank party wall with panel joints ----------
  for (let i = 1; i < 5; i++) {
    const z = i * D / 5;
    pano('der', z - 0.012, z + 0.012, 0, H - 0.1, W, 'liso', JUNTA);
  }

  // ---------- back ----------
  rejilla(6.2, 20, 6.7, 8.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: 0x46525a, marco: MARCO, nx: 2, saliente: 0});
  }, {margenX: 0.7, margenY: 0.1});
  rejilla(1, 20, 3.3, 4.9, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: 0x46525a, marco: MARCO, nx: 2, saliente: 0});
  }, {margenX: 0.9, margenY: 0.1});
  pano('fondo', 2.0, 3.1, 0, 2.2, D, 'metal', 0x55595d);
}
