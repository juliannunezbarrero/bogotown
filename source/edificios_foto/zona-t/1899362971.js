export const medidas = { ancho: 9.0, fondo: 11.9, alto: 7.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AM = 0xe0a92e, AM2 = 0xd39a28, ROJO = 0xb5302a, VERDE = 0x2f4a33, NEGRO = 0x1e1d20;
  const CREMA = 0xe9e0cc, GRIS = 0xa9a49a, VID = 0x35404a, OSC = 0x15161a, BLANCO = 0xf0eee8;
  const P = 0.15; // plane of the side bays; the central bay projects to z = 0

  // ---------- helpers ----------
  function disco(cx, cy, rx, ry, z, color){
    const n = 8;
    for (let i = 0; i < n; i++){
      const t0 = -Math.PI / 2 + Math.PI * i / n, t1 = -Math.PI / 2 + Math.PI * (i + 1) / n;
      const c0 = Math.max(0.02, Math.cos(t0)) * rx, c1 = Math.max(0.02, Math.cos(t1)) * rx;
      const y0 = cy + Math.sin(t0) * ry, y1 = cy + Math.sin(t1) * ry;
      cuad([cx - c0, y0, z], [cx + c0, y0, z], [cx + c1, y1, z], [cx - c1, y1, z], 'liso', color);
    }
  }
  function aro(cx, cy, rx, ry, g, z, color, n){
    for (let i = 0; i < n; i++){
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([cx + ca * rx, cy + sa * ry, z], [cx + cb * rx, cy + sb * ry, z],
           [cx + cb * (rx - g), cy + sb * (ry - g), z], [cx + ca * (rx - g), cy + sa * (ry - g), z], 'liso', color);
    }
  }
  // painted zigzag frieze: red / green / black chevrons
  function friso(x0, x1, y0, y1, z){
    const n = Math.max(1, Math.round((x1 - x0) / 0.36)), w = (x1 - x0) / n, g = w * 0.27;
    const cols = [ROJO, VERDE, ROJO, NEGRO];
    for (let i = 0; i < n; i++){
      const a = x0 + i * w, m = a + w / 2, b = a + w, c = cols[i % 4];
      cuad([a, y0, z], [a + g, y0, z], [m + g / 2, y1, z], [m - g / 2, y1, z], 'liso', c);
      cuad([b - g, y0, z], [b, y0, z], [m + g / 2, y1, z], [m - g / 2, y1, z], 'liso', c);
      cuad([m - g * 0.55, y0, z], [m + g * 0.55, y0, z], [m + 0.01, y0 + (y1 - y0) * 0.5, z], [m - 0.01, y0 + (y1 - y0) * 0.5, z], 'liso', cols[(i + 1) % 4]);
    }
  }
  function reja(cx, cy, r, z){
    aro(cx, cy, r, r, 0.025, z, BLANCO, 16);
    aro(cx, cy, r * 0.6, r * 0.6, 0.02, z, BLANCO, 12);
    for (let k = 0; k < 4; k++){
      const a = Math.PI * k / 4, dx = Math.cos(a) * r, dy = Math.sin(a) * r;
      const nx = -Math.sin(a) * 0.01, ny = Math.cos(a) * 0.01;
      cuad([cx - dx - nx, cy - dy - ny, z], [cx + dx - nx, cy + dy - ny, z],
           [cx + dx + nx, cy + dy + ny, z], [cx - dx + nx, cy - dy + ny, z], 'liso', BLANCO);
    }
  }

  // ---------- main volumes ----------
  caja(0, 9, 0, 2.55, 0.9, 11.9, 'concreto', 0xb9ae98);
  caja(0, 9, 2.55, 5.9, P, 11.9, 'liso', AM);
  caja(2.5, 5.35, 4.0, 6.9, 0, 0.45, 'liso', AM);
  caja(0, 2.5, 5.9, 6.84, P, 0.4, 'liso', AM);
  caja(5.35, 9, 5.9, 6.7, P, 0.4, 'liso', AM);
  // parapet copings
  caja(0, 2.5, 6.84, 6.88, 0.11, 0.44, 'liso', AM2);
  caja(2.46, 5.39, 6.9, 6.94, -0.04, 0.49, 'liso', AM2);
  caja(5.35, 9, 6.7, 6.74, 0.11, 0.44, 'liso', AM2);
  // party-wall skins and side parapets
  caja(0, 0.18, 5.9, 6.55, 0.4, 11.9, 'concreto', GRIS);
  caja(8.82, 9, 5.9, 6.55, 0.4, 11.9, 'concreto', GRIS);
  caja(0.18, 8.82, 5.9, 6.12, 11.72, 11.9, 'concreto', GRIS);
  pano('izq', 0.6, 11.9, 2.55, 5.9, 0, 'concreto', GRIS);
  pano('der', 0.6, 11.9, 2.55, 5.9, 9, 'concreto', GRIS);

  // ---------- roof: corrugated sheet falling to the back ----------
  inclinado(0.18, 8.82, 6.42, 0.4, 5.98, 11.72, 'metal', 0x9a9c9b);
  for (let i = 0; i < 17; i++){
    const x = 0.45 + i * 0.505;
    inclinado(x, x + 0.09, 6.45, 0.41, 6.01, 11.72, 'metal', 0x7f8283);
  }
  caja(6.6, 7.3, 5.9, 6.75, 7.2, 7.9, 'metal', 0xb8babb);
  caja(6.5, 7.4, 6.75, 6.82, 7.1, 8.0, 'metal', 0x8d9092);
  caja(2.2, 2.45, 5.9, 6.8, 8.6, 8.85, 'metal', 0xb8babb);

  // ---------- upper windows ----------
  ventana('frente', 0.4, 2.48, 4.5, 5.25, P, {vidrio: VID, marco: 0xc9c5ba, nx: 2, grosor: 0.05});
  ventana('frente', 5.42, 8.35, 4.5, 5.25, P, {vidrio: VID, marco: 0xc9c5ba, nx: 3, grosor: 0.05});
  reja(1.97, 4.88, 0.33, 0.08);
  reja(5.93, 4.88, 0.33, 0.08);
  reja(6.88, 4.88, 0.33, 0.08);
  caja(0.34, 2.5, 5.25, 5.3, 0.07, 0.2, 'liso', AM2);
  caja(5.35, 8.41, 5.25, 5.3, 0.07, 0.2, 'liso', AM2);

  // ---------- friezes ----------
  friso(0.08, 2.46, 6.2, 6.4, P - 0.012);
  friso(2.54, 5.31, 6.2, 6.4, -0.012);
  friso(5.4, 8.85, 6.12, 6.32, P - 0.012);
  friso(0.1, 8.9, 3.34, 3.6, P - 0.012);

  // ---------- painted logo and slogan ----------
  aviso('frente', 3.82, 5.04, 5.36, 5.7, -0.02, 'EL CARNAL', {fondo: AM, tinta: 0x1a1512});
  aro(4.43, 5.68, 0.74, 0.44, 0.022, -0.028, 0x3a2a18, 24);
  disco(4.36, 5.9, 0.2, 0.1, -0.014, 0x5a3b1c);
  disco(4.6, 5.86, 0.11, 0.14, -0.018, 0x2a1d14);
  disco(4.35, 5.98, 0.1, 0.07, -0.02, 0xc98a2a);
  aviso('frente', 7.0, 8.55, 5.68, 5.94, P - 0.02, 'disfruta de todo!!', {fondo: AM, tinta: 0x4a3212});

  // ---------- floodlights on the parapet ----------
  [[1.3, P, 6.86], [2.62, 0, 6.92], [4.3, 0, 6.92], [6.15, P, 6.72], [7.9, P, 6.72]].forEach(function(f){
    const x = f[0], z = f[1], y = f[2];
    caja(x - 0.025, x + 0.025, y - 0.1, y + 0.17, z - 0.03, z + 0.05, 'metal', NEGRO);
    caja(x - 0.02, x + 0.02, y + 0.12, y + 0.16, z - 0.42, z + 0.03, 'metal', NEGRO);
    caja(x - 0.12, x + 0.12, y + 0.06, y + 0.18, z - 0.52, z - 0.38, 'metal', 0x2b2b2d);
  });

  // ---------- ground floor ----------
  caja(0, 0.12, 0, 2.55, P, 0.9, 'liso', AM2);
  caja(8.88, 9, 0, 2.55, P, 0.9, 'liso', AM2);
  caja(2.88, 5.55, 0, 2.55, P, 0.9, 'liso', AM);
  caja(2.88, 3.55, 0, 2.3, 0.11, P + 0.02, 'ladrillo', 0x9a5a3c);
  caja(3.55, 5.55, 0, 0.75, 0.12, P + 0.02, 'ladrillo', 0x9a5a3c);
  // recessed shopfront
  ventana('frente', 0.14, 2.86, 0.05, 2.5, 0.9, {vidrio: 0x20262b, marco: 0x8f9294, nx: 3, grosor: 0.06});
  pano('frente', 5.57, 7.55, 0, 2.52, 0.88, 'vidrio', OSC);
  caja(5.55, 5.63, 0, 2.55, 0.8, 0.92, 'metal', 0x2b2422);
  caja(7.5, 7.58, 0, 2.55, 0.8, 0.92, 'metal', 0x8f9294);
  ventana('frente', 7.6, 8.86, 0.05, 2.5, 0.9, {vidrio: 0x2c353b, marco: 0x9da0a1, nx: 2, grosor: 0.06});
  caja(5.55, 8.88, 0, 0.05, P, 0.9, 'liso', 0x8a4a38);
  // roller-shutter boxes
  caja(0.05, 2.92, 2.55, 3.05, 0.03, P + 0.02, 'liso', 0xd8a838);
  caja(5.5, 8.95, 2.55, 3.05, 0.03, P + 0.02, 'liso', 0xd8a838);
  for (let i = 1; i < 4; i++){
    const y = 2.55 + i * 0.125;
    pano('frente', 0.05, 2.92, y, y + 0.015, 0.024, 'liso', 0xa97e20);
    pano('frente', 5.5, 8.95, y, y + 0.015, 0.024, 'liso', 0xa97e20);
  }
  // plaque, menu board, green exit sign
  caja(3.05, 3.4, 1.85, 2.15, 0.08, 0.12, 'liso', 0x241a18);
  aviso('frente', 3.07, 3.38, 1.88, 2.12, 0.07, '93', {fondo: 0x241a18, tinta: BLANCO});
  caja(3.85, 4.7, 1.3, 2.2, 0.1, P + 0.01, 'liso', 0x1d1b1a);
  aviso('frente', 3.9, 4.65, 1.95, 2.15, 0.09, 'MENU', {fondo: 0x1d1b1a, tinta: CREMA});
  caja(5.0, 5.3, 2.3, 2.45, 0.11, P + 0.01, 'liso', 0x2f7d4a);

  // oval signs
  [0.76, 2.55, 4.5, 6.45, 7.82].forEach(function(cx){
    const cy = 2.82;
    caja(cx - 0.2, cx + 0.2, cy - 0.12, cy + 0.12, -0.01, P + 0.01, 'liso', ROJO);
    disco(cx, cy, 0.38, 0.25, -0.02, ROJO);
    disco(cx, cy, 0.345, 0.215, -0.03, BLANCO);
    disco(cx + 0.06, cy + 0.1, 0.09, 0.07, -0.037, 0x2f6a3a);
    aviso('frente', cx - 0.27, cx + 0.27, cy - 0.12, cy + 0.04, -0.042, 'EL CARNAL', {fondo: BLANCO, tinta: ROJO});
  });
  // heaters and bell lamps under the awning
  [[1.05, 2.15], [6.5, 7.6]].forEach(function(l){
    caja(l[0], l[1], 3.14, 3.24, -0.22, -0.06, 'metal', 0xb9b5aa);
    caja(l[0] + 0.15, l[0] + 0.19, 3.17, 3.21, -0.1, P + 0.01, 'metal', NEGRO);
    caja(l[1] - 0.19, l[1] - 0.15, 3.17, 3.21, -0.1, P + 0.01, 'metal', NEGRO);
  });
  [0.45, 2.55, 3.5, 5.2, 6.0, 8.3].forEach(function(x){
    caja(x - 0.015, x + 0.015, 3.26, 3.29, -0.3, P + 0.01, 'metal', NEGRO);
    caja(x - 0.05, x + 0.05, 3.18, 3.29, -0.36, -0.26, 'metal', 0x4b4d4c);
    caja(x - 0.11, x + 0.11, 3.1, 3.18, -0.42, -0.2, 'metal', 0x4b4d4c);
  });

  // ---------- awning ----------
  const ZA = -1.3, YA = 4.5, YB = 4.02;
  cuad([0, YA, P], [9, YA, P], [9, YB, ZA], [0, YB, ZA], 'liso', 0x28282c);
  cuad([0.02, YA - 0.04, P], [8.98, YA - 0.04, P], [8.98, YB - 0.04, ZA], [0.02, YB - 0.04, ZA], 'liso', 0xcdbb98);
  caja(0, 2.5, YA - 0.04, YA + 0.03, 0.05, P + 0.02, 'liso', 0xb98a4a);
  caja(2.5, 5.35, YA - 0.09, YA - 0.01, -0.06, 0.02, 'liso', 0xb98a4a);
  caja(5.35, 9, YA - 0.04, YA + 0.03, 0.05, P + 0.02, 'liso', 0xb98a4a);
  caja(0, 9, 3.8, YB + 0.01, ZA - 0.04, ZA + 0.02, 'liso', 0x232327);
  caja(0, 9, 3.73, 3.8, ZA - 0.05, ZA + 0.03, 'metal', 0xe4e2dc);
  // rafters
  for (let i = 0; i < 7; i++){
    const x = 0.06 + i * 1.47;
    cuad([x, YA - 0.05, P], [x + 0.05, YA - 0.05, P], [x + 0.05, YB - 0.06, ZA], [x, YB - 0.06, ZA], 'metal', 0x8e8c86);
    cuad([x, YA - 0.05, P], [x, YB - 0.06, ZA], [x, YB - 0.14, ZA], [x, YA - 0.13, P], 'metal', 0x8e8c86);
  }
  // diagonal struts
  [2.4, 6.3].forEach(function(x){
    cuad([x, 3.3, P], [x + 0.05, 3.3, P], [x + 0.05, 4.12, -0.85], [x, 4.12, -0.85], 'metal', 0xc9c6be);
  });
  // side flaps, posts and dark side screens of the terrace
  [[0, 0.3, 0], [8.7, 9, 8.94]].forEach(function(s){
    const a = s[0], b = s[1], x = s[2];
    cuad([a, 3.86, ZA - 0.03], [b, 3.86, ZA - 0.03], [b, 2.4, -1.49], [a, 2.4, -1.49], 'liso', 0x232327);
    caja(a, b, 2.36, 2.42, -1.5, -1.42, 'metal', 0xd8d6d0);
    caja(x, x + 0.06, 0, 2.42, -1.5, -1.43, 'metal', NEGRO);
    caja(x, x + 0.06, 0, 3.8, ZA - 0.03, ZA + 0.04, 'metal', NEGRO);
    caja(x + 0.015, x + 0.045, 0.1, 2.75, ZA, P + 0.01, 'vidrio', 0x24282b);
    caja(x, x + 0.06, 2.75, 2.82, ZA, P + 0.01, 'metal', NEGRO);
    caja(x, x + 0.06, 0, 0.1, ZA, P + 0.01, 'metal', NEGRO);
    caja(x, x + 0.06, 0.1, 2.75, -0.6, -0.54, 'metal', NEGRO);
  });

  // ---------- back facade ----------
  pano('fondo', 0, 9, 2.55, 5.9, 11.9, 'concreto', 0xb9ae98);
  rejilla(0.9, 8.1, 3.7, 4.9, 3, 1, function(a0, a1, y0, y1){
    ventana('fondo', a0, a1, y0, y1, 11.9, {vidrio: VID, marco: 0xc9c5ba, nx: 2});
  }, {margenX: 0.45, margenY: 0});
  ventana('fondo', 5.4, 7.6, 1.1, 2.2, 11.9, {vidrio: VID, marco: 0xc9c5ba, nx: 2});
  pano('fondo', 1.5, 2.5, 0, 2.15, 11.9, 'metal', 0x55595b);
}
