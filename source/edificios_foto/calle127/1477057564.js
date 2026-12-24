export const medidas = { ancho: 12.0, fondo: 20.8, alto: 9.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROSA = 0xc4559f, ROSA2 = 0xb04a8e, HUECO = 0x4b3547, BLANCO = 0xdedcd6, MURO = 0xc9c5bc;
  const GRIS = 0x949a9f, OSC = 0x22262a, VID = 0x35505f;

  // ---------- main volumes ----------
  caja(0.2, 8.2, 0, 3, 1.3, 20.6, 'liso', BLANCO);
  caja(8.2, 11.75, 0, 3, 2.8, 20.6, 'liso', 0x4a4038);
  caja(11.75, 12, 0, 3, 0.15, 20.6, 'liso', MURO);
  caja(0.2, 12, 3, 7, 1.3, 20.6, 'concreto', MURO);
  caja(3.9, 12, 2.85, 7.1, 0.12, 1.3, 'liso', MURO);
  techo(0.2, 12, 1.3, 20.6, 7.01, 'concreto', 0x8d8b86);

  // parapets around the rear terrace
  caja(0.2, 0.35, 7, 7.7, 14, 20.6, 'concreto', MURO);
  caja(11.85, 12, 7, 7.7, 1.3, 20.6, 'concreto', MURO);
  caja(0.35, 11.85, 7, 7.7, 20.45, 20.6, 'concreto', MURO);

  // ---------- pink perforated screens ----------
  caja(0.2, 3.87, 2.85, 6.95, 1.1, 1.3, 'liso', ROSA);
  caja(3.87, 12, 2.85, 7.15, 0, 0.12, 'liso', ROSA);
  caja(3.8, 3.9, 2.85, 7.15, 0, 1.3, 'liso', ROSA2);
  caja(3.87, 12, 7.1, 7.2, 0.02, 0.3, 'metal', 0x4c8580);
  caja(0.2, 3.8, 2.75, 2.87, 1.08, 1.3, 'metal', 0x5b3a50);

  const gota = (cx, cy, ang, l, w, z, mat, col) => {
    const c = Math.cos(ang), s = Math.sin(ang);
    const T = [0, 0.45, 0.8, 1], W = [0.05, 0.75, 1, 0.45];
    const P = (t, v) => [cx + (t - 0.5) * l * c - v * w * s, cy + (t - 0.5) * l * s + v * w * c, z];
    for (let i = 0; i < 3; i++)
      cuad(P(T[i], -W[i] / 2), P(T[i + 1], -W[i + 1] / 2), P(T[i + 1], W[i + 1] / 2), P(T[i], W[i] / 2), mat, col);
  };
  const calado = (x0, x1, y0, y1, z, nx, ny, tx, ty, salta) => {
    const dx = (x1 - x0) / nx, dy = (y1 - y0) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const h = Math.abs(Math.sin(i * 12.9898 + j * 78.233) * 43.7) % 1;
      const g = Math.abs(Math.sin(i * 39.346 + j * 11.135) * 27.3) % 1;
      const l = 0.3 + 0.19 * h, w = 0.15 + 0.11 * g;
      let cx = x0 + (i + 0.5 + (j % 2 ? 0.2 : -0.2)) * dx, cy = y0 + (j + 0.5 + (g - 0.5) * 0.35) * dy;
      cx = Math.min(x1 - 0.27, Math.max(x0 + 0.27, cx));
      cy = Math.min(y1 - 0.27, Math.max(y0 + 0.27, cy));
      if (salta(cx, cy)) continue;
      const a = Math.atan2(cy - ty, cx - tx) + (h - 0.5) * 1.3;
      const k = (i * 3 + j * 5) % 4;
      gota(cx, cy, a, l, w, z, k === 0 ? 'vidrio' : 'liso', k === 0 ? 0x4a5560 : k === 1 ? 0x6b5a68 : HUECO);
    }
  };
  calado(0.2, 3.8, 2.87, 6.95, 1.08, 9, 10, 3.2, 2.5, (x, y) => x < 3.35 && y > 3.3 && y < 4.4);
  calado(3.87, 12, 2.87, 7.1, -0.02, 21, 11, 7.9, 2.6, (x, y) => x < 7.7 && y < 5.1);

  // curved tree branches over the openings
  const rama = (x0, y0, xc, yc, x1, y1, w, z) => {
    const n = 7, q = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, u = 1 - t;
      const x = u * u * x0 + 2 * u * t * xc + t * t * x1, y = u * u * y0 + 2 * u * t * yc + t * t * y1;
      const dx = 2 * u * (xc - x0) + 2 * t * (x1 - xc), dy = 2 * u * (yc - y0) + 2 * t * (y1 - yc);
      const L = Math.sqrt(dx * dx + dy * dy) || 1, h = w * (1 - 0.7 * t) / 2;
      q.push([[x - dy / L * h, y + dx / L * h, z], [x + dy / L * h, y - dx / L * h, z]]);
    }
    for (let i = 0; i < n; i++) cuad(q[i][0], q[i][1], q[i + 1][1], q[i + 1][0], 'liso', ROSA);
  };
  rama(7.9, 2.95, 7.7, 5.0, 6.3, 7.0, 0.36, -0.035);
  rama(7.8, 4.2, 7.0, 5.7, 4.2, 6.2, 0.24, -0.035);
  rama(7.6, 4.9, 6.2, 5.3, 4.1, 5.3, 0.18, -0.035);
  rama(7.9, 3.6, 8.2, 5.6, 9.4, 6.95, 0.28, -0.035);
  rama(7.95, 3.5, 9.4, 5.4, 11.8, 6.3, 0.26, -0.035);
  rama(7.95, 3.1, 9.8, 4.3, 11.8, 4.6, 0.24, -0.035);
  rama(9.2, 3.8, 10.4, 3.4, 11.7, 3.4, 0.15, -0.035);
  rama(7.7, 5.0, 7.9, 6.2, 7.8, 7.0, 0.16, -0.035);
  rama(3.7, 3.3, 2.8, 5.0, 0.4, 5.4, 0.24, 1.065);
  rama(3.6, 3.7, 3.0, 5.6, 1.4, 6.8, 0.2, 1.065);
  rama(3.6, 4.2, 3.4, 5.8, 3.0, 6.8, 0.15, 1.065);

  // ---------- signs ----------
  caja(0.2, 3.25, 3.42, 4.24, 1.02, 1.1, 'liso', 0xf0eeea);
  aviso('frente', 0.25, 2.25, 3.8, 4.2, 1.01, 'PELUQUERIA', {fondo: 0xf0eeea, tinta: 0x8c2230});
  aviso('frente', 0.25, 2.25, 3.46, 3.76, 1.01, 'Tel: 311 536 46 17', {fondo: 0xf0eeea, tinta: 0x403a3a});
  aviso('frente', 2.3, 3.2, 3.86, 4.16, 1.01, 'CEPILLADO', {fondo: 0xf0eeea, tinta: 0x8c2230});
  aviso('frente', 2.3, 3.2, 3.5, 3.8, 1.01, 'MANICURE', {fondo: 0xf0eeea, tinta: 0x8c2230});

  // rounded CANTINA sign
  caja(4.5, 7.1, 3.1, 4.8, -0.1, 0, 'liso', 0x1c1c1c);
  const ovalo = (cx, cy, rx, ry, z, n, e, mat, col) => {
    const H = u => ry * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u), e)), 0.5);
    for (let i = 0; i < n; i++) {
      const u = -Math.cos(Math.PI * i / n), v = -Math.cos(Math.PI * (i + 1) / n);
      const a = Math.max(0.01, H(u)), b = Math.max(0.01, H(v));
      cuad([cx + u * rx, cy - a, z], [cx + v * rx, cy - b, z], [cx + v * rx, cy + b, z], [cx + u * rx, cy + a, z], mat, col);
    }
  };
  ovalo(5.8, 3.98, 1.82, 1.15, -0.105, 18, 3, 'liso', 0x1d2420);
  ovalo(5.8, 3.98, 1.76, 1.09, -0.12, 18, 3, 'liso', 0xe9ece4);
  pano('frente', 4.1, 5.3, 3.98, 4.3, -0.13, 'liso', 0xd9c94e);
  aviso('frente', 5.15, 6.4, 4.66, 4.96, -0.135, 'CANTINA', {fondo: 0xe9ece4, tinta: 0x1c1c1c});
  ovalo(5.75, 4.3, 0.4, 0.34, -0.135, 10, 2, 'liso', 0x1b1a17);
  ovalo(5.75, 4.3, 0.3, 0.25, -0.145, 10, 2, 'liso', 0xb8963c);
  aviso('frente', 5.52, 5.98, 4.18, 4.42, -0.155, 'B.R', {fondo: 0x1b1a17, tinta: 0xf0e2a8});
  aviso('frente', 5.0, 6.5, 3.7, 3.9, -0.135, 'BILLAR POOL', {fondo: 0xe9ece4, tinta: 0x1c1c1c});
  aviso('frente', 5.4, 6.1, 3.52, 3.69, -0.135, 'LIBRES', {fondo: 0xe9ece4, tinta: 0x1c1c1c});
  aviso('frente', 4.7, 6.8, 3.32, 3.51, -0.135, 'BOLIRANAS ELECTRÓNICAS', {fondo: 0xe9ece4, tinta: 0x1c1c1c});
  aviso('frente', 4.6, 6.9, 3.1, 3.3, -0.135, 'EVENTOS Y RESERVAS: 315 603 5514', {fondo: 0xe9ece4, tinta: 0x1c1c1c});
  // bottle, glasses and green splash
  cuad([6.45, 4.55, -0.13], [7.3, 4.25, -0.13], [7.35, 4.6, -0.13], [6.8, 4.9, -0.13], 'liso', 0x4c9a4c);
  pano('frente', 6.86, 7.14, 3.62, 4.4, -0.14, 'liso', 0x1e5a34);
  pano('frente', 6.95, 7.05, 4.4, 4.8, -0.14, 'liso', 0x1e5a34);
  pano('frente', 6.88, 7.12, 3.8, 4.1, -0.15, 'liso', 0xd8d27a);
  pano('frente', 6.45, 6.62, 3.95, 4.3, -0.14, 'liso', 0xc9cba0);
  pano('frente', 6.66, 6.82, 3.85, 4.2, -0.14, 'liso', 0xc9cba0);

  // ---------- ground floor ----------
  const celosia = (a0, a1, y0, y1, z) => {
    caja(a0, a0 + 0.04, y0, y1, z - 0.04, z, 'metal', 0xe6e4df);
    caja(a1 - 0.04, a1, y0, y1, z - 0.04, z, 'metal', 0xe6e4df);
    const n = 8, h = (y1 - y0) / n, t = 0.035;
    for (let i = 0; i < n; i++) {
      const b = y0 + i * h, q = z - 0.02;
      cuad([a0, b, q], [a0, b + t, q], [a1, b + h, q], [a1, b + h - t, q], 'metal', 0xe6e4df);
      cuad([a1, b, q], [a1, b + t, q], [a0, b + h, q], [a0, b + h - t, q], 'metal', 0xe6e4df);
    }
  };
  pano('frente', 0.22, 0.75, 0.05, 2.7, 1.29, 'liso', 0x6f6763);
  celosia(0.22, 0.75, 0.05, 2.7, 1.28);
  ventana('frente', 0.85, 2.0, 0.08, 2.65, 1.3, {vidrio: 0x2b3338, marco: 0xb9bcbd, nx: 1, ny: 1});
  ventana('frente', 2.0, 2.9, 0.08, 2.65, 1.3, {vidrio: 0x2b3338, marco: 0xb9bcbd, nx: 1, ny: 1});
  aviso('frente', 1.0, 1.9, 1.85, 2.25, 1.22, 'BRAIDS HC', {fondo: 0x1a1a1c, tinta: 0xd8352f});
  ventana('frente', 3.0, 3.85, 0.08, 2.65, 1.3, {vidrio: 0x30383c, marco: 0xd5d5d2});
  ovalo(3.42, 1.35, 0.27, 0.27, 1.22, 10, 2, 'liso', 0xb9b2a4);
  ovalo(3.42, 1.35, 0.2, 0.2, 1.21, 10, 2, 'liso', 0x1f1f1f);
  pano('frente', 4.02, 4.6, 0.05, 2.7, 1.29, 'liso', 0x55504d);
  celosia(4.02, 4.6, 0.05, 2.7, 1.28);
  aviso('frente', 4.12, 4.5, 1.2, 2.3, 1.23, 'BAR', {fondo: 0x2a2020, tinta: 0xe8c9b0});
  // cantina entrance
  pano('frente', 4.72, 5.55, 0, 2.6, 1.28, 'liso', 0x15110f);
  caja(4.64, 4.72, 0, 2.68, 1.18, 1.3, 'metal', 0xcfcfca);
  caja(5.55, 5.63, 0, 2.68, 1.18, 1.3, 'metal', 0xcfcfca);
  caja(4.72, 5.55, 2.6, 2.68, 1.18, 1.3, 'metal', 0xcfcfca);
  // white wall with menu and photos
  aviso('frente', 6.2, 7.25, 1.75, 2.05, 1.28, 'Black & White', {fondo: BLANCO, tinta: 0x222222});
  aviso('frente', 6.2, 7.25, 1.4, 1.7, 1.28, 'MENÚMONOS', {fondo: BLANCO, tinta: 0x222222});
  rejilla(7.32, 8.0, 1.0, 2.4, 2, 4, (a0, a1, y0, y1, i, j) =>
    pano('frente', a0, a1, y0, y1, 1.28, 'liso', [0xb58a5c, 0x8c5a3c, 0xd0b58a, 0x6e7a4a][(i + j) % 4]), {margenX: 0.04, margenY: 0.04});
  pano('frente', 5.65, 8.0, 0, 0.3, 1.285, 'liso', 0x8f8b85);
  // recessed restaurant
  caja(8.05, 8.25, 0, 2.86, 0.15, 1.4, 'liso', BLANCO);
  pano('der', 1.3, 2.8, 0, 3, 8.21, 'liso', 0x9a8f80);
  ventana('frente', 8.4, 9.3, 0.05, 2.5, 2.8, {vidrio: 0x23282b, marco: 0x5a4a3a});
  ventana('frente', 9.4, 11.65, 1.0, 2.5, 2.8, {vidrio: 0x2a3033, marco: 0x5a4a3a, nx: 3});
  caja(9.4, 11.65, 0, 1.0, 2.35, 2.8, 'liso', 0x7a5a3c);
  caja(9.35, 11.7, 1.0, 1.07, 2.25, 2.8, 'liso', 0xb08a5a);

  // awning
  const TO = 0xcdb285;
  cuad([8.0, 2.88, 0.02], [12, 2.88, 0.02], [12, 2.35, -1.42], [8.0, 2.35, -1.42], 'liso', TO);
  cuad([8.0, 2.88, 0.02], [8.0, 2.35, -1.42], [8.0, 2.3, -1.42], [8.0, 2.6, 0.02], 'liso', 0xb89d72);
  cuad([12, 2.88, 0.02], [12, 2.35, -1.42], [12, 2.3, -1.42], [12, 2.6, 0.02], 'liso', 0xb89d72);
  caja(8.0, 12, 2.31, 2.37, -1.45, -1.39, 'metal', 0xe2e0da);
  for (let i = 0; i < 20; i++)
    pano('frente', 8 + i * 0.2, 8.2 + i * 0.2, i % 2 ? 2.08 : 2.13, 2.35, -1.46, 'liso', i % 3 === 1 ? 0xd98a4a : 0xe3c04c);
  caja(8.03, 8.08, 0, 2.33, -1.44, -1.39, 'metal', 0xe2e0da);
  caja(11.92, 11.97, 0, 2.33, -1.44, -1.39, 'metal', 0xe2e0da);

  // ---------- set-back glazed top floor ----------
  const zI = 1.7, zM = 2.1, zD = 1.0, zF = 14;
  caja(0.45, 5.5, 7, 8.75, zI, zF, 'liso', BLANCO);
  caja(5.5, 7.85, 7, 8.7, zM, zF, 'liso', BLANCO);
  caja(7.85, 11.3, 7, 8.9, zD, zF, 'liso', BLANCO);

  const boveda = (x0, x1, ys, f, z0, z1) => {
    const n = 14, cx = (x0 + x1) / 2, r = (x1 - x0) / 2, P = [];
    for (let i = 0; i <= n; i++) {
      const a = Math.PI * i / n;
      P.push([cx - r * Math.cos(a), ys + f * Math.sin(a)]);
    }
    for (let i = 0; i < n; i++) {
      const [a, b] = P[i], [c, d] = P[i + 1];
      cuad([a, b, z0 - 0.08], [c, d, z0 - 0.08], [c, d, z1], [a, b, z1], 'metal', i % 2 ? GRIS : 0xa4aaae);
      for (const z of [z0, z1 - 0.02])
        cuad([a, ys, z], [c, ys, z], [c, d, z], [a, b, z], 'metal', 0x7f858a);
      // white arched rim
      const k = 0.92;
      cuad([a, b, z0 - 0.08], [c, d, z0 - 0.08], [cx + (c - cx) * 0.98, ys + (d - ys) * k, z0 - 0.08],
        [cx + (a - cx) * 0.98, ys + (b - ys) * k, z0 - 0.08], 'metal', 0xd4d6d6);
    }
    // corrugated lunette
    for (let j = 1; j < 9; j++) {
      const t = j / 9.5, h = r * Math.sqrt(1 - t * t) * 0.97;
      caja(cx - h, cx + h, ys + f * t - 0.018, ys + f * t + 0.018, z0 - 0.05, z0, 'metal', 0xb9bdbf);
    }
    caja(x0, x1, ys - 0.06, ys + 0.05, z0 - 0.1, z0 + 0.02, 'metal', 0xdcdcd8);
  };
  boveda(0.45, 5.5, 8.75, 0.85, zI, zF);
  boveda(5.7, 7.65, 8.7, 0.75, zM, zF);
  boveda(7.85, 11.3, 8.9, 0.98, zD, zF);
  caja(9.55, 9.62, 8.9, 9.82, zD - 0.09, zD, 'metal', 0xdcdcd8);

  const opV = {vidrio: VID, marco: 0xdcdcd8, grosor: 0.06};
  rejilla(0.45, 5.5, 7.05, 8.7, 4, 2, (a0, a1, y0, y1) => ventana('frente', a0, a1, y0, y1, zI, opV), {margenX: 0.02, margenY: 0.01});
  rejilla(5.6, 7.75, 7.85, 8.62, 2, 1, (a0, a1, y0, y1) => ventana('frente', a0, a1, y0, y1, zM, opV), {margenX: 0.02, margenY: 0.01});
  rejilla(7.85, 11.3, 7.05, 8.84, 2, 2, (a0, a1, y0, y1) => ventana('frente', a0, a1, y0, y1, zD, opV), {margenX: 0.02, margenY: 0.01});
  for (const x of [0.45, 5.42]) caja(x, x + 0.08, 7, 8.75, zI - 0.1, zI, 'metal', 0xdcdcd8);
  for (const x of [7.85, 9.53, 11.22]) caja(x, x + 0.09, 7, 8.9, zD - 0.1, zD, 'metal', 0xdcdcd8);

  // glazed sides of the top floor
  rejilla(zI, zF, 7.1, 8.7, 8, 1, (a0, a1, y0, y1) => ventana('izq', a0, a1, y0, y1, 0.45, {vidrio: VID, marco: 0xdcdcd8, ny: 2}), {margenX: 0.04, margenY: 0.02});
  rejilla(zD, 5, 7.1, 8.8, 3, 1, (a0, a1, y0, y1) => ventana('der', a0, a1, y0, y1, 11.3, {vidrio: VID, marco: 0xdcdcd8, ny: 2}), {margenX: 0.04, margenY: 0.02});

  // ---------- back ----------
  rejilla(0.8, 11.4, 4, 5.8, 4, 1, (a0, a1, y0, y1) => ventana('fondo', a0, a1, y0, y1, 20.6, {vidrio: VID, marco: 0xb9bcbd, nx: 2}), {margenX: 0.4, margenY: 0.1});
  rejilla(0.8, 8.0, 1, 2.4, 3, 1, (a0, a1, y0, y1) => ventana('fondo', a0, a1, y0, y1, 20.6, {vidrio: VID, marco: 0xb9bcbd, nx: 2}), {margenX: 0.4, margenY: 0.1});
  pano('fondo', 9.3, 10.3, 0, 2.2, 20.62, 'metal', 0x6a6d6f);
  rejilla(0.8, 11.0, 7.1, 8.6, 4, 1, (a0, a1, y0, y1, i) => {
    if (i === 1) pano('fondo', a0, a0 + 0.9, 7, 8.6, zF + 0.02, 'metal', OSC);
    else ventana('fondo', a0, a1, y0 + 0.4, y1, zF, {vidrio: VID, marco: 0xdcdcd8, nx: 2});
  }, {margenX: 0.3, margenY: 0.05});
}
