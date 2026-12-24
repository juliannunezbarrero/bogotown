export const medidas = { ancho: 29, fondo: 14, alto: 14.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8f959b, CLARO = 0xa6abaf, OSC = 0x30343c, MARCO = 0x24272d;
  const BAJO = 0x646867, SOFITO = 0x9a9d9d, TECHO = 0x6d6d6a;
  const FW = 1.1;          // wall plane of wings and recessed central windows
  const XR = 28.75;        // right wall of the upper floors
  const XG = 27.5;         // right wall of the recessed ground floor
  const ZB = 10.3, ZF = 13.85;
  const C0 = 7.3, C1 = 21.6; // projecting central body
  const H = 2.87;
  const nivel = [3.1, 5.97, 8.84];
  const bajo = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // ---------- upper volume ----------
  caja(0, XR, 3.05, 11.9, FW, ZB, 'concreto', GRIS);
  caja(8.5, 27.4, 0, 11.9, ZB, ZF, 'concreto', GRIS);
  techo(0.1, XR - 0.1, FW + 0.1, ZB, 11.92, 'concreto', TECHO);
  techo(8.6, 27.3, ZB, ZF - 0.1, 11.92, 'concreto', TECHO);
  bajo(XG, XR, FW, ZB, 3.04, SOFITO);

  // ---------- ground floor volume ----------
  caja(0, 14, 0, 3.05, 4, ZB, 'concreto', BAJO);
  caja(14, XG, 0, 3.05, 1.4, ZB, 'concreto', BAJO);
  // piers and party walls between shops
  for (const [a, b] of [[0, 0.35], [4.0, 4.3], [7.6, 7.9], [11.0, 11.2], [13.85, 14.0]])
    caja(a, b, 0, 3.05, FW, 4, 'concreto', 0x7a7e80);
  // shop lintels, ceilings and floors
  const locales = [[0.35, 4.0, 0xc9ccc9], [4.3, 7.6, 0xb5ada0], [7.9, 11.0, 0xd5d8d6], [11.2, 13.85, 0x4b4038]];
  for (const [a, b, col] of locales) {
    caja(a, b, 2.38, 3.05, FW + 0.02, FW + 0.25, 'liso', 0x3a3d40);
    bajo(a, b, FW + 0.2, 4, 2.6, 0xb8b8b2);
    techo(a, b, FW, 4, 0.04, 'liso', 0x8d8a84);
    pano('frente', a, b, 0, 2.7, 3.97, 'liso', col);
  }

  // Shop 1: drugstore
  rejilla(0.8, 2.7, 0.4, 2.2, 6, 5, (a0, a1, y0, y1, i, j) => {
    const cs = [0xd9b23a, 0x3b7fc4, 0xe8e8e4, 0xc2403a, 0x4e9a58];
    pano('frente', a0, a1, y0, y1, 3.93, 'liso', cs[(i * 2 + j * 3) % 5]);
  }, { margenX: 0.03, margenY: 0.06 });
  caja(0.85, 2.2, 0, 1.0, 2.2, 2.8, 'liso', 0xd8dcdc);
  pano('frente', 0.9, 2.15, 0.35, 0.95, 2.18, 'vidrio', 0x9fb4b8);
  caja(3.05, 3.75, 0, 2.0, 1.7, 2.4, 'liso', 0xb8281f);
  pano('frente', 3.12, 3.68, 0.5, 1.75, 1.68, 'liso', 0xe0672a);
  caja(2.95, 3.85, 0, 0.85, 1.2, 1.65, 'liso', 0xe9e6e2);
  aviso('frente', 3.05, 3.75, 0.25, 0.7, 1.18, 'Crem Helado', { fondo: 0xc92a2f, tinta: 0xffffff });
  // vertical BALOTO sign
  caja(0.3, 0.76, 0.25, 2.38, 0.98, FW + 0.05, 'liso', 0x1f4fa8);
  const letras = 'BALOTO';
  for (let i = 0; i < 6; i++)
    aviso('frente', 0.33, 0.73, 2.0 - i * 0.33, 2.32 - i * 0.33, 0.96, letras[i], { fondo: 0x1f4fa8, tinta: 0xf4d23c });

  // Shop 2: bakery with brick counter
  caja(5.95, 7.55, 0, 1.12, 1.3, 1.6, 'ladrillo', 0xa8674a);
  caja(5.95, 6.25, 0, 1.12, 1.6, 3.4, 'ladrillo', 0xa8674a);
  caja(5.88, 7.58, 1.12, 1.2, 1.25, 1.7, 'liso', 0xcdbb9c);
  pano('frente', 4.5, 5.8, 1.1, 2.2, 3.93, 'liso', 0x6d5b48);
  pano('frente', 6.3, 7.4, 1.3, 2.2, 3.93, 'liso', 0xe3dccb);
  for (const x of [4.6, 5.25]) {
    caja(x + 0.2, x + 0.26, 0, 0.72, 2.2, 2.26, 'metal', 0x6f7376);
    caja(x, x + 0.48, 0.7, 0.75, 2.0, 2.46, 'metal', 0xb0b4b6);
  }

  // Shop 3: courier
  pano('frente', 8.0, 9.4, 0.2, 2.3, 3.93, 'liso', 0x1f5a3a);
  aviso('frente', 8.3, 9.1, 1.2, 2.0, 3.9, 'S', { fondo: 0x1f5a3a, tinta: 0xe8efe9 });
  caja(8.1, 9.3, 0, 1.05, 3.0, 3.5, 'liso', 0x2d6b47);

  // Shop 4: aquarium / stationery
  rejilla(11.3, 13.75, 0.3, 2.3, 7, 5, (a0, a1, y0, y1, i, j) => {
    const cs = [0xb8452f, 0x2f6fa3, 0xd8a83a, 0x7d4a8a, 0x4d8a4c, 0xd9d5cc];
    pano('frente', a0, a1, y0, y1, 3.93, 'liso', cs[(i * 5 + j * 2) % 6]);
  }, { margenX: 0.04, margenY: 0.05 });
  for (const [a, b, h] of [[11.35, 12.25, 1.2], [12.3, 12.75, 1.1]]) {
    caja(a, b, 0, h, 1.2, 1.6, 'liso', 0xe6e8e6);
    rejilla(a + 0.03, b - 0.03, 0.08, h - 0.05, 2, 3, (a0, a1, y0, y1) =>
      pano('frente', a0, a1, y0, y1, 1.18, 'vidrio', 0x7f8f92), { margenX: 0.03, margenY: 0.03 });
  }
  caja(13.1, 13.75, 0, 1.0, 1.8, 2.4, 'liso', 0xb3332c);

  // Shop signs
  const zs = FW - 0.02;
  caja(0.35, 4.0, 2.4, 3.04, FW, FW + 0.1, 'liso', 0x1d56b0);
  aviso('frente', 0.35, 2.9, 2.4, 3.04, zs, 'Droguería Monaco .R', { fondo: 0x1d56b0, tinta: 0xffffff });
  aviso('frente', 2.9, 4.0, 2.4, 3.04, zs, 'droxi', { fondo: 0xe4e9ee, tinta: 0x1d56b0 });
  caja(4.3, 7.6, 2.4, 3.04, FW, FW + 0.1, 'liso', 0x1f6b38);
  pano('frente', 4.3, 7.6, 2.4, 3.04, zs, 'liso', 0x1f6b38);
  aviso('frente', 4.95, 7.55, 2.7, 3.02, zs - 0.02, 'Panaderia Arabe LA 85', { fondo: 0x1f6b38, tinta: 0xffffff });
  aviso('frente', 5.1, 7.4, 2.43, 2.69, zs - 0.02, 'Especialidad pan y comida ARABE', { fondo: 0x1f6b38, tinta: 0xf0d850 });
  // cedar logo
  pano('frente', 4.38, 4.88, 2.47, 2.97, zs - 0.02, 'liso', 0xf0f0ea);
  for (let k = 0; k < 3; k++) {
    const w = 0.2 - k * 0.05, y = 2.6 + k * 0.1, z = zs - 0.04;
    cuad([4.63 - w, y, z], [4.63 + w, y, z], [4.65, y + 0.13, z], [4.61, y + 0.13, z], 'liso', 0x1f6b38);
  }
  pano('frente', 4.6, 4.66, 2.5, 2.62, zs - 0.04, 'liso', 0x7a3a26);
  caja(7.9, 11.0, 2.4, 3.04, FW, FW + 0.1, 'liso', 0x24583a);
  aviso('frente', 7.9, 11.0, 2.4, 3.04, zs, 'S SERVIENTREGA', { fondo: 0x24583a, tinta: 0xb9cdbb });
  caja(11.2, 13.85, 2.3, 3.04, FW, FW + 0.1, 'liso', 0xe2e3df);
  aviso('frente', 11.2, 13.85, 2.76, 3.04, zs, 'ACUARIO', { fondo: 0xe2e3df, tinta: 0x1c1c1c });
  aviso('frente', 11.2, 13.85, 2.58, 2.76, zs, 'PRODUCTOS DE ASEO', { fondo: 0xe2e3df, tinta: 0x1c1c1c });
  aviso('frente', 11.2, 13.85, 2.3, 2.58, zs, 'PAPELERIA', { fondo: 0xe2e3df, tinta: 0x1c1c1c });

  // Entrance, garage and blank wall (front skin leaves real recesses)
  caja(14.0, 14.8, 0, 3.05, FW, 1.4, 'concreto', BAJO);
  caja(14.8, 15.75, 2.6, 3.05, FW, 1.4, 'concreto', BAJO);
  caja(15.75, 15.95, 0, 3.05, FW, 1.4, 'concreto', 0x70746f);
  caja(15.95, 20.95, 2.65, 3.05, FW + 0.05, 1.4, 'liso', 0x33363a);
  caja(20.95, XG, 0, 3.05, FW, 1.4, 'concreto', BAJO);
  caja(24.85, 25.15, 0, 3.05, FW - 0.05, FW, 'concreto', 0x6d7170);
  // entrance door
  pano('frente', 14.8, 15.75, 0, 2.6, 1.38, 'liso', 0x17191c);
  caja(14.8, 14.88, 0, 2.6, 1.28, 1.4, 'metal', 0x2b2e33);
  caja(15.67, 15.75, 0, 2.6, 1.28, 1.4, 'metal', 0x2b2e33);
  for (let i = 0; i < 9; i++) caja(14.88, 15.67, 0.08 + i * 0.28, 0.29 + i * 0.28, 1.32, 1.4, 'metal', 0x2d3036);
  caja(15.52, 15.57, 0.9, 1.4, 1.27, 1.33, 'metal', 0xa0a4a6);
  // garage doors
  pano('frente', 15.95, 20.95, 0, 2.65, 1.38, 'liso', 0x121417);
  for (const [a, b] of [[15.95, 18.43], [18.47, 20.95]]) {
    caja(a, a + 0.08, 0, 2.65, 1.24, 1.4, 'metal', 0x26292e);
    caja(b - 0.08, b, 0, 2.65, 1.24, 1.4, 'metal', 0x26292e);
    caja(a, b, 0.02, 0.1, 1.25, 1.4, 'metal', 0x26292e);
    for (let i = 0; i < 17; i++) {
      const x = a + 0.12 + i * 0.135;
      caja(x, x + 0.08, 0.1, 0.56, 1.3, 1.4, 'metal', 0x2d3036);
    }
    for (let r = 0; r < 9; r++) {
      const y = 0.58 + r * 0.23, m = a + (b - a) * (r % 2 ? 0.36 : 0.64);
      caja(a + 0.08, m - 0.03, y, y + 0.17, 1.28, 1.4, 'metal', 0x2d3036);
      caja(m + 0.03, b - 0.08, y + 0.03, y + 0.2, 1.3, 1.4, 'metal', 0x34373d);
    }
  }
  for (const x of [17.1, 19.5]) pano('frente', x, x + 0.45, 2.7, 2.98, FW + 0.03, 'liso', 0xd99a45);
  caja(13.95, 15.7, 2.82, 3.04, FW - 0.12, FW, 'liso', 0xb9b8ae);
  aviso('frente', 13.95, 15.7, 2.82, 3.04, FW - 0.14, 'Edificio Francisco Ortiz', { fondo: 0xb9b8ae, tinta: 0x2a2a2a });
  // meter cabinets
  for (const [a, b, y1] of [[26.45, 26.82, 1.12], [26.86, 27.14, 1.0]]) {
    caja(a, b, 0.3, y1, FW - 0.05, FW, 'liso', 0xd6d8d4);
    rejilla(a + 0.03, b - 0.03, 0.33, y1 - 0.03, 2, 6, (a0, a1, y0, yy) =>
      pano('frente', a0, a1, y0, yy, FW - 0.07, 'liso', 0x6e7270), { margenX: 0.025, margenY: 0.025 });
  }

  // ---------- windows ----------
  const paneles = (cara, a0, a1, y0, y1, p, cortes, vidrio) => {
    const w = a1 - a0;
    for (let i = 0; i < cortes.length - 1; i++)
      ventana(cara, a0 + w * cortes[i], a0 + w * cortes[i + 1], y0, y1, p,
        { vidrio, marco: MARCO, grosor: 0.06, saliente: 0.06 });
  };
  const TRES = [0, 0.18, 0.82, 1];
  const CINCO = [0, 0.11, 0.445, 0.555, 0.89, 1];
  const vid = [0x46525b, 0x93a3af, 0x7f97b0];

  for (let i = 0; i < 3; i++) {
    const L = nivel[i], y0 = L + 1.35, y1 = L + 2.68;
    // wings
    for (const [a, b] of [[0.8, 3.85], [4.4, 7.0], [21.9, 24.3], [24.8, 27.7]]) {
      paneles('frente', a, b, y0, y1, FW, TRES, vid[i]);
      caja(a - 0.06, b + 0.06, y0 - 0.13, y0, FW - 0.13, FW, 'liso', OSC);
    }
    for (const [a, b] of [[3.95, 4.3], [24.38, 24.72]])
      caja(a, b, L + 0.35, L + H, FW - 0.05, FW, 'concreto', 0x9ba0a5);
    // dark bands on wings, wrapping the right corner
    const zb = i === 0 ? 0.8 : 0.95;
    caja(0, C0, L, L + 0.35, zb, FW, 'liso', OSC);
    caja(C1, 28.9, L, L + 0.35, zb, FW, 'liso', OSC);
    caja(XR, 28.9, L, L + 0.35, FW, ZB, 'liso', OSC);
    bajo(0, C0, zb, FW, L - 0.005, OSC);
    bajo(C1, 28.9, zb, FW, L - 0.005, OSC);

    // central projecting planter-balcony
    caja(C0, C1, L, L + 0.33, -0.28, FW, 'liso', OSC);
    bajo(C0, C1, -0.28, FW, L - 0.005, i === 0 ? 0x55585a : SOFITO);
    caja(C0, C1, L + 0.33, L + 1.0, 0, FW, 'liso', CLARO);
    techo(C0 + 0.13, C1 - 0.13, 0.13, FW, L + 1.01, 'concreto', 0x5c5648);
    caja(C0, C1, L + 1.0, L + 1.2, 0, 0.12, 'liso', CLARO);
    caja(C0, C0 + 0.12, L + 1.0, L + 1.2, 0.12, FW, 'liso', CLARO);
    caja(C1 - 0.12, C1, L + 1.0, L + 1.2, 0.12, FW, 'liso', CLARO);
    caja(C0 - 0.02, C1 + 0.02, L + 1.2, L + 1.24, -0.03, 0.15, 'liso', 0x7c8185);
    // dark posts on the ledge
    for (const x of [C0, 14.25, C1 - 0.3]) caja(x, x + 0.3, L + 0.33, L + 0.72, -0.28, 0, 'liso', OSC);
    // floodlights
    for (const x of [9.2, 11.0, 12.8, 16.0, 17.8, 19.6]) {
      caja(x + 0.1, x + 0.15, L + 0.33, L + 0.42, -0.2, -0.15, 'metal', 0x1c1e21);
      caja(x, x + 0.25, L + 0.41, L + 0.49, -0.26, -0.08, 'metal', 0x1c1e21);
    }
    // central window ribbons
    for (const [a, b] of [[7.8, 14.1], [14.7, 20.95]])
      paneles('frente', a, b, L + 1.1, L + 2.74, FW, CINCO, vid[i]);

    // right side (corner street)
    for (const [a, b] of [[1.9, 4.4], [4.9, 6.7], [7.2, 9.7]]) {
      paneles('der', a, b, y0, y1, XR, TRES, vid[i]);
      caja(XR, XR + 0.12, y0 - 0.13, y0, a - 0.06, b + 0.06, 'liso', OSC);
    }
    // back
    for (const a of [9.3, 13.0, 16.7, 20.4, 24.1])
      ventana('fondo', a, a + 2.5, y0, y1, ZF, { vidrio: vid[i], marco: MARCO, nx: 3, ny: 1 });
    for (const a of [1.0, 4.8])
      ventana('fondo', a, a + 2.4, y0, y1, ZB, { vidrio: vid[i], marco: MARCO, nx: 3, ny: 1 });
    caja(8.5, 27.4, L, L + 0.3, ZF, ZF + 0.08, 'liso', OSC);
    caja(0, 8.5, L, L + 0.3, ZB, ZB + 0.08, 'liso', OSC);
  }
  // plants on the first planter
  for (let k = 0; k < 9; k++) {
    const x = 15 + k * 0.62, h = 0.12 + (k * 7 % 5) * 0.04;
    caja(x, x + 0.35, 4.1, 4.3 + h, 0.3, 0.6, 'liso', k % 2 ? 0x6f7340 : 0x57662f);
  }
  caja(11.4, 12.0, 4.1, 4.75, 0.35, 0.75, 'liso', 0x44562c);

  // number plates and street plate
  const placas = [[2.0, '86A-65'], [5.9, '86A-61']];
  for (const [x, t] of placas) aviso('frente', x, x + 0.42, 3.18, 3.36, 0.78, t, { fondo: 0xd5d8d6, tinta: 0x22262a });
  for (const [x, t] of [[10.0, '86A-57'], [13.5, '86A-53']])
    aviso('frente', x, x + 0.42, 3.13, 3.31, -0.3, t, { fondo: 0xd5d8d6, tinta: 0x22262a });
  aviso('frente', 27.95, 28.65, 3.65, 4.0, FW - 0.03, 'Carrera 15', { fondo: 0x1f4a48, tinta: 0xffffff });

  // ground floor side and back openings
  ventana('der', 3.0, 5.2, 1.0, 2.4, XG, { vidrio: 0x46525b, marco: MARCO, nx: 3, ny: 1 });
  ventana('der', 6.4, 8.6, 1.0, 2.4, XG, { vidrio: 0x46525b, marco: MARCO, nx: 3, ny: 1 });
  pano('fondo', 17, 18, 0, 2.2, ZF + 0.02, 'metal', 0x3a3d42);
  ventana('fondo', 11, 13.5, 1.0, 2.4, ZF, { vidrio: 0x46525b, marco: MARCO, nx: 3, ny: 1 });

  // ---------- crown and roof ----------
  for (const [a, b] of [[0, C0], [C1, XR]]) {
    caja(a, b, 11.88, 12.2, FW, FW + 0.2, 'concreto', GRIS);
    caja(a, b === XR ? 28.9 : b, 11.6, 11.86, 0.9, FW, 'liso', OSC);
    bajo(a, b === XR ? 28.9 : b, 0.9, FW, 11.595, OSC);
    caja(a, b === XR ? 28.85 : b, 12.2, 12.27, FW - 0.08, FW + 0.25, 'liso', OSC);
  }
  caja(XR, 28.9, 11.6, 11.86, FW, ZB, 'liso', OSC);
  caja(XR - 0.2, XR, 11.88, 12.2, FW + 0.2, ZB, 'concreto', GRIS);
  caja(XR - 0.25, 28.85, 12.2, 12.27, FW + 0.25, ZB, 'liso', OSC);
  caja(0, 0.2, 11.88, 12.27, FW + 0.2, ZB, 'concreto', GRIS);
  caja(0, 8.5, 11.88, 12.27, ZB - 0.2, ZB, 'concreto', GRIS);
  caja(27.4, XR, 11.88, 12.27, ZB - 0.2, ZB, 'concreto', GRIS);
  caja(8.5, 8.7, 11.88, 12.27, ZB, ZF, 'concreto', GRIS);
  caja(27.2, 27.4, 11.88, 12.27, ZB, ZF, 'concreto', GRIS);
  caja(8.5, 27.4, 11.88, 12.27, ZF - 0.2, ZF, 'concreto', GRIS);
  // central eave: thin dark fascia with sloping soffit
  const E0 = 7.05, E1 = 21.85, EZ = -0.4;
  caja(E0, E1, 12.0, 12.2, EZ, FW + 0.3, 'liso', OSC);
  cuad([E0, 12.0, EZ], [E1, 12.0, EZ], [C1, 11.68, FW], [C0, 11.68, FW], 'liso', SOFITO);
  cuad([E0, 12.0, EZ], [C0, 11.68, FW], [E0, 12.0, FW], [E0, 12.0, EZ], 'liso', SOFITO);
  cuad([E1, 12.0, EZ], [C1, 11.68, FW], [E1, 12.0, FW], [E1, 12.0, EZ], 'liso', SOFITO);
  caja(C0, C1, 11.88, 12.0, FW, FW + 0.3, 'liso', GRIS);

  // stair head (hidden from the street)
  caja(16, 19.2, 11.9, 14.0, 8.2, 11.4, 'concreto', 0x9a9c9b);
  caja(15.9, 19.3, 14.0, 14.1, 8.1, 11.5, 'liso', 0x55585a);
  pano('izq', 9.2, 10.1, 11.95, 13.9, 15.98, 'metal', 0x3a3d42);

  // satellite dishes and mast
  for (const x of [6.4, 17.3]) {
    const z = 1.9, cy = 12.75, r = 0.4;
    caja(x - 0.03, x + 0.03, 11.9, cy, z, z + 0.06, 'metal', 0x4a4d50);
    for (let k = 0; k < 8; k += 1) {
      const a = k * Math.PI / 4, b = (k + 1) * Math.PI / 4, m = (a + b) / 2;
      cuad([x, cy, z], [x + r * Math.cos(a), cy + r * Math.sin(a), z - 0.12],
        [x + r * Math.cos(m), cy + r * Math.sin(m), z - 0.12],
        [x + r * Math.cos(b), cy + r * Math.sin(b), z - 0.12], 'metal', 0x3c3f43);
    }
  }
  caja(10.6, 10.64, 11.9, 13.7, 1.8, 1.84, 'metal', 0x6a6d70);
}
