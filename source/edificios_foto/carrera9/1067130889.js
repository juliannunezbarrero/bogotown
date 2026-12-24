export const medidas = { ancho: 14.0, fondo: 18.5, alto: 8.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 14.0, D = 18.5;
  const NEGRO = 0x1b1c20, NARANJA = 0xd9552b, GRIS = 0xb4b5b5, SOFITO = 0x8b8785;
  const MURO = 0x4b4d52, BLANCO = 0xdcdedd, MARCO = 0xc3c8c9, VIDRIO = 0x46545a;
  const PLATA = 0xc9cccf, ROTULO = 0x15181a;
  const SOF = 7.3;            // underside of the canopy
  const xi = 0.05, xd = 13.95;

  // ---------- main volume, roof falling gently towards the back ----------
  caja(xi, xd, 0, 6.6, 0, D, 'ladrillo', MURO);
  const yA = 8.0, yB = 6.95;
  const yr = z => yA + (yB - yA) * z / D;
  for (const x of [xi, xd])
    cuad([x, 6.6, 0], [x, 6.6, D], [x, yB, D], [x, yA, 0], 'ladrillo', MURO);
  pano('fondo', xi, xd, 6.6, yB, D, 'ladrillo', MURO);
  pano('frente', xi, xd, 6.6, yA, 0, 'liso', SOFITO);
  inclinado(xi, xd, yA, 0, yB, D, 'metal', 0x9fa3a5);

  // standing seams on the metal roof
  for (let i = 1; i < 14; i++)
    inclinado(i - 0.04, i + 0.04, yA + 0.03, 0.3, yB + 0.03, D, 'metal', 0x858a8d);
  // translucent roof sheets
  for (const x of [3.05, 7.05, 10.05])
    inclinado(x, x + 0.9, yr(5) + 0.04, 5, yr(13) + 0.04, 13, 'vidrio', 0x9fb2b8);

  // white sloping flashing on top of both side walls
  const borde = (xo, xn) => {
    const a = yA + 0.25, b = yB + 0.25;
    cuad([xo, yA - 0.12, 0], [xo, yB - 0.12, D], [xo, b, D], [xo, a, 0], 'liso', BLANCO);
    cuad([xn, yA - 0.12, 0], [xn, yB - 0.12, D], [xn, b, D], [xn, a, 0], 'liso', BLANCO);
    cuad([xo, a, 0], [xo, b, D], [xn, b, D], [xn, a, 0], 'liso', BLANCO);
    cuad([xo, yB - 0.12, D], [xn, yB - 0.12, D], [xn, b, D], [xo, b, D], 'liso', BLANCO);
  };
  borde(0, 0.25);
  borde(W, W - 0.25);
  // rear gutter
  caja(0.05, 13.95, yB - 0.15, yB + 0.05, D - 0.15, D, 'metal', 0x9a9d9f);

  // ---------- projecting canopy / fascia ----------
  caja(0, W, SOF, 8.3, -1.2, 0.35, 'liso', GRIS);
  caja(0, W, 8.3, 8.35, -1.2, 0.35, 'metal', 0xcfd1d1);
  caja(0.04, W - 0.04, SOF - 0.04, SOF, -1.16, 0, 'liso', SOFITO);
  for (let i = 1; i < 5; i++)
    pano('frente', i * 2.8 - 0.01, i * 2.8 + 0.01, SOF, 8.3, -1.21, 'liso', 0x999b9b);
  // soffit downlights
  for (const x of [1.2, 3.2, 5.6, 7.4, 9.2, 11.0, 11.35, 13.0])
    caja(x - 0.09, x + 0.09, SOF - 0.07, SOF - 0.04, -0.75, -0.57, 'liso', 0xf3efe2);

  // ---------- black panelled wall on the left ----------
  const N = -0.3;
  caja(0, 4.3, 0, SOF - 0.04, N, 0.05, 'liso', NEGRO);
  for (const y of [1.45, 2.9, 5.95])
    pano('frente', 0, 4.3, y - 0.008, y + 0.008, N - 0.01, 'liso', 0x0e0f11);
  for (const x of [1.43, 2.87]) {
    pano('frente', x - 0.008, x + 0.008, 0, 3.5, N - 0.01, 'liso', 0x0e0f11);
    pano('frente', x - 0.008, x + 0.008, 5.95, SOF - 0.04, N - 0.01, 'liso', 0x0e0f11);
  }
  pano('frente', 3.92, 4.08, 2.1, 2.32, N - 0.02, 'liso', 0xd8cf8a);

  // shield logo
  const cx = 2.15;
  const escudo = (w, top, lado, punta, z, col) => {
    cuad([cx - w, top, z], [cx, top, z], [cx, punta, z], [cx - w, lado, z], 'liso', col);
    cuad([cx, top, z], [cx + w, top, z], [cx + w, lado, z], [cx, punta, z], 'liso', col);
  };
  escudo(1.05, 5.78, 4.77, 4.2, N - 0.02, PLATA);
  escudo(0.96, 5.69, 4.82, 4.3, N - 0.04, NEGRO);
  const zl = N - 0.06;
  const trazo = (a, b, c, d, col) =>
    cuad([cx + a[0], a[1], zl], [cx + b[0], b[1], zl], [cx + c[0], c[1], zl], [cx + d[0], d[1], zl], 'liso', col);
  // A
  trazo([-0.86, 5.42], [-0.68, 5.6], [-0.06, 5.6], [-0.06, 5.42], PLATA);
  trazo([-0.86, 5.42], [-0.68, 5.42], [-0.68, 4.76], [-0.86, 4.86], PLATA);
  trazo([-0.24, 5.42], [-0.06, 5.42], [-0.06, 4.42], [-0.24, 4.52], PLATA);
  trazo([-0.68, 5.16], [-0.24, 5.16], [-0.24, 5.0], [-0.68, 5.0], PLATA);
  // N
  trazo([0.06, 5.6], [0.24, 5.6], [0.24, 4.52], [0.06, 4.42], NARANJA);
  trazo([0.68, 5.6], [0.86, 5.6], [0.86, 4.86], [0.68, 4.76], NARANJA);
  trazo([0.24, 5.6], [0.44, 5.6], [0.68, 4.95], [0.68, 4.76], NARANJA);
  trazo([0.24, 5.6], [0.44, 5.6], [0.68, 4.76], [0.56, 4.7], NARANJA);

  aviso('frente', 0.35, 3.95, 3.6, 4.08, N - 0.02, 'AUTO NEGOCIOS', {fondo: NEGRO, tinta: PLATA});

  // ---------- orange columns ----------
  caja(4.3, 4.85, 0, SOF - 0.04, -0.36, 0.05, 'liso', NARANJA);
  caja(13.4, W, 0, SOF - 0.04, -0.36, 0.3, 'liso', NARANJA);
  for (const y of [1.45, 2.9, 4.35, 5.8]) {
    pano('frente', 4.3, 4.85, y - 0.01, y + 0.01, -0.37, 'liso', 0xa53d1d);
    pano('frente', 13.4, W, y - 0.01, y + 0.01, -0.37, 'liso', 0xa53d1d);
  }

  // ---------- double-height glazing, recessed between the columns ----------
  const g0 = 4.85, gm = 7.85, g1 = 13.4, T = 3.65;
  const op = {vidrio: VIDRIO, marco: MARCO, grosor: 0.08, saliente: 0.06};
  ventana('frente', g0, gm, 0.05, T, 0, op);
  ventana('frente', gm, g1, 0.25, T, 0, op);
  ventana('frente', g0, gm, T, SOF - 0.04, 0, op);
  ventana('frente', gm, g1, T, SOF - 0.04, 0, op);
  // plinth and threshold
  caja(gm, g1, 0, 0.25, -0.22, 0.05, 'concreto', 0x55534f);
  caja(g0, gm, 0, 0.05, -0.22, 0.05, 'concreto', 0x77746f);
  // main mullion and transom
  caja(gm - 0.09, gm + 0.09, 0.05, SOF - 0.04, -0.14, 0.02, 'metal', MARCO);
  caja(g0, g1, T - 0.1, T + 0.1, -0.14, 0.02, 'metal', MARCO);
  // thin butt joints between glass sheets
  const junta = (x, y0, y1) => pano('frente', x - 0.012, x + 0.012, y0, y1, -0.05, 'liso', 0x232b2e);
  for (const x of [9.7, 11.55]) {
    junta(x, 0.33, 2.7);
    junta(x, T + 0.1, SOF - 0.12);
  }
  junta(6.35, T + 0.1, SOF - 0.12);

  // dark sign band behind the lower glass
  pano('frente', g0 + 0.08, gm - 0.09, 2.7, 3.45, -0.05, 'liso', ROTULO);
  pano('frente', gm + 0.09, g1 - 0.08, 2.7, 3.45, -0.05, 'liso', ROTULO);
  aviso('frente', 9.15, 12.4, 2.86, 3.3, -0.065, 'AUTO NEGOCIOS', {fondo: ROTULO, tinta: 0xb9bdbf});
  aviso('frente', 8.3, 8.62, 2.86, 3.3, -0.065, 'A', {fondo: ROTULO, tinta: 0xb9bdbf});
  aviso('frente', 8.62, 8.94, 2.86, 3.3, -0.065, 'N', {fondo: ROTULO, tinta: NARANJA});

  // glass entrance doors in the left bay
  for (const x of [5.6, 6.35, 7.1]) junta(x, 0.1, 2.7);
  pano('frente', g0 + 0.08, gm - 0.09, 2.64, 2.7, -0.06, 'metal', MARCO);
  for (const x of [6.2, 6.5])
    caja(x - 0.025, x + 0.025, 0.75, 1.95, -0.12, 0, 'metal', 0xe0e3e4);

  // ---------- rear facade (inferred) ----------
  rejilla(1.0, 13.0, 4.3, 5.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: 0x4d5a60, marco: 0x8d9193, nx: 3});
  }, {margenX: 0.5, margenY: 0.05});
  pano('fondo', 1.5, 4.7, 0, 3.0, D + 0, 'metal', 0x7c8286);
  pano('fondo', 11.2, 12.2, 0, 2.2, D + 0, 'metal', 0x5c6165);
}
