export const medidas = { ancho: 9.6, fondo: 17.0, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d8d3, ROJO = 0x6e1f20, TEJA = 0x8f5f49, TEJA2 = 0xa8755a, TEJA3 = 0x7a4f3e;
  const MADERA = 0x4a2a22, VID = 0x2c3338;
  const VERDE = 0x3f7f3c, VERDEO = 0x2c5a35, AMA = 0xd6a62c, NAR = 0xc9592c, AZUL = 0x3f86c4;
  const ROSA = 0xd9829f, FUC = 0xc23a6c, MOR = 0x4a3a7c, LIMA = 0x9aa63c, NEGRO = 0x1b1a1e, CREMA = 0xe9c9a8;
  const ZA = 0.1, ZB = 2.95, H = 3.2;

  // ---------- volumes ----------
  caja(0, 6.8, 0, H, ZA, 16, 'ladrillo', 0xc9a03a);
  caja(6.8, 9.6, 0, H, ZB, 16, 'ladrillo', 0xc9a03a);
  caja(0, 6.8, H, 5.5, 1.6, 15.6, 'liso', BLANCO);
  caja(6.8, 9.6, H, 5.05, 4.4, 15.6, 'liso', BLANCO);
  // plain finish on the party walls and the back
  pano('izq', ZA, 16, 0, H, -0.0, 'liso', 0xcfccc2);
  pano('fondo', 0, 9.6, 0, H, 16.01, 'liso', 0xcfccc2);

  // ---------- tiled roofs ----------
  function tejado(x0, x1, y0, z0, y1, z1){
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', TEJA3);
    const n = Math.round((x1 - x0) / 0.24), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const a = x0 + i * w + 0.02, b = x0 + (i + 1) * w - 0.03, m = (a + b) / 2;
      const c = i % 3 === 0 ? TEJA2 : TEJA;
      cuad([a, y0 + 0.01, z0], [m, y0 + 0.08, z0], [m, y1 + 0.08, z1], [a, y1 + 0.01, z1], 'liso', c);
      cuad([m, y0 + 0.08, z0], [b, y0 + 0.01, z0], [b, y1 + 0.01, z1], [m, y1 + 0.08, z1], 'liso', i % 2 ? TEJA : TEJA2);
    }
  }
  // main body
  tejado(0, 6.95, 5.5, 1.0, 7.5, 7.5);
  tejado(0, 6.95, 5.5, 16.0, 7.5, 7.5);
  caja(0, 6.95, 7.46, 7.62, 7.38, 7.62, 'liso', TEJA2);
  // recessed right body
  tejado(6.8, 9.6, 5.0, 3.9, 6.6, 8.5);
  tejado(6.8, 9.6, 5.0, 16.0, 6.6, 8.5);
  caja(6.8, 9.6, 6.56, 6.72, 8.38, 8.62, 'liso', TEJA2);
  // gables
  cuad([0.01, 5.45, 1.6], [0.01, 7.48, 7.5], [0.01, 5.45, 15.6], [0.01, 5.1, 8], 'liso', BLANCO);
  cuad([6.81, 5.45, 1.6], [6.81, 7.48, 7.5], [6.81, 5.45, 15.6], [6.81, 5.1, 8], 'liso', BLANCO);
  cuad([9.59, 5.0, 4.4], [9.59, 6.58, 8.5], [9.59, 5.0, 15.6], [9.59, 4.7, 9], 'liso', BLANCO);
  // eaves
  caja(0, 6.95, 5.4, 5.5, 1.0, 1.08, 'liso', MADERA);
  caja(6.8, 9.6, 4.9, 5.0, 3.9, 3.98, 'liso', MADERA);
  for (let x = 0.2; x < 6.8; x += 0.6) caja(x, x + 0.08, 5.4, 5.5, 1.08, 1.62, 'liso', MADERA);
  for (let x = 7.0; x < 9.5; x += 0.6) caja(x, x + 0.08, 4.92, 5.02, 3.98, 4.42, 'liso', MADERA);

  // low lean-to roofs behind the mural wall
  tejado(0, 6.8, H, 0.02, 3.6, 1.62);
  tejado(6.8, 9.6, H, 2.87, 3.6, 4.42);
  cuad([6.79, H, 0.1], [6.79, 3.6, 1.62], [6.79, H, 1.62], [6.79, 3.15, 0.8], 'liso', BLANCO);
  cuad([0.01, H, 0.1], [0.01, 3.6, 1.62], [0.01, H, 1.62], [0.01, 3.15, 0.8], 'liso', BLANCO);

  // ---------- upper floor windows ----------
  function ventanaRoja(a0, a1, y0, y1, p, nx){
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VID, marco: ROJO, grosor: 0.1, saliente: 0.1, nx: nx, ny: 2});
    caja(a0 - 0.1, a1 + 0.1, y0 - 0.1, y0, p - 0.18, p + 0.02, 'liso', ROJO);
    caja(a0 - 0.06, a1 + 0.06, y1, y1 + 0.08, p - 0.12, p + 0.02, 'liso', ROJO);
    caja(a0, a0 + 0.1, y0 - 0.22, y0 - 0.1, p - 0.12, p + 0.02, 'liso', ROJO);
    caja(a1 - 0.1, a1, y0 - 0.22, y0 - 0.1, p - 0.12, p + 0.02, 'liso', ROJO);
  }
  ventanaRoja(0.25, 2.25, 3.85, 5.15, 1.6, 4);
  ventanaRoja(3.3, 5.5, 3.85, 5.15, 1.6, 4);
  ventanaRoja(6.95, 7.75, 3.85, 4.8, 4.4, 2);
  ventanaRoja(8.2, 9.4, 3.85, 4.8, 4.4, 3);
  // downpipe
  caja(6.55, 6.64, 3.5, 5.5, 1.5, 1.61, 'liso', 0xe6e6e2);

  // rear windows
  rejilla(0.5, 6.4, 3.8, 5.0, 3, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 15.6, {vidrio: VID, marco: ROJO, nx: 3}), {margenX: 0.35, margenY: 0});
  ventana('fondo', 7.4, 9.0, 3.8, 4.8, 15.6, {vidrio: VID, marco: ROJO, nx: 3});

  // ---------- mural ----------
  function elipse(cx, cy, rx, ry, z, color, n){
    n = n || 12;
    for (let i = 0; i < n; i += 2){
      const q = k => { const t = Math.PI * 2 * k / n; return [cx + rx * Math.cos(t), cy + ry * Math.sin(t), z]; };
      cuad([cx, cy, z], q(i), q(i + 1), q(i + 2), 'liso', color);
    }
  }
  function mancha(cx, cy, r, z, color){
    elipse(cx, cy, r * 0.55, r * 0.55, z, color, 12);
    for (let k = 0; k < 7; k++){
      const t = k * Math.PI * 2 / 7 + 0.3, c = Math.cos(t), s = Math.sin(t), w = r * 0.13;
      const e = r * 0.85;
      cuad([cx - s * w, cy + c * w, z], [cx + s * w, cy - c * w, z],
           [cx + c * e + s * w, cy + s * e - c * w, z], [cx + c * e - s * w, cy + s * e + c * w, z], 'liso', color);
      elipse(cx + c * e, cy + s * e, r * 0.17, r * 0.17, z - 0.002, color, 8);
    }
  }
  function puzle(x0, x1, z, filas){
    const nf = filas.length, h = H / nf;
    filas.forEach((fila, r) => {
      const w = (x1 - x0) / fila.length, y0 = H - (r + 1) * h;
      fila.forEach((c, i) => {
        const a = x0 + i * w;
        pano('frente', a, a + w, y0, y0 + h, z - 0.01, 'ladrillo', c);
        if (i < fila.length - 1){
          const dir = (i + r) % 2 ? 1 : -1;
          elipse(a + w + dir * 0.13, y0 + h * 0.5, 0.17, 0.16, z - 0.018, dir > 0 ? c : fila[i + 1], 10);
        }
        if (r < nf - 1){
          const dir = (i + r) % 2 ? 1 : -1;
          elipse(a + w * 0.5, y0 + dir * 0.13, 0.16, 0.17, z - 0.022, dir > 0 ? filas[r + 1][i] : c, 10);
        }
      });
    });
  }
  puzle(0, 6.8, ZA, [
    [AMA, VERDE, FUC, AZUL, NAR, AMA, VERDEO],
    [VERDE, NAR, ROSA, AMA, VERDE, NAR, NAR],
    [AMA, ROSA, ROSA, VERDE, MOR, LIMA, VERDE]
  ]);
  puzle(6.8, 9.6, ZB, [
    [VERDEO, VERDE, VERDEO],
    [NAR, AMA, AZUL],
    [VERDE, NAR, VERDE]
  ]);
  // return wall
  const ret = [VERDE, AZUL, AMA, NAR, MOR, VERDE, LIMA, ROSA, NAR];
  for (let r = 0; r < 3; r++) for (let i = 0; i < 3; i++)
    pano('der', 0.1 + i * 0.95, 0.1 + (i + 1) * 0.95, r * H / 3, (r + 1) * H / 3, 6.815, 'ladrillo', ret[r * 3 + i]);

  const L1 = ZA - 0.03, L2 = ZA - 0.037, L3 = ZA - 0.044, L4 = ZA - 0.051;
  // splashes
  mancha(0.52, 2.67, 0.42, L1, ROSA);
  mancha(6.15, 2.65, 0.52, L1, MOR);
  mancha(4.3, 0.88, 0.52, L1, AZUL);
  elipse(4.65, 1.5, 0.13, 0.2, L1, AZUL, 10);
  elipse(6.55, 1.65, 0.1, 0.2, L1, 0x8fc3dd, 10);
  // Minnie: body, ears, head, bow
  elipse(1.75, 0.6, 0.95, 0.55, L1, ROSA, 16);
  for (let k = 0; k < 6; k++) elipse(1.1 + k * 0.26, 0.42 + (k % 2) * 0.35, 0.07, 0.07, L2, 0xf0d5dc, 8);
  elipse(3.3, 2.42, 0.42, 0.36, L1, NEGRO, 14);
  elipse(1.95, 2.3, 0.82, 0.72, L1, NEGRO, 18);
  elipse(1.72, 2.12, 0.55, 0.52, L2, CREMA, 16);
  elipse(1.6, 2.38, 0.14, 0.25, L3, 0xf2f0ec, 10);
  elipse(1.92, 2.38, 0.14, 0.25, L3, 0xf2f0ec, 10);
  elipse(1.62, 2.32, 0.06, 0.13, L4, NEGRO, 8);
  elipse(1.9, 2.32, 0.06, 0.13, L4, NEGRO, 8);
  elipse(1.7, 2.05, 0.14, 0.09, L3, NEGRO, 10);
  elipse(1.75, 1.82, 0.24, 0.1, L3, 0x9c2430, 10);
  elipse(2.72, 2.88, 0.36, 0.27, L2, FUC, 12);
  elipse(3.4, 2.92, 0.4, 0.23, L2, ROSA, 12);
  elipse(3.06, 2.88, 0.14, 0.16, L3, 0xa52a58, 10);

  // arched openings with bars
  function arco(x0, x1, barra, borde){
    const y0 = 1.03, ys = 1.55, yt = 2.12, cx = (x0 + x1) / 2, rx = (x1 - x0) / 2, ry = yt - ys;
    const zv = ZA - 0.055, n = 12;
    pano('frente', x0, x1, y0, ys, zv, 'vidrio', VID);
    const q = (k, e) => { const t = Math.PI * k / n; return [cx + (rx + e) * Math.cos(t), ys + (ry + e) * Math.sin(t), zv - (e ? 0.004 : 0)]; };
    for (let i = 0; i < n; i += 2) cuad([cx, ys, zv], q(i, 0), q(i + 1, 0), q(i + 2, 0), 'vidrio', VID);
    for (let i = 0; i < n; i++) cuad(q(i, -0.02), q(i + 1, -0.02), q(i + 1, 0.06), q(i, 0.06), 'liso', borde);
    caja(x0 - 0.05, x0 + 0.02, y0, ys, 0.02, ZA, 'liso', borde);
    caja(x1 - 0.02, x1 + 0.05, y0, ys, 0.02, ZA, 'liso', borde);
    caja(x0 - 0.05, x1 + 0.05, y0 - 0.06, y0, 0.0, ZA, 'liso', borde);
    for (let i = 1; i < 10; i++){
      const x = x0 + (x1 - x0) * i / 10, d = (x - cx) / rx;
      caja(x - 0.012, x + 0.012, y0, ys + ry * Math.sqrt(1 - d * d), 0.005, 0.03, 'metal', barra);
    }
    caja(x0, x1, 1.27, 1.3, 0.005, 0.035, 'metal', barra);
    caja(x0, x1, 1.62, 1.65, 0.005, 0.035, 'metal', barra);
  }
  arco(0.1, 1.3, 0xa84a55, 0x7c3038);
  arco(2.45, 3.75, 0xc9cfc8, 0x54705a);
  arco(4.95, 6.25, 0x9a3a30, 0x6e2a26);

  // ---------- entrance gate with Pluto ----------
  const G1 = ZB - 0.03, G2 = ZB - 0.037, G3 = ZB - 0.044, G4 = ZB - 0.051;
  for (let i = 0; i <= 6; i++){
    const x = 7.72 + i * 0.3;
    caja(x, x + 0.018, 0.05, 2.5, ZB - 0.028, ZB, 'metal', 0x6b5a2c);
  }
  caja(7.68, 9.58, 2.48, 2.54, ZB - 0.05, ZB, 'metal', 0x5a4a28);
  elipse(8.85, 0.6, 0.55, 0.42, G1, 0xc98328, 14);
  elipse(8.85, 1.1, 0.3, 0.6, G2, 0xd9932e, 14);
  elipse(8.55, 0.3, 0.24, 0.12, G3, 0xe0a044, 10);
  elipse(9.15, 0.3, 0.24, 0.12, G3, 0xe0a044, 10);
  elipse(8.55, 2.1, 0.12, 0.33, G1, NEGRO, 10);
  elipse(9.2, 2.05, 0.12, 0.33, G1, NEGRO, 10);
  elipse(8.87, 2.05, 0.25, 0.34, G2, 0xd9932e, 12);
  elipse(8.79, 2.2, 0.07, 0.13, G3, 0xf2f0ec, 8);
  elipse(8.95, 2.2, 0.07, 0.13, G3, 0xf2f0ec, 8);
  elipse(8.87, 1.94, 0.16, 0.1, G3, NEGRO, 10);
  elipse(8.87, 1.76, 0.09, 0.13, G3, 0xb8343c, 8);
  pano('frente', 8.63, 9.09, 1.58, 1.65, G4, 'liso', 0x3a7a3c);
  mancha(7.3, 1.45, 0.35, G1, AZUL);
  // wall sign
  caja(7.65, 9.58, 2.58, 3.14, ZB - 0.07, ZB, 'liso', 0x3a3420);
  aviso('frente', 7.68, 9.55, 2.86, 3.11, ZB - 0.08, 'GIMNASIO', {fondo: 0xd8c24a, tinta: 0x1c1a16});
  aviso('frente', 7.68, 9.55, 2.61, 2.86, ZB - 0.08, 'LOMAS DEL VALLE', {fondo: 0xd8c24a, tinta: 0x1c1a16});
  // house number plate
  pano('frente', 7.2, 7.5, 2.8, 2.92, ZB - 0.035, 'liso', 0xe8e8e4);

  // ---------- banner ----------
  caja(1.0, 5.95, 4.25, 6.0, 0.6, 0.66, 'liso', 0xa9cfd6);
  [1.1, 3.45, 5.8].forEach(x => {
    caja(x, x + 0.05, 3.3, 4.3, 0.61, 0.66, 'metal', 0xcfd2d2);
    caja(x, x + 0.05, 4.7, 4.75, 0.64, 1.62, 'metal', 0xb0b4b4);
  });
  const ZL = 0.585;
  aviso('frente', 1.1, 4.4, 5.6, 5.95, ZL, 'Gimnasio', {fondo: 0xa9cfd6, tinta: 0xc0202c});
  aviso('frente', 1.1, 4.4, 5.22, 5.6, ZL, 'Lomas Del Valle', {fondo: 0xa9cfd6, tinta: 0xc0202c});
  aviso('frente', 1.1, 4.4, 4.98, 5.22, ZL, 'Preescolar y Primaria', {fondo: 0xb4d3b0, tinta: 0xb89a1c});
  aviso('frente', 1.1, 4.4, 4.74, 4.98, ZL, '315 392 4891 - 253 4687', {fondo: 0xb9d6b4, tinta: 0x24303a});
  pano('frente', 1.0, 5.95, 4.25, 4.62, ZL, 'liso', 0x7fae3e);
  for (let k = 0; k < 7; k++)
    elipse(1.4 + k * 0.68, 4.5 + (k % 2) * 0.1, 0.1, 0.1, ZL - 0.01, [0xd873a0, 0xe6c23a, 0x5a9a3c][k % 3], 8);
  elipse(5.2, 5.53, 0.36, 0.36, ZL, 0x2b3a5c, 16);
  elipse(5.2, 5.53, 0.27, 0.27, ZL - 0.008, 0xd2b04a, 14);
  elipse(5.2, 5.5, 0.15, 0.17, ZL - 0.016, 0x8a4a3a, 10);
  aviso('frente', 4.5, 5.9, 4.9, 5.1, ZL, 'Educación Personalizada', {fondo: 0xb4d3b0, tinta: 0x25506a});
  aviso('frente', 4.5, 5.9, 4.7, 4.9, ZL, 'Inglés Intensivo', {fondo: 0xb4d3b0, tinta: 0x25506a});

  // ---------- TV antenna on the ridge ----------
  caja(4.78, 4.82, 7.5, 8.6, 7.48, 7.52, 'metal', 0x6a6c6e);
  caja(4.4, 5.2, 8.35, 8.38, 7.48, 7.52, 'metal', 0x6a6c6e);
  for (let k = 0; k < 5; k++)
    caja(4.42 + k * 0.18, 4.44 + k * 0.18, 8.35, 8.38, 7.25, 7.75, 'metal', 0x6a6c6e);
}
