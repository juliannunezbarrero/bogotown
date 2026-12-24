export const medidas = { ancho: 5.5, fondo: 9.5, alto: 5.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x4b4a48, OSCURO = 0x2c2d30, BLANCO = 0xdcdfe2, AMAR = 0xd9a21f;
  const NEGRO = 0x17191a, MALLA = 0x7d6526, ZOC = 0x3a3938, LOSA = 0x8b8c8b;
  const X0 = 0.12, X1 = 5.38, ZB = 9.38, H1 = 3.3, H2 = 4.75, ZM = 3.4;

  // Volumes: low dark front body, taller white body behind
  caja(X0, X1, 0, H1, 0, ZM, 'liso', GRIS);
  caja(X0, X1, 0, H2, ZM, ZB, 'liso', BLANCO);

  // Low roof with its coping
  techo(X0 + 0.1, X1 - 0.1, 0.1, ZM, H1 + 0.01, 'concreto', LOSA);
  caja(X0 - 0.05, X1 + 0.05, H1 - 0.06, H1 + 0.12, -0.06, 0.12, 'metal', OSCURO);
  caja(X0 - 0.05, X0 + 0.12, H1 - 0.06, H1 + 0.12, 0.12, ZM, 'metal', OSCURO);
  caja(X1 - 0.12, X1 + 0.05, H1 - 0.06, H1 + 0.12, 0.12, ZM, 'metal', OSCURO);

  // Dark parapet band around the tall body
  const yb = 4.2, yt = 5.05;
  caja(X0 - 0.06, X1 + 0.06, yb, yt, ZM - 0.06, ZM + 0.14, 'metal', OSCURO);
  caja(X0 - 0.06, X1 + 0.06, yb, yt, ZB - 0.14, ZB + 0.06, 'metal', OSCURO);
  caja(X0 - 0.06, X0 + 0.14, yb, yt, ZM + 0.14, ZB - 0.14, 'metal', OSCURO);
  caja(X1 - 0.14, X1 + 0.06, yb, yt, ZM + 0.14, ZB - 0.14, 'metal', OSCURO);
  techo(X0 + 0.14, X1 - 0.14, ZM + 0.14, ZB - 0.14, H2 + 0.01, 'concreto', LOSA);
  caja(3.4, 4.5, H2, H2 + 0.25, 6.6, 7.6, 'metal', 0x9a9d9f);

  // Main facade: large dark opening with yellow frame and mesh
  const a0 = 0.6, a1 = 5.05, b0 = 0.3, b1 = 2.95;
  caja(X0 - 0.02, X1 + 0.02, 0, 0.2, -0.05, 0.05, 'concreto', ZOC);
  ventana('frente', a0, a1, b0, b1, 0, {vidrio: NEGRO, marco: AMAR, grosor: 0.09, saliente: 0.08});
  const q0 = a0 + 0.09, q1 = a1 - 0.09, r0 = b0 + 0.09, r1 = b1 - 0.09;
  const w = 0.012, zm = -0.035, paso = 0.24;
  for (let c = q0 - (r1 - r0) + paso / 2; c < q1; c += paso) {
    const s = Math.max(q0, c), e = Math.min(q1 - w, c + r1 - r0);
    if (e - s < 0.08) continue;
    const ya = r0 + s - c, yz = r0 + e - c;
    cuad([s, ya, zm], [s + w, ya, zm], [e + w, yz, zm], [e, yz, zm], 'liso', MALLA);
    const ma = q0 + q1 - s, mz = q0 + q1 - e;
    cuad([ma - w, ya, zm], [ma, ya, zm], [mz, yz, zm], [mz - w, yz, zm], 'liso', MALLA);
  }
  // White menu board fixed over the mesh
  caja(2.35, 3.75, 0.62, 1.5, -0.08, 0, 'metal', 0x8d8f8e);
  pano('frente', 2.4, 3.7, 0.67, 1.45, -0.09, 'liso', 0xd6d8d2);
  rejilla(2.45, 3.65, 0.72, 1.4, 4, 3, (x0, x1, y0, y1) => {
    pano('frente', x0, x1, y0, y1, -0.1, 'liso', 0xa9aca6);
  }, {margenX: 0.03, margenY: 0.03});

  // Left side: continuous yellow framed glazing with mesh bars
  caja(X0 - 0.05, X0 + 0.05, 0, 0.4, 0.05, ZB, 'concreto', ZOC);
  const n = 6, z0 = 0.5, z1 = 9.05, dz = (z1 - z0) / n;
  for (let i = 0; i < n; i++) {
    const s = z0 + i * dz + 0.05, e = z0 + (i + 1) * dz - 0.05;
    if (i === 3) {
      // entrance door
      caja(X0 - 0.07, X0, 0, 0.06, s, e, 'concreto', LOSA);
      ventana('izq', s, e, 0.06, 2.9, X0 - 0.052, {vidrio: 0x2a3032, marco: AMAR, grosor: 0.08, saliente: 0.05, nx: 2, ny: 1});
    } else {
      ventana('izq', s, e, 0.42, 2.9, X0, {vidrio: 0x3a3a30, marco: AMAR, grosor: 0.08, saliente: 0.07, nx: 5, ny: 6});
    }
  }
  // Thin canopy line between glazing and white wall
  caja(X0 - 0.09, X0, 3.0, 3.12, ZM, ZB, 'metal', OSCURO);

  // Clerestory of the white body above the low roof
  ventana('frente', 0.7, 2.5, 3.55, 4.05, ZM, {vidrio: 0x46525a, marco: OSCURO, grosor: 0.05, nx: 3});

  // Right side: blank party wall with plinth
  caja(X1 - 0.05, X1 + 0.03, 0, 0.3, 0.05, ZB, 'concreto', ZOC);

  // Back: service door and small high windows
  caja(X0, X1, 0, 0.3, ZB - 0.05, ZB + 0.03, 'concreto', ZOC);
  caja(0.8, 1.75, 0, 2.15, ZB - 0.02, ZB + 0.06, 'metal', 0x55585a);
  ventana('fondo', 2.5, 3.5, 2.1, 2.8, ZB, {vidrio: 0x46525a, marco: OSCURO, nx: 2});
  ventana('fondo', 3.9, 4.9, 2.1, 2.8, ZB, {vidrio: 0x46525a, marco: OSCURO, nx: 2});
}
