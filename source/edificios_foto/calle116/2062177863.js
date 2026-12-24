export const medidas = { ancho: 18.1, fondo: 25.7, alto: 18.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9e9e8, W2 = 0xdcdcda, MARCO = 0x3a322c, BRONCE = 0x4a3a2e, OSC = 0x2a2623;
  const CREMA = 0xcdb994, GRIS = 0x8d8d8a;
  const Y0 = 4.6, H = 2.7, YT = 15.8, PAR = 16.3;

  // bays, stepping back toward the right: x0, x1, front z, back z, window x0, window x1
  const bays = [
    { x0: 0,    x1: 5.8,  z: 0,   zb: 22, a: 0.5,   b: 5.0,  m: [0.17, 0.5, 0.84] },
    { x0: 5.8,  x1: 9.0,  z: 0.6, zb: 24, a: 6.1,   b: 8.55, m: [0.14, 0.86] },
    { x0: 9.0,  x1: 15.4, z: 1.1, zb: 24, a: 9.4,   b: 14.6, m: [0.08, 0.53, 0.93] },
    { x0: 15.4, x1: 18.1, z: 1.9, zb: 24, a: 15.75, b: 17.4, m: [0.8] }
  ];
  const vid = [
    [0x5a524b, 0x3b3532, 0x625c55, 0x77716a],
    [0x67625e, 0x686460, 0x77716a, 0x5f5953],
    [0x7a6d60, 0x716960, 0x5a5550, 0x6d6862],
    [0x5d5b59, 0x4d4b4a, 0x6f6a65, 0x4a4746]
  ];
  // windows with horizontal blinds [floor][bay]
  const slats = [[1, 1, 0, 1], [0, 0, 1, 0], [0, 0, 0, 0], [1, 0, 0, 0]];

  // ---------- Upper storeys ----------
  bays.forEach((b, k) => {
    caja(b.x0, b.x1, Y0, YT, b.z, b.zb, 'liso', W);
    // soffit of the overhang
    cuad([b.x0, Y0 - 0.01, b.z], [b.x1, Y0 - 0.01, b.z], [b.x1, Y0 - 0.01, 3.3], [b.x0, Y0 - 0.01, 3.3], 'liso', W2);
    // front and rear parapets
    const top = k === 3 ? 17.25 : PAR;
    caja(b.x0, b.x1, YT, top, b.z, b.z + 0.22, 'liso', W);
    caja(b.x0, b.x1, YT, PAR, b.zb - 0.22, b.zb, 'liso', W);
    if (k < 3) caja(b.x0, b.x1, PAR, PAR + 0.05, b.z, b.z + 0.24, 'liso', 0xc9c9c6);
    techo(b.x0 + 0.05, b.x1 - 0.05, b.z + 0.25, b.zb - 0.25, YT + 0.02, 'concreto', GRIS);

    for (let f = 0; f < 4; f++) {
      const y0 = Y0 + 1.2 + f * H, y1 = y0 + 1.45;
      ventana('frente', b.a, b.b, y0, y1, b.z, { vidrio: vid[f][k], marco: MARCO, grosor: 0.08, saliente: 0.06 });
      for (const t of b.m) {
        const x = b.a + (b.b - b.a) * t;
        caja(x - 0.035, x + 0.035, y0 + 0.05, y1 - 0.05, b.z - 0.055, b.z + 0.02, 'metal', MARCO);
      }
      if (slats[f][k]) {
        for (let s = 0; s < 7; s++) {
          const ys = y0 + 0.16 + s * 0.175;
          pano('frente', b.a + 0.1, b.b - 0.1, ys, ys + 0.07, b.z - 0.045, 'liso', 0x8a8078);
        }
      }
      // sill
      caja(b.a - 0.04, b.b + 0.04, y0 - 0.06, y0, b.z - 0.08, b.z + 0.02, 'liso', W2);
    }
  });
  // side parapets
  caja(0, 0.2, YT, PAR, 0.22, 21.78, 'liso', W);
  caja(17.9, 18.1, YT, 17.25, 2.12, 20, 'liso', W);
  caja(17.9, 18.1, YT, PAR, 20, 23.78, 'liso', W);

  // ---------- Set-back top level and roof ----------
  caja(9.0, 17.9, YT, 17.25, 3.4, 20, 'liso', 0xd8d0c6);
  caja(9.0, 18.1, 17.25, 17.55, 2.1, 20, 'liso', W);
  cuad([9.0, 17.24, 2.1], [18.1, 17.24, 2.1], [18.1, 17.24, 3.4], [9.0, 17.24, 3.4], 'liso', 0xc9b3a0);
  techo(9.1, 18.0, 2.2, 19.9, 17.57, 'concreto', 0x9b9b97);
  caja(9.0, 9.25, YT, 17.25, 2.1, 3.4, 'liso', W);
  ventana('frente', 9.6, 12.2, 16.05, 17.1, 3.4, { vidrio: 0x3a3735, marco: MARCO, nx: 3 });
  ventana('frente', 12.7, 15.0, 16.05, 17.1, 3.4, { vidrio: 0x4b4541, marco: MARCO, nx: 2 });
  caja(1.6, 9.0, YT, 17.2, 4.6, 19, 'liso', W);
  caja(1.4, 9.0, 17.2, 17.42, 4.3, 19.2, 'liso', W2);
  techo(1.5, 8.95, 4.4, 19.1, 17.44, 'concreto', 0x9b9b97);
  ventana('frente', 2.2, 5.0, 16.1, 17.0, 4.6, { vidrio: 0x46423f, marco: MARCO, nx: 3 });
  ventana('frente', 5.7, 8.4, 16.1, 17.0, 4.6, { vidrio: 0x46423f, marco: MARCO, nx: 3 });
  // black water tanks
  for (const x of [4.2, 7.0]) {
    caja(x - 0.6, x + 0.6, 17.42, 18.2, 6.75, 7.65, 'liso', 0x1d1f21);
    caja(x - 0.45, x + 0.45, 17.42, 18.2, 6.6, 7.8, 'liso', 0x1d1f21);
    caja(x - 0.35, x + 0.35, 18.2, 18.4, 6.85, 7.55, 'liso', 0x26282a);
  }

  // ---------- Base (semi-basement) ----------
  caja(0, 5.8, 0, 2.0, 0.3, 22, 'liso', W);
  caja(5.8, 9.0, 0, 2.0, 1.5, 24, 'liso', 0x3a3532);
  caja(9.0, 12.9, 0, 2.0, 1.6, 24, 'liso', W2);
  caja(12.9, 18.1, 0, 2.0, 1.0, 24, 'liso', W);
  techo(9.05, 12.9, 1.62, 3.2, 2.012, 'concreto', 0xa98f74);
  techo(12.9, 18.0, 1.1, 3.2, 2.012, 'concreto', 0xa98f74);

  // ---------- Ground storey, recessed under the overhang ----------
  caja(0, 5.8, 2.0, Y0, 0.9, 22, 'liso', W);
  caja(5.8, 9.0, 2.0, Y0, 2.5, 24, 'liso', W2);
  caja(9.0, 15.2, 2.0, Y0, 3.2, 24, 'liso', W2);
  caja(15.2, 18.1, 2.0, Y0, 2.5, 24, 'liso', W);
  // pillars and right end wall
  caja(5.6, 5.95, 0, Y0, 0.62, 1.7, 'liso', W);
  caja(8.85, 9.15, 0, Y0, 1.12, 2.5, 'liso', W);
  caja(15.1, 15.35, 2.0, Y0, 2.0, 3.2, 'liso', W);
  caja(17.88, 18.1, 2.0, Y0, 1.92, 2.5, 'liso', W);

  // Left shop: laundry
  ventana('frente', 0.4, 5.45, 2.3, 4.45, 0.9, { vidrio: 0x3c4245, marco: MARCO, nx: 4 });
  aviso('frente', 0.55, 1.6, 2.75, 3.3, 0.82, 'AUTOSERVICIO', { fondo: 0xdfe6ea, tinta: 0x2d6d9c });
  aviso('frente', 1.75, 3.45, 2.75, 3.3, 0.82, 'LAVANDERÍA AUTOSERVICIO', { fondo: 0xe8ecee, tinta: 0x2b3a48 });
  aviso('frente', 3.6, 5.35, 2.75, 3.3, 0.82, '4625161', { fondo: 0xe4edf2, tinta: 0x1d4f86 });
  caja(0.3, 5.4, 2.0, 2.26, 0.4, 0.75, 'liso', 0x4f6b35);
  ventana('frente', 2.6, 4.9, 0.75, 1.35, 0.3, { vidrio: 0x1f2021, marco: OSC, nx: 6 });

  // Second bay: garage gate below, balcony and shop above
  caja(5.95, 8.85, 1.8, 2.05, 0.7, 1.5, 'liso', W);
  cuad([5.95, 1.79, 0.7], [8.85, 1.79, 0.7], [8.85, 1.79, 1.5], [5.95, 1.79, 1.5], 'liso', W2);
  pano('frente', 5.97, 8.83, 0, 1.79, 1.48, 'metal', 0x1c1614);
  for (let i = 0; i <= 18; i++) {
    const x = 6.0 + i * 0.153;
    caja(x, x + 0.05, 0, 1.78, 1.38, 1.49, 'metal', BRONCE);
  }
  for (const y of [0.05, 0.85, 1.68]) caja(5.96, 8.84, y, y + 0.08, 1.36, 1.49, 'metal', BRONCE);
  aviso('frente', 6.6, 8.1, 1.0, 1.42, 1.34, 'GARAJE - NO PARQUEAR', { fondo: 0xd9a52c, tinta: 0x3a2a14 });
  baranda('frente', 5.97, 8.83, 2.05, 0.78, { alto: 0.85, color: BRONCE, cada: 0.35 });
  ventana('frente', 6.05, 8.75, 2.1, 4.4, 2.5, { vidrio: 0x37322e, marco: MARCO, nx: 4 });
  aviso('frente', 6.5, 8.4, 4.0, 4.3, 2.42, 'LAVANDERÍA', { fondo: 0xaab5ba, tinta: 0x35505f });

  // Main entrance and shops of the third bay
  ventana('frente', 9.3, 10.3, 2.03, 4.4, 3.2, { vidrio: 0x231d1a, marco: BRONCE, grosor: 0.1, nx: 2 });
  ventana('frente', 10.45, 11.75, 2.03, 4.4, 3.2, { vidrio: 0x4a4038, marco: MARCO, nx: 2 });
  aviso('frente', 10.6, 11.4, 3.2, 4.25, 3.12, 'SE VENDE', { fondo: 0xf0e6e2, tinta: 0xc42a2a });
  ventana('frente', 11.95, 12.75, 2.03, 3.9, 3.2, { vidrio: 0x3a3734, marco: MARCO });
  ventana('frente', 13.0, 14.1, 2.4, 3.9, 3.2, { vidrio: 0x8b8078, marco: MARCO, nx: 2 });
  ventana('frente', 14.25, 15.0, 2.03, 3.9, 3.2, { vidrio: 0x2b2725, marco: MARCO });
  aviso('frente', 11.9, 15.0, 3.98, 4.48, 3.12, 'Almacén Ballet', { fondo: 0x27335f, tinta: 0xe6e8f2 });

  // Right shop
  ventana('frente', 15.5, 17.75, 2.45, 4.05, 2.5, { vidrio: 0x2a2a2b, marco: 0x5a1f22, nx: 2 });
  aviso('frente', 15.45, 17.8, 4.12, 4.5, 2.42, 'Atelier de Costura', { fondo: 0x2b1719, tinta: 0xd8414a });

  // ---------- Entrance stair ----------
  const n = 11, r = 2.0 / 12, h = 3.0 / n;
  for (let i = 0; i < n; i++) {
    const z = -1.4 + i * h;
    caja(9.3, 12.75, i * r, (i + 1) * r, z, 1.6, 'concreto', CREMA);
    pano('frente', 9.3, 12.75, (i + 1) * r - 0.045, (i + 1) * r, z - 0.006, 'liso', 0xe2d3b3);
  }
  // sloping cheek walls and handrails
  for (const [xa, xb] of [[9.15, 9.3], [12.75, 12.9]]) {
    for (const x of [xa, xb]) {
      cuad([x, 0, -1.4], [x, 0, 1.6], [x, 2.12, 1.6], [x, 0.25, -1.4], 'liso', W2);
    }
    cuad([xa, 0, -1.4], [xb, 0, -1.4], [xb, 0.25, -1.4], [xa, 0.25, -1.4], 'liso', W2);
    inclinado(xa, xb, 0.25, -1.4, 2.12, 1.6, 'liso', W2);
    const xm = (xa + xb) / 2;
    for (let i = 0; i <= 6; i++) {
      const t = i / 6, z = -1.34 + t * 2.88, y = 0.25 + (z + 1.4) / 3 * 1.87;
      caja(xm - 0.025, xm + 0.025, y - 0.08, y + 0.9, z - 0.025, z + 0.025, 'metal', BRONCE);
    }
    for (const d of [0.45, 0.86]) {
      inclinado(xm - 0.04, xm + 0.04, 0.25 + d + 0.05, -1.4, 2.12 + d + 0.05, 1.6, 'metal', BRONCE);
      for (const s of [-0.04, 0.04]) {
        cuad([xm + s, 0.25 + d - 0.02, -1.4], [xm + s, 2.12 + d - 0.02, 1.6],
             [xm + s, 2.12 + d + 0.05, 1.6], [xm + s, 0.25 + d + 0.05, -1.4], 'metal', BRONCE);
      }
    }
  }
  // terrace railing to the right of the stair
  baranda('frente', 12.95, 18.0, 2.0, 1.08, { alto: 0.9, color: BRONCE, cada: 0.6 });
  caja(12.95, 18.0, 2.42, 2.48, 1.06, 1.1, 'metal', BRONCE);
  aviso('frente', 14.9, 16.2, 1.0, 1.45, 0.98, 'EDIFICIO', { fondo: 0x8c7a66, tinta: 0x2f261e });

  // ---------- Rear facade (inferred) ----------
  for (let f = 0; f < 4; f++) {
    const y0 = Y0 + 1.2 + f * H, y1 = y0 + 1.45;
    ventana('fondo', 0.8, 2.6, y0, y1, 22, { vidrio: 0x5a5653, marco: MARCO, nx: 2 });
    ventana('fondo', 3.3, 5.1, y0, y1, 22, { vidrio: 0x6a645e, marco: MARCO, nx: 2 });
    ventana('fondo', 6.5, 8.3, y0, y1, 24, { vidrio: 0x55514e, marco: MARCO, nx: 2 });
    ventana('fondo', 9.6, 13.2, y0, y1, 24, { vidrio: 0x66605a, marco: MARCO, nx: 3 });
    ventana('fondo', 14.6, 17.2, y0, y1, 24, { vidrio: 0x55514e, marco: MARCO, nx: 2 });
  }
  ventana('fondo', 1.0, 4.8, 2.6, 4.1, 22, { vidrio: 0x4a4745, marco: MARCO, nx: 3 });
  ventana('fondo', 7.0, 11.0, 2.6, 4.1, 24, { vidrio: 0x4a4745, marco: MARCO, nx: 3 });
  ventana('fondo', 12.5, 16.8, 2.6, 4.1, 24, { vidrio: 0x4a4745, marco: MARCO, nx: 3 });
  ventana('fondo', 10.5, 16.0, 16.1, 17.05, 20, { vidrio: 0x4a4745, marco: MARCO, nx: 4 });
  // Left and right sides remain blank white party walls
}
