export const medidas = { ancho: 9.3, fondo: 20.6, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe8eaed, LISO = 0xf0f1f2, GRIS = 0x6d726c, ALETA = 0x858b83;
  const MADERA = 0x7a3420, MADERA2 = 0x92452b, OSCURO = 0x3f1c13, TEJA = 0x86695a;
  const BANDA = 0x9b9890, NEGRO = 0x24262a;

  // ---------- Ground floor volumes ----------
  caja(0.1, 3.35, 0, 2.75, 0.45, 13.9, 'concreto', BLANCO);
  caja(3.35, 8.2, 0, 2.95, 0.7, 13.9, 'concreto', BLANCO);
  caja(8.2, 9.3, 0, 2.95, 2.2, 13.9, 'concreto', BLANCO);
  caja(9.15, 9.3, 0, 2.95, 0.7, 2.2, 'concreto', BLANCO);
  // garage piers
  caja(0.1, 0.2, 0, 2.75, 0.28, 0.45, 'concreto', BLANCO);
  caja(3.1, 3.35, 0, 2.75, 0.28, 0.7, 'concreto', BLANCO);

  // ---------- Upper floor volumes ----------
  caja(0.1, 3.35, 2.75, 5.95, 0.2, 13.9, 'concreto', BLANCO);
  caja(3.35, 9.3, 2.95, 5.95, 0.25, 13.9, 'concreto', BLANCO);
  // rear wing
  caja(5.3, 9.3, 0, 5.95, 13.9, 20.4, 'concreto', BLANCO);

  // left projecting front, with a real opening for the window
  const wx0 = 0.38, wx1 = 2.92, wy0 = 3.75, wy1 = 5.52;
  caja(0.1, wx0, 2.75, 5.95, 0, 0.2, 'concreto', BLANCO);
  caja(wx1, 3.35, 2.75, 5.95, 0, 0.2, 'concreto', BLANCO);
  caja(wx0, wx1, 2.75, wy0, 0, 0.2, 'concreto', BLANCO);
  caja(wx0, wx1, wy1, 5.95, 0, 0.2, 'concreto', BLANCO);
  // smooth raised surround
  caja(wx0 - 0.12, wx0, wy0 - 0.12, wy1 + 0.12, -0.04, 0.03, 'liso', LISO);
  caja(wx1, wx1 + 0.12, wy0 - 0.12, wy1 + 0.12, -0.04, 0.03, 'liso', LISO);
  caja(wx0, wx1, wy0 - 0.12, wy0, -0.04, 0.03, 'liso', LISO);
  caja(wx0, wx1, wy1, wy1 + 0.12, -0.04, 0.03, 'liso', LISO);
  // glazing: large pane and narrow side pane
  const div = 2.56;
  ventana('frente', wx0, div, wy0, wy1, 0.2, {vidrio: 0xa3b0b0, marco: 0xe4e6e4, grosor: 0.05});
  ventana('frente', div, wx1, wy0, wy1, 0.2, {vidrio: 0xa3b0b0, marco: 0xe4e6e4, grosor: 0.05});
  // staggered blind pattern
  const cols = 15, cw = (wx1 - wx0 - 0.1) / cols;
  for (let i = 0; i < cols; i++) {
    const a = wx0 + 0.05 + i * cw;
    if (i > 0) pano('frente', a - 0.008, a + 0.008, wy0 + 0.05, wy1 - 0.05, 0.155, 'liso', 0x7f8b8a);
    for (let j = 0; j < 5; j++) {
      const y = wy0 + 0.14 + j * 0.36 + (i % 2) * 0.17;
      if (y < wy1 - 0.08) pano('frente', a, a + cw, y, y + 0.018, 0.153, 'liso', 0xc6cfcc);
    }
  }

  // ---------- Garage door ----------
  pano('frente', 0.2, 3.1, 0, 2.75, 0.44, 'liso', OSCURO);
  caja(0.2, 0.27, 0, 2.72, 0.36, 0.45, 'liso', MADERA);
  caja(3.03, 3.1, 0, 2.72, 0.36, 0.45, 'liso', MADERA);
  caja(0.27, 3.03, 2.36, 2.44, 0.36, 0.45, 'liso', MADERA);
  caja(0.27, 3.03, 2.67, 2.75, 0.36, 0.45, 'liso', MADERA);
  const hojas = [[0.28, 1.61], [1.69, 3.02]];
  for (let h = 0; h < 2; h++) {
    const a = hojas[h][0], b = hojas[h][1];
    caja(a, b, 0.04, 2.35, 0.39, 0.45, 'liso', MADERA);
    rejilla(a + 0.07, b - 0.07, 0.12, 2.29, 4, 6, (x0, x1, y0, y1, i, j) => {
      pano('frente', x0 + 0.03, x1 - 0.03, y0 + 0.035, y1 - 0.035, 0.384, 'liso', OSCURO);
      caja(x0 + 0.055, x1 - 0.055, y0 + 0.06, y1 - 0.06, 0.355, 0.39, 'liso', j === 0 ? 0x80513a : MADERA2);
    });
  }
  caja(1.61, 1.69, 0.04, 2.35, 0.37, 0.45, 'liso', 0x4a2a20);
  caja(1.53, 1.56, 0.95, 1.27, 0.32, 0.39, 'metal', 0xb5b2aa);
  caja(1.74, 1.77, 0.95, 1.27, 0.32, 0.39, 'metal', 0xb5b2aa);
  // transom with small panes
  for (let i = 0; i < 12; i++) {
    const a = 0.3 + i * 0.188;
    pano('frente', a, a + 0.15, 2.46, 2.65, 0.42, 'vidrio', 0x7d8a86);
    caja(a + 0.15, a + 0.188, 2.44, 2.67, 0.38, 0.45, 'liso', MADERA);
  }
  // address plates
  caja(2.6, 3.0, 2.56, 2.66, 0.35, 0.45, 'liso', 0x2c211a);
  caja(2.68, 3.0, 2.44, 2.54, 0.35, 0.45, 'liso', 0x2c211a);

  // ---------- Meter cabinet beside the garage ----------
  caja(3.18, 3.62, 0, 0.92, 0.2, 0.71, 'concreto', BLANCO);
  pano('frente', 3.23, 3.57, 0.38, 0.78, 0.192, 'liso', 0x35383a);
  for (let i = 0; i <= 6; i++) {
    const a = 3.23 + i * 0.0545;
    pano('frente', a - 0.006, a + 0.012, 0.38, 0.78, 0.184, 'liso', 0xd5d7d6);
    const y = 0.38 + i * 0.0645;
    pano('frente', 3.23, 3.57, y - 0.006, y + 0.012, 0.182, 'liso', 0xd5d7d6);
  }

  // ---------- Ground floor living room window ----------
  ventana('frente', 4.25, 7.6, 0.72, 2.8, 0.7, {vidrio: 0x596061, marco: 0x4d514e, grosor: 0.09, saliente: 0.08});
  for (let i = 0; i < 30; i++) {
    const a = 4.38 + i * 0.107;
    pano('frente', a, a + 0.022, 0.82, 2.52, 0.645, 'metal', i % 3 === 0 ? 0x8a8d88 : 0x6b706d);
  }
  caja(4.33, 7.52, 2.5, 2.55, 0.63, 0.7, 'metal', 0x4d514e);
  caja(4.2, 7.65, 0.66, 0.72, 0.6, 0.71, 'liso', LISO);

  // ---------- Recessed entrance ----------
  caja(8.27, 9.08, 0, 2.35, 2.13, 2.21, 'metal', 0x3c403e);
  for (let i = 0; i < 6; i++) {
    const a = 8.34 + i * 0.12;
    caja(a, a + 0.05, 0.12, 2.22, 2.09, 2.14, 'metal', 0x5c625e);
  }
  ventana('frente', 8.27, 9.08, 2.4, 2.85, 2.2, {vidrio: 0x6d7779, marco: 0x3c403e, grosor: 0.05});
  caja(8.14, 8.22, 0, 2.95, 0.66, 0.74, 'metal', 0x353937);
  // lantern
  caja(8.2, 8.34, 2.68, 2.71, 0.85, 0.89, 'metal', NEGRO);
  caja(8.26, 8.4, 2.45, 2.68, 0.8, 0.94, 'metal', NEGRO);

  // ---------- Upper right window with triangular fins ----------
  const vx0 = 3.72, vx1 = 8.35, vy0 = 3.65, vy1 = 5.6, vp = 0.25;
  ventana('frente', vx0, vx1, vy0, vy1, vp, {vidrio: 0x879090, marco: GRIS, grosor: 0.07, nx: 7, ny: 1});
  for (let i = 0; i < 42; i++) {
    if (i % 6 === 0) continue;
    const a = vx0 + 0.02 + i * (vx1 - vx0 - 0.04) / 42;
    pano('frente', a, a + 0.018, vy0 + 0.08, vy1 - 0.08, 0.205, 'liso', i % 2 ? 0xa9afab : 0x737b79);
  }
  const zw = 0.26, zo = -0.25, dx = 0.1, g = 0.06;
  for (let k = 1; k <= 6; k++) {
    const x = vx0 + k * (vx1 - vx0) / 7 - 0.05;
    const A = [x, vy1 + 0.12, zw], B = [x + dx, 4.72, zo], C = [x + dx, vy0 - 0.12, zo], D = [x, vy0 - 0.05, zw];
    const m = p => [p[0] + g, p[1], p[2]];
    cuad(A, B, C, D, 'metal', ALETA);
    cuad(m(A), m(B), m(C), m(D), 'metal', ALETA);
    cuad(A, m(A), m(B), B, 'metal', 0x9aa098);
    cuad(B, m(B), m(C), C, 'metal', 0x596059);
    cuad(C, m(C), m(D), D, 'metal', GRIS);
  }

  // ---------- Tops ----------
  // left: white cornice with metal flashing
  caja(0.1, 3.35, 5.9, 6.04, -0.08, 0.3, 'liso', LISO);
  caja(0.1, 3.35, 6.04, 6.1, -0.12, 0.3, 'metal', 0xb9bcbd);
  // left tiled roof, two slopes
  const rz0 = 0.3, rzm = 7.1, rz1 = 13.9, ry0 = 5.96, ry1 = 6.88;
  inclinado(0.1, 3.35, ry0, rz0, ry1, rzm, 'ladrillo', TEJA);
  cuad([0.1, ry1, rzm], [3.35, ry1, rzm], [3.35, ry0, rz1], [0.1, ry0, rz1], 'ladrillo', TEJA);
  for (const x of [0.1, 3.35]) {
    cuad([x, 5.95, rz0], [x, ry1, rzm], [x, 5.95, rz1], [x, 5.95, rzm], 'concreto', BLANCO);
  }
  for (let i = 0; i < 14; i++) {
    const a = 0.16 + i * 0.235;
    cuad([a, ry0 + 0.02, rz0], [a + 0.07, ry0 + 0.02, rz0], [a + 0.07, ry1 + 0.02, rzm], [a, ry1 + 0.02, rzm], 'liso', 0x6e5548);
  }
  // right: weathered concrete parapet
  caja(3.35, 9.3, 5.83, 6.2, 0.13, 0.4, 'concreto', BANDA);
  caja(3.35, 9.3, 6.2, 6.26, 0.08, 0.45, 'concreto', 0x77756f);
  for (let i = 0; i < 48; i++) {
    const a = 3.4 + i * 0.122;
    const l = 0.07 + ((i * 7) % 11) * 0.022;
    pano('frente', a, a + 0.045 + ((i * 5) % 4) * 0.018, 6.2 - l, 6.2, 0.122, 'concreto', i % 3 ? 0x5b5a56 : 0x45443f);
  }
  caja(4.38, 4.5, 5.86, 5.95, 0.02, 0.14, 'metal', 0x3a3a3a);
  // remaining parapets and flat roof
  caja(3.35, 3.5, 5.95, 6.2, 0.4, 13.9, 'concreto', BLANCO);
  caja(9.15, 9.3, 5.95, 6.2, 0.4, 20.4, 'concreto', BLANCO);
  caja(3.5, 5.45, 5.95, 6.2, 13.75, 13.9, 'concreto', BLANCO);
  caja(5.3, 5.45, 5.95, 6.2, 13.9, 20.4, 'concreto', BLANCO);
  caja(5.45, 9.15, 5.95, 6.2, 20.25, 20.4, 'concreto', BLANCO);
  techo(3.5, 9.15, 0.4, 13.75, 5.97, 'concreto', 0x85827b);
  techo(5.45, 9.15, 13.75, 20.25, 5.97, 'concreto', 0x85827b);
  // skylight
  caja(6.0, 7.4, 5.95, 6.3, 7.5, 9.0, 'concreto', BLANCO);
  techo(6.08, 7.32, 7.58, 8.92, 6.31, 'vidrio', 0x8fa3aa);

  // ---------- Rear and patio faces (inferred) ----------
  const op = {vidrio: 0x7d8a8e, marco: GRIS, grosor: 0.06, nx: 3, ny: 1};
  ventana('fondo', 0.6, 2.6, 3.8, 5.3, 13.9, op);
  ventana('fondo', 3.2, 4.8, 3.8, 5.3, 13.9, op);
  ventana('fondo', 0.6, 3.2, 0.15, 2.4, 13.9, op);
  caja(3.8, 4.7, 0, 2.15, 13.88, 13.94, 'liso', MADERA);
  ventana('fondo', 5.8, 8.8, 3.8, 5.3, 20.4, op);
  ventana('fondo', 5.8, 7.6, 0.9, 2.4, 20.4, op);
  caja(8.0, 8.85, 0, 2.15, 20.38, 20.45, 'liso', MADERA);
  ventana('izq', 14.8, 16.6, 3.8, 5.3, 5.3, op);
  ventana('izq', 17.6, 19.4, 3.8, 5.3, 5.3, op);
  ventana('izq', 14.8, 16.6, 0.9, 2.4, 5.3, op);
  ventana('izq', 17.6, 19.4, 0.9, 2.4, 5.3, op);
}
