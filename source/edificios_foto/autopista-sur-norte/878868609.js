export const medidas = { ancho: 19, fondo: 24, alto: 42.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x17191c, NEGRO2 = 0x202327, LAMA = 0x2f2e2f, LAMA2 = 0x262526;
  const ACERO = 0x3a4149, PIEDRA = 0x2c333b, JUNTA = 0x171b20;
  const VID = 0x5c6d75, VIDOSC = 0x222c33, MARCO = 0x121416;
  const Y0 = 6.2, H = 3.3, N = 10, YT = Y0 + H * N;   // 39.2
  const NW = 5, YW = Y0 + H * NW;                     // lower right wing: 22.7
  const XR = 2.4, XT = 13.9, XS = 17.2;

  // ---------- main volumes ----------
  caja(0, XT, 0, Y0, 1.2, 24, 'liso', NEGRO);
  caja(XT, XS, 0, Y0, 1.2, 10, 'liso', NEGRO);
  caja(XR, XT, Y0, YT, 0.8, 24, 'liso', NEGRO2);
  caja(0, XR, Y0, YT, 2.4, 24, 'liso', NEGRO);
  caja(XT, XS, Y0, YW, 1.8, 10, 'liso', NEGRO);
  caja(XS, 19, 0, YW - 0.6, 0.3, 10, 'liso', PIEDRA);
  caja(XT, 19, 0, YW, 14.1, 24, 'liso', NEGRO2);

  // ---------- stone-clad slab on the right: panel joints ----------
  for (let y = 1.1; y < YW - 1; y += 1.1) caja(XS, 19, y, y + 0.03, 0.28, 0.32, 'liso', JUNTA);
  caja(18.08, 18.12, 0, YW - 0.6, 0.28, 0.32, 'liso', JUNTA);
  caja(XS, 19, YW - 0.6, YW - 0.45, 0.25, 10, 'metal', ACERO);

  // ---------- ground floor ----------
  // steel fascia / canopy over the recessed base
  caja(0, XS, 5.88, 6.2, 0, 1.25, 'metal', ACERO);
  caja(0, XS, 5.78, 5.88, 0.25, 1.25, 'liso', NEGRO);
  // glossy black glass band
  rejilla(0, XS, 4.1, 5.75, 9, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.2, {vidrio: VIDOSC, marco: MARCO, grosor: 0.04, saliente: 0.03});
  }, {margenX: 0.01, margenY: 0});
  caja(0, XS, 4.0, 4.1, 1.05, 1.2, 'metal', 0x24282c);
  // vertical dark slat screens
  const listones = (a, b) => {
    for (let x = a; x < b - 0.1; x += 0.22) caja(x, x + 0.11, 0.1, 4.0, 1.08, 1.2, 'metal', 0x35312f);
    caja(a, b, 0, 0.12, 1.05, 1.2, 'liso', 0x101113);
  };
  listones(2.5, 8.8);
  listones(13.7, XS);
  // glazed entrance and shopfront
  ventana('frente', 8.9, 11.5, 0.1, 3.95, 1.2, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  ventana('frente', 11.6, 13.6, 0.1, 3.95, 1.2, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1});
  // left access with the logo panel
  ventana('frente', 0.1, 2.4, 0.1, 3.95, 1.2, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1});
  caja(0.35, 2.1, 0, 3.4, 0.95, 1.2, 'liso', 0xe4e4e1);
  caja(0.95, 1.45, 2.35, 2.85, 0.92, 0.95, 'liso', 0xe0702c);
  caja(1.12, 1.45, 2.85, 3.05, 0.92, 0.95, 'liso', 0xd9531f);
  aviso('frente', 0.42, 2.03, 1.55, 2.1, 0.93, 'POSITIVA', {fondo: 0xe4e4e1, tinta: 0xd9632a});
  // visitors sign
  caja(2.7, 5.1, 3.62, 3.98, 1.0, 1.1, 'metal', 0x1a1a1a);
  aviso('frente', 2.72, 5.08, 3.64, 3.96, 0.98, 'Visitantes', {fondo: 0x1c1a18, tinta: 0xf0a030});
  caja(2.74, 3.18, 3.68, 3.92, 0.95, 1.0, 'liso', 0xd8582c);
  caja(4.72, 5.06, 3.68, 3.92, 0.95, 1.0, 'liso', 0xd8582c);
  // low planter walls
  caja(3.2, 8.7, 0, 0.55, 0.45, 1.1, 'concreto', 0x25272a);
  caja(12.0, XS, 0, 0.55, 0.45, 1.2, 'concreto', 0x25272a);

  // ---------- tower front: glazed strips and louvre bands ----------
  for (let f = 0; f < N; f++) {
    const y = Y0 + f * H;
    if (f > 0) caja(XR, XT, y - 0.12, y + 0.12, 0.12, 0.8, 'metal', NEGRO);
    rejilla(XR, XT, y + 0.15, y + H - 0.2, 6, 1, (a0, a1, y0, y1) => {
      ventana('frente', a0, a1, y0, y1, 0.8, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.04, nx: 2, ny: 1});
    }, {margenX: 0.06, margenY: 0});
    // slim rails across the open strip
    for (let k = 0; k < 3; k++) {
      caja(XR, XT, y + 0.42 + k * 0.32, y + 0.46 + k * 0.32, 0.16, 0.22, 'metal', 0x4a4d50);
    }
    // projecting louvres, with staggered ends
    for (let k = 0; k < 9; k++) {
      const yy = y + 1.35 + k * 0.215;
      const d = (k * 2 + f) % 3;
      caja(XR - 0.15 + d * 0.12, XT + 0.3 - d * 0.18, yy, yy + 0.1, -0.12, 0.2, 'metal', k % 2 ? LAMA : LAMA2);
    }
  }
  // vertical supports tying the louvres to the wall
  for (let i = 0; i <= 8; i++) {
    const x = XR + 0.1 + i * (XT - XR - 0.28) / 8;
    caja(x, x + 0.08, Y0, YT, 0.14, 0.8, 'metal', 0x1d1e20);
  }

  // ---------- recessed balcony strip on the left ----------
  caja(0, 0.35, Y0, YT + 0.6, 0.5, 2.4, 'liso', NEGRO);
  for (let f = 0; f < N; f++) {
    const y = Y0 + f * H;
    caja(0.35, XR, y - 0.02, y + 0.16, 0.4, 2.4, 'concreto', 0x2a2d30);
    ventana('frente', 0.45, XR - 0.05, y + 0.2, y + 2.8, 2.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    baranda('frente', 0.35, XR, y + 0.16, 0.48, {alto: 1.0, color: 0x3b3f43, cada: 0.3});
  }

  // ---------- balcony strip beside the slab on the right ----------
  for (let f = 0; f < NW; f++) {
    const y = Y0 + f * H;
    caja(XT, XS, y - 0.02, y + 0.16, 0.5, 1.8, 'concreto', 0x2a2d30);
    ventana('frente', XT + 0.12, XS - 0.12, y + 0.2, y + 2.85, 1.8, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    baranda('frente', XT + 0.1, XS, y + 0.16, 0.58, {alto: 1.0, color: 0x3b3f43, cada: 0.3});
  }
  caja(XT, XS, YW - 0.12, YW + 0.12, 0.5, 1.8, 'liso', NEGRO);

  // ---------- right side of the tower ----------
  for (let f = 0; f < N; f++) {
    const y = Y0 + f * H;
    if (f >= NW) {
      rejilla(1.2, 23.6, y + 0.3, y + H - 0.25, 8, 1, (a0, a1, y0, y1) => {
        ventana('der', a0, a1, y0, y1, XT, {vidrio: 0x34444f, marco: MARCO, grosor: 0.05, saliente: 0.04});
      }, {margenX: 0.05, margenY: 0});
    } else {
      ventana('der', 10.7, 13.4, y + 0.7, y + 2.6, XT, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1});
    }
  }

  // ---------- back facade ----------
  for (let f = 0; f < N; f++) {
    const y = Y0 + f * H;
    rejilla(0.5, 13.5, y + 0.8, y + 2.7, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 24, {vidrio: 0x43545d, marco: MARCO, nx: 2, ny: 1});
    }, {margenX: 0.2, margenY: 0});
    if (f < NW) {
      ventana('fondo', 14.5, 16.3, y + 0.8, y + 2.7, 24, {vidrio: 0x43545d, marco: MARCO, nx: 2, ny: 1});
      ventana('fondo', 16.7, 18.5, y + 0.8, y + 2.7, 24, {vidrio: 0x43545d, marco: MARCO, nx: 2, ny: 1});
    }
  }
  rejilla(0.8, 18.2, 0.9, 3.4, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 24, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0});

  // ---------- left party wall: panel joints ----------
  for (let f = 1; f < N; f++) {
    const y = Y0 + f * H;
    pano('izq', 2.5, 23.9, y - 0.03, y + 0.03, 0, 'liso', 0x30353a);
  }

  // ---------- roofs ----------
  techo(0.2, XT - 0.2, 2.6, 23.8, YT + 0.03, 'concreto', 0x6b6c6b);
  caja(XR, XT, YT, YT + 0.9, 0.8, 1.0, 'liso', NEGRO);
  caja(0, XR, YT, YT + 0.6, 2.4, 2.6, 'liso', NEGRO);
  caja(0, 0.2, YT, YT + 0.9, 2.6, 24, 'liso', NEGRO);
  caja(XT - 0.2, XT, YT, YT + 0.9, 1.0, 24, 'liso', NEGRO);
  caja(0.2, XT - 0.2, YT, YT + 0.9, 23.8, 24, 'liso', NEGRO);
  // crowning louvres in front of the parapet
  for (let i = 0; i <= 8; i++) {
    const x = XR + 0.1 + i * (XT - XR - 0.28) / 8;
    caja(x, x + 0.08, YT, YT + 0.9, 0.14, 0.8, 'metal', 0x1d1e20);
  }
  for (let k = 0; k < 4; k++) {
    const yy = YT + 0.08 + k * 0.215;
    caja(XR - 0.1, XT + 0.25 - (k % 2) * 0.2, yy, yy + 0.1, -0.12, 0.2, 'metal', LAMA);
  }
  // lift and plant rooms
  caja(3.5, 9.5, YT, YT + 3.2, 9, 16, 'liso', 0x26292c);
  techo(3.5, 9.5, 9, 16, YT + 3.22, 'concreto', 0x5d5e5e);
  caja(10.3, 12.6, YT, YT + 1.5, 11, 14.5, 'metal', 0x74797c);
  caja(4.5, 7.5, YT, YT + 1.3, 18, 20.5, 'metal', 0x74797c);

  // lower wing roofs
  techo(XT, XS, 1.8, 10, YW + 0.03, 'concreto', 0x626463);
  caja(XT, XS, YW, YW + 0.5, 9.8, 10, 'liso', NEGRO);
  techo(XT, 18.8, 14.3, 23.8, YW + 0.03, 'concreto', 0x626463);
  caja(XT, 19, YW, YW + 0.7, 14.1, 14.3, 'liso', NEGRO);
  caja(XT, 19, YW, YW + 0.7, 23.8, 24, 'liso', NEGRO);
  caja(18.8, 19, YW, YW + 0.7, 14.3, 23.8, 'liso', NEGRO);
}
