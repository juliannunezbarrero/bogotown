export const medidas = { ancho: 28.6, fondo: 18.6, alto: 27.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OSC = 0x34383e, NEGRO = 0x1d2024, PERFIL = 0xb4bbc2, PANEL = 0x474c53, GRIS = 0x8d9196;
  const TOP = 26.4, YB = 8.2, XR = 27.7, H = (TOP - YB) / 6;

  // box attached to a facade plane, projecting outward by s
  const bx = (c, a0, a1, y0, y1, p, s, m, col) => {
    if (c === 'frente') caja(a0, a1, y0, y1, p - s, p, m, col);
    else caja(p, p + s, y0, y1, a0, a1, m, col);
  };
  // irregular curtain wall
  const ritmo = [0.8, 1.5, 1.0, 0.7, 1.7, 0.8, 1.0, 1.4, 0.8, 1.3];
  const cortina = (c, a0, a1, y0, y1, n, p, cols, desfase) => {
    const h = (y1 - y0) / n, out = c === 'frente' ? -0.02 : 0.02;
    const xs = [a0];
    let k = desfase, a = a0;
    while (a1 - a > 1.9) { a += ritmo[k % ritmo.length]; xs.push(a); k++; }
    if (a1 - a > 1.2) xs.push((a + a1) / 2);
    xs.push(a1);
    for (let i = 0; i < xs.length - 1; i++) {
      for (let j = 0; j < n; j++) {
        const yy = y0 + j * h;
        const t = (i * 7 + j * 5 + desfase) % 4;
        pano(c, xs[i], xs[i + 1], yy, yy + h, p + out, 'vidrio', cols[(i * 3 + j * 2 + i * j) % cols.length]);
        if (t !== 0) {
          const f = t === 1 ? 0.36 : (t === 2 ? 0.6 : 0.48);
          bx(c, xs[i], xs[i + 1], yy + h * f - 0.018, yy + h * f + 0.018, p, 0.05, 'metal', PERFIL);
        }
      }
      if (i > 0) bx(c, xs[i] - 0.025, xs[i] + 0.025, y0, y1, p, 0.08, 'metal', PERFIL);
    }
    for (let j = 0; j <= n; j++) {
      const yy = Math.min(y1 - 0.07, y0 + j * h);
      bx(c, a0, a1, yy, yy + 0.07, p, 0.09, 'metal', PERFIL);
    }
  };
  const letrero = (a0, a1, y0, y1, texto, fondo, tinta) => {
    caja(a0, a1, y0, y1, 1.08, 1.2, 'liso', fondo);
    if (texto) aviso('frente', a0, a1, y0, y1, 1.07, texto, { fondo, tinta });
  };

  // ---------- MASSING ----------
  caja(0.1, 27.3, 0, 6.4, 1.2, 14.6, 'liso', PANEL);
  caja(14.1, 27.3, 0, 6.4, 14.6, 18.5, 'liso', PANEL);
  caja(7, 27.3, 6.4, YB, 1.0, 14.6, 'liso', OSC);
  caja(14.1, 27.3, 6.4, YB, 14.6, 18.5, 'liso', OSC);
  // projecting right tower
  caja(7, XR, YB, TOP, 0, 14.6, 'liso', 0x7c8a98);
  caja(14.1, XR, YB, TOP, 14.6, 18.5, 'liso', GRIS);
  caja(7, XR, YB - 0.15, YB, 0, 14.6, 'liso', NEGRO);
  caja(14.1, XR, YB - 0.15, YB, 14.6, 18.5, 'liso', NEGRO);
  // recessed slot, left block and its roof slab
  caja(2.4, 7, 6.4, 25.2, 2, 14.6, 'liso', 0x5d6c7c);
  caja(0.1, 2.4, 6.4, 24.3, 0.4, 14.6, 'liso', 0x7c8a98);
  caja(0.1, 2.4, 24.3, 25.2, 1.4, 14.6, 'liso', NEGRO);
  caja(0.1, 7, 25.2, TOP, 0, 14.6, 'liso', 0x53585e);
  // dark panelled band above the shops
  caja(0.1, 27.6, 4.9, 6.4, 0.7, 1.2, 'liso', PANEL);
  caja(27.3, 27.6, 4.9, 6.4, 1.2, 18.5, 'liso', PANEL);
  for (let x = 1.6; x < 27; x += 1.5) caja(x, x + 0.03, 4.9, 6.4, 0.68, 0.7, 'liso', OSC);
  caja(0.1, 27.6, 5.63, 5.66, 0.68, 0.7, 'liso', OSC);
  for (let z = 2; z < 16.5; z += 1.5) caja(27.6, 27.62, 4.9, 6.4, z, z + 0.03, 'liso', OSC);
  caja(27.6, 27.62, 5.63, 5.66, 0.7, 16.6, 'liso', OSC);
  // dark vertical fin at the rear of the right side
  caja(27.6, 28.1, 4.9, TOP, 16.6, 18.5, 'liso', 0x41464d);
  for (let y = 6.4; y < 26; y += 1.52) caja(28.1, 28.115, y, y + 0.03, 16.6, 18.5, 'liso', 0x2c3035);

  // ---------- CURTAIN WALLS ----------
  const plata = [0x9eabb8, 0xa9b4bf, 0x94a3b2, 0xa3afbb, 0x8c9cad];
  const azul = [0x7890a9, 0x839ab1, 0x6d86a0, 0x8ba0b5, 0x7389a0];
  const hondo = [0x62788f, 0x6c8298, 0x5a7087];
  cortina('frente', 7, XR, YB, TOP, 6, 0, plata, 0);
  cortina('der', 0, 16.6, YB, TOP, 6, XR, azul, 4);
  cortina('frente', 2.4, 7, 6.4, 25.2, 6, 2, hondo, 2);
  cortina('frente', 0.1, 2.4, 6.4, 24.3, 6, 0.4, plata, 7);
  cortina('der', 0.4, 2, 6.4, 24.3, 6, 2.4, [0x3c4b5b, 0x455566], 1);
  // corner profiles
  caja(XR - 0.02, XR + 0.08, YB, TOP, -0.08, 0.02, 'metal', PERFIL);
  caja(6.95, 7.03, YB, TOP, -0.08, 0.02, 'metal', PERFIL);
  // left return of the projecting tower
  for (let j = 0; j < 6; j++) {
    pano('izq', 0.05, 1.95, YB + j * H + 0.07, Math.min(25.15, YB + (j + 1) * H), 6.98, 'vidrio', hondo[j % 3]);
  }
  // open awning windows
  [[10.3, 5], [14.5, 4], [19.2, 5], [22.4, 3], [24.8, 5]].forEach(([x, j]) => {
    const y = YB + j * H + 0.5;
    cuad([x, y + 1.25, -0.06], [x + 0.75, y + 1.25, -0.06], [x + 0.75, y, -0.42], [x, y, -0.42], 'vidrio', 0x5d7083);
    cuad([x, y + 1.25, -0.06], [x, y, -0.42], [x, y, -0.06], [x, y + 1.25, -0.05], 'metal', OSC);
  });

  // ---------- SECOND FLOOR (recessed ribbon glazing) ----------
  ventana('frente', 7.1, 27.25, 6.45, 7.95, 1.0, { vidrio: 0xaeb9c2, marco: 0x5c6269, nx: 14 });
  ventana('der', 1.05, 16.5, 6.45, 7.95, 27.3, { vidrio: 0x5b6b7a, marco: 0x3a3f45, nx: 11 });

  // ---------- GROUND FLOOR, MAIN STREET ----------
  caja(0.1, 27.3, 0, 0.14, 0.75, 1.2, 'liso', 0x54575b);
  const local = (a0, a1, nx, col) =>
    ventana('frente', a0, a1, 0.15, 4.85, 1.2, { vidrio: col, marco: 0x9ba0a4, grosor: 0.05, nx, ny: 2 });
  local(0.15, 2.6, 2, 0x4b5257);
  local(2.6, 6.6, 3, 0x596066);
  local(7.6, 12.9, 4, 0x565b5c);
  local(12.9, 18.3, 5, 0x50575b);
  local(20.1, 26.4, 6, 0x5f6466);
  // black stone pillars
  [[6.6, 7.6], [18.3, 20.1], [26.4, 27.3]].forEach(([a, b]) => {
    caja(a, b, 0, 4.9, 1.0, 1.2, 'liso', NEGRO);
    for (let y = 0.8; y < 4.8; y += 0.8) caja(a, b, y, y + 0.025, 0.985, 1.0, 'liso', 0x3b3f44);
  });
  // left shops
  letrero(0.6, 1.6, 3.6, 4.4, 'REGALO', 0x20264a, 0xf2f2f2);
  letrero(1.6, 2.55, 1.3, 4.5, '', 0xd5d9d9, 0);
  const arco = [0xc23a35, 0xe08a35, 0xe3cf4a, 0x4e9d58, 0x3d6fae, 0x6d4a93];
  arco.forEach((c, i) => caja(1.45 + i * 0.18, 1.63 + i * 0.18, 0.15, 1.2, 1.08, 1.2, 'liso', c));
  caja(2.65, 5.1, 0.15, 3.4, 1.08, 1.2, 'metal', 0x9da1a3);
  for (let x = 2.85; x < 5; x += 0.25) caja(x, x + 0.03, 0.15, 3.4, 1.06, 1.08, 'metal', 0x7d8285);
  caja(5.1, 6.55, 0.15, 3.4, 1.08, 1.2, 'liso', 0xb9bdbf);
  letrero(3.9, 5.6, 3.65, 4.45, 'fazenda', 0xc4262b, 0xffffff);
  // Fazenda
  letrero(9.0, 11.5, 3.1, 4.75, 'fazenda', 0xdedfdd, 0xc4262b);
  letrero(8.4, 8.9, 2.0, 2.3, '', 0xc4262b, 0);
  caja(8.9, 10.6, 0.15, 1.2, 1.1, 1.2, 'liso', 0xc3c7c7);
  caja(11.9, 12.5, 0.15, 2.7, 1.1, 1.2, 'liso', 0x6e2226);
  // Ziti
  letrero(13.3, 15.0, 3.6, 4.5, '', 0xc93a35, 0);
  letrero(16.0, 17.8, 3.6, 4.5, '', 0xc93a35, 0);
  caja(13.3, 15.0, 3.98, 4.08, 1.06, 1.08, 'liso', 0xe6dcd8);
  caja(16.0, 17.8, 3.98, 4.08, 1.06, 1.08, 'liso', 0xe6dcd8);
  letrero(15.0, 16.0, 3.55, 4.7, 'Ziti', 0xd9692c, 0xffffff);
  letrero(12.95, 14.25, 2.5, 3.4, '', 0x3f7fb5, 0);
  letrero(15.5, 18.25, 2.5, 3.4, 'Bancolombia', 0x3f7fb5, 0xffffff);
  letrero(15.6, 16.8, 1.95, 2.45, '', 0xbfd8c4, 0);
  letrero(17.1, 18.2, 1.95, 2.45, '', 0xbfd8c4, 0);
  letrero(16.1, 17.8, 1.35, 1.75, 'Bancolombia', 0x25282b, 0xf0f0f0);
  letrero(17.5, 18.2, 0.15, 1.3, '', 0xd98a45, 0);
  letrero(13.2, 13.6, 1.1, 1.5, 'Ziti', 0xd9692c, 0xffffff);
  caja(14.3, 15.45, 0.15, 3.3, 1.12, 1.2, 'liso', 0x24272a);
  // GAES
  letrero(20.15, 26.35, 4.3, 4.85, '', 0x5e1a28, 0);
  letrero(20.15, 26.35, 3.5, 4.3, '', 0xb52a3a, 0);
  aviso('frente', 20.8, 22.8, 3.55, 4.25, 1.05, 'GAES', { fondo: 0xb52a3a, tinta: 0xffffff });
  letrero(20.45, 21.2, 0.15, 2.4, 'GAES', 0xc94a62, 0xffffff);
  letrero(23.2, 23.8, 0.15, 1.8, '', 0xdfe3e4, 0);
  letrero(24.3, 25.3, 1.3, 2.5, 'LLEVA 2', 0xb8283c, 0xffffff);
  [24.4, 25.1, 25.8].forEach(x => caja(x, x + 0.45, 0.15, 1.3, 1.1, 1.2, 'liso', 0xe4e6e6));

  // ---------- GROUND FLOOR, RIGHT SIDE ----------
  caja(27.3, 27.42, 0, 4.9, 1.2, 2.4, 'liso', 0xb3a083);
  ventana('der', 2.5, 5.6, 0.2, 4.8, 27.3, { vidrio: 0x7d8688, marco: 0x9ba0a4, nx: 2, ny: 2 });
  caja(27.3, 27.4, 0.9, 2.0, 2.7, 5.4, 'liso', 0xb52a3a);
  caja(27.3, 27.4, 0, 4.9, 5.7, 6.2, 'liso', 0xb3a083);
  caja(27.3, 27.42, 0.6, 4.7, 6.3, 12.6, 'liso', 0xb52a3a);
  aviso('der', 7.2, 11.7, 2.4, 4.1, 27.44, 'GAES', { fondo: 0xb52a3a, tinta: 0xffffff });
  caja(27.3, 27.4, 0, 4.9, 12.8, 13.3, 'liso', 0xb3a083);
  ventana('der', 13.5, 17.8, 0.2, 3.2, 27.3, { vidrio: 0x4c5458, marco: 0x6b7075, nx: 3 });

  // ---------- JASBAN SIGNS ----------
  caja(XR, XR + 0.14, 23.75, 25.55, 2, 10.8, 'liso', 0x8399b0);
  aviso('der', 2, 10.8, 23.75, 25.55, XR + 0.16, 'JASBAN', { fondo: 0x8399b0, tinta: 0x24479c });
  caja(0.15, 2.35, 23.2, 24.1, 0.26, 0.4, 'liso', 0x8c9cad);
  aviso('frente', 0.15, 2.35, 23.2, 24.1, 0.24, 'JASBAN', { fondo: 0x8c9cad, tinta: 0x24479c });

  // ---------- BACK ----------
  const atras = { vidrio: 0x6c7f91, marco: 0x9ba2a8, nx: 2 };
  for (let j = 0; j < 6; j++) {
    const y = YB + j * H;
    rejilla(14.5, 27.3, y + 0.8, y + 2.5, 5, 1, (a0, a1, y0, y1) =>
      ventana('fondo', a0, a1, y0, y1, 18.5, atras), { margenX: 0.25, margenY: 0 });
    rejilla(7.2, 13.9, y + 0.8, y + 2.5, 3, 1, (a0, a1, y0, y1) =>
      ventana('fondo', a0, a1, y0, y1, 14.6, atras), { margenX: 0.25, margenY: 0 });
    if (j < 5) ventana('fondo', 3, 6.4, y + 0.8, y + 2.5, 14.6, atras);
    caja(14.1, XR, y, y + 0.08, 18.5, 18.54, 'liso', 0x6d7277);
  }
  ventana('fondo', 15, 26.8, 5.2, 7.6, 18.5, { vidrio: 0x5b6b7a, marco: 0x6b7075, nx: 7 });
  caja(16, 17.2, 0, 2.3, 18.5, 18.55, 'metal', 0x5b6066);
  caja(20, 24, 0, 3, 18.5, 18.55, 'metal', 0x7d8286);
  // blank left party wall with panel joints
  pano('izq', 1.4, 14.6, 0, 25.2, 0.08, 'concreto', 0x9a9c9c);
  for (let y = 6.4; y < 25; y += 3) caja(0.05, 0.1, y, y + 0.06, 1.4, 14.6, 'liso', 0x7d8082);

  // ---------- ROOF ----------
  techo(0.3, 14.1, 0.3, 14.4, TOP + 0.03, 'concreto', 0x8f9090);
  techo(14.1, 27.5, 0.3, 18.3, TOP + 0.03, 'concreto', 0x8f9090);
  const rb = { alto: 0.9, color: 0xc3c9ce, vidrio: 0xb9c8d2 };
  baranda('frente', 7.1, 27.55, TOP, 0.12, rb);
  baranda('der', 0.12, 16.5, TOP, 27.55, rb);
  baranda('fondo', 14.2, 27.5, TOP, 18.38, rb);
  baranda('fondo', 0.3, 14.1, TOP, 14.48, rb);
  caja(14.5, 20, TOP, 27.9, 7.5, 13, 'concreto', 0x85888a);
  ventana('frente', 15.2, 16.2, TOP + 0.1, 27.7, 7.5, { vidrio: 0x4c5458, marco: 0x6b7075 });
  caja(9, 11, TOP, 27.5, 8, 10, 'metal', 0xa7abad);
  caja(22, 24, TOP, 27.4, 9, 11, 'metal', 0xa7abad);
  caja(26.8, 27.1, TOP, 27.85, 10.6, 10.9, 'metal', 0x70767c);
}
