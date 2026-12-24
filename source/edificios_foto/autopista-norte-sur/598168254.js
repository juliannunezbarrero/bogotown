export const medidas = { ancho: 10.5, fondo: 20.3, alto: 14.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xbab5aa, BLANCO = 0xe4e3de, MARCO = 0xd3d5d2, VID = 0x8b999c;
  const OSC = 0x171a1e, GRIS = 0x9b9a95, AZUL = 0x29316f;
  const X0 = 0.12, X1 = 10.38, R = 0.7;

  // ---------- Massing (white rendered core) ----------
  caja(X0, X1, 0, 3.5, R + 0.2, 11.9, 'liso', BLANCO);
  caja(X0, X1, 3.5, 5.4, R + 0.2, 11.9, 'liso', BLANCO);
  caja(X0, X1, 5.4, 12.6, 0.25, 11.9, 'liso', BLANCO);
  caja(5.62, X1, 0, 12.6, 11.9, 14.62, 'liso', BLANCO);
  caja(X0, X1, 0, 12.6, 14.62, 20.2, 'liso', BLANCO);

  // ---------- Stone-clad front ----------
  caja(X0, X1, 0, 3.5, R, R + 0.2, 'concreto', PIEDRA);
  caja(X0, 3.7, 3.5, 5.4, R, R + 0.2, 'concreto', PIEDRA);
  caja(3.7, X1, 3.5, 5.4, 0, R + 0.2, 'concreto', PIEDRA);
  caja(X0, X1, 5.4, 12.6, 0, 0.25, 'concreto', PIEDRA);
  // soffits of the overhangs
  cuad([X0, 5.39, 0], [3.7, 5.39, 0], [3.7, 5.39, R + 0.2], [X0, 5.39, R + 0.2], 'liso', 0xc9c6bf);
  cuad([3.7, 3.49, 0], [X1, 3.49, 0], [X1, 3.49, R], [3.7, 3.49, R], 'liso', 0xc9c6bf);

  // ---------- Front openings: [a0, a1, y0, y1, plane] ----------
  const v4 = [[0.2, 3.1, 10.75, 12.3, 0], [3.45, 6.3, 10.75, 12.3, 0], [7.35, 10.1, 10.75, 12.3, 0]];
  const v3 = [[0.4, 3.4, 7.1, 8.95, 0], [3.7, 6.7, 7.7, 8.95, 0], [7.85, 10.15, 7.7, 8.95, 0]];
  const v2 = [[4.15, 5.8, 4.65, 6.1, 0], [6.2, 7.8, 4.65, 6.1, 0], [8.1, 10.2, 4.65, 6.1, 0]];
  const v2i = [0.4, 3.45, 3.85, 5.3, R];
  const pb = [[4.2, 6.0, 1.05, 3.1, R], [8.3, 10.0, 1.05, 3.1, R]];
  const puerta = [6.35, 7.95, 0, 3.1, R];
  const garaje = [1.0, 3.6, 0, 2.75, R];
  const huecos = [...v4, ...v3, ...v2, v2i, ...pb, puerta, garaje];

  // window with a transom and mullions at chosen fractions
  function ven(w, cortes, travesano, vidrio){
    const [a0, a1, y0, y1, p] = w;
    ventana('frente', a0, a1, y0, y1, p, {vidrio, marco: MARCO, grosor: 0.06, saliente: 0.06});
    for (const f of cortes){
      const x = a0 + (a1 - a0) * f;
      caja(x - 0.025, x + 0.025, y0 + 0.04, y1 - 0.04, p - 0.055, p, 'metal', MARCO);
    }
    if (travesano){
      const y = y0 + (y1 - y0) * travesano;
      caja(a0 + 0.04, a1 - 0.04, y - 0.025, y + 0.025, p - 0.055, p, 'metal', MARCO);
    }
    caja(a0 - 0.04, a1 + 0.04, y0 - 0.05, y0, p - 0.09, p, 'liso', 0xcfccc4);
  }
  // open top-hung sash
  function batiente(a0, a1, yTop, alto, p){
    const yb = yTop - alto, za = p - 0.05, zb = p - 0.28;
    cuad([a0, yTop, za], [a1, yTop, za], [a1, yb, zb], [a0, yb, zb], 'vidrio', 0xb4c0c1);
    cuad([a0, yb + 0.05, zb + 0.02], [a1, yb + 0.05, zb + 0.02], [a1, yb, zb - 0.005], [a0, yb, zb - 0.005], 'metal', 0xe6e7e4);
    for (const x of [a0, a1 - 0.05]){
      cuad([x, yTop, za - 0.01], [x + 0.05, yTop, za - 0.01], [x + 0.05, yb, zb - 0.01], [x, yb, zb - 0.01], 'metal', 0xe6e7e4);
    }
  }

  // 4th floor
  ven(v4[0], [0.5], 0.76, VID);
  ven(v4[1], [0.5], 0.76, VID);
  ven(v4[2], [0.47], 0.76, VID);
  batiente(8.68, 10.05, 12.0, 0.34, 0);
  // 3rd floor: the left window is taller, with dark panes
  ven(v3[0], [0.5], 0.62, 0x596466);
  pano('frente', 1.94, 3.33, 7.17, 8.21, -0.045, 'vidrio', OSC);
  pano('frente', 1.94, 3.33, 8.28, 8.88, -0.045, 'vidrio', OSC);
  pano('frente', 0.47, 1.86, 7.17, 8.21, -0.045, 'vidrio', 0x2b3135);
  ven(v3[1], [0.62], 0.74, VID);
  ven(v3[2], [0.5], 0.74, VID);
  batiente(9.02, 10.1, 8.75, 0.28, 0);
  // 2nd floor
  ven(v2[0], [], 0.74, VID);
  ven(v2[1], [], 0.74, VID);
  batiente(6.26, 7.74, 5.98, 0.3, 0);
  ven(v2[2], [0.5], 0.76, VID);
  ven(v2i, [0.25, 0.5], 0.76, 0x7f8c8e);

  // ---------- Ground floor ----------
  ven(pb[0], [0.5], 0, 0x647476);
  ven(pb[1], [0.5], 0, 0x647476);
  // entrance
  ventana('frente', puerta[0], puerta[1], 0.02, puerta[3], R, {vidrio: 0x1d2327, marco: 0x2b2d30, grosor: 0.08, saliente: 0.07, nx: 2, ny: 1});
  caja(6.4, 7.9, 2.32, 2.4, R - 0.07, R, 'metal', 0x2b2d30);
  caja(7.02, 7.06, 0.95, 1.45, R - 0.12, R, 'metal', 0xb9bcbc);
  caja(7.24, 7.28, 0.95, 1.45, R - 0.12, R, 'metal', 0xb9bcbc);
  caja(6.25, 8.05, 0, 0.07, R - 0.35, R, 'concreto', GRIS);
  // garage door
  caja(garaje[0], garaje[1], 0, garaje[3], R - 0.04, R, 'metal', 0x292b2e);
  for (let i = 1; i < 14; i++){
    const y = i * 0.196;
    caja(garaje[0] + 0.05, garaje[1] - 0.05, y - 0.012, y + 0.012, R - 0.06, R - 0.03, 'metal', 0x3b3e42);
  }
  caja(garaje[0] - 0.07, garaje[0], 0, 2.82, R - 0.07, R, 'metal', 0x1c1d1f);
  caja(garaje[1], garaje[1] + 0.07, 0, 2.82, R - 0.07, R, 'metal', 0x1c1d1f);
  caja(garaje[0], garaje[1], 2.75, 2.82, R - 0.07, R, 'metal', 0x1c1d1f);
  // small signs
  caja(3.78, 4.09, 1.95, 2.4, R - 0.03, R, 'liso', 0xc5352c);
  pano('frente', 3.905, 3.965, 2.1, 2.34, R - 0.036, 'liso', 0xffffff);
  pano('frente', 3.815, 4.055, 2.19, 2.25, R - 0.037, 'liso', 0xffffff);
  caja(6.95, 7.35, 3.18, 3.36, R - 0.03, R, 'liso', 0x24332c);
  pano('frente', 8.52, 9.02, 1.65, 2.1, R - 0.075, 'liso', 0xd8cfa6);

  // ---------- Stone mosaic: thin vertical strips in varied greys ----------
  const tonos = [0xa8a298, 0xc9c5bb, 0xb0a99d, 0xd0ccc3, 0x9f9a91];
  function mosaico(a0, a1, y0, y1, p){
    const px = 0.42, py = 0.4;
    const nx = Math.floor((a1 - a0) / px), ny = Math.floor((y1 - y0) / py);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++){
      const h = (i * 37 + j * 71 + i * j * 13) % 97;
      const x = a0 + 0.03 + i * px + (h % 7) * 0.04;
      const y = y0 + 0.03 + j * py + (h % 3) * 0.02;
      const xb = x + 0.085, yb = y + 0.3;
      let libre = true;
      for (const w of huecos){
        if (w[4] === p && xb > w[0] - 0.1 && x < w[1] + 0.1 && yb > w[2] - 0.1 && y < w[3] + 0.1) libre = false;
      }
      if (libre) pano('frente', x, xb, y, yb, p - 0.008, 'concreto', tonos[h % 5]);
    }
  }
  mosaico(X0, X1, 5.42, 12.45, 0);
  mosaico(3.72, X1, 3.52, 5.42, 0);
  mosaico(X0, 3.68, 3.1, 5.38, R);
  mosaico(X0, X1, 0.05, 3.45, R);

  // ---------- Parapets and sign fascia ----------
  caja(X0, X1, 12.6, 13.7, 0, 0.25, 'liso', BLANCO);
  caja(0.25, 10.34, 12.48, 13.75, -0.16, 0.02, 'liso', 0xf0f1f2);
  aviso('frente', 1.8, 9.75, 12.62, 13.62, -0.17, 'Clínica Oncolife', {fondo: 0xf0f1f2, tinta: AZUL});
  // round logo
  const cx = 1.3, cy = 13.12, zl = -0.172, N = 16;
  for (let i = 0; i < N; i++){
    const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
    const q = (r, t) => [cx + r * Math.cos(t), cy + r * Math.sin(t), zl];
    cuad(q(0.31, a), q(0.38, a), q(0.38, b), q(0.31, b), 'liso', i > 3 && i < 13 ? 0x7fa3a8 : AZUL);
  }
  pano('frente', cx - 0.05, cx + 0.05, cy + 0.13, cy + 0.23, zl, 'liso', AZUL);
  pano('frente', cx - 0.2, cx + 0.2, cy + 0.03, cy + 0.09, zl, 'liso', AZUL);
  pano('frente', cx - 0.09, cx - 0.03, cy - 0.22, cy + 0.03, zl, 'liso', AZUL);
  pano('frente', cx + 0.03, cx + 0.09, cy - 0.22, cy + 0.03, zl, 'liso', AZUL);

  // side, patio and rear parapets
  caja(X0, X0 + 0.18, 12.6, 13.5, 0.25, 11.9, 'liso', BLANCO);
  caja(X1 - 0.18, X1, 12.6, 13.5, 0.25, 20.2, 'liso', BLANCO);
  caja(X0, 5.8, 12.6, 13.2, 11.72, 11.9, 'liso', BLANCO);
  caja(5.62, 5.8, 12.6, 13.2, 11.9, 14.62, 'liso', BLANCO);
  caja(X0, 5.8, 12.6, 13.2, 14.62, 14.8, 'liso', BLANCO);
  caja(X0, X0 + 0.18, 12.6, 13.2, 14.8, 20.2, 'liso', BLANCO);
  caja(X0 + 0.18, X1 - 0.18, 12.6, 13.2, 20.02, 20.2, 'liso', BLANCO);

  // ---------- Roof ----------
  techo(X0 + 0.18, X1 - 0.18, 0.25, 11.72, 12.62, 'concreto', 0x8f8d88);
  techo(5.8, X1 - 0.18, 11.72, 14.8, 12.62, 'concreto', 0x8f8d88);
  techo(X0 + 0.18, X1 - 0.18, 14.8, 20.02, 12.62, 'concreto', 0x8f8d88);
  caja(6.6, 9.4, 12.6, 14.4, 15.2, 18.4, 'liso', 0xd9d8d3);
  caja(6.5, 9.5, 14.4, 14.5, 15.1, 18.5, 'concreto', GRIS);
  caja(7.4, 8.3, 12.62, 14.1, 15.15, 15.2, 'metal', 0x5b6064);
  caja(2.0, 3.4, 12.6, 13.3, 8.0, 9.0, 'metal', 0xb4b8b9);
  caja(4.2, 5.4, 12.6, 13.2, 8.0, 9.0, 'metal', 0xb4b8b9);

  // ---------- Party walls: floor-slab lines ----------
  for (const y of [3.4, 6.4, 9.5]){
    pano('izq', 0.95, 11.9, y, y + 0.12, X0 - 0.008, 'concreto', 0xc4c2bb);
    pano('izq', 14.62, 20.2, y, y + 0.12, X0 - 0.008, 'concreto', 0xc4c2bb);
    pano('der', 0.95, 20.2, y, y + 0.12, X1 + 0.008, 'concreto', 0xc4c2bb);
  }

  // ---------- Light well and rear ----------
  const pisos = [[1.1, 2.7], [4.4, 5.9], [7.5, 8.9], [10.6, 12.0]];
  for (const [y0, y1] of pisos){
    ventana('fondo', 0.9, 2.5, y0, y1, 11.9, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 3.3, 4.9, y0, y1, 11.9, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('frente', 0.9, 2.5, y0, y1, 14.62, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('frente', 3.3, 4.9, y0, y1, 14.62, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('izq', 12.5, 14.0, y0, y1, 5.62, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    for (const a of [0.8, 4.1, 7.4]){
      ventana('fondo', a, a + 2.3, y0, y1, 20.2, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
    }
  }
}
