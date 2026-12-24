export const medidas = { ancho: 33.0, fondo: 22.2, alto: 25.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ST = 0xc8bca6, ST2 = 0xbdb098, JT = 0x92887a, SILL = 0xdedad0;
  const BLUE = 0x8c9fb3, BLUE2 = 0x6f859c, BAR = 0xb4babb, MUL = 0x2c3a42;
  const BACK = 0xc4bdb0, DARK = 0x23282b, ROOF = 0x8b8a86;
  const YS = 3.4, YG = 4.7, YT = 19.7, YP = 20.4, YB = 23.0, YR = 24.0, YC = 24.6;
  const ZB = 18.85, ZR = 20.7;

  // ---------- helpers ----------
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // stone panel joints
  const juntas = (cara, a0, a1, y0, y1, p, dy, dx) => {
    const out = (cara === 'frente' || cara === 'izq') ? -0.015 : 0.015;
    const n = Math.max(1, Math.round((y1 - y0) / dy));
    for (let i = 1; i < n; i++) {
      const y = y0 + (y1 - y0) * i / n;
      pano(cara, a0, a1, y - 0.015, y + 0.015, p + out, 'liso', JT);
    }
    if (dx) {
      const m = Math.max(1, Math.round((a1 - a0) / dx));
      for (let i = 1; i < m; i++) {
        const a = a0 + (a1 - a0) * i / m;
        pano(cara, a - 0.015, a + 0.015, y0, y1, p + out, 'liso', JT);
      }
    }
  };

  // curtain wall: short / tall / medium bands on each storey, 5 storeys
  const filas = [];
  {
    let y = YG;
    for (let s = 0; s < 5; s++) {
      filas.push([y, y + 0.62, 0x223a46]); y += 0.62;
      filas.push([y, y + 1.55, 0x3d6c80]); y += 1.55;
      if (s < 4) { filas.push([y, y + 1.03, 0x335d70]); y += 1.03; }
    }
    filas[filas.length - 1][1] = YT;
  }
  const muroCortina = (cara, a0, a1, p, n) => {
    const box = (b0, b1, y0, y1, d, c) => {
      if (cara === 'frente') caja(b0, b1, y0, y1, p - d, p, 'metal', c);
      else caja(p - d, p, y0, y1, b0, b1, 'metal', c);
    };
    filas.forEach((f, i) => {
      pano(cara, a0, a1, f[0], f[1], p - 0.02, 'vidrio', f[2]);
      if (i > 0) box(a0, a1, f[0] - 0.055, f[0] + 0.055, 0.08, BAR);
    });
    box(a0, a1, YT - 0.1, YT, 0.08, BAR);
    for (let i = 0; i <= n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      const l = Math.max(a0, a - 0.025), r = Math.min(a1, a + 0.025);
      box(l, r, YG, YT, 0.06, MUL);
    }
  };

  // ---------- ground floor (set back under the upper floors) ----------
  caja(1.5, 14.6, 0, YS, 0.9, 10, 'liso', ST2);
  caja(1.5, 16.5, 0, YS, 10, ZB, 'liso', ST2);
  caja(14.5, 19.6, 0, YS, 2.5, 10, 'liso', ST2);
  caja(16.5, 22.2, 0, YS, 10, 15.9, 'liso', BACK);
  caja(19.5, 32.75, 0, YS, 0.9, 10, 'liso', ST2);
  caja(22.2, 32.75, 0, YS, 10, ZR, 'liso', BACK);
  caja(32.75, 33, 0, YS, 0.95, ZR, 'liso', BLUE2);

  // ---------- upper volumes ----------
  // projecting stone band below the glass
  caja(0.6, 13.0, YS, YG, 0, 9.95, 'liso', ST);
  caja(0.1, 16.5, YS, YG, 9.95, ZB, 'liso', ST);
  caja(21.3, 31.0, YS, YG, 0, 10, 'liso', ST);
  // glazed bodies
  caja(0.9, 14.5, YG, YT, 0.3, 10, 'liso', ST);
  caja(0.4, 16.5, YG, YT, 10, ZB, 'liso', ST);
  caja(14.5, 19.6, YS, YB, 2.5, 10, 'liso', ST);
  caja(16.5, 22.2, YS, YB, 10, 15.9, 'liso', BACK);
  caja(19.6, 32.75, YG, YT, 0.3, 10, 'liso', ST);
  caja(22.2, 32.75, YS, YT, 10, ZR, 'liso', BACK);
  // terrace edge band
  caja(0.6, 13.0, YT, YP, 0, 9.95, 'liso', ST);
  caja(0.1, 16.5, YT, YP, 9.95, ZB, 'liso', ST);
  caja(21.3, 32.75, YT, YP, 0, 10, 'liso', ST);
  caja(22.2, 32.75, YT, YP, 10, ZR, 'liso', BACK);
  // set back top storey
  caja(2.7, 14.5, YP, YB, 2.3, 10, 'liso', ST2);
  caja(1.9, 16.5, YP, YB, 10, ZB, 'liso', ST2);
  caja(19.6, 32.75, YP, YB, 2.3, 10, 'liso', ST2);
  caja(22.2, 32.75, YP, YB, 10, ZR, 'liso', BACK);

  // piers
  caja(13.0, 14.6, YS, YB, 0, 2.6, 'liso', ST);
  caja(19.5, 21.3, YS, YB, 0, 2.6, 'liso', ST);
  caja(31.0, 33.0, YS, YB, 0, 0.32, 'liso', ST);
  caja(0.1, 2.0, YS, YB, 9.95, 12, 'liso', ST);
  caja(0.1, 2.0, YS, YB, 17, ZB, 'liso', ST);

  // blue party wall
  caja(32.75, 33, YS, YB, 0.32, ZR, 'liso', BLUE);
  caja(32.75, 33, YB, YC, 0.32, ZR, 'liso', BLUE);
  pano('der', 0.4, ZR, 10.4, 10.62, 32.995, 'metal', 0x596a7a);

  // roof slabs and parapet / crowning beam
  caja(0.6, 32.75, YB, YR, 0.3, 9.95, 'liso', ST);
  caja(0.1, 16.5, YB, YR, 9.95, ZB, 'liso', ST);
  caja(16.5, 22.2, YB, YR, 9.95, 15.9, 'liso', BACK);
  caja(22.2, 32.75, YB, YR, 9.95, ZR, 'liso', BACK);
  caja(0.6, 33, YB, YC, 0, 0.32, 'liso', ST);
  caja(0.6, 0.9, YR, YC, 0.32, 9.95, 'liso', ST);
  caja(0.1, 0.4, YR, YC, 9.95, ZB, 'liso', ST);
  caja(0.4, 0.9, YR, YC, 9.95, 10.2, 'liso', ST);
  caja(0.4, 16.5, YR, YC, ZB - 0.25, ZB, 'liso', ST);
  caja(16.25, 16.5, YR, YC, 15.65, ZB - 0.25, 'liso', ST);
  caja(16.5, 22.45, YR, YC, 15.65, 15.9, 'liso', BACK);
  caja(22.2, 22.45, YR, YC, 15.9, ZR, 'liso', BACK);
  caja(22.45, 32.75, YR, YC, ZR - 0.25, ZR, 'liso', BACK);
  techo(0.9, 32.75, 0.32, 10.2, YR + 0.02, 'concreto', ROOF);
  techo(0.4, 16.25, 10.2, ZB - 0.25, YR + 0.02, 'concreto', ROOF);
  techo(16.25, 22.45, 10.2, 15.65, YR + 0.02, 'concreto', ROOF);
  techo(22.45, 32.75, 10.2, ZR - 0.25, YR + 0.02, 'concreto', ROOF);
  // stair / lift core and rooftop units
  caja(15.0, 20.5, YR, 25.6, 10.5, 14.8, 'liso', BACK);
  ventana('frente', 16.8, 17.8, YR + 0.1, 25.4, 10.5, {vidrio: 0x3a4448, marco: 0x777777});
  caja(25, 27.2, YR, 25.2, 12, 13.6, 'metal', 0x9a9d9e);
  caja(28.2, 30.4, YR, 25.2, 12, 13.6, 'metal', 0x9a9d9e);

  // undersides
  soffit(0.6, 14.6, 0, 0.95, YS - 0.01, ST2);
  soffit(0.6, 1.55, 0.95, 9.95, YS - 0.01, ST2);
  soffit(0.1, 1.55, 9.95, ZB, YS - 0.01, ST2);
  soffit(19.5, 33, 0, 0.95, YS - 0.01, ST2);
  soffit(13.0, 14.6, 0.95, 2.5, YS - 0.01, ST2);
  soffit(0.6, 13, 0, 2.35, YB - 0.01, ST2);
  soffit(0.6, 2.75, 2.35, 9.95, YB - 0.01, ST2);
  soffit(0.1, 1.95, 12, 17, YB - 0.01, ST2);
  soffit(14.6, 19.5, 0, 2.5, YB - 0.01, ST2);
  soffit(21.3, 32.75, 0, 2.35, YB - 0.01, ST2);

  // ---------- curtain walls ----------
  muroCortina('frente', 0.9, 13.0, 0.3, 10);
  muroCortina('izq', 0.3, 9.95, 0.9, 8);
  muroCortina('frente', 21.3, 31.0, 0.3, 8);
  muroCortina('izq', 12, 17, 0.4, 4);
  // glass corner post
  caja(0.82, 0.92, YG, YT, 0.22, 0.32, 'metal', MUL);

  // sloped pale sills
  cuad([0.6, YG + 0.01, 0], [13, YG + 0.01, 0], [13, YG + 0.16, 0.24], [0.84, YG + 0.16, 0.24], 'liso', SILL);
  cuad([0.6, YG + 0.01, 0], [0.84, YG + 0.16, 0.24], [0.84, YG + 0.16, 9.95], [0.6, YG + 0.01, 9.95], 'liso', SILL);
  inclinado(21.3, 31, YG + 0.01, 0, YG + 0.16, 0.24, 'liso', SILL);
  cuad([0.1, YG + 0.01, 12], [0.34, YG + 0.16, 12], [0.34, YG + 0.16, 17], [0.1, YG + 0.01, 17], 'liso', SILL);

  // ---------- stone joints ----------
  juntas('frente', 13.0, 14.6, YS, YB, 0, 1.05, 0);
  juntas('frente', 19.5, 21.3, YS, YB, 0, 1.05, 0);
  juntas('frente', 31.0, 33.0, YS, YB, 0, 1.05, 0);
  juntas('der', 0, 2.5, 7.4, YB, 14.6, 1.05, 0);
  juntas('izq', 0, 2.5, 7.4, YB, 19.5, 1.05, 0);
  juntas('izq', 9.95, 12, YS, YB, 0.1, 1.05, 0);
  juntas('izq', 17, ZB, YS, YB, 0.1, 1.05, 0);
  juntas('frente', 0.6, 13, YS, YG, 0, 1.3, 1.55);
  juntas('frente', 21.3, 31, YS, YG, 0, 1.3, 1.6);
  juntas('izq', 0, 9.95, YS, YG, 0.6, 1.3, 1.6);
  juntas('izq', 12, 17, YS, YG, 0.1, 1.3, 1.6);
  juntas('frente', 0.6, 33, YB, YC, 0, 0.8, 1.6);
  juntas('izq', 0, 9.95, YB, YC, 0.6, 0.8, 1.6);
  juntas('izq', 9.95, ZB, YB, YC, 0.1, 0.8, 1.6);
  juntas('frente', 1.5, 14.6, 0, YS, 0.9, 0.85, 1.6);
  juntas('frente', 19.5, 32.75, 0, YS, 0.9, 0.85, 1.6);
  juntas('izq', 0.9, 10, 0, YS, 1.5, 0.85, 1.6);

  // ---------- central recess: faceted glass bay ----------
  const pts = [[14.6, 2.5], [14.95, 1.75], [15.85, 1.15], [17.05, 0.95], [18.25, 1.15], [19.15, 1.75], [19.5, 2.5]];
  const y0b = 7.4, nb = 6;
  const tonos = [0x5b8ea0, 0x4d8195, 0x6a9cab];
  const outp = (q) => [17.05 + (q[0] - 17.05) * 0.995, q[1] - 0.025];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], ao = outp(a), bo = outp(b);
    for (let j = 0; j < nb; j++) {
      const ya = y0b + (YB - y0b) * j / nb, yb = y0b + (YB - y0b) * (j + 1) / nb;
      cuad([a[0], ya, a[1]], [b[0], ya, b[1]], [b[0], yb, b[1]], [a[0], yb, a[1]], 'vidrio', tonos[(i + j) % 3]);
      cuad([ao[0], ya, ao[1]], [bo[0], ya, bo[1]], [bo[0], ya + 0.07, bo[1]], [ao[0], ya + 0.07, ao[1]], 'metal', 0x9db0b8);
    }
    if (i > 0) caja(a[0] - 0.03, a[0] + 0.03, y0b, YB, a[1] - 0.04, a[1] + 0.02, 'metal', 0x9db0b8);
  }

  // stone canopy block over the entrance
  caja(14.6, 19.5, 5.9, 7.4, 0.04, 2.55, 'liso', ST);
  soffit(14.6, 19.5, 0.04, 2.5, 5.89, ST2);
  juntas('frente', 14.6, 19.5, 5.9, 7.4, 0.04, 1.5, 1.65);

  // narrow slots on both cheeks of the recess
  for (let k = 0; k < 5; k++) {
    const y = k === 0 ? 4.2 : 4.6 + 3.25 * k;
    ventana('izq', 0.65, 1.3, y, y + 1.5, 19.5, {vidrio: 0x22333d, marco: 0x39444a, grosor: 0.05, saliente: 0.04});
    ventana('der', 0.65, 1.3, y, y + 1.5, 14.6, {vidrio: 0x22333d, marco: 0x39444a, grosor: 0.05, saliente: 0.04});
  }

  // ---------- entrance ----------
  ventana('frente', 14.62, 19.48, 3.5, 5.88, 2.5, {vidrio: 0x2f5566, marco: 0x4a5a62, nx: 4, ny: 2});
  ventana('frente', 14.62, 15.75, 0.1, 3.5, 2.5, {vidrio: 0x2d6078, marco: 0x4a5a62, nx: 1, ny: 3});
  ventana('frente', 18.35, 19.48, 0.1, 3.5, 2.5, {vidrio: 0x2d6078, marco: 0x4a5a62, nx: 1, ny: 3});
  caja(15.75, 16.2, 0, 3.6, 1.6, 2.5, 'liso', ST);
  caja(17.9, 18.35, 0, 3.6, 1.6, 2.5, 'liso', ST);
  caja(16.2, 17.9, 3.05, 3.6, 1.6, 2.5, 'liso', ST);
  soffit(16.2, 17.9, 1.6, 2.5, 3.04, ST2);
  ventana('frente', 16.2, 17.9, 0.05, 3.05, 2.45, {vidrio: 0x1d2a30, marco: 0x2a2f32, nx: 2, ny: 1});
  aviso('frente', 15.85, 18.25, 3.14, 3.5, 1.57, 'Av Cra 9 No 123-76/86', {fondo: ST, tinta: 0x3a3630});
  // entrance threshold
  caja(14.6, 19.5, 0, 0.1, 0.9, 2.5, 'concreto', 0xb3a592);

  // ---------- ground floor openings, front ----------
  const vent = (cara, a0, a1, y0, y1, p) =>  {
    const s = -0.02;
    pano(cara, a0, a1, y0, y1, p + s, 'metal', 0x4b4a45);
    for (let i = 1; i < 4; i++) {
      const y = y0 + (y1 - y0) * i / 4;
      pano(cara, a0, a1, y - 0.02, y + 0.02, p + s - 0.012, 'metal', 0x8a867b);
    }
  };
  ventana('frente', 11.7, 13.1, 1.1, 3.15, 0.9, {vidrio: 0x2f5058, marco: 0x4b5552, nx: 2, ny: 1});
  [7.9, 9.0, 10.1].forEach(x => vent('frente', x, x + 0.55, 2.65, 3.15, 0.9));
  ventana('frente', 21.5, 22.3, 1.1, 3.2, 0.9, {vidrio: 0x24343a, marco: 0x4b5552, nx: 1, ny: 2});
  [23.5, 24.3, 25.1].forEach(x => ventana('frente', x, x + 0.6, 2.6, 3.2, 0.9, {vidrio: 0x2a3338, marco: 0x5a5a55, grosor: 0.05}));
  // large louvred opening
  pano('frente', 26.0, 31.0, 1.2, 3.25, 0.87, 'metal', 0x5f5c54);
  for (let i = 0; i < 16; i++) {
    const y = 1.22 + i * 0.127;
    inclinado(26.0, 31.0, y, 0.8, y + 0.085, 0.865, 'metal', 0x9b9789);
  }
  caja(28.47, 28.53, 1.2, 3.25, 0.78, 0.9, 'metal', 0x857f72);
  caja(25.94, 26.0, 1.2, 3.25, 0.79, 0.9, 'metal', 0x857f72);
  caja(31.0, 31.06, 1.2, 3.25, 0.79, 0.9, 'metal', 0x857f72);

  // ---------- ground floor, left side ----------
  [1.9, 3.0, 5.2, 6.3].forEach(z => vent('izq', z, z + 0.7, 2.65, 3.15, 1.5));
  pano('izq', 10.1, 13.6, 0, 3.15, 1.47, 'liso', DARK);
  caja(1.38, 1.5, 0, YS, 13.6, 13.85, 'liso', ST2);
  pano('izq', 13.85, 17.2, 0, 3.15, 1.46, 'metal', 0xa8683a);
  for (let i = 1; i < 13; i++)
    pano('izq', 13.85, 17.2, i * 0.242 - 0.025, i * 0.242 + 0.025, 1.445, 'metal', 0x6b3f22);
  aviso('izq', 8.0, 9.7, 3.6, 4.4, 0.57, 'Calle 124 No 7C-59', {fondo: ST, tinta: 0x4a443a});

  // ---------- terraces of the top storey ----------
  const VT = {vidrio: 0x3d6475, marco: 0x59666b, ny: 1};
  ventana('frente', 3.5, 12.6, YP + 0.1, 22.7, 2.3, {vidrio: VT.vidrio, marco: VT.marco, nx: 7, ny: 1});
  ventana('izq', 3.2, 9.3, YP + 0.1, 22.7, 2.7, {vidrio: VT.vidrio, marco: VT.marco, nx: 5, ny: 1});
  ventana('frente', 21.8, 31.8, YP + 0.1, 22.7, 2.3, {vidrio: VT.vidrio, marco: VT.marco, nx: 7, ny: 1});
  ventana('izq', 12.4, 16.6, YP + 0.1, 22.7, 1.9, {vidrio: VT.vidrio, marco: VT.marco, nx: 3, ny: 1});
  const RL = {alto: 0.95, color: 0xa9adad, cada: 1.2};
  baranda('frente', 0.75, 13.0, YP, 0.15, RL);
  baranda('izq', 0.15, 9.95, YP, 0.75, RL);
  baranda('frente', 21.3, 31.0, YP, 0.15, RL);
  baranda('izq', 12, 17, YP, 0.25, RL);
  // intermediate rails
  caja(0.75, 13.0, YP + 0.45, YP + 0.48, 0.14, 0.17, 'metal', 0xa9adad);
  caja(0.74, 0.77, YP + 0.45, YP + 0.48, 0.15, 9.95, 'metal', 0xa9adad);
  caja(21.3, 31.0, YP + 0.45, YP + 0.48, 0.14, 0.17, 'metal', 0xa9adad);

  // ---------- rooftop logo ----------
  caja(1.7, 2.95, 23.35, 24.3, -0.08, 0, 'metal', 0xe4e6e8);
  // stylised fish emblem on the plaque
  cuad([1.85, 23.85, -0.1], [2.3, 24.15, -0.1], [2.8, 23.85, -0.1], [2.3, 23.95, -0.1], 'liso', 0x6d7276);
  cuad([2.05, 23.6, -0.1], [2.75, 23.75, -0.1], [2.6, 23.62, -0.1], [2.2, 23.48, -0.1], 'liso', 0x6d7276);
  caja(2.28, 2.42, 23.76, 23.9, -0.11, -0.08, 'liso', 0x6d7276);
  aviso('frente', 3.1, 5.6, 23.3, 24.35, -0.04, 'Uraki', {fondo: ST, tinta: 0xf4f5f6});

  // ---------- back elevations ----------
  const VB = {vidrio: 0x44606c, marco: 0x8d9192, nx: 2, ny: 1};
  for (let s = 0; s < 6; s++) {
    const y = 5.3 + s * 3.2, h = s === 5 ? 1.3 : 1.6;
    rejilla(1.9, 16.3, y, y + h, 4, 1, (a0, a1, b0, b1) => ventana('fondo', a0, a1, b0, b1, ZB, VB), {margenX: 0.55, margenY: 0});
    ventana('fondo', 18.2, 20.6, y, y + h, 15.9, VB);
    rejilla(22.4, 32.6, y, y + h, 3, 1, (a0, a1, b0, b1) => ventana('fondo', a0, a1, b0, b1, ZR, VB), {margenX: 0.55, margenY: 0});
  }
  for (let s = 1; s < 7; s++) {
    const y = 3.4 + (s - 1) * 3.2 + 0.02;
    pano('fondo', 2.0, 16.5, y, y + 0.05, ZB + 0.015, 'liso', JT);
    pano('fondo', 22.2, 32.75, y, y + 0.05, ZR - 0.0 + 0.015, 'liso', JT);
  }
  pano('fondo', 18.6, 19.8, 0, 2.3, 15.92, 'metal', 0x6c7072);
}
