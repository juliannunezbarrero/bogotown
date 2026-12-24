export const medidas = { ancho: 20, fondo: 28.3, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdfe0e2, JUNTA = 0xa9abae, OSCURO = 0x3d4145, PANEL = 0xb3b5b6;
  const LETRA = 0xd6d8d9, VERDE = 0x2f7650, VID = 0x2c363c, MARCO = 0xe9eaeb;
  const GRIS = 0x9b9c9a, LAMA = 0x92959a, ROJO = 0xc23a35;

  // ---------- main volume, party walls, roof ----------
  caja(0.2, 19.95, 0, 13.2, 0.15, 28.2, 'concreto', GRIS);
  caja(0.1, 0.35, 0, 13.7, 0.9, 28.2, 'liso', OSCURO);
  caja(19.7, 19.95, 13.2, 13.7, 1.0, 28.2, 'concreto', GRIS);
  caja(0.35, 19.7, 13.2, 13.7, 27.95, 28.2, 'concreto', GRIS);
  techo(0.35, 19.7, 0.9, 27.95, 13.22, 'concreto', 0x85868a);
  caja(13.5, 17.5, 13.2, 14.1, 19, 23.5, 'concreto', 0xa5a6a4);
  for (let i = 0; i < 3; i++) {
    caja(3 + i * 2.6, 4.7 + i * 2.6, 13.2, 14.05, 14, 15.4, 'metal', 0xb4b7b9);
  }
  caja(4, 6, 13.2, 13.6, 7, 9, 'metal', 0x8d9194);

  // ---------- ground floor wall, leaving recessed openings ----------
  const huecos = [[0.7, 3.75], [4.75, 7.8], [8.55, 11.95], [12.5, 15.75], [16.45, 19.05]];
  let prev = 0;
  for (const h of huecos) {
    caja(prev, h[0], 0, 3.58, 0, 0.2, 'liso', BLANCO);
    prev = h[1];
  }
  caja(prev, 19.95, 0, 3.58, 0, 0.2, 'liso', BLANCO);
  caja(0, 19.95, 3.58, 4.9, 0, 0.2, 'liso', BLANCO);

  const vitrina = (a, b) => {
    caja(a, b, 0, 1.0, 0, 0.2, 'liso', BLANCO);
    ventana('frente', a, b, 2.55, 3.58, 0.15, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('frente', a, b, 1.72, 2.55, 0.15, {vidrio: VID, marco: MARCO});
    ventana('frente', a, b, 1.0, 1.72, 0.15, {vidrio: VID, marco: MARCO});
    pano('frente', (a + b) / 2 - 0.01, (a + b) / 2 + 0.01, 0.12, 1.0, -0.006, 'liso', JUNTA);
  };
  vitrina(0.7, 3.75);
  vitrina(4.75, 7.8);
  vitrina(12.5, 15.75);

  // main entrance
  ventana('frente', 8.55, 11.95, 2.55, 3.58, 0.15, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  for (const s of [[8.55, 9.35], [11.6, 11.95]]) {
    caja(s[0], s[1], 0, 1.0, 0, 0.2, 'liso', BLANCO);
    ventana('frente', s[0], s[1], 1.0, 2.55, 0.15, {vidrio: VID, marco: MARCO, ny: 2, nx: 1});
  }
  ventana('frente', 9.35, 11.6, 0.03, 2.55, 0.15, {vidrio: 0x84918f, marco: 0x8c9294, nx: 2, ny: 1});
  pano('frente', 9.45, 10.42, 0.35, 1.75, 0.1, 'liso', 0xa3adab);
  pano('frente', 10.53, 11.5, 0.35, 1.75, 0.1, 'liso', 0xa3adab);
  for (let i = 0; i < 8; i++) {
    const x = 9.55 + i * 0.25;
    if (i !== 3) pano('frente', x, x + 0.12, 1.2, 1.32, 0.09, 'liso', 0x5d6866);
  }
  caja(10.36, 10.41, 0.85, 1.6, 0.04, 0.15, 'metal', 0xc6c9ca);
  caja(10.54, 10.59, 0.85, 1.6, 0.04, 0.15, 'metal', 0xc6c9ca);
  pano('frente', 9.75, 10.05, 1.95, 2.25, 0.085, 'liso', 0xeeeeee);
  aviso('frente', 9.6, 10.95, 2.66, 2.92, 0.08, '93B-17', {fondo: 0x39444a, tinta: 0xe6e8e8});

  // secondary entrance on the right
  ventana('frente', 16.45, 19.05, 2.55, 3.58, 0.15, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(16.45, 17.05, 0, 0.5, 0, 0.2, 'liso', BLANCO);
  ventana('frente', 16.45, 17.05, 0.5, 2.55, 0.15, {vidrio: VID, marco: MARCO, nx: 1, ny: 2});
  ventana('frente', 17.05, 19.05, 0.03, 2.55, 0.15, {vidrio: 0x66716f, marco: 0x8c9294, nx: 2, ny: 1});
  pano('frente', 17.9, 18.75, 2.66, 2.92, 0.08, 'liso', ROJO);
  for (let i = 0; i < 3; i++) pano('frente', 18.2, 18.32, 1.2 + i * 0.25, 1.32 + i * 0.25, 0.08, 'liso', i === 1 ? ROJO : 0xdadada);

  // cladding joints, plinth and wall sockets
  for (const x of [0.35, 4.25, 8.17, 12.22, 16.1, 19.5]) {
    pano('frente', x - 0.01, x + 0.01, 0.12, 3.58, -0.006, 'liso', JUNTA);
  }
  for (const s of [[0, 8.55], [11.95, 16.45], [19.05, 19.95]]) {
    pano('frente', s[0], s[1], 0, 0.1, -0.008, 'liso', 0x8f9193);
    pano('frente', s[0], s[1], 0.98, 1.0, -0.006, 'liso', JUNTA);
  }
  caja(5.0, 5.42, 0.42, 0.66, -0.03, 0, 'metal', 0x4a4335);
  pano('frente', 5.05, 5.18, 0.47, 0.61, -0.036, 'liso', 0xa08a50);
  pano('frente', 5.24, 5.37, 0.47, 0.61, -0.036, 'liso', 0xa08a50);
  pano('frente', 18.0, 18.02, 3.6, 4.85, -0.006, 'liso', JUNTA);
  pano('frente', 16.2, 19.95, 4.8, 4.85, -0.006, 'liso', 0x55585b);

  // ---------- thick stroke drawn on the front plane ----------
  const trazo = (x0, y0, x1, y1, g, z, color) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', color);
  };

  // ---------- sign band ----------
  caja(0, 16.2, 3.75, 4.8, -0.12, 0, 'liso', 0xe6e8e8);
  cuad([0, 3.75, -0.135], [7.95, 3.75, -0.135], [8.3, 4.8, -0.135], [0, 4.8, -0.135], 'liso', VERDE);
  aviso('frente', 0.45, 3.05, 3.82, 4.32, -0.15, 'Bancoomeva', {fondo: VERDE, tinta: 0xffffff});
  trazo(0.2, 4.15, 0.5, 4.7, 0.09, -0.155, 0xf2f2f2);
  trazo(0.5, 4.7, 0.76, 4.38, 0.09, -0.155, ROJO);
  trazo(0.34, 4.15, 0.52, 4.48, 0.07, -0.16, ROJO);
  aviso('frente', 12.95, 16.05, 3.82, 4.3, -0.15, 'Grupo Coomeva', {fondo: 0xe6e8e8, tinta: VERDE});
  trazo(12.6, 4.12, 12.9, 4.7, 0.09, -0.155, VERDE);
  trazo(12.9, 4.7, 13.16, 4.38, 0.09, -0.155, 0x6fa544);
  trazo(12.74, 4.12, 12.92, 4.46, 0.07, -0.16, 0x6fa544);

  // ---------- projecting white frame ----------
  const F = -0.35;
  caja(0, 0.75, 4.9, 14.2, F, 0.9, 'liso', BLANCO);
  caja(15.35, 16.2, 4.9, 14.2, F, 0.9, 'liso', BLANCO);
  caja(0.75, 15.35, 13.6, 14.2, F, 0.9, 'liso', BLANCO);
  caja(0.75, 15.35, 4.9, 5.75, F, 0.9, 'liso', BLANCO);
  pano('frente', 0, 16.2, 4.8, 4.9, -0.01, 'liso', 0x3a3d40);
  for (let i = 1; i < 12; i++) {
    const x = 0.75 + i * 14.6 / 12;
    pano('frente', x - 0.01, x + 0.01, 13.6, 14.2, F - 0.006, 'liso', JUNTA);
    pano('frente', x - 0.01, x + 0.01, 4.9, 5.75, F - 0.006, 'liso', JUNTA);
  }
  for (const y of [5.75, 7.7, 9.65, 11.6, 13.6]) {
    pano('frente', 0, 0.75, y - 0.01, y + 0.01, F - 0.006, 'liso', JUNTA);
    pano('frente', 15.35, 16.2, y - 0.01, y + 0.01, F - 0.006, 'liso', JUNTA);
  }

  // ---------- perforated screen ----------
  const X0 = 0.75, X1 = 15.35, Y0 = 5.75, Y1 = 13.6, Z = -0.05;
  caja(X0, X1, Y0, Y1, Z, 0.9, 'metal', PANEL);
  for (let i = 1; i < 7; i++) {
    const x = X0 + i * (X1 - X0) / 7;
    pano('frente', x - 0.012, x + 0.012, Y0, Y1, Z - 0.012, 'liso', 0x8f9294);
  }
  for (let j = 1; j < 8; j++) {
    const y = Y0 + j * (Y1 - Y0) / 8;
    pano('frente', X0, X1, y - 0.012, y + 0.012, Z - 0.012, 'liso', 0x8f9294);
  }

  // tone-on-tone "Grupo Coomeva" lettering, built from strokes
  const segs = [];
  const seg = (a, b, c, d, g) => segs.push([a, b, c, d, g]);
  const G = 0.21, B = 10.2, R = 0.32;
  const arco = (cx, cy, rx, ry, a0, a1, n) => {
    for (let i = 0; i < n; i++) {
      const p = (a0 + (a1 - a0) * i / n) * Math.PI / 180;
      const q = (a0 + (a1 - a0) * (i + 1) / n) * Math.PI / 180;
      seg(cx + rx * Math.cos(p), cy + ry * Math.sin(p), cx + rx * Math.cos(q), cy + ry * Math.sin(q), G);
    }
  };
  const letraO = x => arco(x + 0.4, B + R, 0.3, R, 0, 360, 10);
  let x = 2.35;
  // G
  arco(x + 0.48, B + 0.47, 0.4, 0.47, 50, 335, 9);
  seg(x + 0.5, B + 0.44, x + 0.94, B + 0.44, G);
  seg(x + 0.84, B + 0.44, x + 0.84, B + 0.06, G);
  x += 1.1;
  // r
  seg(x + 0.12, B - 0.1, x + 0.12, B + 0.74, G);
  arco(x + 0.4, B + 0.36, 0.28, 0.29, 170, 80, 3);
  x += 0.58;
  // u
  seg(x + 0.12, B + 0.74, x + 0.12, B + 0.28, G);
  arco(x + 0.38, B + 0.28, 0.26, 0.28, 180, 360, 5);
  seg(x + 0.64, B - 0.1, x + 0.64, B + 0.74, G);
  x += 0.84;
  // p
  seg(x + 0.12, B - 0.42, x + 0.12, B + 0.74, G);
  letraO(x + 0.04);
  x += 0.9;
  letraO(x);
  x += 1.2;
  // C
  arco(x + 0.48, B + 0.47, 0.4, 0.47, 50, 310, 9);
  x += 0.95;
  letraO(x);
  x += 0.86;
  letraO(x);
  x += 0.88;
  // m
  seg(x + 0.12, B - 0.1, x + 0.12, B + 0.74, G);
  arco(x + 0.33, B + 0.4, 0.21, 0.25, 180, 0, 4);
  seg(x + 0.54, B - 0.1, x + 0.54, B + 0.4, G);
  arco(x + 0.75, B + 0.4, 0.21, 0.25, 180, 0, 4);
  seg(x + 0.96, B - 0.1, x + 0.96, B + 0.4, G);
  x += 1.14;
  // e
  arco(x + 0.4, B + R, 0.3, R, 0, 315, 9);
  seg(x + 0.1, B + R, x + 0.72, B + R, 0.15);
  x += 0.84;
  // v
  seg(x + 0.08, B + 0.74, x + 0.38, B - 0.08, G);
  seg(x + 0.38, B - 0.08, x + 0.68, B + 0.74, G);
  x += 0.8;
  // a
  letraO(x);
  seg(x + 0.7, B - 0.1, x + 0.7, B + 0.74, G);
  // chevrons above the lettering
  seg(1.2, 10.7, 2.5, 12.45, 0.3);
  seg(2.42, 12.45, 3.0, 11.65, 0.3);
  seg(1.75, 10.7, 2.5, 11.7, 0.24);
  for (const s of segs) trazo(s[0], s[1], s[2], s[3], s[4], Z - 0.035, LETRA);

  // perforations: deterministic irregular pattern, omitted under the lettering
  const dist = (px, py, s) => {
    const dx = s[2] - s[0], dy = s[3] - s[1];
    let t = ((px - s[0]) * dx + (py - s[1]) * dy) / (dx * dx + dy * dy);
    t = Math.max(0, Math.min(1, t));
    const ex = px - s[0] - t * dx, ey = py - s[1] - t * dy;
    return Math.sqrt(ex * ex + ey * ey);
  };
  const NX = 62, NY = 33, cw = (X1 - X0) / NX, ch = (Y1 - Y0) / NY;
  for (let j = 0; j < NY; j++) {
    for (let i = 0; i < NX; i++) {
      const h = (i * 7919 + j * 104729 + i * j * 31 + i * i * 17 + j * j * 13) % 101;
      if (h < 14) continue;
      const cx = X0 + (i + 0.5) * cw, cy = Y0 + (j + 0.5) * ch;
      let libre = true;
      for (const s of segs) {
        if (dist(cx, cy, s) < s[4] / 2 + 0.06) { libre = false; break; }
      }
      if (!libre) continue;
      const w = h % 3 === 0 ? 0.19 : 0.09, a = h % 4 === 0 ? 0.17 : 0.08;
      const ox = w > 0.1 ? 0 : ((h % 5) - 2) * 0.02, oy = a > 0.1 ? 0 : ((h % 7) - 3) * 0.018;
      const c = h % 5 === 0 ? 0x45494d : (h % 2 ? 0x6b7073 : 0x7f8386);
      pano('frente', cx + ox - w / 2, cx + ox + w / 2, cy + oy - a / 2, cy + oy + a / 2, Z - 0.022, 'liso', c);
    }
  }

  // ---------- louvred tower on the right ----------
  caja(16.2, 19.95, 4.85, 13.9, 0.1, 1.0, 'liso', 0x55595d);
  const NL = 58, paso = 9.05 / NL;
  for (let i = 0; i < NL; i++) {
    const y = 4.85 + i * paso;
    caja(16.2, 19.95, y, y + paso * 0.58, 0, 0.1, 'metal', LAMA);
  }
  for (const xx of [17.45, 18.7]) caja(xx - 0.02, xx + 0.02, 13.0, 13.9, -0.02, 0.1, 'metal', 0x7d8185);
  caja(19.88, 19.95, 4.85, 13.9, -0.02, 0.1, 'metal', 0x85898d);

  // ---------- floodlights on the frame ----------
  for (const lx of [8.1, 15.75]) {
    caja(lx - 0.08, lx + 0.08, 5.15, 5.35, F - 0.06, F, 'metal', 0x303336);
    caja(lx - 0.025, lx + 0.025, 5.22, 5.28, -1.05, F, 'metal', 0x303336);
    caja(lx - 0.2, lx + 0.2, 5.2, 5.32, -1.35, -1.0, 'metal', 0x26292b);
  }

  // ---------- left side wall: joints and white logo ----------
  for (let i = 1; i < 9; i++) {
    const z = 0.9 + i * 3.03;
    pano('izq', z - 0.012, z + 0.012, 0, 13.7, 0.09, 'liso', 0x2f3336);
  }
  for (const y of [4.8, 7.8, 10.7]) pano('izq', 0.9, 28.2, y - 0.012, y + 0.012, 0.09, 'liso', 0x2f3336);
  const trazoIzq = (z0, y0, z1, y1, g) => {
    const dz = z1 - z0, dy = y1 - y0, l = Math.sqrt(dz * dz + dy * dy);
    const nz = -dy / l * g / 2, ny = dz / l * g / 2, px = 0.075;
    cuad([px, y0 + ny, z0 + nz], [px, y1 + ny, z1 + nz], [px, y1 - ny, z1 - nz], [px, y0 - ny, z0 - nz], 'liso', 0xd9dbdc);
  };
  trazoIzq(5.2, 10.9, 3.2, 13.1, 0.32);
  trazoIzq(3.25, 13.1, 2.0, 11.7, 0.32);
  trazoIzq(4.4, 10.9, 3.2, 12.2, 0.26);
  trazoIzq(3.25, 12.2, 2.5, 11.35, 0.26);

  // ---------- back (inferred) ----------
  for (let f = 0; f < 3; f++) {
    rejilla(1.2, 18.8, 5.7 + f * 2.75, 7.2 + f * 2.75, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 28.2, {vidrio: VID, marco: 0xb9bcbe, nx: 3, ny: 1});
    }, {margenX: 0.4, margenY: 0});
  }
  ventana('fondo', 2, 6, 1.2, 3.2, 28.2, {vidrio: VID, marco: 0xb9bcbe, nx: 3, ny: 1});
  ventana('fondo', 13, 17, 1.2, 3.2, 28.2, {vidrio: VID, marco: 0xb9bcbe, nx: 3, ny: 1});
  pano('fondo', 9, 10.4, 0, 2.3, 28.22, 'metal', 0x6a6e71);
}
