export const medidas = { ancho: 5.8, fondo: 7.1, alto: 4.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x59616d, GRIS2 = 0x6b7480, OSC = 0x3f464f, NEGRO = 0x1d1e21;
  const REJA = 0x15161a, LADR = 0x9a5a41, CREMA = 0xe6dfc0, BLANCO = 0xe9ebe8;
  const VID = 0x2a343b, VERDE = 0x35a34a;

  // ---------- Main volume, behind the street screen ----------
  caja(0, 5.8, 0, 3.0, 0.6, 7.1, 'concreto', 0x646a70);
  // parapets
  caja(0, 0.16, 3.0, 3.25, 0.6, 7.1, 'concreto', GRIS);
  caja(5.64, 5.8, 3.0, 3.25, 0.6, 7.1, 'concreto', NEGRO);
  caja(0.16, 5.64, 3.0, 3.25, 6.94, 7.1, 'concreto', GRIS);
  // low-pitched sheet roof with ribs
  inclinado(0.16, 5.64, 3.2, 0.6, 3.03, 6.94, 'metal', 0x8b9094);
  for (let i = 0; i < 10; i++) {
    const x = 0.45 + i * 0.54;
    cuad([x, 3.225, 0.6], [x + 0.06, 3.225, 0.6], [x + 0.06, 3.055, 6.94], [x, 3.055, 6.94], 'metal', 0x747a7f);
  }

  // ---------- Grey screen wall (left) ----------
  caja(0, 0.45, 0, 2.55, 0, 0.6, 'liso', GRIS);
  caja(2.3, 2.55, 0, 2.55, 0, 0.6, 'liso', GRIS);
  caja(3.1, 3.5, 0, 2.55, 0, 0.6, 'liso', GRIS);
  caja(0, 3.5, 2.55, 3.2, 0, 0.6, 'liso', GRIS);
  // cornice and mouldings
  caja(0, 3.5, 3.2, 3.36, -0.12, 0.62, 'liso', GRIS2);
  caja(0, 3.5, 3.08, 3.2, -0.06, 0.02, 'liso', OSC);
  caja(0, 3.5, 2.55, 2.63, -0.05, 0.02, 'liso', GRIS2);
  // pilaster plinths, capitals and block joints
  const pil = [[0, 0.45], [2.3, 2.55], [3.1, 3.5]];
  for (const [a, b] of pil) {
    caja(a, b, 0, 0.35, -0.06, 0.02, 'liso', OSC);
    caja(a, b, 2.4, 2.55, -0.05, 0.02, 'liso', GRIS2);
    for (let k = 0; k < 6; k++) {
      const y = 0.68 + k * 0.32;
      pano('frente', a, b, y, y + 0.02, -0.006, 'liso', OSC);
    }
  }
  // battered inner edge of the left pilaster
  cuad([0.45, 0, 0.02], [0.72, 0, 0.02], [0.45, 2.55, 0.02], [0.45, 2.55, 0.02], 'liso', GRIS);
  cuad([0.72, 0, 0.02], [0.72, 0, 0.6], [0.45, 2.55, 0.6], [0.45, 2.55, 0.02], 'liso', OSC);

  // dark glazing behind the railings
  ventana('frente', 0.75, 2.28, 0.4, 2.5, 0.6, {vidrio: VID, marco: 0x24272b, nx: 3, ny: 2});
  ventana('frente', 2.58, 3.07, 0.4, 2.5, 0.6, {vidrio: VID, marco: 0x24272b, nx: 1, ny: 2});

  // iron railings
  const reja = (a, b, n, alto, z) => {
    for (let i = 0; i < n; i++) {
      const x = a + (b - a) * (i + 0.5) / n;
      caja(x - 0.013, x + 0.013, 0, alto, z, z + 0.026, 'metal', REJA);
    }
    for (const y of [0.12, 0.95, 1.75]) caja(a, b, y, y + 0.05, z - 0.01, z + 0.036, 'metal', REJA);
  };
  reja(0.45, 2.3, 15, 2.56, 0.18);
  reja(2.55, 3.1, 5, 2.56, 0.18);

  // AUTO LAVADO ECO banner
  caja(1.0, 2.32, 1.45, 2.72, -0.09, 0.02, 'liso', BLANCO);
  aviso('frente', 1.1, 2.22, 2.52, 2.67, -0.1, 'WATERLESS', {fondo: BLANCO, tinta: VERDE});
  aviso('frente', 1.1, 2.22, 2.2, 2.52, -0.1, 'AUTO', {fondo: BLANCO, tinta: VERDE});
  aviso('frente', 1.03, 2.29, 1.9, 2.2, -0.1, 'LAVADO', {fondo: BLANCO, tinta: VERDE});
  aviso('frente', 1.1, 2.22, 1.58, 1.9, -0.1, 'ECO', {fondo: BLANCO, tinta: VERDE});
  pano('frente', 1.25, 2.07, 1.51, 1.54, -0.1, 'liso', VERDE);

  // ---------- Black arched portal (right) ----------
  caja(3.5, 3.78, 0, 2.85, -0.05, 0.6, 'liso', NEGRO);
  caja(5.5, 5.8, 0, 2.85, -0.05, 0.6, 'liso', NEGRO);
  caja(3.5, 5.8, 2.85, 3.3, -0.05, 0.6, 'liso', NEGRO);
  caja(3.5, 3.82, 0, 0.3, -0.09, 0.0, 'liso', 0x2b2d31);
  caja(5.46, 5.8, 0, 0.3, -0.09, 0.0, 'liso', 0x2b2d31);
  // arch
  const N = 16, xa = 3.78, xb = 5.5, xm = (xa + xb) / 2, r = (xb - xa) / 2;
  const arco = x => {
    const t = (x - xm) / r;
    return 2.12 + 0.66 * Math.sqrt(Math.max(0, 1 - t * t));
  };
  for (let i = 0; i < N; i++) {
    const x0 = xa + (xb - xa) * i / N, x1 = xa + (xb - xa) * (i + 1) / N;
    const y0 = arco(x0), y1 = arco(x1);
    cuad([x0, y0, -0.05], [x1, y1, -0.05], [x1, 2.86, -0.05], [x0, 2.86, -0.05], 'liso', NEGRO);
    cuad([x0, y0, -0.05], [x1, y1, -0.05], [x1, y1, 0.6], [x0, y0, 0.6], 'liso', 0x2b2d31);
    cuad([x0, y0, -0.056], [x1, y1, -0.056], [x1, y1 + 0.05, -0.056], [x0, y0 + 0.05, -0.056], 'liso', 0x44474d);
  }

  // booth with white-framed window and notices
  caja(3.78, 4.72, 0, 2.3, 0.42, 0.62, 'liso', 0x26282c);
  ventana('frente', 3.98, 4.58, 1.25, 2.05, 0.42, {vidrio: 0x46545c, marco: BLANCO, grosor: 0.08, nx: 2, ny: 1});
  caja(3.92, 4.64, 1.17, 1.25, 0.32, 0.44, 'liso', BLANCO);
  caja(4.06, 4.52, 0.5, 1.08, 0.39, 0.43, 'liso', CREMA);
  aviso('frente', 4.09, 4.49, 0.84, 1.04, 0.38, 'CAR WASH', {fondo: CREMA, tinta: 0x2a2a2a});
  aviso('frente', 4.09, 4.49, 0.58, 0.76, 0.38, 'PREMIUM', {fondo: CREMA, tinta: 0x8a6a20});

  // entrance gate, glazed darkness behind
  ventana('frente', 4.78, 5.46, 0.08, 2.35, 0.6, {vidrio: VID, marco: REJA, nx: 1, ny: 2});
  for (let i = 0; i < 7; i++) {
    const x = 4.77 + i * 0.112;
    caja(x - 0.013, x + 0.013, 0, Math.min(arco(x) + 0.03, 2.8), 0.25, 0.276, 'metal', REJA);
  }
  for (const y of [0.1, 1.0, 2.05]) caja(4.72, 5.5, y, y + 0.05, 0.24, 0.286, 'metal', REJA);
  caja(4.7, 4.76, 0, 2.7, 0.22, 0.44, 'metal', REJA);

  // yellow strip sign
  caja(3.62, 5.68, 2.87, 3.22, -0.13, 0, 'liso', 0xe5d98f);
  aviso('frente', 3.66, 5.64, 2.9, 3.19, -0.14, 'LAVADO EN 20 MINUTOS', {fondo: 0xe5d98f, tinta: 0x25251f});

  // main sign board on top of the portal
  caja(3.5, 5.72, 3.28, 4.4, -0.2, 0.12, 'liso', 0x17191d);
  aviso('frente', 3.56, 5.66, 3.98, 4.34, -0.21, 'WASH STATION', {fondo: 0x17191d, tinta: 0x2f7fe0});
  aviso('frente', 3.8, 5.42, 3.66, 3.98, -0.21, 'Car Wash', {fondo: 0x17191d, tinta: 0xf0ead8});
  aviso('frente', 3.6, 5.62, 3.36, 3.64, -0.21, 'PREMIUM SERVICE', {fondo: 0x17191d, tinta: 0xf09a2c});
  // rear braces of the board
  for (const x of [3.8, 4.6, 5.4]) {
    cuad([x, 4.2, 0.12], [x + 0.06, 4.2, 0.12], [x + 0.06, 3.3, 0.55], [x, 3.3, 0.55], 'metal', 0x3a3d42);
  }

  // ---------- Left side: brick party wall ----------
  pano('izq', 0.62, 7.1, 0, 2.98, 0, 'ladrillo', LADR);

  // ---------- Right side: blank dark painted wall ----------
  pano('der', 0.62, 7.1, 0, 2.98, 5.8, 'liso', 0x34373c);

  // ---------- Back ----------
  pano('fondo', 0, 5.8, 0, 2.98, 7.1, 'ladrillo', LADR);
}
