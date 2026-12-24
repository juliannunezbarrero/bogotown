export const medidas = { ancho: 9.2, fondo: 16.6, alto: 8.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xd4481f, NAR2 = 0xc23f1c, NARL = 0xe0633a, MURAL = 0xd9481f;
  const BEI = 0xa8946f, MARCO = 0x2f2825, VID = 0xb8c2c2, AMA = 0xe9c62c;
  const TAN = 0xb48e60, MOR = 0x6b5a68, CLA = 0xb9b09a, GRIS = 0x8b8780;

  // ---------- Main volumes ----------
  caja(0, 8.0, 0, 2.9, 0.2, 13.6, 'liso', MURAL);
  caja(0, 8.9, 2.85, 8.1, 0, 13.6, 'liso', NAR);
  caja(0, 8.05, 0, 6.3, 13.6, 16.55, 'liso', NAR2);

  // Underside of the overhang
  cuad([0, 2.87, -0.34], [9.17, 2.87, -0.34], [9.17, 2.87, 0.6], [0, 2.87, 0.6], 'liso', NAR2);
  cuad([7.95, 2.87, 0.6], [8.9, 2.87, 0.6], [8.9, 2.87, 13.6], [7.95, 2.87, 13.6], 'liso', NAR2);

  // ---------- Parapets and roof ----------
  caja(0, 8.9, 8.05, 8.5, 0, 0.2, 'liso', NAR);
  caja(0, 8.9, 8.05, 8.5, 13.4, 13.6, 'liso', NAR);
  caja(0, 0.2, 8.05, 8.5, 0.2, 13.4, 'liso', NAR);
  caja(8.7, 8.9, 8.05, 8.5, 0.2, 13.4, 'liso', NAR);
  caja(0, 8.9, 8.5, 8.55, -0.03, 0.22, 'metal', 0x9c3a20);
  caja(0, 8.9, 8.5, 8.55, 13.38, 13.6, 'metal', 0x9c3a20);
  caja(0, 0.22, 8.5, 8.55, 0.22, 13.38, 'metal', 0x9c3a20);
  caja(8.68, 8.9, 8.5, 8.55, 0.22, 13.38, 'metal', 0x9c3a20);
  techo(0.2, 8.7, 0.2, 13.4, 8.12, 'concreto', GRIS);
  for (let i = 0; i < 3; i++) {
    const z = 2.6 + i * 3.6;
    caja(2.8, 5.8, 8.1, 8.3, z, z + 1.3, 'metal', 0x9a9c9a);
    techo(2.9, 5.7, z + 0.1, z + 1.2, 8.32, 'vidrio', 0x9fb0b4);
  }
  // Lower rear roof
  techo(0.15, 7.9, 13.6, 16.4, 6.32, 'concreto', GRIS);
  caja(0, 8.05, 6.3, 6.6, 16.4, 16.55, 'liso', NAR2);
  caja(0, 0.15, 6.3, 6.6, 13.6, 16.4, 'liso', NAR2);
  caja(7.9, 8.05, 6.3, 6.6, 13.6, 16.4, 'liso', NAR2);

  // ---------- Upper facade: diagonal relief at the left ----------
  const zr = -0.02;
  cuad([0, 6.38, zr], [1.72, 6.38, zr], [0.92, 8.45, zr], [0, 8.45, zr], 'liso', 0xcb431e);
  cuad([1.72, 6.38, -0.03], [1.84, 6.38, -0.03], [1.04, 8.45, -0.03], [0.92, 8.45, -0.03], 'liso', NARL);
  cuad([0, 6.38, -0.03], [1.72, 6.38, -0.03], [1.69, 6.46, -0.03], [0, 6.46, -0.03], 'liso', NARL);

  // ---------- Ribbon window ----------
  pano('frente', 0, 8.78, 4.62, 6.34, -0.01, 'metal', MARCO);
  const vanos = [
    [0.0, 0.66, 1], [0.66, 1.62, 2], [1.62, 2.7, 1], [2.7, 3.77, 2], [3.77, 4.9, 2],
    [4.9, 6.05, 1], [6.05, 7.17, 1], [7.17, 7.65, 1], [7.65, 8.53, 2], [8.53, 8.77, 1]
  ];
  vanos.forEach((v, i) => {
    const g = i === 9 ? 0.035 : 0.05;
    ventana('frente', v[0], v[1], 5.1, 6.32, -0.02, {vidrio: VID, marco: MARCO, grosor: g, saliente: 0.06, nx: v[2], ny: 1});
    ventana('frente', v[0], v[1], 4.64, 5.1, -0.02, {vidrio: 0xa9b1ae, marco: MARCO, grosor: g, saliente: 0.06, nx: i === 3 ? 2 : 1, ny: 1});
  });
  caja(0, 8.8, 6.32, 6.38, -0.1, 0, 'metal', MARCO);

  // ---------- Projecting ribbed cladding ----------
  caja(0, 9.18, 2.85, 4.65, -0.35, 0.6, 'metal', BEI);
  const cols = [0, 0.7, 2.37, 4.15, 5.97, 7.83, 9.1];
  const tonos = [TAN, MOR, CLA];
  const osc = [0x967449, 0x54465a, 0x989079];
  const yb = 2.95, yt = 4.57, hf = (yt - yb) / 6;
  for (let i = 0; i < 6; i++) {
    for (let j = 0; j < 6; j++) {
      const k = (i + 1 + j) % 3;
      const y1 = yt - j * hf, y0 = y1 - hf;
      pano('frente', cols[i], cols[i + 1], y0, y1, -0.36, 'metal', osc[k]);
      for (let r = 0; r < 5; r++) {
        const s = hf / 5;
        caja(cols[i], cols[i + 1], y0 + r * s + 0.012, y0 + (r + 1) * s, -0.39, -0.355, 'metal', tonos[k]);
      }
    }
  }
  caja(0, 9.18, 4.57, 4.67, -0.43, -0.34, 'metal', BEI);
  caja(0, 9.18, 2.85, 2.95, -0.43, -0.34, 'metal', BEI);
  caja(9.1, 9.18, 2.95, 4.57, -0.43, -0.34, 'metal', BEI);
  // Small floodlights on the cladding
  caja(6.63, 6.81, 3.34, 3.52, -0.52, -0.38, 'metal', 0x8f9190);
  caja(2.65, 2.9, 4.66, 4.72, -0.55, -0.3, 'metal', 0x2b2b2b);
  caja(6.7, 6.85, 4.66, 4.72, -0.55, -0.3, 'metal', 0x2b2b2b);

  // ---------- NOVA billboard ----------
  caja(5.17, 8.05, 6.6, 8.36, -0.08, 0, 'metal', 0xc4c8ca);
  pano('frente', 5.19, 5.53, 6.62, 8.34, -0.09, 'liso', 0x34363b);
  pano('frente', 5.53, 8.03, 6.62, 6.84, -0.09, 'liso', 0xd6d838);
  aviso('frente', 5.68, 7.65, 8.0, 8.24, -0.1, 'LOCAL COMERCIAL', {fondo: 0xc4c8ca, tinta: 0x34363b});
  aviso('frente', 5.68, 7.2, 7.8, 7.99, -0.1, 'PARA ARRIENDO', {fondo: 0xc4c8ca, tinta: 0x34363b});
  aviso('frente', 5.62, 7.08, 7.2, 7.38, -0.1, '(+57) 315 282 2085', {fondo: 0xc4c8ca, tinta: 0x34363b});
  aviso('frente', 5.62, 7.08, 7.0, 7.18, -0.1, '(+57) 315 282 0025', {fondo: 0xc4c8ca, tinta: 0x34363b});
  aviso('frente', 5.6, 6.85, 6.65, 6.81, -0.1, 'novarealestate.net', {fondo: 0xd6d838, tinta: 0x34363b});
  'NOVA'.split('').forEach((c, i) => {
    aviso('frente', 5.26, 5.46, 8.08 - i * 0.2, 8.27 - i * 0.2, -0.1, c, {fondo: 0x34363b, tinta: 0xf0f0f0});
  });
  for (let i = 0; i < 3; i++) {
    const y = 6.98 + i * 0.12, x = 5.36;
    cuad([x - 0.1, y, -0.1], [x, y - 0.1, -0.1], [x + 0.1, y, -0.1], [x, y + 0.1, -0.1], 'liso', i % 2 ? 0x34363b : 0xa9cf3c);
  }
  // QR code
  rejilla(7.25, 7.85, 7.1, 7.7, 11, 11, (a0, a1, y0, y1, i, j) => {
    const esq = (i < 3 && j < 3) || (i < 3 && j > 7) || (i > 7 && j > 7);
    const centro = (i === 1 || i === 9) && (j === 1 || j === 9);
    if (esq ? !centro : (i * 7 + j * 5 + i * j) % 3 !== 0) pano('frente', a0, a1, y0, y1, -0.1, 'liso', 0x3a3c40);
  });
  // Floodlight beside the billboard
  caja(4.72, 4.98, 8.06, 8.26, -0.22, -0.06, 'metal', 0x3b3632);
  pano('frente', 4.75, 4.95, 8.09, 8.23, -0.23, 'vidrio', 0x9a9990);
  caja(4.82, 4.88, 8.12, 8.18, -0.08, 0, 'metal', 0x3b3632);

  // ---------- Ground floor: printed mural ----------
  const P = 0.2, zm = P - 0.02;
  caja(0, 8.0, 0, 0.1, 0.15, 0.25, 'concreto', 0x3a302c);
  caja(0, 8.0, 0.1, 0.17, 0.13, 0.25, 'metal', 0xc94a22);
  caja(3.7, 3.73, 0.17, 2.85, 0.17, 0.22, 'metal', 0xe08a68);
  caja(7.94, 8.0, 0.1, 2.86, 0.16, 0.24, 'metal', 0xb53c1a);

  const linea = (pts, g, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      const L = Math.hypot(x1 - x0, y1 - y0);
      if (L < 0.0001) continue;
      const nx = -(y1 - y0) / L * g / 2, ny = (x1 - x0) / L * g / 2;
      cuad([x0 - nx, y0 - ny, zm], [x1 - nx, y1 - ny, zm], [x1 + nx, y1 + ny, zm], [x0 + nx, y0 + ny, zm], 'liso', col);
    }
  };
  const arco = (cx, cy, rx, ry, a, b, n) => {
    const r = [];
    for (let i = 0; i <= n; i++) {
      const t = (a + (b - a) * i / n) * Math.PI / 180;
      r.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    return r;
  };
  const G = 0.03;
  // Apple
  linea(arco(3.28, 2.07, 0.42, 0.46, 110, 430, 18), G, AMA);
  linea([[3.14, 2.5], [3.28, 2.4], [3.42, 2.5]], G, AMA);
  linea([[3.28, 2.4], [3.24, 2.62], [3.14, 2.7]], G, AMA);
  linea([[3.24, 2.6], [3.0, 2.72], [2.82, 2.66], [3.0, 2.55], [3.24, 2.6]], G, AMA);
  // Watermelon
  linea([[1.1, 1.58], [1.98, 2.17], [2.03, 1.85], [1.85, 1.5], [1.55, 1.28], [1.22, 1.3], [1.1, 1.58]], G, AMA);
  linea([[1.2, 1.5], [1.35, 1.4], [1.6, 1.42], [1.82, 1.62], [1.93, 2.02]], 0.02, AMA);
  for (let i = 0; i < 4; i++) linea([[1.4 + i * 0.13, 1.6 + i * 0.07], [1.44 + i * 0.13, 1.54 + i * 0.07]], G, AMA);
  // Carrot
  linea([[0.76, 2.34], [1.12, 2.68], [1.38, 2.72], [1.42, 2.52], [1.2, 2.4], [0.76, 2.34]], G, AMA);
  linea([[1.4, 2.65], [1.65, 2.76], [1.58, 2.66], [2.02, 2.64], [1.62, 2.58], [1.75, 2.48], [1.41, 2.56]], G, AMA);
  linea([[1.05, 2.58], [1.12, 2.5]], 0.02, AMA);
  linea([[1.22, 2.68], [1.27, 2.58]], 0.02, AMA);
  // Leafy sprig
  linea([[2.18, 1.92], [2.55, 1.6], [3.0, 1.24]], G, AMA);
  for (let i = 0; i < 4; i++) {
    const x = 2.3 + i * 0.13, y = 1.82 - i * 0.11;
    linea([[x, y], [x + 0.04, y + 0.17], [x + 0.14, y + 0.22], [x + 0.13, y + 0.06], [x, y]], 0.022, AMA);
    linea([[x, y], [x - 0.13, y + 0.02], [x - 0.24, y - 0.07], [x - 0.1, y - 0.1], [x, y]], 0.022, AMA);
  }
  // Onion
  linea([[2.45, 1.08], [2.62, 0.82], [2.62, 0.5], [2.72, 0.28], [3.05, 0.2], [3.36, 0.32], [3.44, 0.6], [3.3, 0.8], [2.95, 0.88], [2.6, 1.08], [2.45, 1.08]], G, AMA);
  linea([[2.78, 0.88], [2.76, 0.55], [2.9, 0.25]], 0.02, AMA);
  linea([[2.95, 0.86], [3.1, 0.55], [3.08, 0.23]], 0.02, AMA);
  // Pepper and corn
  linea([[1.2, 0.3], [1.35, 0.62], [1.6, 0.76], [1.9, 0.72], [1.85, 0.56], [1.6, 0.5], [1.45, 0.32], [1.2, 0.3]], G, AMA);
  linea(arco(0.5, 0.62, 0.17, 0.36, 0, 360, 12), G, AMA);
  linea([[0.38, 0.4], [0.62, 0.8]], 0.02, AMA);
  linea([[0.62, 0.4], [0.38, 0.8]], 0.02, AMA);
  linea([[0.2, 0.7], [0.34, 0.25], [0.66, 0.25], [0.82, 0.7]], G, AMA);
  linea(arco(0, 2.6, 0.27, 0.35, -90, 45, 6), G, AMA);
  // End of the large white lettering
  aviso('frente', 0.01, 0.58, 1.12, 2.06, zm, 'A', {fondo: MURAL, tinta: 0xf4f0ea});

  // Vehicle access banner
  const semi = arco(4.42, 2.84, 0.66, 0.4, 180, 360, 12);
  for (let i = 0; i < 12; i++) {
    cuad([semi[i][0], 2.84, zm], [semi[i][0], semi[i][1], zm], [semi[i + 1][0], semi[i + 1][1], zm], [semi[i + 1][0], 2.84, zm], 'liso', AMA);
  }
  linea(arco(7.72, 2.78, 0.2, 0.22, 180, 350, 8), G, AMA);
  aviso('frente', 3.9, 7.75, 1.86, 2.22, zm, 'ACCESO VEHICULAR', {fondo: 0x6fb53c, tinta: 0xf6f6ee});
  aviso('frente', 4.65, 6.95, 1.42, 1.76, zm, 'A LA TIENDA', {fondo: MURAL, tinta: 0xf6f6ee});
  aviso('frente', 5.3, 6.35, 0.8, 1.36, zm, 'ara', {fondo: MURAL, tinta: 0xffffff});
  aviso('frente', 3.9, 7.75, 0.27, 0.59, zm, 'INGRESO POR LA CRA. 7C', {fondo: AMA, tinta: 0xb5381a});
  // Curved yellow arrow and white chevrons
  linea([[4.4, 0.7], [4.1, 0.7], [3.97, 0.82], [3.97, 0.98], [4.1, 1.08], [4.55, 1.08]], 0.16, AMA);
  cuad([4.48, 0.82, zm - 0.005], [4.84, 1.08, zm - 0.005], [4.48, 1.34, zm - 0.005], [4.54, 1.08, zm - 0.005], 'liso', AMA);
  linea([[4.84, 1.34], [5.02, 1.08], [4.84, 0.82]], 0.035, 0xf6f6ee);
  linea([[5.0, 1.34], [5.18, 1.08], [5.0, 0.82]], 0.035, 0xf6f6ee);

  // ---------- Right side: vehicle access ----------
  caja(7.98, 8.04, 0, 0.18, 0.25, 13.6, 'concreto', 0x5a4a43);
  pano('der', 4.2, 7.8, 0.05, 2.55, 8.02, 'metal', 0x77797a);
  for (let i = 0; i < 12; i++) caja(8.0, 8.05, 0.2 + i * 0.195, 0.24 + i * 0.195, 4.2, 7.8, 'metal', 0x5f6162);
  caja(8.0, 8.07, 2.55, 2.67, 4.1, 7.9, 'metal', MARCO);
  caja(8.0, 8.07, 0, 2.55, 4.1, 4.2, 'metal', MARCO);
  caja(8.0, 8.07, 0, 2.55, 7.8, 7.9, 'metal', MARCO);
  pano('der', 9.6, 10.6, 0.05, 2.15, 8.03, 'metal', 0x4a4644);
  for (let i = 0; i < 3; i++) {
    const z = 3.2 + i * 3.4;
    ventana('der', z, z + 1.8, 5.1, 6.3, 8.9, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0.03});
  }

  // ---------- Back ----------
  for (let i = 0; i < 3; i++) {
    const x = 0.8 + i * 2.4;
    ventana('fondo', x, x + 1.7, 4.2, 5.4, 16.55, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0.04});
  }
  ventana('fondo', 0.8, 2.5, 1.2, 2.3, 16.55, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0.04});
  pano('fondo', 5.6, 6.6, 0, 2.15, 16.57, 'metal', 0x4a4644);
  // The left side is left as a blank party wall
}
