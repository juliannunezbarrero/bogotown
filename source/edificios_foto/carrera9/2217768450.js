export const medidas = { ancho: 22, fondo: 31.6, alto: 17.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9e5539, BR2 = 0x8c4a33, CAP = 0x7d4531, ROOF = 0x8a857d;
  const FR = 0x2a2c30, GL = 0x59656f, GLC = 0xa9b0b2;
  const T = 15.2, P = 15.7, PE = 16.0, N = 5;
  const fl = i => 1.3 + 2.75 * i;

  // ---------- massing ----------
  const vol = (x0, x1, z0, z1) => {
    caja(x0, x1, 0, T, z0, z1, 'ladrillo', BR);
    techo(x0, x1, z0, z1, T + 0.02, 'concreto', ROOF);
  };
  vol(0.1, 3.6, 0.6, 12);        // A left end
  vol(3.6, 8.4, 1.2, 12);        // B
  vol(8.4, 11.2, 0, 12);         // C projecting bay
  vol(11.2, 17, 0.9, 12);        // D
  vol(17, 21.2, 5.8, 7.2);       // right side, window strip
  vol(17, 21.5, 7.2, 12);        // right side, blank wall
  vol(11, 19.5, 12, 21.5);       // recessed link
  vol(14, 21.9, 13.5, 24.5);     // rear right volume
  vol(2, 11, 12, 31.5);          // rear left volume

  // ---------- parapets ----------
  const parX = (x0, x1, z) => {
    caja(x0, x1, T, P, z, z + 0.2, 'ladrillo', BR);
    techo(x0, x1, z, z + 0.2, P + 0.01, 'ladrillo', CAP);
  };
  const parZ = (x, z0, z1) => {
    caja(x, x + 0.2, T, P, z0, z1, 'ladrillo', BR);
    techo(x, x + 0.2, z0, z1, P + 0.01, 'ladrillo', CAP);
  };
  parX(0.1, 3.6, 0.6); parX(3.6, 8.4, 1.2); parX(8.4, 11.2, 0); parX(11.2, 17, 0.9);
  parZ(0.1, 0.8, 11.8); parZ(3.4, 0.8, 1.4); parZ(8.4, 0.2, 1.4); parZ(11, 0.2, 1.1);
  parZ(16.8, 1.1, 2.1);
  parX(0.1, 2.2, 11.8); parZ(2, 12, 31.3); parX(2, 11, 31.3); parZ(10.8, 21.5, 31.3);
  parX(10.8, 14, 21.3); parZ(14, 21.5, 24.3); parX(14, 21.9, 24.3); parZ(21.7, 13.7, 24.3);
  parX(19.3, 21.9, 13.5); parZ(19.3, 11.8, 13.5); parX(19.5, 21.5, 11.8);
  parZ(21.3, 7.4, 11.8); parX(21, 21.5, 7.2); parZ(21, 5.8, 7.2);

  // ---------- oblique right corner ----------
  const oblicuo = (ax, az, bx, bz, h) => {
    const L = Math.hypot(bx - ax, bz - az);
    const nx = (bz - az) / L * 0.2, nz = -(bx - ax) / L * 0.2;
    const cx = ax - nx, cz = az - nz, dx = bx - nx, dz = bz - nz;
    cuad([ax, 0, az], [bx, 0, bz], [bx, h, bz], [ax, h, az], 'ladrillo', BR);
    cuad([cx, T, cz], [dx, T, dz], [dx, h, dz], [cx, h, cz], 'ladrillo', BR);
    cuad([ax, h, az], [bx, h, bz], [dx, h, dz], [cx, h, cz], 'ladrillo', CAP);
    cuad([ax, T, az], [cx, T, cz], [cx, h, cz], [ax, h, az], 'ladrillo', BR);
    cuad([bx, T, bz], [dx, T, dz], [dx, h, dz], [bx, h, bz], 'ladrillo', BR);
  };
  const E = [17, 1.9, 20.5, 3.4], F = [20.1, 4.0, 21.2, 5.8];
  oblicuo(E[0], E[1], E[2], E[3], PE);
  oblicuo(E[2], E[3], F[0], F[1], P);
  oblicuo(F[0], F[1], F[2], F[3], P);
  cuad([17, T, 1.9], [20.5, T, 3.4], [20.1, T, 4.0], [17, T, 5.8], 'concreto', ROOF);
  cuad([17, T, 5.8], [20.1, T, 4.0], [21.2, T, 5.8], [19, T, 5.8], 'concreto', ROOF);

  // window on an oblique wall; c = centre as fraction, w = width in metres
  const ventOb = (s, c, w, y0, y1, col) => {
    const dx = s[2] - s[0], dz = s[3] - s[1], L = Math.hypot(dx, dz);
    const ux = dx / L, uz = dz / L;
    const q = (half, a, b, off, mat, color) => {
      const m = c * L, l = m - half, r = m + half;
      const X = t => s[0] + ux * t + uz * off, Z = t => s[1] + uz * t - ux * off;
      cuad([X(l), a, Z(l)], [X(r), a, Z(r)], [X(r), b, Z(r)], [X(l), b, Z(l)], mat, color);
    };
    q(w / 2 + 0.07, y0 - 0.07, y1 + 0.07, 0.02, 'metal', FR);
    q(w / 2, y0, y1, 0.045, 'vidrio', col);
  };

  // ---------- windows ----------
  for (let i = 0; i < N; i++) {
    const y = fl(i);
    const c1 = i % 2 ? GL : GLC, c2 = i % 3 ? GL : GLC;

    // A: window and tiny bathroom window
    ventana('frente', 0.9, 2.0, y + 0.9, y + 2.2, 0.6, {vidrio: c2, marco: FR, nx: 2});
    ventana('frente', 2.5, 3.0, y + 1.6, y + 2.2, 0.6, {vidrio: GL, marco: FR});
    // B: window and tall narrow window
    ventana('frente', 4.0, 5.3, y + 0.9, y + 2.2, 1.2, {vidrio: c1, marco: FR, nx: 2});
    ventana('frente', 6.7, 7.3, y + 0.6, y + 2.3, 1.2, {vidrio: GL, marco: FR});
    // C: large corner window with low rail
    ventana('frente', 8.75, 11.17, y + 0.4, y + 2.3, 0, {vidrio: c1, marco: FR, nx: 2});
    ventana('der', 0.05, 0.82, y + 0.4, y + 2.3, 11.2, {vidrio: c1, marco: FR});
    caja(8.75, 11.2, y + 0.93, y + 0.99, -0.07, 0.02, 'metal', FR);
    // D: middle window and corner window
    ventana('frente', 12.6, 14.2, y + 0.85, y + 2.2, 0.9, {vidrio: c2, marco: FR, nx: 2});
    ventana('frente', 15.3, 16.97, y + 0.75, y + 2.25, 0.9, {vidrio: c1, marco: FR, nx: 2});
    ventana('der', 0.95, 1.8, y + 0.75, y + 2.25, 17, {vidrio: c1, marco: FR});
    // oblique corner: small windows
    ventOb(E, 0.45, 0.85, y + 1.3, y + 2.1, GL);
    ventOb(F, 0.5, 0.65, y + 1.2, y + 2.1, c2);
    // right side
    ventana('der', 6.1, 6.95, y + 1.3, y + 2.05, 21.2, {vidrio: GL, marco: FR, ny: 2});
    ventana('der', 15.8, 16.6, y + 1.3, y + 2.0, 21.9, {vidrio: c2, marco: FR});
    // left side
    ventana('izq', 3.0, 4.4, y + 0.9, y + 2.2, 0.1, {vidrio: c1, marco: FR, nx: 2});
    ventana('izq', 7.6, 8.4, y + 1.3, y + 2.1, 0.1, {vidrio: GL, marco: FR});
    for (let k = 0; k < 4; k++) {
      const z = 14 + k * 4.4;
      const w = k % 2 ? 0.8 : 1.6;
      ventana('izq', z, z + w, y + (k % 2 ? 1.3 : 0.9), y + 2.2, 2, {vidrio: k % 2 ? GL : c2, marco: FR, nx: k % 2 ? 1 : 2});
    }
    // back
    ventana('fondo', 3.2, 5.0, y + 0.8, y + 2.2, 31.5, {vidrio: c1, marco: FR, nx: 2});
    ventana('fondo', 7.6, 9.4, y + 0.8, y + 2.2, 31.5, {vidrio: c2, marco: FR, nx: 2});
    ventana('fondo', 11.8, 13.2, y + 0.9, y + 2.2, 21.5, {vidrio: GL, marco: FR, nx: 2});
    ventana('fondo', 15.2, 16.8, y + 0.8, y + 2.2, 24.5, {vidrio: c2, marco: FR, nx: 2});
    ventana('fondo', 18.8, 20.4, y + 0.8, y + 2.2, 24.5, {vidrio: c1, marco: FR, nx: 2});
    // rear courtyard side
    ventana('der', 24.0, 25.4, y + 0.9, y + 2.2, 11, {vidrio: GL, marco: FR, nx: 2});
    ventana('der', 28.0, 28.8, y + 1.3, y + 2.1, 11, {vidrio: GL, marco: FR});
  }

  // entrance in the side recess
  ventana('der', 12.2, 13.3, 0.05, 1.98, 19.5, {vidrio: GL, marco: FR, nx: 2});

  // ---------- low brick plinth, slightly darker ----------
  const h = 0.6;
  pano('frente', 0.1, 3.6, 0, h, 0.58, 'ladrillo', BR2);
  pano('frente', 3.6, 8.4, 0, h, 1.18, 'ladrillo', BR2);
  pano('frente', 8.4, 11.2, 0, h, -0.02, 'ladrillo', BR2);
  pano('frente', 11.2, 17, 0, h, 0.88, 'ladrillo', BR2);
  pano('der', 7.2, 12, 0, h, 21.52, 'ladrillo', BR2);
  pano('der', 13.5, 24.5, 0, h, 21.92, 'ladrillo', BR2);

  // ---------- roof elements ----------
  // dark flue cluster seen above the facade, left of the bay
  caja(6.4, 7.6, T, 16.2, 1.7, 2.5, 'ladrillo', BR2);
  for (let k = 0; k < 3; k++) {
    const x = 6.45 + k * 0.38;
    caja(x, x + 0.3, 16.2, 17.0 + (k % 2) * 0.25, 1.9, 2.3, 'metal', 0x26343a);
  }
  // stair / tank housing, set back
  caja(12, 15.5, T, 17.1, 14.5, 18, 'ladrillo', BR);
  techo(11.95, 15.55, 14.45, 18.05, 17.12, 'concreto', ROOF);
}
