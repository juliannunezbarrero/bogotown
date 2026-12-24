export const medidas = { ancho: 17.2, fondo: 16.0, alto: 33.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const N = 12, H = 2.5, T = N * H, P = T + 0.7;
  const L = 0.05, R = 17.1;
  const GRIS = 0xc9c3b6, CLARO = 0xd8d3c9, LAD = 0xc8704e, BLANCO = 0xf1f0ed;
  const JUNTA = 0xaaa497, SOMBRA = 0xb3ad9f, MARCO = 0xe6e5e1, LOSA = 0x99958c;
  const vidrios = [0x36414b, 0x4a5761, 0x9fabb0, 0x3d4852, 0x6d7a82, 0x2f3942, 0xb7bfc0];
  const vid = (i, j) => vidrios[(i * 3 + j * 5 + ((i * j) % 4)) % vidrios.length];

  // Massing: H-shaped plan, front and rear blocks joined by a core
  caja(L, R, 0, T, 0.15, 6.35, 'concreto', GRIS);
  caja(4.5, 12.7, 0, T, 6.35, 9.5, 'concreto', SOMBRA);
  caja(L, R, 0, T, 9.5, 15.3, 'concreto', GRIS);
  techo(L, R, 0.15, 6.35, T + 0.02, 'concreto', LOSA);
  techo(4.5, 12.7, 6.35, 9.5, T + 0.02, 'concreto', LOSA);
  techo(L, R, 9.5, 15.3, T + 0.02, 'concreto', LOSA);

  // Parapets
  const par = (x0, x1, z0, z1, c) => caja(x0, x1, T, P, z0, z1, 'concreto', c);
  par(L, R, 0.15, 0.33, CLARO);
  par(L, R, 15.12, 15.3, CLARO);
  par(L, L + 0.18, 0.33, 6.35, GRIS);
  par(R - 0.18, R, 0.33, 6.35, GRIS);
  par(L, L + 0.18, 9.5, 15.12, GRIS);
  par(R - 0.18, R, 9.5, 15.12, GRIS);
  par(L + 0.18, 4.68, 6.17, 6.35, GRIS);
  par(12.52, R - 0.18, 6.17, 6.35, GRIS);
  par(L + 0.18, 4.68, 9.5, 9.68, GRIS);
  par(12.52, R - 0.18, 9.5, 9.68, GRIS);
  par(4.5, 4.68, 6.35, 9.5, GRIS);
  par(12.52, 12.7, 6.35, 9.5, GRIS);

  // Main and rear facades share the same rhythm
  const fachada = (cara, z0, z1, p, blanca, s) => {
    // s: outward direction; p: brick plane; blanca: plane of the light strip
    caja(L, 1.55, 0, P, z0, z1, 'concreto', GRIS);
    caja(1.55, 5.3, 0, P, z0, z1, 'ladrillo', LAD);
    caja(11.7, R, 0, P, z0, z1, 'ladrillo', LAD);
    const zb = d => [Math.min(p, p + s * d), Math.max(p, p + s * d)];
    for (let j = 0; j < N; j++) {
      const y = j * H;
      const a = y + 0.95, b = y + 2.2;
      // Projecting white corner bay
      const e = zb(0.42), w = zb(0.3);
      caja(0.1, 1.55, y, y + 0.95, e[0], e[1], 'liso', BLANCO);
      caja(0.14, 1.5, y + 0.95, y + H, w[0], w[1], 'liso', BLANCO);
      ventana(cara, 0.2, 1.45, y + 1.0, y + 2.4, p + s * 0.3,
        {vidrio: vid(0, j), marco: BLANCO, grosor: 0.05, nx: 2});
      pano('izq', w[0] + 0.04, w[1] - 0.02, y + 1.0, y + 2.4, 0.12, 'vidrio', vid(1, j));

      // Single window in the first brick strip
      ventana(cara, 3.75, 4.95, a, b, p, {vidrio: vid(2, j), marco: MARCO, nx: 2, grosor: 0.06});
      // Two wide windows in the light strip
      ventana(cara, 6.0, 8.1, y + 0.75, b, blanca, {vidrio: vid(3, j), marco: MARCO, nx: 3, grosor: 0.06});
      ventana(cara, 9.0, 11.0, y + 0.75, b, blanca, {vidrio: vid(4, j), marco: MARCO, nx: 3, grosor: 0.06});
      // Two windows in the second brick strip
      ventana(cara, 12.35, 13.5, a, b, p, {vidrio: vid(5, j), marco: MARCO, nx: 2, grosor: 0.06});
      ventana(cara, 15.1, 16.25, a, b, p, {vidrio: vid(6, j), marco: MARCO, nx: 2, grosor: 0.06});

      // Slab joints
      if (j > 0) {
        pano(cara, 5.3, 11.7, y - 0.03, y + 0.03, blanca + s * 0.015, 'liso', JUNTA);
        pano(cara, 1.55, 5.3, y - 0.02, y + 0.02, p + s * 0.015, 'liso', 0xb06345);
        pano(cara, 11.7, R, y - 0.02, y + 0.02, p + s * 0.015, 'liso', 0xb06345);
      }
    }
    const c = zb(0.42);
    caja(0.1, 1.55, T, T + 0.25, c[0], c[1], 'liso', BLANCO);
    // Light strip wall, just in front of the core volume
    pano(cara, 5.3, 11.7, 0, P, blanca + s * 0.006, 'concreto', CLARO);
  };
  fachada('frente', 0, 0.15, 0, 0.15, -1);
  fachada('fondo', 15.3, 15.45, 15.45, 15.3, 1);

  // Blank side walls with joints at each storey
  for (let j = 1; j <= N; j++) {
    const y = j * H;
    for (const [z0, z1] of [[0.02, 6.33], [9.52, 15.43]]) {
      pano('izq', z0, z1, y - 0.025, y + 0.025, L - 0.02, 'liso', JUNTA);
      pano('der', z0, z1, y - 0.025, y + 0.025, R + 0.02, 'liso', JUNTA);
    }
  }

  // Side recesses: small service windows on the return walls
  for (let j = 0; j < N; j++) {
    const y = j * H + 1.35, y2 = y + 0.65;
    const o = {vidrio: 0x353c42, marco: 0xdedbd4, grosor: 0.05, saliente: 0.04};
    for (const x of [0.8, 2.7, 13.75, 15.65]) {
      ventana('frente', x, x + 0.65, y, y2, 9.5, o);
      ventana('fondo', x, x + 0.65, y, y2, 6.35, o);
    }
    if (j > 0) {
      pano('izq', 7.4, 8.5, y - 0.3, y2, 4.48, 'vidrio', 0x46525b);
      pano('der', 7.4, 8.5, y - 0.3, y2, 12.72, 'vidrio', 0x46525b);
    }
  }
  // Entrances inside the recesses
  for (const [cara, p, q] of [['izq', 4.5, 4.3], ['der', 12.7, 12.9]]) {
    ventana(cara, 7.1, 8.8, 0.05, 2.2, p, {vidrio: 0x3b464e, marco: 0x55585a, nx: 2});
    caja(Math.min(p, q) - (cara === 'izq' ? 0.6 : 0), Math.max(p, q) + (cara === 'der' ? 0.6 : 0),
      2.3, 2.45, 6.8, 9.1, 'concreto', CLARO);
  }

  // Rooftop: brick stair and lift housing, concrete tank, antennas
  caja(4.9, 8.6, T, 32.1, 5.4, 9.6, 'ladrillo', 0xbd6c4d);
  caja(4.8, 8.7, 32.1, 32.25, 5.3, 9.7, 'concreto', GRIS);
  caja(9.4, 12.2, T, 31.8, 6.2, 9.4, 'concreto', 0xb8b2a6);
  caja(9.3, 12.3, 31.8, 31.92, 6.1, 9.5, 'concreto', CLARO);
  pano('frente', 6.2, 7.1, T + 0.05, T + 1.95, 5.38, 'metal', 0x6b6e70);
  for (const x of [5.3, 6.2]) {
    caja(x, x + 0.06, 32.25, 33.55, 5.7, 5.76, 'metal', 0x4c4f52);
  }
  caja(5.3, 6.26, 33.0, 33.05, 5.7, 5.76, 'metal', 0x4c4f52);
}
