export const medidas = { ancho: 33.8, fondo: 19.6, alto: 17.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e6e8, W2 = 0xd3d6d9, G = 0x8d9499, D = 0x4b4f53, V = 0x71828d, M = 0xb9bfc4, R = 0x8f8f8b;
  const H = 15.3;
  const niveles = [3.3, 6.3, 9.3, 12.3];

  // ---- Massing following the stepped lot outline ----
  caja(6.6, 33.7, 0, H, 0.6, 18.7, 'liso', W);
  caja(0.2, 6.6, 0, H, 0.85, 7.8, 'liso', W);
  caja(1.75, 6.6, 0, H, 7.8, 11.8, 'liso', W2);
  caja(0.2, 6.6, 0, H, 11.8, 18.8, 'liso', W);

  // ---- Main facade: continuous window ribbons between white bands ----
  const x0 = 7.1, x1 = 33.2, grupos = 6, paso = (x1 - x0) / grupos;
  for (let f = 0; f < 4; f++) {
    const y = niveles[f];
    const a = y + 0.95, b = y + (f === 3 ? 2.75 : 2.6);
    // projecting sill bands
    caja(6.6, 33.7, y - 0.3, y + 0.85, 0.35, 0.62, 'liso', W);
    caja(6.6, 33.7, y + 0.85, y + 0.92, 0.29, 0.62, 'metal', M);
    for (let i = 0; i < grupos; i++) {
      const a0 = x0 + i * paso + 0.14, a1 = x0 + (i + 1) * paso - 0.14;
      ventana('frente', a0, a1, a, b, 0.6, {vidrio: V, marco: M, nx: 3, ny: 1, grosor: 0.07, saliente: 0.07});
    }
    // slender piers between window groups
    for (let i = 0; i <= grupos; i++) {
      const c = x0 + i * paso;
      caja(c - 0.12, c + 0.12, y + 0.85, y + 2.7, 0.42, 0.62, 'liso', W2);
    }
    // set-back left bay
    caja(0.2, 6.6, y - 0.3, y + 0.85, 0.65, 0.87, 'liso', W);
    ventana('frente', 0.7, 3.25, a, b, 0.85, {vidrio: V, marco: M, nx: 2, ny: 1});
    ventana('frente', 3.6, 6.15, a, b, 0.85, {vidrio: V, marco: M, nx: 2, ny: 1});
  }

  // ---- Ground floor ----
  caja(6.6, 17.2, 0, 0.5, 0.48, 0.62, 'concreto', G);
  caja(20.8, 26.4, 0, 0.5, 0.48, 0.62, 'concreto', G);
  caja(0.2, 6.6, 0, 0.5, 0.73, 0.87, 'concreto', G);
  ventana('frente', 0.8, 3.2, 0.9, 2.6, 0.85, {vidrio: V, marco: M, nx: 2});
  ventana('frente', 3.6, 6.0, 0.9, 2.6, 0.85, {vidrio: V, marco: M, nx: 2});
  for (let i = 0; i < 3; i++) {
    const a = 7.3 + i * 3.25;
    ventana('frente', a, a + 2.8, 0.8, 2.6, 0.6, {vidrio: V, marco: M, nx: 3});
  }
  // glazed entrance and canopy
  caja(17.3, 17.6, 0, 2.8, 0.2, 0.62, 'liso', W2);
  caja(20.4, 20.7, 0, 2.8, 0.2, 0.62, 'liso', W2);
  ventana('frente', 17.65, 20.35, 0.05, 2.65, 0.6, {vidrio: 0x55656f, marco: D, nx: 4, ny: 1});
  caja(17.1, 20.9, 2.8, 3.0, -0.6, 0.62, 'metal', G);
  caja(17.3, 20.7, 0, 0.05, -0.2, 0.62, 'concreto', R);
  ventana('frente', 21.2, 23.5, 0.8, 2.6, 0.6, {vidrio: V, marco: M, nx: 2});
  ventana('frente', 23.9, 26.2, 0.8, 2.6, 0.6, {vidrio: V, marco: M, nx: 2});
  // garage door
  caja(27.0, 32.8, 0, 2.6, 0.52, 0.62, 'metal', G);
  for (let i = 1; i < 7; i++) caja(27.0, 32.8, i * 0.37 - 0.02, i * 0.37 + 0.02, 0.48, 0.54, 'metal', D);
  caja(29.85, 29.95, 0, 2.6, 0.46, 0.54, 'metal', D);

  // ---- Right side: large square windows in a white wall ----
  for (let f = 0; f < 4; f++) {
    const y = niveles[f];
    for (const z of [2.0, 6.2, 10.6, 14.8]) {
      ventana('der', z, z + 2.3, y + 0.8, y + 2.6, 33.7, {vidrio: V, marco: M, nx: 2, ny: 1});
    }
  }

  // ---- Left side and light well ----
  for (let f = 0; f < 4; f++) {
    const y = niveles[f];
    ventana('izq', 3.2, 5.4, y + 0.95, y + 2.5, 0.2, {vidrio: V, marco: M, nx: 2});
    ventana('izq', 14.2, 16.4, y + 0.95, y + 2.5, 0.2, {vidrio: V, marco: M, nx: 2});
    ventana('izq', 8.6, 11.0, y + 0.95, y + 2.5, 1.75, {vidrio: V, marco: M, nx: 2});
  }

  // ---- Back ----
  for (let f = 0; f < 5; f++) {
    const y = f === 0 ? 0.1 : niveles[f - 1];
    rejilla(7.2, 33.1, y + 0.95, y + 2.5, 7, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 18.7, {vidrio: V, marco: M, nx: 2});
    }, {margenX: 0.5, margenY: 0});
    ventana('fondo', 2.0, 4.8, y + 0.95, y + 2.5, 18.8, {vidrio: V, marco: M, nx: 2});
  }

  // ---- Roof, dark eave line and parapets ----
  techo(6.6, 33.7, 0.6, 18.7, H + 0.02, 'concreto', R);
  techo(0.2, 6.6, 0.85, 7.8, H + 0.02, 'concreto', R);
  techo(1.75, 6.6, 7.8, 11.8, H + 0.02, 'concreto', R);
  techo(0.2, 6.6, 11.8, 18.8, H + 0.02, 'concreto', R);
  const muro = (a, b, c, d) => {
    caja(a, b, H, H + 0.5, c, d, 'liso', W);
    caja(a, b, H + 0.5, H + 0.58, c, d, 'metal', D);
  };
  caja(6.6, 33.7, H - 0.2, H + 0.12, 0.1, 0.62, 'metal', D);
  caja(0.2, 6.6, H - 0.2, H + 0.12, 0.4, 0.87, 'metal', D);
  muro(6.6, 33.7, 0.6, 0.8);
  muro(6.6, 33.7, 18.5, 18.7);
  muro(33.5, 33.7, 0.8, 18.5);
  muro(0.2, 6.6, 0.85, 1.05);
  muro(0.2, 0.4, 1.05, 7.6);
  muro(0.2, 1.75, 7.6, 7.8);
  muro(1.75, 1.95, 7.6, 12.0);
  muro(0.2, 1.75, 11.8, 12.0);
  muro(0.2, 0.4, 12.0, 18.6);
  muro(0.2, 6.6, 18.6, 18.8);

  // stair / lift housing
  caja(14.5, 20.0, H, 17.8, 9.5, 14.0, 'liso', W2);
  caja(14.4, 20.1, 17.8, 17.9, 9.4, 14.1, 'concreto', G);
  ventana('izq', 10.4, 12.2, 16.3, 17.3, 14.5, {vidrio: V, marco: M, nx: 2});
  caja(17.5, 18.5, H, 17.4, 9.44, 9.52, 'metal', G);
  caja(9.0, 11.0, H, 16.3, 11.0, 13.0, 'metal', M);

  // light steel terrace pergola at the right end
  for (const x of [27.0, 30.1, 33.2]) {
    for (const z of [1.0, 6.5]) caja(x, x + 0.12, H, 17.3, z, z + 0.12, 'metal', G);
    caja(x, x + 0.12, 17.3, 17.45, 1.0, 6.62, 'metal', G);
  }
  for (let i = 0; i < 10; i++) {
    const z = 1.0 + i * 0.61;
    caja(27.0, 33.32, 17.45, 17.53, z, z + 0.08, 'metal', M);
  }
}
