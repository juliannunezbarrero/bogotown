export const medidas = { ancho: 35.8, fondo: 71.7, alto: 22.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 35.7, ZB = 32.8, ZF = 70.5, XW = 22.3, H = 21.5, HR = 20.9;
  const PIEDRA = 0xc9c3b8, JUNTA = 0xaaa49a, CAFE = 0x7d6c62, OSCURO = 0x4b3c35;
  const VID = 0x2f5a90, VIDV = 0x5f7585, MARCO = 0xe2e2de, MONT = 0x263c5a, GRIS = 0x8d8d8a, SOF = 0x9a958c;

  const sofito = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);
  const juntas = (cara, a0, a1, y0, y1, p, dx, dy) => {
    const t = 0.0125;
    for (let k = Math.ceil((y0 + 0.05) / dy); k * dy < y1 - 0.05; k++)
      pano(cara, a0, a1, k * dy - t, k * dy + t, p, 'liso', JUNTA);
    for (let k = Math.ceil((a0 + 0.05) / dx); k * dx < a1 - 0.05; k++)
      pano(cara, k * dx - t, k * dx + t, y0, y1, p, 'liso', JUNTA);
  };

  // ---------- MAIN VOLUMES ----------
  caja(0, W, 15.2, HR, 0.35, ZB, 'concreto', PIEDRA);
  caja(0, 20.5, 3.5, 15.2, 0.35, ZB, 'concreto', PIEDRA);
  caja(20.5, 27, 3.5, 15.2, 1.8, ZB, 'concreto', PIEDRA);
  caja(27, W, 2.6, 15.2, 0.35, 11, 'concreto', PIEDRA);
  caja(27, W, 0, 15.2, 11, ZB, 'concreto', PIEDRA);
  caja(0, 15, 0, 3.5, 0.8, ZB, 'concreto', PIEDRA);
  caja(15, 25.3, 0, 3.5, 2.6, ZB, 'concreto', PIEDRA);
  caja(25.3, 35.1, 0, 2.6, 0.8, 11, 'concreto', PIEDRA);
  caja(25.3, 27, 2.6, 3.5, 0.8, 11, 'concreto', PIEDRA);
  caja(25.3, 27, 0, 3.5, 11, ZB, 'concreto', PIEDRA);
  caja(19, 20.9, 0, 3.5, 0.6, 2.6, 'concreto', PIEDRA);
  // long rear wing
  caja(XW, W, 0, HR, ZB, ZF, 'concreto', PIEDRA);

  // ---------- FRONT STONE SKIN (real recesses for the windows) ----------
  caja(0, 27, 18.5, H, 0, 0.35, 'concreto', PIEDRA);
  caja(0, 27, 15.2, 16.8, 0, 0.35, 'concreto', PIEDRA);
  caja(0, 4.5, 16.8, 18.5, 0, 0.35, 'concreto', PIEDRA);
  caja(27, 28.3, 2.6, H, 0, 0.35, 'concreto', PIEDRA);
  caja(31.1, W, 2.6, H, 0, 0.35, 'concreto', PIEDRA);
  caja(28.3, 31.1, 19, H, 0, 0.35, 'concreto', PIEDRA);
  caja(28.3, 31.1, 2.6, 5.5, 0, 0.35, 'concreto', PIEDRA);
  // undersides
  sofito(4.5, 27, 0, 0.35, 18.5, SOF);
  sofito(28.3, 31.1, 0, 0.35, 19, SOF);
  sofito(0, 20.5, 0, 0.35, 15.2, SOF);
  sofito(20.5, 27, 0, 1.8, 15.2, SOF);
  sofito(0, 20.5, 0.3, 2.6, 3.5, SOF);
  sofito(20.5, 27, 1.75, 2.6, 3.5, SOF);
  sofito(27, W, 0, 11, 2.6, SOF);
  // stone panel joints
  const pj = -0.012;
  juntas('frente', 0, 27, 18.5, H, pj, 1.2, 0.6);
  juntas('frente', 0, 27, 15.2, 16.8, pj, 1.2, 0.6);
  juntas('frente', 0, 4.5, 16.8, 18.5, pj, 1.2, 0.6);
  juntas('frente', 27, 28.3, 2.6, H, pj, 1.2, 0.6);
  juntas('frente', 31.1, W, 2.6, H, pj, 1.2, 0.6);
  juntas('frente', 28.3, 31.1, 19, H, pj, 1.2, 0.6);
  juntas('frente', 28.3, 31.1, 2.6, 5.5, pj, 1.2, 0.6);
  juntas('frente', 0, 15, 0, 1.15, 0.788, 1.2, 0.6);
  juntas('frente', 0, 15, 2.05, 3.5, 0.788, 1.2, 0.6);
  juntas('frente', 19, 20.9, 0, 3.5, 0.588, 0.95, 0.6);
  juntas('frente', 25.3, 35.1, 0, 2.6, 0.788, 1.2, 0.6);

  // ---------- TOP FLOOR STRIP WINDOWS ----------
  const alta = (a0, a1, n) => {
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const x = a0 + i * w;
      ventana('frente', x, x + w, 16.8, 18.5, 0.35, {vidrio: VIDV, marco: MARCO, grosor: 0.06, saliente: 0.08, nx: 1, ny: 2});
      if (i % 2 === 0)
        ventana('frente', x + 0.06, x + 0.5, 17.6, 18.44, 0.28, {vidrio: VIDV, marco: MARCO, grosor: 0.06, saliente: 0.05});
    }
  };
  alta(4.5, 15.2, 5);
  pano('frente', 15.2, 16.6, 16.8, 18.5, 0.32, 'liso', CAFE);
  alta(16.6, 19.5, 2);
  pano('frente', 19.5, 23.2, 16.8, 18.5, 0.32, 'liso', CAFE);
  alta(23.2, 27, 2);

  // ---------- RIGHT TOWER WINDOW COLUMN ----------
  pano('frente', 28.3, 31.1, 5.5, 19, 0.33, 'liso', CAFE);
  for (let i = 0; i < 4; i++) {
    const y = 5.6 + i * 3.6;
    ventana('frente', 28.35, 31.05, y, y + 2.35, 0.32, {vidrio: VIDV, marco: MARCO, grosor: 0.08, saliente: 0.08, nx: 2, ny: 1});
    caja(28.35, 31.05, y + 0.75, y + 0.82, 0.22, 0.32, 'metal', MARCO);
    pano('frente', 28.3, 31.1, y + 2.95, y + 2.98, 0.315, 'liso', 0x65564e);
  }

  // ---------- CURTAIN WALL ----------
  const filas = [4.9, 7.1, 8.5, 10.7, 12.1, 14.3];
  pano('frente', 0, 20.5, 3.5, 15.2, 0.3, 'vidrio', VID);
  for (let i = 0; i <= 16; i++) {
    const x = Math.min(20.44, i * 20.5 / 16);
    caja(x, x + 0.04, 3.5, 15.2, 0.27, 0.35, 'metal', MONT);
  }
  for (const y of filas) caja(0, 20.5, y, y + 0.04, 0.27, 0.35, 'metal', MONT);
  caja(0, 20.5, 3.5, 3.6, 0.25, 0.35, 'metal', MONT);
  pano('frente', 20.5, 27, 3.5, 15.2, 1.75, 'vidrio', VID);
  for (let i = 1; i <= 5; i++) {
    const x = 20.5 + i * 6.5 / 5 - 0.04;
    caja(x, x + 0.04, 3.5, 15.2, 1.72, 1.8, 'metal', MONT);
  }
  for (const y of filas) caja(20.5, 27, y, y + 0.04, 1.72, 1.8, 'metal', MONT);
  caja(20.5, 27, 3.5, 3.6, 1.7, 1.8, 'metal', MONT);
  // stone reveal of the tower beside the recessed glazing
  juntas('izq', 0, 1.75, 3.5, 15.2, 26.988, 1.2, 0.6);
  // open vents in the glazing
  inclinado(16.7, 17.9, 13.9, 0.0, 14.25, 0.3, 'metal', 0x39444f);
  inclinado(15.6, 16.8, 10.75, 0.0, 11.05, 0.3, 'metal', 0xb9c4cc);
  // vertical steel joint
  caja(20.45, 20.75, 3.5, 15.2, 0.15, 1.8, 'metal', 0x59616a);
  caja(20.45, 20.75, 14.7, 21.6, -0.14, 0.02, 'metal', GRIS);

  // ---------- PROJECTING LOUVRE BOX ----------
  const LX = 15, L0 = 8.4, L1 = 14.8, ZL = -0.6;
  caja(0, LX, L1 - 0.28, L1, ZL, 0.35, 'metal', 0xb0aea9);
  caja(0, LX, L0, L0 + 0.28, ZL, 0.35, 'metal', 0xb0aea9);
  caja(LX - 0.32, LX, L0 + 0.28, L1 - 0.28, ZL, 0.35, 'metal', 0xb0aea9);
  caja(0, 0.12, L0 + 0.28, L1 - 0.28, ZL, 0.35, 'metal', 0xb0aea9);
  sofito(0, LX, ZL, 0.35, L0, 0x8a8883);
  pano('frente', 0.12, LX - 0.32, L0 + 0.28, L1 - 0.28, -0.2, 'liso', 0x4a4a4b);
  const nl = 32, paso = (L1 - L0 - 0.56) / nl;
  for (let i = 0; i < nl; i++) {
    const y = L0 + 0.28 + i * paso;
    caja(0.12, 8.2, y + 0.04, y + 0.13, -0.48, -0.2, 'metal', 0xbdbcb8);
    caja(8.2, LX - 0.32, y + 0.04, y + 0.13, -0.44, -0.2, 'metal', 0xb3b2ae);
  }
  for (const x of [4.1, 8.18, 11.5]) caja(x, x + 0.05, L0 + 0.28, L1 - 0.28, -0.4, -0.2, 'metal', 0x77777a);

  // ---------- GROUND FLOOR ----------
  ventana('frente', 3.7, 7.3, 1.15, 2.05, 0.8, {vidrio: 0xaab4b8, marco: MARCO, nx: 2, ny: 1});
  pano('frente', 7.3, 7.65, 1.15, 2.05, 0.78, 'liso', 0x2b2d30);
  ventana('frente', 7.65, 11.3, 1.15, 2.05, 0.8, {vidrio: 0xaab4b8, marco: MARCO, nx: 2, ny: 1});
  aviso('frente', 12.2, 14.7, 2.45, 2.85, 0.77, 'AC 127 No. 20-56', {fondo: PIEDRA, tinta: 0x77736c});
  // main entrance
  ventana('frente', 15.05, 15.9, 0, 3.45, 2.6, {vidrio: 0x4c5a62, marco: MARCO, nx: 1, ny: 3});
  ventana('frente', 15.9, 17.4, 0, 3.45, 2.6, {vidrio: 0x1d2328, marco: 0x9aa0a4, nx: 2, ny: 1});
  ventana('frente', 17.4, 18.98, 0, 3.45, 2.6, {vidrio: 0x3a464e, marco: MARCO, grosor: 0.09, nx: 2, ny: 4});
  // second glazed front
  ventana('frente', 20.92, 21.8, 0, 3.45, 2.6, {vidrio: 0x3a464e, marco: MARCO, grosor: 0.09, nx: 1, ny: 4});
  ventana('frente', 21.8, 25.28, 0, 3.45, 2.6, {vidrio: 0x3a464e, marco: MARCO, grosor: 0.09, nx: 1, ny: 4});
  pano('frente', 21.9, 25.18, 0.95, 1.65, 2.53, 'liso', 0xaeb4b5);
  pano('frente', 17.5, 18.88, 0.95, 1.65, 2.53, 'liso', 0xaeb4b5);

  // ---------- SIGN AND LOGOS ----------
  const petalo = (cx, cy, ang, l, w, z, c) => {
    const u = [Math.cos(ang), Math.sin(ang)], v = [-u[1], u[0]];
    const q = (s, t) => [cx + u[0] * s * l + v[0] * t * w, cy + u[1] * s * l + v[1] * t * w, z];
    cuad(q(0, 0), q(0.35, 0.4), q(0.35, -0.4), q(0, 0), 'liso', c);
    cuad(q(0.35, -0.4), q(0.35, 0.4), q(0.8, 0.45), q(0.8, -0.45), 'liso', c);
    cuad(q(0.8, -0.45), q(0.8, 0.45), q(1, 0.18), q(1, -0.18), 'liso', c);
  };
  const logo = (cx, cy, s, z) => {
    petalo(cx, cy, 2.55, 1.05 * s, 0.7 * s, z, 0x7f9aa0);
    petalo(cx, cy, 1.35, 1.35 * s, 0.75 * s, z - 0.01, 0x2f6675);
    petalo(cx, cy, 0.15, 1.1 * s, 0.7 * s, z - 0.02, 0x7fae5a);
    petalo(cx, cy, -1.0, 0.85 * s, 0.6 * s, z - 0.03, 0x4f9a4c);
  };
  logo(33.3, 19.7, 1.0, -0.04);
  logo(28.0, 4.1, 0.55, -0.04);
  aviso('frente', 28.8, 34.3, 3.95, 4.7, -0.03, 'Clínica Reina Sofía', {fondo: PIEDRA, tinta: 0x3f4f8a});
  aviso('frente', 30.6, 34.3, 3.4, 3.85, -0.03, 'Pediátrica y Mujer', {fondo: PIEDRA, tinta: 0x4d5a88});

  // ---------- RIGHT SIDE ----------
  const PD = W + 0.012;
  juntas('der', 0, 2.2, 2.6, H, PD, 1.1, 0.6);
  juntas('der', 6.2, 11, 2.6, H, PD, 1.2, 0.6);
  juntas('der', 11, ZF, 16.2, HR, PD, 2.4, 0.6);
  // tall ribbed metal strip
  pano('der', 2.2, 6.2, 3, 20.7, W + 0.015, 'metal', 0x5f5b54);
  for (let y = 3.05; y < 20.6; y += 0.4)
    caja(W, W + 0.07, y, y + 0.16, 2.2, 6.2, 'metal', 0x7b766d);
  // small windows on the stone section
  for (let i = 0; i < 4; i++) {
    const y = 6.6 + i * 3.6;
    ventana('der', 7.2, 8.0, y, y + 1.2, W, {vidrio: VIDV, marco: 0x3e4144, saliente: 0.05});
    ventana('der', 8.7, 9.5, y, y + 1.2, W, {vidrio: VIDV, marco: 0x3e4144, saliente: 0.05});
  }
  // brown cladding
  pano('der', 11, ZF, 0, 16.2, W + 0.01, 'liso', OSCURO);
  for (const y of [3.5, 5.4, 7.9, 9.0, 11.5, 12.6, 15.1])
    pano('der', 11, ZF, y, y + 0.05, W + 0.02, 'liso', 0x33291f);
  for (let i = 0; i < 13; i++) {
    const z = 11.8 + i * 4.5;
    for (let f = 0; f < 3; f++) {
      const y = 5.6 + f * 3.6;
      ventana('der', z, z + 2.1, y, y + 2.1, W + 0.02, {vidrio: VIDV, marco: MARCO, saliente: 0.05, nx: 2, ny: 1});
      ventana('der', z + 2.8, z + 3.6, y, y + 2.1, W + 0.02, {vidrio: VIDV, marco: MARCO, saliente: 0.05});
    }
    ventana('der', z, z + 2.4, 17, 18.5, W, {vidrio: VIDV, marco: MARCO, saliente: 0.06, nx: 2, ny: 1});
    pano('der', z - 0.45, z - 0.4, 0, 16.2, W + 0.022, 'liso', 0x33291f);
    if (i % 3 === 1) pano('der', z, z + 3, 0, 2.8, W + 0.025, 'metal', 0x77736d);
    else ventana('der', z, z + 2.6, 1.5, 2.7, W + 0.02, {vidrio: 0x47535a, marco: 0x55504a, saliente: 0.05, nx: 3, ny: 1});
  }
  ventana('der', 4, 7.5, 1.1, 2.1, 35.1, {vidrio: 0x3b444a, marco: 0x55504a, nx: 4, ny: 1});

  // ---------- LEFT SIDE ----------
  juntas('izq', 0.8, ZB, 0, HR, -0.012, 2.4, 1.2);
  for (let i = 0; i < 6; i++) {
    const z = 5 + i * 4.6;
    for (let f = 0; f < 4; f++) {
      const y = 5.7 + f * 3.6;
      ventana('izq', z, z + 2.0, y, y + 1.9, -0.015, {vidrio: VIDV, marco: MARCO, nx: 2, ny: 1});
    }
  }
  // courtyard face of the rear wing
  for (let i = 0; i < 8; i++) {
    const z = 34.4 + i * 4.5;
    for (let f = 0; f < 5; f++) {
      const y = f === 0 ? 1.1 : 2.1 + f * 3.6;
      ventana('izq', z, z + 2.2, y, y + 1.9, XW, {vidrio: VIDV, marco: MARCO, nx: 2, ny: 1});
    }
  }

  // ---------- BACK ----------
  for (let f = 0; f < 5; f++) {
    const y = f === 0 ? 1.1 : 2.1 + f * 3.6;
    for (let i = 0; i < 5; i++)
      ventana('fondo', 1.6 + i * 4.1, 3.8 + i * 4.1, y, y + 1.9, ZB, {vidrio: VIDV, marco: MARCO, nx: 2, ny: 1});
    for (let i = 0; i < 3; i++)
      ventana('fondo', 23.6 + i * 4.2, 26 + i * 4.2, y, y + 1.9, ZF, {vidrio: VIDV, marco: MARCO, nx: 2, ny: 1});
  }

  // ---------- ROOF ----------
  techo(0.3, W - 0.3, 0.35, ZB, HR + 0.02, 'concreto', 0x8f8d88);
  techo(XW + 0.3, W - 0.3, ZB, ZF - 0.3, HR + 0.02, 'concreto', 0x8f8d88);
  caja(0, 0.3, HR, H, 0.35, ZB, 'concreto', PIEDRA);
  caja(W - 0.3, W, HR, H, 0.35, ZF, 'concreto', PIEDRA);
  caja(0.3, XW + 0.3, HR, H, ZB - 0.3, ZB, 'concreto', PIEDRA);
  caja(XW, XW + 0.3, HR, H, ZB, ZF, 'concreto', PIEDRA);
  caja(XW + 0.3, W - 0.3, HR, H, ZF - 0.3, ZF, 'concreto', PIEDRA);
  // glass balustrade along the parapet
  baranda('frente', 0.1, W - 0.1, H, 0.15, {alto: 0.6, color: 0xb8c2c6, vidrio: 0xa9c3cc});
  baranda('izq', 0.2, ZB - 0.2, H, 0.15, {alto: 0.6, color: 0xb8c2c6, vidrio: 0xa9c3cc});
  baranda('der', 0.2, ZF - 0.2, H, W - 0.15, {alto: 0.6, color: 0xb8c2c6, vidrio: 0xa9c3cc});
  // set-back plant rooms and equipment
  caja(8.5, 20, HR, 22.8, 5, 13, 'liso', 0x8b9496);
  caja(8.3, 20.2, 22.7, 22.9, 4.8, 13.2, 'metal', 0x6d767a);
  caja(25, 31, HR, 22.8, 24, 31, 'concreto', 0xb5afa5);
  for (let i = 0; i < 4; i++)
    caja(26, 29, HR, 22.2, 38 + i * 7, 41 + i * 7, 'metal', 0xa5a8a8);
}
