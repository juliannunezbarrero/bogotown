export const medidas = { ancho: 8.2, fondo: 12.6, alto: 4.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xb3262d, ROJO_OSC = 0x861c22, TOLDO = 0xbe3a42, COSTURA = 0x9c2c34;
  const GRIS = 0x8f9088, GRIS_CL = 0xa8a9a2, ZOCALO = 0x62635f, OSC = 0x2b2e31;
  const VID = 0x26333a, BLANCO = 0xe4e2dc, TECHO = 0x9a9c9b;
  const K = 6.4 / 8.2; // slope of the oblique main facade
  // point on a line parallel to the oblique front, o metres behind the lot line
  const P = (x, y, o) => [x, y, K * x + o];
  const plano = (x0, x1, y0, y1, o, m, c) =>
    cuad(P(x0, y0, o), P(x1, y0, o), P(x1, y1, o), P(x0, y1, o), m, c);
  // solid bar following the oblique facade
  const barra = (x0, x1, y0, y1, o0, o1, m, c) => {
    plano(x0, x1, y0, y1, o0, m, c);
    plano(x0, x1, y0, y1, o1, m, c);
    cuad(P(x0, y1, o0), P(x1, y1, o0), P(x1, y1, o1), P(x0, y1, o1), m, c);
    cuad(P(x0, y0, o0), P(x1, y0, o0), P(x1, y0, o1), P(x0, y0, o1), m, c);
    cuad(P(x0, y0, o0), P(x0, y0, o1), P(x0, y1, o1), P(x0, y1, o0), m, c);
    cuad(P(x1, y0, o0), P(x1, y0, o1), P(x1, y1, o1), P(x1, y1, o0), m, c);
  };

  const XL = 0.1, XR = 8.08, W = 1.1, H = 4.0, ZB = 12.5;
  const zL = K * XL + W, zR = K * XR + W;

  // ---------- Massing: rear box + front wedge ----------
  caja(XL, XR, 0, H, zR, ZB - 0.06, 'concreto', GRIS);
  pano('izq', zL, zR, 0, H, XL, 'concreto', GRIS);
  plano(XL, XR, 0, H, W, 'concreto', GRIS);
  cuad([XL, H, zL], [XR, H, zR], [XR, H, zR + 0.02], [XL, H, zR + 0.02], 'liso', TECHO);
  techo(XL, XR, zR, ZB - 0.06, H + 0.01, 'liso', TECHO);

  // ---------- Main facade (oblique) ----------
  barra(XL, 0.95, 0, 3.6, W - 0.14, W, 'concreto', GRIS_CL);
  barra(7.7, XR, 0, 3.6, W - 0.14, W, 'concreto', GRIS_CL);
  barra(0.95, 7.7, 0, 0.45, W - 0.08, W, 'concreto', ZOCALO);
  barra(0.95, 7.7, 3.0, 3.6, W - 0.08, W, 'liso', OSC);
  plano(0.95, 7.7, 0.45, 3.0, W - 0.03, 'vidrio', VID);
  const n = 7, paso = (7.7 - 0.95) / n;
  for (let i = 0; i <= n; i++) {
    const x = Math.min(0.95 + i * paso, 7.64);
    barra(x, x + 0.06, 0.45, 3.0, W - 0.1, W, 'metal', OSC);
  }
  barra(0.95, 7.7, 0.45, 0.52, W - 0.1, W, 'metal', OSC);
  barra(0.95, 7.7, 2.3, 2.36, W - 0.1, W, 'metal', OSC);
  // glazed entrance
  const d0 = 0.95 + 4 * paso, d1 = d0 + paso;
  barra(d0, d1, 0, 0.08, W - 0.13, W, 'metal', OSC);
  plano(d0 + 0.06, d1, 0.08, 2.3, W - 0.115, 'vidrio', 0x31424a);
  barra(d0, d0 + 0.07, 0, 2.36, W - 0.15, W, 'metal', 0x55595b);
  barra(d1 - 0.01, d1 + 0.06, 0, 2.36, W - 0.15, W, 'metal', 0x55595b);
  barra(d0 + 0.14, d0 + 0.18, 0.9, 1.4, W - 0.17, W - 0.1, 'metal', 0xb8bcbc);

  // ---------- Red fascia around the top ----------
  barra(0, 8.18, 3.6, 4.22, 0.78, W + 0.05, 'liso', ROJO);
  barra(0, 8.18, 3.55, 3.63, 0.74, W, 'liso', ROJO_OSC);
  barra(0, 8.18, 4.22, 4.3, 0.74, W + 0.08, 'metal', 0xc13a3f);
  caja(0, 0.2, 3.6, 4.22, 0.8, ZB, 'liso', ROJO);
  caja(0, 0.22, 4.22, 4.3, 0.8, ZB, 'metal', 0xc13a3f);
  caja(7.98, 8.18, 3.6, 4.22, K * 8.18 + 0.8, ZB, 'liso', ROJO);
  caja(7.96, 8.18, 4.22, 4.3, K * 8.18 + 0.8, ZB, 'metal', 0xc13a3f);
  caja(0.2, 7.98, 3.9, 4.3, ZB - 0.18, ZB, 'concreto', GRIS);

  // ---------- Large sloping red awning ----------
  const A0 = 0.95, A1 = 8.1, yT = 3.56, yB = 2.5, oT = 0.8, oB = 0.06;
  cuad(P(A0, yB, oB), P(A1, yB, oB), P(A1, yT, oT), P(A0, yT, oT), 'liso', TOLDO);
  for (let i = 0; i <= 6; i++) {
    const x = A0 + i * (A1 - A0 - 0.035) / 6;
    cuad(P(x, yB + 0.012, oB - 0.005), P(x + 0.035, yB + 0.012, oB - 0.005),
         P(x + 0.035, yT + 0.012, oT - 0.005), P(x, yT + 0.012, oT - 0.005), 'liso', COSTURA);
  }
  barra(A0, A1, yB - 0.07, yB + 0.02, oB - 0.03, oB + 0.05, 'metal', BLANCO);
  plano(A0, A1, yB - 0.32, yB - 0.06, oB + 0.01, 'liso', ROJO_OSC);
  barra(A0, A1, yT - 0.08, yT + 0.03, oT - 0.04, W, 'metal', ROJO_OSC);
  // folding arms of the awning
  for (const x of [1.3, 4.45, 7.6]) {
    cuad(P(x, yB - 0.04, oB), P(x, yB + 0.03, oB), P(x, 3.1, W), P(x, 3.03, W), 'metal', 0xc9c9c5);
  }

  // ---------- Right side: glazed bays, piers and signs ----------
  caja(XR, 8.14, 0, 0.4, zR, ZB - 0.06, 'concreto', ZOCALO);
  caja(XR, 8.15, 0, 3.6, zR, zR + 0.45, 'concreto', GRIS_CL);
  caja(XR, 8.15, 0, 3.6, 10.05, 10.4, 'concreto', GRIS_CL);
  caja(XR, 8.15, 0, 3.6, 12.05, ZB - 0.06, 'concreto', GRIS_CL);
  pano('der', zR + 0.45, 10.05, 2.6, 3.6, XR + 0.02, 'liso', OSC);
  pano('der', 10.4, 12.05, 2.6, 3.6, XR + 0.02, 'liso', OSC);
  ventana('der', zR + 0.5, 10.0, 0.42, 2.6, XR + 0.01, {vidrio: VID, marco: OSC, saliente: 0.05, nx: 2, ny: 1});
  ventana('der', 10.45, 12.0, 0.42, 2.6, XR + 0.01, {vidrio: VID, marco: OSC, saliente: 0.05, nx: 2, ny: 1});
  aviso('der', 8.35, 11.4, 3.66, 4.18, 8.195, 'altoque', {fondo: ROJO, tinta: 0xffffff});
  // round shop logo
  const disco = (zc, yc, r, x, c) => {
    const N = 16;
    for (let i = 0; i < N; i += 2) {
      const q = j => [x, yc + r * Math.sin(j * 2 * Math.PI / N), zc + r * Math.cos(j * 2 * Math.PI / N)];
      cuad([x, yc, zc], q(i), q(i + 1), q(i + 2), 'liso', c);
    }
  };
  caja(XR, 8.15, 2.95, 3.25, 8.5, 8.8, 'metal', OSC);
  disco(8.65, 3.1, 0.4, 8.16, BLANCO);
  disco(8.65, 3.1, 0.36, 8.17, 0xc4242c);
  aviso('der', 8.4, 8.9, 2.99, 3.21, 8.18, 'altoque', {fondo: 0xc4242c, tinta: 0xffffff});

  // ---------- Left side: mostly blank wall ----------
  caja(0.05, XL, 0, 0.4, zL, ZB - 0.06, 'concreto', ZOCALO);
  for (const z of [zL, 4.9, 8.6, 12.1]) {
    caja(0.04, XL, 0, 3.6, z, z + 0.3, 'concreto', GRIS_CL);
  }
  ventana('izq', 5.9, 7.9, 2.3, 3.1, XL, {vidrio: VID, marco: 0x55595b, saliente: 0.05, nx: 3, ny: 1});

  // ---------- Back: service door and high windows ----------
  const zf = ZB - 0.06;
  caja(3.5, 4.5, 0, 2.2, zf, zf + 0.05, 'metal', 0x6d7173);
  ventana('fondo', 1.2, 2.6, 2.1, 2.9, zf, {vidrio: VID, marco: 0x55595b, saliente: 0.05, nx: 2, ny: 1});
  ventana('fondo', 5.5, 6.9, 2.1, 2.9, zf, {vidrio: VID, marco: 0x55595b, saliente: 0.05, nx: 2, ny: 1});

  // ---------- Roof: condenser and low curved covers ----------
  caja(4.7, 6.1, H, 4.85, 8.0, 8.9, 'metal', 0x74797a);
  caja(4.65, 6.15, 4.85, 4.93, 7.95, 8.95, 'metal', 0x54595b);
  for (let i = 0; i < 6; i++) {
    const y = 4.12 + i * 0.12;
    caja(4.75, 6.05, y, y + 0.04, 7.96, 8.0, 'metal', 0x3f4446);
  }
  const cubierta = (x0, x1, z0, z1) => {
    const N = 6, yb = 4.2, h = 0.36;
    caja(x0, x1, H, yb, z0, z1, 'liso', 0xb9bcba);
    for (let i = 0; i < N; i++) {
      const xa = x0 + (x1 - x0) * i / N, xb = x0 + (x1 - x0) * (i + 1) / N;
      const ya = yb + h * Math.sin(Math.PI * i / N), yc = yb + h * Math.sin(Math.PI * (i + 1) / N);
      cuad([xa, ya, z0], [xb, yc, z0], [xb, yc, z1], [xa, ya, z1], 'liso', 0xd3d6d4);
      cuad([xa, yb, z0], [xb, yb, z0], [xb, yc, z0], [xa, ya, z0], 'liso', 0xb9bcba);
      cuad([xa, yb, z1], [xb, yb, z1], [xb, yc, z1], [xa, ya, z1], 'liso', 0xb9bcba);
    }
  };
  cubierta(0.5, 2.1, 4.6, 6.4);
  cubierta(2.5, 4.2, 6.2, 8.0);
}
