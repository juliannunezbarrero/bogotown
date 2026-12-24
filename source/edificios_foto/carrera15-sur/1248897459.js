export const medidas = { ancho: 17.0, fondo: 23.6, alto: 14.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xdfe0de, CO = 0x8b9084, CB = 0xa39f92, DK = 0x24262a, GR = 0x6f777b;
  const V = 0x3d474d, MF = 0x4b4c4a, MB = 0x4a3029, GREEN = 0x12853f, BAR = 0xc9c8c0;
  const L = 0.1, R = 16.55, S = 5.9, ZF = 10.6;

  // window grilles, attached to the wall plane
  function rejaF(a0, a1, y0, y1, p, n, m, col) {
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.014, x + 0.014, y0, y1, p - 0.1, p, 'metal', col);
    }
    for (let j = 0; j <= m; j++) {
      const y = y0 + (y1 - y0) * j / m;
      caja(a0, a1, y - 0.014, y + 0.014, p - 0.11, p, 'metal', col);
    }
  }
  // parapet ring with a flat roof inside it
  function pretil(x0, x1, z0, z1, y0, y1) {
    const t = 0.25;
    caja(x0, x1, y0, y1, z0, z0 + t, 'concreto', CO);
    caja(x0, x1, y0, y1, z1 - t, z1, 'concreto', CO);
    caja(x0, x0 + t, y0, y1, z0 + t, z1 - t, 'concreto', CO);
    caja(x1 - t, x1, y0, y1, z0 + t, z1 - t, 'concreto', CO);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, y0 + 0.03, 'concreto', 0x77776f);
  }

  // ---------- LEFT TOWER (5 storeys) ----------
  const T = 13.15;
  caja(1.0, S, 3.1, T, 0.9, ZF, 'concreto', W);
  // front layer, with the 4th floor recess
  caja(L, S, 3.1, 9.15, 0, 0.9, 'concreto', W);
  caja(L, S, 10.6, T, 0, 0.9, 'concreto', W);
  caja(L, 0.65, 9.15, 10.6, 0, 0.9, 'concreto', W);
  caja(3.85, S, 9.15, 10.6, 0, 0.9, 'concreto', W);
  cuad([0.65, 9.15, 0.01], [1.15, 9.15, 0.88], [1.15, 10.6, 0.88], [0.65, 10.6, 0.01], 'concreto', 0xc4c4c0);
  pano('frente', 0.65, 3.85, 10.38, 10.6, 0.87, 'liso', 0x4b443e);
  ventana('frente', 1.15, 3.85, 9.2, 10.38, 0.9, {vidrio: V, marco: 0x35302d, nx: 4, ny: 1});
  // left side layer, with recessed balconies on floors 3 and 5
  const s0 = 5.9, s1 = 9.6;
  caja(L, 1.0, 3.1, 6.55, 0.9, ZF, 'concreto', W);
  caja(L, 1.0, 7.95, 11.75, 0.9, ZF, 'concreto', W);
  for (const [a, b] of [[6.55, 7.95], [11.75, T]]) {
    caja(L, 1.0, a, b, 0.9, s0, 'concreto', W);
    caja(L, 1.0, a, b, s1, ZF, 'concreto', W);
    cuad([L + 0.01, a, s0], [0.98, a, s0 + 0.6], [0.98, b, s0 + 0.6], [L + 0.01, b, s0], 'concreto', 0xc8c8c4);
    ventana('izq', s0 + 0.6, s1, a + 0.05, b - 0.12, 1.0, {vidrio: V, marco: MB, nx: 3, ny: 1});
  }
  ventana('izq', s0, s1, 3.65, 5.3, L, {vidrio: V, marco: MB, nx: 3, ny: 2, grosor: 0.09});
  for (let i = 1; i < 18; i++) {
    const z = s0 + (s1 - s0) * i / 18;
    caja(L - 0.08, L, 3.65, 5.3, z - 0.012, z + 0.012, 'metal', 0x5a4a42);
  }
  ventana('izq', s0, s1, 9.1, 10.65, L, {vidrio: V, marco: MB, nx: 3, ny: 2, grosor: 0.09});

  // front windows
  for (const [a, b] of [[0.65, 2.0], [3.7, 5.05]]) {
    ventana('frente', a, b, 11.75, 13.02, 0, {vidrio: V, marco: MF, nx: 2, ny: 1, saliente: 0.04});
    ventana('frente', a, b, 6.6, 7.95, 0, {vidrio: 0x596164, marco: MF, nx: 2, ny: 1, saliente: 0.04});
    for (let k = 0; k < 3; k++)
      caja(a, b, 7.2 + k * 0.22, 7.24 + k * 0.22, -0.05, 0, 'metal', 0x85827c);
  }
  aviso('frente', 3.85, 4.75, 12.05, 12.5, -0.05, 'ARRIENDO', {fondo: 0xb9bcc6, tinta: 0x3b4070});
  ventana('frente', 0.65, 3.85, 3.7, 5.25, 0, {vidrio: 0x30363a, marco: MF, nx: 4, ny: 1, saliente: 0.04});
  rejaF(0.65, 3.85, 3.7, 5.25, 0, 22, 5, BAR);
  ventana('frente', 5.3, 5.62, 3.4, 5.25, 0, {vidrio: 0x66757a, marco: MF, grosor: 0.04});
  ventana('frente', 5.3, 5.62, 8.9, 10.1, 0, {vidrio: 0x66757a, marco: MF, grosor: 0.04});

  pretil(L, S, -0.04, ZF, T, 13.7);
  caja(2.4, 4.3, T, 13.85, 2.0, 5.0, 'concreto', 0x74776f);
  caja(4.6, 5.0, T, 14.25, 0.6, 1.1, 'concreto', 0x5d5f5b);

  // ---------- GROUND FLOOR: TOSTAO ----------
  caja(0.35, S, 0, 3.1, 0.3, ZF, 'liso', 0x55585a);
  caja(L, S, 2.35, 3.1, -0.1, 0.3, 'metal', GR);
  caja(L, 0.35, 2.35, 3.1, 0.3, ZF, 'metal', GR);
  for (let x = 0.2; x < 5.85; x += 0.16)
    caja(x, x + 0.06, 2.37, 3.08, -0.13, -0.1, 'metal', 0x838b8e);
  for (let z = 0.1; z < 10.5; z += 0.2)
    caja(L - 0.03, L, 2.37, 3.08, z, z + 0.07, 'metal', 0x838b8e);
  caja(L, 0.4, 0, 2.35, 0, 0.35, 'concreto', 0x77766f);
  caja(5.65, S, 0, 2.35, 0, 0.3, 'metal', 0x4b4e50);
  caja(L, 0.35, 0, 2.35, 10.2, ZF, 'concreto', 0x77766f);
  caja(0.4, 5.65, 0, 0.28, 0.1, 0.3, 'concreto', 0x62605b);
  caja(L + 0.1, 0.35, 0, 0.28, 0.35, 10.2, 'concreto', 0x62605b);
  ventana('frente', 0.4, 5.65, 0.28, 2.35, 0.3, {vidrio: 0x414442, marco: 0x55595a, nx: 3, ny: 1});
  ventana('izq', 0.4, 10.2, 0.28, 2.35, 0.35, {vidrio: 0x414442, marco: 0x55595a, nx: 5, ny: 1});
  aviso('frente', 1.75, 3.95, 2.56, 3.02, -0.15, "TOSTAO'", {fondo: 0x737b7e, tinta: 0x211d1a});
  aviso('frente', 2.4, 3.3, 2.4, 2.54, -0.15, 'Café & Pan', {fondo: 0x737b7e, tinta: 0x211d1a});
  aviso('izq', 6.0, 8.6, 2.5, 3.02, L - 0.05, "TOSTAO'", {fondo: 0x737b7e, tinta: 0x211d1a});
  for (const x of [1.75, 3.8]) {
    caja(x, x + 0.04, 3.02, 3.16, -0.5, -0.1, 'metal', DK);
    caja(x - 0.07, x + 0.11, 2.98, 3.1, -0.62, -0.42, 'metal', DK);
  }
  aviso('frente', 2.15, 2.75, 0.55, 1.95, 0.23, 'MENÚ', {fondo: 0xd9d5bf, tinta: 0x8a4a28});

  // ---------- GROUND FLOOR: CRUZ VERDE ----------
  caja(S, R, 0, 3.1, 1.5, ZF, 'liso', 0x3c3f40);
  caja(S, 10.0, 0, 3.1, 0.3, 1.5, 'liso', 0x3c3f40);
  caja(12.3, R, 0, 3.1, 0.3, 1.5, 'liso', 0x3c3f40);
  caja(S, R, 3.1, 3.7, 0, ZF, 'concreto', CB);
  caja(S, R, 2.35, 2.82, -0.12, 0.3, 'metal', DK);
  caja(10.0, 12.3, 2.35, 3.1, 0.3, 1.5, 'liso', 0xc9cac6);
  caja(S, 10.0, 0, 0.2, 0.08, 0.3, 'concreto', 0x9a978e);
  caja(12.3, R, 0, 0.2, 0.08, 0.3, 'concreto', 0x9a978e);
  ventana('frente', 6.05, 7.85, 0.2, 2.35, 0.3, {vidrio: 0x48545a, marco: DK});
  ventana('frente', 7.95, 9.75, 0.2, 2.35, 0.3, {vidrio: 0x48545a, marco: DK});
  ventana('frente', 12.45, 14.3, 0.2, 2.35, 0.3, {vidrio: 0x7d8e92, marco: DK, nx: 2, ny: 1});
  ventana('frente', 14.5, 16.4, 0.2, 2.35, 0.3, {vidrio: 0x7d8e92, marco: DK, nx: 2, ny: 1});
  for (const x of [5.93, 7.84, 12.3, 14.33, 16.4])
    caja(x, x + 0.13, 0, 2.35, 0.02, 0.3, 'metal', DK);
  caja(9.75, 10.05, 0, 2.35, 0, 0.35, 'liso', 0xd6d7d3);
  ventana('frente', 10.05, 11.25, 0.03, 2.33, 1.5, {vidrio: 0x23292c, marco: 0x55595a});
  ventana('frente', 11.25, 12.28, 0.03, 2.33, 1.5, {vidrio: 0x37444a, marco: 0x55595a, nx: 2, ny: 1});
  aviso('frente', 6.95, 7.7, 0.85, 1.95, 0.23, '30%', {fondo: 0xc92a30, tinta: 0xffffff});
  aviso('frente', 8.9, 9.6, 1.0, 2.15, 0.23, '20%', {fondo: 0x2b7f86, tinta: 0xffffff});
  aviso('frente', 12.6, 14.2, 2.08, 2.28, 0.23, 'DERMOCOSMÉTICA', {fondo: 0x574a55, tinta: 0xe5dfe3});

  // green sign
  caja(5.95, R, 2.82, 3.75, -0.2, 0, 'liso', GREEN);
  aviso('frente', 8.1, 11.2, 2.9, 3.52, -0.215, 'Cruz Verde', {fondo: GREEN, tinta: 0xffffff});
  aviso('frente', 8.45, 9.6, 3.53, 3.69, -0.215, 'DROGUERÍAS', {fondo: GREEN, tinta: 0xffffff});
  const franja = (a, b, d, z, col) =>
    cuad([a, 2.83, z], [b, 2.83, z], [b + d, 3.74, z], [a + d, 3.74, z], 'liso', col);
  franja(11.3, 11.95, 0.75, -0.215, 0xe3c62f);
  franja(11.95, 13.5, 0.75, -0.215, 0xe4ebe4);
  caja(12.86, 13.14, 2.88, 3.68, -0.24, -0.2, 'liso', 0x0d7a38);
  caja(12.55, 13.45, 3.14, 3.42, -0.245, -0.2, 'liso', 0x0d7a38);

  // ---------- RIGHT WING: 2nd floor recessed terrace ----------
  caja(S, R, 3.7, 6.1, 2.2, ZF, 'concreto', 0xcfcdc5);
  caja(S, R, 3.7, 4.08, 0, 0.2, 'concreto', CB);
  caja(S, R, 4.08, 4.16, -0.06, 0.26, 'concreto', 0x86847b);
  caja(16.25, R, 3.7, 6.1, 0.2, 2.2, 'concreto', W);
  caja(9.75, 9.98, 3.7, 6.1, 1.6, 2.2, 'concreto', W);
  for (const [a, b, n] of [[6.1, 9.6, 20], [10.1, 13.0, 17], [13.3, 16.1, 16]]) {
    ventana('frente', a, b, 3.95, 5.5, 2.2, {vidrio: 0x343c40, marco: MB, nx: 3, ny: 1});
    rejaF(a, b, 4.0, 5.15, 2.2, n, 2, BAR);
  }
  // concrete band over the terrace
  caja(S, R, 5.55, 6.25, 0.6, 0.85, 'concreto', CB);
  caja(S, R, 6.1, 6.25, 0.85, 1.3, 'concreto', CB);
  caja(S, R, 6.25, 6.36, 0.52, 1.2, 'concreto', 0x7d7166);
  caja(S, R, 5.95, 6.1, 0.85, 2.2, 'concreto', 0x8d8a82);
  for (let i = 0; i < 6; i++) {
    const x = 6.3 + i * 0.42;
    caja(x, x + 0.25, 6.36, 6.6, 0.65, 0.9, 'liso', 0xa4573c);
    caja(x + 0.03, x + 0.22, 6.6, 6.78, 0.68, 0.87, 'liso', 0x4d6b3a);
  }

  // upper floors 3 and 4
  caja(S, R, 6.25, 12.0, 1.2, ZF, 'concreto', W);
  for (const y of [7.05, 9.9])
    for (const x of [7.7, 11.05, 14.25]) {
      ventana('frente', x, x + 1.5, y, y + 1.42, 1.2, {vidrio: V, marco: MF, nx: 2, ny: 1, saliente: 0.04});
      caja(x - 0.05, x + 1.55, y - 0.07, y, 1.12, 1.2, 'concreto', 0xb9b8b2);
    }
  pretil(S, R, 1.15, ZF, 12.0, 12.4);
  caja(12.0, 14.5, 12.0, 13.2, 6.5, 9.0, 'concreto', 0xb9b8b2);

  // rear of the front volume, facing the courtyard
  for (const y of [1.0, 4.2, 7.05, 9.9])
    for (const x of [11.2, 14.0])
      ventana('fondo', x, x + 1.6, y, y + 1.3, ZF, {vidrio: V, marco: MF, nx: 2, ny: 1});

  // ---------- CONNECTOR BESIDE THE COURTYARD ----------
  caja(0.6, 10.1, 0, 12.0, ZF, 13.2, 'concreto', W);
  techo(0.6, 10.1, ZF, 13.2, 12.02, 'concreto', 0x77776f);
  caja(0.6, 0.8, 12.0, 12.4, ZF, 13.2, 'concreto', CO);
  caja(9.9, 10.1, 12.0, 12.4, ZF, 13.2, 'concreto', CO);
  for (const y of [4.2, 7.05, 9.9])
    ventana('der', 11.2, 12.6, y, y + 1.3, 10.1, {vidrio: V, marco: MF, nx: 2, ny: 1});

  // ---------- REAR VOLUME (4 storeys, along the side street) ----------
  const B = 23.5, X = 1.3, RB = 16.75, zs = 19.65;
  caja(X, RB, 0, 12.0, 13.2, B, 'concreto', W);
  caja(L, X, 0, 3.4, 13.2, zs, 'concreto', 0x99998f);
  caja(L, 0.3, 3.4, 4.2, 13.2, zs, 'concreto', CB);
  caja(L, X, 5.9, 6.4, 13.2, zs, 'concreto', CB);
  caja(L, X, 6.4, 12.0, 13.2, zs, 'concreto', W);
  caja(L, X, 3.4, 5.9, 13.2, 13.45, 'concreto', W);
  caja(L, X, 3.4, 5.9, zs - 0.25, zs, 'concreto', W);
  // ground floor on the side street
  ventana('izq', 13.5, 15.3, 0.3, 2.6, L, {vidrio: 0x4d5a5c, marco: 0x70756f, nx: 3, ny: 1});
  pano('izq', 15.6, 17.0, 0.02, 2.6, L - 0.02, 'metal', 0x8e938f);
  for (let k = 1; k < 13; k++)
    caja(L - 0.04, L, k * 0.2, k * 0.2 + 0.03, 15.6, 17.0, 'metal', 0x73787a);
  pano('izq', 17.25, 18.1, 0.02, 2.4, L - 0.02, 'liso', 0xd0d1cc);
  ventana('izq', 18.3, 19.45, 0.3, 2.6, L, {vidrio: 0x4d5a5c, marco: 0x70756f, ny: 4, nx: 1});
  // recessed second floor
  ventana('izq', 13.6, 16.3, 3.8, 5.6, X, {vidrio: V, marco: MB, nx: 3, ny: 1});
  ventana('izq', 16.6, 19.3, 3.8, 5.6, X, {vidrio: V, marco: MB, nx: 3, ny: 1});
  // upper windows and slits
  for (const y of [7.05, 9.9]) {
    ventana('izq', 13.75, 14.1, y - 0.1, y + 1.5, L, {vidrio: V, marco: MF, grosor: 0.04});
    ventana('izq', 15.3, 16.5, y, y + 1.4, L, {vidrio: V, marco: MB, nx: 2, ny: 1});
    ventana('izq', 17.8, 19.0, y, y + 1.4, L, {vidrio: V, marco: MB, nx: 2, ny: 1});
    ventana('izq', 20.8, 22.2, y, y + 1.4, X, {vidrio: V, marco: MB, nx: 2, ny: 1});
  }
  // courtyard side
  for (const y of [1.0, 4.2, 7.05, 9.9])
    for (const x of [11.2, 14.0])
      ventana('frente', x, x + 1.6, y, y + 1.3, 13.2, {vidrio: V, marco: MF, nx: 2, ny: 1});
  // back facade
  for (const y of [1.0, 4.2, 7.05, 9.9])
    for (let i = 0; i < 5; i++) {
      const x = 2.2 + i * 2.95;
      ventana('fondo', x, x + 1.5, y, y + 1.4, B, {vidrio: V, marco: MF, nx: 2, ny: 1});
    }
  // rear roof
  pretil(X, RB, 13.2, B, 12.0, 12.4);
  caja(L, X, 12.0, 12.4, 13.2, zs, 'concreto', CO);
  caja(6.0, 9.0, 12.0, 13.4, 15.5, 18.5, 'concreto', 0xb9b8b2);
}
