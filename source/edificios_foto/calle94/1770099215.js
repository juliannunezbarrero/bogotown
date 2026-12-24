export const medidas = { ancho: 19, fondo: 34.9, alto: 13.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d6cd, CREMA = 0xc9c4b6, GRIS = 0xa7a294, GRIS2 = 0x969184;
  const AZUL = 0x1f62ad, AZUL2 = 0x174a8c, VERDE = 0x4fc044, NARANJA = 0xc8683c;
  const VID = 0x6f8587, VIDOSC = 0x3f4d52, ACERO = 0x9da1a0, OSC = 0x34383a;

  // ---------- MASSING ----------
  caja(0, 13.8, 0, 7.35, 0.3, 8, 'liso', BLANCO);            // glazed front hall
  caja(0, 13.8, 0, 12, 8, 34.7, 'concreto', GRIS);           // rear block
  caja(13.8, 15.6, 0, 12, 9.2, 34.7, 'concreto', GRIS);
  caja(15.6, 18.5, 0, 5.2, 9.2, 34.7, 'concreto', GRIS);     // low right wing
  caja(13.8, 15.75, 5.2, 13, 8.3, 11.4, 'concreto', 0xada899); // tower
  caja(13.75, 15.8, 13, 13.12, 8.25, 11.45, 'concreto', GRIS2);

  // ---------- FRONT PIERS ----------
  caja(0, 0.8, 0, 7.05, 0, 0.3, 'liso', BLANCO);
  caja(13.2, 13.8, 0, 7.05, 0, 0.3, 'liso', BLANCO);
  caja(0.8, 13.2, 0, 0.12, 0.05, 0.3, 'concreto', 0x8f8b84);

  // ---------- GLASS FACADE ----------
  const GL = 0.3;
  const op = { vidrio: VID, marco: ACERO, grosor: 0.04, saliente: 0.05 };
  const wl = (6.45 - 0.8) / 4;
  for (let i = 0; i < 4; i++) {
    const a = 0.8 + i * wl, b = a + wl;
    if (i === 3) {
      ventana('frente', a, b, 0.12, 2.5, GL, { vidrio: VID, marco: ACERO, grosor: 0.07, saliente: 0.08, nx: 2 });
      ventana('frente', a, b, 2.5, 5.85, GL, op);
    } else {
      ventana('frente', a, b, 0.12, 5.85, GL, op);
    }
  }
  const wr = (13.2 - 7.2) / 4;
  for (let i = 0; i < 4; i++) {
    const a = 7.2 + i * wr, b = a + wr;
    ventana('frente', a, b, 3.5, 5.85, GL, op);
    if (i === 0) {
      ventana('frente', a, b, 0.12, 2.5, GL, { vidrio: VID, marco: ACERO, grosor: 0.07, saliente: 0.08, nx: 2 });
      ventana('frente', a, b, 2.5, 3.4, GL, op);
    } else {
      ventana('frente', a, b, 0.12, 3.4, GL, op);
    }
  }
  caja(7.2, 13.2, 3.38, 3.52, 0.2, 0.3, 'liso', 0xe3e3df);
  // door handles
  for (const x of [5.62, 5.86, 7.83, 8.07]) caja(x - 0.02, x + 0.02, 0.8, 1.6, 0.18, 0.3, 'metal', 0xd0d2d2);

  // blue band, joints and pillar
  caja(0.8, 13.2, 5.85, 7.05, 0.14, 0.3, 'liso', AZUL);
  for (let i = 1; i < 4; i++) {
    const a = 0.8 + i * wl, b = 7.2 + i * wr;
    caja(a - 0.015, a + 0.015, 5.85, 7.05, 0.11, 0.14, 'metal', 0x6f8fb5);
    caja(b - 0.015, b + 0.015, 5.85, 7.05, 0.11, 0.14, 'metal', 0x6f8fb5);
  }
  caja(6.45, 7.2, 0, 5.85, 0.1, 0.3, 'liso', AZUL);

  // main sign
  caja(5.1, 9.0, 5.92, 6.98, -0.06, 0.14, 'liso', 0xc9d6e4);
  aviso('frente', 5.15, 8.95, 5.97, 6.93, -0.08, 'Colpensiones', { fondo: AZUL2, tinta: 0xffffff });
  // vertical sign on the pillar
  caja(6.52, 7.13, 1.9, 4.75, 0.0, 0.1, 'liso', 0x7fa6d2);
  aviso('frente', 6.56, 7.09, 1.94, 4.71, -0.02, 'Colpensiones', { fondo: AZUL2, tinta: 0xa9c8ea });

  // ---------- GREEN LOGOS ----------
  const logo = (cx) => {
    const cy = 1.8, z = 0.17, n = 20;
    for (let i = 0; i < n; i++) {
      const t0 = i / n * Math.PI * 2, t1 = (i + 1) / n * Math.PI * 2;
      const P = (t, rx, ry) => [cx + Math.cos(t) * rx, cy + Math.sin(t) * ry, z];
      cuad(P(t0, 0.84, 0.8), P(t1, 0.84, 0.8), P(t1, 0.6, 0.65), P(t0, 0.6, 0.65), 'liso', VERDE);
    }
    for (let i = 0; i < 5; i++) {
      const t0 = i / 10 * Math.PI, t1 = (i + 1) / 10 * Math.PI, r = 0.23;
      const c0 = Math.cos(t0) * r, s0 = Math.sin(t0) * r, c1 = Math.cos(t1) * r, s1 = Math.sin(t1) * r;
      cuad([cx + c0, cy + s0, z - 0.03], [cx + c1, cy + s1, z - 0.03], [cx - c0, cy - s0, z - 0.03], [cx - c1, cy - s1, z - 0.03], 'liso', NARANJA);
    }
    caja(cx - 0.1, cx + 0.1, 0.1, 1.62, z - 0.02, 0.3, 'liso', VERDE);
    caja(cx - 0.34, cx + 0.34, 0.1, 0.24, z - 0.02, 0.3, 'liso', VERDE);
    caja(cx - 0.4, cx + 0.4, 0.74, 0.88, z - 0.02, 0.3, 'liso', VERDE);
    cuad([cx - 0.03, cy + 0.2, z - 0.01], [cx + 0.07, cy + 0.2, z - 0.01], [cx + 0.3, cy + 0.72, z - 0.01], [cx + 0.14, cy + 0.72, z - 0.01], 'liso', VERDE);
  };
  logo(3.4);
  logo(10.4);

  // ---------- BIG EAVE ----------
  caja(0, 15, 7.35, 8.2, -1.2, 8, 'liso', CREMA);
  caja(0, 15, 8.2, 8.28, -1.2, -1.05, 'liso', BLANCO);
  caja(14.85, 15, 8.2, 8.28, -1.05, 8, 'liso', BLANCO);
  // sloped soffits (front, right and corner)
  cuad([0, 7.35, -1.2], [15, 7.35, -1.2], [13.8, 7.02, 0], [0, 7.02, 0], 'liso', 0xbdb8ab);
  cuad([15, 7.35, -1.2], [15, 7.35, 8], [13.8, 7.02, 8], [13.8, 7.02, 0], 'liso', 0xb5b0a3);
  cuad([0, 7.02, 0], [13.8, 7.02, 0], [13.8, 7.02, 0.3], [0, 7.02, 0.3], 'liso', 0xbdb8ab);
  cuad([0, 7.35, -1.2], [0, 7.02, 0], [0, 7.02, 0.3], [0, 7.35, 0.3], 'liso', CREMA);
  cuad([13.8, 7.02, 8], [15, 7.35, 8], [15, 7.35, 8], [13.8, 7.35, 8], 'liso', CREMA);

  // ---------- TERRACE AND PERGOLA ----------
  techo(0.1, 14.8, -1, 7.95, 8.215, 'concreto', 0x9a9388);
  baranda('frente', 0.3, 14.5, 8.2, -0.75, { alto: 0.95, color: ACERO, cada: 0.6 });
  baranda('der', -0.75, 7.9, 8.2, 14.5, { alto: 0.95, color: ACERO, cada: 0.6 });
  for (let i = 0; i < 5; i++) {
    const x = 0.35 + i * 3.27;
    caja(x - 0.05, x + 0.05, 8.2, 9.6, -0.35, -0.25, 'metal', ACERO);
    caja(x - 0.05, x + 0.05, 8.2, 9.6, 3.8, 3.9, 'metal', ACERO);
    caja(x - 0.05, x + 0.05, 9.5, 9.66, -0.5, 8, 'metal', ACERO);
  }
  for (let i = 0; i < 20; i++) {
    const z = -0.5 + i * 0.44;
    caja(0.2, 13.6, 9.64, 9.72, z, z + 0.15, 'metal', 0xb2b2ac);
  }
  caja(0.2, 13.6, 9.5, 9.76, -0.56, -0.48, 'metal', 0xbcbcb6);
  for (let i = 0; i < 3; i++) {
    const y = 8.75 + i * 0.26;
    caja(0.3, 13.48, y, y + 0.05, -0.38, -0.32, 'metal', 0x8b8c88);
  }
  // ochre enclosure on the left of the terrace
  caja(0.1, 3.3, 8.2, 9.5, 3.9, 8, 'liso', 0xb98238);
  // terrace doors in the rear block
  for (let i = 0; i < 4; i++) {
    const a = 3.7 + i * 2.45;
    ventana('frente', a, a + 2.2, 8.3, 10.5, 8, { vidrio: VIDOSC, marco: OSC, nx: 2 });
  }

  // ---------- RIGHT SIDE OF THE HALL ----------
  ventana('der', 0.7, 3.4, 3.75, 6.6, 13.8, { vidrio: VID, marco: ACERO, nx: 2 });
  ventana('der', 0.7, 3.4, 0.3, 3.3, 13.8, { vidrio: VID, marco: ACERO, nx: 2 });

  // side stair and landing
  for (let i = 0; i < 7; i++) {
    const z = 5.3 + i * 0.3;
    caja(13.8, 15, 0, 0.17 * (i + 1), z, z + 0.3, 'concreto', 0x9b8f80);
  }
  caja(13.8, 15, 0, 1.2, 7.4, 8, 'concreto', 0x9b8f80);
  caja(13.8, 15.9, 0, 1.2, 8, 9.2, 'concreto', 0x9b8f80);
  baranda('der', 7.4, 8, 1.2, 14.93, { alto: 0.95, color: ACERO, cada: 0.15 });
  baranda('frente', 15, 15.88, 1.2, 8.06, { alto: 0.95, color: ACERO, cada: 0.15 });
  for (let i = 0; i < 4; i++) {
    const z = 5.45 + i * 0.6, y = 0.17 * (i * 2 + 1);
    caja(14.9, 14.95, y, y + 0.95, z - 0.025, z + 0.025, 'metal', ACERO);
  }
  cuad([14.92, 1.08, 5.4], [14.92, 1.14, 5.4], [14.92, 2.17, 7.4], [14.92, 2.11, 7.4], 'metal', ACERO);

  // ---------- RIGHT WING FRONT: ENTRANCE, WINDOW, GARAGE ----------
  caja(13.8, 18.5, 4.2, 5.2, 8, 9.2, 'concreto', GRIS);
  cuad([13.8, 4.2, 8], [18.5, 4.2, 8], [18.5, 4.2, 9.2], [13.8, 4.2, 9.2], 'concreto', GRIS2);
  caja(15.9, 16.1, 0, 4.2, 8, 9.2, 'concreto', GRIS);
  caja(18.25, 18.5, 0, 4.2, 8, 9.2, 'concreto', GRIS);
  caja(16.1, 18.25, 2.1, 2.65, 8, 9.2, 'concreto', GRIS);
  cuad([16.1, 2.1, 8], [18.25, 2.1, 8], [18.25, 2.1, 9.2], [16.1, 2.1, 9.2], 'concreto', 0x6f6b62);
  // entrance door
  ventana('frente', 14.0, 15.8, 1.2, 3.55, 9.2, { vidrio: VID, marco: ACERO, nx: 2 });
  ventana('frente', 14.0, 15.8, 3.55, 4.15, 9.2, { vidrio: VID, marco: ACERO });
  // wide window with planter
  caja(16.1, 18.25, 2.65, 4.2, 8.25, 9.2, 'liso', GRIS2);
  ventana('frente', 16.1, 18.25, 2.7, 4.2, 8.25, { vidrio: VIDOSC, marco: ACERO, nx: 2 });
  for (let i = 0; i < 8; i++) {
    const x = 16.14 + i * 0.26;
    caja(x, x + 0.24, 2.65, 2.8 + (i * 3 % 4) * 0.05, 8.03, 8.17, 'liso', i % 2 ? 0x4d6b38 : 0x5d7a43);
  }
  // recessed garage with green panels
  pano('frente', 16.1, 18.25, 0, 2.1, 9.18, 'liso', 0x23292a);
  caja(16.15, 17.45, 0, 1.75, 9.08, 9.2, 'liso', 0x2f7f55);
  pano('frente', 16.25, 16.75, 0.95, 1.6, 9.06, 'liso', 0x8cc05a);
  pano('frente', 16.85, 17.35, 0.95, 1.6, 9.06, 'liso', 0x3e9c98);
  pano('frente', 16.25, 17.35, 0.15, 0.8, 9.06, 'liso', 0xa9c9c4);
  caja(17.0, 17.6, 1.98, 2.1, 8.1, 8.25, 'liso', 0xf4f7f5);
  // low wing coping
  caja(13.8, 18.55, 5.2, 5.28, 7.96, 8.3, 'concreto', GRIS2);
  caja(18.3, 18.5, 5.2, 5.4, 8.3, 34.7, 'concreto', GRIS2);

  // ---------- RIGHT SIDE OF THE REAR BLOCK ----------
  for (let f = 0; f < 2; f++) {
    const y0 = 6.3 + f * 2.9;
    for (let i = 0; i < 7; i++) {
      const a = 12.6 + i * 3.1;
      ventana('der', a, a + 2.4, y0, y0 + 1.7, 15.6, { vidrio: VIDOSC, marco: 0x6f6e68, nx: 2, saliente: 0.1 });
    }
    caja(15.6, 15.85, y0 + 1.78, y0 + 1.93, 12.3, 33.9, 'concreto', GRIS2);
    caja(15.6, 15.78, y0 - 0.17, y0 - 0.05, 12.3, 33.9, 'concreto', GRIS2);
  }
  // ducts and equipment beside the tower
  caja(15.6, 15.85, 5.2, 11.2, 11.65, 11.9, 'metal', 0x8b8c88);
  caja(15.6, 15.78, 5.2, 9.2, 12.05, 12.22, 'metal', 0xa5a6a2);
  caja(15.75, 16.4, 5.2, 6.2, 9.8, 10.9, 'metal', 0xb3b4ae);
  // low wing side windows
  for (let i = 0; i < 5; i++) {
    const a = 12 + i * 4.4;
    ventana('der', a, a + 2, 3.0, 4.2, 18.5, { vidrio: VIDOSC, marco: 0x6f6e68, nx: 2 });
  }

  // ---------- BACK ----------
  for (let f = 0; f < 4; f++) {
    const y0 = 1 + f * 2.9;
    rejilla(0.6, 15.2, y0, y0 + 1.6, 5, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 34.7, { vidrio: VIDOSC, marco: 0x6f6e68, nx: 2 });
    }, { margenX: 0.4, margenY: 0 });
  }
  caja(16.3, 17.5, 0, 2.2, 34.7, 34.78, 'metal', 0x6d706e);

  // ---------- LEFT PARTY WALL: floor joints ----------
  for (let f = 1; f < 4; f++) pano('izq', 8, 34.7, f * 3 - 0.03, f * 3 + 0.03, -0.01 + 0.01, 'concreto', GRIS2);

  // ---------- REAR ROOF ----------
  techo(0.2, 15.4, 8.2, 34.5, 12.02, 'concreto', 0x85827a);
  caja(0, 13.8, 12, 12.45, 8, 8.2, 'concreto', GRIS);
  caja(0, 15.6, 12, 12.45, 34.5, 34.7, 'concreto', GRIS);
  caja(0, 0.2, 12, 12.45, 8.2, 34.5, 'concreto', GRIS);
  caja(15.4, 15.6, 12, 12.45, 11.4, 34.5, 'concreto', GRIS);
  caja(5, 8.5, 12, 13.1, 20, 24, 'concreto', GRIS2);
  caja(10.5, 12, 12, 12.9, 15, 16.4, 'metal', 0xb3b4ae);
  caja(10.5, 12, 12, 12.9, 17.2, 18.6, 'metal', 0xb3b4ae);
  for (let i = 0; i < 3; i++) {
    const z = 26 + i * 2.4;
    caja(4, 11, 12, 12.25, z, z + 1.2, 'metal', 0x9aa3a5);
    techo(4.1, 10.9, z + 0.1, z + 1.1, 12.27, 'vidrio', VID);
  }
}
