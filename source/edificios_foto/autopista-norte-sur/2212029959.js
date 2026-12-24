export const medidas = { ancho: 9.7, fondo: 10.8, alto: 4.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xb9b3a4, ZOCALO = 0x77736a, TEJA = 0x9b9a90, TEJA2 = 0x85847b;
  const VERDE = 0x1f5a35, VERDE2 = 0x2a6b41, VERDE3 = 0x174628;
  const MARCO = 0x5b5f5c, VIDRIO = 0x55676c, MADERA = 0x5d4a38;

  // Main low volume and side wing
  const zf = 2.4, zb = 10.8, zr = 6.6, hm = 3.1, hr = 4.7;
  caja(1.8, 9.7, 0, hm, zf, zb, 'liso', MURO);
  caja(0, 1.8, 0, 2.5, 2.6, 8.7, 'liso', MURO);
  caja(0, 1.8, 2.5, 2.6, 2.5, 8.7, 'metal', TEJA2);

  // Gable ends
  for (const x of [1.82, 9.68]) {
    cuad([x, hm, zf], [x, hm, zr], [x, hm, zb], [x, hr, zr], 'liso', MURO);
  }

  // Pitched sheet roof with a front overhang
  const s = (hr - hm) / (zr - zf);
  const ze = 2.0, ye = hm - s * (zf - ze);
  inclinado(1.8, 9.7, ye + 0.03, ze, hr + 0.03, zr, 'metal', TEJA);
  inclinado(1.8, 9.7, hr + 0.03, zr, hm + 0.03, zb, 'metal', TEJA);
  caja(1.8, 9.7, ye - 0.09, ye + 0.03, ze, ze + 0.05, 'metal', TEJA2);
  caja(1.8, 9.7, hr - 0.02, hr + 0.12, zr - 0.13, zr + 0.13, 'metal', TEJA2);
  // Sheet joints
  for (let i = 0; i <= 10; i++) {
    const x = 1.82 + i * 0.782;
    inclinado(x, x + 0.04, ye + 0.06, ze, hr + 0.06, zr, 'metal', TEJA2);
    inclinado(x, x + 0.04, hr + 0.06, zr, hm + 0.06, zb, 'metal', TEJA2);
  }

  // House front, behind the fence
  pano('frente', 1.8, 9.7, 0, 0.4, zf - 0.01, 'concreto', ZOCALO);
  ventana('frente', 2.3, 4.2, 1.0, 2.7, zf, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 2});
  caja(4.95, 5.95, 0, 2.3, zf - 0.05, zf, 'liso', MADERA);
  ventana('frente', 4.95, 5.95, 2.3, 2.75, zf, {vidrio: VIDRIO, marco: MARCO});
  ventana('frente', 6.7, 9.1, 1.0, 2.7, zf, {vidrio: VIDRIO, marco: MARCO, nx: 4, ny: 2});
  ventana('frente', 0.45, 1.4, 1.1, 2.2, 2.6, {vidrio: VIDRIO, marco: MARCO, nx: 2});

  // Rear openings; the sides are blank party walls
  ventana('fondo', 2.6, 4.2, 1.0, 2.4, zb - 0.06, {vidrio: VIDRIO, marco: MARCO, nx: 2, saliente: 0.05});
  ventana('fondo', 7.0, 8.8, 1.0, 2.4, zb - 0.06, {vidrio: VIDRIO, marco: MARCO, nx: 2, saliente: 0.05});
  pano('fondo', 2.65, 4.15, 1.05, 2.35, zb, 'vidrio', VIDRIO);
  pano('fondo', 7.05, 8.75, 1.05, 2.35, zb, 'vidrio', VIDRIO);
  pano('fondo', 5.2, 6.1, 0, 2.2, zb, 'liso', MADERA);

  // Green corrugated fence, in sheets of slightly uneven height
  const n = 8, w = 7.9 / n;
  const alt = [2.5, 2.52, 2.48, 2.5, 2.6, 2.58, 2.61, 2.57];
  for (let i = 0; i < n; i++) {
    const a = 1.8 + i * w, b = a + w, h = alt[i];
    caja(a, b, 0, h, 0.05, 0.09, 'metal', i % 3 === 1 ? VERDE2 : VERDE);
    for (let k = 0; k < 6; k++) {
      const c = a + 0.04 + k * w / 6;
      caja(c, c + 0.07, 0.04, h, 0.015, 0.05, 'metal', k % 2 ? VERDE2 : VERDE);
    }
    caja(a, a + 0.025, 0, h, 0.005, 0.05, 'metal', VERDE3);
    // Rear posts
    caja(a + 0.02, a + 0.1, 0, 2.4, 0.09, 0.17, 'liso', MADERA);
  }
  caja(1.8, 9.7, 0.5, 0.57, 0.09, 0.14, 'metal', VERDE3);
  caja(1.8, 9.7, 2.0, 2.07, 0.09, 0.14, 'metal', VERDE3);

  // Fence returns that tie into the house
  caja(1.8, 1.85, 0, 2.5, 0.05, zf, 'metal', VERDE);
  caja(9.65, 9.7, 0, 2.55, 0.05, zf, 'metal', VERDE);
  caja(0, 1.8, 0, 2.45, 2.15, 2.19, 'metal', VERDE);
  caja(0, 0.05, 0, 2.45, 2.15, 2.6, 'metal', VERDE);
  for (let k = 0; k < 10; k++) {
    const c = 0.05 + k * 0.17;
    caja(c, c + 0.07, 0.04, 2.45, 2.115, 2.15, 'metal', k % 2 ? VERDE2 : VERDE);
  }
}
