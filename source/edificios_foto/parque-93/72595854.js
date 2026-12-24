export const medidas = { ancho: 19, fondo: 38, alto: 5.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AM = 0xd8c437, AM2 = 0xe0cf4a, ROJO = 0xa8323c, VERDE = 0x1f5a3c;
  const OSC = 0x2a2623, VID = 0x35403f, BLANCO = 0xd5d8d6;
  const LAD = 0x8a4f3c, LAD2 = 0x6b4a3e, LONA = 0xb9ad94;
  const MAD = 0x4a2a20, MAD2 = 0x653b2c, NEG = 0x1c1c1e, GRIS = 0xa9adb0;

  // ---------- CAFE: front hall ----------
  caja(0.12, 9.6, 0, 0.5, 0.9, 4.9, 'ladrillo', LAD);
  caja(0.12, 9.5, 0.5, 3.9, 1.0, 4.9, 'liso', OSC);
  // rear hall of the cafe
  caja(0.12, 10.3, 0, 3.6, 4.9, 37.9, 'ladrillo', LAD2);
  caja(0.12, 10.3, 3.6, 3.9, 4.9, 6.5, 'liso', OSC);

  // planters with ivy either side of the steps
  const seto = (a, b) => {
    caja(a, b, 0, 0.35, 0.12, 0.9, 'ladrillo', LAD);
    caja(a, b, 0.35, 0.68, 0.06, 0.9, 'liso', 0x35502a);
    const n = Math.round((b - a) / 0.45), w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const h = 0.74 + 0.1 * ((i * 7) % 4) / 3;
      caja(a + i * w, a + (i + 1) * w, 0.12, h, 0.02 + 0.03 * (i % 2), 0.8, 'liso', i % 2 ? 0x3f5f30 : 0x2f4a26);
    }
  };
  seto(0.12, 3.6);
  seto(5.1, 9.5);

  // brick steps
  for (let i = 0; i < 3; i++) {
    caja(3.7, 5.0, 0, 0.17 * (i + 1), 0.1 + i * 0.27, 0.92, 'ladrillo', i % 2 ? 0x96543f : LAD);
  }

  // front glazing
  const postes = [0.18, 0.6, 1.0, 2.35, 3.3, 3.7, 5.0, 5.25, 6.4, 7.75, 8.4, 9.1, 9.5];
  for (let i = 0; i < postes.length - 1; i++) {
    if (i === 5) continue;
    pano('frente', postes[i], postes[i + 1], 0.55, 3.3, 0.97, 'vidrio', VID);
  }
  for (const x of postes) caja(x - 0.045, x + 0.045, 0.4, 3.35, 0.84, 1.0, 'metal', AM2);

  // entrance door
  ventana('frente', 3.78, 4.93, 0.52, 2.75, 0.97, {vidrio: 0x3b3532, marco: GRIS, grosor: 0.08, nx: 1, ny: 2});
  ventana('frente', 3.78, 4.93, 2.8, 3.28, 0.97, {vidrio: VID, marco: GRIS, grosor: 0.05});
  aviso('frente', 4.15, 4.5, 2.35, 2.55, 0.88, 'SALIDA', {fondo: 0xdfe8dc, tinta: 0x2c6b45});

  // horizontal rails
  const alturas = [2.9, 2.5, 2.15, 1.65, 1.25, 0.9];
  alturas.forEach((y, k) => {
    const c = k < 3 ? BLANCO : AM, g = k < 3 ? 0.045 : 0.03;
    caja(0.12, 3.7, y, y + g, 0.79, 0.86, 'metal', c);
    caja(5.0, 9.5, y, y + g, 0.79, 0.86, 'metal', c);
  });

  // main yellow sign band
  caja(0.05, 9.6, 3.3, 3.95, 0.65, 1.02, 'liso', AM);
  caja(0.05, 9.6, 3.26, 3.32, 0.62, 1.02, 'metal', 0x6a5a2a);
  aviso('frente', 0.82, 4.0, 3.38, 3.9, 0.63, 'GALERÍA CAFÉ LIBRO', {fondo: AM, tinta: ROJO});
  aviso('frente', 4.08, 7.45, 3.64, 3.92, 0.63, 'BAR RESTAURANTE', {fondo: AM, tinta: ROJO});
  aviso('frente', 4.55, 7.1, 3.36, 3.62, 0.63, 'SON, SALSA Y CARIBE', {fondo: AM, tinta: ROJO});
  aviso('frente', 0.15, 0.75, 3.42, 3.86, 0.63, 'café libro', {fondo: 0xc9a63a, tinta: ROJO});
  aviso('frente', 8.98, 9.52, 3.42, 3.86, 0.63, 'café libro', {fondo: 0xc9a63a, tinta: ROJO});
  // dancing couples
  [[7.7, ROJO], [8.14, VERDE], [8.58, ROJO]].forEach(([x, c]) => {
    const z = 0.63;
    pano('frente', x - 0.09, x - 0.02, 3.76, 3.86, z, 'liso', c);
    pano('frente', x + 0.03, x + 0.1, 3.74, 3.84, z, 'liso', c);
    cuad([x - 0.13, 3.75, z], [x + 0.12, 3.73, z], [x + 0.07, 3.55, z], [x - 0.07, 3.55, z], 'liso', c);
    cuad([x - 0.07, 3.56, z], [x, 3.56, z], [x - 0.07, 3.38, z], [x - 0.14, 3.38, z], 'liso', c);
    cuad([x, 3.56, z], [x + 0.07, 3.56, z], [x + 0.15, 3.38, z], [x + 0.08, 3.38, z], 'liso', c);
    cuad([x + 0.08, 3.74, z], [x + 0.17, 3.84, z], [x + 0.17, 3.79, z], [x + 0.1, 3.68, z], 'liso', c);
  });

  // slanted yellow struts carrying the awning
  const puntal = (x0, y0, z0, x1, y1, z1) => {
    const w = 0.05;
    cuad([x0 - w, y0, z0], [x0 + w, y0, z0], [x1 + w, y1, z1], [x1 - w, y1, z1], 'metal', AM2);
    cuad([x0, y0, z0 - w], [x0, y0, z0 + w], [x1, y1, z1 + w], [x1, y1, z1 - w], 'metal', AM2);
  };
  puntal(5.02, 2.9, 0.84, 5.2, 4.24, 0.12);
  puntal(9.45, 2.95, 0.84, 9.98, 3.95, 0.4);
  puntal(0.18, 3.0, 0.84, 0.18, 4.05, 0.4);

  // cream canvas awning
  cuad([0.4, 4.0, 0.5], [2.8, 4.02, 0.35], [2.8, 4.5, 2.2], [0.4, 4.3, 2.2], 'liso', LONA);
  cuad([2.8, 4.02, 0.35], [5.2, 4.26, 0.1], [5.2, 4.7, 2.2], [2.8, 4.5, 2.2], 'liso', 0xc4b89f);
  cuad([5.2, 4.26, 0.1], [7.4, 4.04, 0.35], [7.4, 4.45, 2.2], [5.2, 4.7, 2.2], 'liso', LONA);
  cuad([7.4, 4.04, 0.35], [10.1, 3.95, 0.4], [10.1, 4.12, 2.2], [7.4, 4.45, 2.2], 'liso', 0xa99d85);
  cuad([0.4, 4.0, 0.5], [2.8, 4.02, 0.35], [2.8, 3.93, 0.35], [0.4, 3.92, 0.5], 'liso', 0x9b8f78);
  cuad([2.8, 4.02, 0.35], [5.2, 4.26, 0.1], [5.2, 4.17, 0.1], [2.8, 3.93, 0.35], 'liso', 0x9b8f78);
  cuad([5.2, 4.26, 0.1], [7.4, 4.04, 0.35], [7.4, 3.95, 0.35], [5.2, 4.17, 0.1], 'liso', 0x9b8f78);
  techo(0.12, 9.5, 1.0, 4.9, 3.92, 'metal', 0x655e55);

  // two raised corrugated roofs
  const cubierta = (x0, x1, yf, yb) => {
    const zf = 1.2, zb = 6.4, zw = 2.1;
    const yw = yf + (yb - yf) * (zw - zf) / (zb - zf);
    const a = x0 + 0.3, b = x1 - 0.3;
    caja(a, b, 3.85, yb - 0.02, zw, zb - 0.1, 'liso', 0x3d2c22);
    pano('frente', a, b, yb - 0.05, yw, zw, 'liso', 0x3d2c22);
    cuad([a, yb - 0.05, zw], [a, yw, zw], [a, yb, zb], [a, yb - 0.05, zb - 0.1], 'liso', 0x3d2c22);
    cuad([b, yb - 0.05, zw], [b, yw, zw], [b, yb, zb], [b, yb - 0.05, zb - 0.1], 'liso', 0x3d2c22);
    const n = Math.round((x1 - x0) / 0.2), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const u = x0 + i * w, d = i % 2 ? 0.04 : 0;
      cuad([u, yf + d, zf], [u + w, yf + 0.04 - d, zf], [u + w, yb + 0.04 - d, zb], [u, yb + d, zb], 'metal', i % 2 ? 0x6a5444 : 0x55443a);
    }
    caja(x0, x1, yf - 0.1, yf + 0.01, zf, zf + 0.07, 'liso', 0x5a3f2c);
    // exposed timber props under the eave
    for (let i = 0; i < 3; i++) {
      const u = a + 0.1 + i * (b - a - 0.2) / 2;
      cuad([u - 0.04, 4.5, zw], [u + 0.04, 4.5, zw], [u + 0.04, yf - 0.02, zf + 0.05], [u - 0.04, yf - 0.02, zf + 0.05], 'liso', 0x6b4c34);
    }
  };
  cubierta(0.5, 3.9, 5.1, 4.65);
  cubierta(4.9, 8.7, 5.15, 4.7);

  // ---------- left side: glazed fence, then party wall ----------
  pano('izq', 1.0, 9.0, 0.55, 3.3, 0.09, 'vidrio', VID);
  for (let i = 0; i <= 8; i++) caja(0.02, 0.13, 0, 3.4, 0.95 + i, 1.04 + i, 'metal', AM2);
  alturas.forEach((y, k) => caja(0.01, 0.06, y, y + 0.04, 0.95, 9.04, 'metal', k < 3 ? BLANCO : AM));
  caja(0.03, 0.14, 3.3, 3.55, 1.0, 9.04, 'liso', AM);
  for (let i = 0; i < 5; i++) ventana('izq', 12 + i * 5, 13.6 + i * 5, 1.5, 2.7, 0.12, {vidrio: VID, marco: 0x4a4038, nx: 2});

  // projecting blade sign at the left corner
  caja(0.1, 0.2, 3.4, 4.0, -0.75, 0.66, 'liso', AM);
  aviso('izq', -0.7, 0.55, 3.45, 3.95, 0.08, 'galería café libro', {fondo: AM, tinta: ROJO});
  aviso('der', -0.7, 0.55, 3.45, 3.95, 0.22, 'galería café libro', {fondo: AM, tinta: ROJO});

  // ---------- right side of cafe, onto the recessed court ----------
  pano('der', 1.05, 4.85, 0.55, 3.3, 9.53, 'vidrio', VID);
  for (let i = 0; i < 5; i++) caja(9.48, 9.6, 0.4, 3.4, 1.0 + i * 0.95, 1.08 + i * 0.95, 'metal', AM2);
  alturas.forEach((y, k) => caja(9.56, 9.62, y, y + 0.04, 0.9, 4.9, 'metal', k < 3 ? BLANCO : AM));
  caja(9.48, 9.6, 3.3, 3.9, 1.0, 4.9, 'liso', AM);

  // vertical RESTAURANTE PARRILLA sign
  caja(9.5, 10.28, 0, 0.55, 0.4, 0.95, 'liso', NEG);
  caja(9.58, 10.28, 0.55, 2.95, 0.42, 0.54, 'liso', AM);
  for (let i = 0; i < 3; i++) {
    pano('frente', 9.58, 10.28, 0.6 + i * 0.07, 0.63 + i * 0.07, 0.4, 'liso', VERDE);
    pano('frente', 9.58, 10.28, 2.78 + i * 0.05, 2.8 + i * 0.05, 0.4, 'liso', VERDE);
  }
  const letras = (t, x, w, h, top) => {
    for (let i = 0; i < t.length; i++) aviso('frente', x, x + w, top - (i + 1) * h, top - i * h, 0.4, t[i], {fondo: AM, tinta: 0x1e3d2a});
  };
  letras('RESTAURANTE', 9.64, 0.24, 0.165, 2.7);
  letras('PARRILLA', 9.95, 0.27, 0.21, 2.65);

  // ---------- recessed court back wall ----------
  caja(10.3, 13.85, 0, 3.6, 4.95, 7.6, 'liso', NEG);
  ventana('frente', 10.45, 11.95, 0.1, 2.8, 4.95, {vidrio: 0x2b3336, marco: 0x111113, nx: 2});
  ventana('frente', 12.05, 13.7, 0.1, 2.8, 4.95, {vidrio: 0x2b3336, marco: 0x111113, nx: 2});
  pano('frente', 10.35, 13.8, 2.95, 3.6, 4.92, 'liso', MAD);

  // ---------- GOOD ACAI pavilion ----------
  caja(13.95, 18.88, 0, 3.05, 0.35, 7.5, 'liso', NEG);
  caja(13.86, 18.94, 3.0, 4.5, 0.18, 7.5, 'liso', MAD);
  techo(13.95, 18.85, 0.3, 7.4, 4.52, 'concreto', 0x77736d);
  // ribbed cladding
  for (let i = 0; i < 34; i++) {
    const u = 13.88 + i * 0.149;
    pano('frente', u, u + 0.075, 3.02, 4.5, 0.15, 'liso', MAD2);
  }
  for (let i = 0; i < 49; i++) {
    const u = 0.2 + i * 0.149;
    pano('der', u, u + 0.075, 3.02, 4.5, 18.97, 'liso', MAD2);
    if (u < 4.8) pano('izq', u, u + 0.075, 3.02, 4.5, 13.83, 'liso', MAD2);
  }
  caja(13.84, 18.96, 4.46, 4.55, 0.14, 7.5, 'metal', 0x33201a);
  // front: glazed doors and serving window with planter
  ventana('frente', 14.05, 15.15, 0.08, 2.98, 0.35, {vidrio: 0x3a4547, marco: NEG});
  ventana('frente', 15.2, 16.3, 0.08, 2.98, 0.35, {vidrio: 0x3a4547, marco: NEG});
  ventana('frente', 16.4, 18.78, 0.85, 2.98, 0.35, {vidrio: 0x6b4a38, marco: NEG, nx: 2});
  caja(16.4, 18.75, 0, 0.8, 0.12, 0.4, 'concreto', 0xc9c6bd);
  for (let i = 0; i < 8; i++) caja(16.5 + i * 0.27, 16.72 + i * 0.27, 0.78, 0.92 + 0.05 * (i % 3), 0.15, 0.33, 'liso', i % 2 ? 0x4c7038 : 0x3a5a2c);
  for (const x of [13.93, 18.78]) caja(x, x + 0.1, 0, 3.02, 0.25, 0.37, 'metal', NEG);
  aviso('frente', 15.4, 16.1, 1.5, 1.85, 0.27, 'HORARIO', {fondo: 0x30393b, tinta: 0xffffff});
  // logo
  aviso('frente', 15.7, 17.6, 3.68, 4.3, 0.12, 'GOOD', {fondo: MAD, tinta: 0xf3eee8});
  aviso('frente', 16.2, 17.4, 3.25, 3.65, 0.12, 'AÇAI', {fondo: MAD, tinta: 0xf3eee8});
  const cx = 15.35, cy = 3.88;
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
    cuad([cx, cy, 0.11], [cx + 0.34 * Math.cos(a), cy + 0.34 * Math.sin(a), 0.11],
      [cx + 0.34 * Math.cos(b), cy + 0.34 * Math.sin(b), 0.11], [cx, cy, 0.11], 'liso', i > 3 && i < 9 ? 0xf3eee8 : 0x5b2b57);
  }
  // hanging blade sign
  caja(18.28, 18.34, 3.78, 3.83, -0.75, 0.2, 'metal', NEG);
  caja(18.25, 18.37, 3.1, 3.8, -0.7, -0.05, 'liso', 0xf1f0ee);
  aviso('der', -0.66, -0.09, 3.13, 3.36, 18.39, 'AÇAI', {fondo: 0xf1f0ee, tinta: 0x4b2a58});
  aviso('izq', -0.66, -0.09, 3.13, 3.36, 18.23, 'AÇAI', {fondo: 0xf1f0ee, tinta: 0x4b2a58});
  for (const x of [18.23, 18.39]) {
    const c = x < 18.3 ? 'izq' : 'der';
    pano(c, -0.56, -0.2, 3.4, 3.74, x, 'liso', 0x4b2a58);
    pano(c, -0.45, -0.28, 3.48, 3.64, c === 'der' ? x + 0.01 : x - 0.01, 'liso', 0xf1f0ee);
  }
  // right side: low wall with dark stripe and four panes
  caja(18.8, 18.96, 0, 0.95, 0.35, 7.5, 'concreto', 0xb4b8bb);
  pano('der', 0.4, 7.5, 0.5, 0.67, 18.98, 'liso', 0x25272a);
  for (let i = 0; i < 4; i++) ventana('der', 0.42 + i * 1.77, 2.14 + i * 1.77, 0.98, 2.98, 18.88, {vidrio: 0x4a5552, marco: NEG});
  aviso('der', 2.5, 3.65, 1.95, 2.35, 18.96, 'COME BIEN VIVE BIEN', {fondo: 0x3a4341, tinta: 0xffffff});
  // left side facing the court
  for (let i = 0; i < 3; i++) ventana('izq', 0.45 + i * 1.48, 1.88 + i * 1.48, 0.1, 2.98, 13.95, {vidrio: 0x2f393b, marco: NEG});

  // ---------- rear right volume ----------
  caja(10.3, 18.9, 0, 3.3, 7.5, 37.9, 'ladrillo', LAD2);
  caja(10.3, 18.95, 3.3, 3.42, 7.5, 37.92, 'concreto', 0x9a948a);
  for (let i = 0; i < 5; i++) ventana('der', 10 + i * 5.4, 11.8 + i * 5.4, 1.3, 2.5, 18.9, {vidrio: VID, marco: 0x3a3430, nx: 2});
  // corrugated deck strips
  for (let i = 0; i < 20; i++) techo(10.5 + i * 0.41, 10.7 + i * 0.41, 7.7, 37.7, 3.44, 'metal', 0x8b8a84);

  // water tanks
  const tanque = (x, z, r, h, c) => {
    const y = 3.4, n = 10;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const p = [x + r * Math.cos(a), z + r * Math.sin(a)], q = [x + r * Math.cos(b), z + r * Math.sin(b)];
      cuad([p[0], y, p[1]], [q[0], y, q[1]], [q[0], y + h, q[1]], [p[0], y + h, p[1]], 'liso', c);
      cuad([x, y + h, z], [p[0], y + h, p[1]], [q[0], y + h, q[1]], [x, y + h, z], 'liso', c);
    }
  };
  tanque(17.9, 11, 0.6, 1.3, 0xc9c4b6);
  tanque(15.2, 10.5, 0.6, 1.1, 0x2f5f9c);
  tanque(13.7, 10.5, 0.6, 1.1, 0x2f5f9c);

  // gabled metal roof over the rear cafe hall
  const m = 5.2, zr = 6.5, zt = 37.95;
  for (let i = 0; i < 30; i++) {
    const a = zr + i * (zt - zr) / 30, b = zr + (i + 1) * (zt - zr) / 30;
    const c = i % 2 ? 0x75675a : 0x685b50;
    cuad([0.05, 3.58, a], [m, 4.6, a], [m, 4.6, b], [0.05, 3.58, b], 'metal', c);
    cuad([m, 4.6, a], [10.35, 3.58, a], [10.35, 3.58, b], [m, 4.6, b], 'metal', c);
  }
  for (const z of [zr, 37.9]) cuad([0.12, 3.58, z], [m, 4.6, z], [10.3, 3.58, z], [m, 3.58, z], 'ladrillo', LAD2);

  // ---------- back ----------
  rejilla(0.8, 18.2, 1.2, 2.7, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 37.9, {vidrio: VID, marco: 0x4a4038, nx: 2});
  }, {margenX: 0.7, margenY: 0.1});
}
