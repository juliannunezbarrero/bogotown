export const medidas = { ancho: 36.5, fondo: 14.7, alto: 14.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const N = 5, S = 2.5, H = N * S, B = 14.0;
  const BRICK = 0xb8744f, BRICK2 = 0xa9684a, BLUE = 0x4a5180, CREAM = 0xc4bda8;
  const SLAB = 0xb3ac9a, WHITE = 0xe9e9e4, DARK = 0x4b4d55, ROOF = 0x8d8a84;
  const GL = [0x8a979e, 0xb4bcbd, 0x74828b, 0xa3adb0];
  const glass = (i, k) => GL[(i * 3 + k * 5 + ((i * k) % 3)) % 4];

  // Main blocks, each with two window bays, paired loggias and two window bays
  const bloque = (x0, x1, f, id) => {
    const w = x1 - x0, l0 = x0 + 5.2, l1 = x1 - 5.2, xm = (l0 + l1) / 2, R = 1.3;
    caja(x0, l0, 0, H, f, B, 'ladrillo', BRICK);
    caja(l1, x1, 0, H, f, B, 'ladrillo', BRICK);
    caja(l0, l1, 0, H, f + R, B - R, 'ladrillo', BRICK2);
    // central dividers of the loggias
    caja(xm - 0.09, xm + 0.09, 0, H, f - 0.05, f + R, 'concreto', CREAM);
    caja(xm - 0.09, xm + 0.09, 0, H, B - R, B + 0.05, 'concreto', CREAM);
    // cornice and roof
    caja(x0, x1, H, H + 0.2, f - 0.14, B + 0.14, 'concreto', CREAM);
    techo(x0 + 0.25, x1 - 0.25, f + 0.15, B - 0.15, H + 0.22, 'concreto', ROOF);

    const cols = [x0 + 1.0, x0 + 3.15, x1 - 4.1, x1 - 1.95];
    for (let k = 0; k < N; k++) {
      const y = k * S;
      cols.forEach((a, i) => {
        ventana('frente', a, a + 0.95, y + 0.95, y + 2.3, f, {vidrio: glass(i + id, k), marco: WHITE, nx: 2, ny: 1});
        ventana('fondo', a, a + 0.95, y + 0.95, y + 2.3, B, {vidrio: glass(i + id + 2, k), marco: WHITE});
      });
      const pares = [[l0, xm - 0.09], [xm + 0.09, l1]];
      pares.forEach(([a, b], i) => {
        ventana('frente', a + 0.12, b - 0.12, y + 0.06, y + 2.15, f + R, {vidrio: glass(i + id + 1, k), marco: WHITE, nx: 2, ny: 1});
        ventana('fondo', a + 0.12, b - 0.12, y + 0.06, y + 2.15, B - R, {vidrio: glass(i + id, k), marco: WHITE});
        if (k > 0) {
          baranda('frente', a, b, y, f - 0.02, {alto: 0.95, color: WHITE, cada: 0.2});
          baranda('fondo', a, b, y, B + 0.02, {alto: 0.95, color: WHITE, cada: 0.5});
        }
      });
      if (k > 0) {
        // balcony slabs
        caja(l0, l1, y - 0.2, y, f - 0.09, f + R, 'concreto', SLAB);
        caja(l0, l1, y - 0.2, y, B - R, B + 0.09, 'concreto', SLAB);
        // blue bands directly over the window heads
        for (const [a, b] of [[x0, l0], [l1, x1]]) {
          caja(a, b, y - 0.17, y - 0.01, f - 0.04, f + 0.05, 'liso', BLUE);
          caja(a, b, y - 0.17, y - 0.01, B - 0.05, B + 0.04, 'liso', BLUE);
        }
        pano('izq', f, B, y - 0.17, y - 0.01, x0 - 0.02, 'liso', BLUE);
        pano('der', f, B, y - 0.17, y - 0.01, x1 + 0.02, 'liso', BLUE);
      }
    }
    // downpipes
    caja(x1 - 0.2, x1 - 0.1, 0, H, f - 0.09, f + 0.02, 'metal', CREAM);
    caja(x0 + 0.1, x0 + 0.2, 0, H, f - 0.09, f + 0.02, 'metal', CREAM);

    // rooftop volume, set back above the loggias
    const p0 = x0 + w / 2 - 2.7, p1 = x0 + w / 2 + 2.7;
    caja(p0, p1, H, 14.7, 4.4, 9.8, 'ladrillo', BRICK2);
    caja(p0 - 0.08, p1 + 0.08, 14.7, 14.85, 4.32, 9.88, 'metal', DARK);
    for (const [c, p] of [['frente', 4.4], ['fondo', 9.8]]) {
      ventana(c, p0 + 0.25, p0 + 0.95, 13.1, 14.55, p, {vidrio: GL[0], marco: WHITE});
      ventana(c, p1 - 0.95, p1 - 0.25, 13.1, 14.55, p, {vidrio: GL[2], marco: WHITE});
    }
    // small service box
    caja(x0 + 2.2, x0 + 3.9, H, H + 0.85, 5.5, 8, 'ladrillo', BRICK2);
    caja(x0 + 2.15, x0 + 3.95, H + 0.85, H + 0.95, 5.45, 8.05, 'metal', DARK);
  };
  bloque(1.6, 16.7, 0.3, 0);
  bloque(19.8, 34.9, 0.1, 1);

  // Recessed link between both blocks
  const cf = 2.8, cb = 13.6;
  caja(16.7, 19.8, 0, H, cf, cb, 'ladrillo', BRICK2);
  caja(16.7, 19.8, H, H + 0.2, cf - 0.08, cb + 0.08, 'concreto', CREAM);
  techo(16.7, 19.8, cf + 0.1, cb - 0.1, H + 0.22, 'concreto', ROOF);
  caja(16.7, 19.8, H, 13.7, 4.8, 11, 'ladrillo', BRICK);
  caja(16.7, 19.8, 13.7, 13.82, 4.72, 11.08, 'metal', DARK);
  for (let k = 0; k < N; k++) {
    const y = k * S;
    ventana('frente', 16.95, 17.8, y + 0.95, y + 2.3, cf, {vidrio: glass(1, k), marco: WHITE});
    ventana('frente', 18.7, 19.55, y + 0.95, y + 2.3, cf, {vidrio: glass(2, k), marco: WHITE});
    if (k > 0) {
      caja(16.7, 19.8, y - 0.17, y - 0.01, cf - 0.04, cf + 0.05, 'liso', BLUE);
      caja(16.7, 19.8, y - 0.17, y - 0.01, cb - 0.05, cb + 0.04, 'liso', BLUE);
      ventana('fondo', 17.55, 18.95, y + 0.8, y + 2.2, cb, {vidrio: glass(0, k), marco: WHITE});
    }
  }
  // Rear stair entrance
  ventana('fondo', 17.45, 19.05, 0.03, 2.15, cb, {vidrio: 0x5f6b72, marco: DARK, nx: 2, ny: 1});
  caja(17.2, 19.3, 2.2, 2.32, cb, 14.0, 'concreto', CREAM);

  // Stepped end bays, mirrored at both ends
  for (const der of [false, true]) {
    const cara = der ? 'der' : 'izq';
    const a = der ? 34.9 : 0.5, b = der ? 36.0 : 1.6;
    const c = der ? 34.9 : 0, d = der ? 36.5 : 1.6;
    const e1 = der ? b : a, e2 = der ? d : c, o = der ? 0.02 : -0.02;
    const z0 = 2.8, z1 = 7.2, z2 = 11.9;
    caja(a, b, 0, 12.9, z0, z1, 'ladrillo', BRICK);
    caja(a, b, 12.9, 13.02, z0 - 0.05, z1, 'metal', DARK);
    caja(c, d, 0, 13.7, z1, z2, 'ladrillo', BRICK2);
    caja(c, d, 13.7, 13.82, z1 - 0.05, z2, 'metal', DARK);
    // raised inner part joining the end bays to the roof
    const r0 = der ? 33.1 : 1.6, r1 = der ? 34.9 : 3.4;
    caja(r0, r1, H, 13.7, z1 - 2.2, z2, 'ladrillo', BRICK2);
    caja(r0, r1, 13.7, 13.82, z1 - 2.25, z2, 'metal', DARK);
    for (let k = 0; k < N; k++) {
      const y = k * S;
      ventana('frente', a + 0.14, b - 0.14, y + 0.95, y + 2.3, z0, {vidrio: glass(der ? 3 : 1, k), marco: WHITE});
      ventana('fondo', c + 0.35, d - 0.35, y + 0.95, y + 2.3, z2, {vidrio: glass(2, k), marco: WHITE});
      ventana(cara, 5.7, 6.2, y + 1.2, y + 2.25, e1, {vidrio: GL[2], marco: WHITE});
      if (k > 0) {
        const q0 = y - 0.17, q1 = y - 0.01;
        pano('frente', a, b, q0, q1, z0 - 0.02, 'liso', BLUE);
        pano(cara, z0, z1, q0, q1, e1 + o, 'liso', BLUE);
        pano('frente', der ? b : c, der ? d : a, q0, q1, z1 - 0.02, 'liso', BLUE);
        pano(cara, z1, z2, q0, q1, e2 + (der ? -0.0 : 0.0) + o, 'liso', BLUE);
        pano('fondo', c, d, q0, q1, z2 + 0.02, 'liso', BLUE);
      }
    }
    // band at roof level
    pano('frente', a, b, H - 0.16, H, z0 - 0.02, 'liso', BLUE);
    pano(cara, z0, z1, H - 0.16, H, e1 + o, 'liso', BLUE);
    pano(cara, z1, z2, H - 0.16, H, e2 + o, 'liso', BLUE);
  }
}
