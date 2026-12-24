export const medidas = { ancho: 16.2, fondo: 28.2, alto: 17.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e6e2, W2 = 0xd8d8d3, G = 0xb9b9b4, DK = 0x2e3032, VI = 0x55636b, MA = 0xc9cccb, ME = 0x8d9294;
  const X0 = 0.15, X1 = 15.1, X2 = 16.05;
  const sof = (x0, x1, z0, z1, y, c) => cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- Upper front block ----------
  caja(X0, X1, 5.7, 14, 0.25, 1.0, 'liso', W);
  caja(X0, X2, 5.7, 14, 1.0, 12.3, 'liso', W);
  sof(X0, X1, 0, 1.0, 5.69, W2);
  sof(X0, X2, 1.0, 4.7, 5.69, W2);

  // projecting horizontal bands
  const bandas = [[5.7, 7.0], [8.4, 9.7], [11.1, 12.4], [13.8, 14.9]];
  for (const [a, b] of bandas) {
    caja(X0, X1, a, b, 0, 0.25, 'liso', W);
    caja(X0, X1, b - 0.07, b, -0.05, 0, 'liso', G);
    if (a > 6) sof(X0, X1, 0, 0.25, a - 0.005, W2);
  }

  // window rows: window / ribbed panel / window, centre pier, window / ribbed panel / window
  const filas = [[7.0, 8.4], [9.7, 11.1], [12.4, 13.8]];
  const panel = (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.235, 'liso', 0xc3cacc);
    const n = 9, s = (a1 - a0) / n;
    for (let i = 0; i < n; i++)
      caja(a0 + s * (i + 0.25), a0 + s * (i + 0.75), y0, y1, 0.19, 0.25, 'liso', 0xdde2e3);
  };
  for (const [a, b] of filas) {
    const o = { vidrio: VI, marco: MA, grosor: 0.06, saliente: 0.05 };
    ventana('frente', 0.3, 2.1, a, b, 0.25, { ...o, nx: 2 });
    panel(2.1, 3.9, a, b);
    ventana('frente', 3.9, 7.1, a, b, 0.25, { ...o, nx: 3 });
    caja(7.1, 7.9, a, b, 0.05, 0.25, 'liso', W);
    ventana('frente', 7.9, 10.8, a, b, 0.25, { ...o, nx: 3 });
    panel(10.8, 12.7, a, b);
    ventana('frente', 12.7, 14.95, a, b, 0.25, { ...o, nx: 2 });
  }

  // main roof and parapets
  techo(X0, X2, 0.25, 12.3, 14.02, 'concreto', 0x9b9a94);
  caja(X0, X0 + 0.2, 14, 14.9, 0.25, 12.3, 'liso', W);
  caja(X2 - 0.2, X2, 14, 14.9, 1.0, 12.3, 'liso', W);
  caja(X1, X2 - 0.2, 14, 14.9, 1.0, 1.2, 'liso', W);
  caja(X1 - 0.2, X1, 14, 14.9, 0.25, 1.2, 'liso', W);

  // ---------- Set-back attic ----------
  caja(1.3, 15.7, 14, 16.85, 2.2, 11.5, 'liso', W);
  caja(1.1, 15.8, 16.8, 17.2, 1.8, 11.7, 'liso', W);
  sof(1.1, 15.8, 1.8, 2.2, 16.79, W2);
  techo(1.3, 15.6, 2.0, 11.5, 17.195, 'concreto', 0xa3a29c);
  for (const [a, b, n] of [[1.7, 4.5, 3], [4.9, 7.7, 3], [8.5, 11.6, 3], [12.0, 15.2, 3]])
    ventana('frente', a, b, 14.9, 16.4, 2.2, { vidrio: VI, marco: MA, nx: n });
  for (const a of [2.2, 6.5, 10.8])
    ventana('fondo', a, a + 2.8, 15.0, 16.3, 11.5, { vidrio: VI, marco: MA, nx: 2 });

  // ---------- Raised first floor (behind terrace) ----------
  caja(X0, 7.9, 3.1, 5.7, 2.6, 12.3, 'liso', W2);
  caja(7.9, 10.4, 0, 5.7, 4.6, 12.3, 'liso', 0x6a6460);
  caja(10.4, X1, 3.1, 5.7, 2.6, 12.3, 'liso', W2);
  caja(X1, X2, 0, 5.7, 1.0, 12.3, 'liso', W);
  caja(X1, X2, 0, 0.9, 0.95, 1.0, 'concreto', 0x9a978f);
  caja(X0, 0.4, 0, 5.7, 0.05, 2.6, 'liso', W);
  // recessed glazing
  ventana('frente', 0.6, 3.9, 3.15, 5.4, 2.6, { vidrio: 0x3d464b, marco: DK, nx: 3 });
  ventana('frente', 4.2, 7.6, 3.15, 5.4, 2.6, { vidrio: 0x3d464b, marco: DK, nx: 3 });
  ventana('frente', 10.7, 14.8, 3.15, 5.4, 2.6, { vidrio: 0x4b565b, marco: 0xb5b7b5, nx: 5 });
  ventana('frente', 8.1, 10.2, 3.12, 5.4, 4.6, { vidrio: 0x2f373b, marco: DK, nx: 3 });
  // columns
  caja(7.6, 7.9, 3.1, 5.7, 0.4, 0.75, 'liso', W);
  caja(10.4, 10.7, 3.1, 5.7, 0.4, 0.75, 'liso', W);

  // terrace slabs with white fascia
  caja(X0, 7.9, 2.55, 3.1, 0, 2.6, 'liso', W);
  caja(10.4, X1, 2.4, 3.1, 0, 2.6, 'liso', W);
  sof(X0, 7.9, 0, 0.5, 2.54, G);
  techo(0.4, 7.9, 0.02, 2.6, 3.11, 'concreto', 0x9c948a);
  techo(10.4, X1, 0.02, 2.6, 3.11, 'concreto', 0x9c948a);
  baranda('frente', 0.4, 7.85, 3.1, 0.08, { alto: 0.95, color: ME, cada: 0.35 });
  baranda('frente', 10.45, X1, 3.1, 0.08, { alto: 0.95, color: ME, cada: 0.35 });
  baranda('der', 0.08, 4.5, 3.1, 7.86, { alto: 0.95, color: ME, cada: 0.4 });
  baranda('izq', 0.08, 2.6, 3.1, 10.44, { alto: 0.95, color: ME, cada: 0.4 });

  // signs under the upper volume
  caja(8.3, 12.3, 5.2, 5.75, 0.06, 0.16, 'liso', 0x262424);
  aviso('frente', 8.3, 12.3, 5.2, 5.75, 0.05, 'LA CHOCOLATERIA', { fondo: 0x262424, tinta: 0xe8e2d4 });
  caja(1.2, 4.8, 5.25, 5.75, 0.06, 0.16, 'liso', 0x6b432c);
  for (let i = 0; i < 8; i++)
    pano('frente', 1.6 + i * 0.36, 1.82 + i * 0.36, 5.38, 5.62, 0.05, 'liso', 0xc98d4f);

  // ---------- Ground floor, left: shops ----------
  caja(X0, 7.9, 0, 2.55, 0.5, 12.3, 'liso', 0xcfc9bd);
  caja(0.4, 3.0, 2.2, 2.6, 0.02, 0.5, 'liso', 0xcbb999);
  ventana('frente', 0.45, 2.95, 0.2, 2.2, 0.5, { vidrio: 0x4a5250, marco: 0xb9a688, grosor: 0.1, nx: 3 });
  caja(3.0, 3.2, 0, 2.55, 0.1, 0.5, 'liso', 0xb9a688);
  ventana('frente', 3.3, 5.2, 0.05, 2.45, 0.5, { vidrio: 0x343b3d, marco: DK, nx: 2 });
  caja(3.3, 5.0, 2.5, 3.05, -0.06, 0, 'liso', 0xe9e6da);
  pano('frente', 3.45, 4.85, 2.72, 2.84, -0.07, 'liso', 0x8a6a48);
  caja(5.3, 6.9, 2.5, 3.05, -0.06, 0, 'liso', 0xe2b92c);
  pano('frente', 5.5, 6.7, 2.82, 2.92, -0.07, 'liso', 0x33302a);
  pano('frente', 5.7, 6.5, 2.63, 2.72, -0.07, 'liso', 0x33302a);
  // merchandise display wall beside the stairs
  pano('frente', 5.35, 7.8, 0.1, 2.45, 0.48, 'liso', 0x25282b);
  const cols = [0xd9dde0, 0x5c86a6, 0xb8bfc4, 0x3f5568, 0xe8e6e0];
  rejilla(5.4, 7.75, 0.2, 2.4, 9, 7, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.46, 'liso', cols[(i * 3 + j * 2 + i * j) % 5]);
  }, { margenX: 0.04, margenY: 0.05 });

  // ---------- Central stairs ----------
  const N = 16, H = 3.1 / N, D = 0.275, Z = 0.15;
  for (let i = 0; i < N; i++) {
    const z0 = Z + i * D;
    caja(7.9, 10.4, 0, H * (i + 1), z0, i === N - 1 ? 4.6 : z0 + D, 'concreto', i % 2 ? 0x77787a : 0x828385);
  }
  for (const x of [8.0, 10.3]) {
    const zf = Z + (N - 1) * D + 0.1;
    for (const h of [0.5, 0.9]) {
      const a = H + h, b = 3.1 + h;
      cuad([x, a, Z + 0.1], [x, b, zf], [x, b + 0.06, zf], [x, a + 0.06, Z + 0.1], 'metal', ME);
      cuad([x - 0.03, a + 0.06, Z + 0.1], [x + 0.03, a + 0.06, Z + 0.1], [x + 0.03, b + 0.06, zf], [x - 0.03, b + 0.06, zf], 'metal', ME);
    }
    for (let i = 0; i < N; i++) {
      const zc = Z + i * D + 0.1, y = H * (i + 1);
      caja(x - 0.015, x + 0.015, y, y + 0.92, zc - 0.015, zc + 0.015, 'metal', ME);
    }
  }

  // ---------- Ground floor, right: white wall and garage ----------
  caja(10.4, 12.2, 0, 2.4, 0.1, 6, 'liso', W);
  caja(10.4, X1, 0, 3.1, 6, 12.3, 'liso', 0x4a4b4b);
  sof(12.2, X1, 0, 6, 2.39, 0x77777a);
  techo(12.2, X1, 0.1, 6, 0.03, 'concreto', 0x55565a);
  pano('der', 0.1, 6, 0, 2.4, 12.21, 'liso', 0x8c8c89);
  caja(X1 - 0.25, X1, 0, 2.4, 0.1, 0.5, 'liso', W);
  caja(X1 - 0.1, X1, 0, 2.4, 0.5, 6, 'liso', 0x8c8c89);
  pano('frente', 12.4, 14.8, 0.05, 2.2, 5.97, 'metal', 0x37393b);
  baranda('frente', 10.6, 12.6, 0, 0.03, { alto: 0.95, color: ME, cada: 0.3 });

  // ---------- Core between the light wells ----------
  caja(5.35, 10.9, 0, 14, 12.3, 17.5, 'liso', W2);
  techo(5.35, 10.9, 12.3, 17.5, 14.02, 'concreto', 0x9b9a94);
  caja(6.0, 10.2, 14, 16.6, 12.6, 17.0, 'liso', W2);
  techo(6.0, 10.2, 12.6, 17.0, 16.61, 'concreto', 0x9b9a94);
  pano('der', 13.4, 14.3, 14.1, 16.1, 10.22, 'metal', 0x7b8083);

  // ---------- Rear block ----------
  caja(X0, 15.95, 0, 14, 17.5, 27.9, 'liso', W2);
  techo(X0, 15.95, 17.5, 27.9, 14.02, 'concreto', 0x9b9a94);
  caja(X0, 15.95, 14, 14.7, 27.7, 27.9, 'liso', W);
  caja(X0, 15.95, 14, 14.7, 17.5, 17.7, 'liso', W);
  caja(X0, X0 + 0.2, 14, 14.7, 17.7, 27.7, 'liso', W);
  caja(15.75, 15.95, 14, 14.7, 17.7, 27.7, 'liso', W);

  const niveles = [[4.0, 5.4], [7.0, 8.4], [9.7, 11.1], [12.2, 13.6]];
  const ob = { vidrio: VI, marco: MA, nx: 2 };
  for (const [a, b] of niveles) {
    for (const x of [0.9, 4.7, 8.6, 12.4])
      ventana('fondo', x, x + 2.7, a, b, 27.9, ob);
    // light-well windows
    ventana('fondo', 1.2, 4.0, a, b, 12.3, ob);
    ventana('fondo', 12.3, 15.0, a, b, 12.3, ob);
    ventana('frente', 1.2, 4.0, a, b, 17.5, ob);
    ventana('frente', 12.3, 15.0, a, b, 17.5, ob);
    ventana('izq', 14.2, 15.8, a, b, 5.35, ob);
    ventana('der', 13.8, 15.4, a, b, 10.9, ob);
  }
  // rear ground floor
  ventana('fondo', 1.0, 5.0, 0.3, 2.5, 27.9, { vidrio: VI, marco: MA, nx: 4 });
  ventana('fondo', 10.8, 14.8, 0.3, 2.5, 27.9, { vidrio: VI, marco: MA, nx: 4 });
  pano('fondo', 7.2, 8.3, 0, 2.2, 27.93, 'metal', 0x6d7275);
}
