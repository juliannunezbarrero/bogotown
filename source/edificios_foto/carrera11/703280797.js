export const medidas = { ancho: 11.9, fondo: 7.3, alto: 7.12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e7e8, ZOCALO = 0xd2d3d2, JUNTA = 0xb4b7ba, AZUL = 0x1f5cc0, AZUL2 = 0x1a4fa8;
  const LETRA = 0xf3f5f7, AMARILLO = 0xf0dc6a, VIDRIO = 0x2b3438, MARCO = 0x9aa0a3, LADRILLO = 0x8f4f38;
  const S = 2.75, B0 = 4.15, B1 = 5.75, T = 6.75, H = 7.05;
  const XD = 11.8, XG = 11.6, ZF = 0.1;

  // ---------- ground floor volumes ----------
  caja(0.3, 3.5, 0, S, 1.0, 7.3, 'ladrillo', LADRILLO);
  caja(3.5, 10.45, 0, S, ZF, 7.3, 'liso', BLANCO);
  caja(10.45, XG, 0, S, 1.0, 7.3, 'liso', BLANCO);
  // chamfered corner wall below the overhang
  cuad([10.45, 0, ZF], [XG, 0, 1.0], [XG, S, 1.0], [10.45, S, ZF], 'liso', BLANCO);
  cuad([10.45, 0, ZF - 0.02], [XG + 0.02, 0, 0.98], [XG + 0.02, 0.16, 0.98], [10.45, 0.16, ZF - 0.02], 'liso', ZOCALO);

  // ---------- upper volume ----------
  caja(0, XD, S, T, 0, 7.3, 'liso', BLANCO);
  // soffits
  cuad([0, S, 0], [3.5, S, 0], [3.5, S, 7.3], [0, S, 7.3], 'liso', 0xc4c6c7);
  cuad([3.5, S, 0], [XD, S, 0], [XD, S, 7.3], [3.5, S, 7.3], 'liso', 0xc4c6c7);
  // roof and parapets
  techo(0.2, XD - 0.2, 0.2, 7.1, T + 0.02, 'concreto', 0x8d8f8e);
  caja(0, XD, T, H, 0, 0.2, 'liso', BLANCO);
  caja(0, XD, T, H, 7.1, 7.3, 'liso', BLANCO);
  caja(0, 0.2, T, H, 0.2, 7.1, 'liso', BLANCO);
  caja(XD - 0.2, XD, T, H, 0.2, 7.1, 'liso', BLANCO);
  // coping
  caja(0, XD + 0.05, H, H + 0.07, -0.05, 0.24, 'metal', 0xcfd2d4);
  caja(XD - 0.24, XD + 0.05, H, H + 0.07, 0.24, 7.3, 'metal', 0xcfd2d4);
  caja(0, 0.24, H, H + 0.07, 0.24, 7.3, 'metal', 0xcfd2d4);
  caja(0.24, XD - 0.24, H, H + 0.07, 7.06, 7.3, 'metal', 0xcfd2d4);

  // ---------- panel joints ----------
  const j = 0.01;
  const juntasV = (cara, largo, n, p, desf) => {
    const paso = largo / n;
    for (let i = 0; i < n; i++) {
      const a = i * paso + paso * 0.5;
      pano(cara, a - j, a + j, B1, H, p, 'liso', JUNTA);
      const b = i * paso + paso * desf;
      if (b > 0.05) pano(cara, b - j, b + j, S, B0, p, 'liso', JUNTA);
    }
    pano(cara, 0, largo, 6.42 - j, 6.42 + j, p, 'liso', JUNTA);
    pano(cara, 0, largo, 3.45 - j, 3.45 + j, p, 'liso', JUNTA);
  };
  juntasV('frente', XD, 9, -0.008, 0.25);
  juntasV('der', 7.3, 6, XD + 0.008, 0.25);

  // ---------- blue sign band wrapping the corner ----------
  caja(0, XD + 0.05, B0, B1, -0.06, 0.1, 'liso', AZUL);
  caja(XD - 0.1, XD + 0.05, B0, B1, 0.1, 7.3, 'liso', AZUL);
  pano('frente', 0, XD + 0.05, B0, B0 + 0.05, -0.068, 'liso', AZUL2);
  pano('der', -0.06, 7.3, B0, B0 + 0.05, XD + 0.058, 'liso', AZUL2);
  for (let i = 1; i < 6; i++) {
    pano('frente', i * 1.25 - j, i * 1.25 + j, B0, B1, -0.067, 'liso', AZUL2);
  }

  // ---------- logo: yellow frame, five stars, striped mountains ----------
  const logo = (cara, a0, ancho, y0, y1) => {
    const base = cara === 'frente' ? -0.06 : XD + 0.05;
    const s = cara === 'frente' ? -1 : 1;
    const pt = (a, y, d) => cara === 'frente' ? [a, y, base + s * d] : [base + s * d, y, a];
    const q = (a, b, c, e, d, col) => cuad(pt(a[0], a[1], d), pt(b[0], b[1], d), pt(c[0], c[1], d), pt(e[0], e[1], d), 'liso', col);
    const a1 = a0 + ancho, c = 0.1, g = 0.035;
    const placa = (u0, u1, v0, v1, k, d, col) => {
      q([u0 + k, v0], [u1 - k, v0], [u1, v0 + k], [u0, v0 + k], d, col);
      q([u0, v0 + k], [u1, v0 + k], [u1, v1 - k], [u0, v1 - k], d, col);
      q([u0, v1 - k], [u1, v1 - k], [u1 - k, v1], [u0 + k, v1], d, col);
    };
    placa(a0, a1, y0, y1, c, 0.01, AMARILLO);
    placa(a0 + g, a1 - g, y0 + g, y1 - g, c - 0.015, 0.018, AZUL);
    // stars on the upper edge
    for (let i = 0; i < 5; i++) {
      const m = a0 + ancho * (0.16 + 0.17 * i), y = y1 - 0.02, r = 0.075;
      q([m, y - r], [m + r * 0.4, y], [m, y + r], [m - r * 0.4, y], 0.026, AMARILLO);
      q([m - r, y + r * 0.2], [m, y - r * 0.35], [m + r, y + r * 0.2], [m, y + r * 0.45], 0.026, AMARILLO);
    }
    // white mountains
    const u = f => a0 + ancho * f;
    const yb = y0 + 0.13, yt = y1 - 0.2;
    q([u(0.10), yb], [u(0.22), yb], [u(0.44), yt], [u(0.34), yt], 0.026, LETRA);
    q([u(0.27), yb], [u(0.36), yb], [u(0.46), yt - 0.3], [u(0.415), yt - 0.16], 0.026, LETRA);
    q([u(0.36), yt], [u(0.47), yt], [u(0.70), yb], [u(0.58), yb], 0.026, LETRA);
    q([u(0.51), yt], [u(0.59), yt], [u(0.81), yb], [u(0.73), yb], 0.026, LETRA);
    q([u(0.63), yt], [u(0.69), yt], [u(0.91), yb], [u(0.84), yb], 0.026, LETRA);
  };
  logo('frente', 7.8, 0.98, 4.42, 5.5);
  aviso('frente', 8.85, 11.1, 4.97, 5.36, -0.072, 'AMERICANA', { fondo: AZUL, tinta: LETRA });
  aviso('frente', 8.85, 11.55, 4.55, 4.94, -0.072, 'DE COLCHONES', { fondo: AZUL, tinta: LETRA });
  logo('der', 2.55, 1.05, 4.42, 5.5);
  aviso('der', 3.7, 6.75, 4.97, 5.4, XD + 0.062, 'AMERICANA', { fondo: AZUL, tinta: LETRA });
  aviso('der', 3.7, 7.0, 4.52, 4.94, XD + 0.062, 'DE COLCHONES', { fondo: AZUL, tinta: LETRA });

  // ---------- front ground floor ----------
  // recessed brick bay at the left end
  caja(0.3, 0.75, 0, S, 0.82, 1.0, 'ladrillo', LADRILLO);
  ventana('frente', 1.5, 3.3, 0.12, 2.5, 1.0, { vidrio: VIDRIO, marco: 0x4a4a48, nx: 2, ny: 1 });
  // entrance glazing
  ventana('frente', 3.62, 5.08, 0.06, 2.62, ZF, { vidrio: VIDRIO, marco: MARCO, grosor: 0.05, nx: 2, ny: 1 });
  pano('frente', 4.28, 4.31, 0.95, 1.4, ZF - 0.07, 'metal', 0xc8cccd);
  // main shop window
  ventana('frente', 5.5, 10.0, 0.5, 2.7, ZF, { vidrio: VIDRIO, marco: MARCO, grosor: 0.04, nx: 3, ny: 1 });
  caja(5.1, 10.45, 0, 0.1, ZF - 0.04, ZF, 'concreto', 0xb9b8b3);

  // window graphics: slogan and clouds
  aviso('frente', 6.95, 8.4, 2.16, 2.38, ZF - 0.065, 'LA CONEXIÓN HACIA TUS', { fondo: 0x1c2b6b, tinta: 0xffffff });
  aviso('frente', 6.95, 8.4, 1.72, 2.16, ZF - 0.065, 'SUEÑOS', { fondo: 0x1c2b6b, tinta: 0xffffff });
  const copo = (x, y, rx, ry) => {
    const z = ZF - 0.063, k = 0.45, col = 0xe3eaec;
    cuad([x - rx * k, y - ry, z], [x + rx * k, y - ry, z], [x + rx, y - ry * k, z], [x - rx, y - ry * k, z], 'liso', col);
    cuad([x - rx, y - ry * k, z], [x + rx, y - ry * k, z], [x + rx, y + ry * k, z], [x - rx, y + ry * k, z], 'liso', col);
    cuad([x - rx, y + ry * k, z], [x + rx, y + ry * k, z], [x + rx * k, y + ry, z], [x - rx * k, y + ry, z], 'liso', col);
  };
  const nube = (x, y, e) => {
    copo(x, y - 0.1 * e, 0.6 * e, 0.13 * e);
    copo(x - 0.24 * e, y + 0.03 * e, 0.2 * e, 0.17 * e);
    copo(x + 0.1 * e, y + 0.1 * e, 0.25 * e, 0.22 * e);
    copo(x + 0.38 * e, y, 0.17 * e, 0.14 * e);
  };
  nube(6.3, 1.94, 1.0);
  nube(9.05, 1.94, 1.05);
  nube(9.5, 0.86, 0.68);
  nube(5.98, 0.9, 0.62);

  // ---------- right side ground floor ----------
  ventana('der', 1.1, 5.25, 0.32, 2.65, XG, { vidrio: VIDRIO, marco: MARCO, grosor: 0.05, nx: 4, ny: 1 });
  caja(XG, XG + 0.04, 0, 0.12, 1.0, 5.3, 'concreto', 0xb9b8b3);
  // glazed door with pale frame
  ventana('der', 5.4, 6.5, 0.04, 2.5, XG, { vidrio: 0x7d8784, marco: 0xe2e3e2, grosor: 0.09, nx: 1, ny: 1 });
  pano('der', 5.56, 5.6, 0.95, 1.45, XG + 0.07, 'metal', 0x55595b);
  // small blue logo posters on the glass
  pano('der', 1.45, 2.0, 1.6, 2.3, XG + 0.062, 'liso', 0x1c3f86);
  cuad([XG + 0.068, 1.75, 1.54], [XG + 0.068, 1.75, 1.91], [XG + 0.068, 2.12, 1.77], [XG + 0.068, 2.12, 1.68], 'liso', LETRA);
  pano('der', 4.75, 5.08, 1.72, 2.05, XG + 0.062, 'liso', 0x2f74cf);
  pano('der', 4.81, 5.02, 1.79, 1.98, XG + 0.068, 'liso', LETRA);
}
