export const medidas = { ancho: 31.5, fondo: 20.7, alto: 21.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694f, BR2 = 0x8f5642, BR3 = 0xb5765a, OSC = 0x25262a, GRIS = 0x8b8780;
  const F = 3.3, P = 2.65, R = 19.3, T = 19.9, ZB = 1.5, HU = 0.22;
  const X0 = 4.5, X1 = 31.0, ZF = 20.6;
  const vidrios = [0x7d8b92, 0xc3c8c5, 0x66747c, 0xa9b2b3, 0x8a979c];
  const vid = (i, j) => vidrios[(i * 3 + j * 2 + i * j) % 5];

  // ---------- Main massing ----------
  caja(X0, 14.3, F, R, ZB, ZF, 'ladrillo', BR);
  caja(14.3, 18.7, F, R, ZB, 13.2, 'ladrillo', BR);
  caja(18.7, X1, F, R, ZB, ZF, 'ladrillo', BR);
  // recessed ground floor
  caja(X0, 14.3, 0, F, 2.3, ZF, 'ladrillo', BR);
  caja(14.3, 18.7, 0, F, 2.3, 13.2, 'ladrillo', BR);
  caja(18.7, 30.0, 0, F, 2.3, ZF, 'ladrillo', BR);
  caja(X0, 7.4, 0, F, 1.25, 2.3, 'ladrillo', BR);

  // ---------- Front skin with recessed windows ----------
  // cols: [a, b, [[y0,y1] per floor or null], type]
  function muro(x0, x1, z, cols, k){
    caja(x0, x1, F, T, z + HU, ZB, 'ladrillo', BR);
    let x = x0;
    cols.forEach((c, n) => {
      const a = c[0], b = c[1], tipo = c[3];
      if (a - x > 0.01) caja(x, a, F, T, z, z + HU, 'ladrillo', BR);
      let y = F;
      c[2].forEach((h, i) => {
        if (!h) return;
        const y0 = F + i * P + h[0], y1 = F + i * P + h[1];
        caja(a, b, y, y0, z, z + HU, 'ladrillo', BR);
        pano('frente', a, b, y1, y1 + 0.2, z - 0.012, 'ladrillo', BR3);
        pano('frente', a, b, y0 - 0.14, y0, z - 0.012, 'ladrillo', BR2);
        inclinado(a, b, y0, z, y0 + 0.13, z + HU, 'ladrillo', BR2);
        ventana('frente', a, b, y0 + 0.1, y1, z + HU, {vidrio: vid(i, n + k), marco: OSC, nx: tipo === 0 ? 2 : 1});
        if (tipo > 0){
          const w = b - a, m = [b - w * 0.17];
          if (tipo === 2) m.push(a + w * 0.17);
          m.forEach(q => caja(q - 0.035, q + 0.035, y0 + 0.12, y1 - 0.02, z + HU - 0.07, z + HU, 'metal', OSC));
        }
        y = y1;
      });
      caja(a, b, y, T, z, z + HU, 'ladrillo', BR);
      x = b;
    });
    if (x1 - x > 0.01) caja(x, x1, F, T, z, z + HU, 'ladrillo', BR);
    // underside of the overhang
    cuad([x0, F, z], [x1, F, z], [x1, F, 2.35], [x0, F, 2.35], 'ladrillo', BR2);
  }
  const rep = (h, n) => [0, 1, 2, 3, 4, 5].map(i => i < n ? h : null);
  const G = [0.72, 2.4];

  muro(X0, 13.6, 0.8, [
    [X0, 7.2, rep(G, 6), 1],
    [9.2, 9.95, rep([1.4, 2.4], 5), 0],
    [10.15, 13.3, rep(G, 6), 2]
  ], 0);
  const alta = rep([1.55, 2.3], 5); alta[5] = [1.0, 2.4];
  const w3 = rep(G, 5); w3[5] = [1.7, 2.4];
  muro(13.9, 22.9, 0.8, [
    [14.4, 15.7, rep([1.55, 2.25], 6), 0],
    [16.8, 18.2, alta, 0],
    [19.6, 22.2, w3, 2]
  ], 3);
  muro(23.3, 26.9, 0.4, [[23.5, 26.7, rep(G, 6), 2]], 6);
  muro(27.4, 29.8, 0, [[27.7, 28.8, rep([1.4, 2.4], 5), 0]], 8);

  // dark vertical groove
  pano('frente', 13.6, 13.9, F, R, 1.48, 'metal', 0x2e2a28);
  for (let i = 0; i < 12; i++) caja(13.6, 13.9, F + 0.4 + i * 1.33, F + 0.5 + i * 1.33, 1.2, ZB, 'metal', 0x3a3431);
  cuad([13.6, F, 0.8], [13.9, F, 0.8], [13.9, F, 2.35], [13.6, F, 2.35], 'ladrillo', BR2);

  // angled faces joining the front planes, and the chamfered corner
  function chaflan(xa, za, xb, zb){
    cuad([xa, F, za], [xb, F, zb], [xb, T, zb], [xa, T, za], 'ladrillo', BR);
    cuad([xa, T, za], [xb, T, zb], [xb, T, ZB], [xa, T, ZB], 'ladrillo', BR2);
    cuad([xa, F, za], [xb, F, zb], [xb, F, 2.35], [xa, F, 2.35], 'ladrillo', BR2);
    cuad([xa, R - 0.1, ZB], [xb, R - 0.1, ZB], [xb, T, ZB], [xa, T, ZB], 'ladrillo', BR);
  }
  chaflan(22.9, 0.8, 23.3, 0.4);
  chaflan(26.9, 0.4, 27.4, 0);
  chaflan(29.8, 0, X1, 1.2);
  pano('der', 1.2, ZB, F, T, X1, 'ladrillo', BR);

  // corner windows on the chamfer
  function esq(t0, t1, y0, y1, d, mat, col){
    const p = t => [29.8 + 1.2 * t + d, 1.2 * t - d];
    const a = p(t0), b = p(t1);
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  }
  for (let i = 0; i < 6; i++){
    const y0 = F + i * P + 0.72, y1 = F + i * P + 2.4;
    esq(0.02, 0.98, y0 - 0.15, y0, 0.012, 'ladrillo', BR2);
    esq(0.02, 0.98, y1, y1 + 0.2, 0.012, 'ladrillo', BR3);
    esq(0.04, 0.98, y0, y1, 0.02, 'metal', OSC);
    esq(0.09, 0.3, y0 + 0.07, y1 - 0.07, 0.035, 'vidrio', vid(i, 2));
    esq(0.34, 0.94, y0 + 0.07, y1 - 0.07, 0.035, 'vidrio', vid(i, 2));
  }

  // ---------- Right side facade ----------
  const lado = [[1.3, 3.2], [4.0, 6.5], [8.6, 10.7], [12.8, 14.9], [15.7, 17.7], [18.3, 20.2]];
  for (let i = 0; i < 6; i++){
    const y0 = F + i * P + 0.75, y1 = F + i * P + 2.4;
    lado.forEach((v, j) => {
      ventana('der', v[0], v[1], y0, y1, X1, {vidrio: vid(i, j + 1), marco: OSC, nx: 2});
      pano('der', v[0], v[1], y0 - 0.15, y0, X1 + 0.015, 'ladrillo', BR2);
      pano('der', v[0], v[1], y1, y1 + 0.2, X1 + 0.015, 'ladrillo', BR3);
    });
  }

  // ---------- Left side facade (above the annex) ----------
  for (let i = 0; i < 6; i++){
    const y0 = F + i * P + 0.75, y1 = F + i * P + 2.4;
    ventana('izq', 1.04, 2.0, y0 + 0.07, y1, X0, {vidrio: vid(i, 0), marco: OSC});
    ventana('izq', 5.0, 6.0, y0 + 0.6, y1, X0, {vidrio: vid(i, 1), marco: OSC});
    ventana('izq', 7.2, 9.4, y0, y1, X0, {vidrio: vid(i, 2), marco: OSC, nx: 2});
    ventana('izq', 12.6, 14.8, y0, y1, X0, {vidrio: vid(i, 3), marco: OSC, nx: 2});
    ventana('izq', 16.6, 18.8, y0, y1, X0, {vidrio: vid(i, 4), marco: OSC, nx: 2});
  }

  // ---------- Back and rear light well ----------
  for (let i = 0; i < 6; i++){
    const y0 = F + i * P + 0.75, y1 = F + i * P + 2.4;
    [[5.6, 8.0], [10.4, 12.8], [20.0, 22.4], [24.0, 26.4], [28.0, 30.0]].forEach((v, j) =>
      ventana('fondo', v[0], v[1], y0, y1, ZF, {vidrio: vid(i, j), marco: OSC, nx: 2}));
    ventana('fondo', 15.5, 17.5, y0, y1, 13.2, {vidrio: vid(i, 2), marco: OSC, nx: 2});
    ventana('der', 16.0, 17.4, y0 + 0.4, y1, 14.3, {vidrio: vid(i, 1), marco: OSC});
    ventana('izq', 16.0, 17.4, y0 + 0.4, y1, 18.7, {vidrio: vid(i, 3), marco: OSC});
  }
  [[5.6, 8.0], [10.4, 12.8], [20.0, 22.4], [24.0, 26.4]].forEach(v =>
    ventana('fondo', v[0], v[1], 0.9, 2.5, ZF, {vidrio: 0x5b666c, marco: OSC, nx: 2}));

  // ---------- Roof ----------
  techo(X0 + 0.2, 14.1, ZB, ZF - 0.2, R + 0.02, 'concreto', GRIS);
  techo(14.1, 18.9, ZB, 13.0, R + 0.02, 'concreto', GRIS);
  techo(18.9, X1 - 0.2, ZB, ZF - 0.2, R + 0.02, 'concreto', GRIS);
  caja(X0, X0 + 0.2, R, T, ZB, ZF, 'ladrillo', BR);
  caja(X1 - 0.2, X1, R, T, ZB, ZF, 'ladrillo', BR);
  caja(X0, 14.3, R, T, ZF - 0.2, ZF, 'ladrillo', BR);
  caja(18.7, X1, R, T, ZF - 0.2, ZF, 'ladrillo', BR);
  caja(14.1, 14.3, R, T, 13.0, ZF, 'ladrillo', BR);
  caja(18.7, 18.9, R, T, 13.0, ZF, 'ladrillo', BR);
  caja(14.1, 18.9, R, T, 13.0, 13.2, 'ladrillo', BR);
  // stair / lift housings set back on the roof
  caja(10.2, 13.2, R, 20.9, 4.0, 7.5, 'ladrillo', BR);
  caja(15.0, 19.2, R, 21.2, 4.0, 9.0, 'ladrillo', BR);
  pano('frente', 16.4, 17.3, R + 0.02, 21.0, 3.98, 'metal', 0x4a4643);

  // brick chimneys with flared caps
  function remate(x0, x1, z0, z1){
    caja(x0, x1, R, 20.8, z0, z1, 'ladrillo', BR);
    caja(x0 - 0.1, x1 + 0.1, 20.8, 21.4, z0 - 0.1, z1 + 0.1, 'ladrillo', BR3);
    caja(x0, x1, 21.4, 21.6, z0, z1, 'ladrillo', BR2);
    const xm = (x0 + x1) / 2, zm = (z0 + z1) / 2;
    pano('frente', xm - 0.2, xm + 0.2, 20.95, 21.25, z0 - 0.115, 'liso', 0x2a2220);
    pano('fondo', xm - 0.2, xm + 0.2, 20.95, 21.25, z1 + 0.115, 'liso', 0x2a2220);
    pano('der', zm - 0.2, zm + 0.2, 20.95, 21.25, x1 + 0.115, 'liso', 0x2a2220);
    pano('izq', zm - 0.2, zm + 0.2, 20.95, 21.25, x0 - 0.115, 'liso', 0x2a2220);
  }
  remate(22.4, 23.3, 0.9, 1.8);
  [[7.1, 8.1], [11.2, 12.2]].forEach(c => {
    caja(30.5, 31.35, 0, R, c[0], c[1], 'ladrillo', BR);
    remate(30.5, 31.35, c[0], c[1]);
  });
  caja(4.25, 5.1, F, R, 10.4, 11.4, 'ladrillo', BR);
  remate(4.25, 5.1, 10.4, 11.4);

  // ---------- Left one-storey annex ----------
  caja(0.2, X0, 0, 3.4, 1.6, ZF, 'ladrillo', BR);
  caja(0.2, X0, 3.4, 3.6, 1.6, 1.85, 'ladrillo', BR2);
  techo(0.2, X0, 1.85, ZF, 3.42, 'concreto', GRIS);
  pano('frente', 0.2, X0, 2.85, 3.1, 1.585, 'ladrillo', BR3);
  ventana('frente', 0.5, 4.2, 0.75, 2.8, 1.6, {vidrio: 0x66717a, marco: OSC, nx: 4});
  caja(0.2, X0, 0, 0.3, 0.95, 1.6, 'ladrillo', BR2);
  baranda('frente', 0.2, X0, 0.3, 1.05, {alto: 1.6, color: 0x17181a, cada: 0.3});

  // ---------- Ground floor: piers ----------
  caja(X0, 4.75, 0, F, 0.8, 2.3, 'ladrillo', BR);
  caja(7.3, 9.2, 0, F, 0.8, 2.3, 'ladrillo', BR);
  caja(13.75, 14.5, 0, F, 0.8, 2.3, 'ladrillo', BR);
  caja(19.6, 20.5, 0, F, 0.8, 2.3, 'ladrillo', BR);
  caja(23.3, 24.0, 0, F, 0.45, 2.3, 'ladrillo', BR);
  caja(26.9, 27.6, 0, F, 0.45, 2.3, 'ladrillo', BR);
  caja(29.4, 30.4, 0, F, 0.7, 2.3, 'ladrillo', BR);
  // flared brick brackets beside the entrance
  cuad([19.0, F, 0.85], [19.6, F, 0.85], [19.6, 1.3, 0.85], [19.5, 1.3, 0.85], 'ladrillo', BR);
  cuad([19.0, F, 0.85], [19.5, 1.3, 0.85], [19.5, 1.3, 2.3], [19.0, F, 2.3], 'ladrillo', BR2);

  // glazing
  ventana('frente', 4.85, 7.25, 0.75, 3.0, 1.25, {vidrio: 0x66717a, marco: OSC, nx: 3});
  ventana('frente', 9.35, 13.6, 0.75, 3.0, 2.3, {vidrio: 0x5d6970, marco: OSC, nx: 4});
  ventana('frente', 14.7, 18.9, 0.1, 3.0, 2.3, {vidrio: 0x46525a, marco: OSC, nx: 5});
  ventana('frente', 20.7, 23.1, 0.3, 3.0, 2.3, {vidrio: 0x4c565d, marco: OSC, nx: 3});
  ventana('frente', 24.15, 26.75, 0.7, 3.0, 2.3, {vidrio: 0xaeb5b4, marco: OSC, nx: 6, ny: 4});
  ventana('frente', 27.75, 29.2, 1.7, 3.0, 2.3, {vidrio: 0x8a979c, marco: OSC, nx: 2});

  // entrance: step, iron gate and lettering
  caja(14.5, 19.6, 0, 0.1, 0.85, 2.3, 'concreto', 0xa3a5a8);
  baranda('frente', 14.5, 15.3, 0.1, 1.0, {alto: 2.3, color: 0x17181a, cada: 0.16});
  baranda('frente', 17.9, 19.6, 0.1, 1.0, {alto: 2.3, color: 0x17181a, cada: 0.16});
  caja(15.25, 15.33, 0.1, F, 0.95, 1.05, 'metal', 0x17181a);
  caja(17.87, 17.95, 0.1, F, 0.95, 1.05, 'metal', 0x17181a);
  aviso('frente', 15.9, 17.3, 3.6, 3.92, 0.78, 'ARIES', {fondo: BR, tinta: 0x2a1c18});
  aviso('frente', 15.4, 17.8, 3.36, 3.58, 0.78, 'AV CALLE 116 Nº 26-16', {fondo: BR, tinta: 0x2a1c18});
  caja(14.7, 15.0, 3.5, 3.8, 0.76, 0.8, 'metal', 0x4a3a34);

  // front railings on low brick kerbs
  [[4.75, 7.3, 0.9], [9.2, 13.75, 0.9], [20.5, 23.3, 0.9], [24.0, 26.9, 0.65], [27.6, 29.4, 0.8]].forEach(b => {
    caja(b[0], b[1], 0, 0.3, b[2], b[2] + 0.2, 'ladrillo', BR2);
    baranda('frente', b[0], b[1], 0.3, b[2] + 0.1, {alto: 1.5, color: 0x17181a, cada: 0.25});
  });

  // ---------- Right side ground floor ----------
  cuad([30.0, F, 1.5], [X1, F, 1.5], [X1, F, ZF], [30.0, F, ZF], 'ladrillo', BR2);
  [[3.3, 3.9], [15.0, 15.6], [19.9, 20.6]].forEach(c => caja(30.0, X1, 0, F, c[0], c[1], 'ladrillo', BR));
  [[2.5, 3.2], [4.2, 6.8], [8.4, 10.9], [12.5, 14.8], [15.9, 19.6]].forEach(v =>
    ventana('der', v[0], v[1], 0.8, 2.9, 30.0, {vidrio: 0x525e65, marco: OSC, nx: 3}));
  [[2.3, 3.3], [3.9, 7.1], [8.1, 11.2], [12.2, 15.0], [15.6, 19.9]].forEach(b => {
    caja(30.0, X1, 0, 0.3, b[0], b[1], 'ladrillo', BR2);
    baranda('der', b[0], b[1], 0.3, 30.85, {alto: 1.6, color: 0x17181a, cada: 0.3});
  });
}
