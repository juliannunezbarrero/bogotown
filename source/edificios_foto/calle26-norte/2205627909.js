export const medidas = { ancho: 25.1, fondo: 33.0, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e6e6, PARED = 0xcfd1cf, GRIS = 0x8b9093, ACERO = 0xa4a9ab;
  const AZUL = 0x2c3d96, OSCURO = 0x3b3d40, VID = 0x6f8288, ZOC = 0x77797a;
  const X0 = 0.4, X1 = 22.8, ZS = 11.45;

  // ---------- FRONT SHOP VOLUME ----------
  caja(X0, X1, 0, 3.75, 0, ZS, 'liso', PARED);
  techo(X0, X1, 0, ZS, 3.77, 'metal', 0x73777a);
  caja(X0, X1, 0, 0.14, -0.05, 0, 'concreto', ZOC);

  // continuous blue sign band and its white trims
  caja(X0, X1, 2.95, 4.05, -0.4, 0.15, 'liso', AZUL);
  caja(X0, X1, 2.87, 2.95, -0.42, 0.02, 'liso', 0xe9ebec);
  caja(X0, X1, 4.05, 4.11, -0.42, 0.17, 'metal', 0xc5c9cc);
  caja(X1, X1 + 0.05, 2.95, 4.05, 0.15, 2.0, 'liso', AZUL);
  aviso('frente', 15.2, 18.6, 3.12, 3.92, -0.43, 'El Dorado', {fondo: AZUL, tinta: 0xf2c94a});
  aviso('frente', 20.6, 22.4, 3.12, 3.92, -0.43, 'ReDH', {fondo: AZUL, tinta: 0xffffff});
  // round white logo next to ReDH
  const lx = 20.25, ly = 3.52, r = 0.26;
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 6;
    const c = Math.cos(a), s = Math.sin(a), w = 0.045;
    cuad([lx - c * r - s * w, ly - s * r + c * w, -0.43],
         [lx + c * r - s * w, ly + s * r + c * w, -0.43],
         [lx + c * r + s * w, ly + s * r - c * w, -0.43],
         [lx - c * r + s * w, ly - s * r - c * w, -0.43], 'liso', 0xffffff);
  }

  // right-hand shop window
  ventana('frente', 20.25, 22.55, 0.2, 2.8, 0, {vidrio: VID, marco: 0xc3c8ca, nx: 3, ny: 2, grosor: 0.06});
  caja(19.9, 20.15, 0, 2.9, -0.12, 0, 'liso', 0x5264a8);
  caja(22.62, X1, 0, 2.9, -0.1, 0, 'liso', 0xdadddd);

  // glazed entrance with white lintel
  caja(17.1, 19.85, 2.45, 2.87, -0.1, 0, 'liso', 0xe6e8e8);
  ventana('frente', 17.15, 18.45, 0.1, 2.4, 0, {vidrio: 0x66777b, marco: GRIS, nx: 2, ny: 2, grosor: 0.09});
  ventana('frente', 18.5, 19.8, 0.1, 2.4, 0, {vidrio: 0x66777b, marco: GRIS, nx: 2, ny: 2, grosor: 0.09});
  caja(18.38, 18.42, 0.95, 1.4, -0.12, 0, 'metal', 0xd8dadb);
  caja(18.53, 18.57, 0.95, 1.4, -0.12, 0, 'metal', 0xd8dadb);

  // same shopfront rhythm continued to the left
  const n = 5, paso = (17.0 - X0) / n;
  for (let i = 0; i < n; i++) {
    const a = X0 + i * paso;
    caja(a, a + 0.22, 0, 2.9, -0.1, 0, 'liso', 0xdadddd);
    caja(a + 0.22, a + paso, 2.45, 2.87, -0.07, 0, 'liso', 0xe6e8e8);
    ventana('frente', a + 0.32, a + paso - 0.1, i % 2 ? 0.1 : 0.4, 2.4, 0,
      {vidrio: VID, marco: GRIS, nx: 4, ny: 2, grosor: 0.07});
  }

  // low dark gable roof behind the sign
  const g0 = 15.6, g1 = 22.7, gm = 19.6, gy = 3.76, gt = 4.95, gz = 0.5;
  cuad([g0, gy, gz], [gm, gt, gz], [gm, gt, ZS], [g0, gy, ZS], 'metal', 0x55595c);
  cuad([g1, gy, gz], [gm, gt, gz], [gm, gt, ZS], [g1, gy, ZS], 'metal', 0x4c5053);
  cuad([g0, gy, gz], [g1, gy, gz], [gm, gt, gz], [gm, gt, gz], 'liso', OSCURO);
  // low roof on the remaining part of the shop
  inclinado(X0 + 0.1, g0, 3.8, 0.3, 4.35, ZS, 'metal', 0x6b6f72);
  cuad([X0 + 0.1, 3.75, 0.3], [X0 + 0.1, 3.8, 0.3], [X0 + 0.1, 4.35, ZS], [X0 + 0.1, 3.75, ZS], 'liso', PARED);
  cuad([g0, 3.75, 0.3], [g0, 3.8, 0.3], [g0, 4.35, ZS], [g0, 3.75, ZS], 'liso', PARED);

  // side walls of the shop
  ventana('der', 0.4, 2.0, 0.4, 2.8, X1, {vidrio: VID, marco: 0xc3c8ca, nx: 2, ny: 2});
  ventana('der', 6.0, 7.6, 1.5, 2.5, X1, {vidrio: VID, marco: GRIS, nx: 2});
  ventana('izq', 4.0, 5.6, 1.5, 2.5, X0, {vidrio: VID, marco: GRIS, nx: 2});

  // ---------- LARGE WHITE SHED BEHIND ----------
  const H0 = 3.15, H1 = 24.9, Z0 = 11.4, Z1 = 26.4, HE = 7.9;
  caja(H0, H1, 0, HE, Z0, Z1, 'liso', BLANCO);

  // shallow curved roof and filled ends
  const N = 8;
  const zz = i => Z0 + (Z1 - Z0) * i / N;
  const yy = i => HE + 0.08 + 1.3 * Math.sin(Math.PI * i / N);
  for (let i = 0; i < N; i++) {
    inclinado(H0, H1, yy(i), zz(i), yy(i + 1), zz(i + 1), 'metal', 0xd9dcdd);
    cuad([H1, HE, zz(i)], [H1, yy(i), zz(i)], [H1, yy(i + 1), zz(i + 1)], [H1, HE, zz(i + 1)], 'liso', BLANCO);
    cuad([H0, HE, zz(i)], [H0, yy(i), zz(i)], [H0, yy(i + 1), zz(i + 1)], [H0, HE, zz(i + 1)], 'liso', 0x55595b);
    // steel truss on the left end
    const x = H0 - 0.05;
    cuad([x, yy(i) - 0.2, zz(i)], [x, yy(i), zz(i)], [x, yy(i + 1), zz(i + 1)], [x, yy(i + 1) - 0.2, zz(i + 1)], 'metal', ACERO);
    const ya = i % 2 ? yy(i) - 0.1 : 7.3, yb = i % 2 ? 7.3 : yy(i + 1) - 0.1;
    cuad([x, ya, zz(i)], [x, ya, zz(i) + 0.14], [x, yb, zz(i + 1)], [x, yb, zz(i + 1) - 0.14], 'metal', ACERO);
  }
  // dark open end of the shed, with its steel frame
  pano('izq', Z0 + 0.6, Z1 - 0.6, 0, 7.2, H0 - 0.02, 'liso', 0x414648);
  caja(H0 - 0.12, H0, 7.15, 7.35, Z0, Z1, 'metal', ACERO);
  for (let i = 0; i <= 4; i++) {
    const z = Z0 + (Z1 - Z0 - 0.22) * i / 4;
    caja(H0 - 0.12, H0, 0, 7.2, z, z + 0.22, 'metal', ACERO);
  }

  // white panel joints on the front, above the shop
  for (let i = 0; i <= 14; i++) {
    const x = H0 + (H1 - H0 - 0.06) * i / 14;
    caja(x, x + 0.06, 3.7, HE, Z0 - 0.04, Z0, 'metal', 0xbfc4c6);
  }
  for (let j = 0; j < 3; j++) {
    caja(H0, H1, 5.0 + j * 1.0, 5.04 + j * 1.0, Z0 - 0.03, Z0, 'metal', 0xc6cacc);
  }
  caja(H0, H1, HE - 0.12, HE + 0.1, Z0 - 0.12, Z0 + 0.05, 'metal', 0x92989b);

  // right side: cladding ribs, base and high windows
  for (let i = 0; i <= 8; i++) {
    const z = Z0 + (Z1 - Z0 - 0.08) * i / 8;
    caja(H1, H1 + 0.05, 0, HE, z, z + 0.08, 'metal', 0xbfc4c6);
  }
  for (let i = 0; i < 4; i++) {
    const z = Z0 + 0.3 + i * 3.75;
    ventana('der', z, z + 1.35, 5.7, 6.7, H1, {vidrio: VID, marco: GRIS, nx: 2});
  }

  // ---------- LOWER REAR WING ----------
  const R0 = 10.95, RY = 5.6, ZF = 32.85;
  caja(R0, H1, 0, RY, Z1 - 0.05, ZF, 'liso', 0xd6d9d9);
  inclinado(R0, H1, 6.5, Z1, RY + 0.03, ZF, 'metal', 0xb4b9bb);
  cuad([R0, RY, Z1], [R0, 6.5, Z1], [R0, RY + 0.03, ZF], [R0, RY, ZF], 'liso', 0xd6d9d9);
  cuad([H1, RY, Z1], [H1, 6.5, Z1], [H1, RY + 0.03, ZF], [H1, RY, ZF], 'liso', 0xd6d9d9);
  caja(R0, H1, RY - 0.12, RY + 0.03, ZF, ZF + 0.08, 'metal', GRIS);
  // rear service gate and high windows
  caja(16.0, 19.6, 0, 3.6, ZF, ZF + 0.05, 'metal', 0x858b8e);
  for (let j = 1; j < 6; j++) {
    caja(16.0, 19.6, j * 0.6, j * 0.6 + 0.04, ZF + 0.05, ZF + 0.08, 'metal', 0x6d7376);
  }
  ventana('fondo', 11.8, 14.2, 3.6, 4.6, ZF, {vidrio: VID, marco: GRIS, nx: 3});
  ventana('fondo', 21.2, 23.6, 3.6, 4.6, ZF, {vidrio: VID, marco: GRIS, nx: 3});
  ventana('fondo', 4.4, 7.2, 5.4, 6.6, Z1, {vidrio: VID, marco: GRIS, nx: 3});
}
