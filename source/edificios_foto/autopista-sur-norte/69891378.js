export const medidas = { ancho: 38.2, fondo: 25.8, alto: 31 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xc6c2b5, JUN = 0x98958a, SOF = 0xa5a194, GRIS = 0x8d8e91, JGR = 0x737477;
  const VID = 0x3f5c8c, VCL = 0x5675a4, VOS = 0x232b35, MAR = 0x2c3442, MET = 0x9a9c9e;
  const AZUL = 0x2f66b0, NAVY = 0x26375f, BLANCO = 0xf0f0ec, ROOF = 0x85837c;
  const H = 29.6, HR = 28.9, HG = 26.6, HL = 27.4;
  const XB = 6.6, XT = 13.7, XP = 17.6, XR = 32.95;
  const PZ = 18.5, ZB = 25.6;
  const xInc = y => XB + (XT - XB) * y / H;

  // ---------- Left glass volume ----------
  caja(0.3, XT, 0, HG, 0.5, 6.5, 'vidrio', VCL);
  techo(0.35, XT, 0.55, 6.5, HG + 0.03, 'concreto', ROOF);
  const filas = 19;
  for (let i = 0; i <= 9; i++) {
    const x = 0.32 + i * 1.47;
    if (x + 0.05 < XT) caja(x, x + 0.05, 0, HG, 0.45, 0.5, 'metal', MAR);
  }
  for (let j = 1; j <= filas; j++) {
    const y = j * HG / filas;
    pano('frente', 0.3, xInc(y) + 0.1, y - 0.05, y, 0.45, 'metal', MAR);
    pano('izq', 0.5, 6.5, y - 0.05, y, 0.26, 'metal', MAR);
  }
  for (let i = 0; i <= 4; i++) {
    const z = 0.5 + i * 1.48;
    caja(0.25, 0.3, 0, HG, z, z + 0.05, 'metal', MAR);
  }
  baranda('frente', 0.4, 12.9, HG, 0.6, {alto: 0.4, color: MET, vidrio: 0x9db4cc});
  baranda('izq', 0.6, 4.4, HG, 0.4, {alto: 0.4, color: MET, vidrio: 0x9db4cc});

  // White entrance portal
  caja(2.7, 2.95, 0, 2.55, -0.1, 0.5, 'liso', BLANCO);
  caja(4.85, 5.2, 0, 2.55, -0.1, 0.5, 'liso', BLANCO);
  caja(2.7, 5.2, 2.55, 2.75, -0.1, 0.5, 'liso', BLANCO);
  cuad([2.7, 2.55, -0.1], [5.2, 2.55, -0.1], [5.2, 2.55, 0.5], [2.7, 2.55, 0.5], 'liso', 0xd8d8d4);
  ventana('frente', 2.95, 4.85, 0, 2.55, 0.4, {vidrio: VOS, marco: 0x3a3f45, nx: 2, ny: 1});

  // ---------- Grey wall and rear left body ----------
  caja(0.4, XT, 0, HL, 6.5, 25.5, 'liso', GRIS);
  for (let j = 1; j < 22; j++) {
    const y = j * HL / 22;
    const zi = 11 + 3.5 * y / HL;
    pano('izq', 6.5, zi, y - 0.04, y, 0.37, 'liso', JGR);
    pano('izq', zi, ZB, y - 0.04, y, 0.08, 'liso', JUN);
  }
  for (let i = 1; i < 4; i++) pano('izq', 6.5 + i * 1.5, 6.54 + i * 1.5, 0, HL, 0.37, 'liso', JGR);
  caja(0.2, XP, 0, HL, 14.5, ZB, 'liso', CON);
  // Slanted concrete side pylon
  cuad([0.1, 0, 11], [0.1, 0, ZB], [0.1, HL, ZB], [0.1, HL, 14.5], 'liso', CON);
  cuad([0.1, 0, 11], [0.1, HL, 14.5], [0.4, HL, 14.5], [0.4, 0, 11], 'liso', SOF);
  cuad([0.1, 0, ZB], [0.2, 0, ZB], [0.2, HL, ZB], [0.1, HL, ZB], 'liso', CON);
  caja(0.1, 0.4, HL, HL + 0.08, 14.5, ZB, 'metal', MET);
  pano('izq', 15.5, 15.54, 0, HL, 0.08, 'liso', JUN);
  pano('izq', 18.4, 18.44, 0, HL, 0.08, 'liso', JUN);
  for (let k = 0; k < 7; k++) {
    for (let c = 0; c < 3; c++) {
      const z = 19.4 + c * 2.1, y = 2.6 + k * 3.45;
      ventana('izq', z, z + 0.5, y, y + 2.75, 0.1, {vidrio: VOS, marco: 0x77756d, grosor: 0.05, saliente: 0.05, ny: 2});
    }
  }

  // ---------- Slanted front pylon ----------
  caja(XT, XP, 0, HR, 0.1, ZB, 'liso', CON);
  cuad([XB, 0, 0], [XP, 0, 0], [XP, H, 0], [XT, H, 0], 'liso', CON);
  cuad([XB, 0, 0], [XT, H, 0], [XT, H, 0.6], [XB, 0, 0.6], 'liso', SOF);
  cuad([xInc(HG), HG, 0.6], [XT, HG, 0.6], [XT, H, 0.6], [XT - 0.02, H, 0.6], 'liso', CON);
  pano('der', 0, 0.9, 0, H, XP, 'liso', SOF);
  for (let j = 1; j < 24; j++) {
    const y = j * H / 24;
    pano('frente', xInc(y), XP, y - 0.04, y, -0.02, 'liso', JUN);
  }
  [8.3, 11.4, 14.5].forEach(x => {
    const top = Math.min(H, (x - XB) / (XT - XB) * H);
    pano('frente', x, x + 0.04, 0, top, -0.02, 'liso', JUN);
  });
  aviso('frente', 8.6, 10.8, 2.52, 2.86, -0.04, 'AK 45 # 122 - 96', {fondo: CON, tinta: 0x33363a});

  // ---------- Banded volume ----------
  caja(XP, 32.65, 0, 3.2, 0.9, PZ, 'liso', 0x55585c);
  caja(XP, 32.65, 3.2, 25.6, 0.35, PZ, 'liso', 0x3b4658);
  caja(XP, 32.2, 25.6, 26.7, 0.9, PZ, 'liso', 0x3b4658);
  caja(XP, 33, 0, HR, PZ, ZB, 'liso', CON);

  function franja(y0, y1) {
    caja(XP, XR, y0, y1, 0, PZ, 'liso', CON);
    cuad([XP, y0, 0], [XR, y0, 0], [XR, y0, PZ], [XP, y0, PZ], 'liso', SOF);
  }
  function juntas(y0, y1) {
    const ym = (y0 + y1) / 2;
    pano('frente', XP, XR, ym - 0.02, ym + 0.02, -0.02, 'liso', JUN);
    pano('der', 0, PZ, ym - 0.02, ym + 0.02, XR + 0.02, 'liso', JUN);
    for (let i = 1; i < 5; i++) {
      const x = XP + i * 3.07;
      pano('frente', x, x + 0.04, y0, y1, -0.02, 'liso', JUN);
    }
    for (let i = 1; i < 6; i++) {
      const z = i * 3.08;
      pano('der', z, z + 0.04, y0, y1, XR + 0.02, 'liso', JUN);
    }
    // Metal sill on the upper edge
    pano('frente', XP, XR, y1 - 0.06, y1, -0.03, 'metal', MET);
    pano('der', 0, PZ, y1 - 0.06, y1, XR + 0.03, 'metal', MET);
  }
  franja(3.2, 4.9);
  juntas(3.2, 4.9);
  let y = 4.9;
  for (let k = 0; k < 6; k++) {
    const alta = k % 2 === 0;
    const h = alta ? 2.4 : 1.1;
    const op = {vidrio: VID, marco: MAR, grosor: 0.06, saliente: 0.05, ny: alta ? 2 : 1};
    ventana('frente', XP, 32.65, y, y + h, 0.35, Object.assign({nx: 13}, op));
    ventana('der', 0.35, PZ, y, y + h, 32.65, Object.assign({nx: 15}, op));
    y += h;
    franja(y, y + 1.7);
    juntas(y, y + 1.7);
    y += 1.7;
  }
  // Top storey, set further back beneath the sign parapet
  ventana('frente', XP, 32.2, 25.6, 26.7, 0.9, {vidrio: VID, marco: MAR, nx: 13, ny: 1, saliente: 0.05});
  ventana('der', 0.9, PZ, 25.6, 26.7, 32.2, {vidrio: VID, marco: MAR, nx: 15, ny: 1, saliente: 0.05});
  franja(26.7, HR);
  for (let i = 1; i < 5; i++) {
    const x = XP + i * 3.07;
    pano('frente', x, x + 0.04, 26.7, H, -0.02, 'liso', JUN);
  }
  for (let i = 1; i < 6; i++) {
    const z = i * 3.08;
    pano('der', z, z + 0.04, 26.7, H, XR + 0.02, 'liso', JUN);
  }
  [27.9, 28.9].forEach(v => {
    pano('frente', XP, XR, v - 0.04, v, -0.02, 'liso', JUN);
    pano('der', 0, PZ, v - 0.04, v, XR + 0.02, 'liso', JUN);
  });
  // Concrete panel joints, rear part of the right side
  for (let j = 1; j < 24; j++) {
    const v = j * H / 24;
    pano('der', PZ, ZB, v - 0.04, v, 33.02, 'liso', JUN);
  }
  [20.9, 23.3].forEach(z => pano('der', z, z + 0.04, 0, H, 33.02, 'liso', JUN));

  // ---------- Roof ----------
  caja(XT, XP, HR, H, 0.1, 0.4, 'liso', CON);
  caja(XP, XR, HR, H, 0, 0.3, 'liso', CON);
  caja(32.65, XR, HR, H, 0.3, PZ, 'liso', CON);
  caja(32.7, 33, HR, H, PZ, ZB, 'liso', CON);
  caja(XT, 32.7, HR, H, 25.3, ZB, 'liso', CON);
  caja(XT, 14, HR, H, 0.4, 25.3, 'liso', CON);
  techo(14, 32.65, 0.4, 25.3, HR + 0.03, 'concreto', ROOF);
  techo(0.5, XT, 6.6, 25.4, HL + 0.03, 'concreto', ROOF);
  caja(XT, XR, H, H + 0.05, 0, 0.32, 'metal', MET);
  caja(32.63, XR, H, H + 0.05, 0.32, PZ, 'metal', MET);
  caja(20, 25, HR, 31, 12, 17, 'liso', 0xb8b5aa);
  caja(27, 29, HR, 30.1, 9, 11, 'metal', 0xa9abab);
  caja(27, 29, HR, 30.1, 12, 14, 'metal', 0xa9abab);
  caja(0.8, 4, HG, 28.4, 4.5, 6.5, 'liso', 0xe2e2de);
  for (let i = 0; i < 4; i++) pano('izq', 4.7, 6.3, 27 + i * 0.32, 27.12 + i * 0.32, 0.77, 'metal', 0x85888a);
  caja(6, 9, HL, 28.7, 14, 17, 'metal', 0xa9abab);

  // ---------- Company logo and signs ----------
  function cinta(cara, u0, v0, s, p, dir, color) {
    const P = (u, v) => cara === 'frente' ? [u0 + u * s, v0 + v * s, p] : [p, v0 + v * s, u0 + dir * u * s];
    const arco = [[-0.55, -1], [-0.42, -0.35], [-0.15, 0.1], [0.2, 0.28], [0.6, 0.1]];
    const w = 0.1;
    for (let f = 0; f < 3; f++) {
      const du = (f - 1) * 0.62, dv = f === 1 ? 0.5 : 0;
      for (let i = 0; i < 4; i++) {
        const a = arco[i], b = arco[i + 1];
        const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
        const nx = -dy / l * w, ny = dx / l * w;
        cuad(P(a[0] + du - nx, a[1] + dv - ny), P(b[0] + du - nx, b[1] + dv - ny),
             P(b[0] + du + nx, b[1] + dv + ny), P(a[0] + du + nx, a[1] + dv + ny), 'liso', color);
      }
    }
  }
  aviso('frente', 17.7, 21.7, 26.95, 28.35, -0.06, 'COL', {fondo: CON, tinta: AZUL});
  aviso('frente', 22, 29.4, 26.95, 28.35, -0.06, 'MÉDICA', {fondo: CON, tinta: NAVY});
  cinta('frente', 21.8, 28.6, 0.62, -0.09, 1, AZUL);
  aviso('der', 2.6, 6.5, 26.95, 28.35, XR + 0.06, 'COL', {fondo: CON, tinta: AZUL});
  aviso('der', 6.8, 14.2, 26.95, 28.35, XR + 0.06, 'MÉDICA', {fondo: CON, tinta: NAVY});
  cinta('der', 6.6, 28.6, 0.62, XR + 0.09, 1, AZUL);
  cinta('izq', 9.8, 23.8, 1.6, 0.33, -1, 0xd2d1cb);

  // ---------- Ground floor ----------
  pano('frente', XP, 27.4, 2.75, 3.2, 0.8, 'liso', 0x4a4c4f);
  ventana('frente', XP + 0.7, 27.3, 0, 2.75, 0.85, {vidrio: VOS, marco: 0x1d2024, nx: 9, ny: 1});
  pano('frente', XP, XP + 0.7, 0, 2.75, 0.8, 'liso', 0x4a4c4f);
  caja(27.4, 31.9, 0, 3.2, 0.2, 0.9, 'concreto', 0x85837f);
  for (let i = 1; i < 3; i++) pano('frente', 27.4 + i * 1.5, 27.43 + i * 1.5, 0, 3.2, 0.18, 'liso', 0x6d6b68);
  aviso('frente', 27.9, 31.5, 1.35, 2.05, 0.14, 'COL MÉDICA', {fondo: 0x85837f, tinta: 0xffffff});
  cinta('frente', 29.3, 2.42, 0.35, 0.12, 1, BLANCO);
  ventana('frente', 31.9, 32.6, 0, 3.2, 0.8, {vidrio: VOS, marco: MAR, ny: 2});
  caja(32.6, 33, 0, 3.2, 0, PZ, 'liso', CON);
  caja(27.7, 31.7, 4.9, 5.45, 0.02, 0.28, 'concreto', 0x9b968a);

  // ---------- Parking annex ----------
  caja(33, 38.1, 0, 4.85, 4, ZB, 'ladrillo', 0x98583f);
  caja(33, 37.4, 3.1, 4.85, 0.1, 4, 'liso', 0x6d716e);
  cuad([33, 3.1, 0.1], [37.4, 3.1, 0.1], [37.4, 3.1, 4], [33, 3.1, 4], 'liso', 0x77756f);
  caja(37.4, 38.1, 0, 5.7, 0.1, 4, 'ladrillo', 0x9c5b42);
  caja(37.8, 38.1, 4.85, 5.7, 4, 14, 'ladrillo', 0x9c5b42);
  techo(33, 37.8, 0.1, ZB, 4.88, 'concreto', ROOF);
  caja(33, 33.3, 0, 3.1, 0.1, 4, 'liso', 0xd9b34a);
  pano('frente', 33.3, 35.6, 0, 3.1, 3.96, 'liso', 0xd4d5d3);
  pano('frente', 34.2, 35.1, 0, 2.2, 3.93, 'liso', 0xb9bcbd);
  pano('frente', 35.6, 37.4, 0, 3.1, 3.96, 'liso', 0x35302e);
  caja(33, 38.1, 3.2, 5, -0.12, 0.1, 'metal', 0x55786f);
  aviso('frente', 33.05, 38.05, 3.8, 4.95, -0.15, 'parking', {fondo: 0x4f7d70, tinta: 0xf2f4ee});
  aviso('frente', 33.05, 38.05, 3.25, 3.8, -0.15, 'COL MÉDICA · Clínica La Colina', {fondo: 0x4b4f92, tinta: 0xffffff});
  aviso('frente', 33.3, 37.4, 2.85, 3.2, 0.05, 'ALTURA MÁXIMA  SÓTANO 1 · 2 · 3', {fondo: 0x25407c, tinta: 0xffffff});
  caja(33.1, 37.3, 4.85, 5.4, 0.4, 1.1, 'liso', 0x4d6434);

  // ---------- Rear facade (inferred) ----------
  for (let k = 0; k < 8; k++) {
    const v = 1 + k * 3.4;
    if (k < 7) ventana('fondo', 2.5, 12.5, v, v + 1.5, ZB, {vidrio: VID, marco: MAR, nx: 7, ny: 1});
    ventana('fondo', 18.5, 31.5, v, v + 1.5, ZB, {vidrio: VID, marco: MAR, nx: 9, ny: 1});
    pano('fondo', 0.2, 33, v + 2.3, v + 2.34, ZB + 0.02, 'liso', JUN);
  }
}
