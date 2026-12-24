export const medidas = { ancho: 9.0, fondo: 15.6, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OCRE = 0xdca455, OCRE_B = 0xd09a45, BLANCO = 0xeceae6, SOMBRA = 0xd2d0cc;
  const GRIS = 0x8b8b88, CUBIERTA = 0x9a9892, MURO = 0xd8d2c6;
  const VID = 0x6c7276, VOSC = 0x3a4046;
  const W = 8.8, H1 = 2.5, H2 = 5.25, HT = 5.6, ZB = 0.5;

  // ---------- Volumes ----------
  // front block: recessed ground floor, projecting upper floor
  caja(0, W, 0, H1, ZB, 4.8, 'concreto', OCRE_B);
  caja(0, W, H1, H2, 0, 4.8, 'concreto', OCRE);
  // middle wing beside the patio
  caja(4.0, W, 0, H2, 4.8, 8.4, 'concreto', MURO);
  // rear block
  caja(0, W, 0, H2, 8.4, 14.5, 'concreto', MURO);
  // single-storey rear extension
  caja(4.7, W, 0, 2.6, 14.5, 15.45, 'concreto', MURO);
  caja(4.7, W, 2.6, 2.72, 14.5, 15.5, 'concreto', CUBIERTA);
  // patio wall on the left boundary
  caja(0, 0.15, 0, 2.5, 4.8, 8.4, 'concreto', MURO);

  // ---------- Roof ----------
  caja(0, W, H2, HT - 0.05, -0.45, 4.8, 'liso', BLANCO);
  caja(0, W, HT - 0.05, HT, -0.5, 4.8, 'liso', 0xc9cac8);
  caja(4.0, W, H2, HT, 4.8, 8.4, 'concreto', MURO);
  caja(0, W, H2, HT, 8.4, 14.5, 'concreto', MURO);
  techo(0.1, 8.7, -0.35, 4.75, HT + 0.01, 'concreto', CUBIERTA);
  techo(4.1, 8.7, 4.75, 8.45, HT + 0.01, 'concreto', CUBIERTA);
  techo(0.1, 8.7, 8.45, 14.4, HT + 0.01, 'concreto', CUBIERTA);
  // low kerbs around the rear roof
  caja(0, W, HT, HT + 0.15, 14.35, 14.5, 'concreto', GRIS);
  caja(0, 0.12, HT, HT + 0.15, 8.4, 14.35, 'concreto', GRIS);
  caja(W - 0.12, W, HT, HT + 0.15, 4.8, 14.35, 'concreto', GRIS);

  // rooftop tank housing with pipes
  caja(5.1, 5.95, HT, 6.65, 1.2, 2.6, 'concreto', 0x7f8182);
  caja(5.95, 6.75, HT, 6.5, 1.3, 2.6, 'concreto', 0x8d8f8f);
  caja(5.9, 6.8, 6.5, 6.56, 1.2, 2.65, 'concreto', 0x737575);
  caja(5.62, 5.67, 6.65, 6.85, 1.4, 1.45, 'metal', 0x555759);
  caja(5.8, 5.85, 6.65, 6.85, 1.4, 1.45, 'metal', 0x555759);
  caja(5.55, 5.67, 6.8, 6.85, 1.4, 1.45, 'metal', 0x555759);
  caja(5.73, 5.85, 6.8, 6.85, 1.4, 1.45, 'metal', 0x555759);

  // satellite dish
  caja(7.37, 7.43, HT, 6.55, 0.6, 0.66, 'metal', 0x6a6c6e);
  const c = [7.4, 6.5, 0.6], r = 0.38;
  const borde = (k) => {
    const a = k * Math.PI / 6;
    const u = Math.cos(a) * r, v = Math.sin(a) * r;
    return [c[0] + u * 0.9 + v * 0.15, c[1] + v * 0.8 + u * 0.3, c[2] - 0.1 + v * 0.5];
  };
  for (let k = 0; k < 12; k += 2) {
    cuad(c, borde(k), borde(k + 1), borde(k + 2), 'metal', 0xb9bab8);
  }
  cuad([7.4, 6.5, 0.6], [7.4, 6.45, 0.6], [6.95, 6.6, 0.15], [6.95, 6.65, 0.15], 'metal', 0x55585a);
  caja(6.91, 6.99, 6.58, 6.7, 0.1, 0.2, 'metal', 0x4a4c4e);

  // ---------- Upper floor, main facade ----------
  // white drip edge under the overhang
  caja(0, W, H1 - 0.04, H1 + 0.05, -0.05, ZB, 'liso', BLANCO);

  const ventanal = (a, b, y0, y1, cortes) => {
    caja(a - 0.09, a, y0 - 0.08, y1, -0.13, 0, 'liso', BLANCO);
    caja(b, b + 0.09, y0 - 0.08, y1, -0.13, 0, 'liso', BLANCO);
    caja(a - 0.12, b + 0.12, y0 - 0.1, y0, -0.17, 0, 'liso', BLANCO);
    caja(a, b, y1 - 0.07, y1, -0.13, 0, 'liso', SOMBRA);
    const xs = [a].concat(cortes, [b]);
    for (let i = 0; i < xs.length - 1; i++) {
      ventana('frente', xs[i], xs[i + 1], y0, y1 - 0.07, 0,
        {vidrio: i === xs.length - 2 ? VOSC : VID, marco: BLANCO, grosor: 0.055, saliente: 0.07});
    }
  };
  ventanal(1.2, 3.85, 3.92, H2, [1.56, 3.45]);
  ventanal(5.45, 8.35, 3.92, H2, [5.82, 7.85]);

  // small street plate
  aviso('frente', 6.95, 7.2, 2.6, 2.7, -0.02, '42-56', {fondo: 0x4f8f9c, tinta: 0xffffff});

  // ---------- Ground floor, main facade ----------
  // long high window
  caja(1.08, 3.95, 1.68, 1.77, ZB - 0.12, ZB, 'liso', BLANCO);
  caja(1.08, 1.15, 1.77, H1 - 0.04, ZB - 0.1, ZB, 'liso', BLANCO);
  caja(3.88, 3.95, 1.77, H1 - 0.04, ZB - 0.1, ZB, 'liso', BLANCO);
  const vb = [1.15, 1.55, 2.72, 3.88];
  for (let i = 0; i < 3; i++) {
    ventana('frente', vb[i], vb[i + 1], 1.77, H1 - 0.05, ZB,
      {vidrio: VOSC, marco: BLANCO, grosor: 0.05, saliente: 0.06});
  }
  // window bars
  for (let i = 0; i < 9; i++) {
    const x = 1.7 + i * 0.115;
    caja(x, x + 0.015, 1.81, H1 - 0.09, ZB - 0.04, ZB, 'metal', 0xb8b8b4);
  }

  // house number
  aviso('frente', 3.66, 4.13, 1.42, 1.62, ZB - 0.015, '42-56', {fondo: OCRE_B, tinta: 0x4a3420});
  caja(4.0, 4.08, 1.2, 1.32, ZB - 0.04, ZB, 'liso', 0xd8d6d0);

  // entrance and garage metalwork
  const G0 = 4.2, G1 = 8.4, ZP = ZB - 0.05;
  caja(G0, G1, 0, H1 - 0.04, ZP, ZB, 'metal', BLANCO);
  // frame posts and rails
  const postes = [G0, 5.2, G1 - 0.08];
  for (let i = 0; i < postes.length; i++) {
    caja(postes[i], postes[i] + 0.08, 0, H1 - 0.04, ZP - 0.06, ZP, 'metal', BLANCO);
  }
  caja(G0, G1, 2.13, 2.2, ZP - 0.06, ZP, 'metal', BLANCO);
  // transom panes
  const tr = [[4.28, 5.2], [5.28, 6.82], [6.86, 8.32]];
  for (let i = 0; i < tr.length; i++) {
    ventana('frente', tr[i][0], tr[i][1], 2.2, H1 - 0.05, ZP,
      {vidrio: VOSC, marco: BLANCO, grosor: 0.03, saliente: 0.04});
  }
  // staggered vertical glass strips
  const tira = (x, w, y0, y1) => {
    pano('frente', x, x + w, y0, y1, ZP - 0.012, 'vidrio', 0x4b5359);
    caja(x - 0.022, x, y0, y1, ZP - 0.03, ZP, 'metal', SOMBRA);
    caja(x + w, x + w + 0.022, y0, y1, ZP - 0.03, ZP, 'metal', SOMBRA);
  };
  // pedestrian door
  tira(4.38, 0.16, 0.25, 2.02);
  tira(4.65, 0.16, 0.25, 1.12);
  tira(4.65, 0.16, 1.28, 2.02);
  tira(4.92, 0.16, 0.25, 0.82);
  tira(4.92, 0.16, 1.45, 2.02);
  caja(5.12, 5.16, 0.95, 1.15, ZP - 0.07, ZP, 'metal', 0x8a8a86);
  // garage leaves
  const hojas = [[5.28, 6.05], [6.05, 6.82], [6.86, 7.59], [7.59, 8.32]];
  const corte = [0.95, 1.2, 1.45];
  for (let h = 0; h < hojas.length; h++) {
    const a = hojas[h][0], b = hojas[h][1], paso = (b - a) / 3;
    for (let i = 0; i < 3; i++) {
      const x = a + paso * i + (paso - 0.14) / 2;
      const y = corte[h % 2 === 0 ? i : 2 - i];
      tira(x, 0.14, 0.28, y - 0.07);
      tira(x, 0.14, y + 0.07, 2.02);
    }
    if (h > 0) caja(a - 0.012, a + 0.012, 0.04, 2.13, ZP - 0.02, ZP, 'metal', 0xa9a9a5);
  }
  caja(6.0, 6.03, 0.95, 1.1, ZP - 0.06, ZP, 'metal', 0x77777a);
  // tiled threshold
  caja(G0, G1, 0, 0.06, 0.2, ZP, 'concreto', 0x9c5f50);

  // downpipe on the left edge
  caja(0.02, 0.08, 0, H1, ZB - 0.06, ZB, 'metal', 0xc79a58);
  caja(0.02, 0.08, H1, H2, -0.06, 0, 'metal', 0xc79a58);

  // ---------- Patio ----------
  const op = {vidrio: VID, marco: BLANCO, nx: 2};
  ventana('fondo', 0.9, 3.1, 0.9, 2.1, 4.8, op);
  ventana('fondo', 0.9, 3.1, 3.5, 4.8, 4.8, op);
  ventana('izq', 5.6, 7.6, 0.2, 2.2, 4.0, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('izq', 5.6, 7.6, 3.5, 4.8, 4.0, op);
  ventana('frente', 0.9, 3.1, 0.9, 2.1, 8.4, op);
  ventana('frente', 0.9, 3.1, 3.5, 4.8, 8.4, op);

  // ---------- Back ----------
  ventana('fondo', 0.8, 3.2, 3.5, 4.8, 14.5, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('fondo', 5.5, 7.9, 3.5, 4.8, 14.5, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('fondo', 0.8, 2.4, 0.9, 2.1, 14.5, op);
  caja(3.1, 4.0, 0, 2.1, 14.5, 14.55, 'metal', BLANCO);
  ventana('fondo', 5.8, 7.6, 1.0, 2.0, 15.45, op);
}
