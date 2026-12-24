export const medidas = { ancho: 8.3, fondo: 17.0, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.3, D = 17.0, H = 7.6;
  const GRIS = 0x8b9092, GRISC = 0xa3a6a5, AZUL = 0x1d3fa6, AZULL = 0x1c44b8;
  const MURO = 0x716c64, LIMA = 0xc3d63a, CREMA = 0xc9c0a6, BLANCO = 0xe4e7e8;
  const VID = 0x2a333b, VIDA = 0x6f8794, ALU = 0xb9bec1;
  const R = 1.2; // ground floor recess

  // ---- massing ----
  caja(0, W, 0, 3.25, R, D, 'concreto', MURO);
  caja(0, W, 3.25, 7.15, 0, D, 'concreto', MURO);

  // parapets and roof
  caja(0, W, 7.15, H, 0, 0.2, 'liso', GRIS);
  caja(0, 0.18, 7.15, H, 0.2, D, 'concreto', MURO);
  caja(W - 0.18, W, 7.15, H, 0.2, D, 'concreto', MURO);
  caja(0.18, W - 0.18, 7.15, 7.45, D - 0.18, D, 'concreto', MURO);
  techo(0.18, W - 0.18, 0.2, D - 0.18, 7.17, 'concreto', 0x85837d);
  // skylights and roof equipment
  for (let i = 0; i < 3; i++) {
    const z = 4 + i * 4;
    caja(2.6, 5.7, 7.15, 7.32, z, z + 1.3, 'metal', ALU);
    techo(2.7, 5.6, z + 0.1, z + 1.2, 7.335, 'vidrio', VIDA);
  }
  caja(6.6, 7.5, 7.15, 7.58, 13.6, 14.5, 'metal', 0xa9adad);

  // ---- upper front: grey fascia with blue frame ----
  caja(0, W, 5.72, H, -0.06, 0, 'liso', GRIS);
  caja(0, W, 3.25, 3.95, -0.14, 0, 'liso', AZUL);
  caja(0, 0.6, 3.95, 5.72, -0.14, 0, 'liso', AZUL);
  caja(W - 0.6, W, 3.95, 5.72, -0.14, 0, 'liso', AZUL);
  caja(0, W, 7.54, H, -0.09, 0, 'metal', 0x73787a);
  for (const x of [2.77, 5.53]) pano('frente', x - 0.01, x + 0.01, 5.72, 7.54, -0.065, 'liso', 0x777c7e);

  // continuous showroom window
  ventana('frente', 0.6, W - 0.6, 3.95, 5.72, 0, {vidrio: VIDA, marco: 0x59636a, grosor: 0.05, saliente: 0.04, nx: 6, ny: 1});

  // ---- logo: car outline + Special CAR ----
  aviso('frente', 0.5, 3.75, 5.9, 6.6, -0.075, 'Special CAR', {fondo: GRIS, tinta: AZULL});
  const trazo = (pts, g) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * g / 2, ny = dx / l * g / 2;
      cuad([a[0] + nx, a[1] + ny, -0.09], [b[0] + nx, b[1] + ny, -0.09],
           [b[0] - nx, b[1] - ny, -0.09], [a[0] - nx, a[1] - ny, -0.09], 'liso', AZULL);
    }
  };
  trazo([[0.55, 6.62], [0.6, 6.78], [0.85, 6.87], [1.3, 6.88], [1.8, 6.8], [2.4, 6.73], [3.0, 6.74], [3.45, 6.68], [3.6, 6.6]], 0.07);
  trazo([[0.95, 7.0], [1.3, 7.18], [1.65, 7.31], [2.1, 7.36], [2.6, 7.31], [3.0, 7.18], [3.4, 7.02]], 0.08);
  trazo([[1.2, 7.02], [1.6, 7.08], [2.1, 7.05], [2.6, 6.98], [3.1, 6.95]], 0.06);
  trazo([[2.05, 7.34], [1.95, 7.07]], 0.05);

  // ---- RODANDO EXPRESS ----
  aviso('frente', 4.2, 7.9, 6.72, 7.42, -0.075, 'RODANDO', {fondo: GRIS, tinta: LIMA});
  aviso('frente', 4.4, 7.8, 5.86, 6.56, -0.075, 'EXPRESS', {fondo: GRIS, tinta: LIMA});
  cuad([4.9, 6.61, -0.09], [7.3, 6.65, -0.09], [7.3, 6.7, -0.09], [4.9, 6.66, -0.09], 'liso', LIMA);

  // ---- soffit and recessed lintel ----
  caja(0, W, 3.17, 3.25, 0, R, 'liso', GRISC);
  caja(0, W, 2.8, 3.17, 0.95, R, 'liso', GRISC);
  aviso('frente', 3.75, 4.35, 2.88, 3.1, 0.935, 'CAR', {fondo: LIMA, tinta: 0x25303a});
  for (let i = 0; i < 4; i++) caja(1.0 + i * 2.05, 1.2 + i * 2.05, 3.13, 3.17, 0.45, 0.65, 'liso', 0xf4f2e6);

  // ---- ground floor shopfront ----
  caja(0, W, 0, 0.12, 0.75, R, 'concreto', CREMA);
  caja(0, 0.65, 0.12, 2.8, 1.0, R, 'concreto', GRISC);
  caja(W - 0.45, W, 0.12, 2.8, 1.0, R, 'concreto', CREMA);
  const P = R - 0.02;
  // dark side pane, large fixed panes, double door, right panes
  ventana('frente', 0.65, 1.45, 0.12, 2.8, P, {vidrio: 0x1d2329, marco: 0x33383c, grosor: 0.05});
  ventana('frente', 1.45, 3.75, 0.12, 2.8, P, {vidrio: VID, marco: 0x4a5055, grosor: 0.05, nx: 2, ny: 1});
  ventana('frente', 3.75, 5.65, 2.3, 2.8, P, {vidrio: VID, marco: ALU, grosor: 0.05});
  ventana('frente', 3.75, 4.7, 0.12, 2.3, P, {vidrio: VID, marco: BLANCO, grosor: 0.08, saliente: 0.08});
  ventana('frente', 4.7, 5.65, 0.12, 2.3, P, {vidrio: VID, marco: BLANCO, grosor: 0.08, saliente: 0.08});
  ventana('frente', 5.65, W - 0.45, 0.12, 2.8, P, {vidrio: VID, marco: 0x4a5055, grosor: 0.05, nx: 2, ny: 1});
  // door handles
  caja(4.54, 4.58, 0.85, 1.55, 1.05, P, 'metal', ALU);
  caja(4.82, 4.86, 0.85, 1.55, 1.05, P, 'metal', ALU);
  // frosted safety strips
  const F = P - 0.03;
  const franjas = [[1.52, 2.55], [2.65, 3.68], [3.86, 4.5], [4.9, 5.54], [5.72, 6.7], [6.8, 7.78]];
  for (const f of franjas) pano('frente', f[0], f[1], 1.2, 1.36, F, 'liso', 0xbfc8cc);
  // white logo on the glass
  aviso('frente', 1.6, 2.5, 1.75, 2.05, F, 'Special CAR', {fondo: VID, tinta: 0xe9edf0});
  aviso('frente', 5.8, 6.65, 1.75, 2.05, F, 'Special CAR', {fondo: VID, tinta: 0xe9edf0});

  // ---- side party walls: slab lines and coping ----
  for (const c of ['izq', 'der']) {
    const p = c === 'izq' ? 0 : W;
    // blue and grey returns of the front cladding
    const q = c === 'izq' ? 0.0 : W;
    pano(c, -0.14, 0, 3.25, 3.95, q, 'liso', AZUL);
    pano(c, R, D, 3.2, 3.32, p, 'concreto', 0x625e57);
  }

  // ---- back facade ----
  rejilla(0.6, W - 0.6, 4.2, 5.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: 0x4c5b64, marco: ALU, nx: 2, ny: 1, saliente: 0.05});
    pano('fondo', a0, a1, y0, y1, D, 'vidrio', 0x4c5b64);
  }, {margenX: 0.35, margenY: 0.05});
  pano('fondo', 1.0, 2.0, 0, 2.2, D, 'metal', 0x5b6064);
  pano('fondo', 3.6, 6.8, 1.0, 2.3, D, 'vidrio', 0x4c5b64);
}
