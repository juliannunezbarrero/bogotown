export const medidas = { ancho: 12, fondo: 35.5, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x7b4938, YEL = 0xb9a064, CONC = 0x81766a, DARKC = 0x5d5048;
  const WHITE = 0xd9d9d4, GLASS = 0x36434a, FRAME = 0x77736b, DARK = 0x25282a, STEP = 0x968b7d;
  const STEEL = 0xa5a8a8, SIDE = 0x8b8073;

  // ---------- main volumes ----------
  caja(0, 12, 0, 5.5, 2.6, 24, 'concreto', SIDE);
  caja(0, 12, 5.5, 11, 0.3, 24, 'concreto', SIDE);
  caja(0, 12, 5.5, 11, 0, 0.3, 'ladrillo', BRICK);
  // low rear volume
  caja(0, 12, 0, 5.6, 24, 35.5, 'ladrillo', BRICK);
  techo(0.2, 11.8, 24.1, 35.3, 5.63, 'concreto', 0x77736c);
  caja(0, 0.2, 5.6, 6.2, 24, 35.5, 'concreto', SIDE);
  caja(11.8, 12, 5.6, 6.2, 24, 35.5, 'concreto', SIDE);
  caja(0.2, 11.8, 5.6, 6.2, 35.3, 35.5, 'concreto', SIDE);

  // ---------- raised ground floor, left: white frame, stairs, entrance ----------
  caja(0, 1.6, 0, 5.5, 0, 2.6, 'liso', WHITE);
  caja(0, 1.6, 0, 1.95, -0.04, 0, 'concreto', 0x6b655d);
  ventana('frente', 0.25, 1.45, 2.5, 4.8, 0, {vidrio: GLASS, marco: 0xc9cac6, nx: 3, ny: 2});
  aviso('frente', 0.55, 1.3, 2.65, 3.7, -0.09, 'ARRIENDO', {fondo: 0xe4e2dc, tinta: 0x4a3558});
  // white lintel over the entrance
  caja(0, 6.1, 4.9, 5.5, -0.12, 2.6, 'liso', WHITE);
  cuad([1.6, 4.89, -0.12], [6.1, 4.89, -0.12], [6.1, 4.89, 2.6], [1.6, 4.89, 2.6], 'liso', 0xb9b8b2);
  // stairs
  for (let i = 0; i < 11; i++) {
    const z = -1.4 + i * 0.28, h = (i + 1) * 0.19;
    caja(1.7, 4.3, 0, h, z, z + 0.3, 'concreto', STEP);
    pano('frente', 1.7, 4.3, h - 0.05, h, z - 0.006, 'liso', 0xb3a999);
  }
  caja(1.6, 4.3, 0, 2.1, 1.68, 2.6, 'concreto', STEP);
  // landing and semi-basement restaurant to the right of the stairs
  caja(4.3, 6.1, 0, 2.1, 0.1, 2.6, 'concreto', 0x55504a);
  caja(4.3, 6.1, 1.95, 2.2, -0.05, 0.1, 'liso', WHITE);
  ventana('frente', 4.42, 6.0, 0.15, 1.9, 0.1, {vidrio: 0x20282c, marco: DARK, nx: 2});
  // stair handrails
  for (const x of [1.72, 4.26]) {
    for (const d of [0.95, 0.5]) {
      cuad([x, 0.15 + d, -1.38], [x, 2.1 + d, 1.5], [x, 2.17 + d, 1.5], [x, 0.22 + d, -1.38], 'metal', STEEL);
      cuad([x - 0.03, 0.22 + d, -1.38], [x + 0.03, 0.22 + d, -1.38], [x + 0.03, 2.17 + d, 1.5], [x - 0.03, 2.17 + d, 1.5], 'metal', STEEL);
    }
    for (let i = 0; i < 11; i += 2) {
      const z = -1.37 + i * 0.28, h = (i + 1) * 0.19;
      caja(x - 0.025, x + 0.025, h - 0.02, h + 0.97, z, z + 0.05, 'metal', STEEL);
    }
  }
  baranda('frente', 4.3, 6.1, 2.2, 0, {alto: 1.05, color: STEEL, cada: 0.3});
  caja(4.32, 6.05, 2.2, 3.25, -0.05, 0.02, 'liso', 0x315c27);
  aviso('frente', 4.34, 6.03, 2.23, 3.22, -0.07, "Valluno's", {fondo: 0x315c27, tinta: 0xe3dc72});
  // recessed entrance glazing
  ventana('frente', 1.7, 3.1, 2.15, 4.8, 2.6, {vidrio: 0x273238, marco: 0x555653, nx: 2});
  ventana('frente', 3.15, 4.6, 2.15, 4.8, 2.6, {vidrio: 0x1f292e, marco: 0x555653, nx: 2, ny: 2});
  ventana('frente', 4.65, 6.0, 2.15, 4.8, 2.6, {vidrio: 0x273238, marco: 0x555653, nx: 2});
  aviso('frente', 5.35, 5.85, 5.05, 5.35, -0.14, '75-81', {fondo: WHITE, tinta: 0x222222});

  // ---------- right shop: projecting box over the semi-basement ----------
  caja(6.1, 12, 2.05, 5.5, -0.7, 2.6, 'liso', WHITE);
  cuad([6.1, 2.04, -0.7], [12, 2.04, -0.7], [12, 2.04, 2.6], [6.1, 2.04, 2.6], 'liso', 0x8d8a84);
  techo(6.1, 12, -0.7, 0, 5.51, 'concreto', DARKC);
  caja(6.1, 12, 0, 2.05, 0.8, 2.6, 'concreto', 0x4b4a47);
  caja(6.1, 6.3, 0, 2.05, -0.1, 0.8, 'concreto', 0x55514b);
  caja(11.75, 12, 0, 2.05, -0.5, 0.8, 'liso', WHITE);
  ventana('frente', 6.4, 8.0, 0.08, 1.98, 0.8, {vidrio: 0x20292d, marco: DARK, nx: 2});
  caja(8.05, 9.8, 0, 2.0, 0.72, 0.8, 'metal', 0x7b8482);
  ventana('frente', 8.15, 9.7, 0.08, 1.95, 0.72, {vidrio: 0x465552, marco: 0x929995, nx: 2});
  ventana('frente', 9.9, 11.65, 0.08, 1.98, 0.8, {vidrio: 0x20292d, marco: DARK, nx: 3});
  // display windows
  const sx = [6.25, 7.65, 9.1, 10.5, 11.88];
  for (let i = 0; i < 4; i++) {
    ventana('frente', sx[i], sx[i + 1], 2.78, 4.92, -0.7, {vidrio: 0x4b4640, marco: 0xb8b6ae, grosor: 0.05});
  }
  ventana('izq', -0.6, 0, 2.78, 4.92, 6.1, {vidrio: GLASS, marco: 0xb8b6ae, grosor: 0.05});
  ventana('der', -0.6, -0.05, 2.78, 4.92, 11.94, {vidrio: GLASS, marco: 0xb8b6ae, grosor: 0.05, saliente: 0.05});
  aviso('frente', 6.35, 6.85, 2.9, 3.9, -0.78, 'SALE', {fondo: 0xb63b42, tinta: 0xf1e9df});
  aviso('frente', 10.75, 11.55, 2.9, 3.85, -0.78, 'OFERTA', {fondo: 0xb84a4c, tinta: 0xf1e9df});
  // shop signs
  caja(6.1, 12, 4.98, 5.58, -0.82, -0.7, 'liso', 0x1d1b1c);
  aviso('frente', 6.6, 11.2, 5.0, 5.56, -0.835, 'Abdulah Fashion', {fondo: 0x1d1b1c, tinta: 0xe8e4da});
  pano('frente', 11.2, 11.95, 5.0, 5.56, -0.835, 'liso', 0x6d2b32);
  caja(6.1, 12, 2.02, 2.72, -0.78, -0.7, 'liso', WHITE);
  aviso('frente', 6.15, 6.75, 2.15, 2.6, -0.8, '75-79', {fondo: WHITE, tinta: 0x222222});
  aviso('frente', 6.8, 8.35, 2.08, 2.66, -0.8, 'TechCool', {fondo: 0x17191d, tinta: 0xe9edf0});
  aviso('frente', 8.45, 11.4, 2.08, 2.66, -0.8, 'PC & PARTES', {fondo: 0x2b56a5, tinta: 0xf4f6fa});

  // ---------- upper floors ----------
  // ochre vertical panels
  for (const [a, b] of [[0, 1.2], [4.95, 6.25], [10.75, 12]]) {
    caja(a, b, 5.5, 8.15, -0.1, 0, 'liso', YEL);
    caja(a, b, 8.45, 10.95, -0.1, 0, 'liso', YEL);
  }
  // floor beams
  caja(0, 12, 8.15, 8.45, -0.18, 0, 'concreto', CONC);
  caja(0, 6.1, 5.5, 5.62, -0.15, 0, 'concreto', DARKC);
  // windows of both floors
  for (const y of [6.15, 9.0]) {
    const t = y + 1.8;
    ventana('frente', 1.24, 1.72, y, t, 0, {vidrio: GLASS, marco: FRAME, ny: 2, grosor: 0.05});
    ventana('frente', 2.6, 4.8, y, t, 0, {vidrio: GLASS, marco: FRAME, nx: 3});
    caja(2.5, 4.88, y - 0.12, y, -0.14, 0, 'concreto', 0xa09a90);
    ventana('frente', 6.4, 10.65, y, t, 0, {vidrio: GLASS, marco: FRAME, nx: 5});
    // lower opening lights
    caja(6.4, 10.65, y + 0.55, y + 0.6, -0.07, 0, 'metal', FRAME);
    caja(6.3, 10.72, y - 0.12, y, -0.14, 0, 'concreto', 0xa09a90);
  }
  // posters in the second floor windows
  aviso('frente', 6.5, 7.55, 6.95, 7.85, -0.09, 'REPARACION', {fondo: 0x496b91, tinta: 0xf0e9dc});
  aviso('frente', 8.2, 9.75, 7.2, 7.88, -0.09, 'COMPUTADORES', {fondo: 0xd9d6d0, tinta: 0xa63831});
  aviso('frente', 9.95, 10.5, 6.45, 7.5, -0.09, 'SERVICIO', {fondo: 0xd8dde0, tinta: 0x315f93});
  // sign over the beam
  caja(6.4, 9.7, 8.05, 8.55, -0.26, -0.18, 'liso', 0xdededa);
  aviso('frente', 7.4, 9.65, 8.08, 8.52, -0.275, 'TecnoCompos', {fondo: 0xdededa, tinta: 0x4d5356});
  pano('frente', 6.5, 7.3, 8.11, 8.49, -0.275, 'liso', 0x4d8cae);

  // Leon Cueros emblem
  const disc = (r, z, col) => {
    const cx = 5.6, cy = 7.4, n = 24, k = Math.PI * 2 / n;
    const q = i => [cx + r * Math.cos(i * k), cy + r * Math.sin(i * k), z];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], q(i), q(i + 1), q(i + 2), 'liso', col);
  };
  disc(0.53, -0.115, 0x2b2926);
  disc(0.47, -0.125, 0x8b8069);
  disc(0.44, -0.135, 0x2b2926);
  // stylised lion profile
  cuad([5.38, 7.5, -0.145], [5.58, 7.7, -0.145], [5.62, 7.65, -0.145], [5.43, 7.45, -0.145], 'liso', 0xa99c7d);
  cuad([5.58, 7.7, -0.145], [5.82, 7.5, -0.145], [5.77, 7.46, -0.145], [5.59, 7.63, -0.145], 'liso', 0xa99c7d);
  cuad([5.77, 7.48, -0.145], [5.82, 7.48, -0.145], [5.7, 7.12, -0.145], [5.64, 7.14, -0.145], 'liso', 0xa99c7d);
  cuad([5.4, 7.3, -0.145], [5.65, 7.36, -0.145], [5.65, 7.31, -0.145], [5.4, 7.25, -0.145], 'liso', 0xa99c7d);
  aviso('frente', 5.05, 6.15, 6.4, 6.78, -0.115, 'LEÓN', {fondo: YEL, tinta: 0x29231c});
  aviso('frente', 5.05, 6.15, 6.12, 6.39, -0.115, 'CUEROS', {fondo: YEL, tinta: 0x29231c});
  aviso('frente', 5.4, 5.8, 5.75, 5.92, -0.115, '75-81', {fondo: 0x25231f, tinta: 0xe5dfd0});

  // ---------- eave, terrace and set-back top floor ----------
  caja(0, 12, 10.95, 11.4, -0.75, 24, 'concreto', DARKC);
  cuad([0, 10.94, -0.75], [12, 10.94, -0.75], [12, 10.94, 0], [0, 10.94, 0], 'concreto', 0x51453e);
  caja(0, 12, 11.4, 11.52, -0.75, -0.6, 'concreto', 0x9a9184);
  techo(0, 12, -0.6, 24, 11.415, 'concreto', 0x89847b);
  baranda('frente', 0.05, 11.95, 11.5, -0.66, {alto: 0.95, color: 0xc9cac6, cada: 0.2});
  baranda('izq', -0.6, 2.6, 11.4, 0.06, {alto: 1.05, color: 0xc9cac6, cada: 0.25});
  baranda('der', -0.6, 2.6, 11.4, 11.94, {alto: 1.05, color: 0xc9cac6, cada: 0.25});

  caja(0.2, 11.8, 11.4, 13.5, 2.6, 17, 'liso', 0xc9c8c1);
  rejilla(0.5, 11.5, 11.55, 13.2, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.6, {vidrio: 0x56666b, marco: 0xd8d8d2, nx: 2});
  }, {margenX: 0.12, margenY: 0});
  caja(0, 12, 13.5, 13.68, 1.9, 17.2, 'liso', WHITE);
  cuad([0, 13.49, 1.9], [12, 13.49, 1.9], [12, 13.49, 2.6], [0, 13.49, 2.6], 'liso', 0xaaa9a3);
  // low-pitched roof
  inclinado(0.1, 11.9, 13.68, 2.1, 14.15, 9.5, 'metal', 0x9b9e9b);
  inclinado(0.1, 11.9, 14.15, 9.5, 13.68, 17, 'metal', 0x8d908d);
  for (const x of [0.1, 11.9]) {
    cuad([x, 13.68, 2.1], [x, 14.15, 9.5], [x, 13.68, 17], [x, 13.68, 9.5], 'liso', 0xc9c8c1);
  }
  // stairwell and rear parapets
  caja(4.2, 7.8, 11.4, 13.4, 18.5, 22.5, 'ladrillo', BRICK);
  techo(4.2, 7.8, 18.5, 22.5, 13.42, 'concreto', 0x77736c);
  caja(0, 0.18, 11.4, 12, 17.2, 24, 'concreto', SIDE);
  caja(11.82, 12, 11.4, 12, 17.2, 24, 'concreto', SIDE);
  caja(0.18, 11.82, 11.4, 12, 23.82, 24, 'concreto', SIDE);

  // ---------- rear facades (inferred) ----------
  for (const y of [6.7, 9.1]) {
    rejilla(0.6, 11.4, y, y + 1.4, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 24, {vidrio: GLASS, marco: FRAME, nx: 2});
    }, {margenX: 0.35, margenY: 0});
  }
  // rear frames stay inside the lot
  for (const y of [0.9, 3.6]) {
    rejilla(0.6, 11.4, y, y + 1.4, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 35.45, {vidrio: GLASS, marco: FRAME, nx: 2, saliente: 0.05});
      pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, 35.5, 'vidrio', GLASS);
    }, {margenX: 0.35, margenY: 0});
  }
}
