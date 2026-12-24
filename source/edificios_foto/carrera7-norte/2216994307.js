export const medidas = { ancho: 55.8, fondo: 9.7, alto: 17.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 55.8;
  const BRICK = 0x9a5b43, CREAM = 0xb9a988, SIDE = 0xb8a578, TOWER = 0x938a6e;
  const TILE = 0xa66f5b, TILE2 = 0x875444, TRIM = 0xcfcabb, WHITE = 0xdedbd2, DARK = 0x35322e;
  const FR = 0xdad7ce;
  const GLASS = [0x5f6b70, 0x77807f, 0x4a5559, 0x9a9d97, 0x667277];
  const Z0 = 0.45, Z1 = 8.85, H = 15.7, P = 2.6, SILL = 3.6;
  const X0 = 0.15, X1 = W - 0.15;
  const centers = [9.3, 27.9, 46.5];
  const glass = (a, b) => GLASS[(a * 7 + b * 3) % 5];

  // ---- massing ----
  caja(X0, X1, 2.75, H, Z0, Z1, 'ladrillo', BRICK);
  caja(X0, X1, 0, 2.75, 1.4, Z1, 'ladrillo', 0x7f5140);
  cuad([X0, 2.74, Z0], [X1, 2.74, Z0], [X1, 2.74, 1.4], [X0, 2.74, 1.4], 'concreto', 0x8f897c);

  // ---- end walls: cream render with two recessed vertical brick strips ----
  const strips = [[2.9, 3.8], [5.5, 6.4]];
  for (const e of [0, 1]) {
    const a = e ? X1 : 0, b = e ? W : 0.15;
    const cara = e ? 'der' : 'izq', p = e ? X1 : X0;
    caja(a, b, 0, H, Z0, 2.9, 'concreto', SIDE);
    caja(a, b, 0, H, 3.8, 5.5, 'concreto', SIDE);
    caja(a, b, 0, H, 6.4, Z1, 'concreto', SIDE);
    strips.forEach((s, k) => {
      caja(a, b, 0, 3.1, s[0], s[1], 'concreto', SIDE);
      caja(a, b, 15.0, H, s[0], s[1], 'concreto', SIDE);
      for (let f = 0; f < 5; f++) {
        const y = SILL - 0.1 + f * P;
        ventana(cara, s[0] + 0.2, s[1] - 0.2, y, y + 1.4, p, { vidrio: glass(f, k + e), marco: FR, grosor: 0.05 });
      }
    });
  }

  // ---- half module: spans measured from the edge of the stair tower ----
  const big = [[0.7, 2.9, 3], [5.5, 7.0, 2]];
  const small = [4.0, 4.8];
  const piers = [[0, 0.7], [2.9, 5.5], [7.0, 7.8]];
  centers.forEach((c, m) => {
    for (const s of [-1, 1]) {
      const span = (u0, u1) => s > 0 ? [c + 1.5 + u0, c + 1.5 + u1] : [c - 1.5 - u1, c - 1.5 - u0];
      const id = m * 2 + (s > 0 ? 1 : 0);

      // ground floor piers and recessed bays
      for (const q of piers) {
        const r = span(q[0], q[1]);
        caja(Math.max(r[0], X0), Math.min(r[1], X1), 0, 2.75, Z0, 1.4, 'ladrillo', BRICK);
      }
      big.forEach((q, k) => {
        const r = span(q[0], q[1]);
        ventana('frente', r[0] + 0.1, r[1] - 0.1, 0.15, 2.4, 1.4, { vidrio: 0x30363a, marco: 0x6b675e, nx: q[2], ny: 2 });
        baranda('frente', r[0], r[1], 0, 0.7, { alto: 1.1, color: WHITE, cada: 0.3 });

        // cream column with windows, front and back
        caja(r[0], r[1], 2.75, H, Z0 - 0.04, Z0 + 0.05, 'concreto', CREAM);
        caja(r[0], r[1], 2.75, H, Z1 - 0.05, Z1 + 0.04, 'concreto', CREAM);
        for (let f = 0; f < 5; f++) {
          const y = SILL + f * P;
          ventana('frente', r[0] + 0.04, r[1] - 0.04, y, y + 1.27, Z0 - 0.04, { vidrio: glass(f + id, k + f), marco: FR, grosor: 0.06, nx: q[2] });
          caja(r[0], r[1], y - 0.09, y, Z0 - 0.12, Z0, 'concreto', TRIM);
          ventana('fondo', r[0] + 0.04, r[1] - 0.04, y, y + 1.27, Z1 + 0.04, { vidrio: glass(f + id, k + 2), marco: FR, grosor: 0.06, nx: 2 });
        }
        ventana('fondo', r[0] + 0.1, r[1] - 0.1, 1.0, 2.2, Z1, { vidrio: 0x4a5559, marco: FR, nx: 2 });
      });

      // small windows in the brick
      const r = span(small[0], small[1]);
      for (let f = 0; f < 5; f++) {
        const y = SILL + 0.3 + f * P;
        ventana('frente', r[0], r[1], y, y + 0.95, Z0, { vidrio: glass(f, id + 1), marco: FR, grosor: 0.06, nx: 2 });
        caja(r[0] - 0.05, r[1] + 0.05, y - 0.08, y, Z0 - 0.08, Z0 + 0.02, 'concreto', TRIM);
        ventana('fondo', r[0], r[1], y, y + 0.95, Z1, { vidrio: glass(f, id + 2), marco: FR, grosor: 0.06 });
      }

      // white downpipe beside the tower
      const d = span(0.05, 0.16);
      caja(d[0], d[1], 0, H, Z0 - 0.11, Z0 + 0.02, 'liso', WHITE);
    }

    // ---- projecting stair tower ----
    const L = c - 1.5, R = c + 1.5, T = 16.35, hw = 0.5, zb = 0.3;
    caja(L, R, 0, T, zb, 1.6, 'concreto', TOWER);
    caja(L, c - hw, 0, T, 0, zb, 'concreto', TOWER);
    caja(c + hw, R, 0, T, 0, zb, 'concreto', TOWER);
    let from = 2.3;
    for (let n = 1; n <= 4; n++) {
      const b = 2.05 + P * n, spring = b + 1.35, top = b + 1.75;
      caja(c - hw, c + hw, from, b, 0, zb, 'concreto', TOWER);
      from = top;
      pano('frente', c - hw, c + hw, b, top, zb - 0.03, 'vidrio', 0x34393b);
      caja(c - 0.025, c + 0.025, b, top - 0.02, zb - 0.07, zb, 'metal', 0x5a4a40);
      caja(c - hw, c + hw, spring - 0.05, spring, zb - 0.07, zb, 'metal', 0x5a4a40);
      const N = 8;
      for (let i = 0; i < N; i++) {
        const t0 = Math.PI * (1 - i / N), t1 = Math.PI * (1 - (i + 1) / N);
        const xa = c + hw * Math.cos(t0), xb = c + hw * Math.cos(t1);
        const ya = spring + 0.4 * Math.sin(t0), yb = spring + 0.4 * Math.sin(t1);
        cuad([xa, ya, 0], [xb, yb, 0], [xb, top + 0.01, 0], [xa, top + 0.01, 0], 'concreto', TOWER);
        cuad([xa, ya, 0], [xb, yb, 0], [xb, yb, zb], [xa, ya, zb], 'concreto', 0x7d755e);
      }
      caja(c - hw - 0.08, c + hw + 0.08, b - 0.1, b, -0.08, 0.05, 'concreto', TRIM);
      baranda('frente', c - hw, c + hw, b, 0.08, { alto: 0.5, color: WHITE, cada: 0.16 });
    }
    caja(c - hw, c + hw, from, T, 0, zb, 'concreto', TOWER);
    caja(L - 0.08, R + 0.08, T, T + 0.12, -0.08, 1.68, 'concreto', TRIM);

    // entrance
    ventana('frente', c - hw, c + hw, 0, 2.3, zb, { vidrio: 0x3a4245, marco: 0x4b4038, nx: 2, ny: 2 });
    caja(c - 1.1, c + 1.1, 2.3, 2.48, -0.8, 0.05, 'concreto', TRIM);
    cuad([c - 1.1, 2.3, -0.8], [c + 1.1, 2.3, -0.8], [c + 1.1, 2.3, 0.3], [c - 1.1, 2.3, 0.3], 'concreto', 0xa8a292);

    // stairwell axis on the back
    for (let f = 0; f < 5; f++) {
      const y = SILL + f * P;
      ventana('fondo', c - 0.7, c + 0.7, y, y + 1.2, Z1, { vidrio: glass(f, m), marco: FR, nx: 2 });
    }

    // roof vent and small flue on the tower top
    caja(c + 0.65, c + 0.85, T + 0.1, T + 0.45, 0.7, 0.9, 'metal', 0x6a6864);
    caja(c + 0.5, c + 1.0, T + 0.45, T + 0.85, 0.55, 1.05, 'metal', DARK);
    caja(c + 0.6, c + 0.9, T + 0.85, T + 0.95, 0.65, 0.95, 'metal', DARK);
    caja(c - 1.0, c - 0.6, T + 0.1, T + 0.5, 0.6, 1.0, 'concreto', WHITE);
  });

  // slab line above the ground floor on the brick
  caja(X0, X1, 2.68, 2.82, Z0 - 0.06, Z0 + 0.05, 'concreto', 0xa39b88);

  // ---- eaves, gutters and hipped clay tile roof ----
  const E0 = 0.1, E1 = 8.98, EY = 15.92, RY = 17.25, RZ = 4.54, hip = 4.4;
  caja(0, W, H, EY, E0, E1, 'concreto', TRIM);
  cuad([0, H, E0], [W, H, E0], [W, H, Z0], [0, H, Z0], 'concreto', 0xa8a292);
  cuad([0, EY, E0], [W, EY, E0], [W - hip, RY, RZ], [hip, RY, RZ], 'ladrillo', TILE);
  cuad([W, EY, E1], [0, EY, E1], [hip, RY, RZ], [W - hip, RY, RZ], 'ladrillo', TILE);
  cuad([0, EY, E1], [0, EY, E0], [hip, RY, RZ], [hip, RY, RZ + 0.01], 'ladrillo', TILE);
  cuad([W, EY, E0], [W, EY, E1], [W - hip, RY, RZ + 0.01], [W - hip, RY, RZ], 'ladrillo', TILE);
  // tile courses running down both slopes
  for (let i = 1; i < 93; i++) {
    const x = i * 0.6;
    const t = Math.min(1, x / hip, (W - x) / hip) * 0.98;
    const yt = EY + (RY - EY) * t + 0.025;
    const zf = E0 + (RZ - E0) * t, zr = E1 + (RZ - E1) * t;
    inclinado(x - 0.06, x + 0.06, EY + 0.025, E0, yt, zf, 'liso', TILE2);
    cuad([x - 0.06, EY + 0.025, E1], [x + 0.06, EY + 0.025, E1], [x + 0.06, yt, zr], [x - 0.06, yt, zr], 'liso', TILE2);
  }
  caja(hip - 0.1, W - hip + 0.1, RY - 0.1, RY + 0.08, RZ - 0.13, RZ + 0.13, 'liso', TILE2);
}
