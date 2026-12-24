export const medidas = { ancho: 13.0, fondo: 21.8, alto: 14.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13, ZU = 18, ZB = 21.8, XR = 9.65, RZ = 0.15;
  const STUCCO = 0xcdc19c, STUCCO2 = 0xc6b47c, TERRA = 0xa8624a, BRICK = 0x9c6047;
  const WHITE = 0xe4e4df, ALU = 0xc9ccca, GLASS = 0x56646b, DARK = 0x23262a, GREY = 0x8d9092;

  // ---------- MASSING ----------
  caja(0, W, 0, 3.0, 0.6, ZB, 'concreto', 0xb9ae92);
  caja(0, XR, 2.5, 11.1, 0, ZU, 'concreto', STUCCO);
  caja(XR, W, 2.5, 11.1, RZ, ZU, 'concreto', STUCCO2);
  caja(0, W, 3.0, 3.15, ZU, ZB, 'concreto', 0x99958a);

  // ---------- TERRACOTTA FLOOR BANDS ----------
  const bands = [[5.38, 5.7], [8.1, 8.42], [10.76, 10.96]];
  for (const [b0, b1] of bands) {
    caja(0, XR, b0, b1, -0.07, 0.02, 'liso', TERRA);
    caja(XR, W, b0, b1, RZ - 0.1, RZ + 0.02, 'liso', TERRA);
  }

  // ---------- UPPER WINDOWS ----------
  const floors = [
    { y0: 3.78, y1: 5.28, r0: 4.28, left: 0x58666b, mid: 0x8d9a9c, right: 0x68757a, tr: 0.3 },
    { y0: 6.48, y1: 7.98, r0: 7.05, left: 0x4e5a60, mid: 0x3c474d, right: 0x47535a, tr: 1.12 },
    { y0: 9.12, y1: 10.62, r0: 9.72, left: 0xa4adae, mid: 0xbcc4c6, right: 0x657279, tr: 0.42 }
  ];
  const F0 = 0.4, F1 = 5.1, T = 0.12;
  floors.forEach((f, k) => {
    // left window inside a projecting terracotta frame
    caja(F0, F1, f.y0 - T, f.y0, -0.24, 0.02, 'liso', TERRA);
    caja(F0, F1, f.y1, f.y1 + T - 0.02, -0.24, 0.02, 'liso', TERRA);
    caja(F0, F0 + T, f.y0, f.y1, -0.24, 0.02, 'liso', TERRA);
    caja(F1 - T, F1, f.y0, f.y1, -0.24, 0.02, 'liso', TERRA);
    const a = F0 + T, b = F1 - T, mid = (a + b) / 2;
    const parts = [0.26, 0.47, 0.27];
    for (let h = 0; h < 2; h++) {
      let x = h === 0 ? a : mid + 0.06;
      const w = mid - 0.06 - a;
      parts.forEach((p, i) => {
        const x1 = x + w * p;
        ventana('frente', x, x1, f.y0, f.y1, 0, { vidrio: f.left, marco: WHITE, grosor: 0.05, saliente: 0.05 });
        if (i !== 1) caja(x, x1, f.y1 - 0.42, f.y1 - 0.37, -0.06, 0.01, 'metal', WHITE);
        x = x1;
      });
    }
    caja(mid - 0.06, mid + 0.06, f.y0, f.y1, -0.1, 0.01, 'liso', WHITE);

    // central wide window
    const c = [5.8, 6.68, 8.47, 9.35];
    for (let i = 0; i < 3; i++) {
      ventana('frente', c[i], c[i + 1], f.y0 - 0.05, f.y1 + 0.05, 0, { vidrio: f.mid, marco: ALU, grosor: 0.05, saliente: 0.06 });
      const ty = i === 1 ? f.y0 + f.tr : f.y0 + (k === 1 ? 1.12 : 0.95);
      caja(c[i], c[i + 1], ty, ty + 0.05, -0.07, 0.01, 'metal', ALU);
    }
    if (k === 1) {
      // checked red curtains
      ventana('frente', 5.88, 6.3, f.y0 + 0.03, f.y0 + 1.1, -0.03, { vidrio: 0x9a5452, marco: 0x8b4745, grosor: 0.03, saliente: 0.03 });
      ventana('frente', 8.88, 9.28, f.y0 + 0.03, f.y0 + 1.1, -0.03, { vidrio: 0x9a5452, marco: 0x8b4745, grosor: 0.03, saliente: 0.03 });
    }
    caja(5.72, 9.43, f.y0 - 0.13, f.y0 - 0.05, -0.1, 0.02, 'concreto', 0xb9b09a);

    // right strip window
    ventana('frente', 9.85, 12.75, f.r0, f.y1 + 0.06, RZ, { vidrio: f.right, marco: ALU, grosor: 0.06, saliente: 0.06, nx: 4 });
    caja(9.78, 12.85, f.r0 - 0.09, f.r0, RZ - 0.12, RZ + 0.02, 'concreto', 0x8f8268);
  });
  // small vents
  pano('frente', 10.9, 11.1, 6.2, 6.4, RZ - 0.01, 'liso', 0x6b5a45);
  pano('frente', 9.1, 9.3, 3.45, 3.62, -0.01, 'liso', 0x6b5a45);

  // downpipe
  caja(9.55, 9.69, 0, 11.0, -0.16, 0.16, 'liso', 0xbfae80);
  caja(9.48, 9.76, 10.8, 11.05, -0.22, 0.05, 'liso', 0xa99b78);

  // ---------- GUTTER + OPENWORK BRICK PARAPET ----------
  caja(0, W, 10.96, 11.1, -0.25, 0.3, 'concreto', 0x9d8f7e);
  caja(0, W, 11.1, 12.35, 0, 0.22, 'ladrillo', BRICK);
  caja(0, W, 12.35, 12.42, -0.04, 0.4, 'concreto', 0x8a6a58);
  const cols = 44, rows = 5, cw = 12.7 / cols;
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const x = 0.12 + i * cw + (j % 2 ? cw * 0.5 : 0);
      const y = 11.3 + j * 0.195;
      pano('frente', x, x + cw * 0.56, y, y + 0.105, -0.012, 'liso', 0x3b231b);
    }
  }
  // side and rear parapets of the terrace
  caja(0, 0.18, 11.1, 12.35, 0.22, ZU, 'ladrillo', BRICK);
  caja(W - 0.18, W, 11.1, 12.35, 0.22, ZU, 'ladrillo', BRICK);
  caja(0.18, W - 0.18, 11.1, 12.1, ZU - 0.18, ZU, 'ladrillo', BRICK);
  techo(0.18, W - 0.18, 14, ZU - 0.18, 11.12, 'concreto', 0x8f8b82);

  // ---------- GLAZED PENTHOUSE ----------
  caja(0.1, W - 0.1, 11.1, 13.92, 0.35, 14, 'liso', 0xc4c6c4);
  caja(0, W, 13.92, 14.06, 0.15, 14.2, 'metal', 0xb4b8b9);
  const PY0 = 12.42, PY1 = 13.9;
  ventana('frente', 0.15, 3.0, PY0, PY1, 0.35, { vidrio: GREY, marco: 0xa9adad, grosor: 0.05, saliente: 0.04 });
  ventana('frente', 3.05, 6.3, PY0, PY1, 0.35, { vidrio: 0x87979b, marco: 0xf0f0ec, grosor: 0.11, saliente: 0.12 });
  ventana('frente', 6.32, 6.82, PY0, PY1, 0.35, { vidrio: 0x69777d, marco: ALU, grosor: 0.05, saliente: 0.05 });
  ventana('frente', 6.85, 10.2, PY0, PY1, 0.35, { vidrio: 0xa9b7bc, marco: 0xf0f0ec, grosor: 0.11, saliente: 0.12 });
  caja(8.0, 8.05, PY0, PY1, 0.24, 0.36, 'metal', ALU);
  caja(9.6, 9.66, PY0, PY1, 0.24, 0.36, 'metal', WHITE);
  ventana('frente', 10.25, 12.85, PY0, PY1, 0.35, { vidrio: 0x9a9c9f, marco: 0xa9adad, grosor: 0.05, saliente: 0.04 });
  // penthouse rear and roof details
  ventana('fondo', 1.2, 5.6, 11.5, 13.5, 14, { vidrio: GLASS, marco: WHITE, nx: 4 });
  ventana('fondo', 7.2, 11.6, 11.5, 13.5, 14, { vidrio: GLASS, marco: WHITE, nx: 4 });
  for (let i = 1; i < 7; i++) caja(0.1, W - 0.1, 14.05, 14.09, i * 2, i * 2 + 0.06, 'metal', 0x9ea3a5);

  // ---------- GROUND FLOOR: PIERS ----------
  const pier = (x0, x1, col, z0 = 0) => caja(x0, x1, 0, 2.6, z0, 0.62, 'concreto', col);
  pier(0, 0.28, 0xb5aa93);
  pier(3.72, 3.95, 0xd8d4c8);
  pier(5.85, 6.0, 0xc4b797);
  pier(6.9, 7.15, 0xc2b18d);
  pier(9.69, 10.08, 0xd9a93c);
  pier(12.88, W, 0xd9a93c, 0.1);

  // Fotoformas: doorway and open white leaf
  pano('frente', 0.28, 1.45, 0, 2.5, 0.59, 'vidrio', 0x30363a);
  caja(0.28, 0.75, 0.05, 2.4, 0.42, 0.62, 'liso', 0xdcdedb);
  for (let i = 0; i < 4; i++) pano('frente', 0.33 + i * 0.1, 0.36 + i * 0.1, 0.15, 2.3, 0.41, 'liso', 0xa9adab);
  caja(1.4, 1.52, 0, 2.5, 0.2, 0.62, 'liso', WHITE);
  // display window
  caja(1.52, 3.72, 0, 0.75, 0.2, 0.62, 'liso', 0x25272a);
  caja(1.52, 3.72, 0.75, 2.5, 0.25, 0.62, 'liso', 0xd5d5cf);
  ventana('frente', 1.52, 3.72, 0.75, 2.45, 0.25, { vidrio: 0x73807f, marco: WHITE, grosor: 0.07, nx: 2 });
  aviso('frente', 1.6, 2.65, 0.28, 0.55, 0.18, 'fotoformas', { fondo: 0x18191b, tinta: 0xffffff });
  for (let i = 0; i < 6; i++) pano('frente', 2.8 + i * 0.15, 2.88 + i * 0.15, 0.06, 0.68, 0.19, 'liso', 0xd8d8d4);
  pano('frente', 1.68, 2.02, 1.55, 2.15, 0.17, 'liso', 0xe6e2d6);
  pano('frente', 2.12, 2.42, 1.3, 1.85, 0.17, 'liso', 0xb9a37c);
  pano('frente', 2.85, 3.4, 1.2, 1.95, 0.17, 'liso', 0xe3e8e6);

  // Cigarreria: counter and dark glazed front
  caja(3.95, 5.85, 0, 0.9, 0.3, 0.62, 'liso', 0xcfcabb);
  caja(3.95, 5.85, 0.9, 0.98, 0.12, 0.62, 'liso', 0x4b3b30);
  ventana('frente', 3.95, 5.85, 0.98, 2.5, 0.58, { vidrio: 0x39403f, marco: 0xbfc0ba, grosor: 0.06, nx: 3 });
  aviso('frente', 4.35, 5.4, 2.15, 2.42, 0.46, 'ÁGUILA', { fondo: 0x7a2a25, tinta: 0xf2e6c4 });

  // apartment entrance, dark and recessed
  pano('frente', 6.0, 6.9, 0, 2.5, 0.59, 'liso', DARK);
  ventana('frente', 6.05, 6.85, 0.05, 2.35, 0.58, { vidrio: 0x272c30, marco: 0x4a4038, grosor: 0.07 });

  // white garage gate with slats
  pano('frente', 7.15, 9.55, 0, 2.55, 0.3, 'vidrio', 0x4a555b);
  caja(7.15, 9.55, 2.45, 2.56, 0.18, 0.62, 'liso', WHITE);
  caja(7.15, 9.55, 0, 0.12, 0.2, 0.62, 'liso', WHITE);
  for (const x of [7.15, 8.24, 8.37, 9.44]) caja(x, x + 0.11, 0.05, 2.5, 0.18, 0.62, 'liso', WHITE);
  for (let j = 0; j < 6; j++) {
    const y = 0.3 + j * 0.37;
    caja(7.2, 9.5, y, y + 0.2, 0.22, 0.62, 'liso', 0xe9ebe9);
  }
  caja(8.18, 8.23, 1.0, 1.35, 0.13, 0.25, 'metal', 0x55595c);
  caja(8.49, 8.54, 1.0, 1.35, 0.13, 0.25, 'metal', 0x55595c);
  // lintel above the gate
  caja(6.95, 9.55, 2.58, 3.12, -0.06, 0.05, 'liso', 0xbd8767);
  aviso('frente', 8.12, 8.55, 2.75, 2.93, -0.07, '45-20', { fondo: 0x4d3b30, tinta: 0xf0e8d8 });

  // Empanadas shop
  pano('frente', 10.08, 12.3, 0, 2.5, 0.59, 'liso', 0x2b2320);
  ventana('frente', 10.08, 12.3, 1.0, 2.5, 0.57, { vidrio: 0x342e2c, marco: 0x4a3528, grosor: 0.05, nx: 3 });
  caja(10.2, 12.2, 0, 1.0, 0.45, 0.62, 'liso', 0x5b3a2b);
  for (let i = 0; i < 5; i++) pano('frente', 10.3 + i * 0.38, 10.6 + i * 0.38, 0.2, 0.85, 0.44, 'liso', i % 2 ? 0x6d3f7a : 0xc99332);
  caja(12.3, 12.88, 0, 2.5, 0.25, 0.62, 'liso', 0xdddcd5);
  pano('frente', 12.38, 12.8, 0.1, 2.35, 0.24, 'liso', 0xeceae4);

  // ---------- SIGNS ----------
  // Fotoformas
  caja(0.02, 3.9, 2.52, 3.55, -0.26, 0.02, 'liso', 0xecebe6);
  aviso('frente', 0.08, 0.95, 2.86, 3.46, -0.27, 'FOTO FORMAS', { fondo: 0xecebe6, tinta: 0x3b4a48 });
  aviso('frente', 1.0, 3.84, 2.86, 3.5, -0.27, 'FOTOFORMAS', { fondo: 0xecebe6, tinta: 0x17181a });
  aviso('frente', 0.5, 3.4, 2.58, 2.82, -0.27, 'MIL FORMAS DE CONSERVAR TUS FOTOS', { fondo: 0xecebe6, tinta: 0x55595b });
  cuad([3.45, 2.53, -0.275], [3.89, 2.53, -0.275], [3.89, 2.85, -0.275], [3.89, 2.85, -0.275], 'liso', 0xe2b93a);
  // Cigarreria Bar El Buen Punto
  caja(3.94, 6.95, 2.55, 3.22, -0.22, 0.02, 'liso', 0x2f5596);
  aviso('frente', 4.0, 5.85, 2.92, 3.18, -0.23, 'CIGARRERIA BAR', { fondo: 0x2f5596, tinta: 0xf1e7b2 });
  aviso('frente', 4.0, 5.85, 2.59, 2.92, -0.23, 'EL BUEN PUNTO', { fondo: 0x2f5596, tinta: 0xffffff });
  aviso('frente', 5.88, 6.9, 2.6, 3.16, -0.23, 'AGUILA', { fondo: 0xe0b83c, tinta: 0x24478c });
  // Tipicas Empanadas, with a gently arched top
  caja(9.8, 12.85, 2.5, 3.08, -0.2, 0.17, 'liso', 0x693f82);
  const N = 10, arc = t => 3.08 + 0.2 * Math.sin(Math.PI * t);
  for (let i = 0; i < N; i++) {
    const t0 = i / N, t1 = (i + 1) / N, xa = 9.8 + 3.05 * t0, xb = 9.8 + 3.05 * t1;
    cuad([xa, 3.06, -0.2], [xb, 3.06, -0.2], [xb, arc(t1), -0.2], [xa, arc(t0), -0.2], 'liso', 0x693f82);
    cuad([xa, arc(t0), -0.2], [xb, arc(t1), -0.2], [xb, arc(t1), 0.17], [xa, arc(t0), 0.17], 'liso', 0x693f82);
  }
  aviso('frente', 9.86, 11.05, 2.62, 3.07, -0.21, 'Típicas', { fondo: 0xe3c534, tinta: 0x5a2f78 });
  aviso('frente', 11.08, 12.8, 2.65, 3.02, -0.21, 'EMPANADAS', { fondo: 0x693f82, tinta: 0xf3d84a });
  pano('frente', 9.8, 12.85, 2.5, 2.6, -0.21, 'liso', 0xe3c534);

  // ---------- BACK ----------
  for (const [b0, b1] of bands) caja(0, W, b0, b1, ZU - 0.02, ZU + 0.06, 'liso', TERRA);
  for (const f of floors) {
    ventana('fondo', 0.9, 3.9, f.y0, f.y1, ZU, { vidrio: GLASS, marco: ALU, nx: 3 });
    ventana('fondo', 5.7, 7.3, f.y0 + 0.4, f.y1, ZU, { vidrio: 0x7b8789, marco: ALU, nx: 2 });
    ventana('fondo', 9.1, 12.1, f.y0, f.y1, ZU, { vidrio: GLASS, marco: ALU, nx: 3 });
  }
  ventana('fondo', 1.2, 4.2, 1.0, 2.4, ZB, { vidrio: GLASS, marco: ALU, nx: 3 });
  ventana('fondo', 8.8, 11.8, 1.0, 2.4, ZB, { vidrio: GLASS, marco: ALU, nx: 3 });
  caja(6.0, 7.0, 0, 2.2, ZB - 0.05, ZB, 'metal', 0x6f7476);
}
