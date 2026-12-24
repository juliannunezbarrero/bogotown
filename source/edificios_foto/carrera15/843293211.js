export const medidas = { ancho: 20.2, fondo: 30.2, alto: 18.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x7b838a, LISO = 0x8b9299, JUNTA = 0x535b63, CLARO = 0xbcbfc0;
  const AZUL = 0x34495f, AZUL2 = 0x263849, NEGRO = 0x171b1f, VID = 0x46565f, VOSC = 0x2a343c;
  const BLANCO = 0xeef0f0;
  const W = 3.2; // recessed main wall plane
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- Rear body, following the slanted right boundary ----------
  cuad([19.9, 0, 5], [17.25, 0, 30.1], [17.25, 17, 30.1], [19.9, 17, 5], 'concreto', 0xa3a7a9);
  pano('fondo', 0.41, 17.25, 0, 17, 30.1, 'concreto', 0xa3a7a9);
  pano('izq', 1.2, 30.1, 0, 17, 0.41, 'concreto', CLARO);
  cuad([0.42, 16.5, 5], [19.9, 16.5, 5], [17.25, 16.5, 30.1], [0.42, 16.5, 30.1], 'concreto', 0x85888a);

  // ---------- Front layer, with real openings ----------
  caja(0.45, 11.2, 0, 16.2, W, 5, 'liso', GRIS);
  caja(17.2, 19.9, 0, 16.2, W, 5, 'liso', GRIS);
  caja(11.2, 17.2, 13.5, 16.2, W, 5, 'liso', GRIS);
  caja(11.2, 17.2, 3.9, 4.7, W, 5, 'liso', LISO);
  caja(11.2, 17.2, 10.1, 11, W, 3.8, 'liso', LISO);
  caja(11.2, 17.2, 4.7, 13.5, 3.8, 5, 'liso', NEGRO);
  caja(11.2, 13.5, 0, 3.9, 4, 5, 'liso', NEGRO);
  caja(13.5, 14.2, 0, 3.9, 2.95, 5, 'liso', LISO);
  soffit(11.2, 17.2, W, 5, 3.9, 0x5b6167);
  soffit(11.2, 17.2, W, 3.8, 10.1, 0x5b6167);
  soffit(11.2, 17.2, W, 3.8, 13.5, 0x5b6167);

  // Horizontal siding joints
  for (let i = 1; i < 41; i++) {
    const y = i * 0.4;
    if (y > 16.1) break;
    pano('frente', 2.55, 4.2, y, y + 0.045, W - 0.015, 'liso', JUNTA);
    pano('frente', 9.3, 10.95, y, y + 0.045, W - 0.015, 'liso', JUNTA);
    pano('frente', 17.45, 19.1, y, y + 0.045, W - 0.015, 'liso', JUNTA);
    if (y > 13.8) pano('frente', 10.95, 17.45, y, y + 0.045, W - 0.015, 'liso', JUNTA);
  }

  // Smooth projecting surround of the right-hand window bay
  caja(10.95, 11.2, 0, 13.75, W - 0.1, W, 'liso', LISO);
  caja(17.2, 17.45, 0, 13.75, W - 0.1, W, 'liso', LISO);
  caja(11.2, 17.2, 13.5, 13.75, W - 0.1, W, 'liso', LISO);
  caja(11.2, 17.2, 10.1, 11, W - 0.1, W, 'liso', LISO);
  caja(11.2, 17.2, 3.9, 4.7, W - 0.25, W, 'liso', LISO);
  soffit(11.2, 17.2, W - 0.25, W, 3.9, 0x5b6167);
  soffit(11.2, 17.2, W - 0.1, W, 10.1, 0x5b6167);

  // Upper window and large showroom window
  ventana('frente', 11.2, 17.2, 11, 13.5, 3.8, {vidrio: 0x3e5162, marco: NEGRO, grosor: 0.1, nx: 3, ny: 1});
  ventana('frente', 11.2, 17.2, 8.1, 10.1, 3.8, {vidrio: VOSC, marco: NEGRO, nx: 4, ny: 1});
  ventana('frente', 11.2, 17.2, 4.7, 7.05, 3.8, {vidrio: VOSC, marco: NEGRO, nx: 4, ny: 1});
  caja(11.2, 17.2, 7.05, 8.1, 3.68, 3.8, 'liso', 0x22344a);
  aviso('frente', 12.1, 16.6, 7.1, 8.05, 3.65, 'BRUNATI', {fondo: 0x22344a, tinta: 0xffffff});
  caja(11.5, 16.9, 5, 6.95, 3.7, 3.8, 'liso', 0x15191c);
  aviso('frente', 11.6, 16.8, 6.05, 6.9, 3.67, 'PAGUE TODO', {fondo: 0x15191c, tinta: 0xf2f2f2});
  aviso('frente', 11.6, 16.8, 5.05, 6.0, 3.67, 'LA MITAD EL ALMACÉN', {fondo: 0x15191c, tinta: 0xf2f2f2});

  // Ground floor: outlet entrance and garage
  ventana('frente', 11.2, 13.5, 0.15, 3.8, 4, {vidrio: VOSC, marco: NEGRO, grosor: 0.1, nx: 3, ny: 1});
  caja(11.6, 13.1, 2.85, 3.5, 3.85, 4, 'liso', 0x30353a);
  aviso('frente', 11.6, 13.1, 2.85, 3.5, 3.83, 'ZONA OUTLET', {fondo: 0x30353a, tinta: 0xffffff});
  caja(13.5, 14.2, 3.15, 4.15, 2.86, 2.95, 'liso', NEGRO);
  aviso('frente', 13.5, 14.2, 3.15, 4.15, 2.84, 'ZONA OUTLET', {fondo: 0x20262c, tinta: 0xffffff});
  pano('frente', 14.2, 17.2, 0, 3.9, 4.96, 'liso', 0x15181a);
  pano('frente', 14.2, 17.2, 3.3, 3.9, 4.9, 'liso', 0x3b4045);
  caja(14.2, 14.35, 0, 3.3, 4.8, 5, 'metal', 0xa5aaad);
  caja(17.05, 17.2, 0, 3.3, 4.8, 5, 'metal', 0xa5aaad);
  caja(1.5, 13.5, 0, 0.15, 2.4, W, 'concreto', 0xa7a8a5);

  // ---------- Left fin and stairwell windows ----------
  caja(0.45, 1.5, 0, 10.7, 1.2, W, 'concreto', 0x969b9f);
  caja(0.22, 1.52, 10.7, 16.2, 1.15, W, 'liso', AZUL);
  soffit(0.22, 1.52, 1.15, W, 10.7, AZUL2);
  const niveles = [[0.3, 3.3], [4.5, 6.9], [7.9, 10.2], [11.1, 13], [13.7, 15.6]];
  for (const n of niveles) {
    ventana('frente', 1.6, 2.45, n[0], n[1], W, {vidrio: VOSC, marco: NEGRO, nx: 1, ny: 2});
  }

  // ---------- Right fin ----------
  caja(19.1, 20.1, 0, 16.2, 2.4, W, 'concreto', 0x858c92);

  // Vertical promotional banner
  caja(17.65, 18.95, 6.2, 13.6, W - 0.08, W, 'liso', 0xe4e4e2);
  const zb = W - 0.1;
  aviso('frente', 17.7, 18.9, 11.6, 12.2, zb, 'BASE CAMA', {fondo: 0xe4e4e2, tinta: 0x222222});
  aviso('frente', 17.7, 18.9, 10.6, 11.55, zb, '$799', {fondo: 0xe4e4e2, tinta: 0xd9572b});
  aviso('frente', 17.7, 18.9, 7.7, 8.3, zb, 'SOFA CAMA', {fondo: 0xe4e4e2, tinta: 0x222222});
  aviso('frente', 17.7, 18.9, 6.7, 7.65, zb, '$2199', {fondo: 0xe4e4e2, tinta: 0xd9572b});
  pano('frente', 17.75, 18.85, 12.3, 13.4, zb, 'liso', 0x55585b);
  pano('frente', 17.75, 18.85, 8.5, 10.4, zb, 'liso', 0x64676a);

  // ---------- Projecting glass tower ----------
  caja(4.2, 9.3, 0, 0.4, 0.62, W, 'concreto', 0xa9abaa);
  caja(4.2, 9.3, 0.4, 10.9, 0.75, W, 'liso', NEGRO);
  ventana('frente', 4.2, 9.3, 0.4, 10.9, 0.75, {vidrio: VID, marco: NEGRO, grosor: 0.13, saliente: 0.09, nx: 3, ny: 7});
  ventana('izq', 0.75, W, 0.4, 10.9, 4.2, {vidrio: VID, marco: NEGRO, grosor: 0.12, nx: 2, ny: 7});
  ventana('der', 0.75, W, 0.4, 10.9, 9.3, {vidrio: VID, marco: NEGRO, grosor: 0.12, nx: 2, ny: 7});

  // ---------- Blue box with the B logo ----------
  const BX0 = 3.85, BX1 = 9.5, BY0 = 10.9, BY1 = 15.8, BZ = 0.1;
  caja(BX0, BX1, BY0, BY1, BZ, W, 'liso', 0x35506d);
  soffit(BX0, BX1, BZ, W, BY0, 0x202e3d);
  const linea = (x0, y0, x1, y1) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * 0.018, ny = dx / l * 0.018, z = BZ - 0.015;
    cuad([x0 - nx, y0 - ny, z], [x1 - nx, y1 - ny, z], [x1 + nx, y1 + ny, z], [x0 + nx, y0 + ny, z], 'liso', 0x27405a);
  };
  const cw = (BX1 - BX0 - 0.1) / 4, ch = (BY1 - BY0 - 0.1) / 3;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
    const x = BX0 + 0.05 + i * cw, y = BY0 + 0.05 + j * ch;
    if ((i + j) % 2) {
      linea(x, y, x + cw, y + ch);
      linea(x, y + ch * 0.5, x + cw * 0.5, y + ch);
    } else {
      linea(x, y + ch, x + cw, y);
      linea(x + cw * 0.5, y + ch, x + cw, y + ch * 0.5);
    }
    if (i) linea(x, y, x, y + ch);
    if (j) linea(x, y, x + cw, y);
  }
  // Letter B in relief
  const LZ = -0.14, lx = 5.85, t = 0.4;
  caja(lx, lx + 0.42, 12.2, 14.5, LZ, BZ, 'liso', BLANCO);
  const lobulo = (y0, y1, xc) => {
    const R = (y1 - y0) / 2, r = R - t, yc = (y0 + y1) / 2, N = 8;
    caja(lx + 0.42, xc, y0, y0 + t, LZ, BZ, 'liso', BLANCO);
    caja(lx + 0.42, xc, y1 - t, y1, LZ, BZ, 'liso', BLANCO);
    soffit(lx, xc, LZ, BZ, y0, 0xc4c8ca);
    for (let k = 0; k < N; k++) {
      const a = -Math.PI / 2 + Math.PI * k / N, b = -Math.PI / 2 + Math.PI * (k + 1) / N;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      const oa = [xc + R * ca, yc + R * sa], ob = [xc + R * cb, yc + R * sb];
      const ia = [xc + r * ca, yc + r * sa], ib = [xc + r * cb, yc + r * sb];
      cuad([ia[0], ia[1], LZ], [oa[0], oa[1], LZ], [ob[0], ob[1], LZ], [ib[0], ib[1], LZ], 'liso', BLANCO);
      cuad([oa[0], oa[1], LZ], [oa[0], oa[1], BZ], [ob[0], ob[1], BZ], [ob[0], ob[1], LZ], 'liso', 0xd0d4d6);
      cuad([ia[0], ia[1], LZ], [ia[0], ia[1], BZ], [ib[0], ib[1], BZ], [ib[0], ib[1], LZ], 'liso', 0xc4c8ca);
    }
  };
  lobulo(12.2, 13.56, 6.82);
  lobulo(13.18, 14.5, 6.74);

  // ---------- Overhanging blue crown ----------
  caja(0.22, 20.1, 16.2, 17.4, 1.15, W, 'liso', AZUL);
  caja(0.22, 19.9, 16.2, 17.4, W, 5, 'liso', AZUL);
  soffit(0.22, 20.1, 1.15, W, 16.2, 0x596069);
  for (let i = 1; i < 14; i++) {
    const x = 0.22 + i * 1.42;
    pano('frente', x, x + 0.03, 16.2, 17.4, 1.135, 'liso', AZUL2);
  }
  // Openwork parapet with folded triangular panels
  baranda('frente', 0.27, 20.05, 17.4, 1.22, {alto: 0.8, color: 0x3d4d5d, cada: 0.25});
  baranda('izq', 1.22, 10.4, 17.4, 0.3, {alto: 0.8, color: 0x3d4d5d, cada: 0.3});
  for (let i = 0; i < 13; i++) {
    const x = 0.35 + i * 1.5, c = i % 3 === 1 ? AZUL : 0xaab2b8;
    const d = i % 2 ? 0.75 : 0.15;
    cuad([x, 17.4, 1.27], [x + 1.1, 17.4, 1.27], [x + d + 0.25, 18.12, 1.27], [x + d, 18.12, 1.27], 'metal', c);
  }

  // ---------- Left side: blue cladding, billboard and sign ----------
  caja(0.22, 0.45, 10.7, 17.4, W, 10.5, 'liso', AZUL);
  cuad([0.22, 10.7, W], [0.45, 10.7, W], [0.45, 10.7, 10.5], [0.22, 10.7, 10.5], 'liso', AZUL2);
  caja(0.13, 0.22, 12.7, 16.9, 2.3, 9.3, 'liso', 0xc6cbce);
  pano('izq', 2.4, 9.2, 12.8, 14, 0.115, 'liso', 0x9da4a9);
  pano('izq', 3, 7, 13.4, 14.5, 0.1, 'liso', 0x7f8a94);
  pano('izq', 3, 7, 14.5, 15.1, 0.1, 'liso', 0x929ca5);
  aviso('izq', 3.6, 6, 15.5, 16.5, 0.1, '14%', {fondo: 0xc6cbce, tinta: 0xe08a5a});
  aviso('izq', 2.2, 7, 11.1, 12.4, 0.2, 'BRUNATI', {fondo: AZUL, tinta: 0xf2f4f5});
  for (const y of [3.7, 7.2, 10.4, 13.6]) {
    pano('izq', y > 10.6 ? 10.5 : 1.2, 30.1, y, y + 0.04, 0.4, 'liso', 0x808485);
  }
  for (const z of [6.2, 12.5, 18.5, 24.5]) {
    pano('izq', z, z + 0.04, 0, z < 10.5 ? 10.7 : 17, 0.4, 'liso', 0x909495);
  }

  // ---------- Back facade ----------
  for (const n of [[4.8, 6.6], [8.2, 10], [11.6, 13.4]]) {
    for (let i = 0; i < 4; i++) {
      const x = 1.8 + i * 3.8;
      ventana('fondo', x, x + 2.4, n[0], n[1], 30.1, {vidrio: VID, marco: 0x30353a, nx: 2, ny: 1});
    }
  }
  pano('fondo', 7.2, 10.2, 0, 3, 30.13, 'metal', 0x6b7176);

  // ---------- Roof equipment ----------
  caja(3, 7.5, 16.5, 18.2, 15, 20, 'concreto', 0x989c9e);
  pano('frente', 4.6, 5.5, 16.55, 18.05, 14.97, 'metal', 0x4a5056);
  caja(10, 12, 16.5, 17.7, 13, 14.6, 'metal', 0xa8adb0);
  caja(12.8, 14.8, 16.5, 17.7, 13, 14.6, 'metal', 0xa8adb0);
  caja(9.5, 13.5, 16.5, 16.9, 20, 24, 'metal', 0x747a7f);
}
