export const medidas = { ancho: 32.8, fondo: 16.1, alto: 8.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8b8a86, GRIS_OSC = 0x6f6e6b, JUNTA = 0x35353a, NEGRO = 0x1f1d22, BASE = 0x222325;
  const BLANCO = 0xe4e4e0, VID = 0x35454a, VERDE = 0x8fa8a0, ALU = 0xb4b8b8, AMAR = 0xe09a25;
  const ROOF = 0x77756f;
  const W = 2.3;      // main wall plane
  const F = 1.35;     // front of the projecting portal and glass box
  const B = 15.9;     // back wall
  const XG = 12.9, XR = 28.4, XE = 32.4;

  // ---------- LEFT VOLUME (glazed showroom) ----------
  caja(1.6, XG, 0, 3.75, 3.0, B, 'liso', GRIS);
  caja(1.6, XG, 3.75, 8.0, W, B, 'liso', GRIS);
  // parapet
  caja(1.6, XG, 8.0, 8.4, W, W + 0.2, 'metal', ALU);
  caja(1.6, XG, 8.0, 8.4, B - 0.2, B, 'liso', GRIS);
  caja(1.6, 1.8, 8.0, 8.4, W + 0.2, B - 0.2, 'liso', GRIS);
  techo(1.8, XG, W + 0.2, B - 0.2, 8.02, 'concreto', ROOF);

  // upper floor: clear glass strip below, frosted green strip above
  pano('frente', 1.65, XG, 5.5, 7.12, W - 0.02, 'vidrio', VID);
  pano('frente', 1.65, XG, 7.2, 8.28, W - 0.03, 'liso', VERDE);
  caja(1.55, XG, 7.1, 7.2, W - 0.1, W, 'metal', ALU);
  caja(1.55, XG, 8.26, 8.4, W - 0.12, W, 'metal', ALU);
  for (let i = 0; i <= 5; i++) {
    const x = 1.62 + i * 2.24;
    caja(x, x + 0.03, 7.2, 8.26, W - 0.05, W, 'metal', 0x6f837d);
    caja(x, x + 0.03, 5.5, 7.1, W - 0.04, W, 'metal', 0x56676a);
  }
  // glass turns the left corner
  pano('izq', W, 6.2, 5.5, 7.12, 1.58, 'vidrio', VID);
  pano('izq', W, 6.2, 7.2, 8.28, 1.57, 'liso', VERDE);
  caja(1.5, 1.6, 7.1, 7.2, W - 0.1, 6.2, 'metal', ALU);
  caja(1.5, 1.6, 8.26, 8.4, W - 0.12, 6.2, 'metal', ALU);
  caja(1.5, 1.6, 5.4, 8.4, 6.2, 6.3, 'metal', ALU);

  // ---------- PORTAL ----------
  // left pier, with splayed inner face
  caja(0.35, 1.2, 0, 3.75, F, 3.4, 'liso', GRIS);
  caja(1.2, 1.7, 0, 3.75, 2.9, 3.4, 'liso', GRIS);
  cuad([1.2, 0, F], [1.7, 0, 2.95], [1.7, 3.75, 2.95], [1.2, 3.75, F], 'liso', GRIS_OSC);
  // right pier, with splayed inner face
  caja(12.0, 12.7, 0, 3.75, F, 3.0, 'liso', 0x4b4a4b);
  cuad([12.0, 0, F], [11.3, 0, 2.97], [11.3, 3.75, 2.97], [12.0, 3.75, F], 'liso', GRIS);
  for (let j = 1; j < 4; j++) {
    const y = j * 0.94;
    pano('frente', 0.35, 1.2, y, y + 0.03, F - 0.01, 'liso', JUNTA);
    pano('izq', F, 3.4, y, y + 0.03, 0.34, 'liso', JUNTA);
    pano('frente', 12.0, 12.7, y, y + 0.03, F - 0.01, 'liso', JUNTA);
    pano('der', F, W, y, y + 0.03, 12.71, 'liso', JUNTA);
  }
  // dark sign fascia
  caja(0.33, 12.72, 3.75, 5.45, F - 0.03, W + 0.05, 'metal', NEGRO);
  caja(0.33, 1.6, 3.75, 5.45, W + 0.05, 3.4, 'metal', NEGRO);
  const S = F - 0.05;
  // light perforated texture hints
  for (let j = 1; j < 6; j++) {
    const y = 3.75 + j * 0.283;
    pano('frente', 0.35, 12.7, y, y + 0.012, F - 0.04, 'liso', 0x2b282e);
  }
  // Renault diamond: two concentric rhombic rings
  const cx = 1.5, cy = 4.6;
  const anillo = (a, b, z) => {
    const w = 0.42, h = 0.58;
    const d = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    for (let i = 0; i < 4; i++) {
      const p = d[i], q = d[(i + 1) % 4];
      cuad([cx + p[0] * w * a, cy + p[1] * h * a, z], [cx + q[0] * w * a, cy + q[1] * h * a, z],
           [cx + q[0] * w * b, cy + q[1] * h * b, z], [cx + p[0] * w * b, cy + p[1] * h * b, z], 'liso', 0xf2f2f2);
    }
  };
  anillo(1, 0.77, S);
  anillo(0.6, 0.38, S);
  aviso('frente', 2.15, 5.95, 4.25, 4.95, S, 'RENAULT', { fondo: NEGRO, tinta: 0xf4f4f4 });
  pano('frente', 9.78, 9.82, 4.35, 4.87, S, 'liso', 0xf0f0f0);
  aviso('frente', 9.92, 11.65, 4.4, 4.82, S, 'Casa Toro', { fondo: NEGRO, tinta: 0xf4f4f4 });

  // ---------- RECESSED SHOPFRONT ----------
  caja(1.7, 8.6, 0, 0.4, 2.85, 3.0, 'liso', BASE);
  caja(1.7, 8.6, 0.4, 0.9, 2.75, 3.0, 'liso', BLANCO);
  rejilla(1.7, 8.6, 0.9, 3.65, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.98, { vidrio: 0x2c383c, marco: 0x8d9294, grosor: 0.04, saliente: 0.05 });
  }, { margenX: 0, margenY: 0 });
  aviso('frente', 5.6, 7.5, 1.4, 1.75, 2.91, 'E-TECH', { fondo: 0x2c383c, tinta: 0xf4f4f4 });
  aviso('frente', 5.6, 7.5, 1.02, 1.37, 2.91, 'HYBRID', { fondo: 0x2c383c, tinta: 0xf4f4f4 });
  // entrance
  ventana('frente', 8.65, 11.3, 0.6, 3.65, 2.98, { vidrio: 0x263136, marco: 0x5a5e60, grosor: 0.06, saliente: 0.05, nx: 2 });
  caja(10.15, 10.65, 0.6, 3.7, 2.72, 3.0, 'liso', AMAR);
  caja(9.75, 9.8, 1.4, 2.4, 2.85, 2.99, 'metal', ALU);
  // dark entrance steps
  caja(8.5, 11.95, 0, 0.2, 1.5, 3.0, 'liso', 0x2b2c2e);
  caja(8.5, 11.8, 0.2, 0.4, 1.9, 3.0, 'liso', 0x333436);
  caja(8.6, 11.6, 0.4, 0.6, 2.3, 3.0, 'liso', 0x3b3c3e);

  // ---------- GREY PANELLED VOLUME ----------
  caja(XG, XR, 0, 8.3, W, B, 'liso', GRIS);
  caja(XG, XR, 8.3, 8.8, W, W + 0.25, 'liso', GRIS);
  caja(XG, XR, 8.3, 8.8, B - 0.25, B, 'liso', GRIS);
  caja(XG, XG + 0.25, 8.3, 8.8, W + 0.25, B - 0.25, 'liso', GRIS);
  caja(XR - 0.25, XR, 8.3, 8.8, W + 0.25, B - 0.25, 'liso', GRIS);
  techo(XG + 0.25, XR - 0.25, W + 0.25, B - 0.25, 8.32, 'concreto', ROOF);
  pano('frente', XG, XR, 0, 0.7, W - 0.015, 'liso', BASE);
  // panel joints
  const filas = 10, hf = (8.8 - 0.7) / filas;
  for (let j = 0; j < filas; j++) {
    const y = 0.7 + j * hf;
    pano('frente', XG, XR, y, y + 0.03, W - 0.02, 'liso', JUNTA);
    if (y > 5.8) pano('der', W, B, y, y + 0.03, XR + 0.015, 'liso', JUNTA);
    pano('fondo', 1.6, XR, y, y + 0.025, B + 0.015, 'liso', GRIS_OSC);
  }
  for (const x of [14.3, 17.8, 21.35, 24.95]) {
    pano('frente', x, x + 0.03, 0.7, 8.8, W - 0.02, 'liso', JUNTA);
  }
  for (const z of [5.7, 9.1, 12.5]) {
    pano('der', z, z + 0.03, 5.8, 8.8, XR + 0.015, 'liso', JUNTA);
  }

  // projecting glass display box
  const bx0 = 14.3, bx1 = 21.2;
  caja(bx0, bx1, 4.3, 4.78, F, W, 'liso', 0x25262b);
  caja(bx0 - 0.03, bx1 + 0.03, 4.24, 4.32, F - 0.03, W, 'metal', ALU);
  caja(bx0 + 0.03, bx1 - 0.03, 4.78, 7.85, F + 0.03, W, 'vidrio', 0x40565a);
  caja(bx0 - 0.03, bx1 + 0.03, 7.85, 7.98, F - 0.03, W, 'metal', ALU);
  // slim edges, glass joints and transom
  for (const x of [bx0, bx1 - 0.05]) {
    caja(x, x + 0.05, 4.78, 7.85, F, F + 0.05, 'metal', 0x9fb0ae);
    caja(x, x + 0.05, 4.78, 7.85, W - 0.06, W, 'metal', ALU);
  }
  for (let i = 1; i < 4; i++) {
    const x = bx0 + i * (bx1 - bx0) / 4;
    caja(x - 0.01, x + 0.01, 4.78, 7.85, F + 0.01, F + 0.04, 'metal', 0x71878a);
  }
  caja(bx0, bx1, 7.42, 7.47, F, F + 0.05, 'metal', 0xa9b8b5);
  aviso('frente', bx0 + 0.15, bx1 - 0.5, 4.38, 4.73, F - 0.015, 'EN CASA TORO RENAULT CONOCE TU VEHÍCULO 100% ELÉCTRICO', { fondo: 0x25262b, tinta: 0xf0e8b0 });
  // little diamond at the right end of the strip
  cuad([bx1 - 0.25, 4.7, F - 0.02], [bx1 - 0.15, 4.55, F - 0.02], [bx1 - 0.25, 4.4, F - 0.02], [bx1 - 0.35, 4.55, F - 0.02], 'liso', 0xb9bce0);

  // parking lettering on the grey wall
  const cp = 22.25, cpy = 2.4;
  for (let i = 0; i < 16; i++) {
    const a = i * Math.PI / 8, b = (i + 1) * Math.PI / 8;
    cuad([cp + 0.21 * Math.cos(a), cpy + 0.21 * Math.sin(a), W - 0.03], [cp + 0.21 * Math.cos(b), cpy + 0.21 * Math.sin(b), W - 0.03],
         [cp + 0.18 * Math.cos(b), cpy + 0.18 * Math.sin(b), W - 0.03], [cp + 0.18 * Math.cos(a), cpy + 0.18 * Math.sin(a), W - 0.03], 'liso', NEGRO);
  }
  aviso('frente', cp - 0.1, cp + 0.1, cpy - 0.12, cpy + 0.12, W - 0.025, 'P', { fondo: GRIS, tinta: NEGRO });
  pano('frente', 22.58, 22.61, 2.12, 2.7, W - 0.03, 'liso', NEGRO);
  aviso('frente', 22.7, 24.7, 2.4, 2.68, W - 0.025, 'PARQUEADERO', { fondo: GRIS, tinta: NEGRO });
  aviso('frente', 22.75, 24.6, 2.16, 2.32, W - 0.025, 'EXCLUSIVO PARA CLIENTES', { fondo: GRIS, tinta: NEGRO });

  // ---------- PARKING ENTRANCE (lower right volume) ----------
  caja(XR, XE, 0, 5.3, 2.95, B, 'liso', 0xd2d2cd);
  caja(XR, XE - 0.5, 3.6, 5.65, 2.5, 2.95, 'liso', BLANCO);
  caja(XE - 0.5, XE, 0, 4.7, 2.4, 2.95, 'liso', BLANCO);
  caja(XE - 0.5, XE, 4.7, 4.8, 2.35, 2.95, 'concreto', 0xb5b4ae);
  caja(XE - 0.2, XE, 5.3, 5.6, 2.95, B, 'liso', 0xd2d2cd);
  caja(XR, XE - 0.2, 5.3, 5.6, B - 0.2, B, 'liso', 0xd2d2cd);
  techo(XR, XE - 0.2, 2.95, B - 0.2, 5.32, 'concreto', ROOF);
  // upper sign
  caja(XR, XE - 0.45, 4.7, 5.6, 2.42, 2.5, 'metal', NEGRO);
  pano('frente', 30.02, 30.05, 4.82, 5.48, 2.4, 'liso', 0xf0f0f0);
  aviso('frente', 30.15, 31.8, 5.15, 5.45, 2.4, 'Parqueadero', { fondo: NEGRO, tinta: 0xf4f4f4 });
  aviso('frente', 30.15, 31.25, 4.84, 5.12, 2.4, 'clientes', { fondo: NEGRO, tinta: 0xf4f4f4 });
  // sign over the shutter
  caja(XR, XE - 0.5, 2.7, 3.65, 2.44, 2.95, 'metal', NEGRO);
  pano('frente', 30.02, 30.05, 2.85, 3.5, 2.42, 'liso', 0xf0f0f0);
  aviso('frente', 30.15, 31.8, 3.18, 3.5, 2.42, 'Parqueadero', { fondo: NEGRO, tinta: 0xf4f4f4 });
  aviso('frente', 30.15, 31.35, 2.84, 3.15, 2.42, 'Clientes', { fondo: NEGRO, tinta: 0xf4f4f4 });
  // roller shutter
  pano('frente', XR, XE - 0.5, 0, 2.7, 2.93, 'metal', 0x29282e);
  for (let j = 0; j < 15; j++) {
    const y = 0.08 + j * 0.175;
    caja(XR, XE - 0.5, y, y + 0.05, 2.89, 2.95, 'metal', 0x3b3a41);
  }

  // ---------- LEFT SIDE ----------
  for (let j = 1; j < 9; j++) {
    const y = j * 0.94;
    pano('izq', y > 5.4 ? 6.3 : 3.4, B, y, y + 0.025, 1.585, 'liso', GRIS_OSC);
  }
  for (const z of [7.0, 10.0, 13.0]) {
    ventana('izq', z, z + 2.0, 5.8, 7.2, 1.57, { vidrio: VID, marco: 0x55595b, nx: 2 });
  }
  ventana('izq', 4.2, 8.0, 0.9, 3.4, 1.57, { vidrio: 0x2c383c, marco: 0x8d9294, nx: 3 });

  // ---------- BACK ----------
  rejilla(2.2, 27.8, 5.6, 7.1, 7, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B + 0.02, { vidrio: VID, marco: 0x55595b, nx: 2 });
  }, { margenX: 0.7, margenY: 0 });
  pano('fondo', 14.2, 15.4, 0, 2.3, B + 0.03, 'metal', 0x4a4d50);
  pano('fondo', 22.0, 25.0, 0, 2.8, B + 0.03, 'metal', 0x5a5d60);

  // ---------- ROOF EQUIPMENT (hidden behind the parapet) ----------
  caja(4.0, 5.4, 8.0, 8.38, 9.0, 10.2, 'metal', 0xa7aaa9);
  caja(6.2, 7.6, 8.0, 8.38, 9.0, 10.2, 'metal', 0xa7aaa9);
  caja(17.0, 19.0, 8.3, 8.75, 10.0, 11.6, 'metal', 0xa7aaa9);
  caja(22.0, 23.4, 8.3, 8.7, 10.0, 11.4, 'metal', 0x9b9e9d);
}
