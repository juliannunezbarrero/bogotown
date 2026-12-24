export const medidas = { ancho: 12, fondo: 14.5, alto: 13.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0x8f3b37, ROJO2 = 0x732e2c, LAD = 0x9c7450, LAD2 = 0x8a6547;
  const MARCO = 0x5a4a38, VID = 0x35424a, REJA = 0xb9b7ae, NEGRO = 0x1d1d1f, GRIS = 0x8b8982;
  const Z = 14.3;    // back wall
  const ZI = 0.35;   // wall of the two left bays (recessed in the red frame)
  const ZG = 0.8;    // ground floor shopfront line
  const XB = 7.85;   // start of the brick section
  const Y1 = 3.65;   // top of ground floor
  const YT = 11.0;   // underside of the eave

  // ---------- Volumes ----------
  caja(0, 12, 0, Y1, ZG, Z, 'concreto', 0x77736b);
  caja(0, XB, Y1, YT, ZI, Z, 'ladrillo', LAD);
  caja(XB, 12, Y1, YT, 0, Z, 'ladrillo', LAD);
  // soffits over the recessed ground floor
  cuad([0, Y1, ZI], [XB, Y1, ZI], [XB, Y1, ZG], [0, Y1, ZG], 'liso', 0x5b5852);
  cuad([XB, Y1, 0], [12, Y1, 0], [12, Y1, ZG], [XB, Y1, ZG], 'liso', 0x5b5852);

  // ---------- Eave, parapet and roof ----------
  caja(0, 12, YT, 11.35, -0.6, 0.5, 'liso', ROJO2);
  cuad([0, YT, -0.6], [12, YT, -0.6], [12, YT, 0.5], [0, YT, 0.5], 'liso', 0x5e2927);
  inclinado(0, 12, 11.35, -0.6, 11.75, -0.1, 'liso', ROJO);
  for (const x of [0, 12]) {
    cuad([x, 11.35, -0.6], [x, 11.35, -0.1], [x, 11.75, -0.1], [x, 11.55, -0.35], 'liso', ROJO);
  }
  caja(0, 12, 11.35, 11.75, -0.1, 0.25, 'liso', ROJO);
  caja(0, 0.2, YT, 11.6, 0.5, Z, 'ladrillo', LAD2);
  caja(11.8, 12, YT, 11.6, 0.5, Z, 'ladrillo', LAD2);
  caja(0.2, 11.8, YT, 11.6, Z - 0.2, Z, 'ladrillo', LAD2);
  techo(0.2, 11.8, 0.25, Z - 0.2, 11.06, 'concreto', 0x74716b);
  // small end block on the right corner
  caja(10.9, 11.9, 11.7, 11.92, -0.1, 0.6, 'ladrillo', 0x7a4a3c);
  caja(10.9, 11.9, YT, 11.7, 0.25, 0.6, 'ladrillo', 0x7a4a3c);
  // stair head and tank at the back
  caja(4.6, 7.4, YT, 12.9, 9.2, 12.2, 'ladrillo', LAD2);
  caja(4.5, 7.5, 12.9, 13.02, 9.1, 12.3, 'concreto', GRIS);
  pano('frente', 5.5, 6.4, 11.08, 12.75, 9.18, 'metal', 0x5d6062);
  // antenna with dish
  caja(7.98, 8.04, YT, 13.15, 0.8, 0.86, 'metal', 0x8d9092);
  caja(7.7, 8.32, 12.05, 12.1, 0.8, 0.86, 'metal', 0x8d9092);
  for (let k = 0; k < 4; k++) {
    const a = k * Math.PI / 4, b = a + Math.PI / 4, r = 0.33, cx = 7.95, cy = 12.7;
    cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), 0.78],
         [cx + r * Math.cos(b), cy + r * Math.sin(b), 0.78],
         [cx - r * Math.cos(a), cy - r * Math.sin(a), 0.78],
         [cx - r * Math.cos(b), cy - r * Math.sin(b), 0.78], 'metal', 0xa9adb0);
  }

  // ---------- Red frame of the left bays ----------
  caja(0, 0.2, Y1, YT, 0, ZI, 'ladrillo', LAD2);
  caja(3.78, 4.12, 5.75, YT, -0.1, ZI, 'liso', ROJO);
  caja(3.8, 4.1, Y1, 5.75, 0.05, ZI, 'liso', 0x6e6a64);
  caja(0.2, XB, 5.75, 6.25, -0.05, ZI, 'liso', ROJO);
  cuad([0.2, 5.75, -0.05], [XB, 5.75, -0.05], [XB, 5.75, ZI], [0.2, 5.75, ZI], 'liso', ROJO2);
  caja(0.2, XB, 8.45, 8.72, 0, ZI, 'liso', ROJO);
  cuad([0.2, 8.45, 0], [XB, 8.45, 0], [XB, 8.45, ZI], [0.2, 8.45, ZI], 'liso', ROJO2);
  caja(0.2, XB, 10.86, YT, 0.05, ZI, 'liso', ROJO2);

  const bahias = [[0.3, 3.72], [4.2, 7.72]];
  bahias.forEach(([a, b], i) => {
    // brick spandrels and red sills
    caja(a - 0.1, b + 0.08, 6.25, 6.86, 0.12, ZI, 'ladrillo', LAD);
    caja(a - 0.1, b + 0.08, 6.86, 7.0, -0.08, ZI, 'liso', ROJO);
    caja(a - 0.1, b + 0.08, 8.72, 9.42, 0.12, ZI, 'ladrillo', LAD);
    caja(a - 0.1, b + 0.08, 9.42, 9.56, -0.08, ZI, 'liso', ROJO);
    // windows: narrow / wide / narrow
    const w = b - a, c1 = a + w * 0.19, c2 = b - w * 0.19;
    const pisos = [[7.0, 8.45, i ? 0x3b4648 : 0x2f5566], [9.56, 10.86, i ? 0x4b5558 : VID]];
    for (const [y0, y1, v] of pisos) {
      ventana('frente', a, c1, y0, y1, ZI, {vidrio: v, marco: MARCO, grosor: 0.06});
      ventana('frente', c1, c2, y0, y1, ZI, {vidrio: v, marco: MARCO, grosor: 0.06, nx: i ? 1 : 2});
      ventana('frente', c2, b, y0, y1, ZI, {vidrio: v, marco: MARCO, grosor: 0.06});
    }
    // second floor: window strip with security grille
    caja(a - 0.1, b + 0.08, Y1, 4.12, 0.1, ZI, 'liso', 0x6b6862);
    ventana('frente', a, b, 4.12, 5.75, ZI, {vidrio: 0x39444b, marco: 0x6b6458, nx: 4});
    const n = 24;
    for (let k = 0; k <= n; k++) {
      const x = a + 0.03 + (w - 0.06) * k / n;
      caja(x - 0.013, x + 0.013, 4.12, 5.75, 0.13, 0.16, 'metal', REJA);
    }
    for (const y of [4.3, 4.92, 5.5]) {
      caja(a, b, y, y + 0.03, 0.12, 0.17, 'metal', REJA);
    }
  });

  // ---------- Brick section windows ----------
  const alfeizar = (a, b, y) => caja(a - 0.08, b + 0.08, y - 0.17, y, -0.16, 0, 'liso', ROJO);
  const grandes = [[4.2, 5.75], [6.98, 8.4], [9.55, 10.82]];
  grandes.forEach(([y0, y1], i) => {
    alfeizar(8.5, 9.95, y0);
    ventana('frente', 8.5, 9.95, y0, y1, 0, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: i ? 2 : 3});
    if (i === 0) {
      for (let k = 0; k <= 10; k++) {
        const x = 8.53 + 1.39 * k / 10;
        caja(x - 0.012, x + 0.012, y0, y1, -0.12, -0.09, 'metal', 0x9c9a92);
      }
      caja(8.5, 9.95, 4.75, 4.78, -0.12, 0, 'metal', 0x9c9a92);
      caja(8.5, 9.95, 5.3, 5.33, -0.12, 0, 'metal', 0x9c9a92);
    }
  });
  // open casement with yellow poster on the third floor
  cuad([9.93, 7.02, -0.02], [10.12, 7.02, -0.5], [10.12, 8.36, -0.5], [9.93, 8.36, -0.02], 'liso', 0x55502c);
  cuad([8.52, 7.02, -0.02], [8.42, 7.02, -0.4], [8.42, 8.36, -0.4], [8.52, 8.36, -0.02], 'vidrio', VID);

  const chicas = [[4.95, 5.7], [7.6, 8.38], [10.12, 10.8]];
  chicas.forEach(([y0, y1], i) => {
    alfeizar(10.8, 11.4, y0);
    ventana('frente', 10.8, 11.4, y0, y1, 0, {vidrio: i ? 0x4c5558 : 0x23282b, marco: MARCO, grosor: 0.05});
  });
  // tilted open sash
  cuad([10.83, 5.68, -0.05], [11.37, 5.68, -0.05], [11.37, 5.08, -0.36], [10.83, 5.08, -0.36], 'vidrio', 0xa9b0b0);
  // downpipe on the right edge
  caja(11.88, 11.96, Y1, YT, -0.08, 0, 'metal', 0x3a3532);

  // ---------- Upper floor signs ----------
  caja(1.0, 2.95, 5.6, 6.42, -0.13, -0.05, 'liso', 0xd9d6d8);
  aviso('frente', 1.0, 2.95, 5.6, 6.42, -0.14, 'Master Cut', {fondo: 0xe4e1e4, tinta: 0x4a4560});
  caja(4.65, 7.35, 6.22, 6.74, -0.13, 0.12, 'liso', 0xd8d8c8);
  aviso('frente', 5.2, 7.35, 6.22, 6.74, -0.14, 'LEOPARD SYSTEM', {fondo: 0xe9e8d2, tinta: 0x20241c});
  aviso('frente', 4.65, 5.2, 6.22, 6.74, -0.14, 'LS', {fondo: 0xd8d32c, tinta: 0x1b1b1b});
  aviso('frente', 4.95, 6.95, 7.3, 8.3, 0.26, 'PORTATILES', {fondo: 0x35454f, tinta: 0xcfd6da});
  aviso('frente', 4.24, 4.84, 8.08, 8.42, 0.26, 'COMPRA Y VENTA', {fondo: 0xe3d92f, tinta: 0x1a1a1a});
  aviso('frente', 4.3, 4.78, 7.05, 8.04, 0.26, 'LEOPARD', {fondo: 0xc9c034, tinta: 0x1a1a1a});
  aviso('frente', 7.08, 7.7, 8.08, 8.42, 0.26, 'SERVICIO TECNICO', {fondo: 0xe3d92f, tinta: 0x1a1a1a});
  caja(7.74, 8.16, 6.98, 8.2, -0.16, 0, 'liso', 0xd8cd2a);
  aviso('frente', 7.74, 8.16, 6.98, 8.2, -0.17, 'RAM USB', {fondo: 0xe3d92f, tinta: 0x1a1a1a});

  // ---------- Ground floor ----------
  // piers
  for (const [a, b, c] of [[0, 0.22, 0x5a4b40], [3.72, 4.0, 0x3b3836], [7.7, 8.0, 0x8b867c], [11.78, 12, 0x8a7a68]]) {
    caja(a, b, 0, Y1, a > 7.5 ? 0.05 : ZI, ZG, 'concreto', c);
  }
  caja(0, 12, 0, 0.12, 0.3, ZG, 'concreto', 0x6d6a64);

  // JR Bar: dark front, sign and black awning
  pano('frente', 0.22, 3.72, 0.12, Y1, ZG - 0.02, 'liso', NEGRO);
  ventana('frente', 0.35, 1.55, 0.7, 2.55, ZG - 0.03, {vidrio: 0x1b2023, marco: 0x2b2725, nx: 2});
  ventana('frente', 1.7, 2.6, 0.12, 2.55, ZG - 0.03, {vidrio: 0x15191b, marco: 0x2b2725});
  ventana('frente', 2.72, 3.65, 0.7, 2.55, ZG - 0.03, {vidrio: 0x1b2023, marco: 0x2b2725});
  caja(0.22, 3.72, 2.62, 3.2, 0.5, ZG, 'liso', 0x211d1c);
  aviso('frente', 0.9, 2.9, 2.66, 3.16, 0.49, 'JR BAR', {fondo: 0x211d1c, tinta: 0xe0b878});
  inclinado(0, 3.9, 3.2, -1.4, 3.75, 0.1, 'liso', 0x2c2c2f);
  caja(0, 3.9, 3.66, 3.76, 0.05, ZI, 'metal', 0x2a2a2c);
  cuad([0, 3.2, -1.4], [3.9, 3.2, -1.4], [3.9, 2.98, -1.4], [0, 2.98, -1.4], 'liso', 0x232326);
  for (const x of [0.02, 3.84]) {
    caja(x, x + 0.05, 0, 3.22, -1.4, -1.35, 'metal', 0x2a2a2c);
  }

  // Papeleria
  caja(3.95, XB, 2.85, 3.62, 0.02, ZG, 'liso', 0xc9d3da);
  aviso('frente', 3.95, 6.1, 2.85, 3.62, 0.01, 'PAPELERÍA', {fondo: 0xc4d4e0, tinta: 0x24487c});
  aviso('frente', 6.1, 7.25, 2.85, 3.62, 0.01, 'FOTOCOPIAS', {fondo: 0x4f83b5, tinta: 0xe8eef2});
  aviso('frente', 7.25, XB, 2.85, 3.62, 0.01, '€', {fondo: 0x1f4b8c, tinta: 0xf2f2f2});
  caja(4.0, 7.7, 2.4, 2.85, 0.5, ZG, 'metal', 0x2f6b4a);
  for (let k = 1; k < 5; k++) {
    caja(4.0, 7.7, 2.4 + k * 0.09, 2.42 + k * 0.09, 0.48, 0.5, 'metal', 0x24553a);
  }
  caja(4.0, 4.75, 0, 2.4, 0.55, ZG, 'liso', 0x4d7355);
  ventana('frente', 4.8, 5.75, 0.12, 2.4, ZG, {vidrio: 0x1f2629, marco: 0x55595a});
  ventana('frente', 5.8, 7.15, 0.5, 2.4, ZG, {vidrio: 0x51656b, marco: 0xa8aaa8, nx: 2, ny: 3});
  caja(5.8, 7.15, 0, 0.5, 0.6, ZG, 'liso', 0xb9b8b2);
  caja(7.2, 7.68, 0.12, 2.3, 0.6, ZG, 'liso', 0xd4d6d4);
  aviso('frente', 7.2, 7.68, 0.5, 2.2, 0.59, 'COPIAS', {fondo: 0xdfe2e2, tinta: 0x34404a});

  // San Renzzo
  caja(XB + 0.05, 12, 2.85, 3.45, -0.14, ZG, 'liso', 0xd9832c);
  cuad([XB + 0.05, 2.85, -0.14], [12, 2.85, -0.14], [12, 2.85, ZG], [XB + 0.05, 2.85, ZG], 'liso', 0x6b5a48);
  aviso('frente', XB + 0.05, 11.0, 3.06, 3.45, -0.15, 'SAN RENZZO', {fondo: 0xe08a2c, tinta: 0xf5e3c4});
  aviso('frente', XB + 0.05, 11.0, 2.85, 3.06, -0.15, 'PASTELERIA - PANADERIA Y CAFETERIA', {fondo: 0xc9482c, tinta: 0xf5e6b8});
  pano('frente', 11.0, 12, 2.85, 3.45, -0.15, 'liso', 0xe0a02c);
  for (let k = 0; k < 4; k++) {
    const x = 11.08 + k * 0.22;
    cuad([x, 2.88, -0.16], [x + 0.12, 2.88, -0.16], [x + 0.22, 3.36 - k * 0.07, -0.16], [x + 0.08, 3.4 - k * 0.07, -0.16], 'liso', 0x2c2f6b);
  }
  pano('frente', 8.0, 11.78, 0.12, 2.85, ZG - 0.02, 'liso', 0x2a2725);
  ventana('frente', 8.08, 9.35, 0.12, 2.7, ZG - 0.03, {vidrio: 0x2c3a38, marco: 0x4a4d4b, nx: 2});
  caja(9.4, 9.58, 0, 2.85, 0.2, ZG, 'concreto', 0x6d675f);
  ventana('frente', 9.62, 10.45, 0.12, 2.7, ZG - 0.03, {vidrio: 0x14181a, marco: 0x34302c});
  caja(10.48, 10.62, 0, 2.85, 0.2, ZG, 'concreto', 0x6d675f);
  // white grille door on the right
  for (let k = 0; k <= 9; k++) {
    const x = 10.66 + k * 0.12;
    caja(x, x + 0.03, 0, 2.85, 0.3, 0.34, 'metal', 0xb5b2a8);
  }
  for (const y of [0.12, 0.95, 1.85, 2.7]) {
    caja(10.62, 11.78, y, y + 0.05, 0.29, 0.35, 'metal', 0xb5b2a8);
  }

  // ---------- Back facade (inferred) ----------
  for (const y of [3.6, 6.2, 8.75]) {
    caja(0, 12, y, y + 0.2, Z, Z + 0.06, 'concreto', GRIS);
  }
  for (const y of [4.6, 7.2, 9.6]) {
    rejilla(0.6, 11.4, y, y + 1.25, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, Z, {vidrio: VID, marco: MARCO, nx: 2});
    }, {margenX: 0.45, margenY: 0});
  }
  ventana('fondo', 1.2, 4.2, 1.2, 2.5, Z, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 7.6, 10.6, 1.2, 2.5, Z, {vidrio: VID, marco: MARCO, nx: 3});
  pano('fondo', 5.4, 6.4, 0, 2.2, Z + 0.02, 'metal', 0x55585a);

  // ---------- Party walls: brick skin over the ground floor ----------
  caja(0, 0.1, 0, Y1, ZG - 0.02, Z, 'ladrillo', LAD2);
  caja(11.9, 12, 0, Y1, ZG - 0.02, Z, 'ladrillo', LAD2);
}
