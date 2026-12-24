export const medidas = { ancho: 4, fondo: 20, alto: 5.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Corner workshop: narrow blue wall to the main street (z = 0), long shopfront side on the left.
  const L = 0.35, R = 3.98, B = 19.95, H = 2.65, HL = 2.95, HR = 2.72;
  const AZUL = 0x3f7fb8, AZUL2 = 0x2c5f94, BEIGE = 0xb5ad9b, NAR = 0xb8683f, OSC = 0x1d1c1d;
  const LAD = 0x9a5b42, ZINC = 0x8d8b86, BLANCO = 0xe6e6e2;

  // ---------- Massing ----------
  caja(0.95, R, 0, H, 0.3, B, 'ladrillo', LAD);
  caja(L, R, 0, H, 0, 0.3, 'liso', AZUL);
  cuad([L, H, 0], [R, H, 0], [R, HR, 0], [L, HL, 0], 'liso', AZUL);
  cuad([L, H, B], [R, H, B], [R, HR, B], [L, HL, B], 'ladrillo', LAD);
  pano('der', 0, B, H, HR, R, 'ladrillo', LAD);

  // left wall, built in segments so that the openings are really recessed
  const muro = (z0, z1, y0, y1, m, c) => caja(L, 0.95, y0, y1, z0, z1, m, c);
  muro(0.3, 0.7, 0, H, 'liso', AZUL);
  muro(0.7, 3.0, 2.15, H, 'liso', AZUL);
  muro(3.0, 5.6, 0, H, 'liso', 0x8d989e);
  pano('izq', 3.0, 5.6, 1.7, H, L - 0.012, 'liso', AZUL);
  muro(5.6, 6.1, 0, H, 'liso', BEIGE);
  muro(6.1, 7.4, 2.2, H, 'liso', BEIGE);
  muro(7.4, 8.8, 0, H, 'liso', BEIGE);
  muro(8.8, 10.2, 0, 0.95, 'liso', BEIGE);
  muro(8.8, 10.2, 2.15, H, 'liso', BEIGE);
  muro(10.2, 13.3, 0, H, 'liso', BEIGE);
  muro(13.3, 16.4, 2.3, H, 'liso', NAR);
  muro(16.4, B, 0, H, 'ladrillo', NAR);
  pano('izq', 0, 5.6, H, HL, L, 'liso', AZUL);
  pano('izq', 5.6, 13.3, H, HL, L, 'liso', BEIGE);
  pano('izq', 13.3, B, H, HL, L, 'liso', NAR);

  // dark interiors at the back of the recesses
  pano('izq', 0.7, 3.0, 0, 2.15, 0.93, 'liso', OSC);
  pano('izq', 6.1, 7.4, 0, 2.2, 0.93, 'liso', 0x2b2724);
  pano('izq', 13.3, 16.4, 0, 2.3, 0.93, 'liso', 0x2a201c);

  // ---------- Roof: uneven corrugated sheets ----------
  const zincs = [0x8d8b86, 0x7b7974, 0x9b9993, 0x85705f, 0x6f706f];
  const n = 20, xl = 0.22;
  for (let i = 0; i < n; i++) {
    const z0 = i * B / n, z1 = (i + 1) * B / n, d = (i % 3) * 0.018 + 0.015;
    cuad([xl, HL + d, z0], [R, HR + d, z0], [R, HR + d, z1], [xl, HL + d, z1], 'metal', zincs[(i * 3) % 5]);
    for (let k = 0; k < 4; k++) {
      const z = z0 + (k + 0.5) * B / n / 4;
      cuad([xl, HL + d + 0.012, z - 0.03], [R, HR + d + 0.012, z - 0.03],
           [R, HR + d + 0.012, z + 0.03], [xl, HL + d + 0.012, z + 0.03], 'metal', 0x65645f);
    }
  }
  caja(xl, L, HL - 0.05, HL + 0.02, 0, B, 'metal', 0x5b5a57);
  cuad([L, HL - 0.05, -0.03], [R, HR - 0.05, -0.03], [R, HR + 0.05, -0.03], [L, HL + 0.05, -0.03], 'metal', 0x5b5a57);
  // loose timbers and sheets on the roof
  caja(2.1, 3.5, 2.75, 2.93, 0.9, 1.05, 'liso', 0x6b5a48);
  caja(1.8, 3.2, 2.75, 2.95, 2.6, 2.72, 'liso', 0x57493c);
  caja(2.3, 3.4, 2.72, 2.92, 6.0, 7.6, 'metal', 0x77756f);

  // ---------- Main facade: painted block wall ----------
  for (let j = 1; j < 13; j++) pano('frente', L, R, j * 0.2, j * 0.2 + 0.012, -0.008, 'liso', AZUL2);
  for (let j = 0; j < 13; j++) {
    for (let i = 0; i < 9; i++) {
      const x = L + 0.2 + i * 0.4 + (j % 2) * 0.2;
      if (x < R - 0.03) pano('frente', x, x + 0.012, j * 0.2, j * 0.2 + 0.2, -0.008, 'liso', AZUL2);
    }
  }
  pano('frente', L, R, 0, 0.32, -0.014, 'liso', 0x35506b);

  const disco = (cx, cy, rx, ry, z, c) => {
    const m = 12;
    for (let i = 0; i < m; i += 2) {
      const p = k => [cx + rx * Math.cos(k * 2 * Math.PI / m), cy + ry * Math.sin(k * 2 * Math.PI / m), z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', c);
    }
  };
  // white lettering graffiti
  for (let i = 0; i < 5; i++) {
    const x = 0.5 + i * 0.2, y = 0.45 + (i % 2) * 0.1;
    cuad([x, y, -0.02], [x + 0.17, y + 0.06, -0.02], [x + 0.2, y + 0.75, -0.02], [x + 0.02, y + 0.65, -0.02], 'liso', 0xd5d9df);
    cuad([x + 0.06, y + 0.15, -0.026], [x + 0.11, y + 0.17, -0.026], [x + 0.13, y + 0.5, -0.026], [x + 0.08, y + 0.46, -0.026], 'liso', 0x2b3550);
  }
  // purple head
  disco(2.1, 1.0, 0.5, 0.75, -0.02, 0x5b3d8c);
  disco(2.1, 0.92, 0.36, 0.5, -0.027, 0x7a56a8);
  disco(1.97, 1.05, 0.09, 0.12, -0.034, 0x2a1d45);
  disco(2.25, 1.05, 0.09, 0.12, -0.034, 0x2a1d45);
  pano('frente', 1.9, 2.32, 0.62, 0.69, -0.034, 'liso', 0x2a6f78);
  // white horned character
  disco(3.25, 0.85, 0.42, 0.45, -0.02, 0xdfe3e6);
  disco(3.25, 0.82, 0.34, 0.36, -0.027, 0x34608f);
  disco(3.12, 0.95, 0.1, 0.12, -0.034, 0xf0f0ee);
  disco(3.38, 0.95, 0.1, 0.12, -0.034, 0xf0f0ee);
  pano('frente', 3.05, 3.45, 0.6, 0.7, -0.034, 'liso', 0xf0f0ee);
  cuad([2.95, 1.15, -0.02], [3.1, 1.25, -0.02], [2.95, 1.65, -0.02], [2.88, 1.62, -0.02], 'liso', 0xdfe3e6);
  cuad([3.4, 1.25, -0.02], [3.55, 1.15, -0.02], [3.62, 1.62, -0.02], [3.55, 1.65, -0.02], 'liso', 0xdfe3e6);

  // small white notice
  pano('frente', 1.86, 2.4, 1.98, 2.4, -0.03, 'liso', BLANCO);
  // inferred high lights: the photographed wall is blank, but the game requires glass here
  ventana('frente', 0.55, 1.6, 1.92, 2.5, 0, {vidrio: 0x35506a, marco: AZUL2, grosor: 0.05, nx: 4, ny: 2});
  ventana('frente', 2.7, 3.75, 1.92, 2.5, 0, {vidrio: 0x35506a, marco: AZUL2, grosor: 0.05, nx: 4, ny: 2});

  // ---------- Left side: shopfronts ----------
  // blue workshop door frame and open leaf
  caja(0.31, L, 0, 2.22, 0.63, 0.7, 'metal', AZUL2);
  caja(0.31, L, 0, 2.22, 3.0, 3.07, 'metal', AZUL2);
  caja(0.31, L, 2.15, 2.22, 0.7, 3.0, 'metal', AZUL2);
  caja(0.5, 0.95, 0, 2.1, 2.93, 3.0, 'metal', 0x2f5578);
  // tags on the grey and blue wall
  for (let i = 0; i < 6; i++) {
    const z = 3.3 + i * 0.35;
    cuad([L - 0.02, 0.85, z], [L - 0.02, 0.9, z + 0.28], [L - 0.02, 1.55, z + 0.3], [L - 0.02, 1.45, z + 0.04], 'liso', 0xdcdfe2);
    cuad([L - 0.027, 1.0, z + 0.1], [L - 0.027, 1.0, z + 0.18], [L - 0.027, 1.35, z + 0.2], [L - 0.027, 1.35, z + 0.12], 'liso', 0x3b4048);
  }
  pano('izq', 3.6, 5.0, 1.95, 2.0, L - 0.02, 'liso', 0xc9dbe8);
  pano('izq', 0.3, 5.6, 0, 0.25, L - 0.016, 'liso', 0x6b6f70);

  // second door
  caja(0.31, L, 0, 2.27, 6.03, 6.1, 'metal', 0x5a5650);
  caja(0.31, L, 0, 2.27, 7.4, 7.47, 'metal', 0x5a5650);
  caja(0.31, L, 2.2, 2.27, 6.1, 7.4, 'metal', 0x5a5650);

  // barred window with white shutters folded open
  ventana('izq', 8.8, 10.2, 0.95, 2.15, 0.9, {vidrio: 0x2b3236, marco: 0x4a4a48, nx: 2});
  for (let i = 0; i < 9; i++) {
    const z = 8.86 + i * 0.16;
    caja(0.4, 0.42, 0.95, 2.15, z, z + 0.02, 'metal', 0x3a3a3a);
  }
  caja(0.29, L, 0.92, 2.18, 8.1, 8.78, 'metal', BLANCO);
  caja(0.29, L, 0.92, 2.18, 10.22, 10.9, 'metal', BLANCO);
  pano('izq', 5.6, 13.3, 0, 0.3, L - 0.012, 'liso', 0x857e70);

  // orange exhaust shop: awning, shelf, glass display
  cuad([L, 2.55, 13.2], [L, 2.55, 19.4], [0.02, 2.3, 19.4], [0.02, 2.3, 13.2], 'liso', 0xe0602c);
  pano('izq', 13.2, 19.4, 2.18, 2.3, 0.02, 'liso', 0xc9501f);
  caja(0.31, L, 0, 2.3, 13.3, 13.38, 'metal', 0x4a3a32);
  caja(0.31, L, 0, 2.3, 16.32, 16.4, 'metal', 0x4a3a32);
  ventana('izq', 15.1, 16.2, 0.9, 2.1, 0.9, {vidrio: 0x3a3230, marco: 0xb5552c, ny: 3});
  // round graffiti on the brick end
  for (let i = 0; i < 2; i++) {
    const z = 17.6 + i * 1.3;
    cuad([L - 0.02, 0.7, z], [L - 0.02, 1.25, z + 0.45], [L - 0.02, 1.8, z], [L - 0.02, 1.25, z - 0.45], 'liso', 0xcfc8bd);
    cuad([L - 0.027, 0.95, z], [L - 0.027, 1.25, z + 0.24], [L - 0.027, 1.55, z], [L - 0.027, 1.25, z - 0.24], 'liso', 0x3d3835);
  }

  // ---------- Signs ----------
  const letrero = (z0, z1, y0, y1, texto, fondo, tinta) => {
    caja(0.26, 0.34, y0, y1, z0, z1, 'metal', 0x55524d);
    aviso('izq', z0 + 0.03, z1 - 0.03, y0 + 0.03, y1 - 0.03, 0.245, texto, {fondo, tinta});
  };
  letrero(0.8, 5.0, 2.85, 3.3, 'MONTALLANTAS', 0xe3d23c, 0x24221e);
  letrero(0.8, 5.0, 3.3, 3.85, 'FRENOS', 0xe3d23c, 0xa32a22);
  letrero(6.3, 12.0, 3.15, 4.05, 'RADIADORES LA 183', 0xe9e4e2, 0xc93a3a);
  letrero(6.3, 12.0, 2.75, 3.15, '4651262 - 3209039025', 0xe9e4e2, 0x2a2a2a);
  letrero(13.2, 19.4, 2.8, 3.75, 'EXOSTOS', 0xd9622b, 0x1f1a18);
  // sign braces standing on the roof
  for (const z of [1.2, 4.6, 6.7, 11.6, 13.6, 19.0]) caja(0.34, 0.4, 2.6, 3.7, z, z + 0.06, 'metal', 0x55524d);

  // high TALLER MOTOS banner on two posts
  caja(0.4, 0.48, 2.6, 5.78, 1.0, 1.08, 'metal', 0x6a6a68);
  caja(0.4, 0.48, 2.6, 5.78, 11.4, 11.48, 'metal', 0x6a6a68);
  caja(0.34, 0.4, 4.95, 5.75, 0.95, 11.5, 'metal', 0xb5342e);
  aviso('izq', 1.0, 11.45, 4.99, 5.71, 0.325, 'TALLER MOTOS', {fondo: 0xcf4038, tinta: 0x23262e});

  // vertical signs, one letter per cell
  const vertical = (z0, z1, y0, y1, texto, fondo, tinta) => {
    caja(0.2, L, y0, y1, z0, z1, 'metal', fondo);
    const h = (y1 - y0) / texto.length;
    for (let i = 0; i < texto.length; i++)
      aviso('izq', z0, z1, y1 - (i + 1) * h, y1 - i * h, 0.185, texto[i], {fondo, tinta});
  };
  vertical(12.4, 13.0, 0.1, 2.5, 'FRENOS', 0xe2dcae, 0x2a2a28);
  vertical(16.5, 17.0, 0, 2.6, 'RADIADORES', 0xe8e4de, 0xc0392f);
  vertical(17.0, 17.45, 0, 2.6, 'EXOSTOS', 0xe8e4de, 0xc0392f);

  // ---------- Yellow tyre standing on the roof corner ----------
  const cx = 0.95, cy = 3.36, r1 = 0.47, r0 = 0.23, za = 0.25, zb = 0.45, m = 16;
  for (let i = 0; i < m; i++) {
    const a = i * 2 * Math.PI / m, b = (i + 1) * 2 * Math.PI / m;
    const q = (r, t, z) => [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
    const c = i % 2 ? 0xd8ad2e : 0xb58d28;
    cuad(q(r0, a, za), q(r1, a, za), q(r1, b, za), q(r0, b, za), 'liso', c);
    cuad(q(r0, a, zb), q(r1, a, zb), q(r1, b, zb), q(r0, b, zb), 'liso', c);
    cuad(q(r1, a, za), q(r1, a, zb), q(r1, b, zb), q(r1, b, za), 'liso', 0x2a2826);
    cuad(q(r0, a, za), q(r0, a, zb), q(r0, b, zb), q(r0, b, za), 'liso', 0x2a2826);
  }
  caja(0.85, 1.05, 2.7, 2.98, 0.27, 0.43, 'metal', 0x4a4845);

  // ---------- Back: plain party wall with a coping ----------
  caja(L, R, 2.5, H, B - 0.02, B + 0.03, 'concreto', 0x8f887c);
}
