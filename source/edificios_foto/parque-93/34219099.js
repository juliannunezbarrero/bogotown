export const medidas = { ancho: 22.1, fondo: 15.6, alto: 12.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CHAPA = 0x83868a, NERVIO = 0x9a9da1, PANEL = 0x7b7d80, JUNTA = 0x3c3e41;
  const BLANCO = 0xc9ccd0, OSCURO = 0x25282b, MARCO = 0x1b1d1f, VID = 0x2f3b45;
  const MADERA = 0x9a6a40, AMAR = 0xf0a81c, SOF = 0xaeb1b4, CUB = 0x8b8c8b;
  const H = 11.7, HR = 11.4, Y1 = 3.3, Y2 = 7.9, XD = 21.95;

  // ---------- helpers ----------
  function nervF(x0, x1, y0, y1, p){
    const n = Math.max(1, Math.round((x1 - x0) / 0.16)), s = (x1 - x0) / n;
    for (let i = 0; i < n; i++) caja(x0 + i*s + s*0.25, x0 + i*s + s*0.75, y0, y1, p - 0.04, p, 'metal', NERVIO);
  }
  function nervI(z0, z1, y0, y1, p){
    const n = Math.max(1, Math.round((z1 - z0) / 0.16)), s = (z1 - z0) / n;
    for (let i = 0; i < n; i++) caja(p - 0.04, p, y0, y1, z0 + i*s + s*0.25, z0 + i*s + s*0.75, 'metal', NERVIO);
  }
  function plano(x0, x1, z0, z1, y, mat, col){
    cuad([x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1], mat, col);
  }
  // golden arches, extruded
  function arcos(cara, a0, y0, ancho, alto, p, d){
    const k = ancho / 2.22, R = 0.62*k, r = 0.36*k, n = 14;
    const P = (a, y, e) => cara === 'frente' ? [a, y, p - e] : [p + e, y, a];
    for (let m = 0; m < 2; m++){
      const c = a0 + R + m*(R + r);
      for (let i = 0; i < n; i++){
        const t0 = Math.PI*i/n, t1 = Math.PI*(i+1)/n;
        const o0 = [c - R*Math.cos(t0), y0 + alto*Math.sin(t0)], o1 = [c - R*Math.cos(t1), y0 + alto*Math.sin(t1)];
        const q0 = [c - r*Math.cos(t0), y0 + alto*0.9*Math.sin(t0)], q1 = [c - r*Math.cos(t1), y0 + alto*0.9*Math.sin(t1)];
        cuad(P(o0[0],o0[1],d), P(o1[0],o1[1],d), P(q1[0],q1[1],d), P(q0[0],q0[1],d), 'liso', AMAR);
        cuad(P(o0[0],o0[1],0), P(o1[0],o1[1],0), P(o1[0],o1[1],d), P(o0[0],o0[1],d), 'liso', 0xd18e14);
        cuad(P(q0[0],q0[1],0), P(q1[0],q1[1],0), P(q1[0],q1[1],d), P(q0[0],q0[1],d), 'liso', 0xd18e14);
      }
    }
  }

  // ---------- main volumes ----------
  caja(1.3, 17.2, 0, Y1, 1.8, 11.6, 'liso', OSCURO);            // recessed ground floor
  caja(0.4, 17.2, Y1, Y2, 0.3, 5.4, 'liso', OSCURO);            // second floor, front
  caja(4.9, 17.2, Y1, HR, 5.4, 11.6, 'liso', CHAPA);            // rear core
  caja(4.9, 17.2, Y2, HR, 0.85, 5.4, 'liso', CHAPA);            // third floor
  caja(0.06, 4.9, Y1, HR, 5.4, 11.6, 'metal', CHAPA);           // tall corrugated volume
  caja(17.2, XD, 0, HR, 0.5, 7.2, 'liso', PANEL);               // panelled volume
  caja(17.2, XD, 0, HR, 7.2, 11.6, 'liso', BLANCO);             // light rear part
  caja(1.8, 11.8, 0, 7.5, 11.6, 15.5, 'concreto', 0x9b9c9c);    // low rear block

  // soffits of the overhangs
  plano(0.15, 17.2, 0, 1.8, Y1 - 0.01, 'liso', SOF);
  plano(0.06, 1.3, 1.8, 11.6, Y1 - 0.01, 'liso', SOF);

  // ---------- front, second floor ----------
  caja(0.15, 7.6, Y1, Y2, 0, 0.3, 'metal', CHAPA);
  nervF(0.15, 7.6, Y1 + 0.06, Y2 - 0.05, 0);
  caja(7.6, 17.2, Y1, 4.15, -0.06, 0.3, 'liso', BLANCO);
  caja(7.6, 17.2, 6.85, Y2, -0.06, 0.3, 'liso', BLANCO);
  caja(17.08, 17.2, 4.15, 6.85, 0, 0.3, 'metal', 0x6d7174);
  ventana('frente', 7.6, 17.08, 4.15, 6.85, 0.28, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 7, ny: 1});
  arcos('frente', 1.2, 4.65, 2.22, 2.45, 0, 0.3);

  // ---------- front, third floor ----------
  caja(4.9, 17.2, 9.6, H, 0.55, 0.85, 'metal', CHAPA);
  caja(14.6, 17.2, Y2, 9.6, 0.55, 0.85, 'metal', CHAPA);
  nervF(4.9, 14.6, 9.66, H, 0.55);
  nervF(14.6, 17.2, Y2, H, 0.55);
  plano(4.9, 14.6, 0.55, 0.85, 9.595, 'liso', MARCO);
  pano('frente', 4.9, 14.6, 9.58, 9.66, 0.5, 'metal', MARCO);
  pano('frente', 14.56, 14.64, Y2, 9.66, 0.5, 'metal', MARCO);
  ventana('frente', 4.9, 14.6, Y2, 9.6, 0.85, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 8, ny: 1});
  ventana('izq', 1.0, 5.3, Y2, 9.75, 4.9, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});

  // ---------- front, panel joints ----------
  const pw = (XD - 17.2) / 4;
  for (let i = 0; i <= 3; i++) pano('frente', 17.2 + i*pw, 17.2 + i*pw + 0.035, 0, H, 0.49, 'liso', JUNTA);
  const filas = [1.2, 3.3, 5.4, 7.5, 9.6];
  for (const y of filas) {
    pano('frente', 17.2, XD, y - 0.018, y + 0.018, 0.488, 'liso', JUNTA);
    pano('der', 0.5, 7.2, y - 0.018, y + 0.018, XD + 0.01, 'liso', JUNTA);
  }
  for (let i = 1; i < 6; i++) pano('der', 0.5 + i*6.7/6 - 0.018, 0.5 + i*6.7/6 + 0.018, 0, H, XD + 0.012, 'liso', JUNTA);

  // ---------- front, ground floor ----------
  caja(16.75, 17.2, 0, Y1, 0.05, 1.8, 'liso', BLANCO);
  ventana('frente', 1.35, 4.3, 0.03, 3.1, 1.8, {vidrio: 0x36424a, marco: 0x55595c, grosor: 0.08, nx: 3, ny: 1});
  caja(2.42, 2.47, 0.8, 1.9, 1.66, 1.8, 'metal', 0xc4c7c9);
  caja(3.2, 3.25, 0.8, 1.9, 1.66, 1.8, 'metal', 0xc4c7c9);
  aviso('frente', 2.45, 3.2, 2.72, 2.95, 1.71, 'SALIDA', {fondo: 0x0f5a36, tinta: 0xffffff});
  ventana('frente', 4.3, 16.75, 0.12, 3.1, 1.8, {vidrio: 0x2b353c, marco: MARCO, grosor: 0.07, nx: 9, ny: 1});
  pano('frente', 1.4, 16.7, 1.28, 1.32, 1.72, 'liso', 0xb9bec0);
  aviso('frente', 5.75, 7.0, 1.75, 2.25, 1.715, 'McCafé', {fondo: 0x2a2523, tinta: 0xe6e2dc});

  // ---------- left side, second floor ----------
  caja(0.12, 0.4, Y1, 4.2, 0, 5.4, 'liso', BLANCO);
  caja(0.12, 0.4, 6.95, Y2, 0, 5.4, 'liso', BLANCO);
  caja(0.14, 0.4, 4.2, 6.95, 0, 0.2, 'metal', MARCO);
  ventana('izq', 0.2, 5.4, 4.2, 6.95, 0.38, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 5, ny: 1});
  aviso('izq', 0.9, 4.0, 7.12, 7.76, 0.1, "McDonald's", {fondo: 0xaeb2b7, tinta: 0xffffff});

  // tall corrugated wall
  nervI(5.4, 11.6, Y1 + 0.04, H, 0.06);
  nervF(0.06, 4.9, Y2, H, 5.4);
  pano('izq', 5.4, 11.6, 7.4, 7.44, 0.012, 'liso', 0x55585b);

  // ---------- left side, ground floor ----------
  ventana('izq', 1.85, 9.1, 0.08, 3.1, 1.3, {vidrio: 0x2b353c, marco: MARCO, grosor: 0.07, nx: 6, ny: 1});
  pano('izq', 1.9, 9.05, 1.28, 1.32, 1.22, 'liso', 0xb9bec0);
  aviso('izq', 7.1, 8.6, 1.8, 2.4, 1.215, 'McCafé', {fondo: 0x3a2d26, tinta: 0xe6e2dc});
  // dessert kiosk
  caja(0.5, 1.3, 0, Y1, 9.1, 11.55, 'liso', 0xd9dad9);
  ventana('izq', 9.4, 11.25, 0.95, 2.3, 0.5, {vidrio: 0x2a2f33, marco: 0x6b6e70, nx: 2, ny: 1});
  caja(0.3, 0.5, 0.86, 0.95, 9.35, 11.3, 'metal', 0x8d9092);
  aviso('izq', 9.4, 11.25, 2.62, 3.12, 0.48, 'postres', {fondo: 0xe9e4d8, tinta: 0x3a4f9a});
  const rayas = [0xf2efe8, 0xd9703a, 0xf2efe8, 0x3f78a8];
  for (let i = 0; i < 16; i++){
    const z0 = 9.3 + i*0.125, z1 = z0 + 0.125, c = rayas[i % 4];
    cuad([0.5,2.55,z0],[0.5,2.55,z1],[0.06,2.25,z1],[0.06,2.25,z0], 'liso', c);
    cuad([0.06,2.25,z0],[0.06,2.25,z1],[0.06,2.13,z1],[0.06,2.13,z0], 'liso', c);
  }

  // ---------- corner terrace ----------
  techo(0.4, 4.9, 0.3, 5.4, Y2 + 0.01, 'liso', 0x8a705a);
  caja(0.95, 4.9, 9.85, 10.9, 0.9, 5.4, 'liso', BLANCO);
  techo(1.05, 4.9, 1.0, 5.4, 10.91, 'concreto', CUB);
  plano(0.95, 4.9, 0.9, 5.4, 9.84, 'liso', 0x3b2a1e);
  for (let i = 0; i < 24; i++){
    const z = 1.0 + i*0.183;
    plano(1.05, 4.85, z, z + 0.125, 9.825, 'liso', i % 3 ? MADERA : 0x86592f);
  }
  caja(1.7, 2.0, Y2, 9.85, 1.8, 2.1, 'metal', 0x2b2e31);
  baranda('izq', 0.55, 5.35, Y2, 0.62, {alto: 1.05, color: 0xb5b9bc, vidrio: 0xa9bcc4});
  baranda('frente', 0.62, 4.88, Y2, 0.55, {alto: 1.05, color: 0xb5b9bc, vidrio: 0xa9bcc4});

  // planters and planting along the edge
  caja(0.15, 17.2, Y2, Y2 + 0.14, 0, 0.45, 'concreto', 0x9a9b98);
  caja(0.15, 0.55, Y2, Y2 + 0.14, 0.45, 5.4, 'concreto', 0x9a9b98);
  const hojas = [0x7f9a35, 0x9aad3c, 0x5f7f30, 0x6a2f3a, 0x7a3440, 0x8fa53a];
  for (let i = 0; i < 62; i++){
    const x = 0.25 + i*0.268, h = 0.12 + 0.07*((i*7) % 4);
    const rojo = Math.floor(i / 8) % 3 === 1;
    const c = rojo ? hojas[3 + i % 2] : hojas[[0,1,2,5][(i*3) % 4]];
    caja(x, x + 0.23, Y2 + 0.12, Y2 + 0.14 + h, 0.1, 0.36, 'liso', c);
  }
  for (let i = 0; i < 17; i++){
    const z = 0.5 + i*0.28, h = 0.12 + 0.06*((i*5) % 4);
    caja(0.22, 0.46, Y2 + 0.12, Y2 + 0.14 + h, z, z + 0.22, 'liso', i < 6 ? hojas[3 + i % 2] : hojas[i % 3]);
  }

  // ---------- right side street facade ----------
  ventana('der', 1.2, 6.2, 4.1, 6.9, XD, {vidrio: VID, marco: 0x3a3d40, grosor: 0.14, saliente: 0.1, nx: 4, ny: 1});
  arcos('der', 4.7, 4.3, 1.1, 1.05, XD + 0.03, 0.1);
  ventana('der', 1.2, 4.6, 0.25, 2.95, XD, {vidrio: 0x2b353c, marco: MARCO, grosor: 0.09, nx: 3, ny: 1});
  ventana('der', 4.75, 6.2, 0.03, 2.95, XD, {vidrio: 0x36424a, marco: 0x55595c, grosor: 0.09, nx: 2, ny: 1});
  pano('der', 7.18, 7.24, 0, H, XD + 0.014, 'liso', JUNTA);
  pano('der', 7.2, 11.6, 7.48, 7.51, XD + 0.01, 'liso', 0x9b9fa3);
  pano('der', 7.2, 11.6, 3.29, 3.32, XD + 0.01, 'liso', 0x9b9fa3);
  pano('der', 9.6, 10.6, 0, 2.2, XD + 0.015, 'metal', 0x686c70);

  // ---------- back ----------
  rejilla(12.6, 21.2, 3.9, 10.8, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.6, y1 - 0.8, 11.6, {vidrio: VID, marco: 0x4a4d50, nx: 2, ny: 1});
  }, {margenX: 0.7, margenY: 0.2});
  rejilla(2.4, 11.2, 3.7, 7.1, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.6, y1 - 0.8, 15.5, {vidrio: VID, marco: 0x4a4d50, nx: 2, ny: 1});
  }, {margenX: 0.7, margenY: 0.2});
  pano('fondo', 5.5, 7.3, 0, 2.4, 15.515, 'metal', 0x5f6366);
  pano('fondo', 14.5, 15.6, 0, 2.2, 11.615, 'metal', 0x5f6366);

  // ---------- roof ----------
  const e = 0.15;
  caja(17.2, XD, HR, H, 0.5, 0.5 + e, 'liso', PANEL);
  caja(XD - e, XD, HR, H, 0.5 + e, 7.2, 'liso', PANEL);
  caja(XD - e, XD, HR, H, 7.2, 11.6, 'liso', BLANCO);
  caja(0.06, XD - e, HR, H, 11.6 - e, 11.6, 'liso', CHAPA);
  caja(0.06, 0.06 + e, HR, H, 5.4, 11.6 - e, 'metal', CHAPA);
  caja(0.06 + e, 4.9, HR, H, 5.4, 5.4 + e, 'metal', CHAPA);
  caja(4.9, 4.9 + e, HR, H, 0.85, 5.4 + e, 'metal', CHAPA);
  techo(5.05, XD - e, 0.85, 11.45, HR + 0.01, 'concreto', CUB);
  techo(0.21, 5.05, 5.55, 11.45, HR + 0.01, 'concreto', CUB);
  techo(1.9, 11.7, 11.65, 15.4, 7.51, 'concreto', CUB);
  caja(8, 10, HR, 12.3, 6.5, 8.2, 'metal', 0xa3a6a8);
  caja(11, 12.6, HR, 12.2, 6.6, 8.1, 'metal', 0x94989a);
  caja(14, 15, HR, 12.1, 8.2, 9.4, 'metal', 0xa3a6a8);
  caja(3.5, 6, 7.5, 8.4, 12.8, 14.4, 'metal', 0x9a9da0);
  caja(4.92, 5.02, HR, 12.45, 0.9, 1.0, 'metal', 0x3a3d40);
  caja(12.25, 12.35, HR, 12.4, 0.85, 0.95, 'metal', 0x3a3d40);
  caja(12.35, 12.75, 12.1, 12.18, 0.85, 0.95, 'metal', 0x3a3d40);
}
