export const medidas = { ancho: 10.3, fondo: 22.9, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e6e2, W2 = 0xd6d7d4, AZ = 0x1f4fa8, NG = 0x1d1c1e, VD = 0x8fa3a6, VO = 0x46545a;
  const MB = 0xf0f0ee, TEJA = 0xa8694c, GR = 0x8d8d89;
  const G = 0.92;   // gate / street wall plane
  const F = 1.5;    // upper facade plane
  const R = 4.6;    // recessed ground floor facade
  const B = 15.05;  // back of main body

  // ---------- main volumes ----------
  caja(0, 10.2, 0, 3, R, B, 'liso', W);
  caja(0, 8.3, 3, 6.05, F, B, 'liso', W);
  caja(8.3, 10.2, 3, 5.8, F, B, 'liso', W);
  // rear wing following the lot outline
  caja(0, 3.1, 0, 5.6, B, 18.95, 'liso', W2);
  caja(0, 5.08, 0, 5.6, 18.95, 22.85, 'liso', W2);

  // carport: floor, side wall, soffit
  caja(0, 8.75, 0, 0.06, G, R, 'concreto', 0x9a948b);
  caja(0, 0.12, 0, 3, G + 0.1, R, 'liso', W);
  cuad([0, 2.99, G], [10.2, 2.99, G], [10.2, 2.99, R], [0, 2.99, R], 'liso', W2);
  // band over the gates
  caja(0, 8.75, 3, 3.55, G, F, 'liso', W);
  caja(0, 8.75, 3.5, 3.6, G - 0.06, F, 'liso', W2);

  // solid white wall on the right, with clay tile coping
  caja(8.72, 10.2, 0, 3.2, G, R, 'concreto', 0xe2e4e5);
  caja(8.68, 10.2, 0, 0.4, G - 0.04, G + 0.1, 'liso', 0xcfd2d4);
  caja(8.75, 10.2, 3.1, 3.22, G - 0.14, F, 'liso', 0x8a5640);
  inclinado(8.75, 10.2, 3.23, G - 0.14, 3.62, F, 'ladrillo', TEJA);
  for (let i = 0; i < 8; i++) {
    const x = 8.79 + i * 0.18;
    caja(x, x + 0.1, 3.16, 3.29, G - 0.18, G + 0.05, 'liso', 0xb87a5c);
  }

  // ---------- white pillars between gates ----------
  caja(0.93, 1.5, 0, 3, G, G + 0.3, 'liso', W);
  caja(4.15, 4.75, 0, 3, G, G + 0.3, 'liso', W);

  // ---------- black slatted gates ----------
  function reja(a0, a1, panel, n, post) {
    const z0 = G + 0.05, z1 = G + 0.12;
    caja(a0, a0 + 0.09, 0, 3, z0, z1, 'metal', NG);
    caja(a1 - 0.09, a1, 0, 3, z0, z1, 'metal', NG);
    caja(a0, a1, 2.88, 3, z0, z1, 'metal', NG);
    caja(a0, a1, 0.04, panel, z0, z1, 'metal', NG);
    if (post) caja(post, post + 0.08, 0, 3, z0, z1, 'metal', NG);
    const paso = (2.88 - panel) / (n + 1);
    for (let i = 1; i <= n; i++) {
      const y = panel + i * paso;
      caja(a0, a1, y - 0.03, y + 0.03, z0 + 0.01, z1 - 0.01, 'metal', NG);
    }
  }
  reja(0, 0.93, 0.72, 10, 0);
  reja(1.5, 4.15, 0.65, 11, 2.8);
  reja(4.75, 8.72, 0.16, 14, 0);
  // small plates on the gates
  aviso('frente', 0.1, 0.4, 1.85, 2.2, G + 0.03, 'P', {fondo: 0xd8d2b8, tinta: 0x222222});
  caja(0.1, 0.4, 1.85, 2.2, G + 0.035, G + 0.06, 'metal', 0xd8d2b8);
  caja(4.95, 5.25, 1.62, 1.85, G + 0.03, G + 0.06, 'liso', 0xb5382c);

  // ---------- recessed ground floor facade ----------
  ventana('frente', 0.35, 2.5, 0.9, 2.5, R, {vidrio: VO, marco: MB, nx: 3, ny: 1});
  caja(3.5, 4.5, 0.06, 2.4, R - 0.06, R, 'liso', 0x5b4032);
  ventana('frente', 5.1, 8.4, 0.5, 2.6, R, {vidrio: VD, marco: MB, nx: 4, ny: 1});

  // ---------- blue tower: runs from the ground up past the parapet ----------
  const T = 1.2;
  caja(2.85, 3.35, 0, 5.8, T, F + 0.1, 'liso', AZ);
  caja(5.08, 5.28, 0, 5.8, T, F + 0.1, 'liso', AZ);
  caja(2.85, 5.28, 5.8, 7.2, T, 4, 'liso', AZ);
  cuad([2.85, 5.795, T], [5.28, 5.795, T], [5.28, 5.795, F], [2.85, 5.795, F], 'liso', AZ);
  caja(3.35, 5.08, 5.68, 5.8, T - 0.05, F, 'liso', MB);
  ventana('frente', 3.37, 5.06, 3.75, 5.66, F, {vidrio: VD, marco: MB, nx: 2, ny: 1});

  // ---------- upper windows: large panes over a strip of small ones ----------
  function ventanal(a0, a1, vid, nx, nb) {
    caja(a0 - 0.03, a1 + 0.03, 3.86, 3.94, F - 0.1, F, 'liso', MB);
    ventana('frente', a0, a1, 3.94, 4.3, F, {vidrio: VO, marco: MB, nx: nb, ny: 1});
    ventana('frente', a0, a1, 4.3, 5.6, F, {vidrio: vid, marco: MB, nx: nx, ny: 1});
  }
  ventanal(0.06, 2.76, VO, 3, 5);
  ventanal(5.4, 7.45, VD, 2, 4);
  // white security grille on the left window
  for (let i = 0; i <= 12; i++) {
    const x = 0.55 + i * 0.18;
    caja(x, x + 0.018, 4.32, 5.58, F - 0.1, F - 0.08, 'metal', 0xb9bdbc);
  }
  for (let j = 0; j <= 5; j++) {
    const y = 4.34 + j * 0.24;
    caja(0.5, 2.76, y, y + 0.018, F - 0.1, F - 0.05, 'metal', 0xb9bdbc);
  }

  // right bay: dark barred window under a tiled eave
  ventana('frente', 8.5, 10.1, 4.35, 5.4, F, {vidrio: VO, marco: NG, nx: 3, ny: 1});
  for (let i = 0; i <= 11; i++) {
    const x = 8.5 + i * 0.143;
    caja(x, x + 0.022, 4.3, 5.45, F - 0.13, F - 0.105, 'metal', NG);
  }
  for (const y of [4.3, 4.85, 5.42]) caja(8.48, 10.12, y, y + 0.03, F - 0.13, F, 'metal', NG);
  caja(8.3, 10.2, 5.66, 5.76, F - 0.4, F, 'liso', 0x5d463b);
  inclinado(8.3, 10.2, 5.77, F - 0.4, 6.25, F + 0.8, 'ladrillo', TEJA);
  caja(8.3, 10.2, 5.8, 6.24, F + 0.8, F + 0.95, 'liso', W);
  cuad([10.2, 5.76, F - 0.4], [10.2, 6.25, F + 0.8], [10.2, 5.76, F + 0.8], [10.2, 5.76, F - 0.1], 'liso', W2);
  for (let i = 0; i < 10; i++) {
    const x = 8.33 + i * 0.19;
    caja(x, x + 0.1, 5.72, 5.84, F - 0.44, F - 0.2, 'liso', 0xb87a5c);
  }

  // ---------- parapets and roof ----------
  caja(0, 2.85, 6.05, 6.35, F, F + 0.15, 'liso', W);
  caja(5.28, 8.3, 6.05, 6.35, F, F + 0.15, 'liso', W);
  caja(0, 2.85, 6.33, 6.4, F - 0.06, F + 0.2, 'liso', W2);
  caja(5.28, 8.3, 6.33, 6.4, F - 0.06, F + 0.2, 'liso', W2);
  caja(0, 0.15, 6.05, 6.35, F, B, 'liso', W);
  caja(8.15, 8.3, 5.8, 6.35, F, B, 'liso', W);
  caja(10.05, 10.2, 5.8, 6.1, F + 0.9, B, 'liso', W);
  caja(0, 8.3, 6.05, 6.35, B - 0.15, B, 'liso', W);
  caja(8.3, 10.2, 5.8, 6.1, B - 0.15, B, 'liso', W);
  techo(0.15, 8.15, F + 0.15, B - 0.15, 6.06, 'concreto', GR);
  techo(8.3, 10.05, F + 0.95, B - 0.15, 5.81, 'concreto', GR);
  techo(0.02, 3.08, B, 18.95, 5.61, 'concreto', GR);
  techo(0.02, 5.06, 18.95, 22.83, 5.61, 'concreto', GR);
  // skylight and water tank
  caja(3.4, 5.4, 6.05, 6.4, 7.5, 9.5, 'liso', W2);
  techo(3.5, 5.3, 7.6, 9.4, 6.42, 'vidrio', VD);
  caja(1, 2.3, 6.05, 7.1, 11.5, 12.8, 'liso', 0x35383b);

  // electric fence on the left parapet
  for (const x of [0.06, 1.4, 2.7]) caja(x, x + 0.03, 6.38, 7, F + 0.05, F + 0.08, 'metal', 0x4a4a4a);
  for (const y of [6.55, 6.75, 6.95]) caja(0.06, 2.85, y, y + 0.012, F + 0.06, F + 0.072, 'metal', 0x6a6a6a);

  // ---------- back facades ----------
  ventana('fondo', 3.7, 6.3, 0.3, 2.4, B, {vidrio: VO, marco: MB, nx: 3, ny: 1});
  ventana('fondo', 7.2, 9.4, 0.9, 2.4, B, {vidrio: VO, marco: MB, nx: 2, ny: 1});
  ventana('fondo', 3.8, 5.9, 3.95, 5.3, B, {vidrio: VO, marco: MB, nx: 2, ny: 1});
  ventana('fondo', 7.2, 9.4, 3.95, 5.3, B, {vidrio: VO, marco: MB, nx: 2, ny: 1});
  for (const y of [0.95, 3.75]) {
    ventana('der', 16.1, 17.9, y, y + 1.3, 3.1, {vidrio: VO, marco: MB, nx: 2, ny: 1});
    ventana('der', 20, 21.8, y, y + 1.3, 5.08, {vidrio: VO, marco: MB, nx: 2, ny: 1});
  }
}
