export const medidas = { ancho: 24.5, fondo: 22.5, alto: 19.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xebebe8, W2 = 0xdededb, TRIM = 0xf3f3f0, ROOF = 0xa9aaa8;
  const GL = 0x6f7f88, GD = 0x4d5a62, MET = 0xd5d8d8, TINTA = 0x7f8b92;
  const L = 0.3, R = 24.4, B = 22.4, S = 14.4, Z2 = 2.05, H = 7.1, HR = 6.5;

  // ---------- main volumes ----------
  caja(L, S, 0, HR, 0, B, 'liso', W);
  caja(S, R, 0, HR, Z2, B, 'liso', W);
  techo(L + 0.25, S, 0.25, B - 0.25, HR + 0.02, 'concreto', ROOF);
  techo(S, R - 0.25, Z2 + 0.25, B - 0.25, HR + 0.02, 'concreto', ROOF);

  // parapets
  caja(L, S, HR, H, 0, 0.25, 'liso', W);
  caja(S - 0.25, S, HR, H, 0.25, Z2 + 0.25, 'liso', W);
  caja(S, R, HR, H, Z2, Z2 + 0.25, 'liso', W);
  caja(L, L + 0.25, HR, H, 0.25, B, 'liso', W);
  caja(R - 0.25, R, HR, H, Z2 + 0.25, B, 'liso', W);
  caja(L + 0.25, R - 0.25, HR, H, B - 0.25, B, 'liso', W);
  // thin weathered coping
  caja(L - 0.04, S + 0.04, H, H + 0.06, -0.04, 0.29, 'liso', W2);
  caja(S - 0.29, S + 0.04, H, H + 0.06, 0.29, Z2 + 0.29, 'liso', W2);
  caja(S + 0.04, R + 0.04, H, H + 0.06, Z2 - 0.04, Z2 + 0.29, 'liso', W2);
  caja(L - 0.04, L + 0.29, H, H + 0.06, 0.29, B, 'liso', W2);
  caja(R - 0.29, R + 0.04, H, H + 0.06, Z2 + 0.29, B, 'liso', W2);
  caja(L + 0.29, R - 0.29, H, H + 0.06, B - 0.29, B, 'liso', W2);

  // white security grille with staggered cross bars
  function reja(cara, a0, a1, y0, y1, p, paso, filas) {
    const n = Math.max(2, Math.round((a1 - a0) / paso));
    const d = (a1 - a0) / n, h = (y1 - y0) / filas;
    for (let i = 1; i < n; i++) {
      const a = a0 + i * d;
      pano(cara, a - 0.016, a + 0.016, y0, y1, p, 'liso', TRIM);
    }
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < filas; j++) {
        const y = y0 + (j + (i % 2 ? 0.75 : 0.3)) * h;
        pano(cara, a0 + i * d, a0 + (i + 1) * d, y - 0.014, y + 0.014, p, 'liso', TRIM);
      }
    }
  }

  // ---------- corner bay, main facade ----------
  const F = -0.22, X0 = 0.08, XE = 6.3;
  caja(X0, XE, 0, 1.15, F, 0, 'liso', W);
  caja(X0, 0.85, 1.15, 3.8, F, 0, 'liso', W);
  caja(5.55, XE, 1.15, 3.8, F, 0, 'liso', W);
  caja(X0, XE, 3.8, 4.95, F, 0, 'liso', W);
  caja(0.02, XE + 0.05, 1.12, 1.26, F - 0.09, 0, 'liso', TRIM);
  caja(0.02, XE + 0.05, 4.95, 5.08, F - 0.09, 0, 'liso', TRIM);
  caja(0.75, 5.65, 3.76, 3.84, F - 0.05, 0, 'liso', TRIM);
  ventana('frente', 0.85, 5.55, 1.26, 3.76, 0, {vidrio: GL, marco: MET, grosor: 0.07, nx: 3});
  // frosted film shapes visible on the glass
  cuad([0.95, 1.33, -0.02], [1.5, 1.33, -0.02], [1.75, 2.6, -0.02], [0.95, 3.3, -0.02], 'liso', 0xa9b2b7);
  cuad([3.05, 1.33, -0.02], [4.1, 1.33, -0.02], [4.35, 2.5, -0.02], [3.05, 3.68, -0.02], 'liso', 0xb5b3a4);
  reja('frente', 0.92, 5.48, 1.33, 3.69, -0.075, 0.2, 5);

  // main sign: grey letters on the white wall and blue butterfly
  aviso('frente', 0.8, 1.95, 4.42, 4.76, F - 0.02, 'Centro', {fondo: W, tinta: TINTA});
  aviso('frente', 0.8, 1.95, 4.06, 4.40, F - 0.02, 'Médico', {fondo: W, tinta: TINTA});
  aviso('frente', 2.8, 5.4, 4.08, 4.72, F - 0.02, 'EPS Sanitas', {fondo: W, tinta: TINTA});
  const zb = F - 0.04;
  cuad([2.38, 4.4, zb], [2.2, 4.6, zb], [2.3, 4.87, zb], [2.44, 4.75, zb], 'liso', 0x6fa3cf);
  cuad([2.38, 4.4, zb], [2.44, 4.75, zb], [2.62, 4.88, zb], [2.62, 4.6, zb], 'liso', 0x8dbbe0);
  cuad([2.38, 4.4, zb], [2.18, 4.5, zb], [2.06, 4.36, zb], [2.22, 4.28, zb], 'liso', 0x4f86b8);
  cuad([2.38, 4.4, zb], [2.62, 4.42, zb], [2.7, 4.2, zb], [2.52, 4.12, zb], 'liso', 0x5c93c4);

  // ---------- long glazing with grille ----------
  caja(7.6, 14.1, 0.62, 0.74, -0.1, 0, 'liso', TRIM);
  ventana('frente', 7.7, 14.0, 0.74, 3.1, 0, {vidrio: 0x66808a, marco: MET, nx: 6});
  reja('frente', 7.77, 13.93, 0.81, 3.03, -0.075, 0.22, 3);
  caja(14.75, 18.1, 0.62, 0.74, Z2 - 0.1, Z2, 'liso', TRIM);
  ventana('frente', 14.85, 18.0, 0.74, 3.1, Z2, {vidrio: 0x66808a, marco: MET, nx: 3});
  reja('frente', 14.92, 17.93, 0.81, 3.03, Z2 - 0.075, 0.22, 3);

  // ---------- small-pane barred window ----------
  ventana('frente', 19.0, 20.9, 0.75, 3.1, Z2, {vidrio: GD, marco: TRIM, grosor: 0.09, nx: 6, ny: 6});
  caja(18.9, 21.0, 0.64, 0.75, Z2 - 0.1, Z2, 'liso', TRIM);

  // ---------- entrance at the right end ----------
  caja(21.4, 21.52, 0, 3.1, Z2 - 0.1, Z2, 'liso', TRIM);
  caja(23.78, 23.9, 0, 3.1, Z2 - 0.1, Z2, 'liso', TRIM);
  caja(21.4, 23.9, 3.1, 3.22, Z2 - 0.14, Z2, 'liso', TRIM);
  ventana('frente', 21.52, 23.78, 2.4, 3.1, Z2, {vidrio: GD, marco: TRIM, nx: 4});
  for (let k = 0; k < 2; k++) {
    const a = 21.52 + k * 1.13;
    caja(a + 0.02, a + 1.11, 0, 2.38, Z2 - 0.05, Z2, 'metal', 0xc9cccb);
    ventana('frente', a + 0.18, a + 0.95, 0.95, 2.2, Z2 - 0.05, {vidrio: GD, marco: TRIM, grosor: 0.05, saliente: 0.03, nx: 2, ny: 3});
    pano('frente', a + 0.18, a + 0.95, 0.2, 0.8, Z2 - 0.06, 'metal', 0xb4b9b9);
  }
  caja(22.55, 22.6, 1.0, 1.35, Z2 - 0.12, Z2 - 0.05, 'metal', 0x777c7e);

  // ---------- left side facade ----------
  const P = 0.08, ZE = 11.4;
  const vs = [[1.0, 3.5], [4.4, 6.7], [7.6, 9.9]];
  caja(P, L, 0, 1.15, 0, ZE, 'liso', W);
  caja(P, L, 3.8, 4.95, 0, ZE, 'liso', W);
  let z = 0;
  for (const v of vs) {
    caja(P, L, 1.15, 3.8, z, v[0], 'liso', W);
    ventana('izq', v[0], v[1], 1.26, 3.76, L, {vidrio: 0x6d7067, marco: MET, nx: 2});
    reja('izq', v[0] + 0.07, v[1] - 0.07, 1.33, 3.69, L - 0.075, 0.23, 5);
    z = v[1];
  }
  caja(P, L, 1.15, 3.8, z, ZE, 'liso', W);
  caja(0.02, L, 1.12, 1.26, -0.31, ZE + 0.05, 'liso', TRIM);
  caja(0.02, L, 4.95, 5.08, -0.31, ZE + 0.05, 'liso', TRIM);
  caja(0.05, L, 3.78, 3.88, 0, ZE, 'liso', TRIM);
  caja(0.05, L, 4.72, 4.8, 0, ZE, 'liso', TRIM);
  // side sign
  aviso('izq', 3.0, 5.6, 4.02, 4.62, P - 0.02, 'EPS Sanitas', {fondo: W, tinta: TINTA});
  const xs = P - 0.03;
  cuad([xs, 4.3, 6.0], [xs, 4.4, 6.28], [xs, 4.68, 6.2], [xs, 4.6, 5.98], 'liso', 0x6fa3cf);
  cuad([xs, 4.3, 6.0], [xs, 4.6, 5.98], [xs, 4.66, 5.76], [xs, 4.4, 5.76], 'liso', 0x8dbbe0);
  cuad([xs, 4.3, 6.0], [xs, 4.28, 6.26], [xs, 4.08, 6.18], [xs, 4.06, 5.88], 'liso', 0x4f86b8);
  // rear stretch of the side facade: plinth, band and service door
  caja(0.2, L, 0, 0.5, ZE, 16.3, 'liso', W2);
  caja(0.2, L, 0, 0.5, 17.9, B, 'liso', W2);
  caja(0.2, L, 4.95, 5.05, ZE + 0.05, B, 'liso', TRIM);
  caja(0.2, L, 0, 2.5, 16.4, 17.8, 'metal', 0xcfd1cf);
  caja(0.14, L, 2.5, 2.62, 16.3, 17.9, 'liso', TRIM);
  ventana('izq', 13.0, 14.4, 2.2, 3.5, L, {vidrio: GD, marco: MET, nx: 2});
  ventana('izq', 19.4, 20.8, 2.2, 3.5, L, {vidrio: GD, marco: MET, nx: 2});

  // ---------- back: party wall with a few high windows ----------
  for (let i = 0; i < 4; i++) {
    const a = 3 + i * 5.4;
    ventana('fondo', a, a + 1.8, 3.4, 4.5, B, {vidrio: GD, marco: MET, saliente: 0.05, nx: 2});
  }

  // ---------- roof details ----------
  for (let i = 0; i < 3; i++) {
    const a = 3.2 + i * 4.2;
    caja(a, a + 1.4, HR, HR + 0.3, 9, 13, 'metal', 0xbfc3c4);
    techo(a + 0.1, a + 1.3, 9.1, 12.9, HR + 0.32, 'vidrio', 0x8fa3ad);
  }
  caja(20.8, 22.4, HR, HR + 0.55, 15, 16.4, 'metal', 0xb3b7b8);

  // ---------- billboard rising from the roof ----------
  const cx = 18.6, cz = 4.8, r = 0.42, lados = 10;
  for (let i = 0; i < lados; i++) {
    const t0 = i / lados * Math.PI * 2, t1 = (i + 1) / lados * Math.PI * 2;
    const xa = cx + r * Math.cos(t0), za = cz + r * Math.sin(t0);
    const xb = cx + r * Math.cos(t1), zb2 = cz + r * Math.sin(t1);
    cuad([xa, HR, za], [xb, HR, zb2], [xb, 15.4, zb2], [xa, 15.4, za], 'metal', 0xc6cacc);
  }
  caja(cx - 0.65, cx + 0.65, HR, HR + 0.2, cz - 0.65, cz + 0.65, 'concreto', ROOF);
  const z0 = 2.4, z1 = 12.4;
  caja(cx - 0.25, cx + 0.25, 15.2, 15.65, z0, z1, 'metal', 0x9ca1a3);
  caja(cx - 0.3, cx + 0.3, 15.65, 19.7, z0, z1, 'metal', 0x8b9092);
  pano('der', z0 + 0.1, z1 - 0.1, 15.95, 19.6, cx + 0.32, 'liso', 0xd9dcdd);
  pano('izq', z0 + 0.1, z1 - 0.1, 15.95, 19.6, cx - 0.32, 'liso', 0xe4e6e4);
  aviso('izq', z0 + 0.8, z1 - 0.8, 18.4, 19.4, cx - 0.34, 'Dato curioso:', {fondo: 0xe4e6e4, tinta: 0x4f9a68});
  aviso('izq', z0 + 0.8, z1 - 0.8, 17.25, 18.25, cx - 0.34, 'Los gusanos', {fondo: 0xe4e6e4, tinta: 0x4a4f55});
  aviso('izq', z0 + 0.8, z1 - 0.8, 16.1, 17.1, cx - 0.34, 'tienen 5 corazones', {fondo: 0xe4e6e4, tinta: 0x4a4f55});
  // catwalks and lamp arms
  caja(cx - 0.9, cx - 0.25, 15.3, 15.38, z0, z1, 'metal', 0x7d8284);
  caja(cx + 0.25, cx + 0.9, 15.3, 15.38, z0, z1, 'metal', 0x7d8284);
  for (let i = 0; i < 4; i++) {
    const q = z0 + 1.2 + i * 2.5;
    caja(cx - 2.0, cx - 0.9, 15.3, 15.36, q, q + 0.06, 'metal', 0x6d7274);
    caja(cx + 0.9, cx + 2.0, 15.3, 15.36, q, q + 0.06, 'metal', 0x6d7274);
    caja(cx - 2.15, cx - 1.9, 15.3, 15.5, q - 0.12, q + 0.18, 'metal', 0x55595b);
    caja(cx + 1.9, cx + 2.15, 15.3, 15.5, q - 0.12, q + 0.18, 'metal', 0x55595b);
  }
}
