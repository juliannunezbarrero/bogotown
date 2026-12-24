export const medidas = { ancho: 10.0, fondo: 17.3, alto: 8.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9d0b6, CREMA2 = 0xcfc3a3, ROSA = 0xbfa9a2, REMATE = 0x4b4542;
  const VID = 0x39444c, MARCO = 0xe3e3df, MALLA = 0xbfc5c6, REJA = 0x3b3733, LAMINA = 0xcfc7b2;
  const ZB = 0.45;      // the left bay is set back
  const ZM = 13.5;      // depth of the three-storey volume
  const ZF = -1.4;      // street fence

  // ---------- main volumes ----------
  caja(0.03, 3.6, 0, 8.05, ZB, ZM, 'concreto', CREMA);
  caja(3.5, 10, 0, 8.05, 0, ZM, 'concreto', CREMA);
  caja(0.03, 10, 0, 7.4, ZM, 17.3, 'concreto', CREMA2);

  // parapets and dark copings
  caja(0.03, 3.6, 8.05, 8.5, ZB, ZB + 0.15, 'concreto', CREMA);
  caja(3.5, 10, 8.05, 8.5, 0, 0.15, 'concreto', CREMA);
  caja(0.03, 0.18, 8.05, 8.5, ZB, ZM, 'concreto', CREMA);
  caja(9.85, 10, 8.05, 8.5, 0, ZM, 'concreto', CREMA);
  caja(0.03, 10, 8.05, 8.5, ZM - 0.15, ZM, 'concreto', CREMA);
  caja(0.03, 3.6, 8.5, 8.56, ZB - 0.06, ZB + 0.2, 'liso', REMATE);
  caja(3.5, 10, 8.5, 8.56, -0.06, 0.2, 'liso', REMATE);
  caja(0.01, 0.2, 8.5, 8.55, ZB, ZM, 'liso', 0x6b655c);
  caja(9.82, 10, 8.5, 8.55, 0.1, ZM, 'liso', 0x6b655c);
  caja(0.03, 10, 8.5, 8.55, ZM - 0.18, ZM, 'liso', 0x6b655c);

  // fibre-cement roofs
  inclinado(0.18, 9.85, 8.38, 0.6, 8.1, ZM - 0.15, 'concreto', 0x8f8d86);
  inclinado(3.6, 9.85, 8.38, 0.15, 8.38, 0.6, 'concreto', 0x8f8d86);
  for (let i = 1; i < 10; i++) {
    const x = 0.18 + i * 0.967;
    inclinado(x - 0.04, x + 0.04, 8.41, 0.6, 8.13, ZM - 0.15, 'concreto', 0x77756f);
  }
  techo(0.03, 10, ZM, 17.3, 7.42, 'concreto', 0x86837b);
  caja(0.03, 10, 7.4, 7.52, 17.12, 17.3, 'concreto', 0x6b655c);

  // ---------- pink pilasters ----------
  const pilar = (x0, x1, y0, z0, z1) => {
    caja(x0, x1, y0, 8.66, z0, z1, 'concreto', ROSA);
    caja(Math.max(0, x0 - 0.05), Math.min(10, x1 + 0.05), 8.66, 8.75, z0 - 0.06, z1 + 0.05, 'liso', REMATE);
  };
  pilar(0, 0.4, 0, ZB - 0.18, ZB + 0.25);
  pilar(3.5, 3.9, 2.6, -0.18, ZB + 0.2);
  pilar(6.15, 6.55, 2.6, -0.18, 0.25);
  pilar(9.6, 10, 0, -0.18, 0.25);

  // ---------- diamond lattice clipped to a rectangle ----------
  const malla = (a0, a1, y0, y1, p, paso, color) => {
    const m = 1.15, g = 0.011, z = p - 0.05;
    const w = a1 - a0, h = y1 - y0, run = h / m;
    for (let s = -run + paso * 0.5; s < w; s += paso) {
      const u0 = Math.max(0, s), u1 = Math.min(w, s + run);
      if (u1 - u0 < 0.04) continue;
      const v0 = (u0 - s) * m, v1 = (u1 - s) * m;
      cuad([a0 + u0, y0 + v0 - g, z], [a0 + u1, y0 + v1 - g, z],
           [a0 + u1, y0 + v1 + g, z], [a0 + u0, y0 + v0 + g, z], 'liso', color);
      cuad([a1 - u0, y0 + v0 - g, z], [a1 - u1, y0 + v1 - g, z],
           [a1 - u1, y0 + v1 + g, z], [a1 - u0, y0 + v0 + g, z], 'liso', color);
    }
  };
  const ventanal = (a0, a1, y0, y1, p, cortes, yTravesano) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.07});
    malla(a0 + 0.05, a1 - 0.05, y0 + 0.05, y1 - 0.05, p, 0.235, MALLA);
    const base = yTravesano || y0;
    for (const c of cortes) caja(c - 0.03, c + 0.03, base, y1, p - 0.08, p, 'metal', MARCO);
    if (yTravesano) caja(a0, a1, yTravesano - 0.03, yTravesano + 0.03, p - 0.08, p, 'metal', MARCO);
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.08, y0, p - 0.12, p, 'concreto', 0xa39a86);
  };

  // second floor
  ventanal(0.95, 3.42, 3.22, 4.75, ZB, [1.25, 2.2, 3.1]);
  ventanal(3.96, 6.1, 3.22, 4.75, 0, [4.26, 5.78]);
  ventanal(6.65, 9.54, 3.22, 4.75, 0, [6.97, 8.15, 9.2]);
  // third floor (the central window has an extra lower strip)
  ventanal(0.95, 3.42, 5.95, 7.45, ZB, [1.25, 2.2, 3.1]);
  ventanal(3.96, 6.1, 5.5, 7.45, 0, [4.26, 5.78], 5.98);
  ventanal(6.65, 9.54, 5.95, 7.45, 0, [6.97, 8.15, 9.2]);

  // small spouts above the top windows
  caja(2.35, 2.42, 7.62, 7.69, ZB - 0.18, ZB, 'liso', 0x8d8272);
  caja(6.8, 6.87, 7.68, 7.75, -0.18, 0, 'liso', 0x8d8272);

  // ---------- ground floor ----------
  // grey metal door in the left bay
  caja(0.65, 2.95, 0, 2.35, ZB - 0.05, ZB, 'metal', 0x77736b);
  for (let i = 0; i <= 4; i++) {
    const x = 0.68 + i * 0.56;
    caja(x - 0.025, x + 0.025, 0, 2.35, ZB - 0.08, ZB, 'metal', 0x5d5953);
  }
  // twin latticed windows
  const MB = 0xd6cbb0, VB = 0x25272a, MD = 0xa79f8d;
  for (const [a, b] of [[3.65, 4.72], [4.86, 5.95]]) {
    ventana('frente', a, b, 1.05, 2.1, 0, {vidrio: VB, marco: MB, grosor: 0.07, saliente: 0.07});
    malla(a + 0.06, b - 0.06, 1.11, 2.04, 0, 0.2, MD);
  }
  caja(4.4, 4.62, 1.72, 2.0, -0.08, 0, 'liso', 0xd9b52a);
  // entrance door with transom
  caja(6.35, 7.6, 0, 2.42, -0.04, 0, 'liso', MB);
  ventana('frente', 6.45, 7.5, 2.02, 2.36, -0.04, {vidrio: VB, marco: MB, grosor: 0.05, saliente: 0.05});
  malla(6.5, 7.45, 2.07, 2.31, -0.04, 0.2, MD);
  caja(6.45, 7.5, 0, 0.95, -0.08, 0, 'metal', 0x8b8374);
  ventana('frente', 6.5, 7.45, 0.95, 1.94, -0.04, {vidrio: VB, marco: MB, grosor: 0.07, saliente: 0.05});
  malla(6.56, 7.39, 1.01, 1.88, -0.04, 0.2, MD);
  // large window beside the entrance
  ventana('frente', 7.7, 9.55, 0.75, 2.4, 0, {vidrio: VB, marco: MB, grosor: 0.07, saliente: 0.07});
  malla(7.76, 9.49, 0.81, 2.34, 0, 0.22, MD);
  caja(8.02, 8.08, 0.75, 2.4, -0.08, 0, 'liso', MB);
  caja(9.17, 9.23, 0.75, 2.4, -0.08, 0, 'liso', MB);
  // moulding above the entrance
  caja(6.3, 9.6, 2.47, 2.53, -0.07, 0, 'concreto', CREMA2);

  // ---------- corrugated canopy over the front yard ----------
  const n = 40, dx = 10 / n;
  const yF = 2.84, yT = 3.04;
  for (let i = 0; i < n; i++) {
    const zt = (i + 1) * dx <= 3.51 ? ZB : 0;
    const a = i % 2 ? 0.06 : 0, b = i % 2 ? 0 : 0.06;
    const x0 = i * dx, x1 = (i + 1) * dx;
    cuad([x0, yF + a, -1.5], [x1, yF + b, -1.5], [x1, yT + b, zt], [x0, yT + a, zt],
         'liso', i % 2 ? 0xbdb6a2 : 0xcac3af);
  }
  caja(0, 10, 2.76, 2.86, ZF - 0.04, ZF + 0.05, 'metal', REJA);
  caja(0, 10, 2.66, 2.8, -0.95, -0.85, 'liso', 0x6a3f30);
  for (const x of [0.03, 1.95, 3.7, 5.3, 6.9, 8.4, 9.91]) {
    caja(x, x + 0.06, 2.76, 2.85, ZF, x < 3.4 ? ZB : 0, 'metal', REJA);
  }

  // ---------- street fence ----------
  caja(0, 10, 0, 0.08, ZF - 0.05, ZF + 0.08, 'concreto', 0x8a857b);
  caja(0.02, 9.98, 0.08, 1.55, ZF + 0.01, ZF + 0.035, 'metal', LAMINA);
  caja(0, 10, 1.52, 1.62, ZF - 0.035, ZF + 0.04, 'metal', REJA);
  caja(0, 10, 0.1, 0.16, ZF - 0.03, ZF + 0.03, 'metal', REJA);
  caja(0, 10, 2.58, 2.62, ZF - 0.025, ZF + 0.025, 'metal', REJA);
  const nb = 58;
  for (let i = 0; i <= nb; i++) {
    const x = 0.05 + i * (9.9 / nb);
    caja(x - 0.018, x + 0.018, 0.08, 2.78, ZF - 0.045, ZF, 'metal', REJA);
  }
  for (const x of [0, 1.15, 2.85, 5.6, 8.0, 9.9]) {
    caja(x, x + 0.1, 0, 2.8, ZF - 0.06, ZF + 0.05, 'metal', REJA);
  }
  // pedestrian gate: top rail, lock and letter box
  caja(1.15, 2.95, 2.05, 2.12, ZF - 0.06, ZF + 0.03, 'metal', REJA);
  caja(2.7, 2.85, 0.95, 1.13, ZF - 0.07, ZF, 'metal', 0x2a2826);
  caja(0.8, 1.02, 0.9, 1.22, ZF - 0.07, ZF, 'metal', 0x252321);

  // side returns of the fence
  for (const [x, zt] of [[0.02, ZB], [9.94, 0]]) {
    caja(x, x + 0.03, 0, 1.55, ZF, zt, 'metal', LAMINA);
    caja(x, x + 0.04, 1.52, 1.62, ZF, zt, 'metal', REJA);
    for (let z = ZF + 0.17; z < zt - 0.05; z += 0.17) {
      caja(x, x + 0.035, 1.55, 2.8, z - 0.018, z + 0.018, 'metal', REJA);
    }
  }

  // ---------- left party wall: exposed brick with the old roof outline ----------
  cuad([0.01, 0, 0.75], [0.01, 0, 11.5], [0.01, 6.0, 11.5], [0.01, 4.9, 0.75], 'ladrillo', 0x9a6b50);
  cuad([0.01, 0, 11.5], [0.01, 0, 17.25], [0.01, 5.0, 17.25], [0.01, 6.0, 11.5], 'ladrillo', 0x9a6b50);
  cuad([0.005, 4.9, 0.75], [0.005, 6.0, 11.5], [0.005, 6.1, 11.5], [0.005, 5.0, 0.75], 'concreto', 0x6f675b);
  cuad([0.005, 6.0, 11.5], [0.005, 5.0, 17.25], [0.005, 5.1, 17.25], [0.005, 6.1, 11.5], 'concreto', 0x6f675b);
  // damp staining below the coping
  for (let i = 0; i < 16; i++) {
    const z = 0.8 + i * 0.79, h = 0.22 + ((i * 7) % 5) * 0.08;
    pano('izq', z, z + 0.79, 8.5 - h, 8.5, 0.015, 'concreto', i % 2 ? 0x9b927d : 0xa9a08a);
  }

  // ---------- rear facade (inferred) ----------
  rejilla(0.6, 9.4, 3.2, 7.1, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.35, a1 - 0.35, y0 + 0.25, y1 - 0.25, 17.3 - 0.07,
      {vidrio: VID, marco: MARCO, saliente: 0.06, nx: 3});
  }, {margenX: 0, margenY: 0});
  pano('fondo', 1.2, 2.2, 0, 2.2, 17.3, 'metal', 0x77736b);
}
