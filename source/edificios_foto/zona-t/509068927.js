export const medidas = { ancho: 13.5, fondo: 9.3, alto: 7.56 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x29292c, NEGRO2 = 0x222225, MARCO = 0x141416, LADR = 0x2b2b2f;
  const KRAFT = 0x9b8369, PIEDRA = 0xa89878;
  const R = 13.3, B = 9.2;
  const h = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };

  // ---------- Massing ----------
  caja(0.4, R, 0, 6.2, 1.0, B, 'liso', NEGRO);
  caja(0.02, R, 6.2, 7.0, 0, B, 'liso', NEGRO);
  // front layer, leaving the entrance recess open
  caja(0.4, 5.9, 0, 3.1, 0, 1.0, 'liso', NEGRO);
  caja(7.4, R, 0, 3.1, 0, 1.0, 'liso', NEGRO);
  caja(0.4, R, 3.1, 6.2, 0, 1.0, 'liso', NEGRO);

  // ---------- Parapet and roof ----------
  caja(0.02, R, 7.0, 7.5, 0, 0.2, 'liso', NEGRO);
  caja(0.02, R, 7.0, 7.5, B - 0.2, B, 'liso', NEGRO);
  caja(0.02, 0.22, 7.0, 7.5, 0.2, B - 0.2, 'liso', NEGRO);
  caja(R - 0.2, R, 7.0, 7.5, 0.2, B - 0.2, 'liso', NEGRO);
  caja(0, R + 0.03, 7.5, 7.56, -0.04, 0.24, 'metal', 0x3a3a3e);
  caja(0, R + 0.03, 7.5, 7.56, B - 0.24, B + 0.03, 'metal', 0x3a3a3e);
  caja(0, 0.25, 7.5, 7.56, 0.24, B - 0.24, 'metal', 0x3a3a3e);
  caja(R - 0.23, R + 0.03, 7.5, 7.56, 0.24, B - 0.24, 'metal', 0x3a3a3e);
  techo(0.22, R - 0.2, 0.2, B - 0.2, 7.02, 'concreto', 0x77777a);
  caja(5.4, 7.6, 7.0, 7.3, 4.2, 6.2, 'metal', 0x55565a);
  techo(5.5, 7.5, 4.3, 6.1, 7.32, 'vidrio', 0x7d8f99);
  caja(10.2, 11.2, 7.0, 7.48, 6.6, 7.4, 'metal', 0x9a9c9c);

  // ---------- Stone wall on the left end ----------
  caja(0.15, 0.6, 0, 6.2, -0.12, 5.4, 'concreto', PIEDRA);
  const tonos = [0xb9a987, 0xa8977a, 0xc6b897, 0x9b8b70, 0xb39a6c, 0xcabfa5, 0x8f836d, 0xb8a47c];
  const filas = 16, alt = 6.2 / filas;
  const vz0 = 3.9, vz1 = 4.65, vy0 = 1.5, vy1 = 2.3;
  let n = 1;
  for (let j = 0; j < filas; j++) {
    const y0 = j * alt + 0.015, y1 = (j + 1) * alt - 0.015;
    let z = -0.12;
    while (z < 5.38) {
      n++;
      let z1 = z + 0.28 + h(n) * 0.5;
      if (z1 > 5.15) z1 = 5.4;
      const tapa = z < vz1 + 0.08 && z1 > vz0 - 0.08 && y0 < vy1 + 0.08 && y1 > vy0 - 0.08;
      if (!tapa) {
        const s = 0.03 + h(n + 300) * 0.05;
        caja(0.15 - s, 0.15, y0, y1, z + 0.012, z1 - 0.012, 'concreto', tonos[Math.floor(h(n + 700) * 8) % 8]);
      }
      z = z1;
    }
    // narrow stone edge seen from the main street
    const c = 0.28 + h(j + 50) * 0.2;
    caja(0.15, c - 0.01, y0, y1, -0.16 - h(j + 90) * 0.03, -0.12, 'concreto', tonos[Math.floor(h(j + 20) * 8) % 8]);
    caja(c + 0.01, 0.6, y0, y1, -0.16 - h(j + 130) * 0.03, -0.12, 'concreto', tonos[Math.floor(h(j + 160) * 8) % 8]);
  }
  ventana('izq', vz0, vz1, vy0, vy1, 0.15, {vidrio: 0x2f363b, marco: 0x1b1b1c, grosor: 0.05, saliente: 0.1, nx: 3, ny: 3});

  // ---------- Black brick centre of the main facade ----------
  caja(5.4, 8.1, 3.1, 6.2, -0.04, 0, 'ladrillo', LADR);
  caja(5.25, 5.9, 0.3, 3.1, -0.04, 0, 'ladrillo', LADR);
  caja(7.4, 7.7, 0.3, 3.1, -0.04, 0, 'ladrillo', LADR);

  // ---------- Upper box-framed windows ----------
  const caja2 = (a0, a1, y0, y1) => {
    const g = 0.1, s = -0.28;
    caja(a0, a1, y0, y0 + g, s, 0, 'metal', MARCO);
    caja(a0, a1, y1 - g, y1, s, 0, 'metal', MARCO);
    caja(a0, a0 + g, y0 + g, y1 - g, s, 0, 'metal', MARCO);
    caja(a1 - g, a1, y0 + g, y1 - g, s, 0, 'metal', MARCO);
  };
  caja2(0.85, 5.35, 4.5, 6.05);
  // pale roller blind behind the left two thirds
  ventana('frente', 0.95, 3.85, 4.6, 5.95, -0.05, {vidrio: 0xb4b8b5, marco: MARCO, grosor: 0.04, saliente: 0.03, nx: 2});
  ventana('frente', 3.85, 5.25, 4.6, 5.95, -0.05, {vidrio: 0x56616a, marco: MARCO, grosor: 0.04, saliente: 0.03});
  pano('frente', 0.95, 5.25, 4.6, 5.95, -0.02, 'liso', MARCO);
  caja2(8.15, 12.85, 4.5, 6.05);
  ventana('frente', 8.25, 12.75, 4.6, 5.95, -0.05, {vidrio: 0x5a6670, marco: MARCO, grosor: 0.04, saliente: 0.03, nx: 3});
  pano('frente', 8.25, 12.75, 4.6, 5.95, -0.02, 'liso', MARCO);

  // ---------- Shopfronts covered with kraft paper ----------
  const local = (a0, a1, partes) => {
    const y0 = 0.32, y1 = 3.05, g = 0.07;
    pano('frente', a0, a1, y0, y1, -0.02, 'liso', KRAFT);
    caja(a0, a1, y0, y0 + g, -0.08, 0, 'metal', MARCO);
    caja(a0, a1, y1 - g, y1, -0.08, 0, 'metal', MARCO);
    caja(a0, a0 + g, y0 + g, y1 - g, -0.08, 0, 'metal', MARCO);
    caja(a1 - g, a1, y0 + g, y1 - g, -0.08, 0, 'metal', MARCO);
    const w = (a1 - a0) / partes;
    for (let i = 0; i < partes; i++) {
      // subtle tone changes and creases in the paper
      pano('frente', a0 + i * w + 0.08, a0 + (i + 1) * w - 0.03, y0 + 0.09, y1 - 0.09, -0.03, 'liso', i % 2 ? 0xa38b70 : 0x968066);
      if (i > 0) pano('frente', a0 + i * w - 0.012, a0 + i * w + 0.012, y0 + g, y1 - g, -0.035, 'liso', 0x857059);
    }
    pano('frente', a0 + 0.1, a1 - 0.1, 1.72, 1.74, -0.036, 'liso', 0x8a755d);
  };
  local(0.7, 5.25, 4);
  local(7.7, 12.2, 4);

  // ---------- Recessed entrance ----------
  caja(5.9, 7.4, 0, 0.3, 0, 1.0, 'concreto', 0x4a4a4c);
  pano('frente', 5.9, 7.4, 0.3, 3.1, 0.98, 'liso', 0x19181a);
  ventana('frente', 6.0, 6.95, 0.3, 2.95, 0.97, {vidrio: 0x25292d, marco: 0x1a1718, grosor: 0.08, saliente: 0.05});
  caja(6.8, 6.84, 1.1, 1.75, 0.86, 0.93, 'metal', 0x8c8c8c);
  caja(7.05, 7.4, 0.3, 3.1, 0.9, 1.0, 'liso', 0x4c3a30);
  caja(7.34, 7.4, 0.3, 3.1, -0.05, 0.9, 'liso', 0x4c3a30);
  caja(5.9, 5.95, 0.3, 3.1, -0.05, 0.9, 'metal', MARCO);

  // plinth and entrance step
  caja(0.6, 5.9, 0, 0.3, -0.12, 0, 'concreto', 0x3d3d40);
  caja(7.4, R, 0, 0.3, -0.12, 0, 'concreto', 0x3d3d40);
  caja(0.6, R, 0, 0.14, -0.7, -0.12, 'concreto', 0x58585a);
  caja(5.9, 7.4, 0.14, 0.3, -0.4, 0, 'concreto', 0x4a4a4c);

  // ---------- Left side, dark glazed rear part ----------
  ventana('izq', 5.65, 8.9, 0.3, 3.0, 0.4, {vidrio: 0x46545a, marco: MARCO, grosor: 0.08, saliente: 0.07, nx: 4, ny: 3});
  ventana('izq', 5.75, 8.7, 4.3, 5.95, 0.4, {vidrio: 0x5c6a72, marco: MARCO, grosor: 0.08, saliente: 0.1, nx: 3});
  caja(0.25, 0.4, 3.15, 3.35, 5.4, B, 'metal', NEGRO2);
  caja(0.2, 0.4, 0, 0.25, 5.4, B, 'concreto', 0x4a4a4c);

  // ---------- Right side: mostly blank wall with service door ----------
  caja(R, R + 0.06, 0, 2.6, 0.9, 2.1, 'metal', MARCO);
  pano('der', 1.0, 2.0, 0.08, 2.5, R + 0.07, 'liso', 0x323236);
  caja(R + 0.06, R + 0.12, 1.0, 1.3, 1.85, 1.9, 'metal', 0x9a9a9a);
  ventana('der', 5.2, 6.8, 4.6, 5.8, R, {vidrio: 0x4d5a62, marco: MARCO, nx: 2});

  // ---------- Back ----------
  rejilla(1.0, 12.7, 4.4, 5.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: 0x4d5a62, marco: MARCO, nx: 2});
  }, {margenX: 0.6, margenY: 0.05});
  ventana('fondo', 2.0, 4.4, 1.1, 2.7, B, {vidrio: 0x46545a, marco: MARCO, nx: 2});
  ventana('fondo', 9.0, 11.4, 1.1, 2.7, B, {vidrio: 0x46545a, marco: MARCO, nx: 2});
  caja(6.1, 7.2, 0, 2.4, B, B + 0.05, 'metal', 0x38383c);
}
