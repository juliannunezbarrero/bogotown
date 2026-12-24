export const medidas = { ancho: 13.3, fondo: 18.6, alto: 11.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1c20, GRIS = 0x37373b, CARBON = 0x29292d, JUNTA = 0x34333a;
  const ROSA = 0xc2186b, BLANCO = 0xe6e4dc, ALU = 0xb9bab8, VID = 0x5d6b73, OSC = 0x252c31;
  const ZF = 8.2; // depth of the black front volume

  // ---------- MASSING ----------
  caja(0.12, 13.2, 0, 3.75, 0.1, ZF, 'liso', CARBON);
  caja(0.12, 13.2, 3.75, 5.5, 0.35, ZF, 'liso', NEGRO);
  caja(0.12, 13.2, 5.5, 10.2, 0, ZF, 'liso', NEGRO);
  caja(0.2, 13.2, 0, 9.4, ZF, 18.5, 'liso', 0x242327);

  // ---------- UPPER BOX: projecting frame with recessed glass ----------
  caja(0, 13.2, 9.75, 10.3, -0.6, 0.05, 'metal', GRIS);
  caja(0, 13.2, 5.5, 6.15, -0.6, 0.05, 'metal', GRIS);
  caja(0, 0.65, 6.15, 9.75, -0.6, 0.05, 'metal', GRIS);
  caja(12.6, 13.2, 6.15, 9.75, -0.6, 0.05, 'metal', GRIS);
  ventana('frente', 0.65, 12.6, 6.15, 9.75, 0, {vidrio: 0x8b989f, marco: 0x232327, grosor: 0.1, saliente: 0.08, nx: 5, ny: 1});
  caja(0, 13.26, 10.3, 10.38, -0.65, 0.1, 'metal', 0x46464a);

  // ---------- SECOND FLOOR FRONT ----------
  caja(0.12, 0.35, 3.75, 5.5, 0.05, 0.4, 'liso', NEGRO);
  // LED screen
  caja(0.35, 6.2, 3.85, 5.42, 0.12, 0.4, 'liso', 0x17181c);
  const led = [0x7fa6d8, 0xd7dbe6, 0xc9607f, 0x9cc7e0, 0xe5c3d0, 0x4a68a8, 0xe9e9ee, 0xb23a5a];
  rejilla(0.42, 6.13, 3.92, 5.36, 20, 9, (a0, a1, y0, y1, i, j) => {
    const d = Math.abs(i - 10) + Math.abs(j - 4);
    const k = d < 5 ? (i * 3 + j * 5) % 8 : ((i * 5 + j * 2) % 3 === 0 ? 0 : (j % 2 ? 3 : 1));
    pano('frente', a0, a1, y0, y1, 0.1, 'liso', led[k]);
  }, {margenX: 0.01, margenY: 0.025});
  // glazed stretch with curtain and posters
  ventana('frente', 6.35, 7.4, 3.85, 5.42, 0.35, {vidrio: 0xb9c4b8, marco: 0x4a4b4d, nx: 2, ny: 1});
  for (let i = 0; i < 4; i++) pano('frente', 6.5 + i * 0.22, 6.6 + i * 0.22, 3.93, 5.35, 0.27, 'liso', i === 0 ? 0x5f9a68 : 0xdedfd4);
  ventana('frente', 7.4, 9.25, 3.85, 5.42, 0.35, {vidrio: 0xa7afa8, marco: 0x4a4b4d});
  aviso('frente', 7.5, 9.15, 3.95, 5.35, 0.26, 'moda', {fondo: 0xc99665, tinta: 0x3a2a20});
  ventana('frente', 9.25, 11.25, 3.85, 5.42, 0.35, {vidrio: 0xa7afa8, marco: 0x4a4b4d});
  pano('frente', 9.4, 11.1, 4.15, 5.35, 0.26, 'liso', 0xe4e2de);
  ventana('frente', 11.25, 12.65, 3.85, 5.42, 0.35, {vidrio: 0x6d7a78, marco: 0x4a4b4d, nx: 2, ny: 1});
  aviso('frente', 11.35, 12.55, 3.93, 4.4, 0.26, 'ESTÉTICA HUMANA', {fondo: 0x4c5a55, tinta: 0xe8ece8});

  // ledge between ground and second floor
  caja(0.05, 13.25, 3.5, 3.78, -0.18, 0.36, 'metal', GRIS);
  caja(0.1, 13.2, 3.1, 3.5, -0.05, 0.12, 'liso', 0x303034);
  // right pier
  caja(12.65, 13.22, 0, 5.5, -0.08, 0.4, 'liso', 0x2f2f33);

  // ---------- GROUND FLOOR FRONT ----------
  caja(0.05, 0.55, 0, 3.5, -0.04, 0.6, 'liso', NEGRO);
  aviso('frente', 0.15, 0.45, 1.75, 2.3, -0.06, '75', {fondo: 0x2b2b30, tinta: 0xdddddd});
  caja(0.55, 8.1, 0, 0.16, -0.02, 0.12, 'concreto', 0x77756f);
  caja(0.55, 8.1, 2.98, 3.1, -0.06, 0.12, 'metal', 0xd5d5d2);
  caja(8.0, 8.12, 0, 3.0, -0.06, 0.12, 'metal', 0xd0d0cd);
  const xs = [0.55, 1.75, 2.9, 4.1, 5.45, 6.75, 8.0];
  const tin = [0x7d6a60, 0x6e4257, 0x73445c, 0x6f625c, 0x6d2f50, 0x74304f];
  for (let i = 0; i < 6; i++) {
    ventana('frente', xs[i], xs[i + 1], 0.16, 2.98, 0.1, {vidrio: tin[i], marco: ALU, grosor: 0.06, saliente: 0.08});
    if (i !== 3) {
      // pale timber display frames seen against the pane
      const a = xs[i] + 0.14, b = xs[i + 1] - 0.14, w = 0xb99a68;
      pano('frente', a, a + 0.09, 0.4, 2.8, 0.05, 'liso', w);
      pano('frente', b - 0.09, b, 0.4, 2.8, 0.05, 'liso', w);
      pano('frente', a + 0.09, b - 0.09, 2.7, 2.8, 0.05, 'liso', w);
      pano('frente', a + 0.09, b - 0.09, 0.4, 0.5, 0.05, 'liso', w);
    }
  }
  // door pull
  caja(5.28, 5.33, 0.9, 1.7, -0.04, 0.1, 'metal', 0xd8d8d8);
  // white heart decal
  const N = 28, cx = 2.2, cy = 1.72;
  const pt = (k, s) => {
    const t = k / N * Math.PI * 2, q = Math.sin(t);
    return [cx + s * 16 * q * q * q,
      cy + s * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t) + 2), 0.0];
  };
  for (let k = 0; k < N; k++) {
    cuad(pt(k, 0.047), pt(k + 1, 0.047), pt(k + 1, 0.032), pt(k, 0.032), 'liso', 0xf4f2f0);
  }
  // window lettering
  aviso('frente', 5.75, 6.5, 1.95, 2.4, 0.03, 'AMA,', {fondo: 0x6d2f50, tinta: 0xffffff});
  aviso('frente', 5.75, 6.5, 1.45, 1.9, 0.03, 'VIVE,', {fondo: 0x6d2f50, tinta: 0xffffff});
  aviso('frente', 5.75, 6.5, 0.95, 1.4, 0.03, 'RÍE', {fondo: 0x6d2f50, tinta: 0xffffff});
  // main sign
  caja(0.3, 4.0, 2.96, 3.52, -0.26, 0.1, 'liso', ROSA);
  aviso('frente', 0.3, 4.0, 2.96, 3.52, -0.28, 'Lili Pink', {fondo: ROSA, tinta: 0xffffff});
  // dark closed stretch on the right
  caja(8.12, 12.65, 0, 0.2, 0.02, 0.12, 'concreto', 0x3b3b3d);
  caja(8.12, 12.65, 2.35, 2.4, 0.06, 0.12, 'liso', 0x3d3d42);
  for (const x of [9.6, 11.1]) caja(x, x + 0.04, 0.2, 3.1, 0.06, 0.12, 'liso', 0x3d3d42);
  aviso('frente', 8.75, 9.45, 1.6, 2.1, 0.07, 'BOGOTÁ', {fondo: CARBON, tinta: 0x77777c});

  // ---------- LEFT SIDE, BLACK FRONT VOLUME ----------
  for (let i = 1; i < 8; i++) {
    const z = i * ZF / 8;
    caja(0.09, 0.13, 6.45, 10.1, z - 0.02, z + 0.02, 'liso', JUNTA);
  }
  caja(0.04, 0.14, 10.05, 10.3, 0.05, ZF, 'metal', GRIS);
  caja(0.06, 0.14, 0, 10.05, ZF - 0.12, ZF + 0.08, 'liso', NEGRO);
  // FLA sign
  caja(0.05, 0.13, 5.15, 6.3, 1.7, 7.0, 'liso', 0xe4e2dc);
  aviso('izq', 1.7, 7.0, 5.15, 6.3, 0.03, 'FLA Especial de éxito', {fondo: 0xe4e2dc, tinta: 0x23243c});
  // planted window
  ventana('izq', 2.1, 6.6, 3.65, 4.95, 0.12, {vidrio: 0x2c3336, marco: 0x4b5a46, grosor: 0.12, nx: 4, ny: 1});
  rejilla(2.3, 6.4, 3.8, 4.8, 8, 2, (a0, a1, y0, y1, i, j) => {
    if ((i + j) % 2 === 0) pano('izq', a0, a1, y0, y1, 0.055, 'liso', i % 3 ? 0x56704e : 0x8d8a96);
  }, {margenX: 0.13, margenY: 0.12});
  // side Lili Pink sign
  caja(0.03, 0.13, 2.8, 3.45, 1.1, 7.8, 'liso', ROSA);
  aviso('izq', 1.1, 7.8, 2.8, 3.45, 0.01, 'Lili Pink', {fondo: ROSA, tinta: 0xffffff});
  // side entrance and display panes
  ventana('izq', 2.7, 4.3, 0.15, 2.7, 0.12, {vidrio: 0x5b3a4b, marco: 0x55555a});
  ventana('izq', 4.3, 6.0, 0.05, 2.7, 0.12, {vidrio: OSC, marco: 0x77777a, nx: 2, ny: 1});
  ventana('izq', 6.0, 7.7, 0.15, 2.7, 0.12, {vidrio: 0x5b3a4b, marco: 0x55555a});
  aviso('izq', 1.3, 2.1, 1.7, 2.1, 0.1, 'Lili Pink', {fondo: 0x3a2530, tinta: 0xd8669c});

  // ---------- LEFT SIDE, REAR VOLUME ----------
  const Z0 = ZF + 0.1, Z1 = 18.5;
  // white panels between black timbers
  rejilla(Z0, Z1, 5.15, 7.2, 7, 1, (a0, a1, y0, y1) => {
    pano('izq', a0, a1, y0, y1, 0.18, 'liso', BLANCO);
  }, {margenX: 0.1, margenY: 0.08});
  rejilla(Z0, Z1, 7.4, 9.2, 7, 1, (a0, a1, y0, y1) => {
    pano('izq', a0, a1, y0, y1, 0.18, 'liso', BLANCO);
  }, {margenX: 0.1, margenY: 0.08});
  for (let i = 0; i <= 7; i++) {
    const z = Z0 + 0.1 + i * (Z1 - Z0 - 0.2) / 7;
    caja(0.09, 0.22, 5.0, 9.4, z - 0.1, z + 0.1, 'liso', NEGRO);
  }
  for (const y of [5.0, 7.2, 9.2]) caja(0.07, 0.22, y, y + 0.2, Z0, Z1, 'liso', NEGRO);
  // second floor strip glazing
  rejilla(Z0, Z1, 3.4, 5.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.2, {vidrio: 0x4b514f, marco: 0x2a2a2c, nx: 2, ny: 1});
  }, {margenX: 0.06, margenY: 0.04});
  caja(0.06, 0.22, 3.1, 3.38, Z0, Z1, 'liso', 0xcfccc2);
  // ground floor shops
  caja(0.1, 0.22, 0, 3.1, 10.75, 11.0, 'liso', 0xd5d3cb);
  caja(0.1, 0.22, 0, 3.1, 14.7, 14.95, 'liso', 0xd5d3cb);
  caja(0.1, 0.22, 0, 3.1, 18.25, 18.5, 'liso', 0x3a3a3c);
  // white grille
  ventana('izq', 8.45, 10.7, 0.1, 3.0, 0.2, {vidrio: OSC, marco: 0xdcdcd8});
  for (let i = 0; i < 9; i++) caja(0.11, 0.2, 0.35 + i * 0.29, 0.41 + i * 0.29, 8.5, 10.65, 'metal', 0xe2e2de);
  // drugstore
  ventana('izq', 11.0, 12.3, 0.1, 2.3, 0.2, {vidrio: 0x8a979c, marco: 0xdcdcd8});
  ventana('izq', 12.3, 13.5, 0.03, 2.3, 0.2, {vidrio: OSC, marco: 0x3c5fa0, nx: 2, ny: 1});
  ventana('izq', 13.5, 14.7, 0.1, 2.3, 0.2, {vidrio: 0x8a979c, marco: 0xdcdcd8});
  caja(0.04, 0.22, 2.32, 3.08, 11.0, 14.7, 'liso', 0xdfe6f0);
  aviso('izq', 11.0, 14.7, 2.32, 3.08, 0.02, 'DROGUERÍAS DEL DR. SIMI', {fondo: 0xdfe6f0, tinta: 0x1f3f93});
  // last shop
  ventana('izq', 14.95, 18.25, 0.1, 2.6, 0.2, {vidrio: 0x7b8783, marco: 0xc8c8c4, nx: 3, ny: 1});
  aviso('izq', 14.95, 18.25, 2.65, 3.05, 0.16, 'LOCAL COMERCIAL', {fondo: 0x1f4a3a, tinta: 0xe8f0e8});

  // ---------- BACK ----------
  pano('fondo', 0.2, 13.2, 0, 9.4, 18.52, 'concreto', 0x6e6c68);
  for (const y of [3.9, 6.7]) {
    rejilla(1.0, 12.4, y, y + 1.4, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 18.52, {vidrio: VID, marco: 0x3a3a3c, nx: 2, ny: 1});
    }, {margenX: 0.6, margenY: 0});
  }
  caja(5.8, 6.9, 0, 2.2, 18.5, 18.57, 'metal', 0x4a4a4d);

  // ---------- RIGHT PARTY WALL ----------
  pano('der', 0.4, ZF, 0, 10.2, 13.22, 'concreto', 0x3a393c);
  pano('der', ZF, 18.5, 0, 9.4, 13.22, 'concreto', 0x5e5c59);

  // ---------- ROOF ----------
  techo(0.12, 13.2, 0.05, ZF, 10.22, 'concreto', 0x77756f);
  techo(0.2, 13.2, ZF, 18.5, 9.42, 'concreto', 0x7d7a73);
  caja(13.0, 13.2, 10.2, 10.38, 0.1, ZF, 'liso', GRIS);
  caja(0.14, 13.2, 10.2, 10.38, ZF - 0.15, ZF, 'liso', GRIS);
  caja(0.2, 0.36, 9.4, 9.65, ZF, 18.5, 'liso', NEGRO);
  caja(13.04, 13.2, 9.4, 9.65, ZF, 18.5, 'liso', 0x4a4a4c);
  caja(0.36, 13.04, 9.4, 9.65, 18.34, 18.5, 'liso', 0x4a4a4c);
  // concrete stair head and tanks
  caja(9.3, 12.8, 9.4, 11.2, 9.2, 13.2, 'concreto', 0x8b8880);
  caja(9.2, 12.9, 11.2, 11.32, 9.1, 13.3, 'concreto', 0x9a978f);
  ventana('izq', 10.4, 11.3, 9.45, 11.0, 9.3, {vidrio: OSC, marco: 0x55555a});
  for (const x of [5.0, 6.6]) {
    caja(x - 0.1, x + 1.3, 9.4, 9.7, 10.2, 11.6, 'concreto', 0x8b8880);
    caja(x, x + 1.2, 9.7, 10.9, 10.3, 11.5, 'liso', 0x2a2b2d);
    caja(x + 0.3, x + 0.9, 10.9, 11.05, 10.6, 11.2, 'liso', 0x2a2b2d);
  }
  // roof machinery, pipe and railings
  caja(2.0, 3.4, 9.4, 10.3, 13.5, 14.6, 'metal', 0x9b9c9a);
  caja(8.0, 8.12, 10.2, 11.55, 5.4, 5.52, 'metal', 0x55565a);
  caja(7.75, 8.12, 11.45, 11.57, 5.4, 5.52, 'metal', 0x55565a);
  baranda('frente', 8.6, 12.4, 10.22, 5.2, {alto: 0.8, color: 0x3a3a3d, cada: 0.4});
  baranda('frente', 0.9, 2.2, 10.22, 1.2, {alto: 0.5, color: 0x55565a, cada: 0.45});
}
