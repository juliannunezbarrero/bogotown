export const medidas = { ancho: 10.1, fondo: 17.3, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, D = 17.3;
  const CREMA = 0xd8ccb0, CREMA2 = 0xcabd9f, SUCIO = 0x8b7a70, OSC = 0x3b332e;
  const BLANCO = 0xe6e8e6, VID = 0x59636a, MARCO = 0xdcdcd6;
  const F = 3.3;      // recessed wall / glass plane
  const P = 3.0;      // outer face of upper floor piers
  const R = 6.05;     // roof level

  // ---- Main two-storey volume ----
  caja(0, W, 0, R, F, D, 'liso', CREMA);
  techo(0.15, W - 0.15, F + 0.1, D - 0.15, R + 0.02, 'concreto', 0x8d8983);

  // Upper floor front relief: sill band, lintel and piers around three windows
  caja(0, W, 3.0, 3.75, P, F, 'liso', CREMA);
  caja(0, W, 5.45, R, P, F, 'liso', CREMA);
  const vent = [[0.55, 3.15], [3.8, 6.4], [7.05, 9.65]];
  let prev = 0;
  for (const v of vent) {
    caja(prev, v[0], 3.75, 5.45, P, F, 'liso', CREMA);
    prev = v[1];
  }
  caja(prev, W, 3.75, 5.45, P, F, 'liso', CREMA);

  // Windows: two leaves, upper transom, white security bars
  for (const v of vent) {
    const a = v[0], b = v[1], m = (a + b) / 2;
    caja(a - 0.05, b + 0.05, 3.69, 3.77, P - 0.06, F, 'concreto', 0xbcb29c);
    const hojas = [[a, m], [m, b]];
    for (const h of hojas) {
      ventana('frente', h[0], h[1], 3.77, 4.95, F, {vidrio: VID, marco: MARCO, grosor: 0.05});
      ventana('frente', h[0], h[1], 4.95, 5.45, F, {vidrio: 0x687177, marco: MARCO, grosor: 0.05});
      const n = 7, s = (h[1] - h[0]) / n;
      for (let i = 1; i < n; i++) {
        const x = h[0] + i * s;
        pano('frente', x - 0.011, x + 0.011, 3.79, 5.43, F - 0.065, 'metal', MARCO);
      }
      for (let i = 0; i < n; i++) {
        const x = h[0] + i * s;
        for (let j = 0; j < 3; j++) {
          const y = 4.02 + j * 0.5 + (i % 2) * 0.24;
          pano('frente', x, x + s, y - 0.011, y + 0.011, F - 0.066, 'metal', MARCO);
        }
      }
    }
  }

  // Weathered parapet and projecting cornice
  caja(0, W, R - 0.05, R + 0.3, P - 0.18, P + 0.2, 'concreto', SUCIO);
  caja(0, W, R + 0.3, R + 0.35, P - 0.22, P + 0.22, 'concreto', 0x6d625c);
  caja(0, 0.18, R, R + 0.3, P + 0.2, D, 'concreto', 0xa39a89);
  caja(W - 0.18, W, R, R + 0.3, P + 0.2, D, 'concreto', 0xa39a89);
  caja(0.18, W - 0.18, R, R + 0.3, D - 0.18, D, 'concreto', 0xa39a89);
  for (let i = 0; i < 24; i++) {
    const x = 0.15 + i * 0.41, h = 0.08 + ((i * 7) % 5) * 0.035;
    pano('frente', x, x + 0.13, R - 0.05 - h, R - 0.05, P - 0.01, 'concreto', 0xb5a88f);
  }

  // Dark water tanks on the roof
  const tanque = (cx, cz, r) => {
    const n = 12;
    const perfil = [[R, r * 0.9], [R + 0.95, r], [R + 1.25, r * 0.7], [R + 1.4, r * 0.25]];
    for (let i = 0; i < n; i++) {
      const t0 = i * 2 * Math.PI / n, t1 = (i + 1) * 2 * Math.PI / n;
      const q = (k, t) => [cx + Math.cos(t) * perfil[k][1], perfil[k][0], cz + Math.sin(t) * perfil[k][1]];
      for (let k = 0; k < 3; k++) {
        cuad(q(k, t0), q(k, t1), q(k + 1, t1), q(k + 1, t0), 'liso', k === 1 ? 0x35443f : 0x25302d);
      }
    }
    techo(cx - r * 0.2, cx + r * 0.2, cz - r * 0.2, cz + r * 0.2, R + 1.4, 'liso', 0x25302d);
  };
  tanque(7.2, 5.2, 0.75);
  tanque(8.9, 5.2, 0.75);

  // ---- Ground floor wall behind the railings ----
  caja(0.8, 2.5, 0, 2.35, F - 0.06, F, 'metal', 0x2b2725);
  pano('frente', 0.92, 1.6, 0.1, 2.25, F - 0.07, 'liso', 0x453b34);
  pano('frente', 1.7, 2.38, 0.1, 2.25, F - 0.07, 'liso', 0x453b34);
  ventana('frente', 3.7, 5.0, 0.95, 2.3, F, {vidrio: 0x3b4145, marco: 0xb9b6ac, nx: 3, ny: 2});
  caja(5.3, 6.3, 0, 2.3, F - 0.06, F, 'metal', 0x37302b);
  aviso('frente', 3.8, 4.2, 1.75, 2.15, F - 0.09, 'AVISO', {fondo: 0xe2bd2b, tinta: 0x222222});

  // Front yard floor and side walls
  caja(0, W, 0, 0.06, 0, F, 'concreto', 0x98938a);
  caja(0, 0.12, 0, 3.0, 0.08, F, 'liso', CREMA2);
  caja(W - 0.12, W, 0, 3.0, 0.08, F, 'liso', BLANCO);

  // ---- Dark street railing ----
  const X = 6.7;
  caja(0, X, 0, 0.14, 0, 0.12, 'concreto', 0x77716a);
  caja(0, X, 2.9, 3.02, 0, 0.1, 'metal', OSC);
  caja(0, X, 2.68, 2.74, 0.02, 0.08, 'metal', 0x563b30);
  caja(0, X, 1.45, 1.63, 0.03, 0.08, 'metal', OSC);
  caja(0, X, 0.2, 0.27, 0.02, 0.08, 'metal', OSC);
  const nb = 42;
  for (let i = 0; i <= nb; i++) {
    const x = i * (X - 0.05) / nb;
    caja(x, x + 0.05, 0.1, 2.92, 0, 0.06, 'metal', OSC);
  }
  for (const x of [0, 2.2, 4.45, X - 0.09]) {
    caja(x, x + 0.09, 0, 3.0, 0, 0.12, 'metal', 0x2e2824);
  }
  caja(4.3, 4.45, 1.1, 1.4, -0.02, 0.06, 'metal', 0x24201d);

  // Corrugated roof over the yard, sloping up to the facade
  const nc = 34;
  for (let i = 0; i < nc; i++) {
    const x0 = i * X / nc, x1 = (i + 1) * X / nc, xm = (x0 + x1) / 2;
    const c = 0xb9b5a9;
    cuad([x0, 3.02, -0.12], [xm, 3.08, -0.12], [xm, 3.4, P], [x0, 3.34, P], 'metal', c);
    cuad([xm, 3.08, -0.12], [x1, 3.02, -0.12], [x1, 3.34, P], [xm, 3.4, P], 'metal', 0xa7a398);
  }
  caja(0, X, 2.96, 3.03, -0.1, 0.1, 'metal', 0x4a433d);

  // ---- White glazed enclosure at the right ----
  caja(X, W, 0, 0.18, 0, 0.14, 'liso', BLANCO);
  caja(X, W, 2.55, 2.95, 0, 0.14, 'liso', BLANCO);
  caja(X, X + 0.1, 0, 2.95, 0, F, 'liso', BLANCO);
  caja(W - 0.14, W, 0, 2.95, 0, 0.14, 'liso', BLANCO);
  const vx0 = X + 0.1, vx1 = W - 0.14, vm = (vx0 + vx1) / 2;
  ventana('frente', vx0, vm, 0.18, 2.55, 0.08, {vidrio: 0xc3d2ce, marco: BLANCO, grosor: 0.05});
  ventana('frente', vm, vx1, 0.18, 2.55, 0.08, {vidrio: 0xc3d2ce, marco: BLANCO, grosor: 0.05});
  pano('frente', vx0, vx1, 2.62, 2.88, -0.01, 'liso', 0xcfd3d2);

  // White corrugated canopy, projecting over the sidewalk
  const nw = 18;
  for (let i = 0; i < nw; i++) {
    const s = (W - X) / nw, x0 = X + i * s, x1 = x0 + s, xm = x0 + s / 2;
    cuad([x0, 2.95, -0.55], [xm, 3.01, -0.55], [xm, 3.4, P], [x0, 3.34, P], 'metal', 0xe3e5e4);
    cuad([xm, 3.01, -0.55], [x1, 2.95, -0.55], [x1, 3.34, P], [xm, 3.4, P], 'metal', 0xcfd2d1);
  }
  caja(X, W, 2.89, 2.95, -0.52, -0.46, 'metal', 0xc4c7c6);
  for (let i = 0; i < 5; i++) {
    const x = X + i * (W - X - 0.05) / 4;
    caja(x, x + 0.05, 2.88, 2.95, -0.5, 0.05, 'metal', 0xc4c7c6);
  }

  // Lattice security mesh above the yard roof
  const mz = 0.3, y0 = 3.03, y1 = 3.6, xi = 3.6, nm = 22, sm = (W - xi) / nm;
  for (let i = 0; i < nm; i++) {
    const a = xi + i * sm, b = a + sm, t = 0.014;
    cuad([a, y0, mz], [a + t, y0, mz], [b, y1, mz], [b - t, y1, mz], 'metal', 0x75706a);
    cuad([b - t, y0, mz], [b, y0, mz], [a + t, y1, mz], [a, y1, mz], 'metal', 0x75706a);
  }
  caja(xi, W, y1 - 0.02, y1 + 0.02, mz - 0.02, mz + 0.02, 'metal', 0x65605a);
  for (let i = 0; i < 4; i++) {
    const x = xi + i * (W - xi - 0.04) / 3;
    caja(x, x + 0.04, 2.9, y1, mz - 0.02, mz + 0.02, 'metal', 0x65605a);
  }

  // ---- Rear facade (inferred); side facades remain blank party walls ----
  rejilla(0.5, W - 0.5, 3.75, 5.35, 3, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, D - 0.07, {vidrio: VID, marco: MARCO, nx: 2, ny: 2, saliente: 0.06});
    pano('fondo', a0 + 0.07, a1 - 0.07, b0 + 0.07, b1 - 0.07, D, 'vidrio', VID);
  }, {margenX: 0.35, margenY: 0.05});
  pano('fondo', 1.2, 2.2, 0, 2.2, D, 'metal', 0x4a4039);
  pano('fondo', 4.0, 6.2, 0.95, 2.25, D, 'vidrio', VID);
  pano('fondo', 7.2, 9.2, 0.95, 2.25, D, 'vidrio', VID);
}
