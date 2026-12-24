export const medidas = { ancho: 13.0, fondo: 26.5, alto: 8.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e8df, SUCIO = 0xb3aa9b, TEJA = 0x9a6248, TEJA2 = 0x7d4c39;
  const MADERA = 0x4a3226, PUERTA = 0x4d3027, PANEL = 0x5e3c30, NEGRO = 0x1d2022;
  const VID = 0x2c3539, MARCO = 0x4b4d4c, VERDE = 0x23783f, CLARO = 0x8fc07a, ROJO = 0xc93a40;

  // Clay tile slope with raised ribs
  function tejado(x0, x1, y0, z0, y1, z1){
    inclinado(x0, x1, y0, z0, y1, z1, 'liso', TEJA);
    const n = Math.round((x1 - x0) / 0.3), w = (x1 - x0) / n, h = 0.07;
    for (let i = 0; i < n; i++){
      const a = x0 + i * w + w * 0.12, b = a + w * 0.76, m = (a + b) / 2;
      const c = i % 3 === 1 ? 0xa87055 : (i % 3 === 2 ? 0x8d5943 : TEJA);
      cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], 'liso', c);
      cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], 'liso', c);
    }
  }
  // Eave: soffit, rafter ends and tile noses
  function alero(x0, x1, y, zOut, zWall, nCan){
    caja(x0, x1, y - 0.1, y, zOut + 0.04, zWall, 'liso', 0xd2cec1);
    const s = (x1 - x0) / nCan;
    for (let i = 0; i < nCan; i++){
      const c = x0 + (i + 0.5) * s;
      caja(c - 0.07, c + 0.07, y - 0.26, y - 0.1, zOut + 0.12, zWall, 'liso', MADERA);
    }
    const n = Math.round((x1 - x0) / 0.3), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      caja(x0 + i * w + w * 0.12, x0 + (i + 0.88) * w, y - 0.05, y + 0.06, zOut, zOut + 0.08, 'liso', i % 2 ? TEJA2 : TEJA);
    }
  }

  // ===== MASSING =====
  // Left front block: recessed garage, overhanging upper floor
  caja(0, 5.7, 0, 2.35, 0.45, 2.6, 'liso', BLANCO);
  caja(0, 0.28, 0, 2.35, 0, 0.45, 'liso', BLANCO);
  caja(5.56, 5.7, 0, 2.35, 0, 0.45, 'liso', BLANCO);
  caja(0, 5.7, 2.35, 5.45, 0, 2.6, 'liso', BLANCO);
  // Main body, left half
  caja(0, 5.7, 0, 6.5, 2.6, 15.9, 'liso', BLANCO);
  caja(0, 5.7, 6.5, 6.66, 2.4, 2.6, 'concreto', SUCIO);
  pano('frente', 0, 5.7, 5.95, 6.5, 2.58, 'concreto', SUCIO);
  // Main body, right half
  caja(5.7, 8.4, 0, 3.4, 3.9, 15.9, 'liso', BLANCO);
  caja(8.4, 13, 0, 3.4, 3.0, 15.9, 'liso', BLANCO);
  caja(5.7, 6.05, 0, 3.4, 2.3, 3.9, 'liso', BLANCO);
  caja(12.75, 13, 0, 3.4, 2.3, 3.0, 'liso', BLANCO);
  caja(5.7, 13, 3.4, 6.5, 2.3, 15.9, 'liso', BLANCO);
  // Rear wings
  caja(9.1, 13, 0, 6.3, 15.9, 17.9, 'liso', 0xd6d5cb);
  caja(0, 4.9, 0, 5.4, 15.9, 26.3, 'liso', 0xd6d5cb);

  // ===== ROOFS =====
  tejado(0, 5.7, 5.45, -0.5, 6.05, 2.6);
  alero(0, 5.7, 5.45, -0.5, 0, 11);
  for (const x of [0, 5.7]){
    cuad([x, 5.45, 0], [x, 5.547, 0], [x, 6.05, 2.6], [x, 5.45, 2.6], 'liso', BLANCO);
  }
  tejado(5.7, 13, 6.55, 1.75, 8.2, 9);
  alero(5.7, 13, 6.55, 1.75, 2.3, 14);
  tejado(0, 5.7, 6.675, 2.3, 8.2, 9);
  for (let i = 0; i < 19; i++){
    caja(i * 0.3 + 0.04, i * 0.3 + 0.26, 6.6, 6.74, 2.28, 2.42, 'liso', i % 2 ? TEJA2 : TEJA);
  }
  tejado(0, 13, 6.52, 15.9, 8.2, 9);
  caja(0, 13, 8.14, 8.32, 8.88, 9.12, 'liso', TEJA2);
  cuad([0, 6.5, 2.4], [0, 6.69, 2.4], [0, 8.2, 9], [0, 6.5, 15.9], 'concreto', SUCIO);
  cuad([13, 6.5, 2.3], [13, 6.67, 2.3], [13, 8.2, 9], [13, 6.5, 15.9], 'concreto', SUCIO);
  // Left rear wing shed roof
  tejado(0, 4.9, 6.35, 15.9, 5.5, 26.3);
  for (const x of [0, 4.9]){
    cuad([x, 5.4, 15.9], [x, 6.35, 15.9], [x, 5.5, 26.3], [x, 5.4, 26.3], 'liso', 0xd6d5cb);
  }
  pano('fondo', 0, 4.9, 5.4, 5.5, 26.3, 'liso', 0xd6d5cb);
  // Right rear wing flat roof
  techo(9.1, 13, 15.9, 17.9, 6.31, 'concreto', 0x8f8a81);
  caja(9.1, 13, 6.3, 6.5, 17.75, 17.9, 'concreto', SUCIO);

  // ===== LEFT BLOCK FACADE =====
  ventana('frente', 0.33, 0.82, 4.42, 4.95, 0, {vidrio: 0x252c30, marco: 0x55575a, grosor: 0.05});
  ventana('frente', 1.18, 1.67, 4.42, 4.95, 0, {vidrio: 0x252c30, marco: 0x55575a, grosor: 0.05});
  ventana('frente', 2.15, 4.95, 3.0, 4.66, 0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0.08});
  ventana('frente', 2.15, 4.95, 4.66, 4.98, 0, {vidrio: 0x3c474b, marco: MARCO, nx: 3, ny: 1, grosor: 0.05, saliente: 0.08});
  caja(2.05, 5.05, 2.92, 3.0, -0.1, 0, 'liso', 0xcfd0c7);
  // Security camera
  caja(0.28, 0.36, 5.08, 5.16, -0.28, 0, 'metal', 0xdadada);
  caja(0.2, 0.44, 5.02, 5.12, -0.38, -0.2, 'metal', 0xe8e8e8);

  // Garage: ventilation strip and four panelled leaves
  pano('frente', 0.28, 5.56, 2.08, 2.35, 0.43, 'liso', NEGRO);
  for (let i = 0; i < 34; i++){
    const x = 0.34 + i * 0.155;
    caja(x, x + 0.03, 2.08, 2.35, 0.38, 0.45, 'metal', 0x3a2a24);
  }
  caja(0.28, 5.56, 0, 2.1, 0.36, 0.45, 'liso', PUERTA);
  rejilla(0.3, 5.54, 0.06, 2.06, 4, 1, (a0, a1, y0, y1) => {
    rejilla(a0 + 0.05, a1 - 0.05, y0, y1, 3, 5, (b0, b1, c0, c1) => {
      caja(b0, b1, c0, c1, 0.32, 0.36, 'liso', PANEL);
      pano('frente', b0 + 0.08, b1 - 0.08, c0 + 0.08, c1 - 0.08, 0.31, 'liso', 0x553529);
    }, {margenX: 0.03, margenY: 0.03});
  }, {margenX: 0.01, margenY: 0});
  for (let i = 1; i < 4; i++){
    const x = 0.3 + i * 1.31;
    pano('frente', x - 0.015, x + 0.015, 0, 2.08, 0.35, 'liso', 0x211613);
  }

  // Parking signs
  function parqueadero(x, y, p){
    aviso('frente', x, x + 0.62, y + 0.13, y + 0.25, p, 'PARQUEADERO', {fondo: BLANCO, tinta: 0x2c4a78});
    aviso('frente', x + 0.1, x + 0.62, y, y + 0.13, p, 'VIVERO', {fondo: BLANCO, tinta: ROJO});
  }
  parqueadero(1.45, 2.42, -0.02);
  parqueadero(4.15, 2.42, -0.02);
  parqueadero(8.15, 3.46, 2.28);
  parqueadero(11.35, 3.46, 2.28);
  pano('frente', 7.75, 8.02, 3.5, 3.62, 2.28, 'liso', 0x30343a);

  // ===== RIGHT BLOCK, UPPER FLOOR =====
  ventana('frente', 6.7, 8.9, 3.95, 6.12, 2.3, {vidrio: 0x2b2a2a, marco: 0x3a2d27, nx: 4, ny: 3, grosor: 0.06});
  // Arched window
  {
    const cx = 11.1, r = 0.42, yb = 5.72, n = 10, f = 0.07;
    pano('frente', cx - r, cx + r, 5.0, yb, 2.27, 'vidrio', VID);
    for (let i = 0; i < n; i++){
      const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n;
      const xa = Math.cos(t0), xb = Math.cos(t1), ya = Math.sin(t0), yc = Math.sin(t1);
      cuad([cx + r * xa, yb, 2.27], [cx + r * xa, yb + r * ya + 0.001, 2.27],
           [cx + r * xb, yb + r * yc + 0.001, 2.27], [cx + r * xb, yb, 2.27], 'vidrio', VID);
      cuad([cx + r * xa, yb + r * ya, 2.25], [cx + (r + f) * xa, yb + (r + f) * ya, 2.25],
           [cx + (r + f) * xb, yb + (r + f) * yc, 2.25], [cx + r * xb, yb + r * yc, 2.25], 'liso', 0x4a3a31);
    }
    caja(cx - 0.02, cx + 0.02, 5.0, yb + r, 2.24, 2.3, 'liso', 0x4a3a31);
  }

  // ===== MAIN SIGN =====
  const FS = 0xe4e6e3;
  for (const x of [6.3, 9.2, 12.5]){
    caja(x, x + 0.08, 4.7, 4.78, 2.05, 2.3, 'metal', 0x777777);
    caja(x, x + 0.08, 5.55, 5.63, 2.05, 2.3, 'metal', 0x777777);
  }
  caja(5.75, 12.95, 4.5, 5.8, 1.95, 2.07, 'liso', FS);
  aviso('frente', 6.05, 8.68, 4.78, 5.74, 1.93, 'Plant', {fondo: FS, tinta: VERDE});
  aviso('frente', 9.82, 12.8, 4.82, 5.7, 1.93, 'centro', {fondo: FS, tinta: VERDE});
  aviso('frente', 6.4, 8.1, 4.55, 4.67, 1.93, 'www.planticentrovivero.com', {fondo: FS, tinta: 0x6f7d72});
  caja(11.4, 12.85, 4.36, 4.8, 1.9, 1.95, 'liso', FS);
  aviso('frente', 11.42, 12.83, 4.37, 4.79, 1.88, 'Vivero', {fondo: FS, tinta: ROJO});
  // Tree logo: trunk, branches, foliage, roots
  {
    const tx = 9.25, z = 1.87;
    caja(tx - 0.07, tx + 0.07, 4.42, 5.5, 1.86, 1.95, 'liso', VERDE);
    for (const [dx, y] of [[-0.48, 5.55], [-0.27, 5.85], [0.27, 5.85], [0.48, 5.55]]){
      cuad([tx - 0.04, 5.0, z], [tx + 0.04, 5.0, z], [tx + dx + 0.03, y, z], [tx + dx - 0.03, y, z], 'liso', VERDE);
    }
    for (let k = 0; k < 3; k++){
      const n = [5, 9, 13][k], r = [0.17, 0.36, 0.53][k];
      for (let i = 0; i < n; i++){
        const t = -0.35 + (Math.PI + 0.7) * i / (n - 1);
        const x = tx + r * 1.02 * Math.cos(t), y = 5.5 + r * 0.95 * Math.sin(t), s = 0.075;
        caja(x - s, x + s, y - s * 0.8, y + s * 0.8, 1.89, 1.96, 'liso', (i + k) % 3 === 0 ? 0x6fae62 : CLARO);
      }
    }
    for (const dx of [-0.55, -0.3, 0.3, 0.55]){
      cuad([tx - 0.05, 4.72, z], [tx + 0.05, 4.62, z], [tx + dx, 4.36, z], [tx + dx * 0.8, 4.36, z], 'liso', VERDE);
    }
  }

  // ===== RIGHT BLOCK, GROUND FLOOR =====
  // Recessed entrance
  pano('frente', 6.05, 8.4, 0, 3.3, 3.88, 'liso', 0x25211f);
  ventana('frente', 6.15, 7.1, 0.05, 2.6, 3.86, {vidrio: 0x22282a, marco: 0x3a2d27, nx: 2, ny: 3});
  // White grille gate
  baranda('frente', 7.15, 8.35, 0, 3.05, {alto: 3.35, color: 0xe2e2dc, cada: 0.14});
  caja(7.12, 7.18, 0, 3.4, 3.02, 3.08, 'metal', 0xe2e2dc);
  caja(8.34, 8.4, 0, 3.4, 3.0, 3.08, 'metal', 0xe2e2dc);
  caja(7.12, 8.4, 1.2, 1.26, 3.02, 3.08, 'metal', 0xe2e2dc);
  // Shopfront with dark grid
  caja(8.4, 12.75, 0, 0.3, 2.9, 3.0, 'liso', 0x5c4a3e);
  ventana('frente', 8.45, 9.45, 0.05, 3.2, 2.9, {vidrio: 0x2a3230, marco: 0x26292a, nx: 2, ny: 5, grosor: 0.05});
  ventana('frente', 9.5, 12.7, 0.3, 3.2, 3.0, {vidrio: 0x303a37, marco: 0x26292a, nx: 8, ny: 6, grosor: 0.05});
  caja(8.4, 12.75, 3.2, 3.4, 2.9, 3.0, 'liso', 0x2b2725);

  // ===== BACK AND PATIO SIDES =====
  for (const y of [0.9, 3.9]){
    ventana('fondo', 5.8, 8.2, y, y + 1.4, 15.9, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    ventana('fondo', 9.8, 12.3, y, y + 1.4, 17.9, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    ventana('fondo', 1.2, 3.7, y - 0.2, y + 1.1, 26.3, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    for (let i = 0; i < 3; i++){
      const z = 17.2 + i * 3.1;
      ventana('der', z, z + 1.6, y - 0.2, y + 1.1, 4.9, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }
  }
}
