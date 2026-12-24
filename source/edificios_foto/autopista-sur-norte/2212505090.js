export const medidas = { ancho: 21.7, fondo: 18.7, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BROWN = 0x4b3d3a, DARK = 0x3a2d2b, GREY = 0xa9aeac, LIGHT = 0xc3c8c6;
  const ROOF = 0xb4bab8, UNDER = 0x8d9391, GLASS = 0x2e3a40, ORANGE = 0xe8673c;
  const BUN = 0xf0a63c, WHITE = 0xe9e6dc, PLINTH = 0x574845;
  const TH = 0.35;

  // ---------- roof profile: high at the street, curving down to the back ----------
  const Z = [-0.5, 2, 5.8, 9, 12, 13, 15.5, 17.7];
  const H = [7.3, 7.2, 6.7, 6.0, 5.25, 5.0, 4.35, 3.7];
  const top = (z) => {
    for (let i = 0; i < Z.length - 1; i++) {
      if (z <= Z[i + 1]) return H[i] + (H[i + 1] - H[i]) * (z - Z[i]) / (Z[i + 1] - Z[i]);
    }
    return H[H.length - 1];
  };
  const roofL = (zm) => zm < 5.8 ? 1.2 : (zm < 13 ? 2.45 : 3.72);
  const roofR = (z, zm) => zm < 12 ? 21.48 - 0.045 * z : 20.1;

  // ---------- main body, in slices that follow the roof ----------
  const B = [1.4, 2, 5.8, 9, 12, 13, 15.5, 17.5];
  for (let i = 0; i < B.length - 1; i++) {
    const z0 = B[i], z1 = B[i + 1], zm = (z0 + z1) / 2;
    const xl = zm < 13 ? 3.0 : 3.8, xr = zm < 12 ? 20.3 : 19.9;
    const u0 = top(z0) - TH, u1 = top(z1) - TH;
    caja(xl, xr, 0, u1, z0, z1, 'liso', BROWN);
    for (const x of [xl, xr]) {
      cuad([x, u1 - 0.02, z0], [x, u1 - 0.02, z1], [x, u1, z1], [x, u0, z0], 'liso', BROWN);
    }
    cuad([xl, u1 - 0.02, z0], [xr, u1 - 0.02, z0], [xr, u0, z0], [xl, u0, z0], 'liso', BROWN);
  }

  // ---------- roof slab ----------
  for (let i = 0; i < Z.length - 1; i++) {
    const z0 = Z[i], z1 = Z[i + 1], zm = (z0 + z1) / 2;
    const y0 = H[i], y1 = H[i + 1], l = roofL(zm);
    const r0 = roofR(z0, zm), r1 = roofR(z1, zm);
    cuad([l, y0, z0], [r0, y0, z0], [r1, y1, z1], [l, y1, z1], 'metal', ROOF);
    cuad([l, y0 - TH, z0], [r0, y0 - TH, z0], [r1, y1 - TH, z1], [l, y1 - TH, z1], 'metal', UNDER);
    cuad([l, y0 - TH, z0], [l, y1 - TH, z1], [l, y1, z1], [l, y0, z0], 'metal', LIGHT);
    cuad([r0, y0 - TH, z0], [r1, y1 - TH, z1], [r1, y1, z1], [r0, y0, z0], 'metal', LIGHT);
  }
  // closures where the roof outline steps in, and the back edge
  pano('fondo', 1.2, 2.45, 6.7 - TH, 6.7, 5.8, 'metal', LIGHT);
  pano('fondo', 20.1, 20.94, 5.25 - TH, 5.25, 12, 'metal', LIGHT);
  pano('fondo', 2.45, 3.72, 5.0 - TH, 5.0, 13, 'metal', LIGHT);
  pano('fondo', 3.72, 20.1, 3.7 - TH, 3.7, 17.7, 'metal', LIGHT);
  // front fascia with gutter lip
  caja(1.2, 21.5, 6.93, 7.3, -0.55, -0.45, 'metal', ROOF);
  caja(1.2, 21.5, 7.17, 7.32, -0.65, -0.5, 'metal', LIGHT);
  // brackets under the front eave
  for (const x of [3.05, 8.28, 14.22, 20.17]) {
    caja(x - 0.09, x + 0.09, 6.6, 6.96, 0.4, 1.45, 'metal', GREY);
    caja(x - 0.09, x + 0.09, 6.78, 6.96, -0.45, 0.4, 'metal', GREY);
  }
  // purlin under the eave
  caja(1.3, 21.3, 6.82, 6.95, 0.35, 0.47, 'metal', UNDER);

  // ---------- front terrace with glass balustrade ----------
  caja(5.9, 21.4, 0, 0.3, 0.05, 1.45, 'concreto', 0x8f8a83);
  baranda('frente', 8.3, 21.35, 0.3, 0.12, { alto: 1.1, color: LIGHT, vidrio: 0x9fb4b6 });
  baranda('der', 0.12, 1.4, 0.3, 21.33, { alto: 1.1, color: LIGHT, vidrio: 0x9fb4b6 });

  // ---------- main facade: grey posts and curtain wall ----------
  caja(2.88, 3.14, 3.6, 6.88, 1.3, 1.5, 'metal', GREY);
  caja(20.06, 20.36, 0, 6.88, 1.28, 1.5, 'metal', GREY);
  caja(8.1, 8.46, 0, 3.85, 1.2, 1.45, 'metal', GREY);
  caja(14.05, 14.4, 0, 3.85, 1.2, 1.45, 'metal', GREY);
  caja(5.9, 20.1, 3.78, 3.88, 1.32, 1.45, 'metal', DARK);

  const curtain = (a0, a1, n) => {
    const rows = [[0.32, 1.35], [1.35, 2.58], [2.58, 3.78]];
    for (const r of rows) {
      ventana('frente', a0, a1, r[0], r[1], 1.4, { vidrio: GLASS, marco: LIGHT, grosor: 0.05, saliente: 0.05, nx: n, ny: 1 });
    }
  };
  curtain(8.46, 14.05, 5);
  curtain(14.4, 20.06, 5);
  // entrance bay
  ventana('frente', 5.92, 8.1, 2.58, 3.78, 1.4, { vidrio: GLASS, marco: LIGHT, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1 });
  ventana('frente', 5.92, 6.2, 0.32, 2.58, 1.4, { vidrio: GLASS, marco: LIGHT, grosor: 0.05, saliente: 0.05 });
  ventana('frente', 6.2, 7.85, 0.32, 2.58, 1.4, { vidrio: 0x36444a, marco: 0xdfe2e0, grosor: 0.09, saliente: 0.09, nx: 2, ny: 1 });
  ventana('frente', 7.85, 8.1, 0.32, 2.58, 1.4, { vidrio: GLASS, marco: LIGHT, grosor: 0.05, saliente: 0.05 });
  for (const x of [6.9, 7.12]) caja(x, x + 0.04, 1.1, 1.75, 1.27, 1.4, 'metal', 0xe2e4e2);

  // ---------- burger logo, built from flat layers ----------
  const logo = (cara, cu, cv, s, p) => {
    const pt = (u, v, o) => cara === 'frente' ? [cu + u * s, cv + v * s, p - o] : [p + o, cv + v * s, cu + u * s];
    const half = (u0, v0, rx, ry, dir, o, color, n) => {
      for (let i = 0; i < n; i++) {
        const a = i / n * 1.5, b = (i + 1) / n * 1.5;
        const ca = Math.cos(a) * rx, cb = Math.cos(b) * rx;
        const sa = Math.sin(a) * ry * dir, sb = Math.sin(b) * ry * dir;
        cuad(pt(u0 - ca, v0 + sa, o), pt(u0 + ca, v0 + sa, o), pt(u0 + cb, v0 + sb, o), pt(u0 - cb, v0 + sb, o), 'liso', color);
      }
    };
    const rect = (u0, u1, v0, v1, o, color) =>
      cuad(pt(u0, v0, o), pt(u1, v0, o), pt(u1, v1, o), pt(u0, v1, o), 'liso', color);
    // scrolls at the four corners
    for (const su of [-1, 1]) for (const sv of [-1, 1]) {
      for (const d of [-1, 1]) {
        half(su * 0.83, sv * 0.5, 0.19, 0.19, d, 0.02, WHITE, 4);
        half(su * 0.83, sv * 0.5, 0.1, 0.1, d, 0.035, DARK, 3);
      }
    }
    // white outline
    half(0, 0.18, 0.8, 0.57, 1, 0.045, WHITE, 7);
    half(0, -0.2, 0.8, 0.53, -1, 0.045, WHITE, 6);
    rect(-1.0, 1.0, -0.29, 0.27, 0.045, WHITE);
    // buns
    half(0, 0.22, 0.7, 0.46, 1, 0.06, BUN, 7);
    half(0, -0.27, 0.68, 0.38, -1, 0.06, BUN, 6);
    // banner
    rect(-0.95, 0.95, -0.24, 0.22, 0.06, DARK);
    const q = cara === 'frente' ? p - 0.075 : p + 0.075;
    aviso(cara, cu - 0.9 * s, cu + 0.9 * s, cv - 0.2 * s, cv + 0.18 * s, q, 'EL CORRAL', { fondo: DARK, tinta: ORANGE });
  };

  // ---------- main sign ----------
  caja(7.1, 16.25, 3.9, 5.5, 1.3, 1.42, 'liso', DARK);
  logo('frente', 8.38, 4.68, 1.04, 1.3);
  aviso('frente', 9.75, 16.05, 4.0, 5.32, 1.27, 'EL CORRAL', { fondo: DARK, tinta: ORANGE });
  // small spotlight above the logo
  caja(8.28, 8.48, 5.75, 5.87, 1.05, 1.42, 'metal', LIGHT);

  // ---------- projecting glass box on the left ----------
  caja(0.35, 5.9, 0, 3.7, 0.1, 1.42, 'liso', PLINTH);
  caja(0.35, 3.05, 0, 3.7, 1.4, 5.7, 'liso', PLINTH);
  // light metal frame
  caja(0.31, 5.95, 3.52, 3.76, 0.03, 0.2, 'metal', GREY);
  caja(0.31, 0.5, 0.5, 3.55, 0.03, 0.2, 'metal', GREY);
  caja(5.75, 5.95, 0.3, 3.55, 0.03, 0.2, 'metal', GREY);
  caja(5.8, 5.95, 3.52, 3.76, 0.2, 1.4, 'metal', GREY);
  caja(0.31, 0.45, 3.52, 3.76, 0.2, 5.75, 'metal', GREY);
  caja(0.31, 0.45, 0.5, 3.55, 5.55, 5.75, 'metal', GREY);
  techo(0.35, 5.9, 0.1, 1.4, 3.73, 'metal', UNDER);
  techo(0.35, 3.0, 1.4, 5.7, 3.73, 'metal', UNDER);
  ventana('frente', 0.5, 5.75, 0.52, 3.52, 0.1, { vidrio: 0x3a484c, marco: LIGHT, grosor: 0.06, saliente: 0.05, nx: 4, ny: 3 });
  ventana('izq', 0.2, 5.55, 0.52, 3.52, 0.35, { vidrio: 0x3a484c, marco: LIGHT, grosor: 0.06, saliente: 0.04, nx: 4, ny: 3 });
  ventana('der', 0.2, 1.3, 0.52, 3.52, 5.9, { vidrio: 0x3a484c, marco: LIGHT, grosor: 0.06, saliente: 0.04, nx: 1, ny: 3 });

  // ---------- right side: tall corner glazing ----------
  ventana('der', 1.55, 4.9, 0.3, 3.78, 20.3, { vidrio: GLASS, marco: LIGHT, grosor: 0.06, saliente: 0.06, nx: 3, ny: 3 });
  ventana('der', 1.55, 4.9, 3.78, 6.3, 20.3, { vidrio: GLASS, marco: LIGHT, grosor: 0.06, saliente: 0.06, nx: 3, ny: 2 });
  caja(20.28, 20.42, 4.55, 5.25, 2.0, 4.5, 'liso', DARK);
  aviso('der', 2.05, 4.45, 4.6, 5.2, 20.44, 'EL CORRAL', { fondo: DARK, tinta: ORANGE });

  // ---------- sign tower rising through the roof on the right side ----------
  caja(19.6, 20.85, 0, 8.82, 5.0, 11.3, 'liso', BROWN);
  caja(19.57, 20.88, 8.8, 8.9, 4.97, 11.33, 'metal', DARK);
  pano('frente', 19.62, 20.83, 6.5, 8.8, 4.98, 'liso', 0x77716e);
  for (const z of [6.58, 8.15, 9.72]) {
    pano('der', z - 0.015, z + 0.015, 0.3, 5.3, 20.86, 'liso', DARK);
  }
  caja(20.8, 20.9, 6.75, 8.65, 6.9, 9.4, 'liso', DARK);
  logo('der', 8.15, 7.7, 1.12, 20.9);

  // rear part of the right side
  ventana('der', 13.1, 16.9, 0.3, 3.0, 19.9, { vidrio: GLASS, marco: LIGHT, grosor: 0.06, saliente: 0.06, nx: 4, ny: 2 });
  caja(19.85, 19.98, 0, 3.4, 17.3, 17.52, 'metal', GREY);

  // ---------- left side: blank panelled wall ----------
  for (const z of [7.6, 9.4, 11.2]) {
    pano('izq', z - 0.015, z + 0.015, 0.3, top(z) - 0.6, 2.98, 'liso', DARK);
  }
  caja(2.95, 3.05, 0, 0.3, 5.7, 13, 'concreto', 0x8f8a83);

  // ---------- back: service door and high windows ----------
  caja(3.8, 19.9, 0, 0.3, 17.45, 17.55, 'concreto', 0x8f8a83);
  caja(5.2, 6.4, 0, 2.3, 17.45, 17.57, 'metal', 0x7c8180);
  caja(5.75, 5.85, 1.0, 1.15, 17.5, 17.62, 'metal', LIGHT);
  rejilla(8, 18.8, 2.1, 2.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 17.5, { vidrio: GLASS, marco: GREY, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1 });
  }, { margenX: 0.4, margenY: 0.02 });
}
