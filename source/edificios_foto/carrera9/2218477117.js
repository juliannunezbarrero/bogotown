export const medidas = { ancho: 13.2, fondo: 25.4, alto: 13.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0593a, BR2 = 0x9a4c33, WH = 0xdedcd5, GR = 0xa9a59c;
  const GL = 0x39454c, FR = 0xe6e3da, DK = 0x35302c, WOOD = 0xa58d68, VERDE = 0x3f5a2b;
  const L = 0.15, R = 13.05, H = 11.4;

  // ---------- main volumes ----------
  caja(L, R, 0, 5.3, 1.6, 11.9, 'ladrillo', BR);
  caja(L, 9.6, 5.3, H, 0.7, 11.9, 'ladrillo', BR);
  caja(9.6, R, 5.3, H, 1.6, 11.9, 'ladrillo', BR);
  caja(L, 9.6, 5.1, 5.3, 0.7, 1.7, 'concreto', WH);
  caja(3.45, 10.05, 0, H, 11.9, 16.1, 'ladrillo', BR2);
  caja(L, R, 0, H, 16.1, 22.85, 'ladrillo', BR2);
  caja(L, 9.05, 0, H, 22.85, 25.2, 'ladrillo', BR2);

  // ---------- roof ----------
  techo(L, 9.6, 0.7, 11.9, H + 0.02, 'concreto', GR);
  techo(9.6, R, 1.6, 11.9, H + 0.02, 'concreto', GR);
  techo(3.45, 10.05, 11.9, 16.1, H + 0.02, 'concreto', GR);
  techo(L, R, 16.1, 22.85, H + 0.02, 'concreto', GR);
  techo(L, 9.05, 22.85, 25.2, H + 0.02, 'concreto', GR);
  const T = 11.9;
  const muro = (a, b, c, d) => {
    caja(a, b, H, T, c, d, 'ladrillo', BR);
    caja(a, b, T, T + 0.08, c, d, 'concreto', WH);
  };
  muro(L, 9.6, 0.7, 0.88);
  muro(9.42, 9.6, 0.88, 1.6);
  muro(9.42, R, 1.6, 1.78);
  muro(L, L + 0.18, 0.88, 11.9);
  muro(R - 0.18, R, 1.78, 11.9);
  muro(L + 0.18, 3.45, 11.72, 11.9);
  muro(10.05, R - 0.18, 11.72, 11.9);
  muro(3.45, 3.63, 11.9, 16.1);
  muro(9.87, 10.05, 11.9, 16.1);
  muro(L, 3.45, 16.1, 16.28);
  muro(10.05, R, 16.1, 16.28);
  muro(L, L + 0.18, 16.28, 25.2);
  muro(R - 0.18, R, 16.28, 22.85);
  muro(9.05, R - 0.18, 22.67, 22.85);
  muro(8.87, 9.05, 22.85, 25.2);
  muro(L + 0.18, 8.87, 25.02, 25.2);
  // stair bulkhead and water tank base
  caja(4.6, 8.2, H, 13.2, 9.6, 13.4, 'ladrillo', BR2);
  caja(4.5, 8.3, 13.2, 13.3, 9.5, 13.5, 'concreto', GR);
  pano('frente', 5.2, 6.1, H, 13.0, 9.57, 'metal', 0x6a6a66);
  ventana('frente', 6.7, 7.8, 12.2, 12.9, 9.6, {vidrio: GL, marco: FR});

  // ---------- semi-basement: garage ----------
  caja(5.2, 7.9, 0, 2.4, 0.5, 1.6, 'liso', WH);
  pano('frente', 5.4, 7.7, 0.02, 2.05, 0.48, 'liso', DK);
  for (let i = 0; i < 8; i++) {
    const a = 5.42 + i * 0.285;
    caja(a, a + 0.25, 0.03, 2.0, 0.42, 0.5, 'liso', WOOD);
  }
  caja(5.4, 7.7, 1.0, 1.08, 0.39, 0.5, 'liso', 0x7d6748);
  baranda('frente', 5.2, 7.9, 2.4, 0.56, {alto: 0.85, color: DK, cada: 0.16});
  baranda('der', 0.56, 1.6, 2.4, 7.85, {alto: 0.85, color: DK, cada: 0.16});

  // ---------- entrance staircase ----------
  const n = 12, prof = 1.8 / 11, alt = 2.4 / n;
  for (let i = 0; i < n; i++) {
    const z0 = -1.1 + i * prof;
    caja(2.3, 5.0, i * alt, (i + 1) * alt, z0, 1.6, 'ladrillo', i % 2 ? 0x9c5f49 : 0xa86a52);
  }
  // stepped brick side walls
  for (let i = 0; i < 4; i++) {
    const z0 = -1.1 + i * 0.6, y = 0.95 + i * 0.6;
    const z1 = i === 3 ? 1.6 : z0 + 0.6;
    caja(2.1, 2.3, 0, y, z0, z1, 'ladrillo', BR);
    caja(2.1, 2.3, y, y + 0.06, z0, z1, 'concreto', WH);
    caja(5.0, 5.2, 0, y, z0, z1, 'ladrillo', BR);
    caja(5.0, 5.2, y, y + 0.06, z0, z1, 'concreto', WH);
  }

  // ---------- planters ----------
  caja(L, 2.1, 0, 1.0, -0.1, 1.6, 'ladrillo', BR2);
  caja(L + 0.15, 1.95, 1.0, 1.45, 0.1, 1.4, 'liso', VERDE);
  caja(7.9, R, 0, 0.8, -0.3, 1.6, 'ladrillo', BR2);
  caja(8.1, R - 0.15, 0.8, 1.2, -0.1, 0.6, 'liso', VERDE);
  caja(7.9, R, 0.8, 1.7, 0.8, 1.6, 'ladrillo', BR);
  caja(8.1, R - 0.15, 1.7, 1.95, 0.95, 1.45, 'liso', VERDE);

  // ---------- first floor openings ----------
  const reja = (a0, a1, y0, y1, z) => {
    const k = Math.round((a1 - a0) / 0.24);
    for (let i = 0; i <= k; i++) {
      const x = a0 + (a1 - a0 - 0.03) * i / k;
      caja(x, x + 0.03, y0, y1, z - 0.12, z, 'metal', WH);
    }
    for (let j = 0; j < 3; j++) {
      const y = y0 + (y1 - y0 - 0.03) * j / 2;
      caja(a0, a1, y, y + 0.03, z - 0.13, z, 'metal', WH);
    }
  };
  ventana('frente', 0.4, 2.35, 3.35, 4.75, 1.6, {vidrio: GL, marco: FR, nx: 3});
  reja(0.4, 2.35, 3.35, 4.75, 1.6);
  caja(0.3, 2.45, 3.22, 3.35, 1.48, 1.6, 'concreto', WH);
  // gridded entrance screen with door
  ventana('frente', 3.4, 4.5, 2.42, 4.8, 1.6, {vidrio: GL, marco: FR, nx: 3, ny: 5});
  ventana('frente', 4.5, 5.4, 2.42, 4.8, 1.6, {vidrio: 0x2d3336, marco: FR, nx: 2, ny: 5, grosor: 0.1});
  ventana('frente', 5.4, 6.15, 2.9, 4.8, 1.6, {vidrio: GL, marco: FR, nx: 2, ny: 4});
  ventana('frente', 6.55, 9.4, 3.35, 4.75, 1.6, {vidrio: GL, marco: FR, nx: 4});
  reja(6.55, 9.4, 3.35, 4.75, 1.6);
  caja(6.45, 9.5, 3.22, 3.35, 1.48, 1.6, 'concreto', WH);
  ventana('frente', 10.2, 12.2, 3.35, 4.75, 1.6, {vidrio: GL, marco: FR, nx: 3});
  reja(10.2, 12.2, 3.35, 4.75, 1.6);
  caja(10.1, 12.3, 3.22, 3.35, 1.48, 1.6, 'concreto', WH);

  // ---------- upper floors ----------
  // projecting white central bay
  caja(3.2, 6.35, 5.1, 11.2, 0.25, 0.7, 'liso', WH);
  for (let f = 0; f < 2; f++) {
    const b = 5.1 + f * 3.05;
    // left brick bay
    ventana('frente', 1.0, 2.75, b + 1.2, b + 2.65, 0.7, {vidrio: GL, marco: FR, nx: 2, grosor: 0.1});
    caja(0.9, 2.85, b + 1.07, b + 1.2, 0.58, 0.7, 'concreto', WH);
    // central bay glazing
    ventana('frente', 3.45, 6.1, b + 1.15, b + 2.7, 0.25, {vidrio: GL, marco: FR, nx: 4});
    // white balcony beside the bay
    caja(6.35, 9.6, b, b + 0.2, 0.25, 0.7, 'liso', WH);
    caja(6.35, 9.6, b + 0.2, b + 1.1, 0.25, 0.37, 'liso', WH);
    caja(9.48, 9.6, b + 0.2, b + 1.1, 0.37, 0.7, 'liso', WH);
    ventana('frente', 6.6, 9.35, b + 0.25, b + 2.65, 0.7, {vidrio: 0x2b3439, marco: DK, nx: 4});
    // right recessed brick balcony
    caja(9.6, R, b, b + 0.2, 0.35, 1.6, 'concreto', WH);
    caja(9.6, R, b + 0.2, b + 1.1, 0.35, 0.5, 'ladrillo', BR);
    caja(R - 0.15, R, b + 0.2, b + 1.1, 0.5, 1.6, 'ladrillo', BR);
    caja(9.6, R, b + 1.1, b + 1.16, 0.33, 0.52, 'concreto', WH);
    ventana('frente', 9.95, 12.7, b + 0.25, b + 2.65, 1.6, {vidrio: 0x2b3439, marco: DK, nx: 4});
  }
  // roof slab over the right-hand balconies
  caja(9.6, R, 11.2, H, 0.5, 1.6, 'concreto', WH);
  // thin slab line on the left brick bay
  caja(L, 3.2, 8.15, 8.3, 0.64, 0.7, 'concreto', WH);

  // ---------- light wells ----------
  for (let f = 0; f < 4; f++) {
    const y = f === 0 ? 0.9 : 3.35 + (f - 1) * 2.95;
    ventana('izq', 12.9, 15.1, y, y + 1.3, 3.45, {vidrio: GL, marco: FR, nx: 2});
    ventana('der', 12.9, 15.1, y, y + 1.3, 10.05, {vidrio: GL, marco: FR, nx: 2});
    ventana('fondo', 0.9, 2.7, y, y + 1.3, 11.9, {vidrio: GL, marco: FR, nx: 2});
    ventana('fondo', 10.7, 12.4, y, y + 1.3, 11.9, {vidrio: GL, marco: FR, nx: 2});
    // back facade
    ventana('fondo', 0.9, 3.7, y, y + 1.4, 25.2, {vidrio: GL, marco: FR, nx: 3});
    ventana('fondo', 5.3, 8.1, y, y + 1.4, 25.2, {vidrio: GL, marco: FR, nx: 3});
    ventana('fondo', 10.0, 12.3, y, y + 1.4, 22.85, {vidrio: GL, marco: FR, nx: 2});
    if (f > 0) {
      caja(L, 9.05, y - 0.95, y - 0.8, 25.2, 25.26, 'concreto', GR);
      caja(9.05, R, y - 0.95, y - 0.8, 22.85, 22.9, 'concreto', GR);
    }
  }
}
