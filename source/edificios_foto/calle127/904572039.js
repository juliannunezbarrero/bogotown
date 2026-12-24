export const medidas = { ancho: 22.1, fondo: 12.5, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d8d3, TAN = 0xb98658, MARRON = 0x8c4a2d, LOGO = 0x6b3826;
  const BASE = 0x2f4146, OSCURO = 0x23282a, VID = 0x4a5a60, VID2 = 0x66757a;
  const GRIS = 0x8f8f8b, METAL = 0x5a5f61, CLARO = 0xf0eee8;
  const XR = 21.9;

  // ---------- Main volumes ----------
  caja(0.1, 9.8, 0, 6.7, 3.0, 12.5, 'liso', BLANCO);
  caja(9.8, 21.7, 0, 7.1, 0.4, 12.5, 'liso', BLANCO);

  // ---------- Left wing: ribbed brown fascia ----------
  caja(0.1, 9.8, 4.75, 7.2, 2.1, 3.3, 'liso', MARRON);
  for (let i = 0; i < 38; i++) {
    const x = 0.14 + i * 0.255;
    caja(x, x + 0.13, 4.78, 7.14, 2.04, 2.12, 'liso', 0x96512f);
  }
  caja(0.1, 9.8, 7.14, 7.22, 2.02, 3.3, 'metal', 0x6f3b25);
  // parapets
  caja(0.1, 0.3, 6.6, 7.2, 3.3, 12.5, 'liso', BLANCO);
  caja(0.1, 9.8, 6.6, 7.2, 12.3, 12.5, 'liso', BLANCO);
  techo(0.3, 9.8, 3.3, 12.3, 6.73, 'concreto', GRIS);

  // plinth, columns and recessed glazing
  caja(0.1, 9.8, 0, 0.7, 2.05, 3.05, 'liso', BASE);
  caja(0.1, 0.35, 0.7, 4.75, 2.15, 3.05, 'liso', BLANCO);
  caja(4.8, 5.3, 0.7, 4.75, 2.15, 3.05, 'liso', BLANCO);
  const bays = [[0.35, 4.8], [5.3, 9.8]];
  for (const b of bays) {
    ventana('frente', b[0], b[1], 0.72, 3.85, 3.0, {vidrio: VID2, marco: METAL, nx: 3, ny: 1});
    ventana('frente', b[0], b[1], 3.85, 4.73, 3.0, {vidrio: VID, marco: METAL, nx: 3, ny: 1});
  }
  baranda('frente', 2.8, 4.75, 0.7, 2.2, {alto: 1.05, color: 0xb5babb, vidrio: 0x9fb4b6});
  baranda('frente', 5.35, 9.75, 0.7, 2.2, {alto: 1.05, color: 0xb5babb, vidrio: 0x9fb4b6});

  // ---------- Right wing: continuous fascia box ----------
  caja(9.8, XR, 5.05, 7.6, 0.02, 0.6, 'liso', TAN);
  caja(21.5, XR, 5.05, 7.6, 0.6, 12.5, 'liso', TAN);
  caja(9.8, 10.1, 5.05, 7.6, 0.6, 12.5, 'liso', TAN);
  caja(10.1, 21.5, 6.9, 7.6, 12.25, 12.5, 'liso', BLANCO);
  techo(10.1, 21.5, 0.6, 12.25, 7.13, 'concreto', GRIS);
  // metal copings
  caja(9.8, XR, 7.6, 7.68, 0.0, 0.62, 'metal', 0x8a6040);
  caja(21.48, XR, 7.6, 7.68, 0.62, 12.5, 'metal', 0x8a6040);
  caja(9.8, 10.12, 7.6, 7.68, 0.62, 12.5, 'metal', 0x8a6040);
  caja(10.12, 21.48, 7.6, 7.68, 12.23, 12.5, 'metal', 0x9a9a96);
  // dark brown logo panels
  caja(9.78, 12.25, 5.05, 7.6, -0.04, 0.1, 'liso', LOGO);
  caja(9.76, 9.82, 5.05, 7.6, -0.04, 2.1, 'liso', LOGO);
  caja(21.8, 21.94, 5.05, 7.6, -0.02, 2.9, 'liso', LOGO);

  // striped globe logo
  const logo = (cara, c, y, r, p) => {
    const P = (u, v) => cara === 'frente' ? [c + u, y + v, p] : [p, y + v, c + u];
    for (let k = 0; k < 5; k++) {
      const v0 = -r + k * 0.4 * r + 0.05 * r, v1 = v0 + 0.29 * r;
      const m = (v0 + v1) / 2;
      const w = Math.sqrt(Math.max(0.05, r * r - m * m)) * 1.12;
      const n = 6;
      const s = u => 0.16 * r * (u / r) * (u / r) - 0.12 * u - 0.06 * r;
      for (let i = 0; i < n; i++) {
        const a = -w + 2 * w * i / n, b = -w + 2 * w * (i + 1) / n;
        const ta = i === 0 ? 0.3 : 1, tb = i === n - 1 ? 0.3 : 1;
        const h = (v1 - v0) / 2;
        cuad(P(a, m - h * ta + s(a)), P(b, m - h * tb + s(b)),
             P(b, m + h * tb + s(b)), P(a, m + h * ta + s(a)), 'liso', CLARO);
      }
    }
  };
  logo('frente', 11.05, 6.35, 0.72, -0.06);
  logo('der', 1.45, 6.35, 0.72, 21.96);

  // two-colour lettering
  aviso('frente', 12.9, 15.1, 5.75, 6.95, 0.0, 'Auto', {fondo: TAN, tinta: 0x2f2f78});
  aviso('frente', 15.1, 20.6, 5.75, 6.95, 0.0, 'financiera', {fondo: TAN, tinta: 0x4f9c86});
  aviso('der', 3.4, 5.6, 5.75, 6.95, 21.92, 'Auto', {fondo: TAN, tinta: 0x2f2f78});
  aviso('der', 5.6, 11.4, 5.75, 6.95, 21.92, 'financiera', {fondo: TAN, tinta: 0xd5e6dc});

  // ---------- Entrance: white portal with dark frame ----------
  caja(9.8, 10.65, 0, 5.05, 0.05, 0.5, 'liso', BLANCO);
  caja(9.8, 10.0, 0, 5.05, 0.5, 3.0, 'liso', BLANCO);
  caja(15.8, 16.5, 0, 5.05, 0.05, 0.5, 'liso', BLANCO);
  caja(10.65, 15.8, 4.45, 5.05, 0.05, 0.5, 'liso', BLANCO);
  caja(10.65, 10.85, 0.6, 4.45, 0.1, 0.5, 'metal', OSCURO);
  caja(15.6, 15.8, 0.6, 4.45, 0.1, 0.5, 'metal', OSCURO);
  caja(10.85, 15.6, 4.25, 4.45, 0.1, 0.5, 'metal', OSCURO);
  caja(10.85, 15.6, 3.08, 3.24, 0.2, 0.5, 'metal', OSCURO);
  ventana('frente', 10.85, 15.6, 3.24, 4.25, 0.4, {vidrio: 0x35474b, marco: OSCURO, nx: 3});
  ventana('frente', 10.85, 12.3, 0.6, 3.08, 0.4, {vidrio: 0x3a484c, marco: OSCURO});
  ventana('frente', 12.3, 14.1, 0.6, 3.08, 0.4, {vidrio: 0x2c373a, marco: OSCURO, nx: 2, grosor: 0.09});
  ventana('frente', 14.1, 15.6, 0.6, 3.08, 0.4, {vidrio: 0x3a484c, marco: OSCURO});
  caja(13.05, 13.09, 1.3, 2.3, 0.28, 0.4, 'metal', 0xc0c4c5);
  caja(13.31, 13.35, 1.3, 2.3, 0.28, 0.4, 'metal', 0xc0c4c5);

  // landing, steps and ramp
  caja(10.65, 15.8, 0, 0.6, 0.0, 0.5, 'concreto', 0xa8a399);
  caja(10.65, 12.7, 0, 0.4, -0.35, 0.0, 'concreto', 0xa8a399);
  caja(10.65, 12.7, 0, 0.2, -0.7, -0.35, 'concreto', 0xa8a399);
  inclinado(12.7, 15.8, 0.0, -1.4, 0.6, 0.0, 'concreto', 0xb0a99d);
  cuad([12.7, 0, -1.4], [12.7, 0, 0], [12.7, 0.6, 0], [12.7, 0.6, 0], 'concreto', 0x98938a);
  cuad([15.8, 0, -1.4], [15.8, 0, 0], [15.8, 0.6, 0], [15.8, 0.6, 0], 'concreto', 0x98938a);

  // ---------- Corner showroom glazing ----------
  caja(16.5, XR, 0, 0.75, 0.05, 0.5, 'liso', BASE);
  caja(21.6, XR, 0, 0.75, 0.5, 12.5, 'liso', BASE);
  ventana('frente', 16.5, 21.7, 0.75, 5.05, 0.4, {vidrio: VID, marco: METAL, nx: 3});
  caja(21.62, 21.78, 0.75, 5.05, 0.32, 0.48, 'metal', METAL);

  // right side: three bays between white columns
  const cols = [[4.0, 4.5], [8.0, 8.5], [12.0, 12.5]];
  for (const c of cols) caja(21.6, 21.88, 0.75, 5.05, c[0], c[1], 'liso', BLANCO);
  const lat = [[0.45, 4.0], [4.5, 8.0], [8.5, 12.0]];
  for (const b of lat) ventana('der', b[0], b[1], 0.75, 5.05, 21.7, {vidrio: VID, marco: METAL, nx: 2});

  // large "0" graphic on the first side bay
  const N = 24, cz = 2.45, cy = 3.35, gx = 21.78;
  for (let i = 0; i < N; i++) {
    const a = 2 * Math.PI * i / N, b = 2 * Math.PI * (i + 1) / N;
    const q = (t, rz, ry) => [gx, cy + ry * Math.sin(t), cz + rz * Math.cos(t)];
    cuad(q(a, 0.95, 1.3), q(b, 0.95, 1.3), q(b, 0.55, 0.88), q(a, 0.55, 0.88), 'liso', 0xcfe3d8);
  }

  // ---------- Back: inferred service facade ----------
  // Openings are set in shallow relief on the rear wall
  const zb = 12.42;
  for (let i = 0; i < 5; i++) {
    const x = 1.2 + i * 4.2;
    if (i === 2) continue;
    ventana('fondo', x, x + 2.2, 3.0, 4.2, 12.5, {vidrio: VID, marco: METAL, nx: 2, saliente: 0});
  }
  pano('fondo', 9.9, 11.1, 0, 2.3, 12.5, 'metal', 0x6b7072);

  // ---------- Roof equipment ----------
  caja(3.0, 4.6, 6.7, 7.5, 8.0, 9.2, 'metal', 0xb4b7b6);
  caja(5.4, 7.0, 6.7, 7.5, 8.0, 9.2, 'metal', 0xb4b7b6);
  caja(14.0, 15.8, 7.1, 7.6, 7.5, 9.0, 'metal', 0xb4b7b6);
  caja(17.2, 19.0, 7.1, 7.6, 7.5, 9.0, 'metal', 0xb4b7b6);
}
