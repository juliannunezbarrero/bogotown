export const medidas = { ancho: 53.8, fondo: 42.9, alto: 5.36 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xaeb2b8, GRIS2 = 0x8d9197, NAVY = 0x1f1d38, NAVY2 = 0x151428, BLANCO = 0xd3d4d8;
  const TEAL = 0x3f9c97, TEAL2 = 0x37908c, NEGRO = 0x17191c, LADR = 0x9c4e38, VERDE = 0x9db87c, VERDE2 = 0xb7cd97;
  const PAPEL = 0xb9a56c, CONC = 0x9a9891, ZINC = 0x9aa0a3;

  // polyline painted on the main facade
  const trazo = (pts, w, z, color) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const dx = bx - ax, dy = by - ay, l = Math.sqrt(dx * dx + dy * dy) || 1;
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      cuad([ax + nx, ay + ny, z], [bx + nx, by + ny, z], [bx - nx, by - ny, z], [ax - nx, ay - ny, z], 'liso', color);
    }
  };

  // ---------- yard slab, ties all volumes together ----------
  caja(19.5, 47.3, 0, 0.08, 0.1, 8.4, 'concreto', 0x85847f);
  caja(47.3, 53.8, 0, 0.08, 0.1, 5.1, 'concreto', 0x85847f);

  // ================= 1. GREY SHOP (x 0 - 13.8) =================
  caja(0, 13.8, 0, 4.5, 0.25, 20, 'concreto', 0xa3a5a6);
  caja(13.8, 15.9, 0, 4.5, 6.4, 20, 'concreto', 0xa3a5a6);
  caja(0, 13.8, 3.3, 5.15, -0.05, 0.4, 'liso', GRIS);
  caja(0, 13.8, 5.15, 5.2, -0.09, 0.44, 'metal', GRIS2);
  caja(0, 0.2, 4.5, 5.1, 0.4, 20, 'concreto', GRIS2);
  caja(0.2, 15.9, 4.5, 4.9, 19.8, 20, 'concreto', GRIS2);
  caja(15.7, 15.9, 4.5, 4.9, 6.4, 19.8, 'concreto', GRIS2);
  techo(0.2, 13.8, 0.4, 19.8, 4.52, 'metal', 0x8a8f92);
  for (let z = 5; z < 18; z += 4) caja(3, 11, 4.5, 4.75, z, z + 1.2, 'metal', 0xb9c0c2);
  for (let x = 1.35; x < 13.6; x += 1.36) pano('frente', x - 0.012, x + 0.012, 3.3, 5.15, -0.06, 'liso', 0x7f838a);
  pano('frente', 0, 13.8, 3.3, 3.36, -0.06, 'liso', 0x777b81);
  // pillars
  const pil = [[0, 0.15], [7.4, 8.15], [11.0, 11.75], [13.62, 13.8]];
  for (const [a, b] of pil) caja(a, b, 0, 3.3, 0, 0.3, 'liso', GRIS);
  caja(0.15, 7.4, 0, 0.14, 0.05, 0.3, 'concreto', 0x77756f);
  caja(8.15, 11.0, 0, 0.05, 0.05, 0.3, 'concreto', 0x77756f);
  caja(11.75, 13.62, 0, 0.14, 0.05, 0.3, 'concreto', 0x77756f);
  // glazing: clear top lights and glass papered over from inside
  const papel = (a, b, y0, y1, s) => {
    ventana('frente', a, b, y0, y1, 0.25, { vidrio: PAPEL, marco: 0x8f9499, grosor: 0.05 });
    const nx = Math.max(3, Math.round((b - a) / 0.36));
    const tonos = [0xc7b57e, 0xa9965f, 0xbfae7c, 0x9d905f, 0xcbbd8c];
    rejilla(a + 0.07, b - 0.07, y0 + 0.07, y1 - 0.07, nx, 6, (x0, x1, v0, v1, i, j) => {
      const k = (i * 7 + j * 5 + i * j * 3 + s) % 9;
      if (k < 5) caja(x0, x1, v0, v1, 0.2, 0.26, 'liso', tonos[k]);
    }, { margenX: 0.012, margenY: 0.012 });
  };
  for (let i = 0; i < 4; i++) {
    const w = 7.25 / 4, a = 0.15 + i * w;
    ventana('frente', a, a + w, 2.45, 3.3, 0.25, { vidrio: 0x56625f, marco: 0x8f9499, grosor: 0.05 });
    papel(a, a + w, 0.14, 2.45, i * 2);
  }
  ventana('frente', 8.15, 11.0, 2.55, 3.3, 0.25, { vidrio: 0x4c5654, marco: 0x9a9fa4, grosor: 0.06 });
  papel(8.15, 9.575, 0.05, 2.55, 3);
  papel(9.575, 11.0, 0.05, 2.55, 6);
  caja(9.45, 9.49, 0.95, 1.4, 0.12, 0.25, 'metal', 0xb8bcc0);
  caja(9.66, 9.7, 0.95, 1.4, 0.12, 0.25, 'metal', 0xb8bcc0);
  ventana('frente', 11.75, 13.62, 2.5, 3.3, 0.25, { vidrio: 0x5b6765, marco: 0x9a9fa4, grosor: 0.06 });
  papel(11.75, 13.62, 0.14, 2.5, 1);
  // relief sign
  caja(4.3, 9.6, 3.72, 4.65, -0.2, -0.05, 'liso', 0x9a9da1);
  aviso('frente', 4.4, 7.95, 3.85, 4.55, -0.215, 'MUSSGO', { fondo: 0x9fa2a6, tinta: 0xc9ccd0 });
  aviso('frente', 8.0, 9.5, 3.82, 4.15, -0.215, 'EXPRESS', { fondo: 0x9fa2a6, tinta: 0xc3c6ca });
  // graffiti on the papered glass
  const G = 0.17;
  const letra = (ox, forma, c, w) => trazo(forma.map(([x, y]) => [ox + x, y]), w, G, c);
  const relleno = [[0.9, 0.7], [1.55, 0.6], [2.2, 0.7], [2.85, 0.65]];
  relleno.forEach(([x, y], i) => {
    cuad([x - 0.3, y, G + 0.01], [x + 0.38, y - 0.12, G + 0.01], [x + 0.3, 2.1 - (i % 2) * 0.15, G + 0.01], [x - 0.24, 2.0, G + 0.01], 'liso', 0xa7a3a0);
    trazo([[x - 0.3, y], [x - 0.24, 2.0], [x + 0.02, 1.7], [x + 0.3, 2.1 - (i % 2) * 0.15], [x + 0.38, y - 0.12], [x + 0.05, y + 0.35], [x - 0.3, y]], 0.05, G, 0x1b1b1d);
  });
  letra(4.1, [[0, 0.6], [0.1, 1.9], [0.7, 2.1], [0.8, 1.5], [0.2, 1.3], [0.9, 0.9], [0.7, 0.4], [0, 0.6]], 0x202022, 0.05);
  letra(5.0, [[0, 2.1], [0.15, 0.6], [0.7, 0.5], [0.75, 1.2], [0.2, 1.3], [0.7, 2.0], [0, 2.1]], 0x202022, 0.05);
  letra(11.9, [[0, 1.7], [0.2, 1.2], [0.4, 1.8], [0.25, 0.4]], 0x161618, 0.06);
  letra(12.35, [[0, 0.4], [0.2, 1.8], [0.4, 0.5], [0.45, 1.7], [0.62, 1.1], [0.8, 1.8], [0.72, 0.4]], 0x161618, 0.06);
  letra(13.15, [[0.32, 2.0], [0.02, 1.4], [0.3, 1.0], [0.05, 0.6]], 0x161618, 0.06);
  // purple tags on pillars
  for (const x of [7.55, 11.15])
    trazo([[x + 0.1, 2.0], [x + 0.3, 1.65], [x, 1.5], [x + 0.35, 1.2], [x + 0.05, 1.0], [x + 0.35, 0.75], [x + 0.2, 0.4]], 0.04, -0.012, 0x8a5f9c);
  // rear and left side of the shop
  for (let i = 0; i < 4; i++) ventana('fondo', 1.2 + i * 3.6, 3.4 + i * 3.6, 1.6, 2.9, 20, { vidrio: 0x55646a, marco: 0x6d7072, nx: 3 });

  // ================= 2. NAVY BLOCK WITH MURAL (13.8 - 19.6) =================
  caja(13.8, 19.6, 0, 4.7, 0, 6.4, 'liso', NAVY);
  caja(13.8, 19.6, 4.7, 5.2, 0, 0.4, 'liso', NAVY);
  techo(13.8, 19.6, 0.4, 6.4, 4.72, 'metal', 0x70767c);
  caja(13.8, 13.95, 0, 5.2, -0.04, 0, 'liso', NAVY2);
  pano('frente', 14.8, 17.65, 0, 3.4, -0.012, 'liso', 0xd9d9dc);
  aviso('frente', 15.0, 17.1, 2.25, 2.7, -0.02, 'LEADER', { fondo: 0xd9d9dc, tinta: 0x222226 });
  // mural: black mass, blue outlines, pale green highlights
  const M = -0.024;
  cuad([14.1, 0.5, M], [19.2, 0.45, M], [19.0, 2.1, M], [14.2, 2.05, M], 'liso', 0x14161f);
  for (let i = 0; i < 6; i++) {
    const x = 14.15 + i * 0.83, d = (i % 2) * 0.18;
    cuad([x + 0.12, 0.65 + d, M - 0.006], [x + 0.45, 0.55, M - 0.006], [x + 0.62, 1.7, M - 0.006], [x + 0.25, 1.95 - d, M - 0.006], 'liso', i % 2 ? 0x2c5f8f : 0x20283a);
    trazo([[x, 0.4 + d], [x + 0.18, 1.3], [x - 0.02, 2.1 - d], [x + 0.5, 2.25 - d], [x + 0.42, 1.45], [x + 0.85, 1.9], [x + 0.72, 0.8], [x + 0.9, 0.35 + d], [x + 0.4, 0.5], [x, 0.4 + d]], 0.08, M - 0.012, 0x3f7fc0);
    trazo([[x + 0.2, 0.75], [x + 0.35, 1.35], [x + 0.2, 1.85], [x + 0.62, 1.55], [x + 0.55, 0.8]], 0.045, M - 0.018, 0x86bda8);
  }
  for (const [x, y] of [[15.1, 1.45], [16.3, 0.9], [17.2, 1.55], [18.4, 0.95]]) {
    trazo([[x - 0.1, y], [x + 0.1, y]], 0.04, M - 0.024, 0xe0dc8a);
    trazo([[x, y - 0.1], [x, y + 0.1]], 0.04, M - 0.024, 0xe0dc8a);
  }
  trazo([[18.0, 2.25], [18.1, 2.5], [18.2, 2.3], [18.3, 2.5], [18.4, 2.25], [18.55, 2.5], [18.65, 2.25]], 0.04, M, 0xc9d59a);
  trazo([[19.1, 2.3], [19.3, 1.8], [19.15, 1.3], [19.4, 1.0]], 0.04, M, 0xc9d59a);

  // ================= 3. LONG NAVY FASCIA AND CANOPY (19.6 - 53.8) =================
  caja(19.6, 53.8, 3.2, 5.2, 0, 0.4, 'liso', NAVY);
  caja(19.6, 53.8, 4.6, 4.75, 0.4, 2.4, 'metal', 0x4a5160);
  caja(19.9, 53.8, 5.2, 5.34, 0.12, 0.7, 'metal', 0x2c3448);
  caja(19.9, 53.8, 4.75, 5.2, 0.4, 0.55, 'metal', 0x2c3448);
  for (const y of [3.85, 4.5]) pano('frente', 13.95, 53.8, y - 0.012, y + 0.012, -0.012, 'liso', 0x35324f);
  for (let x = 16.7; x < 53.5; x += 3.09) pano('frente', x - 0.012, x + 0.012, x < 28 ? 4.06 : 3.2, 5.2, -0.012, 'liso', 0x100f20);
  // corrugated lower lip
  for (let x = 27.6; x < 53.7; x += 0.4) caja(x, x + 0.2, 3.12, 3.2, 0.02, 0.36, 'metal', 0x5a5d68);
  // ghost lettering
  aviso('frente', 14.6, 20.9, 4.55, 5.05, -0.02, 'PEUGEOT', { fondo: NAVY, tinta: 0x2b3352 });
  aviso('frente', 38.7, 43.3, 3.98, 4.7, -0.02, 'SUBARU', { fondo: NAVY, tinta: 0x3d5570 });
  // Subaru oval
  const ov = [];
  for (let i = 0; i <= 14; i++) ov.push([37.9 + 0.62 * Math.cos(i * Math.PI / 7), 4.34 + 0.32 * Math.sin(i * Math.PI / 7)]);
  trazo(ov, 0.06, -0.02, 0x3d5570);
  for (const [x, y, r] of [[37.6, 4.42, 0.13], [37.9, 4.25, 0.07], [38.1, 4.42, 0.07], [38.2, 4.24, 0.07], [37.95, 4.5, 0.06]]) {
    trazo([[x - r, y], [x + r, y]], 0.05, -0.024, 0x4a6580);
    trazo([[x, y - r], [x, y + r]], 0.05, -0.024, 0x4a6580);
  }

  // ---------- white portal ----------
  caja(19.6, 20.7, 0, 4.05, -0.3, 0.5, 'liso', BLANCO);
  caja(26.3, 27.4, 0, 4.05, -0.3, 0.5, 'liso', BLANCO);
  caja(20.7, 26.3, 3.35, 4.05, -0.3, 0.5, 'liso', BLANCO);
  for (let k = 1; k < 6; k++) {
    const y = k * 0.67;
    pano('frente', 19.6, 20.7, y - 0.01, y + 0.01, -0.312, 'liso', 0x94969c);
    pano('frente', 26.3, 27.4, y - 0.01, y + 0.01, -0.312, 'liso', 0x94969c);
    pano('der', -0.3, 0, y - 0.01, y + 0.01, 27.412, 'liso', 0x94969c);
    pano('izq', -0.3, 0, y - 0.01, y + 0.01, 19.588, 'liso', 0x94969c);
  }
  for (const x of [20.7, 22.1, 23.5, 24.9, 26.3]) pano('frente', x - 0.01, x + 0.01, 3.35, 4.05, -0.312, 'liso', 0x94969c);
  aviso('frente', 21.5, 25.5, 3.58, 3.86, -0.314, 'SERVICIO POSVENTA', { fondo: BLANCO, tinta: 0xbfc0c5 });

  // ---------- fence helpers ----------
  const tela = (a, b, y0, ym, z, s) => {
    const n = 4, w = (b - a) / n;
    const h = i => ym + 0.07 * Math.sin((i + s * 4) * 1.35);
    for (let i = 0; i < n; i++)
      cuad([a + i * w, y0, z], [a + (i + 1) * w, y0, z], [a + (i + 1) * w, h(i + 1), z], [a + i * w, h(i), z], 'liso', (i + s) % 2 ? TEAL : TEAL2);
  };
  // gate
  for (const x of [20.72, 21.85, 25.4, 26.22]) caja(x, x + 0.08, 0, 3.35, 0.1, 0.18, 'metal', NEGRO);
  for (const y of [0.08, 1.28, 2.6, 3.27]) caja(20.7, 26.3, y, y + 0.06, 0.1, 0.17, 'metal', NEGRO);
  tela(20.8, 21.85, 0.1, 2.2, 0.19, 0);
  tela(21.9, 25.4, 0.1, 2.2, 0.19, 1);
  tela(25.45, 26.25, 0.1, 2.2, 0.19, 2);
  for (let x = 21.2; x < 26.2; x += 0.45) caja(x, x + 0.015, 2.2, 3.3, 0.13, 0.145, 'metal', 0x33383a);
  // long fence on brick plinth
  caja(27.4, 53.8, 0, 0.35, 0.02, 0.24, 'ladrillo', LADR);
  const postes = [27.42];
  for (let k = 0; k < 8; k++) postes.push(28.7 + 3.13 * k);
  postes.push(53.6);
  for (let i = 0; i < postes.length; i++) {
    caja(postes[i], postes[i] + 0.08, 0.3, 3.25, 0.08, 0.16, 'metal', NEGRO);
    if (i < postes.length - 1) tela(postes[i] + 0.04, postes[i + 1] + 0.04, 0.35, 2.08, 0.18, i);
  }
  for (const y of [1.25, 2.62]) caja(27.4, 53.7, y, y + 0.04, 0.1, 0.15, 'metal', NEGRO);
  // sparse wire mesh above the cloth
  for (let x = 27.9; x < 53.5; x += 0.52) caja(x, x + 0.012, 2.05, 3.22, 0.12, 0.132, 'metal', 0x3a4042);

  // canopy columns and pendant lamps
  for (let x = 28.8; x < 53; x += 6.1) caja(x, x + 0.16, 0, 4.6, 2.1, 2.26, 'metal', 0x2a3f6b);
  for (const x of [29.6, 32.7, 35.8, 38.9]) {
    caja(x - 0.02, x + 0.02, 3.0, 4.62, 1.38, 1.42, 'metal', NEGRO);
    caja(x - 0.1, x + 0.1, 2.88, 3.05, 1.3, 1.5, 'metal', NEGRO);
    caja(x - 0.2, x + 0.2, 2.72, 2.88, 1.2, 1.6, 'metal', NEGRO);
    caja(x - 0.29, x + 0.29, 2.6, 2.72, 1.11, 1.69, 'metal', NEGRO);
  }
  // right end wall
  caja(53.6, 53.8, 0, 4.6, 0.4, 5.1, 'concreto', CONC);

  // ================= 4. YARD PAVILION, GREEN HIPPED ROOF =================
  const X0 = 22.6, X1 = 37, R0 = 25.4, R1 = 33.6, Z0 = 2.9, Z1 = 8.3, ZR = 5.6, YE = 2.3, YR = 4.4;
  caja(X0 + 0.6, X1 - 0.6, 0, YE, Z0 + 0.6, Z1 - 0.5, 'liso', 0xc9c8bf);
  caja(X0, X1, YE - 0.12, YE, Z0, Z1, 'metal', 0x7d9763);
  cuad([X0, YE, Z0], [X1, YE, Z0], [R1, YR, ZR], [R0, YR, ZR], 'metal', VERDE);
  cuad([X1, YE, Z1], [X0, YE, Z1], [R0, YR, ZR], [R1, YR, ZR], 'metal', VERDE);
  cuad([X0, YE, Z1], [X0, YE, Z0], [R0, YR, ZR - 0.02], [R0, YR, ZR + 0.02], 'metal', 0x8ba86b);
  cuad([X1, YE, Z0], [X1, YE, Z1], [R1, YR, ZR + 0.02], [R1, YR, ZR - 0.02], 'metal', 0x8ba86b);
  for (let x = X0 + 0.3; x < X1 - 0.1; x += 0.4) {
    const t = Math.min(1, (x - X0) / (R0 - X0), (X1 - x) / (X1 - R1));
    const y = YE + (YR - YE) * t + 0.025, z = Z0 + (ZR - Z0) * t;
    cuad([x, YE + 0.025, Z0], [x + 0.07, YE + 0.025, Z0], [x + 0.07, y, z], [x, y, z], 'metal', VERDE2);
  }
  caja(R0, R1, YR - 0.05, YR + 0.05, ZR - 0.1, ZR + 0.1, 'metal', VERDE2);
  for (let i = 0; i < 5; i++) ventana('frente', 23.6 + i * 2.6, 25.6 + i * 2.6, 0.7, 2.0, Z0 + 0.6, { vidrio: 0x4d5c5e, marco: 0x55595a, nx: 2 });
  // small shed with weathered zinc roof, seen through the gate
  caja(19.7, 22.4, 0, 2.5, 4, 8, 'liso', 0xbdbbb4);
  inclinado(19.6, 22.5, 2.52, 3.8, 3.2, 8.1, 'metal', 0xa58d80);
  caja(19.7, 22.4, 2.5, 3.1, 7.85, 8, 'liso', 0xbdbbb4);

  // ================= 5. REAR SHEDS =================
  // right wing, ridge along z
  caja(47.6, 53.6, 0, 3.4, 5, 25.9, 'liso', 0xb4b6b5);
  cuad([47.6, 3.4, 5], [47.6, 3.4, 25.9], [50.6, 4.4, 25.9], [50.6, 4.4, 5], 'metal', ZINC);
  cuad([53.6, 3.4, 25.9], [53.6, 3.4, 5], [50.6, 4.4, 5], [50.6, 4.4, 25.9], 'metal', ZINC);
  cuad([47.6, 3.4, 5], [53.6, 3.4, 5], [50.65, 4.4, 5], [50.55, 4.4, 5], 'liso', 0xb4b6b5);
  for (let y = 0.3; y < 3.2; y += 0.24) pano('frente', 48, 53.2, y, y + 0.1, 4.98, 'metal', 0x6d7173);
  for (let i = 0; i < 4; i++) ventana('izq', 9.8 + i * 4, 12.4 + i * 4, 1.2, 2.7, 47.6, { vidrio: 0x55646a, marco: 0x6d7072, nx: 3 });
  // rear hall, ridge along x
  const zb0 = 25.9, zb1 = 42.5, zr = 34.2;
  caja(25.6, 53.6, 0, 3.8, zb0, zb1, 'concreto', 0xaeada7);
  inclinado(25.6, 53.6, 3.8, zb0, 5.1, zr, 'metal', ZINC);
  cuad([53.6, 3.8, zb1], [25.6, 3.8, zb1], [25.6, 5.1, zr], [53.6, 5.1, zr], 'metal', 0x8f9598);
  for (const x of [25.6, 53.6]) cuad([x, 3.8, zb0], [x, 3.8, zb1], [x, 5.1, zr + 0.05], [x, 5.1, zr - 0.05], 'concreto', 0xaeada7);
  caja(19, 25.6, 0, 3.4, zb0, 32.4, 'concreto', 0xa8a7a1);
  techo(19, 25.6, zb0, 32.4, 3.42, 'metal', 0x858b8e);
  for (let i = 0; i < 5; i++) {
    const a = 27 + i * 4;
    ventana('frente', a, a + 2.8, 1.2, 2.8, zb0, { vidrio: 0x55646a, marco: 0x6d7072, nx: 3 });
  }
  for (let i = 0; i < 6; i++) ventana('fondo', 27 + i * 4.4, 29.6 + i * 4.4, 2.2, 3.2, zb1, { vidrio: 0x55646a, marco: 0x6d7072, nx: 3 });
  ventana('frente', 20.2, 22.2, 1.1, 2.5, zb0, { vidrio: 0x55646a, marco: 0x6d7072, nx: 2 });
  pano('frente', 23.2, 24.3, 0, 2.3, zb0 - 0.02, 'metal', 0x4c5458);
}
