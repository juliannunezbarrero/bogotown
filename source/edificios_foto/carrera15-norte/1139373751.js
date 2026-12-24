export const medidas = { ancho: 17.5, fondo: 27.6, alto: 19.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xc9cac9, W2 = 0xbfc0bf, WL = 0xd6d6d4, J = 0xa3a5a5, SIDE = 0x8f9293;
  const DARK = 0x20242a, GL = 0x2b3441, FR = 0x4a4038, ROOF = 0x77787a;
  const SOF = 5.2, WB = 7.55, WT = 15.3, PAR = 18.9, TOP = 19.7, RF = 17.3;

  // ---------- main massing (follows the lot outline) ----------
  caja(0, 17.5, SOF, RF, 0.55, 6.9, 'concreto', SIDE);
  caja(0, 12.2, SOF, RF, 6.9, 16.9, 'concreto', SIDE);
  caja(0, 17.5, 0, 16.2, 16.9, 27.5, 'concreto', SIDE);
  caja(16.1, 17.5, 0, 16.2, 14, 16.9, 'concreto', SIDE);
  // ground floor, set back behind the arcade
  caja(0, 10.9, 0, 4.4, 4, 6.9, 'liso', WL);
  caja(10.9, 12.2, 0, 4.4, 6.2, 6.9, 'liso', WL);
  caja(0, 12.2, 0, SOF, 6.9, 16.9, 'concreto', SIDE);
  caja(12.2, 17.5, 0, SOF, 6.2, 6.9, 'liso', WL);
  caja(0, 12.2, 4.4, SOF, 4.8, 6.9, 'liso', DARK);
  caja(0, 0.2, 0, SOF, 1.1, 4.8, 'liso', W2);
  // arcade soffit
  cuad([0, SOF, 0], [17.5, SOF, 0], [17.5, SOF, 6.9], [0, SOF, 6.9], 'liso', 0x5b6065);
  caja(0.2, 17.4, 4.98, SOF, 1.1, 1.3, 'liso', 0x27384a);

  // ---------- roof ----------
  techo(0.2, 17.3, 0.9, 6.7, RF + 0.02, 'concreto', ROOF);
  techo(0.2, 12, 6.7, 16.7, RF + 0.02, 'concreto', ROOF);
  techo(0.2, 17.3, 17.1, 27.3, 16.22, 'concreto', ROOF);
  caja(0, 0.2, RF, 17.9, 0.9, 16.9, 'concreto', SIDE);
  caja(17.3, 17.5, RF, 17.9, 0.9, 6.9, 'concreto', SIDE);
  caja(12.2, 17.3, RF, 17.9, 6.7, 6.9, 'concreto', SIDE);
  caja(12, 12.2, RF, 17.9, 6.9, 16.9, 'concreto', SIDE);
  caja(0.2, 12, RF, 17.9, 16.7, 16.9, 'concreto', SIDE);
  caja(0, 0.2, 16.2, 16.8, 16.9, 27.5, 'concreto', SIDE);
  caja(17.3, 17.5, 16.2, 16.8, 16.9, 27.5, 'concreto', SIDE);
  caja(0.2, 17.3, 16.2, 16.8, 27.3, 27.5, 'concreto', SIDE);
  caja(0.2, 3.4, RF, 18.7, 8, 11.5, 'concreto', SIDE);
  caja(7.5, 11, RF, 19.2, 10, 14.5, 'concreto', 0x9a9c9c);
  ventana('frente', 8.6, 9.5, RF + 0.05, 19, 10, { vidrio: 0x3a4148, marco: 0x55585a });

  // ---------- white stone piers with chamfered corners ----------
  function pier(x0, x1, cl, cr, zf, zb, y0, y1){
    const zc = 0.18;
    const a = [x0, zb], b = [x0, zc], c = [x0 + cl, zf], d = [x1 - cr, zf], e = [x1, zc], f = [x1, zb];
    const pts = [a, b, c, d, e, f];
    for (let i = 0; i < 6; i++){
      const p = pts[i], q = pts[(i + 1) % 6];
      cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], 'liso', (i === 1 || i === 3) ? W2 : W);
    }
    for (const y of [y0, y1]){
      cuad([b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], [e[0], y, e[1]], 'liso', W);
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [e[0], y, e[1]], [f[0], y, f[1]], 'liso', W);
    }
    for (let k = 1; k < 12; k++){
      const y = y0 + (y1 - y0) * k / 12;
      pano('frente', x0 + cl, x1 - cr, y, y + 0.02, zf - 0.01, 'liso', J);
    }
    const m = (x0 + cl + x1 - cr) / 2;
    pano('frente', m - 0.01, m + 0.01, y0, y1, zf - 0.01, 'liso', J);
  }
  pier(0, 1.05, 0.16, 0.16, -0.1, 1.0, SOF, TOP);
  pier(11.5, 13.0, 0.28, 0.28, -0.1, 1.0, SOF, TOP);
  pier(16.6, 17.5, 0.16, 0.16, -0.1, 1.0, SOF, TOP);
  // lower shoulders beside each pier
  for (const s of [[1.05, 1.4], [11.2, 11.5], [13.0, 13.3], [16.3, 16.6]])
    caja(s[0], s[1], SOF, 19.3, 0.18, 0.95, 'liso', W2);

  // ---------- parapet panels above the windows ----------
  caja(1.4, 11.2, WT, PAR, 0.1, 0.9, 'liso', W);
  caja(13.3, 16.3, WT, PAR, -0.08, 0.9, 'concreto', 0xb9bab8);
  cuad([1.4, WT, 0.1], [11.2, WT, 0.1], [11.2, WT, 0.55], [1.4, WT, 0.55], 'liso', 0x55585a);
  cuad([13.3, WT, -0.08], [16.3, WT, -0.08], [16.3, WT, 0.55], [13.3, WT, 0.55], 'liso', 0x55585a);
  caja(1.4, 11.2, WT, WT + 0.12, 0.02, 0.1, 'liso', W2);
  for (let i = 1; i < 20; i++){
    const x = 1.4 + i * 0.49;
    pano('frente', x, x + 0.018, WT + 0.12, PAR, 0.09, 'liso', J);
  }
  pano('frente', 1.4, 11.2, 17.1, 17.12, 0.088, 'liso', J);

  // ---------- projecting spandrel boxes under the windows ----------
  function band(x0, x1, mat, col){
    caja(x0, x1, SOF, WB - 0.12, -0.28, 0.6, mat, col);
    caja(x0 - 0.04, x1 + 0.04, WB - 0.12, WB, -0.32, 0.6, 'liso', WL);
    cuad([x0, SOF, -0.28], [x1, SOF, -0.28], [x1, SOF, 0.6], [x0, SOF, 0.6], 'liso', 0x85888a);
  }
  band(1.25, 11.35, 'liso', W);
  band(13.1, 16.4, 'concreto', 0xb9bab8);
  for (let i = 1; i < 20; i++){
    const x = 1.25 + i * 0.505;
    pano('frente', x, x + 0.018, SOF, WB - 0.12, -0.29, 'liso', J);
  }
  pano('frente', 1.25, 11.35, 6.35, 6.37, -0.292, 'liso', J);

  // ---------- large curtain windows, uneven 5-row rhythm ----------
  const rows = [8.95, 10.65, 11.9, 13.6];
  function curtain(x0, x1, cols){
    ventana('frente', x0, x1, WB, WT, 0.55, { vidrio: GL, marco: FR, grosor: 0.09, saliente: 0.1 });
    for (const x of cols) caja(x - 0.03, x + 0.03, WB, WT, 0.45, 0.55, 'metal', FR);
    for (const y of rows) caja(x0, x1, y - 0.035, y + 0.035, 0.44, 0.55, 'metal', FR);
  }
  const c1 = [];
  for (let i = 0; i < 10; i++) c1.push(2.06 + i * 0.96);
  curtain(1.4, 11.2, c1);
  curtain(13.3, 16.3, [13.85, 14.67, 15.49]);
  // tilted open sash and rental notices
  cuad([2.1, 10.7, 0.22], [2.98, 10.7, 0.22], [2.98, 11.85, 0.45], [2.1, 11.85, 0.45], 'vidrio', 0x77828c);
  aviso('frente', 8.9, 9.65, 11.0, 11.55, 0.43, 'SE ARRIENDA', { fondo: 0xd8d2cd, tinta: 0xb03a36 });
  aviso('frente', 7.95, 8.65, 7.8, 8.25, 0.43, 'ARRIENDO', { fondo: 0x9fb4c4, tinta: 0x2c4a70 });

  // ---------- arcade columns ----------
  for (const c of [[0, 1.2], [6.75, 7.6], [11.75, 12.8], [16.45, 17.5]]){
    caja(c[0], c[1], 0, SOF, 0.1, 1.1, 'liso', WL);
    for (const y of [1.3, 2.6, 3.9]) pano('frente', c[0], c[1], y, y + 0.02, 0.09, 'liso', J);
  }
  caja(16.6, 17.3, 0, SOF, 5.0, 5.7, 'liso', 0x9c4a3c);

  // ---------- mezzanine dark glazing ----------
  ventana('frente', 0.3, 6.1, 4.42, 5.15, 4.8, { vidrio: 0x1b2027, marco: 0x2b2d30, nx: 5 });
  ventana('frente', 6.1, 12.1, 4.42, 5.15, 4.8, { vidrio: 0x1b2027, marco: 0x2b2d30, nx: 5 });
  aviso('frente', 1.4, 2.9, 4.45, 5.12, 4.7, 'SE ARRIENDA', { fondo: 0x5a1f1c, tinta: 0xf08a3c });
  aviso('frente', 9.4, 10.9, 4.5, 5.05, 4.7, 'SE ARRIENDA', { fondo: 0x3a2030, tinta: 0xe6c8d0 });

  // ---------- shopfronts ----------
  ventana('frente', 0.35, 1.75, 0.2, 2.25, 4, { vidrio: 0x5d7076, marco: 0xc8c8c4, nx: 2, ny: 2 });
  ventana('frente', 1.85, 3.0, 0.02, 2.25, 4, { vidrio: 0x46565c, marco: 0xc8c8c4, nx: 2 });
  aviso('frente', 0.45, 2.85, 2.42, 3.05, 3.9, 'TECNIARREGLOS', { fondo: 0xe0a02c, tinta: 0xfff6d8 });
  caja(0.45, 2.85, 2.42, 3.05, 3.91, 4, 'liso', 0xb87d20);
  caja(3.1, 3.55, 0, 4.4, 3.75, 4, 'liso', WL);
  ventana('frente', 3.7, 5.2, 0.02, 2.25, 4, { vidrio: 0x2c3a4a, marco: 0x8b9096, nx: 2 });
  ventana('frente', 5.3, 10.8, 0.4, 2.25, 4, { vidrio: 0x4d5f70, marco: 0x9a9fa5, nx: 6, ny: 2 });

  // purple pharmacy fascia with yellow ends and chevron
  const PU = 0x4b2c7a, YE = 0xf2c230;
  caja(3.6, 10.9, 2.35, 3.08, 3.88, 4, 'liso', PU);
  aviso('frente', 6.05, 10.1, 2.4, 3.03, 3.86, 'Droguería Colsubsidio', { fondo: PU, tinta: 0xffffff });
  cuad([3.6, 2.35, 3.86], [3.7, 2.35, 3.86], [4.15, 3.08, 3.86], [3.6, 3.08, 3.86], 'liso', YE);
  cuad([10.35, 2.35, 3.86], [10.9, 2.35, 3.86], [10.9, 3.08, 3.86], [10.7, 3.08, 3.86], 'liso', YE);
  cuad([5.45, 2.715, 3.85], [5.7, 2.715, 3.85], [6.0, 2.98, 3.85], [5.75, 2.98, 3.85], 'liso', YE);
  cuad([5.45, 2.715, 3.85], [5.7, 2.715, 3.85], [6.0, 2.45, 3.85], [5.75, 2.45, 3.85], 'liso', YE);

  // oblique end of the shopfront turning toward the lobby
  const ob = (t, y, o) => [10.9 + 1.3 * t + 0.86 * o, y, 4 + 2.2 * t - 0.51 * o];
  const oq = (t0, t1, y0, y1, o, m, c) => cuad(ob(t0, y0, o), ob(t1, y0, o), ob(t1, y1, o), ob(t0, y1, o), m, c);
  oq(0, 1, 0, 4.4, 0, 'liso', WL);
  cuad([10.9, 4.4, 4], [12.2, 4.4, 6.2], [12.2, 4.4, 6.9], [10.9, 4.4, 6.9], 'liso', W2);
  oq(0.05, 0.88, 0.4, 2.25, 0.03, 'vidrio', 0x4d5f70);
  for (const t of [0.05, 0.32, 0.6, 0.86]) oq(t, t + 0.02, 0.4, 2.25, 0.045, 'metal', 0x9a9fa5);
  oq(0.05, 0.88, 1.3, 1.35, 0.045, 'metal', 0x9a9fa5);

  // ---------- lobby entrance, Torre C ----------
  ventana('frente', 12.45, 14.4, 0.02, 2.6, 6.2, { vidrio: 0x2d4760, marco: 0x55606a, nx: 3 });
  aviso('frente', 12.6, 14.2, 3.3, 3.75, 6.17, 'Torre C', { fondo: WL, tinta: 0x55585a });
  ventana('frente', 12.4, 16.4, 4.3, 5.1, 6.2, { vidrio: 0x1b2027, marco: 0x2b2d30, nx: 4 });
  pano('frente', 12.2, 17.5, 4.1, 4.13, 6.18, 'liso', J);

  // ---------- left and right party walls: casting joints ----------
  for (let y = 6.5; y < 17; y += 1.5){
    pano('izq', 1.0, 16.9, y, y + 0.03, -0.0 + 0, 'concreto', 0x7d8081);
    pano('der', 1.0, 6.9, y, y + 0.03, 17.5, 'concreto', 0x7d8081);
  }

  // ---------- courtyard and rear windows ----------
  const op = { vidrio: 0x34404a, marco: 0x55585a, nx: 2 };
  for (const y of [6.4, 9.4, 12.4, 15.0]){
    const h = y > 14 ? 1.3 : 1.6;
    for (let i = 0; i < 4; i++)
      ventana('der', 7.6 + i * 2.35, 9.2 + i * 2.35, y, y + h, 12.2, op);
    for (let i = 0; i < 2; i++)
      ventana('fondo', 12.9 + i * 2.3, 14.5 + i * 2.3, y, y + h, 6.9, op);
  }
  for (const y of [3.6, 6.6, 9.6, 12.6])
    rejilla(0.8, 16.7, y, y + 1.7, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 27.5, op);
    }, { margenX: 0.35, margenY: 0 });
  pano('fondo', 7.6, 9.9, 0, 2.6, 27.52, 'metal', 0x5a6066);
}
