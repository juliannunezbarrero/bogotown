export const medidas = { ancho: 12, fondo: 9.6, alto: 23 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const crema = 0xd8d0bb, oscuro = 0x3b3d43, negro = 0x202226, blanco = 0xe6e5df;
  const gris = 0xa9adad, vid = 0x3a444c, marco = 0x25272b, losa = 0x8d8b85;
  const R = 11.0, P = 11.7, B = 2.7;

  // ---------- Ground floor, recessed behind the fence ----------
  caja(1.0, 9.0, 0, B, 1.3, 6.4, 'liso', 0x55534f);
  caja(0.1, 0.5, 0, B, 0.1, 0.5, 'liso', oscuro);
  caja(0.1, 0.4, 0, B, 6.1, 6.5, 'liso', oscuro);
  caja(3.3, 3.6, 0, B, 0.2, 0.5, 'liso', oscuro);
  ventana('frente', 1.5, 3.1, 0.9, 2.3, 1.3, {vidrio: vid, marco, nx: 2});
  ventana('frente', 3.8, 5.8, 0.1, 2.3, 1.3, {vidrio: vid, marco, nx: 3});
  ventana('izq', 2.0, 3.6, 0.9, 2.3, 1.0, {vidrio: vid, marco, nx: 2});
  ventana('izq', 4.3, 5.8, 0.9, 2.3, 1.0, {vidrio: vid, marco, nx: 2});
  baranda('frente', 0.1, 6.2, 0, 0.15, {alto: 2.2, color: negro, cada: 0.17});
  baranda('izq', 0.1, 6.5, 0, 0.15, {alto: 2.2, color: negro, cada: 0.17});

  // ---------- Upper volumes ----------
  caja(0.1, 6.3, B, R, 0.1, 6.5, 'liso', crema);
  caja(6.3, 9.2, B, R, 3.5, 6.5, 'liso', crema);
  caja(2.8, 9.2, 0, R, 6.4, 9.4, 'liso', crema);
  caja(9.1, 11.7, 0, R, 3.15, 6.3, 'liso', crema);
  // White canopy edge under the first upper floor
  caja(0.1, 6.2, 2.58, 2.74, -0.4, 0.3, 'liso', blanco);
  caja(0.03, 0.3, 2.58, 2.74, 0.1, 6.5, 'liso', blanco);

  // Dark cladding on the corner
  caja(0.05, 0.95, 2.74, P, 0.04, 0.2, 'liso', oscuro);
  caja(0.05, 0.2, 2.74, P, 0.04, 0.75, 'liso', oscuro);
  for (let y = 3.2; y < 11.5; y += 0.6) {
    pano('frente', 0.05, 0.95, y, y + 0.03, 0.03, 'liso', 0x5a5c62);
    pano('izq', 0.04, 0.75, y, y + 0.03, 0.04, 'liso', 0x5a5c62);
  }

  // ---------- Dark parapets and roofs ----------
  caja(0.9, 6.3, 10.9, P, 0.06, 0.25, 'liso', oscuro);
  caja(0.06, 0.25, 10.9, P, 0.7, 6.52, 'liso', oscuro);
  caja(0.2, 2.9, 10.9, P, 6.35, 6.53, 'liso', oscuro);
  caja(2.77, 2.95, 10.9, P, 6.5, 9.42, 'liso', crema);
  caja(2.9, 9.22, 10.9, P, 9.25, 9.43, 'liso', crema);
  caja(9.05, 9.23, 10.9, P, 6.2, 9.3, 'liso', crema);
  caja(9.2, 11.73, 10.9, P, 3.11, 3.3, 'liso', oscuro);
  caja(11.55, 11.73, 10.9, P, 3.2, 6.3, 'liso', oscuro);
  caja(9.2, 11.6, 10.9, P, 6.14, 6.32, 'liso', oscuro);
  techo(0.25, 9.05, 3.9, 6.35, R + 0.02, 'concreto', losa);
  techo(0.25, 6.2, 0.25, 3.9, R + 0.02, 'concreto', losa);
  techo(2.95, 9.05, 6.35, 9.25, R + 0.02, 'concreto', losa);
  techo(9.2, 11.55, 3.3, 6.14, R + 0.02, 'concreto', losa);

  // ---------- Stair tower with glazed strip ----------
  const T = 12.5;
  caja(6.2, 9.2, 0, T, 0.05, 3.9, 'liso', oscuro);
  caja(6.15, 9.23, T, T + 0.12, 0.02, 3.95, 'liso', 0x4b4d53);
  for (let i = 0; i < 3; i++) {
    const y = 2.95 + i * 2.7;
    ventana('frente', 6.75, 8.65, y, y + 2.62, 0.05, {vidrio: 0x46525b, marco: negro, nx: 2, ny: 3, grosor: 0.06});
  }
  for (let y = 11.2; y < 12.4; y += 0.45)
    pano('frente', 6.2, 9.2, y, y + 0.03, 0.04, 'liso', 0x5a5c62);
  // Entrance
  ventana('frente', 6.9, 8.4, 0.05, 2.35, 0.05, {vidrio: 0x2f383e, marco: 0x6d7073, nx: 2});
  caja(6.6, 8.8, 2.5, 2.65, -0.6, 0.1, 'liso', blanco);

  // ---------- Windows of the three upper floors ----------
  const filas = [[3.45, 5.2], [6.15, 7.85], [8.8, 10.5]];
  const op = {vidrio: vid, marco, grosor: 0.1, saliente: 0.08, nx: 2};
  for (const [y0, y1] of filas) {
    // main facade: slot window + large window
    ventana('frente', 1.3, 2.85, y1 - 0.45, y1, 0.1, {vidrio: vid, marco, nx: 2, grosor: 0.06});
    ventana('frente', 3.65, 5.8, y0, y1, 0.1, op);
    // left side
    ventana('izq', 1.05, 3.15, y0 + 0.15, y1, 0.1, {vidrio: vid, marco, grosor: 0.1, saliente: 0.06, nx: 2});
    ventana('izq', 3.95, 5.95, y0 + 0.15, y1, 0.1, {vidrio: vid, marco, grosor: 0.1, saliente: 0.06, nx: 2});
    // set-back right wing
    ventana('frente', 9.65, 11.1, y0, y1, 3.15, op);
    // back
    ventana('fondo', 3.6, 5.3, y0 + 0.2, y1, 9.4, op);
    ventana('fondo', 6.7, 8.4, y0 + 0.2, y1, 9.4, op);
    ventana('fondo', 0.9, 2.1, y0 + 0.5, y1, 6.5, op);
  }
  // Right wing ground floor
  caja(9.2, 11.7, 0, 2.6, 3.1, 3.2, 'liso', 0x4a4a4b);
  ventana('frente', 9.7, 11.2, 0.9, 2.3, 3.1, {vidrio: vid, marco, nx: 2});
  caja(9.2, 11.7, 2.58, 2.74, 2.95, 3.2, 'liso', blanco);
  // Back service door
  pano('fondo', 5.6, 6.5, 0, 2.1, 9.42, 'metal', 0x55585b);

  // ---------- Rooftop elements ----------
  caja(0.6, 1.7, R, 12.0, 4.4, 6.0, 'concreto', 0xb9ab92);
  caja(4.3, 5.8, R, 12.1, 3.9, 5.6, 'liso', 0xc9c4b6);
  caja(4.5, 5.3, 12.1, 13.1, 4.2, 5.0, 'liso', 0xdcdcd6);
  caja(4.45, 5.35, 13.1, 13.18, 4.15, 5.05, 'liso', 0xc6c8c5);
  // Satellite dish on the tower
  caja(8.28, 8.34, T, 13.05, 0.9, 0.96, 'metal', 0x3a3c3e);
  cuad([8.0, 12.9, 0.8], [8.6, 12.9, 0.8], [8.7, 13.3, 1.0], [7.95, 13.3, 1.0], 'metal', 0x2f3336);

  // ---------- Telecom lattice mast ----------
  const cx = 2.6, cz = 3.4, m = 0.6, top = 21.4;
  const xa = cx - m, xb = cx + m, za = cz - m, zb = cz + m;
  caja(xa - 0.15, xb + 0.15, R, R + 0.25, za - 0.15, zb + 0.15, 'concreto', 0x9a9a95);
  for (const x of [xa, xb]) for (const z of [za, zb])
    caja(x - 0.05, x + 0.05, R, top, z - 0.05, z + 0.05, 'metal', gris);
  const n = 11, h = (top - R - 0.3) / n, w = 0.07;
  for (let i = 0; i < n; i++) {
    const y = R + 0.25 + i * h, y2 = y + h;
    for (const z of [za, zb]) {
      cuad([xa, y, z], [xa, y + w, z], [xb, y2 + w, z], [xb, y2, z], 'metal', gris);
      cuad([xb, y, z], [xb, y + w, z], [xa, y2 + w, z], [xa, y2, z], 'metal', gris);
      caja(xa, xb, y2 - 0.03, y2 + 0.03, z - 0.03, z + 0.03, 'metal', gris);
    }
    for (const x of [xa, xb]) {
      cuad([x, y, za], [x, y + w, za], [x, y2 + w, zb], [x, y2, zb], 'metal', gris);
      cuad([x, y, zb], [x, y + w, zb], [x, y2 + w, za], [x, y2, za], 'metal', gris);
      caja(x - 0.03, x + 0.03, y2 - 0.03, y2 + 0.03, za, zb, 'metal', gris);
    }
  }
  // Ladder rail and cable tray
  caja(cx - 0.18, cx + 0.18, R, top, za - 0.04, za + 0.02, 'metal', 0x74797c);
  // Antenna levels: arms, poles and panels
  for (const [y, r] of [[17.7, 1.45], [20.3, 1.15]]) {
    for (const dy of [-0.4, 0.5]) {
      caja(cx - r, cx + r, y + dy, y + dy + 0.07, cz - 0.04, cz + 0.04, 'metal', gris);
      caja(cx - 0.04, cx + 0.04, y + dy, y + dy + 0.07, cz - r, cz + r, 'metal', gris);
      for (const s of [-1, 1]) {
        caja(xa, xb, y + dy, y + dy + 0.07, cz + s * m - 0.04, cz + s * m + 0.04, 'metal', gris);
      }
    }
    for (const s of [-1, 1]) {
      const px = cx + s * r, pz = cz + s * r;
      caja(px - 0.15, px + 0.15, y - 0.9, y + 1.1, cz - 0.17, cz + 0.17, 'liso', 0xe2e3df);
      caja(cx - 0.17, cx + 0.17, y - 0.9, y + 1.1, pz - 0.15, pz + 0.15, 'liso', 0xe2e3df);
      // Radio units beside the mast
      caja(cx + s * 0.8 - 0.15, cx + s * 0.8 + 0.15, y - 0.5, y + 0.2, cz - 0.15, cz + 0.15, 'metal', 0xc4c7c5);
    }
  }
  // Top frame and lightning rod
  caja(xa, xb, top - 0.08, top, za, zb, 'metal', gris);
  caja(cx - 0.03, cx + 0.03, top, 23, cz - 0.03, cz + 0.03, 'metal', 0x8b9092);
}
