export const medidas = { ancho: 4.8, fondo: 23.5, alto: 10.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xcfccc4, CLARO = 0xdad7cf, SUCIO = 0xb5b1a8, REMATE = 0xa5a199;
  const OSCURO = 0x2b2d2f, VIDRIO = 0x46545a, VERDE = 0x4f6b58, GRIS = 0x8b8a85;
  const hojas = [0x2f4425, 0x384f2b, 0x283b22, 0x425a31, 0x33422c];
  const XR = 4.6, ZB = 23.3;

  // ---------- main volumes ----------
  const hf = 7.8, hr = 9.0;
  caja(0, 4.0, 0, hf, 0.35, 7, 'concreto', BLANCO);
  caja(4.0, XR, 0, hf, 1.05, 7, 'concreto', BLANCO);
  caja(0, XR, 0, hr, 7, ZB, 'concreto', BLANCO);

  // ---------- front parapet and roof ----------
  techo(0.15, 4.0, 0.5, 7, hf + 0.02, 'concreto', GRIS);
  caja(0, 4.0, hf, 8.3, 0.35, 0.53, 'concreto', BLANCO);
  caja(0, 0.16, hf, 8.3, 0.53, 7, 'concreto', BLANCO);
  caja(3.84, 4.0, hf, 8.3, 0.53, 1.21, 'concreto', BLANCO);
  caja(4.0, XR, hf, 8.3, 1.05, 1.21, 'concreto', BLANCO);
  caja(XR - 0.16, XR, hf, 8.3, 1.21, 7, 'concreto', BLANCO);
  caja(0, 4.03, 8.3, 8.36, 0.31, 0.55, 'concreto', REMATE);
  caja(XR - 0.18, XR + 0.03, 8.3, 8.36, 1.03, 7, 'concreto', REMATE);

  // ---------- rear block: stepped parapet and roof ----------
  techo(0.15, XR - 0.15, 7.15, ZB - 0.15, hr + 0.02, 'concreto', GRIS);
  caja(0, XR, hr, 9.4, 7, 7.18, 'concreto', BLANCO);
  caja(XR - 0.18, XR, hr, 9.4, 7.18, 10.5, 'concreto', BLANCO);
  caja(XR - 0.18, XR, hr, 9.9, 10.5, ZB, 'concreto', BLANCO);
  caja(0, 0.18, hr, 9.4, 7.18, ZB, 'concreto', BLANCO);
  caja(0.18, XR - 0.18, hr, 9.4, ZB - 0.18, ZB, 'concreto', BLANCO);
  caja(0, XR + 0.03, 9.4, 9.46, 6.96, 7.2, 'concreto', REMATE);
  caja(XR - 0.2, XR + 0.03, 9.4, 9.46, 7.2, 10.5, 'concreto', REMATE);
  caja(XR - 0.2, XR + 0.03, 9.9, 9.97, 10.47, ZB, 'concreto', REMATE);
  // roof access hatch
  caja(1.2, 2.6, hr, 9.7, 15, 17, 'concreto', SUCIO);
  techo(1.2, 2.6, 15, 17, 9.72, 'metal', GRIS);

  // ---------- white street bay ----------
  caja(0, 0.72, 0, hf, 0.29, 0.35, 'concreto', CLARO);
  caja(0.72, 2.0, 3.25, 4.2, 0.27, 0.35, 'concreto', CLARO);
  caja(0.72, 2.0, 6.35, 6.5, 0.25, 0.35, 'concreto', SUCIO);
  caja(1.86, 2.0, 0, 3.25, 0.25, 0.35, 'concreto', CLARO);
  // upper window
  ventana('frente', 0.85, 1.82, 4.4, 6.2, 0.35, {vidrio: VIDRIO, marco: OSCURO, grosor: 0.06, saliente: 0.05, nx: 2, ny: 2});
  caja(0.78, 1.9, 4.28, 4.38, 0.23, 0.35, 'concreto', SUCIO);
  // greenish shop glazing on the ground floor
  ventana('frente', 0.78, 1.82, 0.15, 3.1, 0.35, {vidrio: VERDE, marco: OSCURO, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
  pano('frente', 0.78, 1.82, 2.35, 2.42, 0.29, 'metal', OSCURO);
  caja(0, 2.0, 0, 0.14, 0.27, 0.35, 'concreto', GRIS);

  // ---------- low white housing with dark meter cabinet ----------
  caja(2.05, 2.2, 0, 2.45, 0.17, 0.35, 'concreto', CLARO);
  caja(3.3, 3.45, 0, 2.45, 0.12, 0.35, 'concreto', CLARO);
  caja(2.05, 3.45, 2.3, 2.5, 0.16, 0.35, 'concreto', CLARO);
  caja(2.2, 3.3, 0, 0.55, 0.18, 0.35, 'concreto', CLARO);
  pano('frente', 2.2, 3.3, 0.55, 2.3, 0.33, 'metal', 0x202123);
  rejilla(2.2, 3.3, 0.55, 2.3, 3, 3, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.28, 0.35, 'metal', 0x34363a);
  }, {margenX: 0.04, margenY: 0.04});

  // ---------- ivy ----------
  const ruido = (i, j) => {
    const s = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453;
    return s - Math.floor(s);
  };
  // street face, above and beside the cabinet
  const nx = 6, ny = 14, ax = 1.9 / nx;
  for (let i = 0; i < nx; i++) {
    const x0 = 2.08 + i * ax;
    const tope = 6.4 + ruido(i, 91) * 0.5;
    for (let j = 0; j < ny; j++) {
      const y0 = j * 0.48;
      if (y0 < 2.4 && x0 < 3.44) continue;
      const y1 = Math.min(y0 + 0.5, tope);
      if (y1 - y0 < 0.05) continue;
      const r = ruido(i, j);
      caja(x0, x0 + ax, y0, y1, 0.16 + r * 0.1, 0.35, 'liso', hojas[Math.floor(r * 5)]);
    }
  }
  // small set-back corner
  for (let j = 0; j < 14; j++) {
    const y0 = j * 0.48, r = ruido(33, j), q = ruido(47, j);
    caja(4.0, 4.04 + r * 0.05, y0, y0 + 0.48, 0.38, 1.05, 'liso', hojas[Math.floor(r * 5)]);
    caja(4.09, XR, y0, y0 + 0.48, 1.01, 1.05, 'liso', hojas[Math.floor(q * 5)]);
  }
  // right side wall
  const nz = 24, az = 0.5;
  for (let i = 0; i < nz; i++) {
    const z0 = 1.05 + i * az;
    const tope = 6.75 - (i > 17 ? (i - 17) * 0.45 : 0) + ruido(i, 70) * 0.35;
    for (let j = 0; j < 15; j++) {
      const y0 = j * 0.48;
      const y1 = Math.min(y0 + 0.48, tope);
      if (y1 - y0 < 0.05) continue;
      const r = ruido(i + 60, j);
      caja(XR, XR + 0.07 + r * 0.11, y0, y1, z0, z0 + az, 'liso', hojas[Math.floor(r * 5)]);
    }
  }

  // ---------- right side: small high windows above the ivy ----------
  for (const z of [8.3, 11.2, 15.0, 18.8]) {
    ventana('der', z, z + 1.5, 7.35, 8.3, XR, {vidrio: VIDRIO, marco: OSCURO, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
    caja(XR, XR + 0.1, 7.24, 7.33, z - 0.08, z + 1.58, 'concreto', SUCIO);
  }
  for (const z of [15.0, 18.8]) {
    ventana('der', z, z + 1.5, 4.3, 5.6, XR, {vidrio: VIDRIO, marco: OSCURO, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
    caja(XR, XR + 0.1, 4.19, 4.28, z - 0.08, z + 1.58, 'concreto', SUCIO);
  }
  caja(XR, XR + 0.04, 0, 0.35, 13.05, ZB, 'concreto', GRIS);

  // ---------- inferred rear elevation ----------
  for (const y of [1.0, 4.2, 7.1]) {
    for (const x of [0.6, 2.7]) {
      ventana('fondo', x, x + 1.3, y, y + 1.35, ZB, {vidrio: VIDRIO, marco: OSCURO, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
    }
  }
}
