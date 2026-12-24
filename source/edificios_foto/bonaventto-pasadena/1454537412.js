export const medidas = { ancho: 9.2, fondo: 22.3, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e9e6, CREMA = 0xe2d9bd, LOSA = 0xcfc7ae, LADR = 0x8a4f42;
  const MADERA = 0x70402f, OSCURO = 0x3a2c26, TEJA = 0xb5643f, GRIS = 0x8f8d86;
  const VID = 0x51606a, MARCO = 0x2e2b29, ZOC = 0x9b978d;

  // ---------- Main volumes ----------
  const zB = 1.75;                 // set-back white bay
  const zR = 1.25;                 // recessed plane behind the balcony
  const zF = 0.22;                 // front plane of the cream volume
  caja(0.02, 3.12, 0, 5.7, zB, 16.1, 'liso', BLANCO);
  caja(3.12, 9.18, 0, 5.6, zR, 16.1, 'liso', CREMA);
  caja(5.3, 9.18, 0, 5.6, zF, zR, 'liso', CREMA);
  caja(0.02, 3.98, 0, 5.3, 16.1, 22.25, 'liso', BLANCO);

  // ---------- White bay: garage and windows ----------
  caja(0.02, 3.1, 5.7, 5.85, zB - 0.08, zB + 0.25, 'concreto', LOSA);
  pano('frente', 0.02, 3.1, 0, 0.15, zB - 0.012, 'concreto', ZOC);
  caja(0.3, 2.8, 0, 2.45, zB - 0.05, zB, 'liso', MADERA);
  for (let i = 1; i < 10; i++) {
    const x = 0.3 + i * 0.25;
    pano('frente', x - 0.015, x + 0.015, 0.05, 2.4, zB - 0.06, 'liso', 0x4a281e);
  }
  pano('frente', 0.3, 2.8, 1.98, 2.02, zB - 0.065, 'liso', 0x4a281e);
  caja(0.2, 2.9, 2.45, 2.55, zB - 0.08, zB, 'liso', BLANCO);
  ventana('frente', 0.95, 2.45, 3.3, 4.85, zB, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(0.87, 2.53, 3.2, 3.29, zB - 0.12, zB, 'concreto', LOSA);
  ventana('frente', 0.22, 0.52, 3.3, 4.95, zB, {vidrio: VID, marco: MARCO, nx: 1, ny: 2, grosor: 0.05});
  // Wall lamp
  caja(2.92, 3.04, 1.95, 2.2, zB - 0.12, zB, 'metal', 0x2b2b2b);

  // ---------- Recessed entrance under the balcony ----------
  pano('frente', 3.2, 5.28, 0, 2.7, zR - 0.012, 'liso', OSCURO);
  caja(3.35, 4.35, 0.12, 2.2, zR - 0.06, zR, 'liso', MADERA);
  pano('frente', 3.45, 4.25, 1.15, 1.18, zR - 0.07, 'liso', 0x4a281e);
  caja(4.18, 4.23, 1.0, 1.2, zR - 0.1, zR - 0.05, 'metal', 0xb0a070);
  ventana('frente', 4.5, 5.2, 0.6, 2.2, zR, {vidrio: VID, marco: MADERA, nx: 1, ny: 3});
  caja(3.14, 5.3, 0, 0.12, 0.3, zR, 'concreto', 0xa85f48);

  // ---------- Balcony ----------
  caja(3.14, 6.35, 2.72, 3.0, -0.75, zR, 'concreto', LOSA);
  techo(3.18, 6.31, -0.71, zR - 0.02, 3.006, 'liso', 0x9a5a45);
  baranda('frente', 3.2, 6.3, 3.0, -0.69, {alto: 0.95, color: 0x2a2624, cada: 0.13});
  baranda('izq', -0.69, zR, 3.0, 3.2, {alto: 0.95, color: 0x2a2624, cada: 0.13});
  baranda('der', -0.69, zF, 3.0, 6.3, {alto: 0.95, color: 0x2a2624, cada: 0.13});
  // Balcony door and side glazing
  ventana('frente', 3.35, 4.25, 3.02, 5.2, zR, {vidrio: 0x39434a, marco: MARCO, nx: 1, ny: 1});
  ventana('frente', 4.3, 5.15, 3.02, 5.2, zR, {vidrio: 0x66747c, marco: MARCO, nx: 1, ny: 1});

  // ---------- Right-hand windows with brick band ----------
  const w0 = 6.65, w1 = 9.08;
  pano('frente', 5.3, 9.18, 0, 0.18, zF - 0.012, 'concreto', ZOC);
  ventana('frente', w0, w1, 3.55, 5.1, zF, {vidrio: 0x7c878c, marco: MARCO, nx: 3, ny: 1});
  caja(w0 - 0.08, 9.18, 3.43, 3.54, zF - 0.12, zF, 'concreto', LOSA);
  caja(w0, 9.16, 2.85, 3.43, zF - 0.05, zF, 'ladrillo', LADR);
  caja(w0 - 0.08, 9.18, 2.6, 2.85, zF - 0.12, zF, 'concreto', LOSA);
  ventana('frente', w0, w1, 0.85, 2.5, zF, {vidrio: 0x6b777d, marco: MARCO, nx: 3, ny: 1});
  caja(w0 - 0.08, 9.18, 0.74, 0.84, zF - 0.14, zF, 'concreto', LOSA);
  // White window bars
  for (let i = 0; i <= 14; i++) {
    const x = w0 + 0.04 + i * (w1 - w0 - 0.08) / 14;
    caja(x - 0.012, x + 0.012, 0.84, 2.6, zF - 0.11, zF - 0.085, 'metal', 0xd8d8d2);
  }

  // ---------- Projecting roof slab ----------
  caja(3.12, 9.18, 5.5, 5.82, -0.3, 2.2, 'concreto', LOSA);
  pano('frente', 3.12, 9.18, 5.74, 5.82, -0.312, 'concreto', GRIS);
  techo(3.14, 9.16, -0.28, 2.18, 5.826, 'concreto', GRIS);

  // ---------- Low-pitched clay tile roof ----------
  const zr = 9.1, yr = 6.9;
  const tejado = (x0, x1, y0, z0, z1, wall) => {
    inclinado(x0, x1, y0, z0, yr, zr, 'liso', TEJA);
    inclinado(x0, x1, yr, zr, y0, z1, 'liso', TEJA);
    for (const x of [x0, x1])
      cuad([x, y0, z0], [x, yr, zr], [x, y0, z1], [x, y0, zr], 'liso', wall);
    // Tile ribs
    const n = Math.round((x1 - x0) / 0.4);
    for (let i = 0; i <= n; i++) {
      const a = x0 + (x1 - x0 - 0.07) * i / n;
      inclinado(a, a + 0.07, y0 + 0.025, z0, yr + 0.025, zr, 'liso', 0x96502f);
      inclinado(a, a + 0.07, yr + 0.025, zr, y0 + 0.025, z1, 'liso', 0x96502f);
    }
    caja(x0, x1, yr - 0.08, yr + 0.06, zr - 0.12, zr + 0.12, 'liso', 0x9c5433);
  };
  tejado(0.04, 3.12, 5.69, 2.0, 16.1, BLANCO);
  tejado(3.12, 9.16, 5.59, 2.2, 16.1, CREMA);

  // ---------- Rear wing: flat roof with parapet ----------
  techo(0.04, 3.96, 16.12, 22.23, 5.31, 'concreto', GRIS);
  caja(0.02, 0.17, 5.3, 5.6, 16.1, 22.25, 'liso', BLANCO);
  caja(3.83, 3.98, 5.3, 5.6, 16.1, 22.25, 'liso', BLANCO);
  caja(0.17, 3.83, 5.3, 5.6, 22.1, 22.25, 'liso', BLANCO);

  // ---------- Back and courtyard faces ----------
  const op = {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0.04};
  ventana('fondo', 1.1, 2.9, 3.4, 4.7, 22.25, op);
  ventana('fondo', 1.1, 2.9, 0.9, 2.2, 22.25, op);
  ventana('fondo', 4.6, 6.2, 3.4, 4.8, 16.1, op);
  ventana('fondo', 7.0, 8.6, 3.4, 4.8, 16.1, op);
  ventana('fondo', 4.6, 6.4, 0.1, 2.3, 16.1, op);
  ventana('fondo', 7.0, 8.6, 0.9, 2.3, 16.1, op);
  ventana('der', 17.4, 18.8, 3.4, 4.7, 3.98, op);
  ventana('der', 19.8, 21.2, 3.4, 4.7, 3.98, op);
  ventana('der', 17.4, 18.8, 0.9, 2.2, 3.98, op);
  caja(3.98, 4.02, 0, 2.1, 20.0, 20.9, 'liso', MADERA);
}
