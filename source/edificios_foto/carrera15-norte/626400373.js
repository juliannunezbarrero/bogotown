export const medidas = { ancho: 17.1, fondo: 26.5, alto: 19.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0.1, R = 17.0;
  const BL = 0xe4e4e2, BL2 = 0xd3d4d3, MARM = 0xd9d9d8, GRIS = 0x9b9da0;
  const MARCO = 0x2b2927, VID = 0x50575b, OSC = 0x242628;
  const AZUL = 0x14308f, AMAR = 0xf2b92c;
  const PISO = 1.35, BAJO = 4.2, TOPE = 16.7;

  // box with an underside
  function vol(x0, x1, y0, y1, z0, z1, m, c){
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  }

  // ---------- Main volumes (with both light wells) ----------
  vol(L, R, BAJO, TOPE, 0.25, 12.8, 'liso', BL);
  caja(L, R, 0, BAJO, 1.6, 12.8, 'liso', BL2);
  caja(L, 14.0, 0, TOPE, 12.8, 13.7, 'liso', BL);
  caja(4.3, 14.0, 0, TOPE, 13.7, 16.7, 'liso', BL);
  caja(L, 14.0, 0, TOPE, 16.7, 17.6, 'liso', BL);
  caja(L, R, 0, TOPE, 17.6, 26.4, 'liso', BL);

  // ---------- Front bands: windows sit recessed between them ----------
  const filas = [6.0, 8.7, 11.4, 14.1], HV = 1.25;
  const XA = 0.45, XB = 16.7;
  vol(L, R, BAJO, filas[0], 0, 0.25, 'liso', BL);
  for (let i = 0; i < 4; i++){
    const y1 = filas[i] + HV;
    const sig = i < 3 ? filas[i + 1] : TOPE;
    vol(L, R, y1, sig, 0, 0.25, 'liso', BL);
    caja(L, XA, filas[i], y1, 0, 0.25, 'liso', BL);
    caja(XB, R, filas[i], y1, 0, 0.25, 'liso', BL);
    vol(L, R, filas[i] - 0.17, filas[i] - 0.03, -0.12, 0, 'liso', 0xeeeeec);
  }
  vol(L, R, TOPE - 0.14, TOPE, -0.12, 0, 'liso', 0xeeeeec);

  // ---------- Window rhythm: wide panes separated by narrow casements ----------
  const f = [0, 0.022, 0.2, 0.234, 0.36, 0.387, 0.42, 0.548, 0.577, 0.607, 0.776, 0.97, 1];
  const X = k => XA + (XB - XA) * f[k];
  const tonos = [
    { 1: 0x48606b, 3: 0x92989a, 6: 0x5d6b62, 9: 0x8d979b, 10: 0x35506a },
    { 1: 0xa3b0b0, 3: 0x3d4c60, 6: 0x565f66, 9: 0x3d4c60, 10: 0x565f66 },
    { 1: 0x8f9c9d, 3: 0x5b4a4a, 6: 0x5b4a4c, 9: 0x5b4c50, 10: 0x625f60 },
    { 1: 0x6a6b69, 3: 0x5e5c58, 6: 0x66645f, 9: 0x625c55, 10: 0x5e5c57 }
  ];
  for (let i = 0; i < 4; i++){
    for (let k = 0; k < 12; k++){
      ventana('frente', X(k), X(k + 1), filas[i], filas[i] + HV, 0.25,
        { vidrio: tonos[i][k] || VID, marco: MARCO, grosor: 0.05, saliente: 0.07 });
    }
  }
  // Open casements on the third office floor
  [7, 8].forEach(k => {
    cuad([X(k), filas[2] + 0.06, 0.2], [X(k) + 0.16, filas[2] + 0.06, -0.2],
         [X(k) + 0.16, filas[2] + HV - 0.06, -0.2], [X(k), filas[2] + HV - 0.06, 0.2], 'vidrio', 0x3a3a3a);
  });

  // Posters on the glass
  const PZ = 0.17;
  function cartel(i, k, m0, m1, h0, h1, t, fondo, tinta){
    const a = X(k), w = X(k + 1) - X(k);
    aviso('frente', a + w * m0, a + w * m1, filas[i] + h0, filas[i] + h1, PZ, t, { fondo, tinta });
  }
  cartel(0, 1, 0.12, 0.92, 0.35, 0.9, 'Central de Arrendamientos', 0x48606b, 0xc9d2d5);
  cartel(0, 3, 0.08, 0.92, 0.2, 1.12, 'ARRIENDA TU PROPIEDAD', 0xb4b8b6, 0x596066);
  cartel(0, 9, 0.05, 0.95, 0.25, 1.05, 'Seguro de Arrendamiento', 0xa9b1b3, 0x3b628c);
  cartel(0, 10, 0.2, 0.75, 0.3, 0.8, 'ZURICH', 0x35506a, 0xc4ced8);
  cartel(1, 3, 0.12, 0.88, 0.3, 0.8, 'ZURICH', 0x3d4c60, 0xc4ced8);
  cartel(1, 6, 0.08, 0.92, 0.4, 0.9, 'Central de Arrendamientos', 0x565f66, 0xb9c1c5);
  cartel(1, 9, 0.2, 0.8, 0.3, 0.8, 'ZURICH', 0x3d4c60, 0xc4ced8);
  cartel(1, 10, 0.12, 0.8, 0.4, 0.9, 'Central de Arrendamientos', 0x565f66, 0xb9c1c5);
  cartel(2, 6, 0.1, 0.95, 0.4, 0.8, 'Casa Magaly', 0x5b4a4c, 0xbdb6b6);
  cartel(2, 9, 0.08, 0.88, 0.45, 0.9, 'Casa Magaly', 0x5b4c50, 0xf0eeee);
  cartel(3, 3, 0.2, 0.75, 0.3, 0.85, 'SE ARRIENDA', 0xb39a55, 0x8a3f2c);
  cartel(3, 6, 0.32, 0.65, 0.4, 0.8, 'OFICINA', 0xa8a498, 0x66625a);
  cartel(3, 9, 0.08, 0.93, 0.12, 1.08, 'VENDO OFICINA 300 M²', 0xd2b25a, 0xb0372a);
  cartel(3, 10, 0.03, 0.72, 0.15, 1.08, '312 417 4552', 0xd0bb5c, 0x2c2a26);

  // ---------- Relief letters: R . T . II ----------
  const LC = 0x33383a, ly = 15.72, lh = 0.6;
  const bl = (x0, x1, y0, y1) => vol(x0, x1, ly + y0, ly + y1, -0.08, 0, 'liso', LC);
  bl(6.12, 6.42, 0, 0.1);
  bl(6.2, 6.36, 0.1, lh);
  bl(6.12, 6.2, lh - 0.1, lh);
  bl(6.36, 6.8, lh - 0.1, lh);
  bl(6.36, 6.8, 0.25, 0.35);
  bl(6.72, 6.9, 0.32, lh - 0.07);
  cuad([6.5, ly + 0.26, -0.07], [6.7, ly + 0.26, -0.07], [7.0, ly, -0.07], [6.78, ly, -0.07], 'liso', LC);
  bl(7.33, 7.47, 0, 0.14);
  bl(7.85, 8.65, lh - 0.13, lh);
  bl(7.85, 7.95, lh - 0.26, lh - 0.13);
  bl(8.55, 8.65, lh - 0.26, lh - 0.13);
  bl(8.17, 8.33, 0.1, lh - 0.13);
  bl(8.05, 8.45, 0, 0.1);
  bl(8.95, 9.09, 0, 0.14);
  [9.5, 10.05].forEach(x => {
    bl(x, x + 0.48, 0, 0.1);
    bl(x, x + 0.48, lh - 0.1, lh);
    bl(x + 0.15, x + 0.33, 0.1, lh - 0.1);
  });

  // ---------- Steps ----------
  const N = 8, rh = PISO / N;
  for (let i = 0; i < N; i++){
    const z0 = -1.5 + i * 0.25;
    caja(3.5, R, 0, rh * (i + 1), z0, i === N - 1 ? 1.6 : z0 + 0.25, 'concreto', i % 2 ? 0xa3a5a7 : 0xadafb1);
  }
  [3.56, 16.9].forEach(x => {
    for (let i = 0; i < 4; i++){
      const z = -1.4 + i * 0.5, y = rh * (i * 2 + 1);
      caja(x, x + 0.05, y, y + 0.9, z, z + 0.05, 'metal', 0xa9adb0);
    }
    [0.45, 0.86].forEach(h => {
      cuad([x + 0.025, rh + h, -1.4], [x + 0.025, rh * 7 + h, 0.12],
           [x + 0.025, rh * 7 + h + 0.06, 0.12], [x + 0.025, rh + h + 0.06, -1.4], 'metal', 0xa9adb0);
    });
  });

  // ---------- Ground floor ----------
  // Left: bank window above the basement garage opening
  vol(L, 3.5, PISO, BAJO, 0.3, 1.6, 'liso', BL);
  caja(L, 0.9, 0, PISO, 0.3, 1.6, 'liso', BL);
  pano('frente', 0.9, 3.5, 0, PISO, 1.57, 'liso', 0x17181a);
  for (let i = 0; i < 6; i++) caja(0.9, 3.5, 0.1 + i * 0.2, 0.14 + i * 0.2, 1.5, 1.57, 'metal', 0x3a3c3e);
  ventana('frente', 0.55, 3.2, 1.65, 3.95, 0.3, { vidrio: 0x7d8a8d, marco: 0x8b8f91, nx: 2 });
  cuad([0.65, 2.3, 0.22], [1.0, 2.7, 0.22], [0.65, 3.1, 0.22], [0.65, 2.7, 0.22], 'liso', AMAR);
  aviso('frente', 1.95, 3.1, 2.5, 2.85, 0.22, 'Banco Pichincha', { fondo: 0x7d8a8d, tinta: 0xf0f0ee });

  // Marble pillars
  [[3.5, 4.05], [9.85, 10.95], [12.65, 13.85], [16.7, R]].forEach(c =>
    caja(c[0], c[1], PISO, BAJO, 0.3, 1.6, 'liso', MARM));
  // Side door, grey shutter and main entrance
  ventana('frente', 4.1, 5.0, PISO, 3.75, 1.6, { vidrio: 0x59645f, marco: 0x8f9290, nx: 2 });
  aviso('frente', 5.15, 5.6, 3.0, 3.2, 1.57, '100-55', { fondo: BL2, tinta: 0x333333 });
  caja(5.75, 7.7, PISO, 4.0, 1.52, 1.6, 'metal', GRIS);
  for (let i = 1; i < 9; i++) pano('frente', 5.75, 7.7, PISO + i * 0.29, PISO + i * 0.29 + 0.03, 1.51, 'liso', 0x7f8184);
  aviso('frente', 6.5, 6.85, 3.45, 3.75, 1.5, 'P', { fondo: 0xe8c832, tinta: 0x222222 });
  ventana('frente', 7.8, 9.8, PISO, 3.9, 1.6, { vidrio: 0x33302e, marco: 0x1e1d1c, nx: 3, ny: 2 });
  // Zurich door and shop window
  ventana('frente', 10.95, 12.65, PISO, 3.95, 1.6, { vidrio: 0x3c4548, marco: 0x24282b, nx: 3 });
  caja(11.8, 11.84, 2.0, 2.9, 1.45, 1.6, 'metal', 0xc0c4c6);
  caja(13.85, 16.7, PISO, BAJO, 0.6, 1.6, 'liso', 0x1d1f22);
  ventana('frente', 13.85, 16.7, PISO, 4.1, 0.6, { vidrio: 0x23272c, marco: 0x17181a, nx: 2 });
  aviso('frente', 14.0, 15.2, 2.35, 2.75, 0.52, 'Central de Arrendamientos', { fondo: 0x23272c, tinta: 0xffffff });
  aviso('frente', 15.35, 16.6, 2.35, 2.75, 0.52, 'Seguro de Arrendamiento', { fondo: 0x23272c, tinta: 0xffffff });

  // ---------- Signs ----------
  vol(L, 7.7, 4.3, 5.35, -0.18, 0, 'liso', AMAR);
  cuad([5.9, 4.3, -0.19], [6.9, 4.3, -0.19], [7.7, 5.35, -0.19], [6.7, 5.35, -0.19], 'liso', 0xe9a52a);
  cuad([6.9, 4.3, -0.19], [7.7, 4.3, -0.19], [7.7, 5.35, -0.19], [7.69, 5.34, -0.19], 'liso', 0xdf9527);
  pano('frente', 0.4, 0.95, 4.55, 5.1, -0.2, 'liso', 0x2d2a26);
  cuad([0.5, 4.7, -0.21], [0.72, 4.7, -0.21], [0.85, 4.98, -0.21], [0.63, 4.98, -0.21], 'liso', AMAR);
  aviso('frente', 1.1, 5.8, 4.5, 5.15, -0.2, 'BANCO PICHINCHA', { fondo: AMAR, tinta: 0x2d2a26 });

  vol(10.25, R, 4.2, 5.65, -0.25, 0, 'liso', AZUL);
  const cx = 11.0, cy = 4.93, r = 0.56;
  for (let i = 0; i < 10; i++){
    const p = j => { const t = (i * 2 + j) * Math.PI / 10; return [cx + r * Math.cos(t), cy + r * Math.sin(t), -0.27]; };
    cuad([cx, cy, -0.27], p(0), p(1), p(2), 'liso', 0xffffff);
  }
  pano('frente', cx - 0.3, cx + 0.3, cy + 0.2, cy + 0.32, -0.285, 'liso', AZUL);
  pano('frente', cx - 0.3, cx + 0.3, cy - 0.32, cy - 0.2, -0.285, 'liso', AZUL);
  cuad([cx - 0.3, cy - 0.2, -0.285], [cx - 0.1, cy - 0.2, -0.285],
       [cx + 0.3, cy + 0.2, -0.285], [cx + 0.1, cy + 0.2, -0.285], 'liso', AZUL);
  aviso('frente', 11.8, 15.0, 4.5, 5.36, -0.27, 'ZURICH', { fondo: AZUL, tinta: 0xffffff });
  aviso('frente', 15.4, 16.85, 4.65, 5.2, -0.27, 'Compañía de Seguros', { fondo: AZUL, tinta: 0xffffff });
  // Small lamp between the signs
  vol(8.95, 9.05, 4.85, 5.1, -0.1, 0, 'metal', 0x222222);

  // ---------- Glazed penthouse ----------
  const PX0 = 0.2, PX1 = 16.9, PY = 18.3, PF = 6;
  caja(PX0, PX1, TOPE, PY, 0.15, PF, 'liso', 0x3b3b3d);
  const pc = [PX0, 0.6, 2.05, 4.0, 5.65, 6.15, 7.8, 9.5, 9.95, 11.6, 14.2, PX1];
  for (let i = 0; i < pc.length - 1; i++){
    ventana('frente', pc[i], pc[i + 1], TOPE + 0.03, PY - 0.05, 0.15,
      { vidrio: i % 3 === 1 ? 0x5a5856 : 0x4b4b4b, marco: 0x232326, grosor: 0.05 });
  }
  aviso('frente', 10.5, 11.2, 17.1, 17.55, 0.07, 'VENDO', { fondo: 0x8f8a76, tinta: 0x4a463c });
  rejilla(0.2, PF - 0.05, TOPE + 0.03, PY - 0.05, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, PX0, { vidrio: 0x4d4e4f, marco: 0x232326, grosor: 0.05 });
    ventana('der', a0, a1, y0, y1, PX1, { vidrio: 0x5a584f, marco: 0x232326, grosor: 0.05 });
  }, { margenX: 0, margenY: 0 });
  rejilla(0.6, 16.5, TOPE + 0.2, PY - 0.15, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, PF, { vidrio: 0x4d4e4f, marco: 0x232326 });
  }, { margenX: 0.1, margenY: 0 });
  vol(PX0 - 0.05, PX1 + 0.05, PY - 0.03, PY + 0.06, 0.05, PF + 0.05, 'metal', 0x2e2d33);
  for (let i = 0; i < 8; i++){
    const x = PX0 + 0.15 + i * 2.07;
    techo(x, x + 1.92, 0.25, PF - 0.2, PY + 0.08, 'vidrio', 0x55585a);
  }

  // Raised central lantern
  const QY = 19.2;
  caja(5.8, 9.9, PY, QY, 0.5, 4, 'liso', 0x444446);
  rejilla(5.8, 9.9, PY + 0.08, QY - 0.03, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.5, { vidrio: 0x77766c, marco: 0x2a2930, grosor: 0.05 });
    ventana('fondo', a0, a1, y0, y1, 4, { vidrio: 0x66675f, marco: 0x2a2930, grosor: 0.05 });
  }, { margenX: 0, margenY: 0 });
  ventana('izq', 0.5, 4, PY + 0.08, QY - 0.03, 5.8, { vidrio: 0x66675f, marco: 0x2a2930, nx: 3 });
  ventana('der', 0.5, 4, PY + 0.08, QY - 0.03, 9.9, { vidrio: 0x66675f, marco: 0x2a2930, nx: 3 });
  vol(5.7, 10.0, QY - 0.02, QY + 0.1, 0.35, 4.1, 'metal', 0x34304c);
  caja(6.55, 6.75, QY, 19.72, 0.8, 1.0, 'metal', 0x5a3a38);
  vol(6.49, 6.81, 19.7, 19.9, 0.74, 1.06, 'metal', 0x4a3030);

  // ---------- Rear roof: finish, parapets, stair head ----------
  const G = 0x8f908d, y2 = TOPE + 0.02;
  techo(L, R, PF, 12.8, y2, 'concreto', G);
  techo(L, 14.0, 12.8, 13.7, y2, 'concreto', G);
  techo(4.3, 14.0, 13.7, 16.7, y2, 'concreto', G);
  techo(L, 14.0, 16.7, 17.6, y2, 'concreto', G);
  techo(L, R, 17.6, 26.4, y2, 'concreto', G);
  const pr = (a, b, c, d) => caja(a, b, TOPE, TOPE + 0.6, c, d, 'liso', BL);
  pr(L, L + 0.15, PF, 13.7);
  pr(L, 4.45, 13.55, 13.7);
  pr(4.3, 4.45, 13.7, 16.7);
  pr(L, 4.45, 16.7, 16.85);
  pr(L, L + 0.15, 16.85, 26.4);
  pr(R - 0.15, R, PF, 12.8);
  pr(13.85, R, 12.65, 12.8);
  pr(13.85, 14.0, 12.8, 17.6);
  pr(13.85, R, 17.6, 17.75);
  pr(R - 0.15, R, 17.75, 26.4);
  pr(L, R, 26.25, 26.4);
  caja(6.8, 11.2, TOPE, 19.1, 12.5, 16.8, 'liso', BL2);
  vol(6.7, 11.3, 19.1, 19.25, 12.4, 16.9, 'concreto', 0x9a9a97);
  ventana('fondo', 9.6, 10.5, TOPE + 0.05, 18.75, 16.8, { vidrio: 0x4a4f52, marco: 0x55585a });
  ventana('frente', 7.6, 10.4, 17.6, 18.5, 12.5, { vidrio: VID, marco: MARCO, nx: 3 });

  // ---------- Rear facade and light wells (side walls are blank party walls) ----------
  const alturas = [2.0].concat(filas);
  alturas.forEach((y, i) => {
    rejilla(0.7, 16.4, y, y + 1.3, 5, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 26.4, { vidrio: VID, marco: MARCO, nx: 3 });
    }, { margenX: 0.2, margenY: 0 });
    if (i > 0) caja(L, R, y - 0.17, y - 0.03, 26.4, 26.48, 'liso', 0xeeeeec);
    ventana('izq', 14.2, 16.2, y, y + 1.3, 4.3, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('der', 13.6, 16.8, y, y + 1.3, 14.0, { vidrio: VID, marco: MARCO, nx: 3 });
    ventana('fondo', 14.7, 16.4, y, y + 1.3, 12.8, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('frente', 14.7, 16.4, y, y + 1.3, 17.6, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('fondo', 1.0, 3.4, y, y + 1.3, 13.7, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('frente', 1.0, 3.4, y, y + 1.3, 16.7, { vidrio: VID, marco: MARCO, nx: 2 });
  });
}
