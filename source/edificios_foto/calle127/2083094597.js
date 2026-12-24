export const medidas = { ancho: 10.3, fondo: 18.4, alto: 11.65 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x242528, CAJON = 0x2e2f33, JUNTA = 0x17181a, BORDE = 0x3a3b3f;
  const MARCO = 0x131416, VID = 0x46535a, VIDPB = 0x263036, GRIS = 0x77777a;
  const X0 = 0.05, X1 = 10.25, ZB = 17.6, ZR = 0.45, ZC = -0.6;

  // ---------- massing ----------
  caja(X0, X1, 0, 9.5, ZR, ZB, 'liso', NEGRO);
  // front skin, leaving the display window and the shopfront recessed
  caja(X0, 0.95, 3.25, 7.9, 0, ZR, 'liso', NEGRO);
  caja(9.2, X1, 3.25, 7.9, 0, ZR, 'liso', NEGRO);
  caja(0.95, 9.2, 3.25, 5.3, 0, ZR, 'liso', NEGRO);
  caja(0.95, 9.2, 7.4, 7.9, 0, ZR, 'liso', NEGRO);
  caja(X0, 3.35, 0, 3.25, 0, ZR, 'liso', NEGRO);
  caja(9.45, X1, 0, 3.25, 0, ZR, 'liso', NEGRO);

  // projecting top fascia box
  caja(X0, X1, 7.9, 10.4, ZC, ZR + 0.15, 'liso', CAJON);
  caja(X0, X1, 10.4, 10.45, ZC, ZR + 0.15, 'metal', BORDE);
  // fascia panel joints
  for (const x of [2.95, 5.5, 8.1]) pano('frente', x - 0.012, x + 0.012, 7.9, 10.4, ZC - 0.008, 'liso', JUNTA);
  pano('frente', X0, X1, 7.9, 7.95, ZC - 0.009, 'liso', JUNTA);

  // side and rear parapets, roof
  caja(X0, X0 + 0.2, 9.5, 10.0, ZR + 0.15, ZB, 'liso', NEGRO);
  caja(X1 - 0.2, X1, 9.5, 10.0, ZR + 0.15, ZB, 'liso', NEGRO);
  caja(X0 + 0.2, X1 - 0.2, 9.5, 10.0, ZB - 0.2, ZB, 'liso', NEGRO);
  techo(X0 + 0.2, X1 - 0.2, ZR + 0.15, ZB - 0.2, 9.52, 'concreto', 0x6d6c69);
  // plausible rooftop equipment and skylights
  caja(6.9, 8.9, 9.5, 10.5, 12.6, 14.6, 'liso', 0x3b3c3f);
  caja(1.8, 2.9, 9.5, 10.2, 13.2, 14.1, 'metal', 0x9b9d9c);
  caja(3.3, 4.4, 9.5, 10.2, 13.2, 14.1, 'metal', 0x9b9d9c);
  for (let i = 0; i < 3; i++) {
    const z = 3.2 + i * 3;
    caja(3.6, 6.7, 9.5, 9.72, z, z + 1.3, 'metal', 0x55575a);
    techo(3.7, 6.6, z + 0.1, z + 1.2, 9.735, 'vidrio', 0x74858c);
  }

  // floodlight poles on the front parapet
  for (const x of [3.1, 7.75]) {
    caja(x - 0.03, x + 0.03, 10.4, 11.55, -0.3, -0.24, 'metal', 0x1b1c1e);
    caja(x - 0.14, x + 0.14, 11.5, 11.62, -0.52, -0.22, 'metal', 0x1b1c1e);
  }

  // ---------- upper display window ----------
  caja(0.75, 0.95, 5.15, 7.6, -0.1, 0.02, 'metal', MARCO);
  caja(9.2, 9.4, 5.15, 7.6, -0.1, 0.02, 'metal', MARCO);
  caja(0.95, 9.2, 7.4, 7.6, -0.1, 0.02, 'metal', MARCO);
  caja(0.95, 9.2, 5.15, 5.3, -0.1, 0.02, 'metal', MARCO);
  const vx = [0.95, 3.6, 6.65, 9.2];
  for (let i = 0; i < 3; i++) {
    ventana('frente', vx[i], vx[i + 1], 5.3, 7.4, ZR, {vidrio: VID, marco: MARCO, grosor: 0.05});
  }
  // motorcycle poster behind the central pane
  const zp = 0.375;
  caja(3.66, 6.59, 5.36, 7.2, zp, ZR, 'liso', 0xb9bdbd);
  const poster = (pts, c, d) => cuad(
    [pts[0], pts[1], zp - d], [pts[2], pts[3], zp - d],
    [pts[4], pts[5], zp - d], [pts[6], pts[7], zp - d], 'liso', c);
  poster([3.7, 5.75, 4.9, 5.95, 5.0, 6.65, 4.1, 6.35], 0x7b8284, 0.006);
  poster([4.45, 5.9, 5.75, 5.9, 5.6, 6.75, 4.75, 6.6], 0x37393b, 0.01);
  poster([4.95, 6.6, 5.45, 6.6, 5.35, 7.08, 5.05, 7.08], 0x2b2c2e, 0.012);
  aviso('frente', 4.85, 6.5, 5.6, 6.05, zp - 0.018, 'VOICE COMMAND', {fondo: 0x202123, tinta: 0xe9c75a});

  // band between storeys: panel joints
  for (const x of [3.35, 6.35]) pano('frente', x - 0.012, x + 0.012, 3.25, 5.15, -0.008, 'liso', 0x4a4b4e);
  pano('frente', X0, X1, 5.03, 5.055, -0.009, 'liso', JUNTA);

  // ---------- ground floor shopfront ----------
  caja(3.25, 9.55, 3.2, 3.32, -0.08, 0.02, 'metal', MARCO);
  ventana('frente', 3.35, 5.05, 0.12, 3.2, ZR, {vidrio: VIDPB, marco: MARCO, grosor: 0.06});
  ventana('frente', 5.05, 6.65, 2.45, 3.2, ZR, {vidrio: VIDPB, marco: MARCO, grosor: 0.06});
  ventana('frente', 5.05, 6.65, 0.03, 2.45, ZR, {vidrio: 0x1d262b, marco: 0x2b2d30, grosor: 0.07, nx: 2, ny: 1});
  ventana('frente', 6.65, 8.05, 0.12, 3.2, ZR, {vidrio: VIDPB, marco: MARCO, grosor: 0.06});
  ventana('frente', 8.05, 9.45, 0.12, 3.2, ZR, {vidrio: VIDPB, marco: MARCO, grosor: 0.06});
  // door pulls and threshold
  caja(5.72, 5.76, 0.9, 1.6, 0.35, ZR, 'metal', 0xb4b6b6);
  caja(5.94, 5.98, 0.9, 1.6, 0.35, ZR, 'metal', 0xb4b6b6);
  caja(3.35, 9.45, 0, 0.05, 0.02, ZR, 'concreto', 0x74706a);
  aviso('frente', 7.75 + 0.4, 9.2, 2.6, 2.95, 0.38, 'OPEN', {fondo: 0x263036, tinta: 0xc9d6d6});

  // ---------- signs ----------
  aviso('frente', 0.55, 2.3, 8.65, 9.25, ZC - 0.02, 'BOGOTÁ', {fondo: CAJON, tinta: 0xf0f0ee});
  aviso('frente', 7.25, 9.9, 8.62, 9.5, ZC - 0.02, 'Benelli', {fondo: CAJON, tinta: 0xf4f4f2});
  aviso('frente', 0.75, 3.25, 3.45, 3.92, -0.02, 'Calle 127 # 7a-85', {fondo: NEGRO, tinta: 0xf0f0ee});

  // round Benelli emblem
  const cx = 6.5, cy = 9.13, N = 24;
  const disco = (r, z, mat, color) => {
    for (let i = 0; i < N; i += 2) {
      const p = k => [cx + r * Math.cos(k * 2 * Math.PI / N), cy + r * Math.sin(k * 2 * Math.PI / N), z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), mat, color);
    }
  };
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N, r = 0.63;
    const ax = cx + r * Math.cos(a), ay = cy + r * Math.sin(a);
    const bx = cx + r * Math.cos(b), by = cy + r * Math.sin(b);
    cuad([ax, ay, ZC], [bx, by, ZC], [bx, by, ZC - 0.1], [ax, ay, ZC - 0.1], 'metal', 0xa9adab);
  }
  disco(0.63, ZC - 0.1, 'liso', 0xc9cdca);
  disco(0.57, ZC - 0.106, 'liso', 0x86ab91);
  disco(0.43, ZC - 0.112, 'liso', 0xc3cbc4);
  aviso('frente', cx - 0.42, cx + 0.42, cy - 0.11, cy + 0.13, ZC - 0.118, 'Benelli', {fondo: 0xc3cbc4, tinta: 0x35423a});

  // stars: used in the emblem and in the Moto Planet logo
  const estrella = (sx, sy, r, z, color) => {
    const q = (k, rr) => [sx + rr * Math.sin(k * Math.PI / 5), sy + rr * Math.cos(k * Math.PI / 5), z];
    for (let i = 0; i < 5; i++) {
      cuad([sx, sy, z], q(2 * i - 1, r * 0.45), q(2 * i, r), q(2 * i + 1, r * 0.45), 'liso', color);
    }
  };
  estrella(cx, cy + 0.27, 0.08, ZC - 0.118, 0x6f9a7c);
  estrella(cx - 0.2, cy + 0.22, 0.06, ZC - 0.118, 0x6f9a7c);
  estrella(cx + 0.2, cy + 0.22, 0.06, ZC - 0.118, 0x6f9a7c);

  // Moto Planet logo
  aviso('frente', 1.4, 2.95, 2.8, 3.15, -0.02, 'Moto', {fondo: NEGRO, tinta: 0xf2f2f2});
  aviso('frente', 1.4, 2.95, 2.45, 2.8, -0.02, 'Planet', {fondo: NEGRO, tinta: 0xf2f2f2});
  pano('frente', 1.35, 2.8, 2.37, 2.43, -0.02, 'liso', 0xc4222b);
  estrella(1.2, 2.8, 0.42, -0.022, 0xf0f0f0);
  estrella(1.2, 2.8, 0.34, -0.03, 0xc4222b);

  // Italian tricolour strip
  const bandera = [0x2f8f4e, 0xeeeeea, 0xc42e30];
  for (let i = 0; i < 3; i++) {
    caja(8.2 + i * 0.41, 8.61 + i * 0.41, 3.6, 3.84, -0.05, 0, 'liso', bandera[i]);
  }

  // ---------- side party walls: panel joints ----------
  for (const cara of ['izq', 'der']) {
    const p = cara === 'izq' ? X0 - 0.01 : X1 + 0.01;
    for (let i = 1; i < 6; i++) {
      const z = ZR + i * 2.86;
      pano(cara, z - 0.015, z + 0.015, 0, 9.5, p, 'liso', JUNTA);
    }
    pano(cara, 0, ZB, 5.03, 5.06, p, 'liso', JUNTA);
    pano(cara, 0, ZB, 0, 0.25, p, 'concreto', 0x4a4a4b);
  }

  // ---------- back ----------
  rejilla(0.8, 9.5, 5.5, 7.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0});
  ventana('fondo', 5.8, 9.2, 1.1, 2.8, ZB, {vidrio: VIDPB, marco: MARCO, nx: 3, ny: 1});
  caja(1.2, 4.2, 0, 2.8, ZB, ZB + 0.05, 'metal', GRIS);
  for (let i = 1; i < 7; i++) pano('fondo', 1.2, 4.2, i * 0.4, i * 0.4 + 0.03, ZB + 0.06, 'metal', 0x55565a);
}
