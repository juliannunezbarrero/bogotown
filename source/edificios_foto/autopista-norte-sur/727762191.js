export const medidas = { ancho: 4.0, fondo: 9.6, alto: 3.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d8d2, GRIS = 0xa9aaa8, OSCURO = 0x24262b, AZUL = 0x1f2c52;
  const ROJO = 0xa5463c, ROJO2 = 0x8c3830, METAL = 0x8d9194, AZULT = 0x4a6f9e;
  const L = 0.08, R = 3.92, H = 3.2, ZM = 3.4, XB = 0.95, ZF = 9.55, ZR = 0.75;

  // ---- Volumes ----
  caja(L, R, 0, 2.95, ZR, ZM, 'liso', BLANCO);
  caja(XB, R, 0, 2.95, ZM, ZF, 'liso', BLANCO);
  // shopfront: left pier, right post, lintel, recess floor and ceiling
  caja(L, 0.95, 0, 2.95, 0, ZR, 'liso', BLANCO);
  caja(3.7, R, 0, 2.95, 0, ZR, 'concreto', GRIS);
  caja(0.95, 3.7, 2.45, 2.95, 0, ZR, 'liso', BLANCO);
  caja(0.95, 3.7, 0, 0.1, 0, ZR, 'concreto', 0x8a8680);

  // ---- Parapets and roof ----
  caja(L, R, 2.95, H, 0, 0.15, 'liso', BLANCO);
  caja(L, L + 0.15, 2.95, H, 0.15, ZM, 'liso', BLANCO);
  caja(L + 0.15, XB + 0.15, 2.95, H, ZM - 0.15, ZM, 'liso', BLANCO);
  caja(XB, XB + 0.15, 2.95, H, ZM, ZF, 'liso', BLANCO);
  caja(R - 0.15, R, 2.95, H, 0.15, ZF, 'liso', BLANCO);
  caja(XB + 0.15, R - 0.15, 2.95, H, ZF - 0.15, ZF, 'liso', BLANCO);
  techo(L + 0.15, R - 0.15, 0.15, ZM - 0.15, 2.97, 'metal', 0x9b9d9c);
  techo(XB + 0.15, R - 0.15, ZM - 0.15, ZF - 0.15, 2.97, 'metal', 0x9b9d9c);
  for (let i = 0; i < 9; i++) {
    const x = 1.3 + i * 0.28;
    caja(x, x + 0.05, 2.95, 3.01, 0.15, ZF - 0.15, 'metal', 0x858887);
  }

  // ---- Recessed shopfront ----
  pano('frente', 0.95, 3.7, 0.1, 2.45, ZR - 0.01, 'liso', 0x2b2523);
  ventana('frente', 1.0, 1.95, 0.12, 2.35, ZR - 0.02, {vidrio: 0x2f3638, marco: 0x3a3a3a, nx: 1, ny: 2});
  ventana('frente', 2.02, 3.65, 1.05, 2.35, ZR - 0.02, {vidrio: 0x39403f, marco: 0x4b3a30, nx: 3, ny: 2});
  // white counter with lattice
  caja(2.2, 3.7, 0.1, 1.02, 0.12, 0.5, 'liso', 0xe4e2dc);
  caja(2.12, 3.7, 1.02, 1.08, 0.06, 0.56, 'liso', 0x6b5140);
  for (let i = 0; i < 5; i++) {
    const a = 2.27 + i * 0.28;
    cuad([a, 0.2, 0.11], [a + 0.04, 0.2, 0.11], [a + 0.26, 0.94, 0.11], [a + 0.22, 0.94, 0.11], 'liso', 0x77736c);
    cuad([a + 0.22, 0.2, 0.105], [a + 0.26, 0.2, 0.105], [a + 0.04, 0.94, 0.105], [a, 0.94, 0.105], 'liso', 0x77736c);
  }
  // hanging board above the counter
  caja(2.2, 3.5, 2.12, 2.45, 0.3, 0.36, 'liso', 0x3a2a22);
  aviso('frente', 2.22, 3.48, 2.14, 2.43, 0.29, 'CAFE', {fondo: 0x3a2a22, tinta: 0xe8d9b0});
  // notices on pier and post
  pano('frente', L, 0.95, 0, 0.35, -0.01, 'liso', 0x8f8f8c);
  aviso('frente', 3.71, 3.91, 1.0, 2.1, -0.02, 'MENU', {fondo: 0xe9e8df, tinta: 0x2c3a33});

  // ---- Curved red awning ----
  const N = 7, prof = 1.15, yB = 2.5, yT = 3.12;
  const pt = [];
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * Math.PI / 2;
    pt.push([yB + (yT - yB) * Math.sin(t), -prof * Math.cos(t)]);
  }
  for (let i = 0; i < N; i++) {
    const a = pt[i], b = pt[i + 1];
    cuad([L, a[0], a[1]], [R, a[0], a[1]], [R, b[0], b[1]], [L, b[0], b[1]], 'liso', i % 2 ? ROJO : 0xab4a40);
    for (const x of [L, R]) {
      cuad([x, yB, a[1]], [x, yB, b[1]], [x, b[0], b[1]], [x, a[0], a[1]], 'liso', ROJO2);
    }
  }
  caja(L, R, 2.28, 2.52, -prof - 0.02, -prof + 0.01, 'liso', ROJO2);
  caja(L, L + 0.03, 2.28, 2.52, -prof, 0, 'liso', ROJO2);
  caja(R - 0.03, R, 2.28, 2.52, -prof, 0, 'liso', ROJO2);
  for (const x of [1.3, 2.6]) caja(x, x + 0.04, 2.48, 2.52, -prof, 0, 'metal', METAL);

  // ---- Left side, front part: pale panel and dark blue banner ----
  pano('izq', 0.05, 1.55, 0, 2.95, L - 0.01, 'liso', 0xb9bac0);
  pano('izq', 0.05, 1.55, 0, 0.3, L - 0.02, 'liso', 0x7f8080);
  pano('izq', 0.55, 0.95, 0.75, 1.9, L - 0.02, 'liso', 0x77777f);
  pano('izq', 0.63, 0.87, 1.9, 2.2, L - 0.02, 'liso', 0x8b7f78);
  caja(L - 0.03, L, 0, 3.15, 1.6, 1.66, 'metal', OSCURO);
  caja(L - 0.03, L, 0, 3.15, 3.33, 3.39, 'metal', OSCURO);
  pano('izq', 1.66, 3.33, 0, 1.4, L - 0.015, 'liso', OSCURO);
  pano('izq', 1.66, 3.33, 1.4, 3.12, L - 0.02, 'liso', AZUL);
  pano('izq', 1.85, 3.15, 2.0, 2.6, L - 0.03, 'liso', 0x2b3d6c);

  // ---- Left side, rear part: windows, door and blue corrugated canopy ----
  pano('izq', ZM, ZF, 0, 0.8, XB - 0.01, 'liso', 0x9a9c9c);
  ventana('izq', 3.7, 5.1, 0.95, 2.1, XB - 0.01, {vidrio: 0x5a6a6c, marco: 0xc79a3c, nx: 2, ny: 1});
  ventana('izq', 5.4, 6.3, 0.05, 2.15, XB - 0.01, {vidrio: 0x3e494d, marco: 0x55595c, nx: 1, ny: 2});
  ventana('izq', 6.6, 8.0, 0.95, 2.1, XB - 0.01, {vidrio: 0x5a6a6c, marco: 0xc79a3c, nx: 2, ny: 1});
  const zc0 = ZM, zc1 = 9.4, nc = 30, dz = (zc1 - zc0) / nc;
  for (let i = 0; i < nc; i++) {
    const a = zc0 + i * dz, b = a + dz;
    cuad([0.03, 2.3, a], [0.03, 2.3, b], [XB, 2.65, b], [XB, 2.65, a], 'metal', i % 2 ? AZULT : 0x34557f);
  }
  caja(0.02, 0.06, 2.22, 2.31, zc0, zc1, 'metal', 0x2f4a70);
  for (const z of [3.45, 6.4, 9.3]) {
    caja(0.04, 0.1, 0, 2.3, z, z + 0.06, 'metal', METAL);
    caja(0.06, XB, 2.24, 2.29, z, z + 0.05, 'metal', METAL);
  }

  // ---- Right side and back: blank party walls with plinth ----
  pano('der', 0, ZF, 0, 0.35, R + 0.01, 'liso', 0x8f8f8c);
  for (const z of [3.4, 6.5]) {
    caja(R, R + 0.03, 0, 2.95, z, z + 0.15, 'concreto', GRIS);
  }
  pano('fondo', XB, R, 0, 0.35, ZF + 0.01, 'liso', 0x8f8f8c);
  ventana('fondo', 2.0, 2.9, 1.7, 2.3, ZF, {vidrio: 0x54636a, marco: 0x6c7072, saliente: 0.04, nx: 2});

  // ---- Razor wire over the parapets ----
  const W = 0.016, r = 0.24, cy = H + r - 0.02, S = 8;
  function rollo(eje, a0, a1, fijo) {
    const n = Math.round((a1 - a0 - 2 * r) / 0.3);
    for (let k = 0; k <= n; k++) {
      const c = a0 + r + (a1 - a0 - 2 * r) * k / n;
      const P = (t, q) => {
        const u = c + q * Math.cos(t), v = fijo + 0.05 * Math.cos(t), y = cy + q * Math.sin(t);
        return eje === 'x' ? [u, y, v] : [v, y, u];
      };
      for (let s = 0; s < S; s++) {
        const t0 = s * 2 * Math.PI / S, t1 = (s + 1) * 2 * Math.PI / S;
        cuad(P(t0, r), P(t1, r), P(t1, r - W), P(t0, r - W), 'metal', 0xb4b8ba);
      }
    }
    const m = Math.max(1, Math.round((a1 - a0) / 2));
    for (let k = 0; k <= m; k++) {
      const c = a0 + 0.03 + (a1 - a0 - 0.06) * k / m;
      if (eje === 'x') caja(c - 0.015, c + 0.015, H - 0.05, 3.7, fijo - 0.015, fijo + 0.015, 'metal', METAL);
      else caja(fijo - 0.015, fijo + 0.015, H - 0.05, 3.7, c - 0.015, c + 0.015, 'metal', METAL);
    }
    if (eje === 'x') caja(a0, a1, cy - 0.006, cy + 0.006, fijo - 0.006, fijo + 0.006, 'metal', METAL);
    else caja(fijo - 0.006, fijo + 0.006, cy - 0.006, cy + 0.006, a0, a1, 'metal', METAL);
  }
  rollo('x', L, R, 0.075);
  rollo('z', 0.1, ZM, L + 0.075);
  rollo('z', ZM, ZF, XB + 0.075);
  rollo('z', 0.1, ZF, R - 0.075);
}
