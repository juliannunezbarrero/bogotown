export const medidas = { ancho: 17.2, fondo: 25.4, alto: 19.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xb5683f, L2 = 0xa65c37, LP = 0xad6540;
  const V = 0x3c464a, M = 0x25231f, N = 0x17181a, G = 0x8f8b84;
  const X0 = 0.12, X1 = 17.07;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 4.75, 2.2, 13.5, 'ladrillo', L2);
  caja(X0, X1, 4.75, 14.2, 0, 13.5, 'ladrillo', L);
  caja(3.95, 13.75, 0, 16.6, 13.5, 17.15, 'ladrillo', L2);
  caja(X0, X1, 0, 16.6, 17.15, 25.05, 'ladrillo', L2);
  techo(X0, X1, 0.02, 2.6, 14.22, 'liso', 0x9a5a42);

  // ---------- ground floor piers ----------
  [[X0, 0.4], [3.0, 3.75], [7.5, 7.95], [12.5, 13.3], [16.7, X1]].forEach(function(p){
    caja(p[0], p[1], 0, 4.75, 0, 2.2, 'ladrillo', L);
  });

  // left shop, raised above the garage opening
  caja(0.4, 3.0, 1.75, 4.75, 0.35, 2.2, 'ladrillo', L2);
  ventana('frente', 0.5, 2.95, 2.1, 4.35, 0.35, {vidrio: V, marco: M, nx: 3});
  pano('frente', 0.4, 3.0, 0, 1.75, 2.17, 'liso', N);
  caja(0.2, 3.0, 4.35, 5.05, -0.12, 0.36, 'liso', 0xb9d3da);
  aviso('frente', 0.22, 2.98, 4.37, 5.03, -0.14, 'Fayser', {fondo: 0xc3dde4, tinta: 0x2b7fb5});

  // DHL shop, raised above the semi-basement
  caja(7.95, 12.5, 1.7, 4.75, 0.35, 2.2, 'ladrillo', L2);
  ventana('frente', 8.0, 12.45, 2.1, 4.75, 0.35, {vidrio: V, marco: M, nx: 3});
  pano('frente', 8.2, 9.1, 3.1, 4.4, 0.26, 'liso', 0xb8322c);
  pano('frente', 7.95, 12.5, 0, 1.7, 2.17, 'liso', N);
  for (let i = 0; i < 4; i++) {
    const x = 8.8 + i * 0.95;
    caja(x, x + 0.06, 0, 1.7, 2.08, 2.2, 'metal', 0x34353a);
  }
  caja(7.9, 12.6, 4.85, 5.95, -0.25, 0, 'liso', 0xf2b90f);
  aviso('frente', 7.92, 12.58, 4.87, 5.93, -0.27, 'DHL', {fondo: 0xf7bd12, tinta: 0xd01f26});
  caja(8.5, 11.9, 1.45, 2.5, 0.12, 0.36, 'liso', 0xe9e4d0);
  aviso('frente', 8.5, 11.9, 2.0, 2.5, 0.1, 'ARRIENDA m2', {fondo: 0xf3d531, tinta: 0x151515});
  aviso('frente', 8.5, 11.9, 1.45, 2.0, 0.1, '310 238 9920', {fondo: 0xf1efe6, tinta: 0x151515});

  // right shop, at street level
  caja(13.3, 16.7, 0, 4.75, 0.35, 2.2, 'ladrillo', L2);
  ventana('frente', 13.35, 16.65, 2.55, 4.75, 0.35, {vidrio: V, marco: M, nx: 2});
  ventana('frente', 13.35, 16.65, 0.05, 1.7, 0.35, {vidrio: 0x2b3236, marco: M, nx: 3});
  pano('frente', 13.45, 13.85, 2.7, 4.65, 0.26, 'liso', 0xd9b92e);
  caja(13.3, 16.7, 1.7, 2.55, 0.1, 0.36, 'liso', 0xc9d3e2);
  aviso('frente', 13.32, 16.68, 1.72, 2.53, 0.08, 'SECUREMNE', {fondo: 0xd3dcea, tinta: 0xc93445});

  // ---------- entrance and stairs ----------
  caja(3.75, 7.5, 0, 2.0, 1.6, 2.2, 'ladrillo', L2);
  ventana('frente', 3.85, 7.4, 2.02, 4.7, 2.2, {vidrio: 0x2a2f31, marco: 0x1c1b1a, nx: 5});
  caja(3.75, 4.35, 2.0, 3.0, 1.75, 2.0, 'liso', 0xd8d3ca);
  aviso('frente', 4.5, 6.4, 4.95, 5.25, -0.03, 'CRA 15 No 122 - 60', {fondo: 0xb5683f, tinta: 0x1d1512});
  const n = 11, zA = -1.4, zB = 1.6;
  for (let i = 0; i < n; i++) {
    caja(4.0, 6.8, 0, 2.0 * (i + 1) / n, zA + (zB - zA) * i / n, zB, 'liso', i % 2 ? 0x9c5644 : 0xa86050);
  }
  [[3.76, 4.0], [6.8, 7.04]].forEach(function(s){
    const a = s[0], b = s[1], h0 = 0.4, h1 = 2.3;
    cuad([a, 0, zA], [a, 0, zB], [a, h1, zB], [a, h0, zA], 'ladrillo', L);
    cuad([b, 0, zA], [b, 0, zB], [b, h1, zB], [b, h0, zA], 'ladrillo', L);
    pano('frente', a, b, 0, h0, zA, 'ladrillo', L);
    pano('fondo', a, b, 0, h1, zB, 'ladrillo', L);
    inclinado(a, b, h0, zA, h1, zB, 'concreto', 0xa9836c);
    const m = (a + b) / 2;
    for (let i = 0; i < 5; i++) {
      const t = 0.03 + i * 0.235, z = zA + (zB - zA) * t, y = h0 + (h1 - h0) * t;
      caja(m - 0.03, m + 0.03, y - 0.1, y + 0.8, z - 0.03, z + 0.03, 'metal', N);
    }
    [0.4, 0.78].forEach(function(d){
      cuad([m, h0 + d - 0.05, zA], [m, h1 + d - 0.05, zB], [m, h1 + d + 0.05, zB], [m, h0 + d + 0.05, zA], 'metal', N);
      inclinado(m - 0.04, m + 0.04, h0 + d + 0.05, zA, h1 + d + 0.05, zB, 'metal', N);
    });
  });

  // ---------- projecting bays, storeys 2 to 4 ----------
  const P = -0.8, step = 2.65, wh = 1.5;
  function bay(a, b, y0, div) {
    for (let k = 0; k < 3; k++) {
      const y = y0 + k * step;
      caja(a + 0.06, b - 0.06, y, y + wh, P + 0.1, 0, 'vidrio', V);
      ventana('frente', a + 0.06, b - 0.06, y, y + wh, P + 0.1, {vidrio: V, marco: M, nx: div});
      ventana('izq', P + 0.12, -0.02, y, y + wh, a + 0.06, {vidrio: V, marco: M, saliente: 0.04});
      ventana('der', P + 0.12, -0.02, y, y + wh, b - 0.06, {vidrio: V, marco: M, saliente: 0.04});
      if (k < 2) caja(a, b, y + wh, y + step, P, 0, 'ladrillo', LP);
    }
  }
  // outer bays sit slightly lower than the central pair
  bay(0.35, 3.3, 6.5, 2);
  caja(0.35, 3.3, 5.35, 6.5, P, 0, 'ladrillo', LP);
  caja(0.35, 3.3, 13.3, 14.25, P, 0, 'ladrillo', LP);
  bay(13.35, 16.5, 6.5, 2);
  caja(13.35, 16.5, 5.35, 6.5, P, 0, 'ladrillo', LP);
  caja(13.35, 16.5, 13.3, 14.25, P, 0, 'ladrillo', LP);
  // central pair, joined by continuous bands at bottom and top
  bay(3.85, 7.2, 7.1, 2);
  bay(9.5, 12.8, 7.1, 2);
  caja(3.85, 12.8, 5.95, 7.1, P, 0, 'ladrillo', LP);
  caja(3.85, 12.8, 13.9, 14.9, P, 0, 'ladrillo', LP);

  // ---------- terrace railings and planters ----------
  baranda('frente', 0.4, 3.25, 14.25, -0.72, {alto: 0.65, color: N, cada: 0.16});
  baranda('izq', -0.72, 2.5, 14.2, 0.38, {alto: 0.68, color: N, cada: 0.2});
  baranda('frente', 3.9, 12.75, 14.9, -0.72, {alto: 0.4, color: N, cada: 0.16});
  baranda('frente', 12.8, 13.4, 14.2, 0.06, {alto: 0.9, color: N, cada: 0.16});
  baranda('frente', 13.4, 16.45, 14.25, -0.72, {alto: 0.7, color: N, cada: 0.16});
  baranda('der', -0.72, 2.5, 14.2, 16.45, {alto: 0.7, color: N, cada: 0.2});
  const greens = [0x3d4a2a, 0x4a5631, 0x35412a];
  for (let i = 0; i < 11; i++) {
    const x = 8.3 + i * 0.4;
    caja(x, x + 0.43, 14.9, 15.5 + ((i * 5) % 4) * 0.09, -0.62 + (i % 2) * 0.05, -0.08 - (i % 3) * 0.04, 'liso', greens[i % 3]);
  }
  for (let i = 0; i < 7; i++) {
    const x = 13.5 + i * 0.41;
    caja(x, x + 0.43, 14.25, 14.75 + ((i * 3) % 4) * 0.09, -0.62 + (i % 2) * 0.05, -0.1, 'liso', greens[(i + 1) % 3]);
  }

  // ---------- set-back penthouse ----------
  const Z = 2.6;
  caja(X0, X1, 14.2, 17.5, Z, 13.5, 'ladrillo', L);
  caja(15.4, X1, 17.5, 17.8, Z, 13.5, 'ladrillo', L);
  ventana('frente', 0.7, 3.2, 14.3, 16.1, Z, {vidrio: V, marco: M, nx: 3});
  ventana('frente', 4.4, 7.4, 14.3, 16.1, Z, {vidrio: V, marco: M, nx: 3});
  ventana('frente', 9.2, 12.2, 14.3, 16.1, Z, {vidrio: V, marco: M, nx: 3});
  ventana('frente', 13.5, 16.3, 14.3, 16.1, Z, {vidrio: V, marco: M, nx: 3});
  [[2.2, 6.4], [10.9, 15.1]].forEach(function(s){
    ventana('frente', s[0], s[1], 16.6, 17.45, Z, {vidrio: V, marco: M, nx: 4});
    caja(s[0] - 0.1, s[1] + 0.1, 16.48, 16.6, Z - 0.25, Z, 'ladrillo', L2);
    baranda('frente', s[0], s[1], 16.6, Z - 0.2, {alto: 0.5, color: N, cada: 0.18});
    caja(s[0] - 0.1, s[1] + 0.1, 17.5, 17.6, Z - 0.2, Z + 1.5, 'liso', 0x35332f);
  });

  // ---------- roofs ----------
  techo(X0 + 0.2, 15.35, Z + 1.6, 13.3, 17.52, 'concreto', G);
  techo(15.5, X1 - 0.1, Z + 0.15, 13.3, 17.82, 'concreto', G);
  techo(4.0, 13.7, 13.55, 17.1, 16.62, 'concreto', G);
  techo(X0 + 0.2, X1 - 0.2, 17.3, 24.9, 16.62, 'concreto', G);
  caja(X0, X1, 16.6, 16.95, 24.85, 25.05, 'ladrillo', L2);
  caja(X0, X0 + 0.2, 16.6, 16.95, 17.15, 24.85, 'ladrillo', L2);
  caja(X1 - 0.2, X1, 16.6, 16.95, 17.15, 24.85, 'ladrillo', L2);
  caja(7.0, 10.2, 17.5, 18.5, 9.2, 12.6, 'ladrillo', L2);
  caja(6.9, 10.3, 18.5, 18.62, 9.1, 12.7, 'concreto', G);
  [[5.2, 4.6], [13.4, 4.4], [16.2, 4.0]].forEach(function(c){
    caja(c[0], c[0] + 0.45, 17.45, 18.15, c[1], c[1] + 0.45, 'ladrillo', L2);
    caja(c[0] - 0.07, c[0] + 0.52, 18.15, 18.24, c[1] - 0.07, c[1] + 0.52, 'metal', 0x4a4a48);
  });
  // TV aerial
  caja(10.48, 10.52, 17.5, 19.25, 4.0, 4.04, 'metal', 0x55575a);
  caja(9.8, 11.2, 19.0, 19.04, 4.0, 4.04, 'metal', 0x55575a);
  for (let i = 0; i < 5; i++) {
    const x = 9.85 + i * 0.32;
    caja(x, x + 0.03, 19.0, 19.04, 3.7, 4.34, 'metal', 0x55575a);
  }

  // ---------- party walls ----------
  pano('der', Z, 13.5, 14.2, 17.5, X1 + 0.012, 'concreto', 0xc3bcab);
  pano('izq', Z, 13.5, 14.2, 17.5, X0 - 0.012, 'concreto', 0xb9ad9b);

  // ---------- side light wells ----------
  for (let k = 0; k < 5; k++) {
    const y = 3.1 + k * step;
    ventana('izq', 14.3, 16.4, y, y + 1.4, 3.95, {vidrio: V, marco: M, nx: 2});
    ventana('der', 14.3, 16.4, y, y + 1.4, 13.75, {vidrio: V, marco: M, nx: 2});
    ventana('fondo', 1.0, 3.0, y, y + 1.3, 13.5, {vidrio: V, marco: M, nx: 2});
    ventana('fondo', 14.5, 16.4, y, y + 1.3, 13.5, {vidrio: V, marco: M, nx: 2});
    ventana('frente', 1.0, 3.0, y, y + 1.3, 17.15, {vidrio: V, marco: M, nx: 2});
    ventana('frente', 14.5, 16.4, y, y + 1.3, 17.15, {vidrio: V, marco: M, nx: 2});
  }

  // ---------- rear facade ----------
  rejilla(0.7, 16.5, 2.7, 15.95, 4, 5, function(a0, a1, y0, y1){
    ventana('fondo', a0 + 0.5, a1 - 0.5, y0 + 0.45, y0 + 1.95, 25.05, {vidrio: V, marco: M, nx: 3});
  });
  for (let k = 0; k < 5; k++) {
    const y = 2.6 + k * step;
    caja(X0, X1, y, y + 0.16, 25.05, 25.09, 'concreto', 0xa58a78);
  }
  ventana('fondo', 2.0, 4.0, 0.05, 2.3, 25.05, {vidrio: V, marco: M, nx: 2});
  ventana('fondo', 6.5, 10.5, 0.05, 2.3, 25.05, {vidrio: V, marco: M, nx: 4});
  ventana('fondo', 13.0, 15.0, 0.05, 2.3, 25.05, {vidrio: V, marco: M, nx: 2});
}
