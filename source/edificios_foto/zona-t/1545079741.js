export const medidas = { ancho: 10.1, fondo: 15.7, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, F = 0.1, G = 1.2, R = 1.0, B = 11.7;
  const blanco = 0xe4e3df, taupe = 0x787167, negro = 0x1d1b1c, vid = 0x4a5358;
  const reja = 0xd6d6d0, ocre = 0xb99a62, terracota = 0xa3573b, ladr = 0x9a5638;
  const piedra = 0xa08d6c, cubierta = 0x77736c, puerta = 0x3a1a1b, hierro = 0x18181a;

  // Diamond security grille in front of a front-facing window
  function rombos(a0, a1, y0, y1, z, paso, k, w){
    const L = (y1 - y0) / k;
    for (let c = a0 - L + paso * 0.5; c < a1 - 0.02; c += paso) {
      const s = Math.max(a0, c), e = Math.min(a1, c + L);
      if (e - s < 0.03) continue;
      const ya = y0 + (s - c) * k, yb = y0 + (e - c) * k;
      cuad([s, ya, z], [s + w, ya, z], [e + w, yb, z], [e, yb, z], 'liso', reja);
      const ms = a0 + a1 - s, me = a0 + a1 - e;
      cuad([ms, ya, z], [ms - w, ya, z], [me - w, yb, z], [me, yb, z], 'liso', reja);
    }
  }

  // ---------- Main volumes ----------
  caja(0, W, 0, 3.0, G, B, 'liso', blanco);
  caja(0, 6.2, 3.0, 5.5, F, B, 'liso', blanco);
  caja(6.2, 9.7, 3.0, 5.5, R, B, 'liso', blanco);
  caja(9.7, W, 0, 5.5, F, G + 0.1, 'liso', blanco);
  caja(9.7, W, 3.0, 5.5, G, B, 'liso', blanco);
  caja(6.5, W, 0, 5.5, B, 15.7, 'liso', blanco);
  caja(0, 0.15, 0, 3.0, F, G, 'liso', blanco);

  // Recessed bay: white slab, ochre planter and dark sill
  caja(6.2, 9.7, 3.0, 3.38, F, R, 'liso', blanco);
  caja(6.25, 9.65, 3.38, 3.88, F + 0.02, 0.4, 'concreto', ocre);
  caja(6.2, 9.7, 3.38, 3.95, 0.8, R, 'liso', 0x4b4a49);

  // ---------- Eaves and roof ----------
  caja(0, W, 5.5, 5.58, -0.4, B, 'liso', 0x9b958a);
  caja(0, W, 5.58, 5.76, -0.48, -0.3, 'liso', 0x8b877e);
  caja(0, W, 5.58, 5.74, -0.3, 0.1, 'liso', 0x8b877e);
  inclinado(0, W, 5.76, -0.48, 6.4, 5.8, 'concreto', cubierta);
  inclinado(0, W, 6.4, 5.8, 5.58, B, 'concreto', cubierta);
  for (const x of [0, W]) {
    cuad([x, 5.58, -0.3], [x, 5.76, -0.3], [x, 6.4, 5.8], [x, 5.58, 5.8], 'liso', blanco);
    cuad([x, 5.58, 5.8], [x, 6.4, 5.8], [x, 5.62, 11.4], [x, 5.58, B], 'liso', blanco);
  }
  // Ridge cap and roofing sheet joints
  caja(0, W, 6.3, 6.44, 5.7, 5.9, 'liso', 0x68645e);
  for (let i = 1; i < 10; i++) {
    const x = i * 1.01;
    inclinado(x - 0.03, x + 0.03, 5.78, -0.46, 6.42, 5.8, 'liso', 0x66625c);
    inclinado(x - 0.03, x + 0.03, 6.42, 5.8, 5.6, B, 'liso', 0x66625c);
  }
  // Rear flat roof with parapet
  techo(6.5, W, B, 15.7, 5.52, 'concreto', 0x8a867f);
  caja(6.5, W, 5.5, 5.75, 15.55, 15.7, 'liso', blanco);
  caja(6.5, 6.65, 5.5, 5.75, B, 15.55, 'liso', blanco);
  caja(9.95, W, 5.5, 5.75, B, 15.55, 'liso', blanco);
  // Water tank
  caja(7.5, 8.9, 5.5, 6.05, 8.4, 9.8, 'concreto', 0x9a968e);
  caja(7.65, 8.75, 6.05, 6.9, 8.55, 9.65, 'liso', 0x20282a);
  caja(7.95, 8.45, 6.9, 7.0, 8.85, 9.35, 'liso', 0x20282a);

  // ---------- Upper windows with projecting surrounds ----------
  function marcoSaliente(a0, a1, y0, y1){
    const g = 0.12, z0 = F - 0.22;
    caja(a0, a1, y1 - g, y1, z0, F, 'liso', taupe);
    caja(a0, a1, y0, y0 + g, z0, F, 'liso', taupe);
    caja(a0, a0 + g, y0 + g, y1 - g, z0, F, 'liso', taupe);
    caja(a1 - g, a1, y0 + g, y1 - g, z0, F, 'liso', taupe);
  }
  function hojas(a0, a1, y0, y1, p, cortes, conMontante){
    for (let i = 0; i < cortes.length - 1; i++) {
      const x0 = a0 + (a1 - a0) * cortes[i], x1 = a0 + (a1 - a0) * cortes[i + 1];
      const o = {vidrio: vid, marco: negro, grosor: 0.055, saliente: 0.05};
      if (conMontante[i]) {
        const ym = y1 - (y1 - y0) * 0.26;
        ventana('frente', x0, x1, y0, ym, p, o);
        ventana('frente', x0, x1, ym, y1, p, o);
      } else ventana('frente', x0, x1, y0, y1, p, o);
    }
    rombos(a0 + 0.04, a1 - 0.04, y0 + 0.04, y1 - 0.04, p - 0.06, 0.27, 1.35, 0.022);
  }
  marcoSaliente(0.4, 3.2, 4.0, 5.33);
  hojas(0.52, 3.08, 4.12, 5.21, F, [0, 0.29, 0.5, 0.71, 1], [0, 1, 1, 0]);
  marcoSaliente(3.75, 5.9, 4.0, 5.33);
  hojas(3.87, 5.78, 4.12, 5.21, F, [0, 0.37, 0.66, 1], [0, 1, 0]);
  hojas(6.45, 9.6, 3.97, 5.33, R, [0, 0.33, 0.5, 0.67, 1], [0, 1, 1, 0]);

  // ---------- Raised terrace ----------
  caja(0, 6.4, 0, 0.45, -1.2, G, 'ladrillo', 0x9c5b45);
  caja(7.6, W, 0, 0.45, -1.2, G, 'ladrillo', 0x9c5b45);
  caja(6.4, 7.6, 0, 0.15, -1.2, G, 'ladrillo', 0x9c5b45);
  caja(6.4, 7.6, 0.15, 0.3, 0.1, G, 'concreto', 0x9b8f80);
  caja(6.4, 7.6, 0.3, 0.45, 0.45, G, 'concreto', 0x9b8f80);
  for (let i = 1; i < 5; i++) {
    const z = -1.1 + i * 0.45;
    techo(0.3, 6.4, z, z + 0.05, 0.456, 'liso', 0xb9aaa0);
  }

  // Stone-clad front wall
  caja(0.3, 6.4, 0, 0.6, -1.42, -1.2, 'concreto', piedra);
  caja(7.6, W, 0, 0.6, -1.42, -1.2, 'concreto', piedra);
  const tonos = [0xb39b70, 0x8d7b60, 0xa78f69, 0x9a8a74, 0xbba67d];
  function piedras(a0, a1){
    const n = Math.round((a1 - a0) / 0.38), d = (a1 - a0) / n;
    for (let j = 0; j < 2; j++) for (let i = 0; i < n; i++) {
      const c = (j && i) ? 0.1 : 0;
      pano('frente', a0 + i * d + 0.015 - c, a0 + (i + 1) * d - 0.015 - c,
        0.03 + j * 0.27, 0.27 + j * 0.27, -1.427, 'concreto', tonos[(i * 3 + j * 2) % 5]);
    }
  }
  piedras(0.3, 6.4);
  piedras(7.6, W);
  caja(0.3, 6.4, 0.6, 0.65, -1.44, -1.18, 'concreto', 0x8c8069);
  caja(7.6, W, 0.6, 0.65, -1.44, -1.18, 'concreto', 0x8c8069);

  // White left garden wall with terracotta planters
  caja(0, 0.3, 0, 0.65, -1.45, G, 'liso', 0xd9d6cf);
  for (let i = 0; i < 3; i++) {
    const z = -1.42 + i * 0.84;
    caja(0.02, 0.36, 0.65, 0.92, z, z + 0.78, 'liso', terracota);
    caja(0.0, 0.38, 0.88, 0.94, z, z + 0.78, 'liso', 0xb56a4b);
    techo(0.06, 0.32, z + 0.05, z + 0.73, 0.945, 'liso', 0x3f5a2c);
  }

  // ---------- Iron fence and gate ----------
  const rj = {alto: 1.95, color: hierro, cada: 0.13};
  baranda('frente', 0.42, 6.4, 0.65, -1.3, rj);
  baranda('frente', 7.6, W - 0.05, 0.65, -1.3, rj);
  baranda('izq', -1.3, F, 0.65, 0.42, rj);
  baranda('frente', 6.46, 7.54, 0.15, -1.17, {alto: 2.45, color: hierro, cada: 0.12});
  for (const x of [0.42, 2.4, 4.4, 6.4, 7.6, 10.03])
    caja(x - 0.035, x + 0.035, 0.0, 2.68, -1.335, -1.265, 'metal', hierro);
  caja(0.42, 6.4, 1.6, 1.64, -1.32, -1.28, 'metal', hierro);
  caja(7.6, 10.03, 1.6, 1.64, -1.32, -1.28, 'metal', hierro);
  caja(6.4, 7.6, 2.58, 2.64, -1.33, -1.15, 'metal', hierro);
  caja(6.42, 6.5, 0.1, 2.6, -1.3, -1.14, 'metal', hierro);
  caja(7.5, 7.58, 0.1, 2.6, -1.3, -1.14, 'metal', hierro);
  caja(7.3, 7.5, 1.15, 1.4, -1.2, -1.14, 'metal', hierro);

  // ---------- Ground floor ----------
  // Shopfront: three glazed panels with light frames and diamond grilles
  const marcoLocal = 0xb7b8b6;
  rejilla(0.2, 3.2, 0.5, 2.92, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, G, {vidrio: 0x3d484e, marco: marcoLocal, grosor: 0.07, saliente: 0.06});
    rombos(a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, G - 0.055, 0.27, 1.4, 0.022);
  });
  aviso('frente', 0.35, 1.1, 2.15, 2.42, G - 0.075, 'CAPEZUCA', {fondo: 0x202a68, tinta: 0xe4e8f2});
  aviso('frente', 2.3, 3.1, 2.15, 2.42, G - 0.075, 'CAPEZUCA', {fondo: 0x202a68, tinta: 0xe4e8f2});

  // Brick pier
  caja(3.22, 3.72, 0.45, 3.0, G - 0.14, G, 'ladrillo', ladr);

  // Double entrance door, dark red wood
  caja(3.72, 4.95, 0.45, 2.92, G - 0.06, G, 'liso', 0x281314);
  for (let i = 0; i < 2; i++) {
    const x = 3.79 + i * 0.555;
    caja(x, x + 0.53, 0.47, 2.84, G - 0.1, G - 0.05, 'liso', puerta);
    for (let j = 0; j < 3; j++)
      pano('frente', x + 0.09, x + 0.44, 0.62 + j * 0.74, 1.24 + j * 0.74, G - 0.106, 'liso', 0x4c2324);
  }
  caja(4.27, 4.31, 1.35, 1.6, G - 0.14, G - 0.09, 'metal', 0xb09a62);

  // Ochre panel
  caja(4.95, 6.45, 0.45, 2.75, G - 0.07, G, 'liso', 0xbfa270);
  caja(5.69, 5.71, 0.45, 2.75, G - 0.08, G - 0.06, 'liso', 0x8d7448);
  caja(4.95, 6.45, 2.75, 2.92, G - 0.05, G, 'liso', 0x4a3a30);

  // Secondary entrance and barred window on the right
  ventana('frente', 6.75, 7.65, 0.47, 2.85, G, {vidrio: 0x30383c, marco: negro, nx: 2, ny: 3});
  ventana('frente', 7.8, 9.55, 1.1, 2.85, G, {vidrio: 0x30383c, marco: negro, nx: 3, ny: 2});
  baranda('frente', 7.8, 9.55, 1.1, G - 0.05, {alto: 1.75, color: hierro, cada: 0.15});
  // Terracotta pot beside the entrance
  caja(5.9, 6.3, 0.45, 0.8, 0.6, 1.0, 'liso', terracota);
  techo(5.94, 6.26, 0.64, 0.96, 0.806, 'liso', 0x3f5a2c);

  // ---------- Rear and patio ----------
  const o = {vidrio: vid, marco: negro, nx: 3, ny: 1};
  ventana('fondo', 0.7, 2.7, 3.95, 5.15, B, o);
  ventana('fondo', 3.6, 5.6, 3.95, 5.15, B, o);
  ventana('fondo', 0.7, 3.1, 0.1, 2.4, B, {vidrio: vid, marco: negro, nx: 3, ny: 2});
  ventana('fondo', 4.1, 5.6, 1.1, 2.4, B, {vidrio: vid, marco: negro, nx: 2});
  ventana('fondo', 7.2, 9.4, 3.95, 5.15, 15.7, o);
  ventana('fondo', 7.2, 9.4, 1.1, 2.4, 15.7, o);
  ventana('izq', 12.7, 14.5, 3.95, 5.15, 6.5, {vidrio: vid, marco: negro, nx: 2});
  ventana('izq', 12.7, 14.5, 1.1, 2.4, 6.5, {vidrio: vid, marco: negro, nx: 2});
}
