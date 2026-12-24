export const medidas = { ancho: 12.4, fondo: 18.1, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e6e5, BLANCO2 = 0xd2d6d6, GRIS = 0x7d8794, GRIS2 = 0x5f6874;
  const NEGRO = 0x1d1f22, VID = 0x8fa3aa, VIDCLARO = 0xb9c4c5, TEJA = 0x9a9fa1, ROJO = 0xc9252c;

  // ---------- RIGHT VOLUME: white building ----------
  const a = 5.4, b = 12.28, zf = 0.9, zr = 1.7, zb = 18.0;
  caja(a, b, 0, 8.2, zr, zb, 'liso', BLANCO);
  // projecting upper floor
  caja(a, b, 4.8, 8.2, zf, zr, 'liso', BLANCO);
  // side and central piers down to the ground
  caja(a, a + 0.3, 0, 4.8, zf, zr, 'liso', BLANCO);
  caja(b - 0.3, b, 0, 4.8, zf, zr, 'liso', BLANCO);
  caja(8.75, 9.05, 0, 4.8, zf, zr, 'liso', BLANCO2);
  // parapet
  caja(a, b, 8.2, 8.65, zf, zf + 0.25, 'liso', BLANCO);
  caja(a, a + 0.2, 8.2, 8.65, zf + 0.25, zb, 'liso', BLANCO2);
  caja(b - 0.2, b, 8.2, 8.65, zf + 0.25, zb, 'liso', BLANCO2);
  caja(a, b, 8.2, 8.65, zb - 0.2, zb, 'liso', BLANCO2);
  // coping and relief around the upper bays
  caja(a, b, 8.6, 8.7, zf - 0.08, zf + 0.3, 'metal', 0xb9bec1);
  caja(8.7, 9.1, 5.6, 8.2, zf - 0.12, zf, 'liso', BLANCO);
  caja(a, a + 0.3, 5.6, 8.2, zf - 0.12, zf, 'liso', BLANCO);
  caja(b - 0.25, b, 5.6, 8.2, zf - 0.12, zf, 'liso', BLANCO);
  caja(a, b, 7.85, 8.2, zf - 0.12, zf, 'liso', BLANCO);

  // upper floor windows
  ventana('frente', 5.95, 8.5, 5.85, 7.65, zf, {vidrio: VIDCLARO, marco: 0xc4c9ca, nx: 2, ny: 2});
  ventana('frente', 9.25, 11.9, 5.75, 7.75, zf, {vidrio: VIDCLARO, marco: 0xc4c9ca, nx: 3, ny: 1});

  // sign band
  caja(a, b, 4.8, 5.55, zf - 0.18, zf, 'liso', 0xf3f4f4);
  const zs = zf - 0.2;
  pano('frente', 5.55, 6.05, 4.92, 5.43, zs, 'liso', ROJO);
  aviso('frente', 6.1, 8.65, 4.88, 5.48, zs, 'Totalimplante', {fondo: 0xf3f4f4, tinta: 0x23479c});
  pano('frente', 9.05, 9.55, 4.92, 5.43, zs, 'liso', ROJO);
  aviso('frente', 9.6, 12.15, 4.88, 5.48, zs, 'Totalimplante', {fondo: 0xf3f4f4, tinta: 0x23479c});

  // raised showroom level
  caja(a + 0.3, b - 0.3, 0, 1.2, 1.25, zr, 'concreto', 0x8d9092);
  ventana('frente', 5.8, 7.2, 1.35, 4.6, zr, {vidrio: VID, marco: 0xd5d8d8, nx: 1, ny: 2});
  ventana('frente', 7.35, 8.65, 1.25, 4.6, zr, {vidrio: 0x5f7078, marco: 0xd5d8d8, nx: 2, ny: 1});
  ventana('frente', 9.15, 11.9, 1.35, 4.6, zr, {vidrio: VID, marco: 0xd5d8d8, nx: 3, ny: 2});
  aviso('frente', 5.95, 6.75, 2.2, 3.4, zr - 0.09, 'Implantes', {fondo: 0xf0f0ee, tinta: ROJO});
  baranda('frente', 9.05, b - 0.3, 1.2, 1.28, {alto: 0.9, color: 0xaab0b3, cada: 0.3});

  // forecourt, entrance steps and black fence
  caja(a + 0.1, b, 0, 0.1, -0.95, 1.25, 'concreto', 0x8b8a86);
  for (let i = 0; i < 6; i++) {
    caja(7.3, 8.7, 0, 1.2 - i * 0.2, 1.05 - i * 0.28, 1.35 - i * 0.28, 'concreto', 0xa3a39f);
  }
  baranda('frente', a + 0.1, 7.3, 0.08, -0.9, {alto: 1.9, color: NEGRO, cada: 0.16});
  baranda('frente', 8.7, b, 0.08, -0.9, {alto: 1.9, color: NEGRO, cada: 0.16});
  baranda('izq', -0.9, zf, 0.08, a + 0.14, {alto: 1.9, color: NEGRO, cada: 0.2});
  baranda('der', -0.9, zf, 0.08, b - 0.04, {alto: 1.9, color: NEGRO, cada: 0.2});
  for (const x of [a + 0.1, 7.22, 8.7, 10.45, b - 0.08]) {
    caja(x, x + 0.08, 0, 2.05, -0.94, -0.86, 'metal', NEGRO);
  }

  // ---------- LEFT VOLUME: grey building, set back ----------
  const l = 0.3, zl = 3.65, zm = 2.4, zc = 4.5;
  caja(l, a, 0, 7.9, zc, zb, 'liso', GRIS);
  // roof slab, intermediate slab (stepping forward on the right)
  caja(l, 3.05, 7.3, 8.05, zl, zc, 'liso', GRIS);
  caja(3.05, a, 7.3, 8.05, zm, zc, 'liso', GRIS);
  caja(l, 3.05, 3.9, 4.6, zl, zc, 'liso', GRIS);
  caja(3.05, a, 3.9, 4.6, zm, zc, 'liso', GRIS);
  caja(l, 3.05, 8.0, 8.12, zl, zc, 'metal', GRIS2);
  caja(3.05, a, 8.0, 8.12, zm, zc, 'metal', GRIS2);
  // columns
  caja(l, l + 0.3, 0, 7.3, zl, zc, 'liso', GRIS);
  caja(2.75, 3.05, 0, 7.3, zl, zc, 'liso', GRIS);
  caja(3.05, 3.3, 0, 7.3, zm, zm + 0.3, 'liso', GRIS);
  caja(a - 0.25, a, 0, 7.3, zm, zc, 'liso', GRIS);
  // dark billboard on the upper floor
  caja(l + 0.3, 2.75, 4.6, 7.3, zl + 0.1, zc, 'liso', 0x24252b);
  aviso('frente', l + 0.4, 2.65, 4.8, 7.15, zl + 0.07, 'TUS PROYECTOS AQUI', {fondo: 0x25242b, tinta: 0xa9a3a6});
  // recessed white glazing
  pano('frente', 3.05, a - 0.25, 4.6, 7.3, zc - 0.02, 'liso', 0xdfe4e3);
  ventana('frente', 3.15, 5.05, 4.75, 7.15, zc - 0.03, {vidrio: 0xc3cfcf, marco: 0xe6e9e8, nx: 2, ny: 1});
  baranda('frente', 3.3, a - 0.25, 4.6, zm + 0.08, {alto: 0.85, color: GRIS2, cada: 0.25});
  // ground floor shops
  ventana('frente', 0.7, 2.65, 0.15, 2.75, zc, {vidrio: 0x54636b, marco: GRIS2, nx: 2, ny: 1});
  ventana('frente', 3.4, 4.25, 0.1, 2.75, zc, {vidrio: 0x46545b, marco: GRIS2, nx: 1, ny: 1});
  caja(4.35, 5.1, 0, 3.3, zm + 0.15, zm + 0.4, 'liso', 0x6e2a30);
  caja(l + 0.3, 2.75, 2.85, 3.9, zl + 0.05, zc, 'liso', GRIS2);
  aviso('frente', 0.7, 2.7, 2.92, 3.7, zl + 0.03, 'FERRETERIA', {fondo: 0x1c4fa0, tinta: 0xf4d824});
  caja(3.3, a - 0.25, 3.2, 3.9, zm + 0.1, zc, 'liso', 0xe9e9e6);
  aviso('frente', 3.35, 5.1, 3.25, 3.87, zm + 0.08, 'EL LOCERO', {fondo: 0xf1f0ec, tinta: ROJO});
  caja(l, a, 0, 0.1, zl, zc, 'concreto', 0x85847f);

  // ---------- ROOFS: low corrugated gables ----------
  function gable(x0, x1, z0, z1, y0, y1, muro) {
    const zm2 = (z0 + z1) / 2;
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, zm2], [x0, y1, zm2], 'metal', TEJA);
    cuad([x0, y1, zm2], [x1, y1, zm2], [x1, y0, z1], [x0, y0, z1], 'metal', TEJA);
    for (const x of [x0, x1]) {
      cuad([x, y0, z0], [x, y1, zm2], [x, y0, z1], [x, y0, zm2], 'liso', muro);
    }
    // sheet seams
    const n = Math.round((x1 - x0) / 0.8);
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      cuad([x - 0.03, y0 + 0.02, z0], [x + 0.03, y0 + 0.02, z0], [x + 0.03, y1 + 0.02, zm2], [x - 0.03, y1 + 0.02, zm2], 'metal', 0x7f8587);
      cuad([x - 0.03, y1 + 0.02, zm2], [x + 0.03, y1 + 0.02, zm2], [x + 0.03, y0 + 0.02, z1], [x - 0.03, y0 + 0.02, z1], 'metal', 0x7f8587);
    }
  }
  gable(a + 0.2, b - 0.2, 2.0, zb - 0.2, 8.2, 9.22, BLANCO2);
  gable(l, a, zc, zb, 7.9, 8.9, GRIS);

  // ---------- BACK ----------
  rejilla(5.8, 12.0, 0.6, 7.8, 3, 2, (x0, x1, y0, y1) => {
    ventana('fondo', x0, x1, y0 + 0.5, y1 - 0.4, zb, {vidrio: VID, marco: 0xc4c9ca, nx: 2});
  }, {margenX: 0.35, margenY: 0.2});
  rejilla(0.6, 5.1, 0.6, 7.6, 2, 2, (x0, x1, y0, y1) => {
    ventana('fondo', x0, x1, y0 + 0.5, y1 - 0.4, zb, {vidrio: VID, marco: GRIS2, nx: 2});
  }, {margenX: 0.35, margenY: 0.2});

  // ---------- SIDES: party walls with slab lines ----------
  pano('izq', zc, zb, 3.95, 4.2, l - 0.01, 'liso', GRIS2);
  pano('der', zf, zb, 4.8, 5.0, b + 0.01, 'liso', BLANCO2);
}
