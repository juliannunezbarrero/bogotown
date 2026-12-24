export const medidas = { ancho: 41, fondo: 23, alto: 9.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const crema = 0xd2c7a6, crema2 = 0xc4b896, blanco = 0xe4e0d2, zocalo = 0x9c927b;
  const vid = 0x39434a, marco = 0xd9d6ca, oscuro = 0x4a4540, teja = 0x9a9b97;

  // ---------- Parish house: two storeys, flat roof ----------
  const hx0 = 0.15, hx1 = 20.9, hz1 = 22.8, hh = 6.9;
  caja(hx0, hx1, 0, hh, 0, hz1, 'liso', crema);
  techo(hx0 + 0.2, hx1 - 0.2, 0.2, hz1 - 0.2, hh + 0.02, 'concreto', 0x8f8b80);
  // parapet
  caja(hx0, hx1, hh, 7.35, 0, 0.2, 'liso', crema);
  caja(hx0, hx1, hh, 7.35, hz1 - 0.2, hz1, 'liso', crema);
  caja(hx0, hx0 + 0.2, hh, 7.35, 0.2, hz1 - 0.2, 'liso', crema);
  caja(hx1 - 0.2, hx1, hh, 7.35, 0.2, hz1 - 0.2, 'liso', crema);
  // coping
  caja(hx0 - 0.05, hx1, 7.35, 7.45, -0.06, 0.24, 'concreto', crema2);
  caja(hx0 - 0.05, hx0 + 0.24, 7.35, 7.45, 0.24, hz1, 'concreto', crema2);
  caja(hx1 - 0.24, hx1, 7.35, 7.45, 0.24, hz1, 'concreto', crema2);
  caja(hx0 + 0.24, hx1 - 0.24, 7.35, 7.45, hz1 - 0.24, hz1, 'concreto', crema2);
  // set back upper volume
  caja(8.5, 16.5, hh, 8.3, 8, 16, 'liso', crema2);
  caja(8.35, 16.65, 8.3, 8.42, 7.85, 16.15, 'concreto', zocalo);
  ventana('frente', 10, 12, 7.45, 8.05, 8, {vidrio: vid, marco: marco, nx: 2});
  // floor band and plinth
  caja(hx0, hx1, 3.35, 3.55, -0.1, 0, 'liso', crema2);
  caja(hx0, hx1, 0, 0.45, -0.05, 0, 'concreto', zocalo);
  caja(hx0 - 0.05, hx0, 3.35, 3.55, 0, hz1, 'liso', crema2);
  caja(hx0 - 0.05, hx0, 0, 0.45, 0, hz1, 'concreto', zocalo);

  // front, upper floor
  ventana('frente', 0.6, 2.4, 4.3, 6.0, 0, {vidrio: vid, marco: marco, nx: 2});
  ventana('frente', 3.3, 6.8, 3.6, 6.0, 0, {vidrio: vid, marco: marco, nx: 4});
  caja(3.0, 7.1, 3.4, 3.58, -0.7, 0, 'concreto', crema2);
  baranda('frente', 3.05, 7.05, 3.58, -0.65, {alto: 0.9, color: 0xdedbd0, cada: 0.16});
  baranda('izq', -0.65, 0, 3.58, 3.05, {alto: 0.9, color: 0xdedbd0, cada: 0.16});
  baranda('der', -0.65, 0, 3.58, 7.05, {alto: 0.9, color: 0xdedbd0, cada: 0.16});
  const altas = [[10.4, 12.4, 2], [13.6, 14.7, 1], [15.8, 17.8, 2], [18.8, 19.9, 1]];
  for (const [a, b, n] of altas) {
    ventana('frente', a, b, 4.4, 6.0, 0, {vidrio: vid, marco: marco, nx: n});
    caja(a - 0.1, b + 0.1, 4.28, 4.39, -0.12, 0, 'concreto', crema2);
  }
  // front, ground floor
  ventana('frente', 0.6, 2.4, 1.1, 2.7, 0, {vidrio: vid, marco: marco, nx: 2});
  ventana('frente', 3.6, 6.5, 1.1, 2.7, 0, {vidrio: vid, marco: marco, nx: 3});
  caja(8.0, 9.5, 0, 2.5, -0.08, 0, 'metal', 0x6b5540);
  pano('frente', 8.12, 8.7, 0.1, 2.4, -0.09, 'metal', 0x7d6550);
  pano('frente', 8.8, 9.38, 0.1, 2.4, -0.09, 'metal', 0x7d6550);
  caja(7.7, 9.8, 2.65, 2.8, -0.8, 0, 'concreto', crema2);
  ventana('frente', 10.9, 12.9, 1.1, 2.7, 0, {vidrio: vid, marco: marco, nx: 2});
  ventana('frente', 14.3, 16.3, 1.1, 2.7, 0, {vidrio: vid, marco: marco, nx: 2});
  ventana('frente', 17.7, 19.7, 1.1, 2.7, 0, {vidrio: vid, marco: marco, nx: 2});

  // left side
  for (const z of [2.2, 7.2, 12.2, 17.2]) {
    ventana('izq', z, z + 1.8, 4.3, 6.0, hx0, {vidrio: vid, marco: marco, nx: 2});
    ventana('izq', z, z + 1.8, 1.1, 2.7, hx0, {vidrio: vid, marco: marco, nx: 2});
  }
  // short right return in front of the church
  ventana('der', 2.1, 3.9, 4.3, 6.0, hx1, {vidrio: vid, marco: marco, nx: 2});
  // back
  for (let i = 0; i < 4; i++) {
    const a = 2 + i * 4.9;
    ventana('fondo', a, a + 1.9, 4.3, 5.9, hz1, {vidrio: vid, marco: marco, nx: 2});
    ventana('fondo', a, a + 1.9, 1.1, 2.6, hz1, {vidrio: vid, marco: marco, nx: 2});
  }

  // ---------- Church: ridge parallel to the street, gable facing right ----------
  const cx1 = 40.45, rx = 40.88, zf = 6.4, zb = 22.6, zm = 14.5;
  const ez0 = 6.02, ez1 = 22.98, ridge = 8.2, eave = 4.45;
  const m = (ridge - eave) / (zm - ez0);
  const ry = z => ridge - Math.abs(z - zm) * m;
  const wt = ry(zf) - 0.03;
  caja(hx1, cx1, 0, wt, zf, zb, 'liso', crema);
  for (const x of [hx1 + 0.01, cx1]) {
    cuad([x, wt, zf], [x, wt, zm], [x, ridge - 0.03, zm], [x, wt, zf + 0.02], 'liso', crema);
    cuad([x, wt, zb], [x, wt, zm], [x, ridge - 0.03, zm], [x, wt, zb - 0.02], 'liso', crema);
  }
  // roof planes, seams, ridge and eaves
  inclinado(hx1, rx, eave, ez0, ridge, zm, 'metal', teja);
  inclinado(hx1, rx, ridge, zm, eave, ez1, 'metal', teja);
  for (let i = 1; i < 14; i++) {
    const x = hx1 + i * 1.42;
    cuad([x, eave + 0.03, ez0], [x + 0.07, eave + 0.03, ez0], [x + 0.07, ridge + 0.03, zm], [x, ridge + 0.03, zm], 'metal', 0x858783);
    cuad([x, eave + 0.03, ez1], [x + 0.07, eave + 0.03, ez1], [x + 0.07, ridge + 0.03, zm], [x, ridge + 0.03, zm], 'metal', 0x858783);
  }
  caja(hx1, rx, ridge - 0.06, ridge + 0.07, zm - 0.18, zm + 0.18, 'metal', 0x8b8d89);
  caja(hx1, rx, eave - 0.2, eave, ez0, zf, 'liso', blanco);
  caja(hx1, rx, eave - 0.2, eave, zb, ez1, 'liso', blanco);
  // gable rake: fascia and soffit
  for (const ze of [ez0, ez1]) {
    cuad([rx, eave, ze], [rx, ridge, zm], [rx, ridge - 0.32, zm], [rx, eave - 0.2, ze], 'liso', blanco);
    cuad([cx1, eave - 0.2, ze], [rx, eave - 0.2, ze], [rx, ridge - 0.32, zm], [cx1, ridge - 0.32, zm], 'liso', crema2);
  }

  // street side wall: tall windows between concrete fins
  caja(hx1, cx1, 0, 0.5, zf - 0.06, zf, 'concreto', zocalo);
  const w0 = 22.3, paso = 2.05;
  for (let i = 0; i < 4; i++) {
    const a = w0 + i * paso;
    ventana('frente', a + 0.2, a + paso - 0.05, 1.0, 3.85, zf, {vidrio: 0x4b5552, marco: 0xb9b19a, nx: 2, ny: 3});
  }
  for (let i = 0; i <= 4; i++) {
    const a = w0 + i * paso;
    caja(a - 0.02, a + 0.15, 0.8, 4.0, zf - 0.22, zf, 'liso', crema2);
  }
  caja(w0 - 0.02, w0 + 4 * paso + 0.15, 3.9, 4.06, zf - 0.25, zf, 'liso', crema2);
  caja(w0 - 0.02, w0 + 4 * paso + 0.15, 0.78, 0.94, zf - 0.25, zf, 'liso', crema2);
  // side door
  caja(33.6, 35.2, 0, 2.4, zf - 0.08, zf, 'metal', 0x6b5540);
  caja(33.4, 35.4, 2.45, 2.6, zf - 0.35, zf, 'concreto', crema2);
  // rear wall windows
  for (let i = 0; i < 5; i++) {
    const a = 22.8 + i * 3.4;
    ventana('fondo', a, a + 1.9, 1.3, 3.7, zb, {vidrio: 0x4b5552, marco: 0xb9b19a, nx: 2, ny: 2});
  }

  // great arched stained-glass window on the gable
  const R = 6.5, H = 4.3, yb = 2.55, N = 24, g = cx1 + 0.04;
  const ay = (d, r, h) => yb + h * Math.sqrt(Math.max(0, 1 - (d * d) / (r * r)));
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * i / N, t1 = Math.PI * (i + 1) / N;
    const d0 = -R * Math.cos(t0), d1 = -R * Math.cos(t1);
    const y0 = yb + H * Math.sin(t0), y1 = yb + H * Math.sin(t1);
    const tono = [0x343f49, 0x3d4650, 0x4a4248, 0x35484a][i % 4];
    cuad([g, yb, zm + d0], [g, yb, zm + d1], [g, y1, zm + d1], [g, y0, zm + d0], 'vidrio', tono);
    // projecting surround
    const k = 1.035;
    const p0 = [zm + d0 * k, yb + (y0 - yb) * k], p1 = [zm + d1 * k, yb + (y1 - yb) * k];
    cuad([cx1 + 0.16, y0, zm + d0], [cx1 + 0.16, y1, zm + d1], [cx1 + 0.16, p1[1], p1[0]], [cx1 + 0.16, p0[1], p0[0]], 'liso', blanco);
    cuad([cx1, y0, zm + d0], [cx1, y1, zm + d1], [cx1 + 0.16, y1, zm + d1], [cx1 + 0.16, y0, zm + d0], 'liso', crema2);
    cuad([cx1, p0[1], p0[0]], [cx1, p1[1], p1[0]], [cx1 + 0.16, p1[1], p1[0]], [cx1 + 0.16, p0[1], p0[0]], 'liso', blanco);
  }
  for (let i = -4; i <= 4; i++) {
    const d = i * 1.3;
    caja(cx1, cx1 + 0.12, yb, ay(d, R, H), zm + d - 0.05, zm + d + 0.05, 'metal', oscuro);
  }
  for (const y of [3.6, 4.65, 5.7]) {
    const q = (y - yb) / H, w = R * Math.sqrt(1 - q * q);
    caja(cx1, cx1 + 0.1, y - 0.04, y + 0.04, zm - w, zm + w, 'metal', oscuro);
  }
  caja(cx1, cx1 + 0.3, yb - 0.2, yb, zm - 6.75, zm + 6.75, 'concreto', crema2);
  // main doors below the arch
  caja(cx1, cx1 + 0.1, 0, 2.35, zm - 1.9, zm + 1.9, 'metal', 0x4f3d2e);
  for (let i = 0; i < 4; i++) {
    const z = zm - 1.8 + i * 0.91;
    pano('der', z, z + 0.85, 0.1, 2.25, cx1 + 0.12, 'metal', 0x6e543e);
  }
  for (const z of [zm - 5.6, zm + 3.2]) {
    ventana('der', z, z + 2.4, 0.9, 2.1, cx1, {vidrio: vid, marco: marco, nx: 3});
  }
  caja(cx1, cx1 + 0.05, 0, 0.45, zf, zm - 1.9, 'concreto', zocalo);
  caja(cx1, cx1 + 0.05, 0, 0.45, zm + 1.9, zb, 'concreto', zocalo);

  // cross on the gable apex
  caja(40.55, 40.67, 8.1, 9.9, zm - 0.06, zm + 0.06, 'metal', 0x3a3936);
  caja(40.55, 40.67, 9.2, 9.32, zm - 0.55, zm + 0.55, 'metal', 0x3a3936);
}
