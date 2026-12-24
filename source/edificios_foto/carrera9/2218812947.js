export const medidas = { ancho: 82.7, fondo: 44.0, alto: 32.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0x6a6e76, PIEDRA2 = 0x5f636b, BANDA = 0xb4b2ab, MARCO = 0x2a2e33;
  const VID = 0x3f5870, VIDC = 0x6f90ad, ALU = 0x8b939a;
  const OXIDO = 0x5e2d27, OXIDO2 = 0x6b352d, OXOSC = 0x3b201d, ACERO = 0x77645e;

  // ---------- GREY STONE BUILDING ----------
  const GX0 = 36.5, GX1 = 79.7, ZF = 9.0, ZW = 9.5, ZB = 32;
  caja(GX0, GX1, 0, 28.9, ZW, ZB, 'concreto', PIEDRA);
  caja(27.5, GX0, 0, 9.3, ZW, ZB, 'concreto', PIEDRA);
  techo(GX0 + 0.6, GX1 - 0.6, ZW + 0.6, ZB - 0.6, 28.94, 'concreto', 0x8d8c88);

  // stone piers between real recessed openings
  function fila(y0, y1, xa, xb, huecos, antepecho, yPilar) {
    let x = xa;
    for (let i = 0; i <= huecos.length; i++) {
      const fin = i < huecos.length ? huecos[i][0] : xb;
      if (fin - x > 0.03) caja(x, fin, y0, yPilar || y1, ZF, ZW, 'concreto', i % 2 ? PIEDRA2 : PIEDRA);
      if (i < huecos.length) {
        const a = huecos[i][0], b = huecos[i][1];
        ventana('frente', a, b, y0, y1, ZW, { vidrio: VID, marco: MARCO, grosor: 0.09, nx: b - a > 1.9 ? 2 : 1 });
        if (antepecho) caja(a, b, y0 + 0.75, y0 + 0.84, ZW - 0.16, ZW, 'metal', MARCO);
        x = b;
      }
    }
  }
  const X = (px, s) => GX0 + ((px - 620) / s + 455) / 20.25;
  const conv = (lista, s) => lista.map(v => [X(v[0], s), X(v[1], s)]);

  const planta1 = conv([[215,248],[278,298],[330,352],[380,430],[465,510],[540,565],[597,620],[650,675],[705,727],[780,805],[838,890],[922,950],[980,1005]], 1.02);
  fila(0.5, 6.2, GX0, GX1, planta1, false);
  fila(6.75, 10.2, GX0, GX1, conv([[188,216],[293,333],[545,567],[598,620],[648,673],[703,725],[927,943],[975,998]], 0.987), true);
  fila(10.75, 14.1, GX0, GX1, conv([[232,267],[297,340],[572,620],[648,697],[937,988]], 0.963), true);
  fila(14.65, 17.9, GX0, GX1, conv([[208,238],[262,275],[305,322],[350,385],[415,445],[475,520],[548,571],[600,621],[648,672],[700,720],[930,978]], 0.94), true);
  const altas = conv([[256,287],[315,331],[577,621],[648,671],[700,719],[907,919],[947,970]], 0.91);
  fila(18.45, 21.7, GX0, GX1, altas, true);
  fila(22.1, 25.5, GX0, GX1, altas, true);
  caja(GX0, GX1, 21.7, 22.1, ZF + 0.12, ZW, 'concreto', 0x9a9a96);
  const ultima = conv([[332,368],[555,577],[603,622],[648,695],[914,958]], 0.878);
  fila(26.05, 28.6, GX0, GX1, ultima, true, 29.7);
  caja(GX0, GX1, 28.6, 28.9, ZF + 0.1, ZW, 'concreto', BANDA);

  // pale concrete bands
  [6.2, 10.2, 14.1, 17.9, 25.5].forEach(y => {
    caja(GX0, GX1 + 0.04, y, y + 0.55, ZF - 0.06, ZW, 'concreto', BANDA);
    caja(GX1, GX1 + 0.05, y, y + 0.55, ZW, 12, 'concreto', BANDA);
    caja(GX0, GX1, y, y + 0.55, ZB, ZB + 0.06, 'concreto', BANDA);
  });
  caja(27.5, GX1, 0, 0.5, ZF - 0.12, ZW, 'concreto', 0x85868a);

  // open crown frame, with sky gaps
  caja(GX0, GX1, 29.7, 30.3, ZF - 0.04, ZW, 'concreto', 0x9c9c97);
  caja(GX0, GX1, 29.7, 30.3, ZB - 0.5, ZB, 'concreto', 0x9c9c97);
  caja(GX1 - 0.5, GX1, 29.7, 30.3, ZW, ZB - 0.5, 'concreto', 0x9c9c97);
  caja(GX0, GX0 + 0.5, 29.7, 30.3, ZW, ZB - 0.5, 'concreto', 0x9c9c97);
  for (let i = 0; i <= 10; i++) {
    const x = GX0 + i * (GX1 - GX0 - 1) / 10;
    caja(x, x + 1, 28.9, 29.7, ZB - 0.5, ZB, 'concreto', PIEDRA);
  }
  for (let i = 1; i <= 5; i++) {
    const z = ZF + i * 3.9;
    caja(GX1 - 0.5, GX1, 28.9, 29.7, z, z + 1, 'concreto', PIEDRA);
    caja(GX0, GX0 + 0.5, 28.9, 29.7, z, z + 1, 'concreto', PIEDRA);
  }

  // shopfront details: entrance door, red shop panel, wall lamps
  const e = planta1[0];
  caja(e[0], e[1], 2.9, 3.05, ZW - 0.2, ZW, 'metal', ALU);
  caja((e[0] + e[1]) / 2 - 0.05, (e[0] + e[1]) / 2 + 0.05, 0.5, 2.9, ZW - 0.2, ZW, 'metal', ALU);
  for (let i = 1; i < planta1.length; i++) {
    const v = planta1[i];
    caja(v[0], v[1], 4.1, 4.2, ZW - 0.16, ZW, 'metal', MARCO);
    if (i % 2) caja(v[1] + 0.5, v[1] + 0.68, 4.2, 4.6, ZF - 0.16, ZF, 'metal', 0x25282c);
  }
  caja(planta1[10][0] + 0.1, planta1[10][1] - 0.1, 4.25, 6.1, ZW - 0.2, ZW, 'liso', 0x7c2029);

  // wall under the red volume, with the logo
  fila(0.5, 6.2, 27.5, GX0, [[33.2, 35.6]], false);
  fila(6.75, 9.3, 27.5, GX0, [[33.2, 35.6]], true);
  caja(27.45, GX0, 6.2, 6.75, ZF - 0.06, ZW, 'concreto', BANDA);
  caja(33.2, 35.6, 3.6, 3.72, ZW - 0.16, ZW, 'metal', MARCO);
  function emblema(cx, y, w, h, z, color) {
    for (let i = 0; i < 4; i++) {
      const a = y + i * h / 4, b = a + h / 4;
      const d = i % 2 ? 0.12 * w : 0;
      for (let k = -1; k <= 1; k += 2) {
        const x0 = cx + k * (0.08 * w + d), x1 = cx + k * (0.38 * w + d);
        cuad([x0, a, z], [x1, a + h * 0.07, z], [x1, b, z], [x0, b - h * 0.08, z], 'liso', color);
      }
    }
  }
  caja(29.3, 31.1, 3.75, 5.6, ZF - 0.05, ZF, 'concreto', PIEDRA);
  emblema(30.2, 3.8, 1.7, 1.75, ZF - 0.08, 0xc8502c);
  aviso('frente', 28.5, 31.9, 2.75, 3.65, ZF - 0.03, 'UNIVERSIDAD EL BOSQUE', { fondo: PIEDRA, tinta: 0x1f5a38 });
  aviso('frente', 35.8, 37.6, 2.9, 3.6, ZF - 0.03, 'AK. 9 No. 131A-02', { fondo: PIEDRA, tinta: 0x24272b });

  // ---------- GLASS BOXES ----------
  function vidriera(x0, x1, y0, y1, z0, z1, pisos, nx, nz, caras, juntas) {
    caja(x0, x1, y0, y1, z0, z1, 'vidrio', VID);
    caja(x0 - 0.08, x1 + 0.08, y0 - 0.3, y0, z0 - 0.08, z1, 'concreto', 0x8f908c);
    caja(x0 - 0.08, x1 + 0.08, y1, y1 + 0.25, z0 - 0.08, z1, 'concreto', 0xa1a19c);
    const s = 0.06, g = 0.045;
    const alto = (y1 - y0) / pisos;
    caras.forEach(c => {
      const fr = c === 'frente' || c === 'fondo';
      const a0 = fr ? x0 : z0, a1 = fr ? x1 : z1, n = fr ? nx : nz;
      const p = c === 'frente' ? z0 : c === 'fondo' ? z1 : c === 'izq' ? x0 : x1;
      const out = c === 'frente' || c === 'izq' ? -1 : 1;
      const lo = Math.min(p, p + out * s), hi = Math.max(p, p + out * s);
      const barra = (a, b, ya, yb, col) => fr ? caja(a, b, ya, yb, lo, hi, 'metal', col) : caja(lo, hi, ya, yb, a, b, 'metal', col);
      for (let i = 0; i <= n; i++) {
        const m = Math.min(a1 - g, Math.max(a0 + g, a0 + i * (a1 - a0) / n));
        barra(m - g, m + g, y0, y1, ALU);
      }
      for (let j = 0; j < pisos; j++) {
        const y = y0 + j * alto;
        pano(c, a0, a1, y + 0.08, y + 0.9, p + out * 0.015, 'vidrio', VIDC);
        const gr = juntas.indexOf(j) >= 0 ? 0.16 : 0.05;
        barra(a0, a1, y, y + gr * 2, gr > 0.1 ? 0xb9bcbb : ALU);
        barra(a0, a1, y + 0.88, y + 0.96, ALU);
        barra(a0, a1, y + 0.48, y + 0.53, 0x5d666e);
        barra(a0, a1, y + alto - 0.34, y + alto - 0.28, ALU);
      }
    });
  }
  const tres = ['frente', 'izq', 'der'];
  vidriera(45.6, 55.0, 6.8, 14.9, 7.2, ZW, 2, 5, 2, tres, []);
  vidriera(45.6, 55.0, 19.1, 30.3, 7.2, ZW, 3, 5, 2, tres, []);
  vidriera(64.3, 73.8, 6.8, 30.5, 7.2, ZW, 6, 5, 2, tres, [3, 4]);
  // tilted-open sashes
  [[50.9, 12.9], [64.6, 17.0], [70.2, 17.0]].forEach(v => {
    inclinado(v[0], v[0] + 1.8, v[1], 6.85, v[1] + 0.6, 7.15, 'vidrio', 0x2c3d4d);
    caja(v[0], v[0] + 1.8, v[1] + 0.56, v[1] + 0.64, 7.1, 7.2, 'metal', MARCO);
  });
  // glazed volume on the right side
  vidriera(GX1, 82.55, 6.8, 29.2, 12, 30, 6, 2, 9, ['frente', 'der', 'fondo'], []);

  // right side ground floor and stone corner
  for (let i = 0; i < 5; i++) {
    const z = 12.4 + i * 3.7;
    ventana('der', z, z + 2.6, 0.5, 5.8, GX1, { vidrio: VID, marco: MARCO, nx: 2, ny: 2 });
  }
  // back of the grey building
  const niveles = [[1.0, 5.6], [7.3, 9.9], [11.3, 13.8], [15.2, 17.6], [18.9, 21.4], [22.4, 25.1], [26.5, 28.5]];
  niveles.forEach((n, j) => {
    for (let i = 0; i < 11; i++) {
      const x = GX0 + 1.1 + i * 3.85, w = (i + j) % 3 === 0 ? 1.3 : 2.2;
      ventana('fondo', x, x + w, n[0], n[1], ZB, { vidrio: VID, marco: MARCO });
    }
  });

  // roof plant
  caja(38.5, 46.5, 28.9, 31.8, 18, 26, 'concreto', 0x9b9d9e);
  caja(38.3, 46.7, 31.8, 32.0, 17.8, 26.2, 'concreto', 0x85878a);
  ventana('frente', 39.5, 45.5, 30.2, 31.4, 18, { vidrio: VID, marco: ALU, nx: 4 });
  caja(52, 60, 28.9, 29.5, 17, 25, 'metal', ALU);
  techo(52.2, 59.8, 17.2, 24.8, 29.53, 'vidrio', VIDC);
  for (let i = 0; i < 3; i++) caja(65 + i * 3.6, 67.2 + i * 3.6, 28.9, 30.2, 20, 22.4, 'metal', 0xa5a8a8);

  // ---------- RED MESH VOLUME ----------
  const RW = 36.5, RY0 = 9.3, RY1 = 26.5, HP = 4.3;
  caja(0.7, 35.8, RY0, RY1, 0.7, 43.3, 'liso', OXOSC);
  caja(0.1, 36.4, RY0, RY0 + 0.4, 0.1, 43.9, 'liso', 0xcfccc5);
  for (let j = 1; j <= 4; j++) {
    const y = RY0 + j * HP;
    caja(0.1, 36.4, y - 0.4, y, 0.1, 43.9, 'metal', 0x4a2722);
  }
  techo(0.8, 35.7, 0.8, 43.2, RY1 + 0.03, 'concreto', 0x8a8985);

  // glazing behind the mesh
  for (let j = 0; j < 4; j++) {
    const y0 = RY0 + j * HP + 0.9, y1 = y0 + 2.6;
    for (let i = 0; i < 12; i++) {
      const x = 1.3 + i * 2.85;
      pano('frente', x, x + 1.9, y0, y1, 0.66, 'vidrio', 0x4d6070);
      pano('fondo', x, x + 1.9, y0, y1, 43.34, 'vidrio', 0x4d6070);
    }
    for (let i = 0; i < 14; i++) {
      const z = 1.4 + i * 2.98;
      pano('izq', z, z + 2, y0, y1, 0.66, 'vidrio', 0x4d6070);
      if (z + 2 < 9 || z > 32) pano('der', z, z + 2, y0, y1, 35.84, 'vidrio', 0x4d6070);
    }
  }

  // perforated screen: fine vertical strips with gaps
  function malla(cara, a0, a1, p, lleno) {
    const n = Math.round((a1 - a0) / 0.5), m = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const a = a0 + i * m;
      pano(cara, a, a + m * lleno, RY0 - 0.15, RY1, p, 'metal', i % 5 < 2 ? OXIDO2 : OXIDO);
    }
  }
  malla('frente', 0.05, 36.45, 0.06, 0.74);
  malla('fondo', 0.05, 36.45, 43.94, 0.74);
  malla('izq', 0.05, 43.95, 0.06, 0.74);
  malla('der', 0.05, 8.9, 36.44, 0.86);
  malla('der', 32.2, 43.95, 36.44, 0.8);

  // steel truss: posts, rails and diagonals
  function celosia(eje, a0, a1, p, n) {
    const P = (a, y) => eje === 'x' ? [a, y, p] : [p, y, a];
    const w = (a1 - a0) / n;
    const c = (a, b, ya, yb, col) => cuad(P(a, ya), P(b, ya), P(b, yb), P(a, yb), 'metal', col);
    for (let i = 0; i <= n; i++) {
      const a = Math.min(a1 - 0.28, a0 + i * w);
      c(a, a + 0.28, RY0, RY1, 0x6a4a43);
    }
    for (let j = 0; j <= 8; j++) {
      const y = RY0 + j * HP / 2;
      const g = j % 2 ? 0.05 : 0.13;
      c(a0, a1, Math.max(RY0 - 0.12, y - g), Math.min(RY1, y + g), j % 2 ? 0x4c2621 : 0x70463d);
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) {
      const a = a0 + i * w, b = a + w, y = RY0 + j * HP, t = 0.36;
      if ((i + j) % 2) cuad(P(a, y), P(a, y + t), P(b, y + HP), P(b, y + HP - t), 'metal', ACERO);
      else cuad(P(a, y + HP), P(a, y + HP - t), P(b, y), P(b, y + t), 'metal', ACERO);
    }
  }
  celosia('x', 0.05, 36.45, 0.03, 6);
  celosia('x', 0.05, 36.45, 43.97, 6);
  celosia('z', 0.05, 43.95, 0.03, 7);
  celosia('z', 0.05, 8.9, 36.47, 2);
  celosia('z', 32.2, 43.95, 36.47, 2);

  // light metal crown
  baranda('frente', 0.1, 36.4, RY1, 0.15, { alto: 0.8, color: 0xa9a7a2, cada: 1.2 });
  baranda('izq', 0.1, 43.9, RY1, 0.15, { alto: 0.8, color: 0xa9a7a2, cada: 1.2 });
  baranda('der', 0.1, 43.9, RY1, 36.35, { alto: 0.8, color: 0xa9a7a2, cada: 1.8 });
  baranda('fondo', 0.1, 36.4, RY1, 43.85, { alto: 0.8, color: 0xa9a7a2, cada: 1.8 });

  // rooftop signs
  caja(2.2, 17.2, 24.2, 26.3, -0.05, 0.15, 'metal', OXIDO);
  emblema(3.4, 24.3, 1.9, 1.95, -0.08, 0xe8e8e6);
  aviso('frente', 4.8, 17.0, 24.45, 26.1, -0.08, 'UNIVERSIDAD EL BOSQUE', { fondo: OXIDO, tinta: 0xf2f2f0 });
  caja(36.3, 36.54, 24.2, 26.3, 0.7, 8.6, 'metal', OXIDO);
  aviso('der', 2.4, 8.5, 24.4, 26.1, 36.57, 'UNIVERSIDAD EL BOSQUE', { fondo: OXIDO, tinta: 0xf2f2f0 });
  for (let i = 0; i < 4; i++) {
    const a = 24.35 + i * 0.47, d = i % 2 ? 0.18 : 0;
    pano('der', 0.95 - d + 0.1, 1.45 - d + 0.1, a, a + 0.38, 36.57, 'liso', 0xe8e8e6);
    pano('der', 1.65 + d, 2.1 + d, a, a + 0.38, 36.57, 'liso', 0xe8e8e6);
  }

  // rooftop equipment on the red volume
  caja(12, 20, RY1, 29.0, 22, 30, 'concreto', 0x94938f);
  for (let i = 0; i < 3; i++) caja(24 + i * 3, 26 + i * 3, RY1, 27.7, 24, 26.2, 'metal', 0xa5a8a8);

  // ---------- RECESSED LOBBY UNDER THE CANTILEVER ----------
  caja(8, 27.5, 0, RY0, 15, 43.8, 'concreto', PIEDRA2);
  ventana('frente', 8.2, 27.3, 0.1, 5.9, 15, { vidrio: 0x4c6464, marco: MARCO, nx: 10, ny: 2 });
  ventana('frente', 8.2, 27.3, 6.5, 9.2, 15, { vidrio: 0x4c6464, marco: MARCO, nx: 10 });
  caja(7.9, 27.5, 5.9, 6.5, 14.8, 15, 'concreto', BANDA);
  caja(7.8, 8, 5.9, 6.5, 14.8, 43.8, 'concreto', BANDA);
  for (let i = 0; i < 4; i++) {
    const z = 15.4 + i * 7.1;
    ventana('izq', z, z + 6.5, 0.2, 5.8, 8, { vidrio: 0x7d948f, marco: ALU, nx: 5, ny: 3 });
    ventana('izq', z, z + 6.5, 6.6, 9.1, 8, { vidrio: 0x7d948f, marco: ALU, nx: 5 });
  }
  for (let i = 0; i < 5; i++) {
    const x = 9 + i * 3.7;
    ventana('fondo', x, x + 2.5, 1, 5.5, 43.8, { vidrio: VID, marco: MARCO, nx: 2 });
  }
  // green lobby graphics and entrance doors
  caja(9.2, 15, 3.3, 5.7, 14.85, 15, 'liso', 0x4c9450);
  caja(7.85, 8, 3.3, 5.7, 23, 29, 'liso', 0x4c9450);
  caja(20.2, 24.6, 2.7, 2.9, 14.3, 15, 'metal', ALU);
  ventana('frente', 20.4, 24.4, 0, 2.7, 14.9, { vidrio: 0x6b8583, marco: ALU, nx: 4 });

  // large stone-clad columns
  [[6.0, 9.4, 5.5, 8.6], [17.0, 20.0, 9.5, 12.2], [4.6, 7.4, 19, 22], [4.6, 7.4, 34, 37]].forEach(c => {
    caja(c[0], c[1], 0, RY0, c[2], c[3], 'concreto', 0x595c62);
  });
  // soffit downlights
  for (let i = 0; i < 6; i++) for (let k = 0; k < 2; k++) {
    caja(3 + i * 5.6, 3.35 + i * 5.6, RY0 - 0.05, RY0, 2.5 + k * 9.8, 2.85 + k * 9.8, 'liso', 0x3a3a3a);
  }
}
