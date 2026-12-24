export const medidas = { ancho: 17.4, fondo: 30.2, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.4, D = 30.2, H = 7.6;
  const NEGRO = 0x2b2c33, NEGRO2 = 0x1d1e23, MURO = 0x5b5c60;
  const ALU = 0xb9bdc0, LAMA = 0x8d9296, VID = 0x55636a, VIDO = 0x2c353b;
  const AZUL = 0x4a86c8, ROJO = 0xc23a45;

  // ---- main massing ----
  caja(0, W, 0, 6.85, 0.9, D, 'concreto', MURO);
  caja(8.8, W, 0, 6.85, 0.6, 0.9, 'liso', NEGRO);
  caja(0, 0.6, 0, 6.85, 0.6, 0.9, 'liso', NEGRO);

  // parapets
  caja(8.8, W, 6.75, H, 0.35, 1.2, 'liso', NEGRO);
  caja(8.8, W, 6.72, 6.8, 0.3, 0.6, 'metal', 0x44464c);
  caja(0, 0.6, 6.75, H, 0.35, 1.2, 'liso', NEGRO);
  caja(0.6, 8.8, 6.8, H, 0.9, 1.2, 'liso', NEGRO);
  caja(0, 0.25, 6.8, H, 1.2, D, 'concreto', MURO);
  caja(W - 0.25, W, 6.8, H, 1.2, D, 'concreto', MURO);
  caja(0.25, W - 0.25, 6.8, 7.3, D - 0.25, D, 'concreto', MURO);

  // low pitched metal roof behind the parapets
  techo(0.25, W - 0.25, 1.2, D - 0.25, 6.87, 'concreto', 0x77787a);
  inclinado(0.25, W - 0.25, 6.9, 1.2, 7.5, 15.5, 'metal', 0x8b9093);
  inclinado(0.25, W - 0.25, 7.5, 15.5, 6.9, D - 0.25, 'metal', 0x8b9093);
  caja(0.25, W - 0.25, 7.42, 7.55, 15.35, 15.65, 'metal', 0x74797c);
  for (let i = 0; i < 4; i++) {
    const x = 2.4 + i * 3.7;
    inclinado(x, x + 1.1, 7.02, 3.6, 7.47, 14.2, 'vidrio', 0xa9b6ba);
    inclinado(x, x + 1.1, 7.47, 16.8, 7.02, 27.4, 'vidrio', 0xa9b6ba);
  }

  // ---- dark projecting portal ----
  caja(0.6, 2.0, 0, H, 0, 0.9, 'liso', NEGRO);
  caja(7.3, 8.8, 0, H, 0, 0.9, 'liso', NEGRO);
  caja(2.0, 7.3, 3.05, H, 0, 0.9, 'liso', NEGRO);
  // louvred lintel over the entrance
  caja(1.95, 7.75, 3.05, 3.16, -0.14, 0, 'metal', NEGRO2);
  for (let i = 0; i < 4; i++) {
    const y = 3.24 + i * 0.1;
    caja(2.0, 7.5, y, y + 0.05, -0.07, 0, 'metal', 0x3a3b40);
  }

  // recessed entrance
  ventana('frente', 2.0, 3.45, 0.05, 3.0, 0.9, {vidrio: VID, marco: ALU, nx: 2});
  ventana('frente', 3.5, 5.85, 0.05, 3.0, 0.9, {vidrio: VIDO, marco: ALU, grosor: 0.1});
  ventana('frente', 5.9, 7.28, 0.05, 3.0, 0.9, {vidrio: VID, marco: ALU, grosor: 0.1});
  caja(6.0, 6.05, 0.9, 1.7, 0.78, 0.9, 'metal', 0xd5d8da);
  caja(2.0, 7.3, 0, 0.05, 0.3, 0.9, 'concreto', 0x55565a);

  // ---- main sign ----
  aviso('frente', 1.7, 4.05, 3.8, 4.55, -0.03, 'VEHI', {fondo: NEGRO, tinta: 0x5b95d6});
  aviso('frente', 4.05, 7.7, 3.8, 4.55, -0.03, 'CAPITAL', {fondo: NEGRO, tinta: 0xd0444e});

  // car silhouette logo, tapered strokes: [x, y, half thickness]
  const trazo = (pts, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      cuad([a[0], a[1] - a[2], -0.03], [b[0], b[1] - b[2], -0.03],
           [b[0], b[1] + b[2], -0.03], [a[0], a[1] + a[2], -0.03], 'liso', col);
    }
  };
  const arco = (cx, cy, rx, ry, col) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI * (1 - i / n), t1 = Math.PI * (1 - (i + 1) / n);
      const q = (t, k) => [cx + rx * k * Math.cos(t), cy + ry * k * Math.sin(t), -0.03];
      cuad(q(t0, 0.88), q(t1, 0.88), q(t1, 1), q(t0, 1), 'liso', col);
    }
  };
  trazo([[2.9, 5.42, 0.02], [3.5, 5.75, 0.05], [4.2, 5.98, 0.07], [4.9, 6.0, 0.07],
         [5.5, 5.8, 0.07], [6.1, 5.5, 0.06], [6.8, 5.32, 0.06], [7.4, 5.0, 0.03]], AZUL);
  trazo([[4.75, 5.3, 0.02], [5.4, 5.38, 0.05], [6.2, 5.33, 0.06], [6.9, 5.2, 0.06], [7.4, 4.98, 0.03]], 0x7fb0e0);
  trazo([[2.05, 5.4, 0.1], [2.5, 5.38, 0.07], [3.05, 5.36, 0.02]], ROJO);
  trazo([[2.2, 5.22, 0.02], [2.8, 5.32, 0.04], [3.4, 5.24, 0.04], [3.9, 5.05, 0.02]], AZUL);
  arco(2.85, 4.75, 0.62, 0.42, AZUL);
  arco(5.75, 4.75, 0.95, 0.5, AZUL);

  // small spotlights on the portal
  caja(8.3, 8.6, 5.0, 5.12, -0.2, 0, 'metal', 0xd8dadb);
  caja(0.85, 1.1, 5.0, 5.12, -0.2, 0, 'metal', 0xd8dadb);

  // ---- glazed showroom on the right ----
  const sup = [8.85, 12.1, 14.5, 17.1];
  for (let i = 0; i < 3; i++)
    ventana('frente', sup[i], sup[i + 1], 4.12, 6.72, 0.6, {vidrio: VID, marco: ALU, grosor: 0.05, ny: 2});
  const inf = [8.85, 9.7, 12.5, 15.05, 17.1];
  for (let i = 0; i < 4; i++)
    ventana('frente', inf[i], inf[i + 1], 0.06, 3.48, 0.6, {vidrio: i === 0 ? VID : VIDO, marco: 0xc6cacc, grosor: 0.08});
  caja(8.8, 17.15, 0, 0.07, 0.48, 0.6, 'metal', ALU);

  // louvre band between storeys
  pano('frente', 8.8, 17.15, 3.48, 4.12, 0.58, 'metal', 0x54585c);
  for (let i = 0; i < 6; i++) {
    const y = 3.5 + i * 0.105;
    caja(8.8, 17.15, y, y + 0.06, 0.48, 0.6, 'metal', LAMA);
  }
  // dark end pier
  caja(17.12, W, 0, 6.8, 0.4, 0.6, 'liso', NEGRO);

  // lettering on the upper glass
  aviso('frente', 12.2, 14.42, 5.98, 6.36, 0.53, 'vehicompras.com', {fondo: VID, tinta: 0xf2f4f5});
  aviso('frente', 12.2, 14.42, 5.13, 5.36, 0.53, 'Compramos su vehículo', {fondo: VID, tinta: 0xf2f4f5});
  aviso('frente', 12.2, 14.42, 4.88, 5.11, 0.53, 'especialistas en alta gama', {fondo: VID, tinta: 0xf2f4f5});
  aviso('frente', 12.5, 14.42, 4.5, 4.78, 0.53, '(+57) 3132636810', {fondo: VID, tinta: 0xf2f4f5});

  // ---- narrow glazed strip left of the portal ----
  ventana('frente', 0.03, 0.58, 4.12, 6.72, 0.6, {vidrio: VID, marco: ALU, grosor: 0.05, ny: 2});
  ventana('frente', 0.03, 0.58, 0.06, 3.48, 0.6, {vidrio: VIDO, marco: ALU, grosor: 0.05});
  for (let i = 0; i < 6; i++) {
    const y = 3.5 + i * 0.105;
    caja(0, 0.6, y, y + 0.06, 0.48, 0.6, 'metal', LAMA);
  }

  // ---- party walls: blank, with shallow structural piers flush to the lot ----
  for (let i = 0; i < 6; i++) {
    const z = 1.2 + i * 5.7;
    pano('izq', z, z + 0.35, 0, 6.8, -0.01 + 0.005, 'concreto', 0x4e4f53);
    pano('der', z, z + 0.35, 0, 6.8, W + 0.005, 'concreto', 0x4e4f53);
  }

  // ---- back facade ----
  rejilla(0.8, W - 0.8, 4.3, 6.1, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.0, {vidrio: VID, marco: ALU, nx: 3, saliente: 0.02});
  }, {margenX: 0.4, margenY: 0.1});
  ventana('fondo', 1.4, 3.8, 1.2, 2.8, D, {vidrio: VID, marco: ALU, nx: 2, saliente: 0.02});
  ventana('fondo', 13.6, 16.0, 1.2, 2.8, D, {vidrio: VID, marco: ALU, nx: 2, saliente: 0.02});
  pano('fondo', 6.7, 10.7, 0, 3.2, D + 0.01, 'metal', 0x7b8084);
  for (let i = 1; i < 8; i++)
    pano('fondo', 6.7, 10.7, i * 0.4, i * 0.4 + 0.04, D + 0.015, 'metal', 0x565a5e);
}
