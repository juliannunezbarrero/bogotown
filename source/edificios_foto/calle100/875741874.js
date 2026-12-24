export const medidas = { ancho: 22, fondo: 29.6, alto: 35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xc9c0b0, PIEDRA2 = 0xb7a993, JUNTA = 0x8a8172, MURO = 0xb5ada0;
  const BRONCE = 0x4b463c, OSCURO = 0x2b2a28, TEAL = 0x9cc3bd, TEAL2 = 0x86aca6;
  const VID = 0x59616a, VIDPB = 0x3f4a47, GRIS = 0x8b8c8a, VERDE = 0x7f9490, BLANCO = 0xe9e7ee;
  const ZB = 22;            // back of the main volumes
  const X0 = 2.4;           // left side of the wing
  const XP = 17.6, XT = 19; // stone pier between wing and tower

  // ---------- MASSING ----------
  caja(0, X0, 0, 7.4, 0.7, 29.5, 'ladrillo', 0xaea594);          // sign annex
  caja(0, X0, 7.4, 7.55, 0.62, 29.5, 'concreto', 0x9d9482);
  caja(X0, 22, 0, 4.7, 0.9, ZB, 'concreto', MURO);               // recessed ground floor
  caja(X0, 22, 0, 6.5, ZB, 29.5, 'concreto', MURO);              // rear podium
  techo(X0 + 0.1, 21.9, ZB + 0.1, 29.4, 6.52, 'concreto', GRIS);
  caja(X0, XP, 4.7, 18.6, 0.6, ZB, 'concreto', PIEDRA2);         // wing
  caja(XP, 22, 4.7, 30.6, 0.6, ZB, 'concreto', PIEDRA2);         // tower
  caja(XP, 22, 30.6, 32, 1.8, ZB, 'concreto', PIEDRA2);
  caja(XP, XT, 30.6, 32, 0.6, 1.8, 'concreto', PIEDRA2);
  caja(XP, 22, 32, 33.2, 0, ZB, 'concreto', PIEDRA);             // tower crown
  cuad([XT, 32, 0], [22, 32, 0], [22, 32, 1.8], [XT, 32, 1.8], 'concreto', 0x9b9282);
  techo(XP + 0.2, 21.8, 0.2, ZB - 0.2, 33.22, 'concreto', GRIS);

  // Stone band over the ground floor, and piers
  caja(X0, 22, 4.7, 6.5, 0, 0.6, 'concreto', PIEDRA);
  cuad([X0, 4.69, 0], [22, 4.69, 0], [22, 4.69, 0.9], [X0, 4.69, 0.9], 'liso', 0x6d675c);
  caja(X0, 3.9, 6.5, 18.9, 0, 0.6, 'concreto', PIEDRA);
  caja(XP, XT, 8.1, 32, 0, 0.6, 'concreto', PIEDRA);
  cuad([XP, 8.09, 0], [XT, 8.09, 0], [XT, 8.09, 0.6], [XP, 8.09, 0.6], 'liso', 0x6d675c);

  // Stone joints
  const zj = -0.012;
  pano('frente', X0, 22, 5.6, 5.625, zj, 'liso', JUNTA);
  for (let i = 1; i < 14; i++) pano('frente', X0 + i * 1.4, X0 + i * 1.4 + 0.025, 4.7, 6.5, zj, 'liso', JUNTA);
  for (let y = 7.25; y < 18.8; y += 0.75) pano('frente', X0, 3.9, y, y + 0.025, zj, 'liso', JUNTA);
  for (let y = 8.85; y < 32.1; y += 0.75) pano('frente', XP, XT, y, y + 0.025, zj, 'liso', JUNTA);
  let fila = 0;
  for (let y = 7.75; y < 18.4; y += 0.75) {
    pano('izq', 0.6, ZB, y, y + 0.025, X0 - 0.012, 'liso', JUNTA);
    for (let z = 2 + (fila % 2) * 1.2; z < ZB; z += 2.4)
      pano('izq', z, z + 0.025, y, Math.min(y + 0.75, 18.6), X0 - 0.012, 'liso', JUNTA);
    fila++;
  }
  // some tinted stones on the blank side wall
  for (let i = 0; i < 26; i++) {
    const f = (i * 5) % 14, c = (i * 3) % 8;
    const z = 2.03 + (f % 2) * 1.2 + c * 2.4, y = 7.78 + f * 0.75;
    if (z + 2.35 < ZB) pano('izq', z, z + 2.35, y, y + 0.72, X0 - 0.008, 'concreto', i % 2 ? 0xc0aa88 : 0xa89c8a);
  }
  for (let y = 21.95; y < 32; y += 0.75) pano('izq', 0.6, ZB, y, y + 0.025, XP - 0.012, 'liso', JUNTA);
  for (let y = 1.5; y < 32; y += 1.5) pano('der', 0.9, ZB, y, y + 0.025, 22, 'liso', JUNTA);

  // ---------- WINDOW RHYTHM ----------
  const bahias = [];
  let x = 3.9;
  [1.2, 1.1, 1.9, 1.9, 1.9, 1.9, 1.9, 1.9].forEach(w => { bahias.push([x, x + w]); x += w; });
  const opt = { vidrio: VID, marco: BRONCE, grosor: 0.06, saliente: 0.07 };
  function hilera(lista, y0, y1) {
    lista.forEach(([a, b]) => {
      const n = 0.27;
      ventana('frente', a + 0.02, b - n - 0.02, y0, y1, 0.6, opt);
      ventana('frente', b - n, b - 0.01, y0, y1, 0.6, { vidrio: 0x454b50, marco: BRONCE, grosor: 0.045, saliente: 0.11 });
    });
  }
  const torre = [[XT, 20.5], [20.5, 22]];

  // Teal glass spandrel with its bronze ledges
  function antepecho(a, b, g, paso) {
    caja(a, b, g, g + 0.2, 0.42, 0.6, 'metal', OSCURO);
    caja(a, b, g + 0.2, g + 0.48, 0.32, 0.6, 'liso', TEAL2);
    caja(a, b, g + 0.48, g + 0.55, 0.2, 0.6, 'metal', BRONCE);
    caja(a, b, g + 0.55, g + 1.5, 0.3, 0.6, 'liso', TEAL);
    caja(a, b, g + 1.5, g + 1.58, 0.2, 0.6, 'metal', BRONCE);
    cuad([a, g - 0.005, 0.32], [b, g - 0.005, 0.32], [b, g - 0.005, 0.6], [a, g - 0.005, 0.6], 'metal', OSCURO);
    const n = Math.max(1, Math.round((b - a) / paso));
    for (let i = 1; i < n; i++) {
      const xx = a + (b - a) * i / n;
      pano('frente', xx - 0.012, xx + 0.012, g + 0.55, g + 1.5, 0.288, 'liso', 0x6f928d);
    }
  }

  // Level 2: continuous windows passing under the tower pier
  hilera(bahias, 6.52, 8.08);
  hilera([[XP, XT], [XT, 20.5], [20.5, 22]], 6.52, 8.08);
  // Wing, levels 3 to 5 and terrace spandrel
  for (let k = 0; k < 4; k++) {
    const g = 8.1 + 3 * k;
    antepecho(3.9, XP, g, 1.25);
    if (k < 3) hilera(bahias, g + 1.58, g + 2.98);
  }
  // Tower, levels 3 to 9 and top spandrel
  for (let k = 0; k < 8; k++) {
    const g = 8.1 + 3 * k;
    antepecho(XT, 22, g, 1);
    if (k < 7) hilera(torre, g + 1.58, g + 2.98);
  }
  ventana('frente', XT + 0.05, 21.95, 30.68, 31.95, 1.8, { vidrio: 0x3a4146, marco: OSCURO, nx: 3 });

  // ---------- WING TERRACE AND STONE CANOPY ----------
  techo(X0 + 0.1, XP, 0.7, ZB - 0.1, 18.62, 'concreto', 0x77746d);
  caja(4.6, XP, 18.6, 20.1, 2.6, ZB - 0.5, 'liso', 0x35322e);
  rejilla(4.7, 17.5, 18.72, 20.02, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.6, { vidrio: 0x343a3d, marco: OSCURO, nx: 2 });
  }, { margenX: 0.08, margenY: 0 });
  rejilla(3, 21, 18.72, 20.02, 6, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 4.6, { vidrio: 0x343a3d, marco: OSCURO, nx: 2 });
  }, { margenX: 0.1, margenY: 0 });
  caja(2.9, XP, 20.1, 21.2, 0, ZB, 'concreto', PIEDRA);
  cuad([2.9, 20.09, 0], [XP, 20.09, 0], [XP, 20.09, ZB], [2.9, 20.09, ZB], 'concreto', 0x8f8778);
  techo(3.1, XP, 0.2, ZB - 0.2, 21.22, 'concreto', GRIS);
  for (let i = 1; i < 11; i++) pano('frente', 2.9 + i * 1.336, 2.925 + i * 1.336, 20.1, 21.2, zj, 'liso', JUNTA);
  for (let i = 1; i < 14; i++) pano('izq', i * 1.55, i * 1.55 + 0.025, 20.1, 21.2, 2.888, 'liso', JUNTA);
  for (let i = 0; i < 5; i++) caja(3, 3.35, 18.6, 20.1, 0.75 + i * 5.1, 1.1 + i * 5.1, 'concreto', PIEDRA2);
  for (let i = 1; i < 4; i++) caja(3.9 + i * 3.4, 4.05 + i * 3.4, 18.6, 20.1, 0.7, 0.85, 'metal', OSCURO);
  baranda('izq', 0.7, ZB - 0.1, 18.6, 2.5, { alto: 0.9, color: OSCURO, cada: 0.6 });

  // Grey-green concrete frame on the wing roof, against the tower
  caja(14.2, 14.95, 21.2, 27, 11, 13, 'concreto', VERDE);
  caja(16.85, XP, 21.2, 27, 11, 13, 'concreto', VERDE);
  caja(14.95, 16.85, 25.9, 27, 11, 13, 'concreto', VERDE);
  caja(14.95, 16.85, 21.2, 23.4, 11, 13, 'concreto', VERDE);
  cuad([14.95, 25.89, 11], [16.85, 25.89, 11], [16.85, 25.89, 13], [14.95, 25.89, 13], 'concreto', 0x65756f);
  caja(6, 8.4, 21.2, 22.3, 13, 16, 'metal', 0x9a9c9b);
  caja(9.4, 11, 21.2, 22.1, 14, 16, 'metal', 0x8d9090);

  // ---------- TOWER ROOF: PENTHOUSE AND STEEL PERGOLA ----------
  caja(18.4, 21.7, 33.2, 34.6, 5, 15, 'liso', 0x5b6264);
  ventana('frente', 18.5, 21.6, 33.3, 34.5, 5, { vidrio: VID, marco: BRONCE, nx: 3 });
  ventana('izq', 5.2, 14.8, 33.3, 34.5, 18.4, { vidrio: VID, marco: BRONCE, nx: 6 });
  const AC = 0x6c757c;
  caja(16.6, 22, 34.88, 35, 0.1, 0.22, 'metal', AC);
  caja(16.6, 22, 34.88, 35, 4.4, 4.52, 'metal', AC);
  for (let i = 0; i < 6; i++) {
    const a = 16.6 + i * 1.056;
    caja(a, a + 0.1, 34.88, 35, 0.22, 4.4, 'metal', AC);
    if (i > 0) caja(a, a + 0.1, 33.2, 34.88, 0.1, 0.2, 'metal', AC);
  }
  for (let i = 0; i < 4; i++) {
    const z = 4.4 + i * 4;
    caja(17.7, 17.8, 33.2, 34.88, z, z + 0.12, 'metal', AC);
    caja(16.6, 17.8, 34.88, 35, z, z + 0.1, 'metal', AC);
  }
  caja(16.6, 16.7, 34.88, 35, 4.4, 16.5, 'metal', AC);
  caja(17.7, 17.8, 34.88, 35, 4.4, 16.5, 'metal', AC);

  // ---------- GROUND FLOOR ----------
  let g = 3.1;
  [1.85, 1.85, 0.55, 1.9, 1.9, 0.55, 1.95, 1.95, 0.5, 1.6].forEach((w, i) => {
    ventana('frente', g, g + w, 2, 4.62, 0.9, {
      vidrio: i === 5 ? 0x1d2122 : VIDPB, marco: BRONCE, grosor: 0.06, saliente: 0.08, ny: 2
    });
    g += w;
  });
  caja(3, 17.75, 1.9, 2, 0.74, 0.9, 'metal', BRONCE);
  // fine coursing of the pale base wall
  for (let y = 0.3; y < 1.85; y += 0.3) pano('frente', X0, 17.75, y, y + 0.015, 0.888, 'liso', 0x9b9385);
  // basement louvres
  pano('frente', 3.3, 8.3, 0.3, 1, 0.87, 'liso', 0x24231f);
  caja(3.2, 8.4, 1, 1.08, 0.78, 0.9, 'concreto', PIEDRA);
  caja(8.3, 8.4, 0.3, 1, 0.78, 0.9, 'concreto', PIEDRA);
  for (let i = 0; i < 6; i++) caja(3.3, 8.3, 0.34 + i * 0.11, 0.38 + i * 0.11, 0.81, 0.9, 'metal', 0x5c574c);

  // Entrance under the tower
  ventana('frente', 17.8, 18.85, 0.1, 4.62, 0.9, { vidrio: 0x2f3839, marco: OSCURO, ny: 3 });
  ventana('frente', 18.85, 21.95, 2.7, 4.62, 0.9, { vidrio: 0x2f3839, marco: OSCURO, nx: 3 });
  ventana('frente', 18.85, 20.4, 0.05, 2.7, 0.9, { vidrio: 0x394344, marco: OSCURO, grosor: 0.09 });
  ventana('frente', 20.4, 21.95, 0.05, 2.7, 0.9, { vidrio: 0x394344, marco: OSCURO, grosor: 0.09 });
  caja(20.24, 20.29, 0.9, 1.7, 0.76, 0.9, 'metal', 0xc4c6c6);
  caja(20.51, 20.56, 0.9, 1.7, 0.76, 0.9, 'metal', 0xc4c6c6);

  // Sloping entrance canopy
  const CX = 19.1, CG = 0x77716a;
  inclinado(CX, 22, 7.65, -1.5, 8.05, 0.55, 'metal', 0x8d8a84);
  cuad([CX, 7.4, -1.5], [22, 7.4, -1.5], [22, 6.9, 0.55], [CX, 6.9, 0.55], 'liso', CG);
  cuad([CX, 7.4, -1.5], [22, 7.4, -1.5], [22, 7.65, -1.5], [CX, 7.65, -1.5], 'metal', 0xa7a39b);
  cuad([CX, 7.4, -1.5], [CX, 7.65, -1.5], [CX, 8.05, 0.55], [CX, 6.9, 0.55], 'metal', 0x98948c);
  cuad([22, 7.4, -1.5], [22, 7.65, -1.5], [22, 8.05, 0.55], [22, 6.9, 0.55], 'metal', 0x98948c);

  // Floodlights on the stone band
  for (let i = 0; i < 5; i++) {
    const a = 5.8 + i * 2.75;
    caja(a, a + 0.05, 6.42, 6.47, -0.6, 0, 'metal', 0x9a9a96);
    caja(a - 0.2, a + 0.25, 6.45, 6.55, -0.8, -0.55, 'metal', 0xb9b9b4);
  }

  // ---------- HOTEL SIGN ----------
  caja(0.1, 2.32, 2.8, 7.15, 0.5, 0.7, 'metal', 0x8b8a90);
  pano('frente', 0.14, 2.28, 2.84, 7.11, 0.488, 'liso', 0x1e1c29);
  aviso('frente', 0.2, 2.22, 4.5, 4.82, 0.475, 'BOGOTÁ PLAZA', { fondo: 0x1e1c29, tinta: BLANCO });
  aviso('frente', 0.7, 1.72, 4.18, 4.48, 0.475, 'HOTEL', { fondo: 0x1e1c29, tinta: BLANCO });
  const cx = 1.21, zl = 0.474;
  function trazo(ax, ay, bx, by, t) {
    const dx = bx - ax, dy = by - ay, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / l * t / 2, ny = dx / l * t / 2;
    cuad([ax + nx, ay + ny, zl], [bx + nx, by + ny, zl], [bx - nx, by - ny, zl], [ax - nx, ay - ny, zl], 'liso', BLANCO);
  }
  function curva(ax, ay, mx, my, bx, by) {
    let px = ax, py = ay;
    for (let i = 1; i <= 6; i++) {
      const t = i / 6, u = 1 - t;
      const qx = u * u * ax + 2 * u * t * mx + t * t * bx;
      const qy = u * u * ay + 2 * u * t * my + t * t * by;
      trazo(px, py, qx, qy, 0.028);
      px = qx; py = qy;
    }
  }
  [-1, 1].forEach(s => {
    curva(cx, 5.2, cx + s * 0.3, 5.5, cx, 5.85);
    curva(cx, 5.2, cx + s * 0.05, 5.5, cx + s * 0.3, 5.62);
    curva(cx, 5.2, cx + s * 0.36, 5.25, cx + s * 0.3, 5.62);
    curva(cx + s * 0.04, 5.13, cx + s * 0.36, 5.08, cx + s * 0.44, 5.32);
    curva(cx + s * 0.04, 5.05, cx + s * 0.42, 4.98, cx + s * 0.54, 5.22);
    curva(cx + s * 0.04, 4.97, cx + s * 0.46, 4.88, cx + s * 0.64, 5.12);
  });
  [[-0.38, 5.72], [-0.21, 5.89], [0, 5.98], [0.21, 5.89], [0.38, 5.72]].forEach(([dx, y]) => {
    const r = 0.035;
    cuad([cx + dx - r, y, zl], [cx + dx, y + r, zl], [cx + dx + r, y, zl], [cx + dx, y - r, zl], 'liso', BLANCO);
  });

  // ---------- BACK ----------
  for (let k = 0; k < 4; k++) {
    rejilla(3, 17.2, 6.9 + k * 3, 8.4 + k * 3, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: VID, marco: BRONCE, nx: 2 });
    }, { margenX: 0.25, margenY: 0 });
  }
  for (let k = 0; k < 8; k++) {
    rejilla(17.9, 21.8, 6.9 + k * 3, 8.4 + k * 3, 2, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: VID, marco: BRONCE, nx: 2 });
    }, { margenX: 0.2, margenY: 0 });
  }
  rejilla(3, 18, 2.4, 4, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 29.5, { vidrio: VIDPB, marco: BRONCE, nx: 2 });
  }, { margenX: 0.4, margenY: 0 });
  pano('fondo', 18.8, 21, 0, 2.6, 29.52, 'metal', 0x6b6d6c);
}
