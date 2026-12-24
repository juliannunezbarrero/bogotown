export const medidas = { ancho: 19.4, fondo: 47.3, alto: 4.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8f9194, GRISO = 0x6f7276, BLANCO = 0xdcdddb, AZUL = 0x1673b8, OSC = 0x24282c;
  const VID = 0x39464f, ALU = 0xd3d6d8, TECHO = 0x8b8e8f, ROJO = 0xc22a2a;

  // ===== 1. "DETAILING" glazed front pavilion =====
  caja(0.1, 7.3, 0, 3.15, 0.5, 3.2, 'liso', 0x3a4247);
  caja(0.02, 7.38, 0, 0.22, 0.42, 3.2, 'liso', 0xc9cccd);
  caja(0, 7.4, 3.1, 4.2, 0.25, 3.2, 'liso', AZUL);
  caja(0, 7.4, 3.02, 3.1, 0.3, 3.2, 'metal', ALU);
  techo(0.05, 7.35, 0.3, 3.15, 4.21, 'metal', 0xb4b8ba);
  aviso('frente', 0.5, 5.3, 3.22, 4.08, 0.22, 'DETAILING', { fondo: AZUL, tinta: 0xffffff });

  // car artwork at the right end of the fascia, wrapping the corner
  pano('frente', 5.6, 7.38, 3.14, 4.16, 0.23, 'liso', 0x79857c);
  pano('frente', 5.75, 6.75, 3.3, 3.75, 0.22, 'liso', 0x323a3b);
  pano('frente', 6.0, 6.6, 3.75, 3.98, 0.22, 'liso', 0x4b5654);
  pano('frente', 6.85, 7.25, 3.35, 3.95, 0.22, 'liso', 0xa9b3a4);
  pano('der', 0.3, 3.15, 3.14, 4.16, 7.42, 'liso', 0x79857c);
  pano('der', 0.7, 2.5, 3.3, 3.75, 7.43, 'liso', 0x3a4443);

  // front glazing: 3 bays x 2 rows
  rejilla(0.12, 7.28, 0.24, 3.0, 3, 2, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.49, { vidrio: VID, marco: ALU, grosor: 0.06, saliente: 0.07 });
  }, { margenX: 0.02, margenY: 0.02 });
  for (const x of [0.12, 2.5, 4.9, 7.28]) caja(x - 0.05, x + 0.05, 0, 3.1, 0.38, 0.5, 'metal', ALU);
  caja(0.1, 7.3, 1.58, 1.66, 0.38, 0.5, 'metal', ALU);

  // vinyl graphics on the glass
  const G = 0.44;
  pano('frente', 2.65, 4.75, 1.8, 2.9, G, 'liso', 0x9fae9f);
  pano('frente', 2.85, 3.75, 1.85, 2.55, G - 0.01, 'liso', 0x46514d);
  pano('frente', 5.95, 7.1, 1.8, 2.9, G, 'liso', 0x9aa79a);
  pano('frente', 6.2, 6.95, 1.9, 2.5, G - 0.01, 'liso', 0x4a5550);
  aviso('frente', 4.98, 5.95, 2.3, 2.9, G - 0.01, 'LAVADO EXTERIOR', { fondo: AZUL, tinta: 0xffffff });
  aviso('frente', 4.98, 5.95, 1.8, 2.3, G - 0.01, 'MICRO', { fondo: AZUL, tinta: 0xffffff });
  aviso('frente', 0.3, 1.2, 0.95, 1.5, G - 0.01, 'LAVADO DE MOTOR', { fondo: AZUL, tinta: 0xffffff });
  aviso('frente', 0.3, 1.2, 0.35, 0.95, G - 0.01, 'MICRO', { fondo: AZUL, tinta: 0xffffff });
  pano('frente', 1.2, 2.4, 0.35, 1.5, G, 'liso', 0xb3b08f);
  pano('frente', 1.45, 2.1, 0.5, 1.15, G - 0.01, 'liso', 0x6d6c58);
  aviso('frente', 0.9, 1.7, 2.35, 2.7, G - 0.01, 'MICRO', { fondo: 0x15191c, tinta: 0xffffff });

  // pavilion returns
  rejilla(0.55, 3.1, 0.24, 3.0, 1, 2, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 7.3, { vidrio: VID, marco: ALU, grosor: 0.06 });
    ventana('izq', a0, a1, y0, y1, 0.1, { vidrio: VID, marco: ALU, grosor: 0.06 });
  }, { margenX: 0.02, margenY: 0.02 });

  // ===== 2. Long row of shops facing the forecourt (right side) =====
  const H = 4.3;
  caja(0.05, 7.0, 0, H, 3.2, 28, 'concreto', GRIS);
  caja(0.05, 4.4, 0, H, 28, 40.2, 'concreto', GRIS);
  caja(0.05, 7.2, 0, H, 40.2, 45.7, 'concreto', GRIS);
  caja(4.4, 7.2, 3.3, H, 28, 40.2, 'concreto', GRIS);
  // street end wall
  caja(0.05, 7.25, 0, H, 3.2, 3.5, 'concreto', GRIS);

  // projecting grey frame: top band and piers
  caja(7.0, 7.25, 3.95, H, 3.5, 28, 'concreto', GRIS);
  const piers = [[3.5, 3.9], [10.2, 11.0], [16.4, 17.9], [22.8, 23.6], [27.4, 28.2]];
  for (const [a, b] of piers) caja(6.9, 7.25, 0, H, a, b, 'concreto', GRIS);
  caja(7.0, 7.1, 0, 0.15, 3.9, 27.4, 'concreto', GRISO);

  // Bay 1: white panel, two storefronts
  caja(7.0, 7.17, 2.55, 3.95, 3.9, 10.2, 'liso', BLANCO);
  caja(7.0, 7.17, 0, 2.55, 6.75, 7.15, 'liso', BLANCO);
  ventana('der', 4.0, 6.7, 0.15, 2.5, 7.0, { vidrio: VID, marco: 0xf0f0ee, nx: 3, ny: 1 });
  ventana('der', 7.2, 10.1, 0.15, 2.5, 7.0, { vidrio: VID, marco: 0xf0f0ee, nx: 4, ny: 1 });
  aviso('der', 4.95, 6.0, 1.85, 2.4, 7.1, 'SERVICIO', { fondo: 0xe8c32c, tinta: 0xb51f1f });
  pano('der', 4.95, 6.0, 1.4, 1.85, 7.1, 'liso', ROJO);

  // Bay 2: recessed, dark sign over the shopfront
  pano('der', 11.0, 16.4, 2.6, 3.95, 7.02, 'liso', 0x9b9da0);
  caja(7.0, 7.14, 2.9, 3.65, 11.3, 16.1, 'liso', 0x2c3150);
  aviso('der', 11.4, 16.0, 2.97, 3.58, 7.16, 'LUBRICANTES', { fondo: 0x2c3150, tinta: 0xe6e8ee });
  ventana('der', 11.1, 13.6, 0.15, 2.55, 7.0, { vidrio: VID, marco: 0xe5e6e6, nx: 2, ny: 1 });
  ventana('der', 13.7, 16.3, 0.15, 2.55, 7.0, { vidrio: VID, marco: 0xe5e6e6, nx: 3, ny: 1 });
  pano('der', 11.3, 12.2, 0.9, 2.1, 7.08, 'liso', 0xd9d4cc);

  // Bay 3: white panel, red-accented shopfront
  caja(7.0, 7.17, 2.55, 3.95, 17.9, 22.8, 'liso', BLANCO);
  ventana('der', 18.0, 20.3, 0.15, 2.5, 7.0, { vidrio: VID, marco: 0xe5e6e6, nx: 2, ny: 1 });
  ventana('der', 20.4, 22.7, 0.15, 2.5, 7.0, { vidrio: VID, marco: 0xe5e6e6, nx: 2, ny: 1 });
  pano('der', 18.2, 19.0, 0.5, 2.2, 7.08, 'liso', ROJO);

  // Bay 4: narrow white bay with small sign
  caja(7.0, 7.17, 2.75, 3.95, 23.6, 27.4, 'liso', 0xcfd1d0);
  aviso('der', 24.1, 26.9, 3.05, 3.5, 7.19, 'SERVITECA', { fondo: 0xcfd1d0, tinta: 0x3a3d42 });
  ventana('der', 23.7, 27.3, 0.15, 2.7, 7.0, { vidrio: 0x2c363d, marco: 0xb9bcbe, nx: 3, ny: 1 });

  // Open workshop bays
  pano('der', 28.2, 40.2, 0, 3.3, 4.42, 'liso', OSC);
  for (const z of [32.1, 36.1]) caja(6.85, 7.2, 0, 3.3, z - 0.17, z + 0.17, 'concreto', 0xb9bbbb);
  caja(6.8, 7.2, 0, 3.3, 39.8, 40.2, 'concreto', GRIS);
  rejilla(28.4, 39.8, 0.1, 2.3, 3, 1, (a0, a1, y0, y1, i) => {
    caja(4.4, 4.9, 0, 1.5, a0 + 0.5, a0 + 1.7, 'metal', i === 1 ? 0x333a42 : ROJO);
    caja(4.4, 4.75, 0, 1.0, a0 + 2.0, a1 - 0.3, 'metal', 0x4c545b);
  });
  aviso('der', 28.7, 31.7, 3.5, 4.05, 7.22, 'LLANTAS', { fondo: 0xd4d6d6, tinta: 0x33373c });

  // ===== 3. Back wing closing the forecourt =====
  const ala = [[7.2, 13.4, 40.85, 46.2], [13.4, 19.3, 41.25, 46.75]];
  for (const [x0, x1, z0, z1] of ala) {
    caja(x0, x1, 0, H, z0 + 2.4, z1, 'concreto', GRIS);
    caja(x0, x1, 3.0, H, z0, z0 + 2.4, 'concreto', GRIS);
    pano('frente', x0, x1, 0, 3.0, z0 + 2.38, 'liso', OSC);
    caja(x0, x0 + 0.3, 0, 3.0, z0, z0 + 2.4, 'concreto', 0xb9bbbb);
    const m = (x0 + x1) / 2;
    caja(m - 0.15, m + 0.15, 0, 3.0, z0, z0 + 0.35, 'liso', AZUL);
    caja(x0 + 0.8, x0 + 1.9, 0, 1.6, z0 + 1.9, z0 + 2.4, 'metal', ROJO);
    caja(m + 0.5, x1 - 0.7, 0, 1.0, z0 + 1.95, z0 + 2.4, 'metal', 0x59636b);
    ventana('frente', m + 0.4, x1 - 0.5, 1.4, 2.6, z0 + 2.36, { vidrio: VID, marco: 0xb9bcbe, nx: 3 });
    techo(x0 + 0.2, x1 - 0.2, z0 + 0.2, z1 - 0.2, H + 0.02, 'metal', TECHO);
    caja(x0, x1, H, H + 0.2, z0, z0 + 0.2, 'concreto', GRISO);
    caja(x0, x1, H, H + 0.2, z1 - 0.2, z1, 'concreto', GRISO);
  }
  caja(19.0, 19.3, 0, 3.0, 41.25, 43.65, 'concreto', GRIS);
  caja(19.1, 19.3, H, H + 0.2, 41.45, 46.55, 'concreto', GRISO);
  caja(7.3, 13.3, 3.0, 4.15, 40.75, 40.85, 'liso', AZUL);
  aviso('frente', 7.4, 13.2, 3.58, 4.1, 40.73, 'ALINEACIÓN', { fondo: AZUL, tinta: 0xffffff });
  aviso('frente', 7.4, 13.2, 3.05, 3.58, 40.73, 'BALANCEO - FRENOS', { fondo: AZUL, tinta: 0xffffff });
  caja(13.5, 19.2, 3.0, 4.15, 41.17, 41.25, 'liso', AZUL);
  aviso('frente', 13.7, 19.0, 3.2, 3.95, 41.15, 'SERVITECA', { fondo: AZUL, tinta: 0xffffff });

  // ===== 4. Left and rear party walls =====
  for (let z = 7.2; z < 45; z += 4.2) caja(0, 0.06, 0, H, z - 0.15, z + 0.15, 'concreto', 0x7f8285);
  caja(0, 0.06, 0, 0.4, 3.2, 45.7, 'concreto', GRISO);
  for (const z of [30.2, 34.4, 38.6]) {
    ventana('izq', z - 0.9, z + 0.9, 2.9, 3.6, 0.05, { vidrio: VID, marco: 0xb9bcbe, saliente: 0.04, nx: 3 });
  }
  pano('fondo', 2.4, 3.4, 0, 2.2, 45.72, 'metal', 0x5b6165);
  ventana('fondo', 9, 11, 2.6, 3.4, 46.2, { vidrio: VID, marco: 0xb9bcbe, nx: 3 });
  ventana('fondo', 15, 17, 2.6, 3.4, 46.75, { vidrio: VID, marco: 0xb9bcbe, nx: 3 });

  // ===== 5. Roof: metal deck behind a low parapet =====
  techo(0.2, 7.0, 3.4, 45.5, H + 0.02, 'metal', TECHO);
  caja(0.05, 0.25, H, H + 0.2, 3.2, 45.7, 'concreto', GRISO);
  caja(7.02, 7.25, H, H + 0.2, 3.2, 40.2, 'concreto', 0x7b7e81);
  caja(0.25, 7.02, H, H + 0.2, 3.2, 3.4, 'concreto', 0x7b7e81);
  caja(0.25, 7.2, H, H + 0.2, 45.5, 45.7, 'concreto', GRISO);
  for (let z = 5; z < 45; z += 2) caja(0.25, 7.02, H, H + 0.06, z, z + 0.07, 'metal', 0x7c8082);
  for (let z = 9.5; z < 42; z += 8) techo(2.4, 4.6, z, z + 1.2, H + 0.08, 'vidrio', 0xa9bcc4);
  for (let x = 8.6; x < 19; x += 2) caja(x, x + 0.07, H, H + 0.06, 41.5, 46.1, 'metal', 0x7c8082);
}
